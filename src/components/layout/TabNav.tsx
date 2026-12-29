import type React from 'react';
import { motion } from 'framer-motion';
import { TAB_ITEMS } from '@/lib/navigation';
import type { TabId } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface TabNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  motionEnabled: boolean;
}

export function TabNav({ activeTab, onSelectTab, motionEnabled }: TabNavProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = TAB_ITEMS.findIndex((t) => t.id === activeTab);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onSelectTab(TAB_ITEMS[(idx + 1) % TAB_ITEMS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onSelectTab(TAB_ITEMS[(idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length].id);
    } else if (e.key === 'Home') {
      e.preventDefault();
      onSelectTab(TAB_ITEMS[0].id);
    } else if (e.key === 'End') {
      e.preventDefault();
      onSelectTab(TAB_ITEMS[TAB_ITEMS.length - 1].id);
    }
  };

  return (
    <>
      {/* Desktop segmented pill bar */}
      <nav
        aria-label="Primary sections"
        className="hidden items-center gap-1 rounded-2xl border border-white/10 bg-black/30 p-1.5 backdrop-blur-md lg:inline-flex"
      >
        <div role="tablist" aria-orientation="horizontal" className="flex items-center gap-1" onKeyDown={handleKeyDown}>
          {TAB_ITEMS.map(({ id, label }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                id={`tab-${id}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`panel-${id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => onSelectTab(id)}
                className={cn(
                  'relative rounded-xl px-4 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
              >
                {active && (
                  <motion.span
                    layoutId={motionEnabled ? 'active-tab-pill' : undefined}
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="accent-gradient-bg absolute inset-0 rounded-xl"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile floating bottom dock */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-3 bottom-3 lg:hidden"
        style={{
          zIndex: 'var(--z-nav)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <div
          role="tablist"
          aria-orientation="horizontal"
          onKeyDown={handleKeyDown}
          className="glass-panel grid grid-cols-5 gap-1 rounded-2xl border-[var(--border-strong)] p-1.5"
        >
          {TAB_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`panel-${id}`}
                onClick={() => onSelectTab(id)}
                className={cn(
                  'relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-medium transition',
                  active
                    ? 'text-[var(--accent-primary)] bg-[var(--accent-glow)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
