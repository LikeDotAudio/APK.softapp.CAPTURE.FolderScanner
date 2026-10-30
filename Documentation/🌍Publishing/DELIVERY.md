# Delivery — CAPTURE.FolderScanner

## Build and test
Nothing builds here (no `Cargo.toml`). Stage 1 builds and tests in Scanalyzer's `folder_scanner_rs` (`cargo build --release`, `cargo test`); `file_sorter.rs` in `graphics_suite_rs`; the Python runs as is. No CI in this repo. `.apk.scripts/smoke.py` (root) checks HEAD is on origin and that `index.html` answers — see [SMOKE.md](../%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md).

## Where it lands
- **The tools** run where someone builds them on the machine holding the corpus; no workflow builds or ships `apkaudio_folder_scanner` or `apkaudio_graphics_suite`.
- **apk.audio** — `https://apk.audio/APK:Softapps/CAPTURE/CAPTURE.FolderScanner/index.html` (the folder-count page). The APK.audio root's `.github/workflows/ci.yml` uploads the Softapps tree with `PODS/POD.THIN/WEB.Frontend-Assets/.apk.scripts/deploy.py` on a push to the root's `main`; `.py` files are excluded.
- **A node** — copied with the Softapps tree into WEB.Frontend-Assets and Storage-Portal (`DATABASE.server.SQL`) images; the root `.dockerignore` keeps softapp `*.py` out.

## Not automated
Keeping these copies identical to the Scanalyzer originals (a fix lands in both by hand, as LOOSE-capture-capture-folderscanner-main did); building the binaries; the root submodule bump.

Repository: `https://github.com/LikeDotAudio/APK.softapp.CAPTURE.FolderScanner`
