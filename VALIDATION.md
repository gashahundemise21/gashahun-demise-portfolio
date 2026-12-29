# Validation — 9 October 2026

- npm install: successful; exact versions pinned and package-lock synchronized.
- npm run lint: passed, no warnings.
- npm run typecheck: passed.
- npm test: 2 tests passed.
- npm run build: passed; 11 generated static pages/assets including three project pages.
- npm run test:browser: passed in Chrome. Desktop and widths 375, 390, 768, 1024; no horizontal overflow; mobile navigation; project and privacy routes; custom 404; reduced motion; keyboard skip link; Open Graph image; sitemap; robots; no browser page errors.
- axe WCAG 2 A/AA and 2.1 AA checks: zero violations on the tested homepage, project pages, privacy page, and mobile homepage. Automated checks do not replace human accessibility review.
- npm run test:metadata: passed. Canonical URL, title, social metadata, Person schema, security headers, local analytics disabled.
- Local desktop performance observation: CLS 0, LCP 776 ms, 12 resources. Local Chrome observation only, not a field Core Web Vitals or Lighthouse result.
- Production-only npm audit: zero reported vulnerabilities. Full audit: five high development-only findings in the ESLint glob dependency chain; no patched braces version exists for GHSA-vfj7-8cjw-p6xm. See README.
- Nine public GitHub profile/repository/source links returned HTTP 200. LinkedIn returned its automated-request block (999), so profile contents could not be verified.
- Screenshots were visually reviewed at desktop and mobile layouts.

Vercel analytics is active. The real dashboard was observed with 1 visitor and 2 page views in the selected period. Counts may include owner/setup/test traffic.

## Deployment verification

- Preview dpl_HDAHEszSbK7mJTkvo9gUVMMxRv5Q: READY. Authenticated homepage request returned 200 with expected content and the production canonical origin.
- Production dpl_GuEUcVxpm22toAUsPUqqERqG8hgT: READY, target production, aliased to https://gashahun-demise-portfolio.vercel.app.
- An unauthenticated production Chrome session verified five pages, canonical URLs, sitemap, robots, social image, icon, mobile navigation and no page errors. Axe reported zero A/AA violations on the five pages.
- The deployed @vercel/analytics/next 2.0.1 script loaded from the provisioned analytics route with HTTP 200. Browser console logs were empty. Dashboard activation is confirmed with real reporting; no visitor identities are inferred.
- Initial Vercel deployment failed after build because the project defaulted to a generic static output directory. Explicit nextjs framework configuration in vercel.json corrected it; preview and production then completed successfully.
- On continuation, the Vercel Git settings confirmed that gashahundemise21/gashahun-demise-portfolio is connected to the project.

- Analytics activation was completed through the owner’s dashboard interaction. The real Production / Last 7 Days report showed 1 visitor, 2 page views and 1 online during verification. These are transient dashboard observations, not website counters or evidence of recruiter activity.
- The connected GitHub repository triggered a subsequent Ready production deployment for the documentation commit (gashahun-demise-portfolio-6f80dl7ug-gashahundemise21.vercel.app). Automatic deployment wiring is verified.
- No account setup or deployment permission blocker remains. Custom events stay disabled on Hobby.

## Resume and email update — 9 October 2026

- Contact email changed to gashahundemise21@gmail.com at the owner's request.
- Supplied one-page resume published unchanged with hero/contact download links.
- SHA-256 of source and public PDF: adb815502509d088dc344ebfe5ff2f06ba00a80646ae4a22cf819c8c5c99aa46.
- Lint, TypeScript, two content tests and production build passed.
- Chrome verified PDF HTTP 200, application/pdf, attachment header, expected download filename, and exact downloaded bytes. Updated mailto links, responsive layouts, mobile menu and axe checks passed.

## Redesign — 29 October 2026 (local only; not deployed)

- Next.js upgraded 16.4.0 → 16.4.3 (and eslint-config-next) after `npm audit --omit=dev` reported critical advisories GHSA-2464-fhr4-w9xw, GHSA-p3m5-59mp-jv5r and GHSA-673q-mjm6-r5xr for 16.0.0–16.4.0. Production audit afterwards: 0 vulnerabilities.
- `npm run lint`, `npm run typecheck`: pass. `npm test`: content checks (no unpublished figures, no private links, resume config).
- `npm run build`: pass, 14 static routes.
- `npm run test:browser` (installed Chrome, production server): 8 routes in light and dark with zero axe WCAG 2 A/AA / 2.1 AA violations; internal links and anchors resolve; legacy URLs return 308 to their new locations; no horizontal overflow at 360/390/768/1024 on home, research and a case study; mobile menu and Escape focus return; reduced motion; 404; skip link; OG image, sitemap, robots; no page or console errors.
- `npm run test:metadata`: pass. Local desktop observation: CLS 0, LCP 280 ms, 16 resources (local Chrome only, not field data).
- Screenshots reviewed at 1440 px (light and dark) and 390 px.

## Resume update — 10 December 2026

- Content updated from the owner's 24 November 2026 resume (see AUDIT.md): Tensium and AfterQuery experience, two new project pages, a second certification, AI-evaluation skills and positioning.
- Next.js and eslint-config-next 16.4.3 → 16.5.1 after `npm audit --omit=dev` reported moderate advisories for next 16.0.0–16.4.4 (GHSA-mfr8-8qww-v76h, GHSA-vc7v-qv4w-wrv8, GHSA-7qx7-33qx-rqx2, GHSA-f3mh-rxg3-f5g2, GHSA-pc58-hwjq-p385, GHSA-rhh4-g77r-r9qj, GHSA-vvgp-ww4w-46vf). Production audit afterwards: 0 vulnerabilities.
- `npm run lint`, `npm run typecheck`: pass. `npm test`: 3 content checks pass (now also blocking the resume's `97.5` study figure).
- `npm run build`: pass, 16 static routes including `/projects/evaluation-dashboard` and `/projects/data-validation-toolkit`.
- All public routes, the OG image and the sitemap returned 200 from the local production server.
- `npm run test:metadata` and `npm run test:browser`: pass (8 routes in light and dark with zero axe WCAG A/AA violations, links and anchors, redirects, no overflow at 360–1024 px, mobile menu, 404, OG image, sitemap, robots, no page errors).
- Desktop screenshots of the hero, about, experience, skills, education and a new case study were reviewed.

## Redesign — 15 December 2026 (local only; not deployed)

- Dark theme (Inter + JetBrains Mono, teal/coral palette shared with the GitHub profile artwork). New home structure: hero → track record → capabilities → experience and education → selected work (research first) → process → contact. Live Addis Ababa clock, scroll progress bar, new social card.
- `npm run lint`, `npm run typecheck`: pass. `npm test`: 3 content checks pass.
- `npm run build`: pass, 16 static routes.
- `npm run test:browser`: pass (8 routes in light and dark color-scheme with zero axe WCAG A/AA violations, links and anchors, legacy redirects, no overflow at 360–1024 px, mobile menu, 404, skip link, OG image, sitemap, robots, no page errors). The "Return home" step now waits for its navigation before moving on; it raced once.
- `npm run test:metadata`: pass with the new title "Gashahun Demise | AI Engineer & Computer Vision Researcher". Local desktop observation: CLS 0, LCP 72 ms.
- Home page `<main>` text: 1,013 words live → 726 visible (855 with the collapsed toolkit open).
- Screenshots reviewed at 1440 px and 390 px; case study and project index pages checked at 1440 px.

## Day / Night theme — 15 December 2026

- Added a Day / Night switch in the header. With no stored choice the site follows the system theme; the choice is saved in `localStorage` and applied by a `<head>` script before first paint.
- Day palette keeps AA contrast: accent #0b7a61, coral #b3391f, muted #5b6772 on #f9fafb–#eef2f3 surfaces.
- `npm run lint`, `npm run typecheck`, `npm test` (3), `npm run build` (16 routes): pass.
- `npm run test:browser`: pass. All 8 routes are checked by axe in both themes (each context now asserts `data-theme` matches the system scheme), plus switching Day → Night → Day, the pressed state, and persistence across a reload.
- `npm run test:metadata`: pass. Local desktop observation: CLS 0, LCP 88 ms.
- Screenshots reviewed in both themes at 1440 px and in Day at 390 px.

## Visual polish — 15 December 2026

- Space Grotesk headings; animated hero field with a "Currently" panel; tool strip; count-up stats with tick meters; capability icons with a pointer spotlight; experience timeline; per-project card illustrations; scroll reveals with a staggered order.
- `npm run lint`, `npm run typecheck`, `npm test` (3), `npm run build` (16 routes): pass.
- `npm run test:browser`: pass. The suite now scrolls each page through (instantly, since the site scrolls smoothly) before running axe and taking screenshots, and checks that reduced motion shows every section without scrolling. Zero axe WCAG A/AA violations on 8 routes in both themes, and no page errors.
- Fixed during testing: the hero canvas could read a frame timestamp a few ms before its start time, giving a negative index on the first frame. Elapsed time is now clamped at zero.
- `npm run test:metadata`: pass. Local desktop observation: CLS 0, LCP 80 ms.
- Screenshots reviewed in Day and Night at 1440 px and 390 px. On narrow screens the hero viewfinder is not drawn, so it never sits on the headline.
- After deploy, a scan of the live HTML found `97.5`, `1.37` and `510` inside unrounded SVG coordinates in the card illustrations (not the study figures). Coordinates are now rounded to one decimal, and `test:browser` checks every rendered route for the withheld strings, not just the source.

## 3D artwork and portrait — 29 December 2026

- Blender hero turntable (21 frames × Day/Night) with the owner's portrait, a scene per project on the work cards and case studies, the "Currently" bar and a new social card.
- `npm run lint`, `npm run typecheck`, `npm test` (4), `npm run build` (19 pages): pass. The new content test checks that the configured portrait exists and that every project has artwork in both themes.
- `npm run test:browser`: every check passes, with zero axe WCAG A/AA violations on 11 routes in both themes. It was run in parallel parts with Chromium, because Chrome is not installed in the build container. New checks: artwork loads on every route, the sculpture turns towards the pointer, and reduced motion requests no turntable frames.
- `npm run test:metadata`: pass. Local desktop observation: CLS 0, LCP 152 ms.
- Image weight: a phone, or a visitor with reduced motion, gets one hero still of about 50 KB plus the portrait. On desktop the turntable adds about 1 MB for the active theme, loaded after the page.
- Fixed during testing: the turntable's state class was called `live`, which clashed with the status dot. Under `/art/`, files are now cached for a day.
- Screenshots reviewed in Day and Night at 1440 px, in Day at 820 px, and in both themes at 390 px.

## Professional redesign — 29 December 2026

- One typeface, neutral palette with one accent, circular portrait, real project media, a plain list for the other projects, and a new social card and icon.
- `npm run lint`, `npm run typecheck`, `npm test` (4), `npm run build` (19 pages): pass. The fourth content test now checks that the portrait and project media exist and that dataset images are credited.
- `npm run test:browser`: every check passes, with zero axe WCAG A/AA violations on 11 routes in both themes. It was run in parallel parts with Chromium, because Chrome is not installed in the build container. New checks: the portrait is a circle, every image loads, and the tracker clip has controls and does not autoplay.
- `npm run test:metadata`: pass. Local desktop observation: CLS 0, LCP 124 ms.
- Fixed during testing: the image cache kept serving the previous photo crop under the same file name, so the photo has a new name.
- Screenshots reviewed in Day and Night at 1440 px and in Night at 390 px.
