import { ProgramItem } from '../config/programs';

interface ProgramIllustrationProps {
  illustrationKey: ProgramItem['illustrationKey'];
  className?: string;
}

export function ProgramIllustration({
  illustrationKey,
  className = 'w-full h-40',
}: ProgramIllustrationProps) {
  switch (illustrationKey) {
    case 'playgroup':
      return (
        <svg viewBox="0 0 280 150" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="150" rx="16" fill="#FEF3C7" />
          <circle cx="236" cy="34" r="18" fill="#FDE68A" />
          <path d="M24 126C70 112 205 112 256 126" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 8" />
          {/* Stacking wooden rings */}
          <rect x="64" y="106" width="66" height="14" rx="7" fill="#FB7185" stroke="#132238" strokeWidth="2.5" />
          <rect x="72" y="92" width="50" height="14" rx="7" fill="#38BDF8" stroke="#132238" strokeWidth="2.5" />
          <rect x="80" y="78" width="34" height="14" rx="7" fill="#34D399" stroke="#132238" strokeWidth="2.5" />
          <circle cx="97" cy="67" r="11" fill="#FBBF24" stroke="#132238" strokeWidth="2.5" />
          {/* Soft sensory ball */}
          <circle cx="185" cy="95" r="24" fill="#FFFFFF" stroke="#132238" strokeWidth="2.5" />
          <path d="M163 95C175 84 195 84 207 95" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M185 71C194 84 194 106 185 119" stroke="#FB7185" strokeWidth="2.5" />
          {/* Little star */}
          <path d="M142 36L146 44L155 45L148 51L150 60L142 56L134 60L136 51L129 45L138 44L142 36Z" fill="#FFFFFF" stroke="#132238" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'prenursery':
      return (
        <svg viewBox="0 0 280 150" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="150" rx="16" fill="#E0F2FE" />
          <circle cx="50" cy="36" r="16" fill="#BAE6FD" />
          {/* Open picture book */}
          <path d="M56 64L104 72V116L56 108V64Z" fill="#FFFBF2" stroke="#132238" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M152 64L104 72V116L152 108V64Z" fill="#FFFFFF" stroke="#132238" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="80" cy="86" r="8" fill="#FBBF24" />
          <path d="M114 82H140M114 93H135" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
          {/* Colourful clay & blocks */}
          <rect x="176" y="88" width="28" height="28" rx="6" fill="#34D399" stroke="#132238" strokeWidth="2.5" />
          <rect x="208" y="88" width="28" height="28" rx="6" fill="#FB7185" stroke="#132238" strokeWidth="2.5" />
          <polygon points="206,56 226,88 186,88" fill="#FBBF24" stroke="#132238" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'nursery':
      return (
        <svg viewBox="0 0 280 150" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="150" rx="16" fill="#FFE4E6" />
          {/* Easel / Art board */}
          <line x1="88" y1="124" x2="108" y2="38" stroke="#132238" strokeWidth="3" strokeLinecap="round" />
          <line x1="152" y1="124" x2="132" y2="38" stroke="#132238" strokeWidth="3" strokeLinecap="round" />
          <rect x="78" y="46" width="84" height="58" rx="8" fill="#FFFBF2" stroke="#132238" strokeWidth="2.5" />
          {/* Rainbow painted on easel */}
          <path d="M94 86C94 70 146 70 146 86" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" />
          <path d="M101 86C101 75 139 75 139 86" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round" />
          <path d="M108 86C108 80 132 80 132 86" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
          {/* ABC blocks */}
          <rect x="180" y="76" width="32" height="32" rx="6" fill="#FFFFFF" stroke="#132238" strokeWidth="2.5" />
          <text x="196" y="99" textAnchor="middle" fill="#132238" fontSize="18" fontWeight="700" fontFamily="Fredoka, sans-serif">A</text>
          <rect x="216" y="88" width="28" height="28" rx="6" fill="#FBBF24" stroke="#132238" strokeWidth="2.5" />
          <text x="230" y="108" textAnchor="middle" fill="#132238" fontSize="16" fontWeight="700" fontFamily="Fredoka, sans-serif">1</text>
        </svg>
      );
    case 'kindergarten':
      return (
        <svg viewBox="0 0 280 150" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="150" rx="16" fill="#D1FAE5" />
          {/* Sprouting plant & magnifying lens */}
          <rect x="58" y="92" width="44" height="32" rx="6" fill="#F59E0B" stroke="#132238" strokeWidth="2.5" />
          <path d="M80 92V56" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M80 74C64 74 60 60 72 56C78 54 80 65 80 74Z" fill="#34D399" stroke="#132238" strokeWidth="2.2" />
          <path d="M80 66C96 66 100 52 88 48C82 46 80 57 80 66Z" fill="#34D399" stroke="#132238" strokeWidth="2.2" />
          {/* Geometric math shapes & book */}
          <circle cx="164" cy="70" r="22" fill="#FFFBF2" stroke="#132238" strokeWidth="2.5" />
          <line x1="180" y1="86" x2="196" y2="104" stroke="#132238" strokeWidth="4" strokeLinecap="round" />
          <rect x="198" y="54" width="42" height="58" rx="6" fill="#38BDF8" stroke="#132238" strokeWidth="2.5" />
          <rect x="206" y="64" width="26" height="14" rx="3" fill="#FFFBF2" />
          <path d="M206 90H230M206 99H224" stroke="#FFFBF2" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'daycare':
      return (
        <svg viewBox="0 0 280 150" fill="none" className={className} aria-hidden="true">
          <rect width="280" height="150" rx="16" fill="#EDE9FE" />
          {/* Crescent moon & cloud */}
          <path d="M68 42C55 45 48 58 53 70C58 82 72 87 83 80C70 80 64 68 68 56C70 50 72 46 68 42Z" fill="#FBBF24" stroke="#132238" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M104 68H154C161 68 166 62 165 55C164 49 158 45 152 46C149 38 140 34 132 37C126 39 122 44 121 49C113 48 104 54 104 68Z" fill="#FFFFFF" stroke="#132238" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Cosy cushion & story book */}
          <rect x="86" y="96" width="112" height="28" rx="14" fill="#C4B5FD" stroke="#132238" strokeWidth="2.5" />
          <rect x="182" y="66" width="38" height="46" rx="6" fill="#FB7185" stroke="#132238" strokeWidth="2.5" />
          <circle cx="222" cy="40" r="4" fill="#FBBF24" />
          <circle cx="236" cy="54" r="3" fill="#FFFFFF" stroke="#132238" strokeWidth="1.5" />
        </svg>
      );
  }
}
