# ATSIRAYA — Pure Nature, Global Essence.

B2B company profile, product catalogue, and inquiry website for **ATSIRAYA**, presenting **Java Citronella Oil** from Indonesia to international buyers (initial project focus: India).

> **Prototype notice:** This project uses illustrative botanical placeholder imagery, placeholder business contact details, and a client-side simulated inquiry form. No live email server, payment gateway, or retail checkout is included.

## Tech Stack
- **React 18** + **TypeScript**
- **Vite 5**
- **Tailwind CSS 3**
- **React Router DOM 6**
- **Lucide React**
- Google Fonts: **Cormorant Garamond** & **Lato**

## Pages
1. **Home** (`/`)
2. **About Us** (`/about`)
3. **Our Product** (`/products`)
4. **Product Details** (`/products/java-citronella-oil`)
5. **Applications** (`/applications`)
6. **Quality & Documents** (`/quality`)
7. **Contact Us** (`/contact`)

## Quick Start (Requires Node.js 18+ LTS)
```bash
npm install
npm run dev
```

For production typecheck and build:
```bash
npm run typecheck
npm run build
npm run preview
```

## Replacing Temporary Images
All imagery is centralized in `src/assets/images/` and mapped through `src/data/images.ts`:
- `hero-citronella.jpg` (16:9 widescreen hero)
- `product-citronella-oil.jpg` (3:4 / 4:5 portrait)
- `story-botanical-origin.jpg` (3:4 / 4:5 portrait)
- `app-fragrance.jpg` (3:4 / 4:5 portrait)
- `app-cosmetics.jpg` (3:4 / 4:5 portrait)
- `app-aromatherapy.jpg` (3:4 / 4:5 portrait)
- `app-distribution.jpg` (3:4 / 4:5 portrait)

To update with official photographs, replace the files in `src/assets/images/` and update alt text, captions, and `isIllustrative: false` inside `src/data/images.ts`.

## Connecting a Live Inquiry Backend
The Business Inquiry Form submission logic is isolated in `submitInquiryPrototype()` inside `src/components/sections/InquiryForm.tsx`. Replace that adapter with a `fetch()` call to your preferred email API, CRM webhook, or form service when ready for launch.
