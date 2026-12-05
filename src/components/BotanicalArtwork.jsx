/**
 * Lightweight inline botanical SVG decorations matching the calm sage/ivory palette.
 */

export function LotusEmblem({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 6C16.5 12 16.5 21 20 28C23.5 21 23.5 12 20 6Z"
        fill="#4E8A63"
      />
      <path
        d="M11 11C10 17.5 13 24 19 28.5C17.5 22 15 15.5 11 11Z"
        fill="#72A883"
      />
      <path
        d="M29 11C30 17.5 27 24 21 28.5C22.5 22 25 15.5 29 11Z"
        fill="#72A883"
      />
      <path
        d="M5 19C7.5 24.5 12.5 28.5 19 30C15 26 10.5 22 5 19Z"
        fill="#9DC4A8"
      />
      <path
        d="M35 19C32.5 24.5 27.5 28.5 21 30C25 26 29.5 22 35 19Z"
        fill="#9DC4A8"
      />
    </svg>
  );
}

export function HeroBotanicalBg() {
  return (
    <svg
      viewBox="0 0 720 220"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroSageWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFF6F0" />
          <stop offset="100%" stopColor="#F6FAF6" />
        </linearGradient>
      </defs>
      <rect width="720" height="220" fill="url(#heroSageWash)" />
      {/* Soft sage hills */}
      <path
        d="M0 165 Q 150 105 320 170 T 720 140 L 720 220 L 0 220 Z"
        fill="#DFEDE1"
        opacity="0.7"
      />
      <path
        d="M0 190 Q 220 140 440 190 T 720 170 L 720 220 L 0 220 Z"
        fill="#FAF8F5"
      />
      {/* Left translucent botanical leaves */}
      <g opacity="0.55">
        <path d="M26 205 C10 145 25 90 58 60 C72 105 60 160 26 205 Z" fill="#C4DEC8" />
        <path d="M35 208 C45 155 75 118 118 98 C108 145 78 182 35 208 Z" fill="#B1D3B7" />
        <path d="M18 202 C-8 168 -4 125 18 96 C32 130 30 168 18 202 Z" fill="#D2E6D5" />
        <path d="M52 210 C75 182 110 168 148 172 C125 196 90 208 52 210 Z" fill="#9BC3A3" />
      </g>
    </svg>
  );
}

export function CornerLeavesAccent() {
  return (
    <svg
      viewBox="0 0 180 120"
      className="w-40 h-28 pointer-events-none select-none opacity-75"
      aria-hidden="true"
    >
      <path d="M20 120 Q 75 55 180 75 L 180 120 Z" fill="#E3EFE5" />
      <path d="M132 115 C110 85 112 45 135 18 C150 48 148 84 132 115 Z" fill="#77AA84" />
      <path d="M140 116 C142 82 160 52 178 36 C176 72 162 98 140 116 Z" fill="#5D926B" />
      <path d="M126 116 C100 100 84 74 82 48 C104 65 118 90 126 116 Z" fill="#95C1A0" />
    </svg>
  );
}
