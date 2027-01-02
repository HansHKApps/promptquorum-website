# Agent QA (read for /power-local-llm/agent-qa-review)

## 1. Not said up front
- Reporting to PostHog and Sentry is on by default in releases; `analytics.privacy: true` turns it off | https://vostride.com/docs/agent-qa/safety | read 2027-01-02
## 2. Known problems
- Project says early stage, expect bugs | https://github.com/vostride/agent-qa | read 2027-01-02
- Licence files differ: README/package.json/NOTICE say FSL-1.1-ALv2, LICENSE (Apache 2.0 text) added 2026-12-28 | repository | read 2027-01-02
## 3. Reasons for care
- No approval prompts; only secrets-file values masked; no prompt-injection detection | safety page | read 2027-01-02
## 4. Alternatives (and when each is better)
- Browser Use, Skyvern (browser automation), OpenAdapt (desktop workflows) | our tiles | read 2027-01-02
## 5. What our page adds
- Reporting defaults, safety limits and the licence mismatch in one place; no testing claimed.
