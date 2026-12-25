# hyprwhspr (read for /power-local-llm/hyprwhspr-review)

## 1. Not said up front
- `setup auto` installs Cohere Transcribe 2.0, which covers 14 languages | https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/COHERE_TRANSCRIBE.md | read 2026-12-25
- Nano needs roughly 1.8 GB RAM on CPU; the full model roughly 4.3 GB GPU memory | https://github.com/goodroot/hyprwhspr/blob/main/docs/backends/MEMORY.md | read 2026-12-25

## 2. Known problems
- One open issue found, a user report about realtime buffer rewriting (#219) | https://github.com/goodroot/hyprwhspr/issues | read 2026-12-25

## 3. Reasons for care
- Long-form, debug and recovery audio can remain on disk | https://hyprwhspr.com/privacy | read 2026-12-25
- Cloud backends send audio to the chosen endpoint | https://hyprwhspr.com/privacy | read 2026-12-25
- NixOS module adds users to the input group (read input devices, inject keystrokes) | https://github.com/goodroot/hyprwhspr/blob/main/docs/integrations/NIX.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Vocalinux (tray app and settings window), Handy (Mac/Windows too), OpenWhispr (meetings, cloud plans) | /power-local-llm reviews

## 5. What our page adds
- Language limit of the default model, memory needs and files left on disk on the first screen.
