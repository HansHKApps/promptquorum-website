# NeoMind (read for /power-local-llm/neomind-review)

## 1. Not said up front
- Server binds 0.0.0.0 by default; the first account created on the first visit automatically becomes admin; self-registration is off by default | https://wiki.camthink.ai/docs/neomind/user-guide/install-setup (First-Run Setup, environment variables) | read 2026-12-25
- Wiki advises nginx reverse proxy exposing only ports 80 and 443, keeping 9375 and 1883 internal, and keeping self-registration closed | https://wiki.camthink.ai/docs/neomind/user-guide/install-setup (production checklist) | read 2026-12-25
## 2. Known problems
- Official packages cover macOS Apple Silicon, Windows x64, Linux x64/arm64; Intel Mac and Windows ARM need a source build | https://wiki.camthink.ai/docs/neomind/user-guide/install-setup | read 2026-12-25
- README calls the Mac desktop app "Signed" while the wiki says Gatekeeper may block the first launch (unidentified developer) | https://github.com/camthink-ai/NeoMind#readme ; wiki install-setup | read 2026-12-25
## 3. Reasons for care
- Install script and extension marketplace fetch from raw.githubusercontent.com; alert channels (Slack, Telegram, ...) send to their own services; cloud models optional | wiki install-setup; README | read 2026-12-25
- Benchmark leaderboard in the README is the maker's own and is not quoted; "offline capable" and default-model RAM (about 3 GB) are product-page claims | https://www.camthink.ai/product/neomind/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Home Assistant Assist (voice assistant inside Home Assistant), Frigate (NVR with local object detection), Home Generative Agent (agent inside Home Assistant) | existing PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Network-exposure defaults, platform limits and which parts need a cloud service in one place. Not installed or tested.
Other: robots.txt of camthink.ai allows all agents (WordPress paths only). Last upstream update 2026-12-25 (release v1.5.4) | https://github.com/camthink-ai/NeoMind/releases/tag/v1.5.4. HQ CN: privacy policy names CamThink Technology Co., Ltd., Xiamen, Fujian, China | https://www.camthink.ai/privacy-policy/
