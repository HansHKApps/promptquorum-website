# OpenSubs (read for /power-local-llm/opensubs-review)

## 1. Not said up front
- In the web app, burning subtitles into a video takes a free sign-in and an internet connection; transcribing, editing and exporting .srt/.vtt/.ass/.txt do not ("Free, no account to try; burning into a video takes a free sign-in.") | https://opensubs.app | read 2026-12-25
- The site promotes the browser tool first; long files are better on the desktop app, one video at a time (no batch) | https://opensubs.app | read 2026-12-25
- Speech models are downloaded once: web 40 MB to 250 MB (Tiny about 40 MB English only, Base about 80 MB, Small about 250 MB); desktop tiny.en 78 MB, base.en 148 MB, large-v3-turbo 1.6 GB (99 languages) | https://opensubs.app and https://github.com/open-subs/opensubs/blob/main/docs/install.md | read 2026-12-25
- On-device translation into 20 languages needs desktop Chrome 138 or later; cloud translation is credits ("$5 for 1,000 credits", vendor-billed USD) or your own API key | https://opensubs.app | read 2026-12-25
## 2. Known problems
- GitHub desktop builds are unsigned (macOS right-click Open, Windows SmartScreen "Run anyway"); the site says Windows is also on the Microsoft Store | https://github.com/open-subs/opensubs/blob/main/docs/install.md ; https://opensubs.app | read 2026-12-25
- Linux packages do not include ffmpeg; needs one built with libass (`ass` filter); CLI has no prebuilt binary (build from source) | install.md | read 2026-12-25
- Browser extension cannot capture DRM-protected video (captures silence) or cross-origin video served without CORS headers | install.md | read 2026-12-25
- The install guide says mobile is "Not released", but the site links an App Store listing; App Store lookup shows "OpenSubs: Subtitle & Translate", version 1.0, released 2026-12-08, free, iOS 18.5 or later; install guide says iOS 17 cannot start the speech engine | https://itunes.apple.com/lookup?id=6814209431 ; install.md | read 2026-12-25
- No open issues on GitHub at read time (we found nothing) | https://github.com/open-subs/opensubs/issues | read 2026-12-25
## 3. Reasons for care
- Maker statement: the video is never uploaded, "there is no upload endpoint"; only subtitle text can leave the device if a cloud translator is chosen (trimmed audio if cloud transcription is chosen) | https://opensubs.app ; https://opensubs.app/privacy | read 2026-12-25
- Models come from Hugging Face (ModelScope in mainland China) | https://opensubs.app | read 2026-12-25
- Privacy page: self-hosted analytics, no cookies; anonymous task-step counts (file format, device type, sign-in method, error type) | https://opensubs.app/privacy | read 2026-12-25
- Terms page calls itself "a first draft, pending legal review"; names only "OpenSubs", no legal entity, address or country | https://opensubs.app/terms | read 2026-12-25
- Licence AGPL-3.0-or-later; two prebuilt account/credit packages in apps/web/vendor/openapps are shipped compiled, source not published | https://github.com/open-subs/opensubs | read 2026-12-25
## 4. Alternatives (and when each is better)
- Buzz Captions, Subtitle Edit, Tero Subtitler (subtitle editors/desktop), Vibe (batch transcription desktop app)
## 5. What our page adds
- The sign-in and connection needs for burning, an install-effort check across web/extension/desktop/iOS, and a neutral comparison with existing reviewed subtitle tools.
