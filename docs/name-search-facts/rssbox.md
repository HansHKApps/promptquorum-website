# RSSBox (read for /power-local-llm/rssbox-review)

## 1. Not said up front
- A fresh install creates the account `admin` with password `rssbox`; the docs ask you to change it at once | https://rssbox.app/en/install/docker/ and scripts/init.py | read 2026-12-25
- Default target language is Chinese Simplified unless DEFAULT_TARGET_LANGUAGE is set | https://github.com/versun/rssbox/blob/main/deploy/docker-compose.yml | read 2026-12-25
- Ollama is used through the OpenAI engine with any placeholder API key (maintainer's reply) | https://github.com/versun/rssbox/issues/90 | read 2026-12-25
## 2. Known problems
- Advisory GHSA-6g83-8v98-rq5v (medium): unauthenticated SSRF via OPML import in 2026.9.16 and earlier, patched in 2026.10.13 | https://github.com/versun/rssbox/security/advisories/GHSA-6g83-8v98-rq5v | read 2026-12-25
## 3. Reasons for care
- LibreTranslate server URL defaults to the public libretranslate.com; DeepL and hosted AI engines receive article text | core/models/agent.py, docs/translator | read 2026-12-25
- We found no privacy-policy page on rssbox.app (/privacy returned 404) | https://rssbox.app/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Feeds Fun (LLM tags and scoring), Immersive Translate (web pages in the browser), LibreTranslate (translation server only) | PromptQuorum reviews
## 5. What our page adds
- Default login, default language, local-model routes and the data flow in one place.
