import type { ServiceItem } from '@/lib/schemas';

export const services: ServiceItem[] = [
  {
    id: 'cybersecurity-soc',
    title: 'Cybersecurity & SOC Analysis',
    summary:
      'Exploring network reconnaissance, port exposure checks, password hygiene, and structured defensive monitoring workflows.',
    icon: 'shield',
    span: 'wide',
    tags: ['Network Recon', 'SOC Fundamentals', 'Security Audits'],
  },
  {
    id: 'python-automation',
    title: 'Python Security & CLI Tools',
    summary:
      'Writing focused Python scripts and socket utilities that automate validation, scanning, and academic record management.',
    icon: 'terminal',
    span: 'normal',
    tags: ['Python', 'Sockets', 'Automation'],
  },
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Engineering',
    summary:
      'Designing responsive web apps across React, Next.js, Node.js, NestJS, Django, and SQL-backed workflows.',
    icon: 'layers',
    span: 'normal',
    tags: ['React', 'Next.js', 'Django'],
  },
  {
    id: 'interactive-ui',
    title: 'Interactive Interfaces & 3D Web',
    summary:
      'Pairing clean accessibility, disciplined typography, and lightweight WebGL motion so technical tools feel sharp and fast.',
    icon: 'sparkles',
    span: 'wide',
    tags: ['TailwindCSS', 'Three.js', 'Accessibility'],
  },
];
