export function CoverIllustration() {
  return (
    <div className="relative flex items-center justify-center w-full max-w-[520px] mx-auto select-none">
      <svg
        viewBox="0 0 520 440"
        className="w-full h-auto drop-shadow-[0_24px_50px_rgba(37,99,235,0.22)]"
        role="img"
        aria-label="Ilustrasi literasi, buku terbuka, penalaran kritis, dan kecerdasan"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="48%" r="45%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#2563EB" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#060D1F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pageLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#0F1E3F" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="pageRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0E7490" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0F1E3F" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="goldArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="nibGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="65%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="cyanBeam" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Atmospheric glow halo */}
        <circle cx="260" cy="215" r="195" fill="url(#coreGlow)" className="animate-pulse-ring" />

        {/* Orbital knowledge rings */}
        <ellipse
          cx="260"
          cy="215"
          rx="185"
          ry="72"
          fill="none"
          stroke="url(#goldArc)"
          strokeWidth="1.2"
          strokeOpacity="0.48"
          strokeDasharray="8 6"
          transform="rotate(-14 260 215)"
        />
        <ellipse
          cx="260"
          cy="215"
          rx="158"
          ry="58"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1"
          strokeOpacity="0.35"
          transform="rotate(18 260 215)"
        />
        <circle
          cx="260"
          cy="215"
          r="138"
          fill="none"
          stroke="#60A5FA"
          strokeWidth="0.9"
          strokeOpacity="0.22"
          strokeDasharray="3 7"
        />

        {/* Subtle reasoning network lines */}
        <g stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.42">
          <line x1="260" y1="120" x2="162" y2="148" />
          <line x1="260" y1="120" x2="358" y2="136" />
          <line x1="162" y1="148" x2="124" y2="210" />
          <line x1="358" y1="136" x2="394" y2="198" />
          <line x1="260" y1="120" x2="260" y2="66" />
          <line x1="162" y1="148" x2="215" y2="82" />
          <line x1="358" y1="136" x2="310" y2="82" />
        </g>

        {/* Reasoning node vertices */}
        <g>
          <circle cx="260" cy="66" r="5" fill="#FCD34D" />
          <circle cx="215" cy="82" r="4" fill="#38BDF8" />
          <circle cx="310" cy="82" r="4" fill="#38BDF8" />
          <circle cx="162" cy="148" r="5.5" fill="#60A5FA" />
          <circle cx="358" cy="136" r="5.5" fill="#FCD34D" />
          <circle cx="124" cy="210" r="4" fill="#06B6D4" />
          <circle cx="394" cy="198" r="4" fill="#06B6D4" />
        </g>

        {/* Open glowing book group */}
        <g className="animate-float-gentle">
          {/* Book ambient shadow base */}
          <ellipse cx="260" cy="346" rx="145" ry="18" fill="#020617" opacity="0.58" />

          {/* Back cover rim */}
          <path
            d="M112 246 C158 228 216 232 260 258 C304 232 362 228 408 246 L422 314 C368 294 310 296 260 326 C210 296 152 294 98 314 Z"
            fill="#0A1429"
            stroke="#38BDF8"
            strokeWidth="1.4"
            strokeOpacity="0.6"
          />

          {/* Left page */}
          <path
            d="M120 232 C164 214 216 218 258 246 L258 314 C216 286 164 282 108 302 Z"
            fill="url(#pageLeft)"
            stroke="#60A5FA"
            strokeWidth="1.2"
          />

          {/* Right page */}
          <path
            d="M400 232 C356 214 304 218 262 246 L262 314 C304 286 356 282 412 302 Z"
            fill="url(#pageRight)"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />

          {/* Subtle text lines on left page */}
          <g stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.55">
            <line x1="142" y1="242" x2="234" y2="250" />
            <line x1="138" y1="256" x2="232" y2="264" />
            <line x1="135" y1="270" x2="218" y2="277" />
            <line x1="131" y1="284" x2="205" y2="290" />
          </g>

          {/* Mini analytical chart motif on right page */}
          <g>
            <path
              d="M284 288 L284 252 L378 244"
              fill="none"
              stroke="#67E8F9"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
            <path
              d="M286 282 L314 268 L342 260 L374 248"
              fill="none"
              stroke="#FCD34D"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="314" cy="268" r="2.8" fill="#FDE68A" />
            <circle cx="342" cy="260" r="2.8" fill="#FDE68A" />
            <circle cx="374" cy="248" r="3" fill="#FFFFFF" />
          </g>

          {/* Book spine highlight */}
          <line x1="260" y1="246" x2="260" y2="316" stroke="#FCD34D" strokeWidth="2.4" strokeOpacity="0.85" />

          {/* Floating radiant fountain pen nib (language & literacy symbol) */}
          <g transform="translate(260, 162)">
            <path
              d="M0 -62 L24 -12 L10 34 L-10 34 L-24 -12 Z"
              fill="url(#nibGrad)"
              stroke="#FEF3C7"
              strokeWidth="1.3"
            />
            <line x1="0" y1="-62" x2="0" y2="4" stroke="#78350F" strokeWidth="2" />
            <circle cx="0" cy="4" r="4.5" fill="#060D1F" stroke="#FEF3C7" strokeWidth="1.4" />
            <rect x="-13" y="32" width="26" height="8" rx="2" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="1" />
          </g>

          {/* Subtle ascending knowledge rays */}
          <path d="M260 246 L210 156" stroke="url(#cyanBeam)" strokeWidth="1.5" strokeOpacity="0.45" />
          <path d="M260 246 L310 152" stroke="url(#cyanBeam)" strokeWidth="1.5" strokeOpacity="0.45" />
        </g>

        {/* Minimal typographic emblem cards integrated softly into art */}
        <g transform="translate(64, 118)">
          <rect width="74" height="28" rx="8" fill="#0F1D3A" stroke="#38BDF8" strokeOpacity="0.45" />
          <text x="37" y="18" textAnchor="middle" fill="#E0F2FE" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            IRT 2PL
          </text>
        </g>

        <g transform="translate(382, 108)">
          <rect width="84" height="28" rx="8" fill="#0F1D3A" stroke="#F59E0B" strokeOpacity="0.55" />
          <text x="42" y="18" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            200–800
          </text>
        </g>

        <g transform="translate(382, 336)">
          <rect width="88" height="28" rx="8" fill="#0F1D3A" stroke="#06B6D4" strokeOpacity="0.45" />
          <text x="44" y="18" textAnchor="middle" fill="#CFFAFE" fontSize="10" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            30 SOAL
          </text>
        </g>
      </svg>
    </div>
  );
}
