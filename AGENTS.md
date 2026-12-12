# Mahid's Portfolio — agent instructions

Personal product design portfolio. Full plan, responsive spec and launch checklist: **PLAN.md** (read the relevant section before starting a task).

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4. Every page statically generated. Hosted on Vercel.
- Content: MDX in `content/case-studies/` (from Phase 4). Showreel: Mux. Motion: CSS first, `motion` only when CSS can't.
- Font: Hanken Grotesk via `next/font/google` (self-hosted at build, variable `--font-hanken`).

## Structure

```
src/app/                    routes: /, /work, /work/[slug], /about, /resume, robots.ts, sitemap.ts
src/components/             one component per file, PascalCase (CaseStudyCard.tsx)
src/lib/site.ts             identity, siteUrl, isLive — import from here, never re-read env vars elsewhere
src/lib/                    content loading, SEO helpers, JSON-LD builders
content/case-studies/       one MDX file per case study (frontmatter schema: PLAN.md section 5)
public/case-studies/<slug>/ images, posters, cover loops
```

## Design tokens (src/app/globals.css)

- Colors: `canvas`, `ink`, `subtext`, `accent`, `white`, `line`, `ink-soft`, `glass`, `panel`, `panel-light`. The default Tailwind palette is disabled on purpose.
- Type: `text-display-xl`, `text-display`, `text-heading-lg`, `text-heading`, `text-heading-md`, `text-title`, `text-label`, `text-body`, `text-ui`, `text-button`, `text-caption` (fluid, line height and tracking included; set weight separately).
- Radius: `rounded-card` (16), `rounded-control` (14), `rounded-media` (10), `rounded-full` for pills.
- Layout: `container-page` (page wrapper: 1260px content + gutter on each side), `max-w-content` (1260), `max-w-reading` (900), `max-w-prose` (600), `px-gutter`, `py-section`, `pt-section`, `pb-section`, `gap-section`.
- `subtext` is 3.1:1 on canvas: use it only for text ≥ 24px.

## Environment

- `NEXT_PUBLIC_SITE_URL` — canonical URL (empty until the domain is bought; Vercel's production URL is used).
- `SITE_LIVE` — `"false"`: noindex everywhere, robots.txt disallows all, draft case studies visible. `"true"` (production only): indexing on, AI crawlers allowed, drafts hidden.

## Hard rules

- **Mobile-first.** Every section must work from 320px to 1920px; follow PLAN.md section 4. Attach screenshots at 375 / 768 / 1440 to every UI pull request.
- Use the semantic tokens above. Never hardcode hex colors or px values that exist as tokens. If a value is missing, ask before adding a token.
- Reuse existing components before creating new ones.
- Server Components by default; add `"use client"` only for interactivity.
- Every image through `next/image` with `width`/`height` or `fill` + `sizes`. Every cover video through `<LoopVideo>`.
- Tap targets ≥ 44px. All interactive elements keyboard accessible with a visible focus ring.
- Respect `prefers-reduced-motion`. Animate `transform` and `opacity` only.
- No new dependencies without asking.
- No text baked into images; all copy is real HTML.
- Every page needs metadata and the right JSON-LD; indexing behavior must follow `isLive`.
- Small tasks, one section or feature per branch and pull request. Never push to `main` directly.

## Commands

- `npm run dev` — local server at http://localhost:3000
- `npm run lint` · `npm run typecheck` · `npm run build` · `npm run format`
- `npm run check` — lint + typecheck + build. **Run it before saying a task is done.**
- `npm run lighthouse` — Lighthouse budget (after `npm run build`)

## Figma

File key `4TGerv9KjPIp81qiAeLpVO`. Design page = source of truth for desktop layout (Homepage 190:148, Work 190:404, Case Study 190:307, About 190:246). Mobile layouts are defined by PLAN.md section 4 (no mobile frames in Figma).
Do **not** build the "Draft" section on the Design page (462:2341): it holds explorations, not approved screens.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
