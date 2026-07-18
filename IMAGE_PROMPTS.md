# Kappiness — Image Prompt Library

> **Status:** Single source of truth for every AI-generation prompt used to produce or reference imagery for this project.
> **Companion to:** [DESIGN_BIBLE.md](DESIGN_BIBLE.md) §16 Photography Style · [ASSETS.md](ASSETS.md) source-type policy.
> **Rule:** Every prompt appends the same **`[+ STYLE]`** and **`[+ NEG]`** blocks below, so all 80+ images share one visual signature.

---

## Policy reminder — read before using these prompts

Per [ASSETS.md](ASSETS.md) source-type policy and [DESIGN_BIBLE.md](DESIGN_BIBLE.md) §16 / §24.6, AI-generated humans **may NOT ship as** "real Kappiness psychologists", "real client testimonials", or anything the visitor would read as a specific person the brand is vouching for. Google Ads Healthcare Policy and Indian consumer-protection law both apply here.

These prompts are legitimate for:
- **Placeholder / development builds** while real photography is scheduled
- **Mood boards, pitch decks, and stakeholder previews**
- **Reference briefs for the commissioned photographer** (paste the prompt to the DP so they match the look)
- **Ambient / decorative scenes with no identifiable face** (backgrounds, plants, coffee, workspace, home-office, still-life)

They are **not** legitimate for:
- Shipping as a named therapist portrait
- Shipping as a "verified client testimonial" avatar
- Any use that misrepresents a synthetic face as a real person tied to the service

When in doubt, the psychologists' and testimonials' prompt sections are marked with a **⚠ DEV / MOOD ONLY** header. Respect it.

---

## How to use this library

1. Pick the category and asset row you need (filenames align with [ASSETS.md](ASSETS.md)).
2. Copy the prompt text.
3. Append the full **`[+ STYLE]`** block (below).
4. Append the full **`[+ NEG]`** block (below).
5. For anything with a human, also append **`[+ MODEL]`**.
6. Add model-specific params (Midjourney `--ar 4:5 --v 6.1 --s 250 --style raw`, or the equivalent aspect flag for DALL-E 3 / Flux / Ideogram).
7. Generate 4–8 variants, cull to 1, run through a warm-color correction pass to snap to the palette exactly, then compress per format rules in [ASSETS.md](ASSETS.md).

An expanded ready-to-paste example is in **Appendix A** at the bottom.

---

## `[+ STYLE]` — the master style suffix (append to every prompt)

> Editorial premium healthcare photography aesthetic. Warm cream color palette anchored on cream base #FBF7F0 with muted sage green #5B8250 accents, warm terracotta clay #B96742 punctuation, deep warm charcoal #1F2A24. Soft natural morning window light coming from the left, Apple-style diffused lighting with gentle wraparound highlights and no harsh shadows. Scandinavian minimalist interior featuring warm teak wood tones, undyed natural linen textures, one live green plant, one terracotta ceramic detail. Shallow depth of field f/2.0, creamy background bokeh. Shot on an 85mm portrait lens on a full-frame body with Kodak Portra 400 film aesthetic — subtle organic film grain, low-to-medium contrast, warm 4500K white balance. Unhurried calm mood. Kerala India domestic modern setting. Professional wellness and healthcare branding — considered warmth, quiet luxury. Composition uses the rule of thirds with negative space on one side for headline overlay. Magazine editorial styling. Leica or Hasselblad lens character.

---

## `[+ NEG]` — the universal negative prompt (append to every prompt)

> No cool blue tones, no hospital or clinical setting, no white cyclorama background, no studio strobe, no HDR look, no oversaturation, no cartoon or CGI rendering, no 3D render look, no tilt-shift toy effect, no fisheye, no photo-booth filter, no bokeh balls in foreground, no lens flare, no watermarks, no text overlays, no visible brand logos, no futuristic tech, no branded laptops or phones, no religious iconography, no alcohol, no smoking, no dramatic sad expression, no forced posed smile, no white coat, no clipboard, no stethoscope, no beauty-filter skin smoothing, no cliche stock photography, no yoga sunrise silhouette, no head-in-hands sad-woman trope, no business handshake, no business suit, no fake tech UI on screens.

---

## `[+ MODEL]` — subject direction (append to every prompt with a human)

> Subject is South Indian Malayali with natural warm skin tone. Dressed in everyday cotton — kurta, cotton shirt, cotton saree, or relaxed western casual. Soft genuine expression, mid-conversation candid feel not posed, warm eye contact or a subtle thoughtful look off-camera. Natural skin texture, visible pores, honest character, no beauty smoothing; may have light freckles, age lines, or a small imperfection.

---

## Camera / lens / lighting reference

| Element | Default value | When to override |
|---|---|---|
| Body | Full-frame mirrorless (Leica Q3, Sony A7 IV) | Never |
| Lens | 85mm f/1.4 (portraits) · 50mm f/1.4 (context/lifestyle) · 35mm f/1.4 (interiors) | Override per prompt category |
| Aperture | f/2.0 (default) · f/1.8 (extra-shallow portraits) · f/4 (interiors) | Per prompt |
| ISO | 200–400 | Never above 800 |
| White balance | 4500K warm | Never |
| Film reference | Kodak Portra 400 | Or Fuji Pro 400H for slightly cooler mood |
| Light source | Soft north-facing window, morning, left of subject | Override for laptop/coffee close-ups only |

---

## Category rules (cheat sheet)

| Category | Aspect | Lens hint | Human? | Face policy |
|---|---|---|---|---|
| Hero | 4:5 or 3:2 | 85mm f/1.8 | Yes | Placeholder / brief only — real shoot ships |
| Psychologists | 4:5 | 85mm f/1.8 | Yes | ⚠ DEV / MOOD ONLY |
| Testimonials | 1:1 | 85mm f/2.0 | Yes | ⚠ DEV / MOOD ONLY |
| Lifestyle | 3:2 | 35mm f/2.8 | Optional (out-of-frame or from behind) | No identifiable faces |
| Background | 3:2 or 16:9 | 35mm f/4 | No | — |
| Plants | 4:5 or 1:1 | 50mm f/2.0 | No | — |
| Coffee | 1:1 or 3:4 | 50mm f/2.0 macro | No | Hands only, no face |
| Workspace | 3:2 | 35mm f/2.8 | Hands only | No face |
| Therapy Session | 3:2 | 50mm f/2.0 | Yes | Back-of-head, over-shoulder, or licensed shoot only |
| Home Office | 3:2 or 4:5 | 35mm f/2.8 | Optional (out-of-frame) | No identifiable faces |

---

## 1. Hero

Hero-slot imagery. Real shoot required for production. These prompts define the mood + composition brief for the shoot AND serve as high-quality placeholders during dev.

### #H-01 · `hero-therapist-primary.jpg`
**Aspect:** 4:5 (2400 × 3000)
**Prompt:**
> A warm editorial portrait of a South Indian Malayali woman therapist in her late 30s, sitting in a soft linen armchair in a bright home consultation room in Kerala, wearing a soft sage-green cotton kurta with subtle handwoven texture, her hands resting relaxed in her lap holding a small hardcover notebook, gaze slightly off-camera as if listening thoughtfully, warm morning window light spilling from the left onto her cheek, gentle rim light catching the edge of her hair, a small potted monstera plant softly out of focus in the background, one terracotta ceramic vase on a teak side table, negative space on the right of the frame for text overlay, subject occupying the left two-thirds using rule of thirds.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**
**Midjourney:** `--ar 4:5 --v 6.1 --s 250 --style raw`

### #H-02 · `hero-therapist-primary-mobile.jpg`
**Aspect:** 4:5 tighter crop (1200 × 1500)
**Prompt:**
> Tight editorial portrait crop of a South Indian Malayali woman therapist in her late 30s, head and upper shoulders, gently smiling with calm eyes, wearing a soft sage-green cotton kurta, warm morning window light from the left, softly blurred cream-colored home interior behind her, framing centered for mobile hero use, considered warmth, quiet dignity.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**
**Midjourney:** `--ar 4:5 --v 6.1 --s 200 --style raw`

### #H-03 · `hero-therapist-alt-01.jpg`
**Aspect:** 4:5 (2400 × 3000)
**Prompt:**
> A warm editorial portrait of a South Indian Malayali man therapist in his early 40s, seated at a warm teak desk in a home consulting corner, wearing a natural linen button-down shirt in cream with rolled sleeves, one hand thoughtfully at his chin, a small notebook and a ceramic cup of black filter coffee in front of him, morning window light streaming from the left, a hanging monstera leaf softly out of focus, right third of frame open for text overlay, subject relaxed and mid-thought.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**
**Midjourney:** `--ar 4:5 --v 6.1 --s 250 --style raw`

### #H-04 · `hero-therapist-alt-02.jpg`
**Aspect:** 4:5 (2400 × 3000)
**Prompt:**
> A warm editorial portrait of a South Indian Malayali woman therapist in her mid-40s, standing beside a large open window overlooking blurred greenery, wearing a handwoven cream cotton saree with a warm terracotta border, arms crossed loosely and softly, quiet confident smile, morning sunlight catching the linen curtain beside her, warm teak floorboards, a woven cane chair in soft focus behind, negative space on the left of frame.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**
**Midjourney:** `--ar 4:5 --v 6.1 --s 250 --style raw`

### #H-05 · `hero-anxiety-lander.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> A warm cinematic wide shot from behind and slightly to the side of a South Indian Malayali woman in her early 30s sitting curled on a soft cream linen sofa near a large sunlit window in a Kerala home, holding a warm ceramic mug in both hands, wearing a soft sage cotton kurta and cream cotton pants, her face partly turned toward the light so only her cheek and eyelash catch the sun, a small monstera plant beside her, warm teak floor, unhurried early-morning atmosphere, quiet resolution.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**
**Midjourney:** `--ar 3:2 --v 6.1 --s 250 --style raw`

### #H-06 · `hero-depression-lander.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> A warm cinematic scene of a South Indian Malayali man in his mid-30s sitting on a soft cream linen armchair by a window, wearing a soft charcoal cotton shirt, a warm woven throw over his legs, holding a hardcover journal open on his lap, gentle morning window light on his face and hands, a small terracotta lamp glowing softly on a teak side table, calm reflective mood — hopeful not sad, one hand relaxed on the armrest, gaze quietly toward the window, monstera leaf in soft foreground blur.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**
**Midjourney:** `--ar 3:2 --v 6.1 --s 250 --style raw`

### #H-07 · `hero-relationship-lander.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> A warm cinematic scene of a South Indian Malayali couple in their early 30s sitting side by side on a soft cream linen sofa, both facing an open laptop off-frame in the same direction, warm morning window light from the left, wearing everyday cotton — one in a cream kurta, one in a soft sage shirt, hands resting on each other's forearm in a small quiet gesture of solidarity, warm teak coffee table with a small potted plant and a ceramic cup of chai, considered togetherness, unhurried afternoon mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**
**Midjourney:** `--ar 3:2 --v 6.1 --s 250 --style raw`

### #H-08 · `hero-multilingual-hint.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> A warm editorial detail of a woman's hands (South Indian Malayali) resting on an open notebook where handwriting in both English and Malayalam script is faintly visible on the pages, warm morning window light spilling across the page, a small terracotta cup of black filter coffee beside the notebook, a soft green plant slightly out of focus, warm teak table surface, quiet studious mood, no face visible.
**[+ STYLE]** **[+ NEG]**
**Midjourney:** `--ar 3:2 --v 6.1 --s 200 --style raw`

---

## 2. Psychologists

**⚠ DEV / MOOD ONLY — do not ship as named therapists (see policy above).**

Six placeholder prompts for the six launch therapist roles. Delivered in three variants each in the real shoot (portrait / context / detail); the prompts below focus on the portrait variant which is the highest-stakes brief.

### #P-01 · `psych-dr-anjali-menon-portrait.jpg` (senior clinical, woman, 40s)
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Portrait of a South Indian Malayali woman clinical psychologist in her early 40s, warm confident presence, seated in a warm teak armchair in a bright cream home consulting room, wearing a handwoven cream cotton saree with a soft sage green border, minimal jewelry — small gold ear studs, a delicate thread on her wrist, hands folded gently in her lap, thoughtful open expression looking slightly off-camera, warm morning window light from the left, soft potted plant blurred behind, quiet dignity and safety in her face.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #P-02 · `psych-arjun-nair-portrait.jpg` (early-career, man, 30s)
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Portrait of a South Indian Malayali man psychologist in his early 30s, gentle open expression, seated on a soft cream linen sofa in a Kerala home consulting corner, wearing a soft sage-green cotton button-down shirt with sleeves rolled to the elbows, natural stubble, warm morning window light from the left catching his cheekbone, one hand resting on his knee, calm inviting eye contact, a warm teak side table with a small terracotta cup visible in soft focus.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #P-03 · `psych-dr-lakshmi-pillai-portrait.jpg` (senior, woman, late 40s)
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Portrait of a South Indian Malayali woman psychologist in her late 40s, warm maternal presence with lived-in wisdom in her eyes, seated in a woven cane armchair, wearing a soft cotton saree in warm cream with an understated terracotta border, small silver bindi, hair in a low bun with a few natural silver strands visible, hands relaxed on the armrests, morning light spilling from the left, quiet grounded expression, warm home library softly out of focus behind her.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #P-04 · `psych-neha-thomas-portrait.jpg` (relationships & couples, woman, 30s)
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Portrait of a South Indian Malayali woman psychologist in her mid-30s specializing in relationships, warm playful eyes, wearing a soft cream linen kurta with warm terracotta piping, hair loose to shoulders, seated on a soft cream linen sofa in a warm bright home consulting space, one leg tucked under her comfortably, small smile that is genuine and unposed, warm morning window light from the left, small potted fern beside her.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #P-05 · `psych-vishnu-krishnan-portrait.jpg` (mens' & stress, man, 40s)
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Portrait of a South Indian Malayali man psychologist in his early 40s, quiet steady presence, seated in a warm teak armchair, wearing a soft charcoal cotton shirt with the top button open and sleeves rolled, salt-and-pepper hair naturally combed, warm eye contact with subtle smile, a small notebook open beside him on the armrest, warm morning window light from the left, cream wall behind, one small hanging monstera leaf in soft focus.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #P-06 · `psych-dr-priya-varghese-portrait.jpg` (child & family, woman, 30s)
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Portrait of a South Indian Malayali woman psychologist in her mid-30s specializing in family and adolescent care, warm approachable smile, wearing a soft sage cotton kurta over cream cotton pants, seated cross-legged on a warm woven floor rug beside a low teak table with children's picture books faintly visible, hair pulled back loosely, warm morning window light from the left, quiet joy and safety in her expression, small terracotta pot with a green plant beside her.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

---

## 3. Testimonials

**⚠ DEV / MOOD ONLY — do not ship as real client avatars (see policy above).** Use stylized illustrations for testimonial avatars if consented real photos aren't available (see [ASSETS.md](ASSETS.md) §4).

### #T-01 · `test-avatar-priya-k.jpg`
**Aspect:** 1:1 (400 × 400)
**Prompt:**
> Warm intimate square portrait of a South Indian Malayali woman in her late 20s, natural everyday appearance, wearing a soft cream cotton top, quiet genuine smile with warm eye contact, hair loose and slightly imperfect, warm morning window light from the left, softly blurred cream home background, subject centered.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #T-02 · `test-avatar-rahul-m.jpg`
**Aspect:** 1:1 (400 × 400)
**Prompt:**
> Warm intimate square portrait of a South Indian Malayali man in his early 30s, everyday cotton shirt in sage green, small natural smile, warm eye contact, light stubble, morning window light from the left, softly blurred cream home background.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #T-03 · `test-avatar-anjali-s.jpg`
**Aspect:** 1:1 (400 × 400)
**Prompt:**
> Warm intimate square portrait of a South Indian Malayali woman in her mid-30s, wearing a soft cotton saree in warm cream, gentle contemplative smile, hair in a low bun, warm morning window light from the left, softly blurred warm teak interior behind.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #T-04 · `test-avatar-vinay-r.jpg`
**Aspect:** 1:1 (400 × 400)
**Prompt:**
> Warm intimate square portrait of a South Indian Malayali man in his mid-40s, salt-and-pepper hair, wearing a warm cream linen shirt, quiet honest expression, small kind smile, warm morning window light from the left, softly blurred sunlit home background.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #T-05 · `test-avatar-meera-p.jpg`
**Aspect:** 1:1 (400 × 400)
**Prompt:**
> Warm intimate square portrait of a South Indian Malayali woman in her late 40s, warm dignified smile, small silver bindi, wearing a warm cream cotton kurta, hair loose with natural silver strands, morning window light from the left, softly blurred warm cream interior behind.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #T-06 · `test-avatar-arjun-t.jpg`
**Aspect:** 1:1 (400 × 400)
**Prompt:**
> Warm intimate square portrait of a South Indian Malayali man in his early 20s, wearing a soft charcoal cotton t-shirt, quiet thoughtful smile, warm eye contact, tousled hair, warm morning window light from the left, softly blurred sage-tinted home background.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #T-07 · `test-video-thumb-priya-k.jpg`
**Aspect:** 9:16 (1080 × 1920)
**Prompt:**
> Warm vertical video poster frame of a South Indian Malayali woman in her late 20s in a soft cream linen shirt, seated in a bright Kerala home corner, gentle smile mid-word as if in conversation, hands relaxed in her lap, morning window light from the left, warm teak wood softly out of focus behind, composition allows headroom and a subtle play-button overlay area in the lower center.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #T-08 · `test-story-hero-priya-k.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm cinematic wide portrait of a South Indian Malayali woman in her late 20s standing beside a large sunlit window in a Kerala home, one hand gently on the window frame, warm cream cotton shirt, hair loose, calm forward-looking expression, warm morning light backlighting her hair and side, soft monstera leaves in foreground bokeh, negative space on the right of frame for a pull-quote overlay.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

---

## 4. Lifestyle

Ambient, mood-forward, warm Kerala domestic scenes. No identifiable faces.

### #L-01 · `lifestyle-window-morning-light.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> A warm minimalist interior scene of a large arched window in a Kerala home with unbleached linen curtains softly gathered on one side, warm morning sunlight streaming in and painting a soft rectangle of light on a warm teak floorboard, one small terracotta pot with a monstera plant beneath the window, no people, quiet unhurried mood, atmospheric warmth.
**[+ STYLE]** **[+ NEG]**

### #L-02 · `lifestyle-open-window-plant.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> A warm interior lifestyle scene of an open Kerala home window with a light coconut palm frond softly visible outside, a small potted snake plant on the wooden windowsill catching the morning light, cream linen curtain lightly moved by breeze, warm teak wood window frame, quiet meditative mood, no people.
**[+ STYLE]** **[+ NEG]**

### #L-03 · `lifestyle-reading-nook-kerala.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> A warm editorial lifestyle scene of a reading nook in a Kerala home — a woven cane armchair with a warm cream linen cushion, a soft handwoven throw draped over the armrest, a hardcover book open on the cushion, a small terracotta side table with a ceramic cup of tea and a warm brass lamp glowing, monstera plant softly out of focus, morning window light from the left, no people.
**[+ STYLE]** **[+ NEG]**

### #L-04 · `lifestyle-linen-curtain-breeze.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Close editorial lifestyle scene of a natural cream linen curtain lightly moved by a warm morning breeze, backlit by soft golden sunlight, casting a gentle rippling shadow onto a warm teak wall behind, quiet cinematic mood, no people.
**[+ STYLE]** **[+ NEG]**

### #L-05 · `lifestyle-hands-holding-tea.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial detail scene of a South Indian Malayali woman's hands (only hands visible, no face) cradling a warm terracotta ceramic mug of masala chai, small wisps of steam rising, sitting on a warm woven cream throw over her lap, warm morning window light from the left, soft cream linen shirt cuffs visible, unhurried Sunday morning mood.
**[+ STYLE]** **[+ NEG]**

### #L-06 · `lifestyle-notebook-pen-close.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial detail of an open handwritten notebook on a warm teak table, a wooden fountain pen resting across the page, faint English handwriting visible but not sharp, a soft terracotta cup of black filter coffee beside the notebook, morning window light from the left, small green plant softly out of focus, quiet reflective mood, no people.
**[+ STYLE]** **[+ NEG]**

### #L-07 · `lifestyle-backwaters-morning-mist.jpg`
**Aspect:** 16:9 (2400 × 1350)
**Prompt:**
> Serene wide landscape of Kerala backwaters in soft early morning warm mist, a small wooden boat gently reflected on still water, warm golden sunlight catching coconut palm silhouettes on the far bank, low medium contrast, editorial travel-magazine quality, subtle warm haze, no people, unhurried atmosphere.
**[+ STYLE]** **[+ NEG]**

### #L-08 · `lifestyle-hand-on-heart-quiet.jpg`
**Aspect:** 1:1 (1600 × 1600)
**Prompt:**
> Warm editorial close portrait of a South Indian Malayali woman's hand (only hand and lower shoulder visible, no face) resting gently over her own heart, wearing a soft cream cotton kurta, warm morning window light from the left, quiet grounded gesture, negative space above for text.
**[+ STYLE]** **[+ NEG]**

### #L-09 · `lifestyle-warm-lamp-corner.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial interior of a quiet corner in a Kerala home with a small warm brass table lamp glowing softly, a stack of hardcover books beneath it, a small terracotta vase with a single dried flower stem, warm teak side table, cream wall behind catching the warm lamp glow, no people, evening warmth mood.
**[+ STYLE]** **[+ NEG]**

### #L-10 · `lifestyle-blanket-sofa-detail.jpg`
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Warm editorial detail of a soft cream handwoven wool throw draped loosely across the arm of a natural linen sofa, warm morning window light from the left picking out the texture of the weave, one edge of a hardcover book peeking from under a cushion, warm teak floor visible below, no people, quiet Sunday morning mood.
**[+ STYLE]** **[+ NEG]**

### #L-11 · `lifestyle-fort-kochi-street-detail.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial detail of a Fort Kochi street corner in warm morning light, textured cream lime-washed wall with a hint of terracotta trim, a small potted fern on a low sill, warm teak weathered door slightly ajar, no people, quiet neighborhood atmosphere.
**[+ STYLE]** **[+ NEG]**

---

## 5. Background

Ambient background photography for use behind sections, in island fills, and in floating card compositions. Faces prohibited.

### #B-01 · `bg-warm-cream-wall-window-shadow.jpg`
**Aspect:** 16:9 (2400 × 1350)
**Prompt:**
> Simple warm cream lime-washed wall in a Kerala home, softly diffused rectangular window-light shadow falling across it from the left, subtle organic texture in the paint, low contrast, editorial minimalism, warm 4500K, atmospheric emptiness.
**[+ STYLE]** **[+ NEG]**

### #B-02 · `bg-linen-curtain-diffused.jpg`
**Aspect:** 16:9 (2400 × 1350)
**Prompt:**
> Full-frame close texture of natural cream linen curtain backlit by soft warm morning sunlight, gentle folds catching light and shadow, subtle warm haze, no people, no objects, calm editorial mood.
**[+ STYLE]** **[+ NEG]**

### #B-03 · `bg-warm-teak-tabletop.jpg`
**Aspect:** 16:9 (2400 × 1350)
**Prompt:**
> Overhead detail of a warm teak wood tabletop with subtle natural grain and one small round of soft window light on the surface, no objects, warm minimal negative space for card overlays, editorial styling.
**[+ STYLE]** **[+ NEG]**

### #B-04 · `bg-soft-linen-fabric-texture.jpg`
**Aspect:** 16:9 (2400 × 1350)
**Prompt:**
> Warm full-frame texture of undyed natural cream linen fabric with visible weave, soft warm morning window light raking across from the left, gentle organic folds, no objects, no people, atmospheric warmth.
**[+ STYLE]** **[+ NEG]**

### #B-05 · `bg-monstera-leaves-soft-focus.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial soft-focus close of a cluster of monstera leaves in a Kerala home interior, warm morning window light from the left, negative space in the top-right for text overlay, gentle bokeh, low contrast, quiet mood.
**[+ STYLE]** **[+ NEG]**

### #B-06 · `bg-terracotta-tiles-shadow.jpg`
**Aspect:** 16:9 (2400 × 1350)
**Prompt:**
> Overhead detail of warm terracotta clay floor tiles in a Kerala courtyard, soft dappled morning shadow from a coconut palm falling across the tiles, no objects, no people, atmospheric warmth.
**[+ STYLE]** **[+ NEG]**

### #B-07 · `bg-cream-arch-doorway.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Wide editorial interior scene of a soft cream lime-washed arched doorway in a Kerala home, warm teak floor beneath, warm morning sunlight pouring through from the far side, atmospheric depth, no people, negative space centered.
**[+ STYLE]** **[+ NEG]**

### #B-08 · `bg-fabric-cushion-still.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Overhead editorial still of two soft linen cushions in warm cream and muted sage placed on a warm teak wood floor, gentle morning window light from the left, minimal composition, no people, quiet mood, negative space right.
**[+ STYLE]** **[+ NEG]**

---

## 6. Plants

Warm indoor botanicals — Kerala-appropriate species. For decorative PNG-with-alpha use; prompts describe subject on a clean cream background so background removal is simple.

### #PL-01 · `deco-plant-monstera-large.png`
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> A single large healthy monstera deliciosa plant in a warm terracotta clay pot, isolated on a plain soft cream #FBF7F0 background, warm morning window light from the left, natural warm shadow falling gently to the right, leaves showing natural texture and one or two small imperfections, editorial botanical styling, no people, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-02 · `deco-plant-monstera-leaf-single.png`
**Aspect:** 1:1 (800 × 800)
**Prompt:**
> A single monstera deliciosa leaf on a soft cream #FBF7F0 background, warm morning window light from the left, natural chlorophyll green with subtle warm undertone, small natural imperfections visible, editorial botanical styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-03 · `deco-plant-snake-plant.png`
**Aspect:** 3:4 (1200 × 1600)
**Prompt:**
> A single healthy snake plant (sansevieria) in a warm terracotta clay pot, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, natural warm shadow falling gently to the right, editorial botanical styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-04 · `deco-plant-palm-fronds-corner.png`
**Aspect:** 1:1 (1600 × 1600)
**Prompt:**
> Two or three overlapping coconut palm fronds arranged as a soft corner decorative element, isolated on a plain soft cream #FBF7F0 background, warm morning light from the left, gentle natural shadow, tropical Kerala botanical mood, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-05 · `deco-plant-fern-small.png`
**Aspect:** 2:3 (800 × 1200)
**Prompt:**
> A small healthy Boston fern in a small warm terracotta pot, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, natural warm shadow to the right, editorial botanical styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-06 · `deco-plant-hanging-vine.png`
**Aspect:** 1:2 (800 × 1600)
**Prompt:**
> A single hanging pothos vine in a small warm terracotta hanging pot, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, vine trailing gracefully downward, editorial botanical styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-07 · `deco-plant-terracotta-potted.png`
**Aspect:** 3:4 (1200 × 1600)
**Prompt:**
> A small mixed-leaf houseplant (rubber plant or fiddle-leaf-fig sapling) in a warm terracotta clay pot with a saucer, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, natural warm shadow to the right, editorial botanical styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-08 · `deco-plant-tulsi-brass-pot.png`
**Aspect:** 1:1 (1200 × 1200)
**Prompt:**
> A small healthy tulsi (holy basil) plant in a warm aged brass pot, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, cultural Kerala home detail, editorial botanical styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-09 · `deco-plant-eucalyptus-sprig.png`
**Aspect:** 2:3 (800 × 1200)
**Prompt:**
> A single eucalyptus sprig lying diagonally on a soft cream #FBF7F0 background, warm morning window light from the left, natural muted sage-green leaves with silvery undertone, editorial botanical still styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #PL-10 · `deco-plant-jasmine-vine.png`
**Aspect:** 2:1 (1600 × 800)
**Prompt:**
> A horizontal branch of Kerala jasmine (mullapoo) vine with small white flowers and green leaves, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, subtle warm shadow beneath, editorial botanical styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

---

## 7. Coffee

Warm drink still-life. Hands allowed (out-of-face). Chai, filter coffee, and warm ceramic cups — the vocabulary of a Kerala morning.

### #C-01 · `deco-coffee-ceramic-cup-steam.png`
**Aspect:** 1:1 (1200 × 1200)
**Prompt:**
> A single warm terracotta ceramic cup filled with masala chai, small wisps of steam rising, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, natural warm shadow to the right, editorial food still styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #C-02 · `deco-coffee-hands-holding-mug.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial detail of two South Indian Malayali hands (no face visible) cradling a warm cream ceramic mug of masala chai on a warm teak table, small wisps of steam rising, soft morning window light from the left, cream linen shirt cuffs visible, quiet unhurried morning mood.
**[+ STYLE]** **[+ NEG]**

### #C-03 · `deco-coffee-filter-davara-tumbler.png`
**Aspect:** 3:4 (1200 × 1600)
**Prompt:**
> Traditional South Indian filter coffee davara-tumbler set in warm brushed stainless steel, small quantity of dark filter coffee visible in the tumbler, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, cultural Kerala breakfast detail, editorial styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #C-04 · `deco-coffee-chai-glass-morning.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial still-life of a small clear glass cup filled with warm masala chai, sitting on a warm teak wood tray with a small terracotta bowl of tea leaves beside it, warm morning window light from the left, softly out of focus green plant in the background, no people, unhurried Kerala morning mood.
**[+ STYLE]** **[+ NEG]**

### #C-05 · `deco-coffee-cup-saucer-topdown.png`
**Aspect:** 1:1 (1200 × 1200)
**Prompt:**
> Top-down flatlay of a warm cream ceramic cup and saucer holding a small quantity of black filter coffee, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, subtle warm shadow, editorial food still styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

### #C-06 · `deco-coffee-french-press-detail.png`
**Aspect:** 3:4 (1200 × 1600)
**Prompt:**
> A small classic French press with fresh dark coffee half-brewed, isolated on a soft cream #FBF7F0 background, warm morning window light from the left, natural warm shadow to the right, editorial food styling, ready for background removal.
**[+ STYLE]** **[+ NEG]**

---

## 8. Workspace

Warm desk / working scenes. Hands allowed but no face. Anchors "professional but not corporate" — teak desks, notebooks, warm lamps.

### #W-01 · `workspace-teak-desk-morning.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Wide editorial interior scene of a warm teak wood writing desk beside a large sunlit window in a Kerala home, an open hardcover notebook and a wooden fountain pen on the surface, a warm brass table lamp switched off but glowing in reflected morning light, a small terracotta pot with a monstera softly out of focus in the corner, warm morning light streaming from the left, no people, unhurried studious mood.
**[+ STYLE]** **[+ NEG]**

### #W-02 · `workspace-notebook-open-detail.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial overhead detail of an open handwritten notebook on a warm teak table, small ink handwriting faintly visible, a wooden fountain pen resting across the page, a small terracotta cup of black filter coffee beside it, a linen napkin folded loosely, warm morning window light from the left, no people.
**[+ STYLE]** **[+ NEG]**

### #W-03 · `workspace-hands-writing.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial close scene of a pair of South Indian Malayali hands (no face) writing in a hardcover notebook with a wooden fountain pen at a warm teak desk, soft cream linen shirt cuffs visible, warm morning window light from the left, a small terracotta cup of tea in soft foreground blur, quiet reflective mood.
**[+ STYLE]** **[+ NEG]**

### #W-04 · `workspace-books-stacked.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial still of a small stack of three hardcover books in muted cream, warm terracotta, and sage bindings on a warm teak desk, a small ceramic cup of tea beside them, a monstera leaf softly out of focus, warm morning window light from the left, no people.
**[+ STYLE]** **[+ NEG]**

### #W-05 · `workspace-desk-plant-lamp.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial interior of a corner of a warm teak desk in a Kerala home — a small potted snake plant, a warm brass gooseneck lamp turned on with soft warm bulb glow, a small folded pair of tortoise-shell reading glasses, a linen napkin, warm morning window light from the left, no people, considered warm workspace.
**[+ STYLE]** **[+ NEG]**

### #W-06 · `workspace-cane-chair-desk.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Wide editorial interior scene of a warm teak desk with a woven cane chair pulled slightly out, a warm cream linen throw draped over the chair back, an open notebook and a small terracotta cup on the desk, warm morning window light from the left, no people, quiet inviting workspace.
**[+ STYLE]** **[+ NEG]**

### #W-07 · `workspace-morning-desk-flatlay.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial overhead flatlay of a warm teak desk surface — an open hardcover notebook with faint English handwriting, a wooden fountain pen, a small terracotta cup of black filter coffee, a folded pair of reading glasses, a small sprig of eucalyptus, warm morning window light from the left, no people, magazine editorial styling.
**[+ STYLE]** **[+ NEG]**

### #W-08 · `workspace-quiet-morning-window.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Wide editorial interior of a warm workspace corner beside a large Kerala home window with linen curtain — teak desk, cane chair, small potted plant, warm brass lamp, sunlit floor, no people, unhurried early-morning atmosphere.
**[+ STYLE]** **[+ NEG]**

---

## 9. Therapy Session

Sessions in the online-counselling flow. Faces avoided by staging (back-of-head, over-shoulder, hands-only) OR require a licensed shoot. Never AI-generated face-forward "session" images that ship to production.

### #TS-01 · `session-therapist-listening-01.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial over-the-shoulder wide of a South Indian Malayali therapist woman (only her hair and cream cotton kurta shoulder visible from behind) listening warmly to an open laptop on a warm teak desk, the laptop screen showing a soft-blurred generic video-call layout with no visible faces or brand UI, warm morning window light from the left, a small notebook and terracotta cup of tea beside her, quiet attentive mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-02 · `session-therapist-listening-02.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial side profile at low angle of a South Indian Malayali therapist woman in a soft sage kurta seated in a woven cane armchair, chin resting lightly on one hand, calm listening expression, an open notebook on her lap, warm morning window light from the left, softly blurred cream Kerala home interior behind, quiet grounded mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-03 · `session-client-laptop-quiet-room.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial wide from behind of a South Indian Malayali woman in her late 20s wearing a soft cream cotton shirt, seated on a soft linen sofa in a bright Kerala home, an open laptop on a warm teak coffee table in front of her, laptop screen shows soft-blurred generic video-call layout with no faces or brand UI, one small terracotta cup of tea beside the laptop, warm morning window light from the left, only back of head and shoulders visible.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-04 · `session-client-mobile-late-evening.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial detail of a South Indian Malayali man's hands (no face) gently holding a generic phone on a soft warm cream throw at a low warm teak coffee table, the phone screen shows a soft-blurred generic video-call layout with no visible faces or brand UI, a warm brass lamp glowing warmly beside him, evening domestic warmth mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-05 · `session-client-notebook-reflecting.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial wide of a South Indian Malayali woman in her early 30s (only back-of-head and shoulder visible from behind) sitting cross-legged on a warm cream linen sofa with a hardcover notebook open on her lap, wooden fountain pen in hand, warm morning window light from the left, small monstera plant beside her, quiet reflective mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-06 · `session-couple-therapy-laptop.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial wide from behind of a South Indian Malayali couple in their early 30s seated side by side on a soft cream linen sofa in a bright Kerala home, an open laptop on the warm teak coffee table in front of them showing a soft-blurred generic video-call layout with no visible faces or brand UI, hands loosely intertwined, warm morning window light from the left, only backs of heads and shoulders visible.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-07 · `session-family-therapy-corner.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial wide of a Kerala family gathered around a low warm teak table in a bright home, mother, father, and one adolescent seated cross-legged on a warm woven rug, all seen from behind so no faces are visible, an open laptop on the table showing soft-blurred generic video-call layout with no visible faces or brand UI, small terracotta cups of tea, warm morning window light from the left, quiet inclusive mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-08 · `session-therapist-writing-notes.jpg`
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Warm editorial detail of a South Indian Malayali therapist's hands (no face) writing in an open hardcover notebook with a wooden fountain pen, soft cream cotton kurta sleeves visible, warm teak desk beneath, an out-of-focus laptop nearby with no visible screen content, warm morning window light from the left, thoughtful careful mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-09 · `session-detail-hands-holding-tea.jpg`
**Aspect:** 1:1 (1600 × 1600)
**Prompt:**
> Warm editorial detail of a South Indian Malayali woman's hands (no face) cradling a warm terracotta cup of masala chai during a therapy session — a hardcover notebook and a wooden fountain pen beside her hands, warm morning window light from the left, cream cotton kurta cuffs visible, quiet reflective mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

### #TS-10 · `session-detail-warm-lamp-notebook.jpg`
**Aspect:** 1:1 (1600 × 1600)
**Prompt:**
> Warm editorial still-life of a warm brass table lamp glowing softly over an open handwritten notebook on a warm teak desk, a wooden fountain pen resting on the page, a small terracotta cup of black filter coffee beside, evening domestic warmth mood, no people.
**[+ STYLE]** **[+ NEG]**

### #TS-11 · `session-split-screen-video-call.jpg`
**Aspect:** 16:10 (2400 × 1500)
**Prompt:**
> Warm editorial wide interior scene of a Kerala home living space in soft morning light with a warm teak coffee table and a laptop open toward the viewer showing a generic split-screen video-call composition — two abstract soft blurred cream-colored placeholder tiles, no visible faces, no visible brand UI, no visible text, warm minimal room around it, no people in the room.
**[+ STYLE]** **[+ NEG]**

### #TS-12 · `session-mobile-cozy-blanket.jpg`
**Aspect:** 3:4 (1200 × 1600)
**Prompt:**
> Warm editorial vertical scene of a South Indian Malayali woman's hands (no face visible) holding a generic phone while wrapped in a soft warm cream handwoven throw on a cane armchair, the phone screen shows a soft-blurred generic video-call layout with no visible faces or brand UI, warm morning window light from the left, quiet safe mood.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

---

## 10. Home Office

Warm at-home working / consulting environments. Consulting rooms, cozy corners, remote-work setups — all in the Kerala domestic-modern vocabulary.

### #HO-01 · `home-office-therapist-corner.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Wide editorial interior scene of a warm home consulting corner in Kerala — a woven cane armchair with a warm cream linen cushion facing a warm teak side table with a small potted monstera and a warm brass lamp, a hardcover notebook open on the table, warm morning window light from the left through a natural linen curtain, no people, quiet inviting professional atmosphere.
**[+ STYLE]** **[+ NEG]**

### #HO-02 · `home-office-desk-with-plant.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Wide editorial interior scene of a warm teak home-office desk beside a large sunlit window in a Kerala home, an open laptop on the desk with no visible screen content, a small terracotta pot with a snake plant beside it, a warm brass lamp, a woven cane chair pulled up to the desk, warm morning window light from the left, no people.
**[+ STYLE]** **[+ NEG]**

### #HO-03 · `home-office-window-reading-nook.jpg`
**Aspect:** 4:5 (1600 × 2000)
**Prompt:**
> Warm editorial vertical interior scene of a Kerala home reading nook — a soft cream linen armchair beside a large arched window with a soft linen curtain, a small warm teak side table with a stack of hardcover books and a warm brass lamp, morning window light spilling in from the left, monstera softly out of focus, no people.
**[+ STYLE]** **[+ NEG]**

### #HO-04 · `home-office-shelf-detail.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial detail of a warm teak bookshelf in a Kerala home office — several hardcover books in muted cream, sage, and terracotta bindings, one small potted trailing pothos vine, a small terracotta ceramic vase, a folded pair of reading glasses, warm morning window light from the left, no people.
**[+ STYLE]** **[+ NEG]**

### #HO-05 · `home-office-couch-laptop-relaxed.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Wide editorial scene of a warm Kerala living room corner with a soft cream linen sofa, a warm cream handwoven throw, an open laptop on a warm teak coffee table with no visible screen content, a small terracotta cup of tea, a small potted fern beside the coffee table, warm morning window light from the left, no people, quiet at-home working mood.
**[+ STYLE]** **[+ NEG]**

### #HO-06 · `home-office-morning-routine-detail.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial detail overhead of a warm teak coffee table with an open notebook, a wooden fountain pen, a small ceramic cup of masala chai, a folded pair of tortoise-shell reading glasses, a small sprig of eucalyptus, warm morning window light from the left, no people, magazine editorial styling.
**[+ STYLE]** **[+ NEG]**

### #HO-07 · `home-office-arched-doorway-view.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Wide editorial interior scene looking through a soft cream lime-washed arched doorway into a warm Kerala home consulting corner — cane armchair, warm teak side table, small potted plant, warm morning window light spilling from the room beyond, no people, atmospheric depth.
**[+ STYLE]** **[+ NEG]**

### #HO-08 · `home-office-hand-detail-writing.jpg`
**Aspect:** 3:2 (2400 × 1600)
**Prompt:**
> Warm editorial close of a pair of South Indian Malayali hands (no face) writing in an open hardcover notebook with a wooden fountain pen at a warm teak home-office desk, soft cream cotton kurta sleeves visible, a small terracotta cup of tea in soft foreground blur, warm morning window light from the left.
**[+ MODEL]** **[+ STYLE]** **[+ NEG]**

---

## Appendix A — One fully-compiled prompt (paste example)

Compiled version of **`#H-01 · hero-therapist-primary.jpg`**, ready to paste into Midjourney / DALL-E 3 / Flux / Ideogram:

> A warm editorial portrait of a South Indian Malayali woman therapist in her late 30s, sitting in a soft linen armchair in a bright home consultation room in Kerala, wearing a soft sage-green cotton kurta with subtle handwoven texture, her hands resting relaxed in her lap holding a small hardcover notebook, gaze slightly off-camera as if listening thoughtfully, warm morning window light spilling from the left onto her cheek, gentle rim light catching the edge of her hair, a small potted monstera plant softly out of focus in the background, one terracotta ceramic vase on a teak side table, negative space on the right of the frame for text overlay, subject occupying the left two-thirds using rule of thirds. Subject is South Indian Malayali with natural warm skin tone. Dressed in everyday cotton — kurta, cotton shirt, cotton saree, or relaxed western casual. Soft genuine expression, mid-conversation candid feel not posed, warm eye contact or a subtle thoughtful look off-camera. Natural skin texture, visible pores, honest character, no beauty smoothing; may have light freckles, age lines, or a small imperfection. Editorial premium healthcare photography aesthetic. Warm cream color palette anchored on cream base #FBF7F0 with muted sage green #5B8250 accents, warm terracotta clay #B96742 punctuation, deep warm charcoal #1F2A24. Soft natural morning window light coming from the left, Apple-style diffused lighting with gentle wraparound highlights and no harsh shadows. Scandinavian minimalist interior featuring warm teak wood tones, undyed natural linen textures, one live green plant, one terracotta ceramic detail. Shallow depth of field f/2.0, creamy background bokeh. Shot on an 85mm portrait lens on a full-frame body with Kodak Portra 400 film aesthetic — subtle organic film grain, low-to-medium contrast, warm 4500K white balance. Unhurried calm mood. Kerala India domestic modern setting. Professional wellness and healthcare branding — considered warmth, quiet luxury. Composition uses the rule of thirds with negative space on one side for headline overlay. Magazine editorial styling. Leica or Hasselblad lens character. --no cool blue tones, hospital, clinical setting, white cyclorama, studio strobe, HDR, oversaturation, cartoon, CGI, 3D render, tilt-shift, fisheye, photo-booth filter, bokeh balls in foreground, lens flare, watermarks, text, logos, futuristic tech, branded laptop, branded phone, religious iconography, alcohol, smoking, sad expression, forced smile, white coat, clipboard, stethoscope, beauty-filter smoothing, stock photography feel, yoga sunrise silhouette, head-in-hands trope, handshake, business suit, fake tech UI --ar 4:5 --v 6.1 --s 250 --style raw

---

## Appendix B — Model-specific formatting

| Generator | Aspect flag / setting | Style flag | Notes |
|---|---|---|---|
| **Midjourney v6.1** | `--ar 4:5` / `--ar 3:2` / `--ar 16:9` | `--style raw --s 250` | Use `--style raw` for editorial realism; drop it for softer, painterly output. Move NEG list after `--no`. |
| **DALL-E 3 (via ChatGPT / API)** | `size: "1024x1792"` (portrait) / `"1792x1024"` (landscape) | `style: "natural"` | Prepend "Do not stylize, keep photorealistic editorial photography." Include NEG inline as "Avoid: …". |
| **Flux 1.1 Pro** | `aspect_ratio: "4:5"` etc. | `output_format: "jpg"` | Handles long prompts well; keep entire compiled block in `prompt` field. Use `guidance_scale: 3.5–4.5`. |
| **Ideogram v2** | Aspect selector in UI | `Style: Realistic` | Great for text-safe imagery; still include NEG inline. |
| **Recraft v3** | Aspect selector in UI | `Style: Realistic Image / Editorial Photography` | Ships very close to the "warm cream palette" if palette hex codes are inline. |

---

## Appendix C — Consistency QA checklist

Before accepting a generated asset:

1. Does it read as morning-window-light-from-the-left (§16.2)?
2. Is the palette recognizably warm cream + sage + terracotta (§5)?
3. Skin texture natural, no beauty-filter smoothing (§16.2)?
4. Is depth of field shallow but not cartoonishly blurry?
5. Is the mood unhurried and calm (not "sad", not "forced smile")?
6. Are there any accidentally-generated brand logos, text, or UI to remove?
7. Does it match at least one other approved asset visually (so the whole library holds together)?
8. If human: does it pass the "would we ship this as a real Kappiness person?" test — and if it can't ship as such, is it clearly categorized as **⚠ DEV / MOOD ONLY**?
9. Would a color grade in Lightroom pull it exactly onto the palette without losing detail?
10. Under 80 KB above-fold / 150 KB below-fold after AVIF/WebP compression?

Fail any check → re-generate. Never ship "close enough" imagery — the whole design system rests on this coherence.

---

## Appendix D — Change log

- **v1.0** — Initial Image Prompt Library.

*This is the single, comprehensive prompt inventory. Every image commissioned, generated, or referenced traces back to a prompt here. If a scene isn't a prompt in this document, it doesn't exist in the project.*
