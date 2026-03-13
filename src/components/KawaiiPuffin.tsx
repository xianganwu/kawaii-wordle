import type { CharacterMood } from '../game/useCharacterMood';

interface KawaiiPuffinProps {
  mood: CharacterMood;
}

export function KawaiiPuffin({ mood }: KawaiiPuffinProps) {
  return (
    <svg
      className={`character ${mood}`}
      width="80"
      height="90"
      viewBox="0 0 80 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kawaii puffin"
    >
      {/* Body */}
      <ellipse cx="40" cy="55" rx="28" ry="32" fill="#2d2d2d" />
      {/* Belly */}
      <ellipse cx="40" cy="60" rx="18" ry="22" fill="white" />
      {/* Left eye */}
      <circle cx="30" cy="42" r="6" fill="white" />
      <circle cx="30" cy="42" r="3.5" fill="#2d2d2d" />
      <circle cx="31.5" cy="40.5" r="1.2" fill="white" />
      {/* Right eye */}
      <circle cx="50" cy="42" r="6" fill="white" />
      <circle cx="50" cy="42" r="3.5" fill="#2d2d2d" />
      <circle cx="51.5" cy="40.5" r="1.2" fill="white" />
      {/* Star eyes on celebrate/excited */}
      {(mood === 'celebrate' || mood === 'excited' || mood === 'dance') && (
        <>
          <text x="26" y="46" fontSize="10" textAnchor="middle">&#x2728;</text>
          <text x="54" y="46" fontSize="10" textAnchor="middle">&#x2728;</text>
        </>
      )}
      {/* Disappointed: half-closed eyes */}
      {mood === 'disappointed' && (
        <>
          <ellipse cx="30" cy="40" rx="6" ry="3" fill="#2d2d2d" opacity="0.6" />
          <ellipse cx="50" cy="40" rx="6" ry="3" fill="#2d2d2d" opacity="0.6" />
        </>
      )}
      {/* Curious: raised eyebrow */}
      {mood === 'curious' && (
        <line x1="47" y1="33" x2="54" y2="35" stroke="#2d2d2d" strokeWidth="2" strokeLinecap="round" />
      )}
      {/* Nervous: sweat drop */}
      {mood === 'nervous' && (
        <path d="M58 32 Q60 36 58 40 Q56 36 58 32Z" fill="#89CFF0" opacity="0.8" />
      )}
      {/* Beak */}
      <path d="M34 50 L40 58 L46 50 Z" fill="#FF8C42" />
      <path d="M36 50 L40 55 L44 50 Z" fill="#FFB347" />
      {/* Cheeks */}
      <circle cx="22" cy="52" r="5" fill="#FFB6C1" opacity="0.5" />
      <circle cx="58" cy="52" r="5" fill="#FFB6C1" opacity="0.5" />
      {/* Left wing */}
      <ellipse cx="14" cy="56" rx="8" ry="14" fill="#3d3d3d" />
      {/* Right wing */}
      <ellipse cx="66" cy="56" rx="8" ry="14" fill="#3d3d3d" />
      {/* Feet */}
      <ellipse cx="32" cy="86" rx="7" ry="3" fill="#FF8C42" />
      <ellipse cx="48" cy="86" rx="7" ry="3" fill="#FF8C42" />
      {/* Tear on sad */}
      {mood === 'sad' && (
        <ellipse cx="55" cy="50" rx="2" ry="3.5" fill="#89CFF0" opacity="0.8" />
      )}
    </svg>
  );
}
