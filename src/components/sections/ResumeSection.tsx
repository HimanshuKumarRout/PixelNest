import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Compass,
  Download,
  FolderGit2,
  GitFork,
  Github,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import type { Profile, ProjectItem, ResumeData, TimelineItem } from '@/lib/schemas';
import { assetUrl, formatYearMonth } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface ResumeSectionProps {
  profile: Profile;
  resume: ResumeData;
  projects: ProjectItem[];
  motionEnabled: boolean;
  onSelectProject?: (slug: string) => void;
  onResumeClick?: () => void;
}

function TimelineBlock({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative space-y-6 border-l border-white/10 pl-6">
      {items.map((item) => (
        <li key={item.id} className="relative">
          <span
            className="absolute -left-[30px] top-1.5 h-3 w-3 rounded-full border-2 border-[#121218]"
            style={{
              background: 'var(--accent-primary)',
              boxShadow: '0 0 12px var(--accent-glow)',
            }}
            aria-hidden="true"
          />
          <div className="glass-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                  {item.organization}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Badge tone="accent" className="tabular-nums font-mono">
                  {formatYearMonth(item.startDate)} — {formatYearMonth(item.endDate)}
                </Badge>
              </div>
            </div>
            <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.highlights.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
            {item.tags && item.tags.length > 0 && (
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Badge key={tag} tone="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ResumeSection({
  profile,
  resume,
  projects,
  motionEnabled,
  onSelectProject,
  onResumeClick,
}: ResumeSectionProps) {
  const resumeProjects = projects.filter(
    (p) => !p.isFork && p.status !== 'archived' && p.category !== 'web-ui',
  );

  return (
    <div className="space-y-10">
      {/* CV Header + Contact Row */}
      <div className="space-y-4 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              02 // Curriculum Vitae
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
              {profile.fullName}
            </h1>
          </div>
          <a
            href={assetUrl(profile.resumeUrl)}
            download="Himanshu-Kumar-Rout-Resume.pdf"
            onClick={onResumeClick}
            className="accent-gradient-bg inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:brightness-110"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            {profile.location}
          </span>
          {resume.phone && (
            <a
              href={`tel:${resume.phone.replace(/\s+/g, '')}`}
              className="tabular-nums inline-flex items-center gap-1.5 transition hover:text-[var(--accent-primary)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              {resume.phone}
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent-primary)]"
          >
            <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            {profile.email}
          </a>
          <a
            href={`https://github.com/${profile.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[var(--accent-primary)]"
          >
            <Github className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            github.com/{profile.githubUsername}
          </a>
        </div>

        {resume.summary && (
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {resume.summary}
          </p>
        )}
      </div>

      {/* Education */}
      <section aria-labelledby="education-heading" className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-glow)] text-[var(--accent-primary)]">
            <GraduationCap className="h-4 w-4" />
          </span>
          <h2 id="education-heading" className="text-xl font-semibold text-[var(--text-primary)]">
            Education
          </h2>
        </div>
        <TimelineBlock items={resume.education} />
      </section>

      {/* Training & Industrial Experience */}
      <section aria-labelledby="experience-heading" className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-glow)] text-[var(--accent-primary)]">
            <Briefcase className="h-4 w-4" />
          </span>
          <h2 id="experience-heading" className="text-xl font-semibold text-[var(--text-primary)]">
            Training &amp; Industrial Experience
          </h2>
        </div>
        <TimelineBlock items={resume.experience} />
      </section>

      {/* Certifications */}
      {resume.certifications.length > 0 && (
        <section aria-labelledby="certifications-heading" className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-glow)] text-[var(--accent-primary)]">
              <Award className="h-4 w-4" />
            </span>
            <h2
              id="certifications-heading"
              className="text-xl font-semibold text-[var(--text-primary)]"
            >
              Certifications
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {resume.certifications.map((cert) => (
              <div key={cert.id} className="glass-card flex flex-col justify-between p-4">
                <div>
                  <Badge tone="accent" className="tabular-nums font-mono">
                    {cert.date}
                  </Badge>
                  <h3 className="mt-3 text-sm font-semibold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Selected Projects Summary on Resume */}
      <section aria-labelledby="resume-projects-heading" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-glow)] text-[var(--accent-primary)]">
              <FolderGit2 className="h-4 w-4" />
            </span>
            <h2
              id="resume-projects-heading"
              className="text-xl font-semibold text-[var(--text-primary)]"
            >
              Key Technical Projects ({resumeProjects.length})
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Synced from GitHub
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {resumeProjects.map((project) => (
            <div key={project.slug} className="glass-card flex flex-col justify-between p-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject?.(project.slug)}
                    className="text-left text-sm font-semibold text-[var(--text-primary)] transition hover:text-[var(--accent-primary)]"
                  >
                    {project.title}
                  </button>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {project.featured && <Badge tone="accent">Flagship</Badge>}
                    {project.isFork && (
                      <Badge tone="warning">
                        <GitFork className="h-3 w-3" />
                        Fork
                      </Badge>
                    )}
                    {project.links.repo && (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} on GitHub`}
                        className="rounded-md p-1 text-[var(--text-muted)] transition hover:text-[var(--accent-primary)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.tagline}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Matrix */}
      <section aria-labelledby="skills-heading" className="space-y-5">
        <div className="flex items-center gap-3">
          <span className="h-5 w-1 rounded-full" style={{ background: 'var(--accent-gradient)' }} />
          <h2 id="skills-heading" className="text-xl font-semibold text-[var(--text-primary)]">
            Skills Snapshot
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {resume.skills.map((group) => (
            <div key={group.category} className="glass-card space-y-4 p-5">
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                {group.category}
              </h3>
              <div className="space-y-3.5">
                {group.items.map((skill, idx) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-[var(--text-primary)]">
                        {skill.name}
                        {skill.note && (
                          <span className="ml-2 font-mono text-[10px] text-[var(--text-muted)]">
                            {skill.note}
                          </span>
                        )}
                      </span>
                      <span className="tabular-nums font-mono text-[var(--text-muted)]">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        className="h-full origin-left rounded-full"
                        style={{ background: 'var(--accent-gradient)' }}
                        initial={motionEnabled ? { scaleX: 0 } : { scaleX: skill.level / 100 }}
                        whileInView={{ scaleX: skill.level / 100 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: motionEnabled ? 0.65 : 0,
                          delay: motionEnabled ? idx * 0.05 : 0,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Information (Core Concepts, Languages, Interests) */}
      {resume.additional && (
        <section aria-labelledby="additional-heading" className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-5 w-1 rounded-full" style={{ background: 'var(--accent-gradient)' }} />
            <h2
              id="additional-heading"
              className="text-xl font-semibold text-[var(--text-primary)]"
            >
              Additional Information
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="glass-card space-y-3 p-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                <Languages className="h-3.5 w-3.5" />
                Languages
              </p>
              <div className="flex flex-wrap gap-1.5">
                {resume.additional.languages.map((lang) => (
                  <Badge key={lang} tone="neutral">
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="glass-card space-y-3 p-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                <FolderGit2 className="h-3.5 w-3.5" />
                Core Concepts
              </p>
              <div className="flex flex-wrap gap-1.5">
                {resume.additional.coreConcepts.map((concept) => (
                  <Badge key={concept} tone="neutral">
                    {concept}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="glass-card space-y-3 p-4">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                <Compass className="h-3.5 w-3.5" />
                Interests
              </p>
              <div className="flex flex-wrap gap-1.5">
                {resume.additional.interests.map((hobby) => (
                  <Badge key={hobby} tone="neutral">
                    {hobby}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
