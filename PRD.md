# Product Requirements Document
## Farm-fresh Mangoes — Mango Pre-Booking Website

**Version:** 1.0  
**Date:** March 2025  
**Type:** Direct-to-Consumer Agricultural Platform  
**Status:** Pre-build / Planning

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [Business Context](#2-business-context)
3. [Technical Stack](#3-technical-stack)
4. [Architecture](#4-architecture)
5. [Database Schema](#5-database-schema)
6. [Pricing Logic](#6-pricing-logic)
7. [Page Structure & User Flow](#7-page-structure--user-flow)
8. [Component Specifications](#8-component-specifications)
9. [API Routes](#9-api-routes)
10. [Frontend Implementation](#10-frontend-implementation)
11. [Backend Implementation](#11-backend-implementation)
12. [Validation Rules](#12-validation-rules)
13. [Environment & Config](#13-environment--config)
14. [Deployment](#14-deployment)
15. [Non-Goals (v1)](#15-non-goals-v1)

---

## 1. Product Overview

The farm is a family-owned mango farm located a few hours outside Bangalore. Traditionally the farm sold harvests wholesale to apartment societies and individuals through word of mouth at depressed prices, and every year a portion of the harvest went to waste due to lack of demand.

This website enables the farm to sell **directly to consumers in Bangalore**, cutting out middlemen and capturing retail margins.

The site is not a full ecommerce platform. It is a **high-conversion storytelling landing page** paired with a **structured pre-booking system** — replacing chaotic WhatsApp and Reddit DM overload with an organised order database.

> **Core insight:** This is a trust-building machine first, an order form second. Visitors coming from Reddit or WhatsApp groups must believe in the farm before they give their phone number. The site does emotional work before transactional work.

### Goals

1. Convert social media visitors into confirmed pre-orders
2. Store all orders in a structured database (replace DM chaos)
3. Capture customer name, WhatsApp number, and delivery area
4. Show live inventory bars that create honest, real scarcity
5. Communicate farm authenticity, organic growing, and freshness
6. Build brand equity for repeat seasonal sales

### Key Marketing Tagline

> *"Harvested in the morning, delivered fresh to Bangalore."*

### Value Propositions

- Family-owned farm, 13-year-old trees in productive phase
- Organically grown, no pesticides, no medicines
- Naturally ripened — zero carbide
- Direct from farm, no cold storage
- Harvested the same day as delivery
- Three distinct mango varieties

---

## 2. Business Context

### Farm Inventory (Pilot Season)

| Variety | Trees | Est. Yield/Tree | Pilot Inventory |
|---|---|---|---|
| Alphonso | 14 | 60–120 kg | ~150 kg |
| Totapuri | 12 | 100–200 kg | ~150 kg |
| Rumani (Apple Mango) | 7 | 70–130 kg | ~65 kg |

**Total pilot inventory:** ~365 kg across three varieties.

### Sales Model

Customers do **not** pay at the time of ordering. They reserve a quantity. When the harvest begins, the farmer contacts each customer on WhatsApp to confirm the order and arrange payment + delivery. This eliminates payment infrastructure complexity and refund risk in v1.

### Order Status Lifecycle

```
reserved → confirmed → dispatched → delivered
```

### Marketing Channels

- Reddit (r/bangalore and similar subreddits)
- WhatsApp groups and apartment community groups
- Word of mouth

---

## 3. Technical Stack

All packages are pinned to their latest stable versions as of March 2025.

### Frontend

| Package | Version | Purpose |
|---|---|---|
| `next` | `16.1.6` | React framework, App Router, SSR/SSG |
| `react` | `19.1.0` | UI library |
| `react-dom` | `19.1.0` | DOM rendering |
| `tailwindcss` | `4.2.1` | Utility-first CSS framework |
| `@tailwindcss/vite` | `4.2.1` | Tailwind v4 Vite plugin (replaces PostCSS config) |
| `framer-motion` | `12.36.0` | Fluid animations and scroll-driven effects |
| `react-hook-form` | `7.71.2` | Performant form state management |
| `zod` | `4.3.6` | Schema validation (shared frontend + backend) |
| `@hookform/resolvers` | latest | Zod adapter for React Hook Form |
| `geist` | latest | Geist font family (variable font, Vercel) |
| `lucide-react` | latest | Icon library |

### Backend / Infrastructure

| Package | Version | Purpose |
|---|---|---|
| `@supabase/supabase-js` | `2.99.1` | Supabase client for DB + realtime |
| `@supabase/ssr` | latest | SSR-safe Supabase client helpers for Next.js |

### Hosting

| Service | Purpose |
|---|---|
| **Vercel** | Frontend hosting, edge CDN, serverless API routes |
| **Supabase** | PostgreSQL database, REST API, realtime subscriptions, dashboard |

### Why This Stack

- **Next.js 16 App Router** — server components reduce bundle size, layout-level data fetching, built-in image optimisation for farm photography
- **Tailwind v4** — no more `tailwind.config.js`, configuration lives in CSS via `@theme`, dramatically faster builds with Vite
- **Framer Motion 12** — `useScroll`, `useSpring`, `AnimatePresence` for the premium scroll-driven storytelling feel
- **Supabase** — zero backend infrastructure, Postgres dashboard lets the farmer view/manage orders without any code, free tier is more than sufficient for this scale
- **No payment provider in v1** — eliminates PCI compliance, refund complexity, and onboarding friction

---

## 4. Architecture

### Repository Structure

```
farmfresh-mangoes/
├── app/
│   ├── layout.tsx                   # Root layout — font loading, metadata, navbar
│   ├── page.tsx                     # Main landing page (single scroll)
│   ├── order/
│   │   └── page.tsx                 # Standalone order builder (deep-linkable)
│   ├── confirm/
│   │   └── page.tsx                 # Post-order confirmation screen
│   └── api/
│       ├── orders/
│       │   └── route.ts             # POST /api/orders
│       └── inventory/
│           └── route.ts             # GET /api/inventory
│
├── components/
│   ├── layout/
│   │   └── Navbar.tsx               # Pill glassmorphism navbar
│   ├── sections/
│   │   ├── Hero.tsx                 # Full-bleed hero with mango visuals
│   │   ├── FarmStory.tsx            # Storytelling section
│   │   ├── VarietyList.tsx          # Three variety cards
│   │   ├── InventoryBars.tsx        # Live scarcity progress bars
│   │   └── HowItWorks.tsx           # 3-step process explainer
│   ├── order/
│   │   ├── OrderBuilder.tsx         # Box selector + custom slider builder
│   │   ├── BoxCard.tsx              # Fixed box option card
│   │   ├── SliderRow.tsx            # Per-variety kg slider
│   │   ├── OrderSummary.tsx         # Live price + weight summary
│   │   └── OrderForm.tsx            # Name / WhatsApp / area fields
│   └── ui/
│       ├── AnimatedNumber.tsx       # Spring-animated number counter
│       ├── ProgressBar.tsx          # Inventory bar component
│       └── Badge.tsx                # Pill badge component
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts                # Browser-side Supabase client
│   │   └── server.ts                # Server-side Supabase client (SSR)
│   ├── pricing.ts                   # Pricing calculation logic
│   ├── validation.ts                # Zod schemas (shared)
│   └── constants.ts                 # Variety names, areas, config
│
├── hooks/
│   ├── useInventory.ts              # Realtime inventory subscription
│   └── useOrderBuilder.ts          # Order state management hook
│
├── types/
│   └── index.ts                     # TypeScript interfaces
│
├── styles/
│   └── globals.css                  # Tailwind v4 @theme config, custom CSS
│
└── public/
    └── images/
        ├── farm/                    # Farm photography
        ├── mangoes/                 # Mango variety shots
        └── og-image.jpg             # Open Graph image for social sharing
```

### Data Flow

```
User visits site
      ↓
Next.js App Router (SSR)
      ↓
Server Component fetches inventory from Supabase (initial render)
      ↓
Client hydrates — Supabase Realtime subscription opens for inventory
      ↓
User builds order → React Hook Form + Zod validation (client)
      ↓
Submit → POST /api/orders (Next.js API Route)
      ↓
API Route validates with Zod (server) → inserts into Supabase
      ↓
Postgres trigger updates inventory reserved_kg
      ↓
Realtime subscription pushes update to all connected clients
      ↓
Redirect to /confirm with order ID
```

---

## 5. Database Schema

### Table: `orders`

```sql
CREATE TABLE orders (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  name               TEXT NOT NULL,
  phone              TEXT NOT NULL,               -- WhatsApp, stored as +91XXXXXXXXXX
  area               TEXT NOT NULL,               -- Bangalore locality
  alphonso_kg        NUMERIC(5,1) NOT NULL DEFAULT 0,
  totapuri_kg        NUMERIC(5,1) NOT NULL DEFAULT 0,
  rumani_kg          NUMERIC(5,1) NOT NULL DEFAULT 0,
  total_kg           NUMERIC(5,1) GENERATED ALWAYS AS
                       (alphonso_kg + totapuri_kg + rumani_kg) STORED,
  estimated_price    INTEGER NOT NULL,             -- in rupees, calculated at submit
  box_type           TEXT NOT NULL,               -- 'alphonso_box' | 'rumani_box' | 'totapuri_box' | 'custom'
  status             TEXT NOT NULL DEFAULT 'reserved',
                       -- CHECK (status IN ('reserved','confirmed','dispatched','delivered'))
  notes              TEXT,                        -- internal farmer notes
  whatsapp_sent      BOOLEAN NOT NULL DEFAULT false
);
```

### Table: `inventory`

```sql
CREATE TABLE inventory (
  id                     INTEGER PRIMARY KEY DEFAULT 1,
  alphonso_total_kg      NUMERIC(6,1) NOT NULL DEFAULT 150,
  totapuri_total_kg      NUMERIC(6,1) NOT NULL DEFAULT 150,
  rumani_total_kg        NUMERIC(6,1) NOT NULL DEFAULT 65,
  alphonso_reserved_kg   NUMERIC(6,1) NOT NULL DEFAULT 0,
  totapuri_reserved_kg   NUMERIC(6,1) NOT NULL DEFAULT 0,
  rumani_reserved_kg     NUMERIC(6,1) NOT NULL DEFAULT 0,
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed single row
INSERT INTO inventory (id) VALUES (1);
```

### Postgres Trigger: Auto-update inventory on order insert

```sql
CREATE OR REPLACE FUNCTION update_inventory_on_order()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE inventory SET
    alphonso_reserved_kg = alphonso_reserved_kg + NEW.alphonso_kg,
    totapuri_reserved_kg  = totapuri_reserved_kg  + NEW.totapuri_kg,
    rumani_reserved_kg    = rumani_reserved_kg    + NEW.rumani_kg,
    updated_at            = now()
  WHERE id = 1;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER after_order_insert
  AFTER INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION update_inventory_on_order();
```

### Row Level Security (RLS)

```sql
-- Enable RLS on both tables
ALTER TABLE orders    ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;

-- Public can read inventory (for live bars)
CREATE POLICY "Public read inventory"
  ON inventory FOR SELECT TO anon USING (true);

-- Public can insert orders (customers pre-booking)
CREATE POLICY "Public insert orders"
  ON orders FOR INSERT TO anon WITH CHECK (true);

-- Authenticated farmer can read and update all orders
CREATE POLICY "Farmer read orders"
  ON orders FOR SELECT TO authenticated USING (true);

CREATE POLICY "Farmer update orders"
  ON orders FOR UPDATE TO authenticated USING (true);

-- Authenticated farmer can update inventory totals
CREATE POLICY "Farmer update inventory"
  ON inventory FOR UPDATE TO authenticated USING (true);
```

---

## 6. Pricing Logic

### Fixed Box Prices

| Box Name | Variety | Weight | Price |
|---|---|---|---|
| Alphonso Harvest Box | 100% Alphonso | 5 kg | ₹1,000 |
| Apple Mango Box | 100% Rumani | 5 kg | ₹850 |
| Totapuri Juice Box | 100% Totapuri | 5 kg | ₹650 |

### Per-Kg Base Rates (for custom builder)

| Variety | Rate |
|---|---|
| Alphonso | ₹200/kg |
| Rumani | ₹170/kg |
| Totapuri | ₹130/kg |

### Combo Pricing — Ratio-Weighted Calculation

When a customer builds a custom box with multiple varieties, the effective per-kg rate is calculated as a weighted average of the constituent rates based on the ratio of each variety in the order.

**Formula:**

```
effectiveRate = (alphonso_kg × 200 + rumani_kg × 170 + totapuri_kg × 130) / total_kg
totalPrice    = effectiveRate × total_kg
             = alphonso_kg × 200 + rumani_kg × 170 + totapuri_kg × 130
```

This simplifies to: each kg is charged at its own variety rate. No rounding gimmicks.

### `lib/pricing.ts`

```typescript
export const RATES = {
  alphonso: 200,  // ₹ per kg
  rumani:   170,
  totapuri: 130,
} as const;

export const FIXED_BOXES = {
  alphonso_box: { alphonso: 5, rumani: 0, totapuri: 0, price: 1000, label: "Alphonso Harvest Box" },
  rumani_box:   { alphonso: 0, rumani: 5, totapuri: 0, price: 850,  label: "Apple Mango Box" },
  totapuri_box: { alphonso: 0, rumani: 0, totapuri: 5, price: 650,  label: "Totapuri Juice Box" },
} as const;

export interface OrderQuantities {
  alphonso_kg: number;
  totapuri_kg: number;
  rumani_kg: number;
}

export function calculatePrice(qty: OrderQuantities): number {
  return (
    qty.alphonso_kg * RATES.alphonso +
    qty.rumani_kg   * RATES.rumani   +
    qty.totapuri_kg * RATES.totapuri
  );
}

export function getTotalKg(qty: OrderQuantities): number {
  return qty.alphonso_kg + qty.rumani_kg + qty.totapuri_kg;
}

export function getEffectiveRate(qty: OrderQuantities): number {
  const total = getTotalKg(qty);
  if (total === 0) return 0;
  return Math.round(calculatePrice(qty) / total);
}
```

---

## 7. Page Structure & User Flow

### Single-Page Scroll Architecture

The site is a single scrollable page (`/`). There is no multi-step wizard. Scroll is the navigation. The order builder and form are on the same page, reducing friction.

```
/ (page.tsx)
  ├── <Navbar />              sticky glassmorphism pill navbar
  ├── <Hero />                full-bleed hero section
  ├── <FarmStory />           storytelling section with farm stats
  ├── <VarietyList />         three variety cards
  ├── <InventoryBars />       live remaining inventory
  ├── <HowItWorks />          3-step process: order → harvest → WhatsApp → deliver
  ├── <OrderBuilder />        box selector + custom slider builder
  ├── <OrderForm />           name / WhatsApp / area
  └── <Footer />              minimal — farm name, tagline
```

### User Journey

**Step 1 — Arrival**  
User sees Reddit/WhatsApp post. Clicks link. Lands on Hero.

**Step 2 — Trust-building scroll**  
Hero → Farm Story → Varieties → Inventory bars build belief and urgency.

**Step 3 — Order Builder**  
User selects a fixed box or drags sliders to build a custom mix. Price updates live.

**Step 4 — Form fill**  
User enters name, WhatsApp number, delivery area. One-tap submit.

**Step 5 — Confirmation**  
Redirected to `/confirm?id={orderId}`. Sees order summary and message: *"We'll WhatsApp you when harvest begins."*

---

## 8. Component Specifications

### `Navbar.tsx`

- Pill-shaped, `border-radius: 9999px`
- Frosted glass: `backdrop-filter: blur(18px)`, semi-transparent background
- Sticky with `top: 16px`, floating above content
- Links: Farm · Varieties · Order
- CTA button: "Pre-book now" → smooth scroll to `#order`
- On mobile: logo left, CTA right only (links hidden)
- Scroll behaviour: slight background opacity increase after 80px scroll

### `Hero.tsx`

- Full viewport height (`min-h-screen`)
- Deep forest green gradient background (`#1a3a0a → #2d5a16 → #4a8c28`)
- Warm golden orbs (blurred circles) for depth — CSS `filter: blur(60px)`
- Mango illustrations (SVG or real photos) positioned top-right
- Headline: Geist 300 weight, large, letter-spacing tight
- Sub-headline: Geist 300, muted white, max-width for readability
- Two CTAs: primary amber button + ghost "See the farm" button
- Trust chip row: `Organically grown · Naturally ripened · Limited seasonal harvest · No middlemen`
- Framer Motion: hero content fades + slides up on mount (`initial: opacity 0, y: 24`)

### `FarmStory.tsx`

- Cream background, editorial typography
- Short copy block: ~3 sentences, authentic first-person voice
- Stat row: `33 trees · 13 years · ~3T harvest` in a subtle 3-col grid
- Optional: farm photo (full bleed on mobile, side-by-side on desktop)
- Framer Motion: scroll-triggered fade-in using `whileInView`

### `VarietyList.tsx`

- Three row items (not cards) — cleaner on mobile
- Left: coloured dot + variety name + tasting note
- Right: price per kg + available kg
- Subtle hover state: background shifts to warm cream
- Framer Motion: staggered `whileInView` entrance per row (delay 0, 0.1, 0.2s)

### `InventoryBars.tsx`

- One bar per variety
- Progress bar = `reserved_kg / total_kg * 100`
- Bar fill colour: amber/green gradient
- Label shows: variety name + remaining kg
- Updates in realtime via Supabase subscription
- When < 20% remaining: bar turns amber with subtle pulse animation
- When 0: bar turns red, "Sold out" badge

### `OrderBuilder.tsx`

- Two modes toggled by tab: **Fixed Boxes** | **Build Your Own**
- Fixed box mode: 3 cards (Alphonso Harvest / Apple Mango / Juice Box) — clicking one pre-fills the custom builder quantities and proceeds
- Custom mode: 3 slider rows (one per variety) — see `SliderRow`
- Live `OrderSummary` panel below sliders
- Reserve button disabled below 3 kg minimum with inline warning
- Framer Motion: dark green section background, content scales up slightly on entry

### `SliderRow.tsx`

Props: `variety`, `maxKg`, `value`, `onChange`

- Variety name + live kg value (amber colour, animates on change)
- Custom styled `<input type="range">` — amber thumb, dark track
- Min/max labels below track
- `step={0.5}` — half-kg increments
- Spring animation on the kg label using `useSpring` from Framer Motion

### `OrderSummary.tsx`

- Dark glass card
- Line items: `Alphonso × N kg → ₹X`
- Divider
- Total weight + total price (large, white)
- Updates on every slider change (no debounce — immediate feedback is part of the delight)

### `OrderForm.tsx`

- Rendered below `OrderBuilder`, same dark green section
- Fields: Name (text), WhatsApp number (tel), Delivery area (select)
- Delivery area options: Whitefield, Indiranagar, HSR Layout, Sarjapur, Koramangala, JP Nagar, Marathahalli, Electronic City, Hebbal, Yelahanka, Other
- React Hook Form + Zod validation
- WhatsApp field: auto-formats to `+91XXXXXXXXXX`, validates 10-digit Indian number
- Error messages: inline, small, amber colour
- Submit button: "Reserve pre-order — no payment now"
- Sub-copy: *"We'll contact you on WhatsApp when harvest begins"*

### `ConfirmationScreen.tsx` (`/confirm`)

- Reads `orderId` from query param
- Fetches order from Supabase
- Displays: order summary, customer name, expected contact timeline
- Large checkmark animation (Framer Motion draw SVG)
- Message: *"Your mango pre-order is confirmed. We'll WhatsApp you on [phone] when the harvest begins."*
- Share prompt: "Tell a friend" → native share API or WhatsApp deep link

---

## 9. API Routes

### `POST /api/orders`

**Request body:**
```typescript
{
  name:           string;   // required, 2–80 chars
  phone:          string;   // required, valid Indian mobile
  area:           string;   // required, from allowed list
  alphonso_kg:    number;   // >= 0, step 0.5
  totapuri_kg:    number;   // >= 0, step 0.5
  rumani_kg:      number;   // >= 0, step 0.5
  box_type:       string;   // 'alphonso_box' | 'rumani_box' | 'totapuri_box' | 'custom'
}
```

**Validation (Zod, server-side):**
- `total_kg` (sum) must be >= 3
- No individual variety can exceed its current remaining inventory
- Phone must match `/^(\+91|91|0)?[6-9]\d{9}$/`
- `area` must be in the allowed list

**Success response `201`:**
```json
{
  "orderId": "uuid",
  "estimatedPrice": 1000,
  "totalKg": 5
}
```

**Error response `400`:**
```json
{
  "error": "Validation failed",
  "details": { "phone": "Invalid Indian mobile number" }
}
```

**Implementation:**
```typescript
// app/api/orders/route.ts
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { orderSchema } from '@/lib/validation';
import { calculatePrice } from '@/lib/pricing';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = orderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const { alphonso_kg, totapuri_kg, rumani_kg, box_type } = parsed.data;

  // Check inventory availability
  const { data: inv } = await supabase
    .from('inventory')
    .select('*')
    .single();

  if (
    alphonso_kg > (inv.alphonso_total_kg - inv.alphonso_reserved_kg) ||
    totapuri_kg  > (inv.totapuri_total_kg  - inv.totapuri_reserved_kg)  ||
    rumani_kg    > (inv.rumani_total_kg    - inv.rumani_reserved_kg)
  ) {
    return NextResponse.json(
      { error: 'Requested quantity exceeds remaining inventory' },
      { status: 409 }
    );
  }

  const estimated_price = calculatePrice({ alphonso_kg, totapuri_kg, rumani_kg });

  const { data, error } = await supabase
    .from('orders')
    .insert({ ...parsed.data, estimated_price, box_type })
    .select('id')
    .single();

  if (error) {
    return NextResponse.json({ error: 'Order creation failed' }, { status: 500 });
  }

  return NextResponse.json(
    { orderId: data.id, estimatedPrice: estimated_price },
    { status: 201 }
  );
}
```

### `GET /api/inventory`

Returns current inventory levels for all three varieties.

**Response `200`:**
```json
{
  "alphonso":  { "total": 150, "reserved": 57, "remaining": 93 },
  "totapuri":  { "total": 150, "reserved": 30, "remaining": 120 },
  "rumani":    { "total": 65,  "reserved": 24, "remaining": 41 }
}
```

---

## 10. Frontend Implementation

### Tailwind v4 Setup

Tailwind v4 removes `tailwind.config.js`. Configuration lives in `globals.css`:

```css
/* styles/globals.css */
@import "tailwindcss";

@theme {
  --color-farm-green-deep:  #1a3a0a;
  --color-farm-green-mid:   #2d5a16;
  --color-farm-green-soft:  #4a8c28;
  --color-farm-amber:       #d4820a;
  --color-farm-amber-light: #f5c842;
  --color-farm-cream:       #faf7f0;

  --font-geist: "Geist Variable", system-ui, sans-serif;

  --radius-pill: 9999px;
}
```

### Font Loading (`app/layout.tsx`)

```typescript
import { GeistSans } from 'geist/font/sans';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
```

### Framer Motion Animation Patterns

**Scroll-triggered fade-in (used in FarmStory, VarietyList):**
```typescript
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
};

<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-80px" }}
>
```

**Staggered children (VarietyList rows):**
```typescript
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};
```

**Spring-animated number (OrderSummary price):**
```typescript
import { useSpring, motion } from 'framer-motion';

const springPrice = useSpring(price, { stiffness: 120, damping: 20 });
<motion.span>{springPrice}</motion.span>
```

**Navbar scroll opacity:**
```typescript
import { useScroll, useTransform } from 'framer-motion';

const { scrollY } = useScroll();
const navBg = useTransform(scrollY, [0, 80], ['rgba(250,247,240,0.4)', 'rgba(250,247,240,0.85)']);
```

### Realtime Inventory (`hooks/useInventory.ts`)

```typescript
import { useEffect, useState } from 'react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';

export function useInventory(initial: InventoryData) {
  const [inventory, setInventory] = useState(initial);

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();
    const channel = supabase
      .channel('inventory-changes')
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'inventory'
      }, payload => {
        setInventory(payload.new as InventoryData);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  return inventory;
}
```

---

## 11. Backend Implementation

### Supabase Client Setup

**Browser client** (`lib/supabase/client.ts`):
```typescript
import { createBrowserClient } from '@supabase/ssr';

export function createBrowserSupabaseClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

**Server client** (`lib/supabase/server.ts`):
```typescript
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createServerSupabaseClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { cookies: { getAll: () => cookieStore.getAll() } }
  );
}
```

> Use `SUPABASE_SERVICE_ROLE_KEY` in API routes to bypass RLS for trusted server operations. Never expose this key to the browser.

---

## 12. Validation Rules

### Order Validation (`lib/validation.ts`)

```typescript
import { z } from 'zod/v4';

const ALLOWED_AREAS = [
  'Whitefield', 'Indiranagar', 'HSR Layout', 'Sarjapur',
  'Koramangala', 'JP Nagar', 'Marathahalli', 'Electronic City',
  'Hebbal', 'Yelahanka', 'Other'
] as const;

export const orderSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80),

  phone: z.string()
    .regex(/^(\+91|91|0)?[6-9]\d{9}$/, 'Enter a valid Indian mobile number')
    .transform(val => {
      const digits = val.replace(/\D/g, '').slice(-10);
      return `+91${digits}`;
    }),

  area: z.enum(ALLOWED_AREAS, { error: 'Select a delivery area' }),

  alphonso_kg: z.number().min(0).max(20).multipleOf(0.5),
  totapuri_kg: z.number().min(0).max(20).multipleOf(0.5),
  rumani_kg:   z.number().min(0).max(10).multipleOf(0.5),

  box_type: z.enum(['alphonso_box', 'rumani_box', 'totapuri_box', 'custom']),
}).refine(
  data => data.alphonso_kg + data.totapuri_kg + data.rumani_kg >= 3,
  { message: 'Minimum order is 3 kg', path: ['total'] }
);
```

### Client-side UX Rules

- Reserve button disabled when total < 3 kg
- Inline warning appears when total is > 0 but < 3 kg: *"Minimum order is 3 kg — add a little more"*
- Slider maxes per variety are dynamically set to remaining inventory (fetched on load)
- Phone field validates on blur, shows `+91` prefix hint

---

## 13. Environment & Config

### `.env.local`

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### `package.json` (key dependencies)

```json
{
  "dependencies": {
    "next": "16.1.6",
    "react": "19.1.0",
    "react-dom": "19.1.0",
    "framer-motion": "12.36.0",
    "react-hook-form": "7.71.2",
    "zod": "4.3.6",
    "@hookform/resolvers": "^3.10.0",
    "@supabase/supabase-js": "2.99.1",
    "@supabase/ssr": "latest",
    "geist": "^1.4.0",
    "lucide-react": "latest"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "tailwindcss": "4.2.1",
    "@tailwindcss/vite": "4.2.1"
  }
}
```

---

## 14. Deployment

### Vercel Setup

1. Push repository to GitHub
2. Import project in Vercel dashboard
3. Add environment variables (Supabase URL, anon key, service role key)
4. Vercel auto-detects Next.js — zero config needed
5. Custom domain: point DNS to Vercel

### Supabase Setup

1. Create project at supabase.com
2. Run SQL migrations (tables, trigger, RLS policies from Section 5)
3. Seed inventory table with initial kg values
4. Enable Realtime on the `inventory` table (Supabase dashboard → Database → Replication)
5. Copy URL and keys to Vercel environment variables

### Open Graph / Social Meta

Since traffic comes from Reddit and WhatsApp, the `og:image` and title are critical — they are the first thing people see before clicking.

```typescript
// app/layout.tsx
export const metadata = {
  title: 'Farm-Fresh Mangoes, Direct to Bangalore',
  description: 'Organically grown, naturally ripened mangoes from our family farm. No carbide. Pre-book your harvest box now.',
  openGraph: {
    title: 'Farm-Fresh Mangoes — Pre-Book Your Harvest Box',
    description: 'Harvested in the morning, delivered to Bangalore. Alphonso, Rumani & Totapuri.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
  }
};
```

---

## 15. Non-Goals (v1)

These features are explicitly out of scope for the first version and should not be built until the pilot season is proven:

- Online payment (Razorpay, UPI, etc.)
- User accounts or login for customers
- Automated delivery scheduling or logistics
- Admin dashboard (Supabase table view is sufficient for the farmer)
- SMS notifications (WhatsApp manual outreach is the plan)
- Discount codes or referral system
- Multi-city expansion (Chennai, Hyderabad, etc.)
- Mobile app (PWA or native)
- Reviews or ratings system
- Repeat order / subscription model

---

*End of PRD — Farm-fresh Mangoes*