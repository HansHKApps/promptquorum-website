# AmberSight (read for /power-local-llm/ambersight-review)

## 1. Not said up front
- Licensed under PolyForm Noncommercial 1.0.0: source-available, not open source; business use excluded, businesses may ask the copyright holder for a separate license | https://github.com/HuskerMinion/AmberSight (README, License section) | read 2026-12-25
- Intel Macs have no built-in AI (need an AI server or external detector) | https://github.com/HuskerMinion/AmberSight (README, Install) and https://ambersight.app | read 2026-12-25
- Linux packages need Debian 13, Ubuntu 25.04, Fedora 42 or newer; Fedora needs RPM Fusion first | https://github.com/HuskerMinion/AmberSight (README, Install) | read 2026-12-25
## 2. Known problems
- With no user account, anyone who can reach the port can watch every camera and change every setting | https://github.com/HuskerMinion/AmberSight (README, Before using it on a network) | read 2026-12-25
- Windows and macOS download ffmpeg once if none is found (about 27-33 MB Mac, 105 MB Windows); on Fedora ffmpeg-free cannot decode H.265 cameras | https://github.com/HuskerMinion/AmberSight (README, Cross-platform notes) | read 2026-12-25
## 3. Reasons for care
- Cameras recording people or public places and face recognition can be regulated locally; review carries a not-legal-advice note | https://github.com/HuskerMinion/AmberSight (README, Features) | read 2026-12-25
- Maker is not named: "made by one developer", no company, address or country on site or privacy page (we found nothing; not "there is none") | https://ambersight.app/privacy/ | read 2026-12-25
- Optional outbound traffic: GitHub update check every 12 h, model downloads, alert services, backups, OneDrive/Google Drive clip copies; website uses Cloudflare Web Analytics, demo server logs IPs | https://ambersight.app/privacy/ (dated 2026-12-17) | read 2026-12-25
## 4. Alternatives (and when each is better)
- Frigate (Docker NVR, local detection, optional local LLM descriptions, MIT) | /power-local-llm/frigate-review | read 2026-12-25
- Viseron (local object, face and plate detection, MIT) | /power-local-llm/viseron-review | read 2026-12-25
- ZoneMinder (long-established open source, GPL-2.0, AI via add-on) | /power-local-llm/zoneminder-review | read 2026-12-25
## 5. What our page adds
- Licence limits, platform limits and open-by-default warning in one place, privacy statements attributed, alternatives; no hands-on testing.
