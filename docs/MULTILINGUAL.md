# Interface languages

Repository source, comments and documentation are authored in English.
Frontend/video localization and declared recipient-facing transactional copy are
the exceptions; see
[repository standards](REPOSITORY_STANDARDS.md). URL paths, fragments and API
identifiers remain English regardless of displayed language. This document's
dated qualification sections are historical evidence, not renewed release
claims.

Presentation films and the role-guide film also follow resolved language and
personal preference. Every language has its own MP4/poster; language changes
stop previous playback. `AGENTS.md` records this rule. See `HOMEPAGE_FILM.md`
and `ROLES_FILM.md` for sources/regeneration. Such additions remain local
candidates until published with corresponding code.

The supported interface languages are French (`fr`), English (`en`), German
(`de`) and Luxembourgish (`lb`). The current browser contract below reflects the
27 October 2026 local candidate; it proves no deployment, remote migration,
actual Auth0 login, native build or App Store publication. Keep the dated
22 September results below as historical evidence. Appearance follows the
separate [theme contract](THEMES.md) and does not select a language.

## Selection and retention

Public pages share `PublicHeader` in `apps/web/src/public-chrome.tsx`. A compact
globe control opens language selection on desktop and mobile; narrow screens
also expose the shared navigation disclosure. It overlays content without
expanding header height. Account configuration retains personal preference.
Languages use their own names without flags. Interface language changes
immediately without reloading or clearing forms. HTML `lang`, accessible
labels, dates, numbers and amounts follow the choice.

File choosers share `apps/web/src/file-input.tsx`: authored choose/empty text
comes from the resolved frontend locale, while native input behavior and exact
filenames are preserved. This avoids browser-language labels in a differently
localized interface, including Safari. Monthly consumption selectors and empty
states also follow the account language; stored UTC period identifiers remain
unchanged. See [workspace presentation](DASHBOARD_V2.md) for the related form
and keyboard-focus contract.

Public documents resolve language before their content paints. One valid explicit
`?lang=de` wins, followed by the bounded `guteneo_locale` presentation cookie,
supported `Accept-Language` preferences and finally French. Regional variants
such as `de-AT` are recognized; unsupported, malformed or duplicate `lang` values
select no explicit variant. The cookie contains only `selection.<locale>` or
`account.<locale>` for the four supported values. It is host-only, `SameSite=Lax`,
secure on HTTPS and expires after one year. Duplicate/invalid cookie values or
Cookie headers exceeding 8,192 characters are ignored. Browser negotiation
considers at most 1,024 header characters and 20 entries, respects positive
quality weights and never selects a `q=0` language. This hint grants no identity,
session, membership, consent or business authority.

An explicit public selection keeps this origin's separate `guteneo.locale`
localStorage choice and mirrors it to the presentation cookie. A confirmed account
preference can update the cookie without overwriting that visitor choice. The
Worker selects an existing immutable language document without reading a session
or querying account storage. Public pages make no `/api/session` request and do
not change language when an authentication response arrives. Optional public
capability reads remain independent of language selection.

The small blocking `apps/web/public/locale-init.js` head script handles older
localStorage-only selections before visible public content. If no explicit
language or valid cookie exists and that saved language differs from the initial
document, it performs one same-origin `location.replace` adding `lang`; the next
document already has the matching translation. It preserves other query values
and the fragment, excludes authentication/recovery queries and private application
fragments, and makes no session read. New choices use the cookie path without
that migration navigation. Unavailable browser storage does not block a page.
Public explicit selection adds/updates `lang` so copied links retain language.
Internal public links retain it even when local storage is blocked.

Automatic selection restores the first supported browser preference; on web
this usually reflects system settings without directly reading iOS language.
It removes device-saved choice, the presentation cookie and `lang`, preserving
other URL parameters and fragment. Explicitly selecting the displayed language
also saves it.
Touch controls are at least 44 px; Escape closes disclosures/restores button
focus, and outside click/focus closes them.

After login, authenticated views expose their language selector in account
configuration. `user.preferredLocale` supplies personal preference on each
session read. People without one use browser languages without inheriting
public/other-account choices. A public page keeps the visitor language selected
with its initial HTML. A saved account preference is applied only after the
private session is established and before useful private content is shown; its
nonsecret presentation hint can select a later public document without an
authenticated bootstrap. An explicit public URL continues to win. Public
navigation never starts a session read solely to change visible language. Visitor
choice resumes after successful logout; public selectors save no account
preference.

Belvédère follows the same French/English/German/Luxembourgish preference
without another selector. The server injects only a validated locale in private
HTML after the existing guard. Tab return rereads the session for profile
changes. Preference changes neither Watcher access nor workspace roles.
This 10 October contract supersedes temporary dashboard-page selection.

Profile preference saves only after explicit selector change and form save.
An account without one shows an explicit empty choice; selecting the currently
displayed language can save it for future logins. Name-only edits do not affect
an absent preference. Active language changes only after successful saving.
Preference is shared across the person's organizations, not organization-wide.
Clients reread it from the account; no real-time cross-device notification
is claimed.

Personal space applies the same supported values from its authenticated session
and saves them through `PATCH /api/personal/account`. Its account form can return
to the automatic/browser choice with `preferredLocale: null`. This is separate
from the workshop form, which saves a supported value only after an explicit
language edit. A visitor's storage, URL language or appearance cookie grants no
account, workspace, Belvédère, review or dispatch authority.

## Public routes, initial HTML and footer

`packages/contracts/src/public-site.json` is the canonical public route registry
for the build, browser and Worker. Every listed route has complete generic French
HTML plus all four explicit-language variants; this includes the homepage,
how-it-works, pricing, getting-started, PDF-check pages, editorial/legal/help pages
and assistant/developer guides. Add, move or remove a page through that registry
and its renderer, links, canonical metadata, language alternatives and generated
sitemap together. The sitemap derives its entries from the registry rather than
a copied route count. English paths remain identical in all languages.

The Worker serves the selected immutable asset under the private
`/__public-locales/` namespace; direct public access to that namespace is rejected.
Its content, metadata, canonical URL, structured data and HTML language all match
the selected variant. The French fallback without a specific variant retains the
generic document and neutral sharing preview. The client starts from that same
resolved language; its bundled catalogs translate synchronously. The English
source index is built catalog by catalog, so two catalogs that share a French
wording with different English sources both stay translated. Documents
without a valid explicit `lang` use private revalidation caching and vary on
`Cookie` and `Accept-Language`, including GET, HEAD and 304 responses, so a shared
cache cannot reuse another visitor's negotiated document. Explicit variants retain
ordinary static cache policy. Exact bytes, ETags and `no-transform` are preserved;
no account data is injected into public HTML. See
[public HTML and crawl boundaries](TECHNICAL_SEO.md) for the technical contract.

`packages/contracts/src/public-footer.json` owns the four-language resource
catalog: product, resources, help and legal destinations. Public React pages use
`PublicFooter`; public server error pages and the independent status build consume
the same catalog. Keep labels and canonical destinations there rather than
copying link lists. Local public navigation retains explicit language in rendered
HTML and after client updates, including when storage is blocked. The absolute
status link includes `?lang=<resolved locale>` in initial HTML and after a locale
change; the status/error footer renderers likewise add it to their Guteneo/status
destinations. This explicit parameter transfers language without sharing storage
or an authenticated preference across origins.

Ordinary registered public links now change pages within the current document.
The destination URL selects the bundled language before its content renders;
canonical/social metadata, language alternatives and structured data are rebuilt
from the same page metadata as static generation. Back/Forward retains that
presentation contract. A server document's initial language hint applies only
to its initial bootstrap; enhanced navigation and history ignore that old hint,
so returning home cannot undo a later Automatic language choice.
Authentication/private queries and external origins keep
native document navigation. The [loading contract](FRONTEND_PERFORMANCE.md#navigation-without-restarting-the-page--28-october-2026-candidate)
owns the progressive enhancement, failure recovery and measurements.

Resources places Engineering documentation immediately after Developers. Its
label is localized in the shared catalog, while all three footer renderers retain
the exact `https://engineering.guteneo.com/` destination without a `lang`
parameter: that independently published documentation site is English-authored.

The homepage closing invitation reuses the existing `homepage.footer.title`,
`italic` and `cta` values in every supported language; the English text is
“Ideas travel. Ours start here.” with the existing first-dispatch action. Its
installation destination and canonical footer links do not change with language.
The same compact footer stamp, two original swallows, sixteen links and colophon
remain on home as on the other public React routes; home adds its separate large
closing composition above it. Theme-specific picture selection is separate from locale; artwork, original
stamp inscriptions and decorative hidden swallows are not translated text.

## Independent status and engineering sites

`status.guteneo.com` uses `apps/status/public/i18n.js` and
`locales/messages.js` for French, English, German and Luxembourgish. On its own
origin, the priority is one supported query value, saved `guteneo.locale`, browser
languages, then French. The control changes visible static/dynamic text, accessible
names, metadata, formatting and footer links in place, updates the URL and does
not reload or refetch status data. Automatic removes its local saved selection
and `lang`. Missing Luxembourgish ICU uses `de-LU` formatting with Luxembourgish
copy, as on the main web application.

Its storage is not shared with `guteneo.com`; an explicit link parameter can carry
language across origins. It does not read or save the authenticated account
preference. Its static initial HTML remains English until its scripts apply the
chosen language, so do not claim four server-selected status HTML variants or
localized no-JavaScript status content. Operational status evidence stays owned
by [the status contract](STATUS_SERVICE.md).

The separately curated `engineering.guteneo.com` site is English-authored
documentation, with its own Nimbus configuration. The product's four-language
contract does not claim a translated engineering catalog. Native iOS uses its
bundled resources and account preference as described below.

## Contract and migration

`packages/contracts/src/locale.ts` defines four values and bounded regional/
`Accept-Language` negotiation. `GET /api/session` and `GET /api/account` expose
nullable `user.preferredLocale` for existing accounts. `PATCH /api/account`
accepts `preferredLocale` without requiring old clients' fields. The server
rejects other values, unknown fields and requests without valid session/CSRF.
Identity comes from authenticated session; preference grants no right.

Additive `0038_user_locale.sql` adds constrained columns in `users` and
`auth_transactions`. Number 0037 is reserved for the native candidate. Apply
0038 before publishing the server that reads them. No existing account is
rewritten. Account creation retains language in the single-use PKCE
transaction; later login does not replace an existing preference. Older
login journeys remain accepted.

Desired language reaches Auth0 through `ui_locales`. Hosted screens/messages
actually supporting it depends on provider configuration and is separate from
Guteneo translation. Private browser journeys remain separate from public
API OAuth operations.

## Catalogs and content

The current common catalog has 455 required text leaves for each language.
Additional catalogs translate account screens, guides, pricing notices,
validation/recovery, public pages and journal. Catalogs are versioned with
source. State-held labels translate at render; editorial groups are produced
on demand to avoid freezing language at module load.

Business parameters/technical values never translate: paths, identifiers,
internal states, standardized ARIA attributes, APIs, provider options, PDF
content, entered names/contact details, amounts and approval fingerprints.
Proper names, bibliographic titles and stamp inscriptions are preserved.
Translated fictional examples never alter user-prepared communications.

Amount formatting preserves integer/nano-EUR quote precision. Browsers whose
ICU lacks `lb-LU` use `de-LU` regional formatting with Luxembourgish text.
Since the 3 October candidate, explicitly localized public URLs also serve
initial HTML in that language, with adapted sharing metadata, canonical URLs,
language alternatives and structured data. Without an explicit language, request
negotiation selects the initial document; the generic French fallback retains
neutral logo/domain sharing artwork. Sitemap variants do not prove indexing. See
[TECHNICAL_SEO.md](TECHNICAL_SEO.md) for contract/evidence limits.

## Recipient-facing delivery copy

Protected-link email instructions are localized interface copy, authored in the
shared `packages/contracts/src/delivery-messages.json` resource. Preparation uses
the current authenticated sender's saved account language, with French fallback;
it does not infer a language from customer content or browser headers. The
[protected email contract](PROTECTED_EMAIL.md) owns this precedence, link locale
and immutable-content boundary. The recipient reader reuses the same catalog.
Document-email subject/body defaults also use declared localized copy and the
authenticated workspace name; only missing fields are generated. The server never
infers identity from HTML or translates supplied message text.
Ordinary customer-authored subject/body, document bytes and non-protected email
remain unchanged. API messages and machine identifiers remain English.

## Maintaining translations

Common text lives in `apps/web/src/locales/{fr,en,de,lb}.ts`; `i18n.ts`
provides the shared `Copy` structure. Public/operational code calls
`msg("English source", ...values)` during rendering, or uses `t` for common
catalog entries. `message-catalog.ts` derives canonical English lookup from
existing localized `messages-*.json` catalogs. Their legacy French keys are
localization data, not the language for new application source. Legacy
server-message inputs remain readable for compatibility.

Use `msgIn("stable-context", "English source", ...values)` only when identical
English wording has distinct grammatical/terminology translations; maintain
those variants in `locales/message-contexts.json`. Do not collapse them into
whichever catalog entry happens to load first. Keep `{0}`, `{1}` parameters
identical across languages. Never call `msg` on identifiers, form values,
names or user content. Construct label-bearing arrays at render or through a
getter so language changes need no reload.

API error messages stay English and the web translates them through `msg`.
`tests/unit/server-message-translations.test.ts` fails when a message thrown in
`apps/api/src`, `packages/contracts/src` or `packages/domain/src` has no French,
German or Luxembourgish entry. Files whose messages reach another audience
(Belvédère's own catalog, MCP, the native app, operator checks) are listed there
with the reason.

`tests/unit/web-locale.test.ts` checks catalog parity/parameters. Browser
`locale.spec.ts` and `locale-boundaries.spec.ts` check visitor/account selection.
Native translations are bundled in
`ios/Guteneo/Resources/Localizable.xcstrings`. The current catalog contains
261 entries with `sourceLanguage: en`; Swift source uses English lookup keys.
All existing French, English, German and Luxembourgish display values are
retained. The semantic key `Privacy settings` disambiguates a lookup collision
while its English display remains `Privacy`.

English source keys are an authoring convention across web `msg`/`msgIn`,
Belvédère and the native catalog. They do not select the displayed language or
replace the account/browser locale rules above. These catalog/source facts
alone establish no fresh native build, simulator, device or distribution result;
keep the dated verification below separate.

## iOS client

The original native multilingual candidate was isolated on
`codex/multilingual-ios`, based on existing native work, to preserve concurrent
changes. Native/multilingual work was subsequently reconciled into the shared
repository; see `ios/README.md` and `ios/QA/READINESS.md` for dated integration
evidence. It provides welcome/account selectors, complete bundled catalogs,
localized formatting and the same server preference. SwiftUI changes language
without recreating navigation or drafts. Mobile validation/browser authorization
also retain it. Public links pass `?lang=…`.

Native controls/profile contract are documented in `ios/README.md` and
`docs/IOS_API.md`. Branch references below retain their historical context;
they do not imply current separation of source trees.

## Verification

- Server: persistence, user isolation, reads across organizations, strict
  validation, CSRF, concurrent revocation, old clients and signup negotiation.
- Catalogs: recursive parity, nonempty entries and interpolation parameters
  in all three translations.
- Browser: welcome selection, reload, successful/failed saves, retained forms,
  late session responses, logout, no implicit changes, unchanged usernames
  and ARIA values.
- Native: unsigned simulator/device build, XCTest and initial/profile selection
  UI journeys. These checks qualify no physical device, TestFlight or App Store.

### Compact navigation — 2 October 2026 candidate

The historical homepage header measured under WebKit at 430 × 932 px (iPhone
15 Pro Max width) is 77 px with menu open/closed. At 320 px it retains one
line without horizontal overflow. Secondary public-page language menus also
stay within the viewport at both widths. These measurements precede the
shared public header described above.

- `npm run typecheck`, `npm run lint`, `npm run build`,
  `npm run build:preview`: passed; Worker `--dry-run` compilation.
- `web-locale.test.ts`/`locale.test.ts`: 25/25 passed.
- `locale.spec.ts`/`locale-boundaries.spec.ts`: 36/36 passed on desktop/mobile
  Chromium and iPhone WebKit.
- New `language-navigation.spec.ts`: 12/12 passed on Chromium/WebKit,
  covering detection, retention, automatic reset, URL, keyboard opening,
  closing and mobile-menu bounds.
- Security: 216/216 passed.

Preview navigation/SEO/film checks exercised 94 cases: after targeted rerun,
92 pass and one is conditionally skipped. English role-film playback remains
blocked around 0.15 s under local WebKit; the original test reproduces the
same failure in a clean `dda97f2` checkout before this change. Video files
are identical and the player unchanged. This does not qualify that film's
Safari playback. Closed/open menu captures:
`reports/screenshots/language-navigation/`. These checks use examples/simulated
sessions and claim no publication or real-account changes.

### Web results on 22 September 2026

- `npm run typecheck`, `npm run lint`, `npm run build`,
  `npm run build:preview`: passed; Worker uses only local `--dry-run`.
- Vitest: 68 suites/1,343 exercised cases. Full run passed 1,324; 19 failures
  involved three historical-schema fixtures. Fixtures were corrected without
  changing business assertions; all three suites reran with 35/35 passes.
  Catalog/monetary-precision tests reran after final text: 13/13.
- `node --test tests/security/*.test.mjs`: 162/162 passed.
- `npm run test:e2e`: 324 passed, 3 expected conditional exclusions. After
  mobile-header/explicit-old-profile selection adjustments, both language
  suites reran: 33/33 on desktop/mobile Chromium and iPhone WebKit.
- `npm run test:preview -- --workers=2` on final build: 59 passed, 5 expected
  conditional desktop/mobile exclusions.
- Visual desktop/iPhone welcome inspection; homepage/support/developer pages
  at 320 px: no horizontal overflow, selector within header.

Local Luxembourgish captures:
[desktop](screenshots/multilingual/web-desktop-lb.png),
[iPhone WebKit](screenshots/multilingual/web-iphone-lb.png),
[320 px screen](screenshots/multilingual/web-320-lb.png).
Displayed data are examples, not real-dispatch evidence.

### iOS results on 22 September 2026

Native candidate recorded at `384d0d0`; latest native source tested at
`ec8fe77` before evidence/documentation commit. The multilingual candidate
was reconciled with three later native changes through `fea555d`. Fax
restrictions, reference quotes without sending, privacy/review clarifications
were preserved. Native catalog: 234 entries in four languages.

- New iPhone 17 Pro Max/iOS 27.0 simulator run: 23 unit tests and 7 UI journeys
  passed (`run-QUTBZd`).
- iOS candidate server: 82 passed; explicit reference-quote protections in
  all four languages, all 16 native API tests passed. Typecheck/targeted lint
  passed.
- New unsigned device Release archive: passed (`run-b967tj`), including
  Debug-marker exclusion. Unsigned archives qualify neither physical
  installation nor TestFlight/App Store publication.

Historical delivery branches were `codex/multilingual` (web/shared preference)
and `codex/multilingual-ios` (native client/API with the same preference).
That task performed no remote migration, main merge or publication.

### Narrow-header browser readiness

The preview language-panel check waits for the actual header to be visible
before measuring its closed height, then reads geometry through the attached
locator. This addresses the null bounding box observed during initial iPhone
WebKit header mount in documentation PR #47 CI. It retains exact closed-height
comparison, both 320/430 px widths, all five public subpages and panel/overflow
assertions; it changes no product behavior and excludes no browser.

## Workspace terminology — 29 October 2026 local candidate

Tenant context uses Espace de travail / Workspace / Arbeitsbereich /
Aarbechtsberäich; Correspondence names the sending application independently.
`locales/workspace-terminology.json` contains only reviewed complete-label
revisions. The message resolver retains stable English and legacy keys, preserves
explicit context precedence and applies revisions before interpolation. It never
rewrites customer names, PDF/source content or historical printing prose.
[Local acceptance](STUDIO_SPACE_REPRISE.md) owns executed language checks.

## Brand edition copy

The [VBS edition](VBS_EDITION.md) adds its strings in
`apps/web/src/locales/messages-vbs-edition.json` (French key, then English,
German and Luxembourgish). `scripts/build-locale-catalogs.mjs` projects them to
`locales/runtime/edition-vbs-{fr,en,de,lb}.json`, loaded only by the edition
bundle and its SSR, and fails if an edition string redefines ordinary copy.
French high punctuation in these strings uses a narrow no-break space.
