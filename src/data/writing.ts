import type { PostItem } from '@/lib/schemas';

/**
 * Real engineering articles grounded directly in Himanshu Kumar Rout's public repositories
 * and verified README architectures (VaultScan, CyberGuard, Cattle-Breed-Detection,
 * BioShield-AI, EduAnalytics, and PORT-SCANNER).
 */
export const posts: PostItem[] = [
  {
    slug: 'vaultscan-quarantine-first-architecture',
    title: 'Designing VaultScan: Quarantine-First File Security & Air-Gapped Scanning',
    category: 'security',
    publishedAt: '2026-12-28',
    readMinutes: 6,
    featured: true,
    repoUrl: 'https://github.com/HimanshuKumarRout/VaultScan',
    excerpt:
      'Why untrusted uploads should never land straight in a shareable bucket — and how AES-256-GCM quarantine, ClamAV, YARA-X, and a hard 423 Clean Gate keep file sharing safe.',
    coverImage: null,
    coverSeed: 11,
    tags: ['Zero-Trust', 'VaultScan', 'ClamAV', 'YARA-X', 'Docker'],
    draft: false,
    isSample: false,
    contentMarkdown: `## The Problem With Typical File Sharing

Most upload flows write user files directly into a public or shareable bucket and scan them later — if at all. That leaves a dangerous window where disguised executables, macro-laden Office docs, malicious PDFs, or zip bombs can be downloaded before anyone notices.

In **VaultScan**, the core invariant is simple: **quarantine first, share only after proof.**

## Isolation by Default

Every upload streams through three deliberate boundaries:

- **Encrypted Quarantine:** A fresh AES-256-GCM Data Encryption Key (DEK) encrypts each file inside \`vaultscan-quarantine\` under an opaque UUID key, wrapped by a master KEK.
- **Air-Gapped Inspection Worker:** Static parsing (\`libmagic\`, ClamAV \`INSTREAM\`, \`yara-x\`, \`PyMuPDF\`, \`oletools\`, archive zip-slip guards, \`pefile\`, \`Pillow\`, and \`defusedxml\`) runs inside a non-root, read-only \`scan-worker\` container on an internal Docker network with **zero internet egress and zero database credentials**.
- **Hard Clean Gate:** Both share creation and public download independently enforce \`423 Locked\` for \`MALICIOUS\`, \`PENDING\`, \`ERROR\`, or \`UNVERIFIED\` verdicts.

\`\`\`text
Upload -> AES-256-GCM Quarantine -> Air-Gapped Scan Worker -> Risk Score (0-100)
       -> CLEAN (0-19): Promote to clean bucket + optional CDR
       -> SUSPICIOUS (20-59): Sanitized copy or explicit ack
       -> MALICIOUS / UNVERIFIED: 423 Locked in quarantine
\`\`\`

## Content Disarm & Privacy-First Threat Intel

For suspicious PDFs or images carrying risky metadata, **Content Disarm & Reconstruction (CDR)** strips active scripts, embedded objects, or EXIF data into a safer copy inside \`vaultscan-sanitized\`.

> Threat intelligence enrichment runs in a separate \`intel-worker\` using **SHA-256 hashes only** — raw quarantined samples never leave the server.

## Delivery Hardening

Even clean downloads leave the gateway with strict defensive headers: \`Content-Disposition: attachment\`, \`X-Content-Type-Options: nosniff\`, and \`Content-Security-Policy: default-src 'none'; sandbox\`, paired with Argon2id passwords, optional email OTP allowlists, and atomic download-count enforcement.`,
  },
  {
    slug: 'cyberguard-seven-stage-threat-lifecycle',
    title: 'Zero Naked Alerts: Inside CyberGuard’s 7-Stage Threat Lifecycle',
    category: 'security',
    publishedAt: '2026-11-20',
    readMinutes: 5,
    featured: false,
    repoUrl: 'https://github.com/HimanshuKumarRout/CyberGuard',
    excerpt:
      'How normalizing emails, URLs, media, and login logs into a single event envelope turns noisy detections into calibrated, explainable SOC incidents.',
    coverImage: null,
    coverSeed: 29,
    tags: ['SOC Analysis', 'CyberGuard', 'XAI', 'MITRE ATT&CK'],
    draft: false,
    isSample: false,
    contentMarkdown: `## Why Alerts Without Context Fail Analysts

A raw banner saying "suspicious login" or "phishing likelihood: high" wastes analyst time. Teams need to know **what happened, why the score is high, what evidence triggered it, and which containment playbook applies**.

## The Seven Stages

Every artifact entering **CyberGuard** flows sequentially through a strict pipeline:

1. **Ingestion & Normalization:** Emails, URLs, QR images, and authentication logs are validated into a **Unified Event Model (UEM)** envelope.
2. **Detection & Feature Extraction:** Specialized detectors run NLP urgency/entropy checks, impersonation heuristics, and impossible-travel velocity math.
3. **Classification:** Indicators map into standardized threat categories and the MITRE ATT&CK matrix.
4. **Calibrated Risk Scoring:** Hybrid scoring outputs a deterministic \`0–100\` score across five tiers (\`Safe\`, \`Low\`, \`Medium\`, \`High\`, \`Critical\`).
5. **Explainable AI Rationale:** Enforces the *Zero Naked Alerts* rule — every alert carries a headline, quantified evidence points, and a concise narrative.
6. **Alerting & Escalation:** Events scoring \`>= 60\` automatically open prioritized SOC incidents stored in Supabase PostgreSQL.
7. **Safe Response Sandbox:** Recommends actions like \`block_url\`, \`quarantine_email\`, or \`revoke_session\` inside an audited simulation sandbox.

> Deterministic scoring and explicit evidence trails make security automation reviewable instead of a black box.`,
  },
  {
    slug: 'cattle-breed-vision-pipeline',
    title: 'Benchmarking Vision Models Across 34 Indigenous Cattle Breeds',
    category: 'ai-ml',
    publishedAt: '2026-10-05',
    readMinutes: 5,
    featured: false,
    repoUrl: 'https://github.com/HimanshuKumarRout/Cattle-Breed-Detection',
    excerpt:
      'Lessons from building an end-to-end PyTorch, FastAPI, and React computer vision pipeline covering dataset auditing, baselines, and latency benchmarking.',
    coverImage: null,
    coverSeed: 44,
    tags: ['PyTorch', 'Computer Vision', 'FastAPI', 'Docker'],
    draft: false,
    isSample: false,
    contentMarkdown: `## Starting With Dataset Hygiene

Before comparing architectures across **34 indigenous Indian cattle and buffalo breeds**, the highest-value work happens before training starts:

- Checking class distribution imbalance and spotting mislabeled or corrupted images.
- Standardizing resolution, normalization, and realistic field augmentations.
- Splitting training and validation sets cleanly so reported metrics stay honest.

## Why Keep a Simple Baseline?

Flattening pixels into a Multilayer Perceptron (MLP) predicts poorly because it throws away spatial structure — **and that’s exactly why it is useful**. Establishing the baseline (24.0% accuracy, 13.0% macro F1 on the recorded benchmark) gives an objective yardstick for measuring how much spatial convolutions and deeper architectures actually buy you in accuracy, latency, and model size.

## From Notebook to Web App

Research notebooks only help end users once wrapped in a repeatable runtime:

\`\`\`text
Image Upload -> FastAPI Preprocessing -> PyTorch Inference -> Breed Prediction + Confidence -> React UI
\`\`\`

Containerizing the backend and frontend with Docker keeps dependencies predictable when moving from experimentation to local or cloud deployment.`,
  },
  {
    slug: 'bioshield-ai-leafcnn-workflow',
    title: 'Shipping BioShield-AI: From PyTorch LeafCNN to PDF Lab Reports',
    category: 'ai-ml',
    publishedAt: '2026-12-20',
    readMinutes: 4,
    featured: false,
    repoUrl: 'https://github.com/HimanshuKumarRout/BioShield-AI',
    excerpt:
      'How a 3-block convolutional network behind Flask pairs with a React scanner dashboard and instant client-side jsPDF diagnostic certificates.',
    coverImage: null,
    coverSeed: 57,
    tags: ['PyTorch', 'Flask', 'React', 'jsPDF'],
    draft: false,
    isSample: false,
    contentMarkdown: `## Making Predictions Actionable

Showing a raw class label like \`Tomato___Early_blight\` isn't enough for a grower trying to protect a crop. **BioShield-AI** treats inference as only half the workflow — the other half is **clear diagnosis and care guidance**.

## Pipeline Overview

1. **Client Pre-Validation:** React accepts PNG/JPG/WEBP leaf images with instant preview before sending multipart data.
2. **Preprocessing & LeafCNN:** Flask enforces RGB mode, normalizes inputs to \`224×224\`, and executes a 3-block PyTorch CNN (\`Conv2D + BatchNorm + MaxPool\`) followed by Softmax probabilities.
3. **Agronomic Knowledge Base:** Resolves predicted disease tags to structured symptoms, causes, prevention steps, and treatment guidance.
4. **Printable PDF Report:** Generates an A4 bordered diagnostic certificate directly in the browser using \`jsPDF\`.

> Pairing ML inference with structured domain knowledge and exportable reports bridges the gap between a demo model and a practical tool.`,
  },
  {
    slug: 'eduanalytics-bulk-import-pipeline',
    title: 'Frictionless Bulk CSV & Excel Ingestion in EduAnalytics',
    category: 'engineering',
    publishedAt: '2026-11-23',
    readMinutes: 4,
    featured: false,
    repoUrl: 'https://github.com/HimanshuKumarRout/EduAnalytics',
    excerpt:
      'Architecting a decoupled React + Django 5 + Supabase PostgreSQL analytics platform with schema auto-detection and atomic imports.',
    coverImage: null,
    coverSeed: 68,
    tags: ['Django 5', 'React', 'Supabase', 'PostgreSQL', 'Chart.js'],
    draft: false,
    isSample: false,
    contentMarkdown: `## Real Spreadsheets Are Messy

Schools and departments rarely export identically formatted CSVs. In **EduAnalytics**, the importer inspects headers and column signatures automatically to distinguish **students**, **subjects**, and **exam results** — even if someone picked the wrong dropdown option.

## Protecting Data Integrity

- Wrap multi-row imports inside **atomic database transactions** on Supabase PostgreSQL (connected via PgBouncer SSL pooling) so partial uploads never corrupt cohort rankings.
- Invalidate cached dashboard summaries right after each successful import so all five Chart.js dashboards stay synchronized.
- Keep loading skeletons responsive so large analytics views feel smooth on initial paint.

\`\`\`text
CSV / XLSX Upload -> Signature Auto-Detect -> Normalize Rows -> Atomic Postgres Transaction -> Bust Cache -> Refresh Charts
\`\`\`

Good developer ergonomics often comes down to removing small friction points before users ever hit an error modal.`,
  },
  {
    slug: 'socket-scanning-basics',
    title: 'How a Python TCP Port Scanner Sees Exposed Services',
    category: 'python',
    publishedAt: '2026-06-15',
    readMinutes: 3,
    featured: false,
    repoUrl: 'https://github.com/HimanshuKumarRout/PORT-SCANNER',
    excerpt:
      'Walking through the TCP connect scan model behind PORT-SCANNER — timeouts, false positives, and responsible defensive use.',
    coverImage: null,
    coverSeed: 19,
    tags: ['Python', 'Networking', 'TCP/IP', 'Security'],
    draft: false,
    isSample: false,
    contentMarkdown: `## Why Start With Raw Sockets?

Writing a small **TCP connect scanner** in Python clarifies what actually happens on the wire before reaching for larger utilities. Each probe asks the OS to attempt a standard three-way handshake (\`SYN → SYN-ACK → ACK\`).

\`\`\`python
import socket

def is_port_open(host: str, port: int, timeout: float = 0.5) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(timeout)
        return sock.connect_ex((host, port)) == 0
\`\`\`

## Key Takeaways

- **Set explicit timeouts** so filtered ports never stall the entire scan loop.
- **Stay strictly authorized** — only scan localhost, lab VMs, or systems you have explicit permission to assess.
- **Close what you don’t need:** Discovering unexpected open listeners reinforces the core hardening rule of disabling unused services and tightening firewall rules.`,
  },
];
