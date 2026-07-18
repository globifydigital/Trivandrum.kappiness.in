# Kappiness — Component Library

> **Status:** Single source of truth for every component built in this project.
> **Companion to:** [DESIGN_BIBLE.md](DESIGN_BIBLE.md) — this document specifies *what* to build; the Design Bible specifies *the design system* the components rest on.
> **Rule:** Every component below cites the Design Bible sections it depends on. If a spec here contradicts the Design Bible, the Design Bible wins. Reconcile — never diverge.

Each component follows the same documentation shape:

1. **Purpose** — what problem it solves on the page
2. **Design Bible references** — sections it inherits from
3. **Where it appears** — canonical locations
4. **Anatomy** — parts of the component
5. **Variants** — permitted variations
6. **States** — rest / hover / focus / active / disabled / loading
7. **Sizing** — height, padding, spacing tokens
8. **Typography** — type tokens used
9. **Color** — color tokens used per state
10. **Motion** — duration and easing tokens
11. **Accessibility** — WCAG requirements
12. **Do / Don't**

---

## Table of Contents

1. [Primary Button](#1-primary-button)
2. [Secondary Button](#2-secondary-button)
3. [Badge](#3-badge)
4. [Statistic Card](#4-statistic-card)
5. [Psychologist Card](#5-psychologist-card)
6. [Testimonial Card](#6-testimonial-card)
7. [Issue Card](#7-issue-card)
8. [Feature Card](#8-feature-card)
9. [Accordion](#9-accordion)
10. [CTA (Section)](#10-cta-section)
11. [Footer](#11-footer)
12. [Navbar](#12-navbar)
13. [Input](#13-input)
14. [Checkbox](#14-checkbox)
15. [Section Heading](#15-section-heading)
16. [Section Label](#16-section-label)
17. [Floating UI Cards](#17-floating-ui-cards)

---

## 1. Primary Button

**Design Bible references:** §6 Buttons · §11 Animations · §13 Border Radius · §14 Shadows · §23 Accessibility

### 1.1 Purpose
The single most important action on any view — "Book Free Call". Only one primary button per hero, one repeat per section-below-fold.

### 1.2 Where it appears
- Hero CTA cluster
- Sticky mobile CTA bar
- Final CTA section
- Pricing card (featured plan)
- Booking form submit

### 1.3 Anatomy
- Optional left icon (18–24px, stroke 1.75)
- Label (Inter 500, no uppercase)
- Optional right chevron (`ArrowRight`) — used only on hero primary
- Full-width variant available for mobile forms and sticky bar

### 1.4 Variants

| Variant | Difference |
|---|---|
| `primary` | Default sage-filled CTA |
| `primary-full` | 100% container width (mobile forms, sticky bar) |
| `primary-with-icon` | Prefix icon slot (18/20/24px depending on size) |
| `primary-loading` | Spinner replaces label; button stays same width |

### 1.5 States

| State | Behavior |
|---|---|
| **Rest** | `sage-500` fill · `cream-base` text · `shadow-cta-rest` |
| **Hover** | Fill → `sage-600` · `translateY(-1px)` · `shadow-cta-hover` |
| **Active** | Fill → `sage-700` · `translateY(0)` · reduced shadow |
| **Focus-visible** | `shadow-focus` (2px cream offset + 2px sage 50%) |
| **Disabled** | `sage-500` at 40% opacity · `cursor: not-allowed` · no shadow · no hover |
| **Loading** | Spinner (`Loader2` Lucide, spin 1s linear) · label visually hidden but width preserved · pointer-events: none |

### 1.6 Sizing

| Size | Height | Horizontal padding | Icon size | Label token |
|---|---|---|---|---|
| `sm` | 40px | 30px | 18px | `body-sm` |
| `md` (default) | 48px | 36px | 20px | `body` |
| `lg` (hero) | 56px | 42px | 20px | `body-lg` |
| `xl` (mobile sticky) | 64px | 48px | 24px | `body-lg` |

Icon → label gap: 8px. Radius: `radius-full`.

### 1.7 Typography
- Label: **Inter 500**, matched size token above
- Line-height: 1 (rely on button padding, not line-height, for vertical centering)
- Letter-spacing: 0 (never tracked)

### 1.8 Color
- Fill: `sage-500` / `sage-600` / `sage-700`
- Text: `cream-base` (never pure white)
- Focus ring: `focus-ring` (see Design Bible §5.3)

### 1.9 Motion
- Transition: `motion-fast` (180ms) · `ease-in-out-quiet`
- Only these properties animate: `background-color`, `transform`, `box-shadow`

### 1.10 Accessibility
- Render as native `<button>` (or `<a>` when it navigates)
- Icon-only variant requires `aria-label`
- Loading state: `aria-busy="true"`, `aria-live="polite"` region announces "Submitting…"
- Minimum tap target: 44×44px (§22.6) — enforced by `btn-md` and up
- Never rely on color alone; the shadow + weight already differentiate

### 1.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| One primary per view | Two side-by-side primaries |
| Verb-led label ("Book my free call") | "Click here" / "Submit" |
| Sage fill, cream text | Gradient fill, pure white text |
| Solid pill shape (`radius-full`) | 8px rounded corner |

---

## 2. Secondary Button

**Design Bible references:** §6.4 Secondary Button · §11 · §13 · §14 · §23

### 2.1 Purpose
The alternative action next to the primary — usually "Chat on WhatsApp" or "Learn more". Never competes; always subordinate.

### 2.2 Where it appears
- Hero CTA cluster (paired with primary)
- Nav (right side, next to phone number)
- Card footers ("See more", "Read story")
- Modal cancel

### 2.3 Anatomy
Same as primary — optional left icon, label, optional right icon — but visually receding.

### 2.4 Variants

| Variant | Difference |
|---|---|
| `secondary` | Cream-raised fill, sage-200 border |
| `secondary-whatsapp` | WhatsApp brand green `#25D366` fill, white text — the *only* colored secondary allowed |
| `secondary-on-tinted-section` | Fill flips to `pure-white`, border `sage-300`, when the section background is `sage-50/100` |

### 2.5 States

| State | Behavior |
|---|---|
| **Rest** | `cream-raised` fill · `ink-900` text · 1px `sage-200` border · `shadow-xs` |
| **Hover** | Fill → `sage-50` · border → `sage-400` |
| **Active** | Fill → `sage-100` |
| **Focus-visible** | `shadow-focus` |
| **Disabled** | 50% opacity · `cursor: not-allowed` |
| **Loading** | Same rules as primary loading |

For `secondary-whatsapp`:
- Rest: fill `#25D366` · text `#FFFFFF` · shadow `shadow-cta-rest` (sage tint stays — reads as trustworthy green next to the primary)
- Hover: fill darkens ~8% · `translateY(-1px)`

### 2.6 Sizing
Identical to primary (§1.6) — sizes align so primary + secondary look balanced side by side.

### 2.7 Typography
- Label: **Inter 500**
- Color per state above

### 2.8 Motion
Same tokens as primary (§1.9).

### 2.9 Accessibility
- Same rules as primary (§1.10)
- WhatsApp variant: `aria-label="Chat with us on WhatsApp"` if icon-only

### 2.10 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| Pair one secondary with one primary | Row of three "equal" secondaries |
| Same size class as adjacent primary | Smaller secondary next to `lg` primary |
| Cream fill on cream page | Sage-filled "secondary" (that's a primary) |

---

## 3. Badge

**Design Bible references:** §5 Color Palette · §4 Typography · §13 Border Radius · §14 Shadows · §18 Icon Guidelines

### 3.1 Purpose
Compact status / label / metadata chip. Reinforces credibility (verified, licensed, rated) or categorizes content (service tag, language, availability).

### 3.2 Where it appears
- Hero trust chip strip
- Navbar (desktop "Verified · 4.9★" chip)
- Psychologist card (languages, "Available today")
- Pricing card ("Most chosen")
- Testimonial card (Google Verified mark)
- Floating UI cards over hero image

### 3.3 Anatomy
- Optional leading icon (12–16px)
- Label (Inter 500 or 600)
- Optional trailing indicator (dot, count)

### 3.4 Variants

| Variant | Fill | Text | Border | Use |
|---|---|---|---|---|
| `badge-trust` | `cream-raised` | `ink-900` | 1px `ink-200` | Rating chips, verified marks |
| `badge-sage` | `sage-50` | `sage-700` | none | Category, language chip |
| `badge-clay` | `clay-50` | `clay-600` | none | Warmth accent — testimonials, "New" |
| `badge-sky` | `sky-50` | `sky-500` | none | Info state, "Available now" |
| `badge-success` | `#E8F3EC` | `success` | none | "Verified", "Booked" |
| `badge-outline` | transparent | `ink-700` | 1px `ink-200` | Ghost tags, mobile carousel labels |
| `badge-featured` | `sage-500` | `cream-base` | none | Reserved for "Most chosen" pricing highlight — the only filled-sage badge |

### 3.5 Sizing

| Size | Height | Horizontal padding | Icon size | Label token |
|---|---|---|---|---|
| `xs` | 20px | 8px | 12px | `caption` (12/13px) |
| `sm` (default) | 24px | 10px | 14px | `caption` |
| `md` | 28px | 12px | 16px | `body-sm` |
| `lg` | 32px | 14px | 16px | `body-sm` |

Icon → label gap: 6px. Radius: `radius-full`.

### 3.6 States
Badges are **non-interactive by default**. If a badge acts as a link/filter (rare), it inherits hover from tertiary link rules (§12.2) — subtle underline appears.

### 3.7 Typography
- **Inter 500** default
- **Inter 600** for `badge-featured` and `badge-success`
- Never uppercase (except `overline` variant, see §16 Section Label)

### 3.8 Motion
- Static by default
- On entrance (floating badges over hero): fade + `translateY(4px)` at `motion-base` (240ms), staggered 60ms per badge

### 3.9 Accessibility
- If badge conveys status ("Verified"), include `<span class="sr-only">Verified account</span>` when the icon alone is used
- Rating chips: text must include "4.9 out of 5" for screen readers even if visual shows "4.9★"
- Never rely on color alone (§23.2)

### 3.10 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| One trust chip in navbar | Three competing chips in navbar |
| `badge-featured` on exactly one pricing card | Multiple "Most chosen" badges |
| Verbose alt-text for icon-only badges | Icon-only badge with no `aria-label` |

---

## 4. Statistic Card

**Design Bible references:** §7 Cards · §4 Typography · §5 Color Palette · §11 Animations · §14 Shadows

### 4.1 Purpose
Communicates trust and scale at a glance — "5,000+ sessions", "4.9★ Google rating", "12 languages". Emotional shortcut to credibility.

### 4.2 Where it appears
- Trust bar strip (below hero)
- Why Kappiness section (comparison / differentiators)
- Guarantee section
- Optionally in footer above credentials strip

### 4.3 Anatomy
- Big number (Fraunces 500, `display-md` or `display-lg`)
- Optional prefix/suffix ("+", "★", "%")
- Label beneath number (Inter 500, `body-sm` or `caption`)
- Optional micro-icon top-left (24–32px, `sage-500`)
- Optional divider or hairline below number

### 4.4 Variants

| Variant | Difference |
|---|---|
| `stat-bare` | No card container — sits directly in a strip with dividers between (trust bar) |
| `stat-card` | Full card treatment — `cream-raised` fill, `radius-2xl`, `shadow-card-rest` |
| `stat-inverted` | For dark footer — `sage-100` number, `cream-base` label |
| `stat-with-icon` | Icon anchors top-left |
| `stat-animated` | Number counts up from 0 on scroll into view (see §11.3 and §4.10) |

### 4.5 States
Statistic cards are non-interactive. No hover state. If placed inside a clickable link (rare), the container inherits card-hover rules (§7.2).

### 4.6 Sizing

| Element | Value |
|---|---|
| Card padding | 24px mobile, 32px desktop |
| Number size | `display-md` (mobile) → `display-lg` (desktop) |
| Number → label gap | 8px |
| Icon → number gap | 16px |
| Card gap in grid | 24px mobile / 32px desktop |

### 4.7 Typography
- Number: **Fraunces 500**, `tabular-nums` enabled, tracking −0.02em, line-height 1
- Prefix/suffix: same family, 60% of number size, baseline aligned
- Label: **Inter 500**, `body-sm`, `ink-500`, letter-spacing 0.01em

### 4.8 Color

| Element | Rest color |
|---|---|
| Number | `ink-900` (default) · `sage-600` (accent statistic) |
| Label | `ink-500` |
| Icon | `sage-500` |
| Card fill | `cream-raised` |
| Card border | 1px `ink-200` at 40% (`stat-card` only) |

Only **one accent statistic** (sage-colored number) per statistic grid — usually the most emotionally-resonant metric.

### 4.9 Motion — `stat-animated` count-up
- Triggered on 30% viewport visibility
- Duration: 1200ms
- Easing: `ease-out-soft`
- Rounds to appropriate precision (never mid-decimal jitter)
- Respects `prefers-reduced-motion` — snaps to final value

### 4.10 Accessibility
- Live number is `aria-live="off"` during animation to avoid noisy announcements; the final value is what screen readers read (write final value as text; animation is visual-only)
- Never encode meaning in the icon alone — the number + label carry the message

### 4.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| 3–5 stats in a row | 8 stats crammed side-by-side |
| One accent stat | Rainbow of sage/clay/sky numbers |
| Verified, defensible numbers | "10x better outcomes!" without source |

---

## 5. Psychologist Card

**Design Bible references:** §7.4 Psychologist Card · §15 Image Style · §16 Photography Style · §18 Icon Guidelines · §5 Color Palette

### 5.1 Purpose
Introduces a real, credentialed therapist. Humanizes the service. Directly increases perceived legitimacy — a Google Ads quality signal (§24.6).

### 5.2 Where it appears
- Psychologists section (grid of 3–6)
- Optional single "featured therapist" module inside service pages

### 5.3 Anatomy
Top → bottom:
1. **Portrait** — 4:5 ratio, radius `radius-xl` (20px), bleeds to card inner edge
2. **Availability badge** (optional, floating top-right on portrait) — `badge-success` "Available today"
3. **Name** — Fraunces 500, H3 scale
4. **Credentials** — overline (uppercase, tracked 0.12em, `sage-700`, `caption` size) — e.g., "M.Phil Clinical Psychology · RCI Licensed"
5. **Short bio** — Inter 400, `body-sm`, 2 lines max clamped
6. **Language chips** — small `badge-sage` `xs` chips ("English · മലയാളം · हिंदी")
7. **Specializations row** — tiny icon chips (anxiety, depression, relationships)
8. **CTA** — Tertiary link "Book with [Name]" bottom-left with `ArrowRight` micro-icon

### 5.4 Variants

| Variant | Difference |
|---|---|
| `psych-card` | Default |
| `psych-card-compact` | Used in dense grids; hides bio; keeps portrait + name + credentials + CTA |
| `psych-card-featured` | 2-column horizontal on desktop with larger portrait; used on service pages |

### 5.5 States

| State | Behavior |
|---|---|
| **Rest** | `cream-raised` fill · `radius-2xl` · `shadow-card-rest` · 1px `ink-200` at 60% border |
| **Hover** | `translateY(-4px)` · `shadow-card-hover` · border fades to 0 · portrait subtly `scale(1.02)` inside its mask · name gets 3px-offset underline |
| **Focus-visible** | `shadow-focus` on card wrapper (whole card is a link) |
| **Loading (skeleton)** | Portrait, name, and chip blocks shimmer with `cream-sunken` → `cream-raised` gradient loop |

### 5.6 Sizing

| Element | Value |
|---|---|
| Card padding | 0 around portrait (bleed) · 24px around text content (mobile) · 32px (desktop) |
| Portrait aspect ratio | 4:5 (locked) |
| Portrait radius | `radius-xl` (20px) |
| Name → credentials gap | 4px |
| Credentials → bio gap | 12px |
| Bio → chips gap | 16px |
| Chips → CTA gap | 20px |
| Card gap in grid | 24px mobile · 32px desktop |

### 5.7 Typography
- Name: Fraunces 500 · `h3`
- Credentials: `overline` (see §16 Section Label)
- Bio: Inter 400 · `body-sm` · `ink-700`
- Language chips: Inter 500 · `caption` · `sage-700`
- CTA: Inter 500 · `body-sm` · `sage-600`

### 5.8 Color
- Card: `cream-raised`
- Portrait mask border (subtle): 1px `ink-200` inner ring
- Availability badge: `badge-success` semantic
- Language chips: `badge-sage` sm
- CTA link: `sage-600` → `sage-700` on hover

### 5.9 Motion
- Card entrance: fade + `translateY(12px)` at `motion-slow` (320ms), staggered 60ms per card (§11.3)
- Hover transitions: `motion-base` (240ms) · `ease-in-out-quiet`
- Availability badge (if newly appearing): fade + `scale(0.96 → 1)` at `motion-fast`

### 5.10 Accessibility
- Wrap card in `<article>` with `aria-labelledby` pointing to name
- Portrait `alt` = "Portrait of [Name], [credential]" — never empty
- CTA link is the primary interactive; entire card is a `<Link>` with `aria-label="Book with [Name], [specialization]"`
- Language chips: real text ("English", "മലയാളം") — never icon-only

### 5.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| Real portraits, warm lighting | White-coat stock photos |
| RCI license number visible | "Expert" as sole credential |
| Native language shown in native script | Only English "Malayalam" label |

---

## 6. Testimonial Card

**Design Bible references:** §7.5 Testimonial Card · §4 Typography · §16 Photography Style · §18 Icon Guidelines · §11 Animations

### 6.1 Purpose
Authentic client stories. The single most powerful trust-and-conversion signal on the page (§24.6).

### 6.2 Where it appears
- Testimonials section (grid of 3–6, carousel on mobile)
- Occasionally one-off floating card over hero background (see §17 Floating UI Cards)
- Optional single-featured testimonial in Final CTA section

### 6.3 Anatomy
- Optional client avatar (48px circle, top-left)
- Rating stars (5 stars, `Star` filled `clay-500`, 16px)
- **Quote** — Fraunces 400 *italic*, `body-lg`, `ink-800`
- Attribution: name in Inter 500 · optional city ("— Priya, Kochi")
- Verified badge (Google or Practo) bottom-right — 20px muted glyph

### 6.4 Variants

| Variant | Difference |
|---|---|
| `testimonial-card` | Default 3-column grid card |
| `testimonial-featured` | Larger card with pull-quote emphasis, used sparingly (1 per page max) |
| `testimonial-compact` | Small floating variant for hero overlays; only quote (≤ 16 words), stars, first name |
| `testimonial-video` | Portrait ratio 9:16 with play trigger; underlying video muted with captions on |

### 6.5 States

| State | Behavior |
|---|---|
| **Rest** | `cream-raised` fill (or `pure-white` inside `clay-50` tinted section) · `radius-2xl` · `shadow-card-rest` |
| **Hover** | Non-interactive by default — subtle `translateY(-2px)` only if wrapped in a story link |
| **Loading** | Skeleton block for quote lines + circle avatar shimmer |
| **Video-card play** | Portrait fades to 0.85 opacity, `Play` icon (`sage-500` fill) scales 1 → 1.05 on hover |

### 6.6 Sizing

| Element | Value |
|---|---|
| Card padding | 32px mobile · 40px desktop |
| Avatar size | 48px circle |
| Star size | 16px, 4px gap between stars |
| Quote max width | 40ch |
| Attribution top gap | 24px |
| Card gap in grid | 24px mobile · 32px desktop |

### 6.7 Typography
- Quote: **Fraunces 400 italic** · `body-lg` · `ink-800` · line-height 1.5
- Attribution name: **Inter 500** · `body-sm` · `ink-700`
- Attribution city: **Inter 400** · `caption` · `ink-500`
- Preserve smart quotes (`" "`) — Fraunces renders them beautifully

### 6.8 Color
- Star fill: `clay-500` (never gold/yellow — off-brand)
- Star track (unfilled portion): `ink-200`
- Verified glyph: `ink-400` (muted; presence is the message, not the color)

### 6.9 Motion
- Card entrance: fade + `translateY(12px)` at `motion-slow`, staggered 60ms
- Stars fade in left-to-right at 80ms interval after card appears — the only "cute" motion allowed here, and only once on scroll-in

### 6.10 Accessibility
- Quote wrapped in `<blockquote>` with `<cite>` for attribution
- Rating: `role="img"` on the stars group with `aria-label="Rated 5 out of 5 stars"`
- Video variant: captions on by default, `<track>` tag mandatory
- Never fabricate testimonials — legal, ethical, and Google Ads violation

### 6.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| Real quotes with client consent | AI-generated "Kavya, 28, felt so much better" |
| First name + city | Full name (privacy) |
| Verified badge from a real source | Fake "★★★★★ verified" imagery |
| Italic serif quote | Bold sans quote — kills warmth |

---

## 7. Issue Card

**Design Bible references:** §7.1 Card taxonomy · §4 Typography · §18 Icon Guidelines · §5 Color Palette · §17 Illustration Style

### 7.1 Purpose
Names a struggle the visitor may be experiencing — "Racing thoughts at night", "Constant low mood", "Losing patience with your partner". Speaks the searcher's inner language and lets them recognize themselves. High empathy, high conversion.

### 7.2 Where it appears
- "Are you experiencing…" section above services (empathy hook)
- Anxiety/Depression/Relationship keyword landers — as the "symptoms" grid
- Occasionally used in FAQ prelude

### 7.3 Anatomy
- Soft mono-color icon (32–40px, `sage-400` or `clay-400`)
- Short heading (Inter 600, `h4`, 3–7 words) — the felt experience, in first-person voice ("I can't sleep before 2am")
- Optional supporting line (Inter 400, `body-sm`, `ink-500`, one sentence)
- No CTA — the whole grid resolves to a section CTA below

### 7.4 Variants

| Variant | Difference |
|---|---|
| `issue-card` | Default |
| `issue-card-illustrated` | Replaces icon with small custom illustration (§17), 96px, one per row max |
| `issue-card-checkable` | Adds a soft check circle top-right — user can (visually) "tick" the ones that resonate; purely UI, no state persisted |

### 7.5 States

| State | Behavior |
|---|---|
| **Rest** | `cream-raised` fill · `radius-2xl` · 1px `ink-200` at 40% border · no shadow (kept flat to feel calm, not "salesy") |
| **Hover** | Border → `sage-300` · fill tints to `sage-50` · icon color deepens by one step |
| **Focus-visible** | `shadow-focus` (only if `checkable` variant) |
| **Checked** (checkable variant only) | Border → `sage-500` · check icon fills `sage-500` |

### 7.6 Sizing

| Element | Value |
|---|---|
| Card padding | 24px |
| Icon size | 32px default · 40px on featured issue |
| Icon → heading gap | 16px |
| Heading → support line gap | 8px |
| Card gap in grid | 16px mobile · 24px desktop |

### 7.7 Typography
- Heading: **Inter 600** · `h4` size · `ink-900` · line-height 1.3
- Support line: **Inter 400** · `body-sm` · `ink-500`
- First-person voice ("I feel…") strongly preferred over third-person ("You may feel…")

### 7.8 Color
- Fill: `cream-raised` — never sage/clay tinted (keep issues neutral so the section doesn't feel "themed by the brand's mood")
- Icon: `sage-400` for anxiety/mental categories; `clay-400` for relationship categories; `sky-500` for informational/situational
- Border: `ink-200` @ 40% → `sage-300` on hover

### 7.9 Motion
- Card entrance: fade + `translateY(8px)` at `motion-base` (240ms), staggered 40ms — quicker stagger than psychologist cards because there are more of them
- Hover: `motion-fast` transitions on fill/border only, no lift (issues stay grounded)

### 7.10 Accessibility
- Semantic `<li>` inside a `<ul>` list — this is content, not a series of buttons
- Checkable variant: real `<button aria-pressed>` with `aria-label="I experience [heading]"`
- Never use language that diagnoses ("You have anxiety disorder") — only describes felt experience

### 7.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| "I dread Sunday nights" | "Sunday-night anxiety syndrome" |
| Flat, non-lifting card | Card that hover-lifts — makes issues feel like buttons |
| 6–9 issues in the grid | 20 issues — overwhelms |

---

## 8. Feature Card

**Design Bible references:** §7 Cards · §4 Typography · §18 Icon Guidelines · §11 Animations · §14 Shadows

### 8.1 Purpose
General-purpose "here's what we offer / how we're different" card. Used for service cards, "Why Kappiness" differentiators, and how-it-works steps.

### 8.2 Where it appears
- Services section (Anxiety, Depression, Relationships, Family, Couple, Stress)
- Why Kappiness section (differentiators)
- How It Works (with step-number variant)
- Guarantee section (benefit cards)

### 8.3 Anatomy
- Icon or illustration top-left (40–56px)
- Optional step number (Fraunces 500, `display-md`, `sage-500` @ 20% opacity, sits behind or beside icon)
- Heading (Fraunces 500, H3)
- Body text (Inter 400, `body-sm`, 2–3 lines max)
- Optional CTA link bottom-left ("Learn more" tertiary)

### 8.4 Variants

| Variant | Difference |
|---|---|
| `feature-card` | Default |
| `feature-card-step` | Adds numbered `01 · 02 · 03` treatment for How It Works |
| `feature-card-service` | Adds hover portrait/photo reveal behind icon (used on service cards to add human warmth) |
| `feature-card-large` | Featured card in a mixed grid; 2× width; includes richer body copy and an image |
| `feature-card-quiet` | Border-only, no shadow — used when cards sit inside a section island (§20.3) |

### 8.5 States

| State | Behavior |
|---|---|
| **Rest** | `cream-raised` fill · `radius-2xl` · `shadow-card-rest` · 1px `ink-200` at 60% border |
| **Hover** (interactive) | `translateY(-4px)` · `shadow-card-hover` · border fades · icon color deepens by one step · optional photo fades in behind icon at 8% opacity |
| **Rest (quiet variant)** | Border only, no shadow, no lift on hover |
| **Focus-visible** | `shadow-focus` |
| **Loading skeleton** | Icon block, heading bar, 3 body bars shimmer |

### 8.6 Sizing

| Element | Value |
|---|---|
| Card padding | 24px mobile · 32px desktop |
| Icon size | 40px default · 56px on `feature-card-large` |
| Step number size | `display-md`, sits at 20% opacity behind |
| Icon → heading gap | 20px |
| Heading → body gap | 12px |
| Body → CTA gap | 24px |
| Grid gap | 24px mobile · 32px desktop |

### 8.7 Typography
- Heading: **Fraunces 500** · `h3` · `ink-900`
- Body: **Inter 400** · `body-sm` · `ink-700` · line-height 1.6
- Step number: **Fraunces 500** · `display-md` · `sage-500` at 20% opacity
- CTA link: **Inter 500** · `body-sm` · `sage-600`

### 8.8 Color
- Fill: `cream-raised` (default) · `pure-white` (inside sage-tinted section island)
- Icon: `sage-500` default; `clay-500` for relationship-family cards; `sky-500` for informational
- Border: `ink-200` @ 60% (default) → 0 on hover

### 8.9 Motion
- Entrance: fade + `translateY(12px)` at `motion-slow` (320ms), staggered 60ms per card
- Hover: `motion-base` (240ms) · `ease-in-out-quiet`
- `feature-card-service` photo reveal: 400ms fade-in on hover, `ease-out-soft`

### 8.10 Accessibility
- Card as a whole is a link (`<a>` wrapping) when it navigates; entire card gets `aria-label` combining heading + preview
- Step number is decorative — `aria-hidden="true"`
- Icon is decorative when paired with text — `aria-hidden="true"`

### 8.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| 3 or 6 cards in a grid | 5 or 7 (breaks rhythm) |
| One CTA per card | Two CTAs per card |
| Icon in `sage-500` mostly | Rainbow icon palette |

---

## 9. Accordion

**Design Bible references:** §8 FAQ & Accordions · §11 Animations · §13 Border Radius · §23 Accessibility

### 9.1 Purpose
Progressive disclosure for FAQs and dense supporting content. Preserves calm density and boosts SEO (structured Q&A).

### 9.2 Where it appears
- FAQ section
- Optional inside pricing card (comparison of what's included)
- "Learn more" reveals inside service cards (rare)

### 9.3 Anatomy
- **Trigger row** — question text left, `Plus` / `Minus` icon right
- **Panel** — answer text with optional links, list, or micro-illustration
- **Optional secondary CTA** at the end of the answer (tertiary link "Read the full article")

### 9.4 Variants

| Variant | Difference |
|---|---|
| `accordion-faq` | Default single-column FAQ item, max container 720px |
| `accordion-inline` | Compact variant inside cards; smaller trigger, no card chrome |
| `accordion-grouped` | Continuous "list" appearance with hairline dividers instead of stacked cards |

### 9.5 States

| State | Behavior |
|---|---|
| **Closed (rest)** | `cream-raised` fill · `radius-xl` (16px) · 1px `ink-200` at 50% border · `Plus` chevron 20px `ink-500` |
| **Closed hover** | Fill → `cream-sunken` · chevron → `ink-700` |
| **Focus-visible** | `shadow-focus` on the trigger button |
| **Open** | Fill → `pure-white` · border → 1px `sage-300` · shadow upgrades to `shadow-card-rest` · icon → `Minus`, rotated animation 200ms |
| **Loading** (dynamic content) | Panel shows shimmer skeleton lines |

### 9.6 Sizing

| Element | Value |
|---|---|
| Trigger vertical padding | 20px mobile · 24px desktop |
| Trigger horizontal padding | 24px mobile · 28px desktop |
| Item gap in stack | 16px |
| Panel top padding (open) | 16px |
| Panel bottom padding | 4px inside card padding |
| Answer max width | 62ch |
| Chevron size | 20px |

### 9.7 Typography
- Question: **Inter 500** · `body-lg` · `ink-900` · line-height 1.4 · left-aligned
- Answer: **Inter 400** · `body` · `ink-700` · line-height 1.65
- Answer starts with direct answer word ("Yes.", "No.", "It takes…")

### 9.8 Color
Per state above. Icon inherits question text color.

### 9.9 Motion
- Expand: height animation `motion-base` +40ms (**280ms** total) · `ease-in-out-quiet`
- Content fade-in during last 180ms of expand
- Collapse: **220ms** (quicker close feels responsive)
- Icon swap: 200ms ease
- Reduced motion: opacity-only fade, no height animation

### 9.10 Behavior
- **Multiple can be open** by default (§8.5)
- Anchor links per item (`id="faq-<slug>"`)
- Analytics: emit `faq_open` event with question slug on expand

### 9.11 Accessibility
- Trigger must be `<button>` (never `<div>`)
- `aria-expanded="true|false"` on trigger
- `aria-controls` on trigger points to panel `id`
- `role="region"` and `aria-labelledby` on panel
- Keyboard: `Tab` focuses, `Space`/`Enter` toggles
- Focus ring per §23.3

### 9.12 Content rules
- 8–12 FAQs max per page
- Each answer ≤ 60 words; longer → split
- Never start with "Great question…" — respect the user's time

### 9.13 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| Single column, 720px max | Two-column FAQ grid |
| Multiple items open | Force single-open (frustrating for comparing) |
| Direct-answer first word | "Well, it depends…" openers |

---

## 10. CTA (Section)

**Design Bible references:** §6 Buttons · §11 Animations · §20 Background Shapes · §21 Section Spacing · §24 Google Ads Best Practices

### 10.1 Purpose
The **conversion-focused section block** repeated below the fold. Reminds the visitor of the primary action right when the emotional momentum peaks (post-testimonials, pre-footer). Contains a headline, subhead, primary + secondary CTA.

### 10.2 Where it appears
- Immediately after Testimonials (or Why Kappiness)
- Final CTA section (last real section before footer)
- Occasionally at end of individual service pages

### 10.3 Anatomy
- **Background:** section island (`sage-50` fill, `radius-4xl` on desktop, full-bleed on mobile — see §20.3)
- **Optional background orb** (sage `gradient-hero-orb`, off-canvas, subtle drift — see §11.5)
- **Section label** (overline, "Ready when you are", see §16)
- **Headline** (Fraunces 500, `display-md` or `display-lg`, ≤ 12 words, max width 20ch on desktop)
- **Subheading** (Inter 400, `body-lg`, one sentence, max 22 words)
- **CTA cluster:** primary + secondary side-by-side (stack on mobile)
- **Trust reinforcement row** below CTAs — small badge chips ("Free 15-min call · No card required · Confidential")

### 10.4 Variants

| Variant | Difference |
|---|---|
| `cta-section` | Default centered layout with section island background |
| `cta-section-split` | Two-column desktop layout: content left, single hero portrait right |
| `cta-section-minimal` | No island, no orb — just centered content over cream page (used above FAQ for lighter rhythm) |
| `cta-section-with-form` | Right side hosts a compact 3-field booking form instead of secondary button (mobile form appears below headline) |

### 10.5 States
Section-level, non-interactive. The CTA buttons within it inherit their own state rules (§1, §2). The section island itself is static — no hover state.

### 10.6 Sizing

| Element | Value |
|---|---|
| Section padding | Section defaults + 40px (island bonus, §21.1) |
| Content max width | 720px (centered variant) · 1152px (split variant) |
| Headline max width | 20ch on desktop |
| Subheading max width | 55ch |
| Headline → subheading gap | 20px |
| Subheading → CTA cluster gap | 40px |
| Primary → secondary gap | 16px |
| CTA cluster → trust row gap | 24px |

### 10.7 Typography
- Section label: `overline` (see §16)
- Headline: **Fraunces 500** · `display-md` mobile → `display-lg` desktop · `ink-900` · one hero word may be *italic* for warmth
- Subheading: **Inter 400** · `body-lg` · `ink-700`
- Trust row chips: **Inter 500** · `caption` · `ink-500`

### 10.8 Color
- Section island fill: `sage-50` (default) · `cream-raised` (alt for lighter rhythm)
- Headline: `ink-900`
- Subheading: `ink-700`
- Trust chips: `badge-trust` variant

### 10.9 Motion
- Section reveal follows §11.3: fade + `translateY(12px)` at `motion-slow`
- Background orb: continuous slow drift (§11.5)
- Sticky mobile CTA hides temporarily when this section is in viewport (avoid double-CTA pressure)

### 10.10 Accessibility
- Section wrapped in `<section aria-labelledby="cta-headline">`
- Headline is an `<h2>` (only the hero has `<h1>`)
- CTA buttons follow button accessibility (§1.10, §2.9)
- If the "with-form" variant is used, the form follows Input + Checkbox accessibility rules

### 10.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| One CTA section per page (plus final) | Three CTA blocks stacked |
| Trust reinforcement below buttons | Vague "Get started for free" alone |
| Section island for warmth | Full-bleed sage-500 slab |

---

## 11. Footer

**Design Bible references:** §10 Footer · §24 Google Ads Best Practices (compliance) · §23 Accessibility

### 11.1 Purpose
Trust, compliance, and safety. Not a sitemap. Every element earns its space; every removal is a considered trade.

### 11.2 Where it appears
- Bottom of every page (single canonical footer)

### 11.3 Anatomy (top → bottom)
1. **Reassurance strip** — one sentence (Fraunces italic, `body-lg`, centered): "Confidential, licensed, and here whenever you're ready."
2. **CTA repeat** — one primary + one WhatsApp secondary, centered
3. **Contact block** — phone, WhatsApp, email, hours (IST) — all as native tel/mailto/wa.me links
4. **Credentials strip** — RCI reg no., BACP/APA if applicable, verified badges (grayscale row)
5. **Legal row** — Privacy Policy · Terms · Refund Policy · Sitemap
6. **Emergency disclaimer** — helpline numbers (iCall 9152987821, Vandrevala 1860-2662-345) — always visible
7. **Data protection line** — DPDP compliance note
8. **Base line** — © Kappiness Online Counselling · Kerala, India · Made with care

### 11.4 Variants

| Variant | Difference |
|---|---|
| `footer-default` | Dark sage-700 background with cream text (chosen default for hierarchical rhythm — the whole page ends on a warm dark note) |
| `footer-light` | `cream-sunken` background with ink text — used only if a lighter marketing landing calls for it |

The variant is chosen once for the project and used consistently — never mixed between routes.

### 11.5 States
Non-interactive at the container level. Links inside inherit tertiary hover behavior (§12.2): 3px-offset underline appears on hover.

### 11.6 Sizing

| Element | Value |
|---|---|
| Vertical padding | 96px top · 48px bottom (desktop) · 64px / 32px (mobile) |
| Max width | 1200px centered |
| Reassurance strip → CTA gap | 32px |
| CTA → contact block gap | 48px |
| Between compliance rows | 24px |

### 11.7 Typography
- Reassurance strip: **Fraunces 400 italic** · `body-lg` · `sage-100` (on dark) · `ink-800` (on light)
- Contact links: **Inter 500** · `body-sm`
- Credentials text: **Inter 400** · `caption` · `sage-200` (on dark) · `ink-500` (on light)
- Legal row: **Inter 400** · `caption`
- Emergency disclaimer: **Inter 500** · `caption`
- Base line: **Inter 400** · `caption`

### 11.8 Color
Per variant per state above. Focus rings visible on dark footer with cream offset — 2px cream + 2px sage-100 outline.

### 11.9 Motion
- No entrance animation — footer is always static (reduces overall page motion budget)
- Links: hover underline transition per tertiary rules (§12.2)

### 11.10 Accessibility
- `<footer role="contentinfo">`
- Emergency helpline visible without a click — never gated
- All numbers are tel-linked with country code
- Focus visible on all links
- No language toggles or region pickers (§10.4)

### 11.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| Crisis helpline visible | Helpline hidden behind a link |
| Real address if applicable | Fake "Silicon Valley HQ" |
| One CTA repeat | Full navigation menu |
| Newsletter absent | "Subscribe to our wellness tips" form |

---

## 12. Navbar

**Design Bible references:** §9 Navbar · §19 Glassmorphism Rules · §11 Animations · §23 Accessibility

### 12.1 Purpose
Minimum-viable persistent header. Signals legitimacy (logo, verified chip, phone). **Never distracts from conversion** — no menu, no search.

### 12.2 Where it appears
- Top of every page, sticky on scroll

### 12.3 Anatomy
- **Left:** Kappiness mark + wordmark (links to top of page, not to a different route)
- **Center (desktop only, optional):** `badge-trust` chip with rating + "Verified by Google Reviews · 4.9★"
- **Right (desktop):** Phone tertiary link ("Call: +91 …") + primary button "Book Free Call"
- **Right (mobile):** icon-only phone button + primary "Book" button

### 12.4 Variants

| Variant | Difference |
|---|---|
| `navbar-transparent` | Rest state at top of page — transparent, no border |
| `navbar-glass` | After user scrolls > 40px — glass background (see §19), soft bottom border |
| `navbar-solid` | Fallback when `backdrop-filter` unsupported — solid `cream-base` @ 100% |

The variant swaps on scroll — never a manual prop.

### 12.5 States

| State | Behavior |
|---|---|
| **Rest (at top)** | Transparent · no border · logo full color |
| **Scrolled** | `cream-base` @ 85% + `backdrop-filter: blur(12px) saturate(140%)` · 1px `ink-200` @ 40% bottom border · `shadow-sm` |
| **Hover on links** | Tertiary underline (§12.2 of Design Bible) |

### 12.6 Sizing

| Element | Value |
|---|---|
| Nav height | 72px desktop · 64px mobile |
| Horizontal padding | Matches container gutter (§22.4) |
| Logo height | 32px |
| Trust chip: see `badge-trust` md size (§3.5) |
| Right cluster gap | 16px |

### 12.7 Typography
- Wordmark: brand asset (not typography)
- Phone link: **Inter 500** · `body-sm` · `ink-900`
- Trust chip text: **Inter 500** · `caption` · `ink-900`

### 12.8 Color
- Background (scrolled): `cream-base` @ 85%
- Border (scrolled): 1px `ink-200` @ 40%
- Phone link: `ink-900` → `sage-700` on hover

### 12.9 Motion
- Transparent → glass transition: 200ms fade on background, border, shadow (`motion-base`)
- Trust chip enters 400ms after page load: fade + `translateY(4px)` at `motion-base`

### 12.10 Accessibility
- `<header role="banner">` wraps `<nav aria-label="Primary">`
- Skip link (`Skip to main content`) is the first focusable element (visually hidden until focused)
- Logo `<a>` has `aria-label="Kappiness home"`
- Phone link uses `href="tel:+91…"` with `aria-label="Call Kappiness at +91…"`
- No hamburger, no dropdown — nothing to trap focus in

### 12.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| One primary CTA in nav | Nav with "Home · About · Services · Blog · Contact" |
| Trust chip on desktop only | Trust chip crammed on 360px screen |
| Solid fallback for old browsers | Nav with no fallback (invisible content) |

---

## 13. Input

**Design Bible references:** §4 Typography · §5 Color Palette · §13 Border Radius · §14 Shadows · §23 Accessibility · §24 Google Ads Best Practices (form design)

### 13.1 Purpose
Field for capturing lead data — name, phone, email, concern selection, message. Optimized for mobile-first Google Ads conversion.

### 13.2 Where it appears
- Booking form (Hero-adjacent on mobile, dedicated Booking section on desktop)
- Contact form (footer or dedicated route)
- Modal booking form (triggered by primary CTA)

### 13.3 Anatomy
- **Visible label** above input (placeholder is never the label — §23.7)
- **Optional helper text** below input (Inter 400, `caption`, `ink-500`)
- **Input field** — text / email / tel / select / textarea
- **Leading icon** (optional, 18px `ink-500`)
- **Trailing icon** (optional — validation check, dropdown chevron)
- **Error message** below (Inter 500, `body-sm`, `error` color, with `AlertCircle` 16px icon)
- **Required marker** — word "Required" or `*` with `aria-label="required"`

### 13.4 Variants

| Variant | Difference |
|---|---|
| `input-text` | Standard single-line text |
| `input-email` | `type="email"`, `inputmode="email"`, `autocomplete="email"` |
| `input-tel` | `type="tel"`, `inputmode="tel"`, `autocomplete="tel"`, India-format hint |
| `input-textarea` | Multiline, min 4 lines, resize vertical only |
| `input-select` | Native `<select>` styled to match; used for "What brings you here" |
| `input-with-leading-icon` | Icon slot on left |
| `input-with-trailing-icon` | Icon slot on right |

### 13.5 States

| State | Behavior |
|---|---|
| **Rest** | `pure-white` fill · 1px `ink-200` border · `radius-lg` (16px) · `ink-900` text |
| **Hover** | Border → `ink-400` |
| **Focus** | Border → `sage-500` · inner ring `0 0 0 3px sage-500 @ 20%` · no `outline` (custom ring only) |
| **Filled (has value)** | Same as rest but text is `ink-900` weight 400 |
| **Error** | Border → `error` · inner ring `error @ 20%` · error message beneath |
| **Success** | Border → `success` · trailing `CheckCircle` icon `success` |
| **Disabled** | Fill → `cream-sunken` · text `ink-500` · `cursor: not-allowed` |
| **Loading (async validation)** | Trailing spinner (`Loader2`, 16px, `ink-500`) |

### 13.6 Sizing

| Element | Value |
|---|---|
| Height (text/email/tel) | 48px mobile · 52px desktop (comfortable thumb tap) |
| Horizontal padding | 16px (18px if leading/trailing icon) |
| Label → input gap | 6px |
| Input → helper text gap | 6px |
| Input → error message gap | 6px |
| Icon size (leading/trailing) | 18px |
| Textarea min height | 120px |

### 13.7 Typography
- Label: **Inter 500** · `body-sm` · `ink-900`
- Input text: **Inter 400** · `body` · `ink-900`
- Placeholder: **Inter 400** · `body` · `ink-400`
- Helper text: **Inter 400** · `caption` · `ink-500`
- Error text: **Inter 500** · `body-sm` · `error`

### 13.8 Color
Per state above. Focus ring is sage — same brand hue everywhere focus appears.

### 13.9 Motion
- Border/ring color transitions at `motion-fast` (180ms) · `ease-in-out-quiet`
- Error message: fade + `translateY(-2px)` on appearance at `motion-fast`
- Success check icon: fade + `scale(0.9 → 1)` at `motion-base`

### 13.10 Accessibility
- Every input has a visible `<label>` linked via `htmlFor`
- `aria-invalid="true"` when in error state
- `aria-describedby` links to helper text and/or error message
- Required indicated in text AND on the input (`required` attribute, `aria-required="true"`)
- Never disable the submit button waiting for valid input — validate on submit with clear errors
- Phone: India country selector defaults to +91; assistive users can change
- Autocomplete tokens correctly mapped (`name`, `tel`, `email`, `postal-code`)
- Errors focus the first invalid field on submit

### 13.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| Visible label always | Placeholder-only "labels" |
| Native inputs styled to match | Custom-JS "select" that fails without JS |
| Error text with icon | Red border with no message |
| One column, mobile-first | Two-column form on 360px |

---

## 14. Checkbox

**Design Bible references:** §4 Typography · §5 Color Palette · §13 Border Radius · §23 Accessibility · §24 Google Ads Best Practices (DPDP compliance)

### 14.1 Purpose
Consent and small binary choices. Most common use: DPDP/privacy policy consent on the booking form (§24.12).

### 14.2 Where it appears
- Booking form ("I agree to the Privacy Policy…")
- Optional "Send me a booking reminder on WhatsApp"
- Optional "I've read the confidentiality note"

### 14.3 Anatomy
- **Box** (24×24px on mobile, 20×20 desktop) — `pure-white` fill, `ink-300` border, `radius-sm` (8px)
- **Checkmark** (`Check` Lucide, 14px, `cream-base`) — appears when checked
- **Label** (Inter 400, `body-sm`, `ink-700`) — always to the right of the box
- **Optional inline link** inside label (Privacy Policy) — sage-600 with underline offset

### 14.4 Variants

| Variant | Difference |
|---|---|
| `checkbox-consent` | Default — used for legal/DPDP consent |
| `checkbox-preference` | Softer visual weight; smaller box (18px); no border on unchecked (only fill difference) |
| `checkbox-error-state` | Same anatomy but border `error` and inline error text below |

### 14.5 States

| State | Behavior |
|---|---|
| **Unchecked (rest)** | `pure-white` fill · 1px `ink-300` border · empty box |
| **Unchecked hover** | Border → `sage-400` · fill tints to `sage-50` |
| **Focus-visible** | `shadow-focus` around the box |
| **Checked** | Fill → `sage-500` · border → `sage-500` · `Check` icon appears with pop-in |
| **Checked hover** | Fill → `sage-600` |
| **Disabled** | Fill `cream-sunken` · border `ink-200` · label `ink-500` · `cursor: not-allowed` |
| **Error** | Border → `error` · error message beneath row |

### 14.6 Sizing

| Element | Value |
|---|---|
| Box size | 24px mobile · 20px desktop |
| Box radius | `radius-sm` (8px) — soft square, not full circle |
| Box → label gap | 12px |
| Total tap target | ≥ 44×44px (extend clickable area via label) |
| Label max width | 55ch |

### 14.7 Typography
- Label: **Inter 400** · `body-sm` · `ink-700` · line-height 1.5
- Inline link inside label: **Inter 500** · `sage-600` · underline offset 3px

### 14.8 Color
Per state above.

### 14.9 Motion
- Check icon on becoming checked: fade + `scale(0.6 → 1)` at `motion-fast` (180ms) · `ease-out-soft`
- Box fill transition: `motion-fast`
- Never animate the box growing/shrinking

### 14.10 Accessibility
- Native `<input type="checkbox">` with associated `<label>`
- Label wraps the input OR uses `htmlFor` — the entire label is clickable either way
- `aria-invalid` and `aria-describedby` for errors
- `aria-required="true"` for consent boxes
- Focus ring on box, not label
- Never rely on color-only for checked state — the check icon is the primary signal

### 14.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| Visible check glyph on checked | Only background color change |
| Long label with inline privacy link | Cryptic "I agree" without linking policy |
| 24px box on mobile | 14px box that misses fingertips |

---

## 15. Section Heading

**Design Bible references:** §4 Typography · §21 Section Spacing · §2.3 Composition · §23 Accessibility

### 15.1 Purpose
The typographic block that opens every section — sets emotional tone, establishes what the section is about, and anchors semantic hierarchy for SEO.

### 15.2 Where it appears
- Top of every content section (Services, Psychologists, Testimonials, Pricing, FAQ, CTA, etc.)

### 15.3 Anatomy
- **Section Label** (overline chip, optional — see §16)
- **Headline** (Fraunces 500, `h2` or `display-md`)
- **Subheading** (Inter 400, `body-lg`, one sentence, ≤ 22 words)
- **Optional CTA link** (tertiary "See all →") only on scrollable-content sections (Testimonials, Psychologists carousel)

### 15.4 Variants

| Variant | Difference |
|---|---|
| `section-heading-left` | Left-aligned (default) — editorial rhythm |
| `section-heading-centered` | Centered — used for trust/guarantee/CTA sections |
| `section-heading-split` | Headline left, subheading + CTA right (desktop only) — used on Psychologists / Testimonials to allow "See all →" |

Choose one variant per section and stay consistent within its section family.

### 15.5 States
Non-interactive. If a CTA link is present, it inherits tertiary link states (§12.2).

### 15.6 Sizing

| Element | Value |
|---|---|
| Section label → headline gap | 12px |
| Headline → subheading gap | 20px |
| Subheading → section content gap | 40px mobile · 48px desktop |
| Headline max width (left variant) | 20 words / ~28ch |
| Subheading max width | 55ch |
| Whole heading block max width | 720px (centered variant) |

### 15.7 Typography
- Section label: `overline` (see §16)
- Headline: **Fraunces 500** · `h2` default · `display-md` on Hero/Final-CTA · `ink-900` · tracking −0.015em · line-height 1.15 · one word may be *italic* for emotional accent
- Subheading: **Inter 400** · `body-lg` · `ink-700` · line-height 1.6
- CTA link: **Inter 500** · `body-sm` · `sage-600`

### 15.8 Color
- Headline: `ink-900`
- Subheading: `ink-700`
- CTA: `sage-600` → `sage-700` on hover

### 15.9 Motion
- Section-heading block enters as first item in the section reveal (§11.3): fade + `translateY(12px)` at `motion-slow`
- Section-label enters 0ms · headline 80ms delay · subheading 160ms delay — subtle stagger, never showy

### 15.10 Accessibility
- Headline is `<h2>` (never a styled `<div>`)
- Only the Hero uses `<h1>` — every other section uses `<h2>`; H3 is reserved for card headings (§7)
- Section label is decorative — either a `<p>` with `aria-hidden="true"` or a `<span>` inside the same accessible name as the heading
- Sections wrap in `<section aria-labelledby="...">` referring to the heading `id`

### 15.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| One H1 (hero) — H2 everywhere else | Multiple H1s |
| Left-aligned default | Everything centered |
| One italicized emotional word | Every heading in italic |

---

## 16. Section Label

**Design Bible references:** §4 Typography · §5 Color Palette · §3 Spacing

### 16.1 Purpose
The tiny uppercase overline above each section headline — a scannable table-of-contents-style anchor that tells the reader what chapter they're in. Also improves scroll orientation on long pages.

### 16.2 Where it appears
- Above every Section Heading (§15)
- Occasionally standalone above a Statistic Card row
- Never inside cards or as a call-to-action

### 16.3 Anatomy
- Optional micro-icon (14px, `sage-500`)
- Label text (uppercase, tracked)
- Optional trailing hairline (a `divider-inline` — a 40px `ink-200` line sitting after the label, only in `label-with-line` variant)

### 16.4 Variants

| Variant | Difference |
|---|---|
| `label-default` | Plain overline text |
| `label-with-icon` | Icon + text |
| `label-with-dot` | 6px `sage-500` dot before text — used on hero and CTA sections |
| `label-with-line` | Label followed by 40px hairline — used on trust bar and comparison sections |
| `label-chip` | Label wrapped in a soft `sage-50` pill — used only when the section background is very neutral and the label needs more presence |

### 16.5 States
Non-interactive. Purely typographic.

### 16.6 Sizing

| Element | Value |
|---|---|
| Font size | `overline` token (12–13px) |
| Icon size (`with-icon`) | 14px |
| Icon → text gap | 8px |
| Dot size (`with-dot`) | 6px, `radius-full`, `sage-500` |
| Dot → text gap | 10px |
| Line length (`with-line`) | 40px |
| Text → line gap | 12px |
| Chip padding (`label-chip`) | 6px vertical, 12px horizontal |
| Chip radius | `radius-full` |

### 16.7 Typography
- Text: **Inter 600** · `overline` · UPPERCASE · letter-spacing **0.12em** · line-height 1.2

### 16.8 Color
- Default text: `sage-700` (default) · `clay-600` (for relationship-family sections) · `ink-500` (for muted or footer contexts)
- On dark footer/section: `sage-200`
- Chip variant: fill `sage-50`, text `sage-700`

### 16.9 Motion
- Enters as the first element of the section reveal at 0ms delay — but never with its own attention-grabbing motion
- Static thereafter

### 16.10 Accessibility
- Decorative typographic role — either `aria-hidden="true"` (when the section heading already carries the meaning) OR included in the section's accessible name if standalone
- Never encode critical meaning solely in the label (the headline below carries it)
- Uppercase in visual only — never use CAPS in the source string (use `text-transform: uppercase` in styling, so screen readers pronounce naturally)

### 16.11 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| 1–3 words, tightly written | Sentence-length overline |
| Uppercase via style, not source | Source `"SERVICES"` (screen reader reads letters) |
| One label per section | Two overlines within one heading block |

---

## 17. Floating UI Cards

**Design Bible references:** §7 Cards · §19 Glassmorphism Rules · §20 Background Shapes · §11 Animations · §14 Shadows · §5 Color Palette

### 17.1 Purpose
Small, over-content chips or mini-cards that float on the hero portrait (or over a section island) to communicate credibility and warmth at a glance. Not decorative — each must carry a meaningful message.

### 17.2 Where it appears
- **Hero** — floating over the psychologist portrait (rating chip, "Available today" badge, compact testimonial, session count)
- **Featured psychologist section** — floating credential chip
- **Pricing featured card** — floating "Most chosen" badge (see also §3.4 `badge-featured`)
- **Guarantee section** — floating "100% confidential" chip

### 17.3 Anatomy
- Small container (`floating-glass-card`, `floating-solid-card`, or `floating-badge`)
- Icon or micro-illustration (16–24px)
- 1–2 lines of copy (short — never more than 12 words)
- Optional trailing indicator (dot, verified glyph)

### 17.4 Variants

| Variant | Fill | Shadow | Content type |
|---|---|---|---|
| `floating-badge` | `cream-raised` @ 100% · 1px `ink-200` border | `shadow-sm` | Single-line trust chip (rating, availability) |
| `floating-glass-card` | Glass — `cream-raised` @ 85% + `blur(12px)` (§19) | `shadow-card-rest` | Micro-testimonial (2 lines quote + name) |
| `floating-solid-card` | `pure-white` · 1px `ink-200` @ 60% | `shadow-card-rest` | Session stat, verified credential |
| `floating-sage-card` | `sage-500` fill · `cream-base` text | `shadow-cta-rest` | Reserved for a single CTA-adjacent element ("Free 15-min call") |

Only **one `floating-sage-card`** per view. `floating-glass-card` requires a photograph beneath — glass on cream-only surface looks purposeless.

### 17.5 States

| State | Behavior |
|---|---|
| **Rest** | Per variant fill/shadow above |
| **Entrance** | Fade + `translateY(8px)` at `motion-base` (240ms), staggered 80ms per card |
| **Ambient drift** (optional) | Very subtle 4–8px oscillation over 6s, `ease-in-out`, infinite — only on `floating-glass-card` and only if `prefers-reduced-motion` is not set |
| **Hover** (if interactive) | Card wrapper `translateY(-2px)`, shadow upgrades one step |

### 17.6 Sizing

| Element | Value |
|---|---|
| Container padding | 12px vertical · 16px horizontal (badges) · 16px / 20px (mini cards) |
| Radius | `radius-full` (badges) · `radius-xl` (mini cards) |
| Icon size | 16–20px (badges) · 24px (mini cards) |
| Icon → text gap | 8px |
| Mini card max width | 260px |
| Offset from portrait edge | 16–24px overlap (visual anchor to the image, not floating in nowhere) |

### 17.7 Typography
- Badge text: **Inter 500** · `caption` or `body-sm`
- Mini card quote: **Fraunces 400 italic** · `body-sm` · line-height 1.5
- Mini card attribution: **Inter 500** · `caption` · `ink-500`

### 17.8 Color
Per variant above. Glass variant text always sits on the cream side of the tint (never white text on glass — fails contrast).

### 17.9 Motion
- Entrance staggered after hero portrait appears (§11.4 step 7)
- Ambient drift optional and subtle; suppressed under reduced motion
- **Never** attach to scroll parallax — see §11.8 anti-patterns

### 17.10 Positioning rules
- On mobile, **collapse** floating cards to inline chips beneath the portrait — never stack on top of a portrait on 360px width
- Never overlap a person's face — always offset to shoulder / side of frame
- Maximum **3 floating elements** per composition — more turns the hero into decoration soup

### 17.11 Accessibility
- Each floating card conveys real information — must be part of the DOM order (screen readers hear it after the hero headline / subheading, before the CTA)
- Glass variant contrast is verified against the underlying photograph's dominant color — if unreliable, promote to `floating-solid-card`
- Ambient drift respects `prefers-reduced-motion`
- Never encode content that only exists visually in the floating card (e.g., "5,000+ sessions" must also live somewhere accessible on the page, so its removal doesn't silently drop information)

### 17.12 Do / Don't
| ✅ Do | ❌ Don't |
|---|---|
| Max 3 floating elements | 6-badge confetti explosion |
| Offset from face | Chip covering the therapist's eye |
| Meaningful copy | "★ Amazing!" placeholder chips |
| Collapse to inline on mobile | Overlap face on 375px screen |

---

## Appendix A — Component-to-Section map

| Section (from Design Bible §21.3) | Components used |
|---|---|
| Nav | Navbar (§12), Primary Button (§1), Badge (§3) |
| Hero | Section Label (§16), Section Heading (§15), Primary Button (§1), Secondary Button (§2), Badge (§3), Floating UI Cards (§17) |
| Trust bar | Section Label (§16), Statistic Card (§4), Badge (§3) |
| Services | Section Heading (§15), Feature Card (§8) |
| How it works | Section Heading (§15), Feature Card (§8) `-step` variant |
| Psychologists | Section Heading (§15) `-split`, Psychologist Card (§5), Badge (§3), Secondary Button (§2) |
| Testimonials | Section Heading (§15), Testimonial Card (§6), Badge (§3) |
| Pricing | Section Heading (§15), Feature Card (§8) `-large`, Badge (§3) `-featured`, Primary Button (§1), Floating UI Cards (§17) |
| Why Kappiness | Section Heading (§15), Feature Card (§8) `-quiet`, Statistic Card (§4) |
| Guarantee | Section Heading (§15) `-centered`, Feature Card (§8), Floating UI Cards (§17) |
| Issues (empathy grid) | Section Heading (§15), Issue Card (§7) |
| FAQ | Section Heading (§15), Accordion (§9) |
| Final CTA | CTA Section (§10), Primary Button (§1), Secondary Button (§2), Badge (§3) |
| Footer | Footer (§11), Primary Button (§1), Secondary Button (§2) |
| Booking form | Input (§13), Checkbox (§14), Primary Button (§1), Section Heading (§15) |
| Sticky mobile CTA | Primary Button (§1) `xl`, Secondary Button (§2) `whatsapp`, Glass surface (§19) |

## Appendix B — Change log

- **v1.0** — Initial component library documentation.

## Appendix C — How to use this document

- **Before building any component:** read its section here in full, then read every Design Bible section it references.
- **When adding a new component:** add its entry here first (with all 12 sub-sections), then implement.
- **When modifying an existing component:** update this document in the same PR. A drift between docs and code is a bug.
- **When the design and this document disagree:** stop and reconcile. Either the design is wrong, or the component library is stale. Never diverge silently.

*The Component Library is the operational form of the Design Bible. Every component ships against these specs — or it does not ship.*
