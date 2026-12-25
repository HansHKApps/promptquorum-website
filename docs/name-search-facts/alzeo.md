# Alzeo (read for /power-local-llm/alzeo-review)

## 1. Not said up front
- opencode as installed starts with permissive defaults: every tool, the shell included, runs without asking; with AGENT_AUTO=1 the Agent tab approves every tool call and the user's own deny rules do not hold; the repo adds deny rules under its own keys | https://github.com/hasso5703/alzeo/blob/main/docs/agents-and-network.md | read 2026-12-25
- "No prompt, image or video leaves the box" is about the serving stack; a session on one of opencode's hosted models in the Agent tab sends prompts to that provider | README and agents-and-network.md | read 2026-12-25
- Hardware-specific: NVIDIA DGX Spark (128 GB), 64 GB DGX Spark (subset of lanes) or another GB10 box on stock DGX OS with Docker CE and NVIDIA Container Toolkit | README | read 2026-12-25
- Install is `curl -fsSL https://get.alzeo.ai | bash` (redirect to get.sh on GitHub), runs its own sudo steps; alternative: clone and ./install.sh | README, https://alzeo.ai | read 2026-12-25
## 2. Known problems
- Release cadence is very high (v1.73.1 and v1.73.2 published the same minute on 2026-12-25; 181 releases since 2026-08-15); issue #116 (Mistral 5 Nano 400 error after two user messages) fixed in the latest proxy | https://github.com/hasso5703/alzeo/releases | read 2026-12-25
- Planned, not shipped: better authentication (one key per user), one model across two Sparks, one-click update | README | read 2026-12-25
## 3. Reasons for care
- Model licences are mixed (Apache 2.0, Qwen Community License 1.0, NVIDIA licences, one marked "not verified"); optional lanes include abliterated / reduced-refusal variants "never a default" | docs/licenses.md, README | read 2026-12-25
- All speeds (e.g. Mistral 5 Nano 60.68 tok/s, Qwen4 35B-A3B 118 tok/s) are the maker's own | README | read 2026-12-25
- Author sells installation and support ("For organizations" page); no prices; no privacy policy, terms or impressum (alzeo.ai/privacy, /terms, /imprint 404); individual author, no company or country stated, so no HQ flag | https://alzeo.ai/enterprise/ | read 2026-12-25
## 4. Freshness
- Release v1.73.2 published 2026-12-25 (20:26 UTC); last commit 2026-12-25 (22:04 UTC); not stale | https://github.com/hasso5703/alzeo/releases | read 2026-12-25
## 5. Facts
- MIT; formerly dgx-spark-qwen38 until 2026-11-01; 24 lanes; OpenAI and Anthropic compatible APIs; cockpit on port 30090 with one-time sign-in code; alzeo.ai has an FR version (https://alzeo.ai/fr/) | README, https://alzeo.ai | read 2026-12-25
