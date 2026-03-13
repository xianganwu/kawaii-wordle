import type { GameState } from '../game/useWordle';

interface KawaiiPuffinProps {
  gameState: GameState;
}

export function KawaiiPuffin({ gameState }: KawaiiPuffinProps) {
  const mood = gameState.status;

  const animationClass =
    mood === 'won' ? 'celebrate' : mood === 'lost' ? 'sad' : 'idle';

  return (
    <svg
      className={`character ${animationClass}`}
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
      {/* Sparkle eyes on win */}
      {mood === 'won' && (
        <>
          <text x="26" y="46" fontSize="10" textAnchor="middle">&#x2728;</text>
          <text x="54" y="46" fontSize="10" textAnchor="middle">&#x2728;</text>
        </>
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
      {/* Tear on loss */}
      {mood === 'lost' && (
        <ellipse cx="55" cy="50" rx="2" ry="3.5" fill="#89CFF0" opacity="0.8" />
      )}
    </svg>
  );
}
