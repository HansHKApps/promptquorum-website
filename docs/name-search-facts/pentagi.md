# PentAGI (read for /power-local-llm/pentagi-review)

## 1. Not said up front
- Server sends version, platform and a configuration/usage summary within two minutes of start and every three hours; no flow content; UPDATE_CHECK_INTERVAL=0 stops server checks only | https://pentagi.com/privacy/ and https://github.com/vxcontrol/pentagi/blob/main/EULA.md | read 2026-12-25
- Ollama needs custom models with larger num_ctx; 110K context used; a 32B FP16 example needs about 71 GB VRAM | https://github.com/vxcontrol/pentagi | read 2026-12-25
- Below 32B parameters the maker calls execution monitoring and task planning essential (2-3x tokens and time) | https://github.com/vxcontrol/pentagi | read 2026-12-25
- EULA applies on top of MIT | https://github.com/vxcontrol/pentagi/blob/main/EULA.md | read 2026-12-25

## 2. Known problems
- User report, open when read: local Ollama agents returned tool calls as text | https://github.com/vxcontrol/pentagi/issues/477 | read 2026-12-25
- macOS may flag the installer as malware; maintainers report zero detections | https://github.com/vxcontrol/pentagi/blob/main/backend/docs/installer/installer-troubleshooting.md | read 2026-12-25

## 3. Reasons for care
- Authorised use only | https://pentagi.com/terms/ | read 2026-12-25
- Docker socket access is root-equivalent; separate worker node recommended | https://github.com/vxcontrol/pentagi | read 2026-12-25

## 4. Alternatives (and when each is better)
- Strix: command line, lighter | https://github.com/usestrix/strix | read 2026-12-25
- garak: when the target is a language model | https://github.com/NVIDIA/garak | read 2026-12-25 (from the existing garak review)

## 5. What our page adds
- Update-check setting, context requirement and licence layering in 9 languages.
