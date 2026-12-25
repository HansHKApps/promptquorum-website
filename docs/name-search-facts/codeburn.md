# CodeBurn (read for /power-local-llm/codeburn-review)

## 1. Not said up front
- Desktop app, macOS menu bar and Windows tray telemetry is on by default and includes model, tool, skill and MCP server names; CLI sends nothing | https://github.com/getagentseal/codeburn#telemetry | read 2026-12-25
- Costs are calculated at published API prices, not an invoice | https://github.com/getagentseal/codeburn | read 2026-12-25

## 2. Known problems
- Open report: multi-tier models priced at the first tier | https://github.com/getagentseal/codeburn/issues/2015 | read 2026-12-25
- Windows .msi tray preview is unsigned | https://github.com/getagentseal/codeburn/releases/tag/windows-v0.9.29 | read 2026-12-25

## 3. Reasons for care
- Network calls: LiteLLM prices, Frankfurter rates, provider quota with stored credentials, cursor.com usage export | https://github.com/getagentseal/codeburn | read 2026-12-25

## 4. Alternatives (and when each is better)
- claude-devtools: Claude Code only | /power-local-llm/claude-devtools-review
- Mission Control: also dispatches tasks | /power-local-llm/mission-control-review
- Torrix: records your own agents' calls | /power-local-llm/torrix-review

## 5. What our page adds
- Telemetry default and off switch, estimate caveat, network calls in one place.
