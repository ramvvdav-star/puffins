import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type MascotPose = 'wave' | 'read' | 'paint' | 'explore' | 'backpack';

interface PuffinMascotProps {
  pose?: MascotPose;
  size?: number;
  interactive?: boolean;
  className?: string;
  label?: string;
}

export function PuffinMascot({
  pose = 'wave',
  size = 120,
  interactive = true,
  className = '',
  label = 'Pip, the friendly Puffins Play School penguin mascot',
}: PuffinMascotProps) {
  const prefersReducedMotion = useReducedMotion();
  const [happyHop, setHappyHop] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    setHappyHop(true);
    window.setTimeout(() => setHappyHop(false), 600);
  };

  return (
    <motion.div
      role={interactive ? 'button' : 'img'}
      tabIndex={interactive ? 0 : undefined}
      aria-label={label}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleClick();
        }
      }}
      animate={
        prefersReducedMotion
          ? undefined
          : happyHop
            ? { y: [0, -10, 0], rotate: [0, -4, 4, 0] }
            : { y: [0, -4, 0] }
      }
      transition={
        happyHop
          ? { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
          : { duration: 4, repeat: Infinity, ease: 'easeInOut' }
      }
      whileHover={interactive && !prefersReducedMotion ? { scale: 1.05 } : undefined}
      className={`inline-flex items-center justify-center select-none ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
        aria-hidden="true"
      >
        {/* Soft Ground Shadow */}
        <ellipse cx="80" cy="146" rx="40" ry="7" fill="#132238" fillOpacity="0.08" />

        {/* Backpack strap/pack behind body for backpack pose */}
        {pose === 'backpack' && (
          <rect x="34" y="68" width="26" height="44" rx="11" fill="#0284C7" stroke="#132238" strokeWidth="3" />
        )}

        {/* Feet */}
        <ellipse cx="64" cy="140" rx="13" ry="6.5" fill="#F59E0B" stroke="#132238" strokeWidth="2.8" />
        <ellipse cx="96" cy="140" rx="13" ry="6.5" fill="#F59E0B" stroke="#132238" strokeWidth="2.8" />

        {/* Main Body */}
        <ellipse cx="80" cy="94" rx="42" ry="48" fill="#1E293B" stroke="#132238" strokeWidth="3" />

        {/* Soft Cream Belly */}
        <ellipse cx="80" cy="100" rx="28" ry="37" fill="#FFFBF2" />

        {/* Head */}
        <circle cx="80" cy="54" r="32" fill="#1E293B" stroke="#132238" strokeWidth="3" />

        {/* Face Mask */}
        <path
          d="M55 54C55 41 64 33 73 35C76.5 35.8 78.8 38.5 80 41C81.2 38.5 83.5 35.8 87 35C96 33 105 41 105 54C105 68 94 76 80 76C66 76 55 68 55 54Z"
          fill="#FFFBF2"
        />

        {/* Rosy Cheeks */}
        <ellipse cx="61" cy="59" rx="5.5" ry="3.5" fill="#FB7185" fillOpacity="0.65" />
        <ellipse cx="99" cy="59" rx="5.5" ry="3.5" fill="#FB7185" fillOpacity="0.65" />

        {/* Joyful Eyes */}
        <circle cx="69" cy="51" r="4" fill="#132238" />
        <circle cx="91" cy="51" r="4" fill="#132238" />
        <circle cx="70.5" cy="49.5" r="1.4" fill="#FFFFFF" />
        <circle cx="92.5" cy="49.5" r="1.4" fill="#FFFFFF" />

        {/* Beak */}
        <path
          d="M74 56.5C74 54.5 77 53.5 80 53.5C83 53.5 86 54.5 86 56.5C86 59 82 64 80 64C78 64 74 59 74 56.5Z"
          fill="#FBBF24"
          stroke="#132238"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Little Tuft */}
        <path d="M77 22C75 16 79 14 81 20C83 15 87 16 84 22" stroke="#132238" strokeWidth="2.8" strokeLinecap="round" />

        {/* Mustard Knit Scarf */}
        <path
          d="M52 74C61 81 99 81 108 74C109 79 107 84 102 86C88 90 72 90 58 86C53 84 51 79 52 74Z"
          fill="#FBBF24"
          stroke="#132238"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M93 84L101 103L90 105L85 87"
          fill="#F59E0B"
          stroke="#132238"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Left Flipper */}
        {pose === 'wave' ? (
          <motion.g
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [0, 14, -6, 12, 0] }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '44px', originY: '86px' }}
          >
            <path
              d="M44 86C30 74 22 61 28 54C33 48 44 62 47 76"
              fill="#1E293B"
              stroke="#132238"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </motion.g>
        ) : (
          <path
            d="M41 82C30 92 31 111 40 113C46 114 48 102 47 88"
            fill="#1E293B"
            stroke="#132238"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}

        {/* Right Flipper & Props */}
        {pose === 'read' ? (
          <g>
            <path
              d="M118 82C127 92 126 108 117 110C111 111 110 100 112 88"
              fill="#1E293B"
              stroke="#132238"
              strokeWidth="3"
            />
            <path
              d="M58 98L80 104L102 98V122L80 128L58 122V98Z"
              fill="#38BDF8"
              stroke="#132238"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path d="M80 104V128" stroke="#132238" strokeWidth="2.4" />
            <path d="M64 106L74 109M64 113L74 116M86 109L96 106M86 116L96 113" stroke="#FFFBF2" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        ) : pose === 'paint' ? (
          <g>
            <path
              d="M118 82C129 90 129 109 120 112C114 114 111 101 113 88"
              fill="#1E293B"
              stroke="#132238"
              strokeWidth="3"
            />
            <line x1="117" y1="108" x2="136" y2="75" stroke="#92400E" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M135 75C138 69 144 68 145 73C146 78 139 80 135 75Z" fill="#FB7185" stroke="#132238" strokeWidth="2" />
          </g>
        ) : pose === 'explore' ? (
          <g>
            <path
              d="M118 82C129 90 129 109 120 112C114 114 111 101 113 88"
              fill="#1E293B"
              stroke="#132238"
              strokeWidth="3"
            />
            <circle cx="130" cy="86" r="11" fill="#E0F2FE" stroke="#132238" strokeWidth="2.8" />
            <line x1="122" y1="95" x2="114" y2="108" stroke="#132238" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        ) : (
          <path
            d="M119 82C130 92 129 111 120 113C114 114 112 102 113 88"
            fill="#1E293B"
            stroke="#132238"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
      </svg>
    </motion.div>
  );
}
