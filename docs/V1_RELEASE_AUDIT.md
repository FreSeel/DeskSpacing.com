# DeskSpacing v1.0 release audit

Audit rerun: **2026-11-16**, commit
`bc50661601b47f12262b7e46c9e0422078a85f21`.
Previous baseline: 2026-11-07, `4936418f30add3a39e2908c4e8899de8ce7f570e`.
This document supersedes the earlier assessment while preserving finding IDs.
See [feature inventory](FEATURE_INVENTORY.md), [v2 requirements](V2_REQUIREMENTS.md),
[release scope](V1_RELEASE_SCOPE.md), [security review](LEGACY_SECURITY_REVIEW.md),
[provenance ledger](RELEASE_ASSET_PROVENANCE.md) and
[packaging review](RELEASE_PACKAGING.md).

## Readiness decision

**NOT READY for public release of the complete distribution.**

The previous reproduced parser hang, 500-object capacity mismatch and concurrent
empty-scene desk race are fixed in the inspected code and covered by passing
regressions. Local-project saving is now reachable through More → Projects;
graphics failure/recovery, unit-aware property/spacing controls and keyboard
object selection are implemented. Inherited analytics and upstream support/
affiliate destinations were removed from the reviewed published page sources.

Fresh evidence: **189 unit tests in seven focused files passed, production build
passed, and 15 selected production Chromium tests passed**. No reproducible
failure was found in this selected verification. This is substantially stronger
technical readiness than November 7; it is not a full release-candidate sign-off.

The remaining P0 is **A-002: publication authorization/provenance**. The new ledger
explicitly leaves inherited code/design and asset rights unresolved. A ledger is
not authorization, and this audit does not assert that the assets are unlawful
or unlicensed. It records the absence of sufficient publication evidence.

After A-002 closes, release remains conditional on a current full check and
hosted CI result, legacy security-backport acceptance/maintenance, a suitable host
and staging verification, and explicit acceptance or remediation of the missing
drawer asset and documented device/accessibility limits. Version `1.0.0` and
passing focused checks alone do not establish those decisions.

## Scope, method and evidence boundaries

Compared all changes since the prior baseline, inspected new services/adapters,
security transformation, legacy parser integration, affected tests, entrypoints,
styles, build mappings and new release documents. Reassessed the unchanged
architecture, catalog, import, history, snapping, resource and persistence contracts
against their implementation and existing coverage. This is not a line-by-line
certification of historical vendor archives or visual certification of every model.

Evidence labels:

- **Fresh:** executed during this rerun, using existing dependencies and Node 24.22.1.
- **Source:** established by current code/configuration/file inspection.
- **Recorded:** earlier work's results; not automatically a fresh pass.
- **Unverified:** requires runtime/device, external-service or owner evidence.

The original audit constraints remain: no production/test edits, dependency
installation/upgrades, broad fixes or automatic full suite. Only the three audit
Markdown deliverables were edited. A fresh build and selected existing browser
tests materially checked the new user flows. Generated `dist/` and ignored test
outputs were refreshed. No deployment, performance benchmark or fresh advisory
registry query was performed. Missing tests are not proof of broken behavior.

## Change and closure register

“Closed” below applies to the identified scoped defect, not every possible related
workflow. “Pending acceptance” does not mean the user has already accepted it.

| ID    | Previous priority | Current disposition                                     | Evidence and remaining boundary                                                                                                                                                                                                                                                                                                                                              |
| ----- | ----------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A-001 | P0                | **Closed for bounded shared-input validation**          | `8134592`; `src/legacy/share-setup.js` validates length/count/shape/finite vectors/IDs before either inline planner mutates. Fresh `legacy-planners.test.js` covers both delimiters, truncated inputs, malformed query keys and preservation of scene/selection/height. The old `[ ` hang no longer reproduces in these tests. Async asset failure remains separate (A-020). |
| A-002 | P0                | **Open**                                                | New `RELEASE_ASSET_PROVENANCE.md` inventories shipped groups but explicitly withholds authorization pending evidence/owner decisions.                                                                                                                                                                                                                                        |
| A-003 | P1                | **Closed for explicit local save/open UI**              | `0f8a676`; `projectsDialog.js` binds named save/list/open/overwrite/delete with confirmations and inline errors. Fresh browser tests cover catalog/imported reload and quota/invalid-open rollback; Share now explains the local-project path in its own dialog. Autosave/export/relink are not implied.                                                                     |
| A-004 | P1                | **Closed**                                              | `bdf9855`; shared `requireCapacity` in `actions.js` checks modern add/import at commit. Fresh regressions cover 500/501 objects, racing adds, replacements at capacity, restores and release on failure. Capacity is not a performance guarantee.                                                                                                                            |
| A-005 | P1                | **Closed**                                              | `01fc1f5`; monotonically increasing desk-request token gives latest valid intent priority, plus generation/target checks and stale release. Fresh tests cover both load orders, latest failure, superseded failure, invalid requests, undo, delete and capacity.                                                                                                             |
| A-006 | P1                | **Closed for tested failure paths**                     | `661b19c`, `cb9a793`; guarded app/scene initialization and reverse cleanup, accessible fallback, loss suspension and recovery after a valid rendered frame. All nine graphics-failure browser tests passed. Physical GPU recovery remains unverified.                                                                                                                        |
| A-007 | P1                | **Open**                                                | Focused checks now pass, but no current full `npm run check` or hosted CI result was established. Block 03 and packaging checks are explicitly scoped.                                                                                                                                                                                                                       |
| A-008 | P1                | **Closed for inherited tracking/support configuration** | `ddc8dbe`; `pageSetup.js` removed, current HTML/source scan finds none of the old analytics IDs/loader calls, upstream support links or `tag=` parameters checked. About/contact now describe the fork while preserving attribution. No deployed-network claim.                                                                                                              |
| A-009 | P1                | **Mitigated; owner acceptance pending**                 | `8861c61`; hash-guarded whitespace backport in both canonical legacy engine files, same dev/build path. Fresh security/build tests pass. Original installed/vendor r116 and version-based advisory remain; release-owner decision/maintainer/follow-up not recorded.                                                                                                         |
| A-010 | P1                | **Mitigated; compatibility acceptance pending**         | Missing `drawerDesk` now gives an explicit modern error and is rejected before legacy mutation. Fresh tests verify preservation. The original asset is still absent; `V1_RELEASE_SCOPE.md` asks owner to accept that exact historical-link limit or restore it.                                                                                                              |
| A-011 | P1                | **Closed**                                              | `cb9a793`; numerical positions/dimensions and spacing now follow CM/IN. Fresh browser unit-switch tests verify no transform drift. Unfinished inspector/spacing drafts intentionally cancel on switching; this is the current explicit contract.                                                                                                                             |
| A-012 | P2                | **Open candidate/policy decision**                      | Monitor diagonals still convert with global measurement text; no always-inch exception. Existing measurement tests expect that conversion. Not an approved promise retroactively treated as a defect.                                                                                                                                                                        |
| A-013 | P1                | **Partially addressed; scope/review pending**           | `sceneObjectList.js` adds keyboard selection and deselection; fresh browser test passed. Mobile alert removed. No scene hierarchy/spatial descriptions or screen-reader/real-device acceptance; scope document records limits rather than granting acceptance.                                                                                                               |
| A-014 | P2                | **Open, impact unmeasured**                             | Aggregate active/history memory and main-thread/gesture work remain; no new benchmark or demonstrated leak.                                                                                                                                                                                                                                                                  |
| A-015 | P1                | **Local package verified; hosting pending**             | Fresh build produces 463 files / 1,214,206,675 bytes. Packaging record includes representative root/subpath checks. No selected capacity-compatible host, staging URL, production headers or promotion evidence.                                                                                                                                                             |
| A-016 | P2                | **Open**                                                | Linux CI still skips macOS baseline comparison or captures without comparing. Functional tests are not pixel approval.                                                                                                                                                                                                                                                       |
| A-017 | P2                | **Open**                                                | JavaScript contracts, shader text replacement and loader-parser integration remain; new legacy backport adds another deliberate pinned-source upgrade boundary.                                                                                                                                                                                                              |
| A-018 | P2                | **Closed for identified product/contributor copy**      | Welcome/tutorial now describe v1, units and local projects; questionable MX Master copy removed; README product-authoring guidance points to generated presentation cards. This is not certification of every product specification.                                                                                                                                         |
| A-019 | P3                | **Partially addressed by this rerun**                   | Three principal docs now describe HEAD. Older phase/import documents remain dated or stale; see residual documentation finding below.                                                                                                                                                                                                                                        |

The prior audit's three functional probes are now represented by permanent
regression tests. They were not rerun as deliberately failing probes against old
code. The security test separately reproduces the unpatched vendor-library defect
inside a bounded child process; that expected assertion is a passing regression,
not a failure in the generated patched distribution.

## Architecture and code quality

| Area                     | Current assessment                                                                                                                                                                                                                                                                                                   |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Stack                    | Vanilla JavaScript ES modules, modern Three.js 0.186.1 plus legacy 0.116.1 alias, Bootstrap/Popper and GSAP; Vite, Vitest, Playwright, ESLint and Prettier. No React, hooks, TypeScript/compiler or state framework. Pinned repository versions are not assertions of latest upstream releases.                      |
| State and transactions   | Store owns membership, live Three transforms own scene values, actions own mutations. History stores bounded checkpoints/retained identities, not a separate live scene-state system. New guards extend this design instead of introducing parallel state.                                                           |
| Boundaries               | Catalog/configuration and record validation stay independent of DOM/renderer. Projects dialog and object list are DOM adapters over existing services. `currentName` is dialog bookkeeping, not a durable project/dirty-state model.                                                                                 |
| Startup/cleanup          | Resources/services now register reverse cleanup progressively; partial failures release prior owners. Main entry presents readable failure state. Tests verify representative injected failures, not every potential mid-binder exception.                                                                           |
| Resource lifetime        | Immutable cached geometry/textures, independent catalog materials/skeletons, imported asset leases and exact release remain. History retains detached instances by design. No new leak established by this review.                                                                                                   |
| Rendering                | Idle/visibility scheduling, DPR cap 2, scene-vs-camera invalidation and renderer identity are preserved. Context loss now suspends scheduling across visibility changes and restoration waits for a valid frame. Hardware recovery is still unverified.                                                              |
| UI synchronization       | Numerical/spacing UI reads live values, guards stale drafts and uses canonical inches. Unit-switch policy intentionally discards unfinished inspector/spacing drafts; catalog draft conversion has its own preservation policy. Object-list membership follows store events.                                         |
| Complexity               | `createApp.js` and `createScene.js` grew cleanup/error paths; numeric panel grew unit/draft coordination; project dialog adds async storage/confirmation state. These are useful boundaries, but focused tests and explicit contracts matter more than speculative splitting. Long catalog files remain declarative. |
| Type safety and coupling | Runtime boundary validators are strong; internal contracts are informal JS. Shader chunk text matching, GLTFLoader parser wrapping and whole-file hash guarded r116 patching require focused upgrade checks. Incremental JSDoc/checkJs is sensible; a framework/renderer rewrite is not justified.                   |
| Legacy duplication       | Bounded input validation now protects both inline parsers. Legacy loading/disposal/rendering remain independent; modern transactional restore and demand rendering were not backported wholesale. Bootstrap compatibility CSS remains an intentional transition.                                                     |

## Remaining findings and release actions

Priority meanings remain P0 blocker, P1 important unless explicitly accepted,
P2 normally deferrable, P3 optional cleanup. S/M/L express relative complexity,
not time commitments. Resolved findings above keep their IDs for traceability.

### A-002 — Publication evidence and authorization (P0, L)

**Source:** `THIRD_PARTY_NOTICES.md` and `docs/RELEASE_ASSET_PROVENANCE.md`.
The ledger identifies inherited application/design rights, many models/textures,
font distributions and imagery without sufficient per-file authorization. Some
newer named models/icons have specific evidence; that does not clear the remainder.

**Impact:** the exact public distribution still lacks an accountable publication
basis. **Resolution:** obtain/record source, creator, permission/license, notices
and modifications for shipped content, or approve cleared alternatives/exclusions
with compatibility review. Do not infer licenses or silently remove originals.
**Release condition:** owner-approved file set with sufficient rights evidence;
this audit offers no legal ownership/infringement conclusion.

### A-007 — Full release-candidate verification (P1, M)

**Evidence:** fresh targeted checks pass, but `.github/workflows/ci.yml` was only
inspected locally; no current hosted run/full aggregate was verified. The earlier
full browser run in `CUSTOM_MODEL_IMPORT_REVIEW.md` had timeouts and passing reruns;
`V1_BLOCK03_QA.md` explicitly did not run the full suite. Its then-uncommitted-work
warning is historical: the unit/graphics changes are now committed in `cb9a793`.

**Impact:** regressions outside selected paths are not ruled out. **Resolution:**
run the repository's pinned clean-install release workflow, full lint/format/unit/
production e2e checks and inspect the hosted result. Investigate recurring timeouts
without hiding failures or refreshing visual baselines blindly. Record exact
candidate commit, platform, outputs and accepted exceptions.

### A-009 — Legacy advisory mitigation and ownership (P1, M)

**Fresh + source:** `scripts/legacy-three-security.js` validates whole-source
hashes and exactly one match for four replacements, then patches both engine URLs
through `scripts/legacy-site.js`. The fresh bounded security/semantic tests and
build tests pass. This is a concrete mitigation, not an unmodified vulnerable
runtime simply being declared safe.

**Residual:** npm/vendor originals remain r116; the recorded version advisory is
unsuppressed. A raw-checkout deployment or direct import of original files bypasses
the protected path. No new advisory scan or exhaustive consumer audit here.
**Resolution:** record acceptance of the narrow backport, an accountable maintainer,
upgrade follow-up and the requirement to publish fresh `dist/` and replace cached
engine URLs. `LEGACY_SECURITY_REVIEW.md` explicitly says acceptance is pending.
Do not treat passing tests as the owner's security decision.

### A-010 — Missing historical Drawer Desk (P1, S–M)

**Source + fresh tests:** the file `public/models/desks/regular_desk_1.glb` remains
missing. `modelLoader.js` reports it explicitly; the legacy validator rejects the
ID before scene mutation; modern staged restore preserves the previous scene.

**Impact:** the exact historical ID still cannot be restored, although failure is
now safe and clearer. **Resolution:** restore the authorized original and validate
its dimensions/appearance or explicitly accept/document the unsupported ID for v1.
Do not substitute a differently sized model or interpret a scope note as approval.

### A-013 — Accessibility/device scope after keyboard selection (P1, M)

**Fresh + source:** `sceneObjectList.js` exposes named pressed-state buttons and
deselection; browser selection/membership regression passed. Numerical editing,
removal and history now have an accessible selection entry. Desktop-only mobile
alert is gone. **Remaining:** no spatial/hierarchy descriptions, screen-reader
acceptance, physical mobile, Safari/Firefox or hardware-GPU certification.

**Impact:** basic keyboard capability is improved, but broad accessibility/device
claims remain unsupported. **Resolution:** perform scoped assistive/device review
or obtain explicit acceptance of the documented Chromium/WebGL2 and flat-list
limits in `V1_RELEASE_SCOPE.md`. No complete compliance claim is warranted.

### A-015 — Host capacity, staging and artifact identity (P1, M)

**Fresh:** build passes with **463 files / 1,214,206,675 bytes (1,157.96 MiB)**,
including originals and historical collections. `RELEASE_PACKAGING.md` documents
representative local root/subpath behavior, not a configured deployment. This audit
also exercises `/DeskSpacing.com/` through the selected browser tests.

**Impact:** local success does not establish capacity, cache/MIME/compression or
live share behavior on the eventual host. **Resolution:** choose a host that
accepts the exact package, or approve carefully reviewed reductions; stage the
same cleared artifact and verify live paths, notices, engine cache replacement,
headers and sharing. Publish only `dist/`, with no upstream CNAME.

Fresh tree SHA-256: `c24e82c2f30b5ea554baf5ea63419838d17e0994dd6e63956c24cc30ef6f37d2`
using the packaging document's path/NUL/file-hash/LF algorithm. Both pre-existing
output and this rebuild had that fingerprint. It differs from the recorded
`b55a405c...` despite matching file count/size; the historical discrepancy was not
explained here. Use the newly measured fingerprint for these test results and
reconcile the package record before promotion. No provider-limit claim was freshly
researched during this rerun; inspect the chosen provider's current terms/limits.

### Deferred findings

| ID / priority / complexity                                                        | Current evidence, impact and proposed resolution                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A-012 / P2 / S–M — Monitor diagonal policy**                                    | `catalogRenderer.js`, `measurementUI.js` and E/measurements still use generic conversion, including nominal monitor diagonals. Decide always-inch versus globally converted presentation explicitly; distinguish screen diagonal from physical model W/D/H and update search/copy/tests together. V2-001 now contains this remaining decision, not already-delivered unit controls.                                                                                                                                         |
| **A-014 / P2 / M–L — Aggregate resources/performance**                            | `history.js` snapshots all objects and retains assets for up to 100 entries; idle cache excludes active/history memory; importer parses on main thread; snapping prepares real geometry/signatures and UI reads on active frames. Source-level concerns, not measured regressions/leaks. Run documented workloads on real hardware before budgets/optimization (V2-005/V2-006).                                                                                                                                             |
| **A-016 / P2 / M — Visual CI coverage**                                           | `responsive.spec.js` skips its macOS pixel test elsewhere; `theme.spec.js` only captures non-darwin screenshots. Ubuntu CI does not compare approved pixels. Add reviewed Linux baselines or a macOS visual job; retain functional assertions. No fresh visual comparison in this audit.                                                                                                                                                                                                                                    |
| **A-017 / P2 / M — Informal contracts/engine coupling**                           | No compiler/static typecheck; renderer shader source matching, loader parser wrapping and new legacy whole-file patch guards need explicit compatibility ownership. Add focused contract/upgrade tests and optional JSDoc/checkJs without a second scene store or speculative rewrite.                                                                                                                                                                                                                                      |
| **A-019 / P3 / S — Stale phase/API documentation**                                | README import paragraph still directs local saving through the API; `CUSTOM_MODEL_IMPORTS.md` still calls project management API-only; Block 03's uncommitted warning is historical. This rerun updates only the requested three docs. Later refresh current usage guidance to More → Projects and label old QA records as dated evidence without rewriting their past results.                                                                                                                                             |
| **A-020 / P2 / M — Legacy async restore still lacks modern transactional parity** | `parseShareableString` now validates before reset, then clears and starts legacy `addDefaultPosRot`/primitive loads without staging/awaiting all resources. The repaired malformed-input boundary does not promise rollback on a valid record whose asset fetch later fails. User may get a partial legacy scene; native browser failure reproduction not run here. Add focused legacy failure/retry/rollback coverage and deliberate service convergence. This is retained design debt, not evidence A-001 remains broken. |
| **A-021 / P2 / S–M — Historical/demo packaging defects and extras**               | `public/models/3d/scene.gltf` declares relative `scene.bin` and `textures/Desk_Diffuse_baseColor.png`; those paths are missing under the `3d/` mount. Main catalog is unaffected; direct historical demo load can fail. Ledger also identifies `.DS_Store`/authoring files in output. Review references, sidecars, historical URL promises and rights before repair/exclusion. Do not bulk-delete model duplicates.                                                                                                         |

## Functional, UX and performance assessment

| Workflow                       | Result and limits                                                                                                                                                                                                                                                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add/replace/delete             | Captured target/placement and failure rollback remain. Capacity and latest-desk checks now cover original races. Catalog models retain authored positioning; no generic support constraints. Replacing at capacity is supported.                                                                                                        |
| Numeric editing and dimensions | Position/dimensions/clearance follow selected CM/IN; rotations remain degrees. Canonical scene values and history survive switching. Unfinished numeric/spacing drafts cancel explicitly; catalog drafts preserve canonical entries. Monitor policy remains separate. Catalog GLB resizing still read-only; import scaling is API-only. |
| Selection and camera           | Existing raycast/root/locked-desk behavior plus flat keyboard list; same live renderer/camera. Floors are now selectable through list, even though excluded from picking. No hierarchy, multiselect or frame-selected.                                                                                                                  |
| Undo/redo                      | Shared bounded history covers add/delete/replace/resize/spacing/import/restore. Scene objects are retained, not cloned into an independent state model. Camera/preferences/project-file deletion are outside scene history; history is session-only.                                                                                    |
| Snapping                       | Grid, magnetic and desk/floor surface resolver unchanged. Existing tests cover precedence, Alt, cancellation and exact numeric bypass. Not collision/physics/arbitrary stacking. No fresh snapping-specific browser suite in this rerun.                                                                                                |
| Projects and sharing           | Visible named local save/open/overwrite/delete, modal confirmation, quota/invalid-restore protection and inline sharing errors verified. Missing assets show placeholders; relink/retry remains API-only. No autosave, dirty-state indicator, portable export or cloud sync.                                                            |
| Graphics failures              | Readable focusable fallback, reverse initialization cleanup and context-loss suspension tested through injected failures/events. Reload is not recovery of unsaved work; physical GPU failures remain unverified.                                                                                                                       |
| UI/theme/responsiveness        | Modern shared tokens/disclosures/dialogs remain; project panel and object list extend them. Current units/help/support messaging improved. Full theme baselines, narrow device matrix and visual appearance were not rerun.                                                                                                             |
| Build/package                  | Fresh build succeeds with notices and hash-guarded engine backport; relative-path browser tests pass. Distribution size and rights/host requirements remain operational gates.                                                                                                                                                          |

No new benchmark, startup/FPS speedup, physical VRAM result or large-scene guarantee
is claimed. Fresh build reports planner bundle **1,021.07 kB / 240.26 kB estimated
gzip**, which is a build output statistic, not startup performance. Historical
`docs/PERFORMANCE.md` and raw JSON describe earlier optimization runs, not current
complex-scene certification. Demand rendering, explicit shadow invalidation,
DPR cap, caching and import resource budgets remain strengths; fixed 4096² shadows,
active/history memory and main-thread work remain measurement targets.

## Validation ledger

| Check                        | Result and boundary                                                                                                                                                                                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Baseline/history             | Clean worktree before audit; nine commits after previous baseline; HEAD `bc506616...`. Inspected changed code/tests and new release documents.                                                                                                                              |
| Toolchain                    | Existing `/Users/fredericoseelowsantos/.nvm/versions/node/v24.22.1/bin/node` reports `v24.22.1`; no npm ci/install/upgrade in this audit.                                                                                                                                   |
| Focused units                | **189 passed / 7 files**: legacy planners, legacy security, packaging, actions, history, imports, numerical transforms. Includes bounded malformed-input/security probes and transactional/capacity/concurrency regressions.                                                |
| Production build             | **Passed** with pinned runtime and existing dependencies. Refreshed ignored `dist/`; 463 files / 1,214,206,675 bytes. Both emitted legacy engines checked against the exact transformer output.                                                                             |
| Selected production Chromium | **15 passed**, one worker, `/DeskSpacing.com/`, existing installed Chromium/SwiftShader. One keyboard-list case, all nine graphics-failure cases, one numeric unit-switch case, one spacing unit-switch case, three project UI cases.                                       |
| Browser environment          | First attempt blocked by sandbox `listen EPERM` on localhost:4173; approved outside-sandbox rerun passed. This was an environmental startup failure, not an application test failure. No Chromium installation.                                                             |
| Source/path review           | Old tracking/support patterns absent from active/retained HTML and src scan; missing drawer still confirmed through mounted path. Historical demo sidecars remain missing. No new asset audit/optimizer writer run.                                                         |
| Recorded evidence            | Block 03 reports focused UI/graphics/unit integration and visuals; security review records earlier 112 units/11 browser checks; packaging review records eight representative production cases and root MIME checks. These are dated evidence, not extra fresh test counts. |
| Documentation QA             | Scoped Prettier, stable ID/count/link checks and diff whitespace check. Exactly the three requested Markdown files changed in tracked source.                                                                                                                               |
| Not performed                | Full npm check, full unit/e2e suites, full lint, npm ci, new dependency advisory scan, benchmark, exhaustive binary/visual/rights review, real GPU/context loss, physical mobile, screen reader, Safari/Firefox, hosted CI inspection or staging/deployment.                |

Focused commands (select Node 24.22.1 on PATH first):

```sh
node node_modules/vitest/vitest.mjs run \
  tests/unit/legacy-planners.test.js tests/unit/legacy-three-security.test.js \
  tests/unit/build.test.js tests/unit/state-actions.test.js \
  tests/unit/history.test.js tests/unit/model-imports.test.js \
  tests/unit/numerical-transforms.test.js
npm run build
node node_modules/@playwright/test/cli.js test \
  tests/e2e/graphics-failure.spec.js tests/e2e/projects-ui.spec.js \
  tests/e2e/numerical-transforms.spec.js tests/e2e/precise-spacing.spec.js \
  tests/e2e/editor-ui.spec.js \
  --grep 'graphics-failure|catalog project saves|imported project reopens|invalid data and quota|unit switching cancels|spacing follows|keyboard object list' \
  --reporter=list
```

## Minimum remaining release checklist

1. **A-002:** establish rights evidence and owner authorization for the exact file
   set. This is the remaining P0; no code rewrite closes it.
2. **A-009/A-010/A-013:** record explicit acceptance or remediation of the r116
   backport/version advisory and maintenance plan, unavailable historical drawer
   ID, and device/assistive scope. Existing review notes request decisions; they
   are not acceptance records.
3. **A-007:** obtain a clean current full release-candidate check and hosted CI
   evidence; review approved visual changes and any reproducible failures.
4. **A-015:** select a capacity-compatible host, reconcile the artifact fingerprint,
   stage only approved `dist/`, verify live root/subpath assets/notices/MIME/cache/
   compression and local-project/share flows, then record promotion approval.
5. Release notes must accurately distinguish explicit browser-local saving from
   backup/autosave/cloud support and identify remaining legacy/device limits.

The repaired parser, capacity, desk-intent, local-save, graphics, units and
analytics issues are no longer assigned as unfinished implementation. Defer room
modeling, Photo Mode, richer products, renderer research and optional framework
work to the [updated v2 backlog](V2_REQUIREMENTS.md).
