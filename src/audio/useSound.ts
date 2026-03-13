import { useCallback, useState } from 'react';
import { playSound, type SoundName } from './sounds';

const MUTE_KEY = 'kawaii-wordle-muted';

export function useSound() {
  const [muted, setMuted] = useState(() => localStorage.getItem(MUTE_KEY) === 'true');

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      localStorage.setItem(MUTE_KEY, String(next));
      return next;
    });
  }, []);

  const play = useCallback(
    (name: SoundName) => {
      if (!muted) playSound(name);
    },
    [muted],
  );

  return { muted, toggleMute, play };
}
