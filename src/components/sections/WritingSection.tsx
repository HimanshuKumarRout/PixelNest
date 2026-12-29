import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  Github,
  Link2,
  Search,
} from 'lucide-react';
import type { ThemePreset } from '@/hooks/useTheme';
import type { PostCategory, PostItem } from '@/lib/schemas';
import { cn, copyToClipboard, formatIsoDate } from '@/lib/utils';
import { ArticleCover } from '@/components/ui/ArticleCover';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { SafeMarkdown } from '@/components/ui/SafeMarkdown';
import { TiltCard } from '@/components/ui/TiltCard';

const POST_FILTERS: Array<{ id: 'all' | PostCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'security', label: 'Security' },
  { id: 'ai-ml', label: 'AI / ML' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'python', label: 'Python' },
];

const CATEGORY_LABELS: Record<PostCategory, string> = {
  security: 'Security',
  'ai-ml': 'AI / ML',
  engineering: 'Engineering',
  python: 'Python',
  design: 'Design',
};

interface WritingSectionProps {
  posts: PostItem[];
  theme: ThemePreset;
  motionEnabled: boolean;
  openPostSlug: string | null;
  onSelectPost: (slug: string | null) => void;
}

export function WritingSection({
  posts,
  theme,
  motionEnabled,
  openPostSlug,
  onSelectPost,
}: WritingSectionProps) {
  const [filter, setFilter] = useState<'all' | PostCategory>('all');
  const [search, setSearch] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: posts.length };
    for (const p of posts) map[p.category] = (map[p.category] || 0) + 1;
    return map;
  }, [posts]);

  const visiblePosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      if (filter !== 'all' && p.category !== filter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, filter, search]);

  const featuredPost =
    filter === 'all' && !search.trim()
      ? visiblePosts.find((p) => p.featured) ?? visiblePosts[0] ?? null
      : null;

  const gridPosts = featuredPost
    ? visiblePosts.filter((p) => p.slug !== featuredPost.slug)
    : visiblePosts;

  const activeIndex = openPostSlug ? posts.findIndex((p) => p.slug === openPostSlug) : -1;
  const activePost = activeIndex >= 0 ? posts[activeIndex] : null;
  const prevPost = activeIndex > 0 ? posts[activeIndex - 1] : null;
  const nextPost = activeIndex >= 0 && activeIndex < posts.length - 1 ? posts[activeIndex + 1] : null;

  const handleCopyLink = async () => {
    if (!activePost) return;
    const url = `${window.location.origin}${window.location.pathname}#writing?post=${activePost.slug}`;
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1600);
    }
  };

  return (
    <div className="space-y-8">
      {/* Clean editorial header — zero internal file-path copy */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            04 // Engineering Journal
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Writing &amp; Case Studies
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Architecture deep dives, security notes, and engineering lessons drawn directly from
            building VaultScan, CyberGuard, computer vision pipelines, and full-stack systems.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles or tags…"
            aria-label="Search articles"
            className="w-full rounded-xl border border-white/10 bg-[#0d1016] py-2 pl-9 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills with live counts */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
        {POST_FILTERS.map((f) => {
          const active = filter === f.id;
          const count = counts[f.id] ?? 0;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={active}
              className={cn(
                'inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-medium transition',
                active
                  ? 'accent-gradient-bg border-transparent'
                  : 'border-white/10 bg-white/[0.03] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]',
              )}
            >
              <span>{f.label}</span>
              <span
                className={cn(
                  'tabular-nums rounded-md px-1.5 py-0.5 font-mono text-[10px]',
                  active
                    ? 'bg-black/20 text-[var(--accent-ink)]'
                    : 'bg-white/[0.06] text-[var(--text-muted)]',
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty state */}
      {visiblePosts.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            No articles match your current filter.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Featured Lead Story */}
          {featuredPost && (
            <TiltCard
              motionEnabled={motionEnabled}
              maxTiltDeg={3.5}
              onClick={() => onSelectPost(featuredPost.slug)}
              ariaLabel={`Read featured article: ${featuredPost.title}`}
              className="group p-4 sm:p-5"
            >
              <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <ArticleCover
                    category={featuredPost.category}
                    seed={featuredPost.coverSeed}
                    readMinutes={featuredPost.readMinutes}
                    theme={theme}
                    featured
                  />
                </div>
                <div className="flex flex-col justify-between space-y-4 lg:col-span-6 lg:pr-2">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
                      <Badge tone="accent">Featured</Badge>
                      <Badge tone="neutral">{CATEGORY_LABELS[featuredPost.category]}</Badge>
                      <span className="tabular-nums font-mono">
                        {formatIsoDate(featuredPost.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="h-3 w-3" />
                        {featuredPost.readMinutes} min
                      </span>
                    </div>
                    <h2 className="text-xl font-bold leading-snug tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-2xl">
                      {featuredPost.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {featuredPost.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)]">
                      Read deep dive
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          )}

          {/* Secondary Article Grid */}
          {gridPosts.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">
              {gridPosts.map((post) => (
                <TiltCard
                  key={post.slug}
                  motionEnabled={motionEnabled}
                  onClick={() => onSelectPost(post.slug)}
                  ariaLabel={`Read article: ${post.title}`}
                  className="group flex h-full flex-col p-4"
                >
                  <ArticleCover
                    category={post.category}
                    seed={post.coverSeed}
                    readMinutes={post.readMinutes}
                    theme={theme}
                  />
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
                    <Badge tone="accent">{CATEGORY_LABELS[post.category]}</Badge>
                    <span className="tabular-nums font-mono">{formatIsoDate(post.publishedAt)}</span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Clock className="h-3 w-3" />
                      {post.readMinutes}m
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] text-[var(--text-muted)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[var(--accent-primary)]">
                      <BookOpen className="h-3.5 w-3.5" />
                      Read
                    </span>
                  </div>
                </TiltCard>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Distraction-Free Editorial Reader Modal */}
      <Modal
        open={Boolean(activePost)}
        onClose={() => onSelectPost(null)}
        title={activePost?.title ?? ''}
        subtitle={
          activePost
            ? `${CATEGORY_LABELS[activePost.category]} · ${formatIsoDate(activePost.publishedAt)} · ${activePost.readMinutes} min read`
            : undefined
        }
      >
        {activePost && (
          <div className="space-y-6">
            <ArticleCover
              category={activePost.category}
              seed={activePost.coverSeed}
              readMinutes={activePost.readMinutes}
              theme={theme}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex flex-wrap gap-1.5">
                {activePost.tags.map((tag) => (
                  <Badge key={tag} tone="neutral">
                    #{tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                >
                  {copiedLink ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Link2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  )}
                  {copiedLink ? 'Link Copied' : 'Share'}
                </button>
                {activePost.repoUrl && (
                  <a
                    href={activePost.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-gradient-bg inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:brightness-110"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source Repo
                  </a>
                )}
              </div>
            </div>

            <SafeMarkdown content={activePost.contentMarkdown} />

            {/* Previous / Next navigation */}
            {(prevPost || nextPost) && (
              <div className="grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                {prevPost ? (
                  <button
                    type="button"
                    onClick={() => onSelectPost(prevPost.slug)}
                    className="glass-card flex flex-col items-start p-3.5 text-left transition hover:border-[var(--accent-border)]"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <ArrowLeft className="h-3 w-3" />
                      Previous
                    </span>
                    <span className="mt-1 line-clamp-1 text-xs font-semibold text-[var(--text-primary)]">
                      {prevPost.title}
                    </span>
                  </button>
                ) : (
                  <div />
                )}
                {nextPost && (
                  <button
                    type="button"
                    onClick={() => onSelectPost(nextPost.slug)}
                    className="glass-card flex flex-col items-end p-3.5 text-right transition hover:border-[var(--accent-border)]"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Next
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    <span className="mt-1 line-clamp-1 text-xs font-semibold text-[var(--text-primary)]">
                      {nextPost.title}
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
