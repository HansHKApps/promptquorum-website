# ArcReel (read for /power-local-llm/arcreel-review)

## 1. Not said up front
- The default workflow uses remote model APIs and normally needs no local GPU; text, image, video and narration calls can incur charges | https://docs.arc-reel.com/en/guide/getting-started (repo source website/i18n/en/.../guide/getting-started.md) | read 2026-12-25
- Desktop and self-hosted installs send anonymous usage and error diagnostics by default | https://arc-reel.com/en/privacy/ | read 2026-12-25
## 2. Known problems
- Desktop app is beta; Windows installer unsigned; macOS build Apple Silicon only | https://github.com/ArcReel/ArcReel#readme | read 2026-12-25
- CapCut compatibility not yet verified by the project | same README | read 2026-12-25
## 3. Reasons for care
- Default Docker Compose publishes port 1241 on all interfaces; direct internet exposure and shared use by untrusted users unsupported | https://docs.arc-reel.com/en/ops/deployment , SECURITY.md | read 2026-12-25
- AGPL-3.0 with additional attribution terms; separate commercial licence | NOTICE | read 2026-12-25
## 4. Alternatives (and when each is better)
- ComfyUI: building the generation pipeline yourself on your own GPU
- MoneyPrinterTurbo: automated narrated shorts from a topic
- AI Short Video Factory: shorts from your own clips
## 5. What our page adds
- Separates what runs on your machine from what goes to providers, lists diagnostics off-switch and network exposure in one place, 9 languages
