# L3M (read for /power-local-llm/l3m-review)

All sources read 2026-12-26. No hands-on testing by PromptQuorum.

## 1. Not said up front
- The one-time unlock price is not stated on the product page, the privacy policy, the terms or the App Store page (no in-app purchase list shown) | https://cuprbotlabs.com/products/l3m/ | read 2026-12-26
- The product page text still says "Coming soon to the App Store" while the App Store lookup lists version 1.0.0 released 2026-11-06 | https://cuprbotlabs.com/products/l3m/ and https://itunes.apple.com/lookup?id=6827596001 | read 2026-12-26
- Minimum OS is iOS 18.0 / iPadOS 18.0; the store also lists macOS 15.0 with Apple M1 or later and visionOS 2.0; the product page names only iPhone and iPad | https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001 | read 2026-12-26
- The 14-day trial starts only when the user chooses, as a $0 purchase through Apple; afterwards the app locks until the one-time Lifetime Unlock | https://cuprbotlabs.com/ios/l3m/terms/ (effective 2026-11-03) | read 2026-12-26
- Store listing language: English only; size 78.6 MB | https://apps.apple.com/us/app/private-ai-chat-offline-l3m/id6827596001 | read 2026-12-26

## 2. Known problems
- First release (1.0.0, 2026-11-06); zero ratings in the iTunes lookup (userRatingCount 0) | https://itunes.apple.com/lookup?id=6827596001 | read 2026-12-26
- Maker: "Small models on a phone can be wrong, so check anything important" | product page | read 2026-12-26
- Terms: answers "can be wrong, incomplete, or out of date"; do not rely on them for medical, legal, financial or safety decisions | https://cuprbotlabs.com/ios/l3m/terms/ | read 2026-12-26

## 3. Reasons for care
- Privacy policy: usage events are "not optional" (screens viewed, features used), sent to PostHog with a random identifier; approximate country and city derived from IP; events never include chats, files, answers or prompts | https://cuprbotlabs.com/ios/l3m/privacy/ (effective 2026-11-03) | read 2026-12-26
- Network: PostHog (always on), Hugging Face (model downloads; receives IP address and file name), Apple and RevenueCat (purchases), iCloud CloudKit (feedback, only when sent) | privacy policy | read 2026-12-26
- App Store privacy label (developer-provided, not verified by Apple): linked data = purchase history, email address, customer support, user ID; unlinked analytics = coarse location, product interaction, performance data, other diagnostic data | App Store page | read 2026-12-26
- Terms: downloaded models carry their own licences; Supertonic voice under BigScience Open RAIL-M with use restrictions; acceptable-use list | https://cuprbotlabs.com/ios/l3m/terms/ | read 2026-12-26
- Operator CuprBot Labs Inc.: no postal address, no country of incorporation, no governing-law country on policy, terms or company privacy page -> no HQ flag | https://cuprbotlabs.com/privacy , /ios/l3m/privacy/ , /ios/l3m/terms/ | read 2026-12-26

## 4. Alternatives (and when each is better)
- Locally AI (free, closed source, iPhone/iPad/Mac, MLX): tile data | /power-local-llm/locally-ai-review
- PocketPal AI (free, MIT, iOS and Android): tile data | /power-local-llm/pocketpal-ai-review
- Haplo AI (paid app, adds image input and generation): tile data | /power-local-llm/haplo-ai-review
- Enclave AI (free download, Pro subscription): tile data | /power-local-llm/enclave-ai-review

## 5. What our page adds
- Unlisted price, always-on usage events and the site/store mismatch in one place; plain data-flow list; not tested.
