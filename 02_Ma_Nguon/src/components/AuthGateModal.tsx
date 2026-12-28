import { ArrowRight, ExternalLink, GraduationCap, PenTool, ShieldCheck, X } from 'lucide-react';
import { NahaLogo } from './NahaLogo';
import { getStandaloneBrowserUrl, isEmbeddedWebview } from '../lib/firebase';
import { useLanguage } from '../lib/i18n';

interface AuthGateModalProps {
  open: boolean;
  signingIn: boolean;
  errorMessage: string | null;
  needsStandaloneBrowser: boolean;
  onClose: () => void;
  onSignInGoogle: () => void;
}

export function AuthGateModal({
  open,
  signingIn,
  errorMessage,
  needsStandaloneBrowser,
  onClose,
  onSignInGoogle,
}: AuthGateModalProps) {
  const { t } = useLanguage();
  if (!open) return null;

  const embedded = isEmbeddedWebview();
  const standaloneUrl = getStandaloneBrowserUrl();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-naha-fade">
        <div className="h-1.5 w-full naha-tech-bar" />
        <div className="p-7 sm:p-8 relative">
          <button
            type="button"
            aria-label={t('Đóng cửa sổ đăng nhập', 'Close sign-in modal')}
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-col items-center text-center mb-6">
            <NahaLogo className="h-14 w-14 rounded-2xl shadow-lg mb-4" />
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              {t('Đăng nhập Hệ thống LMS NAHA EDU', 'Sign in to NAHA EDU LMS')}
            </h2>
            <p className="text-sm text-slate-500 mt-1.5">
              {t(
                'Sử dụng tài khoản Google để truy cập cổng học tập thực chiến, làm bài thi trắc nghiệm IT, nộp bài Lab và đồng bộ điểm số.',
                'Sign in with Google to access practical labs, timed IT exams, project submissions, and progress tracking.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 mb-6 text-center">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <GraduationCap className="h-5 w-5 text-[#1E3A8A] mx-auto mb-1" />
              <p className="text-xs font-bold text-slate-900">{t('Học viên', 'Student')}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{t('Thi thử & bài Lab', 'Exams & Labs')}</p>
            </div>
            <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
              <PenTool className="h-5 w-5 text-[#2563EB] mx-auto mb-1" />
              <p className="text-xs font-bold text-slate-900">{t('Giảng viên', 'Instructor')}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{t('Giáo án & chấm Lab', 'Lessons & Grading')}</p>
            </div>
            <div className="rounded-xl bg-cyan-50 border border-cyan-100 p-3">
              <ShieldCheck className="h-5 w-5 text-[#0891B2] mx-auto mb-1" />
              <p className="text-xs font-bold text-slate-900">{t('Quản trị', 'Admin')}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{t('KPI & tuyển sinh', 'KPI & Admissions')}</p>
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mb-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs font-medium text-amber-900"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="button"
            id="google-signin-btn"
            disabled={signingIn}
            onClick={onSignInGoogle}
            className="w-full rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3.5 px-5 text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>
              {signingIn
                ? t('Đang xác thực với Google...', 'Authenticating with Google...')
                : t('Đăng nhập bằng Google', 'Continue with Google')}
            </span>
            <ArrowRight className="h-4 w-4 text-[#06B6D4]" />
          </button>

          {(embedded || needsStandaloneBrowser) && (
            <div className="mt-4 pt-4 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500 mb-2">
                {t(
                  'Nếu trình duyệt nhúng chặn cửa sổ đăng nhập, hãy mở trực tiếp trong tab mới:',
                  'If an embedded browser blocks the sign-in popup, open directly in a new tab:'
                )}
              </p>
              <a
                href={standaloneUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline"
              >
                {t('Mở trình duyệt để đăng nhập', 'Open in Browser to Sign In')} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
