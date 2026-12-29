import { Command, Palette, Sparkles, ZapOff } from 'lucide-react';
import type { ThemePreset } from '@/hooks/useTheme';

interface ControlBarProps {
  theme: ThemePreset;
  onToggleTheme: () => void;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  onOpenPalette: () => void;
}

export function ControlBar({
  theme,
  onToggleTheme,
  motionEnabled,
  onToggleMotion,
  onOpenPalette,
}: ControlBarProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch theme (current: ${theme === 'cyan' ? 'Polar Cyan' : 'Amber Forge'})`}
        title={theme === 'cyan' ? 'Switch to Amber Forge' : 'Switch to Polar Cyan'}
        className="flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
      >
        <Palette className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
        <span className="hidden sm:inline">
          {theme === 'cyan' ? 'Cyan' : 'Amber'}
        </span>
      </button>

      <button
        type="button"
        onClick={onToggleMotion}
        aria-pressed={motionEnabled}
        aria-label={motionEnabled ? 'Reduce 3D motion' : 'Enable 3D motion'}
        title={motionEnabled ? '3D Motion On (click to reduce)' : 'Reduced Motion (click to enable 3D)'}
        className="flex h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
      >
        {motionEnabled ? (
          <Sparkles className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
        ) : (
          <ZapOff className="h-3.5 w-3.5 text-[var(--text-muted)]" />
        )}
        <span className="hidden sm:inline">{motionEnabled ? '3D On' : 'Calm'}</span>
      </button>

      <button
        type="button"
        onClick={onOpenPalette}
        aria-label="Open command palette"
        title="Command Palette (Ctrl+K)"
        className="flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
      >
        <Command className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
        <kbd className="hidden font-mono text-[10px] text-[var(--text-muted)] sm:inline">Ctrl+K</kbd>
      </button>
    </div>
  );
}
