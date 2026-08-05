# Pooja Tumma — Product Portfolio

A premium, editorial product-management portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion. Positioned around one narrative: product engineer moving into product management, with technical depth as the differentiator.

Live target: **https://pooja-tumma.vercel.app**

---

## Tech stack

- **Next.js 16** (App Router, Turbopack build)
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (CSS-first `@theme` config, no `tailwind.config.js`)
- **Framer Motion** — scroll reveals, the interactive AI-thinking flow, expandable decision cards
- **lucide-react** — icons
- No database, no CMS, no external APIs. All content is local, typed TypeScript data in `src/lib/data/`.

## Project structure

```
src/
  app/
    layout.tsx            Root layout, site-wide metadata, nav + footer shell
    page.tsx               Homepage — assembles all sections
    globals.css             Design tokens (dark theme) + Tailwind import
    sitemap.ts              Dynamic sitemap (home + all case study routes)
    robots.ts                robots.txt
    icon.svg                 Favicon (monogram)
    opengraph-image.tsx      Dynamic OG image (1200x630, generated at build time)
    work/[slug]/page.tsx              Deep case-study template — StratumAI, QuillStudio, WhatsApp x Salesforce
    case-studies/[slug]/page.tsx      Lighter case-study template — the 9 Airtribe / independent studies
  components/               One component per section + shared primitives (Reveal, Container, SectionHeading)
  lib/
    types.ts                 Shared TypeScript types for all content
    data/
      profile.ts             Summary, education, certifications, leadership, toolkit, principles
      experience.ts           Exceller Tech role
      productWork.ts          StratumAI, QuillStudio, WhatsApp x Salesforce (deep template)
      caseStudies.ts           9 Airtribe / independent case studies (light template)
      decisions.ts             Product Decision Log entries
public/
  resume.pdf                 Real resume file served by the "Download Resume" buttons
  site.webmanifest
```

All copy is sourced directly from the resume and the case-study PDFs supplied. Nothing about metrics, users, or outcomes is invented — where source material was thin (the WhatsApp × Salesforce integration, still in progress), the case study says so explicitly instead of filling the gap.

## Setup

```bash
npm install
```

(`pnpm install` or `yarn install` also work — no lockfile is committed, so any package manager is fine.)

## Local development

```bash
npm run dev
```

Opens at `http://localhost:3000` with hot reload.

## Build

```bash
npm run build
```

Produces a fully static-optimized build — every route (home, all 3 `/work/*` pages, all 9 `/case-studies/*` pages, sitemap, robots, OG image, favicon) is statically prerendered. Verified locally: clean build, zero TypeScript errors, zero ESLint errors/warnings, all 19 routes return HTTP 200.

```bash
npm run start   # serve the production build locally on :3000
npm run lint    # ESLint
```

## Deploying to Vercel (pooja-tumma.vercel.app)

1. Push this project to a GitHub repo (or drag-and-drop deploy the folder via the Vercel dashboard).
2. In Vercel: **Add New → Project → Import** the repo. Framework preset auto-detects as Next.js — no config changes needed.
3. No environment variables are required.
4. After the first deploy, go to **Project Settings → Domains** and add `pooja-tumma.vercel.app` (or claim it as the default `.vercel.app` subdomain if it's free — Vercel assigns `<project-name>.vercel.app` by default, so naming the project `pooja-tumma` at import time may get you this domain directly).
5. Every subsequent push to the connected branch redeploys automatically.

Alternative — Vercel CLI, from this folder:
```bash
npm i -g vercel
vercel login
vercel --prod
```

## Environment variables

None. The site has no backend, no forms wired to a service, and no API keys.

## Pages / routes

| Route | Description |
|---|---|
| `/` | Homepage — hero, product work, case studies, experience, principles, AI thinking, toolkit, decision log, achievements, about, contact |
| `/work/stratumai` | StratumAI deep case study |
| `/work/quillstudio` | QuillStudio deep case study (NDA-safe) |
| `/work/whatsapp-salesforce` | WhatsApp × Salesforce deep case study (in progress) |
| `/case-studies/nykaa` | Nykaa UX heuristic study |
| `/case-studies/uber-pickup` | Uber pickup experience research |
| `/case-studies/amazon-checkout` | Amazon checkout UX evaluation |
| `/case-studies/vitafit` | VitaFit StreakFit PRD |
| `/case-studies/zomato` | Zomato funnel & cohort analysis |
| `/case-studies/b2b-saas-onboarding` | Employee Onboarding & IT Access Platform strategy |
| `/case-studies/eduai` | EduAI learning recommendation system PRD |
| `/case-studies/twitter-aarrr` | X (Twitter) AARRR growth analysis |
| `/case-studies/zepto-aov` | Zepto AOV growth strategy (group project, credited) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg` | SEO/meta routes |

## Assets you still need to provide (optional)

The site currently ships with no photography — it's copy- and data-led by design, consistent with the "premium editorial" direction. If you want to add a portrait or product screenshots later:
- A headshot for the About section (not currently included — add it as `public/portrait.jpg` and reference it in `src/components/About.tsx`).
- Real product screenshots for QuillStudio or StratumAI, if you're able to share non-NDA UI shots — drop them in `public/` and reference in `src/lib/data/productWork.ts` or the case-study template.

Everything else (favicon, OG image, resume PDF) is already wired and working.

## What I could not verify

Google Fonts (next/font/google) could not be reached during my own build verification in this sandboxed environment — the font-loading code was therefore replaced with a system-font stack (`ui-sans-serif` / `ui-monospace`) so the build could be fully verified end-to-end rather than shipped on faith. If you want a custom webfont (e.g. Geist, Inter), it's a straightforward swap in `globals.css` — just be aware `next/font/google` fetches at build time and needs an unrestricted network.
