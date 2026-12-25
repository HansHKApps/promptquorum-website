# Kun (read for /power-local-llm/kun-review)

## 1. Not said up front
- The license is PolyForm Noncommercial 1.0.0; commercial use, hosted services and integration into commercial products need separate written permission; companies may request a free written internal-use authorization by email | https://github.com/KunAgent/Kun/blob/master/LICENSE | read 2026-12-25
- The README repeats it: "for learning, research, and noncommercial use only" | https://github.com/KunAgent/Kun#license | read 2026-12-25
- The website home page shows Chinese text first with an English summary line; README and release notes exist in English | https://www.kun-agent.com | read 2026-12-25
- Installers are about 257 to 330 MB each (release asset sizes, v0.4.11); no minimum RAM or disk figure is published | https://github.com/KunAgent/Kun/releases/tag/v0.4.11 | read 2026-12-25
- No price page or paid plan found on the site or README (we found nothing; not the same as "there is none")
## 2. Known problems
- KunDive voice screen assistant: macOS and Windows only; standard builds open only read-only guide and walkthrough modes, recording off by default | https://github.com/KunAgent/Kun/releases/tag/v0.4.11 (release notes) | read 2026-12-25
- One open GitHub issue at read time: user report that DeepSeek 4.1 Flash cannot see images (#1513, 2026-12-22) | https://github.com/KunAgent/Kun/issues/1513 | read 2026-12-25 (a user report)
- Remote-control relay and mobile attachment transport use TLS but not yet end-to-end encryption, per the privacy policy | https://www.kun-agent.com/privacy/en | read 2026-12-25
## 3. Reasons for care
- With cloud models, the context of the active request leaves for the provider you chose (README) | https://github.com/KunAgent/Kun#local-first-by-design | read 2026-12-25
- Privacy policy gives the official DeepSeek API as an example of a provider that processes data in China and uses disk-based context caching by default | https://www.kun-agent.com/privacy/en | read 2026-12-25
- Downloads and update checks through the website write an analytics event with hashed IP and User-Agent plus Cloudflare country/region data; the site runs Cloudflare Web Analytics | https://www.kun-agent.com/privacy/en | read 2026-12-25
- Agents can read, change files and run commands when approved; tool calls, workspace roots and remote desktop grants ask permission first (README) | https://github.com/KunAgent/Kun#local-first-by-design | read 2026-12-25
- Operator on the privacy policy: "Kun project maintainers"; no company address, imprint or country stated | https://www.kun-agent.com/privacy/en | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenCode (MIT, terminal-first coding agent), Goose (Apache-2.0, Linux Foundation), Atomic Bot (same PolyForm Noncommercial license), Hermes Desktop (MIT) | existing PromptQuorum reviews
## 5. What our page adds
- License limits, local-model and data-flow facts, and platform list in one place, with the maker's own statements attributed
