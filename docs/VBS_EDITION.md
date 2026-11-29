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
| `scripts/build-vbs.mjs` and `scripts/release-source.mjs` | Produce `dist/vbs` in `vbs-production` mode. A separate fixture output goes to `dist/vbs-fixture` in `vbs-design-preview` mode. The canonical build explicitly sets its own edition. |

The VBS frontend has no database, queue, session secret or provider binding. Its CSP permits the canonical service for API reads and authenticated images. The canonical API grants credentialed requests to the configured edition origin alone in addition to its existing Gare contract. The browser never shares a parent-domain cookie.

## Visual system

The full-screen splash places the headline and actions above an architect's elevation of a post office. The building, the drafting table, the letterbox and the sorting room share one scale, and email, fax and post routes leave its door. The drawing takes the room left in the first screen and keeps its proportions. Wide screens show every station and may trim its empty margins; narrow screens enlarge the building with its email and fax routes. The whole building stays in the first screen in every language. The header and the splash copy share the 1,440 px frame and open to the full width together from 2,400 px. The heading and actions remain readable when the drawing is still.

Navy, pink and cyan follow the VBS palette. Montserrat headings sit alongside the existing lowercase Guteneo wordmark, portrait and IBM Plex interface type. The official VBS logo uses its blue or white version according to the background. Each page shows it once: in the header signature from 721 px, and below that width in the footer endorsement or, on the homepage, the backing section. The homepage states the POST Luxembourg relationship in its badge and backing section, which replace the footer endorsement there. Duotone glyphs identify applications and workspace navigation. Public pages, assistant guides included, and application entry points open on a navy band with drawings using construction lines and registration marks. A band's actions sit under its title, with the drawing on the other side. The journal renders two editable SVG plates from `apps/web/editions/vbs/public/editorial/vbs/`. The first follows the page from press to fax and computer. The second places the type case, open book and press above the Grund. Both SVGs inherit the appearance selected on the page. A 1536 × 1024 WebP impression of each light plate supplies the social sharing image.

The homepage closes on a drawn postage stamp of the post office above the drafting room and sorting cabinet. The shared footer keeps the lettered postmark, so a page never repeats a motif. Film posters use drawn postage stamps. Keyboard and frequent workspace actions stay immediate. The animated drawing and page transitions respect reduced motion. Sources and compositional rules are in the [brand identity](BRAND_IDENTITY.md) and [edition asset provenance](../assets/brand/vbs/victor-buck-services-logos.json).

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

The first pair checks the browser-only fictional model, the visual edition and zero business API traffic using the locally served fixture. The production bundle uses the real browser client. Its local qualification uses synthetic identities and local or intercepted transports. The shared backend suite exercises sign-in, origin grants, session changes, billing and authorization against migrated test databases. Use the public production manifest and actual deployed responses for release evidence.

The operator publishes the canonical backend grant first using the reviewed [main release process](MAIN_RELEASE.md). Verify the session read and preflight for the exact VBS origin on that backend. For the frontend, `npm run deploy:vbs` requires a clean reviewed `main` synchronized with the remote, a matching published version tag and authored release notes. It rebuilds the production manifest and assets, deploys the dedicated Worker and runs the served-byte and header verification against the edition domain.

If the API grant is missing, protected actions cannot proceed. Restore the reviewed canonical configuration or roll the edition back to a known version compatible with that backend. Inspect the current Worker deployment, DNS, certificate, manifest and assets after any uncertain publication. A retry should follow an identified failure.

## Qualification record

On 28 November 2026, the five local backend suites covering authentication, personal accounts, browser origins, Belvédère isolation and billing passed 197 tests. A signed fixture exercised the canonical callback, a host-only session and the personal-workspace return. The Stripe test intercepted the portal request and checked its return URL and retry key. These tests supply no evidence of a real customer identity, Stripe session or provider delivery.

On 29 November 2026 the redrawn splash fixture, built from `01c4bf3a` with the working-tree changes, loaded its homepage in local Chromium at 1,512 × 860 through `wrangler dev --local`: 64 requests, 528.2 KiB of HTML, CSS and JavaScript after gzip level 9 and 243.6 KiB of fonts and images, first contentful paint between 96 and 124 ms over three runs. No baseline of the previous splash was measured with this method, so these figures describe that artifact and claim no difference. The local server applies no compression, and hosted delivery needs its own measurement.

Claude's earlier fixture measurements used base `49d1db2b` and predate the connected edition and revised splash. The canonical preview measured 409.6 KiB gzip on first load, the candidate canonical preview 410.0 KiB, and the then-current VBS fixture 462.0 KiB. They describe those artifacts only. Hosted Chromium/WebKit, physical-device accessibility, production sign-in, served bytes and provider execution have separate evidence.
