# Manual — CAPTURE.FolderScanner

← [Wiki home](../README.md)

## Purpose
Folder Scanner counts the files in each sub-folder of a folder that you select. It shows a badge for the family of each sub-folder. It reads file names only. It writes nothing and sends nothing.

## Before you start
1. Use a browser that can select a whole folder.
2. Know which folder you want to count.

## Start
1. Open the Launch Pad.
2. Select **Folder Scanner**.

## Operate
1. Select the **Folder to scan** field.
2. Choose one folder.
3. Accept the browser question if the browser asks to upload the files.
4. Select **Start Directory Scan**.
5. Read the list under **Discovered folders**.

NOTE: The word "upload" in the browser question does not send files to a server. The page counts them in the browser.

## The screen
![Folder Scanner after a scan of a sample folder](../%F0%9F%93%B8Shots/folder.png)

*The page after a scan of a sample folder made for this picture.*

| Item | Meaning |
|---|---|
| Folder line | The sub-folder path and the number of files below it, at all depths. |
| Badge | The part of the folder name before the first dot. A name without a dot has no badge. |
| File line | The number of files that lie directly in the selected folder. |
| Last line | The total number of files and sub-folders. |

## Troubleshooting
| Problem | Cause | Action |
|---|---|---|
| The page says the browser cannot pick a folder | The browser has no `webkitdirectory` support. | Use a current desktop browser. |
| Start Directory Scan stays grey | No folder with files is selected. | Select a folder that contains files. |
| The page reports bad input | The folder is empty, you cancelled, or you gave single files. | Select a folder again. |

## Limits
- An empty sub-folder does not appear, because the browser lists files only.
- The page does not open files.
- The page does not make sidecar files or sort files. Those tools are in SCANALYZER.Like.audio.
