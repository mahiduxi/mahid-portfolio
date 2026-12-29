# Motion plan (Phase 5) — for approval

**Status:** approved December 12, 2026 (darker orange hover, no page transitions) and implemented in Phase 5.

Figma has no motion specified (no prototype animations or animated layers on the Design page), so this plan comes from the site's purpose and the build so far.

## Principles

1. **Motion serves the work, not itself.** A portfolio is judged on the case studies. Motion guides the eye to them and confirms clicks, then gets out of the way.
2. **Frequent = fast or none.** Hover and press feedback (seen dozens of times a visit) stays under 200ms. Only things seen once per visit, like the hero on load, get more time.
3. **Exits are faster than entrances.** The system responds quickly when the visitor is done with something.
4. **Only `transform` and `opacity` move.** They run on the graphics card and never cause layout shift or jank.
5. **Zero added JavaScript.** Everything is CSS (keyframes, transitions, scroll-driven animation). No GSAP, Framer Motion, Lenis or smooth-scroll libraries. They would add 30–60 KB and make scrolling feel less native.
6. **Never hurt loading speed.** The largest image on a page (the hero and About photos) is never faded in, because that would delay Google's "Largest Contentful Paint" score.
7. **Reduced motion is respected.** Visitors who turn on "reduce motion" get no movement, only short fades (see M12).

## Scroll motion (current, December 2026)

Replaces M3 and M4 below, and the GSAP + Lenis version that was live for a short time
(pull request #52). Mahid's feedback on that version: laggy, too much motion, and titles and
cards rising or fading in looked unprofessional.

1. **Content never waits for motion.** No fade-ins, rises, masks, wipes or count-ups on text,
   titles or cards. Everything is fully visible the moment it's on screen.
2. **Native scrolling only.** No smooth-scroll library: Lenis kept the page gliding for 1.2
   seconds after the wheel stopped, which reads as lag.
3. **One effect:** films and photos ease from 104% to 100% inside their fixed frame, once
   (`animate-settle` on load, `data-settle` + `<SettleOnScroll />` on scroll).
4. **Measure scroll delay, not only frame rate.** The page must stop when the wheel stops.

## Custom cursor (December 28, 2026)

Asked for by Mahid, modelled on rachelchen.tech (`CustomCursor.tsx`). Mouse and trackpad only.

| Over                      | Cursor                                                      |
| ------------------------- | ----------------------------------------------------------- |
| The page                  | 18px solid accent circle                                    |
| Links and buttons         | Shrinks to 12px in 100ms; white on orange and black buttons |
| Case study cards          | Flat accent glass "View" button (82%, 6px blur), eye icon   |
| The coming soon card      | "Coming Soon" in the same color, solid, no icon             |
| Phones, tablets, contrast | The system's own cursor, or none                            |

It sits exactly on the pointer: no trailing or easing, which would read as lag. Mark an element
with `data-cursor="view"` or `data-cursor="soon"` to give it the button.

## Motion tokens (M1)

Added to `globals.css`, so every animation uses the same curves and timings.

| Token               | Value                             | Used for                                  |
| ------------------- | --------------------------------- | ----------------------------------------- |
| `--ease-out`        | `cubic-bezier(0.23, 1, 0.32, 1)`  | Anything entering, press release, reveals |
| `--ease-in-out`     | `cubic-bezier(0.77, 0, 0.175, 1)` | Things moving on screen (menu sheet)      |
| `--ease-soft`       | `ease`                            | Color changes on hover                    |
| `--duration-press`  | `160ms`                           | Button and card press feedback            |
| `--duration-hover`  | `150ms`                           | Color changes on hover                    |
| `--duration-ui`     | `250ms`                           | Menu, toast, small popovers               |
| `--duration-exit`   | `150ms`                           | Anything leaving                          |
| `--duration-reveal` | `600ms`                           | Scroll reveals, hero entrance             |
| `--duration-image`  | `600ms`                           | Image zoom on the showreel hover          |

Why custom curves: the browser's built-in `ease-out` is weak. These start fast, so the interface responds instantly, and settle softly.

## Proposed motion

### M2 — Press feedback on everything clickable

| Element                      | Motion                             |
| ---------------------------- | ---------------------------------- |
| Pill buttons, copy button    | Scale to 0.97 while pressed, 160ms |
| Case study card (whole card) | Scale to 0.99 while pressed, 160ms |
| Showreel play button         | Scale to 0.95 while pressed, 160ms |

**Why:** confirms the tap was heard, especially on phones where there's no hover. Already on buttons; this adds the card and aligns the timing.

### M3 — Hero entrance on Home (page load only)

| Element             | Motion                                              | Delay |
| ------------------- | --------------------------------------------------- | ----- |
| "Hello! I'm Mahid." | Fade in and rise 12px, 600ms, `--ease-out`          | 0ms   |
| Positioning line    | Same                                                | 80ms  |
| Photo               | **No fade.** Settles from 103% to 100% scale, 900ms | 0ms   |
| Nav bar             | No animation (it's on every page)                   | —     |

**Why:** a calm, confident first impression, under 0.7 seconds in total. The photo never fades, so loading speed isn't affected; it just "settles". The name starts at 0ms so the text that might count as the page's largest element isn't held back.

### M4 — Scroll reveals (subtle)

| Element                                                                                 | Motion                                         |
| --------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Section headings ("The work", "Here's your showreel!", "Let's Chat!", "Know me", "FAQ") | Fade in and rise 16px as they enter the screen |
| Each case study card                                                                    | Fade in and rise 24px as it enters the screen  |
| Showreel frame                                                                          | Fade in and rise 24px                          |

**How:** CSS scroll-driven animation (`animation-timeline: view()`), tied to scroll position: the element finishes appearing by the time it's about a quarter of the way into the screen.

- No JavaScript, and content is never hidden if something fails.
- Browsers that don't support it (Firefox today) show everything normally, with no animation.
- Because it's tied to scroll, scrolling back up reverses it slightly. That feels natural and never leaves content invisible.

**Not revealed:** body text, the About photo (it loads first on that page), the Resume page (a document should feel still), and anything already on screen when the page loads.

### M5 — Case study card hover (mouse and trackpad only)

| Element             | Motion                                                  |
| ------------------- | ------------------------------------------------------- |
| Cover image / video | None. The zoom was removed on December 23, 2026 (Mahid) |
| Line after the name | Grey becomes ink, 150ms                                 |

**Why:** signals "this whole card is clickable" without moving the layout. Phones never see hover effects (Tailwind already limits them to real pointers).

### M6 — Nav links and Contact button

| Element                 | Motion                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Nav links               | Color fades to 60% ink on hover, 150ms `ease`                                                                                         |
| Contact (accent) button | **Change:** hover darkens the orange slightly (new token `accent-hover`, about #D23203), instead of switching to black as it does now |
| Footer pills            | Border and text darken on hover, 150ms                                                                                                |

**Why:** the current orange-to-black hover is a big jump for something people pass over often. A slightly darker orange keeps the brand color and feels calmer. **Decision needed (D1):** keep black, or switch to darker orange?

### M7 — Mobile menu

| Moment       | Motion                                                                  |
| ------------ | ----------------------------------------------------------------------- |
| Open         | Sheet fades in and drops 8px into place, 250ms `--ease-out` (now 300ms) |
| Links inside | Fade and rise 8px, staggered 40ms apart (Work, About, Resume)           |
| Close        | Fade out, 150ms (faster than opening)                                   |

### M8 — "Copied!" message

| Moment | Motion                                     |
| ------ | ------------------------------------------ |
| Appear | Fades in and rises 4px, 200ms `--ease-out` |
| Hide   | Fades out, 150ms (after 2 seconds)         |

Already built; this aligns timing with the tokens.

### M9 — Cover loop videos

Fade in over 400ms (now 500ms) once the first frame is actually playing, so the switch from still image to video is invisible.

### M10 — Showreel play button

Hover: scales to 106% (now 110%, a bit much), 200ms. Press: 95%. When the player loads, it fades in over 200ms instead of popping in.

### M11 — Page transitions (recommendation: not for launch)

A short cross-fade between pages is possible with the browser's View Transitions feature. The React and Next.js support for it is still experimental in this version, so I recommend skipping it for launch and revisiting later. **Decision needed (D2):** agree to skip?

### M12 — Reduced motion

Replaces today's blanket "turn every transition off" rule with a gentler one:

| With "reduce motion" on | Behavior                                                 |
| ----------------------- | -------------------------------------------------------- |
| Hero entrance, reveals  | None: content is simply there                            |
| Movement and scaling    | None (including press scaling)                           |
| Color and opacity fades | Kept, at most 150ms (they help comprehension, no motion) |
| Loop videos             | Never play; the still image stays (already built)        |

## Deliberately not doing

| Effect                               | Why not                                                           |
| ------------------------------------ | ----------------------------------------------------------------- |
| Smooth-scroll libraries (Lenis etc.) | Fights native scrolling, hurts accessibility, adds JavaScript     |
| Parallax                             | Distracting, causes motion sickness, costly on phones             |
| Magnetic buttons                     | Decoration that competes with the work                            |
| Letter-by-letter text animations     | Slows reading of the most important words; bad for screen readers |
| Hide-on-scroll nav bar               | The nav is light and useful; hiding it adds motion every scroll   |
| Animated counters / numbers          | No metrics on these pages yet                                     |

## Fixes to what's already built

| Before                                            | After                                         | Why                                                |
| ------------------------------------------------- | --------------------------------------------- | -------------------------------------------------- |
| Tailwind's default `ease-out` everywhere          | `--ease-out` custom curve                     | The default curve feels sluggish at the start      |
| Buttons: one 200ms transition for color and press | Press 160ms `--ease-out`, colors 150ms `ease` | Press feedback should be faster than color changes |
| Card image zoom 700ms both ways                   | Removed (December 23, 2026)                   | The cover films already move                       |
| Mobile menu 300ms open and close                  | 250ms open, 150ms close                       | Snappier; closing shouldn't keep people waiting    |
| Play button hover scale 110%                      | 106%                                          | 110% reads as a jump, not a response               |
| Global reduced-motion rule kills every transition | Targeted rule (M12)                           | Reduced motion means gentler, not broken feedback  |
| Loop video fade 500ms                             | 400ms                                         | Shorter, still invisible                           |

## Budget and checks after implementation

- **JavaScript added: 0 KB.**
- Lighthouse on Home and Work, before and after: performance and layout-shift scores must not drop.
- Test on a real phone with "reduce motion" on and off.
- Slow-motion review in Chrome DevTools (Animations panel) for timing and easing.

## Decisions needed

- **D1:** Contact button hover: keep switching to black, or use a slightly darker orange?
- **D2:** Skip page transitions for launch?
- **Overall:** approve M1–M12 as written, or tell me which IDs to change or drop.
