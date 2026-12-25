# Architecture — CAPTURE.FolderScanner

← [Wiki home](../README.md)

```
folder picker (webkitdirectory) --> list of relative paths --> FolderCount.countFolders --> list on the page
```

| File | What it is |
|---|---|
| `display.json` | Launch Pad manifest, `entry: index.html`. |
| `index.html` | The page: picker, button, result list, `describe`. |
| `folderCount.js` | The counting rule. |
| `tests/folderCount.test.js` | `node --test tests/*.test.js`, 2 tests. |
| `vendor/` | Copies of `apk-contracts` and `apk-softapp`. |

The page is static. Any web server can serve it, but the two shared style files come from the portal.

## Where the retired files are (under `PODS/POD.THIN/Softapps/`)
| Was here | Lives at |
|---|---|
| `main.rs` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/folder_scanner_rs/src/main.rs`](../../../../SCANALYZER_SUITE/SCANALYZER.Like.audio/folder_scanner_rs/src/main.rs) |
| `file_sorter.rs` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/graphics_suite_rs/lib/file_sorter.rs`](../../../../SCANALYZER_SUITE/SCANALYZER.Like.audio/graphics_suite_rs/lib/file_sorter.rs) |
| `sidecar_generator.py` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/sidecar_generator.py`](../../../../SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/sidecar_generator.py) |
| `merge_split_folders.py` | [`SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/merge_split_folders.py`](../../../../SCANALYZER_SUITE/SCANALYZER.Like.audio/PROCESSORS.sidecar_tools/merge_split_folders.py) |
