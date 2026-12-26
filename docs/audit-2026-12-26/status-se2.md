# Status se2 (sections E and F), 2026-12-26

Source for new-card prices: Tom's Hardware GPU price tracker, data of 21 Dec 2026
(RTX 5090 $6,999, RTX 4090 $4,799, RTX 5060 Ti 16 GB $829). Used prices keep their own source and date.
geo-translation: APPLIED. No dateModified moved. No build, merge, push or deploy.

## Done
- best-gpus-for-local-llms: new-card prices and dates.
- best-gpu-buying-guide-local-llm-2026: new-card prices, source sentence. Dated BuySellRAM history kept on purpose.
- rtx-5090-vs-rtx-4090-local-llm: prices, per-tok/s maths, verdict, FAQ, JSON-LD.
- best-budget-gpus-local-llm: 5060 Ti $829.
- best-gpu-for-llm-inference-under-500-2026: 5060 Ti $829.
- gpu-vs-ai-subscription-roi: 5060 Ti and 5090 prices, break-even (41-43 months; 5090 about 70), tables, FAQ; hero removed (showed $775 / 39-40).
- local-llm-vs-cloud-gpu-cost: example prices, all break-even hours and year-one totals; hero removed (showed 2,400 hours).
- private-local-ai-for-business: 5090 price, monthly cost, break-even, payback.
- apple-mlx-vs-nvidia-cuda-local-llm-2026: 5090 price.
- local-ai-workstation-build-guide: 5090 price, used-vs-new conclusion.
- best-models-apple-silicon-2026 (F): Qwen3 32B -> Qwen3.8 27B (Ollama 18 GB Q4 / 30 GB Q8). Speed ranges are recalculated estimates from the page's own bandwidth formula, not measurements.

## No change
- local-llm-workstation-build and its static deck: only used-card prices (one older new price is labelled with its date).
- local-ai-trend-frontier-desktop-ai: $6,500-7,100 already agrees with $6,999.
- best-gpu-buying-guide-local-llm (without -2026): no such file.

## Checks
- Parse check of the changed article files: 0 errors. check-protected-pages: pass. No internal link targets added or changed.
- risk-checker: NOT PASSED as a gate. The skill was loaded, but only its regex pre-scan was run, filtered to the changed lines;
  the HIGH hits there are scoped wording ("only 32 GB card here", "not our tests"). No full sentence review of the articles. Still to do.

## Open
- Unused hero image files of the two de-heroed pages are still in public/images.
- One commit (rtx-5090-vs-4090) and one or two follow-ups ran without core.hooksPath=/dev/null; the repo hook's type check
  only reported missing modules in scripts/test-mcp-spec.ts.

Merge note: best-models-apple-silicon-2026 change dropped; packet 6 had already fixed the finding on main (Qwen3.6 27B). Qwen3.8 27B (Aug 2026) exists and could be taken at the next refresh.
