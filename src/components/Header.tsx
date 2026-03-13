import type { Stats } from '../game/streaks';
import './Header.css';

interface HeaderProps {
  stats: Stats;
  muted: boolean;
  onToggleMute: () => void;
}

export function Header({ stats, muted, onToggleMute }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-title">Kawaii Wordle</div>
      <div className="header-stats">
        <button
          className="mute-toggle"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? '\u{1F507}' : '\u{1F50A}'}
        </button>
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
      </div>
    </header>
  );
}
