# Crush (read for /power-local-llm/crush-review)

## 1. Not said up front
- Licensed FSL-1.1-MIT, not MIT today: competing commercial use is excluded; each version gets an MIT grant after two years. | https://github.com/charmbracelet/crush/blob/main/LICENSE.md | read 2026-12-25
- Pseudonymous usage metrics are on by default; opt out with CRUSH_DISABLE_METRICS=1, DO_NOT_TRACK=1 or config. | https://crush.charm.land/advanced/metrics | read 2026-12-25
- Provider and model lists update automatically by default. | https://crush.charm.land/advanced/provider-updates | read 2026-12-25

## 2. Known problems
- Nothing collected from the issue tracker in this run.

## 3. Reasons for care
- The permission check on shell commands is described as best effort; use a container or VM for untrusted repositories. | https://crush.charm.land/configuration/permissions | read 2026-12-25
- Read-only commands run without a prompt; yolo mode skips prompts. | https://crush.charm.land/configuration/permissions | read 2026-12-25

## 4. Alternatives (and when each is better)
- OpenCode (MIT), goose (Apache-2.0), OpenHands (larger workspace). | PromptQuorum reviews and tiles | read 2026-12-25

## 5. What our page adds
- License terms, metrics default, local model setup and approval behaviour in one place, in 9 languages.
