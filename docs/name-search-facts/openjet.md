# OpenJet (read for /power-local-llm/openjet-review)

## 1. Not said up front
- The "2× faster than llama.cpp" headline (121.2 vs 60.7 tok/s) is one conversation on an RTX 3090, 106K context; OpenJet measured 17 Nov 2026 (8 samples), llama.cpp b11982 measured 29 Oct 2026 (4 samples); the file-review prompt differs slightly between runs. | https://www.openjet.dev/ | read 2026-12-25
- Custom engine needs Linux, NVIDIA RTX 30/40/50 with 24 GB+ and a CUDA 12.8 driver (570+); other hardware gets the best model that fits through llama.cpp. | https://www.openjet.dev/ | read 2026-12-25
- Engine speed results apply only to the supported Qwen3.8-27B configuration. | https://www.openjet.dev/ | read 2026-12-25
- Slipstream sends content to a cloud model (Codex or OpenRouter); cloud-routed content leaves the machine. | https://www.openjet.dev/ | read 2026-12-25

## 2. Known problems
- README: results for smaller cards were simulated by capping the engine memory; community benchmarks "No results yet". | https://github.com/L-Forster/open-jet | read 2026-12-25
- Two open issues on 2026-12-25: #32 (user report, 9 Nov 2026) Pi agent cannot call tools with the Qwen3.8-27B-UD-Q5_K_M megakernel; #22 (15 Oct 2026) performance work on a fork. | https://github.com/L-Forster/open-jet/issues | read 2026-12-25
- v0.5.5 notes mention Linux and Windows engine bundles while site and README list the 24 GB engine for Linux only; Windows support unverified. | https://github.com/L-Forster/open-jet/releases | read 2026-12-25

## 3. Reasons for care
- Deploy links for rented GPUs on the site carry referral parameters (site text). | https://www.openjet.dev/ | read 2026-12-25
- Shell commands run "with approval"; no detail on the approval model. | https://github.com/L-Forster/open-jet/blob/master/docs/getting-started.md | read 2026-12-25
- No telemetry statement and no download source for `openjet setup` in README or getting-started guide; no privacy policy found (openjet.dev/privacy 404). | same pages | read 2026-12-25
- Licence AGPL-3.0-only (PyPI and GitHub). | https://pypi.org/project/open-jet/ | read 2026-12-25
- Found nothing about a company or contact address; site links only Discord and GitHub. | https://www.openjet.dev/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenCode (MIT), Aider (Apache 2.0), Crush (FSL-1.1-MIT): coding agents without a custom engine. | PromptQuorum tiles and reviews | read 2026-12-25

## 5. What our page adds
- Speed conditions, hardware limits, cloud mode and open items in one place, in 9 languages.
