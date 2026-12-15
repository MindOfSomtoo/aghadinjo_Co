# Grayham Ekejiuba & Co.

A mobile-first React + TypeScript law-firm website with a founder-focused hero, responsive navigation, configurable content and local assets. The firm, lawyer and contact information in this repository is fictional placeholder content and must be replaced before publication.

## Run locally

Use Node.js 20 or newer.

```sh
npm install
npm run dev
```

Production commands:

```sh
npm run build
npm run preview
npm run lint
npm run test:e2e
```

Playwright writes full-page responsive captures to `test-results/`. Install its Chromium browser once with `npx playwright install chromium` if needed.

## Content and configuration

Editable JSON lives in `src/config/`:

- `site.json`: firm identity, navigation, hero copy and contact details
- `founder.json`: founder biography, qualifications, contacts, portrait settings and visibility
- `associates.json`: team profiles; the founder is referenced by ID rather than duplicated
- `theme.json`: hero colors, height, alignment, typography and background
- `features.json`: section and interaction feature flags
- `content.json`: practice areas, metrics, insights and FAQs

All asset paths should be relative to `public/`. The app prefixes them with Vite's base URL, so assets work on GitHub Pages repository subpaths and custom domains.

## Replace the founder portrait

The current `public/images/hero/founder-placeholder.webp` is a locally generated illustration of a fictional Nigerian male lawyer. It is explicitly labelled as a placeholder and must not be represented as a real founder photograph.

For the real founder:

1. Prepare a professional standing/waist-up portrait, ideally with a transparent PNG or WebP background.
2. Save an optimized WebP as `public/images/hero/founder.webp`. Keep a PNG alternative if transparency quality is important.
3. Update `portraitImagePath`, `portraitAlt`, `isPlaceholder`, positioning, scale and focal point in `src/config/founder.json`.
4. Keep `placeholderImagePath` pointed at the local fallback. The image uses the fallback automatically if the primary image cannot load.
5. Replace all fictional biography, qualification and contact details before publication.

See `CONFIGURATION.md` for every hero field and recommended portrait export settings.

## Features

- Mobile-first 320px–2560px layout
- Accessible drawer navigation with Escape support, focus management and selection auto-close
- Eager, local WebP founder hero with dimensions and runtime fallback
- Responsive practice, team and insight grids
- Tappable phone, email and WhatsApp contact links
- Configurable floating WhatsApp button with safe-area spacing
- Lazy-loaded below-fold team images
- Responsive FAQ details and validated consultation form UI
- Relative asset deployment base and GitHub Pages workflow

## GitHub Pages

The included workflow deploys `dist` when `main` is updated. In repository settings, select **GitHub Actions** as the Pages source. `base: './'` keeps build output portable between project subpaths and custom domains.
