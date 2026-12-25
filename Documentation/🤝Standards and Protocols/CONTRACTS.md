# Contracts — CAPTURE.FolderScanner

← [Wiki home](../README.md)

## Manifest
| Key | Value | Kept by |
|---|---|---|
| `id` / `name` | `SCANALIZER_Extractor_FolderScanner` / `Folder Scanner` | `display.json` |
| `group` / `subGroup` / `stage` | `Ingest & Capture` / `Scanners & Classifiers` / `10` | `display.json` |
| `entry` | `index.html` | `display.json` |
| Absent on purpose | `topic`, `kind`, `autostart` | `display.json` |

## Application description (`APKSoftapp.describe`)
| Part | Value | Kept by |
|---|---|---|
| Input | `Folder`, kind `file`, from the folder picker | `index.html:161` |
| Output | `Discovered folders`, the list on the page | `index.html:162` |
| Controls | `Folder to scan`, `Start Directory Scan` | `index.html:163-165` |
| Problem codes used | `unsupported_browser`, `bad_input`, `permission_denied` (declared) | `index.html:158-215` |

## Exported function
| Item | Contract | Kept by |
|---|---|---|
| `FolderCount.countFolders(paths)` | Input: `webkitRelativePath` strings. Output: `{root, folders: [{name, count, family}], loose, total}`, folders sorted by name. In Node it is `module.exports.countFolders`. | `folderCount.js` |
| Empty input | `{root: null, folders: [], loose: 0, total: 0}` | `folderCount.js` |

## Shared files the page loads
| Path | What it gives | Kept by |
|---|---|---|
| `/FrontEnd/shared/apk-palette.css` | colours | `index.html:7` |
| `/APK:OS/vendor/apk-contracts/apk-tokens.css` | design tokens | `index.html:8` |
| `vendor/apk-contracts`, `vendor/apk-softapp` | problem cards, describe, theme | `index.html:147-148` |

The page has no HTTP route, no port and no MQTT topic.
