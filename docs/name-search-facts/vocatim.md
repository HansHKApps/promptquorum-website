# Vocatim (read for /power-local-llm/vocatim-review)

## 1. Not said up front
- The free tier covers the first 10 minutes of every recording; a one-time purchase removes the limit (site lists $39.99 US, 39,99 EUR, 6,000 JPY, 55,000 KRW, R$ 129,90 on its localized pages) | https://vocatim.app/support/ and https://vocatim.app/ | read 2026-12-26
- Speech and language models are downloaded before offline use, from the maker's Cloudflare mirror and Hugging Face; both see the IP address and the file requested | https://vocatim.app/privacy/ | read 2026-12-26
- Requirements: iOS 17.0+, macOS 14.0+ on Apple M1 or later, watchOS 10.0+; Qwen3.5 4B needs 8 GB (iPhone/iPad), 9B needs 16 GB (Mac); translation needs iOS/iPadOS/macOS 26.4+; Mac meeting audio needs macOS 15.2+ | App Store listing and https://vocatim.app/support/ | read 2026-12-26
- App size about 90 MB (iTunes lookup fileSizeBytes 90,470,400); model sizes not stated on the pages read | https://itunes.apple.com/lookup?id=6761047706 | read 2026-12-26
## 2. Known problems
- Live captions need a live transcription model that does not exist for every language (for example Chinese, Norwegian); conversation mode covers eight languages; Czech and Slovak are not offered by Apple's on-device translation; Swedish, Danish and Norwegian not available for translation | https://vocatim.app/support/ | read 2026-12-26
- Apple Watch only records (up to 3 hours); it does not transcribe; recording waits on the watch if the iPhone is away | https://vocatim.app/support/ | read 2026-12-26
- Mac system-audio recording excludes FaceTime calls and calls handed over from an iPhone | https://vocatim.app/private-meeting-notes-mac/ | read 2026-12-26
- We found nothing on accuracy benchmarks (not the same as "there are none")
## 3. Reasons for care
- On a Mac, optional AI-app access (off by default) lets an AI app read transcripts; with an online model that data goes to its provider; ChatGPT via an OpenAI tunnel passes it through OpenAI servers | https://vocatim.app/privacy/ | read 2026-12-26
- Saving a location sends the position to Apple's map service; Apple may collect usage metrics for its Translation framework (not the text) | https://vocatim.app/privacy/ | read 2026-12-26
- The support page asks users to tell everyone and get consent before recording a conversation; rules depend on country | https://vocatim.app/support/ | read 2026-12-26
- Seller is an individual (name omitted); no address, imprint or country on the site or policy -> no HQ flag | https://vocatim.app/privacy/ | read 2026-12-26
- Closed source; models under their own licenses (CC BY 4.0, OpenMDW, NVIDIA Open Model License, MIT) | https://vocatim.app/support/licenses/ | read 2026-12-26
## 4. Alternatives (and when each is better)
- Aiko, Whisper Notes, MacWhisper, Notely Voice | existing PromptQuorum reviews
## 5. What our page adds
- Free limit, downloads, requirements and data flow in one place, maker statements attributed; not tested by PromptQuorum
