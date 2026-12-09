import React from "react";

/**
 * Urdhva Pundra (Sacred Tilak) emblem — minimalist architectural mark
 */
export function UrdhvaPundraMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 6 C9 20 12.5 27 18 30 C23.5 27 27 20 27 6"
        stroke="#E5B94C"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="18" y1="7" x2="18" y2="24" stroke="#E11D48" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="18" cy="27" r="1.8" fill="#E5B94C" />
    </svg>
  );
}

/**
 * Sudarshana Chakra — Precision Cosmic Disc with 16 outer blades & sacred geometry
 */
export function SudarshanaChakra({ className = "h-80 w-80" }: { className?: string }) {
  const spokes = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="0 0 320 320" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="chakraGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
          <stop offset="60%" stopColor="#E5B94C" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#E5B94C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="160" cy="160" r="154" fill="url(#chakraGlow)" />

      {/* Outer serrated blades */}
      {spokes.map((deg) => (
        <g key={`blade-${deg}`} transform={`rotate(${deg} 160 160)`}>
          <path
            d="M160 6 L168 24 L152 24 Z"
            fill="#E5B94C"
            fillOpacity="0.85"
          />
          <line
            x1="160"
            y1="28"
            x2="160"
            y2="132"
            stroke="#E5B94C"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </g>
      ))}

      {/* Concentric sacred rings */}
      <circle cx="160" cy="160" r="132" stroke="#E5B94C" strokeWidth="1.8" strokeOpacity="0.75" />
      <circle cx="160" cy="160" r="116" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 6" strokeOpacity="0.6" />
      <circle cx="160" cy="160" r="84" stroke="#E5B94C" strokeWidth="1.5" strokeOpacity="0.65" />

      {/* 8-petal lotus core */}
      {Array.from({ length: 8 }, (_, i) => i * 45).map((deg) => (
        <ellipse
          key={`petal-${deg}`}
          cx="160"
          cy="128"
          rx="10"
          ry="24"
          transform={`rotate(${deg} 160 160)`}
          stroke="#38BDF8"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          fill="#E5B94C"
          fillOpacity="0.06"
        />
      ))}

      {/* Inner Sovereign Hub */}
      <circle cx="160" cy="160" r="32" fill="#050711" stroke="#E5B94C" strokeWidth="2.2" />
      <circle cx="160" cy="160" r="12" fill="#E11D48" stroke="#E5B94C" strokeWidth="1.5" />
    </svg>
  );
}
