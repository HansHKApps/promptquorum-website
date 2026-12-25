# Name-search facts: LunarGate (read 2026-12-25)

## 1. Not said up front
- The README example for connecting the Dashboard sets share_prompts, share_responses and remote_control to true; the text below it says to keep the share flags off for metrics only and to leave remote_control false unless wanted. | https://github.com/lunargate-ai/gateway | read 2026-12-25
- With remote control on, each Dashboard sandbox request and complete response pass through the control channel even if prompt and response sharing are off. | https://docs.lunargate.ai/guides/observability/ | read 2026-12-25
- A release check to get.lunargate.ai is on by default and sends version and CPU architecture; update_check.enabled: false disables it. | https://github.com/lunargate-ai/gateway | read 2026-12-25

## 2. Known problems
- No open issues on the day read (issues #1 to #7 closed). | https://github.com/lunargate-ai/gateway/issues | read 2026-12-25

## 3. Reasons for care
- The maker states the project is under active development and configuration may still change. | https://github.com/lunargate-ai/gateway | read 2026-12-25
- Inbound authentication is basic API-key auth; external auth is not implemented; docs advise against direct public exposure. | https://docs.lunargate.ai/guides/security/ | read 2026-12-25
- Only a cookie policy found on the site; no privacy policy, terms or imprint. | https://lunargate.ai/cookie-policy | read 2026-12-25

## 4. Alternatives
- LiteLLM, ClawRouter, Plano (own reviews). | https://www.promptquorum.com/power-local-llm/litellm-review | read 2026-12-25

## 5. What our page adds
- Separates the sharing switches from the remote-control path and flags the all-on README sample. | https://docs.lunargate.ai/reference/configuration-data-sharing/ | read 2026-12-25
