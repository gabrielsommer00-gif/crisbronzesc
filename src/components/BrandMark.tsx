import React, { useEffect, useState } from 'react';
import { Sun } from 'lucide-react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  customLogoUrl?: string;
  showSunEmblem?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const GoldenSunEmblem: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="10.5" stroke="#C58A32" strokeWidth="1.6" />
    <circle cx="32" cy="32" r="5" fill="#C58A32" fillOpacity="0.18" stroke="#C58A32" strokeWidth="1.1" />
    <path
      d="M32 6V15M32 49V58M6 32H15M49 32H58M13.6 13.6L20 20M44 44L50.4 50.4M50.4 13.6L44 20M20 44L13.6 50.4"
      stroke="#C58A32"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
    <path
      d="M22.1 8L24.8 14.6M39.2 49.4L41.9 56M8 41.9L14.6 39.2M49.4 24.8L56 22.1M8 22.1L14.6 24.8M49.4 39.2L56 41.9M41.9 8L39.2 14.6M24.8 49.4L22.1 56"
      stroke="#C58A32"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeOpacity="0.8"
    />
  </svg>
);

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  customLogoUrl,
  showSunEmblem = true,
  size = 'md',
}) => {
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setLogoError(false);
  }, [customLogoUrl]);

  if (customLogoUrl && !logoError) {
    const heightClass = size === 'sm' ? 'h-8' : size === 'lg' ? 'h-14 sm:h-16' : 'h-10';
    return (
      <img
        src={customLogoUrl}
        alt="Cris Bronze"
        referrerPolicy="no-referrer"
        onError={() => setLogoError(true)}
        className={`${heightClass} w-auto object-contain shrink-0`}
      />
    );
  }

  const textColor = variant === 'light' ? 'text-white' : 'text-[#650817]';
  const fontSize =
    size === 'sm'
      ? 'text-[1.35rem]'
      : size === 'lg'
        ? 'text-3xl sm:text-4xl'
        : 'text-2xl';
  const sunSize = size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
      {showSunEmblem && <GoldenSunEmblem className={`${sunSize} shrink-0`} />}
      <span
        className={`font-display font-semibold tracking-[0.04em] ${fontSize} ${textColor} leading-none`}
      >
        Cris Bronze
      </span>
    </span>
  );
};

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  style?: React.CSSProperties;
  onLoad?: () => void;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
  style,
  onLoad,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E9DED0] via-[#F5F0E9] to-[#E9DED0] text-[#650817] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sun className="w-7 h-7 text-[#C58A32] mb-2 opacity-90" />
        <span className="font-display text-lg tracking-wide text-[#650817]">
          {fallbackTitle || 'Cris Bronze'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      onLoad={onLoad}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      style={style}
      className={className}
    />
  );
};

/**
 * Full-detail metallic gold vector logo matching the official Cris Bronzeamento identity
 * (rising sun arc with tapered rays, script "Cris", "BRONZEAMENTO", golden teardrop divider,
 * and "PELE DOURADA / O ANO TODO").
 */
export const CrisBronzeHeroLogo: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-[420px] h-auto',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const idScript = `${uid}-cbGoldScript`;
  const idSun = `${uid}-cbGoldSun`;
  const idSub = `${uid}-cbGoldSub`;
  const idLineL = `${uid}-cbGoldLineLeft`;
  const idLineR = `${uid}-cbGoldLineRight`;
  const idDrop = `${uid}-cbGoldDrop`;
  const idShadow = `${uid}-cbSoftShadow`;
  const idSparkle = `${uid}-cbSparkle`;

  return (
  <svg
    viewBox="0 0 540 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Cris Bronzeamento — Pele dourada o ano todo"
  >
    <defs>
      <linearGradient id={idScript} x1="60" y1="70" x2="470" y2="210" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="22%" stopColor="#E6B24F" />
        <stop offset="48%" stopColor="#C58A32" />
        <stop offset="72%" stopColor="#F5D68A" />
        <stop offset="100%" stopColor="#B87924" />
      </linearGradient>

      <linearGradient id={idSun} x1="300" y1="16" x2="465" y2="112" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF3C6" />
        <stop offset="40%" stopColor="#E8B654" />
        <stop offset="80%" stopColor="#C58A32" />
        <stop offset="100%" stopColor="#9E651B" />
      </linearGradient>

      <linearGradient id={idSub} x1="90" y1="220" x2="450" y2="260" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D7A149" />
        <stop offset="35%" stopColor="#F6D88E" />
        <stop offset="68%" stopColor="#C58A32" />
        <stop offset="100%" stopColor="#E8B95B" />
      </linearGradient>

      <linearGradient id={idLineL} x1="68" y1="264" x2="246" y2="264" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C58A32" stopOpacity="0" />
        <stop offset="65%" stopColor="#E9BE64" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#FFF0B8" />
      </linearGradient>

      <linearGradient id={idLineR} x1="294" y1="264" x2="472" y2="264" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0B8" />
        <stop offset="35%" stopColor="#E9BE64" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#C58A32" stopOpacity="0" />
      </linearGradient>

      <radialGradient id={idDrop} cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#FFF5CC" />
        <stop offset="42%" stopColor="#E8B34B" />
        <stop offset="85%" stopColor="#A96E1E" />
        <stop offset="100%" stopColor="#7C4C10" />
      </radialGradient>

      <filter id={idShadow} x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#1C0206" floodOpacity="0.65" />
      </filter>

      <radialGradient id={idSparkle} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
        <stop offset="35%" stopColor="#FFE9A3" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#C58A32" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Rising Golden Sun Arc & 7 Tapered Rays (top-right above "is") */}
    <g filter={`url(#${idShadow})`}>
      {/* 7 crisp tapered solar rays */}
      <polygon points="334,92 280,58 341,81" fill={`url(#${idSun})`} />
      <polygon points="348,74 316,25 359,68" fill={`url(#${idSun})`} />
      <polygon points="369,62 361,14 382,60" fill={`url(#${idSun})`} />
      <polygon points="392,60 403,18 405,63" fill={`url(#${idSun})`} />
      <polygon points="413,68 446,35 424,78" fill={`url(#${idSun})`} />
      <polygon points="430,86 474,66 438,97" fill={`url(#${idSun})`} />
      <polygon points="440,104 484,104 442,115" fill={`url(#${idSun})`} />

      {/* Outer crescent horizon arc */}
      <path
        d="M321 114 C338 58 424 58 442 126 C420 74 345 73 321 114 Z"
        fill={`url(#${idSun})`}
      />
      {/* Subtle inner gleam arc */}
      <path
        d="M332 108 C349 69 415 69 432 117"
        stroke="#FFF3C6"
        strokeWidth="1.5"
        strokeOpacity="0.65"
        strokeLinecap="round"
        fill="none"
      />
    </g>

    {/* Flowing Calligraphic Metallic Gold "Cris" Script */}
    <g filter={`url(#${idShadow})`}>
      <text
        x="266"
        y="196"
        textAnchor="middle"
        fill={`url(#${idScript})`}
        stroke="#FFEAA8"
        strokeWidth="0.6"
        strokeOpacity="0.55"
        style={{
          fontFamily: "'Great Vibes', 'Cormorant Garamond', Georgia, serif",
          fontSize: '188px',
          fontWeight: 400,
          letterSpacing: '0.01em',
        }}
      >
        Cris
      </text>
    </g>

    {/* Tiny Specular Star Glints matching reference metallic polish */}
    <g opacity="0.9">
      <circle cx="152" cy="113" r="10" fill={`url(#${idSparkle})`} />
      <path d="M152 101V125M140 113H164" stroke="#FFF9DF" strokeWidth="1" strokeOpacity="0.9" />
      <circle cx="79" cy="168" r="8" fill={`url(#${idSparkle})`} />
      <path d="M79 158V178M69 168H89" stroke="#FFF9DF" strokeWidth="0.9" strokeOpacity="0.85" />
      <circle cx="431" cy="171" r="9" fill={`url(#${idSparkle})`} />
      <path d="M431 161V181M421 171H441" stroke="#FFF9DF" strokeWidth="0.95" strokeOpacity="0.9" />
    </g>

    {/* Wide-tracked Gold "BRONZEAMENTO" */}
    <text
      x="270"
      y="241"
      textAnchor="middle"
      fill={`url(#${idSub})`}
      filter={`url(#${idShadow})`}
      style={{
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        fontSize: '31px',
        fontWeight: 500,
        letterSpacing: '0.28em',
      }}
    >
      BRONZEAMENTO
    </text>

    {/* Tapered Golden Rules + Glossy Central Teardrop */}
    <g filter={`url(#${idShadow})`}>
      <path d="M68 264 Q158 261 246 264 Q158 267 68 264 Z" fill={`url(#${idLineL})`} />
      <path d="M294 264 Q382 261 472 264 Q382 267 294 264 Z" fill={`url(#${idLineR})`} />
      {/* Golden Teardrop */}
      <path
        d="M270 249 C270 249 283 266 283 274.5 C283 282 277.2 287.5 270 287.5 C262.8 287.5 257 282 257 274.5 C257 266 270 249 270 249 Z"
        fill={`url(#${idDrop})`}
        stroke="#FFEBB3"
        strokeWidth="0.7"
        strokeOpacity="0.55"
      />
      {/* Highlight reflection inside drop */}
      <ellipse cx="265.5" cy="272.5" rx="2.6" ry="5.5" transform="rotate(-14 265.5 272.5)" fill="#FFF8DC" fillOpacity="0.7" />
    </g>

    {/* Tagline "PELE DOURADA / O ANO TODO" */}
    <text
      x="270"
      y="309"
      textAnchor="middle"
      fill={`url(#${idSub})`}
      style={{
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        fontSize: '18px',
        fontWeight: 500,
        letterSpacing: '0.26em',
      }}
    >
      PELE DOURADA
    </text>
    <text
      x="270"
      y="331"
      textAnchor="middle"
      fill={`url(#${idSub})`}
      style={{
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        fontSize: '18px',
        fontWeight: 500,
        letterSpacing: '0.26em',
      }}
    >
      O ANO TODO
    </text>
  </svg>
  );
};
