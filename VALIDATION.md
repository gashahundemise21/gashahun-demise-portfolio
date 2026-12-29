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

## Tool strip motion — 29 December 2026

- Requested by the owner: the frameworks and libraries should move horizontally. The strip already scrolled at 59 px/s but stopped under the mouse. It now moves at 102 px/s, keeps moving under the mouse, and pauses on a click. Nothing else changed.
- `npm run lint`, `npm run typecheck`, `npm test` (3), `npm run build`: pass. `npm run test:browser`: every check passes, run in parallel parts with Chromium, with new checks for the strip. `npm run test:metadata`: pass; CLS 0, LCP 164 ms.

## Skill map and motion — 29 December 2026

- Skill map, running light on the process steps, and current-section markers in the header and left margin.
- `npm run lint`, `npm run typecheck`, `npm test` (3), `npm run build`: pass. `npm run test:browser`: every check passes, run in parallel parts with Chromium, with zero axe WCAG A/AA violations on 11 routes in both themes. New checks: the map tours, stops when an area is chosen and resumes on Play; the section markers follow the reader; reduced motion stops the tour and the running light.
- `npm run test:metadata`: pass. Local desktop observation: CLS 0, LCP 188 ms.
- Screenshots reviewed in Night at 360, 390, 1280, 1440 and 1920 px and in Day at 1366 px.

## Password generator demo — 29 December 2026

- `npm run lint`, `npm run typecheck`, `npm test` (9), `npm run build`: pass. New unit tests cover every length from 4 to 64, chosen types only, look-alikes, repeats, even random numbers, rejected biased values, no use of `Math.random` for a password, and the strength rules.
- `npm run test:browser`: every check passes, run in parallel parts with Chromium, with zero axe WCAG A/AA violations on 11 routes in both themes. New checks: generate, copy, change length and types, clear, and no request or storage while the demo is used.
- Screenshots reviewed in Night at 390 and 1366 px and in Day at 360 and 1366 px.

## Tool logos — 29 December 2026

- `npm run lint`, `npm run typecheck`, `npm test` (10), `npm run build`: pass. A new test checks that every skill named in `lib/logos.ts` exists and that every logo file is present and used.
- `npm run test:browser`: every check passes, run in parallel parts with Chromium, with zero axe WCAG A/AA violations on 11 routes in both themes. New checks: every logo in the strip loads, Day and Night show the right files, and the toolkit lists every name.
- Screenshots reviewed in Night at 390 and 1366 px and in Day at 1366 px.

## Names in the moving strip — 29 December 2026

- `npm run lint`, `npm run typecheck`, `npm test` (10), `npm run build`: pass.
- `npm run test:browser`: every check passes, run in parallel parts with Chromium. New checks: with the mouse at rest, only the logo passing under it shows its name; the name changes as the logos pass; no name stays after the mouse leaves; all 31 logos have their own name.
- Touch at 390 px, by script: a tap pauses the strip and shows the name, a tap on another logo shows that one, and a second tap on it starts the strip again.

## Name colours and headline — 29 December 2026

- `npm run lint`, `npm run typecheck`, `npm test` (10), `npm run build`: pass.
- `npm run test:browser`: every check passes, run in parallel parts with Chromium. New checks: the exact headline, the colours of the name move, and they stay still under reduced motion.
- Screenshots reviewed at 320, 390 and 1366 px, and the name at eight points of the colour loop in both themes.

## Clock in the top bar — 29 December 2026

- `npm run lint`, `npm run typecheck`, `npm test` (10), `npm run build`: pass.
- `npm run test:browser`: every check passes, run in parallel parts with Chromium. New checks: the clock follows "Email me" and shows the time in Addis Ababa.
- The top bar measured at 14 widths from 320 to 1920 px: one row, nothing overlapping, no horizontal overflow.

## Professional polish — 29 December 2026

- `npm run lint`, `npm run typecheck`, `npm test` (10), `npm run build`: pass.
- `npm run test:browser`: every check passes, run in parallel parts with Chromium, with zero axe WCAG A/AA violations on 11 routes in both themes. The clock check now expects AM/PM.
- The top bar measured at 16 widths from 320 to 1920 px: one row, no horizontal overflow. Full pages reviewed at 390 and 1366 px, and the share card at 1200 × 630.
