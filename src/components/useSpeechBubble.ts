import { useCallback, useEffect, useRef, useState } from 'react';
import type { EvaluatedTile, GameState } from '../game/useWordle';
import type { Stats } from '../game/streaks';

interface Bubble {
  message: string;
  side: 'left' | 'right';
  id: number;
}

function pick(arr: readonly string[]): string {
  return arr[Math.floor(Math.random() * arr.length)];
}

const WIN_1 = ['Genius!', 'Incredible!', 'First try?!'];
const WIN_2_3 = ["You're on fire!", 'Amazing!', 'So smart!'];
const WIN_4_5 = ['Nice one!', 'Well done!', 'Nailed it!'];
const WIN_6 = ['Phew, close call!', 'Just in time!', 'That was tense!'];
const LOSS = ['Try again tomorrow!', "You'll get it next time!", "Don't give up!"];
const STREAK_5 = ['5 in a row!', 'On a roll!'];
const STREAK_10 = ['10 streak!', 'Unstoppable!'];
const STREAK_START = ["Let's keep it going!", 'Another day, another word!'];
const FIRST_GUESS = ['Good start!', 'Interesting choice...', 'Hmm, let me see...'];
const ALL_MISS = ['Oof, tough one...', 'Keep trying!', "Don't worry!"];
const EXCITED = ['Ooh, so close!', 'Getting warmer!', 'Almost there!'];
const IDLE_NUDGE = ['You got this!', 'Hmm, tricky one...', 'Take your time!', 'Think carefully...'];

export function useSpeechBubble(
  guesses: EvaluatedTile[][],
  gameState: GameState,
  stats: Stats,
  shakeRow: boolean,
) {
  const [bubble, setBubble] = useState<Bubble | null>(null);
  const idRef = useRef(0);
  const prevGuessCount = useRef(guesses.length);
  const prevStatus = useRef(gameState.status);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasShownStartRef = useRef(false);

  const show = useCallback((message: string, side: 'left' | 'right' = 'left') => {
    idRef.current++;
    if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    setBubble({ message, side, id: idRef.current });
    dismissTimerRef.current = setTimeout(() => setBubble(null), 3000);
  }, []);

  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (gameState.status !== 'playing') return;
    idleTimerRef.current = setTimeout(() => {
      show(pick(IDLE_NUDGE), 'right');
    }, 12000);
  }, [gameState.status, show]);

  // Show streak message on mount
  useEffect(() => {
    if (hasShownStartRef.current) return;
    hasShownStartRef.current = true;
    if (stats.currentStreak >= 10) {
      show(pick(STREAK_10), 'left');
    } else if (stats.currentStreak >= 5) {
      show(pick(STREAK_5), 'left');
    } else if (stats.currentStreak >= 2) {
      show(pick(STREAK_START), 'left');
    }
  }, [stats.currentStreak, show]);

  // React to new guesses
  useEffect(() => {
    if (guesses.length <= prevGuessCount.current) return;
    prevGuessCount.current = guesses.length;

    // Don't interrupt win/loss messages
    if (gameState.status !== 'playing') return;

    const lastGuess = guesses[guesses.length - 1];
    const correct = lastGuess.filter((t) => t.state === 'correct').length;
    const present = lastGuess.filter((t) => t.state === 'present').length;

    if (guesses.length === 1) {
      if (correct >= 3) {
        show(pick(EXCITED), 'right');
      } else {
        show(pick(FIRST_GUESS), 'right');
      }
    } else if (correct === 0 && present === 0) {
      show(pick(ALL_MISS), 'left');
    } else if (correct >= 3) {
      show(pick(EXCITED), 'right');
    }

    resetIdleTimer();
  }, [guesses, gameState.status, show, resetIdleTimer]);

  // React to game end
  useEffect(() => {
    if (prevStatus.current === gameState.status) return;
    prevStatus.current = gameState.status;

    if (gameState.status === 'won') {
      const turn = gameState.turn;
      const delay = setTimeout(() => {
        if (turn === 1) show(pick(WIN_1), 'left');
        else if (turn <= 3) show(pick(WIN_2_3), 'left');
        else if (turn <= 5) show(pick(WIN_4_5), 'right');
        else show(pick(WIN_6), 'right');
      }, 1800);
      return () => clearTimeout(delay);
    }

    if (gameState.status === 'lost') {
      const delay = setTimeout(() => show(pick(LOSS), 'left'), 500);
      return () => clearTimeout(delay);
    }
  }, [gameState, show]);

  // Reset idle timer on shake (invalid word attempt = user is active)
  useEffect(() => {
    if (shakeRow) resetIdleTimer();
  }, [shakeRow, resetIdleTimer]);

  // Start idle timer
  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, [resetIdleTimer]);

  return bubble;
}
