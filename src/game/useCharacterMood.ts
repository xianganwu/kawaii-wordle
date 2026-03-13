import { useEffect, useRef, useState } from 'react';
import type { EvaluatedTile, GameState } from './useWordle';

export type CharacterMood =
  | 'idle'
  | 'watching'
  | 'excited'
  | 'curious'
  | 'disappointed'
  | 'nervous'
  | 'celebrate'
  | 'sad'
  | 'dance';

export function useCharacterMood(
  guesses: EvaluatedTile[][],
  currentGuess: string,
  gameState: GameState,
  revealRow: number | null,
): CharacterMood {
  const [heldMood, setHeldMood] = useState<CharacterMood | null>(null);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const prevGuessCount = useRef(guesses.length);

  // Analyze the last guess after reveal completes and hold the reaction for 2s
  useEffect(() => {
    if (guesses.length > prevGuessCount.current) {
      prevGuessCount.current = guesses.length;

      // Don't override win/loss moods
      if (gameState.status !== 'playing') return;

      const lastGuess = guesses[guesses.length - 1];
      const correct = lastGuess.filter((t) => t.state === 'correct').length;
      const present = lastGuess.filter((t) => t.state === 'present').length;

      let reaction: CharacterMood;
      if (correct >= 3) {
        reaction = 'excited';
      } else if (correct === 0 && present === 0) {
        reaction = 'disappointed';
      } else if (present > 0 && correct === 0) {
        reaction = 'curious';
      } else {
        reaction = 'idle';
      }

      setHeldMood(reaction);
      clearTimeout(holdTimer.current);
      holdTimer.current = setTimeout(() => setHeldMood(null), 2000);
    }
  }, [guesses, gameState.status]);

  useEffect(() => () => clearTimeout(holdTimer.current), []);

  // Priority-based mood resolution
  if (gameState.status === 'won') return 'celebrate';
  if (gameState.status === 'lost') return 'sad';
  if (revealRow !== null) return heldMood ?? 'watching';
  if (heldMood) return heldMood;
  if (currentGuess.length > 0) return 'watching';
  if (guesses.length >= 4) return 'nervous';
  return 'idle';
}
