# Smoke test — CAPTURE.FolderScanner

Is `CAPTURE.FolderScanner` deployed? Written by `.apk.scripts/smoke.py` from the module's own shape; what each check means is in that script's header.

← [Wiki home](../README.md)

**✅ PASS** — 3/3 checks, since 2026-11-12 00:15 EST

| Check | Target | Result | Detail |
|---|---|---|---|
| pushed | [APK.softapp.CAPTURE.FolderScanner](https://github.com/LikeDotAudio/APK.softapp.CAPTURE.FolderScanner.git) | ✅ | HEAD is on origin |
| web | [index.html](https://apk.audio/APK%3ASoftapps/CAPTURE/CAPTURE.FolderScanner/index.html) | ✅ | HTTP 200 |
| app | `OS/Folder Scanner` → `PODS/POD.THIN/Softapps/CAPTURE/CAPTURE.FolderScanner/index.html` | ✅ | present |

Re-run: `python3 .apk.scripts/smoke.py PODS/POD.THIN/Softapps/CAPTURE/CAPTURE.FolderScanner`

<!-- smoke:sig 8b093af8c203 since 2026-11-12 00:15 EST -->
