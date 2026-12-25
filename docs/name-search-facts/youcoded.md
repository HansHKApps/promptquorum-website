# YouCoded (read for /power-local-llm/youcoded-review)

## 1. Not said up front
- Local models do not run on Android: the 1.3.5 changelog lists as a known issue that Assistant settings shows the Local models page there, but local models do not run on phones | https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md | read 2026-12-25
- The local engine is a bundled llama.cpp (build b13146 in 1.3.5); models are downloaded from a curated list (Qwen, Gemma, GPT-OSS families, 2B to 122B) | https://github.com/itsdestin/youcoded/blob/master/docs/engine-dependencies.md and curated-models.json | read 2026-12-25
- The site names no minimum RAM or disk for local models; the 1.3.5 notes say a fit badge shows the memory a model needs against what the computer has | https://github.com/itsdestin/youcoded/blob/master/CHANGELOG.md | read 2026-12-25
- Claude and ChatGPT are used through your own plans (Claude through the Claude Code CLI the app installs or drives, ChatGPT through a sign-in); the Terms (section 8, on the iPhone app) tell the user to follow each provider's terms, including its rules on using an account in other apps; the Terms also say YouCoded does not provide, resell or pay for any AI service | https://github.com/itsdestin/youcoded/blob/master/TERMS.md | read 2026-12-25
- The homepage lists a free GitHub account as required for sync and marketplace; the install dialog calls GitHub sign-in optional | https://youcoded.ai/ | read 2026-12-25
## 2. Known problems
- Windows: installer prompts SmartScreen guidance ("More info, Run anyway") on the maker's install instructions | https://youcoded.ai/ | read 2026-12-25
- iPhone app is a TestFlight beta; the README says iOS and iPadOS are "in exploration" | https://github.com/itsdestin/youcoded#readme | read 2026-12-25
- One-person project ("So far, it's just me") and the security policy calls it hobbyist scale | https://youcoded.ai/security.html | read 2026-12-25
## 3. Reasons for care
- The assistant can act on files and a browser; it asks before it acts, full-auto mode lets it act without asking (maker FAQ) | https://youcoded.ai/ | read 2026-12-25
- A once-a-day usage count is on by default: hashed device code, version, platform; country and region from the IP address; can be turned off; the iPhone app sends none | https://github.com/itsdestin/youcoded/blob/master/PRIVACY.md | read 2026-12-25
- Cloud models receive the prompts and attachments under their own policies | https://github.com/itsdestin/youcoded/blob/master/PRIVACY.md | read 2026-12-25
- Company: Destin's Adventures, LLC, Arizona, United States (privacy policy and terms; governing law State of Arizona) | https://youcoded.ai/privacy.html | read 2026-12-25
- No imprint page exists; the privacy policy and the terms were read for the country
## 4. Alternatives (and when each is better)
- Hermes Desktop, Cowork OS, AionUi: other desktop agent apps (our own tile data)
## 5. What our page adds
- The local-versus-cloud split in one table, and the Android limit that the homepage does not mention
