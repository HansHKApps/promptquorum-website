# SeekerClaw (read for /power-local-llm/seekerclaw-review)

## 1. Not said up front
- The phone runs the agent, not the model: the README says the model answers from the provider or your own server (stated near the top and under Limits) | https://github.com/sepivip/SeekerClaw#limits | read 2026-12-25
- Custom and Ollama-style endpoints are added in Settings after the first setup, which offers Claude, OpenAI, xAI Grok and OpenRouter | https://github.com/sepivip/SeekerClaw#get-started | read 2026-12-25
- The custom-provider check expects a base URL, a model and a non-empty API key | https://github.com/sepivip/SeekerClaw/blob/main/app/src/main/java/com/seekerclaw/app/ui/settings/ProviderConfigScreen.kt | read 2026-12-25
- Firebase Analytics is on by default and can be switched off in Settings | https://seekerclaw.xyz/privacy.html | read 2026-12-25

## 2. Known problems
- Declining a wallet connection re-opens the wallet and then shows an authorization error (issue 464, open) | https://github.com/sepivip/SeekerClaw/issues/464 | read 2026-12-25
- Camera check and capture time out on a Solana Seeker with Android 15 (issue 234, open) | https://github.com/sepivip/SeekerClaw/issues/234 | read 2026-12-25
- Samsung and Xiaomi systems can stop the background service | https://github.com/sepivip/SeekerClaw#limits | read 2026-12-25

## 3. What to be careful with
- AI mistakes, prompt injection and irreversible wallet transactions; the optional burner wallet signs on its own within caps | https://github.com/sepivip/SeekerClaw#important-safety-notice | read 2026-12-25

## 4. Alternatives
- OpenClaw, PhoneClaw, PicoClaw, PocketPal AI (existing reviews on PromptQuorum)

## 5. What this page adds
- Where the model runs, how to connect your own server, default analytics and wallet risks in one place, with sources
