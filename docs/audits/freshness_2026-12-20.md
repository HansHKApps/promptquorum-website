# Content freshness, 20 December 2026

Source: `npm run freshness -- --locale-details` on main, after the 20 December deploy.
Age = days since the page's `dateModified` (some blog posts: publish date or last full refresh).
A recent date means the page was edited, not that every fact on it was re-checked.
Not weighted by search traffic (no Search Console export loaded).

## Summary (1,063 English pages)

- Median age 8 days, mean 16.9 days (19 December: 8 / 18.3)
- Edited in the last 15 days: 754 (70.9%; 19 December: 66.4%)
- Edited in the last 30 days: 904 (85.0%; 19 December: 82.5%)
- 31-60 days: 91 (8.6%), 61-120 days: 67 (6.3%), 121 days or more: 1 (0.1%)

## Full output

```
=== Freshness Report — 2026-12-20 ===
UNWEIGHTED (all EN articles, n=1063)
  Mean: 16.9 days | Median: 8 days
  0-5      188 pages (17.7%)
  6-15     566 pages (53.2%)
  16-30    150 pages (14.1%)
  31-60     91 pages (8.6%)
  61-120    67 pages (6.3%)
  121+       1 pages (0.1%)

PER-LOCALE FRESHNESS (own dateModified; lagging = trails the EN date by > 30d)
  loc   dated  nodate  missing  lagging  mean  median
  de     1044      17        2        8  17.7       8
  fr     1043      19        1        5  17.2       8
  es     1047      15        1        4  17.1       8
  ja     1040      20        3        7  17.6       8
  zh     1043      18        2        5  17.2       8
  pt     1045      17        1        9  18.2       8
  ar     1043      19        1        4    17       8
  ko     1052      11        0       14  19.5       8

LOCALE DETAILS (--locale-details): pages whose locale block is missing / has no date, and lagging translations
  [de] missing block: 2 → /local-llms/private-local-ai-for-business, /prompt-engineering/best-prompt-testing-evaluation-tools
  [de] block without date: 17 → /local-llms/mram-in-memory-computing-local-ai, /prompt-engineering/beyond-text-how-to-prompt-with-images, /prompt-engineering/tokens-costs-limits-economics-of-ai-prompting, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [fr] missing block: 1 → /prompt-engineering/best-prompt-testing-evaluation-tools
  [fr] block without date: 19 → /local-llms/mram-in-memory-computing-local-ai, /prompt-engineering/beyond-text-how-to-prompt-with-images, /prompt-engineering/tokens-costs-limits-economics-of-ai-prompting, /prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [es] missing block: 1 → /prompt-engineering/best-prompt-testing-evaluation-tools
  [es] block without date: 15 → /prompt-engineering/beyond-text-how-to-prompt-with-images, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [ja] missing block: 3 → /prompt-engineering/prompt-engineering-glossary, /prompt-engineering/the-single-step-prompt-method, /prompt-engineering/best-prompt-testing-evaluation-tools
  [ja] block without date: 20 → /local-llms/mram-in-memory-computing-local-ai, /prompt-engineering/beyond-text-how-to-prompt-with-images, /prompt-engineering/tokens-costs-limits-economics-of-ai-prompting, /prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [zh] missing block: 2 → /prompt-engineering/ai-limitations-what-llms-cant-do, /prompt-engineering/best-prompt-testing-evaluation-tools
  [zh] block without date: 18 → /prompt-engineering/beyond-text-how-to-prompt-with-images, /prompt-engineering/tokens-costs-limits-economics-of-ai-prompting, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [pt] missing block: 1 → /prompt-engineering/best-prompt-testing-evaluation-tools
  [pt] block without date: 17 → /prompt-engineering/beyond-text-how-to-prompt-with-images, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/quorum, /blog/prompt-optimization, /blog/enterprise-data-privacy, /blog/research-prompt-optimization-impact, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [ar] missing block: 1 → /prompt-engineering/best-prompt-testing-evaluation-tools
  [ar] block without date: 19 → /local-llms/mram-in-memory-computing-local-ai, /prompt-engineering/beyond-text-how-to-prompt-with-images, /power-local-llm/exllamav2-explained, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/local-ai-vs-cloud, /blog/ai-model-comparison, /blog/quorum, /blog/prompt-optimization, /blog/research-prompt-optimization-impact, /blog/ai-consensus-scoring, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/frontier-models-prompt-library, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  [ko] missing block: 0
  [ko] block without date: 11 → /local-llms/mram-in-memory-computing-local-ai, /power-local-llm/exllamav2-explained, /power-local-llm/mlc-llm-explained, /power-local-llm/llamafile-explained, /blog/prompt-frameworks, /blog/promptquorum-vs-askquorum, /blog/what-is-ai-consensus-scoring, /blog/prompt-optimization-market-overview-2026, /blog/geopolitics-and-ai, /blog/eu-companies-local-qwen-gdpr-shift, /blog/promptquorum-desktop-app-beta
  Most-lagging translations (top 56 of 56):
    pt /prompt-engineering/risen-framework  trails EN by 264d (own age 271d)
    pt /prompt-engineering/build-a-prompt-library  trails EN by 264d (own age 271d)
    pt /prompt-engineering/negative-prompting  trails EN by 262d (own age 269d)
    ja /local-llms/on-prem-air-gapped-local-llm  trails EN by 253d (own age 260d)
    pt /local-llms/on-prem-air-gapped-local-llm  trails EN by 253d (own age 260d)
    ko /local-llms/on-prem-air-gapped-local-llm  trails EN by 253d (own age 260d)
    de /local-llms/multimodal-local-llms  trails EN by 252d (own age 260d)
    fr /local-llms/multimodal-local-llms  trails EN by 252d (own age 260d)
    ja /local-llms/multimodal-local-llms  trails EN by 252d (own age 260d)
    zh /local-llms/multimodal-local-llms  trails EN by 252d (own age 260d)
    pt /local-llms/top-open-source-models-ollama  trails EN by 252d (own age 260d)
    ar /local-llms/top-open-source-models-ollama  trails EN by 252d (own age 260d)
    ko /local-llms/top-open-source-models-ollama  trails EN by 252d (own age 260d)
    ko /local-llms/local-llm-model-updates-2026  trails EN by 252d (own age 260d)
    ko /local-llms/multimodal-local-llms  trails EN by 252d (own age 260d)
    ko /local-llms/vpn-for-local-llm-users  trails EN by 252d (own age 259d)
    de /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 260d)
    fr /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 260d)
    es /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 260d)
    ja /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 260d)
    zh /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 260d)
    pt /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 260d)
    ar /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 260d)
    ko /local-llms/local-llms-with-vscode-cursor  trails EN by 251d (own age 260d)
    pt /prompt-engineering/prompt-engineering-setup-small-teams  trails EN by 228d (own age 235d)
    de /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 232d)
    fr /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 232d)
    es /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 232d)
    ja /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 232d)
    zh /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 232d)
    pt /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 232d)
    ar /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 232d)
    ko /prompt-engineering/prompt-security-tools-injection-testing  trails EN by 225d (own age 232d)
    de /blog/geopolitics-and-ai  trails EN by 224d (own age 255d)
    pt /local-llms/best-7b-models-consumer-hardware  trails EN by 218d (own age 259d)
    de /local-llms/best-ai-coding-assistant-local-llm  trails EN by 217d (own age 217d)
    fr /local-llms/best-ai-coding-assistant-local-llm  trails EN by 217d (own age 217d)
    ja /local-llms/best-ai-coding-assistant-local-llm  trails EN by 217d (own age 217d)
    de /local-llms/apple-silicon-m5-local-llm  trails EN by 209d (own age 216d)
    ja /local-llms/apple-silicon-m5-local-llm  trails EN by 209d (own age 216d)
    zh /local-llms/apple-silicon-m5-local-llm  trails EN by 209d (own age 216d)
    ko /blog/prompt-optimization  trails EN by 168d (own age 282d)
    ko /blog/local-ai-vs-cloud  trails EN by 167d (own age 282d)
    de /blog/research-prompt-optimization-impact  trails EN by 166d (own age 281d)
    fr /blog/research-prompt-optimization-impact  trails EN by 166d (own age 281d)
    es /blog/research-prompt-optimization-impact  trails EN by 166d (own age 281d)
    ja /blog/research-prompt-optimization-impact  trails EN by 166d (own age 281d)
    zh /blog/research-prompt-optimization-impact  trails EN by 166d (own age 281d)
    ar /blog/enterprise-data-privacy  trails EN by 166d (own age 281d)
    ko /blog/quorum  trails EN by 166d (own age 282d)
    ko /blog/enterprise-data-privacy  trails EN by 166d (own age 281d)
    ko /blog/research-prompt-optimization-impact  trails EN by 166d (own age 281d)
    es /blog/ai-consensus-scoring  trails EN by 158d (own age 280d)
    ko /blog/ai-consensus-scoring  trails EN by 158d (own age 280d)
    ko /blog/frontier-models-prompt-library  trails EN by 157d (own age 272d)
    de /local-llms/best-7b-models-consumer-hardware  trails EN by 73d (own age 114d)

ARTICLES 90-120 DAYS OLD (30):
  /prompt-bites/best-local-llm-benchmarking-tool               116d  (dateModified)
  /blog/quorum                                                 115d  (last_full_refresh)
  /blog/prompt-optimization-market-overview-2026               115d  (last_full_refresh)
  /local-llms/run-first-local-llm                              114d  (dateModified)
  /local-llms/multilingual-local-llms                          114d  (dateModified)
  /local-llms/ollama-vs-lm-studio                              114d  (dateModified)
  /blog/local-ai-vs-cloud                                      114d  (last_full_refresh)
  /blog/enterprise-data-privacy                                114d  (last_full_refresh)
  /blog/research-prompt-optimization-impact                    114d  (last_full_refresh)
  /blog/frontier-models-prompt-library                         114d  (last_full_refresh)
  /prompt-engineering/googles-prompting-guide                  113d  (dateModified)
  /blog/ai-model-comparison                                    113d  (last_full_refresh)
  /blog/prompt-optimization                                    113d  (last_full_refresh)
  /smart-home/local-voice-assistant-smart-home                 109d  (dateModified)
  /power-local-llm/locally-ai-review                           107d  (dateModified)
  /power-local-llm/xtts-v2-review                              106d  (dateModified)
  /power-local-llm/tabby-review                                106d  (dateModified)
  /power-local-llm/aider-review                                106d  (dateModified)
  /power-local-llm/boltai-review                               105d  (dateModified)
  /power-local-llm/jan-review                                  105d  (dateModified)
  /power-local-llm/rikkahub-review                             105d  (dateModified)
  /power-local-llm/leon-ai-review                              100d  (dateModified)
  /power-local-llm/copilot-for-obsidian-review                  99d  (dateModified)
  /power-local-llm/nvidia-g-assist-review                       99d  (dateModified)
  /blog/local-ai-hardware-compatibility-check                   98d  (last_full_refresh)
  /power-local-llm/vane-review                                  97d  (dateModified)
  /power-local-llm/langfuse-review                              93d  (dateModified)
  /power-local-llm/baserow-review                               92d  (dateModified)
  /power-local-llm/rapid-mlx-review                             92d  (dateModified)
  /local-llms/cherry-studio-ai-desktop-client                   91d  (dateModified)

(no freshness-data/input.txt found — skipping GSC-weighted section; paste a Search Console export to enable it)

Saved: freshness-data/2026-12-20-unweighted.json
```
