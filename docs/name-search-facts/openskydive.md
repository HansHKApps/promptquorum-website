# openSkydive (read for /power-local-llm/openskydive-review)

Read 2026-12-25. No hands-on testing. robots.txt of thinkflowlab.ai read first (allows all agents).

## 1. Not said up front
- Text the agent types, passwords included, is written in plain text to a log folder in the user folder (`.computer-use/logs`), also in Private mode; no setting turns it off | https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/privacy.md and README section "What leaves your computer" | read 2026-12-25
- The Mac app has no Apple notarization and the Windows installer has no Windows code signature (Mac app carries the maker's own release certificate since a rebuild on 2026-12-25) | https://github.com/ThinkFlowLab/openSkydive/releases/tag/v0.3.2 | read 2026-12-25
- Linux needs an X11 session; on Wayland the agent cannot take screenshots, click or type | README FAQ | read 2026-12-25
- The model must accept images and call tools | https://thinkflowlab.ai/openskydive/ (setup FAQ) and docs/models.md | read 2026-12-25
- Cloud voice (Google, OpenAI, OpenRouter, Alibaba Cloud) sends speech to its provider even with a local model; Windows dictation may send audio to Microsoft | README, docs/privacy.md | read 2026-12-25

## 2. Known problems
- The maker says the ask-first check misses some risky steps and offers "Ask before every click or keystroke" | https://thinkflowlab.ai/openskydive/ and README | read 2026-12-25
- Local models tested only with Qwen3.5 9B in Ollama 0.40.25 on a Mac Studio (M5 Max, 36 GB) on 2026-12-22; LM Studio, Windows, Linux and NVIDIA not tested; memory rose to 26 GB | https://github.com/ThinkFlowLab/openSkydive/blob/main/docs/models.md | read 2026-12-25
- Repository created 2026-12-15; four releases v0.2.1 (12-22), v0.3.0 (12-23), v0.3.1 (12-24), v0.3.2 (12-25); labelled alpha | GitHub API / releases | read 2026-12-25
- thinkflowlab.ai/privacy, /about, /impressum return 404; no operator address or country | https://thinkflowlab.ai/ | read 2026-12-25

## 3. Reasons for care
- The app reads screenshots and accessibility text and clicks and types; the model provider receives them; Private mode limits to one app, code written to get past its check could still reach another | README, docs/private-mode.md | read 2026-12-25
- Keys go to the system keychain; history is plain text; update check sends one GitHub request a day | docs/privacy.md | read 2026-12-25
- Maker claims, attributed only: "10x faster than traditional Computer Use Agents on macOS" (60-second click test on a MacBook Air M5, 147 correct clicks per minute and 396 ms, compared with OpenAI's published figures 10.6 and 4,355 ms); "#1 Computer Use Agent on OSWorld-Verified, 93.5%" is the score of the openJiuwen agent used on Windows with Claude Opus 5, source arXiv:2611.36988 (not checked) | https://thinkflowlab.ai/openskydive/ | read 2026-12-25
- The README and site comparison tables against OpenAI Skydive are deliberately not repeated.
- License: Apache-2.0 (LICENSE, README badge) | https://github.com/ThinkFlowLab/openSkydive | read 2026-12-25

## 4. Alternatives (and when each is better)
- Cua (/power-local-llm/cua-review): sandboxes and drivers for agents on real desktop apps; better when isolation matters.
- usecomputer (/power-local-llm/usecomputer-review): small command-line layer; better when you only need screenshots and input.
- Open Interpreter (/power-local-llm/open-interpreter-review): model runs code and controls the computer; better for code-first tasks.
- OpenClaw (/power-local-llm/openclaw-review): orchestration framework; better for multi-step agent workflows.
Source for the alternatives: the directory tiles of these apps (no hands-on comparison).

## 5. What our page adds
- Unsigned-installer, plain-text-log and data-flow facts in one place, the local Ollama route and its tested limits, and the maker's speed and benchmark claims attributed rather than repeated as fact.
