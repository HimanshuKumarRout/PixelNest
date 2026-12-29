import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Copy,
  Download,
  FolderGit2,
  Palette,
  Search,
  Sparkles,
} from 'lucide-react';
import { TAB_ITEMS } from '@/lib/navigation';
import type { PostItem, Profile, ProjectItem } from '@/lib/schemas';
import { assetUrl, cn, type TabId } from '@/lib/utils';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: typeof ArrowRight;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  profile: Profile;
  projects: ProjectItem[];
  posts: PostItem[];
  onNavigate: (tab: TabId, opts?: { item?: string | null; post?: string | null }) => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
  onToggleMotion: () => void;
}

function PaletteContent({
  onClose,
  profile,
  projects,
  posts,
  onNavigate,
  onCopyEmail,
  onToggleTheme,
  onToggleMotion,
}: Omit<CommandPaletteProps, 'open'>) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = TAB_ITEMS.map((t) => ({
      id: `nav-${t.id}`,
      group: 'Navigation',
      label: `Go to ${t.label}`,
      icon: ArrowRight,
      action: () => onNavigate(t.id),
    }));

    const quickActions: CommandItem[] = [
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy email address',
        hint: profile.email,
        icon: Copy,
        action: onCopyEmail,
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: 'Toggle color theme (Polar Cyan / Amber Forge)',
        icon: Palette,
        action: onToggleTheme,
      },
      {
        id: 'act-motion',
        group: 'Actions',
        label: 'Toggle 3D motion / reduced mode',
        icon: Sparkles,
        action: onToggleMotion,
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download resume PDF',
        icon: Download,
        action: () => {
          const a = document.createElement('a');
          a.href = assetUrl(profile.resumeUrl);
          a.download = 'Himanshu-Kumar-Rout-Resume.pdf';
          a.click();
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Projects',
      label: p.title,
      hint: p.category,
      icon: FolderGit2,
      action: () => onNavigate('projects', { item: p.slug }),
    }));

    const postItems: CommandItem[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      group: 'Writing',
      label: post.title,
      hint: `${post.readMinutes} min`,
      icon: BookOpen,
      action: () => onNavigate('writing', { post: post.slug }),
    }));

    return [...navItems, ...quickActions, ...projectItems, ...postItems];
  }, [profile, projects, posts, onNavigate, onCopyEmail, onToggleTheme, onToggleMotion]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.hint && i.hint.toLowerCase().includes(q)),
    );
  }, [items, query]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(raf);
  }, []);

  const runItem = (item?: CommandItem) => {
    if (!item) return;
    onClose();
    item.action();
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      initial={{ opacity: 0, scale: 0.96, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -6 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel relative w-full max-w-xl overflow-hidden border-[var(--border-strong)]"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          onClose();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setActiveIndex((prev) =>
            filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
          );
        } else if (e.key === 'Enter') {
          e.preventDefault();
          runItem(filtered[activeIndex]);
        }
      }}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
        <Search className="h-4 w-4 text-[var(--accent-primary)]" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          placeholder="Jump to a section, project, note, or action…"
          className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
          ESC
        </kbd>
      </div>
      <div className="max-h-[55vh] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
            No matches for “{query}”.
          </p>
        ) : (
          filtered.map((item, idx) => {
            const Icon = item.icon;
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => runItem(item)}
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition',
                  active
                    ? 'bg-[var(--accent-glow)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-white/[0.04]',
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {item.hint || item.group}
                </span>
              </button>
            );
          })
        )}
      </div>
    </motion.div>
  );
}

export function CommandPalette({ open, onClose, ...rest }: CommandPaletteProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 flex items-start justify-center px-4 pt-[12vh]"
          style={{ zIndex: 'var(--z-palette)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <PaletteContent onClose={onClose} {...rest} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
