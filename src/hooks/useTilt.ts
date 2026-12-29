import { useCallback, useRef } from 'react';
import type React from 'react';

/**
 * Lightweight GPU-composited card tilt + radial spotlight cursor tracking.
 * Directly mutates DOM styles via ref for zero React re-renders per mousemove.
 */
export function useTilt<T extends HTMLElement>(enabled: boolean, maxTiltDeg = 6) {
  const ref = useRef<T | null>(null);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      if (!enabled) return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      const rotY = (px - 0.5) * 2 * maxTiltDeg;
      const rotX = (0.5 - py) * 2 * maxTiltDeg;

      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);
      el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
    },
    [enabled, maxTiltDeg],
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
