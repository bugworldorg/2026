import React from 'react';

interface PavilionBackdropSvgProps {
  isPlaying: boolean;
}

/**
 * Pure inline SVG Edwardian botanical park bandstand pavilion.
 * Zero raster assets — crisp at every resolution.
 */
export const PavilionBackdropSvg: React.FC<PavilionBackdropSvgProps> = ({ isPlaying }) => {
  return (
    <svg
      viewBox="0 0 1200 675"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Outdoor Edwardian botanical park bandstand pavilion surrounded by oak trees, meadow grass, ferns, and clover"
      className="w-full h-full block select-none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4ECE6" />
          <stop offset="52%" stopColor="#F4EFE1" />
          <stop offset="100%" stopColor="#E8E4D3" />
        </linearGradient>
        <linearGradient id="sunGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FFF7DC" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="meadowBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8D6B9" />
          <stop offset="100%" stopColor="#A8BE95" />
        </linearGradient>
        <linearGradient id="meadowMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9DB787" />
          <stop offset="100%" stopColor="#7C9A6A" />
        </linearGradient>
        <linearGradient id="meadowFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#89A673" />
          <stop offset="100%" stopColor="#658255" />
        </linearGradient>
        <linearGradient id="roofGrad" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#3B6E5C" />
          <stop offset="48%" stopColor="#2C594B" />
          <stop offset="100%" stopColor="#1F4237" />
        </linearGradient>
        <linearGradient id="roofShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#18342C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#18342C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="woodCeiling" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E5236" />
          <stop offset="100%" stopColor="#B8956A" />
        </linearGradient>
        <linearGradient id="woodDeck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8AB82" />
          <stop offset="100%" stopColor="#9D7D54" />
        </linearGradient>
        <linearGradient id="stoneBase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DFD8C8" />
          <stop offset="100%" stopColor="#BEB5A2" />
        </linearGradient>
        <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4DDCC" />
          <stop offset="100%" stopColor="#C8BEA7" />
        </linearGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect width="1200" height="675" fill="url(#skyGrad)" />

      {/* Warm afternoon sunbeams */}
      <circle cx="240" cy="115" r="190" fill="url(#sunGlow)" />
      <polygon points="150,0 380,0 640,480 410,480" fill="#FFF7DC" opacity="0.16" />
      <polygon points="280,0 440,0 820,460 660,460" fill="#FFF7DC" opacity="0.1" />

      {/* Distant soft treeline */}
      <path
        d="M0 365 Q80 285 180 315 Q260 255 370 305 Q460 275 560 315 Q680 260 790 310 Q900 250 1010 300 Q1110 265 1200 320 L1200 470 L0 470 Z"
        fill="#BCCAB0"
        opacity="0.72"
      />

      {/* Midground Oak Tree Canopies (left & right framing) */}
      <g opacity="0.92">
        {/* Left Oak Trunk & Branches */}
        <path d="M98 465 C106 390 108 320 94 210 L132 210 C124 315 128 385 144 465 Z" fill="#5F5344" />
        <path d="M114 310 Q158 270 198 258" stroke="#5F5344" strokeWidth="10" strokeLinecap="round" />
        <path d="M104 295 Q68 250 38 232" stroke="#5F5344" strokeWidth="9" strokeLinecap="round" />
        <circle cx="80" cy="185" r="95" fill="#7D9B70" />
        <circle cx="170" cy="210" r="82" fill="#8EAD7F" />
        <circle cx="120" cy="128" r="88" fill="#6F8E63" />
        <circle cx="22" cy="155" r="76" fill="#658359" />
        <circle cx="235" cy="160" r="64" fill="#9BB889" opacity="0.88" />

        {/* Right Oak Trunk & Branches */}
        <path d="M1058 465 C1070 385 1072 315 1066 215 L1106 215 C1094 320 1098 390 1114 465 Z" fill="#584C3E" />
        <path d="M1076 300 Q1034 258 994 244" stroke="#584C3E" strokeWidth="10" strokeLinecap="round" />
        <circle cx="1124" cy="188" r="98" fill="#6D8C61" />
        <circle cx="1028" cy="214" r="86" fill="#7F9F71" />
        <circle cx="1082" cy="120" r="88" fill="#5F7E55" />
        <circle cx="1182" cy="145" r="74" fill="#57754D" />
        <circle cx="964" cy="170" r="60" fill="#94B183" opacity="0.85" />
      </g>

      {/* Rolling Park Lawn Layers */}
      <path d="M0 420 Q300 388 600 408 Q900 426 1200 398 L1200 675 L0 675 Z" fill="url(#meadowBack)" />
      <path d="M0 468 Q340 436 620 458 Q930 480 1200 446 L1200 675 L0 675 Z" fill="url(#meadowMid)" />
      <path d="M0 538 Q360 510 600 524 Q880 538 1200 508 L1200 675 L0 675 Z" fill="url(#meadowFront)" />

      {/* Warm Stone Walkway Leading to Pavilion Steps */}
      <path
        d="M525 508 L675 508 C710 568 785 628 845 675 L355 675 C415 628 490 568 525 508 Z"
        fill="url(#pathGrad)"
        opacity="0.92"
      />
      {/* Subtle flagstone joints */}
      <g stroke="#B3A992" strokeWidth="1.5" opacity="0.55">
        <path d="M482 558 Q600 548 718 558" />
        <path d="M446 602 Q600 590 754 602" />
        <path d="M398 648 Q600 636 802 648" />
        <line x1="600" y1="510" x2="600" y2="675" opacity="0.35" />
      </g>

      {/* Ground Contact Shadow Beneath Pavilion */}
      <ellipse cx="600" cy="508" rx="305" ry="30" fill="#2A3E2A" opacity="0.22" />

      {/* =================================================== */}
      {/* THE BEETLE BANDSTAND OCTAGONAL PAVILION             */}
      {/* =================================================== */}
      <g id="pavilion">
        {/* Back interior shadow alcove & timber ceiling */}
        <polygon points="342,262 858,262 830,456 370,456" fill="#E8E4D3" opacity="0.35" />
        <polygon points="315,246 885,246 842,286 358,286" fill="url(#woodCeiling)" />
        {/* Warm recessed cupola underside */}
        <path d="M362 270 Q600 225 838 270" stroke="#4D3925" strokeWidth="3" opacity="0.4" />

        {/* Back wrought-iron railing seen through pavilion */}
        <g stroke="#284C40" strokeWidth="2.2" opacity="0.55">
          <line x1="398" y1="392" x2="802" y2="392" />
          <line x1="398" y1="432" x2="802" y2="432" />
          {Array.from({ length: 19 }).map((_, idx) => {
            const x = 408 + idx * 21.3;
            return <line key={idx} x1={x} y1="392" x2={x} y2="432" strokeWidth="1.4" />;
          })}
        </g>

        {/* Stone Octagonal Plinth Base */}
        <polygon points="312,456 888,456 896,502 304,502" fill="url(#stoneBase)" stroke="#8F8776" strokeWidth="1.5" />
        {/* Plinth masonry segments */}
        <line x1="378" y1="456" x2="372" y2="502" stroke="#9F9785" strokeWidth="1.5" />
        <line x1="504" y1="456" x2="502" y2="502" stroke="#9F9785" strokeWidth="1.5" />
        <line x1="696" y1="456" x2="698" y2="502" stroke="#9F9785" strokeWidth="1.5" />
        <line x1="822" y1="456" x2="828" y2="502" stroke="#9F9785" strokeWidth="1.5" />

        {/* Wooden Stage Deck inside the arches */}
        <polygon points="356,434 844,434 888,456 312,456" fill="url(#woodDeck)" stroke="#6F5435" strokeWidth="1.2" />
        {/* Floor plank perspective lines */}
        <g stroke="#7A5D3B" strokeWidth="1" opacity="0.38">
          <line x1="420" y1="434" x2="392" y2="456" />
          <line x1="490" y1="434" x2="478" y2="456" />
          <line x1="548" y1="434" x2="544" y2="456" />
          <line x1="600" y1="434" x2="600" y2="456" />
          <line x1="652" y1="434" x2="656" y2="456" />
          <line x1="710" y1="434" x2="722" y2="456" />
          <line x1="780" y1="434" x2="808" y2="456" />
        </g>

        {/* Center Front Stone Entrance Steps */}
        <rect x="526" y="476" width="148" height="14" rx="1.5" fill="#E6E0D1" stroke="#8F8776" strokeWidth="1.2" />
        <rect x="514" y="490" width="172" height="14" rx="1.5" fill="#D9D1C0" stroke="#8F8776" strokeWidth="1.2" />
        <rect x="502" y="504" width="196" height="12" rx="1.5" fill="#CCC3B1" stroke="#8F8776" strokeWidth="1.2" />

        {/* Back secondary cast-iron columns */}
        <g fill="#254C3F" opacity="0.72">
          <rect x="418" y="262" width="8" height="174" />
          <rect x="774" y="262" width="8" height="174" />
        </g>

        {/* Primary Front Verdigris Cast-Iron Columns */}
        {[332, 466, 722, 856].map((colX) => (
          <g key={colX}>
            {/* Column plinth cap */}
            <rect x={colX - 4} y="446" width="20" height="10" rx="1" fill="#1F4237" />
            <rect x={colX - 2} y="438" width="16" height="8" fill="#2C594B" />
            {/* Main fluted shaft */}
            <rect x={colX} y="256" width="12" height="184" fill="#2C594B" />
            <rect x={colX + 2} y="256" width="3" height="184" fill="#467E6B" opacity="0.65" />
            <rect x={colX + 9} y="256" width="3" height="184" fill="#1A382E" opacity="0.55" />
            {/* Ornate capital */}
            <rect x={colX - 4} y="250" width="20" height="9" rx="1.5" fill="#1F4237" />
            <rect x={colX - 6} y="246" width="24" height="5" rx="1" fill="#8E6E34" />
          </g>
        ))}

        {/* Ornate Cast-Iron Scrollwork Spandrel Arches */}
        <g stroke="#2C594B" strokeWidth="3.5" fill="none">
          {/* Left bay arch */}
          <path d="M344 294 Q405 248 466 294" />
          <path d="M344 274 Q370 272 378 258" strokeWidth="2.2" />
          <path d="M466 274 Q440 272 432 258" strokeWidth="2.2" />
          {/* Center wide proscenium arch */}
          <path d="M478 300 Q600 232 722 300" strokeWidth="4" />
          <path d="M478 272 Q508 268 522 252" strokeWidth="2.4" />
          <path d="M722 272 Q692 268 678 252" strokeWidth="2.4" />
          {/* Right bay arch */}
          <path d="M734 294 Q795 248 856 294" />
          <path d="M734 274 Q760 272 768 258" strokeWidth="2.2" />
          <path d="M856 274 Q830 272 822 258" strokeWidth="2.2" />
        </g>

        {/* Decorative Brass Rosettes in arch corners */}
        {[358, 452, 494, 706, 748, 842].map((rx) => (
          <circle key={rx} cx={rx} cy="264" r="4" fill="#B5914D" stroke="#2C594B" strokeWidth="1" />
        ))}

        {/* Side Wrought-Iron Balustrades (keeping center open for entrance steps & Bug Ball) */}
        <g stroke="#1F4237" strokeWidth="3" fill="none">
          {/* Left railing */}
          <line x1="344" y1="406" x2="466" y2="406" />
          <line x1="344" y1="444" x2="466" y2="444" />
          {[356, 372, 388, 404, 420, 436, 452].map((bx) => (
            <g key={bx}>
              <line x1={bx} y1="406" x2={bx} y2="444" strokeWidth="2" />
              <circle cx={bx} cy="425" r="3" strokeWidth="1.4" />
            </g>
          ))}
          {/* Right railing */}
          <line x1="734" y1="406" x2="856" y2="406" />
          <line x1="734" y1="444" x2="856" y2="444" />
          {[748, 764, 780, 796, 812, 828, 844].map((bx) => (
            <g key={bx}>
              <line x1={bx} y1="406" x2={bx} y2="444" strokeWidth="2" />
              <circle cx={bx} cy="425" r="3" strokeWidth="1.4" />
            </g>
          ))}
        </g>

        {/* Eaves Fascia Beam */}
        <rect x="286" y="232" width="628" height="16" rx="2" fill="#23473C" stroke="#18322A" strokeWidth="1.5" />
        <line x1="286" y1="242" x2="914" y2="242" stroke="#B5914D" strokeWidth="2" opacity="0.7" />
        {/* Scalloped decorative eaves valance */}
        <path
          d="M286 248 Q304 260 322 248 Q340 260 358 248 Q376 260 394 248 Q412 260 430 248 Q448 260 466 248 Q484 260 502 248 Q520 260 538 248 Q556 260 574 248 Q592 260 610 248 Q628 260 646 248 Q664 260 682 248 Q700 260 718 248 Q736 260 754 248 Q772 260 790 248 Q808 260 826 248 Q844 260 862 248 Q880 260 898 248 Q906 254 914 248"
          fill="#2C594B"
          stroke="#18322A"
          strokeWidth="1.2"
        />

        {/* Curved Octagonal Copper-Verdigris Dome Roof */}
        <path
          d="M268 234 Q360 148 532 108 L600 92 L668 108 Q840 148 932 234 Z"
          fill="url(#roofGrad)"
          stroke="#18322A"
          strokeWidth="2"
        />
        {/* Roof ridge ribs */}
        <g stroke="#18322A" strokeWidth="2" opacity="0.45">
          <path d="M532 108 Q455 162 396 234" fill="none" />
          <path d="M568 100 Q528 160 504 234" fill="none" />
          <path d="M600 92 L600 234" fill="none" />
          <path d="M632 100 Q672 160 696 234" fill="none" />
          <path d="M668 108 Q745 162 804 234" fill="none" />
        </g>
        {/* Subtle horizontal shingle banding */}
        <g stroke="#4E8B76" strokeWidth="1" opacity="0.28" fill="none">
          <path d="M326 206 Q600 182 874 206" />
          <path d="M388 176 Q600 156 812 176" />
          <path d="M458 144 Q600 130 742 144" />
        </g>
        <path
          d="M268 234 Q360 148 532 108 L600 92 L668 108 Q840 148 932 234 Z"
          fill="url(#roofShade)"
        />

        {/* Upper Ventilator Cupola Lantern */}
        <path d="M536 106 L536 86 Q600 72 664 86 L664 106 Z" fill="#E9E2D0" stroke="#1F4237" strokeWidth="2" />
        <g stroke="#2C594B" strokeWidth="2.5">
          <line x1="556" y1="84" x2="556" y2="104" />
          <line x1="578" y1="81" x2="578" y2="102" />
          <line x1="600" y1="79" x2="600" y2="102" />
          <line x1="622" y1="81" x2="622" y2="102" />
          <line x1="644" y1="84" x2="644" y2="104" />
        </g>
        <path d="M522 88 Q560 56 600 44 Q640 56 678 88 Z" fill="#2C594B" stroke="#18322A" strokeWidth="2" />

        {/* Antique Brass Spire Finial */}
        <g>
          <line x1="600" y1="44" x2="600" y2="12" stroke="#8E6E34" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="600" cy="30" r="6" fill="#C9A24E" stroke="#6E5222" strokeWidth="1.2" />
          <circle cx="600" cy="14" r="3.2" fill="#D9B664" />
        </g>

        {/* Hanging Warm Garden Lanterns */}
        <g stroke="#172A24" strokeWidth="1.2" opacity="0.45" fill="none">
          <path d="M350 250 Q410 272 470 250" />
          <path d="M478 250 Q600 282 722 250" />
          <path d="M730 250 Q790 272 850 250" />
        </g>
        {[408, 536, 664, 792].map((lx, i) => (
          <g
            key={lx}
            className={isPlaying ? 'animate-lantern-drift' : ''}
            style={{ animationDelay: `${i * 0.45}s`, transformOrigin: `${lx}px 258px` }}
          >
            <line x1={lx} y1={i === 1 || i === 2 ? 268 : 260} x2={lx} y2={i === 1 || i === 2 ? 284 : 276} stroke="#3B2C22" strokeWidth="1.5" />
            <circle
              cx={lx}
              cy={i === 1 || i === 2 ? 290 : 282}
              r="7.5"
              fill={isPlaying ? '#FFE8A3' : '#F4E5BE'}
              stroke="#8E6E34"
              strokeWidth="1.2"
            />
          </g>
        ))}
      </g>

      {/* Foreground Botanical Ferns & Meadow Clover Tufts */}
      <g>
        {/* Left fern cluster */}
        <path d="M26 675 Q52 590 120 550 Q94 615 72 675 Z" fill="#466B47" />
        <path d="M-8 640 Q42 565 112 522 Q68 585 24 662 Z" fill="#5B8255" opacity="0.92" />
        <path d="M76 675 Q116 610 184 584 Q146 632 118 675 Z" fill="#6F9664" />
        {/* Right fern cluster */}
        <path d="M1174 675 Q1148 590 1080 550 Q1106 615 1128 675 Z" fill="#466B47" />
        <path d="M1208 640 Q1158 565 1088 522 Q1132 585 1176 662 Z" fill="#5B8255" opacity="0.92" />
        <path d="M1124 675 Q1084 610 1016 584 Q1054 632 1082 675 Z" fill="#6F9664" />

        {/* Subtle sunlit clover blossoms on the lawn */}
        {[
          [214, 578], [268, 616], [312, 560], [386, 622],
          [822, 626], [892, 566], [936, 618], [986, 582],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="3.4" fill="#F9F7F2" opacity="0.88" />
            <circle cx={cx + 2} cy={cy - 1} r="1.6" fill="#E8D8A6" opacity="0.9" />
          </g>
        ))}
      </g>
    </svg>
  );
};
