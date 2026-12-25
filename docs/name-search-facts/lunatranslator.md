# LunaTranslator (read for /power-local-llm/lunatranslator-review)

## 1. Not said up front
- The download page says that if the download is flagged as a virus, turn off Windows real-time protection and download again (a folder exclusion is also described) | https://docs.lunatranslator.org/en/README.html | read 2026-12-25
- Optional network service binds 0.0.0.0; no password check found | https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py | read 2026-12-25
- Default config enables online dictionaries; no online translation engine enabled | https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json | read 2026-12-25

## 2. Known problems
- Hooking injects DLLs, which antivirus software often flags (project's own statement) | https://docs.lunatranslator.org/en/README.html | read 2026-12-25
- No repository security advisory found (GitHub API returned an empty list) | read 2026-12-25

## 3. Reasons for care
- Automatic updates by default | https://docs.lunatranslator.org/en/README.html | read 2026-12-25
- Embedded translation may crash games | https://docs.lunatranslator.org/en/embedtranslate.html | read 2026-12-25

## 4. Alternatives (and when each is better)
- GameStringer (patch game files), Immersive Translate (web, PDF, subtitles), LibreTranslate (self-hosted API) | PromptQuorum directory entries | read 2026-12-25

## 5. What our page adds
- The antivirus advice, network-service binding and default-on dictionaries in one place, next to offline options and alternatives.
