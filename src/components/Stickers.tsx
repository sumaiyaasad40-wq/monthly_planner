import React from 'react';
import { StickerId } from '../types/planner';

export const STICKER_LIST: { id: StickerId; label: string }[] = [
  { id: 'cat', label: 'Sleepy Cat' },
  { id: 'strawberry_milk', label: 'Berry Milk' },
  { id: 'tulip', label: 'Potted Tulip' },
  { id: 'matcha', label: 'Warm Tea' },
  { id: 'sun', label: 'Cozy Sun' },
  { id: 'moon', label: 'Crescent' },
  { id: 'palette', label: 'Gouache' },
  { id: 'journal', label: 'Journal' },
  { id: 'robot', label: 'Mini Bot' },
  { id: 'code', label: 'Code Sprout' },
  { id: 'sneaker', label: 'Walk Time' },
  { id: 'heart', label: 'Ribbon Heart' },
];

interface StickerProps {
  id: StickerId;
  size?: number;
  className?: string;
}

export const CozySticker: React.FC<StickerProps> = ({ id, size = 36, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_2px_3px_rgba(45,38,34,0.12)]"
      >
        {/* Soft die-cut cream sticker backing */}
        <circle cx="32" cy="32" r="29" fill="#FFFDF9" stroke="#EAE1D3" strokeWidth="2.5" />

        {id === 'cat' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 26 L21 15 L29 21 H35 L43 15 L46 26 C49 30 50 38 45 43 C41 47 23 47 19 43 C14 38 15 30 18 26 Z" fill="#F6D4AE" stroke="#5A463B" strokeWidth="2.2" />
            <path d="M36 21 C41 21 45 25 46 30 C41 31 37 27 36 21 Z" fill="#6F625B" />
            <circle cx="24" cy="34" r="3" fill="#F29EA7" opacity="0.6" />
            <circle cx="40" cy="34" r="3" fill="#F29EA7" opacity="0.6" />
            <path d="M24 30 Q26 32 28 30" stroke="#5A463B" strokeWidth="2" />
            <path d="M36 30 Q38 32 40 30" stroke="#5A463B" strokeWidth="2" />
            <path d="M30 34 Q32 36 34 34" stroke="#5A463B" strokeWidth="2" />
            <path d="M13 31 H19 M14 35 H19 M45 31 H51 M45 35 H50" stroke="#5A463B" strokeWidth="1.6" />
          </g>
        )}

        {id === 'strawberry_milk' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M36 10 L40 18" stroke="#E05A7A" strokeWidth="3" />
            <path d="M21 24 L27 16 H38 L44 24 V47 C44 48.5 42.5 50 41 50 H24 C22.5 50 21 48.5 21 47 V24 Z" fill="#FFD9E2" stroke="#68454C" strokeWidth="2.2" />
            <path d="M21 24 H44" stroke="#68454C" strokeWidth="2" />
            <rect x="24" y="29" width="17" height="12" rx="3" fill="#FFF7F9" />
            <circle cx="32.5" cy="37" r="4" fill="#E95D7E" />
            <path d="M30 33 L32.5 31 L35 33" stroke="#5A8F6B" strokeWidth="2" />
          </g>
        )}

        {id === 'tulip' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 38 H42 L39 51 H25 L22 38 Z" fill="#E3C7AC" stroke="#5A463B" strokeWidth="2.2" />
            <path d="M32 27 V38" stroke="#5A8F6B" strokeWidth="2.8" />
            <path d="M32 36 C25 35 23 30 23 28 C27 28 31 32 32 36 Z" fill="#82B38F" stroke="#456E52" strokeWidth="1.8" />
            <path d="M32 36 C39 35 41 30 41 28 C37 28 33 32 32 36 Z" fill="#82B38F" stroke="#456E52" strokeWidth="1.8" />
            <path d="M24 20 C24 26 27 29 32 29 C37 29 40 26 40 20 C40 16 37 13 35 16 L32 12 L29 16 C27 13 24 16 24 20 Z" fill="#EE6C86" stroke="#683844" strokeWidth="2.1" />
            <path d="M30.5 43.5 C31.5 42.3 33 42.8 32 45 C31 42.8 32.5 42.3 33.5 43.5" stroke="#B65B6E" strokeWidth="1.8" />
          </g>
        )}

        {id === 'matcha' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M25 16 Q23 13 26 10 M32 15 Q30 12 33 9 M39 16 Q37 13 40 10" stroke="#A6978B" strokeWidth="2" />
            <path d="M18 24 H42 V39 C42 45 37.5 49 30 49 C22.5 49 18 45 18 39 V24 Z" fill="#F9F1E4" stroke="#5A463B" strokeWidth="2.2" />
            <path d="M42 27 H46 C49 27 50 30 50 32.5 C50 35 48 37 42 37" stroke="#5A463B" strokeWidth="2.2" fill="none" />
            <ellipse cx="30" cy="24" rx="11" ry="3.5" fill="#7FB285" stroke="#456E52" strokeWidth="1.8" />
            <circle cx="26" cy="36" r="1.5" fill="#5A463B" />
            <circle cx="34" cy="36" r="1.5" fill="#5A463B" />
            <path d="M28.5 39 Q30 40.5 31.5 39" stroke="#5A463B" strokeWidth="1.8" />
          </g>
        )}

        {id === 'sun' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 10 V14 M32 50 V54 M10 32 H14 M50 32 H54 M16.5 16.5 L19.5 19.5 M44.5 44.5 L47.5 47.5 M47.5 16.5 L44.5 19.5 M19.5 44.5 L16.5 47.5" stroke="#E5A93B" strokeWidth="2.8" />
            <circle cx="32" cy="32" r="13" fill="#FAD776" stroke="#9B6E24" strokeWidth="2.2" />
            <circle cx="27" cy="31" r="1.6" fill="#5A463B" />
            <circle cx="37" cy="31" r="1.6" fill="#5A463B" />
            <circle cx="24" cy="34" r="2.2" fill="#F39B8B" opacity="0.7" />
            <circle cx="40" cy="34" r="2.2" fill="#F39B8B" opacity="0.7" />
            <path d="M29.5 34.5 Q32 37 34.5 34.5" stroke="#5A463B" strokeWidth="1.8" />
          </g>
        )}

        {id === 'moon' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M38 15 C26 16 18 26 20 38 C22 48 33 53 44 48 C35 48 29 41 29 32 C29 24 33 18 38 15 Z" fill="#FBE18D" stroke="#8C6D32" strokeWidth="2.2" />
            <path d="M44 21 L45.5 24.5 L49 26 L45.5 27.5 L44 31 L42.5 27.5 L39 26 L42.5 24.5 Z" fill="#FBE18D" stroke="#8C6D32" strokeWidth="1.5" />
            <path d="M25 31 Q27 33 29 31" stroke="#5A463B" strokeWidth="1.8" />
          </g>
        )}

        {id === 'palette' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 15 C21 15 14 23 14 33 C14 43 22 49 32 49 C37 49 40 46 39 42 C38.5 40 40 38 43 38 C48 38 50 34 50 29 C50 20 42 15 32 15 Z" fill="#F2DEC6" stroke="#5A463B" strokeWidth="2.2" />
            <circle cx="24" cy="26" r="3.2" fill="#EB6C89" />
            <circle cx="34" cy="22" r="3.2" fill="#F2B84B" />
            <circle cx="42" cy="28" r="3.2" fill="#6AA87F" />
            <circle cx="23" cy="36" r="3.2" fill="#6B98C7" />
            <circle cx="32" cy="40" r="3" fill="#FFFDF9" stroke="#5A463B" strokeWidth="1.6" />
          </g>
        )}

        {id === 'journal' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="19" y="15" width="26" height="34" rx="4" fill="#B7A4D8" stroke="#4D4063" strokeWidth="2.2" />
            <path d="M25 15 V49" stroke="#4D4063" strokeWidth="2" />
            <rect x="29" y="23" width="11" height="8" rx="1.5" fill="#FFFDF9" stroke="#4D4063" strokeWidth="1.6" />
            <path d="M35 12 V18" stroke="#EB6C89" strokeWidth="2.8" />
          </g>
        )}

        {id === 'robot' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 14 V19" stroke="#456E52" strokeWidth="2.2" />
            <circle cx="32" cy="13" r="2.6" fill="#F2B84B" stroke="#456E52" strokeWidth="1.8" />
            <rect x="18" y="20" width="28" height="22" rx="6" fill="#B9DCC2" stroke="#456E52" strokeWidth="2.2" />
            <rect x="23" y="26" width="18" height="9" rx="3" fill="#FFFDF9" stroke="#456E52" strokeWidth="1.6" />
            <circle cx="28" cy="30.5" r="2" fill="#456E52" />
            <circle cx="36" cy="30.5" r="2" fill="#456E52" />
            <path d="M25 42 V48 M39 42 V48" stroke="#456E52" strokeWidth="2.6" />
            <path d="M22 48 H28 M36 48 H42" stroke="#456E52" strokeWidth="2.6" />
          </g>
        )}

        {id === 'code' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect x="15" y="18" width="34" height="24" rx="4" fill="#DCE9F5" stroke="#405F7D" strokeWidth="2.2" />
            <path d="M25 27 L20 30 L25 33 M39 27 L44 30 L39 33 M34 25 L30 35" stroke="#405F7D" strokeWidth="2.2" />
            <path d="M27 46 H37 M32 42 V46" stroke="#405F7D" strokeWidth="2.2" />
          </g>
        )}

        {id === 'sneaker' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 40 H48 C50 40 50 45 47 45 H17 C15 45 15 40 16 40 Z" fill="#FFFDF9" stroke="#5A463B" strokeWidth="2.1" />
            <path d="M18 40 V25 L26 23 L32 30 H43 C46 30 48 33 48 40 H18 Z" fill="#F29EB0" stroke="#683844" strokeWidth="2.1" />
            <path d="M28 29 L31 27 M31 32 L34 30" stroke="#FFFDF9" strokeWidth="2" />
          </g>
        )}

        {id === 'heart' && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 46 C32 46 15 35 15 24 C15 18.5 19.5 15 24.5 15 C28 15 30.8 17 32 19.8 C33.2 17 36 15 39.5 15 C44.5 15 49 18.5 49 24 C49 35 32 46 32 46 Z" fill="#F2849E" stroke="#683844" strokeWidth="2.2" />
            <path d="M22 21 C23 19.5 24.5 19 26 19" stroke="#FFFDF9" strokeWidth="2" />
          </g>
        )}
      </svg>
    </span>
  );
};
