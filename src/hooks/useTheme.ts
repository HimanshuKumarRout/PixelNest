import { useCallback, useEffect, useState } from 'react';

export type ThemePreset = 'cyan' | 'gold';

const STORAGE_KEY = 'pixelnest:theme:v2';

function getInitialTheme(): ThemePreset {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'gold' || attr === 'cyan') return attr;
  }
  const envDefault = import.meta.env.VITE_DEFAULT_THEME;
  return envDefault === 'cyan' ? 'cyan' : 'gold';
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemePreset>(getInitialTheme);

  const setTheme = useCallback((next: ThemePreset) => {
    setThemeState(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'cyan' ? 'gold' : 'cyan');
  }, [theme, setTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return { theme, setTheme, toggleTheme };
}
