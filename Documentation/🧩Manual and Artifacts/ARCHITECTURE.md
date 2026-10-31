# Architecture — CAPTURE.FolderScanner

## Use
Nothing to build: `index.html` (with `folderCount.js`) is served as is. The functions this repository used to copy run inside the Scanalyzer:

| Was here | Lives at (under `PODS/POD.THIN/Softapps/`) | How it runs |
|---|---|---|
| `main.rs` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/folder_scanner_rs/src/main.rs`](../../../../SCANALYZER_SUITE/SCANALYZER.Like.audio/folder_scanner_rs/src/main.rs) | compiled into `apkaudio_folder_scanner` (`cargo build` in `folder_scanner_rs`) |
| `file_sorter.rs` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/graphics_suite_rs/src/file_sorter.rs`](../../../../SCANALYZER_SUITE/SCANALYZER.Like.audio/graphics_suite_rs/src/file_sorter.rs) | compiled into `apkaudio_graphics_suite` (`cargo build` / `cargo test` in `graphics_suite_rs`; server default `127.0.0.1:26303`) |
| `sidecar_generator.py` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/sidecar_generator.py`](../../../../SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/sidecar_generator.py) | run as a batch CLI from `PROCESSORS.sidecar_tools/` |
| `merge_split_folders.py` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/merge_split_folders.py`](../../../../SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/merge_split_folders.py) | run as a batch CLI from `PROCESSORS.sidecar_tools/` |

## Files
| File | What it is |
|---|---|
| `display.json` | Launch-grid manifest (Scanalyzer `1 · Scan`, stage 10): `entry: index.html`, a description of what the page does. No `topic` (it publishes nothing), no `kind`/`class`/`autostart`. |
| `index.html` | A browser page of its own (not a copy): pick a folder and it lists the sub-folders with their file counts, badged by family prefix. `SOFTAPPS.Launcher/index.html` opens it as "Folder-ScanAnalyzer". It writes nothing. |
| `folderCount.js` | The page's counting rule, pure (no DOM): `FolderCount.countFolders(paths)`. Tested by `node --test tests/*.test.js`. |
| `README.md` | The pointer. |

The Scanalyzer repo still links this folder in as the symlink `SCANALYZER.Like.audio/01_CAPTURES/CAPTURE.FolderScanner`. That link is Scanalyzer's to remove (handoff filed 2026-10-30); this page needs no other repo's path — the Launch Pad reaches it by its own `display.json`.
