import { describe, expect, it } from 'vitest';
import { PortfolioBundleSchema, rawPortfolioData } from '@/data';
import { contentService } from '@/lib/contentService';

describe('Portfolio data schemas', () => {
  it('validates every data file against Zod schemas', () => {
    const result = PortfolioBundleSchema.safeParse(rawPortfolioData);
    expect(result.success).toBe(true);
  });

  it('has unique slugs across projects and writing posts', () => {
    const projectSlugs = rawPortfolioData.projects.map((p) => p.slug);
    expect(new Set(projectSlugs).size).toBe(projectSlugs.length);

    const postSlugs = rawPortfolioData.posts.map((p) => p.slug);
    expect(new Set(postSlugs).size).toBe(postSlugs.length);
  });

  it('excludes draft posts from published listings', () => {
    const published = contentService.getPublishedPosts();
    expect(published.every((p) => !p.draft)).toBe(true);
  });

  it('retains fork attribution on CrowdShield', () => {
    const crowdShield = contentService.getProjectBySlug('crowdshield');
    expect(crowdShield).toBeDefined();
    expect(crowdShield?.isFork).toBe(true);
  });

  it('uses only valid https:// or mailto: links in profile socials', () => {
    for (const s of rawPortfolioData.profile.socials) {
      expect(s.url.startsWith('https://') || s.url.startsWith('mailto:')).toBe(true);
    }
  });
});
