import type { CharacterMood } from '../game/useCharacterMood';

interface KawaiiMooseProps {
  mood: CharacterMood;
}

export function KawaiiMoose({ mood }: KawaiiMooseProps) {
  return (
    <svg
      className={`character ${mood}`}
      width="90"
      height="90"
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Kawaii moose"
    >
      {/* Antlers */}
      <path
        d="M20 30 Q15 10 8 8 Q12 15 14 25 Q10 15 5 12 Q10 20 16 28"
        stroke="#8B6914"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M70 30 Q75 10 82 8 Q78 15 76 25 Q80 15 85 12 Q80 20 74 28"
        stroke="#8B6914"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      {/* Head */}
      <ellipse cx="45" cy="50" rx="26" ry="28" fill="#9B7653" />
      {/* Snout */}
      <ellipse cx="45" cy="60" rx="14" ry="10" fill="#C4A67D" />
      {/* Left eye */}
      <circle cx="35" cy="44" r="5.5" fill="white" />
      <circle cx="35" cy="44" r="3" fill="#2d2d2d" />
      <circle cx="36.5" cy="42.5" r="1" fill="white" />
      {/* Right eye */}
      <circle cx="55" cy="44" r="5.5" fill="white" />
      <circle cx="55" cy="44" r="3" fill="#2d2d2d" />
      <circle cx="56.5" cy="42.5" r="1" fill="white" />
      {/* Star eyes on celebrate/excited */}
      {(mood === 'celebrate' || mood === 'excited' || mood === 'dance') && (
        <>
          <text x="35" y="48" fontSize="9" textAnchor="middle">&#x2728;</text>
          <text x="55" y="48" fontSize="9" textAnchor="middle">&#x2728;</text>
        </>
      )}
      {/* Disappointed: half-closed eyes */}
      {mood === 'disappointed' && (
        <>
          <ellipse cx="35" cy="42" rx="5.5" ry="3" fill="#9B7653" opacity="0.7" />
          <ellipse cx="55" cy="42" rx="5.5" ry="3" fill="#9B7653" opacity="0.7" />
        </>
      )}
      {/* Curious: raised eyebrow */}
      {mood === 'curious' && (
        <line x1="52" y1="35" x2="59" y2="37" stroke="#5a3d2e" strokeWidth="2" strokeLinecap="round" />
      )}
      {/* Nervous: sweat drop */}
      {mood === 'nervous' && (
        <path d="M68 34 Q70 38 68 42 Q66 38 68 34Z" fill="#89CFF0" opacity="0.8" />
      )}
      {/* Nostrils */}
      <circle cx="41" cy="60" r="2" fill="#7A5C3A" />
      <circle cx="49" cy="60" r="2" fill="#7A5C3A" />
      {/* Mouth */}
      <path
        d="M40 65 Q45 68 50 65"
        stroke="#7A5C3A"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Cheeks */}
      <circle cx="26" cy="54" r="5" fill="#FFB6C1" opacity="0.5" />
      <circle cx="64" cy="54" r="5" fill="#FFB6C1" opacity="0.5" />
      {/* Ears */}
      <ellipse cx="20" cy="38" rx="6" ry="9" fill="#9B7653" transform="rotate(-15 20 38)" />
      <ellipse cx="20" cy="38" rx="3.5" ry="6" fill="#C4A67D" transform="rotate(-15 20 38)" />
      <ellipse cx="70" cy="38" rx="6" ry="9" fill="#9B7653" transform="rotate(15 70 38)" />
      <ellipse cx="70" cy="38" rx="3.5" ry="6" fill="#C4A67D" transform="rotate(15 70 38)" />
      {/* Tear on sad */}
      {mood === 'sad' && (
        <ellipse cx="60" cy="52" rx="2" ry="3.5" fill="#89CFF0" opacity="0.8" />
      )}
    </svg>
  );
}
