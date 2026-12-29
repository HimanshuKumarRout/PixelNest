import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'pixelnest:motion';

function getSystemReduced(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getInitialMotionEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'on') return true;
    if (saved === 'off') return false;
  } catch {
    // Ignore storage issues
  }
  return !getSystemReduced();
}

export function useMotionPref() {
  const [motionEnabled, setMotionEnabled] = useState<boolean>(getInitialMotionEnabled);

  const setMotion = useCallback((enabled: boolean) => {
    setMotionEnabled(enabled);
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {
      // Ignore storage issues
    }
  }, []);

  const toggleMotion = useCallback(() => {
    setMotion(!motionEnabled);
  }, [motionEnabled, setMotion]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        // ignore
      }
      setMotionEnabled(!e.matches);
    };
    mql.addEventListener?.('change', onChange);
    return () => mql.removeEventListener?.('change', onChange);
  }, []);

  return { motionEnabled, setMotion, toggleMotion };
}
