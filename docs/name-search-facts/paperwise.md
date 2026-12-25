# Paperwise (read for /power-local-llm/paperwise-review)

## 1. Not said up front
- In v0.10.2 the local Tesseract path renders at most three pages of a PDF (1, 2, last); the search index is built from that text in that mode | https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/parsing.py and parsing_support.py | read 2026-12-25 (source reading, not tested)
- The OCR engine setting defaults to the language model; that path also renders at most three pages as images | https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/application/services/llm_preferences.py | read 2026-12-25
## 2. Known problems
- Home page mentions watching a folder; a search of the v0.10.2 source found no folder-watching code | https://paperwise.dev and the repository | read 2026-12-25
- Open feature requests: OIDC/SSO (#33), TOTP (#34) | https://github.com/zellux/paperwise/issues | read 2026-12-25
- No LICENSE file for the app in the repository, although the site states MIT and the README points to LICENSE | https://github.com/zellux/paperwise | read 2026-12-25
- The code passes no language option to Tesseract | parsing.py | read 2026-12-25
## 3. Reasons for care
- Sign-up open unless PAPERWISE_DISABLE_SIGNUP is set; example secrets in compose files | https://github.com/zellux/paperwise#readme | read 2026-12-25
- Web UI template loads fonts from Google Fonts | https://github.com/zellux/paperwise/blob/v0.10.2/src/paperwise/server/templates/ui/layout.html | read 2026-12-25
- Deletion is permanent, no trash | README | read 2026-12-25
## 4. Alternatives (and when each is better)
- Docspell: filing with a trained classifier instead of a language model | /power-local-llm/docspell-review
- Kotaemon: document chat interface and RAG framework | /power-local-llm/kotaemon-review
- DocsGPT: knowledge assistant with optional cloud plan | /power-local-llm/docsgpt-review
## 5. What our page adds
- The OCR page limit, the default engine and the privacy settings in one place.
