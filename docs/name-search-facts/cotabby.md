# Cotabby (read for /power-local-llm/cotabby-review)

## 1. Not said up front
- The website says text never leaves the Mac; the README documents an optional OpenAI-compatible engine that sends the request to any configured endpoint, including public HTTPS | https://github.com/FuJacob/cotabby/blob/main/README.md | read 2026-12-25
- With screen context on, a bounded screen-text excerpt can go to that endpoint | https://github.com/FuJacob/cotabby/blob/main/FAQ.md | read 2026-12-25
- Homebrew needs the project tap; the website FAQ omits that step | https://cotabby.app , README | read 2026-12-25

## 2. Known problems
- Beta. Open user report: official OpenAI API with a model rejecting max_tokens gave no suggestions | https://github.com/FuJacob/cotabby/issues/983 | read 2026-12-25

## 3. Reasons for care
- Accessibility required, Screen Recording optional, Input Monitoring dropped in 0.7.0-beta | https://cotabby.app/release-notes | read 2026-12-25
- Privacy page dated 20 May 2026 lists only update checks and model downloads | https://cotabby.app/privacy | read 2026-12-25

## 4. Alternatives (and when each is better)
- Pretype (open source, macOS 26, Apple Silicon); Kerlig (paid writing and chat app); GPTLocalhost (inside Word) | promptquorum.com tiles

## 5. What our page adds
- The remote-endpoint exception to the "never leaves your Mac" wording, permission changes and the install step, in one place.
