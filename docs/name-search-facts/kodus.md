# Kodus (read for /power-local-llm/kodus-review)

## 1. Not said up front
- The in-app AI providers page accepts only a public https URL; a private-network model must be set with environment variables on a self-hosted install | https://docs.kodus.io/en/how_to_use/byok/troubleshooting | read 2026-12-25
- A model connected in the app overrides the one set in .env | https://docs.kodus.io/en/how_to_deploy/deploy_kodus/generic_vm | read 2026-12-25

## 2. Known problems
- Community limits: 10 active Kody rules, 3 plugins per run; custom agents, linked repositories and Cockpit are paid | https://docs.kodus.io/en/how_to_use/pricing | read 2026-12-25
- A review is skipped above 2,000 reviewable files | same page | read 2026-12-25

## 3. Reasons for care
- One anonymous heartbeat per day from self-hosted instances; opt-out KODUS_TELEMETRY_DISABLED=true | https://docs.kodus.io/en/how_to_deploy/deploy_kodus/telemetry | read 2026-12-25
- Dual licence: AGPL-3.0 plus Enterprise Code License for ee/ files | https://github.com/kodustech/kodus-ai/blob/main/license.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- PR-Agent for a lighter community reviewer; OpenQodex to check changes on your machine before a push | promptquorum.com tiles

## 5. What our page adds
- The public-address rule for the in-app model form and the environment-variable route for local models, next to the free-plan limits.
