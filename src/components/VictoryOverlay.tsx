import { useState } from 'react';
import type { EvaluatedTile } from '../game/useWordle';
import type { CharacterMood } from '../game/useCharacterMood';
import { KawaiiPuffin } from './KawaiiPuffin';
import { KawaiiMoose } from './KawaiiMoose';
import './VictoryOverlay.css';

interface VictoryOverlayProps {
  turn: number;
  guesses: EvaluatedTile[][];
  onClose: () => void;
}

const RATINGS = ['', 'Genius!', 'Magnificent!', 'Impressive!', 'Splendid!', 'Great!', 'Phew!'];

function buildEmojiGrid(guesses: EvaluatedTile[][]): string {
  return guesses
    .map((row) =>
      row
        .map((t) =>
          t.state === 'correct' ? '\u{1F338}' : t.state === 'present' ? '\u{2B50}' : '\u{2601}\u{FE0F}',
        )
        .join(''),
    )
    .join('\n');
}

export function VictoryOverlay({ turn, guesses, onClose }: VictoryOverlayProps) {
  const [copied, setCopied] = useState(false);
  const rating = RATINGS[turn] ?? 'Phew!';
  const emojiGrid = buildEmojiGrid(guesses);
  const mood: CharacterMood = 'dance';

  const handleShare = () => {
    const text = `Kawaii Wordle ${turn}/6\n\n${emojiGrid}`;
    navigator.clipboard.writeText(text).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
    );
  };

  return (
    <div className="victory-overlay" role="dialog" aria-modal="true" aria-label="Victory" onClick={onClose}>
      <div className="victory-card" onClick={(e) => e.stopPropagation()}>
        <div className="victory-characters">
          <KawaiiPuffin mood={mood} />
          <KawaiiMoose mood={mood} />
        </div>
        <div className="victory-rating">{rating}</div>
        <pre className="victory-grid">{emojiGrid}</pre>
        <button className="victory-share" onClick={handleShare}>
          {copied ? 'Copied!' : 'Share'}
        </button>
        <button className="victory-close" onClick={onClose}>
          Continue
        </button>
      </div>
    </div>
  );
}
