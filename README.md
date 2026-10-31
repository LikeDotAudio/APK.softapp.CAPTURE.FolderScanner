# CAPTURE.FolderScanner

> 🔍 **Folder Scanner & Library Classifier** — retired to a pointer. The code this repository used to carry lives, and is built, in **Scanalyzer.Like.audio**; there is no second copy here any more.

📚 **Wiki:** [Documentation/README.md](Documentation/README.md) — [principles](Documentation/%F0%9F%8F%9BPhilosophy/PRINCIPLES.md), [architecture](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/ARCHITECTURE.md), [delivery](Documentation/%F0%9F%8C%8DPublishing/DELIVERY.md).

---

## Where the code is
Until 2026-10-30 this repository held byte-identical copies of Scanalyzer source with no build of its own, kept in step by a sync script; copies drifted twice (`ocr.ts`, `svgConverter.ts`). The copies were removed (LOOSE-capture-capture-document). Edit, build and test the originals — paths under `PODS/POD.THIN/Softapps/`:

| Was here | Lives at | How it runs |
|---|---|---|
| `main.rs` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/folder_scanner_rs/src/main.rs`](../../SCANALYZER_SUITE/SCANALYZER.Like.audio/folder_scanner_rs/src/main.rs) | compiled into `apkaudio_folder_scanner` (`cargo build` in `folder_scanner_rs`) |
| `file_sorter.rs` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/graphics_suite_rs/src/file_sorter.rs`](../../SCANALYZER_SUITE/SCANALYZER.Like.audio/graphics_suite_rs/src/file_sorter.rs) | compiled into `apkaudio_graphics_suite` (`cargo build` / `cargo test` in `graphics_suite_rs`; server default `127.0.0.1:26303`) |
| `sidecar_generator.py` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/sidecar_generator.py`](../../SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/sidecar_generator.py) | run as a batch CLI from `PROCESSORS.sidecar_tools/` |
| `merge_split_folders.py` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/merge_split_folders.py`](../../SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/merge_split_folders.py) | run as a batch CLI from `PROCESSORS.sidecar_tools/` |

### What is still here
| File | What it is |
|---|---|
| `display.json` | Launch-grid manifest (Scanalyzer `1 · Scan`, stage 10): `entry: index.html`, a description of what the page does. No `topic` (it publishes nothing), no `kind`/`class`/`autostart`. |
| `index.html` | A browser page of its own (not a copy): pick a folder and it lists the sub-folders with their file counts, badged by family prefix. `SOFTAPPS.Launcher/index.html` opens it as "Folder-ScanAnalyzer". It writes nothing. |
| `folderCount.js` | The page's counting rule, pure (no DOM): `FolderCount.countFolders(paths)`. Tested by `node --test tests/*.test.js`. |

Nothing here publishes on the bus.

* **Remote Repository**: https://github.com/LikeDotAudio/APK.softapp.CAPTURE.FolderScanner
* **Also linked as**: The Scanalyzer repo still links this folder in as the symlink `SCANALYZER.Like.audio/01_CAPTURES/CAPTURE.FolderScanner`. That link is Scanalyzer's to remove (handoff filed 2026-10-30); this page needs no other repo's path — the Launch Pad reaches it by its own `display.json`.

## 📚 Documentation
The wiki — principles, architecture, delivery — starts at [Documentation/README.md](Documentation/README.md).

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-10-30 12:51 EDT — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
