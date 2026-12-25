# LocalMiniDrama (read for /power-local-llm/localminidrama-review)

## 1. Not said up front
- Default upload host for local reference images is imageproxy.zhongzhuan.chat when no upload_url is set | https://github.com/xuanyustudio/LocalMiniDrama/blob/main/backend-node/src/services/uploadService.js | read 2026-12-25
- Shipped config has image_proxy.use_for_video: true | backend-node/configs/config.yaml | read 2026-12-25
- Local models (Ollama etc.) only for text per the guide | docs/configuration.md | read 2026-12-25
## 2. Known problems
- Source screens are Chinese; no language switch found | frontweb/src/views/FilmList.vue | read 2026-12-25
- Website still lists 1.2.9 while GitHub has 1.2.10; no Linux file in release | https://83zi.com, releases | read 2026-12-25
## 3. Reasons for care
- No privacy policy found on website or repository; relay operator not named | read 2026-12-25
- Sample relay configs and a self-run "Jimeng free API" proxy example | https://83zi.com | read 2026-12-25
## 4. Alternatives (and when each is better)
- ArcReel: agent workspace. OpenMontage: driven by a coding assistant. MoneyPrinterTurbo: topic to narrated short.
## 5. What our page adds
- Upload route, local-vs-cloud split, language, provider costs.
