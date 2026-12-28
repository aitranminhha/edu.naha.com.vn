import { useEffect, useRef, useState } from 'react';
import { Mic, RotateCcw, Square, Volume2 } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

export interface RecordedAudioPayload {
  base64: string;
  mime: string;
  durationSec: number;
}

interface SpeakingRecorderProps {
  highlighted?: boolean;
  onAudioChange: (payload: RecordedAudioPayload | null) => void;
}

const MAX_SECONDS = 120;

export function SpeakingRecorder({ highlighted = false, onAudioChange }: SpeakingRecorderProps) {
  const { t } = useLanguage();
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [durationSec, setDurationSec] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const secondsRef = useRef(0);

  const cleanupMedia = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cleanupMedia();
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const startRecording = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setErrorMsg(
        t(
          'Trình duyệt hiện tại chưa hỗ trợ ghi âm. Vui lòng dùng Chrome hoặc Edge.',
          'Audio recording is not supported in this browser. Please use Chrome or Edge.'
        )
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const mimeType = preferredTypes.find((mt) => MediaRecorder.isTypeSupported(mt)) || '';
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 32000 })
        : new MediaRecorder(stream, { audioBitsPerSecond: 32000 });

      chunksRef.current = [];
      secondsRef.current = 0;
      setSeconds(0);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        cleanupMedia();
        setRecording(false);
        const finalMime = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: finalMime });
        const dur = Math.max(1, secondsRef.current);

        if (blob.size > 650000) {
          setErrorMsg(
            t(
              'Bản ghi âm hơi lớn. Vui lòng trình bày ngắn gọn hơn (tối đa 2 phút).',
              'Recording exceeds the size limit (max 2 minutes).'
            )
          );
          onAudioChange(null);
          return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
          const result = String(reader.result || '');
          const base64 = result.includes(',') ? result.split(',')[1] : '';
          if (!base64) {
            setErrorMsg(t('Không thể xử lý tệp ghi âm. Vui lòng thử lại.', 'Could not process audio recording.'));
            return;
          }
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          setPreviewUrl(URL.createObjectURL(blob));
          setDurationSec(dur);
          onAudioChange({
            base64,
            mime: finalMime.split(';')[0] || 'audio/webm',
            durationSec: dur,
          });
        };
        reader.readAsDataURL(blob);
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setRecording(true);

      timerRef.current = window.setInterval(() => {
        secondsRef.current += 1;
        setSeconds(secondsRef.current);
        if (secondsRef.current >= MAX_SECONDS) {
          recorder.stop();
        }
      }, 1000);
    } catch {
      cleanupMedia();
      setRecording(false);
      setErrorMsg(
        t(
          'Không thể truy cập micro. Vui lòng cấp quyền micro trên trình duyệt.',
          'Unable to access microphone. Please grant browser microphone permissions.'
        )
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const resetRecording = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setDurationSec(0);
    setSeconds(0);
    setErrorMsg(null);
    onAudioChange(null);
  };

  const formatSec = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const r = (s % 60).toString().padStart(2, '0');
    return `${m}:${r}`;
  };

  return (
    <div
      className={`rounded-xl border p-4 space-y-3 ${
        highlighted ? 'bg-cyan-50/70 border-[#06B6D4]/60' : 'bg-slate-50 border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
            <Volume2 className="h-4 w-4 text-[#2563EB]" />
            {t(
              `Ghi âm thuyết trình / bảo vệ bài Lab ${highlighted ? '(Khuyên dùng)' : '(Tùy chọn)'}`,
              `Record Lab / Project Pitch Audio ${highlighted ? '(Recommended)' : '(Optional)'}`
            )}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {t(
              'Tối đa 2 phút (02:00). Giảng viên sẽ nghe trực tiếp phần giải trình kỹ thuật của bạn để chấm điểm.',
              'Max 2 minutes (02:00). Your instructor will review your audio explanation.'
            )}
          </p>
        </div>
        <span className="text-xs font-mono font-bold text-[#0F172A] bg-white px-2.5 py-1 rounded-lg border border-slate-200">
          {recording
            ? `${t('Đang ghi', 'Recording')} ${formatSec(seconds)} / 02:00`
            : previewUrl
            ? `${t('Đã ghi', 'Recorded')} ${formatSec(durationSec)}`
            : '00:00 / 02:00'}
        </span>
      </div>

      {errorMsg && (
        <p className="text-xs text-red-700 font-medium bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {!recording && !previewUrl && (
          <button
            type="button"
            onClick={() => void startRecording()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-4 py-2 text-xs transition cursor-pointer"
          >
            <Mic className="h-4 w-4 text-[#06B6D4]" /> {t('Bắt đầu ghi âm', 'Start Recording')}
          </button>
        )}

        {recording && (
          <button
            type="button"
            onClick={stopRecording}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-[#06B6D4] font-bold px-4 py-2 text-xs transition animate-pulse cursor-pointer"
          >
            <Square className="h-3.5 w-3.5 fill-current" /> {t('Dừng ghi âm', 'Stop Recording')}
          </button>
        )}

        {!recording && previewUrl && (
          <>
            <audio controls src={previewUrl} className="h-9 max-w-xs" />
            <button
              type="button"
              onClick={resetRecording}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold px-3 py-2 text-xs transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> {t('Ghi lại', 'Re-record')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
