# Character — CAPTURE.FolderScanner

← [Wiki home](../README.md)

This repository has one small job, and it says exactly how small.

## It counts, it does not guess
> Refusal over fabrication: every line below is counted from the files the user picked.
> — `index.html:151`

> Refusal over fabrication: nothing here is guessed -- every number is a count of the paths passed in.
> — `folderCount.js`, header

## It takes only what you hand it
The page has no server path and no default folder. The browser reads the folder that the user selects, and nothing else.

## It admits what it cannot do
A browser without folder selection gives single files. The page then shows `unsupported_browser` and does not show a wrong count (`index.html:170-175`).

## An odd choice and its history
The folder is a member of the old pointer group, but it has a page of its own. The files that it used to copy left on 2026-10-30. The page stayed, and `display.json` names it as the entry.
