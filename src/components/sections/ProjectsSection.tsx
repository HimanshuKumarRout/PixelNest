import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, GitFork, Github } from 'lucide-react';
import type { ThemePreset } from '@/hooks/useTheme';
import type { ProjectCategory, ProjectItem } from '@/lib/schemas';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { ProjectCover } from '@/components/ui/ProjectCover';
import { TiltCard } from '@/components/ui/TiltCard';

const FILTERS: Array<{ id: 'all' | ProjectCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'ai-ml', label: 'AI / ML' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'web-ui', label: 'Web / UI' },
];

const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  cybersecurity: 'Cybersecurity',
  'ai-ml': 'AI / ML',
  'full-stack': 'Full-Stack',
  'web-ui': 'Web / UI',
};

interface ProjectsSectionProps {
  projects: ProjectItem[];
  theme: ThemePreset;
  motionEnabled: boolean;
  openProjectSlug: string | null;
  onSelectProject: (slug: string | null) => void;
}

export function ProjectsSection({
  projects,
  theme,
  motionEnabled,
  openProjectSlug,
  onSelectProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: projects.length };
    for (const p of projects) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [projects]);

  const visibleProjects = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter],
  );

  const activeProject = useMemo(
    () => (openProjectSlug ? projects.find((p) => p.slug === openProjectSlug) ?? null : null),
    [projects, openProjectSlug],
  );

  return (
    <div className="space-y-8">
      <div className="border-b border-white/10 pb-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          03 // Selected Work
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Projects & Repositories
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          16 curated repositories synced from{' '}
          <a
            href="https://github.com/HimanshuKumarRout"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent-primary)] underline decoration-[var(--accent-border)] underline-offset-4 hover:decoration-[var(--accent-primary)]"
          >
            github.com/HimanshuKumarRout
          </a>
          . Click any card to view its problem statement, architecture, and source link.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          const count = counts[f.id] ?? 0;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={active}
              className={cn(
                'inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition',
                active
                  ? 'accent-gradient-bg border-transparent'
                  : 'border-white/10 bg-white/[0.03] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]',
              )}
            >
              <span>{f.label}</span>
              <span
                className={cn(
                  'tabular-nums rounded-md px-1.5 py-0.5 font-mono text-[10px]',
                  active ? 'bg-black/20 text-[var(--accent-ink)]' : 'bg-white/[0.06] text-[var(--text-muted)]',
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      {visibleProjects.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <p className="text-sm text-[var(--text-secondary)]">No projects in this category yet.</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <motion.div
              key={project.slug}
              layout={motionEnabled}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard
                motionEnabled={motionEnabled}
                onClick={() => onSelectProject(project.slug)}
                ariaLabel={`Open case study for ${project.title}`}
                className="group h-full p-4"
              >
                <ProjectCover
                  seed={project.coverSeed}
                  title={project.title}
                  label={project.isFork ? `${CATEGORY_LABEL[project.category]} · Fork` : CATEGORY_LABEL[project.category]}
                  theme={theme}
                  coverImage={project.coverImage}
                />

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {project.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <Badge tone="accent">{CATEGORY_LABEL[project.category]}</Badge>
                      <Badge tone="neutral" className="tabular-nums font-mono">
                        {project.year}
                      </Badge>
                      {project.isFork && (
                        <Badge tone="warning">
                          <GitFork className="h-3 w-3" />
                          Fork
                        </Badge>
                      )}
                    </div>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[var(--text-secondary)] transition group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent-primary)]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      )}

      {/* Case Study Modal */}
      <Modal
        open={Boolean(activeProject)}
        onClose={() => onSelectProject(null)}
        title={activeProject?.title ?? ''}
        subtitle={
          activeProject
            ? `${CATEGORY_LABEL[activeProject.category]} · ${activeProject.year}${activeProject.isFork ? ' · Forked Repo' : ''}`
            : undefined
        }
      >
        {activeProject && (
          <div className="space-y-6">
            <ProjectCover
              seed={activeProject.coverSeed}
              title={activeProject.title}
              label={CATEGORY_LABEL[activeProject.category]}
              theme={theme}
              coverImage={activeProject.coverImage}
            />

            <div className="flex flex-wrap gap-2">
              {activeProject.isFork && (
                <Badge tone="warning">
                  <GitFork className="h-3 w-3" />
                  Forked Collaborative Repository
                </Badge>
              )}
              {activeProject.status === 'archived' && <Badge tone="neutral">Archived Edition</Badge>}
              {activeProject.techStack.map((tech) => (
                <Badge key={tech} tone="neutral">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              <div>
                <h3 className="mb-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                  Overview
                </h3>
                <p>{activeProject.summary}</p>
              </div>
              <div>
                <h3 className="mb-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                  Problem
                </h3>
                <p>{activeProject.problem}</p>
              </div>
              <div>
                <h3 className="mb-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                  Technical Approach
                </h3>
                <ul className="list-disc space-y-1.5 pl-5">
                  {activeProject.architecture.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
              {activeProject.links.repo && (
                <a
                  href={activeProject.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="accent-gradient-bg inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:brightness-110"
                >
                  <Github className="h-4 w-4" />
                  View Source on GitHub
                </a>
              )}
              {activeProject.links.live && (
                <a
                  href={activeProject.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
                >
                  <ExternalLink className="h-4 w-4 text-[var(--accent-primary)]" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
