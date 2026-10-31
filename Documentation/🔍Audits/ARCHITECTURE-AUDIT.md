# 🔍 Architecture audit — CAPTURE.FolderScanner (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
A pointer repo plus one small browser page: `index.html` (inline CSS, DOM script) plus `folderCount.js` (its pure counting rule, node-tested) lets the user pick a folder and lists its sub-folders with file counts, badged by family prefix; it writes nothing and talks to nothing. The real folder scanner, file sorter and sidecar tools live in SCANALYZER.Like.audio (copies retired 2026-10-30).

Sampled: every tracked file (`index.html`, `display.json`, README).

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| OS shell / WEB.OsApi walker | `display.json` (`group: Scanalyzer`, `subGroup: 1 · Scan`, `stage: 10`, `entry: index.html`) | Conformist |
| SOFTAPPS.Launcher | opens `index.html` as "Folder-ScanAnalyzer" (per README) | Customer |
| SCANALYZER.Like.audio | README links to its `folder_scanner_rs`, `graphics_suite_rs`, `PROCESSORS.sidecar_tools`; Scanalyzer symlinks `01_CAPTURES/CAPTURE.FolderScanner` to this folder (removal handed off) | — (pointer; symlinked into) |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 2 | The page is self-contained (browser File API only) and reached by its own manifest; Scanalyzer's inbound symlink is the one tie left (handoff filed). |
| Boundary Integrity | 3 | Nothing external to wrap; the page reads only what the user hands it. |
| Duplication Control | 2 | Code copies were removed; the page still carries its own inline palette (waiting on the shared palette, W09). |
| Testing & Contracts | 3 | `node --test tests/*.test.js` covers the counting rule; `display.json` names only what is there. |
| Change management | 3 | `display.json` describes the page that is here; no dead topic or unused fields. |
Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good — duplication retired.** The [README](../../README.md) records that byte-identical Scanalyzer copies drifted twice (`ocr.ts`, `svgConverter.ts`) and were removed; it now points to the single originals.
2. **Good — no fabrication.** [folderCount.js](../../folderCount.js) counts only the paths from `<input webkitdirectory>` and [index.html](../../index.html) renders with `textContent` (no HTML injection from file names).
3. **Symlinked into another repo — waiting on SCANALYZER.Like.audio (handoff filed).** `SCANALYZER.Like.audio/01_CAPTURES/CAPTURE.FolderScanner` still links this folder in; nothing here depends on it.
4. **Local theme — waiting on foundation W09.** `index.html:8-15` declares `--bg-color`, `--accent-color` etc. with hex literals; the shared `apk-palette.css` is not published yet.
