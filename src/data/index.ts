import { z } from 'zod';
import {
  PostItemSchema,
  ProfileSchema,
  ProjectItemSchema,
  ResumeDataSchema,
  ServiceItemSchema,
} from '@/lib/schemas';
import { profile } from './profile';
import { projects } from './projects';
import { resumeData } from './resume';
import { services } from './services';
import { posts } from './writing';

export const PortfolioBundleSchema = z.object({
  profile: ProfileSchema,
  services: z.array(ServiceItemSchema),
  resume: ResumeDataSchema,
  projects: z.array(ProjectItemSchema),
  posts: z.array(PostItemSchema),
});

export const rawPortfolioData = {
  profile,
  services,
  resume: resumeData,
  projects,
  posts,
};

if (import.meta.env.DEV) {
  PortfolioBundleSchema.parse(rawPortfolioData);
}

export { profile, services, resumeData, projects, posts };
