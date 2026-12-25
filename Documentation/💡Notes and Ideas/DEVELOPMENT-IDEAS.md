# Development ideas — CAPTURE.FolderScanner

← [Wiki home](../README.md)

These are directions that the code shows, with their reasons. Roadmap items live only in the APK.audio root `roadmap.htm`.

## A count before a scan
The page gives a fast, safe view of a folder. The heavy work (sidecar files, sorting) stays in SCANALYZER.Like.audio, which can write to disk. The page cannot.

## Family from the name
The badge comes from the folder name, such as `CAPTURE.OCR` to `CAPTURE`. This uses the naming convention of the tree and needs no list of families.

## Rules apart from the DOM
`folderCount.js` has no DOM code, so a test can call it. The same pattern lets another page use the rule.
