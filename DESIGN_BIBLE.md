# Kappiness — Design Bible

> **Status:** Single source of truth.
> **Applies to:** Every screen, section, component, and asset in the Kappiness Google Ads landing surface.
> **Rule of thumb:** If a design decision isn't in this document, add it here first — then build it.

Kappiness is not a corporate mental-health SaaS. It is a **warm, quiet, editorial space** for someone in Kerala who is anxious at 11pm and is *finally* asking for help. The design must feel like a soft "we've got you", not a hospital form. Every choice below serves that emotion, filtered through the discipline of a high-Quality-Score Google Ads landing page.

---

## Table of Contents

1. [Brand Personality](#1-brand-personality)
2. [Visual Language](#2-visual-language)
3. [Spacing](#3-spacing)
4. [Typography](#4-typography)
5. [Color Palette](#5-color-palette)
6. [Buttons](#6-buttons)
7. [Cards](#7-cards)
8. [FAQ & Accordions](#8-faq--accordions)
9. [Navbar](#9-navbar)
10. [Footer](#10-footer)
11. [Animations](#11-animations)
12. [Hover Effects](#12-hover-effects)
13. [Border Radius](#13-border-radius)
14. [Shadows](#14-shadows)
15. [Image Style](#15-image-style)
16. [Photography Style](#16-photography-style)
17. [Illustration Style](#17-illustration-style)
18. [Icon Guidelines](#18-icon-guidelines)
19. [Glassmorphism Rules](#19-glassmorphism-rules)
20. [Background Shapes](#20-background-shapes)
21. [Section Spacing](#21-section-spacing)
22. [Responsive Rules](#22-responsive-rules)
23. [Accessibility](#23-accessibility)
24. [Google Ads Landing Page Best Practices](#24-google-ads-landing-page-best-practices)

---

## 1. Brand Personality

### 1.1 Who Kappiness is

| Attribute | Description |
|---|---|
| **Warm** | Speaks like a trusted friend, not a doctor. Sits beside the user, not above them. |
| **Calm** | Uncluttered surfaces, unhurried motion, generous whitespace. Nothing shouts. |
| **Human** | Real Malayali psychologists, real names, real faces. No stock photography clichés. |
| **Professional** | Credentials, verified badges, and clinical accuracy are visible without being loud. |
| **Hopeful** | Every section subtly suggests movement forward — never dwells in the problem. |
| **Discreet** | Booking feels private. No public feed, no shareable badges, no gamification. |
| **Rooted in Kerala** | Local language cues, culturally aware examples, no NRI-only or Delhi-centric framing. |

### 1.2 Who Kappiness is NOT

- Not a "wellness app" — no glossy gradients, no gamification, no streaks.
- Not a hospital site — no white coats, no stethoscopes, no cold blues.
- Not a startup pitch — no "revolutionizing mental health", no rocket icons.
- Not a meme brand — no over-friendly emojis in body copy, no forced humour.
- Not clinical/scientific-first — evidence is present, but empathy leads.

### 1.3 Voice Signature

- **Sentence rhythm:** short, then longer, then short. Mirrors calm breathing.
- **Pronouns:** "you" and "we". Never "the patient", "the client", "users".
- **Language mix:** English-primary. Malayalam warmth allowed for hero micro-copy and testimonials ("മനസ്സ് തുറന്നു സംസാരിക്കാം" ok as accent, never as core CTA).
- **Never say:** "cure", "fix", "sick", "crazy", "problem", "issue". Say: "support", "understand", "work through", "what you're going through".

---

## 2. Visual Language

### 2.1 Core aesthetic

**Quiet luxury meets modern therapy.** Think: the interior of a well-lit boutique clinic in Fort Kochi. Warm cream walls, one soft plant, a matte terracotta detail, one perfectly-lit editorial portrait. Not minimalism. Not maximalism. **Considered warmth.**

### 2.2 Visual pillars

| Pillar | Manifestation |
|---|---|
| **Editorial calm** | Serif display type. Left-aligned hero. Generous line-height. |
| **Soft geometry** | Rounded-but-not-bubbly corners (16–28px). No sharp 4px angles. |
| **Layered depth** | Background shapes, foreground content, floating trust chips — three subtle Z-planes. |
| **Warm neutrals** | Cream base (not stark white). Sage as the calm hero. Terracotta as human warmth. |
| **Restrained motion** | Content fades and rises 8–12px. Nothing spins, bounces, or overshoots. |
| **Human anchor** | A real face or a soft illustrated moment on every scroll of the page. |

### 2.3 Composition principles

- **One idea per section.** Never combine "services + pricing + testimonials" in one visual block.
- **Left-aligned by default.** Center only for pure trust modules (badge rows, guarantee bar, hero on mobile).
- **Break the grid intentionally.** One asymmetric element per section (offset image, tilted card, orb behind heading) — never two.
- **Ample air.** If a section feels "done", add 20% more vertical padding.

### 2.4 Do / Don't at a glance

| ✅ Do | ❌ Don't |
|---|---|
| Cream background | Pure `#FFFFFF` background |
| Fraunces for headings | Poppins / Montserrat for headings |
| One sage CTA per view | Rainbow buttons, competing CTAs |
| Real photos of Malayali therapists | Stock white-coat images |
| 24–28px card radius | 8px or "pill everywhere" radius |
| Soft, ambient shadows | Hard drop shadows, neumorphism |
| Left-aligned editorial hero | Centered marketing-copy hero |

---

## 3. Spacing

Kappiness runs on an **8-point spacing scale**. Everything — margins, padding, gaps, icon offsets — is a multiple of 4 (finer detail) or 8 (structural).

### 3.1 Scale tokens

| Token | Pixels | rem | Typical use |
|---|---|---|---|
| `space-0` | 0 | 0 | Reset |
| `space-1` | 4 | 0.25 | Inline icon nudge, chip inner |
| `space-2` | 8 | 0.5 | Icon → text gap, tight chips |
| `space-3` | 12 | 0.75 | Form field inner padding |
| `space-4` | 16 | 1 | Base body padding, card gaps |
| `space-5` | 20 | 1.25 | Between related items |
| `space-6` | 24 | 1.5 | Card inner padding (mobile) |
| `space-8` | 32 | 2 | Card inner padding (desktop), stack gap |
| `space-10` | 40 | 2.5 | Between sub-sections |
| `space-12` | 48 | 3 | Between H2 and content |
| `space-16` | 64 | 4 | Between grouped modules |
| `space-20` | 80 | 5 | Section padding (mobile) |
| `space-24` | 96 | 6 | Section padding (tablet) |
| `space-32` | 128 | 8 | Section padding (desktop) |
| `space-40` | 160 | 10 | Hero section vertical (desktop) |

### 3.2 Rules

- Never use arbitrary values (`padding: 37px`). If a design needs 36px, snap to 32 or 40.
- Vertical rhythm inside a section: **heading → 24px → subheading → 40px → content**.
- Between adjacent cards in a grid: **24px mobile, 32px desktop**.
- A CTA button's *breathing room* (space to nearest element) must be ≥ 32px.

---

## 4. Typography

### 4.1 Type families

| Role | Family | Weights used | Character |
|---|---|---|---|
| **Display / Headings** | **Fraunces** (variable serif, opsz 9–144, wght 300–700, SOFT 0–100) | 400, 500, 600 | Warm, editorial, human curves — the soul of Kappiness |
| **Body / UI** | **Inter** (variable, wght 100–900) | 400, 500, 600, 700 | Neutral, hyper-legible, universal |
| **Malayalam accents** | **Noto Serif Malayalam** (fallback: system) | 400, 500 | For occasional native-language phrases |

Both English families are self-hosted `woff2` via `public/fonts/`. `font-display: swap`. Preload only the two variable files actually used above the fold.

### 4.2 Type scale (fluid — mobile → desktop)

Uses `clamp()`-style ranges. All sizes in `rem`.

| Token | Mobile → Desktop | Line-height | Weight | Tracking | Family |
|---|---|---|---|---|---|
| `display-xl` | 3.0 → 5.0 | 1.02 | 500 | −0.03em | Fraunces (opsz 96) |
| `display-lg` | 2.5 → 4.0 | 1.05 | 500 | −0.025em | Fraunces (opsz 72) |
| `display-md` | 2.0 → 3.0 | 1.1 | 500 | −0.02em | Fraunces (opsz 48) |
| `h1` | 2.0 → 2.75 | 1.1 | 500 | −0.02em | Fraunces (opsz 40) |
| `h2` | 1.75 → 2.25 | 1.15 | 500 | −0.015em | Fraunces (opsz 32) |
| `h3` | 1.375 → 1.625 | 1.25 | 500 | −0.01em | Fraunces (opsz 24) |
| `h4` | 1.125 → 1.25 | 1.3 | 600 | −0.005em | Inter |
| `body-lg` | 1.125 → 1.1875 | 1.6 | 400 | 0 | Inter |
| `body` | 1.0 → 1.0625 | 1.65 | 400 | 0 | Inter |
| `body-sm` | 0.875 → 0.9375 | 1.55 | 400 | 0.005em | Inter |
| `caption` | 0.75 → 0.8125 | 1.4 | 500 | 0.02em | Inter |
| `overline` | 0.75 → 0.75 | 1.2 | 600 | 0.12em (UPPERCASE) | Inter |

### 4.3 Typographic rules

- **Headings:** always Fraunces, never bold (max weight 600). Weight 500 is the workhorse.
- **Body:** always Inter 400. Never justify. Never full-caps beyond 4-word overlines.
- **Line length:** max 68 characters (`max-width: 62ch`) for body, 20 words for headings.
- **Numerals:** enable `font-variant-numeric: tabular-nums` for prices, ratings, phone numbers.
- **Ligatures:** enable standard ligatures in Fraunces (`ss01` for the softer 'a', `ss02` for softer 'g').
- **Italic:** used sparingly in headings for emotional emphasis ("we *hear* you") — Fraunces italic only.
- **Malayalam:** never mix in mid-sentence with English within headings. Use as pull-quote or aside only.

### 4.4 Hero typography specimen (rule, not example markup)

- Eyebrow overline in sage, 12–13px, uppercase, letter-spacing 0.12em.
- Display headline in Fraunces 500, tracking −0.025em, line-height 1.02, ink color.
- One or two hero words rendered in Fraunces *italic* for warmth — never more.
- Subheading in Inter 400, `body-lg`, muted ink, max 22 words.

---

## 5. Color Palette

Everything is expressed as HSL-friendly design tokens. The palette is deliberately narrow — 3 hue families + a full neutral ramp — so the surface stays quiet.

### 5.1 Brand hues

#### Sage — the calming anchor

| Token | Hex | Use |
|---|---|---|
| `sage-50` | `#F1F5EF` | Whisper background tint, hover fill |
| `sage-100` | `#E1EADD` | Section background, subtle card fill |
| `sage-200` | `#C6D6BF` | Divider, low-contrast border |
| `sage-300` | `#A5BE9B` | Illustration mid-tone |
| `sage-400` | `#7FA275` | Icon accent |
| `sage-500` | `#5B8250` | **Primary brand color**, primary CTA fill |
| `sage-600` | `#476B3F` | CTA hover, active links |
| `sage-700` | `#365632` | Heading accent, badge text |
| `sage-800` | `#284022` | Deep contrast use only |
| `sage-900` | `#1B2E17` | Rare — extreme depth |

#### Clay — the human warmth

| Token | Hex | Use |
|---|---|---|
| `clay-50` | `#FBEFE8` | Whisper background |
| `clay-100` | `#F5DBCC` | Testimonial card fill |
| `clay-200` | `#EBBFA5` | Subtle highlight |
| `clay-300` | `#DFA07E` | Illustration accent |
| `clay-400` | `#D08260` | Secondary icon fill |
| `clay-500` | `#B96742` | **Secondary accent** — sparing use |
| `clay-600` | `#994F30` | Only for pull quotes, rare emphasis |

#### Sky — moments of quiet clarity

| Token | Hex | Use |
|---|---|---|
| `sky-50` | `#EEF3F5` | Info card background |
| `sky-100` | `#D8E4E9` | Trust-badge chip fill |
| `sky-300` | `#98B6C1` | Icon in "how it works" step |
| `sky-500` | `#5B8494` | Secondary link, informational icon |

### 5.2 Base & neutrals

| Token | Hex | Use |
|---|---|---|
| `cream-base` | `#FBF7F0` | **Page background** — never use pure white |
| `cream-raised` | `#F5EFE4` | Card background on hero, elevated surfaces |
| `cream-sunken` | `#F0E9DA` | Inset panel, blockquote background |
| `ink-900` | `#1F2A24` | Primary heading color |
| `ink-800` | `#2E3A33` | Secondary heading |
| `ink-700` | `#4A5550` | Body text |
| `ink-500` | `#7A857F` | Muted body, captions |
| `ink-400` | `#A0AAA5` | Placeholder text |
| `ink-200` | `#D4DAD6` | Divider lines |
| `pure-white` | `#FFFFFF` | Only inside cards on cream backgrounds, form inputs |

### 5.3 Semantic

| Token | Hex | Use |
|---|---|---|
| `success` | `#3F8A5C` | Form success, verified badges |
| `warning` | `#C68A2E` | Gentle warning — used almost never |
| `error` | `#B54B3E` | Form validation only. Never scary red. |
| `info` | `#5B8494` | Info toasts, hint text |
| `focus-ring` | `#5B8250` at 40% alpha | Keyboard focus outline |

### 5.4 Color rules

- **60 / 30 / 10 rule** — 60% cream neutrals, 30% ink text, 10% sage/clay accents.
- **One primary color per view.** If sage is the CTA, clay is not a competing button — it's a quote pull.
- **Never gradient two brand hues together.** Gradients are within one hue family only (e.g., `sage-100 → sage-50`).
- **Never pure black.** Text is `ink-900` (`#1F2A24`) — warmer, softer on eyes.
- **Never pure white on cream background.** Use `cream-raised` for card surfaces to avoid harsh contrast breaks.
- **Dark mode:** not supported in v1. Page is designed cream-first.
- **Contrast:** all text ≥ WCAG AA (see §23).

### 5.5 Gradients (used sparingly)

| Name | Definition | Use |
|---|---|---|
| `gradient-hero-orb` | Radial `sage-200 → sage-50 → transparent` | Behind hero heading |
| `gradient-warm-orb` | Radial `clay-100 → clay-50 → transparent` | Behind testimonials |
| `gradient-quiet-fade` | Linear `cream-base → sage-50` | Section transitions |

All gradients are radial or gentle linear at ≤ 15° — never diagonal marketing-style bands.

---

## 6. Buttons

### 6.1 Hierarchy — only 3 levels exist

| Level | Purpose | Frequency per view |
|---|---|---|
| **Primary** | The single most important action ("Book Free Call") | **Exactly one** hero + one repeat below fold |
| **Secondary** | Adjacent alternative ("Chat on WhatsApp") | Max 1 alongside primary |
| **Tertiary / Ghost** | Low-stakes navigation ("Learn more", "See all FAQs") | As needed |

An additional **icon-only button** exists for compact contexts (mobile sticky bar, form field actions).

### 6.2 Anatomy

- **Shape:** pill (`radius-full`) for CTAs, `radius-xl` (16px) for form buttons.
- **Height tokens:**
  - `btn-sm`: 40px
  - `btn-md`: 48px (default)
  - `btn-lg`: 56px (hero CTA)
  - `btn-xl`: 64px (mobile sticky, thumb-friendly)
- **Horizontal padding:** height × 0.75 minimum.
- **Icon size:** 18px for md, 20px for lg, 24px for xl. Gap between icon and label: 8px.
- **Label:** Inter 500, `body-sm` on `sm`, `body` on `md`, `body-lg` on `lg`+. Never uppercase.
- **Cursor:** `pointer` on all clickable. `not-allowed` when disabled.

### 6.3 Primary button

- **Fill:** `sage-500`
- **Text:** `cream-base`
- **Border:** none
- **Shadow (rest):** `shadow-cta-rest` — `0 1px 2px rgba(31,42,36,0.08), 0 8px 24px -8px rgba(91,130,80,0.35)`
- **Hover:** fill shifts to `sage-600`, shadow grows to `shadow-cta-hover`, translateY(−1px).
- **Active:** fill `sage-700`, translateY(0), shadow reduced.
- **Focus-visible:** 2px `focus-ring` outline + 2px cream offset.
- **Disabled:** `sage-500` at 40% opacity, `cursor: not-allowed`, no shadow.

### 6.4 Secondary button

- **Fill:** `cream-raised`
- **Text:** `ink-900`
- **Border:** 1px `sage-200`
- **Shadow:** `shadow-xs` — `0 1px 2px rgba(31,42,36,0.06)`
- **Hover:** border → `sage-400`, fill → `sage-50`.

### 6.5 Tertiary / Ghost

- **Fill:** transparent
- **Text:** `sage-600`, weight 500, with subtle underline offset 3px on hover.
- **Padding:** vertical 8px, horizontal 4px.

### 6.6 WhatsApp button (special)

- **Fill:** `#25D366` (brand green — sacred, unchanged)
- **Text:** `#FFFFFF`
- **Icon:** WhatsApp glyph left, 20px.
- **Everything else** (radius, shadow, motion) matches primary button spec.

### 6.7 Motion

- Transition: `all 180ms cubic-bezier(0.4, 0, 0.2, 1)`.
- Hover lift: `translateY(-1px)`. Never more than 2px.
- No pulse animation by default. Sticky mobile CTA gets a **one-time attention pulse** (see §11.6).

### 6.8 Anti-patterns

- ❌ Gradient buttons.
- ❌ Buttons with drop shadows > 4px vertical.
- ❌ Uppercase button text.
- ❌ Two primary buttons in one section.
- ❌ Rounded rectangle with 8px radius (looks corporate SaaS).

---

## 7. Cards

Cards are the workhorse of every mid-page section. They must feel **calm, elevated, human**.

### 7.1 Card taxonomy

| Type | Use |
|---|---|
| **Service card** | One counselling service (Anxiety, Depression, Relationships…) |
| **Psychologist card** | Individual therapist profile |
| **Testimonial card** | Client story with rating |
| **How-it-works step card** | Numbered step in booking flow |
| **Pricing card** | Session plan pricing |
| **Trust card** | Verified stat / credential |
| **FAQ item card** | Accordion item (see §8) |
| **Comparison row** | vs. traditional therapy |

### 7.2 Shared card spec

- **Background:** `cream-raised` on cream page, `pure-white` inside sage/clay-tinted sections.
- **Radius:** `radius-2xl` (24px) — the Kappiness signature.
- **Border:** 1px `ink-200` at 60% alpha. Removed on hover-elevated cards; kept on static info cards.
- **Padding:** 24px mobile, 32px desktop. Testimonial cards get 32/40.
- **Shadow (rest):** `shadow-card-rest` — `0 1px 2px rgba(31,42,36,0.04), 0 8px 20px -12px rgba(31,42,36,0.10)`.
- **Shadow (hover, if interactive):** `shadow-card-hover` — `0 4px 8px rgba(31,42,36,0.06), 0 24px 48px -16px rgba(31,42,36,0.14)`, lift `translateY(-4px)`.
- **Transition:** `all 240ms cubic-bezier(0.4, 0, 0.2, 1)`.

### 7.3 Anatomy rules

- Icon or image always sits **top-left** (Western reading anchor), size 40–56px.
- Heading (H3, Fraunces 500) sits below icon with 20px gap.
- Body text (Inter 400, `body-sm`) sits below heading with 12px gap.
- Optional link/CTA sits bottom-left with 24px top spacing.
- Cards inside a grid must be **equal height** — content is authored to fit.

### 7.4 Psychologist card variant

- Portrait photo top, 4:5 ratio, radius `radius-xl` (16px), padding 0 (bleed to card edge with 24px reveal below).
- Name in Fraunces 500 h3.
- Credentials in `caption` overline in `sage-700`.
- Languages spoken listed as small chips (`sage-50` fill, 12px text).
- "Book with [Name]" tertiary link at bottom.

### 7.5 Testimonial card variant

- Optional client photo — 48px circle, top-left.
- Star rating in `clay-500`, 16px stars.
- Quote in Fraunces 400 *italic*, `body-lg`, `ink-800`.
- Attribution in Inter 500, `caption`, `ink-500`. City optional ("— Priya, Kochi").
- Google or verified badge bottom-right, 20px, muted.

### 7.6 Pricing card variant

- **Featured plan:** subtle `sage-50` fill, `sage-500` 2px border, floating "Most chosen" chip.
- **Other plans:** default card spec.
- Price in Fraunces 500, `display-md`, with `tabular-nums`.
- Currency symbol smaller and superscript-baseline aligned.
- Feature list uses check icon in `sage-500`, 18px, with 12px gap.

### 7.7 Anti-patterns

- ❌ Cards with rainbow accent borders.
- ❌ Cards with more than one CTA inside.
- ❌ Cards with `overflow: hidden` cutting a portrait's forehead.
- ❌ Text-only cards with no visual anchor (icon/photo/number).

---

## 8. FAQ & Accordions

### 8.1 FAQ layout

- **Single-column, max-width 720px, center-aligned column.** Never a two-column FAQ grid — reduces trust and scan-ability.
- **Stacked cards** (not flat lines) — each question is a discrete card with 16px vertical gap.
- Anchor links on each item (`id="faq-can-i-cancel"`) for shareability and SEO.

### 8.2 Accordion item — closed state

- Background: `cream-raised`.
- Radius: `radius-xl` (16px).
- Padding: 20px 24px (mobile), 24px 28px (desktop).
- Border: 1px `ink-200` at 50%.
- Question text: Inter 500, `body-lg`, `ink-900`, left-aligned.
- Chevron: Lucide `Plus` icon, 20px, `ink-500`, right-aligned.
- Cursor: `pointer` across entire row.

### 8.3 Accordion item — open state

- Background: `pure-white`.
- Border: 1px `sage-300`.
- Shadow: `shadow-card-rest` upgrades.
- Icon: rotates/swaps from `Plus` to `Minus`, 200ms ease.
- Answer text: Inter 400, `body`, `ink-700`, line-height 1.65, top padding 16px, bottom padding 4px inside card.
- Answer max width inside card: 62ch — never full-bleed at large widths.

### 8.4 Motion

- Expand: height auto-animate with `max-height` easing over **280ms** cubic-bezier(0.4, 0, 0.2, 1).
- Content fades in `opacity 0 → 1` over the last 180ms.
- Collapse: same easing, but **220ms** (slightly quicker close feels responsive, not slow).
- Prefers-reduced-motion: fade only, no height animation.

### 8.5 Behavior

- **Multiple can be open** — do not force single-open (single-open frustrates comparison scanning on Google Ads audiences).
- Keyboard: `Tab` focuses, `Space`/`Enter` toggles. Focus ring visible on button (see §23).
- Analytics: `faq_open` event fires with question slug — feeds question priority in future.

### 8.6 FAQ content rules

- Answer starts by **directly answering** ("Yes.", "No.", "It usually takes…") — never "Great question…".
- Keep answers ≤ 60 words. If longer, split into two questions.
- 8–12 questions max on the primary landing page. Route deeper FAQs to a dedicated page.

---

## 9. Navbar

The nav on a Google Ads landing page is intentionally **minimal** — its job is to reassure legitimacy, not to route users away.

### 9.1 Structure

- **Left:** Kappiness wordmark + mark, 32px height, links to top of page (no external nav).
- **Center:** *empty by default.* One optional trust chip ("Verified by Google Reviews · 4.9★") on desktop only.
- **Right:** one phone/CTA — "Call: +91 …" (tertiary button) + "Book Free Call" (primary button).
- **Mobile:** wordmark left, single "Book" primary button right. **No hamburger menu.** No secondary navigation exists.

### 9.2 Visual spec

- Height: 72px desktop, 64px mobile.
- Background at top of page: transparent over hero.
- Background after scrolling past 40px: `cream-base` at 85% opacity with backdrop-blur 12px (see §19).
- Bottom border after scroll: 1px `ink-200` at 40%.
- Padding: horizontal matches container (see §22.4).
- Motion on scroll: background/border fades in over 200ms.

### 9.3 CTAs in nav

- Primary "Book Free Call" — `btn-md` primary.
- Phone link — Inter 500 with `Phone` Lucide icon (16px). Tel-linked. On mobile, phone is icon-only (24px), sits left of primary button.

### 9.4 Trust chip (desktop only)

- Pill shape, `cream-raised` fill, `ink-200` border.
- Google icon 14px + text "4.9 · 200+ reviews" in `caption`.
- Fades in after 400ms on page load.

### 9.5 Anti-patterns

- ❌ Menus with "Home / About / Services / Blog / Contact" — dilutes conversion.
- ❌ Search bar in nav.
- ❌ Language toggle in nav (place in footer if needed).
- ❌ Sticky nav that grows/shrinks aggressively.

---

## 10. Footer

The footer is a **trust and compliance zone**, not a sitemap.

### 10.1 Structure (top → bottom)

1. **Reassurance strip** — one sentence: "Confidential, licensed, and here whenever you're ready." Fraunces italic, `body-lg`, centered.
2. **CTA repeat** — one primary + WhatsApp secondary, centered.
3. **Contact block** — phone (tel-link), WhatsApp, email, hours (IST), all as tel/mailto/wa.me links.
4. **Credentials strip** — RCI (Rehabilitation Council of India) reg no., BACP/APA if applicable, verified badges. Grayscale row.
5. **Legal row** — Privacy Policy · Terms of Service · Refund Policy · Sitemap.
6. **Base line** — © Kappiness Online Counselling · Kerala, India · Made with care.

### 10.2 Visual spec

- Background: `sage-700` on desktop, or `cream-sunken` for lighter treatment (choose one and stay consistent).
- Text on dark footer: `cream-base` primary, `sage-100` muted.
- Padding: 96px top / 48px bottom on desktop, 64px / 32px on mobile.
- Max width: 1200px container, centered.
- Links: no underline default, 1px underline on hover with 3px offset.

### 10.3 Rules

- **No newsletter signup** — this is a lead-capture landing page, not a content site. Removing signup form focuses conversion on booking.
- **No social icons.** Optional single Instagram link in caption row only if genuinely active.
- **Emergency disclaimer required** at the bottom in `caption` size: "If you or someone you know is in crisis, please call iCall at 9152987821 or Vandrevala at 1860-2662-345 — free, 24×7."
- **Data protection line** required in caption: "We follow India's DPDP Act 2023. Your session data is confidential and never shared without explicit consent."

### 10.4 Anti-patterns

- ❌ Giant 4-column footers with "Company / Product / Resources / Legal".
- ❌ Language pickers, currency pickers, region pickers.
- ❌ App store badges (we're a service, not an app).

---

## 11. Animations

**Rule zero:** motion serves calm and clarity. If an animation makes something feel *urgent, playful, or attention-grabbing*, it's wrong for this brand.

### 11.1 Timing tokens

| Token | Duration | Use |
|---|---|---|
| `motion-instant` | 100ms | Focus rings, toggles |
| `motion-fast` | 180ms | Buttons, links, hover state changes |
| `motion-base` | 240ms | Cards, chips, accordion answer fade |
| `motion-slow` | 320ms | Section reveals, image parallax |
| `motion-slower` | 480ms | Hero staggered entrance, orbs drift |
| `motion-slowest` | 800ms | Background orb rotation loops |

### 11.2 Easing tokens

| Token | Curve | Use |
|---|---|---|
| `ease-out-soft` | `cubic-bezier(0.22, 1, 0.36, 1)` | **Default** for entrances |
| `ease-in-out-quiet` | `cubic-bezier(0.4, 0, 0.2, 1)` | Hovers, accordion |
| `ease-out-elastic` | `cubic-bezier(0.34, 1.2, 0.64, 1)` | **Reserved** — only sticky mobile CTA appearance |
| `linear` | linear | Only for loops (orb rotation, marquee) |

**Never use `bounce` or overshoot ≥ 1.4 magnitude.** No wobble, no jelly.

### 11.3 Scroll-triggered reveals

- Distance: elements enter with `translateY(12px)` and `opacity 0 → 1`.
- Duration: `motion-slow` (320ms).
- Easing: `ease-out-soft`.
- Trigger: element crosses **15% viewport threshold** (not on immediate scroll).
- Stagger: children animate with 60ms delay each, max 6 children — anything beyond snaps together.
- **Only once per page load.** No re-animating on scroll up.

### 11.4 Hero entrance sequence

1. Eyebrow overline fades in (0ms, 240ms duration).
2. Headline fades + rises 12px (120ms delay, 480ms).
3. Subheading fades + rises 8px (280ms delay, 400ms).
4. CTA cluster fades in with subtle scale 0.98 → 1 (440ms delay, 320ms).
5. Trust chips fade in (580ms delay, 320ms).
6. Hero image fades + rises 16px (200ms delay, 600ms).
7. Background orbs fade in (0ms, 800ms).

### 11.5 Background orbs

- Slow rotate loop: 60–90s linear, full 360°.
- Slow drift: `translate(-8px, 4px)` and back over 12s ease-in-out, infinite alternate.
- **Never** parallax-linked to scroll — causes jank on mid-range Android.

### 11.6 Sticky mobile CTA

- Slides up from below viewport once user has scrolled ≥ 20% of page.
- `translateY(100%) → 0` with `ease-out-elastic`, 480ms.
- **One-time pulse** on primary button 800ms after appearing: `box-shadow` breathing over 1.2s, one cycle only. Never repeating.

### 11.7 Reduced motion

Global rule when `prefers-reduced-motion: reduce`:

- All translate/scale entrances → opacity-only fade over 180ms.
- All infinite loops (orbs, marquees) → static, no motion.
- Accordion height animation → instant, no easing.
- Sticky CTA appears without slide-in.
- Hover lifts (translateY) → shadow-only change.

### 11.8 Anti-patterns

- ❌ Parallax on hero image.
- ❌ Text typewriter effect on hero (kills LCP).
- ❌ Auto-playing looping videos in hero > 6s.
- ❌ AOS-library "flip", "zoom-out-back-right", or any dramatic reveal.
- ❌ Cursor followers, magnetic buttons.

---

## 12. Hover Effects

Hover exists on desktop only. **No hover states may be the sole indicator** of interactivity — always pair with cursor, color, or focus signal.

### 12.1 Universal rules

- Duration: `motion-fast` (180ms).
- Easing: `ease-in-out-quiet`.
- Only these properties may change on hover: `background`, `color`, `border-color`, `box-shadow`, `transform: translateY(-1px..-4px)`, `opacity`.
- **No scale > 1.02.** No rotation. No filter changes (except grayscale reveal on B/W logos).

### 12.2 Per-element hover behavior

| Element | Hover behavior |
|---|---|
| **Primary button** | Fill darker by one step, `translateY(-1px)`, shadow grows |
| **Secondary button** | Border darkens, fill tints `sage-50` |
| **Tertiary link** | Underline appears with 3px offset, `sage-600` deepens to `sage-700` |
| **Card (interactive)** | `translateY(-4px)`, shadow grows, border fades out |
| **Card (info-only)** | No hover — cursor `default` |
| **Psychologist card** | Portrait `scale(1.02)` inside its rounded mask, name gets underline |
| **FAQ closed** | Background tints `cream-sunken`, chevron `ink-500 → ink-700` |
| **Nav link** | Underline appears with 3px offset |
| **Icon link (footer)** | Icon `opacity 0.7 → 1` |

### 12.3 Touch devices

- Suppress hover styles with `@media (hover: hover) and (pointer: fine)`.
- Provide `:active` states instead: brief background flash for 120ms.

---

## 13. Border Radius

Radius is a strong voice choice. Kappiness leans **soft and rounded** without becoming pill-shaped-everything.

### 13.1 Tokens

| Token | Value | Use |
|---|---|---|
| `radius-none` | 0 | Almost never — only dividers |
| `radius-xs` | 4px | Chevron backgrounds, tiny badges |
| `radius-sm` | 8px | Form input inside a card, small chips |
| `radius-md` | 12px | Standard chip, secondary chip |
| `radius-lg` | 16px | Form buttons, form inputs (main), FAQ card |
| `radius-xl` | 20px | Photo containers within cards |
| `radius-2xl` | 24px | **Cards** — the Kappiness default |
| `radius-3xl` | 32px | Hero image mask, featured pricing card |
| `radius-4xl` | 40px | Large section-wrapper "island" backgrounds |
| `radius-full` | 9999px | CTAs, circular avatars, orbs |

### 13.2 Rules

- **Never mix radius sizes within the same card** (e.g., 24px outer + 4px inner button). Inner buttons follow their own scale, but keep it visually harmonious: card 24px → inner pill 9999px is fine; card 24px → inner 8px feels broken.
- **Portrait masks:** always `radius-xl` (20px) or full circle. Never rectangle.
- **Section islands:** if a section sits on a tinted rounded "island", use `radius-4xl` (40px). Only apply on desktop ≥ 1024px — on mobile, the island goes full-bleed with `radius-none`.

---

## 14. Shadows

Kappiness shadows are **soft, warm, and directional (downward + slight y-offset)** — never neumorphic, never colored-glow.

### 14.1 Shadow tokens

| Token | Definition | Use |
|---|---|---|
| `shadow-xs` | `0 1px 2px rgba(31,42,36,0.06)` | Chip, subtle border replacement |
| `shadow-sm` | `0 1px 3px rgba(31,42,36,0.06), 0 1px 2px rgba(31,42,36,0.04)` | Secondary button rest |
| `shadow-card-rest` | `0 1px 2px rgba(31,42,36,0.04), 0 8px 20px -12px rgba(31,42,36,0.10)` | Card default |
| `shadow-card-hover` | `0 4px 8px rgba(31,42,36,0.06), 0 24px 48px -16px rgba(31,42,36,0.14)` | Card hover |
| `shadow-cta-rest` | `0 1px 2px rgba(31,42,36,0.08), 0 8px 24px -8px rgba(91,130,80,0.35)` | Primary CTA rest |
| `shadow-cta-hover` | `0 2px 4px rgba(31,42,36,0.10), 0 16px 32px -8px rgba(91,130,80,0.45)` | Primary CTA hover |
| `shadow-lifted` | `0 8px 16px rgba(31,42,36,0.08), 0 32px 64px -16px rgba(31,42,36,0.18)` | Featured pricing, modal |
| `shadow-focus` | `0 0 0 2px #FBF7F0, 0 0 0 4px rgba(91,130,80,0.5)` | Keyboard focus ring |

### 14.2 Rules

- **No shadow > 64px blur.** Anything larger looks fake.
- **Shadow color is always warm-black** (`rgba(31,42,36,X)`), never pure `rgba(0,0,0,X)`.
- **Primary CTA is the only shadow tinted with brand hue** (sage). All other shadows are neutral.
- **No inset shadows** except inside form inputs on focus (subtle 1px inner ring).
- **No shadow on tinted-background cards** (e.g., a card sitting on `sage-100` uses a border instead).

---

## 15. Image Style

### 15.1 Universal image rules

- **Format:** AVIF primary, WebP fallback, JPEG last resort. PNG only for logos with alpha.
- **Aspect ratios (locked):**
  - Hero portrait: 4:5 or 3:4
  - Psychologist portrait: 4:5
  - Testimonial avatar: 1:1
  - Service illustration/photo: 3:2
  - Open Graph: 1200×630
- **Compression:** target < 80KB per above-fold image, < 150KB below-fold.
- **Loading:** `loading="lazy"` on everything below fold. Hero image is `priority`.
- **Placeholder:** blurred low-quality dominant-color LQIP.
- **Sizes attribute:** always set to prevent CLS.
- **Alt text:** mandatory, descriptive (never "image", "photo of…"). Empty `alt=""` for decorative only.

### 15.2 Image treatments

| Context | Treatment |
|---|---|
| Photograph inside card | 20px radius, no border, no filter |
| Photograph as hero | 24–32px radius, subtle 1px `ink-200` inner-shadow to define edge on cream |
| Photograph over color | 24px radius, no additional shadow |
| Testimonial avatar | Full circle, 1px `cream-base` inner ring, subtle warm-black shadow |
| Decorative background photo | Muted with 60% cream-tinted overlay to keep foreground readable |

### 15.3 Never

- ❌ Duotone photos.
- ❌ Photos with hard drop shadows.
- ❌ Rotated photos (except one small offset on hero at max −2°).
- ❌ Full-bleed dark photos (breaks calm).

---

## 16. Photography Style

### 16.1 Subject direction

- **Real Malayali therapists and, where consent allows, real clients.** No agency stock.
- **Ethnicity, age, gender balance:** diverse — reflect Kerala's actual demographics. Include women in leadership, older clients, men opening up (breaks stigma).
- **Wardrobe:** everyday — kurtas, cotton shirts, sarees, casual western wear. **No white coats. No suits.**
- **Setting:** warm indoor light — living room, a therapist's actual practice, a study corner. **Never a corporate conference room.**
- **Expression:** genuine soft smile, thoughtful listening, calm eye contact. **Never posed selling smiles.**

### 16.2 Lighting & color grade

- **Golden hour / soft window light.** Never harsh flash. Never studio white-cyc.
- **Warm white balance** (~4500K). Slight orange/warm cast — matches cream palette.
- **Low-medium contrast.** No crushed shadows. No blown highlights.
- **Grain:** a whisper of film grain is acceptable and welcome; digital sharpening is not.
- **Skin tones:** natural — no beauty-filter smoothing. Freckles, wrinkles, texture are on-brand.

### 16.3 Composition

- Rule of thirds default.
- Subject often looking slightly off-camera (mid-conversation feel) — not always eye contact.
- Negative space on one side for text overlay on hero.
- Environmental details visible (books, plant, warm lamp) to signal humanity.

### 16.4 Photography brief for shoots

- Deliverables per subject: 1 hero landscape, 1 hero portrait, 1 detail (hands, cup of tea, notebook), 1 candid mid-motion.
- Location: therapist's actual practice or a warm home-office scout.
- Editing: minimal — exposure, white balance, gentle color correction. **No preset filters** (no Kodak Portra emulation is required; the palette handles that).

### 16.5 Anti-patterns

- ❌ Business handshake shots.
- ❌ Woman-head-in-hands "sad" stock imagery.
- ❌ Rainbow yoga sunrise silhouettes.
- ❌ White-coat "expert" poses.
- ❌ Overhead flatlays of pills / therapy tools.

---

## 17. Illustration Style

Where photography can't reach (steps, abstract concepts, empty states), illustration takes over — **always in the same warm register**.

### 17.1 Style DNA

- **Editorial line + soft fill.** Think: New Yorker meets contemporary wellness. Hand-drawn feel, not vector-perfect.
- **Palette:** brand palette only — sage, clay, sky, cream. Never introduce new hues.
- **Line weight:** 1.5–2px consistent stroke, warm-black `#2E3A33` — never true black.
- **Fills:** flat, one-color-per-shape, occasional 10% grain texture.
- **No gradients** within illustration.
- **No 3D, no isometric, no Corporate Memphis (floating limbs).**

### 17.2 Subject matter

- Warm domestic scenes — a chair by a window, a hand holding a phone with a video call, a plant, a soft blanket.
- Metaphorical calm — small landscapes, a boat on backwaters (rare, Kerala-rooted), a lamp glow.
- Abstract organic shapes for section transitions.

### 17.3 Use cases

- "How it works" step icons (large 96–128px).
- Empty states in forms.
- FAQ section anchor illustration.
- 404 page hero.

### 17.4 Sourcing

- Custom-commissioned only. No stock illustration libraries (unDraw, Storyset).
- SVG delivery, optimized via SVGO, `viewBox="0 0 200 200"` normalized.

---

## 18. Icon Guidelines

### 18.1 System

- **Library:** [Lucide](https://lucide.dev) — chosen for calm, geometric humanist strokes that pair with Fraunces/Inter.
- **Custom brand icons** (WhatsApp mark, Kappiness logo mark, Google Reviews mark) live in `src/components/icons/custom/` and match Lucide's stroke feel — 1.5–2px stroke on 24×24 grid.

### 18.2 Sizing

| Size | Use |
|---|---|
| 14px | Inline in `caption` text (rare) |
| 16px | Inline in body text, small chip icon |
| 18px | Standard button icon (`btn-sm`) |
| 20px | Standard button icon (`btn-md`), FAQ chevron |
| 24px | Card header icon (default), footer social |
| 32px | Trust badge, service card feature icon |
| 40px | "How it works" step icon (mobile) |
| 48–56px | Service card hero icon |
| 96–128px | Section anchor illustrations |

### 18.3 Stroke & style rules

- **Stroke width:** always 1.75 (Lucide's mid-warm setting) — override the default 2.
- **Fill:** none by default. Filled variants only for star ratings, WhatsApp icon, and check-marks inside primary CTAs.
- **Color:** inherits from text color unless intentionally accented in `sage-500` or `clay-500`.
- **Alignment:** icon vertically centered with body text via `line-height: 1` on icon wrapper.
- **Never rotate icons** for stylistic reasons.
- **Never mix icon libraries** (no Heroicons + Lucide together).

### 18.4 Semantic icon vocabulary

| Concept | Lucide icon | Notes |
|---|---|---|
| Booking / calendar | `CalendarCheck` | Not `Calendar` — the check reinforces confirmation |
| Confidential | `Lock` or `ShieldCheck` | `ShieldCheck` preferred for trust framing |
| Verified | `BadgeCheck` | Never `CheckCircle` alone |
| Chat / WhatsApp | Custom `WhatsAppMark` | Never Lucide `MessageCircle` for WhatsApp |
| Call | `Phone` | Filled version on primary CTA only |
| Anxiety service | `Wind` | Soft, breath metaphor |
| Depression service | `CloudRain` | Not `Frown` |
| Relationship service | `HeartHandshake` | Not `Heart` alone |
| Family | `Users` | |
| Rating star | `Star` (filled) | `clay-500` |
| Language | `Languages` | For multilingual availability |

---

## 19. Glassmorphism Rules

Glass is used **sparingly and only for functional overlays** — never as decoration.

### 19.1 Where glass appears

- **Scrolled navbar** — see §9.
- **Sticky mobile CTA bar background.**
- **Modal / dialog backdrop** (if any).
- **Optional:** a floating "verified reviews" chip on hero (desktop only).

### 19.2 Spec

- **Background:** `cream-base` or `cream-raised` at **85% opacity**.
- **Backdrop-filter:** `blur(12px) saturate(140%)`.
- **Fallback:** solid `cream-base` for browsers without `backdrop-filter` support.
- **Border:** 1px `pure-white` at 60% opacity on the top edge, `ink-200` at 40% on the bottom.
- **Shadow:** `shadow-sm` beneath, softer than a card.

### 19.3 Rules

- **Never stack two glass surfaces.** If a modal opens, hide the sticky bar.
- **Never place body text on glass** — only headings, chips, and CTAs.
- **Never tint glass with brand colors** — glass stays neutral cream.
- **Performance:** disable backdrop-filter under 60fps on low-end devices via feature query if measurable jank occurs; fallback to solid.

---

## 20. Background Shapes

Background shapes give the page **quiet visual rhythm** without competing with content.

### 20.1 The Orb (primary shape)

- Large soft radial-gradient blob.
- Size: 400–800px diameter.
- Color: `sage-100` at 60% opacity, or `clay-100` at 50%.
- Blur: `blur(80–120px)` — heavy enough to be atmospheric, not readable.
- Position: absolute, offset partially off-canvas.
- Motion: slow drift (see §11.5).
- **Never more than 2 orbs visible per viewport.**

### 20.2 Grain overlay

- A subtle noise texture, 1–2% opacity, applied on hero section only.
- Makes cream feel like paper, not plastic.
- SVG-based, GPU-cheap.

### 20.3 Section islands

- Some sections (Services, Testimonials, Guarantee) sit inside a **rounded tinted container** ("island") — `sage-50` or `cream-raised` fill, `radius-4xl` (40px), spanning most of viewport width with generous side gutters.
- Islands break the page rhythm and signal "different chapter".
- Islands are the only place an inner card's shadow softens — the island itself provides depth.

### 20.4 Dividers between sections

- No hard rules (`<hr>`) between sections.
- Depth comes from color changes and orbs.
- If a divider is needed, use a 1px `ink-200` at 30% inside a max-width container.

### 20.5 Anti-patterns

- ❌ SVG wave dividers between sections.
- ❌ Diagonal color slabs.
- ❌ Full-bleed brand-color bands.
- ❌ Repeating pattern backgrounds (dots, grids).

---

## 21. Section Spacing

Vertical rhythm defines the calm. **Every section breathes.**

### 21.1 Section vertical padding

| Breakpoint | Padding top | Padding bottom |
|---|---|---|
| Mobile (< 640px) | `space-20` (80px) | `space-20` (80px) |
| Tablet (640–1024px) | `space-24` (96px) | `space-24` (96px) |
| Desktop (≥ 1024px) | `space-32` (128px) | `space-32` (128px) |
| **Hero — mobile** | `space-24` (96px) | `space-16` (64px) |
| **Hero — desktop** | `space-40` (160px) | `space-24` (96px) |
| **Section-island** | Add 40px to base | Add 40px to base |

### 21.2 Internal section rhythm

- Section eyebrow → 12px → section H2 → 24px → subheading → 48px → content grid.
- Section H2 max width: 20 words / ~28ch — keeps headlines punchy.
- Grid gap between primary items: 32px desktop, 24px mobile.

### 21.3 Section order on primary landing page

The canonical order (deviations must be justified):

1. Nav
2. Hero (headline, sub, CTA cluster, trust chips, portrait)
3. Trust bar (logos / press / verified strip)
4. Services (grid of 5–6 counselling areas)
5. How it works (3–4 step visual)
6. Psychologists (grid of 3–6 therapists)
7. Testimonials (real client stories, ratings)
8. Pricing (2–3 plans, featured)
9. Why Kappiness (comparison, differentiators)
10. Guarantee / safety strip
11. FAQ
12. Final CTA (hero-scale repeat)
13. Footer
14. Sticky mobile CTA (always overlaid)

---

## 22. Responsive Rules

### 22.1 Breakpoints

| Token | Min width | Target device |
|---|---|---|
| `xs` | 0 | Small phones |
| `sm` | 640px | Large phones / small tablets |
| `md` | 768px | Tablets portrait |
| `lg` | 1024px | Tablets landscape / small laptops |
| `xl` | 1280px | Standard desktops |
| `2xl` | 1536px | Large desktops |

### 22.2 Mobile-first is mandatory

- **India Google Ads traffic is ~78% mobile.** All designs start at `xs` (360px) and scale up.
- Test at 360×640, 390×844, and 414×896 as core.
- Hero above-the-fold must fit within 640px height on iPhone SE without scroll to see the primary CTA.

### 22.3 Grid behavior

| Section | Mobile | Tablet | Desktop |
|---|---|---|---|
| Services | 1 col | 2 col | 3 col |
| Psychologists | 1 col carousel | 2 col | 3 col |
| Testimonials | 1 col carousel | 2 col | 3 col |
| Pricing | 1 col stacked | 1 col stacked | 2 or 3 col |
| How it works | Vertical steps | Vertical steps | Horizontal 3–4 steps |
| FAQ | Single column | Single column | Single column (max 720px) |

### 22.4 Container widths

| Breakpoint | Max container width | Side gutter |
|---|---|---|
| xs | 100% | 20px |
| sm | 600px | 24px |
| md | 720px | 32px |
| lg | 960px | 40px |
| xl | 1152px | 48px |
| 2xl | 1280px | 48px |

The content column never exceeds 1280px — page never feels stretched on ultrawide monitors. Background orbs can extend beyond.

### 22.5 Typography scaling

- Use `clamp()` for all fluid type — no fixed sizes.
- Reference the type scale table in §4.2.
- Line-height increases 0.05 at mobile for legibility.

### 22.6 Touch targets

- Minimum tappable area: **44×44px** (Apple HIG / WCAG).
- Preferably **48×48px** for primary CTAs on mobile.
- Adjacent tap targets separated by ≥ 8px.

### 22.7 Rules specific to mobile

- Sticky CTA bar always present ≥ 20% scroll.
- Hamburger menus are **forbidden** on this landing page.
- Carousels use native `overflow-x: scroll` with `scroll-snap` — no heavy JS carousel library.
- Forms use `input mode`, `autocomplete`, and mobile-appropriate keyboards (`tel`, `email`).

### 22.8 Rules specific to desktop

- Never expand hero content column past 640px, even at 2xl. Use the extra space for imagery/orbs.
- Reveal desktop-only trust chip in navbar.
- Enable hover states.

---

## 23. Accessibility

Accessibility is not a checklist. It is a promise that a user having their worst day can still book help.

### 23.1 Target

- **WCAG 2.2 AA compliance across every screen.**
- Aim for AAA on body text contrast.

### 23.2 Contrast requirements

| Text | Min contrast | Kappiness typical |
|---|---|---|
| Body text (`ink-700` on `cream-base`) | 4.5:1 | ~9.2:1 ✅ |
| Muted (`ink-500` on `cream-base`) | 4.5:1 | ~4.8:1 ✅ (barely — verify per component) |
| Headings (`ink-900` on `cream-base`) | 3:1 large / 4.5:1 small | ~14:1 ✅ |
| CTA text (`cream-base` on `sage-500`) | 4.5:1 | ~5.1:1 ✅ |
| Link (`sage-600` on `cream-base`) | 4.5:1 | ~6.4:1 ✅ |
| Focus ring | 3:1 vs adjacent | Verified per state |

Every contrast pair is verified in code review. If a pairing fails, the darker token is used.

### 23.3 Keyboard

- Every interactive element focusable in DOM order.
- Focus ring: `shadow-focus` token — 2px offset cream ring, then 2px `sage-500` at 50% alpha.
- `:focus-visible` only — no focus ring on mouse click.
- Skip link at top of page: "Skip to main content" — visually hidden until focused.
- Modal / dialog: focus trap + ESC to close + returns focus to trigger.

### 23.4 Screen reader

- Semantic HTML first — `header`, `nav`, `main`, `section`, `footer`, `article`.
- H1 exactly once per page (the hero headline).
- All icons in buttons: `aria-label` if icon-only, `aria-hidden` if paired with text.
- Form inputs: visible label always. Placeholder is *never* the label.
- Errors: linked via `aria-describedby`, announced via `role="alert"`.
- Accordion: `aria-expanded`, `aria-controls`, and `<button>` (not `<div>`) for trigger.

### 23.5 Motion

- Respect `prefers-reduced-motion: reduce` (see §11.7).
- No content that flashes ≥ 3 times per second.
- Auto-advancing carousels: **disabled** by default. If used, must pause on hover / focus.

### 23.6 Language

- `<html lang="en">` on primary. `lang="ml"` scoped inline for Malayalam phrases.
- Reading level: Grade 8 English or lower for body copy. Test with Hemingway.
- Never use metaphors that require cultural translation ("that's a home run", "cricket score").

### 23.7 Forms

- All fields have visible labels.
- Required indicated with word "Required" or asterisk with `aria-label="required"`.
- Error text sits below field in `error` color, `body-sm`, with icon.
- Success sits in the same slot with `success` color.
- Phone / email use appropriate `inputmode` and `autocomplete`.
- Submit button never disabled — validate on submit with clear error messaging.

### 23.8 Media

- All images have meaningful `alt` or empty `alt=""` if decorative.
- Videos: captions required. Autoplay: muted only, and paused on `prefers-reduced-motion`.

### 23.9 Emergency safety

- A crisis disclaimer with helpline numbers is visible in the footer on every page (see §10.3).
- Never gate crisis information behind a click.

---

## 24. Google Ads Landing Page Best Practices

Design, content, and technical rules that maximize **Quality Score, Ad Rank, and conversion rate**.

### 24.1 Quality Score fundamentals

Quality Score is Google's 1–10 rating of ad + keyword + landing page relevance. It is composed of:

- **Expected CTR** — driven by ad copy (out of scope here, but our headline must mirror it).
- **Ad Relevance** — landing page H1 and hero copy contain the exact keyword.
- **Landing Page Experience** — the responsibility of this document.

### 24.2 Message match

- **The hero H1 must contain the ad's primary keyword within the first 6 words.**
- Every keyword-specific landing page (see `src/app/(marketing)/`) has its own H1, subheading, and meta tailored to that keyword.
- Example mapping:
  - Ad "Online Psychologist Kerala" → `/online-psychologist-kerala/` H1: *"Talk to a verified online psychologist in Kerala."*
  - Ad "Anxiety Counselling Kerala" → `/anxiety-counselling-kerala/` H1: *"Anxiety counselling in Kerala — private, online, in your language."*

### 24.3 Above the fold — mandatory content

Within the first viewport on mobile (< 640px height) the user must see:

1. **Trust anchor** (rating chip or verified badge).
2. **Keyword-matched H1.**
3. **One-sentence value proposition.**
4. **Primary CTA** (Book Free Call).
5. **Secondary CTA** (WhatsApp).

Everything else is below the fold.

### 24.4 Conversion architecture

- **One primary conversion goal per page:** Book Free Call.
- **Two supporting micro-conversions:** WhatsApp click, Call click.
- **No competing outbound links** in nav or hero.
- **Sticky mobile CTA** ensures conversion is always one thumb away.
- **Thank-you page** must fire the Google Ads conversion tag AND set `noindex`.

### 24.5 Form design

- **Above-fold or immediately-below-fold form** on mobile (or a form modal triggered by the primary CTA).
- Fields: **name, phone, concern (dropdown), preferred slot (optional).** Never more than 5 fields.
- Phone is the primary identifier (India-standard) — email is optional.
- Consent checkbox for privacy policy, DPDP-compliant.
- Submit button: full-width on mobile, prominent copy ("Book my free call").
- After submit: redirect to `/thank-you/` (fires conversion) — never toast + stay.

### 24.6 Trust & credibility signals

Required, spread across the page:

- Real client rating with source (Google, Practo, verified).
- RCI registration number for licensed psychologists.
- Real psychologist photos with credentials.
- At least 6 real testimonials with names + city.
- Payment / booking safety badges (Razorpay verified, SSL).
- Privacy assurance line ("Your session is 100% confidential").
- Emergency helpline in footer.

### 24.7 Performance — mandatory Core Web Vitals

| Metric | Target | Rule |
|---|---|---|
| **LCP** | < 2.0s (75th %ile) | Hero image `priority`, preloaded, AVIF |
| **INP** | < 200ms | No blocking JS above the fold |
| **CLS** | < 0.05 | All images have width/height, fonts `swap` with fallback metrics |
| **TTFB** | < 600ms | Static generation or ISR, Vercel edge |
| **FCP** | < 1.5s | Inline critical CSS |
| **Bundle** | < 90KB gzip JS above fold | Code-split, lazy load Framer Motion |

Google Ads Quality Score penalizes slow pages. **Performance is a design constraint, not a nice-to-have.**

### 24.8 Content requirements Google Ads checks

- **Original content** — no thin pages, no doorway pages, no cloaking.
- **Privacy Policy** required and linked in footer.
- **Terms of Service** linked in footer.
- **Contact information** (phone, email) visible.
- **Physical address** in footer if the business has one — helps local intent.
- **No prohibited claims** — mental health cannot promise "cure" or "guarantee results". Language must be careful (see §1.3).
- **No auto-download or interstitials** — instant disqualification.
- **HTTPS mandatory.**
- **Mobile-friendly** — Google Mobile-Friendly Test must pass.

### 24.9 SEO signals (also help Quality Score's Landing Page Experience)

- Meta title: keyword-first, ≤ 60 chars.
- Meta description: benefit-oriented, ≤ 155 chars.
- One H1, semantic heading hierarchy.
- Structured data: `MedicalBusiness` or `ProfessionalService` + `FAQPage` + `AggregateRating` JSON-LD.
- Descriptive alt text on images (using keyword variants naturally).
- Internal links to other landing pages using natural anchor text.
- OG tags + Twitter tags for share preview.

### 24.10 Analytics & measurement

Every page must fire:

- **GA4 pageview** on load.
- **Google Ads conversion tag** on `/thank-you/` load.
- **`click_whatsapp`** and **`click_call`** events with `send_to` for enhanced conversions.
- **Meta Pixel `Lead`** on form submit.
- **Server-side conversion** via `/api/conversion` route for reliability + enhanced conversions matching.
- **Form abandonment tracking** (which field lost them).

### 24.11 A/B testing hooks

- Hero headline variants live in `src/config/cta.ts` — feature-flag ready.
- Primary CTA copy variants (Book Free Call / Talk to Us Free / Start Now — Free).
- Trust chip variants (rating source, count).
- Hero image A/B for gender / age balance.
- All experiments must be measurable via GA4 with `experiment_id` custom dimension.

### 24.12 Legal & policy compliance (India-specific)

- **DPDP Act 2023 compliance** — consent language on forms.
- **Google Ads Healthcare Policy** — must not target sensitive interest categories.
- **No "cure" language** — see §1.3.
- **Age gating:** service is for 18+. Include line in footer + form.
- **Data retention notice** — how long lead data is kept.

### 24.13 The final smell test

Before every deploy, ask:

1. Does the H1 match the ad exactly?
2. Is there a real photo of a real person on this page?
3. Is the primary CTA visible within 3 seconds on mid-range Android?
4. Does the footer have the crisis helpline?
5. Does the thank-you page fire the conversion tag?
6. Is Quality Score's cognitive question — *"Is this what the searcher wanted?"* — a clear **yes**?

If any answer is "no", the page does not ship.

---

## Appendix A — Token quick-reference

- **Scale:** `space-{0,1,2,3,4,5,6,8,10,12,16,20,24,32,40}`
- **Radius:** `radius-{none,xs,sm,md,lg,xl,2xl,3xl,4xl,full}`
- **Shadow:** `shadow-{xs,sm,card-rest,card-hover,cta-rest,cta-hover,lifted,focus}`
- **Motion duration:** `motion-{instant,fast,base,slow,slower,slowest}`
- **Easing:** `ease-out-soft` (default), `ease-in-out-quiet`, `ease-out-elastic` (reserved)
- **Type:** `display-{xl,lg,md}`, `h{1..4}`, `body-{lg,sm}`, `body`, `caption`, `overline`
- **Colors:** `sage-{50..900}`, `clay-{50..600}`, `sky-{50..500}`, `cream-{base,raised,sunken}`, `ink-{200,400,500,700,800,900}`, `success/warning/error/info`, `focus-ring`

## Appendix B — Change log

- **v1.0** — Initial Design Bible.

## Appendix C — How to use this document

- **Before writing any UI code:** re-read the section relevant to what you're building.
- **When making a decision not covered here:** propose the rule as a PR to this document *before* implementing.
- **When the design and this document disagree:** the design is wrong, or this document is stale. Reconcile, don't diverge.
- **Every new component's PR description** must reference the Design Bible sections it implements.

*The Design Bible is a living document, but it is not a suggestion. Ship consistent, or don't ship.*
