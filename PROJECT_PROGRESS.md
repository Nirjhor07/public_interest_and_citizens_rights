# Project Progress — Public Interest & Citizen’s Rights

## Overview
Static, lightweight, responsive Next.js (App Router) website for **Public Interest & Citizen’s Rights**, built according to `PRD.txt`.

## Tasks & Status

| Task | Status | Notes |
| --- | --- | --- |
| Read PRD and review existing Next.js project structure | Done | Reviewed `PRD.txt`, `package.json`, `next.config.mjs`, `src/app/*`, `public/Logo.png` |
| Configure `next.config.mjs` for static export (`output: "export"`, `images: { unoptimized: true }`) | Done | Static export enabled and verified |
| Set up color palette, Bengali-friendly typography, and base styles in `globals.css` & `layout.js` | Done | White `#FFFFFF`, Deep charcoal `#202A28`, Deep green `#174A3A`, Soft gray `#F6F7F5`, Borders `#E2E6E2`; system Bengali font stack |
| Create centralized site config & rights data (`src/data/siteData.js`) | Done | 6 fundamental rights with constitutional articles, Facebook & Constitution links, Kakrail address |
| Create reusable components (`Header`, `Footer`, `RightCard`, `ExternalLinkIcon`) | Done | Graceful fallback when logo/image is missing; accessible external link indicators |
| Build Homepage (`/`) with Hero, About, Basic Citizen Rights, Q&A + warning, and Legal Disclaimer | Done | Responsive grid, semantic HTML, no fabricated claims |
| Build Contact Us page (`/contact`) with Bangla/English address, Facebook button, Google Maps link, Home link | Done | No contact form, no fabricated phone/email |
| Create/update `README.md` with setup, customization, build/deploy, and image attribution instructions | Done | |
| Run `npm run lint` and `npm run build` (static export) | Done | `eslint` exited with 0 errors; `next build` generated static `out/` for `/` and `/contact` |

## Pending Work
- None. Ready for static deployment (`out/`).
