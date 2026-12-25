# AgenticSeek (read for /power-local-llm/agenticseek-review)

## 1. Not said up front
- The project's table: 7B on 8 GB VRAM not recommended; 14B on 12 GB for simple tasks; 32B on 24 GB or more for most tasks; 70B on 48 GB or more for advanced use. | https://github.com/Fosowl/agenticSeek#faq | read 2026-12-25
- The Docker web setup asks Ollama to listen on 0.0.0.0. | https://github.com/Fosowl/agenticSeek#setup-for-running-llm-locally-on-your-machine | read 2026-12-25
- No versioned releases. | https://github.com/Fosowl/agenticSeek/releases | read 2026-12-25

## 2. Known problems
- ChromeDriver version mismatch and Ollama-from-Docker connection failures are documented in the README troubleshooting section. | https://github.com/Fosowl/agenticSeek | read 2026-12-25

## 3. Reasons for care
- Agent code can read and write the work folder and use the network; safe mode is described as best effort, not a sandbox. | https://github.com/Fosowl/agenticSeek#security-model | read 2026-12-25
- import_user_profile hands the agent logged-in browser sessions (off by default). | https://github.com/Fosowl/agenticSeek#config | read 2026-12-25
- Side project with zero roadmap and zero funding (README). | https://github.com/Fosowl/agenticSeek | read 2026-12-25

## 4. Alternatives (and when each is better)
- Agent Zero, Open Interpreter, OpenHands. | PromptQuorum reviews and tiles | read 2026-12-25

## 5. What our page adds
- Hardware table, security caveats and setup in one place, in 9 languages.
