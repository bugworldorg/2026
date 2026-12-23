import React from 'react';

/**
 * Fig. 1 — Inline SVG archival flat-lay study of an open musical notebook,
 * brass tuning fork, pressed meadow fern, and cedar pencil on warm linen.
 */
export const SheetMusicStudySvg: React.FC = () => (
  <svg
    viewBox="0 0 600 450"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Illustration of an open musical score notebook beside a brass tuning fork, pressed fern frond, and pencil on pale linen"
    className="w-full h-full block"
  >
    <defs>
      <linearGradient id="linenBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ECE6D8" />
        <stop offset="100%" stopColor="#DED6C5" />
      </linearGradient>
      <linearGradient id="pageGradLeft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#FAF6EC" />
        <stop offset="88%" stopColor="#F4EEE1" />
        <stop offset="100%" stopColor="#DCD3BE" />
      </linearGradient>
      <linearGradient id="pageGradRight" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#DCD3BE" />
        <stop offset="12%" stopColor="#F5EFE2" />
        <stop offset="100%" stopColor="#FCF9F2" />
      </linearGradient>
    </defs>

    {/* Warm linen desk surface */}
    <rect width="600" height="450" fill="url(#linenBg)" />
    {/* Subtle linen weave lines */}
    <g stroke="#CFC5B2" strokeWidth="1" opacity="0.28">
      {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400].map((y) => (
        <line key={y} x1="0" y1={y} x2="600" y2={y} />
      ))}
    </g>

    {/* Soft cast shadow under notebook */}
    <rect x="92" y="88" width="420" height="290" rx="6" fill="#29251E" opacity="0.14" transform="rotate(-2 300 230)" />

    {/* Open Vintage Score Notebook */}
    <g transform="rotate(-2 300 226)">
      {/* Leather/buckram cover edges */}
      <rect x="82" y="76" width="436" height="292" rx="6" fill="#3B4D42" />
      {/* Left page */}
      <rect x="92" y="84" width="208" height="276" rx="2" fill="url(#pageGradLeft)" />
      {/* Right page */}
      <rect x="300" y="84" width="208" height="276" rx="2" fill="url(#pageGradRight)" />
      {/* Spine fold */}
      <line x1="300" y1="84" x2="300" y2="360" stroke="#BDB39E" strokeWidth="2" />

      {/* Staff lines — Left page */}
      {[124, 186, 248, 310].map((sy) => (
        <g key={`l-${sy}`} stroke="#8E8473" strokeWidth="1" opacity="0.58">
          {[0, 6, 12, 18, 24].map((offset) => (
            <line key={offset} x1="116" y1={sy + offset} x2="278" y2={sy + offset} />
          ))}
        </g>
      ))}
      {/* Hand-inked notes — Left page */}
      <g fill="#2C3E35">
        <ellipse cx="148" cy="136" rx="4.5" ry="3.2" transform="rotate(-18 148 136)" />
        <line x1="152" y1="135" x2="152" y2="112" stroke="#2C3E35" strokeWidth="1.5" />
        <ellipse cx="182" cy="130" rx="4.5" ry="3.2" transform="rotate(-18 182 130)" />
        <line x1="186" y1="129" x2="186" y2="108" stroke="#2C3E35" strokeWidth="1.5" />
        <path d="M152 112 L186 108" stroke="#2C3E35" strokeWidth="2.4" />

        <ellipse cx="222" cy="142" rx="4.5" ry="3.2" transform="rotate(-18 222 142)" />
        <line x1="226" y1="141" x2="226" y2="118" stroke="#2C3E35" strokeWidth="1.5" />
        <ellipse cx="156" cy="204" rx="4.5" ry="3.2" transform="rotate(-18 156 204)" />
        <line x1="160" y1="203" x2="160" y2="180" stroke="#2C3E35" strokeWidth="1.5" />
        <ellipse cx="204" cy="198" rx="4.5" ry="3.2" transform="rotate(-18 204 198)" />
        <line x1="208" y1="197" x2="208" y2="174" stroke="#2C3E35" strokeWidth="1.5" />
        <ellipse cx="242" cy="192" rx="4.5" ry="3.2" transform="rotate(-18 242 192)" />
        <line x1="246" y1="191" x2="246" y2="168" stroke="#2C3E35" strokeWidth="1.5" />
      </g>

      {/* Staff lines — Right page */}
      {[124, 186, 248, 310].map((sy) => (
        <g key={`r-${sy}`} stroke="#8E8473" strokeWidth="1" opacity="0.58">
          {[0, 6, 12, 18, 24].map((offset) => (
            <line key={offset} x1="322" y1={sy + offset} x2="484" y2={sy + offset} />
          ))}
        </g>
      ))}
      {/* Hand-inked notes — Right page */}
      <g fill="#2C3E35">
        <ellipse cx="352" cy="136" rx="4.5" ry="3.2" transform="rotate(-18 352 136)" />
        <line x1="356" y1="135" x2="356" y2="112" stroke="#2C3E35" strokeWidth="1.5" />
        <ellipse cx="394" cy="124" rx="4.5" ry="3.2" transform="rotate(-18 394 124)" />
        <line x1="398" y1="123" x2="398" y2="102" stroke="#2C3E35" strokeWidth="1.5" />
        <ellipse cx="438" cy="130" rx="4.5" ry="3.2" transform="rotate(-18 438 130)" />
        <line x1="442" y1="129" x2="442" y2="106" stroke="#2C3E35" strokeWidth="1.5" />

        <ellipse cx="368" cy="260" rx="4.5" ry="3.2" transform="rotate(-18 368 260)" />
        <line x1="372" y1="259" x2="372" y2="236" stroke="#2C3E35" strokeWidth="1.5" />
        <ellipse cx="420" cy="254" rx="4.5" ry="3.2" transform="rotate(-18 420 254)" />
        <line x1="424" y1="253" x2="424" y2="230" stroke="#2C3E35" strokeWidth="1.5" />
      </g>

      {/* Pressed Meadow Fern resting gracefully across right page */}
      <g transform="translate(362, 165) rotate(24)" opacity="0.88">
        <path d="M0 0 Q58 14 118 4" stroke="#4D6E49" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        {[14, 28, 42, 56, 70, 84, 98].map((fx, i) => {
          const len = 26 - i * 2.4;
          return (
            <g key={fx} fill="#5C7F54">
              <ellipse cx={fx} cy={-len * 0.45} rx="4.2" ry={len * 0.5} transform={`rotate(-18 ${fx} ${-len * 0.45})`} />
              <ellipse cx={fx} cy={len * 0.55} rx="4.2" ry={len * 0.48} transform={`rotate(18 ${fx} ${len * 0.55})`} />
            </g>
          );
        })}
      </g>
    </g>

    {/* Vintage Brass Tuning Fork */}
    <g transform="translate(502, 224) rotate(14)">
      <path
        d="M-12 -80 L-12 -8 C-12 12 12 12 12 -8 L12 -80"
        stroke="#B38D42"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M0 10 L0 64" stroke="#9B7732" strokeWidth="7" strokeLinecap="round" />
      <circle cx="0" cy="68" r="7" fill="#C49D52" stroke="#7A5B23" strokeWidth="1.2" />
    </g>

    {/* Wooden Pencil */}
    <g transform="translate(110, 386) rotate(-8)">
      <rect x="0" y="-5" width="184" height="10" rx="1.5" fill="#C89F5D" />
      <rect x="0" y="-5" width="184" height="3.5" fill="#DCBB80" />
      <polygon points="184,-5 206,0 184,5" fill="#E8D8B9" />
      <polygon points="200,-1.5 206,0 200,1.5" fill="#2A2B2A" />
      <rect x="-14" y="-5" width="14" height="10" rx="1" fill="#8C8C82" />
    </g>
  </svg>
);

/**
 * Fig. 2 — Inline SVG architectural close-up of verdigris wrought-iron
 * pavilion balustrade, scalloped timber eaves, and sunlit garden leaves.
 */
export const IronworkStudySvg: React.FC = () => (
  <svg
    viewBox="0 0 600 450"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Illustration of ornate verdigris wrought-iron park bandstand balustrade, timber eaves, and sunlit leaves"
    className="w-full h-full block"
  >
    <defs>
      <linearGradient id="studySky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#DDE8E1" />
        <stop offset="100%" stopColor="#F2EBDC" />
      </linearGradient>
    </defs>

    {/* Soft backlit sky */}
    <rect width="600" height="450" fill="url(#studySky)" />

    {/* Sunlit maple leaf canopy silhouettes in background */}
    <g fill="#9BB589" opacity="0.62">
      <circle cx="96" cy="140" r="88" />
      <circle cx="230" cy="110" r="76" />
      <circle cx="510" cy="190" r="108" />
      <circle cx="430" cy="270" r="82" fill="#829F71" />
      <circle cx="140" cy="295" r="74" fill="#779367" />
    </g>

    {/* Curved Timber Roof Eave overhead */}
    <path d="M0 0 L600 0 L600 128 Q300 72 0 116 Z" fill="#23473C" />
    <path d="M0 108 Q300 64 600 120 L600 132 Q300 76 0 120 Z" fill="#9E7C41" />
    {/* Scalloped decorative wooden eaves fringe */}
    <path
      d="M0 120 Q25 144 50 120 Q75 144 100 120 Q125 144 150 120 Q175 144 200 120 Q225 144 250 120 Q275 144 300 120 Q325 144 350 120 Q375 144 400 120 Q425 144 450 120 Q475 144 500 120 Q525 144 550 120 Q575 144 600 120 L600 110 L0 110 Z"
      fill="#2C594B"
    />

    {/* Cast-Iron Column on Left */}
    <rect x="64" y="106" width="38" height="344" fill="#244A3E" />
    <rect x="72" y="106" width="8" height="344" fill="#467C6A" opacity="0.6" />
    <rect x="94" y="106" width="8" height="344" fill="#17332A" opacity="0.55" />
    <rect x="52" y="122" width="62" height="16" rx="2" fill="#1B3A30" />

    {/* Hanging Classic Brass Park Lantern */}
    <g>
      <path d="M102 186 Q168 184 196 156" stroke="#1F3E34" strokeWidth="4" fill="none" />
      <line x1="196" y1="156" x2="196" y2="178" stroke="#1F3E34" strokeWidth="2.5" />
      <polygon points="172,190 220,190 212,178 180,178" fill="#2C594B" stroke="#17332A" strokeWidth="1.5" />
      <polygon points="178,190 214,190 206,238 186,238" fill="#FAF0CF" stroke="#8E6E34" strokeWidth="2" />
      <line x1="196" y1="190" x2="196" y2="238" stroke="#8E6E34" strokeWidth="1.6" />
      <rect x="184" y="238" width="24" height="8" rx="1.5" fill="#2C594B" />
    </g>

    {/* Ornate Wrought-Iron Scrollwork Balustrade across foreground */}
    <g stroke="#21463A" fill="none">
      <line x1="0" y1="286" x2="600" y2="286" strokeWidth="10" />
      <line x1="0" y1="296" x2="600" y2="296" stroke="#4D8572" strokeWidth="2" opacity="0.7" />
      <line x1="0" y1="428" x2="600" y2="428" strokeWidth="12" />

      {[140, 240, 340, 440, 540].map((cx) => (
        <g key={cx}>
          <line x1={cx - 48} y1="286" x2={cx - 48} y2="428" strokeWidth="4" />
          <path d={`M${cx - 38} 356 C${cx - 38} 308 ${cx} 308 ${cx} 356 C${cx} 404 ${cx + 38} 404 ${cx + 38} 356`} strokeWidth="5.5" />
          <circle cx={cx} cy="356" r="14" stroke="#8E6E34" strokeWidth="3" />
          <circle cx={cx} cy="356" r="5" fill="#B6914A" stroke="none" />
          <path d={`M${cx - 26} 312 Q${cx} 326 ${cx + 26} 312`} strokeWidth="3" />
          <path d={`M${cx - 26} 402 Q${cx} 388 ${cx + 26} 402`} strokeWidth="3" />
        </g>
      ))}
    </g>

    {/* Stone Plinth Ledge */}
    <rect x="0" y="428" width="600" height="22" fill="#CFC6B4" />
  </svg>
);
