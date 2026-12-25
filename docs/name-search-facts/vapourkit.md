# Vapourkit (read for /power-local-llm/vapourkit-review)

## 1. Not said up front
- Most bundled models use CC BY-NC-SA 4.0 (AniSD AC/DC SPAN CC BY-NC 4.0, bndl animefilm v1.5 CC BY 4.0); the app itself is GPL 3.0 | https://www.vapourkit.app/models/licensing/ | read 2026-12-25
- The Windows download link goes to a Ko-fi page; Linux builds are on a separate nightly repository and stable Linux builds are not posted yet | https://www.vapourkit.app/ and https://github.com/Kim2091/vapourkit | read 2026-12-25
- Disk: about 15 GB free (NVIDIA) or 10 GB (others), 25 GB recommended; 8 GB RAM, 6 GB VRAM recommended | https://www.vapourkit.app/installation/ | read 2026-12-25
- TensorRT on Windows needs NVIDIA 16-series or newer with driver 580.x+; DirectML covers AMD/Intel/NVIDIA; MIGraphX needs AMD RX 6800-class or RDNA3+ | same page | read 2026-12-25
## 2. Known problems
- 2.1.0 notes: MIGraphX backend "untested on AMD hardware at release" | https://github.com/Kim2091/vapourkit/releases/tag/v2.1.0 | read 2026-12-25
- Commit 2026-12-10 message: "Every 2.1.0 NVIDIA install failed, rolled back and retried daily" for a package-update path (fixed on default branch) | https://github.com/Kim2091/vapourkit/commits/main | read 2026-12-25 (maker's own commit message; a report of a bug, not our test)
## 3. Reasons for care
- Setup downloads the managed runtime, bundled models, FFmpeg (one pinned build, ~90 MB, SHA-256 checked) and plugins | https://www.vapourkit.app/installation/ | read 2026-12-25
- Imported ONNX models: Vapourkit "does not enforce or validate model licensing on import" | models/licensing page | read 2026-12-25
- No privacy policy, terms or imprint page linked on the site; only "Copyright © 2026 Kim2091" | https://www.vapourkit.app/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Upscayl (images, cross-platform), Topaz Video (paid, polished, Windows/Mac).
## 5. What our page adds
- Licensing and download-path facts in one place; neutral alternatives table; no testing claims.
