import type { LetterState } from '../game/useWordle';
import './Keyboard.css';

const ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['Enter', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'Backspace'],
];

interface KeyboardProps {
  onKey: (key: string) => void;
  letterMap: Record<string, LetterState>;
}

export function Keyboard({ onKey, letterMap }: KeyboardProps) {
  return (
    <div className="keyboard">
      {ROWS.map((row, ri) => (
        <div className="keyboard-row" key={ri}>
          {row.map((key) => {
            const isWide = key === 'Enter' || key === 'Backspace';
            const state = letterMap[key];
            const label = key === 'Backspace' ? '⌫' : key;

            return (
              <button
                key={key}
                className={`key${isWide ? ' wide' : ''}${state ? ` ${state}` : ''}`}
                onClick={() => onKey(key)}
                aria-label={key}
              >
                {label}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
