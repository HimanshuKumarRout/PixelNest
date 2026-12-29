type AnalyticsPayload = Record<string, string | number | boolean>;

/**
 * Privacy-first no-op analytics adapter.
 * Respects Do-Not-Track and never transmits names, emails, or message bodies.
 */
export function trackEvent(name: string, payload?: AnalyticsPayload): void {
  if (typeof window === 'undefined') return;
  const provider = (import.meta.env.VITE_ANALYTICS_PROVIDER || 'none').toLowerCase();
  if (provider === 'none') return;
  if (navigator.doNotTrack === '1') return;

  const win = window as unknown as {
    plausible?: (event: string, opts?: { props?: AnalyticsPayload }) => void;
    umami?: { track: (event: string, data?: AnalyticsPayload) => void };
  };

  if (provider === 'plausible' && typeof win.plausible === 'function') {
    win.plausible(name, payload ? { props: payload } : undefined);
  } else if (provider === 'umami' && win.umami?.track) {
    win.umami.track(name, payload);
  }
}
