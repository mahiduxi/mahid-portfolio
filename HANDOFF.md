# Handoff prompt: Mahid's portfolio (paste this into the new session)

You're taking over development of **Mahid Mia's personal product design portfolio** from a previous Claude Code session. Everything below is what that session built, decided and learned. Read it fully, then follow **"Your first steps"** at the end before changing anything.

---

## 1. Who you're working with

- **Mahid is a product designer, not a developer.** Explain outcomes in plain language (what it does for the site or its visitors), not implementation detail. Avoid jargon or explain it in a few words. Give one clear recommendation instead of a list of options.
- Mahid designs in Figma and uses AI agents (Claude Code, Codex) to build. Their process is documented in Notion (link below).
- Mahid approves direction: decisions that change design, add dependencies, or touch content claims go to them first. Mahid has said: "the AI designs the mobile version" (there are no mobile frames in Figma).
- Never use pronouns you don't know for Mahid: write "Mahid" or "they".

## 2. The project in one paragraph

A fast, static portfolio site (Home, Work, Case study pages, About, Resume) built from Mahid's Figma design. The code is on GitHub and is **not live yet**. It goes live only when the real case studies are ready (Milestone B). Until then, a `SITE_LIVE` switch keeps it hidden from Google and AI tools. Goals: great speed, SEO, and visibility in AI answer engines (AEO/GEO).

## 3. Sources

- **Repo (local):** `/Users/mahidmia/Local Files/Claude/Mahid's Portfolio`
- **GitHub (private):** https://github.com/mahiduxi/mahid-portfolio
- **Figma file key:** `4TGerv9KjPIp81qiAeLpVO` (use the Figma MCP tools; load the `figma:figma-design-to-code` skill before `get_design_context`)
  - Design page `190:146`: build only these four frames: **Homepage `190:148`, Work `190:404`, Case Study `190:307`, About me `190:246`**
  - **Do not build the "Draft" section (`462:2341`)**: it holds explorations, not approved screens
  - Resume layout: page `186:2`, frame `189:2` (an A4 resume)
  - Real case study drafts (very long, image-heavy) are on the "Case Study" page `372:2`: NiceCloud `380:8419`, Sumivy `438:1744`, APIONE `421:2351`. They aren't approved for building yet.
- **Notion workflow:** https://app.notion.com/p/3-AI-Assisted-Workflows-by-Product-Type-4170ab724d1b8112bdb8f868106613cc (use its "Landing Page or Marketing Site" track and core loop)
- **In the repo, read these first:**
  - `AGENTS.md`: agent rules (CLAUDE.md imports it)
  - `PLAN.md`: the full plan, responsive spec (section 4), content model (5), video (6), SEO (7), performance (8), phase checklists (9)
  - `motion.md`: the approved motion spec

## 4. Decisions already made (don't reopen)

| Topic           | Decision                                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Stack           | Next.js **16.5.1** (App Router, Cache Components on, typed routes), React 19.3, TypeScript, Tailwind CSS **v4.3**, static pages |
| Hosting         | **Vercel** for the site and small cover loops; **Mux** for the showreel; buy the domain on **Vercel Domains** (not bought yet)  |
| Mobile          | AI-designed, mobile-first, following PLAN.md section 4                                                                          |
| Launch          | Real case studies only; dummy ones stay `draft: true` and never go live                                                         |
| AI crawlers     | Allowed at launch (search and training bots), plus `llms.txt` / `llms-full.txt`                                                 |
| Accent color    | `#EA3804` (Figma update); hover `#D23203`                                                                                       |
| Motion          | CSS only, 0 KB JavaScript; darker-orange hover; **no page transitions** for launch                                              |
| Case study page | **On hold.** Mahid is redesigning it. Don't build the template until they share the new design                                  |

**Important:** this Next.js version is newer than your training data. Read the relevant guide in `node_modules/next/dist/docs/` before using an API. For example, `dynamicParams` isn't available with Cache Components, `generateStaticParams` must return at least one entry, and async uncached file reads make routes dynamic.

## 5. What's built (phases done)

| Phase           | Branch                   | Summary                                                                                                                                                                                                                                        |
| --------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 Foundation    | `main`                   | Next.js setup, Figma design tokens in `src/app/globals.css`, Hanken Grotesk via `next/font`, `src/lib/site.ts` (identity, `siteUrl`, `isLive`), robots, CI (`.github/workflows/ci.yml`: lint, format, typecheck, build, Lighthouse)            |
| Figma sync      | `main`                   | Accent → #EA3804; cards became flat warm-gray panels (`panel` #EDEBE6, `panel-light` #F2F0EA)                                                                                                                                                  |
| 2a Shell        | `phase-2/layout-shell`   | `ButtonPill`, `NavBar` + `MobileMenu` (native `<dialog>`), `Footer`, 404, `touch-target` utility                                                                                                                                               |
| 2b Card + email | `phase-2/email-and-card` | `CaseStudyCard` (pixel-matched to Figma at 1440), `EmailCopy`                                                                                                                                                                                  |
| 3 Pages         | `phase-3/core-pages`     | Home, Work (+ showreel), About, Resume (printable), all measured within 0–4px of Figma at 1440                                                                                                                                                 |
| 4 Content/media | `phase-4/content-media`  | Case studies as MDX in `src/content/case-studies/` (validated frontmatter), `npm run media` (sizes + blur previews → `src/content/media.json`), `npm run media:loop` (ffmpeg → MP4 + WebM), `LoopVideo`, Mux `ShowreelPlayer` (loads on click) |
| 6 SEO           | `phase-6/seo`            | `pageMetadata()` + JSON-LD (`src/lib/seo.ts`), share images (`opengraph-image.tsx`), sitemap, `llms.txt`/`llms-full.txt`, About FAQ, favicon, launch guards                                                                                    |
| 5 Motion        | `phase-5/motion`         | Motion tokens, hero entrance, scroll-driven reveals, press feedback, reduced-motion rules                                                                                                                                                      |

**Branch stack:** each branch builds on the previous one, in this order: `main` → `phase-2/layout-shell` → `phase-2/email-and-card` → `phase-3/core-pages` → `phase-4/content-media` → `phase-6/seo` → `phase-5/motion`. **`phase-5/motion` is the newest and contains everything.**

Pull requests were prepared as prefilled GitHub "compare" links. Mahid may or may not have opened or merged them. **Check before doing anything** (see first steps). Merge order is oldest first. Vercel: Mahid was asked to import the repo at vercel.com/new. Unknown whether that's done.

## 6. Where things live

```
src/app/                         routes: page.tsx (Home), work/, work/[slug]/ (placeholder page), about/, resume/,
                                 not-found.tsx, robots.ts, sitemap.ts, llms.txt/, llms-full.txt/, opengraph-image.tsx,
                                 icon.tsx, apple-icon.tsx, globals.css (all tokens + motion utilities)
src/components/                  ButtonPill, NavBar, NavLinks, MobileMenu, Footer, Hero, WorkSection, CaseStudyCard,
                                 LoopVideo, EmailCopy, LetsChat, Showreel, ShowreelPlayer, PrintButton, JsonLd
src/content/                     ALL editable content: case-studies/*.mdx (+ _TEMPLATE.md), about.ts (bio, timeline, FAQ),
                                 resume.ts (PLACEHOLDER), media.json (generated; never edit by hand)
src/lib/                         site.ts, nav.ts, case-studies.ts (loader + validation), media.ts, seo.ts, llms.ts,
                                 og.tsx, brand-mark.tsx
src/assets/fonts/                Hanken Grotesk 500/600 TTF + OFL license (for generated share images)
scripts/media.mjs                media pipeline (needs ffmpeg locally; not run on Vercel)
public/images/                   mahid-portrait.jpg, showreel-poster.jpg
public/case-studies/<slug>/      cover.jpg (+ cover.mp4 / cover.webm)
```

Key mechanics:

- **`SITE_LIVE`** (env): `"false"` or unset = noindex everywhere, robots disallows all, sitemap empty, llms files 404, drafts visible. `"true"` on Vercel **Production only** = everything on, drafts hidden. `isLive` in `src/lib/site.ts` also requires `VERCEL_ENV` to be production (or unset locally).
- **`NEXT_PUBLIC_SITE_URL`**: canonical domain (empty until bought; falls back to Vercel's production URL).
- **`NEXT_PUBLIC_SHOWREEL_PLAYBACK_ID`** or `site.showreelPlaybackId`: Mux ID. Empty shows the "Showreel coming soon" poster.
- **Launch guards:** a `SITE_LIVE=true` build **fails on purpose** while `resumePlaceholder = true` in `src/content/resume.ts`. With zero published case studies it still builds (`caseStudyParams()` returns a `coming-soon` placeholder slug).
- **Case study validation:** bad or missing frontmatter stops the build with file + field. Images must be in `media.json` (run `npm run media`).

## 7. How to work (rules and habits that worked)

- **Follow `AGENTS.md`.** Highlights: semantic tokens only (no hex in components), mobile-first, `next/image` + `requireMedia()` blur placeholders, Server Components by default, `motion-safe:` on any scale/translate, **no new dependencies without asking Mahid**, never state facts not in `src/content/` or `src/lib/site.ts` (FAQ, structured data and llms files are quoted by AI tools).
- **Notion core loop:** small task → plan → branch → implement → `npm run check` (lint + typecheck + build) → measure → commit → push → pull request link.
- **One branch per phase or feature,** built on the newest branch (or on `main` once the stack is merged). Never push to `main` directly.
- **Verify, don't assume:**
  - Run a production build plus `npx next start -p 3123` and use the built-in browser.
  - Measure against Figma coordinates at 1440px with JS (`getBoundingClientRect`).
  - Check 375 / 768 / 1024 / 1440 for horizontal overflow.
  - Test both `SITE_LIVE` modes when touching SEO.
- **Lighthouse:** `npx --yes lighthouse@13 <url> [--preset=desktop] --output=json --quiet --chrome-flags="--headless=new"` (Chrome is installed). The first run after a build is slow (cold image cache), so discard it.
- **Reduced motion can't be toggled in the browser pane.** Use puppeteer-core from the npx cache (`~/.npm/_npx/*/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js`) with `page.emulateMediaFeatures`.
- **Commits** end with: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Pull request descriptions end with: `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
- The previous session stopped every local server it started (`pkill -f "next start -p 3123"`). Do the same.

**Environment limits:**

- The **`gh` CLI is not installed** and there's no Homebrew. `git push` works over HTTPS (credentials are in the macOS keychain). To open a pull request, give Mahid a prefilled link: `https://github.com/mahiduxi/mahid-portfolio/compare/<base>...<branch>?expand=1&title=…&body=…`, URL-encoded.
- **ffmpeg/ffprobe** are installed (`~/.local/bin`).
- The Vercel CLI isn't installed. The Vercel dashboard is Mahid's to use.
- The project path contains an apostrophe and spaces: always quote it.

## 8. Open work, in priority order

1. **Hero photo speed on mobile (ready to do now).** Lighthouse slow-4G shows Home mobile LCP at 2.3–3.0s (target < 2.0s); performance is still 95–98. Investigate `src/components/Hero.tsx`:
   - The `sizes` value is `122vw` on mobile.
   - The image is a 1800×2400 JPEG with `priority` and a blur placeholder.
   - The wrapper has the `animate-settle` scale animation.

   Measure before and after with Lighthouse (2–3 warm runs). Don't fade the photo.

2. **Case study page:** **wait for Mahid's new design.** When it arrives:
   - Pull it from Figma.
   - Rendering the MDX body needs an MDX renderer dependency. Ask Mahid before adding one (e.g. `next-mdx-remote` or `@next/mdx`); check compatibility with Next 16.5 and Cache Components.
   - Build the sticky section nav (left list on desktop, scrollable bar on mobile), the meta row, TL;DR, image grids and "View next case study".
   - Generate the section nav from real headings.
   - Keep `caseStudySchema()` in sync.
   - The placeholder route is `src/app/work/[slug]/page.tsx`.
3. **Phase 7 review** (PLAN.md section 9):
   - Contrast: `subtext` #8A8F98 is 3.1:1 (used at 15–16px in the footer and the Work page note), and accent text on canvas is 3.97:1 (active nav link). Lighthouse accessibility is 96 because of these. Propose fixes to Mahid; it's a design call.
   - Keyboard pass and focus order.
   - Real-phone checks that couldn't be done here: the copy button actually copying, and reduced motion.
   - Structured data and share-preview validation once a public URL exists.
4. **Content Mahid needs to provide** (ask when relevant; never invent):
   - Real case studies (MDX plus media).
   - Real resume text: replace `src/content/resume.ts` and set `resumePlaceholder = false`. The phone number stays off the website.
   - LinkedIn and X profile URLs (`site.social`). Placeholders are filtered out of `sameAs` and `llms.txt` automatically.
   - Optional: location or time zone and availability, for the FAQ and Person schema.
   - Showreel uploaded to Mux (playback ID).
   - Cover loop videos.
   - The domain.
5. **Milestone B: go live** (PLAN.md section 9):
   - Buy and connect the domain.
   - Set `NEXT_PUBLIC_SITE_URL` and `SITE_LIVE=true` (Production only), then redeploy.
   - Check robots, sitemap, llms, meta tags and share previews on the live site.
   - Set up Search Console, Bing Webmaster Tools and IndexNow.
   - Update social profiles with the one-line tagline from `site.tagline`.

## 9. Known caveats (intentional or documented)

- Unknown `/work/<slug>` URLs return HTTP **200 with a noindex tag and the 404 page**. This is Next.js Cache Components streaming behavior, documented in `node_modules/next/dist/docs/.../loading.md`, and search engines treat it as a 404.
- The first placeholder card (`grove-analytics-workspace`) has a **test loop** (a slow zoom made from its image) only to demo the video pipeline. Its framing differs slightly from the still image.
- Nav links are truly centered (about 17px right of Figma). The About page's Resume button aligns to the content column (Figma has it at an in-between x=741). Both were reported to Mahid with no objection.
- The JS budget was revised: Next.js + React need about 125 KB gz on every page, so the budget is **< 160 KB total, < 30 KB of our own code**. Heavy things (the Mux player) load on demand.
- The "M." favicon is a placeholder until Mahid designs a mark.

## 10. Your first steps

1. Read `AGENTS.md`, `PLAN.md` and `motion.md`.
2. In the repo, run `git fetch --all` and `git status`. Check which branches are merged into `origin/main` (`git branch -r --merged origin/main`). Work from the newest unmerged branch (`phase-5/motion` unless the stack has been merged).
3. Run `npm install`, then `npm run check`, and confirm it passes.
4. Ask Mahid three things in one short message:
   - Have the pull requests been opened or merged?
   - Is Vercel connected, and is there a preview link?
   - Is the new case study design ready?
5. Unless Mahid points elsewhere, propose starting with **open item 1 (hero photo speed on mobile)** on a new branch.
