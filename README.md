# KANT Møbelfabrik — Catalogue Nº 07

## Project Introduction

An editorial furniture catalogue and interactive order-slip web application for **KANT Møbelfabrik**, a fictional Copenhagen furniture workshop established in 1987. Built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS v4, the site translates the tactile pacing of a printed seasonal monograph into a responsive digital storefront.

---

## Portfolio Context

> **Note:** This project was independently designed and developed as a portfolio concept. **KANT Møbelfabrik**, its Copenhagen showroom and workshop addresses, telephone number, CVR registration (`11 87 07 24`), catalogue edition details, and product specifications are fictional and illustrative. No real commercial affiliation or client relationship is implied.

---

## Table of Contents

- [Project Introduction](#project-introduction)
- [Portfolio Context](#portfolio-context)
- [Visual Preview](#visual-preview)
- [Implemented Features](#implemented-features)
- [Technology Stack](#technology-stack)
- [Design Philosophy & Implementation](#design-philosophy--implementation)
- [Project Structure](#project-structure)
- [Installation & Local Development](#installation--local-development)
- [Accessibility, Performance & SEO](#accessibility-performance--seo)
- [Project Status & Current Limitations](#project-status--current-limitations)
- [Future Improvements](#future-improvements)
- [Additional Information](#additional-information)

---

## Visual Preview

No local UI screenshots are stored in this repository. The previews below render the verified remote product, material, and workshop photography configured in `next.config.ts` and displayed across the application:

| Figure & Context | Preview | Caption in Catalogue |
| --- | --- | --- |
| **Fig. 01 / 02** — Featured Hero & Specification Study | ![Nord lounge chair in steam-bent oak and undyed wool bouclé](https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/119a7c919-0bf1-4977-afdf-16aff5910f3a.png) | *Nord lounge chair, three-quarter view. Dimensions as measured, not as marketed.* |
| **Fig. 03** — Craft & Joinery Detail | ![Wedged tenon joint on the Nord oak armrest](https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/15da6765e-c2f8-4bfe-a129-e5edb31f7cd1.png) | *Wedged tenon, armrest. Glued once, held forever.* |
| **Fig. 04** — Textile Macro | ![Undyed wool bouclé fabric texture from Porto](https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/136ecd71d-561d-42c0-ab8f-1bc5659efc4a.png) | *Undyed bouclé, loom-fresh from Porto. It pills once, then behaves.* |
| **Fig. 05** — In Situ (Nørrebro) | ![Nord chair positioned beside a window in a Copenhagen flat](https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/1fe6e8279-5290-4187-8fda-a2e63ab49e80.png) | *Item 002, Nørrebro. First coffee, second owner.* |
| **Fig. 06** — In Situ (Malmö) | ![Tavola solid oak table set with ceramic cups](https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/11c5645b2-6dca-4152-80eb-6e5304848692.png) | *Item 001, Malmö. Tea for five, chairs for four, someone always stands.* |
| **Fig. 07** — Workshop Queue (Refshalevej) | ![Finished oak chairs queued for delivery inside the workshop](https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/17fa8f64c-db76-46ef-9643-cac872e517a0.png) | *Refshalevej workshop, Friday. Chairs in queue for delivery; shavings swept tomorrow.* |

Additional catalogue pieces indexed in the seasonal table (`001`–`006`) include **Tavola table**, **Mira sofa**, **Stakk shelf**, **Halo lamp**, and **Pietra table**.

---

## Implemented Features

### Editorial Navigation & Orientation
- **Catalogue Top Strip & Copenhagen Clock**: Displays the current issue (`Catalogue Nº 07: Winter 2025/26`), showroom address, and a client-side 24-hour clock locked to `Europe/Copenhagen` via `Intl.DateTimeFormat` updating every second.
- **Sticky Header & Mobile Drawer**: Provides smooth-scrolling anchor navigation across catalogue sections (`The index`, `Item 002`, `Materials`, `In situ`, `Notes`), a live item counter for the Order Slip, and a collapsible mobile navigation overlay below `900px`.
- **Cover Spread & Table of Contents**: Pairs an introductory workshop statement and dotted-leader page index (`p. 02`–`p. 06`) with the featured **Nord lounge chair** (`€ 1,240`), exposed architectural dimension callouts (`W: 72 cm`, `H: 84 cm`, `Seat: 41 cm`), and an immediate **Add to order** button.

### Interactive Product Inspection
- **Six-Piece Seasonal Index**: Lists six pieces (`001` through `006`) with materials, workshop lead times, and VAT-inclusive pricing in Euros (`€ 420` to `€ 3,150`). Adapts from a 6-column typographic table on desktop (`sm:contents`) to stacked product cards on mobile screens.
- **Cursor-Peek Hover Preview**: On devices with fine pointers (`(hover: hover) and (pointer: fine)`), hovering over any index row smoothly reveals a floating square thumbnail preview that tracks cursor coordinates with `requestAnimationFrame` interpolation and viewport-edge flipping.
- **Lightbox Image Zoom**: Clicking or pressing `Enter`/`Space` on the cover image or any specification photograph opens a full-viewport backdrop modal (`role="dialog"`) with scroll locking and `Escape`-key dismissal.
- **Interactive Specification & Dimension Toggle**: Features a sticky product summary for **Item 002 (Nord lounge chair, SKU K-002-B)** alongside a **Draw dimensions** toggle button (`aria-pressed`) that animates technical measurement lines across the main photograph.

### Materials, Workshop Context & Customer Information
- **Materials Provenance Grid**: A 4-column editorial grid detailing material origins: Jutland FSC-certified oak (`M.01`), Porto undyed wool bouclé (`M.02`), Normandy stonewashed linen (`M.03`), and Tivoli matte-honed travertine (`M.04`).
- **In Situ Gallery**: An asymmetric 12-column photographic spread (`4/5`, `1/1`, and `21/9` aspect ratios) showing pieces in residential settings and the workshop queue.
- **Notes & Order Desk**: Summarizes white-glove delivery, 15-year structural warranty / lifetime repairs, and linseed oil care instructions.
- **Shipping & Assembly FAQ Accordion**: Four expandable dropdown questions covering international delivery, assembly requirements, order tracking, and transit damage handling, animated via smooth CSS `max-height` transitions and `aria-expanded` state.

### Order Slip & Postal Catalogue Request
- **Slide-Over Order Slip Drawer**: Tracks selected items in React Context state. Visitors can increment, decrement, or remove line items, inspect per-unit prices and VAT-inclusive subtotals, and trigger a simulated order confirmation toast.
- **Toast Notification Stack**: Transient bottom-left notifications confirm cart additions, empty-slip warnings, and form submissions before auto-dismissing.
- **Postal Catalogue Request Form**: Located in the dark colophon footer alongside an oversized outlined `KANT` wordmark. Validates email syntax client-side and transitions to an inline confirmation state upon submission.

---

## Technology Stack

### Active Runtime & Build Dependencies

| Category | Technology | Version (`package.json`) | Usage in Application |
| --- | --- | --- | --- |
| Framework | Next.js (App Router) | `^15.4.9` | Static-optimized page shell, `next/image`, `next/font/google`, `standalone` output |
| UI Library | React / React DOM | `^19.2.1` | Server and Client Components, React Context state management |
| Language | TypeScript | `5.9.3` | Strict typing across product catalog data, store context, and UI props |
| Styling | Tailwind CSS / `@tailwindcss/postcss` | `4.1.11` | Utility classes combined with custom CSS design tokens in `app/globals.css` |
| Linting | ESLint / `eslint-config-next` | `9.39.1` / `16.0.8` | Next.js code quality checks via `eslint.config.mjs` |

### Installed Template / Supporting Packages (Currently Unused in App Source)

The `package.json` manifest also includes several template dependencies that are **not currently imported** by the active catalogue UI:
- **Runtime**: `@google/genai` (`^2.4.0`), `@hookform/resolvers` (`^5.2.1`), `autoprefixer` (`^10.4.21`), `class-variance-authority` (`^0.7.1`), `clsx` (`^2.1.1`), `lucide-react` (`^0.553.0`), `motion` (`^12.23.24`), `postcss` (`^8.5.6`), `tailwind-merge` (`^3.3.1`) — note `lib/utils.ts` defines a `cn()` helper using `clsx` and `tailwind-merge`, though components currently compose class names directly.
- **Development**: `@tailwindcss/typography` (`^0.5.19`), `firebase-tools` (`^15.0.0`), `tw-animate-css` (`^1.4.0`).

---

## Design Philosophy & Implementation

- **Print-First Editorial Aesthetic**: Styled like a Scandinavian workshop broadsheet using warm paper tones (`--paper: #f1efe9`, `--paper2: #e8e5dc`), charcoal ink (`--ink: #161614`, `--ink2: #4f4c47`), crisp 1px borders (`rgba(22, 22, 20, 0.18)`), and a single vermilion accent (`--acc: #e03c14`) used sparingly for square markers, primary CTAs, focus rings, and dimension lines.
- **Typographic Pairing**: Combines **Archivo** (`--sans`) for bold tight-tracked headings (`KANT` display masthead and product titles) with **IBM Plex Mono** (`--mono`, weights `400` and `500`) for uppercase catalogue indices, table leaders, technical dimensions, and timestamps.
- **Tactile Surface & Scroll Treatment**: Includes an ambient SVG fractal-noise `.grain` overlay at `3.5%` opacity, a custom rectangular `8px` scrollbar (`--ink` thumb turning `--acc` on hover), and scroll-triggered `IntersectionObserver` reveal transitions (`[data-reveal]`) using a decelerating cubic-bezier (`cubic-bezier(0.19, 1, 0.22, 1)`).
- **Server / Client Component Split**: Keeps `app/layout.tsx`, `app/page.tsx`, `Masthead`, `Materials`, `InSitu`, `Notes`, and `TopStrip` as Server Components (with `CopenhagenClock` isolated as a Client leaf), while scoping `'use client'` strictly to interactive modules (`Header`, `Cover`, `IndexTable`, `ProductDetail`, `FAQ`, `Footer`, `Lightbox`, `CartDrawer`, `CursorPeek`, `Toasts`, `ClientEffects`, and `StoreProvider`).

---

## Project Structure

```text
.
├── app/
│   ├── globals.css            # Theme tokens, custom scrollbar, responsive grids & animations
│   ├── layout.tsx             # Root HTML shell, Google Fonts (Archivo & IBM Plex Mono), Metadata, StoreProvider
│   └── page.tsx               # Main single-route catalogue page assembling all editorial sections
├── assets/
│   └── .aistudio/             # Workspace asset tooling metadata
├── components/
│   ├── Button.tsx             # Reusable primary, secondary, and icon button variants
│   ├── CartDrawer.tsx         # Slide-over Order Slip drawer with quantity controls & totals
│   ├── ClientEffects.tsx      # IntersectionObserver scroll-reveal & global Escape-key handler
│   ├── CopenhagenClock.tsx    # Client-side Europe/Copenhagen live 24-hour clock
│   ├── Cover.tsx              # Intro manifesto, dotted table of contents, hero Nord chair spread
│   ├── CursorPeek.tsx         # Fine-pointer floating preview card triggered by [data-peek] rows
│   ├── FAQ.tsx                # Shipping & assembly expandable accordion
│   ├── Footer.tsx             # Dark colophon footer & validated postal catalogue request form
│   ├── Header.tsx             # Sticky top navigation bar, Order Slip counter & mobile drawer
│   ├── InSitu.tsx             # 12-column asymmetric gallery of delivered & workshop photography
│   ├── IndexTable.tsx         # Six-piece seasonal catalogue table with mobile card fallback
│   ├── Lightbox.tsx           # Accessible modal zoom dialog for cover & product figures
│   ├── Masthead.tsx           # Four-letter animated KANT wordmark & edition metadata
│   ├── Materials.tsx          # Four-material provenance grid (Oak, Wool, Linen, Travertine)
│   ├── Notes.tsx              # Delivery, 15-year warranty & linseed oil care notes
│   ├── ProductDetail.tsx      # Item 002 sticky specification sheet, specs table & dimension toggle
│   ├── Toasts.tsx             # Bottom-left transient status notifications
│   └── TopStrip.tsx           # Issue banner, showroom address & Copenhagen time strip
├── hooks/
│   └── use-mobile.ts          # Media-query hook for <768px viewport detection
├── lib/
│   ├── data.ts                # Product catalogue records (PRODUCTS), image URLs (IMAGES) & policy copy
│   ├── store.tsx              # React Context managing cart quantities, drawer/menu state & toasts
│   └── utils.ts               # Tailwind class merging helper (cn)
├── .env.example               # Template environment variables (GEMINI_API_KEY, APP_URL)
├── eslint.config.mjs          # ESLint configuration extending eslint-config-next
├── metadata.json              # Applet manifest metadata
├── next.config.ts             # Next.js configuration (standalone output, remotePatterns image allowlist)
├── package.json               # Dependencies and npm scripts
└── tsconfig.json              # TypeScript compiler options with @/* path alias
```

---

## Installation & Local Development

### Prerequisites

- **Node.js** (18.18+ or 20+ recommended for Next.js 15)
- **npm** (or **Bun**, as `bun.lock` is present in the repository)

### Setup Steps

1. **Clone the repository and enter the project directory:**
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment configuration (optional):**
   `.env.example` declares two template variables:
   - `GEMINI_API_KEY`
   - `APP_URL`

   Neither variable is read by the current frontend-only catalogue implementation, so no `.env.local` file is required to run or build the application locally.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Script | Purpose |
| --- | --- | --- |
| `npm run dev` | `next dev` | Starts the local Next.js development server |
| `npm run build` | `next build` | Creates an optimized production build |
| `npm run start` | `next start` | Serves the production build |
| `npm run lint` | `eslint .` | Runs ESLint across the repository |
| `npm run clean` | `next clean` | Clears Next.js build artifacts |

> **Note:** No automated unit, integration, or end-to-end test runner is configured in `package.json`.

---

## Accessibility, Performance & SEO

### Implemented Safeguards

| Area | Verified Implementation in Source Code |
| --- | --- |
| **Semantic Structure** | Uses `<header>`, `<main>`, `<nav aria-label="...">`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, and `<dl>` specification lists. |
| **ARIA & Keyboard Support** | Interactive controls expose `aria-expanded` (FAQ), `aria-pressed` (dimension toggle), `aria-label` (icon buttons/nav), and `role="dialog"` + `aria-modal="true"` (Lightbox). Lightbox triggers accept `Enter`/`Space`, and `Escape` closes drawers and modals. |
| **Focus & Reduced Motion** | `:focus-visible` renders a `2px` `--acc` outline (`3px` offset). Both CSS (`@media (prefers-reduced-motion: reduce)`) and JS (`ClientEffects`, `CursorPeek`) disable scroll transitions, reveal animations, and cursor interpolation when reduced motion is preferred. |
| **Font & Image Optimization** | Loads `Archivo` and `IBM Plex Mono` via `next/font/google` with `display: 'swap'`. Renders photography via `next/image` with explicit width/height, responsive `sizes`, and `priority` on the hero Cover image (`next.config.ts` allowlists `image.qwenlm.ai` and `picsum.photos`). |
| **Basic SEO Metadata** | Sets `<html lang="en">` and exports `title` and `description` via Next.js `Metadata` in `app/layout.tsx`. |

### Verified Gaps

- **Accessibility**: Focus is not trapped inside the Order Slip drawer or Lightbox modal while open, focus does not automatically return to the trigger on close, the toast container lacks an `aria-live` polite region, and the mobile menu button lacks `aria-expanded`.
- **SEO & Metadata**: OpenGraph / Twitter Card metadata, canonical URLs, JSON-LD structured data, `robots.txt`, and `sitemap.xml` are not implemented, and `metadata.json` `name`/`description` fields remain empty.
- **Performance**: Remote images depend on a single external origin (`image.qwenlm.ai`), `CursorPeek` attaches a `MutationObserver` on `document.body`, and the fixed `.grain` overlay spans `220%` with continuous CSS keyframe stepping.

---

## Project Status & Current Limitations

This project is a **complete, static-friendly single-page frontend showcase** (`/` plus Next.js default `_not-found`).

- **Fully Functional Client Features**: Live Copenhagen clock, responsive mobile menu, lightbox image zoom, interactive dimension-line overlay, six-piece index with hover cursor-peek previews, expandable FAQ accordion, and in-memory Order Slip calculations.
- **Frontend-Only Demonstrations (No Backend Persistence)**:
  - **Order Slip (`CartDrawer`)**: Cart items are stored in React state only and reset on full page reload. Clicking **Place order →** clears the slip and shows a confirmation toast without submitting an order to a server or payment gateway.
  - **Postal Catalogue Form (`Footer`)**: Performs client-side regex validation (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) and displays an inline confirmation message without posting to an API route or mailing list provider.
- **Navigation Scope**: All header, table-of-contents, and footer links target in-page section anchors (`#index`, `#detail`, `#materials`, `#situ`, `#notes`, `#desk`). Dedicated detail views exist only for **Item 002 (Nord lounge chair)**; items `001` and `003`–`006` are addable from the index table without individual detail sections.

---

## Future Improvements

- **Real Lead & Order Submission Routes**: Add Next.js Route Handlers (e.g., `/api/orders` and `/api/catalogue-request`) backed by persistent storage and server-side schema validation so order slips and postal requests are recorded reliably.
- **Persistent Cart State**: Sync `StoreProvider` cart state with `localStorage` (with hydration-safe mounting) so visitors keep their Order Slip across page refreshes.
- **Dedicated Piece Detail Views**: Add dynamic routes (`/pieces/[id]`) or an interactive piece switcher inside `ProductDetail` so every item (`001`–`006`) offers full specifications and joinery photography.
- **WCAG 2.2 AA Hardening**: Add focus trapping and focus restoration for `CartDrawer` and `Lightbox`, `aria-expanded` on the mobile burger toggle, and `aria-live="polite"` on `Toasts`.
- **SEO & Automated Testing**: Add OpenGraph/Twitter tags, `FurnitureStore` JSON-LD, `sitemap.ts`/`robots.ts`, and Playwright or Vitest coverage for cart calculations, form validation, and accordion/drawer interactions.

---

## Additional Information

- **Responsive Breakpoints**: Designed and styled across desktop (`> 1060px`), tablet (`<= 1060px` and `<= 900px` single-column stack and burger menu), and mobile (`<= 600px`) viewports.
- **Typography**: Self-hosted at build/runtime via `next/font/google` using **Archivo** and **IBM Plex Mono**.
- **Licensing**: No software license file (`LICENSE`) is currently included in this repository.
