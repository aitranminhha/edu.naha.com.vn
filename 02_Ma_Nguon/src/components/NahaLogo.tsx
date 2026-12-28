interface NahaLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function NahaLogo({ variant = 'light', className = 'h-11 w-11' }: NahaLogoProps) {
  const clipId = variant === 'dark' ? 'nahaClipDark' : 'nahaClipLight';
  const bgId = variant === 'dark' ? 'nahaBgDark' : 'nahaBgLight';
  const cyanId = variant === 'dark' ? 'nahaCyanDark' : 'nahaCyanLight';

  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NAHA EDU Logo"
    >
      <defs>
        <clipPath id={clipId}>
          <rect width="64" height="64" rx="16" />
        </clipPath>
        <linearGradient id={bgId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={variant === 'dark' ? '#1E3A8A' : '#0F172A'} />
          <stop offset="55%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id={cyanId} x1="12" y1="12" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" fill={`url(#${bgId})`} />
        <path d="M0 46C18 40 46 40 64 46V64H0V46Z" fill="#06B6D4" fillOpacity="0.18" />
        <circle cx="52" cy="14" r="3" fill={`url(#${cyanId})`} />
        <path d="M40 14H49" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.75" />
        <path
          d="M13 28L9 32L13 36"
          stroke="#06B6D4"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M51 28L55 32L51 36"
          stroke="#06B6D4"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M20 45V19H25.8L38.2 35.8V19H44V45H38.4L25.8 28V45H20Z" fill="#FFFFFF" />
        <rect x="20" y="49" width="24" height="3.2" rx="1.6" fill={`url(#${cyanId})`} />
      </g>
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#38BDF8"
        strokeOpacity={variant === 'dark' ? '0.5' : '0.35'}
        strokeWidth="1.5"
      />
    </svg>
  );
}
