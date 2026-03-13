const STORAGE_KEY = 'kawaii-wordle-stats';

export interface Stats {
  currentStreak: number;
  maxStreak: number;
  gamesPlayed: number;
  gamesWon: number;
  lastPlayedDate: string;
  guessDistribution: number[];
  lastWinTurn: number | null;
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_DISTRIBUTION = [0, 0, 0, 0, 0, 0];

export function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Stats;
      if (!parsed.guessDistribution) parsed.guessDistribution = [...DEFAULT_DISTRIBUTION];
      if (parsed.lastWinTurn === undefined) parsed.lastWinTurn = null;
      return parsed;
    }
  } catch {
    // corrupted data, reset
  }
  return {
    currentStreak: 0,
    maxStreak: 0,
    gamesPlayed: 0,
    gamesWon: 0,
    lastPlayedDate: '',
    guessDistribution: [...DEFAULT_DISTRIBUTION],
    lastWinTurn: null,
  };
}

function saveStats(stats: Stats): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

export function recordWin(turn: number): Stats {
  const stats = loadStats();
  const today = todayStr();

  if (stats.lastPlayedDate === today) return stats;

  stats.gamesPlayed++;
  stats.gamesWon++;
  stats.guessDistribution[turn - 1]++;
  stats.lastWinTurn = turn;

  if (stats.lastPlayedDate === yesterdayStr()) {
    stats.currentStreak++;
  } else {
    stats.currentStreak = 1;
  }

  stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
  stats.lastPlayedDate = today;

  saveStats(stats);
  return stats;
}

export function recordLoss(): Stats {
  const stats = loadStats();
  const today = todayStr();

  if (stats.lastPlayedDate === today) return stats;

  stats.gamesPlayed++;
  stats.currentStreak = 0;
  stats.lastWinTurn = null;
  stats.lastPlayedDate = today;

  saveStats(stats);
  return stats;
}
