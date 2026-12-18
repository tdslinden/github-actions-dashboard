import { useEffect, useState } from 'react';

export type Theme = 'light' | 'dark';

// index.html reads the same key before the app loads
const THEME_KEY = 'theme';

function readSavedTheme(): string | null {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.colorMode === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.dataset.colorMode = theme;
  }, [theme]);

  // Follow the system setting until the user picks a theme
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!readSavedTheme()) setTheme(query.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage is unavailable, so the choice lasts until reload
    }
    setTheme(next);
  };

  return { theme, toggleTheme };
}
