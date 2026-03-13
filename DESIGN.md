# Design Language
## Farm-fresh Mangoes — Visual & Interaction System

**Version:** 1.0  
**Date:** March 2025

---

## Table of Contents

1. [Design Philosophy](#1-design-philosophy)
2. [Typography](#2-typography)
3. [Colour System](#3-colour-system)
4. [Spacing & Layout](#4-spacing--layout)
5. [Components](#5-components)
6. [Animation & Motion](#6-animation--motion)
7. [Imagery & Visual Language](#7-imagery--visual-language)
8. [Iconography](#8-iconography)
9. [Section-by-Section Design Notes](#9-section-by-section-design-notes)
10. [Responsive Behaviour](#10-responsive-behaviour)
11. [Dark Mode](#11-dark-mode)

---

## 1. Design Philosophy

### The Aesthetic

**Premium rural minimalism.** The design sits at the intersection of an artisanal food brand and a modern Bangalore tech-forward consumer — it needs to feel trustworthy to both a 28-year-old Reddit user and their parents who also buy mangoes.

Think: Aesop meets Bangalore farmers market. Not rustic and folksy. Not cold and corporate. Something in between — *earned simplicity*.

### Three Design Principles

**1. Restraint earns trust.**  
Every element on the page must justify its existence. No decorative flourishes that don't carry meaning. White space is not emptiness — it's confidence. A farm that lets its product speak doesn't need to shout.

**2. Warmth is the conversion tool.**  
The amber and golden tones in the palette are not accent colours — they are the emotional core. They should evoke ripe fruit, morning sunlight, and the smell of a mango grove. Used sparingly, they create warmth without kitsch.

**3. Motion should feel like nature, not software.**  
Animations reference organic systems: the slow sway of a heavy branch, the gradual reveal of fruit through leaves. Nothing bounces. Nothing spins. Everything eases in and out with the unhurried confidence of something that grew at its own pace.

---

## 2. Typography

### Typeface

**Geist Variable** — the sole typeface across the entire site.

Geist is Vercel's open-source variable font. It is clean, highly legible at small sizes, and carries a quiet sophistication. The variable weight axis (100–900) allows expressive hierarchy without loading multiple font files.

```css
font-family: "Geist Variable", system-ui, sans-serif;
```

### Weight Usage

| Weight | Token | Usage |
|---|---|---|
| 300 | `font-light` | Hero headline, large display text, body copy |
| 400 | `font-normal` | Body text, descriptions, secondary content |
| 500 | `font-medium` | Section headings, labels, prices, button text |
| 600 | `font-semibold` | Critical callouts only (CTA buttons, order total) |

> Never use 700 (bold) or above. It is too heavy for this aesthetic. The typographic hierarchy is built through size and spacing, not weight contrast.

### Type Scale

| Role | Size | Weight | Letter-spacing | Line-height |
|---|---|---|---|---|
| Hero headline | `clamp(36px, 8vw, 56px)` | 300 | `-0.03em` | 1.1 |
| Section headline | `28–32px` | 400 | `-0.025em` | 1.2 |
| Sub-headline | `20–22px` | 400 | `-0.02em` | 1.3 |
| Body copy | `15–16px` | 300–400 | `0` | 1.75 |
| Label / eyebrow | `11px` | 500 | `0.12em` | 1.4 |
| Price display | `18–24px` | 500 | `-0.02em` | 1.2 |
| Caption / hint | `12px` | 400 | `0.02em` | 1.5 |
| Button | `14px` | 500 | `-0.01em` | 1 |

### Eyebrow Text Treatment

Section eyebrows (small labels above headings) are always:
- `11px`, `font-medium`, `letter-spacing: 0.12em`
- `text-transform: uppercase`
- Green-soft colour (`#4a8c28`)
- Never bold, never large

```
OUR FARM
Three generations of mango farming, done the slow way.
```

---

## 3. Colour System

### Palette

#### Primary — Forest Green

The structural colour of the brand. Used for the hero, the order section background, and all primary interactive elements.

| Token | Hex | Usage |
|---|---|---|
| `green-deep` | `#1a3a0a` | Hero background, order section background, primary CTA background |
| `green-mid` | `#2d5a16` | Hover states, secondary green elements |
| `green-soft` | `#4a8c28` | Eyebrow text, variety dot (Alphonso), progress bar fill |
| `green-pale` | `#eaf3de` | Badge backgrounds, subtle tints on cream sections |

#### Accent — Harvest Amber

Used sparingly. The warmth of the palette. Should never overwhelm — its power comes from restraint.

| Token | Hex | Usage |
|---|---|---|
| `amber-warm` | `#d4820a` | Hover accents, secondary highlights |
| `amber-light` | `#f5c842` | Primary CTA button background, slider thumb, live value labels, orbs in hero |

#### Neutral — Cream & Warm Grey

The resting state of the site. Not pure white — slightly warm to feel organic, not sterile.

| Token | Hex | Usage |
|---|---|---|
| `cream` | `#faf7f0` | Page background, section backgrounds |
| `white` | `#ffffff` | Card surfaces, form fields |
| `text-dark` | `#1c1c1c` | Primary body text |
| `text-mid` | `#4a4a4a` | Secondary text, descriptions |
| `text-soft` | `#8a8a8a` | Hints, captions, placeholder text |
| `text-faint` | `#b8b8b8` | Disabled states, minor labels |

#### Semantic

| Token | Hex | Usage |
|---|---|---|
| `Rumani dot` | `#c8d840` | Variety colour identifier for Rumani |
| `Totapuri dot` | `#e8a820` | Variety colour identifier for Totapuri |
| `Alphonso dot` | `#f5c842` | Variety colour identifier for Alphonso |

### Colour Usage Rules

- Green backgrounds (`green-deep`, `green-mid`) use white or amber text only — never cream or grey on dark green
- Amber (`amber-light`) is used as a background exclusively on the primary CTA button and the slider thumb — nowhere else
- The cream background is the default resting state — sections alternate between `cream` and `white` to create rhythm without borders
- The order section is the only dark section on the page — it signals a mode shift from reading to doing
- Progress bars: green fill when > 40% remaining, amber when 20–40%, red when < 20%

---

## 4. Spacing & Layout

### Grid

- Max content width: `1100px`
- Side padding (mobile): `1.25rem` (20px)
- Side padding (desktop): `2rem` (32px)
- Section vertical padding: `3.5rem` top/bottom on desktop, `2.5rem` on mobile

### Spacing Scale

Based on a `4px` base unit:

| Token | Value | Usage |
|---|---|---|
| `space-1` | `4px` | Micro gaps (between icon and label) |
| `space-2` | `8px` | Chip gap, tight internal padding |
| `space-3` | `12px` | Standard gap in flex rows |
| `space-4` | `16px` | Card internal padding (tight) |
| `space-5` | `20px` | Standard element gap |
| `space-6` | `24px` | Card internal padding (comfortable) |
| `space-8` | `32px` | Section internal gap |
| `space-12` | `48px` | Between major elements in a section |
| `space-16` | `64px` | Section padding on desktop |

### Border Radius

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | `6px` | Small badges, chips, table cells |
| `radius-md` | `10px` | Form inputs, small cards |
| `radius-lg` | `16px` | Main cards, panels |
| `radius-xl` | `20px` | Builder card, large glass panels |
| `radius-pill` | `9999px` | Navbar, buttons, all pill shapes |

### Elevation

No box shadows. Depth is communicated through:
- Background colour contrast (white card on cream background)
- Border: `0.5px solid rgba(0,0,0,0.07)` for cards on light backgrounds
- Border: `0.5px solid rgba(255,255,255,0.12)` for glass panels on dark backgrounds
- Layering and z-index for the sticky navbar

---

## 5. Components

### Navbar — Glassmorphism Pill

```
┌──────────────────────────────────────┐
│  Farm-fresh Mangoes   Farm  Varieties  Order   [Pre-book now] │
└──────────────────────────────────────┘
```

- Shape: `border-radius: 9999px` (pill)
- Background: `rgba(250, 247, 240, 0.55)`
- Blur: `backdrop-filter: blur(18px)`
- Border: `0.5px solid rgba(255, 255, 255, 0.7)`
- Position: `sticky`, `top: 16px`, `margin: 0 20px`
- The frosted glass should show the green hero bleed through slightly on arrival
- CTA button: `background: green-deep`, `color: cream`, `border-radius: 9999px`, `padding: 7px 16px`
- On scroll past 80px: `background` opacity increases from `0.55` to `0.88` via Framer Motion `useTransform`

### Buttons

**Primary CTA** — amber, pill-shaped:
```
background: #f5c842
color: #1a3a0a
border-radius: 9999px
padding: 13px 28px
font: 14px / 500
```

**Ghost CTA** — for use on dark/green backgrounds only:
```
background: rgba(255, 255, 255, 0.12)
color: rgba(255, 255, 255, 0.85)
border: 0.5px solid rgba(255, 255, 255, 0.25)
border-radius: 9999px
backdrop-filter: blur(8px)
```

**Dark primary** — for use on cream/white backgrounds:
```
background: #1a3a0a
color: #f5f0e8
border-radius: 9999px
padding: 13px 28px
```

**Reserve button** (in order section):
- Full width
- Disabled state: `opacity: 0.4`, `cursor: not-allowed`
- Enable transition: opacity animates from 0.4 → 1 with `transition: opacity 0.3s ease`

### Trust Chips

Small pill-shaped labels below the hero CTA row:

```
background: rgba(255, 255, 255, 0.08)
border: 0.5px solid rgba(255, 255, 255, 0.18)
border-radius: 9999px
padding: 5px 12px
font: 11px / 500 / letter-spacing: 0.04em
color: rgba(255, 255, 255, 0.6)
```

Content: `Organically grown · Naturally ripened · Limited seasonal harvest · No middlemen`

### Variety Row

```
┌────────────────────────────────────────────────┐
│  ● Alphonso                          ₹200/kg   │
│    The king. Creamy, aromatic.       ~150 kg   │
└────────────────────────────────────────────────┘
```

- Full-width list item, `padding: 1.25rem`
- Left: 10px coloured dot + variety name (15px/500) + tasting note (12px/text-soft)
- Right: price (14px/500/green-deep) + availability (11px/text-soft)
- Hover: `background: #f8f6f0`, transition `0.15s`
- Rows separated by `1px` divider in `rgba(0,0,0,0.05)` between them

### Inventory Progress Bar

```
Alphonso                           93 kg remaining
[████████████████████░░░░░░░] 62%
```

- Track height: `6px`, `border-radius: 3px`, `background: rgba(0,0,0,0.07)` on light / `rgba(255,255,255,0.1)` on dark
- Fill: `#639922` normally → `#d4820a` when < 30% → `#e24b4a` when < 10%
- Fill width animates from 0 → actual percentage on mount (`framer-motion` layout animation)
- Numbers update in realtime via Supabase subscription

### Slider (Order Builder)

Custom-styled `<input type="range">`:

- Track: `height: 4px`, `background: rgba(255,255,255,0.12)`, `border-radius: 2px`
- Thumb: `width: 18px`, `height: 18px`, `border-radius: 50%`, `background: #f5c842`, `border: 2px solid #1a3a0a`, `box-shadow: 0 0 0 3px rgba(245,200,66,0.25)`
- The live kg label (amber colour) next to the variety name spring-animates on value change using `useSpring`

### Order Summary Card

Dark glass panel inside the order section:

```
background: rgba(255, 255, 255, 0.05)
border: 0.5px solid rgba(255, 255, 255, 0.1)
border-radius: 14px
padding: 1.25rem
backdrop-filter: blur(10px)
```

Line items: `13px / text-soft`, right-aligned prices.  
Total row: `16px / 500 / white`, larger, separated by hairline divider.

### Form Fields

```
border: 0.5px solid rgba(0, 0, 0, 0.12)
border-radius: 10px
padding: 11px 14px
font: 14px Geist / text-dark
background: #ffffff
```

Focus state:
```
border-color: #4a8c28
outline: none
box-shadow: 0 0 0 3px rgba(74, 140, 40, 0.12)
```

Error state:
```
border-color: #e24b4a
box-shadow: 0 0 0 3px rgba(226, 75, 74, 0.1)
```

---

## 6. Animation & Motion

### Principles

- **Duration:** 0.35–0.6s for page-level transitions. 0.15–0.25s for micro-interactions. Never longer than 0.7s.
- **Easing:** `[0.25, 0.1, 0.25, 1]` (custom ease-out) for entrances. `[0.4, 0, 1, 0.6]` for exits. Never `ease-in-out` — it feels mechanical.
- **No bounce.** Spring physics (via Framer Motion) are only used on number values (price, weight counters). Everything else uses a clean ease curve.
- **Respect `prefers-reduced-motion`.** All animations except the inventory bars wrap in `@media (prefers-reduced-motion: no-preference)` or use Framer Motion's `useReducedMotion()`.

### Scroll Animations

Every section's content fades up on scroll entry:

```typescript
initial: { opacity: 0, y: 24 }
animate: { opacity: 1, y: 0 }
transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
viewport: { once: true, margin: "-80px" }
```

Staggered list items (VarietyList):
```typescript
parent container: staggerChildren: 0.1
each child: same fade-up variant
```

### Navbar Scroll Effect

`useScroll` + `useTransform` (Framer Motion):
- `scrollY: 0 → 80` maps to `background opacity: 0.4 → 0.88`
- Smooth, continuous, not snapped

### Order Builder — Value Animations

When a slider changes:
- The kg label next to the variety name updates via `useSpring` with `{ stiffness: 120, damping: 20 }`
- The total price in the summary updates with the same spring
- The reserve button fades from disabled to enabled in `0.3s`

### Confirmation Page

- Large checkmark SVG draws itself using Framer Motion `pathLength` animation: `0 → 1` over `0.6s`
- Order summary fades up `0.3s` after checkmark completes (`delay: 0.7`)

### Hero Orbs

Soft, slow CSS animation. Not Framer Motion — purely CSS `@keyframes` for performance:

```css
@keyframes drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%       { transform: translate(12px, -8px) scale(1.04); }
}

.orb {
  animation: drift 8s ease-in-out infinite;
}
.orb-2 {
  animation: drift 11s ease-in-out infinite reverse;
}
```

---

## 7. Imagery & Visual Language

### Photography Direction

Farm photography is the single most important design element on this site. No amount of good CSS replaces a genuine photo of a mango on the tree at dawn.

**Required shots (for launch):**

| Shot | Usage | Notes |
|---|---|---|
| Hero image or hero BG | Hero section | Trees in background, warm morning light, mangoes hanging |
| Close-up: Alphonso | Variety section | Against a neutral surface, natural light |
| Close-up: Rumani | Variety section | The apple shape must be visible |
| Close-up: Totapuri | Variety section | Show the distinctive elongated shape |
| Farm wide shot | Farm Story section | Establishes scale and authenticity |
| Hands holding mangoes | Trust/story | Human element, warmth |

**Photography style:**
- Natural light only. No studio lighting.
- Warm colour temperature. If adjusting in post, pull slightly warm — never cool.
- Shallow depth of field for close-ups (fruit sharp, background soft)
- No overhead flat-lay shots — they feel commercial, not farm-fresh
- Authentic > polished. A slightly imperfect mango on the tree is more trustworthy than a perfect studio shot.

### SVG Placeholder Mangoes

Until real photos are available, the hero uses SVG mango illustrations built from simple ellipses. These are intentionally rough — they should be replaced with real photography at the earliest opportunity.

The SVG mangoes use:
- `#f5c842` (amber-light) as the primary mango body fill
- `#e8a820` as the shadow/depth fill
- `#4a8c28` for the stem/leaf
- Drop shadow: `filter: drop-shadow(0 8px 24px rgba(0,0,0,0.25))`

### Open Graph Image

The OG image (1200×630) should be:
- Dark green background (matching hero)
- Farm name in Geist light
- A single hero mango photo or mango illustration
- Tagline: *"Farm-fresh mangoes, direct to Bangalore"*
- This image is what Reddit and WhatsApp users see before clicking — it is a conversion asset

---

## 8. Iconography

Use **Lucide React** exclusively. Do not mix icon sets.

Icons used:
- `Check` — confirmation screen checkmark (overridden with Framer Motion draw animation)
- `ChevronDown` — dropdown arrows
- `MapPin` — delivery area field
- `Phone` — WhatsApp field hint
- `Leaf` — organic badge
- `ArrowRight` — CTA arrow hint

Icon sizing: `16px` inline with text, `20px` standalone, `24px` feature icons.

Icon colour always matches the text context — never a different colour from surrounding text unless indicating a specific state (green for success, amber for warning).

---

## 9. Section-by-Section Design Notes

### Hero

The hero is the most important screen. 80% of users who bounce will do so here.

- Full viewport height. The fold should show the headline, sub-headline, CTA, and trust chips — nothing else.
- Background: deep green gradient, not a flat colour. The gradient moves from `#1a3a0a` (top-left) to `#4a8c28` (bottom-right) at ~160deg.
- The two amber orbs sit in the top-right quadrant and bottom-left edge. They are `blur(60px)`, `opacity: 0.22` — felt more than seen.
- Mango illustrations or photos occupy the right ~40% of the screen on desktop. On mobile they sit behind the text with reduced opacity (`0.3`) as a background texture.
- The headline uses `clamp()` to scale gracefully: `clamp(32px, 7vw, 52px)`
- Below the hero, a subtle downward scroll indicator (animated dot bouncing in an arrow shape) disappears after first scroll event.

### Farm Story

A moment of stillness after the hero's energy.

- Cream background. No images required if photography isn't ready — the stats grid carries the section.
- Copy must be first-person and authentic. No marketing speak. It should sound like the farmer wrote it.
- Stats grid (`33 trees · 13 years · ~3T`): separated by `1px rgba(0,0,0,0.06)` dividers, never a full border box around it.

### Varieties

Clean and factual. Trust is built by specificity here, not aesthetics.

- The tasting note under each variety is crucial. It tells the customer *what to do* with each mango (eat fresh, juice, gift).
- Variety colour dots: small (`10px`), used consistently as the variety's visual identifier across the entire site (also on the order builder sliders and summary lines).

### Inventory Bars

These live between the Varieties section and the Order Builder — positioned deliberately to create urgency right before the purchase decision.

- Rumani's bar will naturally be lower than Alphonso and Totapuri (only 65kg available). This is genuine scarcity. Let the visual communicate it.
- Do not fake inventory. The numbers come from the database. Trust depends on this being real.

### Order Builder

The tonal shift to dark green marks this as the action zone. The user has been reading; now they are doing.

- The section should feel immersive — like stepping into the farm's packing shed after walking through the orchard.
- Fixed boxes are presented first because most users will pick one. The "Build your own" is clearly available but secondary.
- The order summary and form are on the same scroll — no new page, no modal, no friction.

### Footer

Minimal. Farm name, tagline, season year. No links maze, no newsletter, no social icons (this is a pre-booking page, not a brand hub). One line: a WhatsApp contact link for customers who have questions.

---

## 10. Responsive Behaviour

### Breakpoints

```css
/* Mobile-first — these are min-width breakpoints */
sm:  640px   /* Large phones / small tablets */
md:  768px   /* Tablets */
lg:  1024px  /* Small laptops */
xl:  1280px  /* Desktop */
```

### Layout Changes

| Element | Mobile | Desktop |
|---|---|---|
| Navbar links | Hidden (logo + CTA only) | Visible (3 links + CTA) |
| Hero layout | Single column, text over image | Text left, mango right |
| Hero font size | `clamp(32px, 8vw, 42px)` | `clamp(40px, 5vw, 56px)` |
| Farm Story | Single column | 60/40 text/photo split |
| Variety list | Full width rows | Contained, max-width 680px centered |
| Order builder | Full width, stacked | Max-width 560px centered |
| Stats grid | 3 columns (numbers compress) | 3 columns, more spacious |

### Touch Interactions

- Sliders are sized for thumb interaction: `thumb: 22px` on mobile (vs 18px on desktop)
- Minimum tap targets: `44px` height on all interactive elements
- No hover states that are the only way to access content

---

## 11. Dark Mode

The site does **not** implement a dark mode toggle.

The dark section (Order Builder) is a deliberate tonal shift within the light-mode page — not a system dark mode. Matching `prefers-color-scheme: dark` would require a fully separate dark palette and significantly more design work for minimal benefit in v1.

The cream/white background palette is intentional for the food context — it reads clean, fresh, and appetising. Dark mode food sites require significant colour calibration to not look unappetising.

This decision should be revisited if repeat customer retention becomes a design priority in v2.

---

*End of Design Language — Farm-fresh Mangoes v1.0*