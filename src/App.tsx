import { useCallback, useEffect, useRef, useState } from 'react';
import { useWordle } from './game/useWordle';
import { useCharacterMood } from './game/useCharacterMood';
import { useSound } from './audio/useSound';
import { useToast } from './components/useToast';
import { loadStats, recordWin, recordLoss, type Stats } from './game/streaks';
import { Header } from './components/Header';
import { Board } from './components/Board';
import { Keyboard } from './components/Keyboard';
import { KawaiiPuffin } from './components/KawaiiPuffin';
import { KawaiiMoose } from './components/KawaiiMoose';
import { Sparkles } from './components/Sparkles';
import { Confetti } from './components/Confetti';
import { Toast } from './components/Toast';
import { VictoryOverlay } from './components/VictoryOverlay';
import { StatsModal } from './components/StatsModal';
import { useDarkMode } from './components/useDarkMode';
import { SpeechBubble } from './components/SpeechBubble';
import { useSpeechBubble } from './components/useSpeechBubble';
import './components/Characters.css';
import './App.css';

function App() {
  const { toast, showToast } = useToast();
  const { dark, toggleDark } = useDarkMode();
  const { muted, toggleMute, play } = useSound();
  const { guesses, currentGuess, gameState, handleKey, shakeRow, revealRow, revealTiles, letterMap } =
    useWordle(showToast);

  const [stats, setStats] = useState<Stats>(loadStats);
  const mood = useCharacterMood(guesses, currentGuess, gameState, revealRow);
  const bubble = useSpeechBubble(guesses, gameState, stats, shakeRow);

  const [showVictory, setShowVictory] = useState(false);
  const [showStats, setShowStats] = useState(false);

  // Record stats
  useEffect(() => {
    if (gameState.status === 'won') {
      setStats(recordWin(gameState.turn));
    } else if (gameState.status === 'lost') {
      setStats(recordLoss());
    }
  }, [gameState]);

  // Victory overlay after delay
  useEffect(() => {
    if (gameState.status === 'won') {
      const timer = setTimeout(() => setShowVictory(true), 2700);
      return () => clearTimeout(timer);
    }
  }, [gameState.status]);

  // Sound: wrap handleKey for key press sounds
  const wrappedHandleKey = useCallback(
    (key: string) => {
      if (/^[a-zA-Z]$/.test(key)) play('keyPress');
      handleKey(key);
    },
    [handleKey, play],
  );

  // Sound: reveal tiles
  useEffect(() => {
    if (!revealTiles) return;
    const timers = revealTiles.map((tile, i) =>
      setTimeout(() => {
        const sound =
          tile.state === 'correct'
            ? 'correctReveal'
            : tile.state === 'present'
              ? 'presentReveal'
              : 'absentReveal';
        play(sound);
      }, i * 300 + 250),
    );
    return () => timers.forEach(clearTimeout);
  }, [revealTiles, play]);

  // Sound: win jingle
  useEffect(() => {
    if (gameState.status === 'won') {
      const timer = setTimeout(() => play('winJingle'), 1700);
      return () => clearTimeout(timer);
    }
  }, [gameState.status, play]);

  // Sound: invalid word buzz
  const prevShakeRow = useRef(false);
  useEffect(() => {
    if (shakeRow && !prevShakeRow.current) {
      play('invalidWord');
    }
    prevShakeRow.current = shakeRow;
  }, [shakeRow, play]);

  return (
    <>
      <Sparkles />
      {gameState.status === 'won' && <Confetti />}
      {showVictory && gameState.status === 'won' && (
        <VictoryOverlay
          turn={gameState.turn}
          guesses={guesses}
          onClose={() => {
            setShowVictory(false);
            setShowStats(true);
          }}
        />
      )}
      {showStats && (
        <StatsModal stats={stats} onClose={() => setShowStats(false)} />
      )}

      <div className="app">
        <div className="app-top">
          <Header stats={stats} muted={muted} onToggleMute={toggleMute} dark={dark} onToggleDark={toggleDark} onShowStats={() => setShowStats(true)} />
          <div className="characters">
            {bubble && <SpeechBubble key={bubble.id} message={bubble.message} side={bubble.side} id={bubble.id} />}
            <KawaiiPuffin mood={mood} />
            <KawaiiMoose mood={mood} />
          </div>
        </div>

        <div className="app-middle">
          {toast && <Toast key={toast.id} message={toast.message} />}
          <Board
            guesses={guesses}
            currentGuess={currentGuess}
            shakeRow={shakeRow}
            revealRow={revealRow}
            revealTiles={revealTiles}
            isWinningReveal={revealTiles != null && revealTiles.every((t) => t.state === 'correct')}
          />
        </div>

        <div className="app-bottom">
          {gameState.status !== 'playing' && (
            <div className="game-message">
              {gameState.status === 'won'
                ? `You got it in ${gameState.turn}! \u{2728}`
                : `The word was ${gameState.answer.toUpperCase()} \u{1F49C}`}
            </div>
          )}
          <Keyboard onKey={wrappedHandleKey} letterMap={letterMap} />
        </div>
      </div>
    </>
  );
}

export default App;
