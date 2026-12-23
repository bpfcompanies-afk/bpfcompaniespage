# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
npm run start    # Start production server
```

There are no tests configured in this project.

## Architecture

This is a **Next.js 16 App Router** project (TypeScript + Tailwind CSS v4) for BpfCompanies, a Colombian software agency landing site. The site is in Spanish.

### Path aliases

`tsconfig.json` maps `@/*` to the project root (`./*`), not to `src/`. App code is imported as `@/src/...` (e.g. `@/src/components/PageHero`).

### Content and config (edit here first)

- `src/config/site.ts`: company data (contact, WhatsApp, numbers such as projects and `since`, industries), social links (an empty `href` hides the link), GEMA URLs, nav `routes` and the contact form's `serviceOptions`.
- `src/config/content.ts`: services, process steps, redacted NDA projects, GEMA modules and plans, principles and FAQs. Pages read from here instead of hardcoding copy.

### Pages (`src/app/`)

Pages are server components with their own `metadata`. Only interactive pieces are client components.

- `/`: `StoryHero` (pinned, scroll-driven GSAP story in which the logo assembles itself), then `Paths` (custom software vs GEMA), `ServicesList`, `Redacted` (NDA projects), `Process` and `ContactSection`.
- `/services`: `ServiceStack` (full-screen service panels that stack over each other, alternating paper/ink, each with a `ServiceGraphic`), then `Process` and the GEMA band.
- `/gema`: GEMA, BPF's own modular SaaS product.
- `/about`, `/contact` (shared form + FAQ), `/legales` (PDFs in `public/docs`, with sizes read at build time).
- `/api/send`: validates input (consent is required) and sends two emails with Resend `batch.send` (a lead notification to `site.contact.email` and a confirmation to the user). `RESEND_API_KEY` must be set in `.env.local`.
- `sitemap.ts` and `robots.ts`.

### Components (`src/components/`)

- The layout wraps every page with `Navbar` (uses `mix-blend-difference`, so it adapts to black or white sections), `WhatsAppBtn`, `Footer` and `ScrollReveal`.
- `ScrollReveal` animates any element with a `data-reveal` attribute on scroll. Use it instead of writing per-component reveal code.
- Shared pieces: `PageHero`, `SectionHeader`, `Process`, `ContactForm` (`tone="dark" | "light"`), and `Logo` (the monogram rebuilt as SVG parts; `logoParts` is reused by `StoryHero`).
- `components/ui/` holds legacy shadcn primitives that are currently unused.

### Design system

- Black and white only, with no accent color. The one exception is the GEMA icon (`public/gema-icon.png`), shown in its own brand colors in the `/gema` hero (`GemaMark`). Tokens live in `src/app/globals.css`: `ink` (#0a0a0a), `paper` (#fafaf9) and `line`. Sections alternate `bg-ink` and `bg-paper`.
- Type is Geist (headings with tight tracking) and Geist Mono (labels; there is an `.eyebrow` utility).
- Graphics come from the logo's geometry (circles and straight lines). No gradients, blobs or stock photos.
- Animation uses GSAP + ScrollTrigger through `useGSAP`. Always provide a `prefers-reduced-motion` path through `gsap.matchMedia()`.

### Content constraints

Client projects are under NDA: never add client names or detailed case studies, only industry-level, redacted mentions.
