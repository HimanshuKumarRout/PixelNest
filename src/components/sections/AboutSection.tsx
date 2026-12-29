import {
  ArrowUpRight,
  Code2,
  Cpu,
  Download,
  Globe,
  Layers,
  Lock,
  Shield,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { Profile, ServiceItem } from '@/lib/schemas';
import { assetUrl, cn, type TabId } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { TiltCard } from '@/components/ui/TiltCard';

const ICON_MAP = {
  shield: Shield,
  terminal: Terminal,
  layers: Layers,
  code: Code2,
  cpu: Cpu,
  globe: Globe,
  lock: Lock,
  sparkles: Sparkles,
};

interface AboutSectionProps {
  profile: Profile;
  services: ServiceItem[];
  motionEnabled: boolean;
  onNavigate: (tab: TabId) => void;
  onResumeClick?: () => void;
}

export function AboutSection({
  profile,
  services,
  motionEnabled,
  onNavigate,
  onResumeClick,
}: AboutSectionProps) {
  return (
    <div className="space-y-6">
      {/* Asymmetric Open Hero Stage — lets the live 3D PrismCore shine directly with zero opaque slab */}
      <div className="relative flex flex-col justify-between gap-6 rounded-[20px] border border-white/[0.08] bg-gradient-to-r from-[#0c0e14]/78 via-[#0c0e14]/38 to-transparent p-6 sm:p-8 lg:min-h-[340px] lg:flex-row lg:items-center lg:p-10">
        <div className="max-w-xl space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            {profile.eyebrow}
          </p>
          <h1 className="text-[clamp(2.15rem,4.6vw,3.45rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
            {profile.headline.split(' ').slice(0, 3).join(' ')}{' '}
            <span className="accent-gradient-text">
              {profile.headline.split(' ').slice(3).join(' ')}
            </span>
          </h1>
          <p className="max-w-lg text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            {profile.subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="accent-gradient-bg inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition hover:brightness-110"
            >
              Explore Work
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={assetUrl(profile.resumeUrl)}
              download="Himanshu-Kumar-Rout-Resume.pdf"
              onClick={onResumeClick}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] hover:bg-white/[0.08]"
            >
              <Download className="h-4 w-4 text-[var(--accent-primary)]" />
              Download CV
            </a>
          </div>
        </div>

        {/* Breathing spacer over the desktop 3D PrismCore focal stage */}
        <div className="hidden h-56 w-56 shrink-0 lg:block xl:h-64 xl:w-64" aria-hidden="true" />
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="glass-card p-4">
            <p className="tabular-nums font-display accent-gradient-text text-2xl font-bold tracking-tight">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium text-[var(--text-primary)]">{stat.label}</p>
            {stat.hint && (
              <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{stat.hint}</p>
            )}
          </div>
        ))}
      </div>

      {/* Rest of About inside crisp glass panel */}
      <div className="glass-panel space-y-10 p-5 sm:p-7 lg:p-9">
      {/* Bio */}
      <section aria-labelledby="bio-heading" className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="h-5 w-1 rounded-full" style={{ background: 'var(--accent-gradient)' }} />
          <h2 id="bio-heading" className="text-xl font-semibold text-[var(--text-primary)]">
            About Me
          </h2>
        </div>
        <div className="space-y-3 text-[15px] leading-[1.72] text-[var(--text-secondary)]">
          {profile.bio.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* Core Capabilities — Asymmetric Bento Grid */}
      <section aria-labelledby="capabilities-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-5 w-1 rounded-full" style={{ background: 'var(--accent-gradient)' }} />
            <h2 id="capabilities-heading" className="text-xl font-semibold text-[var(--text-primary)]">
              Core Capabilities
            </h2>
          </div>
          <span className="font-mono hidden text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] sm:inline">
            Security × Engineering
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <TiltCard
                key={service.id}
                motionEnabled={motionEnabled}
                className={cn(
                  'p-5 sm:p-6',
                  service.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1',
                )}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-glow)] text-[var(--accent-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[var(--text-primary)]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <Badge key={tag} tone="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* Core Stack & Tools Cloud */}
      <section aria-labelledby="stack-heading" className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="h-5 w-1 rounded-full" style={{ background: 'var(--accent-gradient)' }} />
          <h2 id="stack-heading" className="text-xl font-semibold text-[var(--text-primary)]">
            Tech Stack & Tools
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {profile.stackCloud.map((item) => (
            <span
              key={item}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:bg-[var(--accent-glow)] hover:text-[var(--text-primary)]"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      </div>
    </div>
  );
}
