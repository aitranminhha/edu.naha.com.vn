import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle,
  ClipboardList,
  Clock,
  Cpu,
  CreditCard,
  Flame,
  LayoutDashboard,
  LogOut,
  PenTool,
  Play,
  QrCode,
  Send,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { NahaLogo } from './NahaLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { SpeakingRecorder, type RecordedAudioPayload } from './SpeakingRecorder';
import { PronunciationLab } from './PronunciationLab';
import { CheckoutModal } from './CheckoutModal';
import { auth } from '../lib/firebase';
import { useLanguage } from '../lib/i18n';
import type {
  AppView,
  Assignment,
  ClassRoom,
  Exam,
  ExamAttempt,
  ExamQuestionResult,
  HonorStudent,
  PaymentConfig,
  Submission,
  TuitionOrder,
  UserProfile,
} from '../types';

interface StudentDashboardProps {
  profile: UserProfile;
  classes: ClassRoom[];
  assignments: Assignment[];
  exams: Exam[];
  honors: HonorStudent[];
  mySubmissions: Submission[];
  myAttempts: ExamAttempt[];
  initialTab?: 'overview' | 'homework' | 'exam' | 'pronunciation' | 'grades' | 'tuition';
  onSwitchView: (view: AppView) => void;
  onSignOut: () => void;
  showToast: (msg: string, type?: 'success' | 'warning') => void;
}

export function StudentDashboard({
  profile,
  classes,
  assignments,
  exams,
  honors,
  mySubmissions,
  myAttempts,
  initialTab = 'overview',
  onSwitchView,
  onSignOut,
  showToast,
}: StudentDashboardProps) {
  const { t } = useLanguage();
  const [tab, setTab] = useState<'overview' | 'homework' | 'exam' | 'pronunciation' | 'grades' | 'tuition'>(
    initialTab
  );
  const visibleAssignments = useMemo(() => {
    if (!profile.enrolledClassId) return assignments;
    return assignments.filter(
      (a) => !a.classId || a.classId === 'ALL' || a.classId === profile.enrolledClassId
    );
  }, [assignments, profile.enrolledClassId]);

  const [selectedExamId, setSelectedExamId] = useState<string>('');
  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(300);
  const [savingExam, setSavingExam] = useState(false);
  const [serverResults, setServerResults] = useState<Record<string, ExamQuestionResult>>({});
  const [submittedAttempt, setSubmittedAttempt] = useState<ExamAttempt | null>(null);

  const [activeAssignment, setActiveAssignment] = useState<Assignment | null>(null);
  const [submissionText, setSubmissionText] = useState('');
  const [recordedAudio, setRecordedAudio] = useState<RecordedAudioPayload | null>(null);
  const [submittingHomework, setSubmittingHomework] = useState(false);

  const [myOrders, setMyOrders] = useState<TuitionOrder[]>([]);
  const [paymentConfig, setPaymentConfig] = useState<PaymentConfig | null>(null);
  const [checkoutOrder, setCheckoutOrder] = useState<TuitionOrder | null>(null);

  const loadOrders = async () => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const [ordersRes, cfgRes] = await Promise.all([
        fetch('/api/orders/mine', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/payment/config'),
      ]);
      if (ordersRes.ok) {
        const d = await ordersRes.json();
        setMyOrders(d.orders || []);
      }
      if (cfgRes.ok) {
        setPaymentConfig(await cfgRes.json());
      }
    } catch {
      // ignore transient error
    }
  };

  useEffect(() => {
    if (tab === 'tuition') {
      void loadOrders();
    }
  }, [tab]);

  const activeExam = useMemo(() => {
    if (selectedExamId) {
      return exams.find((e) => e.id === selectedExamId) || exams[0] || null;
    }
    return exams[0] || null;
  }, [exams, selectedExamId]);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  const submitExamToServer = async (autoTimedOut = false) => {
    if (!activeExam || examSubmitted || savingExam) return;
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    setSavingExam(true);
    const timeSpentSeconds = Math.max(0, activeExam.durationSeconds - timeLeft);
    const stringAnswers: Record<string, number> = {};
    for (const [k, v] of Object.entries(answers)) {
      stringAnswers[String(k)] = v;
    }

    try {
      const idToken = await currentUser.getIdToken();
      const res = await fetch(`/api/exams/${encodeURIComponent(activeExam.id)}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          answers: stringAnswers,
          timeSpentSeconds,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || t('Không thể nộp bài thi lúc này.', 'Submission failed.'), 'warning');
        return;
      }

      setServerResults(data.results || {});
      setSubmittedAttempt(data.attempt || null);
      setExamSubmitted(true);
      showToast(
        autoTimedOut
          ? t('Hết giờ làm bài! Hệ thống đã tự động chấm và lưu kết quả.', 'Time is up! Automatically graded.')
          : t(
              `Nộp bài thành công! Bạn đạt ${data.attempt?.scoreTen ?? 0}/10 điểm.`,
              `Submitted! Score: ${data.attempt?.scoreTen ?? 0}/10.`
            ),
        autoTimedOut ? 'warning' : 'success'
      );
    } catch {
      showToast(t('Kết nối tạm gián đoạn khi nộp bài.', 'Connection error while submitting.'), 'warning');
    } finally {
      setSavingExam(false);
    }
  };

  useEffect(() => {
    if (!examStarted || examSubmitted) return;
    if (timeLeft <= 0) {
      void submitExamToServer(true);
      return;
    }
    const timer = window.setInterval(() => {
      setTimeLeft((sec) => Math.max(0, sec - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examStarted, examSubmitted, timeLeft]);

  const startExam = (exam?: Exam) => {
    const target = exam || activeExam;
    if (!target) return;
    setSelectedExamId(target.id);
    setAnswers({});
    setServerResults({});
    setSubmittedAttempt(null);
    setTimeLeft(target.durationSeconds || 300);
    setExamSubmitted(false);
    setExamStarted(true);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const averageScore = useMemo(() => {
    const scores: number[] = [];
    for (const a of myAttempts) {
      if (typeof a.scoreTen === 'number') scores.push(a.scoreTen);
    }
    for (const s of mySubmissions) {
      const parsed = Number(s.score);
      if (s.status === 'graded' && !Number.isNaN(parsed)) scores.push(parsed);
    }
    if (scores.length === 0) return t('Chưa có điểm', 'No scores yet');
    const avg = scores.reduce((sum, n) => sum + n, 0) / scores.length;
    return `${avg.toFixed(1)} / 10`;
  }, [myAttempts, mySubmissions, t]);

  const handleSubmitHomework = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAssignment || submittingHomework) return;
    if (!submissionText.trim() && !recordedAudio) {
      showToast(
        t(
          'Vui lòng nhập nội dung bài Lab/code hoặc ghi âm thuyết trình trước khi gửi.',
          'Please enter your lab report or record an audio pitch first.'
        ),
        'warning'
      );
      return;
    }
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    setSubmittingHomework(true);
    try {
      const idToken = await currentUser.getIdToken();
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          assignmentId: activeAssignment.id,
          content: submissionText.trim().slice(0, 5000),
          ...(recordedAudio
            ? {
                audioBase64: recordedAudio.base64,
                audioMime: recordedAudio.mime,
                audioDurationSec: recordedAudio.durationSec,
              }
            : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || t('Không thể nộp bài lúc này.', 'Submission failed.'), 'warning');
        return;
      }
      setSubmissionText('');
      setRecordedAudio(null);
      setActiveAssignment(null);
      showToast(
        t(
          'Đã nộp bài thành công! Giảng viên NAHA EDU sẽ chấm và phản hồi sớm nhất.',
          'Submitted successfully! Your NAHA EDU instructor will review it shortly.'
        )
      );
    } catch {
      showToast(t('Kết nối tạm gián đoạn khi nộp bài.', 'Network error.'), 'warning');
    } finally {
      setSubmittingHomework(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0F172A] text-white flex flex-col shrink-0">
        <div className="h-1 w-full naha-tech-bar" />
        <div className="p-5 border-b border-slate-800 space-y-3">
          <div className="flex items-center gap-2.5">
            <NahaLogo variant="dark" className="h-9 w-9 rounded-xl shrink-0" />
            <div className="min-w-0">
              <span className="font-extrabold text-base leading-none block">
                NAHA <span className="text-[#06B6D4]">EDU LMS</span>
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5 truncate">{t('Cổng Học viên', 'Student Portal')}</p>
            </div>
          </div>
          <LanguageSwitcher variant="dark" compact />
        </div>

        <nav className="p-3 space-y-1 flex-1">
          {[
            { id: 'overview', label: t('Tổng quan', 'Overview'), icon: LayoutDashboard },
            { id: 'homework', label: t('Bài tập & Lab thực hành', 'Labs & Assignments'), icon: ClipboardList },
            { id: 'exam', label: t('Kỳ thi trực tuyến', 'Online Exams'), icon: Trophy },
            { id: 'pronunciation', label: t('Thuật ngữ IT (AI Lab)', 'IT Terms AI Lab'), icon: Cpu },
            { id: 'grades', label: t('Bảng điểm cá nhân', 'My Grades'), icon: BarChart3 },
            { id: 'tuition', label: t('Học phí & Thanh toán', 'Tuition & VietQR'), icon: CreditCard },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
                tab === item.id
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon className={`h-4 w-4 ${tab === item.id ? 'text-[#06B6D4]' : ''}`} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-800 space-y-1.5">
          {(profile.role === 'TEACHER' || profile.role === 'ADMIN') && (
            <button
              type="button"
              onClick={() => onSwitchView('lms-teacher')}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-[#38BDF8] hover:bg-slate-800 transition cursor-pointer"
            >
              <PenTool className="h-4 w-4" /> {t('Chuyển sang Cổng Giảng viên', 'Instructor Portal')}
            </button>
          )}
          {profile.role === 'ADMIN' && (
            <button
              type="button"
              onClick={() => onSwitchView('lms-admin')}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-[#06B6D4] hover:bg-slate-800 transition cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" /> {t('Chuyển sang Cổng Quản trị', 'Admin Portal')}
            </button>
          )}
          <button
            type="button"
            onClick={() => onSwitchView('public')}
            className="w-full flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#06B6D4] hover:bg-cyan-400 text-[#0F172A] transition cursor-pointer"
          >
            <BookOpen className="h-4 w-4" /> {t('Quay lại Trang chủ', 'Back to Home')}
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:bg-slate-800 transition cursor-pointer"
          >
            <LogOut className="h-4 w-4" /> {t('Đăng xuất', 'Sign Out')} ({profile.email})
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 overflow-y-auto">
        {tab === 'overview' && (
          <div className="max-w-5xl mx-auto space-y-6 animate-naha-fade">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-[#0F172A]">
                  {t('Xin chào', 'Welcome')}, {profile.displayName}!
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  {t(
                    'NAHA EDU — Học thực chiến – Làm chủ công nghệ mỗi ngày.',
                    'NAHA EDU — Learn Hands-On, Master Technology every day.'
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab('exam')}
                className="rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-5 py-2.5 text-sm shadow-sm flex items-center gap-2 self-start cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current text-[#06B6D4]" /> {t('Vào thi thử IT ngay', 'Start IT Mock Test')}
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">
                    {t('Tiến độ', 'Progress')} {profile.enrolledCourseTitle || 'NAHA EDU'}
                  </span>
                  <BookOpen className="h-5 w-5 text-[#1E3A8A]" />
                </div>
                <p className="text-3xl font-extrabold text-[#0F172A]">{profile.courseProgress || 15}%</p>
                <div className="w-full h-2.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, profile.courseProgress || 15)}%` }}
                  />
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] rounded-2xl p-5 text-white shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#38BDF8] uppercase">
                    {t('Chuỗi thực hành (Streak)', 'Practice Streak')}
                  </span>
                  <Flame className="h-6 w-6 text-[#06B6D4]" />
                </div>
                <p className="text-3xl font-extrabold">
                  {profile.streakDays || 1} {t('Ngày', 'Days')}
                </p>
                <p className="text-xs text-slate-200 mt-2">
                  {t(
                    `Hoàn thành 1 bài kiểm tra hôm nay để nâng chuỗi lên ${(profile.streakDays || 1) + 1} ngày!`,
                    `Finish 1 exercise today to reach a ${(profile.streakDays || 1) + 1}-day streak!`
                  )}
                </p>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase">{t('Điểm trung bình', 'Average Score')}</span>
                  <Award className="h-5 w-5 text-[#2563EB]" />
                </div>
                <p className="text-3xl font-extrabold text-[#0F172A]">{averageScore}</p>
                <p className="text-xs text-[#2563EB] font-semibold mt-2">
                  {myAttempts.length} {t('bài thi thử', 'exams')} • {mySubmissions.length} {t('bài Lab đã nộp', 'labs submitted')}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#2563EB]" /> {t('Lịch học & Lớp Lab sắp tới', 'Upcoming Classes & Labs')}
              </h2>
              <div className="divide-y divide-slate-100">
                {classes.length === 0 ? (
                  <p className="py-4 text-sm text-slate-500">
                    {t('Chưa có lịch học nào được cập nhật.', 'No classes scheduled yet.')}
                  </p>
                ) : (
                  classes.map((cls) => (
                    <div key={cls.id} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-bold text-slate-900">
                          {cls.name} — {cls.courseTitle} ({cls.teacherName})
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {cls.schedule} • {cls.location}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          cls.mode === 'Sắp diễn ra'
                            ? 'bg-cyan-100 text-[#0E7490]'
                            : 'bg-[#0F172A] text-[#38BDF8]'
                        }`}
                      >
                        {cls.mode}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {honors.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-[#2563EB]" /> {t('Vinh danh Học viên Xuất sắc', 'Top Learners')}
                  </h2>
                  <span className="text-xs font-semibold text-[#0891B2]">
                    {t('Bảng vàng thành tích NAHA EDU', 'NAHA EDU Honor Roll')}
                  </span>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  {honors.slice(0, 3).map((h) => (
                    <div
                      key={h.id}
                      className={`rounded-xl p-4 border flex items-center gap-3 ${
                        h.rank === 1 ? 'bg-cyan-50/70 border-[#06B6D4]' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="relative shrink-0">
                        <img
                          src={h.avatarUrl}
                          alt={h.name}
                          className="h-12 w-12 rounded-full object-cover border border-white shadow-sm"
                        />
                        <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-[#0F172A] text-[#06B6D4] text-[10px] font-extrabold flex items-center justify-center">
                          #{h.rank}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-slate-900 truncate">{h.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{h.className}</p>
                        <p className="text-xs font-extrabold text-[#2563EB] mt-0.5">{h.score}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'homework' && (
          <div className="max-w-4xl mx-auto space-y-5 animate-naha-fade">
            <div>
              <h1 className="text-2xl font-extrabold text-[#0F172A]">{t('Bài tập & Lab thực hành', 'Labs & Assignments')}</h1>
              <p className="text-sm text-slate-500 mt-0.5">
                {t(
                  'Nộp báo cáo bài Lab, link mã nguồn GitHub hoặc ghi âm bảo vệ đồ án trực tiếp để giảng viên chấm điểm.',
                  'Submit lab reports, code links, or 2-minute project pitches directly for instructor review.'
                )}
              </p>
            </div>
            <div className="space-y-4">
              {visibleAssignments.map((item) => {
                const alreadySubmitted = mySubmissions.find((s) => s.assignmentId === item.id);
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-full bg-[#0F172A] text-[#06B6D4] px-2.5 py-0.5 text-xs font-bold">
                          {item.type}
                        </span>
                        <span className="inline-block rounded-full bg-slate-100 text-slate-700 px-2.5 py-0.5 text-xs font-semibold">
                          {item.className || t('Tất cả các lớp', 'All Classes')}
                        </span>
                        {alreadySubmitted && (
                          <span className="inline-block rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-xs font-bold">
                            {alreadySubmitted.status === 'graded'
                              ? `${t('Đã chấm', 'Graded')} (${alreadySubmitted.score}/10)`
                              : t('Đã nộp • Chờ chấm', 'Submitted • Pending')}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
                      {item.description && <p className="text-xs text-slate-600 max-w-2xl">{item.description}</p>}
                      <p className="text-xs text-slate-500 pt-1 flex flex-wrap items-center gap-4">
                        <span>{t('Thời lượng', 'Duration')}: {item.duration}</span>
                        <span>{t('Hạn nộp', 'Deadline')}: {item.deadline}</span>
                        <span>{t('GV', 'Instructor')}: {item.teacherName}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveAssignment(item);
                          setSubmissionText('');
                        }}
                        className="rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-4 py-2.5 text-sm transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5 text-[#06B6D4]" />{' '}
                        {alreadySubmitted ? t('Nộp lại bài', 'Resubmit') : t('Nộp bài ngay', 'Submit Now')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'exam' && (
          <div className="max-w-3xl mx-auto animate-naha-fade">
            {!activeExam ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500">
                {t('Hiện chưa có đề thi trắc nghiệm nào được mở.', 'No online exams available right now.')}
              </div>
            ) : !examStarted ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm space-y-5">
                <div className="h-16 w-16 rounded-2xl bg-[#0F172A] text-[#06B6D4] flex items-center justify-center mx-auto">
                  <Trophy className="h-9 w-9" />
                </div>
                <h1 className="text-2xl font-extrabold text-[#0F172A]">{activeExam.title}</h1>
                <p className="text-slate-600 text-sm max-w-lg mx-auto leading-relaxed">{activeExam.description}</p>

                {exams.length > 1 && (
                  <div className="max-w-md mx-auto text-left">
                    <label htmlFor="exam-picker" className="block text-xs font-bold text-slate-600 mb-1.5">
                      {t('Chọn đề thi:', 'Select exam:')}
                    </label>
                    <select
                      id="exam-picker"
                      value={activeExam.id}
                      onChange={(e) => setSelectedExamId(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white outline-none"
                    >
                      {exams.map((ex) => (
                        <option key={ex.id} value={ex.id}>
                          {ex.title} ({ex.questions.length} câu • {Math.round(ex.durationSeconds / 60)} phút)
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <button
                  type="button"
                  id="start-exam-btn"
                  onClick={() => startExam(activeExam)}
                  className="rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-8 py-3.5 shadow-md transition cursor-pointer"
                >
                  {t('Bắt đầu làm bài', 'Start Exam')} ({formatTime(activeExam.durationSeconds)})
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="sticky top-4 z-20 bg-white rounded-2xl border border-slate-200 p-4 shadow-md flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-[#0F172A]">{activeExam.title}</h2>
                    <p className="text-xs text-slate-500">
                      {t('Đã trả lời', 'Answered')}: {Object.keys(answers).length}/{activeExam.questions.length}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`px-3.5 py-1.5 rounded-xl font-mono font-bold text-sm flex items-center gap-1.5 ${
                        timeLeft < 60 ? 'bg-red-100 text-red-700' : 'bg-cyan-100 text-[#0E7490]'
                      }`}
                    >
                      <Clock className="h-4 w-4" /> {formatTime(timeLeft)}
                    </div>
                    {!examSubmitted && (
                      <button
                        type="button"
                        disabled={savingExam}
                        onClick={() => void submitExamToServer(false)}
                        className="rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-4 py-1.5 text-sm transition cursor-pointer"
                      >
                        {savingExam ? t('Đang chấm...', 'Grading...') : t('Nộp bài', 'Submit')}
                      </button>
                    )}
                  </div>
                </div>

                {examSubmitted && submittedAttempt && (
                  <div className="bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#2563EB] text-white rounded-2xl p-6 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase font-bold text-[#38BDF8]">
                        {t('Kết quả đã được lưu vào Bảng điểm', 'Saved to your Grades')}
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
                        {t('Bạn đạt', 'Score')}: {submittedAttempt.correctCount} / {submittedAttempt.totalQuestions} (
                        {submittedAttempt.scoreTen}/10)
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => startExam(activeExam)}
                      className="rounded-xl bg-[#06B6D4] text-[#0F172A] font-bold px-5 py-2.5 text-sm shadow hover:bg-cyan-400 transition cursor-pointer"
                    >
                      {t('Làm lại đề này', 'Retry Exam')}
                    </button>
                  </div>
                )}

                <div className="space-y-5">
                  {activeExam.questions.map((q, index) => {
                    const userAns = answers[q.id];
                    const res = serverResults[String(q.id)];
                    const isCorrect = res?.isCorrect ?? false;
                    return (
                      <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <p className="font-bold text-slate-900 mb-4">
                          <span className="text-[#2563EB]">{t('Câu', 'Q')} {index + 1}:</span> {q.question}
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {q.options.map((opt, optIdx) => {
                            let btnClass = 'border-slate-200 hover:border-[#2563EB] hover:bg-blue-50/40';
                            if (userAns === optIdx) {
                              btnClass = 'border-[#2563EB] bg-blue-50 ring-2 ring-blue-200 font-semibold';
                            }
                            if (examSubmitted && res) {
                              if (optIdx === res.correct) {
                                btnClass = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold';
                              } else if (userAns === optIdx && !isCorrect) {
                                btnClass = 'border-red-500 bg-red-50 text-red-900';
                              } else {
                                btnClass = 'border-slate-200 opacity-60';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={examSubmitted}
                                onClick={() => setAnswers({ ...answers, [q.id]: optIdx })}
                                className={`text-left px-4 py-3 rounded-xl border text-sm transition flex items-center justify-between cursor-pointer disabled:cursor-default ${btnClass}`}
                              >
                                <span>
                                  {String.fromCharCode(65 + optIdx)}. {opt}
                                </span>
                                {examSubmitted && res && optIdx === res.correct && (
                                  <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                        {examSubmitted && res && (
                          <div
                            className={`mt-4 p-4 rounded-xl text-sm ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                                : 'bg-cyan-50 text-slate-900 border border-cyan-200'
                            }`}
                          >
                            <p className="font-bold mb-1">
                              {isCorrect
                                ? t('Chính xác!', 'Correct!')
                                : `${t('Chưa đúng. Đáp án đúng là', 'Incorrect. Correct answer:')} ${String.fromCharCode(65 + res.correct)}.`}
                            </p>
                            <p className="text-xs leading-relaxed">{res.explanation}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'grades' && (
          <div className="max-w-5xl mx-auto space-y-6 animate-naha-fade">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h1 className="text-2xl font-extrabold text-[#0F172A] mb-1">{t('Bảng điểm cá nhân', 'My Grades')}</h1>
              <p className="text-sm text-slate-500 mb-5">
                {t(
                  'Tổng hợp điểm bài thi trắc nghiệm IT và bài Lab / Đồ án được giảng viên NAHA EDU chấm.',
                  'Summary of all graded online IT exams, lab reports, and project pitches.'
                )}
              </p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 font-bold">{t('Hạng mục', 'Item')}</th>
                      <th className="py-3 px-4 font-bold">{t('Phân loại', 'Category')}</th>
                      <th className="py-3 px-4 font-bold">{t('Điểm số', 'Score')}</th>
                      <th className="py-3 px-4 font-bold">{t('Nhận xét / Chi tiết', 'Feedback / Details')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {myAttempts.map((att) => (
                      <tr key={att.id}>
                        <td className="py-3.5 px-4 font-semibold text-slate-900">{att.examTitle}</td>
                        <td className="py-3.5 px-4">
                          <span className="rounded-full bg-[#0F172A] text-[#06B6D4] px-2.5 py-0.5 text-xs font-bold">
                            {t('Thi trắc nghiệm', 'Online Exam')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-[#2563EB]">{att.scoreTen} / 10</td>
                        <td className="py-3.5 px-4 text-slate-500 text-xs">
                          {t('Đúng', 'Correct')} {att.correctCount}/{att.totalQuestions} •{' '}
                          {new Date(att.submittedAt).toLocaleString('vi-VN')}
                        </td>
                      </tr>
                    ))}
                    {mySubmissions.map((sub) => (
                      <tr key={sub.id}>
                        <td className="py-3.5 px-4 font-semibold text-slate-900">{sub.assignmentTitle}</td>
                        <td className="py-3.5 px-4">
                          <span className="rounded-full bg-blue-100 text-[#1E3A8A] px-2.5 py-0.5 text-xs font-bold">
                            {t('Bài Lab / Đồ án', 'Lab / Project')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-bold">
                          {sub.status === 'graded' ? (
                            <span className="text-emerald-700">{sub.score} / 10</span>
                          ) : (
                            <span className="text-[#0891B2]">{t('Đang chờ chấm', 'Pending')}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 text-xs">
                          {sub.status === 'graded'
                            ? sub.feedback || t('Hoàn thành tốt bài thực hành.', 'Great practical work!')
                            : t('Đã gửi tới giảng viên phụ trách.', 'Sent to instructor.')}
                        </td>
                      </tr>
                    ))}
                    {myAttempts.length === 0 && mySubmissions.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-slate-400">
                          {t(
                            'Bạn chưa có điểm nào. Hãy thử làm bài thi trắc nghiệm IT hoặc nộp bài Lab!',
                            'No grades yet. Try an IT mock test or submit a lab!'
                          )}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {tab === 'pronunciation' && <PronunciationLab showToast={showToast} />}

        {tab === 'tuition' && (
          <div className="max-w-5xl mx-auto space-y-6 animate-naha-fade">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h1 className="text-2xl font-extrabold text-[#0F172A]">{t('Học phí & Thanh toán', 'Tuition & Payments')}</h1>
                  <p className="text-sm text-slate-500">
                    {t(
                      'Theo dõi các đơn đăng ký khóa học NAHA EDU và thanh toán qua mã VietQR.',
                      'Track your NAHA EDU course registrations and pay via VietQR.'
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSwitchView('public')}
                  className="rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-4 py-2 text-xs transition cursor-pointer"
                >
                  {t('Xem thêm khóa học', 'Browse Courses')}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 font-bold">{t('Mã đơn', 'Code')}</th>
                      <th className="py-3 px-4 font-bold">{t('Khóa học', 'Course')}</th>
                      <th className="py-3 px-4 font-bold">{t('Học phí', 'Amount')}</th>
                      <th className="py-3 px-4 font-bold">{t('Trạng thái', 'Status')}</th>
                      <th className="py-3 px-4 font-bold text-right">{t('Thao tác', 'Action')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {myOrders.map((ord) => (
                      <tr key={ord.id}>
                        <td className="py-3.5 px-4 font-mono font-bold text-[#0F172A]">{ord.code}</td>
                        <td className="py-3.5 px-4 font-semibold text-slate-900">{ord.courseTitle}</td>
                        <td className="py-3.5 px-4 font-bold text-[#2563EB]">
                          {ord.amount.toLocaleString('vi-VN')} đ
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              ord.status === 'paid'
                                ? 'bg-emerald-100 text-emerald-800'
                                : ord.status === 'awaiting_confirmation'
                                ? 'bg-cyan-100 text-[#0E7490]'
                                : ord.status === 'cancelled'
                                ? 'bg-slate-200 text-slate-600'
                                : 'bg-blue-100 text-[#1E3A8A]'
                            }`}
                          >
                            {ord.status === 'paid'
                              ? t('Đã thanh toán', 'Paid')
                              : ord.status === 'awaiting_confirmation'
                              ? t('Chờ xác nhận', 'Awaiting Confirmation')
                              : ord.status === 'cancelled'
                              ? t('Đã hủy', 'Cancelled')
                              : t('Chờ thanh toán', 'Pending')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {(ord.status === 'pending' || ord.status === 'awaiting_confirmation') && (
                            <button
                              type="button"
                              onClick={() => setCheckoutOrder(ord)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-[#06B6D4] font-bold px-3 py-1.5 text-xs cursor-pointer"
                            >
                              <QrCode className="h-3.5 w-3.5" /> {t('Mở mã QR', 'Open QR')}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                    {myOrders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-slate-400">
                          {t(
                            'Bạn chưa có đơn đăng ký học phí nào. Hãy chọn khóa học ở Trang chủ để đăng ký & thanh toán!',
                            'No tuition orders yet.'
                          )}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Homework / Lab Submission Modal */}
      {activeAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl relative animate-naha-fade my-8">
            <div className="h-1.5 w-full naha-tech-bar" />
            <div className="p-6 relative">
              <button
                type="button"
                aria-label={t('Đóng hộp thoại nộp bài', 'Close submission modal')}
                onClick={() => {
                  setActiveAssignment(null);
                  setRecordedAudio(null);
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="text-xs font-bold uppercase text-[#2563EB]">{t('Nộp bài thực hành NAHA EDU', 'Submit Lab / Assignment')}</span>
              <h3 className="text-xl font-extrabold text-[#0F172A] mt-1">{activeAssignment.title}</h3>
              {activeAssignment.description && (
                <p className="text-xs text-slate-600 mt-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  {activeAssignment.description}
                </p>
              )}
              <form onSubmit={handleSubmitHomework} className="mt-4 space-y-4">
                <SpeakingRecorder
                  highlighted={
                    activeAssignment.title.toLowerCase().includes('ghi âm') ||
                    activeAssignment.title.toLowerCase().includes('bảo vệ') ||
                    activeAssignment.type.toLowerCase().includes('thực hành')
                  }
                  onAudioChange={setRecordedAudio}
                />
                <div>
                  <label htmlFor="submission-content" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t('Nội dung bài làm / Link GitHub / Báo cáo Lab', 'Submission Text / GitHub Link / Lab Report')}
                  </label>
                  <textarea
                    id="submission-content"
                    rows={5}
                    maxLength={5000}
                    placeholder={t(
                      'Nhập báo cáo bài Lab, công thức, sơ đồ IP hoặc dán link GitHub dự án tại đây...',
                      'Enter your lab report, formulas, subnet plan, or GitHub repo link...'
                    )}
                    value={submissionText}
                    onChange={(e) => setSubmissionText(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveAssignment(null);
                      setRecordedAudio(null);
                    }}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    {t('Hủy', 'Cancel')}
                  </button>
                  <button
                    type="submit"
                    disabled={submittingHomework}
                    className="rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-5 py-2.5 text-sm transition cursor-pointer"
                  >
                    {submittingHomework ? t('Đang gửi bài...', 'Submitting...') : t('Gửi bài cho Giảng viên', 'Submit to Instructor')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <CheckoutModal
        open={Boolean(checkoutOrder)}
        order={checkoutOrder}
        paymentConfig={paymentConfig}
        onClose={() => setCheckoutOrder(null)}
        onOrderUpdated={(updated) => {
          setMyOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
        }}
        showToast={showToast}
      />
    </div>
  );
}
