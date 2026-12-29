import { useEffect, useState } from 'react';

function formatLocalTime(timezone: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: timezone,
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  }
}

export function useClock(timezone: string): string {
  const [label, setLabel] = useState<string>(() =>
    typeof window === 'undefined' ? '' : formatLocalTime(timezone),
  );

  useEffect(() => {
    const id = window.setInterval(() => setLabel(formatLocalTime(timezone)), 30_000);
    return () => window.clearInterval(id);
  }, [timezone]);

  return label;
}
