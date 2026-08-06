---
name: Kappiness
description: Warm, quiet, editorial space for online therapy in Kerala
colors:
  primary: "#5B8250"
  secondary: "#A0512E"
  tertiary: "#C68A2E"
  neutral-bg: "#FBF7F0"
  neutral-text: "#1F2A24"
  whatsapp: "rgba(37, 211, 102, 0.6)"
typography:
  display:
    fontFamily: "Fraunces, ui-serif, Georgia, serif"
    fontWeight: 500
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 400
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  xxl: "24px"
  xxxl: "32px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  xxl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral-bg}"
    rounded: "9999px"
    padding: "16px 40px"
  button-primary-hover:
    backgroundColor: "#7C3A1B"
  button-secondary:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text}"
    rounded: "9999px"
    padding: "16px 40px"
  button-secondary-hover:
    backgroundColor: "#EFF4EC"
---

# Design System: Kappiness

## Overview

**Creative North Star: "The Fort Kochi Sanctuary"**

Kappiness is a warm, quiet, editorial space designed for someone in Kerala who is anxious or seeking help. The interface rejects cold hospital layouts or hyper-corporate mental-health SaaS patterns in favor of a soothing, deeply human editorial experience. 

The aesthetic mimics a well-lit boutique clinic in Fort Kochi: warm cream walls, soft green foliage, matte terracotta accents, and elegant editorial layouts. Every visual detail is balanced to convey reassurance and professional credibility while maintaining breathing room and unhurried interactions.

**Key Characteristics:**
- Warm neutral base colors paired with soft sage and organic clay/terracotta accents.
- Classic display serif typography combined with a clean sans-serif for high readability.
- Pill-shaped and generous rounded corners that feel soft and inviting rather than clinical.
- Subtle, organic layout asymmetry and ambient shadows that suggest natural light.

## Colors

The color palette is derived from warm, natural elements to establish a reassuring and serene atmosphere.

### Primary
- **Sage Green** (#5B8250): Represents growth, calm, and soothing organic nature. Used for branding accents, highlights, and secondary elements.

### Secondary
- **Clay/Terracotta** (#A0512E): Represents human warmth, grounding, and earthiness. Used primarily for key call-to-actions (CTAs) and interactive highlights.

### Tertiary
- **Warm Gold** (#C68A2E): Representing hope and sunrise. Used sparingly for highlights and rating states.

### Neutral
- **Cream Base** (#FBF7F0): The main page background. Soft on the eyes, avoiding the clinical glare of pure white.
- **Ink Dark** (#1F2A24): The primary text color. A deep, very dark forest-green ink that reads softer than pure black.
- **Ink Muted** (#4A5550): Used for secondary body text and supporting copy.
- **Cream Raised** (#F5EFE4): Background color for cards and container layers.
- **WhatsApp Green** (rgba(37, 211, 102, 0.6)): The official brand color used specifically for the floating and sticky WhatsApp contact hooks.

### Named Rules
**The Clay Highlight Rule.** The clay accent color is reserved strictly for primary buttons and high-intent contact triggers. No more than one clay element should dominate any viewport.

**The No-Pure-White Rule.** Pure white (#FFFFFF) is never used as a page background; it may only appear on foreground content cards to create layered depth.

## Typography

**Display Font:** Fraunces (with fallback ui-serif, Georgia, serif)
**Body Font:** Inter (with fallback ui-sans-serif, system-ui, sans-serif)

The combination of a high-personality serif display font and a clean, modern sans-serif provides a literary, trustworthy editorial tone.

### Hierarchy
- **Display (Fraunces, Medium/500, -0.02em letter-spacing):** Used for main hero headers, section headings, and display numbers.
- **Headline/Title (Fraunces, Medium/500, -0.01em letter-spacing):** Used for sub-sections, card titles, and testimonials.
- **Body (Inter, Regular/400, 1.5 line-height):** Used for all paragraph copy, descriptions, and list content. Max line length is restricted to 65–75ch for comfortable reading.
- **Label (Inter, Medium/500, tracking-wide):** Used for navigation items, tags, tiny buttons, and metadata.

## Layout

The layout system is spacious and unhurried. 

- **Section Spacing:** Generous vertical padding (usually py-20 to py-32) gives sections room to breathe.
- **Scroll Padding:** Top scroll offset is locked to 5.5rem (90px) to prevent sticky navbars from cutting off content.
- **Asymmetric Accents:** Sections should include a single offset element (such as a slightly offset illustration, background orb, or asymmetrical card column) to feel organic and handcrafted.

## Elevation & Depth

Depth is established through soft, ambient layered containers rather than stark borders or heavy shadows.

### Shadow Vocabulary
- **Card Rest** (`box-shadow: 0 1px 2px rgba(31, 42, 36, 0.04), 0 8px 20px -12px rgba(31, 42, 36, 0.10)`): Soft rest state for content cards.
- **Card Hover** (`box-shadow: 0 4px 8px rgba(31, 42, 36, 0.06), 0 24px 48px -16px rgba(31, 42, 36, 0.14)`): Invites interaction with subtle lift.
- **CTA Rest** (`box-shadow: 0 1px 2px rgba(31, 42, 36, 0.08), 0 10px 24px -8px rgba(160, 81, 46, 0.38)`): Terracotta shadow that gives active buttons a soft glow.
- **CTA Hover** (`box-shadow: 0 2px 4px rgba(31, 42, 36, 0.10), 0 16px 32px -8px rgba(160, 81, 46, 0.48)`): Stronger glowing feedback when hovered.

### Named Rules
**The Ambient Ambient Rule.** Shadows must simulate soft, natural overhead lighting. Avoid dark, high-contrast, or colorful neon shadow glows (except for the warm terracotta glow on CTA buttons).

## Shapes

The form language is soft and organic.

- **Border Radius Scale:**
  - Cards: `rounded-2xl` (24px) or `rounded-3xl` (32px).
  - Small elements (inputs, badges): `rounded-lg` (8px) or `rounded-xl` (12px).
  - CTAs and buttons: `rounded-full` (9999px) for friendly, tactile pills.

## Components

### Buttons
- **Shape:** Pill-shaped (`rounded-full`)
- **Primary:** Clay background (`bg-clay-500`), cream text (`text-cream-base`), and active transform feedback (hover lifts `-translate-y-[1px]`, active scales `scale-[0.98]`).
- **Secondary:** Cream background (`bg-cream-base`), ink text (`text-ink-900`), and a thin sage border (`border-sage-300`).
- **Hover / Focus:** Focus ring is always Sage green (`ring-sage-500`) with a cream offset.

### Cards
- **Corner Style:** Large rounded corners (`rounded-2xl` / 24px).
- **Background:** Solid white (`bg-white`) resting on the cream background, using the `shadow-card-rest` shadow.
- **Hover:** Lifts up slightly (`-translate-y-1`), borders shift to soft sage (`border-sage-200`), and shadows change to `shadow-card-hover`.

## Do's and Don'ts

### Do:
- **Do** maintain at least 80px to 120px vertical padding between landing page sections.
- **Do** left-align displays and text blocks by default, especially on desktop views.
- **Do** use real photos of Malayali therapists to establish human trust.

### Don't:
- **Don't** use generic stock photography showing stethoscopes, sterile clinics, or corporate cartoon characters.
- **Don't** use sharp, non-rounded edges (e.g., 0px or 4px radius) for prominent content cards or buttons.
- **Don't** add intense, fast, or bouncy micro-animations. All transitions must be smooth and calm (using a standard duration of 180ms to 300ms).
