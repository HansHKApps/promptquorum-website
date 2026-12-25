# Vocalinux (read for /power-local-llm/vocalinux-review)

## 1. Not said up front
- Releases before 0.19.0 with onnxruntime installed reported to Microsoft by default; 0.19.0 disables it; a device ID file may remain | https://github.com/VocaHQ/vocalinux/releases/tag/v0.19.0 | read 2026-12-25
- .deb and .rpm packages use CPU whisper.cpp and do not auto-update | https://github.com/VocaHQ/vocalinux#readme | read 2026-12-25

## 2. Known problems
- Snap edge channel stuck at v0.16.2 (store grant denied); not on Flathub | https://github.com/VocaHQ/vocalinux#readme | read 2026-12-25
- Website says Fedora 39+, README says Fedora 42+ | https://vocalinux.com vs README | read 2026-12-25

## 3. Reasons for care
- Remote API sends audio to the configured server | https://vocalinux.com/privacy | read 2026-12-25
- Website (not the app) loads Google Analytics | https://vocalinux.com/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- hyprwhspr (scriptable, bar integration), Handy (Mac/Windows too), OpenWhispr (meetings, cloud plans) | /power-local-llm reviews

## 5. What our page adds
- Update advice with the leftover folder, package differences and the Fedora discrepancy up front.
