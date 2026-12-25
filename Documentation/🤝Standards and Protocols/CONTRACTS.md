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

## Counting rules and page behaviour

| Rule | Kept by |
|---|---|
| `countFolders` is the only export: `module.exports` in Node, `window.FolderCount` in the browser | `folderCount.js:8-26` |
| A path with two parts or fewer counts as a loose file | `folderCount.js:16` |
| `family` is the folder name before the first dot | `folderCount.js:22` |
| Scripts load in the order: vendor libraries, `folderCount.js`, page script | `index.html:147-149` |
| `inheritTheme`, then `describe` | `index.html:157-168` |
| The softapp SDK adds F1 / Esc help from `describe`, and a global error card unless `window.APK_SOFTAPP_GUARD = false` | `vendor/apk-softapp` |
| The page does not load `apk-bus.js`, so it sends no bus message | `index.html` |
| Test command | `node --test tests/*.test.js` |

## Audit coverage

Read in full: `README.md`, `display.json`, `index.html`, `folderCount.js`, the tests, `vendor/apk-softapp/apk-softapp.js` (generated; lines 1-1689). Not read: `vendor/apk-contracts`, the token style sheet, the licence. The tests were not run (`node` was not on the path).
