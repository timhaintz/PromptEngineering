# Security Policy

## Supported Versions

We actively maintain the latest main branch. Older tags receive fixes only for critical vulnerabilities at the maintainers' discretion.

| Version | Supported |
|---------|----------|
| main    | ✅        |
| tags < 1.0.0 | ⚠️ Security fixes case‑by‑case |

## Reporting a Vulnerability

Please DO NOT open a public issue for security vulnerabilities or potential misuse patterns.

1. Email: `security@timhaintz.dev` (placeholder – replace with active address) OR create a private GitHub Security Advisory.
2. Provide:
   - Description of the issue
   - Steps to reproduce (avoid sensitive data)
   - Affected routes, scripts, or pattern IDs
   - Potential impact / severity
3. Expect initial acknowledgment within 72 hours. We will coordinate a fix or mitigation timeline and may request additional clarification.

If you discover misuse (e.g., patterns adapted for harmful generation) rather than a code vulnerability, open a public issue using the "Responsible Use Report" template.

## Coordinated Disclosure

We follow a responsible approach:
- Validate the issue internally.
- Prepare a fix or mitigation.
- Provide CVE assignment where appropriate (for widely impactful vulnerabilities).
- Publish security notes after patch availability.

## Scope

In scope:
- Application code (Next.js pages, components, data pipeline scripts)
- Build tooling & normalization/enrichment scripts
- Prompt pattern data transformation processes

Out of scope:
- Upstream model provider vulnerabilities (Azure OpenAI, etc.)
- Third‑party dependencies (report to their maintainers first unless impact is unique locally)
- Local environment misconfiguration outside documented setup

## Temporary Workarounds

If an immediate patch cannot be shipped:
- We may temporarily disable a route or feature flag (e.g., comparison playground)
- Add a warning or caution badge to affected patterns
- Document risk in PRD Responsible Use section

## Dependency maintenance (2026-11-03)

The website uses a GitHub Pages static export with image optimization disabled.
Next.js 16.4.4 addresses the three Next alerts requiring 16.4.1. Mermaid resolves
DOMPurify 3.4.17 through a scoped minimum-version override. Strict Mermaid
sanitization and the existing KaTeX override remain in place. Tests resolve the
actual Mermaid sanitizer and cover split shadow-root templates, detached hook
subtrees, XHTML/HTML SMIL attributes, and ordinary SVG output.

The development graph uses glob 14.0.3 for its cancellation fix
(`GHSA-3g3m-2fjr-6pw4`). Modern minimatch consumers use 11.0.4. The overrides
retain the callable minimatch 3 API required by legacy ESLint plugins. Tests
exercise cancellation after the first directory read and ordinary sync/async
discovery with ignore options; the full Jest coverage run checks its consumers.
The existing ESLint configuration version is retained to preserve the project's
lint policy. Node 20 (CI) and 22 (local validation) support the selected versions.
Its React Hooks validator resolves Zod 4.6.7, addressing
`GHSA-mrhx-c7xc-m3w5`. Bounded regressions verify oversized constrained arrays
and sets fail before element parsing while ordinary transforms still run.

Run both audits from this directory:

```sh
npm audit --omit=dev
npm audit
```

Production audit is clean. Full audit still reports two development-only advisory
roots whose repository alerts have been assessed as inaccurate:

- **minimatch** ([GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249)):
  the installed legacy 3.1.5 compiler does not clone/reprocess globparts or run
  the pairwise preprocessing described by this CVE. The
  [project advisory](https://github.com/isaacs/minimatch/security/advisories/GHSA-g3hv-75wg-m249)
  identifies 10.2.6; the broader database range includes the separate legacy
  implementation. Modern consumers already use 11.0.4. Retaining 3.x preserves
  the callable and `makeRe` APIs required by existing lint plugins. This finding
  is scoped to the named CVE, not every possible glob/regex resource cost.
- **deepmerge** ([GHSA-gcqx-w48m-w2h4](https://github.com/advisories/GHSA-gcqx-w48m-w2h4)):
  its [canonical CVE record](https://raw.githubusercontent.com/CVEProject/cvelistV5/main/cves/2026/93xxx/CVE-2026-93753.json)
  was rejected by the assigning authority on 2 November 2026 because it does not
  describe a security vulnerability. The GitHub advisory still reflects an older
  assessment. Jest and its merge semantics are retained.

Alerts #596 and #587 were dismissed as inaccurate with evidence after owner
approval and independent review. This is a classification correction, not a
dependency patch; npm audit can continue reporting stale/broad metadata until
the upstream database is corrected. Neither chain is shipped in the exported
browser application, and the full audit is not claimed clean. Reassess the
classification if versions or affected mechanisms change.

The root Python workspace no longer installs ChromaDB: the owner confirmed its
legacy RAG workflow is unused, and its original script is archived as text.
The four ChromaDB alerts are addressed by dependency removal, not dismissal.

To verify the Pages prefix as well as the default local routes, build with
`GITHUB_PAGES=true GITHUB_REPOSITORY=timhaintz/PromptEngineering npm run build`,
serve the exported artifact at `/PromptEngineering`, then run
`BASE_URL=http://localhost:4300 BASE_PATH=/PromptEngineering npm run test:a11y`.
The 33 cases retain the same routes, themes and severity threshold.

## Verifying Fixes

Security fixes will:
- Include regression tests where feasible
- Reference advisory ID or issue number in commit message
- Update this SECURITY.md if new classes of risk emerge

## Safe Prompt & Pattern Usage

For reporting harmful or dual‑use prompt adaptations:
Use the public "Responsible Use Report" issue template with anonymized examples.

## Contact

For urgent issues mark the advisory or email subject with [URGENT]. Non‑security feature requests should use standard issue templates.

## Minimatch follow-up (2026-12-11)

Modern consumers now have the scoped override
`minimatch@>=9.0.0 <11.0.12: 11.0.12`. The wider upper bound also covers
glob 14.0.3's `^11.0.2` declaration. A targeted npm lockfile update changed
only the three modern minimatch records and the shared
`@isaacs/nonrecursive-glob-match` dependency from 1.0.3 to 1.1.0, satisfying
the new `^1.1.0` requirement. The lower bound remains 9.0.0.

The 11.0.12 floor includes the fixes for `GHSA-cf2h-pxjq-68xw`,
`GHSA-c859-jr93-m5j4`, `GHSA-hqmv-qgp3-jx75`, `GHSA-3924-r96c-gp9w`,
`GHSA-2mvf-44v5-7m6v`, and `GHSA-49wm-jrhm-7jr8`. Direct consumer-resolution
checks confirm 11.0.12 for typescript-estree, test-exclude, and glob's declared
dependency resolved through jest-config. All six legacy ESLint consumers still
resolve 3.1.5 with its callable/default-export and `makeRe` APIs. Node 20 in CI
satisfies the selected packages' engines; local validation used Node 22.22.2
and npm 10.9.7.

There is a separate runtime limitation: glob 14.0.3's default CommonJS/ESM
entrypoints bundle matcher/helper code. Updating its declared dependencies does
not replace that embedded implementation. The new tests explicitly exercise the
declared minimatch dependency; they do not establish remediation of glob's
bundled matcher. No repository exploit through the bundle was demonstrated.
Glob 14.0.3 and the current ESLint configuration are retained in this patch.

Fresh `npm audit --omit=dev` exited 1 with two vulnerability entries: DOMPurify
(high) and Next.js (moderate). Fresh `npm audit` exited 1 with 17 entries
(11 moderate, 5 high, 1 critical), including inherited dependency entries.
Neither audit reports minimatch or the six targeted advisory IDs. Remaining
advisory-bearing packages are cross-spawn 7.0.6 (critical), DOMPurify 3.4.17
(high), glob 14.0.3 (moderate), Next.js 16.4.4 (moderate), tar 7.5.21 (high),
and ws 8.22.0 (high). The full report also flags their Jest, Tailwind, and
test-exclude dependency chains. These findings require separate assessment;
the full and production audits are not clean. November's results and narrow
legacy-minimatch/deepmerge classifications above remain historical and have not
been extended to these findings. No new findings were dismissed.

`npm ci`, lint, type checking, and Jest with coverage passed (70 tests,
17 suites, one snapshot). Six bounded cache/escaping regressions failed with
the previous modern dependencies and pass after the update. Existing glob
cancellation/discovery, DOMPurify, KaTeX/source-map, Zod, Python security,
accessibility assertions, and CI fail-closed prerequisites are unchanged.
The exact Pages build compiled and exported all 1,189 pages, then exited 1
with Next.js `SecurityFatalError` for the retained Next version's known
vulnerabilities. This is a remaining build blocker. Linux/CI, Python,
accessibility, and live-site E2E runs are pending for this local-only candidate.

## Security repair continuation (2026-12-11)

The minimatch-only entry above records the initial intermediate result. The
continuation retains that repair and the exact scoped 11.0.12 override, while
replacing glob 14.0.3 with 15.0.3. Published-source comparison identifies the
embedded minimatch versions as 11.0.2 in glob 14.0.3, 11.0.10 in glob 14.0.9,
and 11.0.12 in glob 15.0.3. Both normal CommonJS and ESM 15.0.3 bundles now
match the published 11.0.12 matcher and 1.1.0 helper sources. Verification uses
these bundled entrypoints, not `glob/raw`. The four Jest/test-exclude consumers
use retained async/sync APIs. Path-scurry moves from 3.0.0 to compatible 4.1.1,
removing its unused nested cache. Legacy ESLint consumers still resolve callable
minimatch 3.1.5 with `makeRe`; their lint configuration remains unchanged.

Next.js moves to same-minor 16.4.6, including 16.4.5's November security fixes,
with aligned Next environment/SWC packages. The earlier post-export failure was
Next's agent security reminder for the affected 16.4.4 baseline. Its default
`agentUpgrade: 'security'` remains enabled. The first upgraded build in a fresh
directory, with no prior retry receipt or private override, exits 0 and exports
all 1,189 pages; a reminder-suppressing retry is not used as remediation.

The remaining advisory roots are repaired separately: cross-spawn 7.1.2;
Mermaid's scoped DOMPurify floor 3.5.1; Tailwind/PostCSS/oxide 4.1.15, which
removes the vulnerable tar installer and its unused dependencies; and jsdom's
compatible ws 8.23.2. Tailwind's native/compiler dependencies follow the selected
4.1.15 release. These changes overlap the reviewed fixes in PRs #61, #63, #64,
and #65 without merging or closing those PRs or copying unrelated lock changes.

Fresh production and full npm audits on Node 20.20.2/npm 10.9.7 both exit 0
with zero findings. This result follows dependency repairs and removal of the
tar installer, without new exceptions or extending the historical classifications.
The prior audit output and old-fail/new-pass evidence remain recorded separately.

Local Node 20 lint, type checking, and coverage pass with 71 tests and one
snapshot: all previous 70 tests remain, including the six minimatch regressions,
plus one absolute-ignore regression under literal-brace roots that failed with
glob 14.0.3 and passes with 15.0.3. Existing cancellation/discovery, sanitizer,
KaTeX/source-map, Zod, Python, and accessibility assertions remain intact.
CI retains all existing jobs, its Node 20 build, and Build's fail-closed
prerequisites. After building, its Node 24 browser phase serves the candidate
export locally under `/PromptEngineering` and runs the existing 33 accessibility
and 13 E2E cases against it. The website browser runner is aligned with the
separate E2E suite's Playwright 1.64.1 for Ubuntu 26.04; the separate E2E
manifest, lockfile, test assertions, and live-site workflow are unchanged.

## Temporary Jest environment (GHSA-wp8c-jm64-5g84)

Jest 30.5.2's stock jsdom environment pulls parse5 7 through both jsdom
26 and @types/jsdom 21. The [advisory](https://github.com/advisories/GHSA-wp8c-jm64-5g84)
affects parse5 7.0.0 through 8.1.0. The dictionary uses Jest's
`@jest/environment-jsdom-abstract` with jsdom 28 and @types/jsdom 28.0.3.
Both paths resolve to parse5 8.1.1 without overrides. These are development
dependencies. Keep jsdom imports in the environment so Node loads the
ESM parser outside Jest's test VM. Use the provided DOM in tests.

On Jest updates, check for a stable backport or the
[stock Jest 31 environment](https://github.com/jestjs/jest/pull/16746).
Jest 31 also requires a [Node upgrade](https://jestjs.io/docs/next/upgrading-to-jest31)
in both CI and the Pages build. Once compatible, restore the matching
`jest-environment-jsdom`, set `testEnvironment` to `'jsdom'`, and remove
`jest.environment.cjs` and its three direct dependencies. Keep
`tests/parse5Security.test.ts` as a regression check.

After a clean `npm ci`, inspect `npm ls parse5 jsdom @types/jsdom` for
vulnerable copies, including those installed only for types. Run both
`npm audit` and `npm audit --omit=dev`, the full Jest suite, lint, type
checking, and the static build with both local browser suites before
retiring the adapter.
