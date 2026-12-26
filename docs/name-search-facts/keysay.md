# KeySay (read for /power-local-llm/keysay-review)

## 1. Not said up front
- The keyboard cannot use the microphone itself: the KeySay app does the listening and passes the text to the keyboard, which needs "Allow Full Access"; the maker says the words go from the app to the keyboard and nowhere else | https://apps.apple.com/us/app/keysay-private-dictation/id6762168533 | read 2026-12-26
- Its own guide tells users to leave the KeySay app running in the background while dictating | https://keysay.app/offline-dictation-iphone/ | read 2026-12-26
- Free use has a daily limit: "5 free minutes every day"; unlimited use is a $9.99 one-time purchase or a $1.99 monthly plan (US App Store) | https://keysay.app/keysay-vs-apple-dictation/ , store page | read 2026-12-26
- Phonon-2 (English only, from Fermion Research) needs iOS 18 or later; the app itself needs iOS 17 | store release notes, https://apps.apple.com/us/app/keysay-private-dictation/id6762168533 | read 2026-12-26
- Store listing language is English only; the site does not state which dictation languages the built-in Whisper model covers (we found nothing; not the same as "none")
## 2. Known problems
- No independent review, benchmark or accuracy figure; the site says accuracy depends on voice, accent and vocabulary and advises trying it | https://keysay.app/keysay-vs-apple-dictation/ | read 2026-12-26
- No source repository found for the app (closed source as far as we could see)
## 3. Reasons for care
- Smart cleanup uses Apple's on-device model on iPhones with Apple Intelligence (store text); not part of KeySay's own models
- Only network uses named: optional Phonon-2 download (host sees IP) and the purchase check with Apple | https://keysay.app/privacy.html | read 2026-12-26
- Store privacy label: "Data Not Collected" | store page | read 2026-12-26
- Operator: MARINER COMPUTING, LLC (store seller); privacy policy gives no address, no country; no imprint | https://keysay.app/privacy.html | read 2026-12-26 -> no HQ flag
## 4. Alternatives (and when each is better)
- Diction (free iPhone voice keyboard, self-hosted server option), Hovor (Mac and iPhone dictation), Blitztext (free Mac and iPhone dictation), OpenWhispr (desktop and iPhone) | existing PromptQuorum reviews
## 5. What our page adds
- Full Access, background-app and daily free minutes in one place; prices in local currency; every claim attributed to the maker
