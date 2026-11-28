# Architecture

## Commercial references and immutable approvals — November 2026

Apply migrations 0083–0087 before publishing the new runtime. A dedicated 02:17 UTC Cloudflare trigger streams the worldwide Telnyx rate deck, checks the configured sending profile, reads the fax page price and exchange rate, then atomically replaces the active catalogue. Each new fax quote binds its price and ceiling. Migration 0084 preserves previously approved quotes and adds worldwide pricing and settlement. The minute scheduler maintains email capacity and supplier prices and renews due Pingen references using their exact country, paper count and print options. A failed refresh retains the previous usable reference and a new route can use the published commercial rate. See [fax quotes](LIVE_FAX_QUOTES.md) and [delivery quotes](LIVE_DELIVERY_QUOTES.md).

## Lifecycle experience boundaries — 9 November 2026 candidate

Migrations 0078–0080 add reusable tenant recipients, signed customer lifecycle
callbacks and schedules with distinct future spending evidence. They precede the
compatible runtime; migration creates no provider activation or actual callback.
The [execution record](LIFECYCLE_EXPERIENCE_EXECUTION.md) owns exact-source
qualification, while [roles](WORKSPACE_ROLES.md) owns the human/assistant matrix.

Saved recipients are validated versioned address-book rows. Reads require current
preparation permission; updates/deletes bind their expected revision. A durable
create-key receipt prevents a deleted contact from being resurrected by replay.
Preparing a dispatch takes an independent immutable recipient snapshot and grants
no recipient consent. Browser/REST and five MCP operations reuse the same service.

Schedules accept fax and message-only email only. Draft creation holds ordinary
approval/acceptance of the original without reserving funds. Its existing detail
read projects the active hold rather than adding a browser request. A separate
actual browser approver grants immutable `future_browser` evidence binding exact
source, recipient, sender/options, time, fifteen-minute acceptance window and
integer cap within a thirty-day horizon. Disabled release refuses approval, and
an expired window cannot persist a grant or cancel the source, including at the
final SQL write. The [schedule contract](SCHEDULED_DISPATCHES.md) owns recovery,
supported modes and the explicit known-unsent rescheduling boundary.

At due time the bounded processor prepares a fresh quote under the original
preparer, rechecks the approving principal and source, then atomically accepts
under a real-clock SQL future-authority predicate. Reservation, outbox insertion
and the immutable release receipt belong to the existing acceptance transaction.
Actual Telnyx/SES/Resend bridges consume separate accepted future evidence; no
ordinary approval is fabricated. The window bounds queue acceptance, not provider
invocation or delivery. Secure/protected/PDF-email/postal freshness and consent
remain in their existing flows. There is no future-approval MCP/native operation,
and unknown provider outcomes never auto-retry.

[Customer webhooks](CUSTOMER_WEBHOOKS.md) use prospective dispatch-status SQL
triggers and a bounded revision-bound metadata outbox. Browser administrators
alone configure endpoints and one-time secrets. Separate default-off activation,
encrypted keys and hosted strict-public HTTPS egress gates precede invocation.
Current owner-admin authority and one durable invocation fuse are rechecked;
role/removal/mode loss permanently pauses the grant, and an uncertain invoked
request never retries. No content or recipient is sent in these lifecycle events.
Deletion processing explicitly retires these new grants/configuration and purges
eligible contacts without making all new-feature owners permanently ineligible.

The browser shares one opaque current-authority identity, navigation revision and
synchronous action lock. Every dependent continuation crosses a current-view
checkpoint; obsolete success may publish only a bounded confirmed receipt in the
outcome tray. Attention is an independent SQL-derived authorized metadata queue,
not a count inferred from the first dispatch page. Commands navigate without
remote search or mutation; opt-in saved table presets store bounded presentation
only. Their authenticated person/workspace/area partition is not an authority
cache. The escaped Belvédère principal hint partitions presentation only; every
platform read still repeats its separate server guard.

Allowlisted collection reads share at most sixty-four in-memory entries for five
seconds, keyed by current authority, locale and path, with bounded serialized
values. Mutation attempts and authority changes invalidate them; terminal
authority refusals clear stale private models. Detail/readiness/approval reads
bypass that cache. Hidden-page polling stops and unchanged progress backs off
within its bound; it never retries a mutation. An entry-only session handoff is
separate from this collection cache and is not reusable authentication evidence.

The [web application contract](WEB_APPLICATIONS.md) defines the shared frame,
active-locale packs and independent dispatch/Belvédère route and ordered style
modules. The manifest currently carries zero import/design exceptions; chart,
elevation and frame decisions use shared tokens. Four-language/two-theme Axe and
keyboard/responsive fixtures are bounded implementation checks, not accessibility
certification. [Performance evidence](FRONTEND_PERFORMANCE.md) keeps measured
requests/transfer/first content distinct from source splitting and hosted proof.
Native drafts are separately bounded device-only Keychain data with explicit
resume/discard and same-key uncertainty recovery; they add no approval authority.

## Explicit transition boundaries — 8 November 2026 candidate

The [state-machine execution record](STATE_MACHINE_EXECUTION.md) tracks all 113
audited app-owned lifecycle groups. Small integrated TypeScript models clarify
dispatch projection/recovery, upload receipts, secure preparation/deposits,
postal operations, Studio generation/distribution and browser continuations.
Current authority, exact predecessors and immutable receipts remain conditions
of the final D1 writes. There is no second runtime state store.

Migrations 0075–0077 precede this runtime: operational/financial campaign closure;
audited browser-only dead-letter resolution with no replay effect; and private
operator account deletion with reviewed retention, authentication tombstones and
verified erasure checkpoints. Deletion processing is default-off and is separate
from customer workspace administration, MCP and read-only Belvédère access.
The [deletion contract](ACCOUNT_DELETION.md) owns eligibility and remaining
external/backup retention limits; disabling a profile cannot count as erasure.
These local changes imply no production, provider or external-account mutation.

## Secure source-copy boundary — 5 November 2026 candidate

The browser-only source-copy service creates one creator-private document per
tenant/user/idempotency key from an accessible ready original. It checks exact
size/SHA-256 and existing production scan evidence, writes an independent R2
object, then rechecks current browser authority and the unchanged source in the
document-insertion transaction. Migration 0073 separates copies from ordinary
hash deduplication, reserves them for secure sharing immediately and consumes
content quota once per inserted copy. The durable document is the retry receipt;
uncertain writes retain their immutable object for recovery/orphan maintenance.
No provider, approval, financial reservation or outbox operation is involved.

The [source-copy journey](SECURE_DISTRIBUTION_JOURNEYS.md#create-a-source-copy-for-secure-sharing--5-november-2026-candidate)
owns browser entry, rights, recovery and the limit of revocation. Previous
deliveries and postal work keep their original reference. This candidate is
separate from recipient-owned retained copies and creates no personal-vault
authority. Publish the compatible runtime before migration 0073; ordinary imports
use an upsert compatible with both index sets, and audit receipts exclude secure
copies from legacy access and normal deduplication without requiring the new
column. Missing copy schema fails closed before R2 work. After migration, rollback
must preserve compatible registration logic. Dated local evidence and separately
authorized production publication remain distinct.

## Workspace report boundary — 3 November 2026 candidate

Browser-only Administration routes derive the organization and current role
from authenticated membership and project bounded metadata without recipients,
document titles, message content, supplier costs or raw audit details. Reports
and exports preserve separate production-ledger and simulation-reservation
semantics. Runtime file limits bound CSV/XLSX/PDF generation before restitution;
exports record their parameters and counts, never their values. The dedicated
application loads separately and remounts on workspace/account changes. See the
[authoritative administration contract](WORKSPACE_ADMINISTRATION.md) for exact
bounds, current authority, periods and recovery. No migration or MCP/native
capability is added.

## Native fetch callback boundary — 1 November 2026 candidate 1.1.28

The destination reader stores a fetch callback, not a method of the reader.
Invoke it through a local variable: Workers rejects an implicit reader receiver
for its native global fetch. Node fetch and injected arrow mocks do not reveal
this difference. A real workerd bundle now tests default construction and the
factory with native fetch and a deterministic outbound service, including cache,
restriction and unknown-source refusal under the production compatibility flags.
No source, transport guard, deadline, parser, snapshot or approval rule changes.
The existing SES client uses the same unbound callback correction. Signing,
message construction, provider selection and unknown-outcome handling stay exact.

## Worldwide postal address branch — 1 November 2026 candidate 1.1.27

Shared contracts contain the dated 250-code Pingen country/alias reference and a
strict recipient union: unchanged legacy FR/LU/DE fields, or the complete printed
`{country,addressLines}` block. Array order and original PDF bytes remain immutable.
The server derives new renderer/profile versions from the frozen shape; four
persisted print/delivery options, legacy JSON, quotes and approval hashes do not
gain defaults. No worldwide postcode regex or country-price cache is introduced.

A separate bounded, single-flight public-reference reader observes both official
restriction/delay tables, hashes their actual bytes and caches at most 300 seconds
after parsing. Unknown or expired evidence has no permissive fallback. Postal
quote and final provider checks use it; a central production acceptance hook runs
before the clock/quote validation and atomic reservation/outbox batch. Historical
accepted replays do not need a new destination decision. The provider invocation
marker follows all preparatory reads, so an outage before PATCH is not reported
as a potentially submitted letter.

Schema-first migration 0072 recreates only the postal commitment and generated-page
binding guards, preserving legacy branches and requiring exact new shape/version
bindings. It rewrites no data and is compatible with production 1.1.26 before the
new runtime. The candidate private renderer/application remain unpublished and
have no worldwide real-send qualification. See [the contract](POSTAL_WORLDWIDE.md).

Production 1.1.26 contains the alert/reference corrections. The authorized Resend Full-access inspection is installed and passed its
read-only checks. Genuine scheduled renewal succeeded at 11:37:26.950 UTC on
1 November with domain, price, FX and Usage API evidence, failure count zero,
no blocked reason and technical validity through 1 December at that time. Source inspection, scheduling, alert recovery and message receipt
remain distinct observations.

## Registered FR/DE fax-reference group — 1 November 2026 candidate

Additive migration 0071 introduces immutable fourteen-anchor/four-exclusion sets,
lease/backoff state, tariff provenance and append-only renewal evidence. A private
operator plan registers only existing live provider-verified bindings. The existing
scheduler calls `refreshVerifiedFaxReferences`; a started FR/DE network group
defers LU until a later invocation. This is an invocation budget, not a global
isolate lock. Missing schema reports a control
failure while unrelated safe outbox work continues. No LU registration or parser
contract is broadened and no public product configuration surface is added.

A bounded EEA parser checks the full current CSV once for all fourteen scopes,
including every applicable sub-prefix. Current ownership, page-fee and rational
FX evidence precede one exact-predecessor transaction. Lease/binding drift or any
active quote/queued/submitting/unknown commitment prevents the group replacement.
A successful transaction inserts fourteen new immutable revisions and preserves
all exclusions and historical quote fingerprints. The
[dedicated contract](FAX_EEA_REFERENCE_MAINTENANCE.md) owns tables, source meaning,
actor permissions, failure behavior and local/hosted proof boundaries.

## Native alert recovery — 1 November 2026 production 1.1.24

Production 1.1.23 corrects forbidden-route and historical-postal inspection.
Production 1.1.24 projects paired numeric alert markers after closed-field
validation, because the native SQL parser rejects conditional JSON aggregates.
The reviewed native fallback uses Automatic mode and a 300-second execution
interval: its supplied five-minute window retains both original and freshness
failures and requires classified healthy evidence for recovery. Original failure
retention increases from one to five minutes; nominal detection waits for the next
five-minute cycle, plus external scheduling/ingestion/delivery delays. The separate
minute heartbeat, destination, threshold and hourly reminders remain unchanged.
The runtime and final saved native configuration were verified on 1 November;
that observation does not qualify every provider renewal or a new email receipt.
No quote, consent,
provider authority, immutable deadline, send gate or missing source proof is
extended. Resend still needed a separately authorized inspection key at that
dated observation; the 1.1.26 inspection status above supersedes that gap.
See [the alert contract](FRESHNESS_ALERTING.md).

## Consumed provider deadlines — 30 October 2026 candidate

The existing minute scheduler runs bounded provider maintenance before unrelated
outbox work. Migration 0068 adds tenant-bound freshness bindings, incidents and
durable inventory cursors; 0069 adds Pingen refresh leases/results; 0070 adds
Resend qualification state and immutable source evidence. These migrations remain
unapplied in production. [Provider freshness](PROVIDER_FRESHNESS.md) owns the
consumer/deadline map and current qualification limits.

The collector uses actual selected production bindings, not arbitrary source-age
heuristics or past traffic. It distinguishes explicit inactivity from lost
credentials, missing bindings and failed reads. Pingen follows active preparation,
including when final sending is disabled, and groups only the latest complete
generation. Resend separately exposes automatic-tariff and account-limit status;
a manual replacement policy suppresses the unused automatic setting.

Pingen's real organisation GET must reproduce the same account/country/EUR/window
profile before an atomic new 90-day generation. Source method evidence retains
its dates and each prepared-letter price remains a real calculator result. Resend
requires genuine domain, public-price and ECB reads for the pricing snapshot;
selected account limits also require genuine Usage API capacity. The atomic
30-day qualification never creates an absent or revoked limit policy. Optional
inspection credentials never replace the sending
credential. Exact predecessor comparisons, leases and quote deferral preserve
immutable prices/quotes and approvals. Resend caps, account-wide reservations,
holds and unknown outcomes are never reset. Confirmed contradictions block their
actual consumer: domain/binding affect both, capacity affects acceptance, and
price affects automatic pricing. An exact qualified manual override retains its
own price/expiry. An unavailable read gives no extension.

The reconciler uses exact UTC deadlines and an 86,400-second warning threshold.
It fences stale/conflicting evaluations and resolves only inspected bindings.
Separate closed freshness signals report at-risk state and failed controls;
Cron completion is an independent heartbeat. The native monitor extension is a
reviewable local plan, not configured or delivery-qualified. Scanner's separate
watchdog candidate warns at 42 hours of loaded signatures, preserving 48-hour
qualification and the 72-hour runtime gate. No observation renews business consent,
expert delegation, sessions, quote TTL or operator authority.

Runtime-first compatibility preserves strict legacy Resend qualification before
0070; an unrelated database failure never fabricates evidence. Missing maintenance
schema is reported without stopping unrelated outbox work. No public REST/MCP
maintenance route or new product permission is added.

## Durable review access and tariff maintenance — 30 October 2026

Additive migration 0066 stores a revocable continuous reviewer-access overlay; it
does not rewrite archived tariff/authority rows or their historical fingerprints.
Current SQL views require the exact sole restricted reviewer, membership, sender,
recipient and no-send configuration. New quote hashes bind `review_access_id`;
legacy quotes retain their original material. The continuous path uses archived
reference dates while retaining the quote's own 900-second limit and all durable
execution exclusions. Revocation or guard drift closes validation with no legacy
fallback. [The reviewer contract](REVIEW_FAX_PREPARATION.md) owns this boundary.
The compatible reader must be fully deployed before adding the nullable quote
pointer; bounded old-schema reads and null-omitting historical hashes make that
[staged rollout](REVIEW_FAX_OPERATOR.md#safe-runtime-and-schema-rollout) possible.

Additive migration 0067 independently registers exact live commercial-source
bindings. The existing scheduler resolves the current selected Telnyx catalog
link before bounded source and ownership reads, uses a lease/backoff and defers
replacement while a quote remains active. The original CSV is never a fallback
when authenticated current discovery fails.
The existing private provider-inspection service binding can qualify this fixed
catalog GET before registration, with no database write or new public endpoint.
An atomic guarded replacement inserts a new immutable tariff instead of changing
its predecessor's dates. This grants no channel, consent, mandate or provider
execution; failure preserves old history and expired pricing fails closed.
[Automatic tariff maintenance](FAX_TARIFF_MAINTENANCE.md) owns source meaning,
registration and operational gates. Neither migration installs an access or
registration row by itself. Production 1.1.20 now includes 0066–0067 and their
separately authorized exact access/route installation; restricted-reviewer
preparation and the first genuine automatic fax refresh were observed. This
does not qualify unrelated routes, other providers or actual delivery.

## Strict registration tooling — 30 October 2026 candidate

The operator-only strict MCP registration candidate is documented in [MCP_REGISTRATION.md](MCP_REGISTRATION.md). It changes no Worker, token-validation, tenant, consent or sending contract. Provider activation remains separate and disabled by this source update.

## Selected-original MCP App — 26 October 2026

The App-only transport, published in 1.1.6, adds private R2 staging and tenant-scoped D1 part receipts
through migration 0063. The official App bridge carries verified fixed parts;
one finalization claim assembles and validates the immutable full original before
the same quota, private document-registration, scanner and validation pipeline as
binary/inline upload. PDF bytes never enter SQL. D1 receipts, R2 writes, quota,
registration and completion remain separate operations with explicit uncertainty
recovery; they are not a distributed transaction. Current authority and expiry
fences apply across waits and final registration. See the
[authoritative transport contract](PRIVATE_DOCUMENT_UPLOAD.md#selected-local-originals-through-mcp-apps--disabled-candidate).

The default-off resource/tool gate supports an exact current connection/revision
qualification window or a separately explicit general production rollout after
review and actual qualification. Both retain current writer/OAuth authority; the
candidate activates neither mode by itself. It adds no direct browser networking, Origin exception, public
file source, OAuth scope, provider or infrastructure. Cleanup runs in the existing
minute scheduler before identity/provider availability gates so those outages do
not indefinitely retain abandoned staging. Cancellation/expiry fences writers
before deletion of only owned staging; registered/deduplicated originals retain
their existing policy. Exact host payload/privacy behavior and concurrent
resource headroom require independent qualification.

One active App session is scoped to the user within the current workspace. A
separate database-wide finalizer lease bounds App assembly; minute cron reclaims
expired capacity after fencing the original writer, without replaying its
pipeline or deleting an original. That lease does not bound concurrent ordinary
imports or prove total isolate memory. Recoverable part uncertainty and terminal
pipeline uncertainty have distinct App behavior, with
[same-original recovery](PRIVATE_DOCUMENT_UPLOAD.md#staging-limits-and-unknown-outcomes)
and no automatic retry or transport switch.

## Document email entry — 26 October 2026 candidate

Individual web and MCP document email now enters the existing account-based
secure distribution service by default. The recipient opens **My documents**
with the matching verified account; no separate document password is generated.
See [email authoring and compatibility](PROTECTED_EMAIL.md) and the current
[recipient/approval journeys and authority matrix](SECURE_DISTRIBUTION_JOURNEYS.md).
This source update does not rewrite historical invitations or prove deployment.

## MCP issuer migration — 25 October 2026 candidate

The explicit trusted MCP alias and independently selected discovery domain are
defined in [the Auth0 domain contract](AUTH0_CUSTOM_DOMAIN.md#independent-mcp-trust-and-discovery).
Both token families use the server-owned canonical signing-key source and retain
the exact verified token issuer in the authentication snapshot. Identity,
membership, connection, revocation and mandate queries keep canonical keys.
Postal/expert fences compare the signed issuer with that verified snapshot;
no scope, personal authority or approval is inferred from an alias. Discovery
rollback retains configured token trust. Browser/native issuer-bound PKCE
transactions and provider configuration remain independent. Source and synthetic
JWT tests do not establish actual host consent, refresh or deployed activation.

Private original-file import adds an independent upload-only capability after
current OAuth writer authorization. Migration 0061 stores the hashed capability
and bounded identity/connection/expiry snapshot, never a replayable OAuth token.
The binary route validates the exact original then enters the existing private
document/scanner pipeline; status remains OAuth protected. It grants no read,
approval, purchase or sending authority. [Private upload](PRIVATE_DOCUMENT_UPLOAD.md)
owns its limits, same-ID recovery and actual-host/iPhone qualification boundary.

The bounded `import_inline_pdf` candidate admits one original up to 64 KiB through
MCP when runtime HTTP egress is unavailable. It strictly validates canonical
base64, actual size and SHA-256 before side effects, then internally reuses 0061
reservation/receipt processing under the current OAuth identity without a fetch.
The same conditional claim, SQL time/authority fences, quota, private document
registration and scanner/quarantine pipeline apply. No new migration, scope or
send authority is added; MCP input remains bounded to 2 MiB. The host must relay
the original encoding intact; context/truncation and real-client qualification
are explicit boundaries rather than an implied10MiB inline capability.

## Frontend presentation and bootstrap — 25 October 2026 candidate

`public-site.json` owns canonical public paths; the public renderer and
`build-public-pages.mjs` derive complete generic/four-language HTML, metadata,
localized assets and sitemap from that registry. The four detail routes reuse
existing pricing, fictional example/film, setup and PDF-offer contracts. Their
metadata is shared by static generation and client navigation. Small public page
components join the initial application graph; ordinary registered same-origin
links change browser history without reloading HTML or route code. Complete
static HTML remains useful before entry JavaScript is ready. `public-footer.json` owns shared four-language
navigation. React, status and eligible public error adapters consume the same
source; status includes it in its source fingerprint and manifests the generated
footer bytes. [HOMEPAGE_REDESIGN.md](HOMEPAGE_REDESIGN.md) owns this public contract.

`PublicHomeClosing` precedes the homepage's common footer: its existing localized
invitation, installation link and large stamp appear above the home-only panorama.
The same `PublicFooter` follows every main-site public route, including home,
with its compact stamp, two decorative original swallows, sixteen links and
colophon. The home-only large closing stamp and three panorama birds remain
above that common footer. `theme-media.ts` supplies native picture media selection for Brand,
panorama and the shared `editorial/article-picture.tsx`; system follows CSS media
before scripts, while explicit themes select only the matching asset. Separate
RGBA dark derivatives preserve original light sources and expose the actual page
background without CSS filters or added paper framing. Asset provenance does not
replace source/manifest/served verification.
Header/app stamps preserve white paper inside each asset's actual inner blue
frame, with transparent exterior/perforations and no outer contour or wordmark
cartouche. Engineering's existing `StampPaper` remains unchanged; its geometry
is not a universal inset rule for the different main/status/API portrait asset.

The shared appearance enum resolves system/light/dark independently of account
language. Main-origin bootstrap uses the validated local
preference and bounded nonsecret host-only cookie. Standalone server HTML accepts
only the enum, adds no session/database lookup and retains script-free system
fallback, CSP, cache and route authority. Separate origins retain separate state.
The palette themes controls around a PDF/template; it never rewrites or filters
original document content. [THEMES.md](THEMES.md) owns surface-specific behavior
and final qualification; a theme cookie confers no authentication or approval.

Personal routes mount the small personal shell without workshop-session gating.
They still require the authenticated personal session before document reads.
Entering personal navigation clears cached workshop state and invalidates its
pending bootstrap; aborted or late results cannot reapply an old identity,
language or redirect. Returning to a workshop rereads current authority. Personal
content remounts on observed user change, and list retry remains separate from
session renewal. Unused workshop editors/viewers remain lazy. See
[FRONTEND_PERFORMANCE.md](FRONTEND_PERFORMANCE.md); its local controlled timings
are not hosted latency or server CPU proof.

Workshop entry starts the requested static route module alongside session
verification, while private data and useful content remain authority-gated.
Accepted route transitions retain the current screen until code is ready, with
existing unsaved-work vetoes and identity/resource fences. No speculative
private-data read or business action is added.

The independent status UI reads availability/history and removes internal report
presentation. Worker collection, stored observations, sanitized browser-report
read/ingestion and source-bound qualification remain unchanged. Its neutral
unknown state and partial history never activate a business capability. These
presentation changes add no binding, business migration, tenant relation, paid
service or provider call. Current member, personal-document, immutable approval,
exact-byte, acceptance/outbox and unknown-provider-outcome invariants remain intact.

25 October 2026 branch candidate: PDF verification becomes an individual purchase
for an exact original and selected profile. New subscriptions and recurring renewals
are retired; immutable historical consent, charges and reports remain preserved.
Only a current browser administrator can accept the explicit purchase. Failed
engine execution does not create a settled charge; a complete conformance report
can be billable whether its rules pass or fail. Billing administration retains
current browser-administrator authority without a monthly entitlement. Current
price and terms: [unit-pricing contract](PDF_VERIFICATION_PRICING.md),
[PDF verification](PDF_ACCESSIBILITY.md). Source, CI, private-engine qualification,
authenticated financial proof and deployed activation remain distinct.

24 October 2026: migrations 0055–0059 separate personal authority from workshop
membership, bind immutable secure distributions and paid terms, enforce human
browser approval under the current document policy at SQL acceptance, and retain
restartable private copy jobs. `SENSITIVE_DOCUMENT_AUTHENTICATION` defaults to
`strong`; the requested live profile explicitly selects `verified_account`.
Unknown values fail closed. The selected profile requires a verified account
and email, an identity-linked Auth0 session and signed primary `auth_time`.
The 27 October 2026 candidate reuses the current valid session for
`verified_account`; the explicit `strong` policy retains its shorter freshness
windows. The [current account-policy contract](SECURE_DISTRIBUTION_JOURNEYS.md#authority-and-entry-conditions)
owns those requirements. This does not create MFA evidence.
Migration 0059 records `secure_approval_evidence.authentication_mode`
and creates the singleton `secure_document_authentication_policy(id=1, mode)`,
defaulting to `strong`. The operator sets its mode explicitly; the Worker never
writes this policy. Environment/D1 disagreement denies access. SQL acceptance
rechecks the current D1 policy and identity, including historical receipts;
an ordinary approval cannot satisfy a policy changed back to `strong`.
The `guteneo-sensitive-v1` family alone no longer denotes strong assurance.
Private page images/text and autonomous personal objects use distinct envelope
contexts and versioned wrapping keys. Final content authorization writes its
audit event after R2 waits and rechecks current sessions/grants. OAuth
distribution writes use current credential fences; no atelier token opens the
personal vault. Queue and bounded maintenance recover pending jobs without
retrying an unknown external communication. Read
[the secure distribution contract](SECURE_DISTRIBUTION_IMPLEMENTATION.md)
before changing these invariants. Runtime key ownership, provider configuration
and the hosted account journey remain separately qualified deployment gates.
The session's `documentAccessMode` and `documentAccessAllowed` describe current
policy eligibility for the UI; the server rechecks each action and its applicable
session requirements. `strongAuthentication` remains factual and may be false while
the explicitly selected verified-account policy permits access.

23 October 2026: [candidate 1.0.0](V1_RELEASE_CANDIDATE.md) uses the root package
version for application capabilities, MCP server identity and public release
metadata. MCP input is bounded before schema/domain work. Template suggestions
revalidate current membership/OAuth authority, edit permission, revision and AI
transfer consent before inference and before returning content. Web resource
state is scoped to its path; cancelled reads cannot expire a newer session.
No database migration or new business authority is introduced.

10 October account language: authenticated dashboard views and Belvédère resolve
the same saved user preference; only account configuration exposes a selector.
The existing private Belvédère guard supplies a validated locale enum in its HTML,
without changing authorization or exposing account identity to public responses.
Focus refresh reuses the existing browser session endpoint. See [MULTILINGUAL.md](MULTILINGUAL.md).

10 October status service: an independent public Worker and dedicated D1 retain
bounded public observations and daily aggregates, separate from business data.
Read-only dispatch validation reuses domain checks without approval, acceptance,
quote refresh or provider calls. See [STATUS_SERVICE.md](STATUS_SERVICE.md) and
[PRODUCTION_DRY_RUN.md](PRODUCTION_DRY_RUN.md); local qualification and deployed
evidence remain distinct.

## Current production origin contract

The [VBS edition](VBS_EDITION.md#architecture) is a separate frontend for the
four customer applications. Its assets Worker serves the site. Sign-in, browser
sessions, role checks and provider authority belong to the canonical application
Worker. An exact configured origin lets the browser read the canonical API and
make CSRF-protected writes. Gare has an independent grant and return bridge.

The customer API and its Auth0 callback use `https://guteneo.com`. Their Cloudflare
Worker disables both `workers.dev` access and version preview URLs. The former
`https://guteneo-app.nclsppr.workers.dev` address is closed, not a fallback. The
separate fictional browser-only design preview is outside this change and keeps
its own static-only contract in [PUBLIC_PREVIEW.md](PUBLIC_PREVIEW.md).

Browser login, the host-only login cookie and the Auth0 callback use the canonical
origin. Browser client callback, logout and allowed-origin configuration must
exclude the closed application host; assistant callbacks remain separate.
Publication verification compares the release manifest and assets on the canonical
origin, then independently verifies that the closed hosts no longer serve the
application. See [MAIN_RELEASE.md](MAIN_RELEASE.md). This origin restriction does
not change workshop roles, membership, permissions or approval authority. Auth0
configuration and synthetic tests do not qualify an actual human login/callback.
Earlier dated descriptions of a second application origin remain historical.

9 October integration candidate: visible personal identity, read-only login email,
current workshop role/permissions and browser-only responsible contacts, with an
explicit Auth0 account-change action. Belvédère is reconciled with current main
and its additive migration becomes 0052. See [ACCOUNT_IDENTITY.md](ACCOUNT_IDENTITY.md)
and [DASHBOARD_IDENTITY_PROOF.md](DASHBOARD_IDENTITY_PROOF.md) for contracts and
executed proof. Merge, production migration/configuration and deployment remain
separate evidence.

Historical 2 October PDF verification subscription candidate, now retired: migrations 0050–0051 add immutable recurring
browser consent, atomic credit debits and tenant-scoped diagnostics. A private
veraPDF 1.30.2 service is reached through `PDF_VALIDATOR`. Exact bytes, paid
access and current browser/OAuth credential SQL fences guard writes. Diagnostics
do not change quarantine, approvals or originals. Preview has no business
binding; activation is off. See [PDF_ACCESSIBILITY.md](PDF_ACCESSIBILITY.md).

2 October follow-up: five synthetic demonstration templates, owner-only library
removal (additive migration 0049) and discoverable REST/MCP authoring rules extend
the local candidate. Existing generated PDFs and history survive removal; see
[TEMPLATES_DATA_DISTRIBUTION.md](TEMPLATES_DATA_DISTRIBUTION.md).

2 October templates candidate: the recovered template/data workflow is reconciled
with main in an isolated worktree, using additive migrations now numbered 0044–0048.
XML sources and per-record delivery channels extend the recovered implementation.
Historical September test totals do not qualify this candidate. Current evidence
and external qualification limits: [TEMPLATES_DATA_DISTRIBUTION.md](TEMPLATES_DATA_DISTRIBUTION.md).
The user subsequently authorized coordinated publication of that templates
candidate; real communication and provider activation remain separate.

## Belvédère read-only platform boundary — 2 October 2026 candidate

The browser-only `/belvedere/<server-secret>` handler provides deliberately global
metadata projections after checking a signed login evidence record, current
session/membership and the sole verified email `nicolas@pieper.fr`. Optional
subject pinning further restricts Auth0 identity. This capability is separate
from workspace roles, OAuth scopes and expert mandates. Every child API read
rechecks the guard; no recipient/content read or business mutation is added.
All cross-table associations still join on organization keys. Existing tenant
APIs retain their original authorization scope.

Migration 0052 stores private login evidence, opaque native public identifiers,
minimal country-only successful-connection observations and safe action-code
audit records. Ninety-day history filtering plus bounded cron deletion apply to
the new telemetry. Cloudflare credentials remain server-only and connectors use
read permissions. Deployment and real provider qualification are separate gates;
see [BELVEDERE.md](BELVEDERE.md).

2 October local role candidate: administrators manage the workshop; supervisors
receive independent approval and reporting options; operators prepare; observers
read operational content. Existing members lose approval/reporting until an admin
assigns supervisor rights. Workshop creators become administrators; individual
and CSV invitations add verified-email onboarding into an existing workshop.
Migrations 0042–0043 and separate invitation mail activation are required before
publication. See the
[role guide, migration contract and local proof](WORKSPACE_ROLES.md).

2 October integration candidate: outstanding web/native language work, Claude
dashboard and OAuth tooling, Resend/protected delivery and plugin packaging are
reconciled for a coordinated main release. Email activation and Auth0 policy
changes remain separate. Original uncommitted work is preserved. See
[the integration inventory, migration order and evidence boundary](INTEGRATION_RELEASE_2026_10_02.md).

22 September local candidate: the website and isolated native iOS candidate support
French, English, German and Luxembourgish with welcome/profile language controls
and a shared personal `preferredLocale`. Additive migration 0038 is required
before server publication. Display choices do not change document bytes, recipient
input, approval fingerprints or provider options. No production publication or
App Store qualification is claimed. See [MULTILINGUAL.md](MULTILINGUAL.md).

21 September 2026 candidate: Resend delivery without a document, with a PDF, or through a protected link at EUR1 per hosted document. The REST/MCP contract is shared; passwords are browser-only, acceptance is atomic and billing occurs once. See [PROTECTED_EMAIL.md](PROTECTED_EMAIL.md) for the current contract and [RESEND_PROOF.md](RESEND_PROOF.md) for publication evidence. Earlier dated sections remain historical.

## Native companion candidate — 22 September 2026

`ios/` is a native SwiftUI/PDFKit client of `/api/mobile/v1`, not an HTML wrapper.
A human browser consent issues a single-use 60-second S256-bound code; its exchange
creates a hashed native session, bounded by one hour and its parent browser
session. Each request checks current membership and account policy. Native tokens
use their own authorization scheme and cannot become browser or MCP authority.
Tokens stay in the device-only Keychain; URLSession uses no cookie or disk cache.

The native actor can import/read documents and prepare/cancel commands through
the same domain services. It cannot approve, confirm, manage expert mandates or
access billing. `/auth/mobile/review/:id` preserves browser CSRF, immutable
fingerprint review and separate explicit approval/confirmation, without a billing
navigation surface. Migration 0037 adds native credentials and deletion requests;
it has not been applied in production. Deletion requests are not completed deletion.
See `IOS_API.md` and `ACCOUNT_DELETION.md` for boundaries and outstanding decisions.

21 September candidate: postal preparation supports a per-letter left/right window, one document-review/transfer action, automatic bounded quote follow-up and one human final send action at the exact price. Migration and unchanged consent/tenant/quote boundaries are described in [POSTAL_STREAMLINED.md](POSTAL_STREAMLINED.md). This entry is implementation evidence, not a production or native-client qualification claim.

21 September candidate: browser and MCP postal setup use the same transaction
and provider/profile checks. MCP mutations require current administrator OAuth
authority and `dispatches:prepare`, fenced again in the write. Migration 0034
records immutable submission origin and a tenant-bound snapshot of the OAuth
issuer, user, client, connection identifier and authorization revision. The snapshot
is verified against the active connection on insertion and does not reference its
mutable row, so later tenant rebinding cannot move historical provenance.
Reads do not renew pricing; explicit renewal retains the existing sender,
profile and revocation guards. Send approvals and expert mandates are unchanged.
See [MCP_POSTAL_JOURNEY.md](MCP_POSTAL_JOURNEY.md).

Historical bounded path, 21 September 2026: marketplace review may use real reference fax quotes
with immutable `review_prepare_only` purpose. An explicit operator authority
binds one tenant, sender and exact recipient for at most 30 days; actual reference
revisions expire within 168 hours. Approval, expert acceptance, reservations and
all provider paths reject these quotes. The live Luxembourg pilot and its
24 September deadline are unchanged. No automatic refresh or production setup
is performed by that historical migration. The current continuous-access overlay
is documented in [REVIEW_FAX_PREPARATION.md](REVIEW_FAX_PREPARATION.md).

Candidate, 20 September: an explicit optional postal address page creates a separate immutable PDF while preserving the source. Simplex adds one page; duplex adds a cover and blank verso to preserve original page pairs. The final document is scanned and reviewed again, and its exact pages feed the existing quote/approval flow. This candidate is not deployed; see [POSTAL_ADDRESS_PAGE.md](POSTAL_ADDRESS_PAGE.md).

20 September postal opening adds a browser-only administrator setup, immutable
tenant-bound sender declarations and qualified EUR calculator policies. Sender
authorization is explicitly administrator-declared, with no physical-address
verification claim. Migrations 0030–0031 preserve historical quotes and bind the
postal price excluding tax into the approved fingerprint. See
[POSTAL_ACTIVATION.md](POSTAL_ACTIVATION.md) for the release and evidence boundary;
the older dated publication descriptions below remain historical.

Local candidate, 18 September: selected hosted OAuth clients may renew through
Auth0's native rotating, expiring refresh grants. Claude retains refresh tokens;
the Guteneo browser and Worker introduce no token store or keep-alive timer.
Current membership, connection revocation, scopes and separately expiring expert
mandates remain enforced on each API call. See [CLAUDE_RENEWAL.md](CLAUDE_RENEWAL.md)
for the pending activation and host qualification.

Local candidate, 17 September: hosted PDF imports accept public HTTPS DNS
sources without a provider-domain allowlist. The candidate enables
`global_fetch_strictly_public` for public egress in the hosted API runtime;
local URL imports stay
disabled because Miniflare does not provide that guarantee. Direct-download,
exact-byte and scan gates remain. Source rejection precedes scanning and does
not create a quarantined document. See [PUBLIC_PDF_IMPORT.md](PUBLIC_PDF_IMPORT.md)
for the contract and release limits.

Local candidate, 17 September: the expert assistant journey now exposes the
current connection's mandate and remaining limits, reads immutable PDFs as
bounded page images in the conversation (including before postal preparation),
and returns explicit recovery actions. The paginated review covers every page
before issuing an approval token. Human administrator activation/renewal remains
explicit, with a direct connection link and return-to-chat guidance. See
[EXPERT_CHAT_JOURNEY.md](EXPERT_CHAT_JOURNEY.md) for proof and release boundaries.

Local candidate: `document_analysis` persists bounded PDF verification recovery
for the existing minute cron. Status reads are read-only; exact-byte validation,
current membership and a document-scoped lease fence every promotion. The
technical quarantine status remains the send gate. This candidate requires
migration 0028 and a coordinated release; see
[DOCUMENT_ANALYSIS_RECOVERY.md](DOCUMENT_ANALYSIS_RECOVERY.md).

One TypeScript application, React/Vite assets and Hono API with shared domain operations; stateless official MCP v2 handler. Dedicated document Worker isolates browser processing. D1 owns authorization-related membership and all business commitments. R2 contains exact immutable private bytes. Since the controlled domain switch on 17 September 2026, the production-mode application serves `https://guteneo.com`, backed by EU-jurisdiction D1/R2, queues, a private ClamAV container and the private document Worker. Auth0 is configured; a completed signup and browser session still require qualification, and live communications remain disabled. The same backend is reachable at `https://guteneo-app.nclsppr.workers.dev`, but browser login must start on the canonical domain to retain its host-only callback cookie. The separate public design preview at `https://guteneo-preview.nclsppr.workers.dev` serves browser-local examples, with only static assets and no access to the application backend. See [LIVE_RELEASE.md](LIVE_RELEASE.md) for dated release proof.

```mermaid
flowchart TD
  Human["Browser and human approval"] --> API["API / shared domain"]
  Assistant["Assistant / OAuth MCP"] --> API
  Identity["Auth0 identity"] --> API
  API --> D1["D1: jobs, approvals, quota, outbox"]
  API --> R2["Private R2 documents"]
  API --> Scanner["Private ClamAV container"]
  API --> Renderer["Isolated document Worker"]
  D1 --> Publisher["Outbox publisher / cron"]
  Publisher --> Interactive["Interactive Queue"]
  Publisher --> Bulk["Campaign Queue"]
  Interactive --> Consumer["Conditional job claim"]
  Bulk --> Consumer
  Consumer --> Providers["Telnyx / SES / Pingen"]
  Providers --> Webhooks["Verified durable callbacks"]
  Webhooks --> D1
```

A queued transition is a D1 write whose SQL trigger verifies approval, reserves quota and writes outbox. Queue publication may duplicate and is repaired by cron. A conditional claim creates one attempt. Expired submitting leases become unknown, not queued. Successful supplier acceptance and delivery are separate facts. In fax v3, financial settlement is a third fact: terminal delivery alone retains the approved reservation. A qualified usage proof tied to the exact tenant, quote, attempt, provider reference and current administrator records immutable private supplier costs, applies the firm customer cap, accumulates fractional consumption and releases the remaining reserve atomically. No public API or assistant can submit that proof; automated Telnyx cost-record correlation is not yet qualified. A complaint after delivery remains representable. Cancellation stops queued/prepared work only; already attempted sends require provider-specific reconciliation.

Approvals bind fingerprint of normalized recipient, immutable document ID/hash, sanitized final HTML/text, sender, options, estimated cost and ceiling. Browser approval is the default. Optional expert delegation is activated only by the connection owner through an authenticated administrator browser session, with channel, ceiling, daily budget/count and expiry bounds. MCP review hashes bind the exact dispatch and current policy/connection revision; delegated acceptance rechecks current OAuth authority and reserves its daily budget in the same transaction as quota/outbox. This records delegated authority, not a claim that the model verified fresh human consent. See [EXPERT_APPROVAL.md](EXPERT_APPROVAL.md). Content changes create a new command. Campaign membership freezes when approved; current bounded campaign import prepares individual recipients and requires individual approvals. Large asynchronous manifest materialization is a future extension, not claimed delivered.

## Runtime and location

D1 migrations 0001–0023 are applied remotely, with 177 matching domain schema objects and clean integrity/foreign-key checks. Release `118ce087` publishes the fax usage model; no active tariff is installed and live sending remains disabled. See [LIVE_RELEASE.md](LIVE_RELEASE.md) for the exact deployed source and versions. The canonical domain belongs to the application Worker; the preview has no custom-domain route. Public static pages pass through host-aware response policy: only canonical public documents and images are indexable, while alternative hosts, account/API/auth routes and private query parameters retain noindex. `robots.txt` follows the same origin policy. Public asset access does not bypass authentication on private routes.

D1 and R2 provisioning plans require EU **jurisdiction**, not merely a location hint. Binding R2 also declares `jurisdiction: eu`. This says nothing about all Workers execution, Browser Run processing, Auth0 tenant, email routing, Telnyx/Pingen subprocessors, logs or backups. Those locations and contracts require qualification before live data. Originals never become public assets.

## Evolution threshold

D1 paid database limit verified at 10GB; operational alert at 5GB, migration planning at 7GB. Monitor p95 persisted acceptance >2s for 15 minutes, D1 overloaded errors >0.1%, oldest outbox >60s, uncertainty count >0, and callback projection p95 >10s. These are initial engineering thresholds, not measured SLO claims. Bounded indexed scans, pagination and per-organization limits come first. PostgreSQL migration would preserve command IDs, immutable manifests and unique constraints, translating acceptance SQL triggers into transactions; no second backend is built now.

## Deliberate first-release limitations

Real sends remain gated by verified live estimates and external configuration. Deterministic simulation traverses actual D1/Queues/domain paths. The local PDF browser is a development substitute; separate real Cloudflare Browser Run byte/render evidence is recorded in SCANNER.md. Scanner definitions require refresh at least every 72 hours and currently need an operational daily rebuild/redeploy procedure. Marketing is disabled until real unsubscribe policy/event handling are qualified. Platform content-operator access is not implemented; there is no universal operator bypass. No Cloudflare Workflow, KV, custom OAuth server or VBS dependency. The optional studio LLM adapter described below is not enabled or live-qualified by this candidate.

## Template/data workflow — candidate, 21 September 2026

`TemplateWorkflowService` extends the existing application service boundary. D1
stores immutable published envelopes, mappings, durable generation records and
distribution manifests; private R2 stores originals and exact artifacts. The
private document Worker executes pdfme in the existing isolated browser runtime.
The source scanner accepts bounded exact bytes on a separate private route.
Generated documents have owner-level access inside the tenant; legacy documents
retain their existing organization visibility. Dispatch/campaign/postal reads
also enforce that private document authority. Generation is separate from
approval, sending quota and provider attempts. Optional configured OpenAI calls
produce reviewable proposals only. See [the implementation report](TEMPLATES_DATA_DISTRIBUTION.md).

## Secure sending session and final action — 27 October 2026 candidate

The current [secure journey contract](SECURE_DISTRIBUTION_JOURNEYS.md) reuses a
valid verified account session and combines browser review approval/activation
in one explicit priced action. The strong policy retains its separate freshness
requirements. Migration 0065 aligns the persisted approval view/immutable guards
with the server policy; it changes no historical receipt, session expiry or
assistant authority. The live bridge validates the remaining transport reservation
after committed hosting. Unknown outcomes still require same-ID reconciliation.
Local source and signed synthetic tests do not establish migration publication,
actual Auth0 SSO, recipient login or Resend delivery.
