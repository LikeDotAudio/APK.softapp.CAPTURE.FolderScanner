# Architecture — CAPTURE.FolderScanner

## Use
Typical order on a corpus (run from the Scanalyzer originals, where they build):

```bash
python3 merge_split_folders.py --dry-run '<pattern>' <target>   # only for exports split across folders
apkaudio_folder_scanner <TARGET_DIR> <CATALOG_JSON>              # stage 1 (cargo build in folder_scanner_rs)
python3 sidecar_generator.py <TARGET_DIR>                         # stage 2 (needs Pillow)
python3 ocr_sidecar.py <TARGET_DIR>                               # stage 3, CAPTURE.OCR
```

`apkaudio_graphics_suite index-sort --dir <DIR> [--sort-by size]` and `GET /api/catalog` on the graphics-suite server reach `file_sorter.rs`.

## Files
| File | Original | What it does |
|---|---|---|
| `main.rs` | `folder_scanner_rs/src/main.rs` | **Stage 1.** Walks the tree (`walkdir`), skipping sidecars and the catalog; builds one `FileRecord` per file on rayon (name, relative path, extension, size, `is_image`, `is_manual` / `MANUAL_DOCUMENT`, filename tokens); times radix, merge and parallel quick sorts; writes one `DatasetCatalog` JSON (totals, extension counts, top-50 word frequencies, records). Tests: `cargo test` (2). |
| `sidecar_generator.py` | `PROCESSORS.sidecar_tools/sidecar_generator.py` | **Stage 2.** `<file>.exif.json` beside images (size, mtime, tokens, dimensions, mode, EXIF), `<file>.meta.json` beside everything else; 16 threads; mtime cache. |
| `merge_split_folders.py` | `PROCESSORS.sidecar_tools/merge_split_folders.py` | **Intake.** Merges sibling split folders; moves files, deletes drained folders, keeps the larger file on a collision. |
| `file_sorter.rs` | `graphics_suite_rs/src/file_sorter.rs` | `FileSorter::index_and_sort(dir, sort_key)` (line 71): in-memory sidecar per file via the CAD, CDR, DOCX, DXF, PSD and WordPress plugins, grouped by tag, sorts benchmarked. |
| `index.html` | — | Browser page: pick a folder (`webkitdirectory`), list its sub-folders with file counts; writes nothing. |
| `display.json` | — | Launch-grid manifest (Scanalyzer `1 · Scan`, stage 10); no `app`. |

## Data flow
folder → stage 1 → `catalog.json` · folder → stage 2 → `*.exif.json` / `*.meta.json` beside each file → stage 3 → `*.ocr.json`. Also reachable as the symlink `SCANALYZER.Like.audio/01_CAPTURES/CAPTURE.FolderScanner`.
