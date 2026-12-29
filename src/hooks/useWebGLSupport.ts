import { useEffect, useState } from 'react';

export interface WebGLSupportState {
  supported: boolean;
  isCompact: boolean;
}

function probeWebGL(): WebGLSupportState {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isCompact: false };
  }
  const isCompact = window.innerWidth < 1024;
  let supported = false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'default' }) ||
      canvas.getContext('webgl', { powerPreference: 'default' });
    if (gl) {
      supported = true;
      const ext = gl.getExtension('WEBGL_lose_context');
      ext?.loseContext();
    }
  } catch {
    supported = false;
  }
  return { supported, isCompact };
}

/**
 * Safely probes WebGL2/WebGL availability once and explicitly frees the test context
 * so we never leak one of the browser's limited WebGL contexts.
 */
export function useWebGLSupport(): WebGLSupportState {
  const [state, setState] = useState<WebGLSupportState>(probeWebGL);

  useEffect(() => {
    const onResize = () => {
      setState((prev) => {
        const nextCompact = window.innerWidth < 1024;
        return prev.isCompact === nextCompact ? prev : { ...prev, isCompact: nextCompact };
      });
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return state;
}
