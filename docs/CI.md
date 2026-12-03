# GitHub verification pipeline

French browser fixtures assert the actual translated refusal shown by the
interface while their simulated API responses retain the English contract.
Restoring a catalog entry must update the corresponding visible-text assertion,
not weaken the tenant, membership, hidden-form or zero-write checks. A translated
refusal remains a refusal; fixture expectations must follow the selected locale.

The required checks remain **verify** and **scanner**. This workflow tests local
fixtures with read-only GitHub permissions and no production secret. Every PR
executes the complete suite, including documentation-only PRs. A `main` push
qualifies an existing complete proof for identical merged content or executes the
complete suite again. Feature-branch push runs remain disabled so an open PR does
not start two copies. No path filter removes application test coverage.

## Local build-output ownership

Run the full Node security stage before browser qualification in the same
checkout. `tests/security/preview-release-assets.test.mjs` intentionally invokes
both real release builders and rewrites `dist/preview` and `dist/web`. It must
not overlap a browser run or another build using those directories. After that
stage, rebuild the intended local application/preview, capture its asset manifest,
run browsers and recheck the bytes. Parallel jobs need isolated checkouts/output
trees. An HTTP 500 from a tree being rebuilt is failed qualification, not evidence
that a different artifact passed; preserve it and rerun with exclusive ownership.

## VBS edition browser verification

The edition has two separate build outputs. Visual and locale tests exercise
`dist/vbs-fixture` through the browser-only preview Worker. The connected client
tests exercise account entry, credentials and return navigation through a
loopback backend and the production VBS bundle with intercepted service requests.
Preserve each suite's browser report with its actual inputs. The canonical
application's release manifest and preview test results do not qualify the
connected VBS bundle. See the [edition commands and release sequence](VBS_EDITION.md#build-qualify-and-publish).

## Validate once and qualify an identical main merge

`scripts/ci/validation-proof.mjs` owns this optimization. A full run has 24 jobs:
the existing 23 plus a small qualification job. After the aggregate independently
accounts for every current Vitest file and browser test identity, a successful PR
may publish `ci-validation-proof-<run>-<attempt>` containing only `proof.json` and
`verified.json`. Creating or uploading this optional proof may fail without
invalidating genuinely completed tests; an absent proof cannot authorize reuse.

Only an ordinary two-parent `main` merge can reuse it. The qualifier verifies the
actual merged same-repository PR, exact base/head parents, GitHub's actual tested
synthetic merge commit and identical complete Git tree. It checks the latest
complete successful PR workflow/attempt and every expected job, exact immutable
artifact ID/digest metadata, self-hash and raw report hash, and a 24-hour age bound.
The CI policy in the trusted pre-merge base must agree: workflow/action pins,
`scripts/ci`, test configurations and package scripts/engines/development tools.
Current and tested lockfiles must match. Runtime dependencies or a product-version
change alone do not invalidate an otherwise identical-source qualification.

Each of the 22 test/build jobs records its actual Node patch, platform,
architecture and GitHub `ImageOS`/`ImageVersion`, bound to its execution SHA, run
and attempt. All records must be present, unique and agree with the verifier and
promotion environment. Missing or mixed image/runtime metadata preserves the full
validation but makes its proof ineligible. This is bounded runtime provenance,
not an attestation of all external services or an immutable Ubuntu package mirror.
The four shared CI actions use reviewed complete commit SHAs instead of moving
major references; update them through the normal full-qualification path.

On an eligible merge, fresh dependency compatibility and high/critical audit
checks still run. `scanner` reports the retained complete PR proof explicitly;
`verify` independently rechecks the sealed data, GitHub facts, current identity
and exact expected job outcomes. The eight expensive job families are allowed to
be skipped only on this validated path. A failed fresh check or changed proof
cannot produce a successful gate. A reused result is never issued as a new full
proof, so qualification cannot extend its freshness by chaining.

Missing, expired, inaccessible, foreign, incomplete, failed, ambiguous or changed
evidence selects the full suite before scheduling tests. A policy/toolchain change
therefore runs full on its first main merge. Drift after jobs have been skipped
fails the final gate. Setting repository variable `CI_FORCE_FULL=true` forces the
full route. Qualification reads bounded JSON only and never executes a downloaded
PR artifact; GitHub tokens remain environment-only and provider output is withheld.

Application publication still requires a successful CI gate on the exact current
main commit and the clean-main source/served-byte guards. `deploy:live` builds and
verifies the served release; it does not start another full application test run.
The engineering release wrapper separately retains its small fresh-build browser
checks. CI proof reuse grants no merge, deployment, provider or sending authority.

## Portable release test evidence

After the existing full or independently rechecked reused verification succeeds,
`scripts/ci/release-evidence.mjs` writes `test-proof.html` and `test-proof.json`
under `test-results/ci/release-evidence/`. Both are retained in the immutable
`guteneo-verification-attempt-<attempt>` artifact. This dependency-free renderer
also runs on the reuse path without installing npm dependencies again. It does
not qualify a run, replace any verifier, create a tag/Release or deploy anything.

Every package version must have authored `docs/releases/<version>.md`, beginning
with `# Guteneo <version>` or `# Guteneo <version> — <title>`, with meaningful prose
and at least one second-level section. A missing, empty or wrong-version note
fails verification. Keep the supported markup simple: paragraphs, headings,
hyphenated lists, bold text, inline code and credential-free HTTPS links on the
repository or canonical product/engineering origins. Raw HTML is escaped.

Optional PNG images occupy their own Markdown line. A note may reference
`../evidence/<file>.png` or a repository-relative
`ios/QA/Screenshots/<file>.png`. Only flat files in those two approved directories
are accepted: at most six images, two MiB each and eight MiB combined, with bounded
PNG dimensions. Absolute/remote/escaping paths, symlinks, unsupported images and
oversized input are refused. Select synthetic screenshots already cleared for
publication; a path restriction cannot inspect the privacy of pictured content.
The verifier's sparse checkout retains notes and these PNG directories only.

The HTML is self-contained: embedded PNGs, local styles, no script, fonts,
network reads or report server. It preserves the existing complete Vitest/browser
counts and declared skips, all browser evidence attempts, exact execution SHA and
tree, reviewed head, run/attempt and qualification limits. A reused main summary
is cross-checked against the already qualified sealed proof and explicitly shows
the original tested SHA, prior run/attempt, artifact digest and identical tree.
Raw sealed data, logs, test bodies, provider responses and secrets are not copied.
Screenshots are labeled repository illustrations; native, security, hosted and
real-provider results are never silently added to the inventory counters.

The report is generated during `verify`; the GitHub run still owns the final
workflow conclusion. Missing or malformed inputs fail report generation, and the
final artifact upload preserves available diagnostics. Correct the authored note
or renderer through normal review, then rerun the affected gate without replacing
failed evidence. Release operators attach the portable files directly under the
[main release procedure](MAIN_RELEASE.md#version-anchor-readable-notes-and-portable-test-proof),
which binds named releases to an exact remote version tag and automatic deployments to the verified main push SHA and CI attempt.

Local qualification on **10 November 2026** covers full/reused provenance and
counter refusals, note-version gating, escaping, bounded safe image/file reads,
and offline Chromium at desktop, 390-pixel and 320-pixel widths with zero network
requests or overflow. These are renderer fixtures, not a new hosted CI result,
physical-device check or production receipt. Meaningful regressions live in
`tests/security/release-evidence.test.mjs`; recheck the offline layout and complete
CI/validation-proof guards when changing the format or input contract.

## Transfer each static byte once

The build job packages both complete static products through
`scripts/ci/build-artifact.mjs`. Its index binds the exact execution commit/tree,
canonical paths, byte counts and SHA-256. Equal bytes share one `objects/<hash>`
file across application and preview; the release manifests and hidden paths are
preserved. Consumers retain current-run exact artifact-ID selection and verify
the complete object inventory plus every selected release/health asset before
restoring ordinary `dist/web` and `dist/preview` paths. Tampered, missing, extra,
symlinked or escaping paths fail. Existing output directories are refused rather
than overlaid; no package/code from a prior PR artifact is executed for promotion.

Only browser/distribution source checkouts omit media originals, native sources
and engineering sources they do not execute. Authored narration `scripts.json`
files remain because preview checks read them. Source-media and narration tests
still receive their complete inputs in checks/security/build. Raw browser
screenshots/traces remain in immutable `ci-debug-browser-*` child artifacts; the
aggregate downloads compact required JSON/digests and retains its compact verdict
instead of duplicating every child's debug bytes.

## Timing and qualification — 30 October 2026

| Successful source                                                              | Wall time   | Sum of runner execution |
| ------------------------------------------------------------------------------ | ----------- | ----------------------- |
| [Main after #120](https://github.com/nclsppr/guteneo/actions/runs/40978447614) | 15 min 04 s | 103 min 54 s            |
| [PR #122](https://github.com/nclsppr/guteneo/actions/runs/40998467239)         | 14 min 39 s | 102 min 48 s            |
| [Reviewed #124](https://github.com/nclsppr/guteneo/actions/runs/41028495479)   | 22 min 50 s | 103 min 55 s            |
| [Optimized #125](https://github.com/nclsppr/guteneo/actions/runs/41034945110)  | 14 min 20 s | 96 min 23 s             |

The #124 run queued each browser/distribution job for roughly 7 min 41 s. Those
parallel waits explain most of its extra wall time; summing queued minutes would
overstate a person's wait. GitHub's usage endpoint reported zero standard Ubuntu
runner billing for the three baseline public-repository observations, not a zero total bill:
artifact storage, other services and account-specific charges remain separate.

Before this optimization, the static artifact was about 799 MiB and eleven
consumers downloaded it. Broad consumer source checkouts contained 636.8 MiB. A
real sparse checkout of the same reviewed tree contains 31.5 MiB and retains all
nine authored narration scripts; application/preview discovery and the status
build passed locally. That removes about 605 MiB of irrelevant source per
consumer, before Git transport compression. A clean local build at `8b661e0a04decf7ed1efb498920a3c164cc64f8e` packed 688 files into 485 unique objects: 837,728,378 logical bytes became 432,683,847 stored bytes, removing 405,044,531 duplicate bytes (48.4%). Eleven identical downloads would therefore avoid about 4.15 GiB before small index/ZIP overhead.

The first optimized hosted run, #125 attempt 1, completed all 24 jobs. Its actual
static archive was 432,896,927 bytes versus #124's 837,847,377 bytes, a 48.33%
reduction including index/ZIP overhead. Across the eleven browser/distribution
consumers, median checkout time fell from 11 to 3 seconds and median artifact
download time from 17 to 8 seconds; reconstruction added a 2-second median. Sum
of runner execution fell by 7 min 32 s, or 7.25%, from #124. These are dated
observations, not a controlled performance benchmark: source revisions and runner
conditions differ, and #125's consumer queues were roughly 3 seconds. Its wall
time ends at the final job's completion. The slowest iPhone WebKit job still took
667 seconds, equal to #124; its application, preview and control-tower assertions
remain intact. Transfer savings do not remove that test execution cost.

The exact `ci-validation-proof-41034945110-1` artifact contains only `proof.json`
and `verified.json`, with matching archive/report hashes. Its full proof records
156 Vitest files and 3,232 passing tests, plus 1,393 discovered browser
results: 1,371 passed and 22 declared skips. All 22 suite runtime records agree
with verification on Node `v24.22.1`, Linux/x64, `ubuntu24` image
`20261026.354.1`, synthetic commit `d43e1a357f5d4fd836e3d7975b8302d14ce06f6e`
and tree `7189e30e27b357af37c94e498c034ea5b6ae6009`. This establishes complete
hosted full-run evidence, not a successful reused main promotion.

At the time the #125 measurements were recorded on 30 October 2026, no successful
live reuse had been observed. Avoiding a second roughly 15-minute complete
execution remained an estimate, subject to runner queues and fresh audit/proof
checks. The first CI-policy merge, #125, deliberately runs full. A later ordinary same-repository merge with
unchanged policy and an exact, fresh, uniformly recorded runtime can exercise the
positive route; neither synthetic controller tests nor #125's full proof establish
live reuse. Test coverage is unchanged, including all browser/media/tenant assertions.

Git LFS is not introduced: current sparse checkout already avoids over a GiB of
archived blobs, and tests still need current media bytes. Actions LFS downloads
consume the repository owner's allowance, while repeated complete file versions
consume storage. The documented Free/Pro download allowance is 10 GiB/month;
Team has 250 GiB. Plan, usage and budgets must be checked before any future
migration. No history rewrite, LFS quota purchase or spending-limit change is made.
[GitHub LFS billing](https://docs.github.com/en/billing/concepts/product-billing/git-lfs)
and [Playwright's browser-cache guidance](https://playwright.dev/docs/ci#caching-browsers)
own those external constraints. Browser binaries are still installed normally;
a cache does not remove their OS dependencies.

Private scanner and PDF-validator package locks retain the patched Undici and
ws transports across Wrangler upgrades, like the root and engineering locks. Their
`miniflare` overrides apply to every resolved Miniflare version; a selector limited
to the previous version would silently stop applying when Wrangler changes its
dependency. The PDF validator also preserves its reviewed Sharp override. Reinstall
and audit each independent package after changing either toolchain. The
[CI and release guide](../apps/engineering/src/content/docs/engineering/ci-and-release.mdx)
records the advisories behind these overrides and when to remove them.

The provider-maintenance candidate preserves the published Miniflare/workerd
and Wrangler tuples plus the unrestricted Undici security floor. Adding migration
0071 reaches a local D1 VDBE allocation limit around a 22,000-instruction global
integrity program; it does not justify changing applied migrations or disabling
CHECK constraints. `node scripts/migrate-remote.mjs --verify` compares source and
transport schemas and trigger semantics, runs exhaustive D1 application-table
checks plus global foreign-key verification, then proves global integrity on
those exact persisted SQLite files through native Python. The two-engine proof
binds nonce, role, schema and table inventory in a fresh private directory. It
identifies all WAL-aware files read-only, then verifies global CHECK constraints
in `mode=rw` with `query_only=ON` and a proved refusal of UPDATE. SQLite read-only
`quick_check` can omit CHECK evaluation despite its enabled flag, so the flag
alone cannot qualify constraints. Only a local checkpoint on an existing file may
mutate the database between phases. The final read-only immutable global physical
check requires empty WAL/journals and stable bytes. D1 excludes protected internal
tables; the native global checks cover all physical pages and framework metadata.
SQLite version and each proof phase are recorded. CHECK enforcement stays on
throughout; partial table checks alone cannot pass. Python 3 with standard-library
SQLite is required and missing support
fails closed. Complete Linux CI remains required, and this local fixture proof
does not establish production physical integrity. The
[D1 migration proof](D1_MIGRATION.md#local-sourcetransport-integrity-protocol--1-november-2026-candidate)
owns the protocol and independent hosted readback boundary.

Populated legacy migration fixtures use `tests/helpers/d1-integrity.ts` to retain
exhaustive D1 checks at each assertion and native global integrity on the same
persisted file after the last mutation and disposal. The strict helper separates
the two-role `migration_pair` proof from the one-role `isolated_fixture` proof;
callers validate the returned kind. No CHECK constraint is removed. An absent or
empty WAL permits immutable identity selection; nonempty WAL always requires a
WAL-aware read, and final file/digest checks remain strict.

Hosted sign-in browser fixtures intercept the fixed Auth0 entry request and
explicitly abort that navigation. This preserves the current document for
pending/repeat-click/recovery assertions without contacting Auth0. A fulfilled
HTTP 204 is unsuitable with Playwright 1.64: Chromium keeps its navigation waiter
pending and unrelated locator assertions time out. Handoff URL, locale,
return-route, duplicate-activation and cached-return assertions remain required;
this synthetic transport behavior does not qualify real provider login.

Public-navigation browser checks prove document reuse with a random identifier
bound to the current Window, plus zero document navigation requests. Exact
`performance.timeOrigin` equality is unsuitable for that identity assertion:
the 30 October WebKit run observed a one-millisecond difference within the same
navigation sequence. Timing values remain in the attached measurements; the
identity check has no clock tolerance and still fails on a new document.

## Independent work

- `dependencies`: locked install, supported MCP peers/template engine/transport
  checks and high/critical audit before the costly root build, rendering and test
  matrix. Failed preparation blocks downstream work and aggregate success; the
  independent scanner/PDF-validator checks retain their own locked packages.
- `checks`: TypeScript, ESLint, exact local migration transport/schema verification and the existing cost-model report. `npm run check:integrations` also rejects a stale MCP/plugin synchronization record before the remaining checks; see the [maintained package procedure](LLM_SETUP.md#mandatory-mcp-plugin-and-archive-synchronization).
- Developer documentation: `npm run docs:check` includes the feature-atlas and MCP annotation-document checks once, alongside the other documentation guards. The atlas requires synchronized Markdown/HTML views, valid code/contract/test references and complete role/journey fields. Review also checks that every feature change updates the registry; generated-byte validation alone cannot discover undocumented behavior.
- `vitest`: four native Vitest shards on separate runners. Files remain sequential inside each shard; process isolation, D1/R2 fixtures and all transaction/race assertions are unchanged. Browser-backed integration files, including `secure-resend-journey.test.ts`, are excluded here and run once in `security`.
- `security`: the exact-PDF Chromium integrations, the secure-distribution/Resend journey and **every** Node security test, including Chromium and WebKit setup-form tests. Chromium is installed before those integration files execute. The renderer's existing narrow AppArmor allowance was moved unchanged into `scripts/ci/chromium-sandbox.mjs`; no browser sandbox is disabled.
- `build`: builds the final live frontend once before the unchanged local, private-document and live Worker dry runs, then builds the separate fictional preview and status assets and dry-runs the status Worker. `build:live` uses the same non-preview Vite configuration and integration-package checks as the former initial `build:web`, adding the release snapshot, canonical public pages and manifest. The final artifact already used this live frontend before deduplication. Preview compilation flags and manifests remain separate. TypeScript runs in `checks` rather than again through `npm run build`. The two browser asset directories are passed to browser jobs as a same-run, SHA-named artifact; these are test artifacts, not approved deployment bundles.
- `browser`: nine isolated runners: three shards for each of desktop Chromium, mobile Chromium and iPhone WebKit. Each migrates/seeds its own D1 and retains one Playwright worker. Desktop and iPhone also partition their corresponding public-preview project across the same three shards. Belvédère runs on the first shard of each supported profile; status runs on desktop shard one. WebKit jobs install Chromium too, because the local PDF renderer needs it. CI's explicit `GUTENEO_E2E_PREBUILT=true` starts the existing local server without rebuilding the supplied application artifact; normal local commands continue to build as before.
- `distribution-e2e`: isolated TesterArmy profiles run fourteen `strong` and two `verified_account` account, pricing and secure-distribution results against isolated local D1/R2 and the real local PDF renderer. Identity assurance is an explicit simulation fixture. Model calls, telemetry and browser traces are disabled. The strict gate requires every expected case, zero skips/flakes/model calls and a current privacy marker; artifact upload also scans the captured console output for actual fixture invitations. See [the suite guide](../tests/distribution-e2e/README.md).
- `engineering`: installs root and its own locked dependencies, audits the independent package, checks generated content, builds the static site, runs its Chromium/WebKit browsers and verifies asset-only deployment by dry run. These checks provide no business credentials or publication authority. See the [curated pipeline guide](../apps/engineering/src/content/docs/engineering/ci-and-release.mdx).
- `pdf-validator`: retains its separate locked dependency installation, typecheck and complete validator suite.
- `scanner`: retains its separate dependency installation, typecheck and complete scanner test suite.

The standalone four-language MCP Apps SDK fixtures run once on desktop Chromium
shard three, with the same report paths and immutable evidence selection. They
remain outside the Playwright inventory. The successful 27 October baseline
[40543944920](https://github.com/nclsppr/guteneo/actions/runs/40543944920)
spent 47 seconds on this step in its critical first desktop shard; the next
successful [PR run](https://github.com/nclsppr/guteneo/actions/runs/40553851575)
spent 43 seconds. Moving the step, removing duplicate documentation invocations
already covered by `docs:check`, and avoiding the overwritten frontend build
preserve every assertion. These are measured placement/duplication findings,
not a qualified wall-time improvement; runner queues and artifact transfer vary.

`verify` uses `always()` and depends on every job above. On the full route, failed, cancelled or skipped dependencies cannot produce a successful final gate; the strictly qualified promotion route is defined above. It merges the five native Vitest blob reports without rerunning tests, checks every assertion succeeded and compares the resulting file list with all current `tests/unit/**/*.test.ts` and `tests/integration/**/*.test.ts`. Missing, duplicated and unexpected files fail. There is no fixed assertion total to update when tests are added. The matrix uses `fail-fast: false` so a failure in one shard preserves the other shards' evidence.

When adding an integration that launches actual Chromium, route it to the existing
browser-equipped `security` job and exclude it from the ordinary Vitest shards.
The routing regression in `tests/security/ci-results.test.mjs` discovers browser
launches, checks that every excluded file executes once in that job and requires
browser installation before execution. The 27 October 2026 secure-invitation
addition exposed this dependency gap during release review; local browser success
does not prove a clean hosted runner has the executable. Keep failed exact-source
CI evidence and qualify the corrected PR and merged revision before publication.

The browser skip registry binds each exception to an exact suite, project, file,
title and reason. Renaming or splitting a test requires checking the independent
inventory against every declaration. The Classic/V2 mobile navigation scenarios
now execute on both desktop Chromium and iPhone WebKit; their former desktop
exception is removed, leaving the other eighteen project-specific skips intact.
The 29 October V2 sidebar geometry case is desktop-only: its two declared
mobile-project skips bring the registry to twenty project-specific exceptions.
The Studio space candidate adds the same exception for its 1280 × 720 check in
`studio-space.spec.ts`, bringing the registry to twenty-two.
The 3 November Administration recovery renames that check for Correspondence
and adds a separate check for the former member address redirecting to
Administration. Both verify desktop sidebar geometry; only mobile Chromium and
iPhone WebKit skip them, with the unchanged reason `Desktop sidebar geometry;
phones use the collapsed navigation.` The registry therefore contains twenty-four
project-specific exceptions. Desktop Chromium must execute both scenarios.
The recovery's first corrected browser run passed its component jobs but the
aggregate rejected the stale title and undeclared second case. Recovery updates
only these exact declarations, with regressions rejecting the former title,
nearby titles and mismatched files, reasons, projects or suites. It grants no
additional permissions or deployment authority.
The gate still rejects obsolete declarations, unexpected skips and incomplete
execution. Validate registry maintenance with `verifyBrowserEvidence` against
the original current-run reports and fresh inventories, not just `--list` or
synthetic fixtures. This local replay does not replace the next hosted CI run.

The separate `production-e2e.yml` schedules twenty-eight fixed anonymous production checks every six hours. It publishes a sanitized report to the independent status service using GitHub OIDC bound to the report hash. This is distinct from pull-request CI and the fifteen-minute HTTP monitor. It does not receive Guteneo credentials, approve a document, send a message or deploy the application. Missing, stale or version-mismatched reports remain unknown. Real authenticated production qualification is explicitly unavailable until dedicated accounts, genuine Auth0 login under the selected document policy and human-approved synthetic fixtures have been qualified; see [the monitor](PRODUCTION_BROWSER_MONITOR.md) and [account procedure](PRODUCTION_TEST_ACCOUNTS.md).

## Hosted timing qualification — 26 October 2026

The earlier delay combined an oversized sequential browser job, Ubuntu package
download latency in the engineering job, and failures that required corrected
source to pass fresh PR and merged-main checks. Publishing the application and
documentation is a separate, shorter step after those checks. The timing below
measures complete GitHub runs from creation to their final completed job; it does
not include local implementation, human authentication, merge waiting or public
verification.

| Completed main run                                                                               | Source                                     | Jobs passed | Wall time   |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------ | ----------- | ----------- |
| [Pre-sharding baseline, 25 October](https://github.com/nclsppr/guteneo/actions/runs/40226465628) | `03daa4136de8999cc79018f33f2a22038917c621` | 16          | 25 min 49 s |
| [Current qualification, 26 October](https://github.com/nclsppr/guteneo/actions/runs/40254684422) | `f94664ff77c532c0c6b352109f565f6768091c2b` | 22          | 12 min 22 s |

The qualified main run used one attempt. Its independent inventory accounted for
all 1,131 current browser IDs across nine matrix rows and eight suite/profile
inventories: 1,112 passed and 19 retained their declared skip conditions, with
zero retries, missing IDs or duplicates. Vitest covered 135 files and 2,802 passed
assertions. These are dated observations, not fixed coverage thresholds; the
verifiers derive future coverage from the then-current sources.

The observed workflow wall time fell by about 52%. This comparison does not
isolate runner availability, caches or network variability, and it establishes
neither an SLA nor lower aggregate runner cost. Parallel jobs repeat setup.
Continue comparing complete exact-source runs and retain failed-run evidence;
never remove assertions, merge protections or report verification to meet a time
target. An authorized delivery still checks the PR and the actual merged main
revision before deploying, then verifies the served release independently.

`.github/dependabot.yml` proposes weekly grouped updates for all four npm packages
and workflow actions. Routine version updates remain minor/patch, with explicit
MCP peer and PDFme engine compatibility holds. Each update retains the full
pipeline, supported-dependency graph check and high/critical audit. The dependency
preflight compares MCP runtime versions and resolutions with the exact PR base or
previous main SHA and requires a shared version increase for a change. Manifest-only
updates follow the [dependency maintenance contract](DEPENDENCY_UPDATES.md).
For every successful main push the [application release workflow](MAIN_RELEASE.md#automatic-application-publication)
independently verifies the exact SHA, canonical job inventory and latest attempt
before reconciling D1 and publishing the Worker. The read-only test workflow
produces the CI proof the publisher consumes.

## Evidence and caches

`guteneo-verification-attempt-<n>` contains the complete merged `reports/vitest.json` on full runs and compact verified inventories/provenance. Original per-job reports, restoration proof, logs and cost model remain in immutable `ci-evidence-*` child artifacts; browser visual proof and traces remain in `ci-debug-browser-*`. Intermediate evidence artifacts are retained for 14 days, including when a job fails; the reusable browser builds expire after one day. Downloaded evidence keeps separate artifact directories to avoid report filename collisions. The historical tracked restoration report is copied only by the shard that actually passed the restoration test. Browser runners remove historical screenshot fixtures before testing so their artifacts contain only images generated in that run.

### Manual reruns and artifact identity

A manual job rerun can leave several immutable artifacts with the same name in
one workflow run. Select the newest creation timestamp for each logical name
before downloading its exact artifact ID; artifact IDs and API listing order do
not establish chronology. The bounded selector reads every current-run metadata
page through `scripts/ci/select-artifacts.mjs`, checks the run/repository/head
identity, and refuses ambiguous timestamps,
expired or malformed latest artifacts. It never falls back to an older passing
artifact. The downloaded browser reports still require the exact execution SHA,
run ID, valid attempt, original digests and complete independent test inventory.
For a pull request, GitHub's run head can differ from its synthetic merge SHA;
metadata provenance and executed-source identity are checked separately.

Main CI producers append `-attempt-<n>` to their physical artifact names. The
selector groups only reviewed producer families by logical name, accepting
legacy unsuffixed names and a single terminal positive safe-integer attempt
suffix no greater than the actual run attempt. Creation time remains the
selection clock; the suffix does not grant authority or replace provenance.
Raw physical names and exact selected IDs remain in the selection record.

This also avoids a transport defect observed on 10 November 2026. In run
`42736475065`, all tests passed after one unchanged WebKit media rerun, but the
pinned download action `9000827` (8.0.2) deduplicated equal names by descending
numeric ID before honoring selected IDs. The selector correctly chose newer
artifact `13727929529`; the downloader retained older `13728221552`, merely
warned about the missing selected ID, and returned eight browser rows. The
unchanged nine-row verification gate refused this incomplete evidence.
Attempt-unique physical names prevent that pre-filter from dropping a selected
retry while preserving failed observations. Existing same-name uploads cannot
be retroactively repaired; qualification requires the corrected producer run.

The reusable proof already has a unique `ci-validation-proof-<run>-<attempt>`
name. Its exact source/runtime checks and rejection of mixed-attempt reuse are
unchanged, as are all report hashes, suite inventories and test assertions.
Local qualification passes all 701 Node security checks, including focused
workflow-producer expansion, lower-ID retries, legacy names, mixed attempts and
malformed/expired/ambiguous metadata. Fresh hosted qualification is recorded in
the pull request; no artifact is deleted or report manufactured.

Only the browser, distribution and aggregate jobs receive `actions:read` for
current-run metadata. Downloads retain the existing action and report formats;
there is no artifact deletion, automatic test retry, production credential or
new release permission. A metadata/read failure blocks the job. Preserve failed
attempts and inspect them before an explicit rerun; a newer failed report must
still fail the unchanged result gate.

On 26 October, merged run `40261598557` passed all 21 prerequisite jobs on its second
attempt, but aggregate verification read the older failed WebKit report from a
same-name directory collision. The selector correction needs its own full PR
and merged-main qualification. This observation proves no production change or
repair of the independently documented Linux media stall.

`node --test tests/security/ci-artifacts.test.mjs` covers the metadata selector
with synthetic pagination, chronology and refusal cases. A read-only local
execution against the affected run's actual metadata selected its second-attempt
WebKit artifact while preserving both observations; this is not hosted workflow
or production qualification.

Full test jobs use lockfile-keyed `setup-node` npm download caching and still run `npm ci`; metadata qualification and reused verification use dependency-free Node helpers. `node_modules`, Miniflare databases and browser session state are not reused. Browser binaries are installed only in jobs that require them. No new browser cache is added: Playwright documents comparable download/restore costs and the need to install Linux system libraries anyway. A measured later change can revisit this choice; it is not assumed to save time.

All jobs that install Ubuntu packages, including `engineering`, run the existing
`scripts/ci/ubuntu-mirrors.mjs` before that installation. It prefers the runner's
official HTTPS Ubuntu archives while retaining Azure as a fallback, without
changing package signatures, suites or dependency coverage. On 25 October, the
documentation job omitted this setup and spent over twelve minutes downloading
packages from Azure before its browser assertions had started. This is setup
latency, not a product-test failure. Unexpected mirror configuration fails closed;
retain the failed or cancelled run and qualify the corrected source in fresh CI.

The public-preview configuration uses one worker in CI too. Its real audible media cases share Linux GStreamer/audio resources; concurrent sessions have produced a fully buffered, visible, unpaused player whose clock never advanced. No decode, progression, duration, locale or final-frame assertion is removed, and production playback is unchanged. The application suite already uses one worker.

On `main` run 37109071599, exclusive sessions did not eliminate the intermittent
Linux WebKit media stall. The manual rerun instead failed the uncertain PDF
request journey: three synthetic mouse clicks completed, but the third produced
no request after the error notice collapsed and moved the form. Both failures
and their traces remain evidence; their internal causes are not established.
Phone projects now activate these real-media and explicit PDF-replay controls
with Playwright's trusted touch gesture (`tap` when `hasTouch`), while desktop
retains mouse clicks. No browser APIs are mocked in the delivered-media tests,
and all clock/decode/seek and same-key/new-key assertions remain required.
This is qualification of the intended device input, not proof of a WebKit fix.

## Mobile preparation input qualification — 26 October 2026

PR run 40243121283 reached the V2 consent scenario with an empty required email
field, so native validation prevented any dispatch POST. The field was already
empty just after `fill`; no source-driven recipient reset or relevant JavaScript
exception was established. Three isolated macOS experiments passed: one original
fill, one trusted tap plus sequential keyboard entry, and one fill followed by
release of the two real held document/sender GET responses. They did not reproduce
Linux or a response arriving during insertion, and establish no historical cause.

Run 40246543758 passed that V2 scenario but failed a different fax-ceiling case:
the first phone field remained empty after its fill, while the typed decimal
comma and selected PDF were retained. Native validation again prevented a POST.
No JavaScript exception or source-driven reset explained the missing input, and
nearby data replies alone establish no cause. Preserve this separate failure.

The two scenarios share one input helper: one trusted tap plus sequential
keyboard entry on touch projects, and one fill on desktop. Each checks the exact
value and focus after entry and the exact value before submission, without
printing the recipient. Only the V2 scenario holds its two real GET replies until
after the gesture and releases their unchanged bodies. The fax scenario retains
its original request timing, literal typed `1,5`, normalized phone and exact
150-cent POST assertions. No refill, automatic retry, fixed sleep, longer timeout
or business assertion removal is allowed. This qualifies the intended input
path, not a claimed product-state repair or paste qualification. Required
exact-source PR and merged-main checks remain complete.

## Checkout optimization — 9 October 2026 candidate

The exact deployed `4ce1bdd467f9aa35f98e525986db888eff3bf977` still passes
all required checks. Its [main run 37928685996](https://github.com/nclsppr/guteneo/actions/runs/37928685996)
took 17 min 03 s; the preceding [PR run 37926010842](https://github.com/nclsppr/guteneo/actions/runs/37926010842)
took 24 min 24 s. These are observed workflow durations, not the optimized result.

| Measured step                 |  Main | Previous PR |
| ----------------------------- | ----: | ----------: |
| Build checkout                | 186 s |       184 s |
| iPhone checkout               |  26 s |       189 s |
| Verification checkout         |  86 s |       190 s |
| iPhone application assertions | 327 s |       431 s |
| iPhone preview assertions     | 139 s |       187 s |
| Build-artifact upload         |  26 s |        22 s |

Checkout alone took 298 s on the main build → iPhone → verify critical path and
563 s on the PR path. Initial parallel jobs each spent 163–232 s checking out
main, while the isolated scanner and PDF-validator assertions took seconds.
The tree has 1,804,117,453 uncompressed tracked bytes, including archived film
production material that none of these checks consumes.

The candidate uses sparse checkouts. General checks, Vitest, security, build and
browser jobs retain all application assets, all tests and the complete narration
package. They exclude only `videos/guteneo-gutenberg/archive/`,
`videos/guteneo-gutenberg/media-parts/` and old `reports/screenshots/` evidence.
All 1,528 retained files total 614,533,844 bytes: 65.9% fewer tracked bytes to
materialize. No tracked file is deleted from the repository. Fresh screenshots
are still generated and uploaded, and both production and preview videos remain
covered by their existing byte, decode, progression and locale checks.

| Sparse job         | Retained tracked bytes | Required scope                                                              |
| ------------------ | ---------------------: | --------------------------------------------------------------------------- |
| Scanner            |                643,537 | Package, shared observability source, workflow fixtures and root files      |
| PDF validator      |              1,067,248 | Complete package and root files                                             |
| Final verification |              2,690,037 | Complete unit/integration test inventory, CI scripts and root configuration |

Shared browser harnesses belong under the retained `tests/fixtures/` scope.
The final verifier loads their imports while discovering every expected test;
a helper available in full browser jobs but absent from the verification
checkout must fail discovery. Before moving or adding shared helpers, reproduce
the verifier's exact sparse patterns and run every `suitePlans()` inventory.
Never waive an import failure or substitute an older inventory.

`actions/checkout@v7` automatically fetches with `blob:none` when sparse checkout
is requested. The binary-heavy browser-build artifact uses compression level 0
so an already-compressed MP4/WebP bundle is not compressed again. The same
artifact contents, same-run SHA binding, suite commands, assertions, browser
projects, sequential database isolation, required jobs and fail-closed coverage
gate are retained. No path-based test skipping or dependency cache trust is added.

Local validation uses independent sparse copies of the deployed source, not a
full checkout that could accidentally hide missing dependencies. It checks the
complete scanner and PDF-validator suites, exact retained path inventory,
public-video bytes, CI failure/coverage gate, feature-map references and all three
asset builds. The checks passed: scanner 29 Node + 38 Python assertions,
PDF validator 30 Node + 18 Python assertions, both package typechecks, 4 CI-gate
and public-video-byte tests, 62 narration tests, ESLint, the feature-map checker
and web/live/preview builds (264 live assets). A separate sparse verification
copy also merged the five downloaded main-run blobs and accounted for all 102
files / 1,926 passing assertions with the unchanged strict gate. Only the
GitHub workspace prefix was rebased in temporary report copies for local path
matching; this is report compatibility proof, not a fresh run of those assertions.

This validates checkout scope; it does not establish a hosted speedup. Record the optimized GitHub run and artifact size after the PR runs,
then compare both wall time and aggregate runner time with these two baselines.

Sources: [checkout sparse-fetch implementation](https://github.com/actions/checkout/blob/v7/src/git-source-provider.ts),
[artifact compression settings](https://github.com/actions/upload-artifact#altering-compressions-level-speed-v-size).

## Hosted result — 9 October 2026

[Run 37976971718](https://github.com/nclsppr/guteneo/actions/runs/37976971718)
passed **13/13 jobs** on `1d38b2ecc86e657bf1b4ce149fa30642583ab573`.
The strict gate accounted for 102 files and 1,928 assertions. This source
precedes the monitor's adaptation to the owner's subsequent canonical-only
routing change; the CI workflow and optimization are identical.

| Measure                                     | Deployed main baseline | Optimized run | Observed change |
| ------------------------------------------- | ---------------------: | ------------: | --------------: |
| Workflow wall time, including initial queue |            17 min 03 s |   14 min 12 s |          −16.7% |
| Aggregate runner job durations              |            84 min 03 s |   50 min 36 s |          −39.8% |
| Aggregate checkout steps                    |            31 min 03 s |    6 min 40 s |          −78.5% |
| Build job                                   |                  277 s |         113 s |          −59.2% |
| Build checkout                              |                  186 s |          34 s |          −81.7% |
| Scanner checkout                            |                  232 s |           2 s |          −99.1% |

The optimized run included 63 seconds of initial queueing. Its iPhone job
actually took 637 seconds versus 618 seconds on main: the improvement concerns
checkout, build and final-gate overhead, not a claim that every test is faster.
Compared with the preceding PR baseline of 24 min 24 s, wall time fell 41.8%.
These are observed runs, not a guaranteed future duration; compare several
subsequent runs for a stable median. The final monitor follow-up requires its
own CI status before merge.

## Measured baseline and candidate limits

Baseline read from GitHub on 17 September 2026:

| Run                                                                             | Source    | `verify` duration | `npm test` | Application E2E | Preview E2E |
| ------------------------------------------------------------------------------- | --------- | ----------------: | ---------: | --------------: | ----------: |
| [main 35194664673](https://github.com/nclsppr/guteneo/actions/runs/35194664673) | `9b70dfe` |       13 min 23 s |      479 s |           160 s |        45 s |
| [PR 35193744771](https://github.com/nclsppr/guteneo/actions/runs/35193744771)   | `ef2c15a` |       10 min 30 s |      296 s |           162 s |        44 s |

The slower baseline's Vitest portion is 470.69 s, with 454.46 s executing tests. Its historical per-file durations projected onto the standard four shards (excluding the separately run PDF renderer) sum to approximately 55, 185, 104 and 95 seconds. That is a projection, not a new CI timing: runner variation, installation, queued jobs and artifact transfer add overhead. The expected critical path is now the slowest shard or browser job, followed by report verification, rather than the sum of all of them. More parallel runners may increase aggregate runner minutes even while shortening feedback; elimination of duplicate feature-push/PR runs saves redundant executions.

Local candidate validation on 17 September, based on `9b70dfe` (Node 24.18.0, Vitest 4.1.11):

| Check                                                     | Result                                                        |
| --------------------------------------------------------- | ------------------------------------------------------------- |
| Four simultaneous shards, isolated Miniflare fixtures     | 678 assertions pass; elapsed 45.52 / 120.17 / 60.23 / 59.59 s |
| Separate private PDF renderer integration                 | 12 assertions pass; 22.71 s                                   |
| Native blob merge plus inventory gate                     | 42 files, 690 assertions, no missing or duplicate file        |
| All Node security tests, including the new gate tests     | 117 pass; 23.75 s                                             |
| Application E2E using prebuilt assets, all three projects | 75 pass, 3 existing project-specific skips; 2.0 min           |
| Public preview, both projects                             | 30 pass, 4 existing project-specific skips; 19.5 s            |
| TypeScript, focused ESLint, all three asset builds        | Pass                                                          |

The browser suites were run sequentially against one local checkout; their GitHub split has not yet been measured. The test implementations and existing project-specific skips were unchanged. Local reports live under `test-results/ci/`, leaving the prior global JSON reports untouched.

Actual end-to-end GitHub duration and cache behavior must be recorded after the candidate PR runs. Local measurements validate execution and isolation but do not establish hosted speed or AppArmor behavior.

## Local reproduction

The normal `npm test`, `npm run build`, `npm run test:e2e` and preview commands are unchanged. To reproduce a CI shard without overwriting the main report:

```sh
npx vitest run --shard=1/4 \
  --exclude=tests/integration/document-postal-preflight.test.ts \
  --reporter=default --reporter=json --reporter=blob \
  --outputFile.json=test-results/ci/vitest-1.json \
  --outputFile.blob=test-results/ci/blobs/1.json
```

Run shards 2–4 and the excluded PDF integration with the analogous unique output paths, then use `vitest run --merge-reports=test-results/ci/blobs` to merge those files. Avoid mixing reports from different source revisions. Playwright projects must run in separate checkouts/runners or sequentially; parallel processes against one `.wrangler` directory are unsupported.

Sources: [Vitest sharding](https://vitest.dev/guide/improving-performance.html#sharding), [Playwright CI and browser caching](https://playwright.dev/docs/ci#caching-browsers), [GitHub required checks and skipped dependencies](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks#handling-skipped-but-required-checks), [Playwright reporters](https://playwright.dev/docs/test-reporters).

## Documentation and repository standards

CI requires `npm run docs:check` and `npm run check:standards`. Regenerate the atlas
with `npm run docs:build`; synchronize shared integration instructions with
`node integrations/sync-claude-workflows.mjs` and verify `node integrations/sync-claude-workflows.mjs --check`. Feature changes
must update both the source feature tree and affected developer documentation in
the same pull request. The [repository standards](REPOSITORY_STANDARDS.md) own the
language, routing, deduplication and exception policy; language checks are bounded
regression heuristics rather than linguistic or semantic proof.

## Automatic served verification after live deployment

The live publishing wrapper now runs `scripts/verify-release.mjs` after Wrangler
returns successfully, using the fixed canonical origin and the already validated
local `dist/web/release.json`. Completion requires matching source, public asset
bytes/hashes, robots policy and security headers. A failed verification reports
`RELEASE_VERIFICATION_FAILED`: publication has happened, but the release remains
unverified. The wrapper performs no automatic rollback, redeployment or retry.
Preview publication retains its existing independent contract.

This anonymous GET-only check sends no document and establishes no Auth0,
recipient, signed provider callback or inbox success. The local secure/Resend
cross-service regression runs in the existing application suite. Real canaries
need dedicated accounts/recipients, separate authorization, bounded costs and
observable signed outcomes; fax/postal production tests must never run implicitly
on every deployment. See [operations](OPERATIONS.md) and the
[engineering release guide](../apps/engineering/src/content/docs/engineering/ci-and-release.mdx).

### Heterogeneous hosted mirror defaults — 1 November 2026

The optional APT mirror preference encountered a different default list on AWS
Ubuntu 24.04.5 image 20261018.96.1, while the same source passed on Azure image
20261025.353.1. This failed before browser installation, not in product tests.
The helper now returns an unrecognized list byte-for-byte unchanged and lets the
runner use its existing APT defaults. Only the previously recognized three-entry
Azure configuration receives the existing priority adjustment. No repository,
URI, suite, signature, workflow or required browser test is replaced or skipped.
Regression fixtures verify exact preservation and known-list idempotence.

## Served-verification download workers

The [main release procedure](MAIN_RELEASE.md#bounded-served-file-download-concurrency)
owns the bounded `GUTENEO_RELEASE_VERIFY_CONCURRENCY` option. Live publication
preflights its value; the default remains four and serial verification uses one.
Receipts expose the chosen count and unchanged 30-second per-request deadline.
Synthetic security tests exercise complete body reads at one/four workers,
invalid-value refusal before requests/publication and the same complete
manifest/hash/header/robots checks. CI test inventories and qualification gates
are independent of this operator-side read setting.
