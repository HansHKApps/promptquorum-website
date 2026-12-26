# Newton - Local AI Assistant (read for /power-local-llm/newton-review)

## 1. Not said up front
- The website home page (vxnewton.com) presents "VxNewton" as a Mac app (public beta 0.1.12, Apple Silicon, macOS 14+, 8 GB RAM); the iPhone app is only on the App Store and the privacy page is titled "Privacy for iPhone" | https://vxnewton.com | read 2026-12-26
- Web search is on by default; Newton generates its own search queries and looks them up on DuckDuckGo (maker: not the user's messages or chats); it can be turned off in Settings | https://vxnewton.com/privacy | read 2026-12-26
- Supported iPhones per the listing: iPhone 12 Pro and 12 Pro Max, 13 Pro and 13 Pro Max, iPhone 14 and newer (list names no standard iPhone 12 or 13); iPads: iPad (A16), iPad mini (A17 Pro and A20 Pro), iPad Air and iPad Pro (M1 and later); iOS 18.0 or later; size up to 2.7 GB; English only | https://apps.apple.com/us/app/newton-local-ai-assistant/id6813759807 | read 2026-12-26
- Free; version 2.0; currentVersionReleaseDate 2026-12-19; first release 2026-11-12 (iTunes lookup) | https://itunes.apple.com/lookup?id=6813759807&country=us | read 2026-12-26
- Release notes 2.0: upload photos and files and ask about them using on-device Local AI; improved web search and startup performance | same lookup | read 2026-12-26
## 2. Known problems
- Only 2 US ratings (5.0 average) on the listing at read time (a small sample) | store page | read 2026-12-26
- Listing language: English only (iTunes languageCodesISO2A = EN, also in JP, KR, BR storefronts) | lookup country=jp/kr/br | read 2026-12-26
- iTunes lookup for storefronts DE, FR, ES returned no result and apps.apple.com/de|fr|es/app/id6813759807 returned 404; US, GB, JP, KR, BR, CN, SA returned the listing | read 2026-12-26 (we found no listing there; not proof of a deliberate restriction)
- The release-notes page of the website lists Mac beta versions without dates | https://vxnewton.com/releases | read 2026-12-26
## 3. Reasons for care
- Chats, attachments and settings may be included in iCloud or computer backups; deleting a chat does not remove copies from earlier backups | https://vxnewton.com/privacy | read 2026-12-26
- Newton keeps a processed copy of uploaded files and images until the chat is deleted; it says it never sends them off the iPhone; camera access only when taking a photo | https://vxnewton.com/privacy | read 2026-12-26
- App Privacy label, a developer response not verified by Apple: "Data Not Linked to You", Search History for analytics and app functionality | store page | read 2026-12-26
- Seller on the store: an individual; no company address, imprint or country in the privacy page or site | store page, https://vxnewton.com/privacy | read 2026-12-26
- No public source repository or license text found (we found nothing) | read 2026-12-26
## 4. Alternatives (and when each is better)
- Fullmoon (MIT, MLX small models offline), Ensu (AGPL-3.0, phone and computer), Haplo AI (paid, image generation), Enclave AI (free download, optional Pro with cloud models) | existing PromptQuorum reviews
## 5. What our page adds
- Device list, web-search default and storefront facts in one place; the Mac beta kept apart from the iPhone app; maker claims attributed
