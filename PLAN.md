# Mahid's Portfolio: Development and Launch Plan

Sources reviewed: the Figma file (Design page: Homepage, Work, Case Study, About me; Case Study page: NiceCloud, Sumivy and APIONE drafts) and the Notion page "3. AI Assisted Workflows by Product Type". This plan follows that Notion workflow, using its **Landing Page or Marketing Site** track, with additions for a multi-page portfolio, video, and search and AI visibility.

The work happens in **two milestones**:

- **Milestone A: Public review.** Make the GitHub repository public and deploy `main` to a temporary `vercel.app` address. Anyone with the link can review the portfolio, including the dummy case studies. Keep search indexing disabled during review.
- **Milestone B: Portfolio launch.** Publish the real case studies and resume, connect the custom domain, then enable indexing, the sitemap and AI crawler access.

---

## 0. Decisions made

| #   | Decision                                        | What it means for the build                                                                                                                                                                                                                        |
| --- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **The AI designs the mobile version**           | The agent builds each section mobile-first, following the responsive spec in section 4. You review on your phone through each PR's preview link. Optionally, the approved mobile screens are pushed back into Figma later so Figma stays complete. |
| 2   | **Public repository and temporary website now** | Deploy `main` to Vercel with `SITE_LIVE=false` so the dummy case studies are visible for review and search indexing stays off. Enable indexing after the real content and custom domain are ready (section 7.1).                                   |
| 3   | **The domain gets bought later**                | The site address lives in a single environment variable (`NEXT_PUBLIC_SITE_URL`), so adding the domain later changes no code. Tip: buy it soon anyway, so nobody else takes it.                                                                    |
| 4   | **Hosting: decided below**                      | **Vercel** hosts the site and the small cover loops. **Mux** hosts the showreel. **Vercel Domains** is where to buy the domain. Reasons are in section 2.                                                                                          |
| 5   | **Allow AI crawlers, with the best setup**      | Full setup in section 7.3: let AI search and AI training bots read the site after launch, add `llms.txt`, and make sure no firewall blocks them by default.                                                                                        |

---

## 1. What we're building

| Route          | Figma source                                      | Notes                                                                                                                               |
| -------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `/` Home       | `Homepage - Updated` (677:98)                     | Small photo and name, intro, four case study cards (two per row), "Let's Chat" with an email copy button, footer                    |
| `/work`        | `Work - Updated` (677:344)                        | The same four cards. The showreel was taken off the page on December 28, 2026; its components are kept                              |
| `/work/[slug]` | `Case Study` (190:307) and the real drafts        | Sticky section nav on the left, title, cover, Role/Timeline/Platform row, TL;DR, text sections, image grids, "View next case study" |
| `/about`       | `About me` (190:246)                              | Statement, photo, bio, Experience, Education, FAQ, Resume button                                                                    |
| `/resume`      | `Resume` page                                     | An HTML page plus a downloadable `resume.pdf`                                                                                       |
| `/404`         | none, so the agent designs it in the site's style |                                                                                                                                     |
| System files   | n/a                                               | `sitemap.xml`, `robots.txt`, `llms.txt`, OG images, JSON-LD                                                                         |

There's no contact form, no login and no database. **The site can be fully static.** That's the biggest single reason it can be very fast.

---

## 2. Stack and hosting

| Layer            | Choice                                                                         | Why                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework        | **Next.js (App Router), TypeScript, every page statically generated**          | It matches the stack in the Notion workflow, Claude and Codex both know it well, and it works directly with Vercel                                                                                                                                                                                                                                                                                                                                                                            |
| Styling          | **Tailwind CSS v4** with semantic tokens                                       | This is what the Notion workflow specifies. The Motion Brew library also targets it                                                                                                                                                                                                                                                                                                                                                                                                           |
| Components       | Plain React components, **no shadcn/ui**                                       | The site needs about 10 components. shadcn would add weight for no gain                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Content          | **MDX files in the repo**, one per case study, with typed frontmatter          | Replacing a case study means adding one file. The agent can edit it, and nothing needs an outside CMS                                                                                                                                                                                                                                                                                                                                                                                         |
| Motion           | CSS transitions first; `motion` (motion/react) only where CSS can't do the job | Keeps the JavaScript small. No smooth-scroll library                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Images           | `next/image` (AVIF/WebP, responsive sizes, lazy loading, blur placeholders)    | Matters more than anything else for speed                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Site hosting** | **Vercel**                                                                     | It's in your Notion workflow, it connects to GitHub in one step, every PR gets its own preview link, it builds Next.js with no configuration, and analytics are built in. Start on the free Hobby plan. Hobby is meant for personal, non-commercial use. If you start using the site to sell freelance services, or traffic grows, move to Pro. Check Vercel's current terms at that point.                                                                                                   |
| **Cover loops**  | **Vercel, served from `public/`**                                              | Each loop is about 1 to 1.5 MB, and there are only a handful. Vercel's CDN serves them fast with no extra service or account.                                                                                                                                                                                                                                                                                                                                                                 |
| **Showreel**     | **Mux**, played with `@mux/mux-player-react`                                   | The showreel is long and large. Mux streams it at the right quality for each connection (adaptive streaming), makes the poster image automatically, and has an official React player that drops straight into Next.js. A YouTube or Vimeo embed would add their branding and a heavy script. It's pay-as-you-go and one showreel costs little, but check Mux's current pricing when you sign up. **Fallback if you want zero cost:** an unlisted YouTube video behind a click-to-play facade. |
| **Domain**       | **Buy it from Vercel Domains**                                                 | The domain connects to the site and gets HTTPS automatically, with no DNS setup. Cloudflare Registrar has slightly cheaper renewals but needs manual DNS, and Cloudflare blocks AI crawlers by default (see section 7.3).                                                                                                                                                                                                                                                                     |
| Analytics        | Vercel Web Analytics and Speed Insights                                        | No cookies, so no consent banner. Track case study clicks, email copies, resume downloads and video plays                                                                                                                                                                                                                                                                                                                                                                                     |
| Repo             | **Public GitHub repo**, with `main` as the production branch                   | Merge changes through pull requests. Base new feature branches on `main` once the existing phase branches are merged.                                                                                                                                                                                                                                                                                                                                                                         |

---

## 3. Findings from the Figma review

**Scope:** build only the four core frames on the Figma **Design** page: Homepage (190:148), Work (190:404), Case Study (190:307) and About me (190:246). The **"Draft"** section on that page (462:2341, alternative Homepage explorations) is **not to be built**.

**Figma update (December 12, 2026):**

- Accent color changed from #EE3801 to **#EA3804**. Tokens updated.
- Case study cards: the dark blurred panel with white text was replaced by a **flat warm-gray panel with dark text**. The logo chip now uses a 4% ink fill and is 36px. Cards 1 and 2 use #EDEBE6; card 3 uses a lighter #F2F0EA, so the tint is a per-case-study option (`cardTint`).
- Work page: the active nav link ("Work") is shown in the accent color.
- Hero, About, Case Study template and Showreel: unchanged.

**Original findings:**

The agent can work around all of these. Items 2 and 3 are optional Figma cleanup that makes the agent more accurate.

1. **No mobile or tablet layouts.** Every page is designed at 1440px only. **Decided:** the AI designs these, following section 4.
2. **Almost no variables.** Only `Subtext` (#8A8F98) is defined. The agent will extract colors, type sizes, spacing and radius from the frames into code tokens, and **you review the token file once** in Phase 1. Optional: add Figma variables for these so Figma and code stay in sync.
3. **Layer names are generic** (`Frame 2147239729` and so on), and the nav and footer are copied frames, not components. In code they'll be named components: `NavBar`, `Footer`, `CaseStudyCard`, `ButtonPill`, `MetaRow`, `SectionBlock`, `ImageGrid`, `NextCaseStudy`, `EmailCopy`. Optional: rename them in Figma to match.
4. **The case study section nav doesn't match the sections.** The nav reads "Overview, The problem, Research, User flows, Solutions, Final verdict". The headings read "Overview, Problem tried to solved, Discovery & exploration, Key decisions, The solution, What I learned". In code the nav is **generated from the real headings**, so it always matches. Fix the typo: "Problem tried to solved" should be "The problem I tried to solve".
5. **Placeholder inconsistencies:** every card says "Grove", the header says 2024 while the card says 2025, and so on. In code, the card and the page read the **same frontmatter**, so they can't disagree.
6. **The real case study drafts are 16,000px tall, mostly screen images.** Build them as **real HTML text plus images**, never as one exported long image.
7. **States not designed yet:** hover and focus states, "Copied!" feedback on the email button, the active nav item, the active section in the case study nav, the 404 page, video posters. The agent designs these in the site's existing style, and you review them on the preview.
8. **Accent contrast:** the new accent #EA3804 gives white text 4.15:1 (Contact button, 15px) and accent text on canvas 3.97:1 (active nav link, 15px). Both are just under the WCAG AA minimum of 4.5:1 for small text. To decide in Phase 7: keep it, or use a slightly darker shade for small text only.
9. **Motion spec:** the agent writes `motion.md` (what moves, how long, why) **for your approval** before the motion pass.

---

## 4. Responsive spec (how the AI designs mobile)

Rule for the agent: **build mobile-first.** Every section PR has to work at 375px **and** 1440px before it's done, and the PR includes screenshots at 375, 768 and 1440.

### 4.1 System

| Item                     | Rule                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Breakpoints              | Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, plus `2xl` 1440                                                   |
| Content width            | max 1260px, centered                                                                                                           |
| Side padding             | 20px (mobile) → 32px (`md`) → 48px (`lg`) → 90px (`2xl`, matching Figma)                                                       |
| Type                     | Fluid sizes with `clamp()`, so headings scale smoothly instead of jumping at breakpoints. Body text never below 16px on mobile |
| Spacing between sections | Fluid: about 64px on mobile up to 100 to 120px on desktop, as in Figma                                                         |
| Tap targets              | 44 × 44px or larger, with at least 8px between targets                                                                         |
| No horizontal scroll     | At any width from 320px to 1920px                                                                                              |

### 4.2 Component behavior

| Component                       | Desktop (Figma)                                                                                                                                                                                                             | Mobile (AI design)                                                                                                                                                                                                                                                                                    |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **NavBar**                      | Logo · centered links (active page in `accent`) · Contact pill                                                                                                                                                              | Sticky. Logo on the left; Contact pill and a menu button on the right. The menu opens a full-screen sheet with large links (Work, About, Resume), active page in `accent`. It locks scroll and closes on Escape, on a link tap, or with the close button. Focus stays inside the menu while it's open |
| **Hero**                        | Small photo, "Hello" and "I'm Mahid" on the left; Geist intro on the right                                                                                                                                                  | Stacked: photo beside the name, then the intro                                                                                                                                                                                                                                                        |
| **CaseStudyCard**               | 550×400 (11:8) cover film, two per row, with one line under it: name, short line, status and year. **The whole card is one link**. The fourth card is Visdo, "Coming Soon" (`src/content/coming-soon.ts`), and isn't a link | One per row. The status moves to a second line when it doesn't fit                                                                                                                                                                                                                                    |
| **Let's Chat**                  | 120px email with a copy icon                                                                                                                                                                                                | Fluid email size (`clamp`) so it fits on one line at 375px (about 30px). The copy button sits beside it, at least 44px. Tapping the email opens the mail app; the button copies                                                                                                                       |
| **Footer**                      | Credit on the left; LinkedIn, X and Dribbble pills on the right. Same width as the NavBar                                                                                                                                   | Stacked and centered, pills on top                                                                                                                                                                                                                                                                    |
| **About**                       | 900px column, label on the left and text on the right; Experience and Education side by side                                                                                                                                | Single column. Labels sit above text. Experience, then Education, stacked                                                                                                                                                                                                                             |
| **Case study: section nav**     | Sticky list on the left                                                                                                                                                                                                     | Below `xl`: a sticky, horizontally scrollable bar of section links under the nav, with the active section highlighted                                                                                                                                                                                 |
| **Case study: header and meta** | Title, cover, Role/Timeline/Platform in 3 columns                                                                                                                                                                           | Title, cover, then meta in a 3-column grid that stacks to 1 column below 400px                                                                                                                                                                                                                        |
| **Case study: text sections**   | Heading on the left (200px), body on the right (600px)                                                                                                                                                                      | Heading above body                                                                                                                                                                                                                                                                                    |
| **ImageGrid**                   | 1-up, 2-up, and 1 big + 2 stacked                                                                                                                                                                                           | 1-up stays. Others become a single column. Images keep their aspect ratio; nothing gets cropped awkwardly                                                                                                                                                                                             |
| **Showreel**                    | 1260×840                                                                                                                                                                                                                    | Full-width 16:9, poster with a large play button                                                                                                                                                                                                                                                      |

### 4.3 Responsive quality check (on every page)

Widths: 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920. Also a real iPhone and a real Android phone through the preview link. Check:

- Nothing overflows.
- Line lengths are comfortable: 45 to 75 characters for body text.
- Videos autoplay on iOS (muted, `playsinline`).
- Low Power Mode shows posters correctly.

---

## 5. Content model

Each case study is one file: `src/content/case-studies/<slug>.mdx` (start from `_TEMPLATE.md`). Image width and height are no longer typed by hand: `npm run media` records them.

```yaml
---
title: "Six analytics dashboards merged into one workspace"
slug: "grove-analytics-workspace"
client: "Grove"
clientLogo: "/case-studies/grove/logo.svg"
cardTint: "panel" # optional: panel (default) | panel-light
status: "Shipped" # Shipped | Concept | Handed Off
year: 2025
role: "Product Designer"
timeline: "2023 Q1 – Q3"
platform: "Web app"
summary: "One to two sentences: the problem, what I did, and the result." # feeds meta description, card, llms.txt
outcomes: ["-38% time to report", "6 tools → 1"] # measurable results, when available
cover:
  image: "/case-studies/grove/cover.jpg"
  video: "/case-studies/grove/cover.mp4" # optional; the card shows the image if missing
  videoWebm: "/case-studies/grove/cover.webm"
order: 1
draft: true # visible during review, hidden when SITE_LIVE=true
---
```

- **Now:** the three dummy case studies are marked `draft: true` for review on the temporary site and Vercel previews. Build the case study page after Mahid shares the redesign. The Figma Draft section remains out of scope.
- **Before launch:** add each real case study as a new MDX file and media folder with `draft: false`, then delete the dummies. No code changes.

---

## 6. Video plan

**Card cover loops (served by Vercel)**

- 6 to 10 second **seamless loops**, 1280px wide, **no audio track**, 24 to 30fps.
- Encode as **MP4 (H.264)** plus **WebM (VP9 or AV1)**. Aim for **under 1.5 MB each**, with 3 MB as the hard limit. The agent can provide a one-line `ffmpeg` command so you can export once and convert.
- Markup: `<video muted loop playsinline preload="none" poster="...">`.
- **Plays only while visible:** it starts when the card scrolls into view and pauses when it leaves, so off-screen videos never download.
- **Reduced motion and Data Saver:** show the poster and never play.
- **The poster image is required** for every loop (AVIF/WebP). It's the first thing visitors see, and it's what search engines index.

**The right half of each card**

- Since the December Figma update it's a **flat warm-gray panel** (`panel` #EDEBE6, or `panel-light` #F2F0EA) with dark text. There's no blur or noise anymore, so it costs nothing to render and no blurred background images need generating.

**Showreel (Mux)**

- Upload the showreel once to Mux and store its playback ID in the code.
- Show a poster with a play button. The Mux player loads **only when it's clicked**, so its script stays off the page until someone asks for it.

---

## 7. SEO, AEO and GEO plan

**SEO** gets you ranked on Google. **AEO** (answer engine optimization) gets you quoted directly in answers. **GEO** (generative engine optimization) gets you named by ChatGPT, Claude, Perplexity and Google AI Overviews. All three rely on the same base: **crawlable text, clear entities, structured data and consistent identity across the web.**

### 7.1 Public review and search indexing (the `SITE_LIVE` switch)

|                            | `SITE_LIVE=false` (public review) | `SITE_LIVE=true` (custom-domain launch)     |
| -------------------------- | --------------------------------- | ------------------------------------------- |
| `robots.txt`               | `Disallow: /` for every bot       | Allows search engines and AI crawlers (7.3) |
| Page meta                  | `noindex, nofollow` on every page | Normal indexing                             |
| `sitemap.xml` / `llms.txt` | Not published                     | Published                                   |
| Draft case studies         | Visible (for review)              | Hidden                                      |

For public review, use the production deployment’s temporary `vercel.app` URL with `SITE_LIVE=false`. Leave `NEXT_PUBLIC_SITE_URL` unset so the site uses Vercel’s production URL. For the custom-domain launch, set `NEXT_PUBLIC_SITE_URL` and `SITE_LIVE=true` in Vercel’s Production environment, then redeploy. Replace the template resume before enabling indexing.

### 7.2 Technical base (built in code)

- One `<h1>` per page and logical heading order. Semantic HTML.
- A unique `<title>` and meta description on every page (case study descriptions come from `summary`).
- Canonical URLs built from `NEXT_PUBLIC_SITE_URL`, so they're correct once the domain is added.
- **Open Graph and X cards:** an image generated automatically for each case study (`next/og`). This is what shows when your links are shared on LinkedIn, X and Slack.
- **Structured data (JSON-LD):**
  - `Person` on every page: name, "Product Designer", image, `sameAs` → your profiles, `knowsAbout` → SaaS, data-heavy products, dashboards, fintech.
  - `WebSite` on Home, `ProfilePage` and `FAQPage` on About.
  - `CreativeWork` on each case study, and `BreadcrumbList`.
- Descriptive alt text for every case study image.
- Readable URLs: `/work/grove-analytics-workspace`.

### 7.3 AI crawlers: what "allow" means, and the setup

**What it means:** companies like OpenAI, Anthropic, Perplexity and Google send automated readers ("crawlers") to websites. There are two kinds:

- **AI search crawlers** fetch your pages so the AI can **cite and link to you** when someone asks a question ("Who is a good SaaS product designer?"). This is the part that brings visibility and visitors.
- **AI training crawlers** collect public text to **train future models**. Allowing them means future models are more likely to already know who you are and what you do. The trade-off is that your public case study text becomes training data. For a portfolio, whose whole purpose is to be known, that's a good trade.

**The setup (applied at launch):**

1. **`robots.txt` allows both kinds.** Allowed bots include Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Perplexity-User, Google-Extended, Applebot and Applebot-Extended. Nothing is disallowed except internal paths.
2. **`llms.txt`** at the site root: a short markdown file with your one-line description, your specialties and a link plus summary for each case study. Generated automatically from the frontmatter, so it never goes stale. **`llms-full.txt`**: the full text of every case study in one file.
3. **No silent blocking:** Vercel's firewall settings get checked so AI bots aren't blocked (its AI-bot blocking is opt-in, so leave it off). If the domain ever moves behind Cloudflare, turn off its "Block AI bots" setting, which is on by default.
4. **Content AI tools can quote:** a TL;DR at the top of each case study, an FAQ on About, and the same one-line description used everywhere (7.4).
5. **Bing Webmaster Tools and IndexNow**, because Bing's index feeds ChatGPT search and Copilot.

### 7.4 Content structure that answer engines can quote

- **Use one sentence to describe yourself everywhere**, word for word on the site and every profile. For example: _"Mahid Mia is a product designer specializing in SaaS and data-driven products."_
- **Each case study opens with a TL;DR block in plain text:** problem, role, what you did, and the result (with numbers where possible).
- **About page:** location or time zone, availability, industries, and an FAQ ("What does Mahid specialize in?", "Is Mahid available for hire?", "How do I contact Mahid?").
- Keep text as text. No important words baked into images.

### 7.5 Off-site (launch day and after)

- **Google Search Console** and **Bing Webmaster Tools**: verify the domain and submit the sitemap. Turn on IndexNow.
- Update **LinkedIn, X, Dribbble, Behance, Read.cv/Contra and GitHub** with the same name, the same one-line description and a link to the site.
- Share each new case study on LinkedIn or Dribbble with a link back.

---

## 8. Performance targets

| Metric                                                        | Target (mobile)                                                                                                                                                                                                                                          |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lighthouse Performance / Accessibility / Best Practices / SEO | **95+ / 100 / 100 / 100** (the SEO score is checked with `SITE_LIVE=true`)                                                                                                                                                                               |
| LCP (largest content paint)                                   | **< 2.0 s**                                                                                                                                                                                                                                              |
| CLS (layout shift)                                            | **< 0.05**                                                                                                                                                                                                                                               |
| INP (response to input)                                       | **< 200 ms**                                                                                                                                                                                                                                             |
| JavaScript on Home (gzipped)                                  | **< 160 KB total**, of which **our own code < 30 KB**. Next.js 16 + React need about 125 KB on every page (measured December 2026), so the original 100 KB target wasn't reachable with this stack. Heavy extras like the Mux player load only on demand |
| First-load page weight on Home, before any video              | **< 1 MB**                                                                                                                                                                                                                                               |

How we hit them:

- Static pages on Vercel's CDN.
- The hero photo loads first (AVIF); everything else is lazy-loaded.
- Fonts self-hosted with `next/font`, 2 weights at most. Confirm the Figma font's license allows web use.
- Fixed dimensions on all media, so nothing shifts while loading.
- Server Components by default.
- A **Lighthouse budget check on every PR**.

---

## 9. Build phases

Every task follows the Notion core loop: **small task with acceptance criteria → agent proposes a plan → you approve → agent builds on its own branch → agent runs lint, type check and build → you review the diff and the Vercel preview (desktop and phone) → merge.**

### Milestone A: Public review

**Phase 1: Foundation (1 day)**

- [x] Make the GitHub repository public and merge the existing phase branches into `main` through pull requests.
- [ ] Verify the temporary Vercel production URL loads without signing in and serves `noindex` with `SITE_LIVE=false`.
- [ ] Next.js, TypeScript, Tailwind v4, ESLint, Prettier.
- [ ] `CLAUDE.md` and `AGENTS.md` (section 10).
- [ ] Tokens extracted from Figma, plus the fluid type and spacing scale from section 4.1. **You review the token file.**
- [ ] Self-hosted fonts, global styles, base layout.
- [ ] CI on every PR: lint, type check, build, Lighthouse budget.
- [ ] MCP connections: Figma, GitHub, and a browser tool for screenshots at 375 and 1440.

**Phase 2: Shell and shared components (1 to 2 days)**

- [ ] `NavBar` with the mobile menu sheet, `Footer`, `ButtonPill`, `EmailCopy`.
- [ ] `CaseStudyCard` (desktop split, mobile stacked) with poster and flat panel.
- [ ] 404 page.

**Phase 3: Pages, one section per PR, mobile-first (3 to 4 days)**

- [x] Home: Hero → Work list → Let's Chat.
- [x] Work: list → showreel (poster with "coming soon" until the Mux video exists).
- [x] About: statement, photo, bio, Experience and Education, Resume button. (FAQ moved to Phase 6, since it isn't in Figma.)
- [ ] **On hold until the design is updated:** case study template: header, meta, TL;DR, MDX sections, `ImageGrid`, sticky section nav (left list on desktop, scrollable bar on mobile), "View next case study".
- [x] Resume page (HTML, printable to PDF). Content is still the Figma template text and must be replaced.
- [ ] Downloadable `resume.pdf`, once the real resume content exists.

**Phase 4: Content and media pipeline (1 to 2 days)**

- [x] Case study files (`src/content/case-studies/*.mdx`) with validated frontmatter: the build stops with a clear message if a field is missing or wrong. Rendering the MDX body waits for the case study page design.
- [x] `draft` support tied to `SITE_LIVE`.
- [x] Image pipeline: AVIF/WebP, sizes, blur-up placeholders from `npm run media`.
- [x] `LoopVideo` component plus `npm run media:loop` encoder (MP4 + WebM, 1280px, no audio).
- [x] Mux showreel: poster + play button, player loads on click. Set `site.showreelPlaybackId` when the video is uploaded.
- [x] The 3 dummy case studies as drafts (the first one has a test loop to demo video).

**Phase 5: Motion pass (1 day)**

- [x] Agent writes `motion.md` (proposal ready for approval).
- [x] Approved and implemented (CSS only, 0 KB JavaScript). Lighthouse unchanged: Home mobile 96–98, desktop 100. Respect reduced motion. Animate only `transform` and `opacity`.

**Phase 6: SEO, AEO and GEO groundwork (1 day)** ✅

- [x] Per-page title, description, canonical URL, Open Graph and X card (`pageMetadata` in `src/lib/seo.ts`).
- [x] Share images generated from code: a site-wide one, plus one per case study styled like its card.
- [x] Structured data: Person + WebSite (Home), CollectionPage (Work), ProfilePage + FAQPage (About), CreativeWork + BreadcrumbList (case studies).
- [x] About page FAQ, written only from facts already on the site.
- [x] `sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`, all switched by `SITE_LIVE` (empty / 404 until launch).
- [x] Favicon and Apple icon (Mahid's homepage photo, cropped a little closer: `favicon.ico`, `icon.png` and `apple-icon.png` in `src/app/`).
- [x] Launch guards: the build stops if the resume is still template text, and it builds fine with zero published case studies.
- [x] Add real LinkedIn and X URLs (they then appear in `sameAs` and `llms.txt` automatically).
- [ ] Optional facts for the FAQ and Person data: location or time zone, availability for work.

**Phase 7: Review (1 to 2 days)**

- [ ] Home mobile LCP is 2.3–3.0s on Lighthouse's slow-4G test (target < 2.0s): investigate the hero photo (size, priority, blur placeholder).

- [ ] Responsive check from 4.3 on every page, with a real iPhone and Android phone.
- [ ] Lighthouse against section 8.
- [ ] Keyboard pass: focus rings, order, skip link, and a mobile menu focus trap.
- [ ] Contrast. The `Subtext` gray #8A8F98 **may fail WCAG AA for small text** on the light background, so verify it and darken slightly if needed.
- [ ] Validate structured data (Rich Results Test) and OG previews.
- [ ] Checks for common AI-agent mistakes: hardcoded colors, unoptimized images, libraries nobody asked for, heavy animation code.

### Milestone B: Launch on the custom domain

- [ ] Each real case study: write the MDX (TL;DR first), export images, cover loop and poster, and open one PR per case study for review on its preview.
- [ ] Delete the dummy case studies.
- [ ] Buy the domain on Vercel Domains and connect it (HTTPS is automatic; choose `www` or no-`www` and redirect the other).
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the domain and `SITE_LIVE=true`, then redeploy.
- [ ] Check on the live site: `robots.txt`, `sitemap.xml`, `llms.txt`, meta tags, OG previews, email copy, resume download, videos on a phone.
- [ ] Google Search Console and Bing Webmaster Tools: verify, submit the sitemap, turn on IndexNow.
- [ ] Update every social profile (7.5).

### After launch (ongoing)

- [ ] New case study = one MDX file and its media, one PR.
- [ ] Check Search Console and Speed Insights monthly.
- [ ] Every few weeks, ask ChatGPT, Perplexity and Google "Who is Mahid Mia, product designer?" and fix the source content if the answer is wrong.

---

## 10. Agent instructions

The live version is **[AGENTS.md](AGENTS.md)** (CLAUDE.md imports it, so Claude Code and Codex read the same rules). Update it whenever the agent repeats a mistake.

## 11. Still open (not blocking the build)

- **Domain name:** needed only for Milestone B.
- **Mux account:** needed only when the showreel is ready. Until then, a placeholder poster is shown.
- **Real case study content:** this is what triggers Milestone B.
