import { useCallback, useState } from 'react';

const STORAGE_KEY = 'pixelnest:motion:v2';

/**
 * Defaults to live 3D mode (`true`) on first visit so browsers/OS settings that
 * turn animations off don't silently hide the 3D centerpiece. Visitors can switch
 * to Calm mode anytime with the header toggle (persisted in localStorage).
 */
function getInitialMotionEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch {
    // Ignore storage issues
  }
  return true;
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

  return { motionEnabled, setMotion, toggleMotion };
}
