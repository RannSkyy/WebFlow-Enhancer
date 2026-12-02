'use client';

import React from 'react';

export function OneLogo({ className = 'h-7 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ONE Protein"
    >
      <circle cx="19" cy="19" r="15" stroke="currentColor" strokeWidth="4.5" />
      <path d="M44 33V5H50.5L65 23.5V5H71V33H64.5L50 14.5V33H44Z" fill="currentColor" />
      <path
        d="M80 33V5H104V10.5H86.5V16H101V21.5H86.5V27.5H104.5V33H80Z"
        fill="currentColor"
      />
      <rect x="86" y="16" width="16" height="5.5" fill="currentColor" />
    </svg>
  );
}

export function HighQualityStamp({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="High Quality Certified"
    >
      <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="3" />
      <circle cx="60" cy="60" r="49" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
      <text
        x="60"
        y="55"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="800"
        letterSpacing="1.5"
        fontFamily="var(--font-display), sans-serif"
      >
        HIGH
      </text>
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="800"
        letterSpacing="1.5"
        fontFamily="var(--font-display), sans-serif"
      >
        QUALITY
      </text>
      <path d="M51 28L53 33H58L54 36L55.5 41L51 38L46.5 41L48 36L44 33H49L51 28Z" fill="currentColor" />
      <path d="M60 22L62.5 28H68.5L63.5 31.5L65.5 37.5L60 34L54.5 37.5L56.5 31.5L51.5 28H57.5L60 22Z" fill="currentColor" />
      <path d="M69 28L71 33H76L72 36L73.5 41L69 38L64.5 41L66 36L62 33H67L69 28Z" fill="currentColor" />
      <path d="M51 83L52.5 87H56.5L53.5 89.5L54.5 93.5L51 91L47.5 93.5L48.5 89.5L45.5 87H49.5L51 83Z" fill="currentColor" />
      <path d="M60 85L61.5 89H65.5L62.5 91.5L63.5 95.5L60 93L56.5 95.5L57.5 91.5L54.5 89H58.5L60 85Z" fill="currentColor" />
      <path d="M69 83L70.5 87H74.5L71.5 89.5L72.5 93.5L69 91L65.5 93.5L66.5 89.5L63.5 87H67.5L69 83Z" fill="currentColor" />
    </svg>
  );
}

export function ClimberSilhouette({ className = 'w-14 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 130" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="46" cy="18" r="8" />
      <path d="M40 28C32 32 28 42 29 53L18 72L25 76L35 59L43 74L32 98L40 102L52 75L58 88L68 83L55 55L53 36L66 20L60 15L47 29L40 28Z" />
      <path d="M24 34L12 18L18 14L31 31L24 34Z" />
    </svg>
  );
}

export function BikerSilhouette({ className = 'w-28 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 110" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="32" cy="82" r="20" fill="none" stroke="currentColor" strokeWidth="5.5" />
      <circle cx="106" cy="70" r="20" fill="none" stroke="currentColor" strokeWidth="5.5" />
      <circle cx="68" cy="22" r="8" />
      <path d="M55 34L75 30L92 46L87 53L72 41L64 56L78 72L70 78L54 60L42 82L34 78L48 48L55 34Z" />
      <path d="M32 82L64 56L106 70M64 56L52 38M90 48L106 70" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function SkaterSilhouette({ className = 'w-16 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 120" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="48" cy="18" r="8" />
      <path d="M45 28L34 48L20 42L17 48L36 58L40 78L26 95L33 100L49 82L62 96L69 90L54 70L57 46L74 36L70 30L52 38L45 28Z" />
      <rect x="20" y="102" width="54" height="5" rx="2.5" transform="rotate(-8 47 104)" />
      <circle cx="30" cy="110" r="4" />
      <circle cx="64" cy="105" r="4" />
    </svg>
  );
}

export function IngredientMedallion({
  kind,
}: {
  kind: 'whey' | 'palm' | 'sugar' | 'chocolate' | 'powder';
}) {
  if (kind === 'whey') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
        <circle cx="50" cy="50" r="50" fill="#DDE88D" />
        <path d="M50 85C48 62 34 38 22 26C36 38 45 60 50 85Z" fill="#608A22" />
        <path d="M50 85C50 58 46 32 42 15C49 34 52 58 50 85Z" fill="#4A7218" />
        <path d="M50 85C54 60 64 38 78 24C66 42 56 62 50 85Z" fill="#6F9A29" />
        <path d="M48 85C42 66 28 52 16 45C30 55 42 68 48 85Z" fill="#7CA832" />
        <path d="M52 85C58 66 72 52 84 44C70 54 58 68 52 85Z" fill="#547D1D" />
      </svg>
    );
  }
  if (kind === 'palm') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
        <circle cx="50" cy="50" r="50" fill="#FCE694" />
        <circle cx="40" cy="54" r="17" fill="#D95D14" />
        <circle cx="40" cy="54" r="10" fill="#F29E38" />
        <circle cx="40" cy="54" r="4.5" fill="#4E2A1B" />
        <ellipse cx="64" cy="48" rx="14" ry="17" transform="rotate(20 64 48)" fill="#B53C0C" />
        <ellipse cx="66" cy="46" rx="6" ry="9" transform="rotate(20 66 46)" fill="#E0721E" />
        <circle cx="55" cy="70" r="10" fill="#7D2D12" />
      </svg>
    );
  }
  if (kind === 'sugar') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
        <circle cx="50" cy="50" r="50" fill="#EFE8DD" />
        <g transform="translate(22,28)">
          <rect x="0" y="18" width="22" height="22" rx="3" fill="#B5895A" />
          <rect x="2" y="20" width="18" height="18" rx="2" fill="#C99E6E" />
          <rect x="18" y="4" width="22" height="22" rx="3" fill="#A07549" />
          <rect x="20" y="6" width="18" height="18" rx="2" fill="#BA8F60" />
          <rect x="34" y="22" width="22" height="22" rx="3" fill="#8C6239" />
          <rect x="36" y="24" width="18" height="18" rx="2" fill="#A87C4F" />
          <rect x="14" y="34" width="22" height="22" rx="3" fill="#9B6E43" />
        </g>
      </svg>
    );
  }
  if (kind === 'chocolate') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
        <circle cx="50" cy="50" r="50" fill="#E9DEC9" />
        <path d="M26 32L56 26L62 46L30 52Z" fill="#4A2B1D" />
        <path d="M40 44L72 38L78 58L44 66Z" fill="#5D3725" />
        <path d="M24 56L54 52L58 72L28 76Z" fill="#3A1F14" />
        <path d="M48 62L74 58L70 76L44 78Z" fill="#6D412C" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="#F2EAD9" />
      <path d="M18 70C26 45 38 30 50 28C64 30 76 46 82 70Z" fill="#DFC08D" />
      <path d="M26 70C34 52 44 38 52 35C62 39 70 54 76 70Z" fill="#CAA36A" />
      <circle cx="44" cy="46" r="2" fill="#9E7642" />
      <circle cx="58" cy="54" r="2" fill="#9E7642" />
      <circle cx="50" cy="62" r="2.5" fill="#9E7642" />
    </svg>
  );
}

export function AthleteEditorialPortrait({
  variant,
}: {
  variant: 'coach' | 'trekker' | 'surfer';
}) {
  if (variant === 'coach') {
    return (
      <svg viewBox="0 0 220 260" className="w-full h-full" aria-label="Fitness Coach portrait">
        <defs>
          <linearGradient id="coachSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6B89C" />
            <stop offset="100%" stopColor="#C88D6D" />
          </linearGradient>
          <linearGradient id="coachShirt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C49A6C" />
            <stop offset="100%" stopColor="#9A7248" />
          </linearGradient>
        </defs>
        <path d="M35 260C42 185 65 155 110 155C155 155 178 185 185 260Z" fill="url(#coachShirt)" />
        <rect x="93" y="122" width="34" height="40" rx="14" fill="url(#coachSkin)" />
        <ellipse cx="110" cy="92" rx="34" ry="42" fill="url(#coachSkin)" />
        <path d="M76 80C76 54 90 42 110 42C130 42 144 54 144 80C140 65 128 58 110 58C92 58 80 65 76 80Z" fill="#3B2318" />
        {/* Glasses */}
        <rect x="83" y="84" width="22" height="14" rx="4" stroke="#1E1410" strokeWidth="2.5" fill="rgba(255,255,255,0.18)" />
        <rect x="115" y="84" width="22" height="14" rx="4" stroke="#1E1410" strokeWidth="2.5" fill="rgba(255,255,255,0.18)" />
        <line x1="105" y1="90" x2="115" y2="90" stroke="#1E1410" strokeWidth="2.5" />
        {/* Smile */}
        <path d="M97 112C104 120 116 120 123 112" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        {/* Hand holding blue bar */}
        <rect x="42" y="138" width="22" height="58" rx="3" fill="#2596E8" stroke="#FFFFFF" strokeWidth="2" />
        <text x="53" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" transform="rotate(-90 53 170)">ONE</text>
        <path d="M40 175C48 168 68 172 72 190L68 232H42Z" fill="url(#coachSkin)" />
      </svg>
    );
  }

  if (variant === 'trekker') {
    return (
      <svg viewBox="0 0 220 250" className="w-full h-full" aria-label="Natasha Romanoff mountain trekker">
        <defs>
          <linearGradient id="trekkerJacket" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DF7C94" />
            <stop offset="100%" stopColor="#A64B63" />
          </linearGradient>
        </defs>
        <line x1="48" y1="115" x2="34" y2="250" stroke="#D4CFC9" strokeWidth="4" />
        <line x1="168" y1="115" x2="182" y2="250" stroke="#D4CFC9" strokeWidth="4" />
        <path d="M52 250L66 140C72 124 90 116 110 116C130 116 148 124 154 140L168 250Z" fill="url(#trekkerJacket)" />
        <rect x="96" y="96" width="28" height="26" rx="10" fill="#E3B193" />
        <ellipse cx="110" cy="72" rx="26" ry="32" fill="#E3B193" />
        <path d="M84 62C84 40 96 30 110 30C124 30 136 40 136 62L142 96C136 80 128 56 110 56C92 56 84 80 78 96Z" fill="#5A2A1C" />
        <path d="M98 86C104 92 116 92 122 86" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 280" className="w-full h-full" aria-label="Wave Surfer athlete">
      <defs>
        <linearGradient id="surfboardGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB36B" />
          <stop offset="50%" stopColor="#FF7A2F" />
          <stop offset="100%" stopColor="#E65300" />
        </linearGradient>
      </defs>
      {/* Surfboard */}
      <path d="M55 280C22 195 28 75 74 28C112 72 126 190 96 280Z" fill="url(#surfboardGrad)" stroke="#FFF2E5" strokeWidth="4" />
      {/* Athlete */}
      <path d="M126 280L132 145C134 128 148 118 168 118C188 118 202 128 205 145L212 280Z" fill="#1E242B" />
      <path d="M148 130L188 130L182 215L154 215Z" fill="#F2F6FA" />
      <rect x="155" y="92" width="26" height="30" rx="10" fill="#E8B99B" />
      <ellipse cx="168" cy="68" rx="26" ry="32" fill="#E8B99B" />
      <path d="M140 66C140 40 152 28 168 28C184 28 198 42 198 70C202 95 198 118 190 130C188 95 184 56 168 56C152 56 146 92 142 120C138 105 138 84 140 66Z" fill="#231610" />
      <path d="M156 82C162 89 174 89 180 82" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}
