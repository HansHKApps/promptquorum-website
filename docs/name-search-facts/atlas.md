# Atlas (read for /power-local-llm/atlas-review)

## 1. Not said up front
- A fresh install comes with Atlas Agent only, and Atlas Agent needs a synced organization. | https://docs.tryatlas.cc/docs/getting-started/quickstart | read 2026-12-25
- Every organization on the Free plan starts with no AI credits, so Atlas Agent cannot run there until credits are bought. | https://docs.tryatlas.cc/docs/team/ai-access | read 2026-12-25
- Requests to Atlas-provided models pass through Atlas's gateway even from a Local project. | https://www.tryatlas.cc/terms (5.6) | read 2026-12-25

## 2. Known problems
- Open issue 370 (user report, 2026-10-06): agent shell commands fail on the Linux 0.4.0 build. | https://github.com/tryatlas/atlas/issues/370 | read 2026-12-25
- Open issue 335 (user report, 2026-10-01): memory extraction does not run without AI grants or an own provider key, with no notice. | https://github.com/tryatlas/atlas/issues/335 | read 2026-12-25
- Releases are tagged alpha. | https://github.com/tryatlas/atlas/releases | read 2026-12-25

## 3. Reasons for care
- Open issue 301 (2026-09-22): a manually approved patch is written outside the sandbox. Current code not checked. | https://github.com/tryatlas/atlas/issues/301 | read 2026-12-25
- Usage analytics (PostHog) are on by default and linked to the account after sign-in. | https://github.com/tryatlas/atlas/blob/main/TELEMETRY.md | read 2026-12-25
- External agents send content to their own providers. | https://github.com/tryatlas/atlas | read 2026-12-25
- Built-in Model Chat provider list contains hosted services only. | https://github.com/tryatlas/atlas/blob/main/src-tauri/src/commands/modelchat.rs | read 2026-12-25

## 4. Alternatives (and when each is better)
- Emdash, Orca, T3 Code: when you only need to run agents in parallel and no team record. | PromptQuorum reviews of each | read 2026-12-25

## 5. What our page adds
- Account, credit, telemetry and routing rules from five documents in one place, and a short comparison.
