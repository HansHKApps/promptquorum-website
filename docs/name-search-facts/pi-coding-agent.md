# Pi coding agent (read for /power-local-llm/pi-coding-agent-review)

## 1. Not said up front
- No built-in permission system; runs with the user's permissions and does not ask before every tool call. Not on the pi.dev front page. | https://github.com/earendil-works/pi#permissions--containerization and https://docs.earendil.com/pi/latest/security | read 2026-12-25
- Version checks, release manifest and model list contact Earendil services (app version, OS, runtime, CPU type, IP); `pi --offline` turns the automatic ones off. | https://pi.dev/privacy | read 2026-12-25

## 2. Known problems
- Nothing collected from the issue tracker in this run.

## 3. Reasons for care
- Extensions and package installers run with the same permissions; prompt injection can steer the model. | https://docs.earendil.com/pi/latest/security | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenCode (desktop plus terminal), goose (general agent with desktop app), little-coder (small local models). | PromptQuorum reviews and tiles | read 2026-12-25

## 5. What our page adds
- Permission, data flow and local-model routes in one place, in 9 languages.
