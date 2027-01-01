import React, { useId } from 'react';

interface OriasLogoProps {
  /** Ukuran ikon persegi dalam piksel (default 28) */
  size?: number;
  /** Mode render: 'glossy' mengikuti gaya 3D prism orias-ui, 'flat' untuk ukuran sangat kecil/monokrom */
  variant?: 'glossy' | 'flat';
  /** Tampilkan wordmark gaya ekosistem ('Orias Metafisika') di samping ikon */
  showWordmark?: boolean;
  /** Label sub-ekosistem di samping wordmark 'Orias' (default 'Metafisika') */
  productLabel?: string;
  className?: string;
}

/**
 * OriasLogo (Star-Orb Mark)
 * Identitas visual Orias Metafisika: bulan sabit Amethyst (#6A3EE6),
 * bintang 4 sudut Citrine (#FFD426), dan lengkung orbit Ice Blue (#49A6F2).
 */
export const OriasLogo: React.FC<OriasLogoProps> = ({
  size = 28,
  variant = 'glossy',
  showWordmark = false,
  productLabel = 'Metafisika',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const isGlossy = variant === 'glossy';

  const mark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={showWordmark ? 'shrink-0' : `shrink-0 ${className}`.trim()}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`orias-amethyst-${uid}`}
          x1="10"
          y1="10"
          x2="48"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8B64FF" />
          <stop offset="55%" stopColor="#6A3EE6" />
          <stop offset="100%" stopColor="#4820B8" />
        </linearGradient>
        <linearGradient
          id={`orias-citrine-${uid}`}
          x1="22"
          y1="14"
          x2="52"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFF08A" />
          <stop offset="50%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient
          id={`orias-ice-${uid}`}
          x1="12"
          y1="22"
          x2="36"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#76C4FF" />
          <stop offset="100%" stopColor="#3894E8" />
        </linearGradient>
        {isGlossy && (
          <filter
            id={`orias-shadow-${uid}`}
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
          >
            <feDropShadow
              dx="0"
              dy="2.5"
              stdDeviation="2.2"
              floodColor="#5227CC"
              floodOpacity="0.26"
            />
          </filter>
        )}
      </defs>

      <g filter={isGlossy ? `url(#orias-shadow-${uid})` : undefined}>
        {/* Bulan sabit Amethyst membentuk siluet huruf O */}
        <path
          d="M 43 11.5 A 22 22 0 1 0 53.2 38 A 16.5 16.5 0 1 1 43 11.5 Z"
          fill={`url(#orias-amethyst-${uid})`}
        />
        {isGlossy && (
          <path
            d="M 14.5 29 A 19 19 0 0 1 35 12.2"
            stroke="#FFFFFF"
            strokeOpacity="0.34"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}

        {/* Lengkung orbit aksen Ice Blue */}
        <path
          d="M 14 21.5 A 22.5 22.5 0 0 1 34.5 9.8"
          stroke={`url(#orias-ice-${uid})`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Bintang 4 sudut Citrine Gold */}
        <path
          d="M36.5 13.5 C38.3 25 42 28.8 53.5 30.5 C42 32.3 38.3 36 36.5 47.5 C34.7 36 31 32.3 19.5 30.5 C31 28.8 34.7 25 36.5 13.5 Z"
          fill={`url(#orias-citrine-${uid})`}
          stroke={isGlossy ? '#D99B00' : 'none'}
          strokeOpacity={isGlossy ? 0.35 : 0}
          strokeWidth={isGlossy ? 0.9 : 0}
          strokeLinejoin="round"
        />
        {isGlossy && (
          <path
            d="M36.5 17.8 C37.5 24.4 39.6 26.8 45.2 28.4 C39.1 28.7 37.2 26.4 36.5 17.8 Z"
            fill="#FFFFFF"
            fillOpacity="0.65"
          />
        )}
        <circle
          cx="36.5"
          cy="30.5"
          r="2.6"
          fill="#FFFFFF"
          fillOpacity={isGlossy ? 0.88 : 0.5}
        />
      </g>
    </svg>
  );

  if (!showWordmark) {
    return mark;
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className}`.trim()}>
      {mark}
      <span className="inline-flex items-baseline gap-1.5 leading-none">
        <span className="font-display text-base font-extrabold tracking-tight text-[#1A1429]">
          Orias
        </span>
        {productLabel && (
          <span className="text-xs font-semibold text-[#5227CC]">
            {productLabel}
          </span>
        )}
      </span>
    </span>
  );
};
