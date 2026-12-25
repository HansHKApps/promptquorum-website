# QuantDinger (read for /power-local-llm/quantdinger-review)

## 1. Not said up front
- .env.example: QuantDinger tries JEV first, then the configured LLM; if neither is configured or both are unavailable, entries are allowed and the fail-open outcome is logged. https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example | read 2026-12-25
- Default LLM_PROVIDER is openrouter (hosted); local Ollama is set via LLM_PROVIDER=custom. same source | read 2026-12-25
- Source build pulls the default Python base image from docker.1ms.run (digest pinned). same source | read 2026-12-25

## 2. Known problems
- Maker preprint: 146 of 224 directional calls correct (65.18%); single majority baseline 59.38%, per-market baselines 70.54%, both computed after outcomes. https://github.com/OpenByteInc/QuantDinger#research | read 2026-12-25

## 3. Reasons for care
- Not financial advice; capital can be lost. https://github.com/OpenByteInc/QuantDinger#license-and-responsible-use | read 2026-12-25
- Maker may earn referral commission on exchange sign-up links. https://github.com/OpenByteInc/QuantDinger#readme | read 2026-12-25
- No privacy policy found (quantdinger.com/privacy returns 404). https://quantdinger.com | read 2026-12-25

## 4. Alternatives
- Vibe-Trading, daily_stock_analysis, TradingAgents (our review pages) | read 2026-12-25

## 5. What our page adds
- Filter behaviour, data flow and install effort in one place, in nine languages.
