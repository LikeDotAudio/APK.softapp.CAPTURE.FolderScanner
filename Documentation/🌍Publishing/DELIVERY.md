# Delivery — CAPTURE.FolderScanner

## Build and test
No build: the page is served as is. Test: `node --test tests/*.test.js` (the counting rule in `folderCount.js`). The retired Scanalyzer code is built and tested in `SCANALYZER_SUITE/SCANALYZER.Like.audio/` — see that repo's DELIVERY page; the APK.audio root's `.github/workflows/scanalyzer.yml` runs its suites. `.apk.scripts/smoke.py` (root) checks only that HEAD is on origin — see [SMOKE.md](../%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md).

## Where it lands
The folder is copied with the Softapps tree into the WEB.Frontend-Assets image and uploaded to `https://apk.audio/APK:Softapps/CAPTURE/CAPTURE.FolderScanner/`; the Launch Pad opens `index.html`, the `entry` its `display.json` names.

## Not automated
Nothing to automate: there is no copy left to keep in step.

Repository: `https://github.com/LikeDotAudio/APK.softapp.CAPTURE.FolderScanner`

## Delivered from the 2026-10-30 audit
- **Manifest says what the page does** — `display.json` `description` now describes the browser-side sub-folder counter (no Rust walk, no sorter, no sidecars here); the unused `topic`, `kind`, `class` and `autostart` are gone and `entry: index.html` names the page. The tile is part of the APK:OS Launch Pad (WEB.OsApi walker). Verified: `python3 -m json.tool display.json`; walker reads `entry` via `declared_entry_file` (server.py).
- **Counting rule is tested** — the page's counting moved into `folderCount.js` (pure, no DOM, loaded by `index.html`); `tests/folderCount.test.js` covers the empty pick, grouping, sort, family badge and loose files. Verified: `node --test tests/*.test.js` → 2/2 pass.
- **No dependency on Scanalyzer's path** — the Launch Pad reaches this page through its own `display.json`; README/ARCHITECTURE name Scanalyzer's `01_CAPTURES/CAPTURE.FolderScanner` symlink as Scanalyzer's to remove (handoff filed to SCANALYZER.Like.audio).
- **Colours from the shared palette** (also SDK/contracts **WS-07** hard-coded accent) — `index.html` links `/FrontEnd/shared/apk-palette.css` (W09) and `/APK:OS/vendor/apk-contracts/apk-tokens.css`; its local names map onto `--surface`, `--surface-raised`, `--accent`, `--accent-tint`, `--on-accent`, `--text`, `--text-muted`, `--border`, and the done line uses `--apk-state-good`. No hex left in the page (`grep '#[0-9a-f]{6}' index.html` → 0; no `#f4902c`, no `rgba(244,144,44…)`). It now also follows a light OS theme (the shared palette's `prefers-color-scheme`).
- **No inbound symlink** (final round) — SCANALYZER.Like.audio removed `01_CAPTURES/CAPTURE.FolderScanner` (handoff done, SCANALYZER 1dc4f43); README/ARCHITECTURE no longer mention it and nothing outside this repo depends on its path.

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`256b8b9`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`4059539`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`d75dc20`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`770ce4c`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`2963f7b`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`abc1a9f`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`effa180`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`0d9dbf5`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
