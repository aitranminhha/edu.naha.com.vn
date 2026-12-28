import { useCallback, useEffect, useRef, useState } from 'react';
import { Award, Cpu, History, Mic, Square, Volume2 } from 'lucide-react';
import { auth } from '../lib/firebase';
import { scorePronunciation } from '../lib/pronunciationScore';
import { useLanguage } from '../lib/i18n';
import type { PronunciationAttempt, PronunciationSentence, PronunciationWordResult } from '../types';

interface PronunciationLabProps {
  showToast: (msg: string, type?: 'success' | 'warning') => void;
  onProgressUpdated?: (streakDays: number, courseProgress: number) => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  [index: number]: SpeechRecognitionAlternativeLike;
  length: number;
  isFinal?: boolean;
}

interface SpeechRecognitionEventLike {
  resultIndex?: number;
  results: {
    [index: number]: SpeechRecognitionResultLike;
    length: number;
  };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const LEVELS = [
  'Tất cả',
  'Cơ bản (Tin học & Phần cứng)',
  'Trung cấp (Mạng & Quản trị)',
  'Nâng cao (Lập trình & Full-Stack)',
] as const;

export function PronunciationLab({ showToast, onProgressUpdated }: PronunciationLabProps) {
  const { t } = useLanguage();
  const [sentences, setSentences] = useState<PronunciationSentence[]>([]);
  const [attempts, setAttempts] = useState<PronunciationAttempt[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<string>('Tất cả');
  const [activeSentenceId, setActiveSentenceId] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const [listening, setListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [saving, setSaving] = useState(false);
  const [micWarning, setMicWarning] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<{
    transcript: string;
    accuracy: number;
    score: number;
    words: PronunciationWordResult[];
  } | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const silenceTimerRef = useRef<number | null>(null);
  const finalSegmentsRef = useRef<string[]>([]);
  const latestInterimRef = useRef<string>('');
  const bestConfidenceRef = useRef<number>(0);
  const submittedForSessionRef = useRef<boolean>(false);

  const speechSupported =
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition
    );

  const loadData = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) return;
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const [sentRes, attRes] = await Promise.all([
        fetch('/api/pronunciation/sentences', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/pronunciation/attempts', { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      if (sentRes.ok) {
        const data = await sentRes.json();
        const list: PronunciationSentence[] = data.sentences || [];
        setSentences(list);
        if (list.length > 0) {
          setActiveSentenceId((prev) => prev || list[0].id);
        }
      }
      if (attRes.ok) {
        const data = await attRes.json();
        setAttempts(data.attempts || []);
      }
    } catch {
      showToast('Không thể tải dữ liệu luyện thuật ngữ IT.', 'warning');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    void loadData();
    return () => {
      if (silenceTimerRef.current) window.clearTimeout(silenceTimerRef.current);
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, [loadData]);

  const filteredSentences =
    selectedLevel === 'Tất cả' ? sentences : sentences.filter((s) => s.level === selectedLevel);
  const activeSentence =
    filteredSentences.find((s) => s.id === activeSentenceId) || filteredSentences[0] || sentences[0] || null;

  const handleSpeakSample = () => {
    if (!activeSentence || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast(t('Trình duyệt không hỗ trợ phát giọng mẫu.', 'Speech synthesis is not supported.'), 'warning');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(activeSentence.text);
    utter.lang = 'en-US';
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  };

  const finalizeAndScore = useCallback(
    async (sentence: PronunciationSentence) => {
      if (submittedForSessionRef.current) return;
      submittedForSessionRef.current = true;
      if (silenceTimerRef.current) {
        window.clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }

      const combined = [...finalSegmentsRef.current, latestInterimRef.current]
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();

      setListening(false);

      if (!combined) {
        setMicWarning(
          t(
            'Chưa thu được giọng đọc từ micro. Vui lòng kiểm tra micro trên máy rồi bấm Đọc & Chấm điểm lại nhé.',
            'No speech detected from microphone. Please check your mic and try again.'
          )
        );
        return;
      }

      const conf = bestConfidenceRef.current > 0 ? bestConfidenceRef.current : 0.8;
      const preview = scorePronunciation(sentence.text, combined, conf);
      setLastResult({
        transcript: combined,
        accuracy: preview.accuracy,
        score: preview.score,
        words: preview.words,
      });

      const user = auth.currentUser;
      if (!user) return;
      setSaving(true);
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/pronunciation/attempts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            sentenceId: sentence.id,
            transcript: combined,
            confidence: conf,
          }),
        });
        const data = await res.json();
        if (res.ok && data.attempt) {
          setLastResult({
            transcript: data.attempt.transcript,
            accuracy: data.attempt.accuracy,
            score: data.attempt.score,
            words: data.words || preview.words,
          });
          setAttempts((prev) => [data.attempt, ...prev].slice(0, 20));
          if (typeof data.streakDays === 'number' && typeof data.courseProgress === 'number') {
            onProgressUpdated?.(data.streakDays, data.courseProgress);
          }
          showToast(t(`Điểm thuật ngữ IT AI: ${data.attempt.score}/100!`, `AI Tech Voice Score: ${data.attempt.score}/100!`));
        }
      } catch {
        showToast(t('Đã chấm điểm nhưng chưa lưu được lịch sử.', 'Scored, but could not save history.'), 'warning');
      } finally {
        setSaving(false);
      }
    },
    [onProgressUpdated, showToast, t]
  );

  const stopListeningAndScore = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    if (activeSentence) {
      void finalizeAndScore(activeSentence);
    } else {
      setListening(false);
    }
  };

  const handlePracticeSpeech = async () => {
    if (!activeSentence || listening || saving) return;
    const win = window as unknown as Record<string, new () => SpeechRecognitionLike>;
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast(
        t(
          'Vui lòng dùng Google Chrome hoặc Microsoft Edge để sử dụng phòng luyện thuật ngữ AI.',
          'Please use Google Chrome or Microsoft Edge for AI voice scoring.'
        ),
        'warning'
      );
      return;
    }

    setMicWarning(null);
    setLastResult(null);
    setLiveTranscript('');
    finalSegmentsRef.current = [];
    latestInterimRef.current = '';
    bestConfidenceRef.current = 0;
    submittedForSessionRef.current = false;

    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((tr) => tr.stop());
      } catch {
        setMicWarning(
          t(
            'Trình duyệt chưa được cấp quyền Micro. Vui lòng bấm cho phép Micro trên thanh địa chỉ.',
            'Microphone access denied. Please allow microphone permission.'
          )
        );
        return;
      }
    }

    const recognition = new SpeechRec();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;
    recognitionRef.current = recognition;

    const currentSentence = activeSentence;
    setListening(true);

    recognition.onresult = (event) => {
      const finals: string[] = [];
      let interim = '';

      for (let i = 0; i < event.results.length; i += 1) {
        const res = event.results[i];
        if (!res || res.length === 0) continue;

        let bestAlt = res[0];
        let bestScore = scorePronunciation(currentSentence.text, bestAlt.transcript, bestAlt.confidence).score;
        for (let k = 1; k < res.length; k += 1) {
          const alt = res[k];
          const s = scorePronunciation(currentSentence.text, alt.transcript, alt.confidence).score;
          if (s > bestScore) {
            bestAlt = alt;
            bestScore = s;
          }
        }

        const text = (bestAlt.transcript || '').trim();
        if (!text) continue;

        if (res.isFinal) {
          finals.push(text);
          if (bestAlt.confidence > bestConfidenceRef.current) {
            bestConfidenceRef.current = bestAlt.confidence;
          }
        } else {
          interim = interim ? `${interim} ${text}` : text;
        }
      }

      finalSegmentsRef.current = finals;
      latestInterimRef.current = interim;

      const displayNow = [...finals, interim].join(' ').replace(/\s+/g, ' ').trim();
      setLiveTranscript(displayNow);

      if (displayNow) {
        if (silenceTimerRef.current) window.clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = window.setTimeout(() => {
          try {
            recognition.stop();
          } catch {
            // ignore
          }
          void finalizeAndScore(currentSentence);
        }, 1600);
      }
    };

    recognition.onerror = (ev) => {
      if (ev.error === 'aborted') return;
      if (silenceTimerRef.current) window.clearTimeout(silenceTimerRef.current);
      setListening(false);
      submittedForSessionRef.current = true;
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        setMicWarning(t('Trình duyệt chưa cấp quyền Micro.', 'Microphone permission blocked.'));
      } else if (ev.error === 'network') {
        setMicWarning(t('Kết nối nhận diện giọng nói tạm gián đoạn. Vui lòng thử lại.', 'Speech recognition network error.'));
      } else {
        setMicWarning(t('Chưa nghe rõ giọng đọc từ micro. Vui lòng nói rõ hơn và thử lại.', 'Voice not clear. Please try again.'));
      }
    };

    recognition.onend = () => {
      if (!submittedForSessionRef.current) {
        void finalizeAndScore(currentSentence);
      }
    };

    try {
      recognition.start();
    } catch {
      setListening(false);
      setMicWarning(t('Không thể khởi động micro lúc này. Vui lòng tải lại trang.', 'Could not start microphone.'));
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
        {t('Đang tải phòng luyện thuật ngữ IT (AI Voice Lab)...', 'Loading IT Terminology AI Lab...')}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-naha-fade">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] flex items-center gap-2">
            <Cpu className="h-6 w-6 text-[#2563EB]" />{' '}
            {t('Luyện Thuật Ngữ & Tiếng Anh Chuyên Ngành IT (AI Lab)', 'IT Terminology & Tech English AI Lab')}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {t(
              'Luyện đọc chuẩn thuật ngữ Phần cứng, Mạng máy tính, MOS & Lập trình giúp tự tin đọc tài liệu và phỏng vấn IT.',
              'Practice real Hardware, Networking, Office & Coding terms with instant AI feedback.'
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-[#0F172A] text-[#06B6D4]'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-[#2563EB]'
              }`}
            >
              {lvl === 'Tất cả' ? t('Tất cả', 'All') : lvl}
            </button>
          ))}
        </div>
      </div>

      {!speechSupported && (
        <div className="rounded-2xl bg-cyan-50 border border-cyan-200 p-4 text-sm text-slate-800">
          {t(
            'Trình duyệt hiện tại chưa hỗ trợ chấm giọng đọc trực tiếp. Vui lòng mở bằng Google Chrome hoặc Microsoft Edge.',
            'Browser speech recognition is unavailable. Please use Google Chrome or Microsoft Edge.'
          )}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2 max-h-[540px] overflow-y-auto">
          <h2 className="text-xs font-bold uppercase text-slate-500 px-2 pb-1">
            {t('Chọn mẫu câu thuật ngữ IT (12 mẫu)', 'Select Tech Phrase (12 Phrases)')}
          </h2>
          {filteredSentences.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setActiveSentenceId(s.id);
                setLastResult(null);
                setMicWarning(null);
                setLiveTranscript('');
              }}
              className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                activeSentence?.id === s.id
                  ? 'bg-blue-50/80 border-[#2563EB]'
                  : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#0F172A] text-[#06B6D4] mb-1">
                {s.level}
              </span>
              <p className="text-sm font-semibold text-slate-900 leading-snug">{s.text}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2 space-y-6">
          {activeSentence && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-cyan-100 text-[#0E7490] text-xs font-bold">
                  {t('Nhóm', 'Track')}: {activeSentence.level}
                </span>
                <span className="text-xs font-semibold text-slate-500">IT English Standard</span>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-2">
                <p className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-relaxed">
                  {lastResult
                    ? lastResult.words.map((w, idx) => (
                        <span
                          key={idx}
                          className={`inline-block mr-2 px-1.5 py-0.5 rounded-lg ${
                            w.correct ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {w.word}
                        </span>
                      ))
                    : activeSentence.text}
                </p>
                <p className="text-sm text-slate-600">{activeSentence.meaning}</p>
                <p className="text-xs text-[#2563EB] font-medium pt-1">
                  {t('Mẹo phát âm thuật ngữ', 'Pronunciation tip')}: {activeSentence.tip}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleSpeakSample}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-bold px-4 py-2.5 text-sm transition cursor-pointer"
                >
                  <Volume2 className="h-4 w-4 text-[#2563EB]" /> {t('Nghe mẫu', 'Listen Sample')}
                </button>
                {!listening ? (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handlePracticeSpeech()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 font-bold px-5 py-2.5 text-sm text-white transition cursor-pointer shadow-sm"
                  >
                    <Mic className="h-4 w-4 text-[#06B6D4]" />
                    {saving ? t('Đang chấm điểm...', 'Scoring...') : t('Đọc & Chấm điểm AI', 'Speak & AI Check')}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopListeningAndScore}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 font-bold px-5 py-2.5 text-sm text-[#06B6D4] transition animate-pulse cursor-pointer"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                    {t('Dừng & Chấm điểm', 'Stop & Score')}
                  </button>
                )}
              </div>

              {listening && (
                <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-[#0F172A]">
                  <p className="font-bold text-xs uppercase tracking-wider text-[#2563EB] mb-1">
                    {t('Đang lắng nghe micro... (tự chấm khi bạn đọc xong)', 'Listening... (auto-scores after you pause)')}
                  </p>
                  <p className="italic text-slate-700">
                    {liveTranscript
                      ? `“${liveTranscript}”`
                      : t('Hãy đọc to, rõ câu thuật ngữ IT ở trên...', 'Speak the IT phrase clearly...')}
                  </p>
                </div>
              )}

              {micWarning && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900 font-medium">
                  {micWarning}
                </div>
              )}

              {lastResult && (
                <div className="rounded-2xl border border-cyan-300 bg-cyan-50/60 p-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Award className="h-5 w-5 text-[#2563EB]" />
                      {t('Kết quả luyện thuật ngữ IT', 'AI Scoring Result')}
                    </span>
                    <span className="text-2xl font-extrabold text-[#0F172A]">{lastResult.score} / 100</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {t('Độ chính xác từng từ', 'Word accuracy')}: <strong>{lastResult.accuracy}%</strong> •{' '}
                    {t('AI nghe được', 'Transcript')}: <span className="italic">“{lastResult.transcript}”</span>
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 mb-4">
              <History className="h-4 w-4 text-[#2563EB]" /> {t('Lịch sử luyện tập gần đây', 'Recent Practice History')}
            </h3>
            {attempts.length === 0 ? (
              <p className="text-sm text-slate-400">
                {t('Bạn chưa có lượt luyện nào. Hãy bấm “Đọc & Chấm điểm AI”!', 'No attempts yet. Click “Speak & AI Check” to begin!')}
              </p>
            ) : (
              <div className="space-y-2.5">
                {attempts.slice(0, 6).map((a) => (
                  <div
                    key={a.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-800 truncate">{a.sentence}</p>
                      <p className="text-xs text-slate-500 truncate">
                        {t('Bạn đọc', 'Spoken')}: “{a.transcript}”
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#0F172A] text-[#06B6D4] text-xs font-extrabold shrink-0">
                      {a.score}/100 ({a.accuracy}%)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
