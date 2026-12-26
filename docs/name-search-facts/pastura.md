# Pastura (read for /power-local-llm/pastura-review)

## 1. Not said up front
- Needs an iPhone 15 Pro or newer on iOS 18+: on-device models need about 6.5 GB of RAM, so the iPhone 15 and earlier are out of scope | https://pastura.app/ (FAQ), https://pastura.app/support/ | read 2026-12-26
- First launch needs a one-time model download: Gemma 4 E2B or Qwen 3 4B, "about 3 GB each" per the website; the README catalog lists ~2.6 GB (Gemma 4 E2B QAT) and ~2.5 GB (Qwen 3 4B) | https://pastura.app/ , https://github.com/tyabu12/pastura (README) | read 2026-12-26
- You cannot chat with the agents, by design: it is an observation app, not a chat app | https://pastura.app/ (FAQ) | read 2026-12-26
- The app is open source: GitHub reports the MIT license | https://github.com/tyabu12/pastura | read 2026-12-26
- iOS only for now; Android "is on the list" | https://pastura.app/ (FAQ) | read 2026-12-26
## 2. Known problems
- Maker's measured speed: roughly 9 to 16 tok/s on an iPhone 16e with Gemma 4 E2B (maker figure, not reproduced); heat is "unavoidable during longer sessions", the app paces inference by thermal state | https://pastura.app/ (FAQ) | read 2026-12-26
- Only two models are offered today ("More models on the way") | https://pastura.app/ | read 2026-12-26
- Store rating 12+ with mild mature/suggestive themes, profanity and cartoon/fantasy violence advisories; the privacy policy says 13+ | iTunes lookup id6788409688; https://pastura.app/legal/privacy-policy/ | read 2026-12-26
- GitHub shows open issues (32 at read time); not reviewed one by one | GitHub API | read 2026-12-26
## 3. Reasons for care
- Privacy policy (effective 2026-04-25): no data collected, store label "Data Not Collected"; the app makes two kinds of outbound requests, the Shared Scenarios index (raw.githubusercontent.com) and the model download (huggingface.co), which see your IP address and User-Agent | https://pastura.app/legal/privacy-policy/ | read 2026-12-26
- The policy says future versions may add optional, opt-in cloud features, with the policy revised first and on-device remaining the default | https://pastura.app/legal/privacy-policy/ | read 2026-12-26
- Operator: an individual developer (a private person; name not repeated here); no address or country in the policy -> no HQ flag | https://pastura.app/legal/privacy-policy/ | read 2026-12-26
## 4. Alternatives (and when each is better)
- Private Mind and KernelAI (on-device chat on the phone, when you want to talk to the model), CAMEL and CrewAI (Python multi-agent frameworks on a computer, when you want programmable agents) | existing PromptQuorum reviews
## 5. What our page adds
- Device and download requirements in one place, the data flow (two outbound requests), the version date and a plain note that no hands-on test was done, in 9 languages
