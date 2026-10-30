# CAPTURE.FolderScanner

> 🔍 **Folder Scanner & Library Classifier** — stages 1 and 2 of Scanalyzer's Folder-ScanAnalyzer (walk a tree into one catalog, then write a metadata sidecar beside every file), plus the intake merger and the graphics suite's tag-and-sort indexer, kept as their own repository in the APK.audio Softapps suite.

---

## 🧩 Architectural Role
* **Family**: CAPTURE (Scanalyzer extractors)
* **Category**: Extractor — file-system corpus walk, catalog and sidecars
* **Pipeline Stage**: Scanalyzer `1 · Scan`, stage `10` (from `display.json`); Folder-ScanAnalyzer stages 1 (`main.rs`) and 2 (`sidecar_generator.py`), with stage 3 being `CAPTURE.OCR`'s `ocr_sidecar.py`

---

## ⚙️ Repository Overview
No build file. Every source here is a byte-identical copy of a file in **Scanalyzer.Like.audio** (`APK:Softapps/SCANALYZER_SUITE/SCANALYZER.Like.audio/`), which is where it is built:

| File | Built / run from | What it does |
|---|---|---|
| `main.rs` | `folder_scanner_rs/src/main.rs` → binary `apkaudio_folder_scanner` | **Stage 1.** `apkaudio_folder_scanner <TARGET_DIR> <CATALOG_JSON>` (both required, no defaults; exit 2 otherwise). Walks the tree with `walkdir` (skipping only sidecars and the catalog itself), builds one `FileRecord` per file on rayon's pool (name, relative path, extension, size, `is_image`, `is_manual` / `special_flag: MANUAL_DOCUMENT` when the name contains "manual", filename word tokens), times three sorts of the records (radix by size, merge by extension+size, rayon-parallel quicksort by name) and writes one `DatasetCatalog` JSON (totals, extension counts, filename word frequencies, records). Never opens a file's content. |
| `sidecar_generator.py` | `PROCESSORS.sidecar_tools/sidecar_generator.py` | **Stage 2.** `python3 sidecar_generator.py <TARGET_DIR>`: for every file under the target (16 worker threads), writes `<file>.exif.json` beside images (size, mtime, tokens, dimensions, mode, decoded EXIF) or `<file>.meta.json` beside everything else. A sidecar newer than its source is left alone. Needs Pillow. |
| `merge_split_folders.py` | `PROCESSORS.sidecar_tools/merge_split_folders.py` | **Intake, before stage 1.** `python3 merge_split_folders.py [--inner NAME] [--dry-run] <pattern> <target>` merges a corpus that arrived split across many sibling folders (e.g. a Google Takeout). **Destructive:** moves files, deletes drained folders, and on a name collision keeps the larger file. Run `--dry-run` first. |
| `file_sorter.rs` | `graphics_suite_rs/src/file_sorter.rs` (binary `apkaudio_graphics_suite`) | `FileSorter::index_and_sort(dir, sort_key)`: walks a folder, builds an in-memory sidecar per file (file, plugin, OCR, image, metadata tags — calling the CAD, CDR, DOCX, DXF, PSD and WordPress plugins), groups records by tag and benchmarks sorts. Reached by `apkaudio_graphics_suite index-sort --dir <DIR> [--sort-by size]` and by `GET /api/catalog` on the graphics-suite server (default `127.0.0.1:26303`), which walks the server's `--scan-root`. |
| `index.html` | — | A browser page: pick a folder (`<input webkitdirectory>`) and "Start Directory Scan" lists its sub-folders with their file counts, badged by the name's family prefix, all counted from the picked files. It writes no sidecars, and `display.json` does not point at it. |

Checked on 2026-10-30: `folder_scanner_rs` builds and catalogues a scratch tree correctly; `sidecar_generator.py` writes `.meta.json` recursively; `merge_split_folders.py --help` matches the usage above; `cargo check` of `graphics_suite_rs` passes.

`display.json` declares topic `APK.audio/Gui/Display/SCANALIZER_Extractor_FolderScanner` and no `app`; nothing here publishes on the bus.

---

## 🚀 Usage & Integration
* **Web Portal Entry**: none of its own (no `app` key in `display.json`); the catalog is browsed through Scanalyzer.Like.audio.
* **Remote Repository**: https://github.com/LikeDotAudio/APK.softapp.CAPTURE.FolderScanner
* **Also linked as**: `SCANALYZER.Like.audio/01_CAPTURES/CAPTURE.FolderScanner` (symlink). To change behaviour, edit the Scanalyzer copies, then run `python3 01_CAPTURES/sync_copies.py --write` there (the root `scanalyzer.yml` runs `--check`).

Typical order: `merge_split_folders.py --dry-run …` (only for split exports) → `apkaudio_folder_scanner <dir> <catalog.json>` → `sidecar_generator.py <dir>` → `ocr_sidecar.py <dir>`.

---

## 🧭 Philosophy
1. **No guessed targets.** Every tool takes its directory (and the scanner its output path) as a required argument; the ported originals defaulted to `../..` or one client's corpus and walked the wrong tree (`main.rs` header and usage, `sidecar_generator.py` and `merge_split_folders.py` docstrings).
2. **Stages own one thing each.** Stage 1 never opens content, stage 2 never reads pixels beyond size and mode, OCR and vectorising are stage 3 (`main.rs` header, `sidecar_generator.py` docstring).
3. **Sidecars beside the source, cached by mtime.** A second pass over a large corpus is cheap; touching a source re-analyses it (`sidecar_generator.py` `Must not: re-do work`).
4. **Do not count your own output — and only your own.** Re-runs skip exactly the sidecar suffixes `.exif.json`, `.meta.json`, `.ocr.json` (and stage 1 skips its own catalog file); any other `.json` in the corpus is catalogued and gets a sidecar like every file (`main.rs` `SIDECAR_SUFFIXES`/`is_sidecar`, `sidecar_generator.py` `is_sidecar`).
5. **Destructive tools say so and offer a dry run.** The merger moves and deletes by design, because the export will not fit twice, and ships `--dry-run` (`merge_split_folders.py`).
6. **Keep going on errors.** Unreadable directory entries are skipped by the walk, a file that fails is counted as an error and the batch continues, and a catalog that cannot be written is a named error (`main.rs`, `sidecar_generator.py`).

Where it falls short: the stage-1 directory walk is a single `walkdir` iterator; only the per-file pass and the name sort run on rayon's pool (`scan_directory`, `parallel_quicksort`).

## 📚 Documentation
The wiki — principles, architecture, delivery — starts at [Documentation/README.md](Documentation/README.md).

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-10-30 12:51 EDT — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
