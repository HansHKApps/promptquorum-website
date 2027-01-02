# ApplyJin (read for /power-local-llm/applyjin-review)

## 1. Not said up front
- The shipped model chain lists Gemini first; local use needs no cloud key set | https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml | read 2027-01-02
- CC BY-NC 4.0: non-commercial only | https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE | read 2027-01-02
- No releases or tags; installed from source | https://github.com/shamiquekhan/ApplyJin | read 2027-01-02
- The console's Ollama row has no key field and Save stays disabled without a typed key; Ollama is set in the config file | https://github.com/shamiquekhan/ApplyJin/blob/main/frontend/src/components/Console.tsx | read 2027-01-02
## 2. Known problems
- We found no issue reports to cite.
## 3. Reasons for care
- With no working model the app falls back to heuristic output | https://github.com/shamiquekhan/ApplyJin/blob/main/applyjin/utils/llm_router.py | read 2027-01-02
- Job search uses JobSpy (LinkedIn, Indeed, Glassdoor); the scope document calls direct scraping of LinkedIn/Indeed out of scope | https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md | read 2027-01-02
- Form filling uses Playwright with anti-detection hardening; it stops before submit | https://github.com/shamiquekhan/ApplyJin/blob/main/applyjin/utils/stealth_browser.py | read 2027-01-02
- No sign-in unless Google OAuth is configured | https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md | read 2027-01-02
- The hosted demo sends uploads to the operator's server | https://github.com/shamiquekhan/ApplyJin#deployment-free | read 2027-01-02
## 4. Alternatives (and when each is better)
- Resume Matcher (Docker, Apache-2.0), Reactive Resume (editor, MIT), Dossier (tracking, AGPL-3.0): see their reviews.
## 5. What our page adds
- The local-only setup, the licence limit and the data paths in one place.
