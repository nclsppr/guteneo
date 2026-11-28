<!-- Generated from feature-map.json by node docs/build-feature-map.mjs -->
# Guteneo feature tree and developer atlas

**30 domains · 529 features · 59 journeys · 97 documented REST operations · 92 MCP tools**
Updated 2026-11-28.

Repository implementation inventory. Availability depends on current capabilities and authority; implementation, activation and deployed proof are distinct.

Start here to find a feature, its authority and its technical owner. Read [repository standards](REPOSITORY_STANDARDS.md) and the [documentation index](README.md) for shared conventions. The [offline visual atlas](FEATURE_MAP.html) provides search; [feature-map.json](feature-map.json) is the single editable source. Regenerate with `npm run docs:build`.

## Feature tree

```mermaid
mindmap
  root((Guteneo))
    Access
      Access and identity (43)
      Team and responsibilities (13)
      Workspace administration and reports (20)
    Create
      Documents and protection (22)
      Template studio (16)
      Data and mappings (12)
      PDF generation and distribution (17)
    Deliver
      Fax (9)
      Postal mail (11)
      Email and protected links (15)
      Sensitive distribution and personal documents (38)
      Dispatch dry run (7)
    Operate
      Campaigns and tracking (15)
      Credits and billing (10)
      Workspace layout and browser appearance (54)
      PDF verification (12)
    Interfaces
      Assistants and API (33)
      iPhone and iPad (12)
      Public pages, languages and appearance (26)
    Operations
      Reviewer OAuth qualification (9)
      Operations and reliability (34)
      Belvédère platform oversight (17)
      Public service status (16)
      Engineering documentation (13)
      Codex Cloud development (8)
      Continuous reviewer preparation (6)
      Automatic fax tariff maintenance (5)
      Consumed provider freshness and preventive deadline actions (17)
    Web
      Gare browser experience (9)
      guteneo by victor buck services design edition (10)
```

### Access

- [Access and identity](#identity) — 43 features; browser-session.
- [Team and responsibilities](#team) — 13 features; browser-session.
- [Workspace administration and reports](#administration) — 20 features; browser-session.

### Create

- [Documents and protection](#documents) — 22 features; capability-gated.
- [Template studio](#templates) — 16 features; capability-gated.
- [Data and mappings](#datasets) — 12 features; capability-gated.
- [PDF generation and distribution](#generation) — 17 features; capability-gated.

### Deliver

- [Fax](#fax) — 9 features; capability-gated.
- [Postal mail](#postal) — 11 features; capability-gated.
- [Email and protected links](#email) — 15 features; capability-gated.
- [Sensitive distribution and personal documents](#secure-distribution) — 38 features; capability-gated.
- [Dispatch dry run](#dry-run) — 7 features; read-only.

### Operate

- [Campaigns and tracking](#campaigns) — 15 features; capability-gated.
- [Credits and billing](#billing) — 10 features; partial.
- [Workspace layout and browser appearance](#dashboard) — 54 features; browser-session.
- [PDF verification](#pdf-verification) — 12 features; capability-gated.

### Interfaces

- [Assistants and API](#assistants) — 33 features; host-qualified.
- [iPhone and iPad](#native) — 12 features; local-candidate.
- [Public pages, languages and appearance](#public) — 26 features; public.

### Operations

- [Reviewer OAuth qualification](#reviewer-oauth) — 9 features; operator-gated.
- [Operations and reliability](#operations) — 34 features; operator-gated.
- [Belvédère platform oversight](#belvedere) — 17 features; operator-gated.
- [Public service status](#status) — 16 features; public.
- [Engineering documentation](#engineering-docs) — 13 features; public.
- [Codex Cloud development](#cloud-development) — 8 features; local-candidate.
- [Continuous reviewer preparation](#continuous-review) — 6 features; operator-gated.
- [Automatic fax tariff maintenance](#fax-tariff-maintenance) — 5 features; operator-gated.
- [Consumed provider freshness and preventive deadline actions](#provider-freshness) — 17 features; operator-gated.

### Web

- [Gare browser experience](#experience) — 9 features; browser-session.
- [guteneo by victor buck services design edition](#vbs-edition) — 10 features; local-candidate.

## Availability and evidence

This inventory describes repository implementation. Check current account capabilities, authority and dated release/runtime evidence before treating a feature as available. Local tests, deterministic simulation, deployed assets, authenticated clients and real provider delivery are separate evidence.

An availability label describes the access/gating model, never an assertion of live activation. `partial` and `local-candidate` mark material qualification gaps. Read each detailed contract and the dated [release record](LIVE_RELEASE.md); no hard-coded historical release summary is duplicated here.

## Roles and permissions

Four human workshop roles are defined by packages/contracts/src/roles.ts. The assistant column describes a connected OAuth actor, never a fifth membership role. Effective membership, independent supervisor permissions, consented scopes and any bounded expert mandate are rechecked by the server. Installing a package or renewing tokens grants no additional authority. Browser-only account/platform controls remain distinct. Assistant content-exclusion instructions are workflow restrictions, not automatic classification or new server guards. Personal account authority is separate from workspace membership. Template/default email copy and link placeholders grant no approval or recipient consent. Sensitive approval and recipient association always require the browser under the active document policy; an expert mandate cannot replace them. Future_browser spending approval is separate from ordinary approval and expert delegation and has no assistant/native grant surface. Saved recipients require current preparation rights; webhook configuration/secrets require an actual current administrator browser session. Browser presentation and device-local drafts grant no authority.

| Capability | Administrator | Supervisor | Operator | Observer | Connected assistant |
| --- | --- | --- | --- | --- | --- |
| Download an assistant installation archive | Public access; no membership required | Public access; no membership required | Public access; no membership required | Public access; no membership required | No OAuth consent, membership, mandate or sending authority from a download, displayed tool title, schema compatibility or directory listing |
| Read a workflow skill over MCP | Through own authenticated connection | Through own authenticated connection | Through own authenticated connection | Through own authenticated connection | Read static workflow documentation with the current OAuth connection. Host approval governs loading. Tool calls still require their applicable scope, role and business authority. |
| Use the gated MCP Apps diagnostic | Own eligible OAuth connection only | Own eligible OAuth connection only | Own eligible OAuth connection only | Own eligible OAuth connection only | Current production OAuth + documents:read + exact server-selected connection/revision/window; no content or business authority, with normal authentication/rate/activity accounting |
| Activate the MCP Apps diagnostic | No authority from workshop role | No authority from workshop role | No authority from workshop role | No authority from workshop role | No; distinct authorized operator controls a bounded server setting, never an assistant tool or mandate |
| Read accessible workshop content | Yes | Yes | Yes | Yes | Current member + consented scopes + document access |
| Import and prepare | Yes | Yes | Yes | No | Current member + scopes + qualified channel/transport |
| Create a source copy for secure sharing | Current browser preparation authority + source access | Current browser preparation authority + source access | Current browser preparation authority + source access | No | No OAuth/MCP/native authority; browser CSRF, exact ready source, production scan proof and content quota required; copying grants no approval or sending authority |
| Reserve/transfer a private original PDF | Own connected OAuth writer + documents:write | Own connected OAuth writer + documents:write | Own connected OAuth writer + documents:write | No | Current writer + documents:write + explicit original-file permission and exact bytes; binary capability bound to one operation/connection/expiry or one inline original up to 64 KiB through the same 0061 fences; no read/send/approval authority |
| Select/import a local original through the gated MCP App | Own eligible current OAuth writer connection only | Own eligible current OAuth writer connection only | Own eligible current OAuth writer connection only | No | Current writer + documents:write + explicit server qualification/general-rollout activation + device selection/Import; both modes retain current production OAuth authority, and App-only staging adds no send/approval/mandate right or access to an earlier conversation attachment |
| Use a registered App receipt in the conversation | Own eligible registered App receipt only | Own eligible registered App receipt only | Own eligible registered App receipt only | No | Only an explicit post-registration UI gesture requests the same four-key document receipt through the official host bridge; no message on import, approval/sending claim, file content, extra scope or automatic attachment access |
| Activate the MCP Apps original transport | No authority from workshop role | No authority from workshop role | No authority from workshop role | No authority from workshop role | No; distinct authorized operator selects bounded qualification or reviewed general rollout, never an assistant tool, permission or mandate |
| Reveal protected-link password or revoke hosting | Current browser preparation authority + source access | Current browser preparation authority + source access | Current browser preparation authority + source access | No | No; password and revocation remain CSRF-protected browser operations |
| Human approval and confirmation | Yes | Approval option | No | No | Cannot assert human consent; standard confirmation requires recorded browser approval |
| Expert review and acceptance | Browser grants a bounded mandate | No mandate administration | No mandate administration | No | Pre-existing active client-bound mandate + current role/scopes + exact review + host confirmations |
| Cancel prepared/queued dispatch | Yes | Approval option | No | No | Current approval authority + scope; never retries an unknown submission |
| Aggregate reports | Yes | Reporting option | No | No | Current role + scopes |
| Manage workshop or members | Browser only | No | No | No | No |
| Manage billing | Current browser administrator | No | No | No | No |
| Purchase a PDF verification | Current browser administrator + exact purchase + PDF access | No | No | No | No financial consent; history read only |
| Read/export PDF verification history | Current PDF access | Current PDF access | Current PDF access | Current PDF access | Current document access, with documents:read for the list or documents:write for the exact-key lookup |
| Edit a shared template | Resource edit right | Resource edit right | Resource edit right | No | Current member + template scope + resource right; AI also requires current transfer consent/revision |
| Publish/archive a template | Resource publish right | Resource publish right | Resource publish right | No | Current member + templates:publish + resource right |
| Manage template sharing | Resource share right | Resource share right | Resource share right | No | Current member + templates:share + resource right; revocation disclosed |
| Remove a template | Owner | Owner | Owner | No | Owner + current role/scopes |
| Validate a private data mapping | Current writer + own source + template access | Current writer + own source + template access | Current writer + own source + template access | No | Current member + datasets:write + private-source and template access; browser also requires the selected template payload to be loaded. No sending authority. |
| Cancel/retry a generation | Batch owner | Batch owner | Batch owner | No | Owner + generations:write; frozen batches cannot retry |
| Read private generated PDFs | Creator/context access | Creator/context access | Creator/context access | Explicit current document access | Owner/context authority; no general private-library access |
| Profile, language and own sessions | Own account in browser | Own account in browser | Own account in browser | Own account in browser | No browser account administration |
| Read responsible workshop contacts | Authenticated browser | Authenticated browser | Authenticated browser | Authenticated browser | No |
| Read public pages/errors/status | Public; no privilege acquired | Public; no privilege acquired | Public; no privilege acquired | Public; no privilege acquired | Public read only; no extra tool/authority |
| Choose public language and retain a presentation hint | Local browser presentation only; no session required | Local browser presentation only; no session required | Local browser presentation only; no session required | Local browser presentation only; no session required | No account-language setter or extra REST/MCP authority |
| Choose system/light/dark browser appearance | Local browser presentation only | Local browser presentation only | Local browser presentation only | Local browser presentation only | No account preference setter, mandate or extra REST/MCP authority |
| Configure Auth0/DNS/MCP issuer trust/reviewer refresh | No authority from workshop role | No authority from workshop role | No authority from workshop role | No authority from workshop role | No business REST/MCP route; distinct authorised platform operator |
| Open global Belvédère | No authority from workshop role | No authority from workshop role | No authority from workshop role | No authority from workshop role | No; distinct verified browser Watchkeeper |
| Apply assistant content exclusions | No additional rights | No additional rights | No additional rights | No additional rights | Announce exclusions, stop known excluded content, request person-redacted copy; no automatic classification or web bypass |
| Use a personal account and received documents without a workspace | Personal principal, no workspace authority gained | Personal principal, no workspace authority gained | Personal principal, no workspace authority gained | Personal principal, no workspace authority gained | No personal access through workspace Bearer |
| Prepare sensitive distribution | Accessible source + preparation | Accessible source + preparation | Accessible source + preparation | No | Membership + dispatches:prepare + current connection; no invitation secret returned |
| Read a sensitive share and its audit | Current workspace approver | All with approval permission; otherwise own creations | Own creations | No | Same resource access + dispatches:read; no other recipient documents |
| Approve sensitive distribution | Browser + recent document session | Approval permission + browser + recent document session | No | No | No; expert mandate is insufficient |
| Renew an unsubmitted sensitive invitation quote | Browser + source access + recent document session | Approval permission + browser + source access + recent document session | No | No | No; browser-only replacement with fresh human review and no approval transfer |
| Confirm sensitive distribution after human approval | Current browser evidence | Approval permission + current browser evidence | No | No | Approver role + dispatches:send + existing sensitive browser evidence + host confirmation |
| Independently confirm recipient association when required by policy | Browser + document policy + independent verification | Approval permission + browser + document policy + independent verification | No | No | No |
| Revoke shared access without refund | Current authority | Approval permission | No | No | Approver role + dispatches:send; acquired personal copy retained |
| Read/export/delete another person’s personal copy | No, including workspace administrator | No | No | No | No |
| Keep or export one’s own received document | Personal principal + document policy + share permission | Personal principal + document policy + share permission | Personal principal + document policy + share permission | Personal principal + document policy + share permission | No; personal operation outside workspace OAuth |
| Read public browser reports | Public access without workspace privilege | Public access without workspace privilege | Public access without workspace privilege | Public access without workspace privilege | Public read only; no ingestion or business authority |
| Read monthly and daily consumption history | Yes | Reporting option | No | No | Current reporting rights + tenant-scoped REST read; no new MCP billing tool |
| Read private generation correction input | Only own generation under current browser membership | Only own generation under current browser membership | Only own generation under current browser membership | Only own generation under current browser membership; creation still requires its permission | No MCP/native route; shared-template or dispatch-review access grants no source input |
| Cloud development bootstrap and diagnostics | No role-based grant; separate repository/environment access | No role-based grant; separate repository/environment access | No role-based grant; separate repository/environment access | No role-based grant; separate repository/environment access | Product OAuth grants no development credentials; a repository agent needs separate environment access |
| CI validation and identical-source promotion qualification | No product-role grant; separate repository authority | No product-role grant; separate repository authority | No product-role grant; separate repository authority | No product-role grant; separate repository authority | Product OAuth grants no GitHub/CI or publication authority; repository agents follow explicit review/merge/deploy authorization |
| Install or revoke continuous reviewer reference access | No authority from workspace role | No authority from workspace role | No authority from workspace role | No authority from workspace role | No business REST/MCP authority; distinct explicitly authorized platform operator, exact restricted sole-member reviewer and immutable archived binding |
| Prepare using continuous reviewer reference access | Only the exact restricted sole-member reviewer after operator setup | No authority from this role | No authority from this role | No | Current authenticated exact reviewer + preparation scope + ready synthetic original + active access and current no-send guards; never approval, provider execution or credit reservation |
| Manage the worldwide fax catalogue | No authority from workspace role | No authority from workspace role | No authority from workspace role | No authority from workspace role | The scheduled Worker refreshes technical evidence for the configured account and sending profile. |
| Search, filter, sort and page authorized browser table rows | Only rows already visible under current page authority | Only rows already visible under current page authority and independent reporting options | Only rows already visible under current page authority | Only rows already visible under current page authority | No new REST/MCP/native tool or authority; browser controls never fetch inaccessible rows or grant approval, sending, paid operations or a mandate |
| Use loopback fictional role/volume controls | No production authority; local fixture only | No production authority; local fixture only | No production authority; local fixture only | No production authority; local fixture only | No REST/MCP/native authority or real platform capability; DEV + preview + loopback only |
| Configure provider freshness and inspect preventive actions | No authority from workspace role; distinct explicit platform authorization | No authority from workspace role | No authority from workspace role | No authority from workspace role | No ordinary business REST/MCP/native authority. An authenticated same-account operator service binding may read the bounded aggregate prevention report; separately authorized repository/operator workflows may qualify exact sources and prepare digest-bound registrations or native monitor plans. Production migration/runtime changes and operational-email gate, envelope and caps require explicit platform authority and current validation. No workspace role or expert mandate enables operational notifications, grants credentials, extends authority/consent or authorizes a customer send. |
| Resolve a durably closed queue incident | Browser, current session and CSRF | No | No | No | No |
| Request deletion of own account | Own authenticated native account or published support channel | Own authenticated native account or published support channel | Own authenticated native account or published support channel | Own authenticated native account or published support channel | No |
| Process a reviewed account-deletion plan | No workspace-role authority; separate private operator RPC | No | No | No | No |
| Read saved recipient data | Current preparation authority | Current preparation authority | Current preparation authority | No | dispatches:read plus current preparer role/connection authority; no recipient consent |
| Create, update or delete a saved recipient | Current preparation authority; exact revision for edit/delete | Same | Same | No | dispatches:prepare plus current preparer/tenant authority; stable create key and exact edit/delete revision |
| Prepare or read a future schedule | Current preparation/source rights | Current preparation/source rights; only own unless approver | Own preparations and current source rights | No | Existing dispatches:prepare/read scopes and current creator/approver visibility; no approval, native endpoint or funds reservation |
| Grant or extend future spending approval | Actual current browser only; exact immutable cap/time/snapshot | Actual current browser and approval option only | No | No | No MCP/OAuth/native or expert-mandate authority; no extension operation, changed terms require new explicit browser approval |
| Cancel an unaccepted future schedule | Current browser/OAuth authority | Only preparer or recorded approver with current rights | Only own preparation with current rights | No | dispatches:send plus current preparer/approver/admin and exact revision; accepted releases retain ordinary lifecycle |
| Configure lifecycle webhook or reveal/rotate its secret | Actual current browser, Origin/CSRF and exact revision | No | No | No | No MCP/OAuth/native tool; default-off runtime, encryption and strict-public egress gates remain separate |
| Read attention metadata or own outcome receipts | Browser; current resource authority | Browser; current resource authority | Browser; current resource authority | Browser; current operational visibility only | No attention endpoint or outcome-tray MCP/native capability; no consent from a suggestion/receipt |
| Use commands or save table presentation | Browser; current navigation/row rights | Same | Same | Same | No business REST/MCP/native authority; local presentation only, partitioned by authenticated person/workspace/area/table |
| Save or resume a native composer draft | Own native identity/workspace | Own native identity/workspace | Own native identity/workspace | No composition permission | No assistant access; device-only seven-day Keychain storage grants no API or browser approval authority |
| Ask approvers to review a dispatch awaiting approval | Yes | Yes | Yes | No | Cannot raise a request for human consent; human browser session only |
| Read workspace PDF check metadata history | Current visible documents only | Current visible documents only | Current visible documents only | Current visible documents only | Browser only, with current membership/document visibility and live credential rechecking; existing document-scoped REST/MCP report reads keep their original authorization. No purchase or sending authority. |
| Browse ordinary public Studio fixtures | Public read-only tab fixture; no account privilege | Public read-only tab fixture; no account privilege | Public read-only tab fixture; no account privilege | Public read-only tab fixture; no account privilege | No new REST/MCP/native tool or business authority; public synthetic metadata only, with no authenticated backend fallback |
| Browse the guteneo by victor buck services design edition | Public fictional preview; no account privilege | Public fictional preview; no account privilege | Public fictional preview; no account privilege | Public fictional preview; no account privilege | No REST/MCP/native tool or authority; presentation edition only |
| Dispatch a reviewed manual application release | No authority from workspace role | No authority from workspace role | No authority from workspace role | No authority from workspace role | No business REST/MCP/native tool or expert mandate; distinct explicitly authorized repository/platform operator, exact complete CI/main/tag and separately authorized existing application/D1 credentials, or the local path with its existing encrypted exact-scope Wrangler OAuth profile and authenticated GitHub CLI. No workspace role grants release authority. |
| Use Gare to read and prepare within existing permissions | Read and prepare; canonical browser approval | Read and prepare; approval/reporting options remain independent | Read and prepare; no approval | Read permitted resources only | No Gare browser authority; existing scoped APIs unchanged |

Supervisor approval/reporting options are independent and off by default. Resource ownership/context checks still apply. See [workspace roles](WORKSPACE_ROLES.md), [expert approval](EXPERT_APPROVAL.md) and [studio access](TEMPLATES_DATA_DISTRIBUTION.md).

## Complete feature inventory

<a id="identity"></a>
### Access and identity

**Availability model:** browser-session. Unified personal account and optional workspace implementation; migrations, aligned document policy, Auth0 configuration and connected production qualification require separate evidence.

**Surfaces:** Personal browser authority and workspace/native sessions; REST/MCP resource OAuth with explicit same-tenant issuer trust, independently selected discovery and canonical identity/connection/mandate keys.

- Auth0 sign-in, verified accounts and explicit MFA policy
- Canonical browser sign-in/callback; retired hosts and preview URLs refuse authentication
- Personal profile and interface language; browser color preference is separate presentation state; the retired Classic layout value stays accepted but no longer changes the web layout
- Session listing, revocation and explicit logout
- Successful logout returns to the public home before Login remounts; failures stay visible and never claim a logout
- Workshop switching with current membership rights
- OAuth connection binding, revocation and consented scopes
- Exact resource-metadata discovery issuer, including its trailing slash; official MCP SDK contract tests without external network
- Visible signed-in name and login email on desktop/mobile, with the email heading the V2 account menu; current role and permissions belong on My account
- Explicit Auth0 account switching without disabling ordinary SSO
- Tab-focus reconciliation of identity, workshop and saved language
- One authenticated language control in the account; visitor choice stays separate
- Stored Classic/V2 preference (migration 0053) stays readable and accepted for compatibility; the web renders V2 for every account, and identity changes still reconcile language
- Late contact-directory errors provide accessible recovery without interrupting profile editing
- Path-scoped browser reads: hide previous resources, preserve same-path refresh and ignore cancelled late responses/401s
- Direct Auth0 entry from public links and unauthenticated private routes, preserving locale and exact destination
- Deep-link recovery from the valid transaction, excluding callback URLs and private parameters
- Prepared Auth0 brand assets and FR/EN/DE UI; Luxembourgish keeps its Guteneo locale with Auth0 fallback; language activation and publication need separate proof
- Restore explicit visitor language after the initial session check without overwriting current selection or account preference
- Recovery screen only after an error, with explicit retry and no automatic loop; native Auth0 signup, local demo and public fixture remain distinct
- Reread workshop capabilities for a browser session; anonymous reads support recovery and refresh the shared public offer/FAQ after returning home
- Independent browser domain and bounded same-tenant MCP token trust; explicit custom/canonical MCP discovery preference with rollback that retains existing tokens and canonical identity/connection keys
- Additive migration 0054 binds authorisation issuer and identity namespace to PKCE; legacy NULL flows stay canonical and rollback never silently switches provider
- Verified dual-token subject binds to the canonical namespace without email linking or duplicate person/workshop/credits/authority; browser evidence and prepare_only restriction remain
- One Guteneo account without an automatic workspace; idempotent initial administrator/workspace creation only on explicit service use
- Personal browser principal and session without membership, separate from workspace API authority; shared profile name/language and no email-based identity merging
- My documents, Use Guteneo and Account and security share one sign-in; voluntary workspace choice/creation reloads the chosen destination and bootstraps that workspace’s current session, rights and CSRF; the application switcher opens Studio or Correspondence in the current workspace (or workspace choice/creation when none exists), and Use Guteneo appears in personal navigation only without a workspace
- Document policy defaults to strong or explicitly selects verified_account: verified account/address and signed auth_time in an unexpired, unrevoked identity-linked session; no separate document sign-in for verified_account, while strong retains fifteen minutes for reading/association/approval and five for export/deposit/deletion; documentAccessAllowed/documentAccessMode do not imply MFA or strongAuthentication; D1 defaults strong and environment disagreement fails closed
- Document invitation handoff lasts at most ten minutes in the same tab, then is deleted; capture before Auth0 with secret-free returnTo and no arbitrary private query
- Document-service 401 offers explicit recovery without session-bootstrap loops; Auth0 recovery reconciles language and returned identity
- Document-authentication and browser-approval freshness refusals use localized sign-in recovery in all four languages; explicit fresh login preserves the valid current application route and locale without replaying mutations or weakening session-age checks
- Ordinary application entry without workshop membership offers workspace creation or joining through an existing canonical same-origin invitation with the shared raw 43-character base64url token contract, fragment clearing and explicit acceptance; server-generated invitation integration covers the entry, preview and auth handoff, while the stored SHA-256 hash never enters the link; explicit personal document entry remains independent, with no public workspace enumeration
- Production browser configuration selects auth.guteneo.com; the tenant-wide custom-domain email flag and exact authorization-response issuer identification were applied and reread on 27 October, without sending verification mail or qualifying human login
- Normal verified-account browser entry reuses Auth0 SSO within the existing one-hour session bound; signed authentication time is requested without forcing personal-entry max_age=0, and explicit fresh/account-switch behavior remains
- Verified-account personal and document-authentication recovery use ordinary bounded Auth0 SSO without fresh=1; strong and explicit freshness recovery retain forced authentication. Legacy sessions missing signed auth_time require a real new authorization response, never a timestamp reconstructed from session creation; safe return paths, locale, tenant rights and human approval remain unchanged
- Workspace and personal browser sessions project only canAccessBelvedere for navigation; signed privileged browser evidence and current membership remain mandatory, with no authority derived from mutable profile email or workspace role
- Authenticated account reads and independent login/callback digests overlap while retaining saved appearance, canonical invitation validation, transaction-bound issuer, nonce and subject checks before session writes
- Four-language Auth0 account email candidates with normalized request language and English fallback; current owned application IDs scope body, subject and sender while exact prior Liquid fields preserve other or missing clients. Offline Liquid/browser proof, remote application and real delivery remain separate; enabled flags, redirect and expiry are unchanged
- Account deletion request and separate default-off private operator processing: a frozen reviewed plan blocks unsafe workspace closure and unresolved liabilities, revokes all authentication, verifies exact storage/identity erasure and delivered completion-notice evidence, minimizes the retained historical skeleton, and never calls a disabled profile completed deletion; no public or MCP processor authority
- Browser session-expiry events carry their request session revision; a stale 401 after session replacement cannot expire the current account, while current-session failures still trigger recovery
- The shared browser authority identity includes person, workspace, effective role/options, credential revision and document-policy facts, with an opaque in-memory key; A→B→A visits cannot revive obsolete requests or private cache entries
- Account deletion explicitly purges attributed saved contacts, retires pending schedules/future grants and crypto-shreds webhook configuration under reviewed retention; accepted or uncertain provider liabilities remain genuine blockers, not a blanket ban on new feature owners
- Application and workspace panels own the accepted monotonic navigation revision and current authority. A delayed page commit cannot close a newly opened menu or steal its newer focus; accepted leave-and-return or authority replacement closes obsolete panels, while a vetoed intent preserves them. Safari pointer opening, Escape, outside/peer dismissal and normal destination focus remain available without extra account requests.

**Contract:** [ACCOUNT_IDENTITY.md](ACCOUNT_IDENTITY.md) · **Implementation:** [apps/api/src/auth.ts](../apps/api/src/auth.ts)

**Tests:** [tests/unit/auth.test.ts](../tests/unit/auth.test.ts), [tests/unit/account.test.ts](../tests/unit/account.test.ts), [tests/e2e/account-identity.spec.ts](../tests/e2e/account-identity.spec.ts), [tests/e2e/resource-navigation.spec.ts](../tests/e2e/resource-navigation.spec.ts), [tests/unit/web-api-cancellation.test.ts](../tests/unit/web-api-cancellation.test.ts), [tests/e2e/login-entry.spec.ts](../tests/e2e/login-entry.spec.ts), [tests/security/auth0-branding.test.mjs](../tests/security/auth0-branding.test.mjs), [tests/e2e/pdf-validation.spec.ts](../tests/e2e/pdf-validation.spec.ts), [tests/e2e/dashboard.spec.ts](../tests/e2e/dashboard.spec.ts), [tests/e2e/locale-boundaries.spec.ts](../tests/e2e/locale-boundaries.spec.ts), [tests/unit/personal-auth.test.ts](../tests/unit/personal-auth.test.ts), [tests/unit/document-invitation.test.ts](../tests/unit/document-invitation.test.ts), [tests/distribution-e2e/personal-account.e2e.ts](../tests/distribution-e2e/personal-account.e2e.ts), [tests/unit/mcp-auth0-domain.test.ts](../tests/unit/mcp-auth0-domain.test.ts), [tests/unit/postal-authority.test.ts](../tests/unit/postal-authority.test.ts), [tests/integration/expert-status.test.ts](../tests/integration/expert-status.test.ts), [tests/unit/workspace-entry.test.ts](../tests/unit/workspace-entry.test.ts), [tests/integration/workspace-invitations.test.ts](../tests/integration/workspace-invitations.test.ts), [tests/e2e/personal-appearance.spec.ts](../tests/e2e/personal-appearance.spec.ts), [tests/unit/secure-distribution-web.test.ts](../tests/unit/secure-distribution-web.test.ts), [tests/unit/api-async.test.ts](../tests/unit/api-async.test.ts), [tests/security/auth0-email-branding.test.mjs](../tests/security/auth0-email-branding.test.mjs), [tests/auth0-email-e2e/email.spec.ts](../tests/auth0-email-e2e/email.spec.ts), [tests/integration/account-deletion.test.ts](../tests/integration/account-deletion.test.ts), [tests/security/account-deletion-operator.test.mjs](../tests/security/account-deletion-operator.test.mjs), [tests/unit/client-foundations.test.ts](../tests/unit/client-foundations.test.ts), [tests/unit/action-outcomes.test.ts](../tests/unit/action-outcomes.test.ts), [tests/e2e/workspace-switcher-layering.spec.ts](../tests/e2e/workspace-switcher-layering.spec.ts)



<a id="team"></a>
### Team and responsibilities

**Availability model:** browser-session. Implemented; invitations require separately configured delivery. The 10 November approval-request browser candidate requires migration 0081 and exact-source integration/browser checks; it grants no approval, reservation, sending or assistant authority.

**Surfaces:** Authenticated browser; invitation emails are authored in English.

- Four human membership roles with independent supervisor approval/reporting options
- Member management, permission changes and atomic access revocation
- Last-administrator protection
- Individual/CSV invitations with batch preview and confirmation
- Verified-email acceptance, expiry and invitation revocation
- Bounded browser-only responsible contacts filtered by current workshop membership
- Login email distinguishes members with the same name; effective permissions stay readable
- Sensitive preparations are visible to their creator and current approvers; operators and observers gain no general access to other preparations
- Sensitive approval and recipient/account association require a browser under the current document policy; OAuth confirmation follows recorded browser evidence, with no expert-mandate substitute
- Workspace roles grant no access to another person’s vault; a recipient gains no membership in the sender’s workspace
- Future schedule approval is distinct from ordinary browser review and expert mandates: only browser administrators or independently authorized supervisor approvers grant it; preparers can draft and authorized owners can revoke, while assistants/native cannot approve
- Saved destination data is limited to current preparers, and callback configuration/signing secrets to current browser administrators; an observer role or reporting permission alone grants neither contact export nor callback administration
- Approval request: a member who can prepare asks the workspace's approvers to review a dispatch awaiting approval, from a human browser session only; one audit receipt per version (fingerprint), shown to approvers on the dispatch and flagged on its Overview attention item; it approves, reserves, sends and notifies nothing

**Contract:** [WORKSPACE_ROLES.md](WORKSPACE_ROLES.md) · **Implementation:** [packages/contracts/src/roles.ts](../packages/contracts/src/roles.ts)

**Tests:** [tests/integration/workspace-roles.test.ts](../tests/integration/workspace-roles.test.ts), [tests/unit/account.test.ts](../tests/unit/account.test.ts), [tests/e2e/account-identity.spec.ts](../tests/e2e/account-identity.spec.ts), [tests/integration/secure-approval-boundary.test.ts](../tests/integration/secure-approval-boundary.test.ts), [tests/unit/mcp-secure-distribution.test.ts](../tests/unit/mcp-secure-distribution.test.ts), [tests/integration/saved-recipients.test.ts](../tests/integration/saved-recipients.test.ts), [tests/integration/dispatch-schedules.test.ts](../tests/integration/dispatch-schedules.test.ts), [tests/integration/customer-webhooks.test.ts](../tests/integration/customer-webhooks.test.ts)



<a id="documents"></a>
### Documents and protection

**Availability model:** capability-gated. Private App transport is published in 1.1.6 at source 147ada, with two actual Claude Desktop selected-original imports, independent exact private R2 bytes, ready/verified one-page analysis and scoped zero associated business effects. The selected window closed with its flag absent. Registered-ID model handoff failed, so general activation and the 1.1.8 native-host correction retest remain pending. Migration 0063 precedes code publication even while the flag is off; other hosts/devices, full retention/confirmation and runtime headroom remain separately qualified.

**Surfaces:** Web/native and existing REST/MCP document access remain unchanged. MCP supports private binary upload up to 10 MiB and inline originals up to 64 KiB; the separately gated App transport published in 1.1.6 selects a new local original and stages it through App-only tools before the same private pipeline. It adds no public REST/browser upload adapter or native-app feature. Actual transport, attachment handoff and physical iPhone require independent qualification.

- Bounded PDF upload and remote import with English API diagnostics and only a sanitized public source hostname
- Search, paginated listing, metadata and page reading
- Quarantine, real antivirus, exact hash and PDF validation
- Resume analysis of the same document without reimport
- Browser-administrator scanner warm-up
- Isolated HTML-to-PDF rendering into an immutable document
- Private storage, quotas, retention and owner-level privacy
- Assistant exclusions announced before content collection/processing; known excluded content is not imported/read even when stored or ready; scanning never proves its absence
- Creator-private MCP original-file reservation with actual basename, integer byte count and SHA-256; unchanged documents:write plus current writer and connection authority
- Upload-only 256-bit capability is returned only by reservation, hashed at rest, limited to five minutes/token expiry and claimed before a 30-second bounded binary PUT; no OAuth token, public PDF link, browser cookie or provider upload authority
- Exact-size/hash private upload feeds the existing antivirus/quarantine/100-page pipeline under the same planned document ID; connection/trust/membership/expiry rechecks and same-ID status recovery refuse blind retries on unknown outcomes
- Host file/code/network access and physical Claude iPhone OAuth/file transfer require separate qualification; attachment previews, extracted text, tool discovery and desktop helpers do not prove original-byte transfer
- Reservation can return deterministic POSIX Python 3.9+ standard-library client code with its SHA-256 for authorized local/cloud execution; status never returns code/capability, and no package install, external script fetch or actual host qualification is implied
- Small-original import_inline_pdf fallback carries one canonical-base64 original of 20–65,536 bytes with actual size/SHA-256 and a stable key through existing OAuth MCP when runtime Guteneo egress is unavailable; validation precedes reservation, internal 0061 claim/expiry/authority/quota/private-ACL/scanner processing is reused without fetch, and encoded context, truncation, same-ID unknown recovery and physical-client qualification remain explicit
- Default-off MCP Apps original-selection transport uses a strict empty opener, explicit device Files selection then Import, local size/SHA over the same selected bytes, and five App-only tools through the official bridge; deployed 1.1.6 has bounded actual Claude Desktop imports of 299,807-byte and 10 MiB originals through exact private storage/ready analysis, not automatic conversation-attachment handoff
- Private immutable R2 staging and tenant-scoped D1 part receipts bound App transport to 256 KiB raw parts, 40 parts/10 MiB, 64 App calls/session, five minutes/original-token expiry, one active session per user within the current workspace, 20 pending/200 MiB reserved staging debt per organization and 200 daily reservations; inline and binary limits remain unchanged
- App part replay, current-authority/expiry fences and same-key/status recovery preserve the original: pre-put denial is APP_PART_NOT_ACCEPTED, uncertain attempted writes retain debt as APP_PART_UNCONFIRMED and recover only through positive immutable-object size/hash evidence, then explicit Resume; final pipeline unknown stays status-only without another import
- A database-wide single App-finalizer lease bounds App assembly only; existing minute cron prioritizes expired leases, fences the original writer first and releases logical capacity without rerunning the pipeline. Cleanup remains at most two sessions/80 parts, waits for original expiry plus 90 seconds, retains unresolved debt/tombstones and never deletes registered/deduplicated originals; total Worker memory is not qualified by this admission limit
- Authenticated documents.originalFilePicker exposes explicit_local_original and conversationAttachmentAccess:false; SDK context updates contain only registered document ID/status and bound original size/SHA, never content/base64/filename/token. Actual 1.1.6 Desktop registered-ID delivery to the model failed; the 1.1.8 source candidate adds standard text alongside structured context plus explicit Use in conversation for the same four-key receipt, with native retests pending and no automatic chat message on import
- MCP_DOCUMENT_UPLOAD_APP is off by default: strict existing-connection/revision JSON supports at most one hour of qualification, while explicit enabled mode supports a separately reviewed general production rollout after actual qualification and authorized delivery; both retain current writer/OAuth guards, observer denial and no browser fetch, Origin/network permission, new scope, approval, paid check, mandate or infrastructure
- Bounded document-analysis reads and PDF canvas/text extraction overlap; both renderer tasks settle before completion or cleanup, with stale-response and sensitive-source fences retained
- Typed private/MCP upload receipt and lease decisions preserve the same operation through uncertain results; final completion requires the exact nonpurged document in SQL, closing purge-between-read-and-write races

**Contract:** [SCANNER_RESCAN.md](SCANNER_RESCAN.md) · **Implementation:** [apps/api/src/documents.ts](../apps/api/src/documents.ts)

**Tests:** [tests/integration/documents.test.ts](../tests/integration/documents.test.ts), [tests/unit/mcp-integrations.test.ts](../tests/unit/mcp-integrations.test.ts), [tests/integration/private-document-upload.test.ts](../tests/integration/private-document-upload.test.ts), [tests/unit/private-document-upload-mcp.test.ts](../tests/unit/private-document-upload-mcp.test.ts), [tests/security/private-pdf-client.test.mjs](../tests/security/private-pdf-client.test.mjs), [tests/integration/mcp-app-document-upload.test.ts](../tests/integration/mcp-app-document-upload.test.ts), [tests/unit/mcp-app-upload-contracts.test.ts](../tests/unit/mcp-app-upload-contracts.test.ts), [tests/unit/mcp-app-upload.test.ts](../tests/unit/mcp-app-upload.test.ts), [tests/browser/mcp-document-upload.test.mjs](../tests/browser/mcp-document-upload.test.mjs), [tests/security/mcp-document-upload.test.mjs](../tests/security/mcp-document-upload.test.mjs), [tests/unit/api-async.test.ts](../tests/unit/api-async.test.ts), [tests/unit/document-browser-async.test.ts](../tests/unit/document-browser-async.test.ts), [tests/unit/web-async-pdf.test.ts](../tests/unit/web-async-pdf.test.ts)

**Documented REST operations**

- `GET /api/documents`
- `POST /api/documents`
- `POST /api/documents/render`
- `GET /api/documents/{id}/content`
- `POST /api/documents/{id}/rescan`
- `GET /api/documents/{id}`
- `PUT /api/document-uploads/{id}/content`

**MCP tools**

- `append_mcp_document_upload`
- `begin_document_upload`
- `begin_mcp_document_upload`
- `cancel_mcp_document_upload`
- `finish_mcp_document_upload`
- `get_document`
- `get_document_upload`
- `get_mcp_document_upload`
- `import_document`
- `import_inline_pdf`
- `list_documents`
- `open_mcp_document_upload`
- `read_document_pages`
- `render_pdf`
- `rescan_document`

<a id="templates"></a>
### Template studio

**Availability model:** capability-gated. Authenticated authoring is implemented; AI suggestions require configuration and organisation consent. The ordinary public Studio source exposes read-only fictional libraries/details and refuses mutation without backend transport. Exact-source browser/hosted qualification and publication remain separate.

**Surfaces:** Web Studio space under /app/studio/…, REST and MCP; optional configured AI proposal service.

- Private, shared and organisation template libraries revalidate authorized lists on a visible-tab return while preserving unsubmitted names and file selections; ordinary public Studio offers a separate bounded viewer-only fixture, never authenticated authoring authority
- Five synthetic examples: letter, invoice, statement, quote and delivery note
- Private copy or blank creation with the REST/MCP authoring guide
- Word DOCX content import with explicit layout warnings
- Designer variables, tables, columns, logos, formats and conditions
- Visible local PNG/JPEG image import above the visual editor; selected-page insertion preserves original bytes, aspect ratio, unique names and business bindings
- Save, publish and studio navigation wait for committed native property edits; invalid numeric fields and reverting values recover without saving stale geometry
- Business schema, sample data, calculations and totals
- Review AI proposals before explicit application
- Exact PDF preview, immutable versions, publication, duplication and archival
- Independent use, edit, publish and share rights
- Owner-only removal preserving historical PDFs and provenance
- Document-studio exclusions cover DOCX, text, existing templates and business data; stop known excluded content and request a person-redacted copy without web bypass
- AI suggestions revalidate edit rights, membership, OAuth connection, revision and transfer consent before inference and before returning; reject stale proposals without automatic application/publication
- Template writes and chained browser continuations require current identity, view, membership, connection and exact revision after asynchronous work; an obsolete response cannot generate or navigate
- Viewport-triggered local first-page sample thumbnails use serialized bounded pdfme rendering with guarded PDF rasterization, no remote resources, server preview mutation, storage or cross-authority cache; complex templates retain a neutral glyph

**Contract:** [TEMPLATES_DATA_DISTRIBUTION.md](TEMPLATES_DATA_DISTRIBUTION.md) · **Implementation:** [apps/api/src/template-workflow.ts](../apps/api/src/template-workflow.ts)

**Tests:** [tests/unit/template-authoring.test.ts](../tests/unit/template-authoring.test.ts), [tests/unit/mcp-integrations.test.ts](../tests/unit/mcp-integrations.test.ts), [tests/integration/template-workflow.test.ts](../tests/integration/template-workflow.test.ts), [tests/unit/templates-images.test.ts](../tests/unit/templates-images.test.ts), [tests/e2e/template-images.spec.ts](../tests/e2e/template-images.spec.ts), [tests/e2e/studio-client-lifecycle.spec.ts](../tests/e2e/studio-client-lifecycle.spec.ts), [tests/unit/template-thumbnail-limits.test.ts](../tests/unit/template-thumbnail-limits.test.ts), [tests/e2e/studio-space.spec.ts](../tests/e2e/studio-space.spec.ts), [tests/preview-e2e/studio.spec.ts](../tests/preview-e2e/studio.spec.ts), [tests/unit/public-preview.test.ts](../tests/unit/public-preview.test.ts)

**Documented REST operations**

- `GET /api/templates/authoring-guide`
- `GET /api/templates/examples`
- `GET /api/templates/examples/{exampleId}`
- `GET /api/templates`
- `POST /api/templates`
- `POST /api/templates/import-docx`
- `GET /api/templates/{id}`
- `DELETE /api/templates/{id}`
- `PATCH /api/templates/{id}`
- `POST /api/templates/{id}/publish`
- `POST /api/templates/{id}/duplicate`
- `POST /api/templates/{id}/share`
- `GET /api/templates/{id}/sharing`
- `POST /api/templates/{id}/archive`
- `POST /api/templates/{id}/preview`
- `POST /api/templates/{id}/suggest`
- `GET /api/templates/{id}/schema`

**MCP tools**

- `archive_template`
- `create_template`
- `delete_template`
- `duplicate_template`
- `get_template`
- `get_template_authoring_guide`
- `get_template_example`
- `get_template_schema`
- `get_template_sharing`
- `import_docx_template`
- `list_template_examples`
- `list_templates`
- `preview_template`
- `publish_template`
- `share_template`
- `suggest_template`
- `update_template`

<a id="datasets"></a>
### Data and mappings

**Availability model:** capability-gated. Implemented; private-source and optional AI-transfer gates apply.

**Surfaces:** Web Studio space under /app/studio/…, REST and MCP; private source/mapping ownership.

- CSV, XLSX, XML and JSON imports with a private original; the browser data library revalidates on visible-tab return without submitting or clearing a selected file, import options or private mapping state
- MCP JSON dataset metadata declares arrays of objects or named arrays of objects to match existing parsing; nested values, runtime errors/recovery, request/cell bounds and private ownership remain unchanged, without new host-file or AI-transfer authority
- Sheet/header selection and XML record paths
- English generated Data sheet names, with provenance-bound legacy aliases; uploaded XLSX and explicitly named JSON tables require exact mapping and join names
- Profiling, anomalies and paginated inspection
- Resume analysis of the same original
- Versioned field/group/join mappings
- Mapping validation before generation; browser validation waits for the exact selected template payload rather than its identifier alone, using existing loaded-resource state without extra effects or requests
- Optional AI analysis under browser-administrator policy and transfer consent
- Document-studio exclusions also cover datasets, direct records and AI functions; stop reading/profiling/mapping/generation on known excluded content without collecting its values
- Compatible replacement imports retain the current template/version, field correspondence and valid record selection; cell/person/field errors remain actionable without mutating prior generated content
- Dataset promotion, mapping insertion and validation fence current source and membership/OAuth authority in the final D1 write; Studio AI adoption retains mapping/draft partial receipts and retries only the unfinished step

**Contract:** [DATA_IMPORT.md](DATA_IMPORT.md) · **Implementation:** [apps/api/src/template-workflow.ts](../apps/api/src/template-workflow.ts)

**Tests:** [tests/unit/datasets.test.ts](../tests/unit/datasets.test.ts), [tests/integration/template-workflow.test.ts](../tests/integration/template-workflow.test.ts), [tests/e2e/dataset-mapping-alias.spec.ts](../tests/e2e/dataset-mapping-alias.spec.ts), [tests/e2e/template-xml-multichannel.spec.ts](../tests/e2e/template-xml-multichannel.spec.ts), [tests/unit/mcp-integrations.test.ts](../tests/unit/mcp-integrations.test.ts), [tests/e2e/studio-client-lifecycle.spec.ts](../tests/e2e/studio-client-lifecycle.spec.ts), [tests/e2e/studio-space.spec.ts](../tests/e2e/studio-space.spec.ts), [tests/preview-e2e/studio.spec.ts](../tests/preview-e2e/studio.spec.ts)

**Documented REST operations**

- `GET /api/datasets`
- `POST /api/datasets`
- `GET /api/datasets/{id}`
- `POST /api/datasets/{id}/retry-analysis`
- `GET /api/datasets/{id}/profile`
- `POST /api/datasets/{id}/analyze`
- `GET /api/mappings`
- `POST /api/mappings`
- `GET /api/mappings/{id}`
- `POST /api/mappings/{id}/validate`

**MCP tools**

- `analyze_dataset`
- `create_mapping`
- `get_dataset`
- `get_dataset_ai_policy`
- `get_mapping`
- `import_dataset`
- `import_json_dataset`
- `list_datasets`
- `list_mappings`
- `profile_dataset`
- `retry_dataset_analysis`
- `validate_mapping`

<a id="generation"></a>
### PDF generation and distribution

**Availability model:** capability-gated. Implemented; generation, preparation, approval and delivery remain separate.

**Surfaces:** Web Studio under /app/studio/… and Correspondence preparation /app/distribution/new plus frozen detail /app/distribution/:id, REST and MCP; generation is separate from distribution and delivery. Browser-only owner-authorized record-context supplies correction inputs and is excluded from the OAuth OpenAPI paths.

- Single PDF from a business form
- PDF batch from a validated mapping
- Progress, per-record results and source-cell provenance; the generation library revalidates its list and authorized template names on visible-tab return without starting generation. Only local simulation emits finite failure phase/category diagnostics through the captured error channel, never raw errors or customer data; terminal failed/partial XML test results stop polling while preserving both expected exact PDFs and zero sending, and a separate macOS pass does not establish the cause of an earlier Linux failure
- Exact authorized generated-document analysis state distinguishes processing, retryable and blocked results; bounded visible refresh follows pending scans after generation completes without changing readiness, stealing focus or retrying analysis
- Generation cancellation and retry of failed records only
- PDF selection in Studio opens the single Correspondence-owned preparation form with bounded record IDs; arrival revalidates every selected ready result in 50-record pages, performs no navigation write, and Back/Forward/reload preserve the selection
- The first plan permanently freezes the full batch, including excluded failed records; prepare_distribution declares destructiveHint true
- Common recipient or frozen columns with an explicit channel per record
- Resume remaining entries without duplication
- Entry-linked postal preflight with separate review and sending
- Worldwide postal complete-block mappings preserve text arrays or multiline CSV address cells and common recipient arrays; all other mappings reject object/array coercion, data paths remain paths, and frozen records/manifests retain their hashes
- Known assistant-excluded content is never generated, previewed, shared or distributed; request a person-redacted version and never treat scanning as proof of absence
- Browser results show bounded name/subject/reference labels without changing record identifiers; the browser-only owner-authorized record-context read supplies labels or one explicit correction input, with current tenant/creator guards and no MCP/native authority. Its optional current template name requires current template read permission and becomes null after sharing revocation
- Import/replacement retain the selected template/version and compatible field mapping/record exclusions; correcting data or a template creates a new generation/version while prior PDFs and prepared manifests retain their exact hashes
- Every new destination starts with zero documents even for one PDF; unsaved preparation may veto departure and late preparation/postal replies cannot navigate obsolete visits; the pre-preparation summary lists exact associations and explains that the first plan freezes the full generation, including excluded failed records
- Integrated typed record/job/distribution decisions retain bounded artifact recovery and immutable entry keys; final record and association writes fence live authority and source predecessors
- Failed-record retry and job promotion commit in one current-authority D1 batch; a competing distribution freeze or cancellation cannot leave retryable work reopened behind a frozen manifest; explicit retry also recovers unfrozen records left queued by an older interrupted retry without replacing their artifacts

**Contract:** [TEMPLATES_DATA_DISTRIBUTION.md](TEMPLATES_DATA_DISTRIBUTION.md) · **Implementation:** [apps/api/src/template-workflow-routes.ts](../apps/api/src/template-workflow-routes.ts)

**Tests:** [tests/e2e/template-distribution.spec.ts](../tests/e2e/template-distribution.spec.ts), [tests/integration/template-workflow.test.ts](../tests/integration/template-workflow.test.ts), [tests/unit/document-analysis-projection.test.ts](../tests/unit/document-analysis-projection.test.ts), [tests/e2e/generation-analysis.spec.ts](../tests/e2e/generation-analysis.spec.ts), [tests/e2e/template-xml-multichannel.spec.ts](../tests/e2e/template-xml-multichannel.spec.ts), [tests/unit/mcp-annotation-audit.test.ts](../tests/unit/mcp-annotation-audit.test.ts), [tests/unit/mcp-integrations.test.ts](../tests/unit/mcp-integrations.test.ts), [tests/e2e/studio-continuity.spec.ts](../tests/e2e/studio-continuity.spec.ts), [tests/e2e/studio-distribution-handoff.spec.ts](../tests/e2e/studio-distribution-handoff.spec.ts), [tests/e2e/studio-space.spec.ts](../tests/e2e/studio-space.spec.ts), [tests/preview-e2e/studio.spec.ts](../tests/preview-e2e/studio.spec.ts)

**Documented REST operations**

- `GET /api/generation-jobs`
- `POST /api/generation-jobs`
- `GET /api/generation-jobs/{id}`
- `GET /api/generation-jobs/{id}/results`
- `GET /api/generation-jobs/{id}/provenance`
- `POST /api/generation-jobs/{id}/cancel`
- `POST /api/generation-jobs/{id}/retry`
- `POST /api/distribution-plans`
- `POST /api/distribution-plans/{id}/resume`
- `POST /api/distribution-plans/{id}/entries/{entryId}/postal-preflight`
- `GET /api/distribution-plans/{id}`

**MCP tools**

- `cancel_generation_job`
- `create_distribution_postal_preflight`
- `generate_documents`
- `get_distribution_plan`
- `get_generation_job`
- `get_generation_provenance`
- `get_generation_results`
- `list_generation_jobs`
- `prepare_distribution`
- `resume_distribution`
- `retry_generation_records`

<a id="fax"></a>
### Fax

**Availability model:** capability-gated. Implemented worldwide fax preparation, customer ceiling approval and bounded settlement. The carrier controls availability and delivery. The restricted marketplace review account retains its preparation-only access.

**Surfaces:** Web, REST, MCP and native preparation/tracking; browser or existing delegated approval.

- Exact PDF, recipient number and qualified sender
- Worldwide destination-specific pricing for international fax numbers, with the latest applicable reference or EUR0.25 per page during a cold start
- Estimated range, approved ceiling and credit balance in euros
- Preparation, human review, approval and confirmation
- Tracking, receipts, usage settlement and unknown outcomes
- Unsendable reviewer mode stops before approval
- Explicit continuous access removes periodic reviewer-reference renewal for the exact restricted single-member account; archived pricing stays labelled, quotes retain their 900-second lifetime and approval/sending remain prohibited
- The daily scheduled job checks Telnyx and ECB sources and keeps existing quotes immutable during catalogue replacement
- Read-only readiness overlaps outbound-profile inspection with ordered bounded phone pagination; partial errors retain stable stage order and tariff/replay/settlement dependencies remain fenced

**Contract:** [LIVE_FAX_QUOTES.md](LIVE_FAX_QUOTES.md) · **Implementation:** [packages/domain/src/index.ts](../packages/domain/src/index.ts)

**Tests:** [tests/e2e/fax-pricing.spec.ts](../tests/e2e/fax-pricing.spec.ts), [tests/integration/continuous-review-preparation.test.ts](../tests/integration/continuous-review-preparation.test.ts), [tests/integration/fax-tariff-refresh.test.ts](../tests/integration/fax-tariff-refresh.test.ts), [tests/unit/fax-tariff-sources.test.ts](../tests/unit/fax-tariff-sources.test.ts), [tests/unit/fax-eea-reference.test.ts](../tests/unit/fax-eea-reference.test.ts), [tests/unit/verified-fax-reference-registration.test.ts](../tests/unit/verified-fax-reference-registration.test.ts), [tests/integration/verified-fax-reference-refresh.test.ts](../tests/integration/verified-fax-reference-refresh.test.ts), [tests/integration/provider-freshness-collector.test.ts](../tests/integration/provider-freshness-collector.test.ts), [tests/unit/providers-async.test.ts](../tests/unit/providers-async.test.ts), [tests/unit/domain-async.test.ts](../tests/unit/domain-async.test.ts)

**Documented REST operations**

- `POST /api/dispatches/{id}/renew-quote`

**MCP tools**

- `prepare_fax`

<a id="postal"></a>
### Postal mail

**Availability model:** capability-gated. Worldwide input is an unpublished 1.1.27 candidate; production remains 1.1.26 at this handoff. Local country/cache/calculator/SQL/mapping tests establish no real worldwide send. Fresh eligibility, qualified profile, distinct transfer authority, actual quote and final approval remain mandatory; fax routes are unchanged.

**Surfaces:** Web, REST and MCP with separate postal transfer authority.

- All 250 Pingen-recognized country codes, including XZ, with an unchanged legacy FR/LU/DE recipient form and strict complete printed address blocks including name and any required country line
- Fresh fixed official unavailable/delayed reference, bounded single-flight observation with at most 300-second cache and no expired fallback; recognized countries, current eligibility, account profile and actual price are independent
- Left/right address window and explicitly requested address page
- Paper, colour, simplex/duplex and delivery-service options
- PDF preflight, address rendering and review
- Distinct authority for PDF transfer to obtain a quote
- EUR quote for the analyzed draft from its comparable Pingen observation or the Guteneo EUR2.50 continuity tariff. A due cached price refresh uses the country, paper count and exact print options
- Version selected by frozen recipient shape, with schema-first 0072 preserving old objects while binding new block/page versions to the exact tenant, consent, PDF, recipient, profile, quote and approval
- Confirmation, calendar cutoffs and provider tracking
- Status projection and reconciliation of unknown outcomes
- Typed preflight, address-page and transfer recovery preserves the exact reviewed operation; the browser uses explicit write/read-required states and abandons stale identity/view continuations

**Contract:** [POSTAL_WORLDWIDE.md](POSTAL_WORLDWIDE.md) · **Implementation:** [apps/api/src/postal.ts](../apps/api/src/postal.ts)

**Tests:** [tests/unit/pingen-destination-availability.test.ts](../tests/unit/pingen-destination-availability.test.ts), [tests/unit/pingen-destination-runtime.test.ts](../tests/unit/pingen-destination-runtime.test.ts), [tests/unit/ses-runtime.test.ts](../tests/unit/ses-runtime.test.ts), [tests/unit/postal-worldwide-contracts.test.ts](../tests/unit/postal-worldwide-contracts.test.ts), [tests/unit/postal.test.ts](../tests/unit/postal.test.ts), [tests/unit/providers.test.ts](../tests/unit/providers.test.ts), [tests/integration/live-delivery-quotes.test.ts](../tests/integration/live-delivery-quotes.test.ts), [tests/integration/template-workflow.test.ts](../tests/integration/template-workflow.test.ts), [tests/e2e/postal-final-send.spec.ts](../tests/e2e/postal-final-send.spec.ts), [tests/unit/client-write-recovery.test.ts](../tests/unit/client-write-recovery.test.ts)

**Documented REST operations**

- `GET /api/senders`
- `POST /api/postal/preflights`
- `GET /api/postal/preflights/{id}`
- `GET /api/postal/preflights/{id}/address.png`
- `POST /api/postal/preflights/{id}/quote`
- `GET /api/postal/requirements`
- `GET /api/postal/destinations`
- `POST /api/postal/address-pages`

**MCP tools**

- `configure_postal_sender`
- `create_postal_address_page`
- `get_postal_preflight`
- `get_postal_requirements`
- `get_postal_setup`
- `preflight_postal_pdf`
- `quote_postal_draft`
- `transfer_postal_draft`

<a id="email"></a>
### Email and protected links

**Availability model:** capability-gated. Implemented email candidate; dated operator qualification is separate from deployment, global D1 quota policy, signed webhooks and actual delivery.

**Surfaces:** Individual web and MCP default to secure account delivery; REST uses /api/secure-distributions. Explicit attachments and legacy password links, campaigns and native message-only wire contracts remain compatible. Recipient access stays in the personal browser.

- Individual web/MCP PDF email defaults to My documents: one verified recipient account, no separate password; optional subject/body, localized workspace V2 template and custom HTML href={{document_url}}; final message is frozen before browser approval; account text/HTML limits are exposed in capabilities and preparation descriptions with field-specific overflow errors before rendering
- Text/HTML email without a file, with a PDF attachment or with a protected link
- Recipient-request attestation and transactional requirements
- Explicit quote and per-document hosting charge
- Protected-link footer and expiration date use the authenticated sender account language (French fallback), with four-language catalog, UTC date formatting and declared Luxembourgish months independent of runtime Intl support; recipient link locale freezes before fingerprinting; no translation of entered content or rewrite of approved/sent messages
- Private /share route and unlock/content children bypass Static Assets and public-error rendering; existing links retain hosting and access checks, with no sitemap inclusion or automatic resend
- Accessible ready document emails can omit subject/body independently for localized authenticated-workspace defaults (body only when both text and HTML are absent; HTML otherwise derives text); message-only email still requires content and caller HTML cannot select workspace identity
- Web individual/campaign forms omit blank document-message fields; individual account-button helpers use the notification locale and preserve authored HTML; the shared draft preview retains directly loaded or uploaded document titles outside the first list page without invented access URLs
- Branded default document-email template or custom HTML with safe inline email styles; exact account-invitation or explicit legacy protected-link anchor href={{document_url}} resolves server-side without a duplicate CTA; markerless custom HTML gets a styled fallback and both retain access instructions before quote/fingerprint, with malformed/unsupported markers rejected and private URL/password summary masking retained
- Private link, expiry and browser-only password entry
- Download without a recipient account under access controls
- Preparation, approval, tracking and provider policy
- Resend/SES availability is gated separately from activation; public price references and operator account limits have dated qualification, while account-wide quota policy, webhook/secret and delivery require independent installation and verification
- Default email quotes the frozen document title in HTML and plain text and includes Discover guteneo plus explicit unsubscribe/report controls; hashed mailbox capabilities suppress only their originating workspace through transaction-time eligibility fences, with separate recipientFeedback status, idempotent lifecycle receipts and stable satisfied-replay timestamps
- Legacy password reveal, clipboard feedback and revoke completion require the current reviewed dispatch and view; transient credentials clear when management authority changes

**Contract:** [PROTECTED_EMAIL.md](PROTECTED_EMAIL.md) · **Implementation:** [apps/api/src/protected-documents.ts](../apps/api/src/protected-documents.ts)

**Tests:** [tests/integration/protected-documents.test.ts](../tests/integration/protected-documents.test.ts), [tests/integration/resend-email.test.ts](../tests/integration/resend-email.test.ts), [tests/unit/delivery-messages.test.ts](../tests/unit/delivery-messages.test.ts), [tests/unit/email-content.test.ts](../tests/unit/email-content.test.ts), [tests/security/email-content-runtime.test.mjs](../tests/security/email-content-runtime.test.mjs), [tests/unit/mcp-email.test.ts](../tests/unit/mcp-email.test.ts), [tests/unit/live-capabilities.test.ts](../tests/unit/live-capabilities.test.ts), [tests/integration/mobile.test.ts](../tests/integration/mobile.test.ts), [tests/security/openapi.test.mjs](../tests/security/openapi.test.mjs), [tests/security/public-assets.test.mjs](../tests/security/public-assets.test.mjs), [tests/e2e/protected-email.spec.ts](../tests/e2e/protected-email.spec.ts), [tests/e2e/protected-recipient.spec.ts](../tests/e2e/protected-recipient.spec.ts), [tests/e2e/email-recipient-attestation.spec.ts](../tests/e2e/email-recipient-attestation.spec.ts), [tests/e2e/email-preferences.spec.ts](../tests/e2e/email-preferences.spec.ts), [tests/unit/secure-distribution-core.test.ts](../tests/unit/secure-distribution-core.test.ts), [tests/unit/mcp-secure-distribution.test.ts](../tests/unit/mcp-secure-distribution.test.ts)



<a id="secure-distribution"></a>
### Sensitive distribution and personal documents

**Availability model:** capability-gated. Implemented candidate with migrations 0055–0059 and separate deterministic strong/verified_account qualification. Source-copy recovery adds migration 0073 after the compatible runtime is published. Default strong, explicitly selected verified_account, aligned environment/D1 policy and human approval remain mandatory; real Auth0, provider delivery, publication and external-client proof are separate.

**Surfaces:** Workspace and personal web UI in FR/EN/DE/LB with shared V2 primitives; workspace REST/MCP and assistant packages under scopes. Source-copy recovery, recipient access, sensitive approval and explicit quote renewal are browser-only; workspace Bearer tokens cannot create source copies or open the personal vault. Native and real host support need surface-specific qualification.

- One Guteneo account receives, keeps documents and uses services, with zero workspaces permitted
- Prepare a verified PDF for one named recipient; immutable permissions, term, tax-exclusive price and notification language; legacy protected links, postal derivations, ordinary sends, postal preflights and provider drafts prevent reuse of the same source
- Both browser composers offer an explicit source copy after a legacy-source refusal: new creator-private document and independent exact-byte R2 object, reserved for secure sharing immediately; preserve form input and retry the same key without another copy or quota debit, with no automatic preparation, approval, sending or recall of prior copies
- Bounded durable private rendering serves authorized page images and accessible text; the reader never delivers the original PDF
- Shared terms of 7/30/90/365 days and personal-copy terms of 365/1095 days; personal-copy options are funded at activation even when unused
- Versioned prices and separate invitation transport; activated retention commitments are nonrefundable even after revocation
- Review final pages/text, recipient, message, permissions and quote before browser approval under the active policy; email-request attestation remains separate; the fifteen-minute expiry cap uses the recorded approval creation time across asynchronous validation, with all stricter session/quote/review limits retained
- Atomic activation and outbox insertion require sensitive browser evidence even through REST/MCP confirmation; expert delegation cannot approve this flow
- Browser-only explicit quote recovery replaces an eligible unsubmitted distribution from its exact stored source, recipient, policy, notification and ceiling; guarded cancellation and a durable marker retain history, deterministic replay returns the same replacement, and new human review is required before activation
- Opaque invitation moves through same-tab handoff and a POST exchange, never authentication returnTo, logs, MCP responses or public captures
- New immutable verified_email policy binds the matching verified address and stable account at claim under fresh-session checks; independent or missing historical policy still requires workspace confirmation
- My documents separates Shared with me and Saved copies, with bounded server filtering/search and pagination over authorized documents
- Private pages and text load on demand; document policy, recent session and current grant are rechecked before each delivery
- Paginated workspace audit distinguishes server/browser provenance and actor account without claiming physical identity; detailed access events retain ninety days, immutable receipts remain separate, visible refresh is bounded and no full reading, disk save or screenshot is proven
- Optional original export is explicit and requires five-minute authentication freshness under the current policy; requested download and started transfer are distinct events
- Idempotent personal deposit uses bounded durable jobs, visible automatic progress and recovery after tab closure; success appears only after activation
- Acquired copies survive workspace revocation or departure; personal export/deletion/history are private from the sender; cancelling deletion retains the copy, confirming removes reading/export, and deletion/expiry prevents redeposit through the same invitation without an extra charge
- Services remain available through the same account, with voluntary workspace choice/creation, no mandatory purchase and no confidential-content targeting
- Existing REST/MCP and assistant packages expose catalog, preparation, listing, detail, confirmation after browser evidence and revocation under current rights/scopes
- Workspace tools expose neither personal principal, recipient association nor personal-vault content
- Activation fails closed until keys, renderer, scanner, provider and aligned document policy are qualified; V1 excludes ordinary attachments, legacy postal transformations, cropping, analysis and password access after sensitive reference, even after failure/revocation; only a dedicated invitation without source attachment is eligible, with bidirectional service/SQL race guards; local email flags and dated provider qualification prove no installed quota policy, signed webhook or delivery
- Secure distribution navigation follows Documents while Overview and Assistants lead; list/preparation/detail retain a coherent title and active entry; document-authentication and approval-freshness refusals offer localized explicit fresh sign-in returning to the valid existing share route, without SSO loops, private form storage or automatic approval
- Workspace preparation explicitly paginates PDF sources and explains that an authorized personal copy can be exported even when the shared original cannot
- Association attestation binds the displayed account, address and request; changing the candidate requires new independent verification
- Personal-list 401/403 clears loaded metadata and cursors; stale pagination responses cannot restore an old list after refresh
- Direct personal routes start their own small shell and authenticated personal session before the document list without waiting for workshop bootstrap; old workshop reads are aborted and fenced from applying identity/language after navigation, and return rereads current workshop authority
- Personal focus/visibility session reconciliation is bounded and cleaned up; changed identity remounts document state, obsolete results are ignored and list retry does not reload a still-valid session; recipient/document-policy/server authorization remains unchanged
- Secure distribution list, composer, detail and reader reuse the shared V2 workspace/personal surfaces, typography, controls, facts and responsive spacing; each authorization boundary remains unchanged
- Personal section changes retain the mounted authenticated shell while capturing and removing each new invitation before children render; no redundant personal-session bootstrap precedes the next page. Initial entry, bounded visible-tab revalidation, identity-change remounts and current server authorization remain required
- Provider preflight validates the transport reservation after deducting already committed secure retention/personal-copy charges from the immutable total ceiling; it retains all active attempt, approval, sender and tenant checks
- One explicit priced browser Send action records approval then activation after two attestations; a failed response requires read-only Check status before same-key recovery, without effect-driven writes or another MCP confirmation after active readback
- Local D1/R2 regressions cover revocation of metadata/images/text/permitted-original/deposit, decryption races, concurrent deposit and duplicate-copy workers; durable copies converge on exact bytes and single receipts without reviving revoked shared access
- My documents hydrates each owner-bound page in one query plus a filtered total, with state/sender filters, four keyset sort orders and accent-folded search; hidden unassociated titles never participate
- A parallel summary provides category counts and at most 100 sender choices; summary failure does not delay the list, filter changes discard old page cursors and authority refusals clear all loaded metadata
- Page-by-page My documents navigation and a generic prompt to create a workspace for accounts without one
- Returning from a document by link or browser Back restores the same page, scroll position and focus without a new read; deleting or saving a copy rereads the page and counts, and deleting the final copy on a page returns to a valid page; ended rows show their end date
- Typed preparation/deposit and browser write states preserve paid progress across eligible reauthentication, clear stale lease ownership and refuse revoked source authority; late responses cannot activate, copy or navigate from an obsolete account/workspace/view
- Personal document search commits a debounced URL query and cancels obsolete intent; native title/row links, near-expiry badges and sticky reader controls with optional responsive history retain exact account/document authority

**Contract:** [SECURE_DISTRIBUTION_JOURNEYS.md](SECURE_DISTRIBUTION_JOURNEYS.md) · **Implementation:** [apps/api/src/secure-distributions.ts](../apps/api/src/secure-distributions.ts)

**Tests:** [tests/unit/personal-auth.test.ts](../tests/unit/personal-auth.test.ts), [tests/unit/document-invitation.test.ts](../tests/unit/document-invitation.test.ts), [tests/unit/mcp-secure-distribution.test.ts](../tests/unit/mcp-secure-distribution.test.ts), [tests/integration/secure-approval-boundary.test.ts](../tests/integration/secure-approval-boundary.test.ts), [tests/integration/secure-source-copy.test.ts](../tests/integration/secure-source-copy.test.ts), [tests/distribution-e2e/personal-account.e2e.ts](../tests/distribution-e2e/personal-account.e2e.ts), [tests/distribution-e2e/distribution-pricing.e2e.ts](../tests/distribution-e2e/distribution-pricing.e2e.ts), [tests/distribution-e2e/distribution-lifecycle.e2e.ts](../tests/distribution-e2e/distribution-lifecycle.e2e.ts), [tests/e2e/assistant-hub.spec.ts](../tests/e2e/assistant-hub.spec.ts), [tests/unit/secure-distribution-web.test.ts](../tests/unit/secure-distribution-web.test.ts), [tests/distribution-verified-e2e/lifecycle.e2e.ts](../tests/distribution-verified-e2e/lifecycle.e2e.ts), [tests/e2e/personal-document-performance.spec.ts](../tests/e2e/personal-document-performance.spec.ts), [tests/unit/secure-distribution-core.test.ts](../tests/unit/secure-distribution-core.test.ts), [tests/unit/auth-navigation-recovery.test.ts](../tests/unit/auth-navigation-recovery.test.ts), [tests/e2e/secure-distribution-recovery.spec.ts](../tests/e2e/secure-distribution-recovery.spec.ts), [tests/integration/secure-resend-journey.test.ts](../tests/integration/secure-resend-journey.test.ts), [tests/e2e/secure-distribution-send.spec.ts](../tests/e2e/secure-distribution-send.spec.ts), [tests/e2e/secure-source-copy.spec.ts](../tests/e2e/secure-source-copy.spec.ts), [tests/unit/personal-document-list.test.ts](../tests/unit/personal-document-list.test.ts), [tests/e2e/personal-document-list.spec.ts](../tests/e2e/personal-document-list.spec.ts), [tests/unit/client-write-recovery.test.ts](../tests/unit/client-write-recovery.test.ts)

**Documented REST operations**

- `GET /api/secure-distributions`
- `POST /api/secure-distributions`
- `GET /api/secure-distributions/catalog`
- `GET /api/secure-distributions/{id}`
- `POST /api/secure-distributions/{id}/confirm`
- `POST /api/secure-distributions/{id}/revoke`

**MCP tools**

- `confirm_secure_distribution`
- `get_secure_distribution`
- `list_secure_distributions`
- `prepare_secure_distribution`
- `revoke_secure_distribution`

<a id="dry-run"></a>
### Dispatch dry run

**Availability model:** read-only. Implemented partial validation; neither acceptance nor delivery is executed.

**Surfaces:** REST GET and MCP, plus bounded operator runner; current read authority only.

- Validate an existing dispatch within authenticated-workshop and current document authority
- Read preparation guards, absence of attempts, quote validity and channel restrictions
- Partial/blocked result; acceptance and delivery are never executed and simulation stays separate
- Create, renew and consume no quote; preserve expiry; no approval, reservation, outbox or provider attempt
- REST GET/MCP automation with dispatches:read grants no preparation or approval authority
- Business read-only semantics remain distinct from HTTP counters and persisted MCP connection activity
- The test:prod:dry-run runner reads 1–10 existing dispatches sequentially on the canonical origin using an injected read token and emits recent redacted partial evidence

**Contract:** [PRODUCTION_DRY_RUN.md](PRODUCTION_DRY_RUN.md) · **Implementation:** [packages/domain/src/index.ts](../packages/domain/src/index.ts)

**Tests:** [tests/integration/dispatch-validation.test.ts](../tests/integration/dispatch-validation.test.ts), [tests/unit/mcp-dispatch-validation.test.ts](../tests/unit/mcp-dispatch-validation.test.ts), [tests/unit/production-dry-run.test.ts](../tests/unit/production-dry-run.test.ts)

**Documented REST operations**

- `GET /api/dispatches/{id}/dry-run`

**MCP tools**

- `dry_run_dispatch`

<a id="campaigns"></a>
### Campaigns and tracking

**Availability model:** capability-gated. Implemented tracking and campaign contracts. The 9 November lifecycle candidate adds contacts and separately approved schedules, with migrated-D1 and synthetic production-bridge tests; migrations 0078/0080, release activation, hosted clients and actual future delivery require separate qualification.

**Surfaces:** Web, existing OAuth REST and nine additive MCP contact/schedule tools under existing scopes; future approval is browser-only. Native gains no contact/schedule API or approval surface. Detailed contracts: SCHEDULED_DISPATCHES.md and lifecycle integration routes.

- Named campaign with CSV recipients
- Row validation, errors and duplicate detection
- Prepare individual dispatches with the selected document
- Dispatch list/detail with prices and statuses
- Aggregate reporting and usage according to current rights
- Eligible cancellation and review of uncertain operations
- Channel/ceiling administration without blind retries
- Path-scoped browser refresh prevents stale resources or cancelled 401s from replacing a newer session
- Frozen nonempty campaigns complete automatically only after every immutable member is operationally closed with no execution lease, unresolved invocation or reserved quota/credit; postal handover is execution closure, never recipient receipt, and late ranked facts remain projectable
- Reusable tenant-scoped fax, email and postal recipients require current preparation authority even for reads; validated optimistic-revision edits affect the address book only, and immutable dispatch recipients retain their snapshots
- Saved-recipient creation has a durable tenant-scoped idempotency receipt; deletion removes contact data and an old create-key replay cannot resurrect it; bounded pages and a 1,000-contact workspace limit remain explicit
- Scheduled fax and message-only email use a distinct revocable future_browser grant from an actual current browser approver, binding exact source content, destination, sender, options, UTC instant, fifteen-minute acceptance window and integer total cap within thirty days
- Draft schedules hold ordinary approval and immediate acceptance of the original without reserving funds; default-off automatic release refuses approval while disabled, prepares a fresh quote within cap and rechecks both principals, source, provider and funds before atomic quota/outbox acceptance Held originals project into in-progress lists/counts, while draft-schedule approval attention opens its distinct review. Ordinary cancellation also refuses a held original, including an already-cancelled source; future authority is revoked only through its schedule operation.
- A schedule has one immutable release command; current-source and revocation races are fenced in SQL, actual Telnyx/SES/Resend bridges consume separate accepted future evidence, and unknown outcomes never auto-retry
- Secure/protected/PDF-email/postal and review-only fax cannot gain schedule authority; explicit terminal recovery is offered only for known-unsent blocked/cancelled work, with a new cap/time and no inherited approval

**Contract:** [API_CONTRACT.md](API_CONTRACT.md) · **Implementation:** [apps/api/src/index.ts](../apps/api/src/index.ts)

**Tests:** [tests/integration/domain-invariants.test.ts](../tests/integration/domain-invariants.test.ts), [tests/e2e/resource-navigation.spec.ts](../tests/e2e/resource-navigation.spec.ts), [tests/unit/web-api-cancellation.test.ts](../tests/unit/web-api-cancellation.test.ts), [tests/integration/campaign-lifecycle.test.ts](../tests/integration/campaign-lifecycle.test.ts), [tests/integration/saved-recipients.test.ts](../tests/integration/saved-recipients.test.ts), [tests/integration/dispatch-schedules.test.ts](../tests/integration/dispatch-schedules.test.ts), [tests/helpers/scheduled-production-fixture.ts](../tests/helpers/scheduled-production-fixture.ts), [tests/integration/lifecycle-http.test.ts](../tests/integration/lifecycle-http.test.ts), [tests/e2e/dispatch-schedules.spec.ts](../tests/e2e/dispatch-schedules.spec.ts), [tests/e2e/lifecycle-workspace.spec.ts](../tests/e2e/lifecycle-workspace.spec.ts)

**Documented REST operations**

- `GET /api/dispatches`
- `POST /api/dispatches`
- `GET /api/dispatches/{id}`
- `POST /api/dispatches/{id}/confirm`
- `POST /api/dispatches/{id}/cancel`
- `GET /api/campaigns`
- `POST /api/campaigns`
- `GET /api/campaigns/{id}`
- `POST /api/recipients/validate`
- `GET /api/recipients`
- `POST /api/recipients`
- `GET /api/recipients/{id}`
- `PATCH /api/recipients/{id}`
- `DELETE /api/recipients/{id}`
- `GET /api/dispatch-schedules/capabilities`
- `GET /api/dispatch-schedules`
- `POST /api/dispatch-schedules`
- `GET /api/dispatch-schedules/{id}`
- `POST /api/dispatch-schedules/{id}/approve`
- `POST /api/dispatch-schedules/{id}/cancel`

**MCP tools**

- `approve_and_send_dispatch`
- `cancel_dispatch`
- `confirm_dispatch`
- `get_dispatch_status`
- `list_dispatches`
- `prepare_dispatch`
- `review_dispatch`
- `list_saved_recipients`
- `get_saved_recipient`
- `save_recipient`
- `update_saved_recipient`
- `delete_saved_recipient`
- `list_dispatch_schedules`
- `get_dispatch_schedule`
- `prepare_dispatch_schedule`
- `cancel_dispatch_schedule`

<a id="billing"></a>
### Credits and billing

**Availability model:** partial. Credits, ledger, monthly history and annual activity are published. Dated 25 October authenticated evidence restored the known September history without changing its visible balance; a fresh f946 account read and universal historical no-loss audit are not claimed. Commercial top-up remains unqualified; see WELCOME_CREDIT.md.

**Surfaces:** Browser administration; shared backend ledger. No assistant billing administration.

- One-time shared welcome balance in euros
- Available, reserved and consumed balances; top-up remains unqualified
- Atomic reservation with acceptance and outbox insertion
- Provider settlement and retained reserves for unknown outcomes
- Administrator credit/billing inspection
- Prepared Stripe integration with separate commercial qualification
- Read-only tenant-scoped monthly consumption history; current/latest/explicit UTC month selection preserves previous usage and simulation boundaries
- GitHub-style annual daily activity grid from exact UTC posted debits, selectable years/day detail, keyboard navigation and contained phone scrolling; reservations and simulation remain distinct
- Authorized overview and selected-period usage overlap independent reads while retaining explicit/latest period selection and current administrator/reporting authority
- Billing customer feedback and portal redirects require the current account/workspace and route visit; late responses cannot navigate a later visit and the portal key remains stable for recovery while the view is mounted

**Contract:** [WELCOME_CREDIT.md](WELCOME_CREDIT.md) · **Implementation:** [apps/api/src/billing.ts](../apps/api/src/billing.ts)

**Tests:** [tests/unit/billing.test.ts](../tests/unit/billing.test.ts), [tests/integration/welcome-credit.test.ts](../tests/integration/welcome-credit.test.ts), [tests/e2e/usage-history.spec.ts](../tests/e2e/usage-history.spec.ts), [tests/e2e/usage-activity.spec.ts](../tests/e2e/usage-activity.spec.ts), [tests/integration/live-delivery-quotes.test.ts](../tests/integration/live-delivery-quotes.test.ts), [tests/integration/protected-documents.test.ts](../tests/integration/protected-documents.test.ts), [tests/unit/pdf-validation-pricing.test.ts](../tests/unit/pdf-validation-pricing.test.ts), [tests/unit/secure-distribution-core.test.ts](../tests/unit/secure-distribution-core.test.ts), [tests/unit/auth.test.ts](../tests/unit/auth.test.ts), [tests/unit/api-async.test.ts](../tests/unit/api-async.test.ts), [tests/unit/domain-async.test.ts](../tests/unit/domain-async.test.ts), [tests/e2e/account-billing.spec.ts](../tests/e2e/account-billing.spec.ts), [tests/e2e/billing-client-lifecycle.spec.ts](../tests/e2e/billing-client-lifecycle.spec.ts)

**Documented REST operations**

- `GET /api/usage`
- `GET /api/usage/activity`



<a id="assistants"></a>
### Assistants and API

**Availability model:** host-qualified. Contracts/packages and 1.1.6 publication have bounded actual Claude Desktop selected-original storage/readiness proof, owned by CLAUDE_QUALIFICATION.md. Registered-ID delivery to the model failed; the 1.1.8 source candidate adds text context and receipt resilience with actual-host retest pending. The selected window is closed and general activation remains pending. Other hosts/devices, OAuth refresh, archive installation and marketplace publication retain separate evidence requirements.

**Surfaces:** Public/account browser guides and generated static downloads; REST/OpenAPI, MCP and host-specific packages. Compatible-host MCP Apps have separately gated no-content diagnostic and selected-local-original transport resources; tool-only workflows remain useful. Archive/App access creates no OAuth consent, membership, mandate or channel activation; native host installation, file payloads and attachment handoff remain separately qualified.

- Discover actual account capabilities and limits
- REST/OpenAPI and Streamable HTTP MCP catalogues
- Standard MCP server title, developer websiteUrl and unchanged PNG512 icons; RFC9728 resource_documentation and visible guide logo, with host-controlled display and a manual canonical image URL
- Current host-specific OAuth and original-file transport compatibility matrix for Claude and ChatGPT web/iPhone, Cursor desktop/cloud, Grok, Copilot, Gemini and other clients; installation/catalog presence never establishes a pass
- Import through the actual host transport: CLAUDE_QUALIFICATION.md preserves the historical 1,268-byte inline/prepare-only observations and the later deployed 1.1.6 Desktop selected-original imports of 299,807 bytes/10 MiB through exact creator-private stored bytes and ready analysis. Binary PUT, other preparations and other surfaces remain separate; the new registered-ID model handoff failed and general activation is pending
- Optional no-content MCP Apps diagnostic is absent by default; MCP_UI_CAPABILITY_PROBE.md owns its exact-connection/revision and at-most-one-hour activation contract, current production OAuth/documents:read, versioned UI resource, strict empty bridge acknowledgement, zero external dependencies/permissions and unchanged authentication/rate/activity accounting
- Diagnostic UI reports finite local secure-context and picker-API states using the standard bundled MCP Apps App client; the dated 8854/1.1.5 Claude Desktop Free observation covers a rendered widget, empty bridge call and actual native chooser cancelled without file selection/read/upload, with the temporary gate removed; it proves no large-payload transfer, existing-attachment access, web or physical-device pass
- A separate default-off selected-original App transport published in 1.1.6 uses current documents:write and writer authority, explicit device-file selection/Import and five App-only staging tools; PRIVATE_DOCUMENT_UPLOAD.md owns bounds, recovery, maintenance and activation, separately from the no-content probe
- Source inventory includes 75 ordinary tools, two optional no-content probe tools and six optional original-picker tools: 83 reviewed tools on full synthetic activation, not 83 tools universally visible to real clients
- All five App-only upload tools and ordinary begin_document_upload declare destructiveHint:true for potential same-upload reconciliation that deletes only this attempt's unregistered object; App error recovery has tool:null and uses the existing App Check status/explicit Resume, never model invocation of App-only tools or binary switching
- Confirmed App document receipts retain their accepted ID/status after a late bridge error, with unavailable bridge actions disabled and no reimport; standard text/structured context and a localized explicit Use in conversation message carry only documentId/status/size/sha256, with one in-flight request, same-ID/status attempt deduplication including refused/uncertain results and failure preserving truth; pinned App descriptor bytes/hash/resource URI are direct MCP fingerprint inputs under the normal synchronized-version guard
- Document, template, dataset, generation and preparation tools
- Browser review before sending; scopes never elevate membership rights
- Optional bounded expert delegation for one OAuth client; browser deep links use committed route selection and focus unavailable notices after navigation without disclosing foreign records or mutating authority
- Complete review replaces the previous token for this dispatch/connection; review_dispatch declares destructiveHint true
- Only a browser administrator grants/revokes a mandate
- Nine portable workflows with English metadata and deterministic archives. Authenticated MCP clients can also discover the same journeys through the Skills extension, fetch a static file manifest and verify the Markdown resources against its SHA-256 digests
- Manual host-specific installation packages; downloading grants no OAuth consent
- ChatGPT guide defaults to a generated plugin ZIP with a manual MCP alternative, shared across public/account views in four languages; native download links need no business API request or new authority
- ChatGPT archive preconfigures its registered public OAuth client with no secret, custom-domain endpoints and existing scopes; the manual guide reads the same ID; stable callback requires exact issuer identification, while DCR/CIMD and actual host consent remain separately qualified
- Explicit MCP annotations disclose overwrites, archival, sharing revocation, generation cancellation, review-token replacement and batch freezing
- Every advertised tool has four annotation booleans and per-tool evidence, audited through actual tools/list
- Every registered tool exposes its existing display title through annotations.title, including conditional tools; directory-compatible JSON dataset metadata preserves current business gates, while actual portal scan, each-tool host qualification, submission and public listing require separate evidence
- Declarative tool descriptions state the operation, inputs/results, side effects, risks and factual prerequisites without assistant behavior instructions, cross-tool orchestration or external behavioral rules; package skills and MCP prompts retain workflow guidance, with unchanged runtime guards, scopes and annotation booleans
- Business reads declare readOnlyHint/idempotentHint true; the connection last-used time refreshed after any successful call is disclosed centrally as connection metadata
- Assistant restrictions cover files, text, templates, datasets, records, existing PDFs/reports; person-redacted recovery adds no automatic classification or new server guard
- Single source version synchronises application, serverInfo and release/package manifests; builds reject version/connection drift
- MCP bodies limited to 2 MiB and 120,000 elements; existing 100,000-cell business limit remains
- Reproducible standalone Claude Code and relative-source local marketplace archives; six workflows without OpenAI metadata or tool preauthorisation
- MCP custom-domain discovery and signed issuer snapshot preserve canonical data keys, legacy credentials, current postal/expert fences and unchanged scopes; host consent and refresh remain separately qualified
- Every MCP change reviews and versions the ChatGPT package in the same release; CI/build compare recorded package and MCP direct-import fingerprints, then regenerate the downloadable archive and exact manifest hash; indirect behavior and actual host installation require separate review
- Nine additive contact/schedule tools expose tenant-scoped contact CRUD and schedule list/read/prepare/cancel under existing dispatch scopes; the actual catalogue is 84 ordinary tools and 92 with the eight existing opt-in tools
- No assistant tool creates, extends or asserts future_browser approval or customer-webhook activation; schedule preparation discloses the original acceptance hold and known-unsent orphan cleanup, while host confirmation never substitutes for current server authority

**Contract:** [MCP_CLIENT_COMPATIBILITY.md](MCP_CLIENT_COMPATIBILITY.md) · **Implementation:** [apps/api/src/mcp.ts](../apps/api/src/mcp.ts)

**Tests:** [tests/unit/mcp-integrations.test.ts](../tests/unit/mcp-integrations.test.ts), [tests/unit/mcp-annotation-audit.test.ts](../tests/unit/mcp-annotation-audit.test.ts), [tests/unit/mcp-ui-probe.test.ts](../tests/unit/mcp-ui-probe.test.ts), [tests/unit/mcp-app-upload.test.ts](../tests/unit/mcp-app-upload.test.ts), [tests/unit/mcp-app-upload-contracts.test.ts](../tests/unit/mcp-app-upload-contracts.test.ts), [tests/browser/mcp-document-upload.test.mjs](../tests/browser/mcp-document-upload.test.mjs), [tests/security/mcp-document-upload.test.mjs](../tests/security/mcp-document-upload.test.mjs), [tests/security/mcp-ui-probe.test.mjs](../tests/security/mcp-ui-probe.test.mjs), [tests/integration/expert-approval.test.ts](../tests/integration/expert-approval.test.ts), [tests/unit/auth.test.ts](../tests/unit/auth.test.ts), [tests/integration/template-workflow.test.ts](../tests/integration/template-workflow.test.ts), [tests/unit/pdf-validation.test.ts](../tests/unit/pdf-validation.test.ts), [tests/security/integration-package.test.mjs](../tests/security/integration-package.test.mjs), [tests/security/claude-plugin.test.mjs](../tests/security/claude-plugin.test.mjs), [tests/security/integration-sync.test.mjs](../tests/security/integration-sync.test.mjs), [tests/security/preview-release-assets.test.mjs](../tests/security/preview-release-assets.test.mjs), [tests/preview-e2e/assistant-hub.spec.ts](../tests/preview-e2e/assistant-hub.spec.ts), [tests/e2e/assistant-hub.spec.ts](../tests/e2e/assistant-hub.spec.ts), [tests/integration/saved-recipients.test.ts](../tests/integration/saved-recipients.test.ts), [tests/integration/dispatch-schedules.test.ts](../tests/integration/dispatch-schedules.test.ts)

**Documented REST operations**

- `GET /api/capabilities`

**MCP tools**

- `get_capabilities`
- `get_expert_status`
- `open_mcp_ui_probe`
- `check_mcp_ui_probe_bridge`

<a id="reviewer-oauth"></a>
### Reviewer OAuth qualification

**Availability model:** operator-gated. Operator tooling implemented; applying Auth0 changes requires explicit authority and a reviewed fingerprint.

**Surfaces:** Authorised operator CLI; GET inspection by default, explicit fingerprint-bound apply.

- Read-only inspection of the exact existing OpenAI reviewer client, historical callback, owner, scopes, API, connections and both Actions’ draft/deployed versions
- Redacted state/change plan and fingerprint without tokens, client secrets or private content
- Apply only after explicit authority with --apply --expect and reviewed fingerprint; provision no client/account
- Deploy both exact Actions before API offline_access and reviewer refresh grant, preserving ownClients, unrelated clients, bindings and consent
- Bounded rotating refresh: 30-day idle, 90-day absolute, 3-second leeway; API access token at most 3,600 seconds
- Stop on drift before each write, collision, another renewable Guteneo client or unknown Action; no automatic write retry
- For partial state, inspect again, review a fresh fingerprint and apply only remaining steps; unknown provider outcomes never trigger blind recovery
- prepare-chatgpt-reviewer --qualify-client --expect-renewal checks the complete exact state with GET only; never auto-provisions or completes partial migration
- Real reconnection, refresh and revocation need separate qualification; prepare_only, sending configuration, approval and mandates remain unchanged

**Contract:** [LLM_SETUP.md](LLM_SETUP.md) · **Implementation:** [scripts/enable-openai-review-renewal.mjs](../scripts/enable-openai-review-renewal.mjs)

**Tests:** [tests/security/openai-review-renewal.test.mjs](../tests/security/openai-review-renewal.test.mjs), [tests/security/chatgpt-reviewer-setup.test.mjs](../tests/security/chatgpt-reviewer-setup.test.mjs), [tests/security/claude-renewal.test.mjs](../tests/security/claude-renewal.test.mjs)



<a id="native"></a>
### iPhone and iPad

**Availability model:** local-candidate. Native candidate; physical-device, signing and distribution qualification remain separate.

**Surfaces:** Native SwiftUI client and existing versioned mobile API, plus private device-local draft storage; authenticated browser for final approval. No native schedule, future-consent or webhook authority is added.

- System authentication with dedicated mobile sessions
- Adaptive iPhone/iPad navigation and accessibility; direct functional headings and context-reviewed copy with 258 four-language native source keys; browser review, draft recovery, spending limits and real consequences remain explicit
- Profile, language and account-deletion request
- PDF import, inspection and search
- Fax/email preparation and tracking
- Final review in an authenticated browser; native sessions cannot grant consent
- Signing, physical-device, TestFlight and App Store qualification remain separate
- Read preferredDashboardAppearance in account/session without a native setting/PATCH
- Swift opens canonical /auth/mobile/authorize; the server selects the configured browser domain and preserves mobile PKCE return, distinct from the native callback
- Native dispatch preparation owns one immutable submitted draft and stable retry key, locks authoring while pending and rejects duplicate begin; terminal preparation never grants browser send approval
- Device-local fax/email composer drafts survive process relaunch in non-synchronizing WhenUnlockedThisDeviceOnly Keychain storage, partitioned by exact user/workspace; at most five drafts and 768 KiB are retained for seven days without silent capacity eviction
- Explicit resume/discard uses optimistic local revisions and current authenticated identity; submitted stable keys and confirmed preparation references survive uncertainty, while storage errors remain visible and unknown preparation recovery never creates a replacement key or browser consent

**Contract:** [IOS_API.md](IOS_API.md) · **Implementation:** [apps/api/src/mobile.ts](../apps/api/src/mobile.ts)

**Tests:** [tests/e2e/mobile-account.spec.ts](../tests/e2e/mobile-account.spec.ts), [tests/integration/mobile.test.ts](../tests/integration/mobile.test.ts), [ios/GuteneoTests/CoreTests.swift](../ios/GuteneoTests/CoreTests.swift), [ios/GuteneoTests/DispatchDraftTests.swift](../ios/GuteneoTests/DispatchDraftTests.swift), [ios/GuteneoUITests/GuteneoUITests.swift](../ios/GuteneoUITests/GuteneoUITests.swift)



<a id="public"></a>
### Public pages, languages and appearance

**Availability model:** public. The 25 October public hierarchy, four detail routes, shared footer, four-language static generation and appearance were published from main 03daa4136de8999cc79018f33f2a22038917c621. Canonical served assets and four-language public layout/link checks passed. The 27 October stable-language, public-session removal and initial-example-CSS correction is a local candidate; its measured build graph adds 1092 gzip CSS bytes without another initial stylesheet request. Current-source browser checks, CI and publication remain separately evidenced. The separate preview retains an isolated provider asset-delivery failure; indexing, provider and real financial qualification remain separate. The 28 October navigation candidate removes repeated document/app startup between public pages; local measurements, CI and publication remain separate. The 10 November ordinary-public-Studio source candidate exposes only bounded read-only fictional libraries/details, with no authenticated backend fallback; final hosted CI and served-preview evidence are separate.

**Surfaces:** Public browser/static documents and four-language frontend/video catalogues; request-language negotiation adds no REST/MCP operation or native capability. Preview has no business bindings. Authenticated account language, membership and approval remain separately guarded.

- Concise homepage introduces document preparation, explicit review and channel choice; durable How it works, Getting started, Pricing and PDF checks routes retain the full existing offer, examples, guides and conditions; direct functional headings and contextual captions preserve legal, pricing, access and availability facts
- Four-language assistant hub and manual installation guides; shared public/workshop marks retain transparent exteriors in both themes, with CSS inversion only for monochrome ChatGPT, GitHub Copilot and Cursor in explicit/system dark mode, unchanged color artwork and source bytes, and no added JavaScript or image request; OAuth, workflows and publication have separate qualification
- Package download and version/SHA-256 manifest; compare published and local candidate versions; download grants no consent
- Journal, articles, legal notices and privacy
- French, English, German and Luxembourgish frontend/video localisation
- Separate saved personal preference and anonymous visitor choice
- Public language is fixed before visible content: supported explicit URL wins over the bounded nonsecret selection/account cookie, then Accept-Language and generic French fallback; cookie hints grant no account or business authority, visitor storage resumes after logout, and a small head script migrates older localStorage-only mismatches before paint
- Twelve localised films, posters, captions and actual durations
- Every registered main-site public route has generic and French/English/German/Luxembourgish initial HTML, canonical metadata, language alternatives and sitemap entries from one route registry; internal/private paths stay excluded
- Public pages make no workshop session probe or late account-language replacement; negotiated static HTML varies on Cookie and Accept-Language with private revalidation caching, while explicit-language cache policy, exact bytes, ETag and no-transform remain intact
- Fictional public preview is isolated from the backend; its application switcher offers Correspondence and bounded read-only Studio libraries/details with three deterministic viewer-only records each, disabled authoring/import/preview/generation and direct Studio-write refusal. Tab-only email accepts omitted custom HTML, formats plain text locally and uses shared template/French defaults for fictional PDFs; no real links, hosting, provider calls or production-sanitizer qualification
- Multilingual social cards and reader sharing controls
- Public error documents retain real HTTP status with 17 dedicated four-language messages and 4xx/5xx fallback; only eligible public failures, no status-selector/demo endpoint
- The homepage restores the existing four-language Ideas travel closing invitation, first-dispatch installation link and large stamp/postmark above its exclusive panorama with three original birds. The identical common PublicFooter remains on every public React route, including home, with its compact stamp/postmark, two original decorative swallows, sixteen links and colophon; no decoration enters the logged-in application
- Shared public navigation uses one 1440 px maximum outer frame with matching responsive header/main/footer gutters and narrower readable prose inside. The four-group/sixteen-link catalog supplies canonical four-language links for React, status and public HTTP errors; keyboard/Escape/focus behavior and explicit language across origins remain. Resources places localized Engineering documentation after Developers; all footer consumers retain https://engineering.guteneo.com/ without a language query because its guides are English-authored
- English source copy with context-aware translations; shared app primitives and one authoritative documentation/feature tree
- Six legacy homepage fragments keep meaningful destinations, focus and next links; Support retains all eight FAQ answers including postal-processing and PDF limitations
- Public details join the initial application code graph to avoid a first-tap waterfall while complete initial HTML remains visible; required public/detail and guided-example styles belong to the initial CSS graph, delayed or failed JavaScript preserves the static page, and the fictional diagram/example creates no business request or approval
- The public header exposes only a localized light/dark action icon at every viewport, defaults to the operating system and supports activation before React through the head bootstrap. Shared origin preference and fixed royal-blue chrome remain; standalone HTML reads only a bounded host-only nonsecret enum cookie with script-free system fallback. Native theme-media and ArticlePicture select original transparent dark portrait and responsive RGBA art. White paper stays inside each asset’s actual inner blue frame with transparent exterior/perforations, without a universal inset rule or outer white contour; original light art and opaque stamp remain unchanged
- One approved simple browser-icon family from apps/web/public serves product, status, engineering and standalone authentication/Belvedere/protected/error HTML; the shared exact-byte helper binds independent build source scopes and retains the existing canonical hosted-login favicon URL; read-only provider inspection found that URL already aligned, with no remote mutation or deployment claim
- Self-hosted interface fonts use optional display and three emitted-asset preloads, preserving the approved type when ready while keeping already-visible text geometry stable when font delivery is slow; delayed-font tests qualify desktop and mobile browsers separately, and shared public heading wrapping and responsive wordmark/action bounds preserve narrow layouts with unavailable-font metrics
- Ordinary same-origin links between registered public pages retain one browser document and loaded application; all small public page components are available on the first interactive click without HTML, route-code, session or private-data prefetch. Canonical English URLs, four-language presentation, static direct entries, history, anchors, focus and destination metadata remain coherent; unavailable initial JavaScript retains the complete static page. Pointer route focus does not frame script-focused containers; keyboard route focus underlines the new main title in the brand blue while interactive controls retain their focus indicators
- Public film play controls are disabled in server HTML until the client handler mounts; releasing route code starts no movie, and the first enabled click keeps playback/fullscreen in the native gesture with the resolved locale
- Public fixture PDFs initialize concurrently with deterministic order, no business bindings or extra network dependency
- Active-locale browser code loading keeps inactive translation packs off initial public routes and waits for the chosen catalogue before mounting; unchanged PDF-check pricing metadata is a pure contract module without validation-runtime imports
- Home start choices are in the hero and the existing installation fragment remains valid; approved closing invitation, first-dispatch action, panorama and shared footer remain; pricing provenance is under Details and Support has a contact card without a response-time promise

**Contract:** [MULTILINGUAL.md](MULTILINGUAL.md) · **Implementation:** [packages/contracts/src/public-site.json](../packages/contracts/src/public-site.json)

**Tests:** [tests/e2e/locale-boundaries.spec.ts](../tests/e2e/locale-boundaries.spec.ts), [tests/preview-e2e/public-render-stability.spec.ts](../tests/preview-e2e/public-render-stability.spec.ts), [tests/unit/locale-bootstrap.test.ts](../tests/unit/locale-bootstrap.test.ts), [tests/unit/public-locale-negotiation.test.ts](../tests/unit/public-locale-negotiation.test.ts), [tests/preview-e2e/language-navigation.spec.ts](../tests/preview-e2e/language-navigation.spec.ts), [tests/preview-e2e/assistant-hub.spec.ts](../tests/preview-e2e/assistant-hub.spec.ts), [tests/preview-e2e/public-menu-escape.spec.ts](../tests/preview-e2e/public-menu-escape.spec.ts), [tests/unit/public-assets.test.ts](../tests/unit/public-assets.test.ts), [tests/security/public-assets.test.mjs](../tests/security/public-assets.test.mjs), [tests/unit/public-http-error.test.ts](../tests/unit/public-http-error.test.ts), [tests/preview-e2e/homepage.spec.ts](../tests/preview-e2e/homepage.spec.ts), [tests/preview-e2e/homepage-film.spec.ts](../tests/preview-e2e/homepage-film.spec.ts), [tests/preview-e2e/seo.spec.ts](../tests/preview-e2e/seo.spec.ts), [tests/preview-e2e/theme.spec.ts](../tests/preview-e2e/theme.spec.ts), [tests/unit/standalone-theme.test.ts](../tests/unit/standalone-theme.test.ts), [tests/preview-e2e/public-artwork.spec.ts](../tests/preview-e2e/public-artwork.spec.ts), [tests/unit/public-preview.test.ts](../tests/unit/public-preview.test.ts), [tests/preview-e2e/preview.spec.ts](../tests/preview-e2e/preview.spec.ts), [tests/preview-e2e/mobile-workspace.spec.ts](../tests/preview-e2e/mobile-workspace.spec.ts), [tests/unit/public-footer.test.ts](../tests/unit/public-footer.test.ts), [tests/security/brand-icons.test.mjs](../tests/security/brand-icons.test.mjs), [tests/preview-e2e/font-render-stability.spec.ts](../tests/preview-e2e/font-render-stability.spec.ts), [tests/unit/public-navigation.test.ts](../tests/unit/public-navigation.test.ts), [tests/preview-e2e/public-navigation.spec.ts](../tests/preview-e2e/public-navigation.spec.ts), [tests/unit/web-async-preview.test.ts](../tests/unit/web-async-preview.test.ts), [tests/unit/locale-projections.test.ts](../tests/unit/locale-projections.test.ts), [tests/e2e/locale-loading.spec.ts](../tests/e2e/locale-loading.spec.ts), [tests/e2e/lifecycle-accessibility.spec.ts](../tests/e2e/lifecycle-accessibility.spec.ts), [tests/preview-e2e/studio.spec.ts](../tests/preview-e2e/studio.spec.ts), [tests/preview-e2e/accessibility.spec.ts](../tests/preview-e2e/accessibility.spec.ts)



<a id="dashboard"></a>
### Workspace layout and browser appearance

**Availability model:** browser-session. Current source uses the single V2 layout across five independently owned applications with zero import/design exceptions. The 9 November lifecycle candidate adds outcomes, full-dataset attention, navigation and bounded presentation presets, shared continuation/identity/navigation/poll/cache foundations, active-locale loading and three module splits. Exact-source tests, rendered accessibility, transfer and first-content evidence belong in LIFECYCLE_EXPERIENCE_EXECUTION.md and FRONTEND_PERFORMANCE.md; implementation alone establishes no hosted publication or physical-device qualification. The 10 November clarity candidate adds functional page titles, per-page browser titles, unknown-address recovery, a 12 px text floor with a four-step text scale, compact short tables, whole-row links, dispatch progress, file drop zones and withdrawn browser-drawn document thumbnails; these presentation changes require exact-source test and publication evidence. The remaining B1 dirty-navigation source now uses localized exact-intent dialogs; B2 implements one explicit fixed UTC policy across the five browser apps without changing financial history or advertising an account timezone setter. Ordinary public Studio exposes a separately isolated read-only design fixture. These are implemented source contracts, not a claim of successful final CI, hosted publication or physical-device qualification.

**Surfaces:** Shared authenticated browser frame and application-owned lazy modules. Attention uses a new browser-only metadata read; outcomes, navigation commands and saved presentation presets grant no business authority. Native local drafts and backend contact/schedule/callback surfaces are documented separately.

- Full real-web V2 views with the same account, tenant, resources and operations; Classic was retired on 29 October 2026; Documents, Campaigns and Senders use direct four-language headings and redundant introductions are removed while approval, units and recovery remain at the point of choice
- Account at navigation bottom, language and color controls side by side in account customization; mobile identity remains visible with the menu closed; the V2 account row opens a disclosure menu with name/email, profile, the shared labelled light/dark action, account switching, service status and sign-out, closing on Escape with focus returned and keeping 44 px touch targets; role and detailed permissions live on My account; native mobile details closes synchronously on Escape before a queued toggle reaches React, preserving summary focus and keyboard activation
- Personal users.preferred_dashboard_appearance, migration 0053: V2 persisted for new accounts; stored values, including classic, stay readable and accepted for compatibility without changing the web layout, and no migration rewrites them
- Personal documents use the V2 shell filling the available width with responsive gutters and readable internal form measures, with lightweight independent navigation; personal and workshop customization reuse small shared language/theme controls, preserving personal-only access and existing guarded PATCH authority
- Strict browser account PATCH with current authority, Origin/CSRF and field-name audit; every role changes only its own preference
- Old appearance=classic/v2 and legacy atelier links remain harmless: the web ignores them, opens V2 and persists nothing; it no longer reads or writes a browser layout cache
- Existing activity/alerts precede introduction, otherwise a complete welcome; content preview precedes approval in reading/tab order
- Stable PDF frame above dispatch-review and document-page verification-purchase consent across lazy module loading/render/error, keyboard-accessible internal scrolling and unchanged consent/data authority
- Consistent documents, preparation, review, tracking, assistants, account, studio, PDF verification, credits, tables and forms; secure-document price panels retain their padding and consent with a fine one-pixel cobalt side rule; Belvédère shares the V2 visual vocabulary while retaining distinct platform authority and read-only data; recursive diagnostics keep outer key/value columns and stack nested fields without zero-width values or page overflow
- One brand signature, workshop in navigation and no redundant V2 footer; service status remains in the account menu and one application-frame declaration identifies UTC for every browser user across event timestamps, date filters, calendar labels, report/export buckets and entered instants, without a saved or selectable timezone preference
- One page title, contextual detail back link and task-specific primary action as the screen's only filled button; global New dispatch keeps one secondary, permission-aware place on every V2 page and is repeated in the Overview/Dispatches heading only on narrow screens
- Compact V2 desktop navigation keeps every destination in view from 864 px high with 34 px pointer rows, fades a cut-off entry while the list still scrolls, draws keyboard focus inside clipped rows and gives each destination one distinct icon; touch layouts keep 44 px targets
- Generation introduction focuses on finding PDFs and makes clear that generation sends nothing
- Official identity and real documents, metrics and controls remain; decorative DashboardArtwork panels and swallow styling are retired from overview, empty Documents and assistant introduction, without replacement illustrations
- Four-language labels; simulation notices only for simulated sessions
- Shared layout and presentation retain the four roles, supervisor options, private access and consent gates; the separately documented contact, schedule and callback services own their API/MCP changes
- Native account/session reads include appearance without a setter; existing name/language browser PATCH and native language PATCH remain compatible
- On screens up to 1024 px the account sits beside the brand as a named 44 px avatar whose menu opens towards the page, and a one-entry personal navigation is hidden; empty Dispatches offer New dispatch and From a generation to members who can prepare
- Two separate switchers open the shared V2 sidebar: the application switcher (Studio, Correspondence, My documents; in every application) and, in Studio and Correspondence only, the workspace switcher (current workspace, other memberships, create or join). The workspace list is read only when its panel opens, belongs to one account/workspace/authority identity so a late or earlier list is never shown, is read again after a refused membership, honours the existing unsaved-work veto before switching, and both panels close on Escape (including after a Safari pointer click), an outside pointer or any navigation; triggers are 40/36 px for desktop pointers and 44 px on touch screens; identity actions stay in the account menu
- Studio space in the same workspace session: Templates, Data and Generations live under /app/studio/… with permanent client aliases for earlier Studio links that keep the query; prepared batches (/app/distribution/…) stay with Dispatches; the workshop navigation keeps Assistants immediately after Overview and shows New dispatch only in the workshop
- One application route table (apps/web/src/app-routes.ts) owns spaces, Studio addresses, aliases, the current navigation entry and route-code preloading
- Shared native file input with four-language authored chooser/empty text and literal filenames, keyboard validation and exact-byte upload semantics
- Desktop Safari select height and protected-link hint spacing; visible keyboard focus, selection and forced-colors states remain readable in both palettes
- Public and personal headers and Belvédère page actions share one localized light/dark action icon at every viewport, defaulting to the operating system; the authenticated personal V2 shell fills the available width with responsive gutters and follows workshop geometry without changing personal navigation, identity, document access or logout. Browser theme is independent of account language and role; document/PDF/email content retains original light-paper appearance and bytes
- Template-designer controls adopt the resolved shared palette in place while original template content, output geometry, bindings and PDF bytes retain their document contract
- V2 protected-email choice, review summary, email preview and PDF viewer frame share the existing 10 px panel corners; 7 px controls and original square PDF paper retain their distinct roles without extra API reads
- Requested workshop route code loads in parallel with its initial authenticated session, without speculative hover/focus imports or private-data reads; failed route code preserves navigation and current identity with a localized explicit reload, while late imports cannot replace a newer route; transitions temporarily fence retained main content with inert/busy while navigation remains available, preserving existing vetoes and preventing post-check edits; child route readers share one committed context and subscription, account deep-link notices receive focus after the fence clears, and document-close focus returns only to a connected trigger after commit; pointer-focused containers have no page-sized outline, keyboard-focused main titles use a brand-blue underline, and interactive-control focus indicators remain unchanged
- My documents loads as its own application chunk while a visit-scoped personal session starts in parallel; hidden/obsolete entry results are discarded and current identity/cancellation fences remain
- WorkspaceIdentity shares profile/theme/account-switch/status/logout controls with My documents and canonical Belvedere; personal account switching sanitizes private return queries, Escape restores focus and navigation/identity replacement close menus
- Exact complete-label revisions unify workspace terminology in French, English, German and Luxembourgish while preserving legacy lookup keys, explicit contexts, names and interpolated content
- All four application import exceptions are removed: personal lazy entry, correspondence preference helper, shared entry-link style and locale-change event replace the former eager/cross-layer dependencies
- Explicit route-code recovery refreshes only failed same-origin public JS/CSS assets before reloading, with no credentials/referrer/private query, at most eight requests, an eight-MiB per-response read bound and five-second timeout; no background retry or business endpoint is added
- Shared data-table.tsx/model/styles provide accent-insensitive multiword search, optional categorical filters, raw-value column sorting with accessible headers/mobile controls, page-size selection and bounded browser pagination over already authorized loaded rows; container-based 40-rem cards keep consistent padding while wider tables contain horizontal overflow, and static/reference/editable grids retain their specialized behavior
- Table controls reset the browser page after search/filter/sort/page-size changes, clamp shrinking results and offer clear-filter recovery; explicit saved presets persist only bounded presentation options in a person/workspace/table/area partition, while searches, rows and cursor state remain transient and server paging stays authoritative
- DEV + public-preview + loopback-only simulation controls select four fictional membership roles and a separate observer platform-access hint; unsaved-navigation veto, scenario identity remount and scoped IDs/cursors preserve account separation without Auth0, memberships or business authority
- Reproducible seeded Small/Large/Huge/Extreme metadata profiles expose up to one billion logical documents, dispatches, templates, datasets and generations while generating at most fifty records per read; generated volumes and fictional personal documents are read-only, bounded PDF caches materialize only requested bytes and fixture failures never fall through to production
- Shared table regions have distinct accessible names and source-range captions retain table naming; keyboard journeys traverse added search/sort controls, pagination tests inspect all loaded rows, and responsive assertions distinguish active cards from intentionally scrollable wider tables
- A metadata-only outcome tray retains up to twenty confirmed action receipts for fifteen minutes when a view is abandoned; it never guesses success, replays a write, stores content/recipients/secrets or survives an authority change
- Overview attention is a browser-only SQL-derived authorized queue across the full dataset, with stable priority/cursor pagination for unknown submissions, blocked/unknown schedules, expiring quotes/protected links and eligible ordinary and distinct future-schedule approvals; it is independent of the first dispatch page
- A localized Cmd/Ctrl+K command palette searches up to thirty permitted navigation destinations with keyboard selection, modal focus and existing unsaved-navigation guards; it performs no remote search or business action
- Opt-in saved table views retain at most eight named presentation presets per authenticated person/workspace/table and application area: schema-validated sort, categorical filters and page size only, never rows, recipients, free-text searches, cursors, credentials or authority
- Default useAction continuations cross view.wait checkpoints and synchronously exclude same-turn re-entry before React renders; obsolete replies may publish only confirmed metadata receipts and cannot perform dependent writes, reveal secrets or navigate
- One shared navigation revision records leave-and-return and A→B→A visits, while the canonical authority key invalidates action ownership, read resources and bounded list sharing across person/workspace/permission/credential/policy changes
- Visibility-aware read polling pauses hidden pages, performs one eligible read on return and backs off unchanged progress within a thirty-second default ceiling without replacing in-flight reads or retrying mutations; Studio libraries separately revalidate authorized list reads on visible return without resetting or submitting entered form values/files
- Allowlisted collection reads share a five-second memory-only cache bounded to sixty-four entries and 32,768 serialized characters per value; identity/locale scope and mutation-attempt invalidation protect data, while detail/readiness/approval reads bypass it and authority refusals clear stale private models
- Browser locale packs load only the active French, English, German or Luxembourgish catalogue before mounting translated content; SSR retains synchronous source catalogues and Belvédère has independent per-locale packs, with transfer/first-content evidence recorded separately
- Shared chart colors, elevation and frame geometry use design-system tokens; the applications manifest has zero import and zero design exceptions, preserving application ownership rather than adding exemptions
- Automated Axe journeys cover four locales and both themes with keyboard, modal, responsive and authority fixtures; these are bounded browser/synthetic checks, not a claim of complete accessibility or physical-device certification
- Dispatch routes are split into overview/documents/prepare/list/detail modules with compatibility exports; the former shared stylesheet is ordered foundation/workspace/documents/operations/responsive/public/adaptation modules, and Belvédère routes lazily load independent views with shared typed data/components
- Dispatch page progress steps (awaiting approval, approved, transmitting, delivered) with the approval region kept in view beside the document on wide screens
- Late ordinary dispatch approvals and renewed quotes publish typed metadata receipts through the same authority-bound action-outcome tray; no second tray, content, recipient or follow-up send is introduced
- Shared clarity components: named loaded/page counts, compact tables preserving active-filter recovery and authority-scoped saved views, shared StatTile variants, shaped accessible loading and reviewed localized server-error fallback. Dirty template/correction/distribution/schedule departures use a localized Stay/Discard dialog after a synchronous router veto; exact one-use continuation, authority/revision/scope checks, safe focus and independent workspace/scenario preflight vetoes remain, while native beforeunload stays browser-controlled
- Report-authorized dispatch status chips read one bounded aggregate in parallel with the list; other roles do not request report metadata and no current page is represented as a global count
- Three-step campaign preparation with a fictional CSV download and optional paste editor; independent channel sender cards; Identity and Preferences with separate expert approval and explicit access/session disclosure

**Contract:** [DASHBOARD_V2.md](DASHBOARD_V2.md) · **Implementation:** [apps/web/src/account-page.tsx](../apps/web/src/account-page.tsx)

**Tests:** [tests/unit/account.test.ts](../tests/unit/account.test.ts), [tests/integration/mobile.test.ts](../tests/integration/mobile.test.ts), [tests/preview-e2e/dashboard-v2.spec.ts](../tests/preview-e2e/dashboard-v2.spec.ts), [tests/e2e/dashboard-v2.spec.ts](../tests/e2e/dashboard-v2.spec.ts), [tests/e2e/protected-email.spec.ts](../tests/e2e/protected-email.spec.ts), [tests/e2e/account-identity.spec.ts](../tests/e2e/account-identity.spec.ts), [tests/e2e/team-invitations.spec.ts](../tests/e2e/team-invitations.spec.ts), [tests/e2e/template-images.spec.ts](../tests/e2e/template-images.spec.ts), [tests/preview-e2e/theme.spec.ts](../tests/preview-e2e/theme.spec.ts), [tests/e2e/personal-appearance.spec.ts](../tests/e2e/personal-appearance.spec.ts), [tests/e2e/personal-document-performance.spec.ts](../tests/e2e/personal-document-performance.spec.ts), [tests/belvedere-e2e/control-tower.spec.ts](../tests/belvedere-e2e/control-tower.spec.ts), [tests/e2e/pdf-validation.spec.ts](../tests/e2e/pdf-validation.spec.ts), [tests/e2e/workspace-route-performance.spec.ts](../tests/e2e/workspace-route-performance.spec.ts), [tests/preview-e2e/mobile-workspace.spec.ts](../tests/preview-e2e/mobile-workspace.spec.ts), [tests/e2e/locale-boundaries.spec.ts](../tests/e2e/locale-boundaries.spec.ts), [tests/e2e/login-entry.spec.ts](../tests/e2e/login-entry.spec.ts), [tests/e2e/studio-space.spec.ts](../tests/e2e/studio-space.spec.ts), [tests/unit/app-routes.test.ts](../tests/unit/app-routes.test.ts), [tests/e2e/personal-entry-race.spec.ts](../tests/e2e/personal-entry-race.spec.ts), [tests/unit/message-terminology.test.ts](../tests/unit/message-terminology.test.ts), [tests/unit/route-code-recovery.test.ts](../tests/unit/route-code-recovery.test.ts), [tests/unit/data-table-model.test.ts](../tests/unit/data-table-model.test.ts), [tests/preview-e2e/data-tables.spec.ts](../tests/preview-e2e/data-tables.spec.ts), [tests/unit/preview-data.test.ts](../tests/unit/preview-data.test.ts), [tests/unit/local-preview-scenarios.test.ts](../tests/unit/local-preview-scenarios.test.ts), [tests/unit/local-preview-personal.test.ts](../tests/unit/local-preview-personal.test.ts), [tests/unit/local-preview-controls.test.ts](../tests/unit/local-preview-controls.test.ts), [tests/local-preview-e2e/scenarios.spec.ts](../tests/local-preview-e2e/scenarios.spec.ts), [tests/unit/action-outcomes.test.ts](../tests/unit/action-outcomes.test.ts), [tests/unit/client-foundations.test.ts](../tests/unit/client-foundations.test.ts), [tests/unit/table-views.test.ts](../tests/unit/table-views.test.ts), [tests/unit/locale-projections.test.ts](../tests/unit/locale-projections.test.ts), [tests/security/client-action-boundaries.test.mjs](../tests/security/client-action-boundaries.test.mjs), [tests/integration/attention-queue.test.ts](../tests/integration/attention-queue.test.ts), [tests/e2e/lifecycle-workspace.spec.ts](../tests/e2e/lifecycle-workspace.spec.ts), [tests/e2e/locale-loading.spec.ts](../tests/e2e/locale-loading.spec.ts), [tests/e2e/lifecycle-accessibility.spec.ts](../tests/e2e/lifecycle-accessibility.spec.ts), [tests/security/check-applications.test.mjs](../tests/security/check-applications.test.mjs), [tests/unit/clarity-foundation.test.ts](../tests/unit/clarity-foundation.test.ts), [tests/preview-e2e/dispatch-design.spec.ts](../tests/preview-e2e/dispatch-design.spec.ts), [tests/unit/navigation-confirmation.test.ts](../tests/unit/navigation-confirmation.test.ts), [tests/unit/application-time-client.test.ts](../tests/unit/application-time-client.test.ts), [tests/preview-e2e/studio.spec.ts](../tests/preview-e2e/studio.spec.ts), [tests/preview-e2e/accessibility.spec.ts](../tests/preview-e2e/accessibility.spec.ts)

**Documented REST operations**

- `GET /api/attention`



<a id="pdf-verification"></a>
### PDF verification

**Availability model:** capability-gated. Individual-purchase capability enabled in the 25 October release and observed on f946 main at 26 October 01:47 UTC; private hosted corpus, scanner, application configuration and actual customer purchase remain separate evidence. No new subscription or recurring renewal. See PDF_ACCESSIBILITY.md and PDF_VERIFICATION_PRICING.md.

**Surfaces:** Browser administrators purchase through authenticated REST. MCP lists completed reports for one accessible document with documents:read. The exact-key lookup retains documents:write. Native callers and assistants cannot purchase. Workspace-wide metadata history is browser-only.

- Individual exact-PDF/profile purchase from available account credits; current integer EUR price and excluding-tax terms come from the authenticated pricing endpoint
- Current browser administrator alone accepts the immutable purchase; assistants, native callers and other members cannot create financial consent; the document preview reserves its frame through loading/rendering so price consent remains stationary, with no purchase from viewing or scrolling
- Atomic reservation and one settled charge for a complete valid report; engine failure releases the reservation without a settled debit
- New subscriptions and automatic recurring renewals are retired; immutable legacy actions and charges are retained, and posted charge history remains visible under current reporting authority
- Pinned private veraPDF for PDF/UA-1/-2 and PDF/A-1b/2b/3b/4, with official positive/negative corpus, signal-aware bounded cleanup and separate offline/hosted graceful-stop qualification
- Exact-byte reports, history and JSON export under current PDF access, independent of a monthly entitlement
- Required human review; a valid report with failed conformance checks is billable, while operational failure is not a conformity verdict
- One explicit activation flag, private validator and production scanner gates; activation after hosted qualification, never legal certification
- PDF-accessibility exclusions apply to originals and existing reports; person-redacted recovery without web bypass
- Exact request-key lookup returns a stored report for the same document, original hash and profile. New purchases require explicit browser administrator consent.
- Browser-only workspace check history: at most50 metadata records per keyset page under current document-library visibility, existing rate budget, no-store and final browser authority; migration0082 adds a chronological tenant index. Reading never purchases or performs another check
- Compact price/action offer with purchase conditions in a disclosure and one Choose a PDF action; an empty metadata history does not duplicate that action. History links return to the authorized document and keep operational errors distinct from conformance findings

**Contract:** [PDF_ACCESSIBILITY.md](PDF_ACCESSIBILITY.md) · **Implementation:** [apps/api/src/pdf-validation.ts](../apps/api/src/pdf-validation.ts)

**Tests:** [tests/unit/pdf-validation-pricing.test.ts](../tests/unit/pdf-validation-pricing.test.ts), [tests/e2e/pdf-validation.spec.ts](../tests/e2e/pdf-validation.spec.ts), [tests/unit/pdf-validation.test.ts](../tests/unit/pdf-validation.test.ts), [tests/preview-e2e/geo.spec.ts](../tests/preview-e2e/geo.spec.ts), [tests/preview-e2e/seo.spec.ts](../tests/preview-e2e/seo.spec.ts), [tests/unit/live-capabilities.test.ts](../tests/unit/live-capabilities.test.ts), [apps/pdf-validator/tests/qualification.test.mjs](../apps/pdf-validator/tests/qualification.test.mjs), [apps/pdf-validator/tests/container-lifecycle.test.mjs](../apps/pdf-validator/tests/container-lifecycle.test.mjs), [apps/pdf-validator/tests/worker.test.mjs](../apps/pdf-validator/tests/worker.test.mjs), [apps/pdf-validator/tests/test_server.py](../apps/pdf-validator/tests/test_server.py), [tests/unit/mcp-integrations.test.ts](../tests/unit/mcp-integrations.test.ts), [tests/offline/clarity-sqlite.mts](../tests/offline/clarity-sqlite.mts), [tests/preview-e2e/preview.spec.ts](../tests/preview-e2e/preview.spec.ts)

**Documented REST operations**

- `GET /api/pdf-validation/pricing`
- `GET /api/documents/{id}/validation`
- `POST /api/documents/{id}/validation`
- `GET /api/pdf-validation/history`

**MCP tools**

- `get_pdf_validation`
- `get_pdf_validation_by_key`

<a id="operations"></a>
### Operations and reliability

**Availability model:** operator-gated. Implemented operational tooling; changes require explicit authority and exact-source proof. The operator-triggered application workflow and local encrypted-profile path are implemented in source. The 12 November local qualification verified GitHub reads with independent phase deadlines; source/fixture checks, actual schema mutation and served production publication remain distinct evidence.

**Surfaces:** Authorised operator/CI tooling and private services, including scripts/operator-application-release.mjs; anonymous monitoring has no workshop authority.

- Interactive/bulk queues, transactional outbox and idempotence
- Authenticated provider callbacks and logs without sensitive content
- Private read-only Telnyx operator inspection reports bounded callback status/canonical-match booleans without raw URLs or credential extraction; fresh provider state requires separate proof
- Reconciliation, bounded recovery and dead-letter queues
- Ordered D1 migrations and restore bookmarks; strict migration-pair and populated-fixture proofs keep CHECK constraints, combine exhaustive actual-D1 application-table/foreign-key assertions with nonce/schema-bound native global checks on the exact persisted files after final mutations, prove constraints in query-only mode after read-only identity selection, permit only a bounded local WAL checkpoint before the final immutable physical check and record stable-file/engine evidence without claiming production physical integrity
- Private scanner, renderer and validator releases from clean main; root-Wrangler loopback qualification bridge with temporary secret, Origin refusal and no secret transfer; deployment wrapper and hosted runner share strict production pdfValidation.available=false on canonical guteneo.com before container qualification; explicit private forced-stop recovery never replaces graceful idle proof, and runtime-private helpers cannot return a container stub
- Backend/security/browser suites and exhaustive CI. Dated 26 October main run 40254684422 on f94664ff77c532c0c6b352109f565f6768091c2b passed 22 jobs: 1,131 discovered browser identities, 1,112 passed and 19 declared skips, plus 2,802 unit/integration assertions; this establishes source/fixture qualification, not authenticated clients or business delivery. CI.md owns current execution and qualification limits. The standard-1 validator remains max 1 with 5-second idle; its separately dated hosted corpus covers 100 pages/9.887 MiB and does not establish an infrastructure bill
- Manual CI reruns retain all immutable artifacts; deterministic current-run metadata selection downloads the latest logical artifact by exact ID, with scoped read permission and unchanged complete-result gates; CI.md owns provenance, refusal and recovery
- Release from clean, synchronized, verified main
- Release manifests contain canonical public assets with exact byte hashes; shared application/preview redirects preserve old page/download links without duplicate alias files; unexpected redirects fail served verification; retired workers.dev/preview closure has separate evidence
- Local production monitor uses bounded anonymous canonical reads and retired-host refusal checks, page hashes, private-access refusal and 120-second staleness; partial feature proof, no sends or permanent task
- Idempotent cursor-wrap purge with tenant-bound tombstones/success audit and R2/audit failure recovery without recounting completed purges
- Targeted CI checkout preserves suites and published media; excludes immutable work archives and prefers official Ubuntu mirrors without dropping tests
- Explicitly authorised daily antivirus maintenance and six-hour exact hosted-health/signature/token watchdog; visible failure without customer scans/sends; GitHub outage requires independent monitoring
- One source version with release comparison; dependency updates qualified by audit/tests/exact build without paid configuration
- Dated high/critical registry advisory gate via audit:dependencies does not guarantee unknown-defect absence
- Repository standards and automated checks require English authored sources, valid English routes and synchronized feature/developer documentation
- Separate secure render/deposit queue work, bounded lease reconciliation and shared/personal retention cleanup; revocation, erasure, acquisition and immutable evidence remain distinct
- Documented provider/tariff maintenance separates official price, private account observation, immutable quote and actual outcome; stale sources trigger maintenance and approved commitments retain their price
- Live deployment completes only after anonymous exact-release verification; a post-deploy verification failure remains a failed release without automatic redeploy or rollback
- Fixed secure-distribution and private page-render route labels plus one SECURE_PREPARATION_FAILED signal per durable preparation failure, including exhausted jobs; no content, recipients, business IDs or raw errors enter logs
- Signed negative Resend/SES/Telnyx/Pingen receipts emit one fixed failure signal after the durable projection claim, including recovery after prior event application; receipt HTTP 200 does not hide the operational signal
- Native Cloudflare failure and missing-cron Monitors were configured and reread on 27 October 2026 with an owner-designated email destination; configured delivery and actual receipt remain separate evidence
- Prepared separate operator-only direct MCP Events incident schema and agent instructions define signed delivery, durable deduplication and bounded autonomous diagnosis/tests/draftPRs; no operator bridge, subscription, new permission or agent run is activated
- Chromium-dependent secure Resend journey runs once in the existing browser-equipped security job, outside ordinary Vitest shards; dependency-driven routing checks and aggregate inventory preserve complete coverage
- CI builds the final non-preview frontend once before unchanged Worker dry runs, executes documentation guards once through docs:check and places the once-only MCP Apps SDK fixtures on desktop Chromium shard three; complete suites, immutable evidence and required main/PR gates remain unchanged, with hosted timing qualification separate
- Prepared dependency redelivery qualifies a genuine merged Dependabot root npm update only after complete exact-current-main CI, serialized clean-main publication and canonical served-byte verification; a dedicated application token was installed on 29 October with expiry on 27 January 2027; hosted release activation still requires merged workflow and exact-source proof; MCP dependencies require synchronized reviewed plugin publication, unsupported MCP/PDFme versions remain held and routine major toolchain migrations require review
- Operator-only native strict Auth0 MCP registration controller defaults to sanitized GET inspection and requires an exact fresh fingerprint for separately authorized changes; preserves static clients, account connection, explicit scopes, current membership, consent and approval. Legacy-extension inspection, capacity, OIDC interoperability and real host qualification remain fail-closed activation gates; application deployment does not activate DCR.
- TypeScript 7 validator behavior tests use native Node type stripping and an exact JSONC parser declared in both root and service manifests; independent root-only and service-only installs preserve complete shared security assertions.
- Every PR retains complete 24-job validation; an ordinary main merge may reuse a fresh complete same-repository PR proof only for identical Git trees, trusted CI policy, current locks, exact recorded runtimes and complete successful job/test inventories; missing or uncertain metadata runs full, fresh advisory checks remain, and an independent final gate rejects drift or arbitrary skips.
- Same-run static builds deduplicate identical bytes into commit/tree-bound SHA-256 objects, verify full object and selected release/health inventories before reconstruction, narrow only prebuilt browser/distribution source checkouts, preserve authored caption scripts and retain raw debug evidence separately from compact aggregate proof; no LFS migration, test removal or paid provisioning.
- Claimed dispatch preflight overlaps independent tenant reads before submission; maintenance cursor reads are combined while deletion, audits and mutation order remain unchanged
- Production application publication requires a fresh remote v<package version> tag resolving to exact clean main and matching authored release notes, checked before build and before deployment. CI emits a portable offline HTML test summary and sanitized JSON with tested source, attempts, declared skips and full/reused provenance; repository screenshots, native qualification and served production receipts remain separate evidence. Version anchors never imply deployment and existing tags must never be moved.
- Separately dispatched manual application publication requires exact current main, the canonical successful complete CI run/attempt and matching immutable version tag; separate existing application and D1 credentials fence schema-first qualification of reviewed additive indexes 0081/0082, exact ledger/schema/constraint checks, pre-write recovery bookmarks and in-flight markers, followed by the unchanged guarded publisher and served-byte verification. Unknown outcomes never auto-retry; no credentials are created or widened, provider activated, private service published or real communication sent. Hosted authorization, schema execution and production publication require their own proof. The separately authorized local operator path uses an existing encrypted, exactly scoped Wrangler OAuth profile and existing GitHub CLI configuration without copying credentials. GH_CONFIG_DIR preserves GitHub authentication when XDG_CONFIG_HOME isolates Wrangler. Source/CI qualification and active-publisher inventory use independent fresh 60-second readers, retaining all required checks and timeout refusal. The pinned Wrangler CLI receives each complete SQL batch as one --command=<SQL> argument, preserving leading SQL comments without interpreting them as CLI options. Exact main/tag/CI, schema integrity and reviewed migration gates are unchanged; every mutation is freshly qualified, and unknown outcomes never auto-retry.

**Contract:** [CI.md](CI.md) · **Implementation:** [scripts/deploy-public.mjs](../scripts/deploy-public.mjs)

**Tests:** [tests/security/ci-artifacts.test.mjs](../tests/security/ci-artifacts.test.mjs), [tests/security/ci-results.test.mjs](../tests/security/ci-results.test.mjs), [tests/security/ci-browser-results.test.mjs](../tests/security/ci-browser-results.test.mjs), [tests/security/main-only-release.test.mjs](../tests/security/main-only-release.test.mjs), [tests/security/pdf-validator-release.test.mjs](../tests/security/pdf-validator-release.test.mjs), [apps/pdf-validator/tests/probe-credentials.test.mjs](../apps/pdf-validator/tests/probe-credentials.test.mjs), [tests/security/production-monitor.test.mjs](../tests/security/production-monitor.test.mjs), [tests/security/observability.test.mjs](../tests/security/observability.test.mjs), [tests/integration/documents.test.ts](../tests/integration/documents.test.ts), [tests/unit/telnyx-readiness.test.ts](../tests/unit/telnyx-readiness.test.ts), [apps/scanner/tests/maintenance-status.test.mjs](../apps/scanner/tests/maintenance-status.test.mjs), [apps/scanner/tests/qualification-artifact.test.mjs](../apps/scanner/tests/qualification-artifact.test.mjs), [tests/security/verify-release.test.mjs](../tests/security/verify-release.test.mjs), [tests/security/preview-release-assets.test.mjs](../tests/security/preview-release-assets.test.mjs), [tests/unit/public-routes.test.ts](../tests/unit/public-routes.test.ts), [tests/integration/secure-resend-journey.test.ts](../tests/integration/secure-resend-journey.test.ts), [tests/unit/providers-webhooks.test.ts](../tests/unit/providers-webhooks.test.ts), [tests/security/dependency-release.test.mjs](../tests/security/dependency-release.test.mjs), [tests/unit/dependency-compatibility.test.ts](../tests/unit/dependency-compatibility.test.ts), [tests/security/mcp-registration.test.mjs](../tests/security/mcp-registration.test.mjs), [tests/security/ci-build-artifact.test.mjs](../tests/security/ci-build-artifact.test.mjs), [tests/security/ci-validation-proof.test.mjs](../tests/security/ci-validation-proof.test.mjs), [tests/security/sqlite-integrity-proof.test.mjs](../tests/security/sqlite-integrity-proof.test.mjs), [tests/unit/domain-async.test.ts](../tests/unit/domain-async.test.ts), [tests/security/release-evidence.test.mjs](../tests/security/release-evidence.test.mjs), [tests/security/manual-application-release.test.mjs](../tests/security/manual-application-release.test.mjs), [tests/security/operator-application-release.test.mjs](../tests/security/operator-application-release.test.mjs)

**Documented REST operations**

- `GET /api/health`



<a id="belvedere"></a>
### Belvédère platform oversight

**Availability model:** operator-gated. Dedicated-host release and authenticated overview verified on 25 October from 03daa4136de8999cc79018f33f2a22038917c621; later 06d92 V2 publication and seven-section native Safari navigation are dated proof. Public routing/refusals were observed on f946 at 26 October 01:47 UTC; an authenticated journey on that newer source is not claimed. Private read-only authority remains separate from workshop roles. The 30 October shared-table migration passed local desktop Chromium and iPhone WebKit regressions; hosted CI, authenticated platform access and publication remain separate.

**Surfaces:** Private verified Watchkeeper browser only; no workshop/native/OAuth/MCP authority.

- Private read-only Watchkeeper authority bound to verified browser identity and server-secret address, separate from workshop roles
- Dedicated protected platform host at its root with exact Auth0 callback, host-only browser cookies and no customer API/signup/OAuth authority; compatible private entry retained and denied-identity recovery requests an explicit fresh login
- Seven views: overview, workshops, members, dispatches, connections, finances and infrastructure
- Optional country observations with bounded deduplication, new sessions after workshop changes and 90-day retention
- Distinct promotional credits, dispatch/hosting/individual PDF purchases and legacy subscription charges, actual receipts and supplier costs
- Server-side Cloudflare connectors with explicit availability; never invent cost or profit
- Additive migration 0052 and deterministic loopback-only preview; hosted activation is separate
- Account-selected four-language UI on direct entry and tab focus, including exact known source-authored finance explanations with distinct accounting meanings; unknown data remains verbatim and no private language selector is added
- V2 workshop visual vocabulary with independent platform navigation, shared single system-default light/dark action, readable tables/globe and keyboard mobile drawer; theme changes preserve filters without business reads/writes or layout-preference changes
- Canonical /belvedere and its protected child reads reuse the existing canonical host-only browser session; signed-evidence/current-membership guards remain mandatory and the private legacy entry/dedicated host remain protected
- Session responses expose only canAccessBelvedere for shared application navigation, never a private slug or token; personal projection additionally checks the matching current workspace browser session/evidence
- Canonical entry uses shared application/account controls, demand-loaded seven-view UI and interactive globe; observation filters never switch operational membership
- All operational and chart-detail tables reuse shared column sorting and responsive presentation; server-paged lists preserve existing server search/filter/pagination and label local sorting as current-page only, while complete chart/monthly/service arrays use client search and pagination without new reads or platform authority
- The loopback fictional platform account opens a separate GET/HEAD-only Belvedere fixture with seeded bounded pages, arithmetic totals and preserved locale; the default fixture remains compatible and no real platform access, credentials, provider or backend mutation is created
- The platform shell uses the same frame/theme and independently lazy overview/workshops/members/jobs/connections/finance/infrastructure views with active-locale packs; every platform read retains its distinct signed browser authority
- Saved platform table presentation is partitioned by the authenticated principal and platform area, never a synthetic shared account; the HTML-escaped shell principal hint is cosmetic only, adds no query and cannot grant platform or workspace access
- Whole translated singular/plural counts, shared StatTile presentation, one financial value per cell with optional breakdown, quiet missing values and mobile filter disclosure; platform authority and hidden-account invariants remain

**Contract:** [BELVEDERE.md](BELVEDERE.md) · **Implementation:** [apps/api/src/belvedere.ts](../apps/api/src/belvedere.ts)

**Tests:** [tests/unit/belvedere.test.ts](../tests/unit/belvedere.test.ts), [tests/unit/belvedere-host.test.ts](../tests/unit/belvedere-host.test.ts), [tests/unit/auth-telemetry.test.ts](../tests/unit/auth-telemetry.test.ts), [tests/belvedere-e2e/control-tower.spec.ts](../tests/belvedere-e2e/control-tower.spec.ts), [tests/unit/belvedere-finance.test.ts](../tests/unit/belvedere-finance.test.ts), [tests/belvedere-e2e/locale.spec.ts](../tests/belvedere-e2e/locale.spec.ts), [tests/unit/belvedere-locale.test.ts](../tests/unit/belvedere-locale.test.ts), [tests/belvedere-e2e/canonical-session.spec.ts](../tests/belvedere-e2e/canonical-session.spec.ts), [tests/unit/local-belvedere.test.ts](../tests/unit/local-belvedere.test.ts), [tests/unit/table-views.test.ts](../tests/unit/table-views.test.ts), [tests/e2e/lifecycle-accessibility.spec.ts](../tests/e2e/lifecycle-accessibility.spec.ts)



<a id="status"></a>
### Public service status

**Availability model:** public. Customer UI independently published from 03daa4136de8999cc79018f33f2a22038917c621 on 25 October; all thirteen served assets and retained 7/30/365-day history were verified again at 26 October 01:57 UTC. Runtime/source asset continuity is distinct from the latest natural 01:45 observation of application c81ea94; no f946 collector observation or status redeployment is claimed. Local checks, browser-report ingestion and authenticated business qualification remain separate; see STATUS_SERVICE.md. The shared-footer engineering entry is a local candidate requiring a separate status release. The 28 October loading/runtime and period-cache release was published from a93e7334f603b818a689385f73c33757cdfeea38 with 19 public status assets and five matching brand icons verified. Twelve anonymous before/after contexts record the loading behavior separately from private workflows. Its production browser report passed all fourteen UI journeys but the literal HTML-language guard falsely rejected seven HTTP checks; the semantic-parser follow-up remains a separate candidate until exact-source CI and publication.

**Surfaces:** Customer-only public browser page and existing read-only GET /api/status, /api/history and /api/e2e-status; the customer UI reads only availability/history. Bounded GitHub OIDC report ingestion remains separate from workspace membership, business REST/MCP authority and native capabilities.

- Independent status.guteneo.com service with fourteen bounded anonymous canonical checks every fifteen minutes and no business bindings/secrets; customer copy names public access and retains state-specific unknown, stale and error recovery
- Actual 7/30/365-day history defaults to thirty days, separates received success from expected-slot coverage and renders unknown/precollection days without reconstruction; annual calendar-month aggregates retain all 365 daily rows and explicit partial-data counts
- Only complete fresh and internally consistent public observations show availability; actual failed checks identify their group, while missing, invalid, unreadable, future, stale or contradictory evidence makes current availability unknown and removes earlier green badges
- Customer-only public interface presents observation time, Public website, Service response, Access protection and accessible history; technical probe, provider/engine qualification, local-proof, GitHub-report and Operations tabs are removed without changing backend evidence or business activation
- Local qualification still tests production-mode domain/PDF paths with external network denied and final providers simulated; source-bound inclusion and release verification remain intact even though the customer UI no longer fetches or displays the dated report
- System/light/dark appearance uses origin-scoped guteneo.theme, shared preference/resolved datasets and theme-change/storage events, with CSS system fallback when scripts are disabled; status writes no cookie or account preference, retains royal-blue browser chrome and supports contrast, forced colors and reduced motion; seasonal presentation is removed
- English source catalog provides complete French, English, German and Luxembourgish static/dynamic/ARIA/metadata text; one supported normalized lang parameter wins, then the status origin saved choice, first supported browser language and French fallback; invalid/duplicate explicit parameters select no locale; in-place changes preserve the selected history and canonical localized destinations
- Dedicated status release retains clean-main, status-only migrations and source/asset checks; the shared footer JSON joins the status source fingerprint, the generated four-language footer.js joins the asset manifest, and incomplete footer labels fail the build; the shared brand-icon helper and five authoritative product icon paths also join its source fingerprint, with exact icon bytes copied into output and declared by the status head
- Separate public browser reports run on GitHub main every six hours: fourteen desktop/simulated-mobile Chromium journeys and fourteen fixed HTTP contracts, without business operations; the Node driver requests identity/no-transform, preserves strict received-byte/SHA checks without automatic retries and emits bounded public diagnostics outside the signed report; canonical public HTML origin responses also declare no-transform while preserving existing cache directives, bytes, ETag and encoding, without widening private/API policies; HTML language validation shares a bounded opening-element parser, permits additional/reordered attributes and retains wrong/missing/duplicate/malformed-language failures after exact byte/hash verification, with the parser included in the status source fingerprint
- Public GET /api/e2e-status exposes execution, tested/observed commit, eight-hour freshness, twenty-eight checks and history; absent/stale/version-mismatched proof stays neutral without degrading Cron availability
- Bounded report ingestion uses GitHub OIDC bound to body and allowed workflow; sanitized output contains no content, account, screenshot or token, and requires no business secret; failures expose only the allowed stage, HTTP status and response code, never OIDC URLs or free-form upstream errors; direct-job workflow claims must be jointly absent or match the exact canonical main workflow and runner commit, with foreign/partial/empty/null pairs denied; only an actual 401 REPORT_REJECTED permits a bounded six-second boolean diagnostic and one signature verification, without requesting another token, retrying ingestion or changing the original result
- Authenticated distribution and receipt remain unqualified until dedicated accounts and a real journey under the active document policy are qualified; that separate report scope is not fetched by the customer status page and does not degrade Cron availability
- The common public footer derives four groups and sixteen canonical destinations from the same four-language public-footer.json as React; the lightweight status build and loopback preview generate one adapter without React or a second checked-in catalog. Its stamp exactly copies the approved transparent-outer-edge derivative, retaining printed white interior and preserving the separate opaque official source; the header retains white paper inside its actual inner blue frame and transparent exterior/perforations with ivory dark lettering, and status includes no city panorama
- The customer page makes two initial dynamic reads, /api/status and the selected /api/history window, and no /api/e2e-status or qualification.json read; explicit refresh and visible fifteen-minute follow-up preserve bounded anonymous reads, while language/theme changes require no additional data read
- The unchanged status API retains bounded business-coverage projection and distinguishes configured, disabled and untested paid-PDF capability separately from antivirus/import/rendering; configuration never proves hosted scanning, engine execution, purchase or provider delivery
- One minified deferred browser bundle reuses the authored message, shared-footer, localization and application sources with early script/font hints and optional font display. A bounded three-window fifteen-minute same-UTC-day history cache deduplicates period reads, explicit and automatic refresh bypass it, obsolete requests are aborted, and annual daily rows are built only when opened without changing coverage or unknown/stale semantics

**Contract:** [STATUS_SERVICE.md](STATUS_SERVICE.md) · **Implementation:** [apps/status/worker.ts](../apps/status/worker.ts)

**Tests:** [tests/integration/status-service.test.ts](../tests/integration/status-service.test.ts), [tests/security/status-release.test.mjs](../tests/security/status-release.test.mjs), [tests/security/test-offline.test.mjs](../tests/security/test-offline.test.mjs), [tests/status-e2e/status.spec.ts](../tests/status-e2e/status.spec.ts), [tests/status-e2e/production-e2e.spec.ts](../tests/status-e2e/production-e2e.spec.ts), [tests/integration/production-e2e-status.test.ts](../tests/integration/production-e2e-status.test.ts), [tests/unit/production-e2e-runtime.test.ts](../tests/unit/production-e2e-runtime.test.ts), [tests/unit/public-assets.test.ts](../tests/unit/public-assets.test.ts), [tests/security/public-assets.test.mjs](../tests/security/public-assets.test.mjs), [tests/unit/production-e2e-oidc-diagnostics.test.ts](../tests/unit/production-e2e-oidc-diagnostics.test.ts), [tests/unit/status-locale.test.ts](../tests/unit/status-locale.test.ts), [tests/status-e2e/performance.spec.ts](../tests/status-e2e/performance.spec.ts)



<a id="engineering-docs"></a>
### Engineering documentation

**Availability model:** public. Implemented documentation candidate; production publication requires an explicitly authorized, independently verified release.

**Surfaces:** Public static engineering documentation with responsive 720/1440-pixel character-scene exports and small explanatory notes; no business API or authentication surface.

- Dedicated engineering.guteneo.com reading surface built with Cloudflare Nimbus; customer documentation retains docs.guteneo.com; the shared four-language public footer links to the exact English-site URL under Resources after Developers without inventing localized engineering routes
- Curated English architecture, workflow and integration guides with local search, Markdown copies and assistant-readable indexes
- Curated state-machine guide maps coupled authority, approval, dispatch, financial, document, upload, postal, Studio, maintenance and client lifecycles; explains integrated small transition models and retained existing simple mechanisms with persistence-boundary testing and keeps SQL commitment boundaries and uncertain outcomes authoritative
- Single-source feature tree with role permissions and customer journeys; feature changes update the registry and developer guide together
- Brand-colored Mermaid and isometric architecture diagrams with textual equivalents and explicit external provider boundaries
- Approved video Gutenberg character identity in small explanatory notes and three wide scenes: doctor for PDF diagnostics, architect for diagrams and archivist for the feature tree; no city panoramas or miniature stamp notes; header branding preserves original portrait alpha and its existing approved five-percent StampPaper white interior without an outer contour; other assets follow their actual inner blue frames rather than copying that inset, with ink-black light-mode and approved ivory dark-mode lettering, with reduced-motion support
- Asset-only publication from clean main matching fresh origin/main and the reviewed commit, with source snapshots and complete output hashes revalidated after browser checks; no business bindings or delivery authority; static no-transform responses preserve reviewed HTML/artwork bytes while hash-named Astro assets retain immutable caching; engineering checks all five public and built browser-icon files against the approved product family, with its helper/source paths bound to the release snapshot and unchanged matching Nimbus SVG plus ICO/PNG/Apple fallbacks
- Discoverable architecture diagram gallery with brand-colored Mermaid flows, source downloads and accessible textual explanations
- Curated Belvédère administration, data-model, release and troubleshooting guides that preserve authority, evidence and recovery boundaries
- Maintained GitHub job/artifact/release explanation, fresh dependency boundaries and separate application/native/engineering evidence; every Ubuntu package installation, including engineering browsers, first prefers the runner's recognized official HTTPS archives while retaining signed package verification and the Azure fallback, and an unexpected mirror configuration fails closed; live served-file verification supports one to four operator-side download workers, validates the setting before publication and records the unchanged request deadline with complete byte/header/robots checks
- Curated Cloudflare/Auth0/transport dependencies, background jobs, tariff maintenance, design/i18n/accessibility, AI contribution and reproducible video/voice production guides; interface-copy review uses rendered context, source catalogs and preserved positive behavior/accessibility assertions
- Origin-scoped system/light/dark selection uses guteneo.theme with pre-paint resolution, cross-tab/system updates and optional migration of a prior ui-mode choice; Nimbus data-mode styling, fixed blue chrome, script-free system fallback and readable ivory dark branding grant no account or operational authority
- Three isolated browser shards for each desktop/mobile Chromium and iPhone WebKit profile, same-revision build artifacts and independent complete test-ID inventory accounting; exact skip declarations must remain in the discovered inventory and obsolete desktop exceptions are removed when workspace navigation runs on both profiles; no missing/duplicate shard, skipped required job, automatic retry or merged-main publication shortcut; V2 consent and fax-ceiling first fields share one trusted touch/keyboard or desktop fill with exact value/focus and pre-submit checks; V2 retains unchanged real GET responses and exact dispatch recipient, while fax preserves its original timing, typed decimal comma, normalized phone and 150-cent POST without refilling, logging recipients or claiming either unexplained historical Linux input loss was repaired

**Contract:** [ENGINEERING_SITE.md](ENGINEERING_SITE.md) · **Implementation:** [apps/engineering/astro.config.ts](../apps/engineering/astro.config.ts)

**Tests:** [tests/security/engineering-site.test.mjs](../tests/security/engineering-site.test.mjs), [tests/engineering-e2e/site.spec.ts](../tests/engineering-e2e/site.spec.ts), [tests/security/engineering-release.test.mjs](../tests/security/engineering-release.test.mjs), [tests/engineering-e2e/theme.spec.ts](../tests/engineering-e2e/theme.spec.ts), [tests/security/ci-artifacts.test.mjs](../tests/security/ci-artifacts.test.mjs), [tests/security/ci-results.test.mjs](../tests/security/ci-results.test.mjs), [tests/security/ci-browser-results.test.mjs](../tests/security/ci-browser-results.test.mjs), [tests/security/brand-icons.test.mjs](../tests/security/brand-icons.test.mjs)



<a id="cloud-development"></a>
### Codex Cloud development

**Availability model:** local-candidate. Development helper implementation. Provider/setup observations are dated 4 October 2026; fresh-task restoration and current provider access remain separately unqualified.

**Surfaces:** Repository CLI and development runtime only; no new product browser, native, REST or MCP surface.

- Repository-authorized development with the package.json Node.js engine range, npm, Git, bash and curl; no elevation of human workshop roles or the connected product assistant
- Credential-filtered bootstrap installs locked dependencies, applies local D1 migrations and fixtures, and builds the web application; optional Linux Chromium preparation retains separate browser and native qualification
- Repository CLI/API and official HTTPS documentation remain usable when desktop plugins are absent; missing provider access blocks only dependent work while source changes and local simulation continue
- Offline configuration inventory and bounded redacted GET diagnostics preserve managed proxy and certificate settings; credentials enter curl through stdin, with no secret arguments, redirects, automatic retries or provider payload output
- Missing configuration, unverified credentials, authentication failure, access denial and network errors remain separate outcomes; successful reads never prove unrestricted functionality or a read-only credential
- Historical 4 October 2026 setup observations include exact-host Cloudflare and Telnyx network secrets, Cloudflare metadata-only permissions and a dedicated Telnyx key without native read-only scope; no desktop-session export or production-secret files
- Dated developer evidence retains the original helper tests, hosted simulation and partial HTTP smoke observations; restored fresh-task access and current provider readiness require new observations
- Bootstrap and diagnostics grant no expert mandate, communication approval, paid provisioning, billing activation, production mutation or deployment; web, native, REST and MCP product contracts are unchanged

**Contract:** [CODEX_CLOUD.md](CODEX_CLOUD.md) · **Implementation:** [scripts/codex-cloud-check.mjs](../scripts/codex-cloud-check.mjs)

**Tests:** [tests/security/codex-cloud-check.test.mjs](../tests/security/codex-cloud-check.test.mjs)



<a id="continuous-review"></a>
### Continuous reviewer preparation

**Availability model:** operator-gated. Production 1.1.20 includes migration 0066 and the explicitly installed exact restricted-reviewer access; web preparation was observed. Saved-submission host cases and marketplace publication remain separate qualification, with no sending authority.

**Surfaces:** Authorized private operator setup; existing web, REST, MCP and native preparation/tracking retain their current account and document guards.

- One-time explicit operator registration binds the exact restricted reviewer, sole current administrator membership, archived review tariff and original authority without periodic expiry
- Current database views recheck exact tenant/identity/sender/recipient, qualified source relationships, disabled fax channel and absence of expert policy
- New immutable quotes bind review_access_id, retain the 900-second lifetime, seven-page limit and EUR2 ceiling, and explicitly identify archived_review_reference pricing
- Irreversible revocation or guard drift closes preparation and quote validation without temporary-authority fallback; historical rows and fingerprints remain unchanged
- No approval, acceptance, sending, reservation, provider attempt, outbox, media grant or financial settlement is available; the independent prepare_only account restriction remains in force
- Compatible bounded old-schema reads and null-omitting historical hashes permit a runtime-first rollout before schema; private planning and digest-bound atomic application grant no account/password/Auth0 change or public API

**Contract:** [REVIEW_FAX_PREPARATION.md](REVIEW_FAX_PREPARATION.md) · **Implementation:** [scripts/enable-continuous-review.mjs](../scripts/enable-continuous-review.mjs)

**Tests:** [tests/integration/continuous-review-preparation.test.ts](../tests/integration/continuous-review-preparation.test.ts), [tests/unit/continuous-review-operator.test.ts](../tests/unit/continuous-review-operator.test.ts)



<a id="fax-tariff-maintenance"></a>
### Automatic fax tariff maintenance

**Availability model:** operator-gated. The worldwide contract replaces the Luxembourg pilot. Isolated tests qualify the catalogue and outage behavior.

**Surfaces:** Authorized private operator CLI/service-binding qualification and registration, and existing scheduled backend maintenance; no public browser, REST or MCP registration authority.

- Daily Cloudflare refresh streams the current Telnyx deck, page price, sender profile and ECB currency conversion
- A private Cloudflare operator can initialize an empty catalogue after a missed trigger and check coverage for two fixed destinations
- Rates apply to the sending profile and destination prefix, with exact matches, origin restrictions, per-call charges and billing intervals
- Only complete imports replace the active catalogue. Customers can use previous prices and receive an initial commercial price for uncovered destinations.
- An accepted quote binds the original terms and its customer ceiling through settlement

**Contract:** [FAX_TARIFF_MAINTENANCE.md](FAX_TARIFF_MAINTENANCE.md) · **Implementation:** [apps/api/src/worldwide-fax-catalog.ts](../apps/api/src/worldwide-fax-catalog.ts)

**Tests:** [tests/integration/worldwide-fax-catalog.test.ts](../tests/integration/worldwide-fax-catalog.test.ts), [tests/unit/worldwide-fax-catalog-operator.test.ts](../tests/unit/worldwide-fax-catalog-operator.test.ts), [tests/integration/fax-tariff-refresh.test.ts](../tests/integration/fax-tariff-refresh.test.ts), [tests/unit/fax-tariff-sources.test.ts](../tests/unit/fax-tariff-sources.test.ts)



<a id="provider-freshness"></a>
### Consumed provider freshness and preventive deadline actions

**Availability model:** operator-gated. The 7 November prevention engine, additive migration 0074, private report and operational-notification outbox are implemented. Merge, production release and notification activation are now explicitly authorized; execution and readback remain pending. This activation selects French recipient copy through an optional English/French operational locale, with human Paris-time deadlines and no CLI in the recipient body. The notification gate defaults off; production migration/runtime release, exact operator envelope/caps, scheduled provider acknowledgement and actual receipt remain distinct execution proof. The three readable French native names and descriptions were saved and reread on 7 November, all enabled with email configured; technical/deadline execution stays five minutes and missing-check execution stays one minute. Runtime/French operational-copy release and receipt remain pending proof. The already applied native separation below is a fallback/noise mitigation, not prevention of authority expiry. On 7 November 2026, production 1.1.31 source 4e238991 serves the existing marker runtime. Read-only D1 and scheduled-runtime evidence confirm exactly one expired operator fax authority, zero current freshness-check failures, healthy France/Germany and Resend source maintenance, and no production dispatches/attempts since 2 November or older in-flight/unknown commitments. Native Safari reread the two-monitor inventory and existing combined five-minute/hourly configuration after the documented policy API returned 403. The local separation planner passes 26 focused regressions. Around 23:51 UTC on 6 November (7 November in Paris), the separated technical and freshness queries were saved and reread with five-minute execution, hourly technical reminders and 168-hour freshness reminders. All three native monitors remain enabled, with the existing single destination and heartbeat unchanged. The independent freshness monitor was saved more than five minutes before changing the original query. Both SQL previews validated; actual scheduled native results and new notification/resolution email receipts remain unobserved. The independent Luxembourg extension PR #142 remains draft/open and unactivated; its genuine expired deadline is unchanged. Historical 31 October/1 November runtime and receipt observations remain dated; no application deployment, merge, provider authority change or customer communication is part of this change.

**Surfaces:** Existing private scheduled maintenance, same-account ProviderInspection service-binding RPC and read-only operator CLI, GitHub scanner watchdog and separately authorized native monitors; no public browser, REST, MCP or native maintenance/activation surface. Operational email requires a separately authorized production gate/envelope and provider configuration.

- Current production consumer, tenant, provider, account, route, verified sender and options select the real enforced deadline, including configured first use; historical/informational dates, archived reviewer references and explicitly inactive mechanisms are excluded
- Six durable bounded collector inventories distinguish verified inactivity from missing configuration or failed reads; unregistered manual policies retain operator warnings, while only explicitly registered exact groups may receive genuinely evidenced technical renewal
- Pingen profile maintenance follows selected production preparation even when final sending is cut, uses genuine organisation-read evidence, preserves method dates and prepared-letter price evidence, and installs a new exact 90-day generation only under current matching guards
- The exact audited migration-0036 window expansion may retain older policy start dates only with its immediate eight-policy predecessor, deterministic audit and eight unchanged opposite-window clones; canonical generations retain exact creation-clock checks and all price/source/expiry/authority guards remain intact
- An exact verified provider route with immutable route_allowed=0 contributes an inactive price-date binding while preparation still refuses it; missing runtime proof remains unknown
- Resend daily exact-domain, Full-access Usage API, current public Pro overage price and actual ECB reads renew their respective 30-day references; optional inspection key stays separate from the sending key, tariff and account-limit statuses are independent, and a manual replacement suppresses the unused automatic setting; the private resend-readiness setup accepts only an existing separately authorized inspection key and cannot create permissions or alter sending gates
- Leases, exact predecessor comparisons and final quote/binding rechecks preserve immutable historical rows and approved commitments; active prepared or queued/submitting/unknown fax and postal work defers replacement, while Resend caps, holds, reservations and unknown outcomes never reset
- Confirmed Resend contradictions block their real consumer: domain/binding affect both, capacity affects acceptance. A price or FX outage preserves the prior commercial rate and independently verified account capacity. First-use email transport has a published EUR1.56 per thousand reference. Required-source failure grants no extension, and no maintenance renews consent, expert delegation, quote TTL, session or independent route authority
- J-1 starts exactly 86400 seconds before the consumed UTC deadline; tenant/binding/revision/deadline incidents are idempotent and stale or unknown evaluations cannot resolve current risk
- Separate freshness observations preserve normal Cron heartbeat meaning; server-derived alertClass 0/1/2/3 and alertFailure 0/1 follow closed projection and cannot be supplied by callers. The established combined native query uses a 300-second Automatic execution range, one-minute average and strict healthy freshness before recovery; missing coverage alarms. The 7 November native separation keeps original application/delivery failures plus collector/refresher technical failures on an independent hourly-reminder monitor, while operational deadlines use an alertClass>=2 monitor with 168-hour reminders. Both retain five-minute lookback, exact existing destination and separate unchanged minute heartbeat. A persistent deadline need not retrigger for another deadline while its aggregate is active; weekly reminders are not disabled notifications or per-incident deduplication. No runtime, business authority or sending-gate change.
- Scanner watchdog warns at 42 hours of actually loaded signatures with existing daily refresh and six-hour checks, preserving shared 48-hour qualification and 72-hour runtime refusal; GitHub and native notification receipt remain independent
- Runtime-first rollout keeps strict legacy Resend qualification before 0070 and records maintenance schema failures without stopping unrelated safe work; no new public REST/MCP tool, product permission, secret provisioning or business submission is added
- Explicit --separate local planner accepts only a fresh exact normalized native snapshot in private files outside Git, binds full configuration and destination digests, refuses unknown SQL/scope/settings and provides no apply command. A complete current inventory must prove exactly one matching freshness monitor for reuse or zero before creation; save and reread enabled independent coverage before changing the original monitor, then verify both saved configurations and actual evaluations. Native configuration, notification receipt and business delivery remain separate evidence.
- Local prevention candidate reuses the bounded collector and existing minute Cron with one shared evaluation clock. Operator authorities/manual policies escalate at exact UTC seven/three/one days and expiry; automatic references escalate at 48/24 hours and expiry instead of warning throughout their normal seven-day lifetime. Current tenant/binding/revision fences reject stale or omitted-page resolution, and real replacement or proved deactivation alone resolves an exact task; existing immutable J-1 incidents and all business expiry gates stay unchanged.
- Dedicated operational task and milestone-notification tables uniquely bind each tenant/task occurrence/stage, deduplicate concurrent and repeated minute observations, supersede obsolete pending stages and retain terminal attempts. Explicit production email activation and an approved fixed operator envelope are required; the default cap is four attempts per UTC day, configurable one through twenty, with a hard account-wide maximum of one new attempt per rolling hour. One committed claim permits one provider attempt only; an interrupted two-minute lease becomes unknown and failed/unknown outcomes never auto-retry. Persisted sent means provider acknowledgement, not recipient delivery; operational notices are separate from customer dispatch, approval, quota and provider authority.
- Existing private same-account ProviderInspection RPC and provider-readiness freshness-prevention CLI return at most 25 closed action groups with truncation, active-task count and six notification-status counts; no tenant/task/source/recipient identifiers, credentials or private URLs. Actions distinguish repair_automatic_renewal, renew_or_retire_authority and review_manual_policy. Partial, stale or failed collection/reconciliation defers pending notices; claim and post-claim reads require active current bindings at the task evaluation time. Missing schema, stale fences and current-task notification failures remain visible technical failures while unrelated Cron work continues; ordinary browser/native/REST/MCP and workshop roles gain no maintenance or activation permission.
- Recipient-facing operational copy lives in a dedicated English/French catalog. PROVIDER_PREVENTION_EMAIL_LOCALE defaults to en, accepts en/fr and fails closed before a claim for invalid configuration; this authorized activation selects fr. Plain-language subjects and body explain the condition, practical impact, action and full Paris-time deadline without CLI commands, SQL, internal stage codes or invented product links. The prevention-v2 envelope binds locale and copy version. Distinct readable native names identify technical problems, an authority/tariff date limit and an absent service check; log-condition values count observations, not customer sends or failed deliveries.

**Contract:** [PROVIDER_FRESHNESS.md](PROVIDER_FRESHNESS.md) · **Implementation:** [apps/api/src/provider-freshness.ts](../apps/api/src/provider-freshness.ts)

**Tests:** [tests/integration/freshness-alerts.test.ts](../tests/integration/freshness-alerts.test.ts), [tests/integration/provider-freshness.test.ts](../tests/integration/provider-freshness.test.ts), [tests/integration/postal-policy-refresh.test.ts](../tests/integration/postal-policy-refresh.test.ts), [tests/integration/resend-policy-refresh.test.ts](../tests/integration/resend-policy-refresh.test.ts), [tests/security/native-alerting-plan.test.mjs](../tests/security/native-alerting-plan.test.mjs), [tests/unit/observability.test.ts](../tests/unit/observability.test.ts), [tests/security/resend-setup.test.mjs](../tests/security/resend-setup.test.mjs), [apps/scanner/tests/maintenance-status.test.mjs](../apps/scanner/tests/maintenance-status.test.mjs), [tests/integration/freshness-prevention.test.ts](../tests/integration/freshness-prevention.test.ts), [tests/integration/provider-prevention-notifications.test.ts](../tests/integration/provider-prevention-notifications.test.ts), [tests/unit/provider-prevention-cron.test.ts](../tests/unit/provider-prevention-cron.test.ts), [tests/security/provider-prevention-inspection.test.mjs](../tests/security/provider-prevention-inspection.test.mjs), [tests/security/provider-prevention-runtime.test.mjs](../tests/security/provider-prevention-runtime.test.mjs)



<a id="administration"></a>
### Workspace administration and reports

**Availability model:** browser-session. 4 November 2026 continuation of the 3 November recovered source candidate. Current local qualification and limits are recorded in the administration contract; hosted CI, production-data and physical-device qualification remain separate.

**Surfaces:** Authenticated browser membership only; OAuth, MCP and native callers are refused. Customer lifecycle callbacks are configured only through current administrator browser sessions; MCP, OAuth integration tokens and native clients cannot manage endpoints or reveal secrets.

- Dedicated Administration application for one workspace, offered to administrators and to supervisors with report permission; the server recomputes permissions from the current membership on every read
- Overview with Belvédère-style figures, daily activity and channel/state breakdowns, limited to the authenticated workspace
- Server-paged activity filtered by channel, state, attention or reference, without recipients, subjects, document titles or message content
- Consumption from the posted charge ledger by service, channel and month, beside the former monthly usage ledger and calendar
- Members, roles, supervisor options, invitations and member activity moved from Correspondence; workspace name, channel controls and diagnostics moved from the personal profile to Settings
- Open access, assistant authorizations and recorded sign-ins of members, without connection countries
- Audit log of actions and resource identifiers, never audit details
- CSV, Excel and PDF exports of the period with exact decimal amounts from integer minor units, formula-safe CSV, a cumulative 10,000-row and 4 MiB text refusal, bounded cells and a global 500-row PDF with explicit omissions and an audit entry per export
- Earlier /app/admin, /app/usage and /app/billing addresses remain aliases, including billing portal returns
- URL periods reject malformed dates safely; custom fields follow presets and history, stale reads cannot overwrite the current workspace, and obsolete export downloads are cancelled
- My documents and Use Guteneo offer Administration from a server-computed per-membership report right in the personal session; selecting it from an already open workspace form applies the new URL destination and eligible membership filter; removal hides it and the API refuses meanwhile
- PDF exports embed the pinned Roboto font only when a drawn string is outside WinAnsi, size columns from content, wrap headers, share the 500-row budget across tables and localize header dates; the Excel summary stores typed numbers, money and date-time
- The public preview renders Administration over its fictional workspace with the server's permission split, validates date and pagination bounds, and groups consumption by confirmation day and month; sign-in history follows the selected range and exports stay disabled
- Browser administrators explicitly resolve an already operationally and financially closed dead-letter incident through a current-session and current-membership fenced transaction; one retained resolution audit/timestamp survives replay, with no dispatch mutation, credit release, queue replay or provider invocation
- Browser administrators manage signed metadata-only customer lifecycle webhooks with current session/CSRF and tenant authority; configuration creates no recipient communication, sending approval or provider callback authority
- Default-off webhook delivery requires encrypted signing secrets and hosted strictly-public HTTPS egress; direct destinations forbid credentials, queries, fragments, custom ports, private addresses and redirects, while one-time secrets stay browser-only
- Prospective dispatch-status triggers atomically append bounded endpoint-revision outbox records; 500 pending items per endpoint expose overflow, pending/history retention is bounded, and an invoked unknown callback is never automatically repeated
- Changing endpoint revision supersedes pending callbacks; rotation pauses delivery, revocation removes signing material, and losing owner-admin membership or production mode permanently pauses the old grant until a fresh explicit browser enablement
- Separate administrator-only /app/administration/operations route for channel controls, uncertain dispatches and failure-queue resolution; Settings retains workspace identity, with no new permission or automatic operations read
- Compact UTC reporting periods, optional activity columns, useful chart thresholds, format-selectable report rows and allowlisted audit descriptions with raw code under Details; timestamp instants retain their explicitly identified display zone

**Contract:** [WORKSPACE_ADMINISTRATION.md](WORKSPACE_ADMINISTRATION.md) · **Implementation:** [apps/api/src/administration.ts](../apps/api/src/administration.ts)

**Tests:** [tests/unit/administration.test.ts](../tests/unit/administration.test.ts), [tests/e2e/account-billing.spec.ts](../tests/e2e/account-billing.spec.ts), [tests/e2e/workspace-roles.spec.ts](../tests/e2e/workspace-roles.spec.ts), [tests/e2e/team-invitations.spec.ts](../tests/e2e/team-invitations.spec.ts), [tests/e2e/usage-history.spec.ts](../tests/e2e/usage-history.spec.ts), [tests/distribution-e2e/personal-account.e2e.ts](../tests/distribution-e2e/personal-account.e2e.ts), [tests/unit/workspace-administration-client.test.ts](../tests/unit/workspace-administration-client.test.ts), [tests/e2e/workspace-administration.spec.ts](../tests/e2e/workspace-administration.spec.ts), [tests/unit/administration-exports.test.ts](../tests/unit/administration-exports.test.ts), [tests/unit/preview-administration.test.ts](../tests/unit/preview-administration.test.ts), [tests/unit/workspace-entry.test.ts](../tests/unit/workspace-entry.test.ts), [tests/unit/personal-auth.test.ts](../tests/unit/personal-auth.test.ts), [tests/integration/dead-letter-resolution.test.ts](../tests/integration/dead-letter-resolution.test.ts), [tests/integration/customer-webhooks.test.ts](../tests/integration/customer-webhooks.test.ts), [tests/integration/lifecycle-http.test.ts](../tests/integration/lifecycle-http.test.ts), [tests/e2e/customer-webhooks.spec.ts](../tests/e2e/customer-webhooks.spec.ts), [tests/unit/administration-presentation.test.ts](../tests/unit/administration-presentation.test.ts)

**Documented REST operations**

- `POST /api/admin/dead-letters/{id}/resolution`
- `GET /api/customer-webhooks`
- `POST /api/customer-webhooks`
- `PATCH /api/customer-webhooks/{id}`
- `POST /api/customer-webhooks/{id}/revoke`
- `POST /api/customer-webhooks/{id}/rotate-secret`
- `GET /api/customer-webhooks/{id}/deliveries`



<a id="experience"></a>
### Gare browser experience

**Availability model:** browser-session. 12 November 2026 implementation continuation; current checks and hosted qualification are recorded in the experience contract. Canonical specialist continuations are explicit, and not every existing page is recreated.

**Surfaces:** Separate browser client using existing REST browser sessions. No additional MCP, native, bearer scope, provider, mandate or human-approval authority.

- Separately built first-party station interface with the original brand, day/night materials, decorative split-flap cells, optional synthesized sound and four lazy-loaded language catalogs
- Station presentation over readable facts: split-flap departure boards with explicit table roles, sixteen-cell status wording backed by the exact product status as text, channel roundels, a ticket franked with the unaltered stamp and cancelled from a recorded provider acceptance, fingerprint bars, a journey line, the UTC station clock and a pausable announcement strip
- Exact configured same-site experience origin calls the canonical API with existing host-only browser cookies; CORS is restricted to API paths and never replaces CSRF, membership, document policy or human approval
- Canonical Auth0 entry and bounded experience return bridge preserve the current sign-in callback, cookie host and internal destination without an arbitrary external redirect
- Authority-keyed protected views discard previous account/workspace data and obsolete requests; denied private reads clear content while theme and language remain non-authoritative presentation preferences
- Dispatch tracking and explicit fax/email preparation use existing APIs; narrowly eligible plain-text email review retains exact price/content, required human attestations and approval/confirmation gates, while specialist postal, secure, document and scheduled review continues through named canonical interfaces
- Workspace PDF library/import/render, personal received-document access and named Studio, contacts, schedules, secure-distribution and administration destinations retain their existing roles and independent personal authority
- Static-only deployment has no business bindings or development authentication; backend origin activation, served artifacts, real Auth0/browser behavior and provider delivery need distinct evidence
- Dedicated desktop/mobile browser fixtures intercept every API request, refuse unexpected writes and qualify route entry, explicit synthetic actions, locale, role, identity replacement and accessibility without claiming a genuine account or delivery

**Contract:** [EXPERIENCE.md](EXPERIENCE.md) · **Implementation:** [apps/experience/src/main.tsx](../apps/experience/src/main.tsx)

**Tests:** [tests/unit/experience-origin.test.ts](../tests/unit/experience-origin.test.ts), [tests/experience-e2e/station.spec.ts](../tests/experience-e2e/station.spec.ts), [tests/experience-e2e/authority.spec.ts](../tests/experience-e2e/authority.spec.ts), [tests/experience-e2e/documents.spec.ts](../tests/experience-e2e/documents.spec.ts), [tests/experience-e2e/traffic.spec.ts](../tests/experience-e2e/traffic.spec.ts), [tests/security/experience-deploy.test.mjs](../tests/security/experience-deploy.test.mjs), [tests/experience-e2e/navigation.spec.ts](../tests/experience-e2e/navigation.spec.ts), [tests/unit/experience-board.test.ts](../tests/unit/experience-board.test.ts), [tests/experience-e2e/signature.spec.ts](../tests/experience-e2e/signature.spec.ts)



<a id="vbs-edition"></a>
### guteneo by victor buck services design edition

**Availability model:** local-candidate. 28 November 2026 local candidate on branch claude/vbs-edition-20261128; not deployed. Victor Buck Services' approval of the co-branding and figures is pending. Local Chromium/WebKit, unit and release checks are recorded in the edition contract.

**Surfaces:** Browser-only fictional preview build. No new REST operation, MCP tool, native surface, bearer scope, provider, mandate or human-approval authority.

- Separately built presentation edition (VITE_EDITION=vbs) of every public page and of Studio, Correspondence, My documents and Administration, for vbs.guteneo.com; routes, authority, prices, channels, approval, REST and MCP are unchanged
- __VBS_EDITION__ build constant and virtual edition stylesheet: the canonical guteneo.com bundle drops every edition component, style, font, logo and string (measured 0.4 KiB gzip first-load difference from main)
- Victor Buck Services palette (navy, pink calls to action, cyan) in light and dark themes through light-dark() tokens, Montserrat headings with a metric-matched fallback, the guteneo portrait and lowercase Garamond wordmark kept
- Official VBS logos copied byte for byte with provenance and served only by the edition build; co-branded header, sidebar and footer endorsement naming VBS a 100% subsidiary of the POST Luxembourg group
- Full-screen homepage splash from phones to 4K with large high-contrast actions, an architect's post office elevation at full width and the VBS credentials strip; B2B/B2C offer and attributed VBS licences, certifications and POST group figures
- Architect sketches on every public page band and application home, a drafting-room and post office scene in place of the city panorama, line-art postmarks and VBS film posters; swallows and the printed stamp are absent from this edition
- 41 dark and light blue duotone glyphs for the workspace navigation and application switcher; graph-paper workspace, title dimension lines, crop marks and wireframe loading states
- Motion after Emil Kowalski's guidance: strong ease-out, sub-300 ms interface transitions, press feedback, pointer-only hover, menus from their trigger, one-time reveals, drawing sketches and public view transitions, with reduced-motion and frequent-action exclusions
- Edition copy in four languages loaded only by the edition bundle and its SSR; the catalog generator refuses any string that redefines ordinary copy
- Own design-preview release profile (dist/vbs, vbs-design-preview), assets-only preview Worker guteneo-vbs on the vbs.guteneo.com custom domain, non-indexable, deployable only from a clean synchronized main after explicit authorization

**Contract:** [VBS_EDITION.md](VBS_EDITION.md) · **Implementation:** [apps/web/edition-plugin.mjs](../apps/web/edition-plugin.mjs)

**Tests:** [tests/unit/vbs-edition.test.ts](../tests/unit/vbs-edition.test.ts), [tests/vbs-e2e/edition.spec.ts](../tests/vbs-e2e/edition.spec.ts), [tests/security/main-only-release.test.mjs](../tests/security/main-only-release.test.mjs), [tests/security/public-pages.test.mjs](../tests/security/public-pages.test.mjs)



## Customer journeys and recovery

### J01 · Discover and sign in

**Actor:** Visitor → verified account owner, with optional workspace membership. **Branch:** Access.

Open the concise public homepage with its approved browser icon in its preselected URL/cookie/browser language, without a session probe or late translation → choose visitor language or the header appearance icon → read How it works, Getting started, Pricing or PDF checks and the complete Support FAQ through canonical shared navigation with initial styles and same-document page changes preserving language, metadata, focus and browser history → open Engineering documentation from the shared Resources footer for English technical guides → use the existing localized closing invitation and first-dispatch link above the home-only panorama → enter canonical Auth0 → register one personal account with V2 appearance → ordinary /app entry without membership opens Services with create/join workspace choice; explicit personal-document entry stays personal → create a workspace or review and accept an administrator invitation → verify current identity, saved account language and rights before useful private content. Return to the valid destination. Explicit logout opens the public home and restores the separate visitor choice. On workshop entry, download only the requested screen code alongside session verification; mount private content only after current authority resolves. As an independent optional design journey, open the isolated public preview → select Studio beside Correspondence → browse three deterministic viewer-only template/data/generation records and read-only details without authenticated backend requests or business writes; DEV-only role/volume controls remain separate.

**Failure/recovery:** Refuse invalid callback state, unknown issuer/subject or expired invitation. Recovery retries are explicit. Invalid/duplicate presentation hints fall back safely and grant no identity; explicit public language cannot be replaced by a conflicting late account read. Legacy storage migration excludes private/recovery URLs. Package download, optional Auth0 branding/domain and actual host sign-in each need separate proof. Public route presentation, a localized status link and the fictional example grant no approval or provider activation; failed detail loading retains complete styled static information. Modified/external/private/download links retain native behavior; unavailable initial JavaScript retains complete static HTML and native links without a blank loading page. Failed workshop code keeps the authenticated shell available and offers explicit page reload, with no automatic replay of writes. Public readiness cannot mount private sign-in before session resolution or create a duplicate hosted handoff. A superseded request cannot expire a newly installed browser session; a current-session 401 still opens normal authentication recovery. Ordinary public Studio disables authoring/import/preview/publication/generation/AI-policy controls and refuses direct writes with 403 PREVIEW_STUDIO_READ_ONLY; a fixture error never falls through to authenticated APIs. Synthetic preview records grant no personal/Belvedere authority and prove no production data access, payment, provider outcome or hosted deployment.

[Detailed contract](ACCOUNT_IDENTITY.md).

### J02 · Administer a team

**Actor:** Browser administrator. **Branch:** Access.

Open members → invite individually or preview CSV → select role and supervisor options → confirm → track invitations → change/revoke rights. Members without management use workshop contacts.

**Failure/recovery:** Protect the last administrator. Rights changes revoke access/pending approvals. Directory errors announce manual recovery without stealing focus or losing profile input.

[Detailed contract](WORKSPACE_ROLES.md).

### J03 · Prepare a fax

**Actor:** Administrator, supervisor or operator; current approver for acceptance. **Branch:** Deliver.

Import/reuse the exact ready PDF → collect E.164 recipient/sender/ceiling → obtain the actual quote → show estimate and separate ceiling → human browser approval or existing expert review → confirm → track delivery and usage settlement separately.

**Failure/recovery:** Use the last applicable world tariff or a commercial fallback. Renew expired customer quotes with their original parameters and obtain approval for the new amount. Reconcile unknown submissions. The restricted reviewer can prepare only.

[Detailed contract](LIVE_FAX_QUOTES.md).

### J04 · Prepare and send postal mail

**Actor:** Preparer → current approver. **Branch:** Deliver.

Read postal setup and current destination restrictions independently from recognized country codes → collect sender/options and the entire printed recipient block, preserving legacy fields where applicable → read country/profile requirements → optionally request a separate address page preserving supplied lines and accepted country aliases → read the final PDF → preflight → separately authorise transfer → obtain the actual analyzed-draft EUR quote → final current-eligibility check and approval/send → track.

**Failure/recovery:** A recognized country or calculator result does not override a current closure or unreadable official source. Preserve printed lines; unsupported glyphs/overflow/route rules require correction through a new immutable document, never silent truncation or address completion. Keep legacy quotes unchanged, apply 0072 before the new runtime, and retain profile/scan/consent/approval gates. A failed/unknown transfer cannot be reset with another key. A prepared provider draft is not a sent letter; ordinary post has no invented proof of receipt. The 1.1.27 worldwide candidate has no production or real-send qualification.

[Detailed contract](POSTAL_STREAMLINED.md).

### J05 · Prepare an email

**Actor:** Preparer → current approver. **Branch:** Deliver.

Collect recipient and ready PDF → default to My documents, with an explicit attachment alternative → optionally supply subject/message/custom HTML with {{document_url}}, otherwise use localized workspace V2 defaults → prepare secure distribution → follow rendering on the same ID → browser review exact email, PDF, policy and quote → attest the email request → approve and confirm → track. Message-only and explicit legacy modes retain ordinary dispatch approval. → recipient may explicitly unsubscribe/report through the footer; track the response separately from delivery and access.

**Failure/recovery:** Never infer recipient consent. Legacy-source refusals offer an explicit creator-private secure copy, including after historical cancellation/failure; preserve form input, select the copy and prepare separately. Copy recovery is browser-only, reuses the same key after an uncertain response and never cancels/recalls earlier deliveries. Protected passwords stay in the sender browser and are shared separately. Provider acceptance/delivery/PDF reading are different facts; unknown outcomes require reconciliation. Later workspace/profile changes do not rewrite frozen content or resend existing mail. Missing/invalid documents do not permit defaults; malformed or wrong-mode button markers require corrected preparation. Account content overflow identifies the field and limit before rendering; generated buttons follow the notification locale even when interface and account language differ. For secure account invitations only, use explicit browser quote recovery from the original eligible unsubmitted share; review the replacement price again. Fresh sign-in preserves the existing safe share path and grants no approval. A legacy password response belongs to its exact reviewed dispatch and route visit; leaving and returning does not adopt an earlier response.

[Detailed contract](PROTECTED_EMAIL.md).

### J06 · Create a reusable template

**Actor:** Preparer with current resource rights. **Branch:** Create.

Open the authorized template library, whose visible-tab revalidation preserves unsubmitted names/files → read authoring guide or a synthetic example → create/private-copy or import DOCX content → edit schema/layout and optionally embed a local PNG/JPEG logo or image on the selected page → save committed native property edits → inspect warnings/exact PDF preview → review optional AI proposal → publish an immutable version → configure independent sharing rights.

**Failure/recovery:** DOCX is content import, not faithful Word layout reproduction. Invalid/unsupported images preserve the template and permit another choice; pending invalid property edits block saving until corrected. expectedRevision fences concurrent edits. AI requires configured consent and current authority before transfer/return; stale proposals do not apply. Known assistant-excluded content stops processing. An accepted cold-route transition temporarily fences the old editor against new input until commit; existing unsaved-work vetoes still run before acceptance. Unsaved browser edits use localized Stay/Discard review; cancellation preserves the draft, and discard resumes only the captured current-authority destination once. Native browser-tab departure retains browser-controlled beforeunload.

[Detailed contract](TEMPLATES_DATA_DISTRIBUTION.md).

### J07 · Turn data into PDFs

**Actor:** Preparer owning the private source. **Branch:** Create.

Choose a published template → import CSV/XLSX/XML/JSON while preserving that choice → verify/profile exact original → define versioned field mapping → wait for the exact selected template payload before browser validation → validate each row/cell → generate distinct PDFs → inspect business name/subject/reference and provenance. In the browser, replace compatible source data without losing the mapping; preserve only verifiable exclusions and explicitly review unmatched rows. Correct one result with its exact historical template version, or explicitly create a new template version; each correction creates a new generation and leaves prior PDF bytes/hashes and prepared manifests intact. Returning to the data or generation library revalidates its current authorized list without submitting input, clearing a selected file or starting another generation.

**Failure/recovery:** Resume the same original after transient analysis failure. Keep browser validation unavailable while the selected template payload is loading or failed; selecting an identifier grants no readiness or new authority. Resolve mapping/type/join issues explicitly. Generation completion does not establish PDF readiness; follow the bounded security-analysis refresh and review retryable or blocked results explicitly. AI is optional and separately consented; generation creates no dispatch or credit reservation. An accepted cold-route transition temporarily fences the old editor against new input until commit; existing unsaved-work vetoes still run before acceptance. Private correction input is browser-owner-only under current membership; template sharing and dispatch review do not expose it. Query changes and Back/Forward cannot reuse another record’s unsaved data; leaving an unsaved correction requires explicit review. Final dataset/mapping writes recheck current membership or OAuth authority after analysis. AI adoption preserves a successful mapping receipt after draft failure and retries only the unfinished draft. Leaving and returning to the same view invalidates prior chained writes. Retrying failed records atomically requeues them and promotes the job under the same current authority. If distribution freezes first, generation stays frozen. After an older interrupted retry, explicitly resume the same already-queued records under current authority; retain exact artifacts and never bypass an existing frozen plan. Localized dirty-navigation decisions do not approve spending, replace an independent workspace veto or permit stale preparation to continue.

[Detailed contract](TEMPLATES_DATA_DISTRIBUTION.md).

### J08 · Distribute a PDF batch

**Actor:** Preparer → current approver. **Branch:** Deliver.

Select generated PDFs by their business labels in Studio → open Correspondence /app/distribution/new with generation and selected record IDs → revalidate every selected ready result in bounded 50-record pages → explicitly choose each document for each new destination, starting with zero documents even for one selected PDF → inspect exact associations and full-generation freeze consequence → prepare the immutable manifest at /app/distribution/:id → resume remaining entries → complete linked postal preflight where needed → review/approve each exact dispatch. Back/Forward/reload preserve the selected IDs, unsaved changes can veto departure, and navigation alone creates no plan or dispatch.

**Failure/recovery:** An unavailable or inaccessible selected record blocks preparation rather than dropping part of the selection. A response from an obsolete visit cannot navigate after departure or a workspace/account change, including a return to the same URL. A frozen batch cannot retry even excluded failed records; create a new generation batch when needed. Multiple channels require explicitMultichannel. No manifest operation implies consent, transfer or sending. Concurrent generation retry and distribution freeze have one durable winner; a frozen manifest cannot coexist with reopened generation.

[Detailed contract](TEMPLATES_DATA_DISTRIBUTION.md).

### J09 · Supervise or observe work

**Actor:** Authorised supervisor or observer. **Branch:** Operate.

Read accessible documents/dispatches → inspect tracking → use aggregate reports only with the independent reporting right → review attention items before further action.

**Failure/recovery:** Preparation, approval and reporting are independent permissions. Observers stay read-only. Private originals/generated PDFs retain owner/context checks, regardless of workshop read access.

[Detailed contract](WORKSPACE_ROLES.md).

### J10 · Work with an assistant

**Actor:** Existing Guteneo member and a host-supported OAuth client. **Branch:** Interfaces.

Choose the host-specific guide → for ChatGPT download/import the plugin ZIP or choose manual MCP with the supplied public client ID and empty secret when unavailable → compare package version/hash and actual tool titles/schemas/descriptions → consent to OAuth and discover supported MCP capabilities → select a workflow through the host, verify its files if served over MCP, or use the packaged skills and prompts → verify read-only account capabilities/current mandate → use only available file transport/tools → prepare → review through browser or pre-existing bounded delegation → track.

**Failure/recovery:** Archive download/import, directory metadata or a portal scan creates no connection proof, extra role, scope or mandate. Directory publication and every-tool test attestation need separate evidence. Missing host upload support uses the manual guide; OAuth failures require the actual registered client/callback and exact issuer response; update stale imports and preserve reviewer identity, never use a shared token or advertise unavailable DCR. Announce excluded-content rules before collection and stop known excluded content. Respect host confirmations and no automatic unknown-outcome retries.

[Detailed contract](LLM_SETUP.md).

### J11 · Use iPhone or iPad

**Actor:** Authenticated native reader with current preparation permission when composing. **Branch:** Interfaces.

Start canonical system authentication → read the dedicated mobile session → import/inspect/search PDFs → save a bounded device-local fax/email draft in its exact account/workspace → explicitly resume after relaunch or discard → prepare with one captured draft/key and disabled authoring while pending → open authenticated browser for final review → read tracking.

**Failure/recovery:** Native sessions cannot approve or send. Account erasure processing, physical-device sign-in, signing, TestFlight and App Store distribution require separate qualification. A second queued tap cannot begin another preparation. Failed or interrupted responses retain the same key until an intentional edit; success retains its server-issued reference in that composer. A late response after sign-out cannot populate the dispatch list. Native preparation never grants human send approval. Local draft retention is seven days, at most five identities and 768 KiB; unavailable Keychain, capacity and revision conflicts are visible. Unknown preparation preserves its original key/reference and recovery does not automatically resend. Device-only storage is not account synchronization or a new API authority.

[Detailed contract](IOS_API.md).

### J12 · Manage credits

**Actor:** Browser administrator. **Branch:** Operate.

Read welcome/available/reserved/consumed balances → inspect the annual UTC consumption grid and selected-day totals → open the latest recorded usage month or select current/previous UTC month → inspect usage/billing → reserve the exact approved ceiling atomically with acceptance/outbox → settle using qualified provider evidence.

**Failure/recovery:** Welcome credit is one-time, not monthly. Top-up is not commercially qualified. Unknown outcomes retain reserves; fax delivery alone does not settle verified usage. An empty current month does not mean lost history; failed period reads offer retry without replacing ledger or balance. A portal/customer response from an abandoned view cannot redirect or publish feedback into a later visit; retry retains the original portal operation key while the view is mounted.

[Detailed contract](WELCOME_CREDIT.md).

### J13 · Purchase a PDF verification

**Actor:** Current browser administrator for a purchase. Current PDF reader or scoped assistant for a stored report.. **Branch:** Operate.

Read current capability and price from the single offer action; empty history adds no duplicate selection action → select the ready immutable PDF and PDF/UA or PDF/A profile → explicitly accept this exact purchase → reserve available account credit atomically → run the private engine → settle once for a complete valid report → inspect report/history/JSON and complete human review. For an assistant follow-up with the original document, profile and request key, retrieve the stored result with get_pdf_validation_by_key.

**Failure/recovery:** Require current PDF authority, browser administrator purchase consent, available credit and scanner/private validator. Engine failure creates no settled charge; a valid failing-conformance report is billable. Recover uncertain responses with the same key. A new check needs a new purchase. Existing reports retain their document access policy without monthly subscription. An unknown key directs the assistant to the browser. Conflicting inputs produce an error.

[Detailed contract](PDF_ACCESSIBILITY.md).

### J14 · Receive a protected PDF

**Actor:** External recipient. **Branch:** Deliver.

Open the private /share link through the protected handler → read the localized page and enter the separately supplied password → download the unchanged PDF while access remains valid; no recipient account required.

**Failure/recovery:** Expiry, revocation, invalid credentials or unavailable storage refuse access. Never reveal passwords through assistant tools/chat or infer PDF reading from email delivery. A generic site 404 requires route/hosting diagnosis; do not create a replacement send or bypass access checks.

[Detailed contract](PROTECTED_DOCUMENTS.md).

### J15 · Release a change

**Actor:** Developer and explicitly authorised release operator. **Branch:** Operations.

Update feature tree/developer contracts/source/tests and version-matched human release notes together → regenerate and check atlas → run exact-source checks and retain portable test evidence → review and obtain explicit merge/release authority → qualify merged main → create an immutable matching version tag → publish from clean synchronized main with fresh remote checks → verify canonical served manifest/assets and record the production receipt. The separate operator-dispatched application workflow additionally qualifies the supplied successful complete CI run/attempt, requires separately authorized existing application/D1 credentials, verifies the exact schema/ledger, and applies only missing reviewed index migrations 0081/0082 before the unchanged publisher. The distinct local operator path uses an existing encrypted Wrangler OAuth profile, preserves the existing GitHub configuration with GH_CONFIG_DIR when XDG_CONFIG_HOME is isolated, and obtains separate fresh bounded source/CI and active-publisher proofs before the same reviewed migration/publication gates. Each reviewed atomic SQL/ledger batch remains one explicit --command=<SQL> value, including any initial comments. Publish readable GitHub Release notes with linked evidence and explicit activation limits; qualify authenticated/runtime behavior separately.

**Failure/recovery:** Dirty source, drift, failing checks, missing configuration/scan or absent authority blocks release. Manual reruns must select the latest same-run evidence deterministically without deleting failed attempts, falling back to older passing reports or bypassing complete-result verification. Private-engine graceful-stop or idle failures keep customer activation closed; explicit force-stop recovery is not qualification. Unexpected redirects or changed/missing advertised bytes fail served verification; correct the source and repeat the reviewed release sequence without weakening verification. CI, local fixtures, production HTTP and real provider/client proof remain distinct. An absent, moved or mismatched remote tag or missing/mismatched human notes stops application publication before build or deployment. Existing tags must never be moved; release a new reviewed version for a new commit. Reused CI reports identify the original tested commit and identical source tree. A source tag or historical release record alone never proves a production rollout. The manual path refuses missing credentials without creating or widening access or accepting operator-supplied replacement proof. Schema-first workflow publication requires its own successful same-workflow commit/version-bound receipt; the local operator instead retains private same-process source-bound evidence and never supplies a replacement workflow receipt. Both require enabled constraints, exact ledger/schema, global quick check and zero foreign-key violations. A missing GitHub configuration, failed authority check or deadline exhaustion in either independent read phase stops before the next mutation. A bookmark and in-flight marker precede each atomic index/ledger batch. A local CLI parsing failure is not a successful migration: inspect the actual ledger/schema before a qualified new attempt, without dropping comments or rewriting SQL. Unknown migration/publication outcomes never auto-retry or roll back; inspect the actual ledger and served release before another explicit dispatch. Explicit browser reload regressions await the replacement document before reading its time origin, while retaining all recovery and no-write assertions. Local guard tests do not qualify hosted credentials, CI, schema execution or deployment.

[Detailed contract](MAIN_RELEASE.md).

### J16 · Verify identity and find a responsible contact

**Actor:** Browser member in the current workshop. **Branch:** Access.

Read visible name/login email (in V2, open the account menu) → open account profile for role → inspect effective permissions and workshop responsible contacts → edit own name/language or explicitly switch account.

**Failure/recovery:** Provider login email is read-only identity data. Missing address/contact errors stay explicit. Reconcile identity after tab focus and ignore cancelled stale reads without interrupting editing.

[Detailed contract](ACCOUNT_IDENTITY.md).

### J17 · Inspect the platform in Belvédère

**Actor:** Explicitly authorised browser Watchkeeper with verified identity. **Branch:** Operations.

Open Belvedere from the application switcher only when the server projects capability, or use canonical /belvedere (absent to visitors without a session) / the protected compatibility entry → reuse a valid canonical browser session or follow normal identity recovery after expiry → repeat current signed platform guard on every read → inspect seven read-only views and interactive globe; dedicated host remains isolated.

**Failure/recovery:** Workshop administrator/OAuth/assistant roles grant no platform authority. Unknown costs/profit stay unavailable. Preview fixtures and hosted observations are separate.

[Detailed contract](BELVEDERE.md).

### J18 · Inspect production without sending

**Actor:** Local operator using public anonymous reads. **Branch:** Operations.

Run the bounded local monitor → read canonical health/releases/pages/private refusals and retired-origin closure → inspect timestamped hashes and partial per-feature proof → stop when finished.

**Failure/recovery:** At 120 seconds evidence becomes stale. Public success does not qualify authenticated workflows, scanner/provider delivery or a permanent monitoring service.

[Detailed contract](PRODUCTION_REVIEW_2026_10_09.md).

### J19 · Dry-run an existing dispatch

**Actor:** Current dispatch reader; OAuth assistant with dispatches:read. **Branch:** Deliver.

Select an existing accessible dispatch → call read-only dry run → inspect state/attempt/quote/document/recipient gates → follow explicit partial or blocked guidance.

**Failure/recovery:** Create/renew/consume no quote, reserve no quota/credit, enqueue nothing and contact no provider. Expiry stays expired. Successful validation grants no sending authority.

[Detailed contract](PRODUCTION_DRY_RUN.md).

### J20 · Read public availability and history

**Actor:** Anonymous browser reader or public-information consumer, with no workshop or platform authority. **Branch:** Operations.

Open public status from its URL or common footer with the same approved product browser icon → read current summary, observation time and three public-access groups → choose 7/30/365 days → select a day/month or expand all daily records → distinguish received success, partial coverage and unknown/precollection periods → refresh existing evidence or use a canonical localized footer destination. Language/theme controls retain the selected history and create no business operation.

**Failure/recovery:** Missing, invalid, unreadable, contradictory, implausibly future or stale evidence makes current availability unknown; an earlier successful observation never stays green as a current result. An actual fresh failed check identifies its group. A history error supplies no percentage. Public reads trigger no collection, test, approval or transmission; local simulation and configuration never prove business delivery.

[Detailed contract](STATUS_SERVICE.md).

### J21 · Open the single V2 application layout

**Actor:** Authenticated browser member with any stored layout value. **Branch:** Operate.

Enter personal documents or the workshop, including through an old appearance=classic or atelier link → render the V2 shell whatever the stored preference → open account customization with language and color controls only → save language through the existing context-specific profile endpoint, which omits the layout field → reload, switch identity or enter the other application context → reconcile language without workshop bootstrap in personal documents.

**Failure/recovery:** A stored classic value or an old link never restores the retired layout and is never rewritten; business authority remains identical. Immediate system/light/dark browser appearance is a separate preference and never claims an account profile save.

[Detailed contract](DASHBOARD_V2.md).

### J22 · Qualify reviewer OAuth refresh

**Actor:** Explicitly authorised Auth0 platform operator; account owner for real OAuth consent. **Branch:** Operations.

Inspect exact existing client/API/Actions with GET → review redacted state/change fingerprint → under explicit authority apply ordered missing steps → qualify exact renewal state → separately observe real consent/refresh/revocation.

**Failure/recovery:** Stop on drift, unknown Action/client or uncertain write. Never provision duplicate clients or auto-complete partial state. prepare_only restrictions, sends and expert mandates remain unchanged.

[Detailed contract](LLM_SETUP.md).

### J23 · Maintain private scanner signatures

**Actor:** Authorised operator and explicitly scoped dedicated GitHub Actions credential. **Branch:** Operations.

Inspect exact hosted qualification/private health/signature freshness/token expiry → rebuild/release from reviewed clean source under explicit authority → verify the loaded definitions and watchdog evidence.

**Failure/recovery:** Stop on main/protected-source/CI/inventory drift. A successful build is not fresh loaded scanner proof. No customer scans/sends; independent monitoring must cover GitHub failure.

[Detailed contract](SCANNER_CI.md).

### J24 · Use the Guteneo Auth0 browser and MCP domains

**Actor:** Authorised platform operator for reviewed domain/trust/discovery configuration; person for browser sign-in or host OAuth consent. **Branch:** Access.

Qualify the exact same-tenant alias and signing keys → deploy reviewed code and explicit MCP trust/discovery settings → host reads exact issuer metadata and completes its own consent/PKCE exchange → validate signed issuer/audience/subject → use the same canonical identity/workshop/connection. Roll discovery back independently while retaining established token trust.

**Failure/recovery:** Unknown domain/configuration/issuer, bad signature/audience/time/nonce or differing browser subjects fail closed. Never link identities by email or select JWKS from token claims. Existing canonical clients remain valid. Removing custom trust deliberately rejects custom tokens and is distinct from discovery rollback; no new scope, client, grant, approval or mandate is created.

[Detailed contract](AUTH0_CUSTOM_DOMAIN.md).

### J25 · Recover from a public HTTP error

**Actor:** Browser visitor with no additional workshop authority. **Branch:** Interfaces.

Request an eligible public HTML document → retain real error status → show localized message/accessible artwork in system or the bounded host-only theme choice → use canonical shared footer or an explicit home/help/assistant/developer/status recovery link.

**Failure/recovery:** Private/API/auth/MCP, JSON/PDF/binary/event-stream, explicit downloads and range protocols retain their contracts. Missing media/translation remains closed; reflect no private URI/query/body and never invent success. An appearance cookie contains only an allowlisted nonsecret enum and grants no document/session access.

[Detailed contract](PUBLIC_HTTP_ERRORS.md).

### J26 · Receive a sensitive document with one Guteneo account

**Actor:** Personal recipient with matching verified address and current-policy session; workspace approver only for independent policies. **Branch:** Active individual invitation, personal principal and current document policy; association confirmed before content.

Open the invitation → capture/remove its fragment token before any HTTP login URL → same-tab ten-minute handoff → Auth0 sign-in/registration and secret-free return → open the document with verified account/address and a recent session → atomically bind the stable account for verified_email, or await workspace confirmation only for independent/historical policies → read authorized pages/text and find the share in My documents. Receipt creates no workspace, purchase or marketing consent. Personal section navigation retains the authenticated shell; a new invitation is captured and removed before its route renders, and every data delivery still checks current authority.

**Failure/recovery:** Wrong account, expired token, revoked access or insufficient policy evidence exposes no sensitive title/original. Explicitly switch account or reopen the link; if storage is blocked, sign in then reopen without a secret returnTo. A 401 offers explicit recovery without loops. No physical identity or complete reading is promised. A changed association candidate requires fresh attestation. Personal-list 401/403 clears metadata/cursors and ignores late obsolete responses. Verified-account recovery uses ordinary one-hour Auth0 SSO; missing signed auth_time in a legacy cookie is not backfilled. Strong/default recovery retains its existing forced freshness. Recovery grants no approval or additional recipient rights.

[Detailed contract](SECURE_DISTRIBUTION_JOURNEYS.md).

### J27 · Prepare and activate sensitive distribution

**Actor:** Authorized preparer → browser approver under the active document policy → authorized confirmer. **Branch:** Web/REST/MCP/packages prepare and follow; sensitive approval and quote renewal are browser-only.

Open Secure distribution after Documents, keeping Overview/Assistants first and the active entry coherent → select an accessible ready PDF up to 100 pages/10 MiB → one recipient → 7/30/90/365 days → optional original export/personal copy → optional subject/message/custom HTML or localized workspace V2 defaults, plus approved binding policy → idempotent preparation → follow preparing under the same ID → review final pages/text, recipient, rights, message and tax-exclusive total including transport → separately attest the email request → one priced browser Send action records approval then activation with the existing verified session; MCP reads active state and tracks without another confirmation → inspect paginated provenance/actor audit with ninety-day detailed access and separate immutable receipts. Revocation blocks future access without refund. Explicit source pagination reaches older PDFs; permitted personal copies remain exportable even when the shared original is not. Provider submission retains only transport in its reservation after committing retention fees; signed outcomes update invitation tracking separately from shared access.

**Failure/recovery:** Unqualified source, integrity, scan, rendering, authority, price, credit or configuration closes the flow. Revoke unexpired legacy draft/active hosting first. A prior postal derivation, legacy send, postal preflight or provider draft requires a dedicated source even after cancellation/failure. Sensitive reference permanently excludes ordinary email/fax/postal attachments, legacy transforms, cropping, analysis and password reads; only the dedicated sourceless invitation remains eligible. Bidirectional service/SQL guards close concurrent legacy writes and provider-transfer races. No original/legacy-link fallback. An expired or changed invitation quote offers explicit browser renewal only for an eligible unsubmitted original; preserve stored inputs and ceiling, resume the same deterministic replacement after failure, then review and approve again. Accepted/attempted work never renews. Expert mandates and assistant-asserted consent cannot approve. Unknown outcomes reread the same ID without new orders or blind provider retry. Localized Sign in again voluntarily opens the existing hosted login: DOCUMENT_AUTHENTICATION_REQUIRED uses ordinary bounded SSO, while strong, explicit freshness and browser-approval refusals retain fresh=1. Recovery preserves the valid existing share path and locale while stripping query/secondary fragments, with no private form storage, automatic write replay or weaker session checks. Recipient invitation secrets stay outside returnTo. Dated Resend qualification/local email flags establish no installed global D1 quotas, webhook/secret or delivery. Secure preparation failures emit a fixed operational signal once; delivery failures and unknown results require inspecting the existing invitation dispatch, without resending or refunding committed hosting. Expired/revoked sessions require ordinary login; verified_account has no separate 15/5-minute authentication gate, while strong retains its existing windows. After a failed browser final action, explicitly check the same status before same-key recovery; status refresh sends nothing.

[Detailed contract](SECURE_DISTRIBUTION_JOURNEYS.md).

### J28 · Keep, export and delete a personal copy

**Actor:** Recipient owner with a recent policy-compliant session, independent of the original workspace. **Branch:** Independent copy funded at share activation and acquired only after durable deposit activation.

In an active share allowing deposit, read independent retention/export terms → explicitly Keep a copy → follow the same bounded persistent operation → wait for active copy → open Saved copies → export with five-minute authentication freshness → view personal history or explicitly confirm deletion. The same account also opens Guteneo services. Find entries with cancelable debounced search and native row links; open the optional reader history panel without changing access authority.

**Failure/recovery:** Revocation before acquisition prevents acquisition; later revocation cannot delete the copy. After timeout/tab closure, resume the same operation without a second copy/charge. No success before activation. Personal deletion removes neither workspace source nor exported files; later private reads are not reported to the workspace. Deletion/expiry prevents redeposit through the same invitation, including direct calls, without fake preparation, recreation or debit. Session loss pauses unfinished paid copy progress and releases its lease; recover under the same eligible account. Source revocation or expiry before acquisition aborts it.

[Detailed contract](SECURE_DISTRIBUTION_JOURNEYS.md).

### J29 · Move from received documents to services with the same account

**Actor:** Guteneo account owner with zero or more memberships. **Branch:** Personal-to-workspace navigation, without another registration or separate sender account.

Start in My documents → choose Studio or Correspondence in the application switcher, or open Use Guteneo when no workspace exists → choose Prepare a dispatch or New share → select a current membership or request the initial workspace → idempotent creation, initial administrator and closed channels → reload the chosen destination and reread server session/workspace/rights/CSRF → continue normal preparation using the same name/language/identity. Local browser regression creates an administrator workspace then selects another as operator, with real screen/profile changes in both contexts.

**Failure/recovery:** Receipt never permits entry into the sender’s workspace; an organizationId without membership is denied. Creation/selection failure stays visible in the personal area without false navigation. Success retains no previous workspace session/authority. Registration implies no purchase, subscription, confidential-content targeting or marketing email; promised document access remains independent of conversion. An obsolete workspace bootstrap cannot overwrite a personal route, and returning to service use reads fresh workspace authority.

[Detailed contract](SECURE_DISTRIBUTION_JOURNEYS.md).

### J30 · Read version-bound browser reports through the public report API

**Actor:** Anonymous reader; authorized GitHub runner only for report ingestion, without membership. **Branch:** Separate browser monitor → public report API → version and freshness.

Scheduled/manual main workflow → twenty-eight fixed public checks with Node identity/no-transform requests, canonical HTML origin no-transform responses and strict received-size/SHA comparison, without business login/sending → sanitized report with body-bound OIDC → technical consumer reads GET /api/e2e-status for execution date, tested/observed commits, checks and history. The customer status page no longer fetches or presents these reports. Fourteen Cron checks remain independent; authenticated coverage still requires dedicated identities and a qualified connected journey under the active document policy.

**Failure/recovery:** Absent, stale, incomplete, invalid or version-mismatched reports remain neutral with explicit limits. An observed discrepancy stays in that report. Public reads launch no test. Incorrect OIDC identity, body hash or GitHub context denies ingestion. Local checks establish no paid operation, business authentication, communication, publication or delivery. Failure diagnostics are bounded to HTTP/OIDC/ingestion stages and allowed codes outside the signed body. No silent retry replaces a failed observation; an artifact written before ingestion does not prove the report was stored. HTML transformation remains a complete verification failure; a client request cannot replace the origin response rule. Direct-job workflow claim pairs must match the canonical main workflow and expected commit, or both be absent for legacy tokens. Local diagnostics after an actual ingestion rejection cannot turn it into success. Application HTML preservation and status-service claim verification require separate publication and hosted proof.

[Detailed contract](STATUS_SERVICE.md).

### J31 · Understand and change a feature

**Actor:** Reader → contributor. **Branch:** Engineering.

Open the engineering site → find a feature in the generated tree → read its architecture, state-machine and workflow guides → identify events, guards, atomic effects and safe recovery → reproduce the behavior locally → update the authoritative feature source and developer guide together → run documentation and relevant behavior checks.

**Failure/recovery:** Stale generated pages and broken internal links fail validation. Restricted runbooks and dated private evidence remain in the repository. Publication needs explicit authorization and separate hosted verification.

[Detailed contract](ENGINEERING_SITE.md).

### J32 · Choose browser appearance

**Actor:** Anonymous or signed-in browser reader; no role or additional authority required. **Branch:** Interfaces.

Start with the operating-system palette unless a valid local choice exists → use the shared public/personal header or Belvédère page-action localized light/dark action icon at any viewport, or its labelled form in the V2 workshop account menu, with public activation available before React, or a three-way account setting where that surface exposes one → apply the resolved palette in place → retain the local origin preference when storage is available → follow system or same-origin storage changes. Main-site standalone HTML uses only the host-only enum cookie; status and engineering retain independent origin state. Native public pictures select matching dark art; header/app white paper stays inside each actual inner blue frame with transparent exterior/perforations. Public/workshop assistant marks have no added white backing; monochrome marks invert in explicit/system dark mode while colored sources stay unchanged. Document/PDF/email surfaces keep original content appearance.

**Failure/recovery:** Blocked persistence still permits an in-page choice. Invalid or duplicate cookies fall back to system without interpolation or account lookup. Script-free CSS follows system; language, identity, drafts, approval and provider gates remain independent. Local browser-engine evidence establishes no physical-device Safari or deployed-host pass.

[Detailed contract](THEMES.md).

### J33 · Open personal documents without an unrelated workspace wait

**Actor:** Authenticated personal account owner, with or without a workspace. **Branch:** Access.

Open My documents directly or through the application switcher → request personal route code and one visit-scoped personal session in parallel → discard hidden/obsolete prefetches → read the authorized list without workspace bootstrap → open shared account utilities without extra reads. Revalidate on focus/account change and discard prior identity/documents; a new workspace visit rechecks workspace authority.

**Failure/recovery:** Personal policy and recipient bindings are never skipped. Cancelled or late workspace/account results cannot restore earlier identity, language or documents; expired sessions use established recovery. The five-context synthetic timing comparison is bounded local instrumentation, not production latency, real-client access or provider delivery proof.

[Detailed contract](FRONTEND_PERFORMANCE.md).

### J34 · Upload a private original through a connected assistant

**Actor:** Current OAuth writer (administrator, supervisor or operator) with documents:write and explicit original-file handling authorization; actual host byte-transfer capability required. **Branch:** Documents.

Qualify actual host access to the selected original and its native, permitted binary or bounded inline transport → compute actual original filename, byte count and SHA-256 with code → preserve an available native file envelope, otherwise reserve through begin_document_upload and make one permitted fixed binary PUT, or use one import_inline_pdf invocation with canonical original base64 up to 64 KiB when runtime egress is unavailable → read get_document_upload on the same upload ID under current OAuth authority → inspect the same creator-private document after ordinary scanner/quarantine processing. If a lost inline response contains no ID, recover the strict same key/metadata through begin_document_upload before status; never automatically repeat the encoded import. Later preparation, approval and sending follow separate journeys.

**Failure/recovery:** Reject invalid/noncanonical base64, inline overflow, original size/hash mismatch, unknown/used/expired capability, binary cookies/Authorization/Origin/query/encoding, changed issuer trust/client/connection/revision/membership, overflow and timeout. Validate inline bytes before creating a reservation; the existing 2 MiB MCP request limit is unchanged and does not imply a 10 MiB inline route. Never publish, split inline calls, truncate or reconstruct a private PDF; J37 owns the distinct App-only staging protocol. Recovery retains the same key/upload/document and never blindly retries an unknown outcome or logs original bytes/capabilities. No sending, purchase or human/delegated approval is created. Web/Desktop/Code evidence does not qualify Claude on iPhone.

[Detailed contract](PRIVATE_DOCUMENT_UPLOAD.md).

### J35 · Decline or report document email

**Actor:** Holder of the recipient preference capability; sender reads only their authorized delivery status. **Branch:** Recipient-only browser action; scoped REST/MCP readback, no assistant preference tool.

Open the email footer preference link → capture and remove fragment token without sign-in or API reads → explicitly unsubscribe or report → same-origin bounded POST → atomic originating-workspace suppression and lifecycle receipt → show Unsubscribed or Email reported separately from delivery and existing document rights.

**Failure/recovery:** Invalid/draft/cancelled capabilities reveal no address or title. GET/scanners do not write. Reopen or retry the same link after failure. Other workspaces and already received documents remain unaffected; reports cannot be downgraded and unknown provider outcomes never auto-retry. A cancellation between capability lookup and commit fails the transaction-time eligibility fences without a preference write; satisfied replays preserve the update timestamp.

[Detailed contract](EMAIL_RECIPIENT_FEEDBACK.md).

### J36 · Check an assistant host's MCP Apps capabilities

**Actor:** Authorized operator for temporary diagnostic activation; owner of that exact existing OAuth connection, with current membership and documents:read, for the host interaction. **Branch:** Interfaces.

Review the diagnostic source/package and explicit target/window → operator selects one current connection and authorization revision for at most one hour → person opens open_mcp_ui_probe in the actual host → inspect finite local render/secure-context/picker-API states → request the fixed acknowledgement through check_mcp_ui_probe_bridge → optionally request the native chooser from a user gesture and cancel without selecting a file → retain the actual visible result separately → remove activation or let the window expire.

**Failure/recovery:** Absent, malformed, early, expired or mismatched activation makes tools and the resource unavailable; current OAuth, scope, membership and connection revision remain mandatory, including for a cached URI. The probe sends no host context, file metadata or file bytes and creates no document, import/upload grant, quote, approval, charge, outbox or provider operation. Existing authentication/rate/activity accounting remains. Unsupported rendering/bridge/picker is an explicit diagnostic limit, not permission to widen access or relax network/Origin policy. The dated Desktop widget/empty-bridge/native-chooser-cancellation observation proves no selected original, existing-attachment access, larger-file transfer, web or physical-iPhone pass.

[Detailed contract](MCP_UI_CAPABILITY_PROBE.md).

### J37 · Import a selected local original through an MCP App

**Actor:** Person using a compatible host and their eligible OAuth connection; current administrator, supervisor or operator with documents:write and explicit original-file permission; distinct authorized operator controls bounded qualification or reviewed general activation. **Branch:** Documents; gated MCP App only, existing web/native/REST upload contracts unchanged.

Review source/package and actual host checkpoint → apply migration 0063 before code publication even with the App flag off → activate an exact connection/revision window of at most one hour for qualification, or a separately explicit general rollout after reviewed actual qualification and authorized delivery → open open_mcp_document_upload with empty input → person chooses one allowed local PDF from device Files, reviews content exclusions and explicitly clicks Import → App computes actual size/SHA over the same bounded buffer → begin_mcp_document_upload freezes metadata/authority/layout → serialized append_mcp_document_upload calls stage verified fixed parts through the official App bridge → finish_mcp_document_upload verifies the assembled original once and enters the shared private scanner/quarantine pipeline → retain the same creator-private document and publish only its ID/status/size/SHA through text/structured SDK context; only an explicit Use in conversation UI gesture can also post that same minimal JSON receipt through the official App message bridge → verify the actual model receives the registered ID, rather than inferring handoff from the widget receipt → follow existing same-document analysis; prepare only when ready, requested and the exact ID is available. Remove temporary qualification activation afterwards. This is a new local selection, not automatic handoff of a conversation attachment.

**Failure/recovery:** Absent/invalid activation, mismatched/expired qualification, observer role, missing scope, changed connection/revision/issuer/membership, token/session expiry, quota/debt/call limits, noncanonical or conflicting parts and full-size/hash/PDF mismatch fail closed. General mode retains current production OAuth/writer guards; without MCP Apps explain the unsupported flow and retain ordinary tools. Bounds remain 256 KiB/part, 40 parts/10 MiB, 64 App calls, five minutes/original token expiry, one active session per user within the current workspace, 20 pending/200 MiB organization debt and 200 daily reservations. APP_PART_NOT_ACCEPTED is a settled pre-put refusal. APP_PART_UNCONFIRMED allows only manual same-ID status with volatile buffer retained inside fixed expiry/budget/current authority; only positive immutable-object length/hash evidence can enable explicit Resume. Missing objects never authorize replay. Final pipeline uncertainty is status-only and clears bytes; no new key, transport switch or reimport. The App-specific recovery has tool:null rather than instructing model/binary calls. Cancel/expiry/revocation fence writers; bounded cron also reclaims expired global App-finalizer capacity without deleting an original, while staging waits for original expiry plus 90 seconds and unresolved puts retain debt/tombstones. No direct browser fetch, egress/Origin/CSP exception, public PDF, bytes/base64/token in model context/storage/logs, paid check, approval, send or mandate. Release 1.1.6 has bounded actual Claude Desktop selected-original 299,807-byte/10 MiB storage/readiness and manual same-ID receipt recovery without resend, plus zero associated business effects for those two originals. The model then had neither new ID and made zero get_document calls: registered-ID handoff failed and general activation stays pending. The 1.1.8 source fixes preserve accepted receipts after late bridge errors and add text-plus-structured context plus a user-gesture-only minimal-receipt message with local fixtures; import sends no automatic chat message, repeated pending/acknowledged/refused/uncertain attempts are deduplicated for the same ID/status and message failure retains the document; the actual retest remains required, and neither fix proves the earlier deadline cause. Web/iPhone/other hosts, automatic attachment handoff, full retention/confirmation and runtime headroom remain separately unqualified.

[Detailed contract](PRIVATE_DOCUMENT_UPLOAD.md).

### J38 · Prepare an isolated cloud development checkout

**Actor:** Developer or repository-authorized coding agent with separately configured environment credentials. **Branch:** Operations → development tooling; independent of product assistant authority.

Read repository instructions and the cloud-development contract → verify the supported Node.js runtime → run the credential-filtered local bootstrap → inspect offline configuration → explicitly request only required bounded provider GET diagnostics → continue source changes, local simulation and relevant tests → record exact source, environment and qualification gaps.

**Failure/recovery:** Reject unsupported runtimes, invalid inputs, masked dashboard values and unapproved diagnostic destinations. Missing or refused credentials block only their provider operation. Preserve managed proxy/CA settings, never copy secrets or desktop sessions, never infer sending/production authority from a GET, and do not replay mutations.

[Detailed contract](CODEX_CLOUD.md).

### J39 · Validate a PR and qualify its identical main promotion

**Actor:** Repository-authorized contributor and read-only GitHub CI; publication requires separate explicit operator authorization. **Branch:** Operations → CI qualification and publication; no product-role authority.

Run the complete PR pipeline → independently account for all current test identities → record source, policy, runtime and immutable proof data → merge after review → qualify exact main/base/head/tree and fresh complete proof or run full → execute fresh dependency/advisory checks → independently recheck the final gate → publish only authorized clean current main and verify served bytes.

**Failure/recovery:** Missing, stale, foreign, changed, incomplete or inaccessible evidence selects full tests. Drift after reuse selection fails final verification. Artifact corruption or path escapes refuse reconstruction. Dated hosted full-run timings and transfer measurements remain separate from an observed successful reused main promotion. No automatic retry, production credential, merge, send, provider activation or claim of human approval.

[Detailed contract](CI.md).

### J40 · Keep reviewer preparation available

**Actor:** Explicitly authorized platform operator for setup; exact restricted reviewer for preparation. **Branch:** Operations.

Inspect the existing archived review tariff, original authority and exact restricted sole-member account → fully roll out the compatible reader and drain prior work before applying the schema → review a private continuous-access plan → explicitly install its digest-bound access once → authenticate the intended account/client → import a synthetic exact PDF → prepare and track the review fax → explicitly renew an eligible expired quote when needed.

**Failure/recovery:** No periodic tariff/authority revalidation after continuous setup. Revocation, membership/identity/sender/recipient drift, enabled fax or expert policy and a missing scan close access without legacy fallback. Quotes remain unsendable and short-lived; do not treat an archive as a current supplier price or reuse another client’s OAuth qualification.

[Detailed contract](REVIEW_FAX_PREPARATION.md).

### J41 · Maintain live fax references automatically

**Actor:** Scheduled Cloudflare Worker. **Branch:** Operations.

Read the current Telnyx catalogue, page price, private profile and exchange rate → compile destination tariffs for the sending profile → verify the complete staged deck → switch the active reference atomically.

**Failure/recovery:** Record the failed refresh. Keep the previous deck and use a commercial price for uncovered destinations. Preserve approved ceilings.

[Detailed contract](FAX_TARIFF_MAINTENANCE.md).

### J42 · Find and organize authorized table rows

**Actor:** Authenticated browser reader with the current page’s data authority; Belvédère retains separate platform access. **Branch:** Operate.

Open an authorized operational list → search the loaded rows or use the existing server search → apply an available categorical filter → select a column and direction from its header or narrow-layout control → choose the browser page size and navigate results → explicitly load older cursor records when needed. Server-paged Belvédère lists retain their existing paginator and identify current-page sorting. Cards follow the available container width; surrounding page controls reflow. Optionally save, apply or delete a named presentation preset for this authenticated person, workspace, table and application area.

**Failure/recovery:** Unloaded records are not silently fetched or included in local search. Changing controls resets the browser page, shrinking results clamps it, and empty results retain a clear-filters action. At most eight bounded presets store validated sort, categorical filter choices and page size, without rows, recipient fields, searches, cursors or credentials; unsupported/absent identity or invalid storage cannot create a shared preference partition. Loading/denial/error and tenant guards remain the owning page’s responsibility. Presentation persistence grants no read scope, approval, send, paid action, mandate or REST/MCP/native authority.

[Detailed contract](WEB_APPLICATIONS.md).

### J43 · Local role and volume simulation

**Actor:** Local developer using explicitly fictional browser profiles. **Branch:** DEV + public-preview + loopback only; interactive default and read-only virtual volumes are distinct; dedicated platform fixture has no real authority..

Open Local simulation → select a fictional role or separate platform profile → choose a volume and seed → apply after any unsaved-work veto → inspect Correspondence, Studio and My documents → use the fictional platform link for read-only Belvedere → page/search/sort bounded metadata or reroll the reproducible scenario.

**Failure/recovery:** Invalid seeds/counts/cursors, stale actors/scenarios and unsupported generated writes fail locally; no backend fallback. Logical billion-row counts qualify interface behavior only, never actual database throughput, authentication, receipt, approval or delivery.

[Detailed contract](PUBLIC_PREVIEW.md).

### J44 · Maintain consumed deadlines and anticipate required decisions

**Actor:** Separately authorized platform operator for configuration; scheduled backend and scanner watchdog for bounded technical checks. **Branch:** Operations.

Identify the exact selected production mechanism and real deadline → preserve daily registered technical renewals and independent operator authority → collect bounded current tenant/binding/revision evidence → reconcile existing immutable J-1 incidents and preventive tasks at one shared clock → open only the current operator stage at seven/three/one days or automatic stage at 48/24 hours, then expiry → inspect the aggregate private service-binding report and its explicit repair/renew-or-retire/manual-review action → supersede obsolete unclaimed stages after escalation or real resolution → after separately authorized migration/runtime rollout and explicit operational-email activation, atomically claim at most one notice within rolling-hour and UTC-day caps → read a localized plain-language notice explaining condition, affected scope, action and human Paris-time deadline, with French selected for this activation and no technical command in the recipient body → persist provider acknowledgement, refusal or unknown result without replay → keep native persistent freshness/technical/heartbeat monitors as separate coverage.

**Failure/recovery:** Missing or stale evidence cannot resolve a task, renew a date, widen a key, change consent/mandates, reset budgets or retry an unknown business or operational communication. Earlier missed stages are not backfilled as an email burst. A real replacement or proved deactivation alone closes an exact binding; re-enablement records a new occurrence. Operator authority never auto-renews. Operational status sent proves a persisted provider reference only; failed/unknown claimed notices never return to pending and interrupted leases become unknown. The bounded report exposes no tenant/task/recipient/source identifiers and has an explicit truncation flag. Merge, production release and activation are explicitly authorized; verified execution remains pending. Invalid configured locale refuses a claim. Notification locale is independent of customer profile/business content; native condition counts are observations, not unique customer-send failures. Migration/runtime deployment, approved fixed operator envelope/caps and genuine scheduled acceptance/receipt remain distinct proof. Native saved-state separation is verified, while scheduled native evaluation/new receipt remain unobserved.

[Detailed contract](PROVIDER_FRESHNESS.md).

### J45 · Administer a workspace and export its reports

**Actor:** Workspace administrator; supervisor with report permission for report views. **Branch:** Correspondence keeps preparation and tracking; the personal profile keeps the person's own settings; Belvédère stays platform-only.

Open Administration from the application switcher, including from My documents or Use Guteneo when the current membership allows reports → choose a period preset or a custom UTC range in the once-declared application context, shared by displayed instants, calendar/report buckets, exports and date/time entry → read the overview, activity, consumption and access → manage members, invitations, billing and workspace settings → download the complete report as Excel or PDF, or one dataset as CSV → find the export recorded in the audit log. In Operations, inspect the original dispatch before explicitly resolving an operationally and financially closed queue incident; the server retains one resolution receipt without replaying a communication. Choose visible activity columns and one report format; administrators open Settings for workspace identity and Operations separately for operational controls.

**Failure/recovery:** Changed membership refuses with MEMBERSHIP_CHANGED; assistants and native clients receive BROWSER_REQUIRED. Invalid dates recover in the browser and are refused by the API; periods over 366 days and export row/text bounds fail explicitly. PDFs disclose global row omissions. Changing a period or identity cancels obsolete downloads. An unresolved dispatch, hold, revoked administrator/session or cross-workspace incident refuses resolution; after an unknown response reread the same diagnostic. Billing-portal navigation and customer feedback remain bound to the current identity and route visit. Unsupported or conflicting timezone declarations fail with INVALID_FILTERS; the fixed UTC policy grants no account timezone preference and does not regroup immutable financial history.

[Detailed contract](WORKSPACE_ADMINISTRATION.md).

### J46 · Request and verify eligible account erasure

**Actor:** Authenticated native account owner; separate private operator for processing. **Branch:** Private default-off operator RPC and offline private-file CLI; no new browser, MCP, native processor or Belvédère authority.

Request deletion explicitly in native Account, or use the published support channel → retain the request receipt → private operator inventories every membership, identity, personal object and attributed reference → resolve workspace/liability blockers and review each retained resource → bind the exact frozen plan and bounded operator capability → begin processing and revoke authentication → advance resumable verified object, identity and local-minimization checkpoints → prepare the exact completion notice privately after data verification → under separate communication authorization obtain its delivered provider evidence → independently verify that receipt and mark completed.

**Failure/recovery:** Request acceptance is not erasure. Last-administrator/unsupported ownership, unresolved execution/storage debt, missing individual retention review or changed snapshot blocks beginning. Expired/lost leases cannot publish checkpoints. Unknown storage or Auth0 effects remain processing and recover only against the same exact targets. Completion requires fresh no-auth/no-content checks, preserved shared/financial integrity and delivered request/plan-bound notice evidence; the processor sends no message. Retained backup/processor evidence has reviewed exceptions and no global anonymity claim. Local tests do not establish real Auth0 deletion, real email receipt or production activation.

[Detailed contract](ACCOUNT_DELETION.md).

### J47 · Recover a confirmed result after leaving its view

**Actor:** Authenticated browser principal in the same current authority. **Branch:** Browser presentation only.

Start an explicit action → leave its originating view → let the server response settle → if a valid success receipt arrives, inspect the metadata-only outcome tray → follow its canonical internal link or dismiss it.

**Failure/recovery:** An obsolete view cannot perform a dependent write, reveal a secret or navigate. Failed/unknown responses never become a success receipt. Up to twenty receipts expire after fifteen minutes and clear on authority replacement; they contain no content, destination, token or private URL.

[Detailed contract](WEB_APPLICATIONS.md).

### J48 · Review the complete authorized attention queue

**Actor:** Current browser workspace member; individual actions retain their own permissions. **Branch:** Metadata read across authorized SQL rows, not a first-page approximation.

Open Overview → read the independent prioritized attention queue → inspect unknown submissions, blocked/unknown schedules, expiring quotes/protected links and eligible approvals → explicitly load the next cursor page → open the original authorized resource before taking an action.

**Failure/recovery:** The queue grants no approval or send authority and omits inaccessible resources. Cursor truncation stays explicit, and each destination rereads current rights and state. No message, recipient, document title, credential or signed URL is returned; observers receive no added contact or approval rights.

[Detailed contract](WEB_APPLICATIONS.md).

### J49 · Configure a signed lifecycle callback

**Actor:** Current authenticated browser workspace administrator. **Branch:** Browser-only configuration; prospective metadata callbacks.

Open Administration → Customer webhooks → create a paused public-HTTPS endpoint with a stable key and explicit one-time secret reveal → save the secret in the receiving service → under separately configured runtime/strict-public-network gates explicitly enable → verify bounded delivery metadata → pause, rotate or revoke when required.

**Failure/recovery:** No historical backfill, sending consent or provider callback authority is created. Role/removal/mode loss permanently pauses the old grant; restoration requires explicit enablement at the new revision. Old pending revisions supersede, overflow is visible, unknown invocations never auto-retry and a lost secret needs explicit rotation rather than replay exposure. Local synthetic HTTP proof is not a real callback.

[Detailed contract](CUSTOMER_WEBHOOKS.md).

### J50 · Reuse an exact saved destination

**Actor:** Current workspace preparer through browser or appropriately scoped OAuth/MCP. **Branch:** Contact data, preparation and consent remain separate.

Open Recipients → explicitly save a validated fax/email/postal destination with one key → read its current revision → select it into a new preparation → review the independent frozen recipient snapshot → explicitly update or remove the address-book entry under its exact revision.

**Failure/recovery:** Observers cannot export contacts. Tenant/current-credential/role fences and optimistic revisions reject stale edits; deleting a contact cannot change an existing dispatch or let an old create key resurrect it. Saving or selecting an address proves neither recipient request nor spending approval.

[Detailed contract](API_CONTRACT.md).

### J51 · Approve one bounded future dispatch

**Actor:** Current preparer; separate actual browser administrator or authorized supervisor approver. **Branch:** Distinct future grant; no assistant/native approval or expert-mandate substitute.

Prepare an exact fax or message-only email → choose an instant from one minute to thirty days ahead and an integer cost cap → create a held draft with a stable key → browser approver reviews exact content/time/cap and email recipient-request evidence → explicitly grant separate future_browser authority → at due time release prepares a fresh quote and atomically accepts only within the cap and fifteen-minute window → track the linked ordinary dispatch or revoke before acceptance.

**Failure/recovery:** Disabled release refuses approval without cancelling the source. Secure/protected/PDF-email/postal and review-only fax remain unsupported. Current actors/source/provider/funds and revocation races are rechecked at acceptance; the window bounds queue acceptance, not delivery. Unknown/released work cannot be replaced. Explicit known-unsent terminal recovery requires a new draft and new approval, never revives old consent.

[Detailed contract](SCHEDULED_DISPATCHES.md).

### J52 · Resume a private device-local composer draft

**Actor:** Authenticated native user in the original workspace. **Branch:** Local native storage only; no synchronization or new mobile endpoint.

Edit a fax/email composer → save into non-synchronizing device-only Keychain storage → leave or relaunch → authenticate into the same person/workspace → explicitly resume or discard the saved revision → recover an uncertain preparation using the same stable key/reference → use the existing browser handoff for final review.

**Failure/recovery:** Seven-day retention, five-draft and 768-KiB bounds are explicit. Storage, capacity, revision and identity failures stay visible; a different account/workspace cannot load the draft. Relaunch or repeated taps never grants consent or automatically creates a replacement preparation/send. Simulator proof remains distinct from physical-device distribution.

[Detailed contract](IOS_API.md).

### J53 · Navigate and reuse a presentation preset

**Actor:** Authenticated browser principal with current navigation/resource rights. **Branch:** Navigation and local presentation only.

Open Commands with Cmd/Ctrl+K → search permitted static destinations → use keyboard selection or Escape and preserved focus → resolve any shared localized Stay/Discard dialog after the synchronous unsaved-work veto, with a one-use captured continuation → configure an authorized table → explicitly save/apply/delete one of eight local named sort/filter/page-size presets in the current identity/area/table partition.

**Failure/recovery:** Commands perform no remote record search or mutation. Saved presets exclude rows, recipient fields, searches and cursors and are validated against the current table schema. Unknown/demo identity disables persistence rather than sharing a synthetic account; platform hints never replace platform authorization. Escape/Stay preserves the draft and current action. A stale authority, revision, editor scope or later navigation invalidates discard; an independent workspace/scenario veto wins. The question grants no business consent, and full-document/tab departure retains browser-controlled beforeunload.

[Detailed contract](WEB_APPLICATIONS.md).

### J54 · Continue browser work under current identity and visit

**Actor:** Browser user or developer maintaining an asynchronous flow. **Branch:** Shared client foundations; server authority remains final.

Start one synchronously locked action → cross every continuation through view.wait → observe shared authority/navigation revisions → invalidate obsolete results after leave-and-return or identity/policy replacement → share only allowlisted bounded collection reads → pause hidden-page reads and use bounded progress backoff → explicitly recover through the owning current view. During a pending page load, open a workspace/application panel under the already accepted navigation; let the older route commit while keeping the newer panel and its focus usable.

**Failure/recovery:** The action lock is not send idempotency. Cache is memory-only, five seconds, sixty-four entries and bounded value size; detail/readiness/approval models bypass it. Mutations and authority changes invalidate it, refusals clear private data, and no polling loop retries a business mutation or uncertain provider outcome. Menu ownership uses accepted navigation and current authority rather than a delayed committed route. Accepted A→B→A or identity replacement closes obsolete panels; a veto preserves them. Destination focus cannot override a newer user interaction, including a Safari pointer-opened panel.

[Detailed contract](WEB_APPLICATIONS.md).

### J55 · Qualify the shared interface and independent modules

**Actor:** Repository contributor and browser qualification runner. **Branch:** Engineering qualification; no account or production activation.

Change application-owned route/view/style modules under the shared frame → load only the active locale catalogue before translated content → preserve lazy dispatch and Belvédère views plus ordered stylesheet modules → use chart/elevation/frame tokens with zero design/import exceptions → qualify fixed UTC timestamps/filter boundaries/entered instants and localized exact-intent navigation → run keyboard/responsive and Axe fixtures, including ordinary read-only Studio, across four languages and both themes → record actual request/transfer/first-content and test evidence separately.

**Failure/recovery:** A module split or local Axe result establishes neither an accessibility certification nor hosted/physical-device/provider performance. Shared caches contain no persistent private data, generated locale projections must stay current, and application/authority boundaries cannot be bypassed by a design exception.

[Detailed contract](WEB_APPLICATIONS.md).

### J56 · Ask for approval of a prepared dispatch

**Actor:** Operator, or any member who can prepare but not approve, in a human browser session; then an administrator or a supervisor with the approval option. **Branch:** Web only; no REST OAuth, MCP, native, email or push surface. Nothing is reserved, accepted, sent or notified outside the application.

Open a dispatch awaiting approval → read who can approve it → choose Ask for approval → the server records one audit receipt for the current fingerprint after rechecking membership and preparation permission → the page shows the request date → an approver opens the dispatch from the Overview queue or the dispatch list, reads who asked and when, reviews the exact version and approves or cancels through the unchanged approval path.

**Failure/recovery:** Observers and assistants receive FORBIDDEN; another workspace receives NOT_FOUND; a dispatch that is not awaiting approval receives 409 INVALID_STATE. Asking again returns the first receipt. A new version (new fingerprint) needs its own request. The request never substitutes for approval, and withdrawing preparation permission before the write leaves no receipt. Final SQL rechecks current browser expiry/development status, tenant mode, source visibility, exact prepared fingerprint and absence of a future-schedule hold. A replay cannot bypass revoked authority.

[Detailed contract](API_CONTRACT.md).

### J57 · Review PDF check history without a purchase

**Actor:** Current browser member with document-library visibility. **Branch:** Operate.

Open PDF checks with one Choose a PDF action in the price offer and no duplicate action in empty history → read bounded metadata history in parallel with pricing → page explicitly using a tenant keyset → open the current authorized document for the exact report. A processing or interrupted check is not a conformance verdict.

**Failure/recovery:** Refuse assistant bearer calls, expired/revoked browser authority, invalid cursor/limit, inaccessible documents and exhausted HTTP budget. No content or recipient enters the metadata list; a history read never charges or invokes the validator.

[Detailed contract](PDF_VALIDATOR.md).

### J58 · Enter the Gare experience and continue an exact reviewed dispatch

**Actor:** Human browser user with current personal identity and optional workspace membership. **Branch:** Separate browser client with explicit canonical specialist continuations; no new assistant or native authority.

Open the static experience → sign in through the canonical application → return to a bounded internal Gare route → read current personal/workspace permissions → explicitly prepare an eligible fax or email → inspect the prepared record → use the bounded plain-text email review with explicit human attestations, or continue to named canonical specialist review, for exact content, recipient, options, price and human approval → return to tracking. Account/workspace replacement clears obsolete resources before the new authority appears.

**Failure/recovery:** Unconfigured origins, missing CSRF, revoked membership, denied private reads and unavailable providers fail closed. No page entry approves or sends. Unknown writes require existing reconciliation; no inferred consent, automatic retry or claim of delivery. Synthetic browser proof is separate from production Auth0, CORS and provider evidence.

[Detailed contract](EXPERIENCE.md).

### J59 · Discover guteneo by victor buck services and explore the fictional workspace

**Actor:** Public visitor; no account, membership or session. **Branch:** Presentation edition of the public design preview; the canonical guteneo.com site and application are unchanged.

Open vbs.guteneo.com → read the full-screen splash, the B2B/B2C offer and the attributed Victor Buck Services credentials → follow a public page (pricing, roles, support) on its drafting band → watch a film from its VBS poster → explore the fictional workspace in the same tab with the edition's glyphs and drafting-room frame → return to the public site. Language and appearance stay local presentation choices.

**Failure/recovery:** Every backend path and write returns 403 PREVIEW_ONLY; no account, upload, payment or send exists. Reduced motion shows still drawings; without JavaScript the prerendered pages stay complete. A failed language pack keeps the canonical recovery. The edition claims no VBS certification for the Guteneo service.

[Detailed contract](VBS_EDITION.md).

## Required maintenance

Every feature addition, change or removal must update feature-map.json, affected permissions/journeys, the developer guide and the detailed technical contract in the same PR. Include entry conditions, authority, result, errors/recovery, surfaces, privacy, activation gates, source and tests. Update OpenAPI/MCP contracts where relevant, regenerate both atlas views, and run npm run docs:check. The generator rejects missing or stale advertised REST/MCP operations. Review remains responsible for semantic coverage and factual status. These raw atlas files stay in the repository. The separate engineering site publishes only curated guides and the explicit generated feature projection; regenerate that projection with npm run docs:build.

[Developer API guide](DEVELOPER_API.md) · [REST contract](API_CONTRACT.md) · [OpenAPI](../apps/web/public/openapi.json) · [MCP annotations](../integrations/chatgpt/tool-annotations.md) · [CI](CI.md) · [Dated test evidence](TEST_RESULTS.md).
