# guteneo by victor buck services

The edition at `vbs.guteneo.com` presents Guteneo's public site, Correspondence, Studio, My documents and Administration in the Victor Buck Services visual identity. Customers use their existing Guteneo account, workspace data, prices and approval flows. Guteneo operates both web origins. The edition has no dependency on a Victor Buck Services account, server or credential.

On 28 November 2026 the repository owner confirmed VBS approval of the co-branding in the release conversation and authorized publication. That confirmation concerns use of the brand. Consent to approve a customer dispatch or purchase comes from the person or bounded mandate authorized for that operation.

## Customer journey and access

1. A visitor opens a localized public page and can change language or appearance. The first-dispatch action opens canonical Guteneo sign-in with the requested workspace destination.
2. Auth0 completes the existing transaction on `guteneo.com/auth/callback`. The session cookie stays on that host. The canonical `/auth/vbs` bridge then returns the browser to the edition with a bounded workspace route. Both ends filter the route before carrying it across sign-in. A valid personal-document entry returns to that personal space.
3. The edition requests the customer's current personal or workspace session before showing private data. An administrator manages their workspace, billing and members. A supervisor's approval and reporting permissions are independent. An operator prepares communications. An observer reads permitted records. Personal document access requires the corresponding personal session.
4. Browser reads and writes use the shared production API. The server rechecks membership, CSRF on writes, immutable approval, cost and provider availability. Changing accounts or workspaces revalidates the session and permissions. A Stripe billing portal opened from this edition returns to its billing page.
5. A failed or expired login returns through the existing recovery flow. The user signs in again before resuming private work. Restoring the route does not submit an action. Signing out ends the session on the canonical service.

Belvédère uses its dedicated platform host and authority. Team invitations, recipient links, Auth0, REST clients, MCP, native clients and provider callbacks keep their established origins. The [role matrix](WORKSPACE_ROLES.md) and [web application contract](WEB_APPLICATIONS.md) own each operation's authority.

## Architecture

| Component | Responsibility |
| --- | --- |
| `apps/web/edition-plugin.mjs`, Vite and `__VBS_EDITION__` | Choose the edition at build time, emit its own stylesheet, local fonts and two unchanged official logo assets, and mark prerendered HTML with `data-edition="vbs"`. Keep canonical branding in the regular build. |
| `apps/web/src/locales/messages-vbs-edition.json` | The French keys and English, German and Luxembourgish translations belong to edition-specific catalogs used in both browser and server rendering. The generator checks against ordinary copy. |
| `apps/web/src/service-origin.ts` | Use the canonical HTTPS API in the production edition. Credentialed API calls reject redirects. The dev server may address a configured port on the same loopback hostname for local qualification. |
| `apps/api/src/experience-origin.ts`, `auth.ts` and `packages/contracts/src/browser-return.ts` | Validate the exact configured `VBS_ORIGIN`, origin-bound API access, canonical sign-in and bounded return. The VBS grant is independent of Gare. It covers browser API calls, excluding the upload capability and developer-token endpoint. No bearer header is permitted by the browser preflight. |
| `apps/preview/src/vbs.ts` and `wrangler.vbs.jsonc` | Serve the edition from the `guteneo-vbs` Worker with one asset binding. Production backend paths and writes sent to this host return 404. The Worker serves the private app shell and sends an invitation entry to the canonical host. Its robots policy excludes indexing. |
| `videos/guteneo-film/src/vbs/`, `scripts/render-vbs.mjs`, `packages/contracts/src/public-videos-vbs.json` and `apps/preview/src/vbs-video-manifest.json` | Render the edition's twelve films on the qualified narration timelines and copy the published canonical soundtrack packet for packet. The catalogue lists their paths, the canonical captions and durations; the manifest records their exact sizes and hashes for byte ranges. Only the VBS build ships these films, and it drops the canonical films it does not play. |
| `scripts/build-vbs.mjs` and `scripts/release-source.mjs` | Produce `dist/vbs` in `vbs-production` mode. A separate fixture output goes to `dist/vbs-fixture` in `vbs-design-preview` mode. The canonical build explicitly sets its own edition. |

The VBS frontend has no database, queue, session secret or provider binding. Its CSP permits the canonical service for API reads and authenticated images. The canonical API grants credentialed requests to the configured edition origin alone in addition to its existing Gare contract. The browser never shares a parent-domain cookie.

## Visual system

The full-screen splash places the headline and actions above an architect's elevation of a post office. The building, the drafting table, the letterbox and the sorting room share one scale, and email, fax and post routes leave its door. The drawing takes the room left in the first screen and keeps its proportions. Wide screens show every station and may trim its empty margins; narrow screens enlarge the building with its email and fax routes. The whole building stays in the first screen in every language. The header and the splash copy share the 1,440 px frame and open to the full width together from 2,400 px. The heading and actions remain readable when the drawing is still.

Navy, pink and cyan follow the VBS palette. Montserrat headings sit alongside the existing lowercase Guteneo wordmark, portrait and IBM Plex interface type. The official VBS logo uses its blue or white version according to the background. Each page shows it once: in the header signature from 721 px, and below that width in the footer endorsement or, on the homepage, the backing section. The homepage states the POST Luxembourg relationship in its badge and backing section, which replace the footer endorsement there. Duotone glyphs identify applications and workspace navigation. Public pages, assistant guides included, and application entry points open on a navy band with drawings using construction lines and registration marks. A band's actions sit under its title, with the drawing on the other side. The journal renders two editable SVG plates from `apps/web/editions/vbs/public/editorial/vbs/`. The first follows the page from press to fax and computer. The second places the type case, open book and press above the Grund. Both SVGs inherit the appearance selected on the page. A 1536 × 1024 WebP impression of each light plate supplies the social sharing image.

The edition plays its own versions of the public films: the introduction in landscape and iPhone formats and the roles overview, in French, English, German and Luxembourgish. They keep the canonical narration, music, captions and durations, so no word moves. Each scene is redrawn in the edition's vocabulary: drafting paper or the navy band, Montserrat headlines, duotone glyphs and construction lines traced frame by frame, the post office with its email, fax and post routes, and routes from Luxembourg to European capitals. A sheet of the next colour slides over each change between paper and band. Every film ends on the edition's card: the homepage's engraved stamp, cancelled by the footer's date postmark, then `guteneo.com` in ink black and the official Victor Buck Services logo. The films render both drawings from [`vbs-philately.tsx`](../apps/web/src/vbs-philately.tsx), so pages and films share one stamp; on the card the postmark leaves out its guteneo lettering because `guteneo.com` already signs it. This card replaces the canonical printed stamp in these films only; guteneo.com keeps its films.

The homepage closes on an engraved postage stamp of the splash's post office: white paper with transparent perforation holes in both themes, a double frame rule, a sky in fine tint rules crossed by the splash's regulating circle, the building hatched by depth in navy and a scale bar in place of a postage value. The shared footer carries a double-ring date postmark with LUXEMBOURG, the guteneo signature and the edition's first day, 28·11·26, struck in the wordmark's ink: ink black on light, ivory on dark. Film posters are navy stamps perforated at any size and orientation, without a postmark. The splash pediment shows an oculus and the drafting-room scene draws neither stamp nor postmark, so each postage motif appears once on a page. [`vbs-philately.tsx`](../apps/web/src/vbs-philately.tsx) owns the stamp and the postmark; they paint with inline styles and custom properties, so a film or a still can reuse them without the edition stylesheet. Keyboard and frequent workspace actions stay immediate. The animated drawing and page transitions respect reduced motion. Sources and compositional rules are in the [brand identity](BRAND_IDENTITY.md) and [edition asset provenance](../assets/brand/vbs/victor-buck-services-logos.json).

## Attributed company information

The edition presents Guteneo's document-dispatch service for businesses and individuals. The homepage attributes corporate credentials to their holder. References were checked on 28 November 2026.

| Information on the page | Primary source |
| --- | --- |
| Victor Buck Services started in Luxembourg in 2000, has roots in the fund and banking industries and holds support PSF status from the CSSF. | [Victor Buck Services, company profile](https://www.victorbuckservices.com/) |
| VBS cites ISO/IEC 27001:2022, ISO 22301:2019 and a private room in a certified Tier IV data centre. | [Victor Buck Services, secure and resilient organization](https://www.victorbuckservices.com/) |
| POST Luxembourg owns 100% of Victor Buck Services. | [POST Group, subsidiaries](https://www.postgroup.lu/en/home/le-groupe/nos-filiales) |
| In 2025 POST Group reported turnover of €985 million and more than 4,500 employees, as presented by VBS. | [Victor Buck Services, POST Group figures](https://www.victorbuckservices.com/) |

## Build, qualify and publish

Run from the repository root with the locked dependencies installed.

```sh
npm run build:vbs:fixture
npm run test:vbs
npm run build:vbs
npm run test:vbs:live
```

Regenerate the edition's films only when their pictures or the canonical narration change. The renderer qualifies each canonical soundtrack against `apps/api/src/public-video-manifest.json`, renders the matching `Vbs-*` composition, encodes it with that soundtrack copied unchanged, checks frames, duration and identical AAC packets, then writes the movie, poster, catalogue and manifest. It calls no speech provider.

```sh
npm --prefix videos/guteneo-film ci
npm --prefix videos/guteneo-film run render:vbs
```

The first pair checks the browser-only fictional model, the visual edition and zero business API traffic using the locally served fixture. The production bundle uses the real browser client. Its local qualification uses synthetic identities and local or intercepted transports. The shared backend suite exercises sign-in, origin grants, session changes, billing and authorization against migrated test databases. Use the public production manifest and actual deployed responses for release evidence.

The operator publishes the canonical backend grant first using the reviewed [main release process](MAIN_RELEASE.md). Verify the session read and preflight for the exact VBS origin on that backend. For the frontend, `npm run deploy:vbs` requires a clean reviewed `main` synchronized with the remote, a matching published version tag and authored release notes. It rebuilds the production manifest and assets, deploys the dedicated Worker and runs the served-byte and header verification against the edition domain.

If the API grant is missing, protected actions cannot proceed. Restore the reviewed canonical configuration or roll the edition back to a known version compatible with that backend. Inspect the current Worker deployment, DNS, certificate, manifest and assets after any uncertain publication. A retry should follow an identified failure.

## Qualification record

On 28 November 2026, the five local backend suites covering authentication, personal accounts, browser origins, Belvédère isolation and billing passed 197 tests. A signed fixture exercised the canonical callback, a host-only session and the personal-workspace return. The Stripe test intercepted the portal request and checked its return URL and retry key. These tests supply no evidence of a real customer identity, Stripe session or provider delivery.

On 29 November 2026 the redrawn splash fixture, built from `01c4bf3a` with the working-tree changes, loaded its homepage in local Chromium at 1,512 × 860 through `wrangler dev --local`: 64 requests, 528.2 KiB of HTML, CSS and JavaScript after gzip level 9 and 243.6 KiB of fonts and images, first contentful paint between 96 and 124 ms over three runs. No baseline of the previous splash was measured with this method, so these figures describe that artifact and claim no difference. The local server applies no compression, and hosted delivery needs its own measurement.

On 29 November 2026 the engraved stamp and date postmark were measured with the same method against a fixture of `34f74fb0` without them, three runs per page. The homepage kept 64 requests and 243.6 KiB of fonts and images; its HTML, CSS and JavaScript grew from 528.2 to 532.3 KiB after gzip level 9, the stamp's prerendered engraving accounting for most of it. How it works kept 63 requests and grew from 522.0 to 524.7 KiB. First contentful paint stayed between 76 and 124 ms on both builds, within run-to-run variation.

On 3 December 2026 `render:vbs` rendered the twelve edition films with the engraved end card from the working tree on base `74d2c28c`, with Remotion 4.0.526 in local headless Chromium. They weigh 3.1 to 7.5 MiB each and 64.1 MiB in all, against 104.7 MiB for the canonical films whose soundtracks they copy. Each keeps the frame count, duration, captions and AAC packets of its canonical film. The fixture build keeps only these films and the captions they reuse: `dist/vbs-fixture/videos` measured 65.0 MiB, against 350.5 MiB when it still copied every canonical film. Local Chromium and WebKit checks start the edition film with its canonical captions and receive byte ranges from the static Worker. Hosted playback, physical devices and listening sessions are not claimed.

Claude's earlier fixture measurements used base `49d1db2b` and predate the connected edition and revised splash. The canonical preview measured 409.6 KiB gzip on first load, the candidate canonical preview 410.0 KiB, and the then-current VBS fixture 462.0 KiB. They describe those artifacts only. Hosted Chromium/WebKit, physical-device accessibility, production sign-in, served bytes and provider execution have separate evidence.
