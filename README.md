# Meera Verma — Practical Learning Landing Page

A responsive, accessible single-page marketing landing page built with React, Vite, and Tailwind CSS.

## Setup & Commands

Requires Node.js 22 LTS and npm.

```bash
npm install
npm run dev
npm run build
npm run preview
```

- **Build command:** `npm run build`
- **Output directory:** `dist`

## Dependencies

- `react` (`^18.3.1`), `react-dom` (`^18.3.1`)
- `vite` (`^5.4.0`), `@vitejs/plugin-react` (`^4.3.0`)
- `tailwindcss` (`^3.4.17`), `postcss` (`^8.4.49`), `autoprefixer` (`^10.4.20`)

## Component Structure

- `src/App.jsx` — Composes the page layout using `src/content.json`.
- `src/components/Header.jsx` — Brand mark (`/logo.svg`), desktop navigation, and accessible collapsible mobile menu (`aria-expanded`, `aria-controls`).
- `src/components/Hero.jsx` — Two-column desktop / single-column mobile hero panel with eyebrow, `h1`, intro copy, CTA, and `/hero.svg`.
- `src/components/Features.jsx` — Benefits section mapping `content.features` into a 1/2/3-column responsive grid.
- `src/components/FeatureCard.jsx` — Reusable numbered benefit card.
- `src/components/ClosingCta.jsx` — Closing call-to-action panel (`#get-started`) linking to `#features`.
- `src/components/Footer.jsx` — Semantic footer with supplied brand copy.

## Verification & Checks

- **Production build:** `npm run build` completed with 0 errors (`dist/index.html`, `dist/assets/index-B1gF7MrC.css`, `dist/assets/index-C_1H2cdx.js`).
- **Responsive layout:** Fluid `max-w-[1240px]` container with `overflow-x-hidden` on `body`, 1-column mobile (`320px`/`390px`), 2-column tablet (`768px`) feature grid, and 2-column hero / 3-column feature grid on desktop (`1440px`).
- **Accessibility:** Semantic `<header>`, `<main>`, `<section>`, `<article>`, and `<footer>` landmarks; logical `h1` → `h2` → `h3` heading hierarchy; visible `focus-visible` ring on links and buttons; meaningful `alt` text on `/hero.svg`; accessible mobile menu toggle.
- **Limitations:** Live browser viewport rendering and interactive screenshot capture were not run in this environment; verify visually via `npm run preview` before final submission.
