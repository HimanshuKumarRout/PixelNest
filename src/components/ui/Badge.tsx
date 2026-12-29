import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide',
        tone === 'neutral' &&
          'border-white/10 bg-white/[0.04] text-[var(--text-secondary)]',
        tone === 'accent' &&
          'border-[var(--accent-border)] bg-[var(--accent-glow)] text-[var(--accent-primary)]',
        tone === 'success' &&
          'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
        tone === 'warning' &&
          'border-amber-400/30 bg-amber-400/10 text-amber-300',
        className,
      )}
    >
      {children}
    </span>
  );
}
