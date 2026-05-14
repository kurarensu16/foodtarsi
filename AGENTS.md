<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heid deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# FoodTarsi App - Agent Guide

## Tech Stack
- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4 (uses `@theme` directive, NOT `tailwind.config.js`)
- **Language**: TypeScript
- **Icons**: Material Symbols Outlined (Google Fonts)
- **Font**: Plus Jakarta Sans (Google Fonts)
- **Images**: Unsplash (centralized in `src/lib/images.ts`)

## Key Commands
```bash
npm run dev      # Development server
npm run build     # Production build
npm run lint      # ESLint check
```

## Design System

### CSS Tokens (in `globals.css`)
- Colors: `primary`, `primary-container`, `surface`, `on-surface`, etc. (Material Design 3 palette)
- Use semantic color classes: `text-primary`, `bg-surface-container-lowest`, etc.
- **DO NOT** use arbitrary Tailwind values like `text-[24px]` — use semantic classes

### Semantic Classes (use these instead of raw Tailwind)
```
.display-lg  { text-5xl, bold }
.headline-lg { text-3xl, bold }
.headline-md { text-2xl, semibold }
.body-lg     { text-lg }
.body-md     { text-base }
.label-lg    { text-sm, semibold }
.label-sm    { text-xs, uppercase }
```

### Component Classes
```
.card        { rounded-2xl, bg-white, border }
.card-elevated { + shadow }
.btn-primary { green filled button }
.btn-secondary { outlined button }
.input-field { form input }
```

## Components (`src/components/`)
- **Header.tsx** — Top app bar (showBackButton, showCart, showProfile props)
- **BottomNav.tsx** — Mobile bottom navigation
- **RestaurantCard.tsx** — Restaurant listing card
- **Button.tsx** — Reusable button (variants: primary, secondary, outline, ghost)
- **Input.tsx** — Form input (label, error, showPasswordToggle props)

## Images
All images are centralized in `src/lib/images.ts`. **DO NOT** use inline image URLs — import from this file.

```typescript
import { IMAGES, RESTAURANTS } from "@/lib/images";
```

## Tailwind CSS v4 Gotchas
- Custom classes use `@layer components` with `@apply`
- Spacing tokens: `--spacing-stack-xs/sm/md/lg/xl`
- **DO NOT** create custom utility classes that reference undefined Tailwind classes (will fail at build)
- Responsive prefix: use `md:hidden` for mobile-only components

## Pages
| Route | Description |
|-------|-------------|
| `/` | Onboarding/welcome |
| `/login`, `/register` | Auth pages |
| `/home` | Main feed with restaurants |
| `/cart` | Empty cart state |
| `/orders` | Current order with items |
| `/checkout` | Checkout flow |
| `/success` | Order confirmed |
| `/tracking` | Order tracking |
| `/profile` | User profile |

## Google Stitch Integration
Project ID: `1700856090158931902`
```bash
# Sync screens from Stitch
stitch_sync_screen --projectId "1700856090158931902"

# Export to Next.js
stitch_export_framework --projectId "1700856090158931902" --framework nextjs
```

## Architecture Notes
- Client components use `"use client"` directive
- Pages with navigation use `BottomNav` component
- Form pages use `Input` component for consistency
- Restaurant data uses `RESTAURANTS` constant from `src/lib/images.ts`
