import VALID_GUESSES from './validGuesses';

const WORDS: readonly string[] = [
  'apple', 'beach', 'bliss', 'bloom', 'brave',
  'bunny', 'charm', 'chase', 'cheek', 'cloud',
  'coral', 'cider', 'crane', 'cream', 'crisp',
  'daisy', 'dance', 'dream', 'drift', 'fairy',
  'feast', 'flame', 'flora', 'flute', 'fresh',
  'frost', 'fruit', 'gleam', 'globe', 'grace',
  'grape', 'grass', 'green', 'happy', 'heart',
  'honey', 'house', 'ivory', 'jewel', 'juice',
  'karma', 'kitty', 'lemon', 'light', 'lilac',
  'linen', 'lotus', 'lucky', 'lunar', 'magic',
  'maple', 'marsh', 'melon', 'merry', 'milky',
  'misty', 'moose', 'music', 'ocean', 'olive',
  'optic', 'orbit', 'paint', 'pansy', 'party',
  'peace', 'peach', 'pearl', 'petal', 'piano',
  'plush', 'plume', 'poise', 'poppy', 'prism',
  'puppy', 'queen', 'quiet', 'quirk', 'rainy',
  'river', 'robin', 'royal', 'satin', 'scone',
  'shade', 'shell', 'shine', 'silky', 'sleek',
  'smile', 'snowy', 'spark', 'spice', 'sprig',
  'stamp', 'stare', 'steam', 'stone', 'store',
  'storm', 'story', 'sugar', 'sunny', 'sweet',
  'swift', 'swing', 'tiger', 'toast', 'tower',
  'trail', 'treat', 'trout', 'tulip', 'twist',
  'ultra', 'unity', 'valor', 'vivid', 'waltz',
  'water', 'wheat', 'whale', 'windy', 'world',
  'yacht', 'youth', 'angel', 'arrow', 'basic',
  'berry', 'birds', 'blaze', 'blink', 'blush',
  'board', 'boost', 'bread', 'bride', 'brief',
  'bring', 'brush', 'candy', 'cedar', 'chess',
  'chief', 'chill', 'chirp', 'chive', 'cinch',
  'civic', 'claim', 'clamp', 'clasp', 'clean',
  'clear', 'cliff', 'climb', 'cling', 'cloth',
  'coach', 'comic', 'couch', 'count', 'cover',
  'craft', 'creek', 'crest', 'crown', 'crush',
  'curve', 'depth', 'diary', 'dough', 'dozen',
  'draft', 'drape', 'drawn', 'dress', 'dried',
  'drink', 'drive', 'earth', 'fable', 'fancy',
  'fiber', 'field', 'flair', 'flash', 'flock',
  'floor', 'flour', 'flown', 'focus', 'force',
  'forge', 'frame', 'frank', 'freed', 'froze',
] as const;

function getDayIndex(): number {
  const start = new Date(2025, 0, 1).getTime();
  const now = new Date().setHours(0, 0, 0, 0);
  return Math.floor((now - start) / 86_400_000) % WORDS.length;
}

export function getDailyWord(): string {
  return WORDS[getDayIndex()];
}

const VALID_WORD_SET: ReadonlySet<string> = new Set([...WORDS, ...VALID_GUESSES]);

export function isValidWord(word: string): boolean {
  return VALID_WORD_SET.has(word.toLowerCase());
}

export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;
