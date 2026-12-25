# Crawl4AI (read for /power-local-llm/crawl4ai-review)

## 1. Not said up front
- LICENSE appends an "Attribution Requirement" to Apache 2.0; README says attribution "recommended" and then "you must include" | https://github.com/unclecode/crawl4ai/blob/main/LICENSE | read 2026-12-25
- Self-hosting: Docker 20.10+, at least 4 GB RAM, API token required | https://docs.crawl4ai.com/core/self-hosting/ | read 2026-12-25
## 2. Known problems
- Six security advisories published 2026-12-24 with 0.9.7 (one high), more on 2026-11-20 and 2026-10-15 | https://github.com/unclecode/crawl4ai/security/advisories | read 2026-12-25
## 3. Reasons for care
- LLM extraction with a hosted model sends page text to that provider; cloud collects account and request data | https://crawl4ai.com/privacy | read 2026-12-25
- Docs: LLM extraction can be slower and costlier than CSS/XPath | https://docs.crawl4ai.com/extraction/llm-strategies/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Firecrawl (API, AGPL), Maxun (web UI, AGPL), Browser Use (browser agent, MIT) | PromptQuorum tiles
## 5. What our page adds
- The attribution wording in plain view and the update advice.
