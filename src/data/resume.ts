import type { ResumeData } from '@/lib/schemas';

/**
 * Verified CV data sourced from Himanshu Kumar Rout's uploaded resume PDF
 * and public GitHub (@HimanshuKumarRout).
 */
export const resumeData: ResumeData = {
  phone: '+91 8260861785',
  summary:
    'Computer Science Engineering undergraduate and aspiring Python Developer with hands-on experience building Python applications, REST APIs, database-driven systems, and real-time software projects. Experienced with Python, FastAPI, MySQL, MongoDB, JavaScript, Git, and web technologies, with a growing focus on backend engineering, system design, networking, and cybersecurity.',
  education: [
    {
      id: 'btech-cse-abit',
      organization: 'Ajay Binay Institute of Technology, Cuttack',
      title: 'B.Tech, Computer Science Engineering',
      location: 'Cuttack, Odisha',
      startDate: '2024-08',
      endDate: '2028-06',
      highlights: [
        'CGPA: 8.6 / 10.',
        'Core focus on Data Structures, Object-Oriented Programming, Database Management, Networking, and Cybersecurity.',
        'Maintains 22 public GitHub repositories spanning security platforms, deep learning, full-stack systems, and C++ DSA practice (LEET-CODE).',
      ],
      tags: ['CGPA 8.6/10', '2024 – 2028', 'Cybersecurity', 'Backend'],
      isSample: false,
    },
  ],
  experience: [
    {
      id: 'cttc-cybersecurity-training',
      organization:
        'Central Tool Room & Training Centre (CTTC), Bhubaneswar · Govt. of India (MSME)',
      title: 'Industrial Training — Cyber Security',
      location: 'Bhubaneswar, Odisha',
      startDate: '2026-06',
      endDate: '2026-07',
      highlights: [
        'Completed industrial training in Cyber Security (16 Jun 2026 – 15 Jul 2026), gaining practical exposure to cybersecurity concepts and engineering software practices.',
        'Conducted at Central Tool Room & Training Centre, Bhubaneswar, Government of India, Ministry of Micro, Small & Medium Enterprises.',
      ],
      tags: ['Cyber Security', 'Industrial Training', 'MSME'],
      isSample: false,
    },
    {
      id: 'open-source-independent',
      organization: 'Independent Engineering · GitHub (@HimanshuKumarRout)',
      title: 'Security, AI & Full-Stack Builder',
      location: 'Remote',
      startDate: '2025-08',
      endDate: null,
      highlights: [
        'Architected VaultScan — a quarantine-first zero-trust file inspection & sharing platform with AES-256-GCM encryption, ClamAV, YARA-X, air-gapped Celery scan workers, Next.js 15, FastAPI, PostgreSQL, Redis, and MCP v2 tooling.',
        'Built CyberGuard — a 7-stage cyber threat detection & XAI response platform for phishing, URL spoofing, impersonation, QR threats, and suspicious login behavior with MITRE ATT&CK mapping and Supabase PostgreSQL.',
        'Developed AI vision apps: BioShield AI (PyTorch LeafCNN, Torchvision, OpenCV, Flask, React, PDF reports) and Cattle-Breed-Detection (34 indigenous breeds, FastAPI, React, Docker).',
        'Contributed to CrowdShield (AI-powered crowd safety & early-warning platform — Aug 2026) and shipped EduAnalytics (Django 5 + Supabase + Chart.js), MERN Attendance Management System, and Python security tools.',
      ],
      tags: ['VaultScan', 'CyberGuard', 'BioShield AI', 'CrowdShield'],
      isSample: false,
    },
  ],
  certifications: [
    {
      id: 'michigan-python',
      title: 'Python Certification',
      issuer: 'University of Michigan',
      date: 'Mar 2026',
    },
    {
      id: 'duke-ml-projects',
      title: 'Managing Machine Learning Projects',
      issuer: 'Duke University',
      date: 'Mar 2026',
    },
    {
      id: 'ibm-cybersecurity',
      title: 'Introduction to Cybersecurity Essentials',
      issuer: 'IBM',
      date: '2025',
    },
  ],
  skills: [
    {
      category: 'Cybersecurity & Analysis',
      items: [
        { name: 'Zero-Trust / File Inspection', level: 84, note: 'VaultScan' },
        { name: 'ClamAV / YARA-X / CDR', level: 78 },
        { name: 'Threat Detection & SOC Concepts', level: 82, note: 'CTTC + CyberGuard' },
        { name: 'Network Scanning (TCP / WiFi)', level: 82 },
      ],
    },
    {
      category: 'Languages & AI / ML',
      items: [
        { name: 'Python', level: 88, note: 'Primary' },
        { name: 'JavaScript / TypeScript', level: 82 },
        { name: 'PyTorch / Torchvision / OpenCV', level: 78 },
        { name: 'C / C++ / Java / SQL', level: 76 },
      ],
    },
    {
      category: 'Backend & Databases',
      items: [
        { name: 'FastAPI / Django / Flask / REST APIs', level: 84 },
        { name: 'Node.js / Express.js / NestJS', level: 76 },
        { name: 'PostgreSQL / Supabase / MySQL', level: 82 },
        { name: 'MongoDB / Redis / Celery', level: 76 },
      ],
    },
    {
      category: 'Frontend, Testing & DevOps',
      items: [
        { name: 'React / Next.js 15 / Vite', level: 84 },
        { name: 'HTML5 / CSS3 / TailwindCSS', level: 88 },
        { name: 'Pytest / Pydantic / Tkinter', level: 76 },
        { name: 'Docker / Git / Vercel / Render', level: 80 },
      ],
    },
  ],
  additional: {
    languages: ['English', 'Hindi', 'Odia'],
    coreConcepts: [
      'Data Structures',
      'Object-Oriented Programming',
      'Database Management',
      'Networking',
      'Cybersecurity',
      'Operating System',
      'System Design',
    ],
    interests: ['Cricket', 'Travelling'],
  },
};
