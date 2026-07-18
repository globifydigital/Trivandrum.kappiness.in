# Kappiness — Master Asset Library

> **Status:** Single source of truth for every image, illustration, SVG, video, and font file this project ships.
> **Companion to:** [DESIGN_BIBLE.md](DESIGN_BIBLE.md) (§15 Image Style, §16 Photography Style, §17 Illustration Style, §18 Icon Guidelines, §20 Background Shapes) and [COMPONENTS.md](COMPONENTS.md).
> **Rule:** No asset ships into `public/` without an entry in this document. If a new asset is needed, add its row here first, then produce it.

---

## Source-type policy

The Design Bible (§16, §24.6) requires real humans for anything that carries credibility weight. This is non-negotiable for Google Ads healthcare compliance. Use this table to choose the source type before generating any asset:

| Source type | Allowed for | Never allowed for |
|---|---|---|
| **Real Photography** (commissioned shoot) | Psychologist portraits, real client testimonials (with consent), team, real session moments | — |
| **Stock Photography** (licensed) | Lifestyle scenes, ambient interior shots, hands / details — **only where no human's face is presented as a specific Kappiness person** | Any image implying a specific psychologist or client |
| **AI Generated** | Decorative lifestyle scenes (plants, furniture, coffee, laptop close-ups with no identifiable people), background textures | Any human face presented as a real Kappiness therapist, client, or reviewer |
| **Custom Illustration** (commissioned SVG) | "How it works" steps, empty states, section anchors, 404 hero (per §17) | Photographic replacement (illustration is not a substitute when the section needs a real face) |
| **Custom SVG** (design-tool) | Background orbs, dividers, decorative shapes, logo, favicon, custom brand marks | — |

---

## Format & delivery rules

Follow Design Bible §15.1 and §17.4:

| Asset kind | Source master | Deployed formats | Notes |
|---|---|---|---|
| Photograph | `.psd` or `.tif` (16-bit) | **AVIF** primary + **WebP** fallback + **JPG** last resort | No PNG for photos |
| Illustration (SVG-native) | `.svg` (SVGO-optimized) | `.svg` inline or `<img>` | Never rasterize |
| Illustration (raster) | `.psd` layered | **PNG-24 with alpha** (via `next/image`) | Use only when illustration requires raster texture |
| Logo / brand mark | `.svg` master | **SVG** (primary) + **PNG-24 with alpha** fallback | Never gradient-filled logos |
| Background shape | `.svg` master | **SVG** (inline) | Blurred orbs are pure SVG + CSS blur |
| Icon | Lucide (React) or `.svg` (custom) | Inline SVG | Never PNG icons |
| Favicon | `.svg` master → `.ico`, `.png` set | `.ico` + `.png` sizes (16, 32, 180, 192, 512) + `.svg` | Follows favicon standards |
| Video | `.mov` or `.mp4` (master) | **`.mp4` (H.264)** + **`.webm` (VP9)** | Muted autoplay, `preload="none"` unless above fold |
| Font | `.ttf` variable master | **`.woff2`** only | Self-hosted, `font-display: swap` |
| OG / social | `.psd` master | **JPG** (1200×630) | JPG is the safer OG format |

---

## Naming convention

- **kebab-case**, lowercase, ASCII only.
- Prefix with **category**: `hero-…`, `psych-…`, `lifestyle-…`, `test-…`, `bg-…`, `deco-…`, `illus-…`, `og-…`, `logo-…`.
- Include **subject / role** and **variant** where relevant: `psych-dr-anjali-menon-portrait-01.avif`.
- Never include dates or client codes — those live in the DAM, not in the filename shipping to production.
- Retina-served images do **not** need `@2x` suffix — Next.js Image handles srcset from a single high-res master.

---

## Resolution philosophy

Provide the **highest sensible master resolution**. `next/image` downscales for responsive delivery; you can never upscale later. For photographs, aim for **3× the largest display size** the Design Bible allows for that slot.

---

## Table of Contents

1. [Hero](#1-hero)
2. [Psychologists](#2-psychologists)
3. [Lifestyle](#3-lifestyle)
4. [Testimonials](#4-testimonials)
5. [Media Logos](#5-media-logos)
6. [Background Shapes](#6-background-shapes)
7. [Decorative Elements](#7-decorative-elements)
8. [Plants](#8-plants)
9. [Furniture](#9-furniture)
10. [Coffee](#10-coffee)
11. [Laptop](#11-laptop)
12. [Session Images](#12-session-images)
13. [Video Placeholder](#13-video-placeholder)
14. [Illustrations](#14-illustrations)
15. [Logos & Brand Marks](#15-logos--brand-marks)
16. [Trust Badges & Credentials](#16-trust-badges--credentials)
17. [Icons — Custom & Favicon](#17-icons--custom--favicon)
18. [Open Graph & Social Share](#18-open-graph--social-share)
19. [Fonts](#19-fonts)
20. [Lottie / Motion](#20-lottie--motion)

---

## 1. Hero

Hero-slot imagery. Design Bible §15.1 (aspect ratios), §16 (photography direction), §17 Floating UI Cards for what sits atop.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `hero-therapist-primary.jpg` | `public/images/hero/` | 2400 × 3000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `hero-therapist-primary-mobile.jpg` | `public/images/hero/` | 1200 × 1500 | 4:5 | Real Photography (crop of master) | AVIF + WebP + JPG |
| `hero-therapist-alt-01.jpg` | `public/images/hero/` | 2400 × 3000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `hero-therapist-alt-02.jpg` | `public/images/hero/` | 2400 × 3000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `hero-anxiety-lander.jpg` | `public/images/hero/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `hero-depression-lander.jpg` | `public/images/hero/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `hero-relationship-lander.jpg` | `public/images/hero/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `hero-anxiety-lander.jpg` (mobile) | `public/images/hero/` | 1200 × 1500 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `hero-lqip-therapist-primary.jpg` | `public/images/hero/` | 24 × 30 | 4:5 | Derived from master | JPG (base64 inline) |
| `hero-portrait-mask.svg` | `public/images/hero/` | Vector | 4:5 | Custom SVG | SVG |

**Notes:** Hero primary loads with `priority`, preloaded, AVIF-first. Alt versions used for A/B testing (§24.11). Keyword-specific lander images (`hero-anxiety-…`, `hero-depression-…`, `hero-relationship-…`) must show visibly different subjects to avoid duplicate-content look.

---

## 2. Psychologists

Real, RCI-licensed Malayali therapists. Portraits are 4:5, warm lighting, no white coats (§16.1). Deliver **3 assets per therapist** — portrait, environment/context, detail shot.

Assume 6 launch therapists — expand as roster grows.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `psych-dr-anjali-menon-portrait.jpg` | `public/images/psychologists/` | 1600 × 2000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `psych-dr-anjali-menon-context.jpg` | `public/images/psychologists/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `psych-dr-anjali-menon-detail.jpg` | `public/images/psychologists/` | 1600 × 1600 | 1:1 | Real Photography | AVIF + WebP + JPG |
| `psych-arjun-nair-portrait.jpg` | `public/images/psychologists/` | 1600 × 2000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `psych-arjun-nair-context.jpg` | `public/images/psychologists/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `psych-arjun-nair-detail.jpg` | `public/images/psychologists/` | 1600 × 1600 | 1:1 | Real Photography | AVIF + WebP + JPG |
| `psych-dr-lakshmi-pillai-portrait.jpg` | `public/images/psychologists/` | 1600 × 2000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `psych-dr-lakshmi-pillai-context.jpg` | `public/images/psychologists/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `psych-dr-lakshmi-pillai-detail.jpg` | `public/images/psychologists/` | 1600 × 1600 | 1:1 | Real Photography | AVIF + WebP + JPG |
| `psych-neha-thomas-portrait.jpg` | `public/images/psychologists/` | 1600 × 2000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `psych-neha-thomas-context.jpg` | `public/images/psychologists/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `psych-neha-thomas-detail.jpg` | `public/images/psychologists/` | 1600 × 1600 | 1:1 | Real Photography | AVIF + WebP + JPG |
| `psych-vishnu-krishnan-portrait.jpg` | `public/images/psychologists/` | 1600 × 2000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `psych-vishnu-krishnan-context.jpg` | `public/images/psychologists/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `psych-vishnu-krishnan-detail.jpg` | `public/images/psychologists/` | 1600 × 1600 | 1:1 | Real Photography | AVIF + WebP + JPG |
| `psych-dr-priya-varghese-portrait.jpg` | `public/images/psychologists/` | 1600 × 2000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `psych-dr-priya-varghese-context.jpg` | `public/images/psychologists/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `psych-dr-priya-varghese-detail.jpg` | `public/images/psychologists/` | 1600 × 1600 | 1:1 | Real Photography | AVIF + WebP + JPG |
| `psych-avatar-placeholder-neutral.png` | `public/images/psychologists/` | 400 × 500 | 4:5 | Custom SVG rasterized | PNG-24 (alpha) |

**Notes:** Names above are placeholders — replace when actual roster is confirmed. **Under no circumstance may these be AI-generated.** The `avatar-placeholder-neutral` is a soft sage-tinted silhouette used only during loading skeletons; never displayed as a real therapist.

---

## 3. Lifestyle

Warm, ambient scenes that give the page its felt-quality — Kerala light, indoor calm. Used behind sections, inside `feature-card-service` hover reveals, and as texture in Comparison / Why Kappiness modules.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `lifestyle-window-morning-light.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |
| `lifestyle-open-window-plant.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |
| `lifestyle-reading-nook-kerala.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |
| `lifestyle-linen-curtain-breeze.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |
| `lifestyle-hands-holding-tea.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1600 | 3:2 | Stock Photography | AVIF + WebP + JPG |
| `lifestyle-notebook-pen-close.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1600 | 3:2 | Stock Photography | AVIF + WebP + JPG |
| `lifestyle-backwaters-morning-mist.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1350 | 16:9 | AI Generated | AVIF + WebP + JPG |
| `lifestyle-hand-on-heart-quiet.jpg` | `public/images/backgrounds/lifestyle/` | 1600 × 1600 | 1:1 | Stock Photography | AVIF + WebP + JPG |
| `lifestyle-warm-lamp-corner.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |
| `lifestyle-blanket-sofa-detail.jpg` | `public/images/backgrounds/lifestyle/` | 1600 × 2000 | 4:5 | AI Generated | AVIF + WebP + JPG |
| `lifestyle-fort-kochi-street-detail.jpg` | `public/images/backgrounds/lifestyle/` | 2400 × 1600 | 3:2 | Stock Photography | AVIF + WebP + JPG |

**Notes:** All lifestyle imagery follows §16.2 grading — warm white balance (~4500K), low-medium contrast, no beauty filter. AI-generated scenes must exclude identifiable faces; if a person appears, they must be from behind, silhouetted, or with face out of frame.

---

## 4. Testimonials

Twelve launch testimonials. Real client photos where consent exists; **neutral AI-generated stylized avatar** where consent is withheld (this must be a clearly stylized illustration/portrait — never presented as if it's the person's real photo). Design Bible §7.5.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `test-avatar-priya-k.jpg` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Real Photography (consented) | AVIF + WebP + JPG |
| `test-avatar-rahul-m.jpg` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Real Photography (consented) | AVIF + WebP + JPG |
| `test-avatar-anjali-s.jpg` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Real Photography (consented) | AVIF + WebP + JPG |
| `test-avatar-vinay-r.jpg` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Real Photography (consented) | AVIF + WebP + JPG |
| `test-avatar-meera-p.jpg` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Real Photography (consented) | AVIF + WebP + JPG |
| `test-avatar-arjun-t.jpg` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Real Photography (consented) | AVIF + WebP + JPG |
| `test-avatar-stylized-01.png` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Custom Illustration | PNG-24 (alpha) |
| `test-avatar-stylized-02.png` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Custom Illustration | PNG-24 (alpha) |
| `test-avatar-stylized-03.png` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Custom Illustration | PNG-24 (alpha) |
| `test-avatar-stylized-04.png` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Custom Illustration | PNG-24 (alpha) |
| `test-avatar-stylized-05.png` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Custom Illustration | PNG-24 (alpha) |
| `test-avatar-stylized-06.png` | `public/images/testimonials/avatars/` | 400 × 400 | 1:1 | Custom Illustration | PNG-24 (alpha) |
| `test-video-thumb-priya-k.jpg` | `public/images/testimonials/video-thumbs/` | 1080 × 1920 | 9:16 | Real Photography (video frame) | AVIF + WebP + JPG |
| `test-video-thumb-rahul-m.jpg` | `public/images/testimonials/video-thumbs/` | 1080 × 1920 | 9:16 | Real Photography (video frame) | AVIF + WebP + JPG |
| `test-video-thumb-anjali-s.jpg` | `public/images/testimonials/video-thumbs/` | 1080 × 1920 | 9:16 | Real Photography (video frame) | AVIF + WebP + JPG |
| `test-story-hero-priya-k.jpg` | `public/images/testimonials/stories/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `test-story-hero-vinay-r.jpg` | `public/images/testimonials/stories/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `test-google-verified-glyph.svg` | `public/images/testimonials/badges/` | Vector | 1:1 | Custom SVG (per Google brand guidelines) | SVG |
| `test-practo-verified-glyph.svg` | `public/images/testimonials/badges/` | Vector | 1:1 | Custom SVG | SVG |

**Notes:** Stylized-avatar illustrations must be visually consistent with §17.1 style DNA (warm palette, line-and-fill), so they read as brand illustration — never as portraits.

---

## 5. Media Logos

"As seen in / As featured in" — Malayalam and English press. Use only if legitimate coverage exists; **never fabricate**. Delivered as monochrome SVGs so the trust bar reads as one calm row.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `media-the-hindu.svg` | `public/images/logos/media/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `media-manorama-online.svg` | `public/images/logos/media/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `media-mathrubhumi.svg` | `public/images/logos/media/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `media-yourstory.svg` | `public/images/logos/media/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `media-inshorts.svg` | `public/images/logos/media/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `media-onmanorama.svg` | `public/images/logos/media/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `media-times-of-india.svg` | `public/images/logos/media/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `media-vikatan.svg` | `public/images/logos/media/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `media-placeholder-monochrome.svg` | `public/images/logos/media/` | Vector | ~3:1 | Custom SVG | SVG (transparent) |

**Notes:** All logos rendered at 60% opacity in a grayscale row (§16.5 anti-pattern for original color logos). Full color returns only on hover.

---

## 6. Background Shapes

The Orb (§20.1), grain overlay (§20.2), section-island shapes. All SVG, GPU-cheap, no PNG.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `bg-orb-sage-large.svg` | `public/images/backgrounds/orbs/` | Vector (800 × 800 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `bg-orb-sage-medium.svg` | `public/images/backgrounds/orbs/` | Vector (600 × 600 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `bg-orb-sage-small.svg` | `public/images/backgrounds/orbs/` | Vector (400 × 400 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `bg-orb-clay-large.svg` | `public/images/backgrounds/orbs/` | Vector (800 × 800 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `bg-orb-clay-medium.svg` | `public/images/backgrounds/orbs/` | Vector (600 × 600 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `bg-orb-sky-medium.svg` | `public/images/backgrounds/orbs/` | Vector (600 × 600 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `bg-orb-composite-hero.svg` | `public/images/backgrounds/orbs/` | Vector (1600 × 1200 vb) | 4:3 | Custom SVG | SVG (transparent) |
| `bg-grain-noise-1pct.svg` | `public/images/backgrounds/textures/` | Vector (400 × 400 tile) | 1:1 | Custom SVG (feTurbulence) | SVG (transparent) |
| `bg-grain-noise-2pct.svg` | `public/images/backgrounds/textures/` | Vector (400 × 400 tile) | 1:1 | Custom SVG (feTurbulence) | SVG (transparent) |
| `bg-paper-texture-subtle.svg` | `public/images/backgrounds/textures/` | Vector (600 × 600 tile) | 1:1 | Custom SVG | SVG (transparent) |
| `bg-island-shape-radius-40.svg` | `public/images/backgrounds/shapes/` | Vector | 16:9 | Custom SVG | SVG (transparent) |
| `bg-island-shape-radius-32.svg` | `public/images/backgrounds/shapes/` | Vector | 16:9 | Custom SVG | SVG (transparent) |
| `bg-fade-cream-to-sage.svg` | `public/images/backgrounds/gradients/` | Vector | 16:9 | Custom SVG | SVG (transparent) |
| `bg-fade-cream-to-clay.svg` | `public/images/backgrounds/gradients/` | Vector | 16:9 | Custom SVG | SVG (transparent) |

**Notes:** Orbs are radial `<feGaussianBlur>` SVG masters; the actual blur amount is applied via CSS `filter: blur()` so the orb size can be tuned per placement without re-exporting. Never rasterize orbs — heavy blur PNGs balloon file size.

---

## 7. Decorative Elements

Small non-communicative graphics — corner accents, hairline dividers, quote marks, wave underlines. All SVG.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `deco-quote-mark-serif.svg` | `public/images/decorative/` | Vector (120 × 96) | 5:4 | Custom SVG | SVG (transparent) |
| `deco-underline-wavy-sage.svg` | `public/images/decorative/` | Vector (240 × 24) | 10:1 | Custom SVG | SVG (transparent) |
| `deco-underline-brush-clay.svg` | `public/images/decorative/` | Vector (240 × 24) | 10:1 | Custom SVG | SVG (transparent) |
| `deco-arrow-hand-drawn-01.svg` | `public/images/decorative/` | Vector (200 × 120) | 5:3 | Custom SVG | SVG (transparent) |
| `deco-arrow-hand-drawn-02.svg` | `public/images/decorative/` | Vector (200 × 120) | 5:3 | Custom SVG | SVG (transparent) |
| `deco-star-cluster.svg` | `public/images/decorative/` | Vector (160 × 160) | 1:1 | Custom SVG | SVG (transparent) |
| `deco-hairline-divider.svg` | `public/images/decorative/` | Vector (400 × 8) | 50:1 | Custom SVG | SVG (transparent) |
| `deco-dotted-divider.svg` | `public/images/decorative/` | Vector (400 × 8) | 50:1 | Custom SVG | SVG (transparent) |
| `deco-heart-outline-clay.svg` | `public/images/decorative/` | Vector (48 × 48) | 1:1 | Custom SVG | SVG (transparent) |
| `deco-check-hand-drawn.svg` | `public/images/decorative/` | Vector (48 × 48) | 1:1 | Custom SVG | SVG (transparent) |
| `deco-highlight-brush-sage.svg` | `public/images/decorative/` | Vector (400 × 80) | 5:1 | Custom SVG | SVG (transparent) |
| `deco-corner-flourish-tl.svg` | `public/images/decorative/` | Vector (200 × 200) | 1:1 | Custom SVG | SVG (transparent) |
| `deco-corner-flourish-br.svg` | `public/images/decorative/` | Vector (200 × 200) | 1:1 | Custom SVG | SVG (transparent) |

**Notes:** Decorative elements never carry meaning that would be lost if they were removed. Always `aria-hidden="true"`.

---

## 8. Plants

Warm indoor botanicals — Kerala-appropriate species (monstera, snake plant, palm, ferns). Used as depth elements in hero, corner peekaboo in cards, and in lifestyle collages. Transparent PNGs let them layer against varying section backgrounds.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `deco-plant-monstera-large.png` | `public/images/decorative/plants/` | 1600 × 2000 | 4:5 | AI Generated | PNG-24 (alpha) |
| `deco-plant-monstera-leaf-single.png` | `public/images/decorative/plants/` | 800 × 800 | 1:1 | AI Generated | PNG-24 (alpha) |
| `deco-plant-snake-plant.png` | `public/images/decorative/plants/` | 1200 × 1600 | 3:4 | AI Generated | PNG-24 (alpha) |
| `deco-plant-palm-fronds-corner.png` | `public/images/decorative/plants/` | 1600 × 1600 | 1:1 | AI Generated | PNG-24 (alpha) |
| `deco-plant-fern-small.png` | `public/images/decorative/plants/` | 800 × 1200 | 2:3 | AI Generated | PNG-24 (alpha) |
| `deco-plant-hanging-vine.png` | `public/images/decorative/plants/` | 800 × 1600 | 1:2 | AI Generated | PNG-24 (alpha) |
| `deco-plant-terracotta-potted.png` | `public/images/decorative/plants/` | 1200 × 1600 | 3:4 | AI Generated | PNG-24 (alpha) |
| `deco-plant-tulsi-brass-pot.png` | `public/images/decorative/plants/` | 1200 × 1200 | 1:1 | AI Generated | PNG-24 (alpha) |
| `deco-plant-eucalyptus-sprig.png` | `public/images/decorative/plants/` | 800 × 1200 | 2:3 | AI Generated | PNG-24 (alpha) |
| `deco-plant-jasmine-vine.png` | `public/images/decorative/plants/` | 1600 × 800 | 2:1 | AI Generated | PNG-24 (alpha) |

**Notes:** Warm-tone grading to match cream base (§16.2). No cool-blue "houseplant catalog" lighting.

---

## 9. Furniture

Warm, tactile furniture in Kerala domestic-modern vocabulary — teak, cane, linen. Used inside `feature-card-service` hover reveals, "How it works" step backgrounds, and lifestyle collages.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `deco-furniture-teak-chair.png` | `public/images/decorative/furniture/` | 1600 × 2000 | 4:5 | AI Generated | PNG-24 (alpha) |
| `deco-furniture-cane-chair.png` | `public/images/decorative/furniture/` | 1600 × 2000 | 4:5 | AI Generated | PNG-24 (alpha) |
| `deco-furniture-linen-sofa-corner.png` | `public/images/decorative/furniture/` | 2000 × 1600 | 5:4 | AI Generated | PNG-24 (alpha) |
| `deco-furniture-side-table-terracotta.png` | `public/images/decorative/furniture/` | 1200 × 1200 | 1:1 | AI Generated | PNG-24 (alpha) |
| `deco-furniture-bookshelf-detail.png` | `public/images/decorative/furniture/` | 1600 × 2000 | 4:5 | AI Generated | PNG-24 (alpha) |
| `deco-furniture-warm-lamp-brass.png` | `public/images/decorative/furniture/` | 1200 × 1600 | 3:4 | AI Generated | PNG-24 (alpha) |
| `deco-furniture-woven-throw-detail.png` | `public/images/decorative/furniture/` | 1200 × 1200 | 1:1 | AI Generated | PNG-24 (alpha) |
| `deco-furniture-window-arch.jpg` | `public/images/decorative/furniture/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |
| `deco-furniture-writing-desk-morning.jpg` | `public/images/decorative/furniture/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |

---

## 10. Coffee

Chai / filter coffee / warm-drink details — the calming vernacular of a Kerala home. Used as micro-inserts in card hover reveals, testimonial section anchors, and floating decorative overlays.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `deco-coffee-ceramic-cup-steam.png` | `public/images/decorative/coffee/` | 1200 × 1200 | 1:1 | AI Generated | PNG-24 (alpha) |
| `deco-coffee-hands-holding-mug.jpg` | `public/images/decorative/coffee/` | 2400 × 1600 | 3:2 | Stock Photography | AVIF + WebP + JPG |
| `deco-coffee-filter-davara-tumbler.png` | `public/images/decorative/coffee/` | 1200 × 1600 | 3:4 | AI Generated | PNG-24 (alpha) |
| `deco-coffee-chai-glass-morning.jpg` | `public/images/decorative/coffee/` | 2400 × 1600 | 3:2 | Stock Photography | AVIF + WebP + JPG |
| `deco-coffee-cup-saucer-topdown.png` | `public/images/decorative/coffee/` | 1200 × 1200 | 1:1 | AI Generated | PNG-24 (alpha) |
| `deco-coffee-french-press-detail.png` | `public/images/decorative/coffee/` | 1200 × 1600 | 3:4 | AI Generated | PNG-24 (alpha) |

---

## 11. Laptop

Laptop-with-video-call scenes — anchors the "online counselling" story visually without staging a fake screenshot. Screens must be plausible but not display any specific real UI (no fake Zoom brand, no fake FaceTime).

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `deco-laptop-open-warm-desk.jpg` | `public/images/decorative/laptop/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |
| `deco-laptop-video-call-generic.jpg` | `public/images/decorative/laptop/` | 2400 × 1500 | 16:10 | AI Generated | AVIF + WebP + JPG |
| `deco-laptop-half-open-detail.png` | `public/images/decorative/laptop/` | 1600 × 1200 | 4:3 | AI Generated | PNG-24 (alpha) |
| `deco-laptop-hands-typing.jpg` | `public/images/decorative/laptop/` | 2400 × 1600 | 3:2 | Stock Photography | AVIF + WebP + JPG |
| `deco-laptop-screen-mockup-neutral.png` | `public/images/decorative/laptop/` | 2400 × 1500 | 16:10 | Custom SVG rasterized | PNG-24 (alpha) |
| `deco-laptop-mobile-companion.jpg` | `public/images/decorative/laptop/` | 2400 × 1600 | 3:2 | AI Generated | AVIF + WebP + JPG |

**Notes:** Never depict a screen with a specific person's face on it unless that face is a licensed real Kappiness therapist. Use blurred silhouettes or the neutral mockup asset in `deco-laptop-screen-mockup-neutral.png`.

---

## 12. Session Images

Real counselling-session moments (client-side, therapist-side, split-scene). Requires informed consent on model releases. Used in "How it works", psychologist profile pages, comparison section, and Guarantee section.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `session-therapist-listening-01.jpg` | `public/images/sessions/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `session-therapist-listening-02.jpg` | `public/images/sessions/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `session-client-laptop-quiet-room.jpg` | `public/images/sessions/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `session-client-mobile-late-evening.jpg` | `public/images/sessions/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `session-client-notebook-reflecting.jpg` | `public/images/sessions/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `session-couple-therapy-laptop.jpg` | `public/images/sessions/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `session-family-therapy-corner.jpg` | `public/images/sessions/` | 2400 × 1600 | 3:2 | Real Photography | AVIF + WebP + JPG |
| `session-therapist-writing-notes.jpg` | `public/images/sessions/` | 1600 × 2000 | 4:5 | Real Photography | AVIF + WebP + JPG |
| `session-detail-hands-holding-tea.jpg` | `public/images/sessions/` | 1600 × 1600 | 1:1 | Real Photography | AVIF + WebP + JPG |
| `session-detail-warm-lamp-notebook.jpg` | `public/images/sessions/` | 1600 × 1600 | 1:1 | Real Photography | AVIF + WebP + JPG |
| `session-split-screen-video-call.jpg` | `public/images/sessions/` | 2400 × 1500 | 16:10 | Real Photography | AVIF + WebP + JPG |
| `session-mobile-cozy-blanket.jpg` | `public/images/sessions/` | 1200 × 1600 | 3:4 | Real Photography | AVIF + WebP + JPG |

**Notes:** If a real photograph is not feasible for a specific frame, substitute a session-illustration (see §14) — **never a stock actor**. Clients' faces may only appear with explicit written consent scoped to marketing use.

---

## 13. Video Placeholder

Poster frames for hero background video (if enabled), testimonial video thumbnails, and session-preview loops. All video ships with a matched `.jpg` poster so nothing is invisible during preload.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `video-hero-ambient.mp4` | `public/videos/` | 1920 × 1080 | 16:9 | Real Photography | MP4 (H.264) + WebM (VP9) |
| `video-hero-ambient-poster.jpg` | `public/videos/` | 1920 × 1080 | 16:9 | Frame extract | JPG |
| `video-hero-ambient-mobile.mp4` | `public/videos/` | 1080 × 1350 | 4:5 | Real Photography | MP4 (H.264) + WebM (VP9) |
| `video-hero-ambient-mobile-poster.jpg` | `public/videos/` | 1080 × 1350 | 4:5 | Frame extract | JPG |
| `video-test-priya-k.mp4` | `public/videos/testimonials/` | 1080 × 1920 | 9:16 | Real Photography | MP4 (H.264) + WebM (VP9) |
| `video-test-priya-k-poster.jpg` | `public/videos/testimonials/` | 1080 × 1920 | 9:16 | Frame extract | JPG |
| `video-test-rahul-m.mp4` | `public/videos/testimonials/` | 1080 × 1920 | 9:16 | Real Photography | MP4 (H.264) + WebM (VP9) |
| `video-test-rahul-m-poster.jpg` | `public/videos/testimonials/` | 1080 × 1920 | 9:16 | Frame extract | JPG |
| `video-test-anjali-s.mp4` | `public/videos/testimonials/` | 1080 × 1920 | 9:16 | Real Photography | MP4 (H.264) + WebM (VP9) |
| `video-test-anjali-s-poster.jpg` | `public/videos/testimonials/` | 1080 × 1920 | 9:16 | Frame extract | JPG |
| `video-how-it-works-loop.mp4` | `public/videos/` | 1920 × 1080 | 16:9 | Real Photography | MP4 (H.264) + WebM (VP9) |
| `video-how-it-works-loop-poster.jpg` | `public/videos/` | 1920 × 1080 | 16:9 | Frame extract | JPG |
| `video-caption-track-en.vtt` | `public/videos/captions/` | Text | — | Human-authored | WebVTT |
| `video-caption-track-ml.vtt` | `public/videos/captions/` | Text | — | Human-authored | WebVTT |

**Notes:** Hero ambient video is optional (§11.8 forbids > 6s auto-loops in hero). If enabled, must be ≤ 6s, muted, silent, and paused under `prefers-reduced-motion`. All testimonial videos require English + Malayalam caption tracks (§23.8).

---

## 14. Illustrations

Custom-commissioned editorial illustrations (per §17). SVG-native, warm palette-locked, hand-drawn feel with 1.5–2px strokes.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `illus-how-it-works-01-book-call.svg` | `public/images/illustrations/how-it-works/` | Vector (200 × 200 vb) | 1:1 | Custom Illustration | SVG (transparent) |
| `illus-how-it-works-02-match.svg` | `public/images/illustrations/how-it-works/` | Vector (200 × 200 vb) | 1:1 | Custom Illustration | SVG (transparent) |
| `illus-how-it-works-03-session.svg` | `public/images/illustrations/how-it-works/` | Vector (200 × 200 vb) | 1:1 | Custom Illustration | SVG (transparent) |
| `illus-how-it-works-04-continue.svg` | `public/images/illustrations/how-it-works/` | Vector (200 × 200 vb) | 1:1 | Custom Illustration | SVG (transparent) |
| `illus-service-anxiety-anchor.svg` | `public/images/illustrations/services/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-service-depression-anchor.svg` | `public/images/illustrations/services/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-service-relationship-anchor.svg` | `public/images/illustrations/services/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-service-stress-anchor.svg` | `public/images/illustrations/services/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-service-family-anchor.svg` | `public/images/illustrations/services/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-service-couple-anchor.svg` | `public/images/illustrations/services/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-empty-state-form-success.svg` | `public/images/illustrations/empty-states/` | Vector (300 × 300 vb) | 1:1 | Custom Illustration | SVG (transparent) |
| `illus-empty-state-no-results.svg` | `public/images/illustrations/empty-states/` | Vector (300 × 300 vb) | 1:1 | Custom Illustration | SVG (transparent) |
| `illus-empty-state-error.svg` | `public/images/illustrations/empty-states/` | Vector (300 × 300 vb) | 1:1 | Custom Illustration | SVG (transparent) |
| `illus-faq-anchor-open-book.svg` | `public/images/illustrations/section-anchors/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-guarantee-anchor-shield.svg` | `public/images/illustrations/section-anchors/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-confidentiality-anchor-lock-warm.svg` | `public/images/illustrations/section-anchors/` | Vector (400 × 300 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-404-hero-quiet-boat.svg` | `public/images/illustrations/pages/` | Vector (800 × 600 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-thank-you-hero-warm-lamp.svg` | `public/images/illustrations/pages/` | Vector (800 × 600 vb) | 4:3 | Custom Illustration | SVG (transparent) |
| `illus-comparison-online-vs-clinic.svg` | `public/images/illustrations/comparison/` | Vector (800 × 500 vb) | 8:5 | Custom Illustration | SVG (transparent) |
| `illus-multilingual-map.svg` | `public/images/illustrations/misc/` | Vector (600 × 400 vb) | 3:2 | Custom Illustration | SVG (transparent) |

**Notes:** All illustrations follow the §17.1 style DNA — no gradients within illustration, no 3D, no Corporate Memphis. Sourced from a single commissioned illustrator to guarantee consistency; never mixed from libraries.

---

## 15. Logos & Brand Marks

Kappiness's own identity assets. Ships in both SVG and PNG-with-alpha (dark and light variants for context).

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `logo-kappiness-primary.svg` | `public/images/logos/kappiness/` | Vector | ~4:1 | Official brand asset | SVG (transparent) |
| `logo-kappiness-primary-light.svg` | `public/images/logos/kappiness/` | Vector | ~4:1 | Official brand asset | SVG (transparent) |
| `logo-kappiness-primary-dark.svg` | `public/images/logos/kappiness/` | Vector | ~4:1 | Official brand asset | SVG (transparent) |
| `logo-kappiness-mark.svg` | `public/images/logos/kappiness/` | Vector | 1:1 | Official brand asset | SVG (transparent) |
| `logo-kappiness-mark-light.svg` | `public/images/logos/kappiness/` | Vector | 1:1 | Official brand asset | SVG (transparent) |
| `logo-kappiness-mark-dark.svg` | `public/images/logos/kappiness/` | Vector | 1:1 | Official brand asset | SVG (transparent) |
| `logo-kappiness-primary.png` | `public/images/logos/kappiness/` | 1600 × 400 | 4:1 | Official brand asset | PNG-24 (alpha) |
| `logo-kappiness-mark.png` | `public/images/logos/kappiness/` | 1024 × 1024 | 1:1 | Official brand asset | PNG-24 (alpha) |
| `logo-kappiness-wordmark-malayalam.svg` | `public/images/logos/kappiness/` | Vector | ~4:1 | Official brand asset | SVG (transparent) |

**Notes:** Wordmark and mark ship separately so the navbar can compact to just the mark on very narrow viewports.

---

## 16. Trust Badges & Credentials

Regulatory / verification / partnership badges. All grayscale-friendly SVGs so they render calmly in the trust strip.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `trust-rci-registered.svg` | `public/images/trust-badges/` | Vector | ~2:1 | Official brand asset | SVG (transparent) |
| `trust-iso-27001.svg` | `public/images/trust-badges/` | Vector | ~2:1 | Official brand asset | SVG (transparent) |
| `trust-hipaa-aligned.svg` | `public/images/trust-badges/` | Vector | ~2:1 | Official brand asset | SVG (transparent) |
| `trust-google-verified.svg` | `public/images/trust-badges/` | Vector | ~2:1 | Official brand asset | SVG (transparent) |
| `trust-practo-verified.svg` | `public/images/trust-badges/` | Vector | ~2:1 | Official brand asset | SVG (transparent) |
| `trust-razorpay-secure.svg` | `public/images/trust-badges/` | Vector | ~3:1 | Official brand asset | SVG (transparent) |
| `trust-ssl-secure.svg` | `public/images/trust-badges/` | Vector | ~3:1 | Custom SVG | SVG (transparent) |
| `trust-dpdp-compliant.svg` | `public/images/trust-badges/` | Vector | ~3:1 | Custom SVG | SVG (transparent) |
| `trust-bacp-affiliated.svg` | `public/images/trust-badges/` | Vector | ~2:1 | Official brand asset | SVG (transparent) |
| `trust-apa-affiliated.svg` | `public/images/trust-badges/` | Vector | ~2:1 | Official brand asset | SVG (transparent) |

**Notes:** Only ship a badge if we hold the corresponding certification / registration. Fabricated compliance badges are a Google Ads Healthcare Policy violation and a legal risk.

---

## 17. Icons — Custom & Favicon

Lucide handles 99% of UI iconography (bundled at build time — no files here). This section covers custom brand icons plus the full favicon set.

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `icon-whatsapp-mark.svg` | `public/icons/social/` | Vector (24 × 24 vb) | 1:1 | Official brand asset | SVG (transparent) |
| `icon-google-mark.svg` | `public/icons/social/` | Vector (24 × 24 vb) | 1:1 | Official brand asset | SVG (transparent) |
| `icon-google-reviews-mark.svg` | `public/icons/social/` | Vector (24 × 24 vb) | 1:1 | Official brand asset | SVG (transparent) |
| `icon-instagram-mark.svg` | `public/icons/social/` | Vector (24 × 24 vb) | 1:1 | Official brand asset | SVG (transparent) |
| `icon-kappiness-heart.svg` | `public/icons/ui/` | Vector (24 × 24 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `icon-service-anxiety-wind.svg` | `public/icons/services/` | Vector (24 × 24 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `icon-service-depression-cloud.svg` | `public/icons/services/` | Vector (24 × 24 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `icon-service-relationship-hands.svg` | `public/icons/services/` | Vector (24 × 24 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `icon-service-stress-leaf.svg` | `public/icons/services/` | Vector (24 × 24 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `icon-service-family-hearth.svg` | `public/icons/services/` | Vector (24 × 24 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `icon-service-couple-knot.svg` | `public/icons/services/` | Vector (24 × 24 vb) | 1:1 | Custom SVG | SVG (transparent) |
| `favicon.ico` | `public/` | 48 × 48 (multi) | 1:1 | Derived from mark | ICO |
| `favicon.svg` | `public/` | Vector | 1:1 | Official brand asset | SVG (transparent) |
| `favicon-16.png` | `public/icons/favicon/` | 16 × 16 | 1:1 | Derived from mark | PNG-24 (alpha) |
| `favicon-32.png` | `public/icons/favicon/` | 32 × 32 | 1:1 | Derived from mark | PNG-24 (alpha) |
| `apple-touch-icon.png` | `public/icons/favicon/` | 180 × 180 | 1:1 | Derived from mark | PNG-24 (alpha) |
| `android-chrome-192.png` | `public/icons/favicon/` | 192 × 192 | 1:1 | Derived from mark | PNG-24 (alpha) |
| `android-chrome-512.png` | `public/icons/favicon/` | 512 × 512 | 1:1 | Derived from mark | PNG-24 (alpha) |
| `mask-icon-safari-pinned.svg` | `public/icons/favicon/` | Vector | 1:1 | Derived from mark | SVG (transparent) |

**Notes:** Custom service icons match Lucide stroke width (1.75) and 24×24 grid (§18.3) so they read as a coherent set alongside Lucide's own icons.

---

## 18. Open Graph & Social Share

One OG per keyword-specific landing page, plus a default home OG. Design Bible §15.1 aspect ratio 1200×630. Ships as JPG (safer across social platforms than AVIF for OG).

| File name | Folder | Resolution | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `og-home.jpg` | `public/images/og/` | 1200 × 630 | 1200:630 (~1.91:1) | Composite (Real Photo + type) | JPG |
| `og-online-psychologist-kerala.jpg` | `public/images/og/` | 1200 × 630 | 1.91:1 | Composite (Real Photo + type) | JPG |
| `og-online-counselling-kerala.jpg` | `public/images/og/` | 1200 × 630 | 1.91:1 | Composite (Real Photo + type) | JPG |
| `og-anxiety-counselling-kerala.jpg` | `public/images/og/` | 1200 × 630 | 1.91:1 | Composite (Real Photo + type) | JPG |
| `og-depression-counselling-kerala.jpg` | `public/images/og/` | 1200 × 630 | 1.91:1 | Composite (Real Photo + type) | JPG |
| `og-relationship-counselling-kerala.jpg` | `public/images/og/` | 1200 × 630 | 1.91:1 | Composite (Real Photo + type) | JPG |
| `og-thank-you.jpg` | `public/images/og/` | 1200 × 630 | 1.91:1 | Composite (Illustration + type) | JPG |
| `og-privacy.jpg` | `public/images/og/` | 1200 × 630 | 1.91:1 | Composite (Illustration + type) | JPG |
| `og-fallback-default.jpg` | `public/images/og/` | 1200 × 630 | 1.91:1 | Composite (Real Photo + type) | JPG |
| `twitter-card-home.jpg` | `public/images/og/` | 1200 × 600 | 2:1 | Composite (Real Photo + type) | JPG |
| `whatsapp-preview-square.jpg` | `public/images/og/` | 800 × 800 | 1:1 | Composite (Real Photo + type) | JPG |

**Notes:** OG type-lockup is Fraunces 500, ink-900 on cream-base, with a soft sage orb behind. Keep the safe area 100px inside every edge (many platforms crop OG images).

---

## 19. Fonts

Self-hosted variable fonts per Design Bible §4.1. `woff2` only — never `ttf` or `otf` served to the browser.

| File name | Folder | Weight axis | Optical size | Source | Format |
|---|---|---|---|---|---|
| `Fraunces-VariableFont_SOFT,WONK,opsz,wght.woff2` | `public/fonts/fraunces/` | 100–900 | 9–144 | Google Fonts (SIL OFL 1.1) | WOFF2 |
| `Fraunces-Italic-VariableFont_SOFT,WONK,opsz,wght.woff2` | `public/fonts/fraunces/` | 100–900 | 9–144 | Google Fonts (SIL OFL 1.1) | WOFF2 |
| `Inter-VariableFont_opsz,wght.woff2` | `public/fonts/inter/` | 100–900 | 14–32 | Google Fonts (SIL OFL 1.1) | WOFF2 |
| `Inter-Italic-VariableFont_opsz,wght.woff2` | `public/fonts/inter/` | 100–900 | 14–32 | Google Fonts (SIL OFL 1.1) | WOFF2 |
| `NotoSerifMalayalam-VariableFont_wdth,wght.woff2` | `public/fonts/noto-serif-malayalam/` | 100–900 | — | Google Fonts (SIL OFL 1.1) | WOFF2 |

**Notes:** Only Fraunces roman and Inter roman are preloaded (`rel="preload"`). Italic and Malayalam load on-demand. All served with `font-display: swap` and matching fallback metrics to keep CLS < 0.05 (§24.7).

---

## 20. Lottie / Motion

Lottie files for micro-interactions (form success tick, subtle background loops). Kept minimal — Design Bible favors CSS/Framer over Lottie for calm consistency.

| File name | Folder | Frame count | Aspect ratio | Source | Format |
|---|---|---|---|---|---|
| `lottie-form-success-check.json` | `public/lottie/` | ~48 (1s) | 1:1 | Custom Illustration | Lottie JSON |
| `lottie-ambient-orb-loop.json` | `public/lottie/` | ~240 (8s loop) | 1:1 | Custom Illustration | Lottie JSON |
| `lottie-loading-breath.json` | `public/lottie/` | ~120 (4s loop) | 1:1 | Custom Illustration | Lottie JSON |
| `lottie-scroll-hint.json` | `public/lottie/` | ~72 (3s loop) | 1:2 | Custom Illustration | Lottie JSON |

**Notes:** All Lottie files respect `prefers-reduced-motion` — replaced with a static SVG poster when reduce-motion is set. Never load Lottie above the fold if the same visual can be achieved with SVG + CSS animation.

---

## Appendix A — Asset totals

| Category | Approx. asset count |
|---|---|
| Hero | 10 |
| Psychologists | 19 |
| Lifestyle | 11 |
| Testimonials | 19 |
| Media logos | 9 |
| Background shapes | 14 |
| Decorative elements | 13 |
| Plants | 10 |
| Furniture | 9 |
| Coffee | 6 |
| Laptop | 6 |
| Session images | 12 |
| Video placeholder | 14 |
| Illustrations | 20 |
| Logos & brand marks | 9 |
| Trust badges | 10 |
| Icons — custom & favicon | 19 |
| OG & social | 11 |
| Fonts | 5 |
| Lottie | 4 |
| **Total** | **~230 assets** |

## Appendix B — Delivery checklist

Before an asset is considered "shipped":

1. Row exists in this document.
2. File named per naming convention.
3. Placed in the correct folder from [STRUCTURE.md](STRUCTURE.md).
4. Source master archived in DAM (`.psd` / `.tif` / `.svg` / `.ai`).
5. Formats generated per format-rules table.
6. LQIP / dominant-color placeholder produced (photos only).
7. Alt-text drafted and stored in `src/data/` next to the reference that will use it.
8. Compressed under target size (< 80KB above-fold, < 150KB below-fold).
9. Passes `next/image` responsive srcset generation on local build.
10. Reviewed for §16 photography rules (no white coats, no cool blue, no stock cliché) OR §17 illustration rules.

## Appendix C — Change log

- **v1.0** — Initial master asset library.

## Appendix D — How to use this document

- **Before commissioning any asset:** verify its row exists here with the correct spec, or add the row first.
- **Before AI-generating any asset:** consult the source-type policy at the top. If a face is involved, it is almost always Real Photography only.
- **Never place an asset in `public/` that is not listed here.** Orphan assets become dead weight in the bundle.
- **When an asset is deprecated:** remove its row here AND delete the file in the same PR. No stragglers.

*This is the single, comprehensive inventory. If a scene, portrait, or icon can't be traced to a row in this document, it doesn't exist in the project.*
