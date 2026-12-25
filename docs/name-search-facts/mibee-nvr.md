# MiBee NVR (read for /power-local-llm/mibee-nvr-review)

## 1. Not said up front
- Built-in object detection runs in the browser and auto-pauses when the tab is backgrounded | https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/ai-detection-tuning.md | read 2026-12-25
- The ~27 MB inference runtime is downloaded from a public CDN unless mirrored or copied | same | read 2026-12-25
- AI detection is off by default | same | read 2026-12-25
## 2. Known problems
- macOS Gatekeeper may warn about an unidentified developer | https://github.com/Mi-Bee-Studio/MiBeeNvr/blob/main/docs/en/desktop.md | read 2026-12-25
- Website showed v0.17.0 while the latest release was v0.17.1 | https://nvr.mickeybee.cn | read 2026-12-25
## 3. Reasons for care
- Desktop editions allow passwordless loopback access; set a password before opening to the network | docs/en/desktop.md | read 2026-12-25
- Releases up to v0.10.1 were MIT, later AGPL-3.0 | https://github.com/Mi-Bee-Studio/MiBeeNvr#license | read 2026-12-25
- Website privacy page covers the site only | https://nvr.mickeybee.cn/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Frigate, Viseron (server-side detection), LightNVR, ZoneMinder (see their reviews)
## 5. What our page adds
- Where detection runs, what that means for alerts, and the companion's limits (single camera, CPU, Linux) | docs/en/features.md | read 2026-12-25
