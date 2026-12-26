# Mura (read for /power-local-llm/mura-review)

## 1. Not said up front
- The homepage leads with "no servers", "no account" and "no telemetry on what you say"; the privacy policy adds anonymous usage events via Google Firebase Analytics and Mixpanel, crash reports via Firebase Crashlytics and settings from Firebase Remote Config, with no chat content | https://www.getmurai.com/privacy | read 2026-12-26
- The iPhone app needs iOS 26.0 or later | https://itunes.apple.com/lookup?id=6783839112 (minimumOsVersion 26.0) and https://www.getmurai.com/ FAQ | read 2026-12-26
- Models are separate downloads from Hugging Face; iPhone sizes 0.73 GB (Llama 3.2 1B) to 5.18 GB (Gemma 4 E4B), 4 GB to 8 GB RAM required | https://www.getmurai.com/models | read 2026-12-26
- App Store title is the long "Offline LLM - Locally AI Chat"; Google Play title is "Mura: Private Offline AI Chat"; seller Pale Blue Software Ltd on both | iTunes lookup and Google Play listing | read 2026-12-26
- The homepage also advertises Mura PA, a personal assistant hosted in the EU with a waitlist; not the on-phone app | https://www.getmurai.com/ | read 2026-12-26

## 2. Known problems
- App Store version 2.5 is dated 2026-10-19; Google Play shows "Updated on Dec 22, 2026" with release notes for 1.2 (two different version numbers across stores) | iTunes lookup, Google Play | read 2026-12-26
- App Store lists app languages EN, FR, PT, ES only (no Japanese, Korean or German) | iTunes lookup | read 2026-12-26
- Age rating 17+ on the App Store | iTunes lookup | read 2026-12-26
- Privacy policy is dated 2026-06-20, older than the latest store versions | https://www.getmurai.com/privacy | read 2026-12-26
- No source repository linked on the homepage (we found nothing; not a statement that none exists) | https://www.getmurai.com/ | read 2026-12-26

## 3. Reasons for care
- Third-party analytics and remote config as above; Google Play data safety says the app may collect app activity, app info and performance, device or other IDs | Google Play listing | read 2026-12-26
- Model downloads expose the IP address to Hugging Face | privacy policy section 4 | read 2026-12-26
- Terms: AI output may be inaccurate, no reliance for medical, legal, financial or safety matters; model licences (Llama, Gemma and others) apply on top | https://www.getmurai.com/terms | read 2026-12-26
- Terms name Cyprus law and courts; no company address in the policy | https://www.getmurai.com/terms | read 2026-12-26

## 4. Alternatives (and when each is better)
- PocketPal AI: open source (MIT) local chat client for iOS and Android, better if you want inspectable code | /power-local-llm/pocketpal-ai-review
- Private Mind: open source (MIT), on-device document questions | /power-local-llm/private-mind-review
- KernelAI: free chat app with a large model catalog, documents and Shortcuts (closed source) | /power-local-llm/kernelai-review
- Locally AI: closed-source MLX runner for iPhone, iPad and Mac | /power-local-llm/locally-ai-review

## 5. What our page adds
- The analytics and remote-settings services, the iOS 26 requirement and the model sizes in one place, with both store dates and no testing claims.
