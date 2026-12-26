# Basil (read for /power-local-llm/basil-review)

All sources read 2026-12-26. No hands-on testing by PromptQuorum. App Store title: Private AI Note Taker: Basil. Operator on store: TONSOR LLC.

## 1. Not said up front
- App Store compatibility: iOS 26.0, iPadOS 26.0, macOS 26.0, visionOS 26.0 or later; the website names no OS version and refers to the App Store listing | https://apps.apple.com/us/app/private-ai-note-taker-basil/id6749776500 ; https://basilai.app/llms.txt | read 2026-12-26
- Free plan: 60 minutes a month of recording or upload transcription; terms add 30 minutes per recording and 7-day transcript retention and say no AI summaries on Free, while the pricing page and llms.txt list summaries for Free (sources differ) | https://basilai.app/terms.html (last updated 2026-11-02) ; https://basilai.app/pages/pricing.html | read 2026-12-26
- In-app purchases (US store): Pro Monthly $15.99, Pro Yearly $129.99, Pro Lifetime $199.00, Basil for Law Monthly $19.99, Yearly $199.99; trials 3 days (monthly) and 7 days (annual); Firms custom | App Store page; pricing page | read 2026-12-26
- Intel Macs, Windows, Android, Linux unsupported | https://basilai.app/llms.txt | read 2026-12-26
- Store text: "iCloud Sync is on by default" (library kept in the user's own iCloud account) | App Store description via iTunes lookup | read 2026-12-26

## 2. Known problems
- help.html says transcripts are read-only in the app; the v2.3.1 release notes (2026-12-08) say a finished transcript can be corrected (words, speaker, split, delete) | https://basilai.app/help.html ; iTunes lookup releaseNotes | read 2026-12-26 (site text appears out of date)
- Pricing page lists "Unlimited recording" and "Priority support" for Free, contradicting its own 60-minute limit and comparison table | https://basilai.app/pages/pricing.html | read 2026-12-26
- Speaker separation degrades with crosstalk, distant microphones or similar voices; fully offline use depends on language support (maker's own list) | https://basilai.app/llms.txt | read 2026-12-26
- Terms copyright notice shows 2025 in body and 2026 in footer (minor) | terms page | read 2026-12-26

## 3. Reasons for care
- Privacy policy (last updated 2026-11-15): Basil does not receive audio, transcripts or summaries; no analytics or ad trackers in the app; the website uses Google Analytics and a Meta pixel | https://basilai.app/privacy.html | read 2026-12-26
- With iCloud sync on, the library (audio files, transcripts, summaries) goes to the user's own iCloud account | privacy policy | read 2026-12-26
- With on-device transcription turned off, audio may go to Apple's speech service for some languages | privacy policy; store text | read 2026-12-26
- Speech models are downloaded from Hugging Face (IP address visible to Hugging Face) | privacy policy; help page | read 2026-12-26
- Terms: transcription and summaries may contain errors; Basil gives no legal advice about recording laws and users must follow applicable laws | https://basilai.app/terms.html | read 2026-12-26
- Basil for Law: store text calls the features record-keeping tools, "not legal services or legal advice", no guarantee of a privilege outcome; this review repeats no legal claims | App Store description | read 2026-12-26
- Operator TONSOR LLC: no postal address, no country on privacy policy or terms ("laws of the United States" is governing law only) -> no HQ flag | privacy.html, terms.html | read 2026-12-26

## 4. Alternatives (and when each is better)
- Whisper Notes (paid, iPhone/iPad/Mac, offline speech-to-text with speaker labels): tile data | /power-local-llm/whisper-notes-review
- Aiko (paid, on-device Whisper, 100 languages): tile data | /power-local-llm/aiko-review
- Meetily (MIT community edition, Mac/Windows/Linux, local meeting assistant): tile data | /power-local-llm/meetily-review

## 5. What our page adds
- OS 26 requirement, free-plan limit and source conflicts in one place; plain data-flow list; not tested.
