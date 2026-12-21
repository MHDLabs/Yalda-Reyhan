import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * 8-point Persian Shamseh geometric star mandala.
 */
export const ShamsehEmblem: React.FC<IconProps> = ({ className = 'w-24 h-24' }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="100" cy="100" r="94" stroke="#f5d08a" strokeOpacity="0.2" strokeWidth="0.9" />
    <circle
      cx="100"
      cy="100"
      r="84"
      stroke="#f5d08a"
      strokeOpacity="0.42"
      strokeWidth="0.9"
      strokeDasharray="3 5"
    />
    <rect
      x="44"
      y="44"
      width="112"
      height="112"
      stroke="#f5d08a"
      strokeOpacity="0.58"
      strokeWidth="1.2"
    />
    <rect
      x="44"
      y="44"
      width="112"
      height="112"
      transform="rotate(45 100 100)"
      stroke="#d4af37"
      strokeOpacity="0.62"
      strokeWidth="1.2"
    />
    <path
      d="M100 24L113 68L154 46L132 87L176 100L132 113L154 154L113 132L100 176L87 132L46 154L68 113L24 100L68 87L46 46L87 68Z"
      stroke="#f5d08a"
      strokeOpacity="0.74"
      strokeWidth="1.15"
      fill="rgba(190, 18, 60, 0.12)"
    />
    <circle cx="100" cy="100" r="26" stroke="#f5d08a" strokeOpacity="0.62" strokeWidth="1.15" />
    <circle cx="100" cy="100" r="11" stroke="#fb7185" strokeOpacity="0.72" strokeWidth="1" fill="rgba(190, 18, 60, 0.28)" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <circle
        key={angle}
        cx={100 + Math.cos((angle * Math.PI) / 180) * 84}
        cy={100 + Math.sin((angle * Math.PI) / 180) * 84}
        r="2.3"
        fill="#f5d08a"
        fillOpacity="0.82"
      />
    ))}
  </svg>
);

/**
 * Stylized geometric pomegranate bursting with faceted ruby seeds.
 */
export const PomegranateEmblem: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M31 22L34 11L40 16.5L46 11L49 22"
      stroke="#f5d08a"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M40 22C23.5 22 13 33.5 13 48.5C13 61.5 24.5 71 40 71C55.5 71 67 61.5 67 48.5C67 33.5 56.5 22 40 22Z"
      stroke="#f5d08a"
      strokeWidth="1.3"
      fill="rgba(190, 18, 60, 0.28)"
    />
    <path
      d="M26 42C26 33.5 32.5 28.5 40 28.5C47.5 28.5 54 33.5 54 42C54 51.5 47.5 59.5 40 61.5C32.5 59.5 26 51.5 26 42Z"
      stroke="#fb7185"
      strokeOpacity="0.72"
      strokeWidth="1"
      fill="rgba(225, 29, 72, 0.18)"
    />
    <path d="M40 33L44.5 37.5L40 42L35.5 37.5Z" fill="#e11d48" stroke="#f5d08a" strokeWidth="0.7" />
    <path d="M32.5 40.5L36.5 45L32.5 49.5L28.5 45Z" fill="#be123c" stroke="#f5d08a" strokeWidth="0.65" />
    <path d="M47.5 40.5L51.5 45L47.5 49.5L43.5 45Z" fill="#be123c" stroke="#f5d08a" strokeWidth="0.65" />
    <path d="M40 45.5L44.5 50L40 54.5L35.5 50Z" fill="#fb7185" stroke="#f5d08a" strokeWidth="0.7" />
    <circle cx="33.5" cy="54.5" r="2.2" fill="#e11d48" fillOpacity="0.9" />
    <circle cx="46.5" cy="54.5" r="2.2" fill="#e11d48" fillOpacity="0.9" />
    <circle cx="40" cy="58" r="1.8" fill="#be123c" fillOpacity="0.9" />
  </svg>
);

/**
 * Minimalist architectural crescent watermelon slice with emerald rind and delicate seed dots.
 */
export const WatermelonEmblem: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M11 35C11 53.5 24 67 40 67C56 67 69 53.5 69 35"
      stroke="#10b981"
      strokeOpacity="0.92"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M15.5 35C15.5 50.5 26.5 62 40 62C53.5 62 64.5 50.5 64.5 35"
      stroke="#f5d08a"
      strokeOpacity="0.52"
      strokeWidth="1.1"
    />
    <path
      d="M18.5 35C18.5 48.5 28.2 58.5 40 58.5C51.8 58.5 61.5 48.5 61.5 35Z"
      stroke="#f5d08a"
      strokeWidth="1.25"
      fill="rgba(225, 29, 72, 0.32)"
    />
    <ellipse cx="30" cy="42.5" rx="1.7" ry="2.8" transform="rotate(-18 30 42.5)" fill="#12040a" stroke="#f5d08a" strokeWidth="0.6" />
    <ellipse cx="40" cy="47" rx="1.7" ry="2.8" fill="#12040a" stroke="#f5d08a" strokeWidth="0.6" />
    <ellipse cx="50" cy="42.5" rx="1.7" ry="2.8" transform="rotate(18 50 42.5)" fill="#12040a" stroke="#f5d08a" strokeWidth="0.6" />
    <ellipse cx="35.5" cy="52" rx="1.5" ry="2.2" transform="rotate(-10 35.5 52)" fill="#12040a" stroke="#f5d08a" strokeWidth="0.55" />
    <ellipse cx="44.5" cy="52" rx="1.5" ry="2.2" transform="rotate(10 44.5 52)" fill="#12040a" stroke="#f5d08a" strokeWidth="0.55" />
    <path d="M11 35H69" stroke="#f5d08a" strokeOpacity="0.68" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/**
 * Brass candle & lantern motif representing light overcoming the longest night.
 */
export const LanternCandleEmblem: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="40" cy="24" r="15" fill="rgba(245, 208, 138, 0.1)" />
    <circle cx="40" cy="24" r="20" stroke="#f5d08a" strokeOpacity="0.2" strokeWidth="0.8" strokeDasharray="2 4" />
    <g className="animate-candle-flame">
      <path
        d="M40 11C45 18.5 47.5 23.8 47.5 28C47.5 32.1 44.1 35.5 40 35.5C35.9 35.5 32.5 32.1 32.5 28C32.5 23.8 35 18.5 40 11Z"
        stroke="#f5d08a"
        strokeWidth="1.25"
        fill="rgba(245, 208, 138, 0.36)"
      />
      <path
        d="M40 19.5C42.2 22.8 43.2 25.8 43.2 28C43.2 30.1 41.8 31.8 40 31.8C38.2 31.8 36.8 30.1 36.8 28C36.8 25.8 37.8 22.8 40 19.5Z"
        fill="#fff8f0"
        fillOpacity="0.92"
      />
    </g>
    <path d="M40 35.5V39" stroke="#f5d08a" strokeWidth="1.2" strokeLinecap="round" />
    <rect
      x="29.5"
      y="39"
      width="21"
      height="25"
      rx="2"
      stroke="#f5d08a"
      strokeWidth="1.25"
      fill="rgba(255, 248, 240, 0.06)"
    />
    <path d="M29.5 45C33.5 48 37 44 40 46C43 48 46.5 45 50.5 45" stroke="#f5d08a" strokeOpacity="0.52" strokeWidth="1" />
    <path
      d="M21 64H59L55 69.5H25L21 64Z"
      stroke="#d4af37"
      strokeWidth="1.25"
      strokeLinejoin="round"
      fill="rgba(212, 175, 55, 0.16)"
    />
  </svg>
);

/**
 * Vintage open Divan-e Hafez book outline.
 */
export const DivanBookEmblem: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M40 23C34 18 24 17 13 20.5V57.5C24 54 34 55 40 60C46 55 56 54 67 57.5V20.5C56 17 46 18 40 23Z"
      stroke="#f5d08a"
      strokeWidth="1.3"
      strokeLinejoin="round"
      fill="rgba(255, 248, 240, 0.05)"
    />
    <path d="M40 23V60" stroke="#f5d08a" strokeOpacity="0.72" strokeWidth="1.2" />
    <path d="M20 30H33M20 36H34M20 42H32M20 48H30" stroke="#f5d08a" strokeOpacity="0.48" strokeWidth="1" strokeLinecap="round" />
    <path d="M47 30H60M46 36H60M48 42H60M50 48H60" stroke="#f5d08a" strokeOpacity="0.48" strokeWidth="1" strokeLinecap="round" />
    <path d="M40 60V70L43.5 66.5L47 70V58" stroke="#e11d48" strokeOpacity="0.88" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

/**
 * Rising sun of Mithra & Longest Night motif for Iranian Yalda philosophy.
 */
export const SunMithraEmblem: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <path d="M12 50H68" stroke="#f5d08a" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M22 50A18 18 0 0 1 58 50" stroke="#f5d08a" strokeWidth="1.35" fill="rgba(245, 208, 138, 0.16)" />
    <path d="M30 50A10 10 0 0 1 50 50" stroke="#fb7185" strokeOpacity="0.75" strokeWidth="1" fill="rgba(225, 29, 72, 0.18)" />
    {[225, 248, 270, 292, 315].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 40 + Math.cos(rad) * 23;
      const y1 = 50 + Math.sin(rad) * 23;
      const x2 = 40 + Math.cos(rad) * 32;
      const y2 = 50 + Math.sin(rad) * 32;
      return (
        <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f5d08a" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
      );
    })}
    <path d="M24 58H56" stroke="#f5d08a" strokeOpacity="0.32" strokeWidth="1" strokeLinecap="round" />
    <path d="M32 64H48" stroke="#f5d08a" strokeOpacity="0.22" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

/**
 * Scroll & reed pen emblem representing Shahnameh & Persian storytelling.
 */
export const ShahnamehScrollEmblem: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <path d="M24 22H56C59.3 22 62 24.7 62 28V54C62 57.3 59.3 60 56 60H24C20.7 60 18 57.3 18 54V28C18 24.7 20.7 22 24 22Z" stroke="#f5d08a" strokeWidth="1.25" fill="rgba(255, 248, 240, 0.04)" />
    <path d="M20 22C16.5 22 14 24.5 14 27.5C14 30.5 16.5 33 20 33" stroke="#d4af37" strokeWidth="1.2" />
    <path d="M60 60C63.5 60 66 57.5 66 54.5C66 51.5 63.5 49 60 49" stroke="#d4af37" strokeWidth="1.2" />
    <path d="M26 32H48M26 40H54M26 48H44" stroke="#f5d08a" strokeOpacity="0.5" strokeWidth="1.1" strokeLinecap="round" />
    {/* Reed pen */}
    <path d="M52 16L62 26L46 42L40 44L42 38L58 22" stroke="#fb7185" strokeWidth="1.2" strokeLinejoin="round" fill="rgba(190,18,60,0.2)" />
  </svg>
);

/**
 * Waist-slender Persian tea glass (استکان کمرباریک) on ornate saucer.
 */
export const TeaEstekanEmblem: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    {/* Rising steam curls */}
    <path d="M35 23C33 18 37 15 35 10" stroke="#f5d08a" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M44 22C42 17 46 14 44 9" stroke="#f5d08a" strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
    {/* Glass outline */}
    <path
      d="M27 28H53C51 35 46 39 46 44C46 49 49 54 50 58H30C31 54 34 49 34 44C34 39 29 35 27 28Z"
      stroke="#f5d08a"
      strokeWidth="1.25"
      strokeLinejoin="round"
      fill="rgba(190, 18, 60, 0.25)"
    />
    {/* Tea rim */}
    <path d="M31.5 34H48.5" stroke="#fb7185" strokeOpacity="0.7" strokeWidth="1" />
    {/* Saucer */}
    <path d="M18 58H62C58 64 50 66 40 66C30 66 22 64 18 58Z" stroke="#d4af37" strokeWidth="1.25" fill="rgba(212, 175, 55, 0.14)" />
    {/* Sugar cube accent */}
    <rect x="52" y="53" width="5" height="5" rx="0.8" stroke="#fff8f0" strokeOpacity="0.7" strokeWidth="0.9" fill="rgba(255,248,240,0.22)" />
  </svg>
);

/**
 * Rich custom SVG Yalda Sofreh vignette: hammered brass tray with split pomegranate,
 * two architectural watermelon slices, taper tulip candle, nut bowl, and Persian tea glass.
 */
export const YaldaSofrehVignette: React.FC<IconProps> = ({ className = 'w-full max-w-[300px] h-auto' }) => (
  <svg
    viewBox="0 0 320 215"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="طرح سینی شب یلدا با انار، هندوانه، شمع و استکان چای"
  >
    {/* Subtle halo backdrop */}
    <ellipse cx="160" cy="128" rx="138" ry="62" fill="rgba(190, 18, 60, 0.12)" />
    <ellipse cx="160" cy="108" rx="88" ry="52" fill="rgba(245, 208, 138, 0.05)" />

    {/* Tall brass Laleh taper candle in back center */}
    <g>
      <circle cx="160" cy="36" r="18" fill="rgba(245, 208, 138, 0.12)" />
      <g className="animate-candle-flame">
        <path
          d="M160 19C165.5 27.5 168 33 168 38C168 42.4 164.4 46 160 46C155.6 46 152 42.4 152 38C152 33 154.5 27.5 160 19Z"
          stroke="#f5d08a"
          strokeWidth="1.25"
          fill="rgba(245, 208, 138, 0.36)"
        />
        <path
          d="M160 28C162.5 32 163.6 35 163.6 37.8C163.6 40.2 162 42 160 42C158 42 156.4 40.2 156.4 37.8C156.4 35 157.5 32 160 28Z"
          fill="#fff8f0"
          fillOpacity="0.92"
        />
      </g>
      <path d="M160 46V52" stroke="#f5d08a" strokeWidth="1.2" />
      <rect x="150" y="52" width="20" height="58" rx="2" stroke="#f5d08a" strokeWidth="1.2" fill="rgba(255,248,240,0.06)" />
      <path d="M142 110H178L172 118H148L142 110Z" stroke="#d4af37" strokeWidth="1.25" fill="rgba(212,175,55,0.2)" />
      {/* Glass tulip rim */}
      <path d="M145 50C140 36 144 22 150 18M175 50C180 36 176 22 170 18" stroke="#f5d08a" strokeOpacity="0.32" strokeWidth="1" strokeLinecap="round" />
    </g>

    {/* Ornate brass hammered tray base */}
    <ellipse cx="160" cy="166" rx="134" ry="26" stroke="#f5d08a" strokeOpacity="0.65" strokeWidth="1.35" fill="rgba(38, 7, 18, 0.72)" />
    <ellipse cx="160" cy="164" rx="122" ry="20" stroke="#d4af37" strokeOpacity="0.38" strokeWidth="0.9" strokeDasharray="4 4" />
    <path d="M40 176C66 196 254 196 280 176" stroke="#f5d08a" strokeOpacity="0.48" strokeWidth="1.2" />

    {/* Large split ruby pomegranate (Right side) */}
    <g transform="translate(182, 92)">
      <path d="M36 22L39 11L45 16L51 11L54 22" stroke="#f5d08a" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M45 22C26 22 15 35 15 51C15 65 28 75 45 75C62 75 75 65 75 51C75 35 64 22 45 22Z"
        stroke="#f5d08a"
        strokeWidth="1.35"
        fill="rgba(190, 18, 60, 0.42)"
      />
      <path
        d="M29 44C29 35 36 30 45 30C54 30 61 35 61 44C61 55 54 63 45 66C36 63 29 55 29 44Z"
        stroke="#fb7185"
        strokeWidth="1"
        fill="rgba(225, 29, 72, 0.24)"
      />
      <path d="M45 35L50 40L45 45L40 40Z" fill="#e11d48" stroke="#f5d08a" strokeWidth="0.65" />
      <path d="M36 44L41 49L36 54L31 49Z" fill="#be123c" stroke="#f5d08a" strokeWidth="0.65" />
      <path d="M54 44L59 49L54 54L49 49Z" fill="#be123c" stroke="#f5d08a" strokeWidth="0.65" />
      <path d="M45 50L50 55L45 60L40 55Z" fill="#fb7185" stroke="#f5d08a" strokeWidth="0.65" />
      <circle cx="38" cy="59" r="2.2" fill="#e11d48" />
      <circle cx="52" cy="59" r="2.2" fill="#e11d48" />
    </g>

    {/* Layered crescent watermelon slices (Left side) */}
    <g transform="translate(36, 98)">
      {/* Back slice tilted */}
      <g transform="rotate(-14 48 48)">
        <path d="M12 36C12 56 28 70 48 70C68 70 84 56 84 36" stroke="#10b981" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M18 36C18 52 31 63 48 63C65 63 78 52 78 36Z" stroke="#f5d08a" strokeWidth="1.2" fill="rgba(225, 29, 72, 0.34)" />
        <path d="M12 36H84" stroke="#f5d08a" strokeOpacity="0.65" strokeWidth="1.15" />
      </g>
      {/* Front slice */}
      <g transform="translate(18, 12)">
        <path d="M8 32C8 50 23 64 42 64C61 64 76 50 76 32" stroke="#10b981" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M13 32C13 47 26 58 42 58C58 58 71 47 71 32" stroke="#f5d08a" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M16 32C16 45 27.5 54.5 42 54.5C56.5 54.5 68 45 68 32Z" stroke="#f5d08a" strokeWidth="1.25" fill="rgba(225, 29, 72, 0.4)" />
        <ellipse cx="32" cy="40" rx="1.6" ry="2.6" transform="rotate(-16 32 40)" fill="#12040a" stroke="#f5d08a" strokeWidth="0.5" />
        <ellipse cx="42" cy="44" rx="1.6" ry="2.6" fill="#12040a" stroke="#f5d08a" strokeWidth="0.5" />
        <ellipse cx="52" cy="40" rx="1.6" ry="2.6" transform="rotate(16 52 40)" fill="#12040a" stroke="#f5d08a" strokeWidth="0.5" />
        <path d="M8 32H76" stroke="#f5d08a" strokeOpacity="0.72" strokeWidth="1.15" />
      </g>
    </g>

    {/* Delicate bowl of Ajil (nuts) foreground center */}
    <g transform="translate(128, 134)">
      <path d="M10 20H54C52 30 43 36 32 36C21 36 12 30 10 20Z" stroke="#f5d08a" strokeWidth="1.2" fill="rgba(212, 175, 55, 0.16)" />
      <ellipse cx="22" cy="18" rx="4.5" ry="2.6" transform="rotate(-18 22 18)" stroke="#f5d08a" strokeWidth="0.9" fill="rgba(6, 95, 70, 0.45)" />
      <ellipse cx="31" cy="16" rx="4.5" ry="2.6" stroke="#f5d08a" strokeWidth="0.9" fill="rgba(245, 208, 138, 0.3)" />
      <ellipse cx="41" cy="18" rx="4.5" ry="2.6" transform="rotate(18 41 18)" stroke="#f5d08a" strokeWidth="0.9" fill="rgba(190, 18, 60, 0.45)" />
      <circle cx="27" cy="20" r="2.2" fill="#e11d48" />
      <circle cx="37" cy="21" r="2.2" fill="#f5d08a" fillOpacity="0.78" />
    </g>

    {/* Small Persian tea glass (front right accent) */}
    <g transform="translate(242, 136)">
      <path d="M6 8H24C22.5 14 19 17 19 21C19 25 21 28 22 31H8C9 28 11 25 11 21C11 17 7.5 14 6 8Z" stroke="#f5d08a" strokeWidth="1.1" fill="rgba(190, 18, 60, 0.38)" />
      <path d="M2 31H28C25 35 20 36.5 15 36.5C10 36.5 5 35 2 31Z" stroke="#d4af37" strokeWidth="1.1" fill="rgba(212, 175, 55, 0.16)" />
    </g>

    {/* Loose scattered ruby pomegranate seeds on brass tray */}
    <circle cx="118" cy="171" r="2.8" fill="#e11d48" fillOpacity="0.88" />
    <circle cx="126" cy="174" r="2.2" fill="#fb7185" fillOpacity="0.85" />
    <circle cx="198" cy="172" r="2.7" fill="#e11d48" fillOpacity="0.88" />
    <circle cx="206" cy="175" r="2.2" fill="#be123c" fillOpacity="0.92" />
    <circle cx="215" cy="171" r="2.1" fill="#fb7185" fillOpacity="0.82" />
  </svg>
);

/**
 * Subtle Persian pointed Ogee Arch ornamental crest.
 */
export const PersianArchCrest: React.FC<{ className?: string }> = ({ className = 'w-48 h-10' }) => (
  <svg viewBox="0 0 240 44" fill="none" className={className} aria-hidden="true">
    <path
      d="M8 38C46 38 72 34 94 22C108 14 115 9 120 4C125 9 132 14 146 22C168 34 194 38 232 38"
      stroke="#f5d08a"
      strokeOpacity="0.48"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M42 38C72 36 92 31 108 21C114 17 118 14 120 11C122 14 126 17 132 21C148 31 168 36 198 38"
      stroke="#d4af37"
      strokeOpacity="0.28"
      strokeWidth="0.9"
    />
    <path d="M120 16L124.5 23L120 30L115.5 23L120 16Z" stroke="#f5d08a" strokeOpacity="0.72" strokeWidth="1" fill="rgba(190,18,60,0.32)" />
    <circle cx="120" cy="23" r="1.6" fill="#f5d08a" />
  </svg>
);

/**
 * Asymmetric botanical pomegranate branch corner flourish.
 */
export const PomegranateBranchCorner: React.FC<IconProps> = ({ className = 'w-40 h-40' }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M168 12H12V168" stroke="#f5d08a" strokeOpacity="0.26" strokeWidth="1" />
    <path d="M158 20H20V158" stroke="#f5d08a" strokeOpacity="0.14" strokeWidth="0.75" />
    <path
      d="M14 116C28 84 48 60 88 38C108 27 128 22 148 18"
      stroke="#f5d08a"
      strokeOpacity="0.46"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path d="M62 56C56 42 42 36 32 42C38 54 50 60 62 56Z" stroke="#10b981" strokeOpacity="0.62" strokeWidth="1.1" fill="rgba(6, 95, 70, 0.22)" />
    <path d="M98 34C100 22 92 12 80 12C82 24 90 32 98 34Z" stroke="#10b981" strokeOpacity="0.54" strokeWidth="1.05" fill="rgba(6, 95, 70, 0.16)" />
    <path d="M44 74L48 68" stroke="#f5d08a" strokeOpacity="0.5" strokeWidth="1" />
    <circle cx="40" cy="83" r="10" stroke="#f5d08a" strokeOpacity="0.58" strokeWidth="1.15" fill="rgba(190, 18, 60, 0.34)" />
    <path d="M36 74L38 70L40 73L42 70L44 74" stroke="#f5d08a" strokeOpacity="0.6" strokeWidth="0.95" />
    <circle cx="38" cy="84" r="1.6" fill="#fb7185" fillOpacity="0.78" />
    <circle cx="42.5" cy="85.5" r="1.5" fill="#fb7185" fillOpacity="0.78" />
  </svg>
);

/**
 * Repeating Persian geometric Girih divider runner.
 */
export const DiamondDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center gap-3.5 ${className}`} aria-hidden="true">
    <div className="gold-hairline flex-1" />
    <svg width="64" height="20" viewBox="0 0 64 20" fill="none">
      <path d="M4 10L10 6L16 10L10 14L4 10Z" stroke="#f5d08a" strokeOpacity="0.48" strokeWidth="0.9" fill="rgba(190,18,60,0.16)" />
      <path d="M24 10L32 2L40 10L32 18L24 10Z" stroke="#f5d08a" strokeOpacity="0.75" strokeWidth="1.1" fill="rgba(190,18,60,0.28)" />
      <circle cx="32" cy="10" r="2" fill="#f5d08a" />
      <path d="M48 10L54 6L60 10L54 14L48 10Z" stroke="#f5d08a" strokeOpacity="0.48" strokeWidth="0.9" fill="rgba(190,18,60,0.16)" />
    </svg>
    <div className="gold-hairline flex-1" />
  </div>
);

export const SoundOnIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M18.8 5.5C21.6 8.3 21.6 15.7 18.8 18.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const SoundOffIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M16 9L21 15M21 9L16 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const CopyIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M5 15H4C3.4 15 3 14.6 3 14V4C3 3.4 3.4 3 4 3H14C14.6 3 15 3.4 15 4V5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 12.5L9.5 17L19 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RefreshIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M20 12A8 8 0 1 1 17.6 6.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M20 4V9H15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowDownIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 5V19M12 19L6 13M12 19L18 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronLeftIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
