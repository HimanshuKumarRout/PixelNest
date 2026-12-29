import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { useClock } from '@/hooks/useClock';
import type { Profile } from '@/lib/schemas';
import { assetUrl, cn, copyToClipboard } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface SidebarCardProps {
  profile: Profile;
  onNotify: (text: string, tone?: 'success' | 'error') => void;
  onResumeClick?: () => void;
}

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  globe: Globe,
};

export function SidebarCard({ profile, onNotify, onResumeClick }: SidebarCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const localTime = useClock(profile.timezone);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(profile.email);
    if (ok) {
      setCopied(true);
      onNotify(
        profile.emailIsPlaceholder
          ? 'Copied placeholder email (update in src/data/profile.ts)'
          : 'Email copied to clipboard',
      );
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      onNotify('Could not copy automatically — select the email text', 'error');
    }
  };

  const statusColor =
    profile.availability.status === 'open'
      ? 'bg-emerald-400'
      : profile.availability.status === 'selective'
        ? 'bg-amber-400'
        : 'bg-rose-400';

  const contactBlock = (
    <div className="space-y-4 border-t border-white/10 pt-5">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--accent-primary)]">
          <Mail className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Email {profile.emailIsPlaceholder ? '· Sample' : ''}
          </p>
          <div className="mt-0.5 flex items-center gap-1.5">
            <a
              href={`mailto:${profile.email}`}
              className="truncate text-xs font-medium text-[var(--text-primary)] transition hover:text-[var(--accent-primary)]"
              title={profile.email}
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-[var(--text-muted)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)]"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--accent-primary)]">
          <MapPin className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Location
          </p>
          <p className="mt-0.5 text-xs font-medium text-[var(--text-primary)]">
            {profile.location}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--accent-primary)]">
          <Clock className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Local Time · IST
          </p>
          <p className="tabular-nums mt-0.5 text-xs font-medium text-[var(--text-primary)]">
            {localTime || 'UTC+05:30'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {profile.socials.map((s) => {
          const Icon = SOCIAL_ICON_MAP[s.platform];
          const isExternal = s.url.startsWith('https://');
          return (
            <a
              key={s.platform}
              href={s.url}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              aria-label={s.label}
              title={s.note ? `${s.label} (${s.note})` : s.label}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[var(--text-secondary)] transition hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent-primary)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
      </div>

      <a
        href={assetUrl(profile.resumeUrl)}
        download="Himanshu-Kumar-Rout-Resume.pdf"
        onClick={onResumeClick}
        className="accent-gradient-bg flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:brightness-110"
      >
        <Download className="h-4 w-4" />
        Download CV
      </a>
    </div>
  );

  return (
    <aside
      className="glass-panel relative overflow-hidden p-5 lg:sticky lg:top-6 lg:w-[280px] lg:shrink-0 lg:self-start lg:p-6"
      aria-label="Profile identity card"
    >
      {/* Top accent hairline */}
      <div
        className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-80"
        style={{ background: 'var(--accent-gradient)' }}
        aria-hidden="true"
      />

      <div className="flex items-center gap-4 lg:flex-col lg:text-center">
        {/* Monogram / Avatar Orb */}
        <div className="relative shrink-0">
          {profile.avatarUrl ? (
            <img
              src={assetUrl(profile.avatarUrl)}
              alt={profile.fullName}
              width={96}
              height={96}
              className="h-16 w-16 rounded-2xl border border-[var(--accent-border)] object-cover object-top lg:h-[100px] lg:w-[100px] lg:rounded-[24px]"
              style={{ boxShadow: '0 0 36px var(--accent-glow)' }}
            />
          ) : (
            <div
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-gradient-to-br from-[#19202e] to-[#0f1219] lg:h-[92px] lg:w-[92px] lg:rounded-[22px]"
              style={{ boxShadow: '0 0 36px var(--accent-glow)' }}
            >
              <span className="font-display accent-gradient-text text-xl font-bold tracking-tight lg:text-2xl">
                {profile.monogram}
              </span>
            </div>
          )}
          <span
            className={cn(
              'absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[#121218]',
              statusColor,
            )}
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 flex-1 lg:w-full">
          <p className="font-mono mb-1 hidden text-[10px] uppercase tracking-[0.2em] text-[var(--accent-primary)] lg:block">
            {profile.brandName}
          </p>
          <h2 className="text-base font-semibold leading-snug text-[var(--text-primary)] lg:text-xl">
            {profile.fullName}
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-2 lg:justify-center">
            <Badge tone="neutral" className="whitespace-nowrap">
              {profile.roleBadge}
            </Badge>
          </div>
          <p className="mt-2.5 hidden items-center justify-center gap-1.5 text-[11px] font-medium text-emerald-300 lg:flex">
            <span className={cn('h-1.5 w-1.5 rounded-full', statusColor)} aria-hidden="true" />
            {profile.availability.label}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="mobile-contact-drawer"
          className="flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] lg:hidden"
        >
          <span>Contacts</span>
          <ChevronDown
            className={cn('h-3.5 w-3.5 transition-transform duration-200', expanded && 'rotate-180')}
          />
        </button>
      </div>

      {/* Desktop always-visible block */}
      <div className="mt-5 hidden lg:block">{contactBlock}</div>

      {/* Mobile collapsible contact drawer */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id="mobile-contact-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden lg:hidden"
          >
            <div className="mt-5">{contactBlock}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
