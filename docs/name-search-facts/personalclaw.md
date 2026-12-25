# PersonalClaw (read for /power-local-llm/personalclaw-review)

## 1. Not said up front
- All three spend ceilings (tokens per run, tokens per day, dollars per day) default to zero = unlimited; they bind unattended work only, not chat; the dollar figure is an estimate | https://github.com/PersonalClaw/PersonalClaw/blob/main/docs/guides/when-not-to-use-personalclaw.md | read 2026-12-25
- Windows only through WSL2 or Docker Desktop; no store app for phones | same guide | read 2026-12-25
## 2. Known problems
- Pre-1.0: no data migration, updates may require recreating data | https://github.com/PersonalClaw/PersonalClaw | read 2026-12-25
- Desktop builds are experimental and unsigned (macOS dmg ad-hoc signed, not notarized) | same | read 2026-12-25
## 3. Reasons for care
- App code runs as the user; app network permission is not enforced | when-not-to-use guide | read 2026-12-25
- Update check contacts GitHub by default; can be switched off | https://github.com/PersonalClaw/PersonalClaw | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenClaw, Hermes Agent, Row-Bot, OpenHuman | existing PromptQuorum reviews
## 5. What our page adds
- Spend-cap default up front, platform limits, upgrade risk.
