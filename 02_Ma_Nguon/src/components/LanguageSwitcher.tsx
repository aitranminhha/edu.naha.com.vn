import { useLanguage } from '../lib/i18n';

export function FlagVN({ className = 'h-3.5 w-5 rounded-[3px] shrink-0 shadow-xs' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#DA251D" />
      <path
        d="M12 3.4L13.15 6.92H16.85L13.85 9.1L15 12.62L12 10.44L9 12.62L10.15 9.1L7.15 6.92H10.85L12 3.4Z"
        fill="#FFCE00"
      />
    </svg>
  );
}

export function FlagEN({ className = 'h-3.5 w-5 rounded-[3px] shrink-0 shadow-xs' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.8" />
    </svg>
  );
}

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function LanguageSwitcher({ variant = 'light', compact = false }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  const containerCls =
    variant === 'dark'
      ? 'inline-flex items-center rounded-full bg-slate-800/90 border border-slate-700 p-0.5'
      : 'inline-flex items-center rounded-full bg-slate-100 border border-slate-200 p-0.5';

  const activeCls =
    variant === 'dark'
      ? 'bg-[#2563EB] text-white shadow-xs'
      : 'bg-[#0F172A] text-[#06B6D4] shadow-xs';

  const inactiveCls =
    variant === 'dark'
      ? 'text-slate-300 hover:text-white'
      : 'text-slate-600 hover:text-[#0F172A]';

  return (
    <div className={containerCls} role="group" aria-label="Chuyển đổi ngôn ngữ Việt / Anh">
      <button
        type="button"
        onClick={() => setLang('vi')}
        title="Tiếng Việt"
        className={`inline-flex items-center gap-1.5 rounded-full font-bold transition cursor-pointer ${
          compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
        } ${lang === 'vi' ? activeCls : inactiveCls}`}
      >
        <FlagVN className="h-3 w-4 rounded-[2px] shrink-0" />
        <span>VI</span>
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        title="English"
        className={`inline-flex items-center gap-1.5 rounded-full font-bold transition cursor-pointer ${
          compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
        } ${lang === 'en' ? activeCls : inactiveCls}`}
      >
        <FlagEN className="h-3 w-4 rounded-[2px] shrink-0" />
        <span>EN</span>
      </button>
    </div>
  );
}
