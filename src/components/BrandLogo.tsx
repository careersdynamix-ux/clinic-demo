import { Link } from 'react-router-dom';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({ variant = 'dark', showTagline = false, className = '' }: BrandLogoProps) {
  const isDark = variant === 'dark';

  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-3 focus:outline-none ${className}`}
      aria-label="Aurelle Dermatology & Wellness Home"
    >
      {/* Original minimalist botanical-architectural emblem */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="17"
          stroke={isDark ? '#71816C' : '#C7AE87'}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M18 8.5C15.2 13.4 13.5 17.6 13.5 21.2C13.5 24.4 15.5 26.8 18 27.5C20.5 26.8 22.5 24.4 22.5 21.2C22.5 17.6 20.8 13.4 18 8.5Z"
          stroke={isDark ? '#26372E' : '#F7F6F1'}
          strokeWidth="1.25"
        />
        <path
          d="M18 14.5V27.5"
          stroke={isDark ? '#71816C' : '#C7AE87'}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[21px] sm:text-[23px] font-medium tracking-[0.14em] uppercase ${
            isDark ? 'text-[#26372E]' : 'text-[#F7F6F1]'
          }`}
        >
          Aurelle
        </span>
        <span
          className={`text-[9px] tracking-[0.24em] uppercase mt-1 ${
            isDark ? 'text-[#747B73]' : 'text-[#E6DED1]/80'
          }`}
        >
          {showTagline ? 'Thoughtful Care · Naturally Confident' : 'Dermatology & Wellness'}
        </span>
      </div>
    </Link>
  );
}
