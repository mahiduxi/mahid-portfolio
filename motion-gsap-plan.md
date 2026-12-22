# GSAP motion plan (for approval)

Status: approved and built, 22 Dec 2026. Implementation: `src/lib/motion.ts` + CSS load utilities in `globals.css`; rules in GSAP-MOTION.md.

Changes made while building:

- Page-load motion (hero lines, portrait and cover settle) is pure CSS, so it starts on first paint and can't slow loading.
- About portrait settles but has no scroll drift (drifting needs the photo enlarged, which would visibly jump when the script starts).
- The top card on Work settles and its text rises on load; the wipe plays for cards that scroll in.

## Direction

The site is calm and editorial: warm neutrals, big type, product films doing the talking. The motion should feel the same. Things settle into place as you arrive and nothing performs for attention. Per the motion skill's brand table, that means **clip-path wipe reveals with a slow drift inside the image**, not pinned or scroll-jacked sections. Pinning would cost the visitor about 2 screens of scrolling per section and get in the way of the case studies.

**Note on history:** the CSS entrance and scroll reveals were removed on 13 Dec (pull request #23). Those reveals ran backwards when you scrolled up and replayed every time. Everything here plays **once**, forward only, and never hides content if JavaScript fails.

## Signature moment: case study cards (Home and Work)

As each card scrolls in:

1. **The film opens:** the media opens from bottom to top (clip-path wipe, 0.9s), while the film inside settles from 106% to 100% scale.
2. **The text follows:** client name, title and "View Case Study" rise into place 80ms apart.

It's the one place where motion carries weight, because the cards are what the site exists to sell.

## Page by page

| Page / section                           | Motion                                                                                                                                                                                              | Kind      | Phones             |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------ |
| **Home: hero**                           | On load, once: "Hello! I'm Mahid." rises line by line from a mask (SplitText, 85ms stagger), the hero line follows, and the portrait settles from 104% to 100%. All of it is legible in under 1.4s. | load      | yes                |
| Home: hero, scrolling away               | The portrait drifts slightly slower than the page (parallax)                                                                                                                                        | parallax  | no                 |
| Home: "The work"                         | Heading rises                                                                                                                                                                                       | reveal    | yes                |
| **Home / Work: cards**                   | Signature wipe (above)                                                                                                                                                                              | clip-wipe | simplified fade-up |
| Home: Let's Chat                         | "Let's Chat!" and the email rise from a mask as one group                                                                                                                                           | reveal    | yes                |
| Work: showreel                           | Frame wipes open like the cards                                                                                                                                                                     | clip-wipe | fade-up            |
| About: statement                         | Lines rise from a mask on load                                                                                                                                                                      | load      | yes                |
| About: portrait                          | Settles from 104% to 100% and drifts slightly on scroll                                                                                                                                             | parallax  | settle only        |
| About: Know me, timeline                 | Heading and bio rise as one unit; Experience and Education columns follow 100ms apart                                                                                                               | reveal    | yes                |
| Case study: header                       | Title rises from a mask; the cover settles from 104% to 100% (kept visible so loading speed isn't hurt)                                                                                             | load      | yes                |
| Case study: role, timeline, platform row | Four items rise 60ms apart                                                                                                                                                                          | reveal    | yes                |
| Case study: each section intro           | Label, heading and paragraphs rise as one unit                                                                                                                                                      | reveal    | yes                |
| Case study: images and videos            | Rise 24px with a slow settle inside the frame                                                                                                                                                       | reveal    | rise only          |
| Case study: three-point rows             | Points rise 80ms apart                                                                                                                                                                              | reveal    | yes                |
| Sumivy: stats (13%, 12%, $2,408)         | Numbers count up once when they come into view                                                                                                                                                      | counter   | yes                |
| "View next case study"                   | Rises with a slight scale                                                                                                                                                                           | reveal    | yes                |

## Deliberately no animation

- **Nav bar and footer:** seen on every page; motion there gets tiresome.
- **Resume page:** a document to read and print, so it stays still.
- **Case study side outline:** a tool, already tracks the current section.
- **Mobile menu:** keeps its existing quick CSS open.
- **Body paragraphs inside sections:** they arrive with their heading, never word by word.

## Smoothness

- **Lenis smooth scrolling, desktop only.** It's what makes a GSAP site feel "smooth" rather than just animated. It's tuned to follow the wheel closely (`lerp 0.09`), so it doesn't glide on after you stop. It doesn't run on phones, where native touch scrolling is already smooth.
- **One easing curve** shared by CSS hovers and GSAP: `cubic-bezier(0.23, 1, 0.32, 1)`, the curve the site already uses.
- **Only position, scale, opacity and clip** are animated, so nothing reflows and the layout never shifts.

## Accessibility and safety

- **Reduce motion setting:** no movement, wipes or counters; content shows with a short opacity fade only.
- **Never stuck hidden:** hidden starting states only apply once the motion script has started. A safety timer (about 2s) shows everything if it never does, so content is never stranded invisible.
- **Search engines and AI tools:** all text is in the page from the first moment, so nothing changes for them.

## Fixes before animating

1. **Nav bar blur:** the sticky nav blurs whatever is behind it at 25px on every scrolled frame, the most expensive effect on the page. I'd lower it to 12px and make the background a little more solid, so it looks the same and costs less.
2. **Built-in smooth scrolling on case study pages:** it conflicts with Lenis, so I'd remove it and let Lenis do the side-outline jumps, landing below the nav bar.

## Cost and how I'll check it

- **Download size:** GSAP, ScrollTrigger, SplitText and Lenis add about 57 KB (compressed). They load after the page is visible, so the first load isn't slowed.
- **Speed scores:** Lighthouse stays at 100 for performance and SEO. If it doesn't, the change doesn't ship.
- **Scroll smoothness:** measured with the skill's scroll audit at desktop and phone widths, against today's baseline (Sumivy: median 8.3ms per frame).
- **No layout shift:** checked on every page.
