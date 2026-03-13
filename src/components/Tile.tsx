import type { LetterState } from '../game/useWordle';
import './Tile.css';

interface TileProps {
  letter?: string;
  state?: LetterState;
  reveal?: boolean;
  delay?: number;
}

export function Tile({ letter, state, reveal, delay = 0 }: TileProps) {
  const className = [
    'tile',
    letter ? 'filled' : '',
    reveal ? 'reveal' : '',
    !reveal && state ? state : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={className}
      style={{
        animationDelay: reveal ? `${delay}ms` : undefined,
      }}
      onAnimationEnd={(e) => {
        if (e.animationName === 'flip' && state) {
          e.currentTarget.classList.add(state);
        }
      }}
    >
      {letter?.toUpperCase()}
    </div>
  );
}
