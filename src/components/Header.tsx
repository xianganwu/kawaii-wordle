import type { Stats } from '../game/streaks';
import './Header.css';

interface HeaderProps {
  stats: Stats;
  muted: boolean;
  dark: boolean;
  onToggleMute: () => void;
  onToggleDark: () => void;
  onShowStats: () => void;
}

export function Header({ stats, muted, dark, onToggleMute, onToggleDark, onShowStats }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-title">Kawaii Wordle</div>
      <div className="header-stats">
        <button
          className="mute-toggle"
          onClick={onToggleDark}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? '\u{2600}\u{FE0F}' : '\u{1F319}'}
        </button>
        <button
          className="mute-toggle"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? '\u{1F507}' : '\u{1F50A}'}
        </button>
        <button className="stats-toggle" onClick={onShowStats} aria-label="Show statistics">
          <div className="stat">
            <span className="stat-icon" aria-hidden="true">&#x1F525;</span>
            <span className="stat-value">{stats.currentStreak}</span>
          </div>
          <div className="stat">
            <span className="stat-icon" aria-hidden="true">&#x2B50;</span>
            <span className="stat-value">{stats.maxStreak}</span>
          </div>
          <div className="stat">
            <span className="stat-icon" aria-hidden="true">&#x1F3AE;</span>
            <span className="stat-value">{stats.gamesPlayed}</span>
          </div>
        </button>
      </div>
    </header>
  );
}
