# Kappiness — Motion Design System

> **Status:** Single source of truth for every animation, transition, and scroll behavior in the project.
> **Companion to:** [DESIGN_BIBLE.md](DESIGN_BIBLE.md) §11 Animations · §12 Hover Effects · [COMPONENTS.md](COMPONENTS.md) · [ICONS.md](ICONS.md).
> **Rule:** **Framer Motion only.** No AOS, no GSAP, no CSS-only scroll libraries. Every animation in the app maps to one of the named variants or patterns below. If a new motion is needed, add it here first, then implement.

Kappiness motion serves **calm** and **clarity**. If an animation makes something feel urgent, playful, or attention-grabbing, it's wrong. Nothing spins, bounces, wobbles, or overshoots. Content fades. Content rises 8–16 px. That is almost the entire motion language.

---

## Table of Contents

**Part 1 — Foundations**
1. [Philosophy — premium & subtle rules](#1-philosophy--premium--subtle-rules)
2. [Framer Motion primitives used](#2-framer-motion-primitives-used)
3. [Duration tokens](#3-duration-tokens)
4. [Easing tokens](#4-easing-tokens)
5. [Universal motion rules](#5-universal-motion-rules)
6. [Reduced motion — the accessibility contract](#6-reduced-motion--the-accessibility-contract)

**Part 2 — Named variants library**
7. [Named variants — the reusable set](#7-named-variants--the-reusable-set)
8. [Stagger containers](#8-stagger-containers)

**Part 3 — Primitive patterns**
9. [Fade](#9-fade)
10. [Scale](#10-scale)
11. [Scroll Reveal](#11-scroll-reveal)
12. [Hover](#12-hover)
13. [Parallax](#13-parallax)

**Part 4 — Component / section motion maps**
14. [Page Load](#14-page-load)
15. [Hero](#15-hero)
16. [Buttons](#16-buttons)
17. [Cards](#17-cards)
18. [Accordion](#18-accordion)
19. [Testimonials](#19-testimonials)
20. [FAQ](#20-faq)
21. [Floating Cards](#21-floating-cards)

**Part 5 — Governance**
22. [Anti-patterns](#22-anti-patterns)
23. [Performance rules](#23-performance-rules)

**Part 6 — Appendices**
24. [Appendix A — Motion QA checklist](#appendix-a--motion-qa-checklist)
25. [Appendix B — Change log](#appendix-b--change-log)

---

## 1. Philosophy — premium & subtle rules

Six rules, in order of priority. If any two ever conflict, the earlier rule wins.

1. **Motion is invisible when it's right.** The user should feel calm, not entertained. If they notice the animation, it's overdone.
2. **Content fades and rises. That is the vocabulary.** 8–16 px of translateY plus opacity is 95 % of the language.
3. **One easing, one duration, per interaction.** Never mix eases mid-sequence.
4. **Reveal once, then rest.** No re-animating on scroll up. No infinite attention loops.
5. **Reduced motion is not a fallback — it's an equal implementation.** Every animation has a reduced-motion variant designed at the same time as the default.
6. **Performance is part of design.** Under 60 fps on a mid-range Android is a design bug, not a device issue.

---

## 2. Framer Motion primitives used

The project uses **only** these Framer Motion APIs. Any other primitive requires a doc update before use.

| Primitive | Use |
|---|---|
| `motion.div` / `motion.section` / `motion.article` / `motion.li` / `motion.button` / `motion.svg` | The animatable wrappers |
| `variants` prop | Named animation states — always defined outside the component in `src/animations/variants/` |
| `initial` / `animate` / `exit` | Lifecycle states |
| `whileHover` | Hover state (paired with `viewport` for desktop only) |
| `whileTap` | Touch feedback (used sparingly) |
| `whileFocus` | Focus feedback on inputs and buttons |
| `whileInView` | Scroll-triggered entrances |
| `viewport={{ once: true, amount: 0.15 }}` | Reveal thresholds — see §5 |
| `AnimatePresence` (with `mode="wait"` where applicable) | Exit animations (accordion, toast, modal) |
| `layout` / `layoutId` | Shared layout transitions (used only where content resizes — pricing tabs, if built) |
| `useScroll` + `useTransform` + `useSpring` | Scroll-linked motion (parallax on decorative background only — see §13) |
| `useMotionValue` | Cursor / manual coordination — rare |
| `useReducedMotion` | **Mandatory** wrapper for every non-trivial motion |
| `useInView` (from `framer-motion`) | When manual visibility control is needed outside `whileInView` |
| `useAnimate` / `useAnimationControls` | Imperative sequencing (hero entrance, sticky-CTA one-time pulse) |
| Custom easings as `cubic-bezier` arrays `[x, y, z, w]` | All non-linear easing — see §4 |

**Never used:**
- `type: "spring"` — reserved to exactly one place (sticky-CTA elastic appearance)
- `bounce`, `overshoot`, `damping < 20` — off-brand
- `dragConstraints` beyond native scroll-snap carousels — carousels use CSS, not Framer drag
- `Reorder` — no user-reorderable UI on a landing page

---

## 3. Duration tokens

Aligned to Design Bible §11.1. All values expressed in **seconds** (Framer Motion's unit).

| Token | Seconds | Use |
|---|---|---|
| `motion-instant` | `0.1` | Focus rings, toggles, checkbox tick |
| `motion-fast` | `0.18` | Buttons, links, hover state changes, error message enter |
| `motion-base` | `0.24` | Cards, chips, accordion answer fade, ambient hover |
| `motion-slow` | `0.32` | Section reveals, image parallax, card entrance |
| `motion-slower` | `0.48` | Hero staggered entrance, sticky CTA appearance, hero image reveal |
| `motion-slowest` | `0.8` | Background orb fade-in on page load, count-up animation |

**Bans:**
- No custom durations. If a design needs `0.29s`, snap to `0.32` (`motion-slow`) or `0.24` (`motion-base`).
- No durations below `0.1` — anything faster reads as a flicker.
- No durations above `0.8` for content — anything slower feels broken. Loop durations (orb rotation) are separate — see §5.

---

## 4. Easing tokens

Aligned to Design Bible §11.2. Expressed as `cubic-bezier` arrays for Framer Motion.

| Token | `cubic-bezier` array | Use |
|---|---|---|
| `ease-out-soft` | `[0.22, 1, 0.36, 1]` | **Default** for all entrances (fade in, fade-in-up, section reveals) |
| `ease-in-out-quiet` | `[0.4, 0, 0.2, 1]` | Hover state changes, accordion, tab switch |
| `ease-out-elastic` | `[0.34, 1.2, 0.64, 1]` | **Reserved.** Only the sticky-mobile-CTA appearance |
| `linear` | `"linear"` | Loops only (orb rotation, marquee if ever used) |
| `ease-in-cubic` | `[0.32, 0, 0.67, 0]` | Only for exit animations that need to accelerate away (accordion close, toast dismiss) |

**Bans:**
- No `spring` type outside the sticky-CTA appearance.
- No custom curves outside this table.
- No `anticipate` — nothing in Kappiness should back up before going forward.

---

## 5. Universal motion rules

Applied to every motion in the project unless explicitly overridden.

| Rule | Value | Note |
|---|---|---|
| Viewport threshold | `viewport={{ once: true, amount: 0.15 }}` | 15 % of the element visible before it animates in |
| Reveal margin | `viewport={{ margin: "-10% 0px 0px 0px" }}` (optional, per section) | Nudges reveals to fire slightly before scrolling fully into view |
| Reveal repetition | `once: true` | **Never** re-animate on scroll up — Design Bible §11.3 |
| Direction of entrance | `y: 8–16 → 0` and/or `opacity: 0 → 1` | No `x` translation for entrance unless a horizontal grid step is being staged |
| Distance of entrance | 8 px (small icons/chips) · 12 px (default) · 16 px (large images) | Larger movement reads as "slide", not "settle" |
| Stagger delay between siblings | 40–80 ms depending on child count (see §8) | Never more than 100 ms — feels laggy |
| Max children in one stagger group | 6 | Beyond that, snap the rest together to avoid perceived lag |
| Concurrent animations budget | Max 1 hero-scale sequence + 2 ambient loops per viewport | More = jank on mid-range Android |
| GPU-accelerated properties only | `transform`, `opacity` | Never animate `width`, `height`, `top`, `left`, `background-position` |
| Height animation exception | Accordion panel uses `height: auto` via Framer's built-in (via layout or manual) | See §18 for the exact technique |
| Focus behavior | Never suppress `:focus-visible` during animations | Animation must not delay keyboard interactivity |

---

## 6. Reduced motion — the accessibility contract

`useReducedMotion()` from Framer Motion is the **first hook of every motion component**. Design Bible §11.7 and §23.5 make this non-negotiable.

Behavior when `prefers-reduced-motion: reduce` is set:

| Default | Reduced-motion variant |
|---|---|
| Fade + `translateY(12 px)` reveal | Fade only, no translate, duration → `motion-fast` |
| Fade + `scale` entrance | Fade only, no scale |
| Card hover `translateY(-4 px)` + shadow | Shadow-only change, no translate |
| Button hover `translateY(-1 px)` | Fill color darkens, no translate |
| Accordion expand (height animation) | Snap to open, opacity fade only, no height animation |
| Sticky-CTA elastic slide-up + one-time pulse | Instant appearance, no pulse |
| Background orb rotation + drift loops | **Static** — no motion at all |
| Testimonial star cascade | Snap all 5 stars in together |
| Statistic count-up | Snap to final number |
| Hero staggered entrance | All hero children fade in together at `motion-fast` |
| Any `whileHover` with `scale > 1` | Scale disabled, only fill/border changes |

**Implementation rule:** every animated component either (a) reads `useReducedMotion()` and conditionally sets its variant, or (b) uses a variant that already respects `prefers-reduced-motion` (opacity-only variants do). Never ship a component that has one path only.

---

## 7. Named variants — the reusable set

All variants live in `src/animations/variants/`. Never re-declared inline. Names below are the canonical exports.

### 7.1 Entrance variants (children)

| Variant name | Initial | Animate | Duration | Easing | Use |
|---|---|---|---|---|---|
| `fadeIn` | `{ opacity: 0 }` | `{ opacity: 1 }` | `motion-slow` | `ease-out-soft` | Pure fade — captions, overlays |
| `fadeInUp` | `{ opacity: 0, y: 12 }` | `{ opacity: 1, y: 0 }` | `motion-slow` | `ease-out-soft` | **Default reveal** for any content block |
| `fadeInUpSm` | `{ opacity: 0, y: 8 }` | `{ opacity: 1, y: 0 }` | `motion-base` | `ease-out-soft` | Small elements — chips, badges, stats |
| `fadeInUpLg` | `{ opacity: 0, y: 16 }` | `{ opacity: 1, y: 0 }` | `motion-slower` | `ease-out-soft` | Hero image, section anchors |
| `fadeInDown` | `{ opacity: 0, y: -8 }` | `{ opacity: 1, y: 0 }` | `motion-fast` | `ease-out-soft` | Toast, error message inside form |
| `scaleIn` | `{ opacity: 0, scale: 0.96 }` | `{ opacity: 1, scale: 1 }` | `motion-slow` | `ease-out-soft` | CTA button cluster, floating badges |
| `scaleInPop` | `{ opacity: 0, scale: 0.6 }` | `{ opacity: 1, scale: 1 }` | `motion-fast` | `ease-out-soft` | Checkbox tick, success `CheckCircle2` |
| `fadeInScale` | `{ opacity: 0, scale: 0.98 }` | `{ opacity: 1, scale: 1 }` | `motion-slower` | `ease-out-soft` | Hero CTA cluster |
| `blurIn` | `{ opacity: 0, filter: "blur(8px)" }` | `{ opacity: 1, filter: "blur(0)" }` | `motion-slower` | `ease-out-soft` | Hero portrait only — used sparingly |

### 7.2 Exit variants

| Variant name | Exit | Duration | Easing | Use |
|---|---|---|---|---|
| `fadeOut` | `{ opacity: 0 }` | `motion-fast` | `ease-in-cubic` | Toast dismiss, tooltip close |
| `fadeOutDown` | `{ opacity: 0, y: 4 }` | `motion-fast` | `ease-in-cubic` | Error message dismiss |
| `scaleOut` | `{ opacity: 0, scale: 0.96 }` | `motion-fast` | `ease-in-cubic` | Modal close, dialog exit |
| `slideDown` | `{ opacity: 0, height: 0 }` | `motion-fast` | `ease-in-cubic` | Accordion close (Design Bible: 220 ms) |

### 7.3 Interaction variants (whileHover / whileTap / whileFocus)

| Variant name | State | Values | Duration | Easing |
|---|---|---|---|---|
| `hoverLiftSm` | `whileHover` | `{ y: -1 }` | `motion-fast` | `ease-in-out-quiet` |
| `hoverLift` | `whileHover` | `{ y: -4 }` | `motion-base` | `ease-in-out-quiet` |
| `hoverPortraitScale` | `whileHover` | `{ scale: 1.02 }` | `motion-base` | `ease-in-out-quiet` |
| `tapSoft` | `whileTap` | `{ scale: 0.98 }` | `motion-instant` | `ease-in-out-quiet` |
| `focusRingPop` | `whileFocus` | `{ scale: 1.005 }` | `motion-instant` | `ease-in-out-quiet` — used only if the design calls for it; usually the CSS `:focus-visible` shadow handles this without JS |

### 7.4 Loop variants

| Variant name | Values | Duration | Easing | Use |
|---|---|---|---|---|
| `orbRotate` | `{ rotate: [0, 360] }` | 60–90 s | `linear` | Background orbs — Design Bible §11.5 |
| `orbDrift` | `{ x: [0, -8, 0], y: [0, 4, 0] }` | 12 s (alternate) | `ease-in-out-quiet` | Background orbs |
| `stickyPulse` (one-shot) | `{ boxShadow: ["…rest…", "…pulsed…", "…rest…"] }` | 1.2 s | `ease-in-out-quiet` | Sticky mobile CTA — Design Bible §11.6 (fires once, 800 ms after appearance) |

---

## 8. Stagger containers

Parent wrappers that orchestrate children. Design Bible §11.3.

| Container variant | `staggerChildren` | `delayChildren` | Use |
|---|---|---|---|
| `staggerContainerFast` | `0.04` | `0` | Dense grids — Issues (empathy), Trust bar stats, star cascade in a testimonial |
| `staggerContainer` | `0.06` | `0` | **Default** — service cards, psychologist cards, feature cards |
| `staggerContainerSlow` | `0.08` | `0.1` | Testimonial grid, Pricing plan grid |
| `staggerContainerHero` | `0.12` | `0` | Hero cluster (see §15 for the exact sequence with per-child delays) |
| `staggerContainerFloating` | `0.08` | `0.2` | Floating UI cards over hero — enter after portrait |

Rules:
- **Max 6 children stagger with distinct delays.** Beyond 6, everything after snaps together at the 6th child's timing.
- **Never nest stagger containers deeper than 2 levels.**
- **Stagger belongs to `whileInView`**, not `initial → animate` on mount, for anything below the hero.

---

## 9. Fade

The most-used primitive in the system. All fades use opacity only unless combined with `translateY` (fade-up) or `scale` (fade-scale).

| Fade pattern | Variant | Duration | Easing | Trigger |
|---|---|---|---|---|
| Pure fade in | `fadeIn` | `motion-slow` | `ease-out-soft` | `whileInView` or `animate` |
| Fade up (default reveal) | `fadeInUp` | `motion-slow` | `ease-out-soft` | `whileInView` |
| Fade up small | `fadeInUpSm` | `motion-base` | `ease-out-soft` | `whileInView` |
| Fade up large (hero image) | `fadeInUpLg` | `motion-slower` | `ease-out-soft` | `whileInView` |
| Fade down (top-of-viewport enter) | `fadeInDown` | `motion-fast` | `ease-out-soft` | `animate` on mount |
| Fade with blur (hero portrait rare) | `blurIn` | `motion-slower` | `ease-out-soft` | `animate` on mount |
| Fade out (universal exit) | `fadeOut` | `motion-fast` | `ease-in-cubic` | `AnimatePresence` |

Framer Motion pattern (for reference): wrap element in `motion.div` with the variant, pass `initial="hidden"` `whileInView="visible"` (or `animate="visible"` for on-mount), and `viewport={{ once: true, amount: 0.15 }}`.

Reduced motion: all fade-up / fade-scale / fade-blur collapse to `fadeIn` at `motion-fast`.

---

## 10. Scale

Scale is used sparingly. Only for CTA clusters, floating cards, checkbox tick, and video play triggers.

| Scale pattern | Variant | Duration | Easing | Use |
|---|---|---|---|---|
| Ambient scale in | `scaleIn` (0.96 → 1) | `motion-slow` | `ease-out-soft` | CTA button cluster on load, floating cards |
| Fade-scale (hero CTA) | `fadeInScale` (0.98 → 1) | `motion-slower` | `ease-out-soft` | Hero CTA cluster after subheading |
| Pop-in (small) | `scaleInPop` (0.6 → 1) | `motion-fast` | `ease-out-soft` | Checkbox tick, success icon, per-field validation check |
| Hover portrait | `hoverPortraitScale` (1 → 1.02) | `motion-base` | `ease-in-out-quiet` | Psychologist portrait inside card mask |
| Video play hover | inline (1 → 1.05) | `motion-base` | `ease-in-out-quiet` | `Play` glyph in testimonial video |
| Tap feedback | `tapSoft` (1 → 0.98) | `motion-instant` | `ease-in-out-quiet` | Buttons on touch devices |

**Rules:**
- **Never scale above 1.05 on hover.** Design Bible §12.1.
- **Never scale below 0.6 for a pop-in entrance.** Anything smaller reads as broken.
- Origin: `transform-origin: center` unless the design explicitly needs asymmetric growth (never so far).
- Reduced motion: all scales replaced with opacity-only fades.

---

## 11. Scroll Reveal

The single most-used interaction in the app. Every section below the fold uses one of these.

| Reveal pattern | Variant + container | Distance | Duration | Stagger | Trigger |
|---|---|---|---|---|---|
| **Standard section reveal** | `fadeInUp` inside `staggerContainer` | 12 px | `motion-slow` (children) | 60 ms | `whileInView`, `once: true`, `amount: 0.15` |
| Dense grid reveal (Issues, Trust bar) | `fadeInUpSm` inside `staggerContainerFast` | 8 px | `motion-base` | 40 ms | `whileInView`, `amount: 0.2` |
| Testimonial / Pricing grid | `fadeInUp` inside `staggerContainerSlow` | 12 px | `motion-slow` | 80 ms | `whileInView`, `amount: 0.15` |
| Hero image reveal | `fadeInUpLg` | 16 px | `motion-slower` | — | `animate` on mount (not scroll-triggered) |
| Section anchor / label / heading | `fadeInUp` (0, 80, 160 ms delays) | 12 px | `motion-slow` | manual delays | `whileInView`, `amount: 0.15` |
| Statistic count-up | Number ramps 0 → target | — | `motion-slowest` (0.8 s) | — | `whileInView`, `amount: 0.3` |

**Framer Motion pattern:** every scroll-reveal element uses `whileInView="visible"` with the shared `viewport` config from §5. `initial="hidden"` mirrors the variant's hidden state.

**Trigger threshold:** the element must be **15 % visible** before it animates. Prevents animations firing above-fold on tall hero-adjacent content.

**Once-and-done:** every reveal uses `once: true`. Design Bible §11.3 explicitly forbids re-animating on scroll up — feels twitchy.

---

## 12. Hover

Desktop-only (touch devices have no hover state). Design Bible §12.

| Hover target | Variant / property change | Duration | Easing | Notes |
|---|---|---|---|---|
| Primary button | `hoverLiftSm` (y: -1) + fill `sage-500 → sage-600` + shadow `cta-rest → cta-hover` | `motion-fast` | `ease-in-out-quiet` | See COMPONENTS §1.5 |
| Secondary button | Border → `sage-400`, fill → `sage-50` | `motion-fast` | `ease-in-out-quiet` | No lift |
| Tertiary link | 3 px-offset underline appears, color `sage-600 → sage-700` | `motion-fast` | `ease-in-out-quiet` | Underline drawn via `text-decoration` transition, no motion needed |
| Card (interactive) | `hoverLift` (y: -4) + shadow `card-rest → card-hover` + border fade to 0 | `motion-base` | `ease-in-out-quiet` | Design Bible §7.2 |
| Card (info-only, e.g., Issue Card) | Border + fill tint change only, no lift | `motion-fast` | `ease-in-out-quiet` | Issues must stay grounded |
| Psychologist portrait inside card | `hoverPortraitScale` (1 → 1.02) inside `overflow: hidden` mask | `motion-base` | `ease-in-out-quiet` | Card wrapper still lifts −4 px |
| FAQ accordion (closed) | Fill `cream-raised → cream-sunken`, chevron color darkens | `motion-fast` | `ease-in-out-quiet` | No lift, no scale |
| Nav link | Underline appears + color darkens | `motion-fast` | `ease-in-out-quiet` | Same as tertiary link |
| Footer icon link | `opacity 0.7 → 1` | `motion-fast` | `ease-in-out-quiet` | Applies on the dark footer variant |
| Video-play `Play` glyph | Scale `1 → 1.05` + fill deepen | `motion-base` | `ease-in-out-quiet` | The only scale > 1.02 allowed on hover |
| Rating star (non-interactive) | — | — | — | No hover state; stars are display, not input |

**Rules:**
- Only these properties can hover-animate: `background`, `color`, `border-color`, `box-shadow`, `transform: translateY(-1..-4px)`, `opacity`, `scale (max 1.05, only Play glyph)`.
- **No rotation** on hover.
- **No filter changes** on hover (except grayscale-to-color reveal on B&W media logos in the trust bar).
- Touch devices: use `@media (hover: hover) and (pointer: fine)` to suppress hover variants entirely. Provide `whileTap` for touch feedback instead.

---

## 13. Parallax

Parallax is **strictly limited**. Design Bible §11.5 and §11.8 forbid it on hero image and on scroll-linked orbs. Only three parallax uses are approved.

| Approved parallax use | Element | Technique | Range | Notes |
|---|---|---|---|---|
| **Section-background decorative shape drift** | `bg-orb-*.svg` sitting inside a section island | `useScroll({ target, offset: ["start end", "end start"] })` → `useTransform(scrollYProgress, [0, 1], [-40, 40])` (px) → apply to `y` via `motion.div` | ±40 px max | Only on desktop `≥ 1024 px`. Disabled entirely on mobile and under `prefers-reduced-motion` |
| **Deep-page section anchor illustration** | Custom illustration (`illus-service-*-anchor.svg`) inside a large "island" | Same `useScroll` + `useTransform`, opacity 0.9 → 1 across scroll | ±20 px max | Subtle, ambient — must not draw attention |
| **Testimonials carousel horizontal auto-motion** | Marquee-style testimonial strip *only* if content is safely paused on hover and respects reduced motion | Framer `animate={{ x: [0, -N] }}` with `repeat: Infinity`, `ease: "linear"` | Continuous, ~40 s per full loop | Disabled on `prefers-reduced-motion`; paused on hover/focus |

**Forbidden parallax uses:**
- ❌ Hero image parallax
- ❌ Hero orb scroll-linked motion (only auto-drift is allowed — see §7.4 `orbDrift`)
- ❌ Full-viewport background-image parallax
- ❌ Text parallax
- ❌ Multi-layer parallax on cards
- ❌ Parallax on any element under `prefers-reduced-motion`

**Performance:** parallax uses `useSpring(scrollYProgress, { stiffness: 100, damping: 20, mass: 0.5 })` to smooth the scroll-linked value before piping through `useTransform`, preventing jitter on mid-range Android scroll events.

---

## 14. Page Load

The choreography of the first paint. Design Bible §11.4 defines the hero sequence — this section extends it with the full app-shell load.

### 14.1 Order of appearance (top → bottom)

| Order | Element | Variant | Delay | Duration | Notes |
|---|---|---|---|---|---|
| 0 (frame 0) | Navbar | `fadeIn` | 0 | `motion-fast` | Fades in with the page — never delayed, never staggered |
| 1 (0 ms) | Hero background orbs | `fadeIn` | 0 | `motion-slowest` (0.8 s) | Orbs bloom in slowly during the hero entrance so they never compete with content |
| 2 (0 ms) | Hero eyebrow overline | `fadeInUpSm` | 0 | `motion-base` | Design Bible §11.4 step 1 |
| 3 (120 ms) | Hero headline | `fadeInUp` | 0.12 s | `motion-slower` | Step 2 |
| 4 (200 ms) | Hero image | `fadeInUpLg` | 0.20 s | `motion-slower` (0.6 s override for the image) | Step 6 — image starts earlier so it doesn't feel late |
| 5 (280 ms) | Hero subheading | `fadeInUpSm` | 0.28 s | `motion-base` | Step 3 |
| 6 (440 ms) | Hero CTA cluster | `fadeInScale` | 0.44 s | `motion-slow` | Step 4 |
| 7 (580 ms) | Hero trust chips | `fadeInUpSm` inside `staggerContainerFast` (40 ms per chip) | 0.58 s | `motion-base` | Step 5 |
| 8 (720 ms) | Floating UI cards | `fadeInUpSm` inside `staggerContainerFloating` (80 ms per card) | 0.72 s | `motion-base` | See §21 |
| 9 (after mount) | Nav trust chip (desktop) | `fadeInUpSm` | 400 ms after mount | `motion-base` | Design Bible §9.4 |
| 10 (after 20 % scroll) | Sticky mobile CTA | `stickyElastic` (see §16) | Instant on scroll trigger | `motion-slower` (elastic) | Design Bible §11.6 |
| 11 (800 ms after sticky appears) | Sticky CTA one-time pulse | `stickyPulse` | 0.8 s after appearance | 1.2 s | One cycle only |

### 14.2 Rules

- The entire hero sequence completes by **~1.3 s**. Anything longer feels slow.
- No content below the fold animates on load — only on `whileInView` as the user scrolls.
- If the user lands with a URL fragment (`/#pricing`), scroll to that section fires with **no** delayed hero sequence — reveal in-viewport content immediately.
- Fonts load with `font-display: swap` — CLS budget is 0.05 (§24.7). Hero uses matched fallback metrics.

### 14.3 Reduced motion — page load

- All hero children fade in **together** at `motion-fast`.
- Orbs static, no bloom.
- Sticky CTA appears without elastic + no pulse.

---

## 15. Hero

Detailed hero motion beyond the page-load ordering above.

| Element | Motion | Timing | Notes |
|---|---|---|---|
| Hero headline (one italicized word) | Ambient — no continuous motion | — | Static after entrance |
| Hero portrait mask | Optional inner `hoverPortraitScale` on desktop only | `motion-base` | Very subtle, disabled on mobile |
| Hero orbs | `orbRotate` (60 s linear) + `orbDrift` (12 s alternate) both `Infinity` | — | Only after load-fade completes |
| Floating trust chips (over portrait) | Ambient — no drift by default | — | Static after entrance |
| Floating glass card (over portrait) | Optional `orbDrift`-style 4–8 px oscillation, 6 s ease-in-out, `Infinity` | 6 s | **Only** on `floating-glass-card`; suppressed under reduced motion |
| Hero background video (if used) | Muted, `preload="none"`, `autoPlay`, `loop`, `playsInline` | ≤ 6 s clip | Paused under reduced motion |
| Scroll hint (if used) | `Lottie` file `lottie-scroll-hint.json` | Continuous | Hidden after 20 % page scroll |

**Rules:**
- Hero animates **once on mount**. It does not re-animate if the user scrolls back to top.
- No parallax on any hero element (§13 forbidden list).
- Total concurrent hero animations after mount: max 2 (orb rotate + orb drift is one budget item; drift on floating card is the second).

---

## 16. Buttons

Design Bible §6 · Component library §1, §2.

### 16.1 Primary button

| State | Motion |
|---|---|
| Rest | Static |
| Hover (desktop) | `hoverLiftSm` (y: -1) + fill darken + shadow grow · duration `motion-fast` · easing `ease-in-out-quiet` |
| Active | y: 0, shadow shrinks · duration `motion-instant` |
| Focus-visible | CSS-only shadow-focus ring — no JS motion |
| Loading | `Loader2` spin 1 s linear infinite · label fades out with `fadeOut` (motion-fast); width preserved via CSS |
| Disabled | Opacity 0.4, no motion |
| Tap (touch) | `tapSoft` (scale 0.98) · `motion-instant` |

### 16.2 Secondary button

Same motions as primary, with these differences:
- No `translateY` lift.
- Fill/border color changes only.

### 16.3 WhatsApp variant

Same motions as primary. Fill uses WhatsApp brand `#25D366 → 8 % darker` on hover.

### 16.4 Sticky mobile CTA appearance (the elastic case)

| Behavior | Motion |
|---|---|
| Appearance trigger | User scrolls ≥ 20 % of page |
| Animation | `translateY(100% → 0)` |
| Duration | `motion-slower` (0.48 s) |
| Easing | `ease-out-elastic` `[0.34, 1.2, 0.64, 1]` **(the one place this easing is allowed)** |
| One-time pulse | 800 ms after appearance, `boxShadow` breathes over 1.2 s, one cycle only, `ease-in-out-quiet` |
| Hide when Final CTA section in viewport | Reverse — slide down `translateY(100%)` at `motion-fast`, `ease-in-cubic` |
| Reduced motion | Instant appearance, no elastic, no pulse |

---

## 17. Cards

Design Bible §7 · Component library §4–§8.

### 17.1 Entrance (in a grid, on scroll into view)

| Card type | Variant | Container | Distance | Notes |
|---|---|---|---|---|
| Service card | `fadeInUp` inside `staggerContainer` (60 ms) | Wrap grid in `motion.ul` | 12 px | Max 6 stagger, 7th+ snap together |
| Psychologist card | `fadeInUp` inside `staggerContainer` (60 ms) | Same | 12 px | Same rule |
| Testimonial card | `fadeInUp` inside `staggerContainerSlow` (80 ms) | Same | 12 px | Slightly slower stagger = warmer rhythm |
| Pricing card | `fadeInUp` inside `staggerContainerSlow` (80 ms) | Same | 12 px | Featured plan animates last with a 40 ms extra delay for emphasis |
| Feature card | `fadeInUp` inside `staggerContainer` (60 ms) | Same | 12 px | — |
| Issue card | `fadeInUpSm` inside `staggerContainerFast` (40 ms) | Same | 8 px | Denser rhythm — many small cards |
| Statistic card | `fadeInUpSm` inside `staggerContainerFast` (40 ms) | Same | 8 px | Numbers ramp separately (§19 count-up) |
| Floating UI card | `fadeInUpSm` inside `staggerContainerFloating` (80 ms after 200 ms delay) | See §21 | 8 px | Enters after hero portrait |

### 17.2 Hover (desktop only, interactive cards only)

| Card type | Hover motion |
|---|---|
| Service, Feature, Pricing (non-featured) | `hoverLift` (y: -4) + shadow grow + border fade to 0 · `motion-base` · `ease-in-out-quiet` |
| Psychologist | Same as above + inner portrait `hoverPortraitScale` (1.02) inside mask · same timing |
| Testimonial | No hover (non-interactive) — only lift `-2 px` if wrapped in a story link |
| Issue | No lift — fill tints `cream-raised → sage-50`, border → `sage-300` only · `motion-fast` |
| Statistic | No hover |
| Floating card | Optional `y: -2` on interactive variants only |

### 17.3 Loading skeleton

- Shimmer moves left → right, 1.5 s linear infinite.
- Skeleton is CSS-only (background-position animation on a gradient), **not** Framer Motion — cheap on the GPU, no JS overhead.
- Suppressed entirely under `prefers-reduced-motion` — replaced with a static `cream-sunken` block.

### 17.4 Reduced motion — cards

- All entrances → `fadeIn` (opacity only, no translate).
- All hovers → shadow-only change.
- Portrait scale disabled.

---

## 18. Accordion

Design Bible §8 · Component library §9. Height animation is the trickiest primitive in the system — this section is the single source of truth.

### 18.1 Trigger row (question)

| State | Motion |
|---|---|
| Rest → hover | Fill `cream-raised → cream-sunken` + chevron color · `motion-fast` · `ease-in-out-quiet` |
| Chevron swap (`Plus` → `Minus`) | Opacity crossfade between the two icons over 200 ms · `ease-in-out-quiet` |
| Focus-visible | CSS shadow-focus, no JS motion |

### 18.2 Panel expand (open)

| Property | Value |
|---|---|
| Duration | `0.28` s (280 ms — a Design Bible §11.1 extension of `motion-base` + 40 ms) |
| Easing | `ease-in-out-quiet` `[0.4, 0, 0.2, 1]` |
| Technique | Framer `AnimatePresence` around the panel + `initial={{ height: 0, opacity: 0 }}` `animate={{ height: "auto", opacity: 1 }}` `exit={{ height: 0, opacity: 0 }}` |
| Content fade | Panel `opacity 0 → 1` during the **last 180 ms** of the expand — delay 100 ms then fade over 180 ms |
| Overflow | Panel is `overflow: hidden` during animation, released to `overflow: visible` on completion (via `onAnimationComplete`) |

### 18.3 Panel collapse (close)

| Property | Value |
|---|---|
| Duration | `0.22` s (220 ms — Design Bible §8.4: quicker close feels responsive) |
| Easing | `ease-in-cubic` `[0.32, 0, 0.67, 0]` |
| Content fade | Instant — panel opacity snaps to 0 at start of collapse |

### 18.4 Multiple-open behavior

- Multiple accordions may be open simultaneously (Design Bible §8.5).
- Each accordion animates independently; no shared layout coordination needed.
- Do **not** use `LayoutGroup` here — each panel manages its own height.

### 18.5 Reduced motion

- Panel snaps to `height: auto`, opacity fades over `motion-fast` (180 ms).
- Chevron swap becomes instant (no crossfade).

---

## 19. Testimonials

Design Bible §7.5 · Component library §6.

### 19.1 Grid entrance

- Container: `staggerContainerSlow` (80 ms between cards).
- Each card: `fadeInUp` at `motion-slow`, 12 px translate.

### 19.2 Star cascade (the one "cute" motion allowed)

Within each testimonial card, after the card completes its own entrance:

| Element | Motion |
|---|---|
| Star 1 | `fadeInUpSm` at 0 ms |
| Star 2 | `fadeInUpSm` at 80 ms |
| Star 3 | `fadeInUpSm` at 160 ms |
| Star 4 | `fadeInUpSm` at 240 ms |
| Star 5 | `fadeInUpSm` at 320 ms |
| Duration each | `motion-base` (240 ms) |
| Easing | `ease-out-soft` |

Fires **once per card per page load** — never on scroll re-entry. Under reduced motion, all 5 stars appear together with the card.

### 19.3 Video testimonial `Play` glyph

- Hover: scale `1 → 1.05`, fill color deepens · `motion-base` · `ease-in-out-quiet`.
- Tap on touch: `tapSoft` (scale 0.98).
- No auto-play preview loops. Video plays only on explicit tap/click.

### 19.4 Mobile carousel

- Native CSS `overflow-x: scroll` with `scroll-snap-type: x mandatory`.
- **No Framer Motion drag** — CSS scroll is faster and battery-friendlier.
- Auto-advance is **disabled** by default. If ever enabled, must pause on hover/focus and respect `prefers-reduced-motion` (§23.5).

### 19.5 Optional decorative `Quote` glyph (featured variant)

- Static — no motion.

---

## 20. FAQ

Extends the accordion motion (§18) with FAQ-specific rules.

| Element | Motion |
|---|---|
| Section heading (label / headline / subheading) | Standard section reveal (see §11) |
| FAQ item stack | Each item enters with `fadeInUpSm` inside `staggerContainerFast` (40 ms) · `motion-base` · `ease-out-soft` |
| Item expand / collapse | Per §18 exactly |
| "See all FAQs" tertiary link | Standard tertiary-link hover — underline appears, color darkens, `motion-fast` |
| Optional section anchor icon (`MessageCircleQuestion`) | Static after entrance |

The FAQ section respects the once-only reveal rule — items do not re-animate as the user scrolls past and back.

---

## 21. Floating Cards

Design Bible §17 (Floating UI Cards) · Component library §17.

### 21.1 Entrance

| Card | Variant | Delay | Notes |
|---|---|---|---|
| First floating card | `fadeInUpSm` (y: 8) | 200 ms after hero portrait (matches page-load §14.1 step 8) | Enters after portrait so it doesn't compete |
| Subsequent (max 3 total) | `fadeInUpSm` staggered 80 ms | — | Never more than 3 floating cards per hero composition |

Duration: `motion-base` (240 ms). Easing: `ease-out-soft`.

### 21.2 Ambient drift (glass variant only)

- Property: `y: [0, -4, 0]` and `x: [0, 3, 0]` over 6 s, `ease-in-out-quiet`, `repeat: Infinity`, `repeatType: "mirror"`.
- Applied **only** to `floating-glass-card`.
- Suppressed under `prefers-reduced-motion`.
- Never applied to floating badges or floating solid cards.

### 21.3 Hover (if interactive)

- `y: -2 px` + shadow grows one step · `motion-fast` · `ease-in-out-quiet`.
- Non-interactive floating cards: no hover.

### 21.4 Mobile behavior

Floating cards **collapse to inline chips** below the portrait on `< 640 px` (Design Bible §17.10). The transition between desktop-floating and mobile-inline is a CSS layout switch — no Framer Motion animation between the two arrangements.

### 21.5 Reduced motion

- All entrances → opacity-only fade.
- Ambient drift → static.

---

## 22. Anti-patterns

Explicit list. Every one is a build-blocker if it slips into a PR.

- ❌ Parallax on hero image or hero orbs (Design Bible §11.8).
- ❌ Text typewriter effects (kills LCP).
- ❌ Auto-playing looping videos in hero longer than 6 s.
- ❌ AOS-library-style "flip", "zoom-out-back-right", "rotate-in-down-left", any dramatic reveal.
- ❌ Cursor followers, magnetic buttons, particle trails, cursor "explosions".
- ❌ Any use of `type: "spring"` outside the sticky-CTA appearance.
- ❌ Bounce or overshoot with magnitude ≥ 1.4.
- ❌ Rotate on hover.
- ❌ Filter-based animations except grayscale-to-color on B&W media logos.
- ❌ Re-animating a scroll-revealed element on scroll up (`once: false`).
- ❌ Custom durations outside the token scale.
- ❌ Custom easings outside the token scale.
- ❌ Motion that ignores `prefers-reduced-motion`.
- ❌ Animating `width`, `height` (except accordion), `top`, `left`, `margin`, `padding`, `background-position` (except CSS skeleton shimmer).
- ❌ Stagger delays > 100 ms per child.
- ❌ More than 6 children animating with distinct staggered delays.
- ❌ Nested stagger containers deeper than 2 levels.
- ❌ Concurrent infinite loops > 2 per viewport.
- ❌ `AnimatePresence` around a route change (Next.js App Router handles transitions differently — no page-transition animations on this project).
- ❌ Lottie files above the fold.
- ❌ Auto-advancing carousels.

---

## 23. Performance rules

Motion cannot cost more than the Core Web Vitals budget (Design Bible §24.7). These rules are enforced during PR review.

| Rule | Value | Rationale |
|---|---|---|
| Animate only `transform` and `opacity` | (except accordion `height` and skeleton `background-position`) | GPU-accelerated, no layout thrash |
| Use `will-change: transform, opacity` sparingly | Only on elements about to animate | Never on static content |
| Lazy-load `framer-motion` under 3 s (LCP window) | Split imports; the hero uses only the minimal Motion API surface | The hero should load with < 20 KB of Framer Motion code |
| Framer Motion package treeshaking | Import from `framer-motion` root — no `motion/react` sub-imports that break tree-shaking | — |
| Total JS above the fold | < 90 KB gzip | Includes Framer Motion + React + component code |
| Concurrent infinite loops | ≤ 2 per viewport | See §22 |
| Long animation duration ceiling | 0.8 s (`motion-slowest`) for one-shot; loops separately governed | Beyond 0.8 s the user notices |
| Scroll listeners | Only `useScroll` from Framer Motion; never manual `window.addEventListener('scroll')` | Framer batches with rAF |
| Video autoplay | Muted, `preload="none"` unless above fold | Never for above-fold on 3G/4G |
| `prefers-reduced-data` | Respect: reduce hero video to poster only, load lower-res images | Design Bible §24 spirit |
| `IntersectionObserver` threshold | `amount: 0.15` (matches `whileInView`) | Fires once, on the observer, cheap |

Test on a **Moto G Power 2024** (or equivalent mid-range Android) at throttled Slow 4G. If the hero drops below 55 fps during entrance, the motion is over-budget.

---

## Appendix A — Motion QA checklist

Every PR that adds or modifies motion must pass:

1. Every animated component reads `useReducedMotion()` **or** uses opacity-only variants.
2. All durations come from §3 tokens.
3. All easings come from §4 tokens.
4. Every scroll reveal uses `once: true, amount: 0.15`.
5. No `type: "spring"` outside the sticky-CTA appearance.
6. No animated properties outside `transform`, `opacity`, `background`, `color`, `border-color`, `box-shadow`, (`height` for accordion, `background-position` for shimmer).
7. Reduced-motion pass tested with DevTools emulation.
8. Hover-suppression tested on touch device (`hover: none`).
9. Above-fold Framer Motion budget ≤ 20 KB gzip.
10. Manual scroll on mid-range Android sustains ≥ 55 fps during hero entrance and any parallax section.
11. Every new variant added to `src/animations/variants/` is exported and named per §7.
12. No re-animation on scroll up verified for every new scroll-revealed element.
13. Anti-pattern list (§22) reviewed against the new code.

Fail any → don't merge.

---

## Appendix B — Change log

- **v1.0** — Initial Motion Design System.

---

*The Motion Design System is the operational form of the Design Bible's §11 and §12 rules. Every animation shipped follows these tokens, uses these variants, and passes the QA checklist above. If a motion isn't in this document, it doesn't exist in the project.*
