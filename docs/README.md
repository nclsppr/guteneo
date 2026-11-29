# Guteneo engineering documentation

Start with the [repository standards](REPOSITORY_STANDARDS.md) for English-first
language, canonical English routes, terminology and documentation ownership.
These rules apply to code, comments and documentation as well as interfaces.
Frontend internationalization, recipient-facing transactional interface copy and
localized video content are the product-language exceptions.

The [technical atlas](FEATURE_MAP.md) maps features, role permissions and customer
journeys to their source and detailed contracts. Open [the visual atlas](FEATURE_MAP.html)
locally for a searchable, printable view. Its five actor columns distinguish four
human membership roles and a connected assistant; they create no additional authority.
Edit [feature-map.json](feature-map.json), then run:

```sh
node docs/build-feature-map.mjs
node docs/build-feature-map.mjs --check
```

CI rejects stale generated views, inconsistent permissions, missing references and
incomplete journeys. Review also checks the semantic coverage of each change.
The raw atlas, internal runbooks and private evidence remain in the repository.
The [engineering site](ENGINEERING_SITE.md) defines the separately curated Nimbus
publication at `engineering.guteneo.com`: readable guides, generated feature pages
and brand-aligned diagrams. `docs.guteneo.com` is reserved for customer documentation.
Run `npm run docs:build` and `npm run docs:check` to synchronize both views.

The [9 November state-machine follow-up](STATE_MACHINE_REAUDIT_2026_11_09.md)
rechecks the 113-group inventory from merged main and records reproduced browser,
native preparation and Studio retry/freeze races with their qualification limits.

The [10 November lifecycle experience ledger](LIFECYCLE_EXPERIENCE_EXECUTION.md)
records the completed outcomes, attention queue, recipient address book,
scheduled future approval, signed customer callbacks, native drafts and shared
frontend foundations. Its [local proof](LIFECYCLE_EXPERIENCE_EXECUTION.md#recorded-local-proof)
separates combined test/rerun coverage from final hosted qualification. The
[loading comparison](FRONTEND_PERFORMANCE.md#locale-loading-and-lifecycle-controls--10-november-2026-local-candidate)
retains its pre-split candidate baseline and public German/Luxembourgish transfer
increase; the [webhook contract](CUSTOMER_WEBHOOKS.md) owns callback activation,
signatures and non-replayable unknown outcomes.

The [7 November Cloudflare alert-noise correction](CLOUDFLARE_ALERT_NOISE_2026_11_07.md)
records current production diagnosis and the applied native separation of
technical failure alerts from repeated operator-deadline reminders. Saved-state
readback is verified; actual scheduled results and new email receipts remain
separate observations.
The [preventive deadline lifecycle](FRESHNESS_ALERTING.md#preventive-deadline-lifecycle-and-operational-notices)
adds early operator actions, durable milestone deduplication, bounded operational
notices and private read-only inspection. Its merge, production release and
French operational notification activation are explicitly authorized; verified
execution remains pending. The recipient-copy contract owns readable subjects,
condition/impact/action wording and human Paris-time deadlines without CLI text.
The [3 November Cloudflare alert diagnosis](CLOUDFLARE_ALERT_DIAGNOSIS_2026-11-03.md)
records a fresh read-only production investigation and proposed pilot-authority
correction. It changes no runtime, provider or monitoring configuration.

The [document email contract](PROTECTED_EMAIL.md) links the account invitation, V2 template and [recipient feedback lifecycle](EMAIL_RECIPIENT_FEEDBACK.md).
The [Auth0 account email contract](AUTH0_EMAIL_BRANDING.md) owns the four-language
template candidates, application scope, preserved fallback and offline validation.
The [private original transport](PRIVATE_DOCUMENT_UPLOAD.md) owns binary, bounded
inline and the default-off App selected-original transport; the
[dated Claude qualification](CLAUDE_QUALIFICATION.md) owns Desktop exact private
storage/readiness proof and its failed model-ID handoff. Mobile and other hosts
require independent qualification.

The [state-machine inventory](IMPLICIT_STATE_MACHINES.md) maps the pinned source
and implementation gaps; the [authored engineering guide](../apps/engineering/src/content/docs/architecture/state-machines.mdx)
curates the coupled lifecycles, integrated transition contracts and retained
simple mechanisms. The [execution ledger](STATE_MACHINE_EXECUTION.md) and
[qualification record](STATE_MACHINE_VALIDATION.md) own the final disposition
and evidence.

The [queue incident resolution contract](DEAD_LETTER_RESOLUTION.md) defines the
browser administrator action and its no-replay financial/execution closure gate.
The [execution ledger](STATE_MACHINE_EXECUTION.md) tracks implementation of the
state-machine work and its local proof separately from deployment.

The [interface-copy contract](INTERFACE_COPY.md) explains contextual text review;
the [dated cleanup audit](CLEAN_COPY_AUDIT.md) records changes and qualification.
The [application-time contract](APPLICATION_TIME.md) owns the single UTC context
for the five browser applications, reports, exports and date/time entry.

The [10 November clarity execution](CLAUDE_PLAN_EXECUTION.md) reconciles both Claude audits with current main and records remaining qualification gates. Its detailed presentation contracts are [dispatch review](DISPATCH_REVIEW_DESIGN.md), [Administration](CLARITY_ADMINISTRATION.md) and [shared foundations](CLARITY_FOUNDATION.md).

## Current sources of truth

| Need                                                   | Start here                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Engineering publication and visual documentation       | [Site plan and contract](ENGINEERING_SITE.md), [authored guides](../apps/engineering/src/content/docs/index.mdx)                                                                                                                                                                                                                                          |
| Scope, behavior and accepted journeys                  | [Product](PRODUCT.md), [feature atlas](FEATURE_MAP.md)                                                                                                                                                                                                                                                                                                    |
| Current work, evidence and open gates                  | [Execution plan](EXECUTION_PLAN.md), [verification](VERIFICATION.md), [24 October harmonization review](HARMONIZATION.md)                                                                                                                                                                                                                                 |
| System and data boundaries                             | [Architecture](ARCHITECTURE.md), [data model](DATA_MODEL.md), [state-machine inventory](IMPLICIT_STATE_MACHINES.md), [ADR](adr/0001-reliable-modular-monolith.md)                                                                                                                                                                                         |
| Language, routes, terminology and content ownership    | [Repository standards](REPOSITORY_STANDARDS.md)                                                                                                                                                                                                                                                                                                           |
| Brand and localization                                 | [Brand identity](BRAND_IDENTITY.md), [multilingual behavior](MULTILINGUAL.md), [video narration](VIDEO_NARRATION.md)                                                                                                                                                                                                                                      |
| Public navigation, themes and loading                  | [Homepage and detail pages](HOMEPAGE_REDESIGN.md), [appearance](THEMES.md), [frontend loading](FRONTEND_PERFORMANCE.md), [workspace presentation](DASHBOARD_V2.md), [Studio space and switcher plan](STUDIO_SPACE_PLAN.md), [local reprise acceptance](STUDIO_SPACE_REPRISE.md), [web applications](WEB_APPLICATIONS.md)                                  |
| Shared web, REST and assistant contract                | [API contract](API_CONTRACT.md), [developer API](DEVELOPER_API.md), [identity and MCP](IDENTITY_MCP.md)                                                                                                                                                                                                                                                   |
| Workspace roles and account management                 | [Roles](WORKSPACE_ROLES.md), [workspace Administration and reports](WORKSPACE_ADMINISTRATION.md), [account administration](ACCOUNT_ADMIN.md), [identity](ACCOUNT_IDENTITY.md), [deletion](ACCOUNT_DELETION.md)                                                                                                                                            |
| Sensitive distribution and personal receipt            | [Current implementation](SECURE_DISTRIBUTION_IMPLEMENTATION.md), [journeys and recovery](SECURE_DISTRIBUTION_JOURNEYS.md), [pricing](SECURE_DISTRIBUTION_PRICING.md), [unified-account historical plan](UNIFIED_ACCOUNT_AND_VAULT_PLAN.md)                                                                                                                |
| Documents and authoring                                | [Studio workflow](TEMPLATES_DATA_DISTRIBUTION.md), [template engine](TEMPLATE_ENGINE.md), [data import](DATA_IMPORT.md), [private original PDF transport](PRIVATE_DOCUMENT_UPLOAD.md), [verification recovery](DOCUMENT_ANALYSIS_RECOVERY.md)                                                                                                             |
| PDF verification                                       | [Purchase and authority](PDF_ACCESSIBILITY.md#purchase-and-authority), [report lookup by request key](PDF_ACCESSIBILITY.md#retrieve-one-report-by-request-key), [unit pricing and release gates](PDF_VERIFICATION_PRICING.md), [validator](PDF_VALIDATOR.md), [dated cost model](PDF_VERIFICATION_COSTS.md)                                                                                                                                                                     |
| Dispatch channels and provider setup                   | [Provider contracts](PROVIDERS.md), [live activation](LIVE_ACTIVATION.md), [Telnyx](TELNYX_READINESS.md), [Resend](RESEND_SETUP.md), [SES](SES_SETUP.md), [Pingen](PINGEN_SETUP.md)                                                                                                                                                                       |
| Document-email templates, defaults and protected links | [Email preparation](PROTECTED_EMAIL.md), [recipient access and recovery](PROTECTED_DOCUMENTS.md)                                                                                                                                                                                                                                                          |
| Postal review, price and transfer                      | [Worldwide destinations and compatibility](POSTAL_WORLDWIDE.md), [postal review](POSTAL_REVIEW.md), [streamlined journey](POSTAL_STREAMLINED.md), [preflight](PINGEN_PREFLIGHT.md), [address pages](POSTAL_ADDRESS_PAGE.md)                                                                                                                               |
| Approval and assistant authority                       | [Expert approval](EXPERT_APPROVAL.md), [expert journey](EXPERT_CHAT_JOURNEY.md), [assistant installation](LLM_SETUP.md)                                                                                                                                                                                                                                   |
| Claude directory publication and resumption            | [Current portal observation and ordered checklist](CLAUDE_DIRECTORY.md)                                                                                                                                                                                                                                                                                   |
| Assistant packages and host qualification              | [Current client compatibility](MCP_CLIENT_COMPATIBILITY.md), [bounded MCP Apps probe](MCP_UI_CAPABILITY_PROBE.md), [Claude package](CLAUDE_PLUGIN.md), [Claude qualification](CLAUDE_QUALIFICATION.md), [ChatGPT marketplace](CHATGPT_MARKETPLACE.md), [OpenAI follow-up](OPENAI_RESUBMISSION_TODO.md), [dated platform audit](MCP_PLATFORM_READINESS.md) |
| Native app and distribution                            | [iOS API](IOS_API.md), [native README](../ios/README.md), [review policy](../ios/AppStore/REVIEW_POLICY.md)                                                                                                                                                                                                                                               |
| Billing, costs and plans                               | [Billing](BILLING.md), [costs](COSTS.md), [retired subscription history](MONTHLY_PLAN.md), [welcome credits](WELCOME_CREDIT.md)                                                                                                                                                                                                                           |
| Local development and verification                     | [Root README](../README.md), [CI and artifact provenance](CI.md), [dependency maintenance and redelivery](DEPENDENCY_UPDATES.md), [offline tests](TESTING_OFFLINE.md), [dated test results](TEST_RESULTS.md), [async hot-path audit](ASYNC_HOT_PATH_AUDIT.md)                                                                                             |
| Cloud development bootstrap and provider diagnostics   | [Repository helper contract](CODEX_CLOUD.md), [dated setup evidence](CODEX_CLOUD_PROOF.md), [AI contribution guide](../apps/engineering/src/content/docs/engineering/ai-contributions.mdx)                                                                                                                                                                |
| Publication and migrations                             | [Automatic main publication and recovery](MAIN_RELEASE.md#automatic-application-publication), [1.2.0 human release notes](releases/1.2.0.md), [1.2.5 Gare candidate](releases/1.2.5.md), [D1 migrations](D1_MIGRATION.md), [current candidate](V1_RELEASE_CANDIDATE.md), [dated release proof](LIVE_RELEASE.md)                                                                                                        |
| Operations, security and restoration                   | [Runbook](RUNBOOK.md), [operations](OPERATIONS.md), [threats](THREATS.md), [secure setup](SECURE_CONFIGURATION.md), [restore proof](RESTORE_PROOF.md)                                                                                                                                                                                                     |
| Fax reference continuity and maintenance               | [Continuous reviewer contract](REVIEW_FAX_PREPARATION.md), [private reviewer setup](REVIEW_FAX_OPERATOR.md), [automatic commercial-reference maintenance](FAX_TARIFF_MAINTENANCE.md)                                                                                                                                                                      |
| Scanner maintenance                                    | [Scanner](SCANNER.md), [CI maintenance](SCANNER_CI.md), [rescan](SCANNER_RESCAN.md)                                                                                                                                                                                                                                                                       |
| Public service status                                  | [Status service](STATUS_SERVICE.md), [production dry run](PRODUCTION_DRY_RUN.md)                                                                                                                                                                                                                                                                          |
| Public preview and VBS web edition                     | [Preview contract](PUBLIC_PREVIEW.md), [VBS web edition](VBS_EDITION.md)                                                                                                                                                                                                                                                          |
| Platform oversight                                     | [Belvédère](BELVEDERE.md), [Cloudflare reads](BELVEDERE_CLOUDFLARE.md)                                                                                                                                                                                                                                                                                    |

Topic documents own their detailed contracts. Dated proof records what was observed
at that time; it is not an alternative source of current policy. Link to an existing
authoritative section instead of copying it. Every feature change must update the
atlas, affected permissions and customer journeys in the same pull request, as
required by [AGENTS.md](../AGENTS.md).

The [secure source-copy recovery](SECURE_DISTRIBUTION_JOURNEYS.md#create-a-source-copy-for-secure-sharing--5-november-2026-candidate)
describes the browser action for documents already used by ordinary sending or
postal workflows, its independent private source and its publication limits.

The [strict MCP registration controller](MCP_REGISTRATION.md) owns the separately gated native Auth0 registration candidate and its qualification limits.

The [FR/DE fax reference-group contract](FAX_EEA_REFERENCE_MAINTENANCE.md) owns
the separate bounded fourteen-route renewal candidate and its preserved exclusions.

## Separate browser experience

[Gare](EXPERIENCE.md) describes the independently built station interface,
canonical Auth0/API origin bridge, authority and privacy boundaries, role matrix,
customer journeys, specialist continuations and qualification ledger.

## Brand edition

The [VBS web edition](VBS_EDITION.md) owns the customer journey on
`vbs.guteneo.com`, canonical account access, the edition design, attributed
company facts, the local fixture and production release verification.
