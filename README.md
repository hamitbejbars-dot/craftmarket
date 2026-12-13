# CraftMarket

Demonstration marketplace of handmade products (ceramics, textile, woodwork, jewelry, candles).
Final project for the course "Introduction to Web Design" — NKU "Manash Kozybayev North Kazakhstan University", International Campus.

**Live site (Vercel):** https://craftmarket-weld.vercel.app  <!-- replace after deployment -->

## Purpose
Show how a small online shop interface can be built with semantic HTML, a Tailwind-based visual system, responsive layouts and React state. There is no backend and no real payment: all data lives in a typed TypeScript array.

## Features
- Catalogue of 13 handmade products with category badges
- Search by product name or maker
- Category filter, "Only favorites" toggle and sorting by price
- Favorites list and demonstration basket with counters and total
- Product details modal (Escape closes it, focus moves into it)
- Empty states for no results and no favorites
- Mobile navigation menu, mobile-first layout from 360 px
- Keyboard accessible controls with visible focus, labelled form fields, alt text on all images

## Technologies
Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, CSS custom properties.

## Local installation
```bash
git clone https://github.com/hamitbejbars-dot/craftmarket.git
cd craftmarket
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Project structure
```
app/         layout, page, globals.css (tokens and base rules)
components/  Header, Hero, CategoryTiles, Marketplace, ProductCard, ProductModal, MakerProfile, Benefits, Footer, Button, SectionTitle
data/        typed products array
public/      generated SVG product illustrations
scripts/     gen-images.mjs — generates the illustrations
```

## Author
Baikanov Sanzhar Timurovich, group ISUUS-25-1
