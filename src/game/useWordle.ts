import { useCallback, useEffect, useRef, useState } from 'react';
import { getDailyWord, isValidWord, MAX_GUESSES, WORD_LENGTH } from './words';

export type LetterState = 'correct' | 'present' | 'absent';

export interface EvaluatedTile {
  letter: string;
  state: LetterState;
}

export type GameState =
  | { status: 'playing' }
  | { status: 'won'; turn: number }
  | { status: 'lost'; answer: string };

export interface WordleState {
  guesses: EvaluatedTile[][];
  currentGuess: string;
  gameState: GameState;
  handleKey: (key: string) => void;
  shakeRow: boolean;
  revealRow: number | null;
  revealTiles: EvaluatedTile[] | null;
  letterMap: Record<string, LetterState>;
}

function evaluateGuess(guess: string, answer: string): EvaluatedTile[] {
  const result: EvaluatedTile[] = Array.from({ length: WORD_LENGTH }, (_, i) => ({
    letter: guess[i],
    state: 'absent' as LetterState,
  }));

  const answerChars = answer.split('');
  const remaining: (string | null)[] = [...answerChars];

  // First pass: mark correct
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === answer[i]) {
      result[i].state = 'correct';
      remaining[i] = null;
    }
  }

  // Second pass: mark present (handles duplicates)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i].state === 'correct') continue;
    const idx = remaining.indexOf(guess[i]);
    if (idx !== -1) {
      result[i].state = 'present';
      remaining[idx] = null;
    }
  }

  return result;
}

function buildLetterMap(guesses: EvaluatedTile[][]): Record<string, LetterState> {
  const map: Record<string, LetterState> = {};
  for (const row of guesses) {
    for (const tile of row) {
      const prev = map[tile.letter];
      if (prev === 'correct') continue;
      if (prev === 'present' && tile.state === 'absent') continue;
      map[tile.letter] = tile.state;
    }
  }
  return map;
}

export function useWordle(onReject?: (msg: string) => void) {
  const [answer] = useState(getDailyWord);
  const [guesses, setGuesses] = useState<EvaluatedTile[][]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameState, setGameState] = useState<GameState>({ status: 'playing' });
  const [shakeRow, setShakeRow] = useState(false);
  const [revealRow, setRevealRow] = useState<number | null>(null);
  const [revealTiles, setRevealTiles] = useState<EvaluatedTile[] | null>(null);
  const revealTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (revealTimeoutRef.current !== null) clearTimeout(revealTimeoutRef.current);
    };
  }, []);

  const letterMap = buildLetterMap(guesses);

  const handleKey = useCallback(
    (key: string) => {
      if (gameState.status !== 'playing') return;
      if (revealRow !== null) return;

      if (key === 'Backspace') {
        setCurrentGuess((g) => g.slice(0, -1));
        return;
      }

      if (key === 'Enter') {
        if (currentGuess.length !== WORD_LENGTH) {
          onReject?.('Not enough letters');
          return;
        }
        if (!isValidWord(currentGuess)) {
          onReject?.('Not in word list');
          setShakeRow(true);
          setTimeout(() => setShakeRow(false), 600);
          return;
        }

        const evaluated = evaluateGuess(currentGuess.toLowerCase(), answer);
        const turn = guesses.length + 1;

        setRevealTiles(evaluated);
        setRevealRow(guesses.length);
        revealTimeoutRef.current = setTimeout(() => {
          revealTimeoutRef.current = null;
          setGuesses((prev) => [...prev, evaluated]);
          setCurrentGuess('');
          setRevealRow(null);
          setRevealTiles(null);

          if (currentGuess.toLowerCase() === answer) {
            setGameState({ status: 'won', turn });
          } else if (turn >= MAX_GUESSES) {
            setGameState({ status: 'lost', answer });
          }
        }, WORD_LENGTH * 300 + 200);

        return;
      }

      if (/^[a-zA-Z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((g) => g + key.toLowerCase());
      }
    },
    [answer, currentGuess, gameState.status, guesses.length, revealRow, onReject],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      handleKey(e.key);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  return {
    guesses,
    currentGuess,
    gameState,
    handleKey,
    shakeRow,
    revealRow,
    revealTiles,
    letterMap,
  } satisfies WordleState;
}
