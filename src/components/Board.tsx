import type { EvaluatedTile } from '../game/useWordle';
import { MAX_GUESSES, WORD_LENGTH } from '../game/words';
import { Tile } from './Tile';
import './Board.css';

interface BoardProps {
  guesses: EvaluatedTile[][];
  currentGuess: string;
  shakeRow: boolean;
  revealRow: number | null;
}

export function Board({ guesses, currentGuess, shakeRow, revealRow }: BoardProps) {
  const rows: React.ReactNode[] = [];

  for (let r = 0; r < MAX_GUESSES; r++) {
    if (r < guesses.length) {
      // Completed row
      rows.push(
        <div className="board-row" key={r}>
          {guesses[r].map((tile, i) => (
            <Tile key={i} letter={tile.letter} state={tile.state} />
          ))}
        </div>,
      );
    } else if (r === guesses.length && revealRow === r) {
      // Row being revealed (flip animation)
      const letters = currentGuess.split('');
      rows.push(
        <div className="board-row" key={r}>
          {Array.from({ length: WORD_LENGTH }, (_, i) => (
            <Tile key={i} letter={letters[i]} reveal delay={i * 300} />
          ))}
        </div>,
      );
    } else if (r === guesses.length) {
      // Current input row
      const letters = currentGuess.split('');
      rows.push(
        <div className={`board-row${shakeRow ? ' shake' : ''}`} key={r}>
          {Array.from({ length: WORD_LENGTH }, (_, i) => (
            <Tile key={i} letter={letters[i]} />
          ))}
        </div>,
      );
    } else {
      // Empty future row
      rows.push(
        <div className="board-row" key={r}>
          {Array.from({ length: WORD_LENGTH }, (_, i) => (
            <Tile key={i} />
          ))}
        </div>,
      );
    }
  }

  return <div className="board">{rows}</div>;
}
