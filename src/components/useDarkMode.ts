import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'kawaii-wordle-dark';

function getInitialDark(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === 'true';
  } catch {
    // ignore
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function useDarkMode() {
  const [dark, setDark] = useState(getInitialDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(STORAGE_KEY, String(dark));
    } catch {
      // ignore
    }
  }, [dark]);

  const toggleDark = useCallback(() => setDark((d) => !d), []);

  return { dark, toggleDark };
}
