# Principles — CAPTURE.FolderScanner

Every source here is a byte-identical copy of a Scanalyzer file (`SCANALYZER_SUITE/SCANALYZER.Like.audio/`: `folder_scanner_rs/src/main.rs`, `PROCESSORS.sidecar_tools/*.py`, `graphics_suite_rs/src/file_sorter.rs`; checked with `cmp`, 2026-10-30), so line numbers hold for both. Ecosystem rules live in the APK.audio root's `Documentation/🏛Philosophy/`.

| Principle | Kept by |
|---|---|
| **No guessed targets.** The target and the catalog path are required arguments; no `../..` default (exit 2 without them). | `main.rs:63–70`; `sidecar_generator.py`, `merge_split_folders.py` argument parsing |
| **Stages own one thing each.** Stage 1 never opens content; stage 2 reads only size, mode and EXIF; OCR is stage 3 (CAPTURE.OCR). | `main.rs` header, `sidecar_generator.py` docstring |
| **Do not count your own output — and only your own.** Re-runs skip exactly `.exif.json`, `.meta.json`, `.ocr.json` and stage 1's own catalog file; any other `.json` is corpus. | `main.rs:35` `SIDECAR_SUFFIXES`, `:37` `is_sidecar`, `:147` `scan_directory`; `sidecar_generator.py:68`, `:71` |
| **Sidecars beside the source, cached by mtime.** A sidecar newer than its source is left alone. | `sidecar_generator.py:56` `is_sidecar_up_to_date` |
| **Destructive tools say so and offer a dry run.** | `merge_split_folders.py:17`, `:30`, `--dry-run` |
| **Keep going on errors.** Unreadable entries are skipped by the walk; a failing file is counted and the batch continues; an unwritable catalog is a named error. | `main.rs:147`, `sidecar_generator.py:75` `process_single_file` |
| **Parallel where it pays.** Stage 1's per-file pass and its name sort run on rayon; stage 2 uses 16 worker threads. | `main.rs:147–158`, `:248` `parallel_quicksort`; `sidecar_generator.py:181` |

## Where it falls short
- The stage-1 directory walk itself is one sequential `walkdir` iterator.
- Soft Apps Law 1: `display.json` has no `app`; `index.html` is a separate browser page it does not point at. The declared topic carries nothing.
- Soft Apps Law 3: the files are second copies; `SCANALYZER.Like.audio/01_CAPTURES/sync_copies.py --check` (run by the root `scanalyzer.yml`) fails on any drift from the Scanalyzer originals; `--write` copies them over.
