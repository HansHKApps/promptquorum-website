# Eidon AI (read for /power-local-llm/eidon-ai-review)

## 1. Not said up front
- Shells and Python in regular conversations never run sandboxed, so an approved command there can read the data directory and the vault; the README speaks of each agent's own box | https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md , https://github.com/Quack6765/Eidon-AI#readme | read 2026-12-25
- The full bot sandbox needs Linux 6.7+ with Landlock; "Files only" leaves direct connections open, "Unavailable" means no sandbox | https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md | read 2026-12-25
- Stored credentials are encrypted, the database itself is not | same configuration.md | read 2026-12-25
- Models of about 690 MB download from Hugging Face on first use | same configuration.md | read 2026-12-25

## 2. Known problems
- Issue 454, open user report: scan of the v5.1.6 image lists outdated Chromium and Next.js (not verified by us) | https://github.com/Quack6765/Eidon-AI/issues/454 | read 2026-12-25
- Issue 452, open feature request: agents cannot reach LAN services | https://github.com/Quack6765/Eidon-AI/issues/452 | read 2026-12-25

## 3. Reasons for care
- Share links are readable by anyone with the URL | https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md | read 2026-12-25
- No privacy policy or imprint found on eidonai.app (404) | https://eidonai.app | read 2026-12-25

## 4. Alternatives (and when each is better)
- Open WebUI (chat with documents), LibreChat (team chat across providers), Odysseus (personal workspace), AnythingLLM (document chat) | our reviews of each

## 5. What our page adds
- Sandbox conditions, downloads, network calls and open reports in one place, in 9 languages.
