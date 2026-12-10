import React from "react";

export const HeroApothecaryIllustration: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-[20px] border border-[#5C7466]/25 bg-[#F1ECE1] shadow-[0_24px_60px_-15px_rgba(30,58,47,0.16)]">
      {/* Sunlit Apothecary Shelf Scene */}
      <svg
        viewBox="0 0 640 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        role="img"
        aria-label="Warm apothecary shelves lined with glass jars of dried herbs, amber tincture bottles, and botanical bundles"
      >
        <defs>
          <linearGradient id="wallSun" x1="0" y1="0" x2="640" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FAF7F2" />
            <stop offset="55%" stopColor="#F1ECE1" />
            <stop offset="100%" stopColor="#E6DEC9" />
          </linearGradient>
          <radialGradient id="sunBeam" cx="0.2" cy="0.12" r="0.75">
            <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#F8EFE0" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F1ECE1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="woodShelf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9C663B" />
            <stop offset="45%" stopColor="#7D4E2A" />
            <stop offset="100%" stopColor="#5E391D" />
          </linearGradient>
          <linearGradient id="glassBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
            <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="80%" stopColor="#D7E0D8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.52" />
          </linearGradient>
          <linearGradient id="amberBottle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C97635" />
            <stop offset="35%" stopColor="#9E4F1B" />
            <stop offset="80%" stopColor="#6D320E" />
            <stop offset="100%" stopColor="#B05F26" />
          </linearGradient>
          <linearGradient id="corkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#C9A276" />
            <stop offset="50%" stopColor="#AD8255" />
            <stop offset="100%" stopColor="#8A633C" />
          </linearGradient>
        </defs>

        {/* Background wall & sunlight wash */}
        <rect width="640" height="520" fill="url(#wallSun)" />
        <rect width="640" height="520" fill="url(#sunBeam)" />

        {/* Subtle arched window shadow in background */}
        <path
          d="M50 470 V145 C50 68 115 24 195 24 C275 24 340 68 340 145 V470 Z"
          fill="#FAF7F2"
          fillOpacity="0.55"
        />

        {/* Hanging dried herb bundles top right */}
        <g opacity="0.9">
          <line x1="470" y1="0" x2="470" y2="34" stroke="#7D4E2A" strokeWidth="2" />
          <path d="M470 34 C455 58 446 92 452 118 C462 104 468 78 470 42 C474 78 482 104 490 116 C496 88 486 58 470 34 Z" fill="#5C7466" />
          <circle cx="458" cy="108" r="3.5" fill="#D9A441" />
          <circle cx="482" cy="102" r="3.5" fill="#D9A441" />
          <circle cx="470" cy="118" r="4" fill="#B86B35" />

          <line x1="545" y1="0" x2="545" y2="28" stroke="#7D4E2A" strokeWidth="2" />
          <path d="M545 28 C532 54 525 84 531 106 C539 94 544 68 545 36 C548 68 555 94 562 104 C567 80 558 52 545 28 Z" fill="#3D5A4B" />
          <circle cx="536" cy="94" r="3" fill="#8C7AA8" />
          <circle cx="554" cy="92" r="3" fill="#8C7AA8" />
        </g>

        {/* TOP SHELF */}
        {/* Jar 1: Calendula */}
        <g transform="translate(56, 78)">
          <rect x="18" y="0" width="54" height="14" rx="4" fill="url(#corkGrad)" />
          <rect x="8" y="14" width="74" height="122" rx="14" fill="url(#glassBody)" stroke="#5C7466" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Dried golden calendula */}
          <path d="M13 62 C30 56 58 64 77 58 V124 C77 129 72 132 66 132 H24 C18 132 13 129 13 124 Z" fill="#D99B38" />
          <circle cx="28" cy="82" r="8" fill="#EBB84D" />
          <circle cx="52" cy="74" r="9" fill="#C97C28" />
          <circle cx="62" cy="96" r="7" fill="#EBB84D" />
          <circle cx="34" cy="110" r="8" fill="#B86B35" />
          {/* Kraft Label */}
          <rect x="18" y="72" width="54" height="28" rx="4" fill="#FAF7F2" stroke="#B86B35" strokeOpacity="0.45" />
          <text x="45" y="85" textAnchor="middle" fill="#1E3A2F" fontSize="9.5" fontFamily="Georgia, serif" fontWeight="600">Calendula</text>
          <text x="45" y="95" textAnchor="middle" fill="#5C7466" fontSize="6.5" fontFamily="sans-serif">BLOSSOMS</text>
          {/* Glass highlight */}
          <rect x="15" y="22" width="6" height="100" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
        </g>

        {/* Jar 2: Comfrey Leaf */}
        <g transform="translate(166, 62)">
          <rect x="20" y="0" width="60" height="15" rx="4" fill="url(#corkGrad)" />
          <rect x="8" y="15" width="84" height="137" rx="16" fill="url(#glassBody)" stroke="#5C7466" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Dried green comfrey leaves */}
          <path d="M13 56 C32 50 64 58 87 52 V138 C87 143 82 147 75 147 H25 C18 147 13 143 13 138 Z" fill="#466352" />
          <ellipse cx="32" cy="85" rx="12" ry="7" transform="rotate(-18 32 85)" fill="#5C7466" />
          <ellipse cx="64" cy="78" rx="13" ry="7" transform="rotate(22 64 78)" fill="#354F41" />
          <ellipse cx="52" cy="118" rx="14" ry="8" transform="rotate(-10 52 118)" fill="#5C7466" />
          {/* Kraft Label */}
          <rect x="20" y="78" width="60" height="30" rx="4" fill="#FAF7F2" stroke="#5C7466" strokeOpacity="0.5" />
          <text x="50" y="92" textAnchor="middle" fill="#1E3A2F" fontSize="10" fontFamily="Georgia, serif" fontWeight="600">Comfrey</text>
          <text x="50" y="102" textAnchor="middle" fill="#5C7466" fontSize="6.5" fontFamily="sans-serif">DRIED LEAF</text>
          <rect x="16" y="24" width="6" height="112" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
        </g>

        {/* Jar 3: Chamomile */}
        <g transform="translate(284, 84)">
          <rect x="16" y="0" width="50" height="13" rx="4" fill="url(#corkGrad)" />
          <rect x="7" y="13" width="68" height="117" rx="14" fill="url(#glassBody)" stroke="#5C7466" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M12 58 C28 52 54 60 70 54 V118 C70 122 66 125 60 125 H22 C16 125 12 122 12 118 Z" fill="#E3C97A" />
          <circle cx="28" cy="76" r="6" fill="#FAF7F2" />
          <circle cx="28" cy="76" r="3" fill="#D99B38" />
          <circle cx="52" cy="84" r="6" fill="#FAF7F2" />
          <circle cx="52" cy="84" r="3" fill="#D99B38" />
          <circle cx="38" cy="106" r="6" fill="#FAF7F2" />
          <circle cx="38" cy="106" r="3" fill="#D99B38" />
          <rect x="15" y="70" width="52" height="27" rx="4" fill="#FAF7F2" stroke="#B86B35" strokeOpacity="0.45" />
          <text x="41" y="83" textAnchor="middle" fill="#1E3A2F" fontSize="9" fontFamily="Georgia, serif" fontWeight="600">Chamomile</text>
          <text x="41" y="92" textAnchor="middle" fill="#5C7466" fontSize="6" fontFamily="sans-serif">WHOLE FLOWER</text>
          <rect x="13" y="21" width="5" height="94" rx="2.5" fill="#FFFFFF" fillOpacity="0.45" />
        </g>

        {/* Amber Dropper Bottles on Top Shelf */}
        <g transform="translate(392, 114)">
          <rect x="12" y="0" width="12" height="16" rx="4" fill="#2A2420" />
          <rect x="8" y="16" width="20" height="8" rx="2" fill="#4A403A" />
          <path d="M6 28 C6 24 10 24 18 24 C26 24 30 24 30 28 V96 C30 99 28 100 25 100 H11 C8 100 6 99 6 96 Z" fill="url(#amberBottle)" />
          <rect x="9" y="48" width="18" height="28" rx="2" fill="#FAF7F2" />
          <line x1="12" y1="56" x2="24" y2="56" stroke="#1E3A2F" strokeWidth="1.5" />
          <line x1="12" y1="62" x2="22" y2="62" stroke="#5C7466" strokeWidth="1.2" />
          <line x1="12" y1="68" x2="24" y2="68" stroke="#B86B35" strokeWidth="1.2" />
        </g>

        <g transform="translate(442, 126)">
          <rect x="11" y="0" width="10" height="14" rx="4" fill="#2A2420" />
          <rect x="7" y="14" width="18" height="7" rx="2" fill="#4A403A" />
          <path d="M5 25 C5 21 9 21 16 21 C23 21 27 21 27 25 V84 C27 87 25 88 22 88 H10 C7 88 5 87 5 84 Z" fill="url(#amberBottle)" />
          <rect x="8" y="42" width="16" height="24" rx="2" fill="#FAF7F2" />
          <line x1="11" y1="50" x2="21" y2="50" stroke="#1E3A2F" strokeWidth="1.4" />
          <line x1="11" y1="56" x2="19" y2="56" stroke="#5C7466" strokeWidth="1.2" />
        </g>

        {/* Top Wooden Shelf Plank */}
        <rect x="28" y="214" width="584" height="16" rx="4" fill="url(#woodShelf)" />
        <rect x="28" y="230" width="584" height="6" fill="#3E2411" fillOpacity="0.22" />

        {/* BOTTOM COUNTER / SHELF */}
        {/* Jar 4: Mullein Leaf */}
        <g transform="translate(52, 272)">
          <rect x="18" y="0" width="54" height="14" rx="4" fill="url(#corkGrad)" />
          <rect x="8" y="14" width="74" height="128" rx="14" fill="url(#glassBody)" stroke="#5C7466" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M13 60 C30 55 56 62 77 56 V130 C77 135 72 138 66 138 H24 C18 138 13 135 13 130 Z" fill="#6F846E" />
          <ellipse cx="34" cy="84" rx="11" ry="6" transform="rotate(-15 34 84)" fill="#899E88" />
          <ellipse cx="56" cy="96" rx="11" ry="6" transform="rotate(20 56 96)" fill="#566B55" />
          <rect x="18" y="76" width="54" height="28" rx="4" fill="#FAF7F2" stroke="#5C7466" strokeOpacity="0.5" />
          <text x="45" y="89" textAnchor="middle" fill="#1E3A2F" fontSize="9.5" fontFamily="Georgia, serif" fontWeight="600">Mullein</text>
          <text x="45" y="99" textAnchor="middle" fill="#5C7466" fontSize="6.5" fontFamily="sans-serif">LOCAL BULK</text>
          <rect x="15" y="22" width="6" height="106" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
        </g>

        {/* Jar 5: Echinacea Root */}
        <g transform="translate(158, 286)">
          <rect x="16" y="0" width="50" height="13" rx="4" fill="url(#corkGrad)" />
          <rect x="7" y="13" width="68" height="115" rx="14" fill="url(#glassBody)" stroke="#5C7466" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M12 62 C28 57 52 64 70 58 V116 C70 120 66 123 60 123 H22 C16 123 12 120 12 116 Z" fill="#8B684C" />
          <rect x="20" y="72" width="12" height="5" rx="2" transform="rotate(25 20 72)" fill="#A68263" />
          <rect x="44" y="88" width="14" height="5" rx="2" transform="rotate(-18 44 88)" fill="#705138" />
          <rect x="15" y="68" width="52" height="27" rx="4" fill="#FAF7F2" stroke="#B86B35" strokeOpacity="0.45" />
          <text x="41" y="81" textAnchor="middle" fill="#1E3A2F" fontSize="9" fontFamily="Georgia, serif" fontWeight="600">Echinacea</text>
          <text x="41" y="90" textAnchor="middle" fill="#5C7466" fontSize="6" fontFamily="sans-serif">CUT ROOT</text>
          <rect x="13" y="21" width="5" height="92" rx="2.5" fill="#FFFFFF" fillOpacity="0.45" />
        </g>

        {/* Stone Mortar & Pestle with Fresh Botanicals */}
        <g transform="translate(274, 326)">
          {/* Pestle */}
          <rect x="78" y="-16" width="16" height="54" rx="8" transform="rotate(32 78 -16)" fill="#C9C0B1" stroke="#8F8678" strokeWidth="1.5" />
          {/* Mortar Bowl */}
          <path d="M10 24 H104 C104 60 84 82 57 82 C30 82 10 60 10 24 Z" fill="#DDD5C7" stroke="#9C9283" strokeWidth="1.5" />
          <ellipse cx="57" cy="24" rx="47" ry="10" fill="#EAE3D5" stroke="#9C9283" strokeWidth="1.5" />
          {/* Herbs inside mortar */}
          <ellipse cx="57" cy="24" rx="32" ry="6" fill="#5C7466" />
          <circle cx="44" cy="22" r="4" fill="#D99B38" />
          <circle cx="64" cy="25" r="4.5" fill="#EBB84D" />
          {/* Base */}
          <rect x="31" y="78" width="52" height="10" rx="3" fill="#C9C0B1" />
        </g>

        {/* Kraft Bulk Herb Pouch */}
        <g transform="translate(422, 294)">
          <path d="M12 18 L24 0 H92 L104 18 L108 118 C108 121 105 124 102 124 H14 C11 124 8 121 8 118 Z" fill="#D4B48C" stroke="#9E7B52" strokeWidth="1.5" />
          <path d="M12 18 H104 L98 28 H18 Z" fill="#B89468" />
          <rect x="24" y="48" width="68" height="44" rx="4" fill="#FAF7F2" stroke="#1E3A2F" strokeOpacity="0.25" />
          <text x="58" y="66" textAnchor="middle" fill="#1E3A2F" fontSize="10" fontFamily="Georgia, serif" fontWeight="600">Sanpete</text>
          <text x="58" y="79" textAnchor="middle" fill="#B86B35" fontSize="8" fontFamily="sans-serif" fontWeight="600">BULK HERBS</text>
          {/* Wooden scoop */}
          <path d="M76 -8 L98 16 L88 24 L68 0 Z" fill="#8C5932" />
        </g>

        {/* Bottom Counter Plank */}
        <rect x="20" y="414" width="600" height="22" rx="5" fill="url(#woodShelf)" />
        <rect x="20" y="436" width="600" height="84" fill="#E6DEC9" fillOpacity="0.45" />

        {/* Delicate botanical sprig accent bottom left */}
        <g transform="translate(48, 444)" opacity="0.85">
          <path d="M0 32 C30 22 65 18 110 24" stroke="#5C7466" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="32" cy="18" rx="11" ry="5" transform="rotate(-24 32 18)" fill="#5C7466" />
          <ellipse cx="62" cy="14" rx="12" ry="5" transform="rotate(-12 62 14)" fill="#1E3A2F" />
          <ellipse cx="88" cy="28" rx="10" ry="4.5" transform="rotate(18 88 28)" fill="#5C7466" />
          <circle cx="114" cy="24" r="4.5" fill="#B86B35" />
        </g>
      </svg>

      {/* Warm Editorial Caption Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1E3A2F] px-5 py-3.5 text-[#FAF7F2]">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#EBB84D]" />
          <span className="text-sm font-medium tracking-wide">
            Glass Apothecary Jars • Bulk by the Ounce or Pound
          </span>
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#F1ECE1]/90">
          438 State St • Mt Pleasant
        </span>
      </div>
    </div>
  );
};

export const BotanicalDivider: React.FC = () => (
  <div className="flex items-center justify-center gap-4 py-2" aria-hidden="true">
    <div className="h-px w-16 bg-[#5C7466]/30" />
    <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
      <path
        d="M14 18V4M14 12C10 12 6 9 5 5C9 5 13 8 14 12ZM14 9C18 9 22 6 23 2C19 2 15 5 14 9Z"
        stroke="#5C7466"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <div className="h-px w-16 bg-[#5C7466]/30" />
  </div>
);
