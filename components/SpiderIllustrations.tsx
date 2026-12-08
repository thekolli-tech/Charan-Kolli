import React from "react";

export function CornerWebTopLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="#111111" strokeOpacity="0.18" strokeWidth="1.2">
        <line x1="0" y1="0" x2="250" y2="40" />
        <line x1="0" y1="0" x2="220" y2="120" />
        <line x1="0" y1="0" x2="165" y2="190" />
        <line x1="0" y1="0" x2="95" y2="235" />
        <line x1="0" y1="0" x2="28" y2="255" />
        <path d="M55 9 Q48 27 36 42 Q22 52 6 56" />
        <path d="M108 17 Q94 52 70 81 Q42 100 12 108" />
        <path d="M162 26 Q142 78 106 122 Q64 150 18 164" />
        <path d="M215 35 Q188 104 140 162 Q82 200 24 218" />
      </g>
    </svg>
  );
}

export function CornerWebBottomRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="#111111" strokeOpacity="0.16" strokeWidth="1.2">
        <line x1="260" y1="260" x2="10" y2="220" />
        <line x1="260" y1="260" x2="40" y2="140" />
        <line x1="260" y1="260" x2="95" y2="70" />
        <line x1="260" y1="260" x2="165" y2="25" />
        <line x1="260" y1="260" x2="232" y2="5" />
        <path d="M205 251 Q212 233 224 218 Q238 208 254 204" />
        <path d="M152 243 Q166 208 190 179 Q218 160 248 152" />
        <path d="M98 234 Q118 182 154 138 Q196 110 242 96" />
        <path d="M45 225 Q72 156 120 98 Q178 60 236 42" />
      </g>
    </svg>
  );
}

export function HangingHeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Web strand */}
      <line x1="90" y1="0" x2="90" y2="78" stroke="#111111" strokeWidth="2" strokeDasharray="3 2" />
      {/* Boots / Legs */}
      <path d="M74 78 L86 116 L90 120 L94 116 L106 78 Z" fill="#C81E24" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M76 90 L86 95 M104 90 L94 95" stroke="#111111" strokeWidth="1.5" />
      {/* Torso (Blue & Red suit) */}
      <path d="M68 118 L112 118 L104 176 L76 176 Z" fill="#1D4ED8" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M78 118 L102 118 L98 172 L82 172 Z" fill="#C81E24" stroke="#111111" strokeWidth="2" />
      {/* Spider emblem */}
      <circle cx="90" cy="146" r="5" fill="#111111" />
      <path d="M85 142 L79 136 M95 142 L101 136 M85 149 L79 156 M95 149 L101 156" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
      {/* Arms */}
      <path d="M68 124 L48 164 L57 170 L75 138" fill="#C81E24" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M112 124 L132 164 L123 170 L105 138" fill="#C81E24" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Inverted Head */}
      <ellipse cx="90" cy="194" rx="22" ry="27" fill="#C81E24" stroke="#111111" strokeWidth="2.8" />
      {/* Web lines on head */}
      <path d="M90 167 L90 221 M72 182 L108 206 M108 182 L72 206" stroke="#111111" strokeOpacity="0.45" strokeWidth="1.2" />
      {/* Eyes (upside down expression) */}
      <path d="M74 198 Q82 190 87 201 Q80 206 74 198 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
      <path d="M106 198 Q98 190 93 201 Q100 206 106 198 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
    </svg>
  );
}

export function StandingHeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 320"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Head */}
      <ellipse cx="100" cy="54" rx="23" ry="28" fill="#C81E24" stroke="#111111" strokeWidth="2.8" />
      <path d="M100 26 L100 82 M80 42 L120 66 M120 42 L80 66" stroke="#111111" strokeOpacity="0.4" strokeWidth="1.2" />
      <path d="M83 48 Q91 57 97 46 Q90 41 83 48 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
      <path d="M117 48 Q109 57 103 46 Q110 41 117 48 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />
      {/* Neck & Shoulders */}
      <path d="M62 94 Q100 80 138 94 L126 168 L74 168 Z" fill="#1D4ED8" stroke="#111111" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M78 88 Q100 82 122 88 L114 168 L86 168 Z" fill="#C81E24" stroke="#111111" strokeWidth="2.2" />
      {/* Emblem */}
      <circle cx="100" cy="122" r="5.5" fill="#111111" />
      <path d="M95 118 L88 111 M105 118 L112 111 M95 126 L88 134 M105 126 L112 134" stroke="#111111" strokeWidth="1.8" strokeLinecap="round" />
      {/* Arms */}
      <path d="M62 96 L46 156 L58 162 L74 114" fill="#1D4ED8" stroke="#111111" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M138 96 L154 156 L142 162 L126 114" fill="#1D4ED8" stroke="#111111" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Gloves */}
      <path d="M46 156 L42 178 L54 180 L58 162 Z" fill="#C81E24" stroke="#111111" strokeWidth="2.4" />
      <path d="M154 156 L158 178 L146 180 L142 162 Z" fill="#C81E24" stroke="#111111" strokeWidth="2.4" />
      {/* Legs */}
      <path d="M74 168 L68 250 L88 250 L98 184 L102 184 L112 250 L132 250 L126 168 Z" fill="#1D4ED8" stroke="#111111" strokeWidth="2.8" strokeLinejoin="round" />
      {/* Boots */}
      <path d="M68 250 L62 296 L88 296 L88 250 Z" fill="#C81E24" stroke="#111111" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M112 250 L112 296 L138 296 L132 250 Z" fill="#C81E24" stroke="#111111" strokeWidth="2.6" strokeLinejoin="round" />
      {/* Ground shadow */}
      <ellipse cx="100" cy="304" rx="52" ry="7" fill="#111111" fillOpacity="0.1" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}
