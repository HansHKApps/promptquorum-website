# AstrBot (read for /power-local-llm/astrbot-review)

## 1. Not said up front
- Usage metrics are on by default (`disable_metrics: False`); each upload adds host name, installation ID, OS, Python and AstrBot version | https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/utils/metrics.py | read 2026-12-25
- The EULA says no conversation content or personally identifying information is collected; opt-out is ASTRBOT_DISABLE_METRICS=1 | https://github.com/AstrBotDevs/AstrBot/blob/master/EULA.md | read 2026-12-25
- Dashboard default host 0.0.0.0, port 6185 | https://github.com/AstrBotDevs/AstrBot/blob/master/astrbot/core/config/default.py | read 2026-12-25

## 2. Known problems
- GitHub Advisory Database lists several advisories, including critical RCE via hard-coded JWT key (CVE-2025-55449, fixed 3.5.18) | https://github.com/advisories/GHSA-4m32-cjv7-f425 | read 2026-12-25 (list via api.osv.dev)

## 3. Reasons for care
- Third-party plugins are not audited by the team | EULA section 3 | read 2026-12-25
- Desktop app is not recommended for long-term server operation | https://docs.astrbot.app/en/deploy/astrbot/desktop.html | read 2026-12-25
- With Docker, the agent's "local" runtime is the container | https://docs.astrbot.app/en/use/astrbot-agent-sandbox.html | read 2026-12-25

## 4. Alternatives (and when each is better)
- LangBot (visual workflow canvas, beta), QwenPaw (built-in llama.cpp runtime), nanobot (smaller personal agent) | PromptQuorum directory entries | read 2026-12-25

## 5. What our page adds
- The metrics and dashboard defaults read from source code, next to the setup options and alternatives.
