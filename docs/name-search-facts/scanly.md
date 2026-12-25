# Scanly (read for /power-local-llm/scanly-review)

## 1. Not said up front
- AI features (AI Scan, Audio to Text) need a sign-in, start with free credits and use Scanly's hosted API; the server code is not in the repository | https://github.com/Azyrn/Scanly#readme | read 2026-12-25
- Only offline OCR, scanner, barcodes and PDF tools run entirely on the phone; a page or recording leaves the phone only when an AI feature is used | https://github.com/Azyrn/Scanly#readme | read 2026-12-25
- Offline OCR: PaddleOCR PP-OCRv6 models on ONNX Runtime, ML Kit as second engine, 9 script packs | README | read 2026-12-25
## 2. Known problems
- Release notes 3.6.8: installing the GitHub APK over an older GitHub version needs one uninstall first (APK now signed like Google Play) | https://github.com/Azyrn/Scanly/releases/tag/3.6.8 | read 2026-12-25
- Release APK about 220 MB (asset size 221,824,186 bytes) | release 3.6.8 | read 2026-12-25
- Android only; minSdk 24 (Android 7.0), versionName 3.6.8 | app/build.gradle.kts | read 2026-12-25
- scanlyocr.com refused our automated request (HTTP 403); site text and privacy policy not read. No workaround tried. We found nothing on Google Play data safety (page not returned).
## 3. Reasons for care
- Manifest permissions: camera, internet, network state, record audio, foreground service microphone, notifications | app/src/main/AndroidManifest.xml | read 2026-12-25
- Build file wires a Google AdMob rewarded-ad unit (test IDs in the repository, real IDs from local.properties); README does not say where ads appear or what happens when credits run out | app/build.gradle.kts | read 2026-12-25
- Licence Apache-2.0; name and logo not covered by the licence | README, NOTICE | read 2026-12-25
## 4. Alternatives (and when each is better)
- PaddleOCR (developer toolkit), RapidOCR (offline OCR library), Stirling PDF (PDF tools on desktop/server): better when no phone app is needed | our own reviews
## 5. What our page adds
- Clear split of offline versus hosted features, permission and ad-setting notes, neutral comparison; stated as not tested.
