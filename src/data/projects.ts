import type { ProjectItem } from '@/lib/schemas';

/**
 * Curated real public repositories synced from https://api.github.com/users/HimanshuKumarRout/repos
 * (22 total public repos as of Dec 2026). Every description is grounded in each repo's live
 * GitHub metadata and README. `CrowdShield` is explicitly flagged `isFork: true`.
 */
export const projects: ProjectItem[] = [
  {
    slug: 'vaultscan',
    title: 'VaultScan',
    tagline:
      'Zero-trust secure file sharing & multi-engine security inspection platform with quarantine-first encryption.',
    category: 'cybersecurity',
    featured: true,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 7,
    techStack: [
      'Python',
      'FastAPI',
      'Next.js 15',
      'PostgreSQL',
      'Redis',
      'Celery',
      'ClamAV',
      'YARA-X',
      'Docker',
      'MCP v2',
    ],
    summary:
      'Every upload lands in an encrypted AES-256-GCM quarantine bucket first, passes air-gapped static & format-specific inspection, and is promoted for sharing only once verified clean — or disarmed via Content Disarm & Reconstruction (CDR).',
    problem:
      'Conventional file-sharing tools let untrusted uploads become shareable immediately, exposing recipients to disguised executables, macro-laden documents, PDF exploits, zip bombs, and metadata leaks.',
    architecture: [
      'Quarantine-first S3 storage encrypting every blob with a per-file AES-256-GCM DEK wrapped by a master KEK.',
      'Air-gapped, non-root, read-only Celery scan-worker on an internal Docker network (zero internet egress, zero DB creds) running libmagic, ClamAV INSTREAM, yara-x, PyMuPDF, oletools, archive zip-slip guards, pefile, Pillow, and defusedxml.',
      'Deterministic 0-100 risk verdict with hard Clean Gate (423 Locked on threats/pending/errors), live Redis Pub/Sub SSE progress, and optional CDR sanitization for images and PDFs.',
      'Separate intel-worker for hash-only VirusTotal / MalwareBazaar lookups (24h cached) and HMAC-SHA256 anti-SSRF webhooks, plus Argon2id + TOTP MFA auth and vaultscan-mcp AI server.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/VaultScan',
    },
    isSample: false,
  },
  {
    slug: 'cyberguard',
    title: 'CyberGuard',
    tagline:
      'Multi-layered AI-powered cyber threat detection & XAI response platform built on a 7-stage processing lifecycle.',
    category: 'cybersecurity',
    featured: true,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 22,
    techStack: ['Python', 'FastAPI', 'React', 'Vite', 'Pydantic v2', 'Supabase PostgreSQL'],
    summary:
      'Bridges human-targeted attacks (phishing, social engineering, executive impersonation, synthetic deepfakes) with technical attacks (impossible travel velocity, brute-force spraying, credential theft) inside a deterministic 7-stage lifecycle.',
    problem:
      'Security alerts without context or risk calibration overwhelm analysts and hide the true chain of evidence across email, URL, media, and authentication telemetry.',
    architecture: [
      'Stage 1-3: Unified Event Model (UEM) ingestion, domain detectors (NLP phishing/URL entropy, VIP spoofing, Haversine velocity), and MITRE ATT&CK taxonomy mapping.',
      'Stage 4-5: Calibrated hybrid risk scoring (0-100 across 5 risk bands) paired with an Explainability Engine enforcing Zero Naked Alerts (summary, quantified evidence, reasoning).',
      'Stage 6-7: Automated incident escalation (P1/P2/P3 at score >= 60) persisted in Supabase PostgreSQL plus a safe simulation sandbox for response playbooks.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/CyberGuard',
    },
    isSample: false,
  },
  {
    slug: 'cattle-breed-detection',
    title: 'Cattle-Breed-Detection',
    tagline:
      'End-to-end deep learning computer vision app classifying 34 indigenous Indian cattle & buffalo breeds.',
    category: 'ai-ml',
    featured: true,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 35,
    techStack: ['Python', 'PyTorch', 'FastAPI', 'React', 'Docker', 'Computer Vision'],
    summary:
      'Full ML pipeline spanning dataset auditing, image augmentation, multi-architecture benchmarking (MLP baseline, Custom CNN, and more), inference latency checks, and a containerized FastAPI + React web app.',
    problem:
      'Identifying 34 indigenous Indian cattle and buffalo breeds requires domain expertise that farmers, researchers, and field workers often cannot access quickly.',
    architecture: [
      'Preprocessing pipeline handling image validation, class distribution auditing, resizing, normalization, and augmentation.',
      'Evaluated multiple deep learning architectures with automated accuracy, macro F1, latency, and model-size benchmarking.',
      'Served behind a FastAPI inference backend and React frontend packaged with Docker support.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/Cattle-Breed-Detection',
    },
    isSample: false,
  },
  {
    slug: 'bioshield-ai',
    title: 'BioShield-AI',
    tagline:
      'PyTorch CNN plant disease diagnostic system with laser-scan UI, care advice, and PDF lab certificates.',
    category: 'ai-ml',
    featured: true,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 49,
    techStack: ['Python', 'PyTorch', 'Flask', 'React', 'Vite', 'jsPDF'],
    summary:
      'Full-stack plant pathology app allowing users to upload leaf images (or pick sample crops) for instant disease classification, match confidence, symptoms/causes/treatment guidance, and downloadable PDF lab reports.',
    problem:
      'Delayed crop disease recognition leads to preventable agricultural losses; growers benefit from fast, clear image diagnostics with actionable care instructions.',
    architecture: [
      'React 18 + Vite client with pre-validation, instant blob preview, HUD laser scan overlay, and pathology tabs.',
      'Flask REST gateway preprocessing RGB images to 224x224 tensors for a 3-block PyTorch LeafCNN (Conv2D + BatchNorm + MaxPool + Softmax).',
      'Cross-references predictions against an agronomic knowledge base and exports formatted A4 PDF diagnostic certificates via jsPDF.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/BioShield-AI',
    },
    isSample: false,
  },
  {
    slug: 'eduanalytics',
    title: 'EduAnalytics',
    tagline:
      'Academic performance & cohort analytics platform with 5 Chart.js dashboards and CSV/Excel bulk import.',
    category: 'full-stack',
    featured: true,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 58,
    techStack: ['React 18', 'Vite', 'Django 5', 'Supabase PostgreSQL', 'TailwindCSS', 'Chart.js'],
    summary:
      'Decoupled React + Django REST analytics platform backed by Supabase PostgreSQL over SSL pooling, delivering student profiles, cohort leaderboards, and flexible bulk CSV/Excel ingestion.',
    problem:
      'Academic departments struggle to turn scattered student, subject, and exam spreadsheets into instant performance trends and rankings.',
    architecture: [
      'React 18 SPA featuring 5 dynamic Chart.js visualizations (subject performance, grade distribution, top rankings, trends, pass/fail donut) with loading skeletons.',
      'Django 5 REST API with caching and atomic transactions connected via PgBouncer SSL pooler to Supabase PostgreSQL.',
      'Auto-detecting bulk importer for .csv, .xlsx, and .xls files with smart schema resolution.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/EduAnalytics',
    },
    isSample: false,
  },
  {
    slug: 'attendance-management-system',
    title: 'ATTENDANCE-MANAGEMENT-SYSTEM',
    tagline:
      'MERN full-stack attendance system featuring JWT auth, RBAC dashboards, and Excel/PDF report exports.',
    category: 'full-stack',
    featured: true,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 67,
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'ExcelJS', 'PDFKit'],
    summary:
      'Role-based attendance management platform supporting Administrators, Teachers/HR, and Students/Employees with daily tracking, filtering, analytics dashboards, and downloadable Excel/PDF reports.',
    problem:
      'Manual roll calls and spreadsheets make institutional attendance auditing, department filtering, and periodic reporting slow and error-prone.',
    architecture: [
      'JWT authentication with bcrypt password hashing and role-based access control across 3 user roles.',
      'Express + MongoDB (Mongoose) REST API with seeded demo data and department/date/status filters.',
      'Server-generated Excel (ExcelJS) and printable PDF (PDFKit) attendance reports.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/ATTENDANCE-MANAGEMENT-SYSTEM',
    },
    isSample: false,
  },
  {
    slug: 'port-scanner',
    title: 'PORT-SCANNER',
    tagline: 'Python TCP socket port scanner for identifying open services and inspecting network exposure.',
    category: 'cybersecurity',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 14,
    techStack: ['Python', 'Socket Programming', 'TCP/IP', 'CLI'],
    summary:
      'Lightweight cybersecurity utility written in Python using standard socket programming to probe target hosts for open TCP ports and assist defensive network security analysis.',
    problem:
      'Learning network reconnaissance requires clear, transparent tooling where every TCP handshake and timeout is easy to inspect.',
    architecture: [
      'Direct Python socket connections against configurable target hosts and port ranges.',
      'Structured terminal output reporting open ports with zero heavyweight external dependencies.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/PORT-SCANNER',
    },
    isSample: false,
  },
  {
    slug: 'wifi-radar',
    title: 'WIFI-RADAR',
    tagline: 'Python wireless network scanner analyzing nearby WiFi SSIDs and signal strength insights.',
    category: 'cybersecurity',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 73,
    techStack: ['Python', 'Networking', 'WiFi Security'],
    summary:
      'Scans nearby wireless networks to report available connections and signal strength metrics for local network awareness and diagnostics.',
    problem:
      'Diagnosing crowded channels or unfamiliar nearby access points is easier with a compact, readable CLI utility.',
    architecture: [
      'Python-based wireless enumeration and signal-strength parsing workflow.',
      'Focused console display highlighting available access points clearly.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/WIFI-RADAR',
    },
    isSample: false,
  },
  {
    slug: 'password-checker',
    title: 'PASSWORD-CHECKER',
    tagline: 'Python password strength evaluation tool promoting stronger credential hygiene locally.',
    category: 'cybersecurity',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 27,
    techStack: ['Python', 'Security Hygiene', 'CLI'],
    summary:
      'Evaluates user-supplied passwords against length, diversity, and weakness patterns locally — giving instant actionable feedback without sending secrets online.',
    problem:
      'Weak, predictable passwords remain one of the most frequent security incident vectors; fast offline checks teach stronger habits.',
    architecture: [
      'Rule-based scoring inspecting length, character-class variety, and structural weaknesses.',
      '100% local execution so sensitive strings never leave the machine.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/PASSWORD-CHECKER',
    },
    isSample: false,
  },
  {
    slug: 'student-planar',
    title: 'STUDENT-PLANAR',
    tagline: 'Web-based student planning app for tracking academic schedules, assignments, and goals.',
    category: 'full-stack',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 43,
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
    summary:
      'A student-oriented planner designed to organize coursework schedules, deadlines, daily tasks, and study goals in one responsive web interface.',
    problem:
      'Juggling assignments and exams across disconnected apps hurts focus; a lightweight planner keeps academic priorities visible.',
    architecture: [
      'Modular JavaScript front-end managing schedule items, tasks, and goal states.',
      'Responsive UI optimized for quick daily updates across desktop and mobile.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/STUDENT-PLANAR',
    },
    isSample: false,
  },
  {
    slug: 'student-result-management-system',
    title: 'STUDENT-RESULT-MANAGEMENT-SYSTEM',
    tagline: 'Python + MySQL system automating grade calculation, result processing, and tracking.',
    category: 'full-stack',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 61,
    techStack: ['Python', 'MySQL', 'Database Management'],
    summary:
      'Streamlines storing, updating, and computing student academic results with structured Python + MySQL logic instead of manual spreadsheets.',
    problem:
      'Manual mark aggregation and result lookups are slow and prone to clerical mistakes.',
    architecture: [
      'Relational MySQL backing separated student entries, subject marks, and computed grades.',
      'Clean record lookup and automated result-processing workflow.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/STUDENT-RESULT-MANAGEMENT-SYSTEM',
    },
    isSample: false,
  },
  {
    slug: 'library-management-system',
    title: 'LIBRARY-MANAGEMENT-SYSTEM',
    tagline: 'Python + MySQL application managing books, student members, and borrowing records.',
    category: 'full-stack',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 81,
    techStack: ['Python', 'MySQL', 'Database Management'],
    summary:
      'Organizes catalog entries, member records, issue/return tracking, and core library operations through a structured Python + MySQL interface.',
    problem:
      'Paper registers and ad-hoc lists make book availability checks and overdue tracking unreliable.',
    architecture: [
      'Structured relational schema linking books, students, and borrowing transactions.',
      'Streamlined Python workflows for inventory updates and quick lookups.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/LIBRARY-MANAGEMENT-SYSTEM',
    },
    isSample: false,
  },
  {
    slug: 'solar-system-explorer',
    title: 'SOLAR-SYSTEM-EXPLORER',
    tagline: 'Interactive animated Solar System frontend exploring planets and space facts.',
    category: 'web-ui',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 88,
    techStack: ['HTML5', 'CSS3 Animations', 'JavaScript'],
    summary:
      'Modern interactive web experience bringing planetary orbits, smooth CSS animations, and educational astronomy content to life.',
    problem:
      'Static astronomy tables rarely spark curiosity; interactive orbital motion makes planetary relationships intuitive.',
    architecture: [
      'Pure CSS orbital animation layers combined with interactive JavaScript planet details.',
      'Lightweight zero-build frontend with smooth visuals.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/SOLAR-SYSTEM-EXPLORER',
    },
    isSample: false,
  },
  {
    slug: 'chess-game',
    title: 'CHESS-GAME',
    tagline: 'Interactive browser Chess game built with vanilla HTML, CSS, and JavaScript.',
    category: 'web-ui',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: false,
    coverImage: null,
    coverSeed: 95,
    techStack: ['JavaScript', 'HTML5', 'CSS3', 'Game Logic'],
    summary:
      'Responsive web chess implementation featuring complete board mechanics, piece movement rules, and clean UI feedback.',
    problem:
      'Building a complete strategy board game sharpens state modeling, rule validation, and interactive DOM design.',
    architecture: [
      'Client-side board state engine enforcing legal chess moves and turn flow.',
      'Responsive grid styling tuned for desktop and mobile play.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/CHESS-GAME',
    },
    isSample: false,
  },
  {
    slug: 'portfolio-v1',
    title: 'PORTFOLIO (Previous Edition)',
    tagline: 'Responsive personal portfolio website deployed live on Netlify before PixelNest.',
    category: 'web-ui',
    featured: false,
    year: 2026,
    status: 'archived',
    isFork: false,
    coverImage: null,
    coverSeed: 78,
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    summary:
      'Previous live personal portfolio showcasing skills, projects, certifications, and achievements using core HTML, CSS, and JavaScript.',
    problem:
      'Established an online presence before evolving into React 19, TypeScript, Zod validation, and real-time 3D WebGL in PixelNest.',
    architecture: [
      'Zero-dependency responsive static site deployed to Netlify.',
      'Served as the visual predecessor to PixelNest V1.0.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/PORTFOLIO',
      live: 'https://himanshuroutportfolio.netlify.app/',
    },
    isSample: false,
  },
  {
    slug: 'crowdshield',
    title: 'CrowdShield',
    tagline: 'Forked AI-powered real-time crowd safety & early-warning platform (collaborative repo).',
    category: 'ai-ml',
    featured: false,
    year: 2026,
    status: 'shipped',
    isFork: true,
    coverImage: null,
    coverSeed: 92,
    techStack: ['JavaScript', 'FastAPI', 'YOLOv8', 'React Native', 'Supabase'],
    summary:
      'Forked collaborative repository exploring real-time crowd behavior monitoring, congestion prediction, evacuation routing, and emergency alerts. Retained transparently with fork attribution.',
    problem:
      'Large public venues need timely monitoring and structured early-warning alerts to reduce crowd-crush risk.',
    architecture: [
      'Public GitHub fork studied for real-time monitoring, YOLOv8 detection, and operator/citizen alerting architecture.',
      'Full upstream attribution retained on GitHub.',
    ],
    links: {
      repo: 'https://github.com/HimanshuKumarRout/CrowdShield',
    },
    isSample: false,
  },
];
