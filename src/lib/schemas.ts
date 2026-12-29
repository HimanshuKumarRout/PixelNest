import { z } from 'zod';

const safeExternalUrl = z
  .string()
  .refine(
    (val) => val.startsWith('https://') || val.startsWith('mailto:'),
    'External links must start with https:// or mailto:',
  );

const slugSchema = z
  .string()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens only');

const yearMonthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Expected YYYY-MM format');
const isoDateSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, 'Expected YYYY-MM-DD format');

const LucideIconKeySchema = z.enum([
  'shield',
  'terminal',
  'layers',
  'code',
  'cpu',
  'globe',
  'lock',
  'sparkles',
]);

export type LucideIconKey = z.infer<typeof LucideIconKeySchema>;

const ProjectCategorySchema = z.enum([
  'cybersecurity',
  'ai-ml',
  'full-stack',
  'web-ui',
]);
export type ProjectCategory = z.infer<typeof ProjectCategorySchema>;

const PostCategorySchema = z.enum([
  'security',
  'ai-ml',
  'python',
  'engineering',
  'design',
]);
export type PostCategory = z.infer<typeof PostCategorySchema>;

export const ProfileSchema = z.object({
  isSample: z.boolean(),
  fullName: z.string().min(2).max(80),
  brandName: z.string().min(2).max(40),
  monogram: z.string().min(1).max(3),
  roleBadge: z.string().min(2).max(60),
  eyebrow: z.string().min(2).max(60),
  headline: z.string().min(4).max(80),
  subheadline: z.string().min(10).max(240),
  availability: z.object({
    status: z.enum(['open', 'selective', 'busy']),
    label: z.string().min(2).max(40),
  }),
  avatarUrl: z.string().nullable(),
  resumeUrl: z.string().min(1),
  email: z.string().email(),
  emailIsPlaceholder: z.boolean(),
  location: z.string().min(2).max(60),
  timezone: z.string().min(3).max(60),
  githubUsername: z.string().min(1).max(40),
  socials: z.array(
    z.object({
      platform: z.enum(['github', 'linkedin', 'email', 'globe']),
      label: z.string().min(1).max(40),
      url: safeExternalUrl,
      note: z.string().optional(),
    }),
  ),
  stats: z.array(
    z.object({
      value: z.string().min(1).max(16),
      label: z.string().min(1).max(36),
      hint: z.string().optional(),
    }),
  ),
  bio: z.array(z.string().min(10)),
  stackCloud: z.array(z.string().min(1).max(32)),
});
export type Profile = z.infer<typeof ProfileSchema>;

export const ServiceItemSchema = z.object({
  id: slugSchema,
  title: z.string().min(2).max(48),
  summary: z.string().min(10).max(200),
  icon: LucideIconKeySchema,
  span: z.enum(['normal', 'wide']).default('normal'),
  tags: z.array(z.string().min(1).max(24)),
});
export type ServiceItem = z.infer<typeof ServiceItemSchema>;

const TimelineItemSchema = z.object({
  id: slugSchema,
  organization: z.string().min(2).max(100),
  title: z.string().min(2).max(100),
  location: z.string().max(60).optional(),
  startDate: yearMonthSchema,
  endDate: yearMonthSchema.nullable(),
  highlights: z.array(z.string().min(6)).min(1),
  tags: z.array(z.string().min(1)).optional(),
  isSample: z.boolean(),
});
export type TimelineItem = z.infer<typeof TimelineItemSchema>;

const SkillGroupSchema = z.object({
  category: z.string().min(2).max(40),
  items: z.array(
    z.object({
      name: z.string().min(1).max(36),
      level: z.number().int().min(0).max(100),
      note: z.string().max(40).optional(),
    }),
  ),
});
export type SkillGroup = z.infer<typeof SkillGroupSchema>;

const CertificationItemSchema = z.object({
  id: slugSchema,
  title: z.string().min(2).max(120),
  issuer: z.string().min(2).max(100),
  date: z.string().min(4).max(24),
});
export type CertificationItem = z.infer<typeof CertificationItemSchema>;

export const ResumeDataSchema = z.object({
  phone: z.string().max(24).optional(),
  summary: z.string().min(10).optional(),
  experience: z.array(TimelineItemSchema),
  education: z.array(TimelineItemSchema),
  certifications: z.array(CertificationItemSchema).default([]),
  skills: z.array(SkillGroupSchema),
  additional: z
    .object({
      languages: z.array(z.string().min(1)),
      coreConcepts: z.array(z.string().min(1)),
      interests: z.array(z.string().min(1)),
    })
    .optional(),
});
export type ResumeData = z.infer<typeof ResumeDataSchema>;

export const ProjectItemSchema = z.object({
  slug: slugSchema,
  title: z.string().min(2).max(64),
  tagline: z.string().min(8).max(120),
  category: ProjectCategorySchema,
  featured: z.boolean(),
  year: z.number().int().min(2018).max(2035),
  status: z.enum(['shipped', 'wip', 'archived']),
  isFork: z.boolean().default(false),
  coverImage: z.string().nullable(),
  coverSeed: z.number().int().min(1).max(999),
  techStack: z.array(z.string().min(1)).min(1),
  summary: z.string().min(16),
  problem: z.string().min(12),
  architecture: z.array(z.string().min(6)).min(1),
  outcomes: z.array(z.string().min(6)).optional(),
  links: z.object({
    live: safeExternalUrl.optional(),
    repo: safeExternalUrl.optional(),
    docs: safeExternalUrl.optional(),
  }),
  isSample: z.boolean(),
});
export type ProjectItem = z.infer<typeof ProjectItemSchema>;

export const PostItemSchema = z.object({
  slug: slugSchema,
  title: z.string().min(4).max(100),
  category: PostCategorySchema,
  publishedAt: isoDateSchema,
  readMinutes: z.number().int().min(1).max(60),
  excerpt: z.string().min(12).max(180),
  coverImage: z.string().nullable(),
  coverSeed: z.number().int().min(1).max(999),
  contentMarkdown: z.string().min(24),
  tags: z.array(z.string().min(1)).min(1),
  featured: z.boolean().default(false),
  repoUrl: safeExternalUrl.optional(),
  draft: z.boolean(),
  isSample: z.boolean(),
});
export type PostItem = z.infer<typeof PostItemSchema>;

export const ContactFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter at least 2 characters.').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  subject: z.string().trim().max(120).optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Message should be at least 10 characters.')
    .max(3000, 'Message must be under 3000 characters.'),
  website: z.string().optional(),
});
export type ContactFormInput = z.infer<typeof ContactFormSchema>;
