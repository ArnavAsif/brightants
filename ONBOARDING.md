# BrightAnts Website — Session Continuity Guide

## Project
Next.js 14 App Router · TypeScript · Tailwind CSS v3 · Framer Motion · Prisma

**Root:** `D:\brightants\`
**Dev server:** `npm run dev` → localhost:3000

---

## What Has Been Built / Changed

### Shared Components
- **`src/components/shared/CTAButton.tsx`** — Primary (gradient) + secondary (ghost border) button. Used across all public pages.
- **`src/components/shared/Logo.tsx`** — Sizes: sm=148px, md=192px, lg=224px width.

### Layout
- **`src/components/layout/Header.tsx`** — Nav order: Services → Pricing → Work → About → Blog. "Pricing" link added.

### Homepage (`src/app/page.tsx`)
Section order: Hero → Portfolio → Services → WhyUs → Process → Testimonials → TrustedPartners → Availability → HomepageCTA

### `src/components/home/Hero.tsx`
- Hero image: 460×460px (up from 380)
- Section has NO `overflow-hidden` (allows right-side red glow to bleed)
- Background decorations (dot grid, blue glow, slashes) wrapped in their own `overflow-hidden` div
- Glow behind image: two dedicated blur divs (560×540 + 320×320), no `drop-shadow` filter
- **11 floating tool logo pills** around the ant image (replaced old text badges):
  Figma, React, Next.js, Tailwind, Shopify, GitHub, Webflow, Framer, Adobe CC, WordPress, TypeScript
  Each pill: dark frosted glass + brand color border + independent float animation

### `src/components/home/Testimonials.tsx`
- Full redesign: large bare quote on left (no container), stacked persona cards on right
- Active card: gradient border via padding-box/border-box, 2px top accent
- AnimatePresence slide transition on quote text

### `src/components/home/TrustedPartners.tsx` (NEW)
- 12 tools in 3×4 grid with **colored brand icons**
- Design (10): Figma #F24E1E · Illustrator #FF9A00 · Photoshop #31A8FF · After Effects #9999FF · Framer #0055FF · Sketch #F7B500 · Miro #FFD02F · Spline #7B61FF · Lottie #00DDB3 · Principle #EE3B4E
- Dev (2): Shopify #96BF48 · WordPress #21759B
- Icons dim to 70% at rest, 100% + scale on hover; brand-color radial tint + top accent line on hover

### `src/components/home/Process.tsx`
- Step number font: `text-2xl` (was `text-sm`)

### `src/components/home/Services.tsx`
- Service title font: `fontSize: '1.375rem'`
- Copy: "Expert-level execution" (removed "no juniors" language)

### `src/components/home/WhyUs.tsx`
- "Expert-level team" — all "senior/junior" references replaced

### `src/components/home/Availability.tsx`
- Badge: "Expert-level talent, always"

### `src/components/home/HomepageCTA.tsx`
- "Expert talent, always." + grammar fix ("an expert")

### `src/app/pricing/page.tsx` (NEW)
- Client component with annual/monthly toggle (15% off annual)
- Plans: Starter $1,000/42h · Growth $2,000/85h (popular) · Scale $3,000/168h
- CheckIcon: white circle fill, dark tick
- "Need something custom?" block: gradient border + glow orbs + CTA
- "Ready to get started?" section: open layout, giant gradient heading with `paddingBottom: '0.15em'` (fixes descender clip), slash dividers, trust chips
- Project-based pricing grid (6 services)
- FAQ accordion (5 questions)

### Transparent header fix (all public pages)
Removed `pt-16` from `<main>` and added `paddingTop: 'clamp(6.5rem, 11vw, 10rem)'` to each page's first section so the fixed transparent header sits flush on the page background with no dark gap showing through:
- **`src/app/services/page.tsx`** — first `<section>` gets paddingTop
- **`src/app/about/page.tsx`** — first `<section>` gets paddingTop
- **`src/app/contact/page.tsx`** — first `<section>` gets paddingTop
- **`src/app/blog/page.tsx`** — first `<section>` gets paddingTop
- **`src/app/blog/[slug]/page.tsx`** — back-nav `<div>` gets `style={{ paddingTop: '5.5rem' }}`
- **`src/app/work/page.tsx`** — remove pt-16 only (WorkPageClient handles its own section)
- **`src/app/work/WorkPageClient.tsx`** — first `<section>` gets paddingTop
- **`src/app/work/[slug]/page.tsx`** — remove pt-16 only (hero is absolute-positioned, fills naturally)
- **`src/app/pricing/page.tsx`** — first `<section>` gets paddingTop
- **`src/app/admin/pages/about/page.tsx`** — "expert designers" copy

---

## Key Technical Patterns

```tsx
// Gradient text with descender fix
style={{
  background: 'linear-gradient(90deg, #1A56C8, #E8231A)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  paddingBottom: '0.15em',   // ← prevents "g/y/p" clipping
}}

// Gradient border card (pricing custom block)
style={{
  background: 'linear-gradient(#201f23, #201f23) padding-box, linear-gradient(...) border-box',
  border: '2px solid transparent',
}}

// Glow div (replaces drop-shadow on PNG images)
<div style={{
  width: 560, height: 540, borderRadius: '50%',
  background: 'radial-gradient(ellipse, rgba(26,86,200,0.38) 0%, rgba(232,35,26,0.18) 45%, transparent 72%)',
  filter: 'blur(52px)',
}} />
```

---

## Brand Tokens
```
Background dark:  #1a191c
Card surface:     #201f23
Blue accent:      #1A56C8
Red accent:       #E8231A
Muted text:       #A8A6B8
Dim text:         #5A5868
Border faint:     rgba(255,255,255,0.07)
```

---

## Pending / Possible Next Tasks
_(Add new tasks here before ending a session)_

- [ ] Review mobile responsiveness of new TrustedPartners 3×4 grid
- [ ] Review mobile view of floating tool pills in Hero (hidden on mobile — check `hidden lg:block`)
- [ ] Any further homepage section changes
- [ ] Blog page implementation
- [ ] Portfolio/Work page updates
- [ ] Any admin panel updates
- [x] Transparent header fix — completed across all public pages

---

## How to Resume
Open Claude Code in `D:\brightants\` and say:

> **"Load brightants session"** — then describe what you want to work on next.
