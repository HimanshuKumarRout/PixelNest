# PixelNest — 3D Interactive Personal Portfolio

Personal 3D portfolio of **Himanshu Kumar Rout** ([github.com/HimanshuKumarRout](https://github.com/HimanshuKumarRout)) — B.Tech Computer Science Engineering student at Ajay Binay Institute of Technology, Cuttack (2024–2028), focused on Cybersecurity, SOC Analysis, Python, AI/ML Computer Vision, and Full-Stack Development.

**Status:** Built, verified, and ready for deployment (Vercel or GitHub Pages).

---

## Features

- **Interactive 3D Hero (`PrismCore`)** — Procedural Three.js / React Three Fiber sculpture with tilted orbital rings, starfield particles, smooth mouse/scroll parallax, `webglcontextlost` recovery, visibility throttling, and zero-GPU SVG fallback (`prefers-reduced-motion` + manual **3D On / Calm** toggle).
- **Dual Accent Themes** — Instant switching between **Amber Forge** (`gold`, default) and **Polar Cyan** (`cyan`), smoothly updating both UI tokens and live 3D materials without reload.
- **Spatial Identity Rail** — Profile portrait, role badge, live IST clock, copyable email, GitHub/LinkedIn/email links, collapsible mobile contact drawer, and one-click **Download CV** (exact original resume PDF).
- **Projects & Repositories (`16` Curated)** — Filterable across `Cybersecurity`, `AI / ML`, `Full-Stack`, and `Web / UI` with bespoke procedural SVG covers and deep-linked case-study modals (led by **`VaultScan`**, **`CyberGuard`**, **`Cattle-Breed-Detection`**, **`BioShield-AI`**, **`EduAnalytics`**, and **`ATTENDANCE-MANAGEMENT-SYSTEM`**).
- **Resume / CV** — Full CV summary, Education (`ABIT, Cuttack · CGPA 8.6/10`), **CTTC Bhubaneswar (MSME)** Cyber Security Industrial Training, Certifications (**University of Michigan**, **Duke University**, **IBM**), 12 focused technical projects, skill bars, languages, core concepts, and downloadable PDF.
- **Writing & Case Studies (`6` Articles)** — Editorial journal with topic-specific vector cover art, live search, count-badged filters, featured lead deep dive, copyable code blocks, share link, related GitHub repo CTA, and previous/next reader navigation.
- **Contact & Command Palette** — Privacy-first radar location card, Zod-validated form (`mailto:` default, optional Formspree / Web3Forms via env vars, honeypot filtering), and keyboard **`Ctrl+K` / `Cmd+K`** quick-jump palette.

---

## Tech Stack

| Layer | Stack |
| --- | --- |
| Framework | React 19 + Vite 7 + TypeScript (strict) |
| Styling | Tailwind CSS v4 + CSS custom properties + self-hosted `@fontsource` fonts |
| 3D / WebGL | Three.js + React Three Fiber + Drei (procedural `<Lightformer>` lighting) |
| Motion & Icons | Framer Motion + Lucide React |
| Validation | Zod (content config & contact form) |
| Testing | Vitest + React Testing Library + Playwright + axe-core |

---

## Local Development & Verification

```powershell
pnpm install
pnpm dev          # http://localhost:5173
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint . --max-warnings=0
pnpm test         # Vitest unit & schema tests
pnpm build        # Production build -> dist/
pnpm preview      # Preview dist/ locally
```

*(To run `pnpm test:e2e` locally with the Playwright CLI, run `pnpm exec playwright install chromium` once first.)*

---

## Deployment

- **Vercel (Zero-Config):** Import the repo, framework preset **Vite**, build command `pnpm build`, output directory `dist`. Security headers are pre-configured in [`vercel.json`](vercel.json).
- **GitHub Pages (Subpath):** Build with `VITE_BASE_PATH=/PixelNest/ pnpm build` and deploy `dist/`. Hash routing works out of the box.
- **Optional Contact Relay:** Configure `VITE_CONTACT_PROVIDER` (`formspree` or `web3forms`) plus your endpoint/access key in host environment variables — see [`.env.example`](.env.example). Remember to update `public/robots.txt` and `public/sitemap.xml` if your live domain differs from `himanshukumarrout.github.io/PixelNest/`.

