import { useEffect, useRef } from 'react';
import type { Stats } from '../game/streaks';
import './StatsModal.css';

interface StatsModalProps {
  stats: Stats;
  onClose: () => void;
}

export function StatsModal({ stats, onClose }: StatsModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  const winPct = stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0;
  const maxGuesses = Math.max(...stats.guessDistribution, 1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="stats-overlay"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Statistics"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div className="stats-card">
        <button className="stats-close-btn" onClick={onClose} aria-label="Close">
          &times;
        </button>

        <h2 className="stats-title">Statistics</h2>

        <div className="stats-summary">
          <div className="stats-item">
            <span className="stats-number">{stats.gamesPlayed}</span>
            <span className="stats-label">Played</span>
          </div>
          <div className="stats-item">
            <span className="stats-number">{winPct}</span>
            <span className="stats-label">Win %</span>
          </div>
          <div className="stats-item">
            <span className="stats-number">{stats.currentStreak}</span>
            <span className="stats-label">Current Streak</span>
          </div>
          <div className="stats-item">
            <span className="stats-number">{stats.maxStreak}</span>
            <span className="stats-label">Max Streak</span>
          </div>
        </div>

        <h3 className="stats-subtitle">Guess Distribution</h3>

        <div className="stats-distribution">
          {stats.guessDistribution.map((count, i) => {
            const width = count > 0 ? Math.max((count / maxGuesses) * 100, 8) : 8;
            const isLastWin = stats.lastWinTurn === i + 1;
            return (
              <div className="stats-bar-row" key={i}>
                <span className="stats-bar-label">{i + 1}</span>
                <div className="stats-bar-track">
                  <div
                    className={`stats-bar-fill${isLastWin ? ' highlight' : ''}`}
                    style={{ width: `${width}%` }}
                  >
                    {count}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
