import { useEffect, useState } from 'react';
import { useWordle } from './game/useWordle';
import { loadStats, recordWin, recordLoss, type Stats } from './game/streaks';
import { Header } from './components/Header';
import { Board } from './components/Board';
import { Keyboard } from './components/Keyboard';
import { KawaiiPuffin } from './components/KawaiiPuffin';
import { KawaiiMoose } from './components/KawaiiMoose';
import { Sparkles } from './components/Sparkles';
import { Confetti } from './components/Confetti';
import './components/Characters.css';
import './App.css';

function App() {
  const { guesses, currentGuess, gameState, handleKey, shakeRow, revealRow, letterMap } =
    useWordle();

  const [stats, setStats] = useState<Stats>(loadStats);

  useEffect(() => {
    if (gameState.status === 'won') {
      setStats(recordWin());
    } else if (gameState.status === 'lost') {
      setStats(recordLoss());
    }
  }, [gameState.status]);

  return (
    <>
      <Sparkles />
      {gameState.status === 'won' && <Confetti />}

      <div className="app">
        <div className="app-top">
          <Header stats={stats} />
          <div className="characters">
            <KawaiiPuffin gameState={gameState} />
            <KawaiiMoose gameState={gameState} />
          </div>
        </div>

        <div className="app-middle">
          <Board
            guesses={guesses}
            currentGuess={currentGuess}
            shakeRow={shakeRow}
            revealRow={revealRow}
          />
        </div>

        <div className="app-bottom">
          {gameState.status !== 'playing' && (
            <div className="game-message">
              {gameState.status === 'won'
                ? `You got it in ${gameState.turn}! ✨`
                : `The word was ${gameState.answer.toUpperCase()} 💜`}
            </div>
          )}
          <Keyboard onKey={handleKey} letterMap={letterMap} />
        </div>
      </div>
    </>
  );
}

export default App;
