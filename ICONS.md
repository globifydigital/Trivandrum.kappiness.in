# Kappiness — Icon System

> **Status:** Single source of truth for every icon rendered anywhere in the project.
> **Companion to:** [DESIGN_BIBLE.md](DESIGN_BIBLE.md) §18 Icon Guidelines · [COMPONENTS.md](COMPONENTS.md) · [ASSETS.md](ASSETS.md) §17.
> **Rule:** **Lucide only.** Zero mixing of icon libraries. Every icon in the app appears in a table below with its exact name, size, stroke, color, hover color, background, padding, and radius. If a new icon is needed, add its row here first, then use it.

---

## Non-negotiables (from Design Bible §18)

| Rule | Value |
|---|---|
| Library | **Lucide React** — no exceptions |
| Stroke width | **1.75** (override the Lucide default of 2) |
| Fill | `none` by default. Filled variants only for: rating star, WhatsApp mark, check-marks inside primary CTAs |
| Alignment | Icon wrapper `line-height: 1`, vertically centered with adjacent text |
| Color | Inherits from text color by default (`currentColor`), only accented when the map below explicitly says so |
| Rotation | **Never** for stylistic reasons |
| Mixing libraries | **Forbidden.** No Heroicons, no Phosphor, no react-icons — Lucide only |
| Substitution | **Forbidden.** The semantic vocabulary in §5 below is locked — do not swap `Phone` for `PhoneCall`, or `Star` for `Sparkle`, etc. |
| Custom brand marks | Live in `src/components/icons/custom/` — must be drawn on the same 24×24 grid at stroke 1.75 to match Lucide's rhythm |

---

## Table of Contents

1. [Icon size tokens](#1-icon-size-tokens)
2. [Icon color tokens](#2-icon-color-tokens)
3. [Icon container patterns](#3-icon-container-patterns)
4. [Custom marks (non-Lucide, allowed only for these)](#4-custom-marks-non-lucide-allowed-only-for-these)
5. [Semantic vocabulary lock — the "never substitute" list](#5-semantic-vocabulary-lock--the-never-substitute-list)
6. [Section-by-section icon maps](#6-section-by-section-icon-maps)
   - 6.1 Navbar
   - 6.2 Hero
   - 6.3 Trust Bar
   - 6.4 Services
   - 6.5 How It Works
   - 6.6 Psychologists
   - 6.7 Testimonials
   - 6.8 Pricing
   - 6.9 Why Kappiness / Comparison
   - 6.10 Guarantee
   - 6.11 Issues (Empathy Grid)
   - 6.12 FAQ
   - 6.13 Final CTA
   - 6.14 Booking Form
   - 6.15 Footer
   - 6.16 Sticky Mobile CTA
7. [State icons (loading, success, error, warning)](#7-state-icons-loading-success-error-warning)
8. [Anti-patterns](#8-anti-patterns)
9. [Appendix A — Alphabetical inventory of every Lucide icon used](#appendix-a--alphabetical-inventory-of-every-lucide-icon-used)
10. [Appendix B — Change log](#appendix-b--change-log)

---

## 1. Icon size tokens

Aligned to Design Bible §18.2. Never introduce sizes outside this scale.

| Token | Size | Typical use |
|---|---|---|
| `icon-xs` | 14 px | Inline in `caption` text (rare) |
| `icon-sm` | 16 px | Inline in body text, small badge icon |
| `icon-md` | 18 px | `btn-sm` button icon |
| `icon-lg` | 20 px | `btn-md` button icon, FAQ chevron, form input icon |
| `icon-xl` | 24 px | Card header icon (default), footer icons, `btn-xl` button icon |
| `icon-2xl` | 32 px | Trust badge, service card feature icon |
| `icon-3xl` | 40 px | "How it works" step icon (mobile) |
| `icon-4xl` | 48 px | Service card hero icon |
| `icon-5xl` | 56 px | Service card hero icon (desktop featured) |
| `icon-6xl` | 96–128 px | Section anchor illustration slot (rare — prefer custom illustration) |

---

## 2. Icon color tokens

All values are Design Bible §5 tokens. Icons inherit `currentColor` unless a specific token below is called out.

| Token | Use |
|---|---|
| `ink-900` | Default heading-context icons (nav phone, form field label icons) |
| `ink-700` | Default body-context icons |
| `ink-500` | Muted / secondary icons (FAQ chevron rest, footer meta icons) |
| `ink-400` | Placeholder icons (empty state) |
| `sage-500` | Primary brand accent — service icons, "how it works" step numbers, feature-card icons, check-marks in feature lists |
| `sage-600` | Icon hover / active for sage-anchored icons |
| `sage-700` | Icon on tinted `sage-50` chip background |
| `clay-500` | Rating stars (filled), relationship / family / heart iconography |
| `clay-600` | Hover / active for clay icons |
| `sky-500` | Informational / "how it works" moment icons |
| `success` | Success state icon (`CheckCircle2`) |
| `error` | Error state icon (`AlertCircle`) |
| `warning` | Warning state icon (`TriangleAlert`) — near-forbidden, used almost never |
| `cream-base` | Icon on filled `sage-500` background (primary CTA check, sticky bar icons) |

Hover-color rule of thumb: shift one step darker in the same family (`sage-500 → sage-600`, `clay-500 → clay-600`, `ink-500 → ink-700`). Transition tokens from Design Bible §11.1: `motion-fast` (180 ms) with `ease-in-out-quiet`.

---

## 3. Icon container patterns

Every icon in this doc belongs to **one** of these five container patterns. The pattern determines background / padding / radius.

| Pattern | Background | Padding | Radius | When to use |
|---|---|---|---|---|
| **inline** | `none` | `0` | `none` | Icon adjacent to text inside a button, link, chip, form label, or paragraph |
| **chip** | Fill from Design Bible §3 badge palette | 6 px vertical, 10 px horizontal | `radius-full` | Icon inside a badge/pill (trust chip, availability chip) |
| **circle-soft** | `sage-50` / `clay-50` / `sky-50` / `cream-raised` | Icon size × 0.5 all sides | `radius-full` | Circular tint disc behind a card-header icon (feature cards, how-it-works step) |
| **square-soft** | Same as circle-soft palette | Icon size × 0.5 all sides | `radius-lg` (16 px) or `radius-xl` (20 px) | Square tint tile behind an icon (occasional — service cards on mobile) |
| **card-anchor** | `none` (icon floats atop card padding) | `0` | `none` | Large 48–56 px icon anchored top-left of a card without a background disc |

**Focus / hover on container:** the icon container itself takes the hover shift, not the icon glyph — the icon color moves via `currentColor` inheritance from the container. Focus ring per Design Bible §14 `shadow-focus`.

---

## 4. Custom marks (non-Lucide, allowed only for these)

These four brand marks are the **only** icons in the project not from Lucide. They live in `src/components/icons/custom/` and are drawn on Lucide's 24×24 grid at stroke 1.75 so they read as one set.

| Custom mark | Purpose | Where used | Notes |
|---|---|---|---|
| `WhatsAppMark` | WhatsApp brand glyph | Secondary CTA (WhatsApp variant), sticky mobile CTA, footer contact | Filled glyph on `#25D366` fill or line variant inline |
| `KappinessLogo` | Full wordmark + mark | Navbar, footer | Ships in light/dark variants |
| `KappinessMark` | Standalone mark | Favicon, compact nav, social share | 1:1 aspect |
| `GoogleReviewsMark` | "G" glyph for reviews attribution | Trust chip, testimonial cards | Follows Google brand guidelines |

**No other custom icon is allowed.** If Lucide doesn't have exactly what's needed, we pick the closest Lucide icon and let the label do the semantic work.

---

## 5. Semantic vocabulary lock — the "never substitute" list

This is the **canonical map** of concept → Lucide icon. Referenced across the section maps below. **Never substitute** these mappings — consistency is what makes the app feel like one product.

| Concept | Lucide icon (exact export name) | Why this specific icon |
|---|---|---|
| Booking / calendar | `CalendarCheck` | The check reinforces confirmation, not just calendar |
| Confidential / secure | `ShieldCheck` | Trust framing (`Lock` is used only for input-level privacy) |
| Verified (person / credential) | `BadgeCheck` | Never `CheckCircle` alone (too generic) |
| Chat / WhatsApp | Custom `WhatsAppMark` | Never `MessageCircle` — visitors don't recognize it as WhatsApp |
| Call | `Phone` | Filled version reserved for primary-CTA usage only |
| Anxiety | `Wind` | Soft breath metaphor |
| Depression | `CloudRain` | Never `Frown` — reductive |
| Relationships | `HeartHandshake` | Interpersonal repair |
| Couples | `Handshake` | Two-hands, mutual — distinct from relationships |
| Family | `Users` | Group, warmth |
| Stress | `Leaf` | Nature, exhale |
| Sleep | `Moon` | — |
| Grief / heartbreak | `HeartCrack` | Use with care; only in Issues grid |
| Exhaustion / burnout | `BatteryLow` | — |
| Life transition | `Compass` | Navigation forward |
| Rating star | `Star` (filled) | Always `clay-500` fill, never gold/yellow |
| Language / multilingual | `Languages` | — |
| Availability (now) | `Clock` | Paired with green dot for "available today" |
| Location | `MapPin` | Footer address |
| Email | `Mail` | — |
| Video call | `Video` | Not `Camera`, not `VideoIcon` |
| Search (rare) | `Search` | Only inside "find a therapist" filter if built |
| See more / next | `ArrowRight` | Never `ChevronRight` for standalone links |
| Chevron in dropdowns / accordion | `ChevronDown` / `Plus` + `Minus` | `Plus`/`Minus` for accordion, `ChevronDown` for dropdowns |
| Check (list item, comparison) | `Check` | Never `CheckCircle` in feature lists |
| Success state | `CheckCircle2` | Only the "2" variant — softer geometry |
| Error state | `AlertCircle` | Never `XCircle` |
| Warning (rare) | `TriangleAlert` | — |
| Loading | `Loader2` | Only the "2" variant, spin 1s linear |
| Close / cancel | `X` | Never `Close`, never `XCircle` |
| Back to top | `ArrowUp` | — |
| Play (video) | `Play` (filled) | Filled variant only — hollow reads as an outline button |
| Money-back / return | `RotateCcw` | Never `Undo2` |
| Info / tooltip | `Info` | Never `HelpCircle` unless the concept is genuinely "help" |
| Instagram (optional) | `Instagram` | Footer only, if the social handle is active |
| Guarantee shield | `ShieldCheck` | Same as confidential; reuse is intentional |
| Award / credential | `Award` | For RCI / license badges in psychologist cards |
| Users count | `UsersRound` | Larger, softer geometry for statistics |
| Sparkle / differentiator | `Sparkles` | Featured plan, "why us" bullet accent |
| Session / talk | `MessageCircleHeart` | Optional in Issues grid |
| Quote | `Quote` | Optional glyph in Testimonial featured card |

If a concept isn't in this list, it isn't in the app. Add its row here before shipping code that uses it.

---

## 6. Section-by-section icon maps

Every table below uses these columns:

**Purpose · Lucide Icon · Size · Stroke · Color · Hover Color · Container Background · Container Padding · Container Radius**

Container background / padding / radius follow the patterns in §3. `none` on padding/radius means "inline" pattern.

### 6.1 Navbar

Design Bible §9 · [COMPONENTS.md](COMPONENTS.md) §12.

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Trust chip — rating star (desktop only) | `Star` (filled) | 14 px | n/a (filled) | `clay-500` | — (chip is non-interactive) | Inline within chip; chip fill `cream-raised` | 6/10 px (chip) | `radius-full` |
| Trust chip — Google glyph | `GoogleReviewsMark` (custom) | 14 px | 1.75 | `ink-900` | — | Inline within chip | 6/10 px (chip) | `radius-full` |
| Call — inline with phone number (desktop) | `Phone` | 16 px | 1.75 | `ink-900` | `sage-700` | inline | 0 | none |
| Call — icon-only button (mobile) | `Phone` | 24 px | 1.75 | `ink-900` | `sage-700` | `cream-raised` | 12 px (all sides) | `radius-full` |
| Primary CTA "Book Free Call" prefix | `CalendarCheck` | 20 px | 1.75 | `cream-base` | `cream-base` (button darkens, icon color unchanged) | Inline within button | 0 | none |
| Logo (not an icon per se, listed for completeness) | `KappinessLogo` (custom) | 32 px tall | 1.75 | `ink-900` | — | inline | 0 | none |

### 6.2 Hero

Design Bible §21.3 · [COMPONENTS.md](COMPONENTS.md) §17 (Floating UI Cards).

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Hero primary CTA prefix | `CalendarCheck` | 20 px | 1.75 | `cream-base` | `cream-base` | Inline within primary button | 0 | none |
| Hero primary CTA suffix (arrow) | `ArrowRight` | 20 px | 1.75 | `cream-base` | translates +2 px on hover | Inline within primary button | 0 | none |
| Hero secondary CTA (WhatsApp) prefix | `WhatsAppMark` (custom, filled) | 20 px | n/a (filled) | `#FFFFFF` | `#FFFFFF` (button darkens) | Inline within WhatsApp button | 0 | none |
| Hero trust chip — rating star | `Star` (filled) | 14 px | n/a (filled) | `clay-500` | — | Inline within chip (`cream-raised`) | 6/10 px (chip) | `radius-full` |
| Hero trust chip — verified | `BadgeCheck` | 14 px | 1.75 | `success` | — | Inline within chip (`badge-success`) | 6/10 px (chip) | `radius-full` |
| Hero trust chip — confidential | `ShieldCheck` | 14 px | 1.75 | `sage-700` | — | Inline within chip (`badge-sage`) | 6/10 px (chip) | `radius-full` |
| Floating card — "Available today" | `Clock` | 16 px | 1.75 | `success` | — (non-interactive) | Inline within floating badge (`floating-badge`, `cream-raised`) | 12/16 px | `radius-full` |
| Floating card — verified therapist | `BadgeCheck` | 20 px | 1.75 | `sage-500` | — | Inline within floating solid card (`floating-solid-card`) | 16/20 px | `radius-xl` |
| Floating card — session count stat | `UsersRound` | 20 px | 1.75 | `sage-500` | — | Inline within floating solid card | 16/20 px | `radius-xl` |

### 6.3 Trust Bar

Design Bible §21.3 · [COMPONENTS.md](COMPONENTS.md) §4 (Statistic Card).

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Statistic — Google rating anchor | `Star` (filled) | 24 px | n/a (filled) | `clay-500` | — | Inline above stat number | 0 | none |
| Statistic — sessions completed | `CalendarCheck` | 24 px | 1.75 | `sage-500` | — | Inline above stat number | 0 | none |
| Statistic — clients served | `UsersRound` | 24 px | 1.75 | `sage-500` | — | Inline above stat number | 0 | none |
| Statistic — languages spoken | `Languages` | 24 px | 1.75 | `sage-500` | — | Inline above stat number | 0 | none |
| Statistic — RCI licensed count | `Award` | 24 px | 1.75 | `sage-500` | — | Inline above stat number | 0 | none |

### 6.4 Services

Design Bible §18.4 · [COMPONENTS.md](COMPONENTS.md) §8 (Feature Card, service variant). Six canonical services.

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Anxiety Counselling | `KappinessMark` (custom) | 48 px (mobile) · 56 px (desktop) | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px (all sides) | `radius-full` (circle-soft) |
| Depression Counselling | `DepressionMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| Relationship Counselling | `RelationshipMark` (custom) | 48 / 56 px | 1.75 | `clay-500` | `clay-600` | `clay-50` circle | 24 px | `radius-full` |
| Couple Counselling | `CoupleMark` (custom) | 48 / 56 px | 1.75 | `clay-500` | `clay-600` | `clay-50` circle | 24 px | `radius-full` |
| Child & Adolescent Therapy | `ChildMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| Teen Counselling | `TeenMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| Family Counselling | `FamilyMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| Workplace Stress | `BriefcaseMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| Sleep Issues | `SleepMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| OCD & Phobias | `OcdMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| Grief & Trauma | `GriefMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| Stress Management | `StressMark` (custom) | 48 / 56 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 24 px | `radius-full` |
| Card CTA suffix (all services) | `ArrowRight` | 16 px | 1.75 | `sage-600` | `sage-700` (translates +2 px) | Inline within tertiary link | 0 | none |

### 6.5 How It Works

4-step vertical (mobile) / horizontal (desktop) sequence.

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Step 01 — Book your free call | `CalendarCheck` | 40 px (mobile) · 48 px (desktop) | 1.75 | `sage-500` | — (non-interactive) | `sage-50` square-soft | 20 / 24 px | `radius-xl` (20 px) |
| Step 02 — Get matched | `UserSearch` | 40 / 48 px | 1.75 | `sky-500` | — | `sky-50` square-soft | 20 / 24 px | `radius-xl` |
| Step 03 — Meet your psychologist | `Video` | 40 / 48 px | 1.75 | `sage-500` | — | `sage-50` square-soft | 20 / 24 px | `radius-xl` |
| Step 04 — Continue your journey | `Compass` | 40 / 48 px | 1.75 | `clay-500` | — | `clay-50` square-soft | 20 / 24 px | `radius-xl` |
| Connector arrow between steps (desktop) | `ArrowRight` | 20 px | 1.75 | `ink-400` | — | inline | 0 | none |

### 6.6 Psychologists

[COMPONENTS.md](COMPONENTS.md) §5 (Psychologist Card).

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Availability badge (floating on portrait) | `Clock` | 14 px | 1.75 | `success` | — | Inline within `badge-success` chip | 6/10 px | `radius-full` |
| Availability status dot (paired with clock) | `Circle` (filled) | 8 px | n/a (filled) | `success` | — | inline | 0 | none |
| Verified credential | `BadgeCheck` | 16 px | 1.75 | `sage-600` | — | inline within `overline` credential line | 0 | none |
| Language chip prefix (optional) | `Languages` | 12 px | 1.75 | `sage-700` | — | Inline within language `badge-sage xs` | 6/8 px | `radius-full` |
| Specialization mini-chip prefix | `Wind` / `CloudRain` / `HeartHandshake` etc. | 12 px | 1.75 | `sage-700` | — | Inline within `badge-sage xs` | 6/8 px | `radius-full` |
| "Book with [Name]" CTA suffix | `ArrowRight` | 14 px | 1.75 | `sage-600` | `sage-700` (translates +2 px) | inline | 0 | none |
| Award / license badge (compact) | `Award` | 14 px | 1.75 | `sage-700` | — | inline within `overline` credential line | 0 | none |

### 6.7 Testimonials

[COMPONENTS.md](COMPONENTS.md) §6 (Testimonial Card).

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Rating star (each of 5) | `Star` (filled) | 16 px | n/a (filled) | `clay-500` | — | inline (4 px gap between stars) | 0 | none |
| Empty-slot star (edge case, <5 star) | `Star` (outline, stroke) | 16 px | 1.75 | `ink-200` | — | inline | 0 | none |
| Verified — Google source | `GoogleReviewsMark` (custom) | 20 px | 1.75 | `ink-400` | — | inline bottom-right | 0 | none |
| Verified — Practo / other source | `BadgeCheck` | 20 px | 1.75 | `ink-400` | — | inline bottom-right | 0 | none |
| Video testimonial — play trigger | `Play` (filled) | 32 px | n/a (filled) | `sage-500` | `sage-600` (scale 1.05) | `cream-base` circle | 20 px | `radius-full` |
| Optional decorative quote glyph (featured variant) | `Quote` | 32 px | 1.75 | `sage-200` | — | inline top-left | 0 | none |

### 6.8 Pricing

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Feature list check | `Check` | 18 px | 1.75 | `sage-500` | — | inline (12 px gap to text) | 0 | none |
| Feature list "not included" (comparison) | `X` | 18 px | 1.75 | `ink-400` | — | inline | 0 | none |
| Featured plan badge prefix | `Sparkles` | 14 px | 1.75 | `cream-base` | — | Inline within `badge-featured` chip (`sage-500`) | 6/10 px | `radius-full` |
| Money-back guarantee | `ShieldCheck` | 20 px | 1.75 | `sage-600` | — | inline within footer strip of pricing card | 0 | none |
| CTA prefix on primary plan button | `CalendarCheck` | 20 px | 1.75 | `cream-base` | — | Inline within primary button | 0 | none |

### 6.9 Why Kappiness / Comparison

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Us — feature present | `Check` | 20 px | 1.75 | `sage-500` | — | inline | 0 | none |
| Them — feature absent | `X` | 20 px | 1.75 | `ink-400` | — | inline | 0 | none |
| Differentiator anchor icon (top of each column card) | `Sparkles` / `ShieldCheck` / `Clock` / `Users` / `Languages` (per row) | 32 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 16 px | `radius-full` |
| Confidentiality bullet | `Lock` | 20 px | 1.75 | `sage-500` | — | inline | 0 | none |
| Multilingual bullet | `Languages` | 20 px | 1.75 | `sage-500` | — | inline | 0 | none |
| 24/7 availability bullet | `Clock` | 20 px | 1.75 | `sage-500` | — | inline | 0 | none |
| Licensed therapists bullet | `BadgeCheck` | 20 px | 1.75 | `sage-500` | — | inline | 0 | none |

### 6.10 Guarantee

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Main guarantee shield (section anchor) | `ShieldCheck` | 48 px | 1.75 | `sage-500` | — | `sage-50` circle | 24 px | `radius-full` |
| Confidentiality card | `Lock` | 32 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 16 px | `radius-full` |
| Verified therapists card | `BadgeCheck` | 32 px | 1.75 | `sage-500` | `sage-600` | `sage-50` circle | 16 px | `radius-full` |
| Money-back / satisfaction card | `RotateCcw` | 32 px | 1.75 | `clay-500` | `clay-600` | `clay-50` circle | 16 px | `radius-full` |
| Care commitment card | `Heart` (outline) | 32 px | 1.75 | `clay-500` | `clay-600` | `clay-50` circle | 16 px | `radius-full` |
| DPDP-compliant chip | `ShieldCheck` | 14 px | 1.75 | `sage-700` | — | Inline within `badge-sage` chip | 6/10 px | `radius-full` |

### 6.11 Issues (Empathy Grid)

[COMPONENTS.md](COMPONENTS.md) §7 (Issue Card). Icons stay small (32 px), muted, no lift on hover — the grid must feel grounded.

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| "Racing thoughts" / anxious loops | `Wind` | 32 px | 1.75 | `sage-400` | `sage-500` | none (card-anchor) | 0 | none |
| "Can't sleep" | `Moon` | 32 px | 1.75 | `sky-500` | `sky-500` (deepen 8 %) | none | 0 | none |
| "Low mood most days" | `CloudRain` | 32 px | 1.75 | `sage-400` | `sage-500` | none | 0 | none |
| "Feeling exhausted / burnt out" | `BatteryLow` | 32 px | 1.75 | `clay-400` | `clay-500` | none | 0 | none |
| "Losing patience with loved ones" | `Zap` | 32 px | 1.75 | `clay-400` | `clay-500` | none | 0 | none |
| "Recent loss / heartbreak" | `HeartCrack` | 32 px | 1.75 | `clay-400` | `clay-500` | none | 0 | none |
| "Feeling isolated / disconnected" | `UsersRound` | 32 px | 1.75 | `sky-500` | `sky-500` | none | 0 | none |
| "Overwhelmed by change" | `Compass` | 32 px | 1.75 | `sage-400` | `sage-500` | none | 0 | none |
| "Second-guessing myself constantly" | `MessageCircleQuestion` | 32 px | 1.75 | `sage-400` | `sage-500` | none | 0 | none |
| Optional checkable-tick (if `issue-card-checkable`) | `Check` | 16 px | 1.75 | `sage-500` (on checked) · `ink-300` (unchecked) | — | `pure-white` circle (unchecked) · `sage-500` (checked) | 4 px | `radius-full` |

### 6.12 FAQ

[COMPONENTS.md](COMPONENTS.md) §9 (Accordion).

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Accordion closed indicator | `Plus` | 20 px | 1.75 | `ink-500` | `ink-700` | inline (right of question row) | 0 | none |
| Accordion open indicator | `Minus` | 20 px | 1.75 | `sage-600` | `sage-700` | inline | 0 | none |
| "See all FAQs" tertiary link suffix | `ArrowRight` | 16 px | 1.75 | `sage-600` | `sage-700` (translates +2 px) | inline | 0 | none |
| Optional section anchor icon (FAQ header) | `MessageCircleQuestion` | 32 px | 1.75 | `sage-500` | — | `sage-50` circle | 16 px | `radius-full` |

### 6.13 Final CTA

Mirrors Hero CTA cluster — same icons, same behaviors.

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Primary CTA prefix | `CalendarCheck` | 20 px | 1.75 | `cream-base` | `cream-base` | Inline within primary button | 0 | none |
| Primary CTA suffix arrow | `ArrowRight` | 20 px | 1.75 | `cream-base` | translates +2 px | Inline within primary button | 0 | none |
| Secondary CTA (WhatsApp) prefix | `WhatsAppMark` (custom, filled) | 20 px | n/a (filled) | `#FFFFFF` | `#FFFFFF` | Inline within WhatsApp button | 0 | none |
| Trust reinforcement chip — "Free 15-min call" | `Clock` | 14 px | 1.75 | `sage-700` | — | Inline within `badge-sage` | 6/10 px | `radius-full` |
| Trust reinforcement chip — "No card required" | `ShieldCheck` | 14 px | 1.75 | `sage-700` | — | Inline within `badge-sage` | 6/10 px | `radius-full` |
| Trust reinforcement chip — "100 % confidential" | `Lock` | 14 px | 1.75 | `sage-700` | — | Inline within `badge-sage` | 6/10 px | `radius-full` |

### 6.14 Booking Form

[COMPONENTS.md](COMPONENTS.md) §13 (Input) · §14 (Checkbox).

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Name field — leading | `User` | 18 px | 1.75 | `ink-500` | — | inline inside input | 0 | none |
| Email field — leading | `Mail` | 18 px | 1.75 | `ink-500` | — | inline inside input | 0 | none |
| Phone field — leading | `Phone` | 18 px | 1.75 | `ink-500` | — | inline inside input | 0 | none |
| Concern (select) — trailing chevron | `ChevronDown` | 18 px | 1.75 | `ink-500` | — | inline inside select | 0 | none |
| Preferred slot (calendar) — leading | `CalendarCheck` | 18 px | 1.75 | `ink-500` | — | inline inside input | 0 | none |
| Message (textarea) — leading | `MessageSquare` | 18 px | 1.75 | `ink-500` | — | inline inside textarea header | 0 | none |
| Validation — success (per-field) | `CheckCircle2` | 18 px | 1.75 | `success` | — | inline trailing | 0 | none |
| Validation — error (per-field) | `AlertCircle` | 16 px | 1.75 | `error` | — | inline before error text | 0 | none |
| Field-level info tooltip | `Info` | 14 px | 1.75 | `ink-500` | `ink-700` | inline after label | 0 | none |
| Checkbox — checked mark | `Check` | 14 px | 1.75 | `cream-base` | `cream-base` | Inside checkbox box (`sage-500` fill when checked) | 0 | inherited from box `radius-sm` |
| Submit button prefix | `CalendarCheck` | 20 px | 1.75 | `cream-base` | `cream-base` | Inline within primary submit | 0 | none |
| Submit loading | `Loader2` (spin) | 20 px | 1.75 | `cream-base` | `cream-base` | Inline within submit button | 0 | none |
| Consent link "Privacy Policy" (no icon by default) | — | — | — | — | — | — | — | — |

### 6.15 Footer

Design Bible §10 · [COMPONENTS.md](COMPONENTS.md) §11.

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Reassurance strip — decorative anchor | `Heart` (outline) | 20 px | 1.75 | `clay-300` (on dark footer) · `clay-500` (on light) | — | inline | 0 | none |
| Primary CTA prefix | `CalendarCheck` | 20 px | 1.75 | `cream-base` | `cream-base` | Inline within primary button | 0 | none |
| WhatsApp CTA prefix | `WhatsAppMark` (custom, filled) | 20 px | n/a | `#FFFFFF` | `#FFFFFF` | Inline within WhatsApp button | 0 | none |
| Contact — Phone | `Phone` | 20 px | 1.75 | `sage-100` (on dark) · `ink-700` (on light) | `cream-base` (on dark) · `sage-700` (on light) | inline | 0 | none |
| Contact — WhatsApp | `WhatsAppMark` (custom, line variant) | 20 px | 1.75 | `sage-100` · `ink-700` | `cream-base` · `sage-700` | inline | 0 | none |
| Contact — Email | `Mail` | 20 px | 1.75 | `sage-100` · `ink-700` | `cream-base` · `sage-700` | inline | 0 | none |
| Contact — Hours (IST) | `Clock` | 20 px | 1.75 | `sage-100` · `ink-700` | — (non-interactive) | inline | 0 | none |
| Contact — Address (if applicable) | `MapPin` | 20 px | 1.75 | `sage-100` · `ink-700` | — | inline | 0 | none |
| Credentials — RCI licensed | `Award` | 16 px | 1.75 | `sage-200` · `ink-500` | — | inline within credential row | 0 | none |
| Credentials — ISO / data | `ShieldCheck` | 16 px | 1.75 | `sage-200` · `ink-500` | — | inline | 0 | none |
| Credentials — Verified reviews | `BadgeCheck` | 16 px | 1.75 | `sage-200` · `ink-500` | — | inline | 0 | none |
| Emergency disclaimer — anchor | `TriangleAlert` | 16 px | 1.75 | `sage-100` (on dark) · `warning` (on light) | — | inline before caption text | 0 | none |
| Instagram (only if account is active) | `Instagram` | 20 px | 1.75 | `sage-200` · `ink-500` | `cream-base` · `sage-700` | inline | 0 | none |
| Back-to-top button | `ArrowUp` | 20 px | 1.75 | `sage-100` · `ink-700` | `cream-base` · `sage-700` | `cream-raised` @ 10 % on dark · `sage-50` on light | 12 px | `radius-full` |

### 6.16 Sticky Mobile CTA

Design Bible §11.6 · [COMPONENTS.md](COMPONENTS.md) §17 (glass surface).

| Purpose | Icon | Size | Stroke | Color | Hover Color | Background | Padding | Radius |
|---|---|---|---|---|---|---|---|---|
| Primary CTA prefix ("Book Free Call") | `CalendarCheck` | 24 px | 1.75 | `cream-base` | — (touch-only, no hover) | Inline within primary `btn-xl` | 0 | none |
| WhatsApp CTA prefix | `WhatsAppMark` (custom, filled) | 24 px | n/a | `#FFFFFF` | — | Inline within WhatsApp `btn-xl` | 0 | none |
| Icon-only call fallback | `Phone` (filled variant) | 24 px | n/a (filled) | `cream-base` | — | `sage-500` circle inside bar | 16 px | `radius-full` |
| Trust chip on top of bar (optional) — availability | `Circle` (filled tiny) + `Clock` (line) | 12 px + 14 px | n/a + 1.75 | `success` + `success` | — | Inline within pill inside sticky bar | 4/8 px | `radius-full` |

---

## 7. State icons (loading, success, error, warning)

Used across forms, toasts, banners, empty states, buttons in loading mode.

| State | Icon | Size (varies) | Stroke | Color | Motion | Container |
|---|---|---|---|---|---|---|
| Loading (button) | `Loader2` | matches button icon slot (20 / 24 px) | 1.75 | inherits button text color | Spin 1 s linear infinite | inline |
| Loading (page-level, rare) | `Loader2` | 32 px | 1.75 | `sage-500` | Spin 1 s linear infinite | inline centered |
| Success (toast / inline) | `CheckCircle2` | 20 px | 1.75 | `success` | Fade + `scale(0.9 → 1)` at `motion-base` | inline |
| Error (toast / inline) | `AlertCircle` | 20 px | 1.75 | `error` | Fade + `translateY(-2 px)` at `motion-fast` | inline |
| Warning (rare) | `TriangleAlert` | 20 px | 1.75 | `warning` | Fade | inline |
| Info (rare) | `Info` | 16 px | 1.75 | `info` | — | inline |
| Empty state (form success illustration slot) | Prefer custom illustration (`illus-empty-state-form-success.svg`) — icon only as fallback: `CheckCircle2` | 96 px | 1.75 | `sage-500` | Fade | inline centered |
| Empty state (error) | Prefer custom illustration — fallback: `AlertCircle` | 96 px | 1.75 | `error` | Fade | inline centered |
| Empty state (no results) | Prefer custom illustration — fallback: `SearchX` | 96 px | 1.75 | `ink-400` | Fade | inline centered |

---

## 8. Anti-patterns

Explicit list of icon behaviors that are **forbidden** in this project.

- ❌ Any icon from Heroicons, Phosphor, Font Awesome, Material Icons, react-icons, or any library that isn't Lucide.
- ❌ Substituting a mapped icon (§5) with a "close enough" alternative — `Phone` never becomes `PhoneCall`, `Star` never becomes `Sparkle`.
- ❌ Stroke width other than 1.75 (nothing at 1, 1.25, 1.5, 2, 2.5, or 3).
- ❌ Sizes outside the token scale in §1.
- ❌ Filled icon variants for anything other than the four permitted cases (rating star, WhatsApp mark, hero-CTA check-marks, `Play` on video testimonial).
- ❌ Rotating icons for style (`transform: rotate(45deg)` on a plus sign to make an X).
- ❌ Colored gradient fills on icons.
- ❌ Drop shadows on icons.
- ❌ Icons with more than 2-step color transitions on hover.
- ❌ Icons used decoratively without `aria-hidden="true"` when they carry no additional meaning beyond adjacent text.
- ❌ Icon-only buttons without `aria-label`.
- ❌ Icons as the sole indicator of an action's meaning (must be paired with text unless space is genuinely constrained AND `aria-label` is set).
- ❌ Emoji as icons anywhere.
- ❌ SVG line-art from other sources dropped into `custom/` (see §4 — custom is only for the four brand marks).

---

## Appendix A — Alphabetical inventory of every Lucide icon used

Any icon rendered anywhere in the project must appear in this list. If a new icon becomes necessary, its row must be added here **and** to the relevant section map in §6 **before** it's imported into code.

| Lucide export | Used in |
|---|---|
| `AlertCircle` | Booking Form (error), State icons |
| `ArrowRight` | Nav / Hero / Final CTA (button suffix), Services / Psychologists / FAQ (tertiary link suffix), How It Works (connector) |
| `ArrowUp` | Footer (back-to-top) |
| `Award` | Trust Bar, Psychologists, Footer credentials |
| `BadgeCheck` | Hero trust chip, Floating cards, Comparison, Guarantee, Testimonials, Psychologists, Footer credentials |
| `BatteryLow` | Issues grid |
| `CalendarCheck` | Nav / Hero / Final CTA / Sticky CTA (primary button), Pricing, Trust Bar, How It Works step 01, Booking Form |
| `Check` | Pricing feature list, Comparison, Checkbox, Issues checkable variant |
| `CheckCircle2` | Booking Form (per-field success), State icons |
| `ChevronDown` | Booking Form (select) |
| `Circle` (filled) | Availability dot in Psychologists and Sticky CTA |
| `Clock` | Hero floating cards, Comparison, Guarantee, Final CTA trust chip, Footer, Sticky CTA |
| `CloudRain` | Services (Depression), Psychologist specialization chip, Issues grid |
| `Compass` | How It Works step 04, Issues grid |
| `Handshake` | Services (Couple) |
| `Heart` (outline) | Guarantee (care commitment), Footer decorative anchor |
| `HeartCrack` | Issues grid (grief / heartbreak) |
| `HeartHandshake` | Services (Relationship), Psychologist specialization chip |
| `Info` | Booking Form (tooltip), State icons |
| `Instagram` | Footer (only if account active) |
| `Languages` | Trust Bar, Comparison, Psychologists language chip |
| `Leaf` | Services (Stress) |
| `Loader2` | Buttons in loading state, Booking Form submit |
| `Lock` | Comparison, Guarantee, Final CTA trust chip |
| `Mail` | Booking Form (email field), Footer contact |
| `MapPin` | Footer contact |
| `MessageCircleQuestion` | Issues grid, FAQ optional section anchor |
| `MessageSquare` | Booking Form (message field) |
| `Minus` | FAQ accordion (open state) |
| `Moon` | Issues grid (sleep) |
| `Phone` | Nav (call), Booking Form (phone field), Footer contact, Sticky CTA (icon-only fallback) |
| `Play` (filled) | Testimonials (video) |
| `Plus` | FAQ accordion (closed state) |
| `Quote` | Testimonials (featured variant, decorative) |
| `RotateCcw` | Guarantee (money-back / satisfaction) |
| `SearchX` | Empty state (no results, fallback) |
| `ShieldCheck` | Hero trust chip, Comparison, Guarantee, Final CTA trust chip, Pricing (money-back), Footer credentials |
| `Sparkles` | Comparison, Pricing (featured badge prefix) |
| `Star` (filled) | Nav trust chip, Hero trust chip, Trust Bar, Testimonials |
| `Star` (outline) | Testimonials (empty-slot edge case) |
| `TriangleAlert` | Footer emergency disclaimer, State icons |
| `User` | Booking Form (name field) |
| `UserSearch` | How It Works step 02 |
| `Users` | Services (Family) |
| `UsersRound` | Trust Bar, Hero floating card, Issues grid |
| `Video` | How It Works step 03 |
| `Wind` | Services (Anxiety), Psychologist specialization chip, Issues grid |
| `X` | Pricing (not included), Comparison (Them column) |
| `Zap` | Issues grid (irritability) |

**Custom (non-Lucide) marks per §4:**

| Custom mark | Used in |
|---|---|
| `WhatsAppMark` | Hero / Final CTA / Sticky CTA / Footer (WhatsApp button and inline) |
| `KappinessLogo` | Nav, Footer |
| `KappinessMark` | Favicon, compact nav |
| `GoogleReviewsMark` | Nav trust chip, Testimonials verified badge |

---

## Appendix B — How to use this document

- **Before importing any Lucide icon:** check §5 (semantic lock) and §6 (section map). If it's already used elsewhere, follow that mapping exactly.
- **Before adding a new icon:** add its row to the relevant §6 section table, to §5 if it introduces a new concept, and to Appendix A. Then implement.
- **When modifying an existing icon's color, size, or container:** update this document in the same PR — a drift between docs and code is a bug.
- **When deprecating an icon:** remove all three references (§5 if applicable, §6, Appendix A) in one PR and delete the imports.

## Appendix C — Change log

- **v1.0** — Initial icon system.

*The icon system is the operational surface of the Design Bible's icon rules. Every glyph shipped is one of the icons above — used at the exact size, stroke, color, and container listed. No substitutions. No exceptions.*
