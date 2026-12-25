# Verdict (read for /power-local-llm/verdict-review)

## 1. Not said up front
- Verdict returns a probability for each possible answer to bounded questions; it is not a chat app. | https://github.com/PyModel/verdict/blob/main/README.md | read 2026-12-25
- Apple silicon with macOS 14 or newer only; no Windows or Linux version. | https://verdict.pymodel.com/ | read 2026-12-25
- The default model needs about 6 GB disk and a 16 GB Mac (about 11 GB memory while serving); Decider 27B needs 32 GB or more; Clef 2 needs about 34 GB disk and 48 GB. | REFERENCE.md | read 2026-12-25
- The site runs a Q8_0 build, so results can differ slightly from the published scores. | https://verdict.pymodel.com/ | read 2026-12-25

## 2. Known problems
- `locate` questions are not supported yet and return HTTP 400. | REFERENCE.md | read 2026-12-25
- Clef 2 timings were measured on an M5 Max with 128 GB; the maker says M1 to M4 were not tested for Clef 2. | REFERENCE.md | read 2026-12-25
- The benchmark table is Perplexity's Decider v1.3 evaluation against Jev 1.14, not a test of Verdict itself. | https://verdict.pymodel.com/ | read 2026-12-25

## 3. Reasons for care
- Network access is off by default; when on, the server binds all interfaces, the default is no sign-in and requests travel over plain HTTP (API key or password optional). | REFERENCE.md | read 2026-12-25
- Installed copies check the maker's update feed daily; the optional Hugging Face token is stored in the Keychain. | REFERENCE.md | read 2026-12-25
- The website (not the app) uses Umami analytics with session replays (maker's note). | https://verdict.pymodel.com/ | read 2026-12-25
- "Signed and notarized" and "prompts stay on your Mac" are the maker's statements; not verified, network traffic not inspected.
- No privacy policy or impressum naming a country (footer names PyModel LLC only).

## 4. Alternatives (and when each is better)
- LM Studio (proprietary, free), Ollama (MIT), MLX Serve (MIT, Mac only), MLXCEL (Apache-2.0) — all own reviews; better when you need a chat model or non-Mac systems.

## 5. What our page adds
- Platform and memory limits, the network-sharing default and the benchmark provenance in one place, plus a list of what was not verified. No hands-on test.
