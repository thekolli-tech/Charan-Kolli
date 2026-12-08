"use client";

import React, { useRef, useState } from "react";
import { Eye } from "lucide-react";

export default function SpydyHeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 42 });
  const [isHovering, setIsHovering] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x, y });
    if (!isHovering) setIsHovering(true);
  };

  const radius = isHovering ? "115px" : "0px";
  const maskStyle: React.CSSProperties = {
    clipPath: `circle(${radius} at ${pos.x}% ${pos.y}%)`,
    WebkitClipPath: `circle(${radius} at ${pos.x}% ${pos.y}%)`,
    transition: isHovering ? "clip-path 0.08s ease-out" : "clip-path 0.35s ease-out",
  };

  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setIsHovering(true)}
        onPointerLeave={() => setIsHovering(false)}
        onClick={() => setIsHovering((prev) => !prev)}
        role="img"
        aria-label="Interactive hero portrait: hover or tap to reveal the builder behind the mask"
        className="relative aspect-[4/4.3] w-full cursor-crosshair select-none overflow-hidden rounded-3xl border border-[#e4e2dc] bg-[#f8f7f4] shadow-[0_24px_60px_-20px_rgba(17,17,17,0.14)]"
      >
        {/* Subtle grid backdrop */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(#111111 0.75px, transparent 0.75px)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Layer 1: Masked Web-Hero Portrait (Default) */}
        <svg
          viewBox="0 0 400 430"
          fill="none"
          className="relative z-10 h-full w-full"
          aria-hidden="true"
        >
          {/* Ambient red halo */}
          <circle cx="200" cy="195" r="145" fill="#C81E24" fillOpacity="0.08" />
          {/* Shoulders / Suit */}
          <path
            d="M52 430 C64 330 112 290 200 290 C288 290 336 330 348 430 Z"
            fill="#1D4ED8"
            stroke="#111111"
            strokeWidth="3.5"
          />
          <path
            d="M118 298 C155 288 245 288 282 298 L255 430 L145 430 Z"
            fill="#C81E24"
            stroke="#111111"
            strokeWidth="3"
          />
          {/* Suit web lines */}
          <path
            d="M200 290 L200 430 M160 300 L145 430 M240 300 L255 430 M135 340 Q200 356 265 340 M142 385 Q200 400 258 385"
            stroke="#111111"
            strokeOpacity="0.35"
            strokeWidth="1.8"
          />
          {/* Chest emblem */}
          <circle cx="200" cy="360" r="11" fill="#111111" />
          <path
            d="M190 352 L174 338 M210 352 L226 338 M189 360 L170 362 M211 360 L230 362 M191 368 L176 384 M209 368 L224 384"
            stroke="#111111"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Neck */}
          <path
            d="M168 250 L232 250 L226 298 L174 298 Z"
            fill="#B5171D"
            stroke="#111111"
            strokeWidth="3"
          />
          {/* Masked Head */}
          <path
            d="M200 72 C256 72 288 118 282 184 C277 235 242 276 200 276 C158 276 123 235 118 184 C112 118 144 72 200 72 Z"
            fill="#C81E24"
            stroke="#111111"
            strokeWidth="3.5"
          />
          {/* Mask Webbing */}
          <g stroke="#111111" strokeOpacity="0.42" strokeWidth="1.6">
            <line x1="200" y1="72" x2="200" y2="276" />
            <line x1="142" y1="96" x2="258" y2="252" />
            <line x1="258" y1="96" x2="142" y2="252" />
            <line x1="118" y1="176" x2="282" y2="176" />
            <ellipse cx="200" cy="172" rx="48" ry="62" />
            <ellipse cx="200" cy="172" rx="74" ry="86" />
          </g>
          {/* Iconic White Mask Eyes */}
          <path
            d="M135 152 Q165 186 190 158 Q168 128 135 152 Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M265 152 Q235 186 210 158 Q232 128 265 152 Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Layer 2: "Behind the Mask" Tech Builder Reveal Layer */}
        <div
          style={maskStyle}
          className="pointer-events-none absolute inset-0 z-20 bg-[#111111]"
        >
          <svg
            viewBox="0 0 400 430"
            fill="none"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* Tech grid & glow */}
            <circle cx="200" cy="175" r="135" fill="#C81E24" fillOpacity="0.22" />
            <circle
              cx="200"
              cy="175"
              r="112"
              stroke="#C81E24"
              strokeOpacity="0.5"
              strokeDasharray="6 6"
              strokeWidth="1.5"
            />
            {/* Architect Silhouette */}
            <path
              d="M52 430 C64 330 112 290 200 290 C288 290 336 330 348 430 Z"
              fill="#1E1E22"
              stroke="#C81E24"
              strokeWidth="2.5"
            />
            {/* Monogram CTK Badge */}
            <rect
              x="148"
              y="330"
              width="104"
              height="44"
              rx="8"
              fill="#111111"
              stroke="#C81E24"
              strokeWidth="2"
            />
            <text
              x="200"
              y="359"
              textAnchor="middle"
              fill="#F8F7F4"
              fontSize="20"
              fontWeight="700"
              fontFamily="monospace"
              letterSpacing="3"
            >
              CTK
            </text>
            {/* Unmasked Tech Visor / Builder Core */}
            <path
              d="M200 72 C256 72 288 118 282 184 C277 235 242 276 200 276 C158 276 123 235 118 184 C112 118 144 72 200 72 Z"
              fill="#18181B"
              stroke="#F8F7F4"
              strokeWidth="2.5"
            />
            {/* Circuit lines & product architecture */}
            <path
              d="M150 130 L180 130 L190 142 L210 142 L220 130 L250 130"
              stroke="#C81E24"
              strokeWidth="2"
            />
            <path
              d="M140 165 L172 165 M228 165 L260 165 M200 105 L200 132"
              stroke="#F8F7F4"
              strokeOpacity="0.5"
              strokeWidth="1.6"
            />
            {/* Glowing Builder Eyes / Visor */}
            <rect
              x="142"
              y="152"
              width="44"
              height="16"
              rx="4"
              fill="#C81E24"
            />
            <rect
              x="214"
              y="152"
              width="44"
              height="16"
              rx="4"
              fill="#C81E24"
            />
            <text
              x="200"
              y="220"
              textAnchor="middle"
              fill="#F8F7F4"
              fontSize="13"
              fontFamily="monospace"
              letterSpacing="2"
            >
              PRODUCT BUILDER
            </text>
            <text
              x="200"
              y="240"
              textAnchor="middle"
              fill="#C81E24"
              fontSize="11"
              fontFamily="monospace"
              letterSpacing="1.5"
            >
              AI · SAAS · GROWTH
            </text>
          </svg>
        </div>

        {/* Hover to Reveal Pill */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[#111111]/15 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-sm">
          <Eye className="h-3.5 w-3.5 text-[#c81e24]" aria-hidden="true" />
          <span className="font-mono-label text-[10px] font-semibold uppercase tracking-widest text-[#111111]">
            {isHovering ? "Behind the Mask" : "Hover to Reveal"}
          </span>
        </div>
      </div>
    </div>
  );
}
