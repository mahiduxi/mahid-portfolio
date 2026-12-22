<!--
  This project's notes (read first):
  - The MotionKit patterns below are implemented in src/lib/motion.ts, driven by data attributes
    (data-reveal, data-card, data-split, data-count, data-parallax). Server components stay
    server components; put <ScrollMotion /> at the end of a page's <main> (never in a layout:
    it must run after that page hydrates, and Next keeps previous pages mounted but hidden).
  - Anything on screen at load uses the CSS load utilities in globals.css (line-mask + load-line,
    load-rise, load-settle) so it starts on first paint; never hide the LCP image behind JS or a
    fade. Elements fully below the fold get their hidden state from JS, so nothing can strand.
  - Lenis runs only on large screens with a mouse/trackpad. Desktop gate here is 1024px.
  - Plan and decisions: motion-gsap-plan.md. Earlier CSS-only plan: motion.md.
-->

# Motion System Spec

Read this before writing any animation code in this project.

## Scope: desktop/web only

Everything in this spec targets the desktop/web viewport. Mobile gets the static or reduced-motion fallback by default — not a lighter mobile-specific animation pass — unless mobile motion was explicitly requested.

Gate parallax, the hero scroll-out, pinned/scrubbed sequences, magnetic buttons, and custom cursors behind a desktop condition (`desktop: '(min-width: 901px)'` in the `matchMedia` setup below). Reveal-on-enter and press/tap feedback are cheap and apply everywhere. Treat the desktop gate the same way as the `prefers-reduced-motion` gate — a condition that turns a category of motion off, not a smaller version of it.

## Stack

| Purpose                                     | Library              | Package                               |
| ------------------------------------------- | -------------------- | ------------------------------------- |
| Inertial scroll                             | Lenis                | `lenis` (v1.3+)                       |
| Scroll-linked animation, pinning, timelines | GSAP + ScrollTrigger | `gsap`                                |
| Text splitting                              | GSAP SplitText       | included in `gsap`                    |
| Signature easing curves                     | GSAP CustomEase      | included in `gsap`                    |
| React component/gesture animation           | Motion               | `motion` (import from `motion/react`) |
| Animated gradient backgrounds               | Paper Shaders        | `@paper-design/shaders-react`         |

Install: `npm i gsap lenis motion`
React projects also: `npm i @gsap/react` for the `useGSAP()` hook.

### MotionKit (ships with this skill — use it)

The skill bundles `assets/motion-kit.js` and `assets/motion-kit.css`: tested implementations of every pattern in this spec (boot, reveal, split headings, sticky sequences, stacking sections, horizontal tracks, theme shifts, parallax). Copy both into the project and build on them instead of re-deriving the patterns. Each one passed `scripts/scroll_audit.py` with zero late frames, no pin drift, no ordering errors, nothing left hidden, and no horizontal overflow, at both 1440px and 390px.

Hand-writing a sequence from scratch is how the bugs in the "stopping sections" section below get reintroduced. If a pattern MotionKit lacks is needed, extend MotionKit rather than writing a one-off.

### Licensing / package facts (do not get these wrong)

- GSAP is **100% free including all former Club plugins** (SplitText, ScrollTrigger, ScrollSmoother, CustomEase, MorphSVG, DrawSVG) since April 2025, commercial use included. All ship in the public `gsap` package under `dist/`.
- **Never** generate an `.npmrc` with a GreenSock auth token or point at `npm.greensock.com`. That guidance is obsolete.
- Framer Motion is now **Motion**. Import from `motion/react`, not `framer-motion`.
- Lenis is the `lenis` package. `@studio-freight/*` is retired. `smoothTouch` no longer exists — use `syncTouch`.
- Paper Shaders is pre-1.0 — **pin the exact version**.

**Verify, don't trust:** before installing, confirm a plugin file actually exists rather than assuming.
`npm view gsap version` then check the tarball contents, or `curl -sI https://cdn.jsdelivr.net/npm/gsap@<v>/dist/SplitText.min.js`.

### Do not use ScrollSmoother and Lenis together

Pick one. This project uses Lenis. ScrollSmoother wraps content in a transformed container which breaks `position: sticky`; Lenis wraps native scroll so sticky, anchor links, and keyboard scrolling keep working.

---

## The boot contract

Get this wrong and nothing runs, silently.

1. Libraries load with `defer` in `<head>`. Deferred scripts execute after parsing but **before** `DOMContentLoaded`.
2. Your motion script must therefore run **on `DOMContentLoaded`**, not inline at the end of `<body>`. An inline script at the end of body executes _during_ parsing — before any deferred library has loaded. `window.gsap` will be `undefined` and your bail-out will silently swallow the whole motion layer.
3. Any icon library that replaces placeholder elements with real markup (lucide, feather) must run **before** any GSAP selector that targets the produced elements.
4. **Lenis has exactly one driver.** When the GSAP ticker calls `lenis.raf()`, Lenis must have `autoRaf: false`. Two drivers advance the scroll twice per frame.

`MotionKit.boot()` implements all of this, plus two refresh guards explained under "Trigger hygiene".

```js
function initMotion() {
  /* everything */
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMotion);
} else {
  initMotion();
}
```

### Progressive-enhancement gate (mandatory)

Never write `.reveal { opacity: 0 }` unconditionally. If a CDN fails, an ad blocker eats a script, or JS is off, the page is blank.

The hidden state must depend on a class that is only present once the motion layer has _confirmed it booted_, with a watchdog that removes it if boot never happens:

```html
<script>
  document.documentElement.classList.add("motion");
  setTimeout(function () {
    var h = document.documentElement;
    if (!h.classList.contains("motion-ready")) h.classList.remove("motion");
  }, 2500);
</script>
```

```css
.reveal {
  opacity: 1;
  transform: none;
} /* safe default */
html.motion .reveal {
  opacity: 0;
} /* only once JS is proven alive */
```

The motion script sets `motion-ready` immediately after `gsap.registerPlugin(...)` succeeds. **P8 tests this by blocking the library requests.**

---

## Compositing cost — read this before blaming your animations

The most expensive things on a page are usually already in the CSS. Animating `transform` correctly does not help if every scrolled frame re-blends the viewport.

### Ranked offenders

| Cost   | Pattern                                                                             | Why                                                                       | Fix                                                                         |
| ------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Severe | `mix-blend-mode` on a `position: fixed` full-viewport layer (grain, vignette, tint) | Forces the compositor to re-blend the entire viewport **every frame**     | Alpha-channel recipe below, or `isolation: isolate` on the parent           |
| High   | Large-blur `box-shadow` (blur > ~60px) on many elements                             | Expensive to rasterize; scrolling generates new tiles                     | Reduce blur radius, or carry the shadow on a promoted pseudo-element        |
| High   | `backdrop-filter` on a sticky/translating header                                    | Re-samples what's behind it every frame _and_ every time the header moves | Lower the blur radius and raise the background alpha so less needs sampling |
| Medium | `filter:` on an element that is also transformed                                    | Can force re-filtering per frame if the layer isn't promoted              | Promote while visible, or bake the grade into the asset (CDN image params)  |
| Medium | `mix-blend-mode: overlay` on section-sized noise overlays                           | Same as above, scoped smaller                                             | Alpha recipe, or accept it                                                  |

### The alpha-noise grain recipe

Grain overlays are near-universal on this kind of page and are usually implemented with `mix-blend-mode: multiply`. You can get an identical result at compositor speed.

`feColorMatrix` flattens the turbulence to pure black and routes the noise into the **alpha** channel, so ordinary `normal` blending darkens exactly the way `multiply` did:

```css
body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: 0.05; /* ~1.4x the opacity you used with multiply */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

Measured on a real page: median frame time went from 33.3ms (~30fps) to 16.7ms (60fps).

### Scoped GPU promotion

`will-change` is not free. Promote only while the element's section is on screen, then hand the memory back:

```js
function promoteWhileVisible(sel, trigger) {
  var els = gsap.utils.toArray(sel);
  if (!els.length) return;
  ScrollTrigger.create({
    trigger: trigger || els[0],
    start: "top bottom+=200",
    end: "bottom top-=200",
    onToggle: function (self) {
      els.forEach(function (el) {
        el.style.willChange = self.isActive ? "transform" : "auto";
      });
    },
  });
}
```

---

## Motion tokens

Define once in global CSS. Never hardcode a duration or easing anywhere else.

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1); /* entering, default */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1); /* dramatic entrance */
  --ease-in-out: cubic-bezier(0.76, 0, 0.24, 1); /* moving on screen */
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1); /* panels, menus */

  --dur-press: 120ms;
  --dur-hover: 200ms;
  --dur-ui: 240ms;
  --dur-panel: 400ms;

  --dur-reveal: 700ms;
  --dur-hero: 900ms;
  --stagger: 70ms;
}
```

### One ease vocabulary across CSS and JS

Build the JS eases **from** the CSS tokens, so a hover and a scroll reveal on the same element decelerate identically. Mismatched curves between CSS and JS is the most common reason a site reads as assembled rather than designed.

```js
var E = { out: "power3.out", outStrong: "power4.out", inOut: "power3.inOut" }; // fallback
if (window.CustomEase) {
  gsap.registerPlugin(CustomEase);
  E.out = CustomEase.create("appOut", "0.23, 1, 0.32, 1"); // --ease-out
  E.outStrong = CustomEase.create("appExpo", "0.16, 1, 0.30, 1"); // --ease-out-expo
  E.inOut = CustomEase.create("appInOut", "0.76, 0, 0.24, 1"); // --ease-in-out
}
```

`CustomEase.create` accepts a four-number cubic-bezier string as well as an SVG path.

### UI time vs marketing time

Product UI must stay **under 300ms** — a 400ms dropdown feels broken. Marketing scroll reveals live at **600–900ms** — a 200ms hero reveal reads as cheap.

Applying UI timing to a hero is the single most common reason an animated landing page feels generic.

### Easing rules

- Entering → `--ease-out`. Exiting → `--ease-out`, shorter duration.
- Moving/morphing on screen → `--ease-in-out`.
- Hover/colour → plain `ease`. Constant motion → `linear`.
- **Never `ease-in` on anything a user is watching.** It delays the first frame, exactly where attention is.
- Exit is always faster than enter. Never symmetric.

---

## Scroll animation patterns

### 1. Reveal on enter (the workhorse)

```
from: opacity 0, y +28px  (24–40px range; never 100px+)
to:   opacity 1, y 0
duration: --dur-reveal ; ease: --ease-out ; start: "top 85%" ; once: true
clearProps: 'transform'   // or responsive layout stays frozen at the end state
```

Stagger sibling groups at **60–80ms**.

**Reveal groups, not elements.** A heading plus its paragraph is one unit; a card row is one staggered set. Animating every `<p>` individually is the signature of a page assembled by an agent.

**Vary the pattern per section** — some rise, some scale-fade from 0.97, some clip-reveal with `clip-path: inset()`. A page where all twelve sections use the identical reveal reads as mechanical no matter how good the single reveal is.

Blur-to-sharp (`filter: blur(6px) → 0`) is a real premium cue, but it is a **paint** operation. Use it on load, on one or two elements. Never on a scrubbed or scroll-triggered group.

### 2. Choosing the signature moment

Every page gets **one** moment that carries more weight than the rest. Pinning is _one_ way to build it, not the definition of it. Pick by brand:

| Brand character                | Signature pattern                                    |
| ------------------------------ | ---------------------------------------------------- |
| Product/SaaS, dense, technical | Pinned scrub — screens cross-fade as headings swap   |
| Editorial, warm, calm          | `clip-path` wipe reveals with slow inner-image drift |
| Bold, graphic, agency          | Full-bleed horizontal scroll section                 |
| Data/fintech trust             | Counter + chart draw-on, restrained everything else  |

A pinned section costs ~2 viewport heights of the user's scroll and usually forces a layout restructure. **If it doesn't earn that, don't pin.** Say so out loud rather than pinning because the spec implied you should.

### 3. "Stopping" sections: sticky first, pin second

A section that holds still while its content animates is where most scroll bugs live. Build it with **CSS `position: sticky`**, driven by a ScrollTrigger on the tall parent — this is `MotionKit.sequence()`:

```html
<section class="mk-seq" style="--mk-seq-length: 300vh">
  <!-- scroll length -->
  <div class="mk-seq__stage">...content that holds still...</div>
</section>
```

```js
MotionKit.sequence("#how", function (tl, hold) {
  tl.to(a, { opacity: 0, yPercent: -25 }).fromTo(
    b,
    { opacity: 0, yPercent: 25 },
    { opacity: 1, yPercent: 0 },
    "<",
  );
  hold(tl); // the section rests here
  tl.to(b, { opacity: 0, yPercent: -25 }).fromTo(
    c,
    { opacity: 0, yPercent: 25 },
    { opacity: 1, yPercent: 0 },
    "<",
  );
}); // a tail hold is added automatically
```

Why sticky beats `pin: true`:

- No pin-spacer and no swap between `position: fixed` and relative at the boundaries — the swap is where pin jitter comes from.
- The browser composites sticky on the scroll thread; a JS pin is applied a frame after the scroll it responds to.
- Section length is plain CSS, so other triggers can't measure the page before the pin's spacing exists.
- The desktop gate is CSS-only: below the breakpoint the stage is ordinary flow with nothing to undo.

Use ScrollTrigger `pin` (`MotionKit.pinSequence()`) only when sticky is impossible: an ancestor with `overflow: hidden/auto` you cannot change, or an element that must be reparented. When you do, create pins in top-to-bottom page order, keep `anticipatePin: 1`, and never put `transform`, `filter`, `will-change: transform`, or `contain: paint` on any ancestor of the pinned element — each one makes `position: fixed` resolve against that ancestor, and the pin scrolls away with the page.

**Rhythm inside a sequence:**

- **Holds between steps.** Without them the section is in constant motion and never arrives anywhere; that reads as "stuck" rather than "designed."
- **A tail hold at the end.** It keeps the stage stuck while the last transition settles, so a later change to scrub (or removing Lenis) can't reintroduce release lag. MotionKit adds it and marks it with the label `mk-tail`, which the audit reads.
- **`ease: 'none'` or `'power1.inOut'` inside scrubbed timelines.** Scroll position is already the timing curve. Strong out-eases (expo, power4) front-load each step, so every step starts with a jolt.

### 4. Scrub values — measured, and corrected

The previous version of this spec said `scrub: 0.6` with Lenis. **That was wrong, and it causes exactly the "stopping section isn't smooth" bug.** Measured on a sticky sequence and a ScrollTrigger pin, at ~1,500 and ~3,000 px/s:

| Setup                            | Animation complete when the section releases | Frames still animating after release | Stutter |
| -------------------------------- | -------------------------------------------- | ------------------------------------ | ------- |
| Lenis + `scrub: 1`               | 92–96%                                       | 34–38                                | 0%      |
| Lenis + `scrub: 0.6` (old rule)  | 95–97.5%                                     | 19–22                                | 0%      |
| Lenis + `scrub: 0.2`             | 98–99%                                       | 5–6                                  | 0%      |
| **Lenis + `scrub: true`**        | **100%**                                     | **0**                                | **0%**  |
| Lenis + `scrub: 0.6` + tail hold | 100%                                         | 0                                    | 0%      |
| No Lenis + `scrub: true`         | 100%                                         | 0                                    | **50%** |
| No Lenis + `scrub: 1`            | 91–96%                                       | 34–38                                | 0%      |

Late frames mean the content is still moving _after_ the stage has started scrolling away: the section lets go before its animation finishes. Lenis has already smoothed the input, so any numeric scrub adds a second lag on top that the section boundary doesn't wait for.

| Content                                                                                  | With Lenis    | Without Lenis     |
| ---------------------------------------------------------------------------------------- | ------------- | ----------------- |
| Anything bound to a sticky/pinned boundary: sequences, horizontal tracks, stacking cards | `scrub: true` | `0.6` + tail hold |
| Free-floating parallax with no boundary                                                  | `0.3`         | `0.8`             |

`MotionKit.scrub()` and `MotionKit.driftScrub()` return these. `scrub: true` without Lenis stutters (wheel steps arrive in chunks), which is why the old "never `true`" rule existed; it only ever applied to native scroll.

### 5. Transitions between sections

The seam between two sections is where a page reads as either one continuous piece or a stack of slides. Pick deliberately:

| Transition                                                                                                | Use when                                                | MotionKit                                |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ---------------------------------------- |
| **Stacking** — each section sticks, the next slides over it, the covered one recedes (scale 0.94 + shade) | Chapters of equal weight: features, case studies, steps | `stack()`                                |
| **Theme shift** — the page background changes colour as a section takes over                              | Moving between light and dark sections                  | `themeShift()`                           |
| **Handoff** — the next section's heading starts revealing during the previous sequence's tail hold        | Directly after a sticky sequence                        | `splitHeading()` with `start: 'top 95%'` |
| **Horizontal** — vertical scroll drives a sideways track                                                  | A gallery or timeline that is naturally a row           | `horizontal()`                           |

Rules that keep seams smooth:

- **Theme colour is time-based, never scrubbed.** A scrubbed colour on a full-viewport layer repaints every scrolled frame. `themeShift()` switches one fixed layer with a 700ms CSS transition when a section crosses 55% of the viewport.
- **Dim a covered section with an overlay's opacity, never `filter: brightness()`.** Opacity is composited; filter is a paint.
- **Inside a horizontal track, trigger items with `containerAnimation`** (pass the tween `horizontal()` returns) and use `left`/`right` start positions, not `top`.

### 6. Trigger hygiene

These are silent bugs: the page looks fine on first load and breaks while scrolling.

- **Refresh in page order, not creation order.** ScrollTrigger 3.15 refreshes triggers in the order they were created, and only sorts by page position if some trigger declares `refreshPriority`. A reveal created before a pin that sits above it is measured before the pin's spacing exists. Measured: it fired **1,350px early** — the exact length of the pin — while the pinned section was still on screen, then destroyed itself (`once: true`), so the user arrives to find the text already revealed. `MotionKit.boot()` calls `ScrollTrigger.sort()` on every `refreshInit`, which makes creation order irrelevant.
- **Never use the animated element as its own trigger.** ScrollTrigger measures it while `y` is still applied, so the start is off by that offset. Trigger on the parent or container. `MotionKit.reveal()` enforces this.
- **Keep positions honest when height changes without a resize.** Lazy images, fonts, accordions and injected content all move content below them. `MotionKit.boot()` watches the document height with a `ResizeObserver` and refreshes (debounced). Give images `width`/`height` so the change never happens in the first place.
- **No CSS `scroll-snap` with Lenis.** Two systems fight over the final scroll position.

### 7. Parallax

- Max **±60px** of travel on a full-viewport element.
- Background must move slower than foreground, never the reverse.
- **`yPercent` is relative to each element's own height**, so the raw numbers across a layered group will look wildly uneven and still be correct. Calibrate by measuring actual pixel travel, not by making the numbers look consistent.
- **Drifting a scaled image needs headroom.** An `object-fit: cover` image at scale 1 with ±3% drift exposes the frame edge. Rest it at ~1.12 so there is overflow to move through.
- **Composing a perpetual float with scroll parallax:** run the float on `y` and the parallax on `yPercent`. They are different properties, so GSAP merges them into one transform instead of overwriting each other. Two tweens both using `y` will fight.

### 8. Text reveals (SplitText)

```js
SplitText.create(el, {
  type: "lines",
  mask: "lines",
  linesClass: "sline",
  autoSplit: true,
  onSplit: function (self) {
    return gsap.from(self.lines, { yPercent: 108, duration: 1, stagger: 0.085, ease: E.outStrong });
  },
});
```

- `mask: "lines"` gives the clipped "rises out of nowhere" effect. Use it.
- **Split by lines, never characters** for anything longer than a short heading. Per-character reveals on a paragraph are unreadable and screen-reader hostile.
- **Where it's allowed:** the hero, plus the page's structural section headings. Never body copy, never repeated elements (cards, list items, steps). _(v1 said hero only; that was too strict — chapter markers each seen once earn it.)_
- `autoSplit: true` re-splits on font load and resize. Guard with a `played` flag inside `onSplit` or the reveal replays on every resize.
- Return the tween from `onSplit` so GSAP can clean it up.

#### The mask clips descenders — and the fix must be measured

`mask: "lines"` clips to the line box. Descenders (`g y p`) and any decorative underline positioned near the baseline get cut off. Add room inside the mask and pull the block back by the same amount:

```css
.hero h1 .sline {
  padding-bottom: 0.08em;
  margin-bottom: -0.08em;
}
html.motion .hero h1 {
  margin-bottom: -0.08em;
} /* compensation */
```

**Do not assume the compensation is needed.** On a real build the `h1` required it and the `h2`s did not — same technique, different result, because of how their margins interacted. Measure block heights against the pre-animation page (P8) and only add compensation where a delta actually appears.

### 9. Counters

Animate a proxy object, write into the text node, and **restore the exact original string on complete** — a formatted target like `$2.4B` or `4.9/5` will not survive `toFixed()` round-tripping. Reserve width with `tabular-nums`.

---

## What goes outside `matchMedia`

`gsap.matchMedia()` re-runs its callback on **every** breakpoint crossing and reverts what it created.

- **Scroll-linked animation** → inside. This is what matchMedia is for.
- **Load / intro timelines** → **outside**. A load animation must play exactly once; inside matchMedia the hero replays every time the viewport crosses 901px. Handle reduced motion there with a direct `matchMedia('(prefers-reduced-motion: reduce)').matches` check.

---

## Interaction patterns

| Element               | Spec                                                                                                                                                                                                                                                                                   |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Any pressable         | `:active { transform: scale(0.97) }`, `--dur-press`. Non-negotiable.                                                                                                                                                                                                                   |
| Primary button        | Fill **wipe**, not a background swap: a `::before` at `z-index: -1` scaling from `transform-origin: bottom`. It paints above the button's own background and below its text.                                                                                                           |
| Button icon           | `translateX(3px)` on hover — the arrow leans toward where it's taking you. Skip for non-directional icons (play, download).                                                                                                                                                            |
| Card hover            | `translateY(-4px)` + shadow via pseudo-element opacity. Lift the icon inside a beat later.                                                                                                                                                                                             |
| Link underline        | `scaleX` on a pseudo-element, `transform-origin` flipping left→right on leave                                                                                                                                                                                                          |
| Nav on scroll         | Hide on scroll down, reveal on scroll up. **rAF-throttle it** — the scroll callback fires per frame and a class toggle forces style recalc.                                                                                                                                            |
| Nav active state      | Mark the section currently in view via `ScrollTrigger` `onToggle` at `top 45% / bottom 45%`                                                                                                                                                                                            |
| `<details>` accordion | Cannot transition natively. `preventDefault` the summary click, animate `height` + `paddingBottom`, set `open` before opening / after closing, `clearProps` on complete, then `ScrollTrigger.refresh()`. Height is not composited, but for an accordion it's the only honest property. |
| Magnetic button       | `useSpring`, max 12px pull. Only if the brand is bold.                                                                                                                                                                                                                                 |
| Custom cursor         | Only if the brand justifies it. Never on touch.                                                                                                                                                                                                                                        |

**Gate every hover behind `@media (hover: hover) and (pointer: fine)`.** Touch fires hover on tap and leaves elements stuck. Add a `@media (hover: none)` block that zeroes transform-based hovers.

---

## Performance rules

1. **Audit existing CSS for compositing cost before writing any animation** (see the table above). This is rule one for a reason.
2. Animate `transform` and `opacity` only. Never `width`, `height`, `top`, `left`, `margin`, `padding`.
3. In Motion/React, the shorthand `x`/`y`/`scale` props run on the main thread. For load or scroll animation use the full string: `animate={{ transform: "translateY(0px)" }}`.
4. `will-change` only while the section is on screen — use `promoteWhileVisible`. **Never promote an ancestor of a pinned element**: it breaks the pin (see "Stopping sections").
5. `ScrollTrigger.config({ ignoreMobileResize: true })` — otherwise the mobile URL bar showing/hiding refreshes every trigger mid-scroll.
6. Shader canvases: cap DPR at 1.5, pause off-screen via IntersectionObserver.
7. Prefer CSS animations for anything predetermined — they run off the main thread.
8. Never animate `box-shadow` directly. Animate the opacity of a pseudo-element carrying it.
9. `ScrollTrigger.batch()` for 10+ elements sharing one reveal.
10. Below-fold images: `loading="lazy" decoding="async"` plus explicit `width`/`height`.

Budget: **60fps on a mid-range Android.** If your reference device is a MacBook Pro, you have not tested it.

---

## Accessibility (non-negotiable)

```js
gsap.matchMedia().add(
  {
    ok: "(prefers-reduced-motion: no-preference)",
    reduced: "(prefers-reduced-motion: reduce)",
    desktop: "(min-width: 901px)",
  },
  function (ctx) {
    if (ctx.conditions.reduced) {
      /* opacity only; no transform, parallax, pin, shader */ return;
    }
    /* full motion */
  },
);
```

- Reduced motion means **fewer and gentler**, not zero. Keep opacity fades.
- Reduced motion must never leave anything at `opacity: 0`, or a `clip-path` closed, or a class-driven state undrawn. **P8 asserts this.**
- Pinned sections must not trap keyboard focus.
- Verify anchor links, Space/PageDown, and find-in-page still work with Lenis running.
- All content present in the DOM without JS (see the boot contract).

---

## Anti-patterns — reject these on sight

| Never                                                                                       | Instead                                                                                                      |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `transition: all`, or the bare `transition: .2s` shorthand                                  | Name the exact properties                                                                                    |
| `scale(0)` entrance                                                                         | `scale(0.95)` + opacity. _(Exception: a bar chart growing from its baseline — zero height is a real state.)_ |
| `ease-in` on entering elements                                                              | `--ease-out`                                                                                                 |
| Re-animating on every scroll pass                                                           | `once: true`                                                                                                 |
| Same reveal on every section                                                                | Vary the pattern; reveal groups                                                                              |
| Reveal tween without `clearProps`                                                           | Frozen transforms break responsive layout                                                                    |
| Numeric `scrub` on sticky/pinned content while Lenis is running                             | `scrub: true` — Lenis already smooths; a numeric scrub keeps animating after the section releases            |
| `scrub: true` without Lenis                                                                 | `0.6` + tail hold — native wheel steps stutter at 1:1                                                        |
| ScrollTrigger `pin` where CSS sticky would work                                             | `MotionKit.sequence()` — no pin-spacer, no fixed/relative swap                                               |
| A sequence with no holds between steps                                                      | `hold(tl)` between steps, tail hold at the end                                                               |
| expo/power4 eases inside a scrubbed timeline                                                | `ease: 'none'` or `'power1.inOut'` — scroll position is already the timing                                   |
| `transform`/`filter`/`will-change`/`contain` on an ancestor of a pin                        | Move it elsewhere; the pin will drift with the page                                                          |
| Trigger is the element being moved                                                          | Trigger on its parent or container                                                                           |
| Relying on trigger creation order                                                           | `ScrollTrigger.sort()` on `refreshInit` (`MotionKit.boot()` does it)                                         |
| Lenis `autoRaf: true` plus a GSAP-ticker driver                                             | One driver: `autoRaf: false`                                                                                 |
| CSS `scroll-snap` alongside Lenis                                                           | Remove it                                                                                                    |
| Scrubbed background colour across sections                                                  | Time-based switch on one fixed layer (`themeShift()`)                                                        |
| `filter: brightness()` to dim a covered section                                             | An overlay's opacity                                                                                         |
| Lenis `duration` + easing                                                                   | `lerp` — a fixed duration keeps gliding after the wheel stops, which reads as lag                            |
| Split text on body copy or repeated elements                                                | Hero + structural headings only                                                                              |
| Load timeline inside `matchMedia`                                                           | Outside — it will replay on breakpoint crossings                                                             |
| Inline motion script at end of `<body>` with `defer`red libraries                           | `DOMContentLoaded`                                                                                           |
| `.reveal { opacity: 0 }` unconditionally                                                    | `html.motion .reveal { opacity: 0 }` + watchdog                                                              |
| Parallax on 6+ layers                                                                       | 2–4 layers, one section                                                                                      |
| Parallax, pin, hero scroll-out, magnetic buttons, or custom cursor running on mobile widths | Gate behind the desktop condition, same as reduced-motion                                                    |
| Scroll-jacking / forced snap                                                                | Let the user own the scroll                                                                                  |
| Hover transition > 300ms                                                                    | 200ms                                                                                                        |
| Symmetric enter/exit timing                                                                 | Exit ~half the enter duration                                                                                |
| `will-change` on everything                                                                 | Scoped to visible sections                                                                                   |

---

## Verification: `scripts/scroll_audit.py`

"Smoother" is not a claim to make without evidence. The skill ships an audit that loads the page in headless Chromium, drives real wheel input, and checks the bug classes in this spec:

```bash
pip install playwright && playwright install chromium   # once
python scripts/scroll_audit.py index.html                        # desktop
python scripts/scroll_audit.py index.html --viewport 390x844     # mobile
python scripts/scroll_audit.py http://localhost:5173 --json audit.json
```

| Check                                               | Catches                                                                                   |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `release-lag`                                       | Animation still running after its sticky/pinned section releases                          |
| `pin-drift`, `reverse-snap`                         | A held element moving, or jumping against the scroll direction                            |
| `pin-ancestor`, `sticky-ancestor`, `sticky-engaged` | Ancestors that break fixed pins or sticky; sticky that never sticks                       |
| `trigger-order`, `trigger-self`                     | Triggers measured in the wrong order, or while offset by their own tween                  |
| `refresh-storm`                                     | Repeated refreshes during a steady scroll                                                 |
| `hidden-after`, `clipped-after`                     | Content left at opacity 0, or masked lines that never revealed                            |
| `overflow-x`                                        | Horizontal overflow at _any_ scroll position (tracks move, so the end state isn't enough) |
| `fast-flick`, `anchor-jump`                         | Wrong end state after a very fast scroll; anchor links that miss                          |
| `css-conflicts`, `errors`                           | `scroll-behavior: smooth`, scroll-snap, overflow on html/body; console errors             |
| `frame-time`                                        | Frame stats across repeats, with the noise floor stated first                             |

Each check was validated by injecting its bug into a test page and confirming it fires, then removing the bug and confirming it passes. Exit code is 1 on any FAIL. Frame-time comes from software rendering: compare versions of the same page, never read it as absolute fps.
