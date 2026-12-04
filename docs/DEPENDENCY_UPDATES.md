# Dependency updates and application redelivery

## Diagnosis on 29 October 2026

The first weekly Dependabot batch exposed separate failures; they are not failed
production releases. Keep the original runs and qualify each corrected revision.

| Pull request                                       | Observed failure                                                                                                                                | Correction                                                                                                                                                     |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [103](https://github.com/nclsppr/guteneo/pull/103) | Installation rejects MCP client/server 2.4.0 and legacy SDK 1.32.2 because Agents 0.30.1 requires exact peers 2.3.1 and 1.32.1.                 | Hold all three unsupported SDK versions until a reviewed Agents/SDK train supports them. Grouping cannot override peer constraints.                            |
| [104](https://github.com/nclsppr/guteneo/pull/104) | New Miniflare no longer matches the old version-qualified override and reintroduces vulnerable Undici. The high-severity audit correctly fails. | Keep patched Undici effective for supported Miniflare updates; retain the audit.                                                                               |
| [105](https://github.com/nclsppr/guteneo/pull/105) | Nested manifests are treated as feature changes requiring product documentation.                                                                | Exclude exact package/lock filenames from feature classification. Source/workflow edits retain normal documentation requirements. Print actual findings in CI. |
| [109](https://github.com/nclsppr/guteneo/pull/109) | PDFme schemas 6.2.8 imports `parseFont`, absent from the retained transitive PDF library.                                                       | Make the existing PDF library explicit; group the family. Hold engine upgrades for compatibility review because stored templates declare engine 6.1.13.        |
| [111](https://github.com/nclsppr/guteneo/pull/111) | TypeScript 7 conflicts with typescript-eslint's supported range below 6.1.0.                                                                    | Routine version updates remain minor/patch; major toolchain changes require coordinated migration.                                                             |

The scanner, PDF-validator and engineering TypeScript major proposals also need
their own compiler/tooling qualification. A successful dependency-update generator
does not mean its proposed application passes CI.

## Routine maintenance policy

`.github/dependabot.yml` checks all four npm packages and workflow actions weekly.
MCP, Cloudflare and PDFme are separate coupled families. The minor/patch catchall
excludes them; separate security groups retain these same family boundaries.
A seven-day cooldown lets new routine releases settle without delaying security
updates. Routine npm version updates permit minor and patch changes;
security updates remain eligible for major versions under that `allow` rule.
See [GitHub's option contract](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference#update-types-allow).

Explicit MCP and PDFme `ignore` ranges represent current compatibility constraints.
They also affect automated security fixes, as documented by
[GitHub](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/controlling-dependencies-updated#ignoring-specific-dependencies).
Keep alerts and the high/critical npm audit enabled. A security advisory in a held
family requires a reviewed compatibility migration and removal of the relevant
hold; the hold is not evidence that the old version is safe. Never use
`--force`, `--legacy-peer-deps`, skipped suites or weaker audit thresholds to make
an unsupported update appear successful.

Update Agents and all three exact SDK peer pins together. For PDFme, review stored
envelope compatibility, the declared engine version and all family packages
before removing holds. For TypeScript, qualify the compiler, linter and each
independently locked application together. No configuration can promise that
every future upstream release is compatible; full CI decides eligibility.

## Application publication after a dependency merge

Dependency updates enter the same [automatic application publication](MAIN_RELEASE.md#automatic-application-publication)
as other checked main commits. Only the canonical application Worker is published
by this pipeline. Service releases, OAuth registration, provider configuration
and marketplace publication keep their own gates. MCP dependency changes,
including lockfile-only changes, require the [synchronized plugin and archive](LLM_SETUP.md#mandatory-mcp-plugin-and-archive-synchronization).

## DOMPurify inside PDFme on 4 December 2026

`GHSA-hrxw-jjj6-2g2j` (high) and `GHSA-qm7q-q8h9-jg8q` concern DOMPurify's
`SAFE_FOR_TEMPLATES` option before 3.5.0. The root and engineering locks resolve
DOMPurify 3.5.1, the copy that PDFme schemas and Mermaid import. PDFme UI 6.1.13
also bundles DOMPurify 3.4.14 inside its own distribution, which `npm audit`
cannot see. That copy's single call sanitizes SVG with the SVG profiles and an
explicit tag list, without `SAFE_FOR_TEMPLATES`. No PDFme release bundles a
patched copy yet: the latest, 6.2.8, dates from 21 October 2026. Recheck the
bundled version at the next PDFme migration, and treat any DOMPurify advisory
that affects SVG sanitization as a reason to start it.

## Dated credential and test evidence

On 29 October 2026, the dedicated `guteneo-app-release-github` token was created
with Workers Scripts Edit for the selected account, and Workers Routes Edit and
Zone Read for `guteneo.com`. Its recorded expiry is 27 January 2027. GitHub
confirmed storage of the repository Actions secret at `2026-10-29T03:15:18Z`.
Renew it before expiry. Current application and D1 secret requirements and
activation status are in the [release runbook](MAIN_RELEASE.md#configure-github-actions).

Local qualification on 29 October: 149 Vitest files with 3,161 passed assertions
and 474 Node security tests passed. Subsequent hardening passed its focused
regressions separately. Typecheck, lint, generated documentation, actual Chromium
rendering and build/dry-run evidence remain local; hosted PR CI is separate.
