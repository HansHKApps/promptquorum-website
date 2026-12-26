# Why refreshed pages still failed (handover question)
- best-local-llms-for-coding: dateModified 12-12 -> 12-24 by commit 7794245f5 (SEO edit, VRAM table), not a refresh run; no claim re-check.
  Continue.dev shutdown first recorded in the repo 10-23 (7c3c535e9) on the frontends page only; the 12-12 "full refresh" (67e9e18a8) did not carry it over.
- best-local-llm-frontends: 12-12 -> 12-23 by commit 5c24ee21c (sibling-contradiction fix). The 10-23 refresh added the shutdown note
  but left the "Best for Code: Continue.dev" label. Step 4 consistency checks cover model names, manually.
- Step 0.6 build gate applies only to dateModified >= 2026-12-25. No step searches other articles after a shutdown/rename.
- Not checked: which steps the 12-12 runs reported.
- Prevention (needs owner approval, section D): shared product-status list, site-wide search, build check on it.
