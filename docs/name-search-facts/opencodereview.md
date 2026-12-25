# OpenCodeReview (read for /power-local-llm/opencodereview-review)

## 1. Not said up front
- The npm package checks for and installs new versions in the background; OCR_NO_UPDATE turns this off | https://open-codereview.ai/docs/installation | read 2026-12-25
- A local model without native tool calling cannot work with the tool | https://open-codereview.ai/docs/faq | read 2026-12-25
## 2. Known problems
- Open user report: very large session JSONL files | https://github.com/alibaba/open-code-review/issues/2370 | read 2026-12-25
- Open report: review --resume can drop findings on completed files | https://github.com/alibaba/open-code-review/issues/1649 | read 2026-12-25
## 3. Reasons for care
- Diffs and file snippets go to the configured model endpoint; sessions stored in ~/.opencodereview; telemetry off by default | https://open-codereview.ai/docs/faq | read 2026-12-25
- No privacy policy page on the website (404) | https://open-codereview.ai/privacy/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- PR-Agent: pull request bot. OpenQodex: scanners plus agent review. Aider: agent that edits code. | existing PromptQuorum reviews | read 2026-12-25
## 5. What our page adds
- Local-model conditions, update behaviour and open issues in one place.
