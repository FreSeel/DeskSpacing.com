# DeskSpacing repository size audit

29 November 2026 · Baseline `50708f7` · MB and GB are decimal.

The production build fell from **1,250.1 MB to 872.5 MB** after removing 172
unused files. A selective history rewrite tested in an isolated clone took the
Git object store from **1,139.3 MB to 422.2 MB**, a saving of **717.1 MB (63%)**.
A conservative rewrite that keeps older revisions of current asset names
measured **666.9 MB**. The working repository and GitHub refs have their original
history.

| Measurement                                    |   Baseline | Asset cleanup | Conservative rewrite | Preferred rewrite |
| ---------------------------------------------- | ---------: | ------------: | -------------------: | ----------------: |
| Tracked checkout, file bytes                   | 1,250.9 MB |      873.4 MB |             873.4 MB |          873.4 MB |
| Published `dist/`, file bytes                  | 1,250.1 MB |      872.5 MB |             872.5 MB |          872.5 MB |
| Unique reachable blobs, uncompressed           | 2,773.7 MB |    2,773.7 MB |           1,856.1 MB |          900.3 MB |
| Isolated Git object store, packed plus indexes | 1,139.3 MB |    1,139.3 MB |             666.9 MB |          422.2 MB |

The checkout baseline excludes local dependencies, Git metadata and generated
files. `git-sizer`, `git count-objects`, `git filter-repo --analyze` and per-blob
pack data cover all 40 local refs (130 commits, 5,423 reachable blobs).
The rewrite trials cover the 16 local heads, including the one local-only
branch alias, and took place after an isolated asset-cleanup commit. The original
local `.git` occupied 1,146.5 MB of file bytes. GitHub's repository API reported
`size: 1102599` KB. The asset-cleanup column shows history before rewriting, at
the displayed precision. [GitHub repository](https://github.com/FreSeel/DeskSpacing.com)

## What used the space

- GLBs made up 1,186.7 MB of tracked files and 2,273.9 MB of distinct raw
  historical blobs. Keyboard color variants and repeated model exports dominate.
  The original BenQ ScreenBar Halo GLB alone was 49.9 MB.
- The same Three.js package tree was committed under `three/`,
  `node_modules/three/` and `vendor/three/`. Blobs exclusive to those dependency
  locations and the rest of `node_modules/` consumed 424.5 MB raw and 307.8 MB
  in the baseline pack. Git deduplicated identical blobs across those paths.
- 4,318 blobs occurred only at paths absent from the original tip. This group
  includes obsolete package files, renamed asset paths and genuinely deleted
  assets. For example, the retired full-size RGB keyboard path alone had
  41.8 MB of revisions. The audit found 20 groups of byte-identical current
  assets, representing 35.1 MB of repeated checkout bytes.
- There were no committed `dist/`, build-output, coverage or Playwright report
  trees. Local `dist/` and `node_modules/` were ignored. All non-default branches
  were already ancestors of `master`, so dropping them would recover zero
  reachable bytes. GitHub advertised zero tags and all 15 branch tips matched
  the local remote-tracking refs.

The [audit inventory](./REPOSITORY_SIZE_INVENTORY.md) lists the two top-30
rankings, storage groups, retired blobs, duplicates and every removed file.

## Application changes and remaining opportunities

- Removed 113 GLBs, 56 images and three empty placeholders after checking the
  catalog, retained HTML and dynamically constructed preview names, tests,
  asset mounts, glTF sidecars and attribution. Removed the three emptied asset
  mounts. Retained model files, authored transforms, product IDs and legacy
  HTML routes were kept byte for byte where applicable.
- CI now checks the built site against the 1,000,000,000-byte Pages limit.
  `.gitignore` covers the historical package dump locations and temporary
  editor files in addition to the existing build and dependency exclusions.
- Regenerated the five existing optimized startup GLBs in a copy. The original
  29.1 MB produced 14.6 MB of verified copies with exact vertex attributes,
  transforms, material factors and decoded texture pixels. The regenerated
  files matched the existing ones. Welding identical vertices and using the
  existing Meshopt decoder is the lowest-dependency path for further work.
  Originals and the optimized copies both count toward `dist/` today.
- Draco needs a configured decoder and geometry validation, especially with
  quantization. KTX2/Basis needs a transcoder and per-material visual checks.
  Extending Meshopt or lossless WebP would also require checking any URLs
  shared with the retained r116 planners. Keep originals and attribution in
  any later compression trial. [Three.js GLTFLoader documentation](https://threejs.org/docs/pages/GLTFLoader.html)
- The retained GLBs embed 131.7 MB of image data, including 18.1 MB repeated
  across separate files. A lossless WebP sample on the BenQ ScreenBar, coffee
  cup and Mac Studio preserved decoded RGBA and saved 23.1 MB of image payload
  in total. This is an estimate for a future build change. Git pack savings
  and legacy compatibility would need separate validation.

## Reproduce the isolated rewrite

Use a clean checkout with the asset removal committed. The plan generator reads
all clone refs and emits exact object IDs. It protects every blob at the release
tip, notice and README paths, and the historical `regular_desk_1.glb` recovery
candidate. Every recorded path of a removable blob must be in an obsolete
dependency tree or an audited asset location. The additional flag removes older
bytes of models and images even when their filenames survive in the release.
Omit the flag for the conservative trial.

```sh
source_repo=$PWD
trial_dir=$(mktemp -d)
git clone --bare --no-local "$source_repo" "$trial_dir/rewrite.git"
python3 "$source_repo/scripts/history-cleanup-plan.py" \
  "$trial_dir/rewrite.git" master --drop-superseded-assets \
  > "$trial_dir/strip-blobs.txt"
wc -l "$trial_dir/strip-blobs.txt"
git -C "$trial_dir/rewrite.git" count-objects -vH
git -C "$trial_dir/rewrite.git" -c pack.threads=2 filter-repo \
  --strip-blobs-with-ids "$trial_dir/strip-blobs.txt" \
  --prune-empty never --prune-degenerate never
git -C "$trial_dir/rewrite.git" fsck --full
git -C "$trial_dir/rewrite.git" count-objects -vH
test "$(git -C "$trial_dir/rewrite.git" rev-parse 'master^{tree}')" = \
  "$(git -C "$source_repo" rev-parse 'master^{tree}')"
```

The conservative and preferred manifests contained 4,118 and 4,292 blob IDs.
The baseline pack attributed 477.7 MB and 748.6 MB to those objects. The net
measured savings were 472.4 MB and 717.1 MB because repacking changes delta
bases. A wider-window repack of the conservative clone grew it to 695.2 MB.
Both filtered clones passed `git fsck`, retained every branch and all 122
commits including the cleanup commit, and had an identical release tree to
their input. All mapped parents, authors and committers also matched.
[git-filter-repo documentation](https://github.com/newren/git-filter-repo/blob/main/Documentation/git-filter-repo.txt)

Keep an unmodified offline backup of the old refs and assets before any
approved rewrite. Commit IDs and links to old commits can change, and past
checkouts can lose dependency files or earlier asset revisions. External links
directly to retired assets can return 404. Existing clones
would need to be refreshed to avoid reintroducing the old history. GitHub's
storage figure and fork-detachment eligibility must be checked separately after
an approved migration. The self-service flow also requires a public fork with
no child forks and can discard GitHub metadata. [GitHub fork detachment](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/detaching-a-fork)

## Validation

- `npm run check` passed lint, formatting, all 357 unit tests and all 148
  Chromium tests. `npm run assets:audit` and `npm run assets:optimize` passed.
- Production built successfully in the workspace and the preferred rewrite
  checkout after `npm ci`. Both builds published identical files.
  The build has `.nojekyll`, the original routes under `/DeskSpacing.com/`,
  and 127.5 MB of headroom under the published-site limit.
  [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- Chromium loaded 124 of 125 model IDs through the production planner with
  renderable meshes and finite transforms. The existing `drawerDesk` error
  remains. The historical same-named file was preserved for investigation.
  All available model paths and all catalog textures and thumbnails resolved
  with exact case. The retained `3d/scene.gltf` demo copy already lacked its two relative
  sidecars. The root demo's sidecars still resolved.
- Three runs per build with the existing Chromium profiler measured median
  ready times of 2.016 s and 2.025 s and zero idle renders. Its starter-dialog
  dismissal was made conditional in a temporary script so it could work with
  today's startup behavior. The comparison found zero changed pixels in the
  704 × 736 default scene and equal transforms and camera settings.
- The notices, retained vendor license and attribution files, and published
  dependency license files were preserved. The documented redistribution gaps
  and legacy npm advisory remain open. Browser verification covers desktop
  Chromium with emulated views. Physical mobile, Safari and Firefox remain
  unverified.
