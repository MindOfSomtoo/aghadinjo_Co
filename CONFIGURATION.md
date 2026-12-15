# Configuration Guide

The site has no founder text duplicated in React components. Update the JSON files in `src/config/`; build after changes to validate them.

## Founder

Edit `src/config/founder.json`:

- `id`: stable shared reference used by `associates.json`
- `fullName`, `professionalTitle`, `position`: displayed identity
- `qualifications`: array of professional credentials
- `shortBiography`, `fullBiography`: profile copy for future profile uses
- `portraitImagePath`: primary local image path relative to `public/`
- `portraitAlt`: useful, accurate alternative text; never expose placeholder use as a real identity
- `placeholderImagePath`: local fallback shown if the primary image fails
- `isPlaceholder`: controls the visible fictional-placeholder label and profile disclaimer
- `portraitVisible`, `nameVisible`, `titleVisible`: founder-specific visibility switches
- `phoneNumber`, `emailAddress`, `whatsappNumber`, `linkedinUrl`: founder contact values
- `desktopImagePosition`, `mobileImagePosition`: framing keywords used in each layout
- `imageScale`: multiplier such as `1`; avoid values that crop the subject unnecessarily
- `imageFocalPoint`: CSS object-position values such as `50% 38%`

The included founder is fictional. In `associates.json`, the founder is represented by `{ "id": "founder-nnamdi-okoye", "founderReference": true }` so the same data is not duplicated.

## Portrait preparation

A transparent PNG or WebP will blend best into the hero. Use a standing waist-up or three-quarter-length source with natural shoulders and folded-arm pose, professional dark tailoring, and room at the top and sides. Preserve the original aspect ratio.

Recommended exports:

- WebP, 720–1200px wide
- quality 80–88
- transparent background or a background close to the configured hero color
- no embedded text unless it is intentionally part of the image

Replace `public/images/hero/founder-placeholder.webp`, or preferably add the verified portrait under a new filename and update `portraitImagePath`. Leave `placeholderImagePath` available as the local error fallback. Change `isPlaceholder` to `false` only after replacing the fictional information.

## Hero layout and appearance

Edit `src/config/theme.json`:

- `heroBackgroundColor`, `heroTextColor`, `heroAccentColor`: CSS color values
- `heroMinimumHeight`: a CSS length such as `760px`
- `desktopPortraitWidth`: desktop column allocation such as `45%`
- `mobilePortraitMaxHeight`: a CSS height such as `420px`
- `portraitAlignment`: visual alignment of the portrait
- `desktopContentAlignment`, `mobileContentAlignment`: `left`, `center`, or `right`
- `heroTypographyScale`: main-headline multiplier
- `heroBackgroundImage`: optional local path relative to `public/`; use an empty string for none
- `heroBackgroundOverlay`: optional CSS gradient/background; use an empty string for none

Hero heading, introduction and CTA labels/targets are controlled by `hero` in `src/config/site.json`. Keep headlines concise so the mobile call to action remains early in the first screen.

## Feature flags

Edit `src/config/features.json`:

- `showFounderPortrait`, `showFounderName`, `showFounderTitle`
- `showSecondaryHeroButton`
- `enableStickyNavigation`
- `enableMobileWhatsappButton`
- `showPracticeAreas`, `showPeople`, `showInsights`, `showFaq`, `showContact`

Disabled React sections are not rendered, so they leave no empty layout region.

## Firm and WhatsApp details

Edit `src/config/site.json`. WhatsApp numbers must contain country code and digits only, for example `2348012345678`. `whatsappDefaultMessage` is URL-encoded automatically. The floating button respects device safe-area insets and can be disabled without code changes.

## Deployment paths

Store images in `public/images/`, then enter the path without a leading slash, such as `images/hero/founder.webp`. The app resolves this against Vite's base URL. The production configuration uses `base: './'` and the Pages workflow uploads `dist`, supporting repository subpaths and custom domains.

## Responsive verification

The Playwright suite checks 320, 375, 390, 414, 768, 1024, 1440, 1920 and 2560px viewports for horizontal overflow and captures full-page screenshots. It also verifies the mobile drawer, Escape/focus behavior, contact links, local portrait fallback, portrait source and long business/associate-name wrapping. Run `npm run build && npm run test:e2e` after configuration changes.
