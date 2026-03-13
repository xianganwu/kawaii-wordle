import { useState } from 'react';
import type { LetterState } from '../game/useWordle';
import './Tile.css';

interface TileProps {
  letter?: string;
  state?: LetterState;
  reveal?: boolean;
  delay?: number;
  victoryDelay?: number;
}

export function Tile({ letter, state, reveal, delay = 0, victoryDelay }: TileProps) {
  const [bouncing, setBouncing] = useState(false);
  const [victoryBounce, setVictoryBounce] = useState(false);

  const className = [
    'tile',
    letter ? 'filled' : '',
    reveal ? 'reveal' : '',
    !reveal && state ? state : '',
    bouncing ? 'bounce' : '',
    victoryBounce ? 'victory-bounce' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={className}
      style={{
        animationDelay: reveal
          ? `${delay}ms`
          : victoryBounce
            ? `${victoryDelay ?? 0}ms`
            : undefined,
      }}
      onAnimationEnd={(e) => {
        if (e.animationName === 'flip' && state) {
          e.currentTarget.classList.add(state);
          if (state === 'correct') {
            setBouncing(true);
          }
          if (victoryDelay !== undefined) {
            setTimeout(() => setVictoryBounce(true), 200);
          }
        }
        if (e.animationName === 'tile-bounce') {
          setBouncing(false);
        }
        if (e.animationName === 'victory-wave') {
          setVictoryBounce(false);
        }
      }}
    >
      {letter?.toUpperCase()}
    </div>
  );
}
