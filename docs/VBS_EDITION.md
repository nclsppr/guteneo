# guteneo by victor buck services — design edition

This document owns the **VBS edition**: a separately built presentation of the
Guteneo web application for Victor Buck Services, intended first for
`vbs.guteneo.com`. The repository owner requested it on 28 November 2026 and
approved its direction during the same session, including replacing the city
panorama with a drafting-room and post-office scene. It is a local candidate:
nothing has been deployed, and Victor Buck Services has not yet approved the
co-branding.

## What it is

- **Presentation only.** The edition reuses every page, route, component,
  fixture and authority of the web application. It changes no API, permission,
  role, price, channel, provider, consent, approval, MCP or native behavior.
- **A design preview first.** `npm run build:vbs` builds the browser-only
  fictional preview model described in [PUBLIC_PREVIEW.md](PUBLIC_PREVIEW.md)
  with the VBS presentation. Its Worker is the same assets-only preview Worker:
  every backend path and write method returns `403 PREVIEW_ONLY`, and it has no
  business binding, authentication, upload, payment or sending path.
- **Independent of VBS systems.** Guteneo remains an independent SaaS (see
  [AGENTS.md](../AGENTS.md)). The edition uses no VBS account, secret, API or
  server; the two official logo files are copied into this repository and
  served by the edition's own build, never hotlinked.
- **guteneo.com is unchanged.** The canonical build drops the edition's code,
  styles, fonts, logos and copy (measurements below).

## Positioning and facts

The edition presents Guteneo as a document dispatch SaaS for businesses (B2B)
and individuals (B2C), offered as "guteneo by victor buck services". Facts about
Victor Buck Services are attributed to VBS on the page and are never presented
as certifications of the Guteneo service:

| Fact shown | Source, as read on 28 November 2026 |
| --- | --- |
| Founded in Luxembourg in 2000; roots in funds and banking | victorbuckservices.com, "Who we are" |
| Licensed support PSF by the CSSF | victorbuckservices.com |
| ISO/IEC 27001:2022, ISO 22301:2019, private room in a certified Tier IV data centre | victorbuckservices.com, "Secure and resilient organization" |
| 100% subsidiary of the POST Luxembourg group | POST Group announcement of April 2025 (appointment of the VBS CEO); VBS site: "subsidiary of the POST group" |
| POST group turnover 2025: €985 million; employees 2025: 4,500+ | victorbuckservices.com, "In the POST Group" |

Refresh these figures from their sources before any publication and record the
date here. The page footnote states that they are published by Victor Buck
Services.

## Publication conditions

1. Written approval from Victor Buck Services for the co-branding, the logo
   use and the facts above.
2. Explicit authorization from the repository owner to deploy, as for every
   production change. `npm run deploy:vbs` publishes only a clean `main`
   synchronized with `origin/main` ([MAIN_RELEASE.md](MAIN_RELEASE.md)).
3. The edition stays non-indexable: the preview Worker answers
   `Disallow: /` and `X-Robots-Tag: noindex, nofollow` on any host other than
   `guteneo.com`, and canonical links point to guteneo.com.

## Architecture

| Piece | Source | Role |
| --- | --- | --- |
| Build constant | `__VBS_EDITION__` in `apps/web/vite.config.ts`, declared in `apps/web/src/vite-env.d.ts` | A literal in every module. Gate edition code with it directly: Rolldown does not propagate an imported constant across modules, so an imported flag would leave the edition's code in guteneo.com. |
| Edition resolution | `apps/web/edition-plugin.mjs` | `VITE_EDITION` accepts `guteneo` (default) or `vbs`; anything else fails the build. |
| Edition stylesheet | `virtual:guteneo-edition.css` → `apps/web/src/edition-vbs.css` or the empty `edition-guteneo.css` | Tokens (both themes through `light-dark()`), typography, bands, sketches, glyphs, workspace and motion. Imported last by `main.tsx`, so it is in the first stylesheet of every prerendered page. |
| Edition public files | `apps/web/editions/vbs/public/` | Served at the site root by the dev server and emitted by the VBS build only (the two VBS logos). |
| HTML shell | `transformEditionHtml` | Adds `data-edition="vbs"` and the navy `theme-color` `#003595`; `scripts/build-public-pages.mjs` keeps the marker on every prerendered page and locale. |
| Edition copy | `apps/web/src/locales/messages-vbs-edition.json` → `locales/runtime/edition-vbs-{fr,en,de,lb}.json` | Loaded only by the VBS bundle and its SSR. The generator refuses a string that already exists in the ordinary catalogs. |
| Release profile | `releaseProfiles.vbs` in `scripts/release-source.mjs`; `scripts/build-vbs.mjs`; `wrangler.vbs.jsonc` | `dist/vbs`, mode `vbs-design-preview`, Worker `guteneo-vbs` on the custom domain `vbs.guteneo.com`. `build-preview.mjs` and `build-live.mjs` set the edition explicitly, so a shell variable cannot rebrand them. |

The [application contract](WEB_APPLICATIONS.md) owns file ownership: the two
edition stylesheets are design-system files; the brand pieces (`vbs-brand.tsx`,
`guteneo-icons.tsx`, `blueprint-sketches.tsx`) are shared; the homepage and
public pieces (`vbs-homepage.tsx`, `vbs-public.tsx`) belong to the public site.

## Visual system

- **Palette.** VBS navy `#003595`, electric pink `#e31c79` (buttons:
  `#d81b72` for 4.85:1 with white text), cyan `#06e1ff` and a sky blue. Pink is
  reserved for calls to action, the active header link and section rules; the
  glyphs and sketches use only dark and light blue.
- **Typography.** Montserrat (variable, OFL, `@fontsource-variable/montserrat`)
  for headings, with a metric-matched Arial fallback so the swap barely moves a
  line. The lowercase EB Garamond `guteneo` wordmark, Garamond italics in
  headings and IBM Plex for the interface keep Guteneo's voice.
- **Brand.** The guteneo portrait and wordmark keep their ink/ivory rules
  ([BRAND_IDENTITY.md](BRAND_IDENTITY.md)). The official VBS logo (blue on light
  surfaces, white on navy and in dark mode) appears in the public header, the
  homepage, the shared footer band and the workspace sidebar.
- **Navy bands.** Every public page opens on a navy band with a drafting grid
  and its architect sketch; each application home (Correspondence overview,
  Studio templates, Administration overview, My documents) opens on a compact
  band through `PageHeading`'s `sketch` property, ignored by guteneo.com.
- **Architect sketches.** `blueprint-sketches.tsx`: edges that overshoot their
  corners, dashed construction lines, dimension lines with neutral numbers
  (A4 210 × 297, A1 841 × 594), registration marks. They are decorative
  (`aria-hidden`); every fact stays in HTML.
- **Workshop scene.** The homepage closing keeps its invitation, first-dispatch
  action, large stamp, postmark and swallows; the city panorama is replaced by
  a sorting cabinet, drawing board, framed stamps, a Luxembourg postmark with
  cancellation waves and a rubber stamp. guteneo.com keeps the panorama.
- **Duotone glyphs.** `guteneo-icons.tsx`: 41 glyphs on a 24-unit grid, dark
  blue line and light blue tone, with the tone printed slightly off register at
  display sizes. They replace Phosphor icons in the workspace navigation and
  application switcher of the edition only.
- **Drafting room.** Workspace pages sit on graph paper; page titles carry a
  dimension line, figures carry printer's crop marks, loading skeletons are
  dashed wireframes, the active navigation entry is solid navy and the frame's
  creation action is pink.

## Motion

The edition follows Emil Kowalski's published guidance
([emilkowalski/skills](https://github.com/emilkowalski/skills), MIT, read on 28
November 2026):

- tokens `--motion-ease-out: cubic-bezier(0.23, 1, 0.32, 1)`,
  `--motion-ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`; plain `ease` for
  colour changes;
- only `transform` and `opacity` move; interface transitions stay under
  300 ms; buttons press to `scale(0.97)` in 160 ms;
- hover motion only under `(hover: hover) and (pointer: fine)`;
- menus (resource menu, application switcher, account menu, mobile menu) grow
  from their trigger with `@starting-style`; closing is instant;
- the homepage hero's secondary content rises once in 300 ms with 50–40 ms
  steps; the title does not move, so first content is unaffected;
- groups below the fold rise once when they enter the viewport
  (`useRevealOnce`, IntersectionObserver), content staying visible without
  JavaScript;
- sketches draw themselves (1.2 s, ease-in-out) on page bands, or with the
  scroll where scroll-driven animation is supported;
- public page changes crossfade through a view transition with the header kept
  in place (`public-navigation.ts`), edition only;
- nothing animates for the command palette or navigation between workspace
  pages (frequent and keyboard actions), and reduced motion removes movement.

## Qualification — 28 November 2026, local candidate

Environment: macOS, Node 24.18.0, Vite 8.3.5 (Rolldown), Playwright 1.64.1
with its bundled Chromium and WebKit, local `wrangler dev` of the preview
Worker. These are local checks of an unpublished source; they establish no
deployment, hosted CI, physical-device or VBS approval evidence.

- `npx playwright test --config playwright.vbs.config.ts`: 52 passed, 2
  intentionally skipped (desktop Chromium and iPhone 13 WebKit), covering the
  edition marker, self-hosted logos and no request to VBS hosts, zero backend
  requests, the band sketch on every public path, the footer endorsement, no
  horizontal overflow, Luxembourgish and German copy, the white logo in dark
  mode, still sketches under reduced motion, navigation through the page
  transition and the workspace signature, glyphs and home band.
- `tests/unit/vbs-edition.test.ts` (7 tests): edition resolution, shell
  marking, byte-for-byte logos against their provenance, catalog completeness
  and no redefinition, French punctuation, sketch coverage, glyph geometry.
- `tests/security/public-pages.test.mjs` and
  `tests/security/main-only-release.test.mjs` cover the prerendered marker and
  the separate release profile (85 release tests passed).

Bundle measurement (public preview builds, gzip level 9, same machine):

| Build | First load | All JS (gzip) | All CSS (gzip) |
| --- | --- | --- | --- |
| `main` at 49d1db2b | 50 files, 409.6 KiB | 10,392.4 KiB | 81.0 KiB |
| This branch, guteneo edition | 50 files, 410.0 KiB | 10,392.8 KiB | 81.0 KiB |
| This branch, VBS edition | 51 files, 462.0 KiB | 10,407.5 KiB | 86.7 KiB |

The canonical first load grows by 0.4 KiB gzip (edition hooks that fold
away). One shared chunk keeps the generated file name `blueprint-sketches-*.js`
although it contains only authentication-navigation code: a Rolldown naming
artifact, not edition code. The VBS edition adds 52 KiB gzip to the first load,
of which 37.1 KiB is the preloaded Montserrat font.

## Known gaps

- Not deployed; no `vbs.guteneo.com` DNS, certificate or served-bytes evidence.
- Victor Buck Services' approval of the co-branding and figures is pending.
- Belvédère, the native iOS app, transactional email and Auth0 pages keep the
  canonical brand.
- Physical-device Safari and assistive-technology runs were not performed.
