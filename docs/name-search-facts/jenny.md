# Jenny (read for /power-local-llm/jenny-review)

## 1. Not said up front
- The Google Play app of the same name is a subscription that sends messages through the maker's server to a hosted model (today DeepSeek V4.1 Flash served by DeepInfra) | https://jenny.flagdizero.com/play/privacy/en/ | read 2026-12-25
- Jenny is a fork of HKUDS/nanobot | https://github.com/flagdizero/jenny-android-ai-agent/blob/main/FORK_BOUNDARY.md | read 2026-12-25
- Phone use (controlling other apps) needs Android 14 or later | https://jenny.flagdizero.com/docs/using/phone-use/ | read 2026-12-25

## 2. Known problems
- The maker's docs say the full loop from a phone to a self-hosted server over LAN or Tailscale with TLS has not been verified on a real device | https://jenny.flagdizero.com/docs/reference/local-models/ | read 2026-12-25
- Open request: no global request pacing, so provider rate limits can be hit (user report, issue #47) | https://github.com/flagdizero/jenny-android-ai-agent/issues/47 | read 2026-12-25

## 3. Reasons for care
- python_exec is not a sandbox; provider API keys are stored in plain text; prompt injection is not solved | https://jenny.flagdizero.com/docs/internals/security-model/ | read 2026-12-25
- With a hosted provider, messages, tool results, read files and (if enabled) location go to it; web search goes to Bing | https://jenny.flagdizero.com/privacy/ | read 2026-12-25
- Sideloaded APK signed by the maker, not by a store | https://jenny.flagdizero.com/docs/start/install/ | read 2026-12-25

## 4. Alternatives (and when each is better)
- nanobot: the upstream project, for a computer or server | /power-local-llm/nanobot-review
- OpenClaw: desktop/server agent | /power-local-llm/openclaw-review
- PhoneClaw: iPhone | /power-local-llm/phoneclaw-review
- Pocketbot: on-device chat on iPhone/iPad | /power-local-llm/pocketbot-review

## 5. What our page adds
- The two builds side by side and which one can use your own model.
