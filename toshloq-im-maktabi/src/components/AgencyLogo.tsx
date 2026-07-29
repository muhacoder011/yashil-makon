import React from "react";

interface AgencyLogoProps {
  className?: string;
  variant?: "emblem-only" | "full-card";
  size?: number;
}

export default function AgencyLogo({
  className = "",
  variant = "emblem-only",
  size = 80,
}: AgencyLogoProps) {
  const isFullCard = variant === "full-card";

  const emblem = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="transition-transform duration-300 hover:scale-105 drop-shadow-md shrink-0"
      id="agency-emblem-svg"
    >
      <defs>
        <linearGradient id="agencyGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="agencyBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="wingGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <filter id="logoGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#F59E0B" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Outer 8-pointed star background & border (Rub el Hizb) */}
      <rect
        x="32"
        y="32"
        width="136"
        height="136"
        rx="12"
        fill="url(#agencyBlue)"
        stroke="url(#agencyGold)"
        strokeWidth="7"
        id="star-square-1"
      />
      <rect
        x="32"
        y="32"
        width="136"
        height="136"
        rx="12"
        fill="url(#agencyBlue)"
        stroke="url(#agencyGold)"
        strokeWidth="7"
        transform="rotate(45 100 100)"
        id="star-square-2"
      />

      {/* Outer Golden Ring */}
      <circle
        cx="100"
        cy="100"
        r="58"
        stroke="url(#agencyGold)"
        strokeWidth="4"
        fill="none"
        id="outer-gold-circle"
      />

      {/* Inner Dashed Accent Ring */}
      <circle
        cx="100"
        cy="100"
        r="52"
        stroke="#FDE047"
        strokeWidth="2.5"
        strokeDasharray="6 3"
        fill="none"
        id="inner-dash-circle"
      />

      {/* Globe Lat/Long grid background lines */}
      <g stroke="#38BDF8" strokeWidth="1.8" opacity="0.45" id="globe-grid">
        <path d="M 52 82 Q 100 98 148 82" fill="none" />
        <path d="M 52 118 Q 100 134 148 118" fill="none" />
        <path d="M 82 52 Q 98 100 82 148" fill="none" />
        <path d="M 118 52 Q 102 100 118 148" fill="none" />
      </g>

      {/* Majestic Humo Bird (Phoenix) - Bold Golden Wings */}
      <g fill="url(#wingGold)" filter="url(#logoGlow)" id="humo-bird">
        {/* Left Wing Layered Feathers */}
        <path
          d="M 100 116 
             C 82 102, 60 84, 56 64 
             C 54 54, 62 64, 69 74 
             C 75 82, 82 94, 92 100
             C 76 86, 68 70, 68 56
             C 68 50, 74 60, 80 70
             C 86 78, 94 90, 98 96 Z"
          id="left-wing"
        />
        {/* Right Wing Layered Feathers */}
        <path
          d="M 100 116 
             C 118 102, 140 84, 144 64 
             C 146 54, 138 64, 131 74 
             C 125 82, 118 94, 108 100
             C 124 86, 132 70, 132 56
             C 132 50, 126 60, 120 70
             C 114 78, 106 90, 102 96 Z"
          id="right-wing"
        />
        {/* Bird Body & Head */}
        <path
          d="M 100 84 L 95 110 L 100 118 L 105 110 Z"
          fill="url(#agencyGold)"
          id="bird-body"
        />
        <circle cx="100" cy="78" r="6" fill="#FEF08A" stroke="#B45309" strokeWidth="1.5" id="bird-head" />
        
        {/* Radiant Crown Star above Head */}
        <path d="M 100 64 L 102 69 L 107 70 L 103 74 L 104 79 L 100 76 L 96 79 L 97 74 L 93 70 L 98 69 Z" fill="#FDE047" id="crown-star" />
      </g>

      {/* Open Book at the bottom, symbolizing Education */}
      <g id="open-book">
        {/* Left Page */}
        <path
          d="M 100 132 
             C 86 122, 70 126, 60 132 
             L 60 148 
             C 70 142, 86 138, 100 148 
             Z"
          fill="#FFFFFF"
          stroke="url(#agencyGold)"
          strokeWidth="2.5"
        />
        {/* Right Page */}
        <path
          d="M 100 132 
             C 114 122, 130 126, 140 132 
             L 140 148 
             C 130 142, 114 138, 100 148 
             Z"
          fill="#FFFFFF"
          stroke="url(#agencyGold)"
          strokeWidth="2.5"
        />
        {/* Book Spine Center Line */}
        <line
          x1="100"
          y1="130"
          x2="100"
          y2="149"
          stroke="#B45309"
          strokeWidth="3"
        />
      </g>
    </svg>
  );

  if (isFullCard) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-b from-indigo-950 to-slate-950 text-white p-6 rounded-2xl shadow-2xl border-2 border-amber-500/40 text-center ${className}`}
        id="full-agency-card"
      >
        <div className="text-white mb-4" id="emblem-container">
          {emblem}
        </div>
        <div className="font-display font-bold tracking-widest text-[10px] sm:text-xs text-amber-200 uppercase leading-snug max-w-[200px]" id="agency-text">
          IXTISOSLASHTIRILGAN <br />
          TA'LIM MUASSASALARI <br />
          <span className="text-white font-extrabold text-[12px] sm:text-sm text-amber-400">AGENTLIGI</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center ${className}`} id="emblem-only-container">
      {emblem}
    </div>
  );
}

