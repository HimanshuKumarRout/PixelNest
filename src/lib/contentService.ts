import { posts, profile, projects, resumeData, services } from '@/data';
import type { PostItem, ProjectItem, ResumeData } from './schemas';

export const contentService = {
  getProfile: () => profile,
  getServices: () => services,
  getResume: (): ResumeData => ({
    ...resumeData,
    education: [...resumeData.education].sort((a, b) => b.startDate.localeCompare(a.startDate)),
    experience: [...resumeData.experience].sort((a, b) => b.startDate.localeCompare(a.startDate)),
  }),
  getProjects: (): ProjectItem[] =>
    [...projects].sort((a, b) => Number(b.featured) - Number(a.featured) || b.year - a.year),
  getProjectBySlug: (slug: string | null): ProjectItem | undefined =>
    slug ? projects.find((p) => p.slug === slug) : undefined,
  getPublishedPosts: (): PostItem[] =>
    posts
      .filter((p) => !p.draft)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
};
