# Project Structure — Kappiness Google Ads Landing

Reference for how the codebase is organized. Every folder has a single, clear responsibility so we can scale sections, keyword variants, and campaigns without collisions.

```
kappiness-google-ads-landing/
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── components.json                # shadcn/ui config
├── .env.example
├── .gitignore
├── README.md
├── STRUCTURE.md                   # this file
│
├── public/                        # static assets served from /
│   ├── images/
│   │   ├── hero/                  # hero banners, hero portraits
│   │   ├── psychologists/         # therapist headshots
│   │   ├── services/
│   │   │   ├── anxiety/
│   │   │   ├── depression/
│   │   │   ├── relationship/
│   │   │   ├── stress/
│   │   │   ├── family/
│   │   │   └── couple/
│   │   ├── testimonials/          # client photos / avatars
│   │   ├── trust-badges/          # ISO, verified, associations
│   │   ├── logos/                 # brand + partner logos
│   │   ├── backgrounds/           # section BGs, gradients, textures
│   │   ├── og/                    # per-route Open Graph 1200x630
│   │   ├── team/
│   │   └── how-it-works/          # step illustrations
│   ├── icons/
│   │   ├── favicon/               # favicon.ico, apple-touch-icon, 32/16
│   │   ├── social/                # social share glyphs
│   │   ├── ui/                    # generic UI icon SVGs
│   │   ├── services/              # per-service icon SVGs
│   │   └── trust/                 # trust-badge SVGs
│   ├── videos/                    # hero/testimonial mp4/webm
│   ├── fonts/                     # self-hosted woff2
│   ├── lottie/                    # Lottie JSON animations
│   ├── robots.txt
│   └── manifest.json
│
└── src/
    ├── app/                       # Next.js App Router
    │   ├── layout.tsx             # root layout
    │   ├── page.tsx               # /  — primary landing page
    │   ├── globals.css            # Tailwind v4 entry
    │   ├── loading.tsx
    │   ├── error.tsx
    │   ├── not-found.tsx
    │   ├── sitemap.ts             # dynamic sitemap
    │   ├── robots.ts              # dynamic robots
    │   │
    │   ├── (marketing)/           # route group — keyword landers
    │   │   ├── layout.tsx
    │   │   ├── online-psychologist-kerala/page.tsx
    │   │   ├── online-counselling-kerala/page.tsx
    │   │   ├── anxiety-counselling-kerala/page.tsx
    │   │   ├── depression-counselling-kerala/page.tsx
    │   │   └── relationship-counselling-kerala/page.tsx
    │   │
    │   ├── thank-you/page.tsx     # post-conversion (noindex)
    │   ├── privacy-policy/page.tsx
    │   ├── terms-of-service/page.tsx
    │   │
    │   └── api/                   # server routes
    │       ├── lead/route.ts      # lead-form submit
    │       ├── whatsapp/route.ts  # WhatsApp click tracking
    │       └── conversion/route.ts# server-side conversion pings
    │
    ├── components/
    │   ├── sections/              # page-level composed sections
    │   │   ├── Hero/
    │   │   ├── TrustBar/          # "As seen on / trusted by"
    │   │   ├── Services/
    │   │   ├── HowItWorks/
    │   │   ├── Psychologists/
    │   │   ├── Testimonials/
    │   │   ├── Pricing/
    │   │   ├── FAQ/
    │   │   ├── FinalCTA/
    │   │   ├── BookingForm/
    │   │   ├── StickyMobileCTA/   # sticky call/WhatsApp bar
    │   │   ├── WhyKappiness/
    │   │   ├── Comparison/        # vs traditional therapy
    │   │   └── Guarantee/
    │   │
    │   ├── ui/                    # shadcn primitives (button, card, dialog…)
    │   │
    │   ├── forms/
    │   │   ├── LeadForm/
    │   │   ├── BookingForm/
    │   │   ├── ContactForm/
    │   │   └── fields/            # reusable form fields
    │   │
    │   ├── layout/
    │   │   ├── Header/
    │   │   ├── Footer/
    │   │   ├── Container/
    │   │   └── MaxWidth/
    │   │
    │   ├── shared/                # cross-section building blocks
    │   │   ├── SectionHeading/
    │   │   ├── GradientOrb/
    │   │   ├── TrustBadge/
    │   │   ├── RatingStars/
    │   │   ├── AvatarGroup/
    │   │   ├── CTAButton/
    │   │   ├── WhatsAppButton/
    │   │   └── CallButton/
    │   │
    │   ├── animations/            # motion component wrappers
    │   │   ├── FadeIn/
    │   │   ├── SlideIn/
    │   │   ├── ScaleIn/
    │   │   ├── StaggerContainer/
    │   │   ├── ParallaxWrapper/
    │   │   ├── MotionSection/
    │   │   ├── AnimatedCounter/
    │   │   └── TypewriterText/
    │   │
    │   ├── icons/
    │   │   ├── index.ts           # Lucide re-exports
    │   │   └── custom/            # brand-specific SVG icons
    │   │
    │   ├── seo/
    │   │   ├── JsonLd/            # renders schema payloads
    │   │   ├── Meta/
    │   │   └── OpenGraph/
    │   │
    │   └── analytics/
    │       ├── GoogleAds/         # Google Ads / gtag conversion
    │       ├── GoogleAnalytics/   # GA4
    │       ├── GoogleTagManager/  # GTM container
    │       ├── MetaPixel/         # Meta / FB pixel
    │       └── ConversionTracker/ # unified event dispatcher
    │
    ├── lib/                       # framework-agnostic utilities
    │   ├── utils.ts               # cn() helper
    │   ├── constants.ts
    │   ├── validators.ts          # zod schemas
    │   ├── analytics.ts           # trackEvent, trackConversion
    │   ├── seo.ts                 # metadata builders
    │   ├── whatsapp.ts            # WA link/message builders
    │   ├── fetcher.ts
    │   └── formatters.ts
    │
    ├── hooks/                     # reusable React hooks
    │   ├── useScrollDirection.ts
    │   ├── useInView.ts
    │   ├── useMediaQuery.ts
    │   ├── useLocalStorage.ts
    │   ├── useConversionTracking.ts
    │   ├── useIsMounted.ts
    │   ├── useReducedMotion.ts
    │   └── useIntersectionObserver.ts
    │
    ├── types/                     # global TS types
    │   ├── index.ts
    │   ├── forms.ts
    │   ├── services.ts
    │   ├── testimonials.ts
    │   ├── psychologist.ts
    │   ├── faq.ts
    │   ├── pricing.ts
    │   ├── seo.ts
    │   └── analytics.ts
    │
    ├── data/                      # static typed content
    │   ├── services.ts
    │   ├── psychologists.ts
    │   ├── testimonials.ts
    │   ├── faqs.ts
    │   ├── pricing.ts
    │   ├── trust-badges.ts
    │   ├── how-it-works.ts
    │   ├── comparison.ts
    │   ├── guarantees.ts
    │   └── stats.ts
    │
    ├── config/                    # runtime configuration
    │   ├── site.ts                # name, url, description
    │   ├── navigation.ts
    │   ├── analytics.ts           # IDs (from env)
    │   ├── conversions.ts         # conversion labels
    │   ├── cta.ts                 # copy variants for A/B
    │   └── contact.ts             # phone, WA, email
    │
    ├── styles/
    │   ├── animations.css
    │   ├── tokens.css
    │   ├── fluid-type.css
    │   ├── gradients.css
    │   └── keyframes.css
    │
    ├── seo/                       # SEO source of truth
    │   ├── metadata/              # per-route Next Metadata objects
    │   ├── schema/                # schema.org JSON-LD builders
    │   │   ├── organization.ts
    │   │   ├── local-business.ts
    │   │   ├── medical-business.ts
    │   │   ├── service.ts
    │   │   ├── faq.ts
    │   │   ├── breadcrumb.ts
    │   │   ├── review.ts
    │   │   ├── website.ts
    │   │   ├── person.ts
    │   │   └── aggregate-rating.ts
    │   ├── keywords/              # keyword banks per topic
    │   │   ├── kerala.ts
    │   │   ├── anxiety.ts
    │   │   ├── depression.ts
    │   │   ├── relationship.ts
    │   │   ├── online-counselling.ts
    │   │   ├── stress.ts
    │   │   ├── family.ts
    │   │   ├── couple.ts
    │   │   ├── general.ts
    │   │   └── long-tail.ts
    │   └── sitemaps/              # URL lists composed into sitemap.ts
    │
    └── animations/                # framer-motion source of truth
        ├── variants/              # fade, slide, scale, stagger…
        ├── transitions/           # spring, ease, timing tokens
        └── presets/               # composed named animations
```

## Path Aliases

Configured in `tsconfig.json`:

| Alias | Target |
|---|---|
| `@/*`            | `src/*` |
| `@/components/*` | `src/components/*` |
| `@/lib/*`        | `src/lib/*` |
| `@/hooks/*`      | `src/hooks/*` |
| `@/types/*`      | `src/types/*` |
| `@/data/*`       | `src/data/*` |
| `@/config/*`     | `src/config/*` |
| `@/styles/*`     | `src/styles/*` |
| `@/seo/*`        | `src/seo/*` |
| `@/animations/*` | `src/animations/*` |

## Conventions

- **One component per folder** (`Hero/Hero.tsx` + `Hero/index.ts` barrel). Makes each section a drop-in unit and keeps imports short.
- **Section = composition.** Sections in `components/sections/` compose primitives from `ui/`, `shared/`, `forms/`, `animations/`, and data from `data/`.
- **No hard-coded content in sections.** All copy, testimonials, FAQs, pricing come from `data/` — swappable per campaign.
- **SEO stays in `seo/`.** Route pages import metadata + JSON-LD from `seo/metadata/` and `seo/schema/`; nothing else generates them.
- **Analytics is centralized.** Components call `lib/analytics.ts` — never hit `gtag`/`fbq` directly.
- **Keyword landers** live in `(marketing)/` route group so they share layout and get independent, keyword-scoped metadata.
