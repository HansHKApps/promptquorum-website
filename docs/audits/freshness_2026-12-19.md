# Content freshness, 19 December 2026

Source: `npm run freshness -- --locale-details` on main, after the 19 December deploy.
Age = days since the page's `dateModified` (some blog posts: publish date or last full refresh).
A recent date means the page was edited, not that every fact on it was re-checked.
Not weighted by search traffic (no Search Console export loaded).

## Summary (1,061 English pages)

- Median age 8 days, mean 18.3 days
- Edited in the last 15 days: 705 (66.4%)
- Edited in the last 30 days: 875 (82.5%)
- 31-60 days: 108 (10.2%)
- 61-120 days: 78 (7.4%), of which 31 are 90-120 days
- 121 days or more: 0 (on 20 November: 46 of 995)

## Full output

```
=== Freshness Report — 2026-12-19 ===
UNWEIGHTED (all EN articles, n=1061)
  Mean: 18.3 days | Median: 8 days
  0-5      152 pages (14.3%)
  6-15     553 pages (52.1%)
  16-30    170 pages (16%)
  31-60    108 pages (10.2%)
  61-120    78 pages (7.4%)
  121+       0 pages (0%)

PER-LOCALE FRESHNESS (own dateModified; lagging = trails the EN date by > 30d)
  loc   dated  nodate  missing  lagging  mean  median
  de     1042      17        2        8  19.1     7.5
  fr     1040      20        1        5  18.6       7
  es     1045      15        1        4  18.5       7
  ja     1037      21        3        7    19       8
  zh     1040      19        2        5  18.6       7
  pt     1043      17        1        9  19.7       8
  ar     1041      19        1        4  18.4       7
  ko     1050      11        0       14  20.9       8

LOCALE DETAILS (--locale-details): pages whose locale block is missing / has no date, and lagging translations
  [de] missing block: 2 → /local-llms/private-local-ai-for-business, /prompt-engineering/best-prompt-testing-evaluation-tools
  [de] block without date: 17 → /local-llms/mram-in-memory-computing-local-ai, /prompt-engineering/beyond-text-how-to-prompt-with-images, /prompt-engineering/tokens-costs-limits-economics-of-ai-prompting, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [fr] missing block: 1 → /prompt-engineering/best-prompt-testing-evaluation-tools
  [fr] block without date: 20 → /local-llms/mram-in-memory-computing-local-ai, /prompt-engineering/beyond-text-how-to-prompt-with-images, /prompt-engineering/tokens-costs-limits-economics-of-ai-prompting, /prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference, /power-local-llm/local-ai-behind-firewall-offline-2026, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [es] missing block: 1 → /prompt-engineering/best-prompt-testing-evaluation-tools
  [es] block without date: 15 → /prompt-engineering/beyond-text-how-to-prompt-with-images, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [ja] missing block: 3 → /prompt-engineering/prompt-engineering-glossary, /prompt-engineering/the-single-step-prompt-method, /prompt-engineering/best-prompt-testing-evaluation-tools
  [ja] block without date: 21 → /local-llms/mram-in-memory-computing-local-ai, /prompt-engineering/beyond-text-how-to-prompt-with-images, /prompt-engineering/tokens-costs-limits-economics-of-ai-prompting, /prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference, /power-local-llm/local-ai-behind-firewall-offline-2026, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [zh] missing block: 2 → /prompt-engineering/ai-limitations-what-llms-cant-do, /prompt-engineering/best-prompt-testing-evaluation-tools
  [zh] block without date: 19 → /prompt-engineering/beyond-text-how-to-prompt-with-images, /prompt-engineering/tokens-costs-limits-economics-of-ai-prompting, /power-local-llm/local-ai-behind-firewall-offline-2026, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [pt] missing block: 1 → /prompt-engineering/best-prompt-testing-evaluation-tools
  [pt] block without date: 17 → /prompt-engineering/beyond-text-how-to-prompt-with-images, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/research-prompt-optimization-impact, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [ar] missing block: 1 → /prompt-engineering/best-prompt-testing-evaluation-tools
  [ar] block without date: 19 → /local-llms/mram-in-memory-computing-local-ai, /prompt-engineering/beyond-text-how-to-prompt-with-images, /power-local-llm/exllamav2-explained, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/research-prompt-optimization-impact, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [ko] missing block: 0
  [ko] block without date: 11 → /local-llms/mram-in-memory-computing-local-ai, /power-local-llm/exllamav2-explained, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  Most-lagging translations (top 56 of 56):
    pt /prompt-engineering/risen-framework  trails EN by 264d (own age 270d)
    pt /prompt-engineering/build-a-prompt-library  trails EN by 264d (own age 270d)
    pt /prompt-engineering/negative-prompting  trails EN by 262d (own age 268d)
    ja /local-llms/on-prem-air-gapped-local-llm  trails EN by 253d (own age 259d)
    pt /local-llms/on-prem-air-gapped-local-llm  trails EN by 253d (own age 259d)
    ko /local-llms/on-prem-air-gapped-local-llm  trails EN by 253d (own age 259d)
    de /local-llms/multimodal-local-llms  trails EN by 252d (own age 259d)
    fr /local-llms/multimodal-local-llms  trails EN by 252d (own age 259d)
    ja /local-llms/multimodal-local-llms  trails EN by 252d (own age 259d)
    zh /local-llms/multimodal-local-llms  trails EN by 252d (own age 259d)
    pt /local-llms/top-open-source-models-ollama  trails EN by 252d (own age 259d)
    ar /local-llms/top-open-source-models-ollama  trails EN by 252d (own age 259d)
    ko /local-llms/top-open-source-models-ollama  trails EN by 252d (own age 259d)
    ko /local-llms/local-llm-model-updates-2026  trails EN by 252d (own age 259d)
    ko /local-llms/multimodal-local-llms  trails EN by 252d (own age 259d)
    ko /local-llms/vpn-for-local-llm-users  trails EN by 252d (own age 258d)
    de /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 259d)
    fr /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 259d)
    es /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 259d)
    ja /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 259d)
    zh /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 259d)
    pt /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 259d)
    ar /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 259d)
    ko /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 259d)
    pt /prompt-engineering/prompt-engineering-setup-small-teams  trails EN by 228d (own age 234d)
    de /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 231d)
    fr /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 231d)
    es /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 231d)
    ja /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 231d)
    zh /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 231d)
    pt /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 231d)
    ar /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 231d)
    ko /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 231d)
    de /blog/geopolitics-and-ai  trails EN by 224d (own age 254d)
    pt /local-llms/best-7b-models-consumer-hardware  trails EN by 218d (own age 258d)
    de /local-llms/best-ai-coding-assistant-local-llm  trails EN by 209d (own age 216d)
    de /local-llms/apple-silicon-m5-local-llm  trails EN by 209d (own age 215d)
    fr /local-llms/best-ai-coding-assistant-local-llm  trails EN by 209d (own age 216d)
    ja /local-llms/best-ai-coding-assistant-local-llm  trails EN by 209d (own age 216d)
    ja /local-llms/apple-silicon-m5-local-llm  trails EN by 209d (own age 215d)
    zh /local-llms/apple-silicon-m5-local-llm  trails EN by 209d (own age 215d)
    ko /blog/prompt-optimization  trails EN by 168d (own age 281d)
    ko /blog/local-ai-vs-cloud  trails EN by 167d (own age 281d)
    de /blog/research-prompt-optimization-impact  trails EN by 166d (own age 280d)
    fr /blog/research-prompt-optimization-impact  trails EN by 166d (own age 280d)
    es /blog/research-prompt-optimization-impact  trails EN by 166d (own age 280d)
    ja /blog/research-prompt-optimization-impact  trails EN by 166d (own age 280d)
    zh /blog/research-prompt-optimization-impact  trails EN by 166d (own age 280d)
    ar /blog/enterprise-data-privacy  trails EN by 166d (own age 280d)
    ko /blog/quorum  trails EN by 166d (own age 281d)
    ko /blog/enterprise-data-privacy  trails EN by 166d (own age 280d)
    ko /blog/research-prompt-optimization-impact  trails EN by 166d (own age 280d)
    es /blog/ai-consensus-scoring  trails EN by 158d (own age 279d)
    ko /blog/ai-consensus-scoring  trails EN by 158d (own age 279d)
    ko /blog/frontier-models-prompt-library  trails EN by 157d (own age 271d)
    de /local-llms/best-7b-models-consumer-hardware  trails EN by 73d (own age 113d)

ARTICLES 90-120 DAYS OLD (31):
  /blog/ai-consensus-scoring                                   120d  (last_full_refresh)
```
