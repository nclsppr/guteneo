---
title: "Operations and reliability"
description: "34 capabilities in the operations branch of Guteneo."
sidebar:
  order: 20
---

<!-- Generated from docs/feature-map.json. Run npm run docs:build; do not edit this view. -->

**Access boundary:** Restricted operator authority required.

Canonical application deployment is implemented in source with separate application and D1 credentials. The release workflow records hosted schema qualification and served asset verification for each deployed SHA. Check its artifact for production evidence.

**Surfaces:** Authorised operator/CI tooling and private services, including scripts/operator-application-release.mjs; anonymous monitoring has no workshop authority.

[Read the engineering guide](/engineering/security-and-reliability/) · [All features](/features/)

## Capabilities

<ol>
<li id="feature-1ed8bad43f18">Interactive/bulk queues, transactional outbox and idempotence</li>
<li id="feature-956a14c35607">Authenticated provider callbacks and logs without sensitive content</li>
<li id="feature-cbbefe486542">Private read-only Telnyx operator inspection reports bounded callback status/canonical-match booleans without raw URLs or credential extraction; fresh provider state requires separate proof</li>
<li id="feature-639f87168d5c">Reconciliation, bounded recovery and dead-letter queues</li>
<li id="feature-c6dd739b2965">Ordered D1 migrations and restore bookmarks; strict migration-pair and populated-fixture proofs keep CHECK constraints, combine exhaustive actual-D1 application-table/foreign-key assertions with nonce/schema-bound native global checks on the exact persisted files after final mutations, prove constraints in query-only mode after read-only identity selection, permit only a bounded local WAL checkpoint before the final immutable physical check and record stable-file/engine evidence without claiming production physical integrity</li>
<li id="feature-87f993395bed">Private scanner, renderer and validator releases from clean main; root-Wrangler loopback qualification bridge with temporary secret, Origin refusal and no secret transfer; deployment wrapper and hosted runner share strict production pdfValidation.available=false on canonical guteneo.com before container qualification; explicit private forced-stop recovery never replaces graceful idle proof, and runtime-private helpers cannot return a container stub</li>
<li id="feature-65604bd01772">Backend/security/browser suites and exhaustive CI. Dated 26 October main run 40254684422 on f94664ff77c532c0c6b352109f565f6768091c2b passed 22 jobs: 1,131 discovered browser identities, 1,112 passed and 19 declared skips, plus 2,802 unit/integration assertions; this establishes source/fixture qualification, not authenticated clients or business delivery. CI.md owns current execution and qualification limits. The standard-1 validator remains max 1 with 5-second idle; its separately dated hosted corpus covers 100 pages/9.887 MiB and does not establish an infrastructure bill</li>
<li id="feature-f6e751d0b366">Manual CI reruns retain all immutable artifacts; deterministic current-run metadata selection downloads the latest logical artifact by exact ID, with scoped read permission and unchanged complete-result gates; CI.md owns provenance, refusal and recovery</li>
<li id="feature-0860eb993dd2">Release from clean, synchronized, verified main</li>
<li id="feature-d35cb15a18d3">Release manifests contain canonical public assets with exact byte hashes; shared application/preview redirects preserve old page/download links without duplicate alias files; unexpected redirects fail served verification; retired workers.dev/preview closure has separate evidence</li>
<li id="feature-3ebafa0151f6">Local production monitor uses bounded anonymous canonical reads and retired-host refusal checks, page hashes, private-access refusal and 120-second staleness; partial feature proof, no sends or permanent task</li>
<li id="feature-2eb834115a08">Idempotent cursor-wrap purge with tenant-bound tombstones/success audit and R2/audit failure recovery without recounting completed purges</li>
<li id="feature-b3c8636a3f23">Targeted CI checkout preserves suites and published media; excludes immutable work archives and prefers official Ubuntu mirrors without dropping tests</li>
<li id="feature-b622d5386dba">Explicitly authorised daily antivirus maintenance and six-hour exact hosted-health/signature/token watchdog; visible failure without customer scans/sends; GitHub outage requires independent monitoring</li>
<li id="feature-3d7d712b8b1e">One source version with release comparison; dependency updates qualified by audit/tests/exact build without paid configuration</li>
<li id="feature-1217012ad371">Dated high/critical registry advisory gate via audit:dependencies does not guarantee unknown-defect absence</li>
<li id="feature-34ce16adfe4b">Repository standards and automated checks require English authored sources, valid English routes and synchronized feature/developer documentation</li>
<li id="feature-e16ee26106cc">Separate secure render/deposit queue work, bounded lease reconciliation and shared/personal retention cleanup; revocation, erasure, acquisition and immutable evidence remain distinct</li>
<li id="feature-b39ab84c3889">Documented provider/tariff maintenance separates official price, private account observation, immutable quote and actual outcome; stale sources trigger maintenance and approved commitments retain their price</li>
<li id="feature-94f806220e30">Live deployment completes only after anonymous exact-release verification; a post-deploy verification failure remains a failed release without automatic redeploy or rollback</li>
<li id="feature-7ffa1272e943">Fixed secure-distribution and private page-render route labels plus one SECURE_PREPARATION_FAILED signal per durable preparation failure, including exhausted jobs; no content, recipients, business IDs or raw errors enter logs</li>
<li id="feature-978cb22613bb">Signed negative Resend/SES/Telnyx/Pingen receipts emit one fixed failure signal after the durable projection claim, including recovery after prior event application; receipt HTTP 200 does not hide the operational signal</li>
<li id="feature-3fed11c3ffea">Native Cloudflare failure and missing-cron Monitors were configured and reread on 27 October 2026 with an owner-designated email destination; configured delivery and actual receipt remain separate evidence</li>
<li id="feature-d6c63d9ceb1d">Prepared separate operator-only direct MCP Events incident schema and agent instructions define signed delivery, durable deduplication and bounded autonomous diagnosis/tests/draftPRs; no operator bridge, subscription, new permission or agent run is activated</li>
<li id="feature-157d08734bea">Chromium-dependent secure Resend journey runs once in the existing browser-equipped security job, outside ordinary Vitest shards; dependency-driven routing checks and aggregate inventory preserve complete coverage</li>
<li id="feature-df7dcc38bd55">CI builds the final non-preview frontend once before unchanged Worker dry runs, executes documentation guards once through docs:check and places the once-only MCP Apps SDK fixtures on desktop Chromium shard three; complete suites, immutable evidence and required main/PR gates remain unchanged, with hosted timing qualification separate</li>
<li id="feature-508725685f21">Root dependency updates follow the same current-main application publication as other checked changes. Unsupported MCP and PDFme versions remain held. MCP dependency changes require synchronized reviewed plugin packaging. Private service publication has its own gates.</li>
<li id="feature-330b2ad0eaea">Operator-only native strict Auth0 MCP registration controller defaults to sanitized GET inspection and requires an exact fresh fingerprint for separately authorized changes; preserves static clients, account connection, explicit scopes, current membership, consent and approval. Legacy-extension inspection, capacity, OIDC interoperability and real host qualification remain fail-closed activation gates; application deployment does not activate DCR.</li>
<li id="feature-c62f3d93a217">TypeScript 7 validator behavior tests use native Node type stripping and an exact JSONC parser declared in both root and service manifests; independent root-only and service-only installs preserve complete shared security assertions.</li>
<li id="feature-59c149ef471c">Every PR retains complete 24-job validation; an ordinary main merge may reuse a fresh complete same-repository PR proof only for identical Git trees, trusted CI policy, current locks, exact recorded runtimes and complete successful job/test inventories; missing or uncertain metadata runs full, fresh advisory checks remain, and an independent final gate rejects drift or arbitrary skips.</li>
<li id="feature-459721b72b29">Same-run static builds deduplicate identical bytes into commit/tree-bound SHA-256 objects, verify full object and selected release/health inventories before reconstruction, narrow only prebuilt browser/distribution source checkouts, preserve authored caption scripts and retain raw debug evidence separately from compact aggregate proof; no LFS migration, test removal or paid provisioning.</li>
<li id="feature-383511a05da4">Claimed dispatch preflight overlaps independent tenant reads before submission; maintenance cursor reads are combined while deletion, audits and mutation order remain unchanged</li>
<li id="feature-d30f73ab615d">GitHub Actions identifies a canonical application deployment by the immutable main push SHA and successful CI run/attempt. Every package version requires readable release notes. Immutable version tags identify named GitHub Releases and are still required by guarded local production commands. CI emits portable HTML/JSON test evidence with full or identical-tree provenance, distinct from served-byte and provider receipts.</li>
<li id="feature-1091c6246f4d">Automatic application publication rechecks the exact current main push, CI attempt and complete canonical job inventory, then reconciles D1 before Wrangler deploys the Worker. Every pending batch must match the reviewed SQL and transport digests. The workflow records bookmarks, in-flight state and a same-run schema receipt, verifies global integrity, and compares the canonical manifest and served assets with the build. A manual recovery dispatch repeats these gates. The separately authorized local operator uses a locked, encrypted Wrangler OAuth profile and its own GitHub publisher check and recovery procedure.</li>
</ol>

## REST operations

- `GET /api/health`

Read the [REST integration guide](/integrations/rest-api/) for authentication, errors and contract discovery.
