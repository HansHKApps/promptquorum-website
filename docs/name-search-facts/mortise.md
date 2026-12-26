# Mortise (read for /power-local-llm/mortise-review)

Original source: https://www.mortiseapp.com/ (robots.txt read first: only /admin/ disallowed)

## 1. Not said up front
- App Store requires iOS 26.0 / iPadOS 26.0 on iPhone and iPad, macOS 14.0 + M1 on Mac; the home page leads with pay-once and mentions iOS 26 in its FAQ | https://apps.apple.com/us/app/mortise-private-on-device-ai/id6802067148 ; https://www.mortiseapp.com/ | read 2026-12-26
- Price $4.99 (US); DE/FR/ES 5,99 EUR; JP 800 yen; BR R$ 29,90; KR 7,700 won (iTunes lookup per storefront) | https://itunes.apple.com/lookup?id=6802067148&country=de (and fr, es, jp, br, kr) | read 2026-12-26
- App size 1,068,875,776 bytes; large model downloads wait for Wi-Fi on iPhone/iPad unless cellular allowed | lookup API; store text | read 2026-12-26

## 2. Known problems
- Maker states models can be confidently wrong and output is not filtered; terms: not professional advice | https://www.mortiseapp.com/terms/ | read 2026-12-26
- Model ratings come from the maker's own 72-task test, not a general benchmark | https://www.mortiseapp.com/models/ | read 2026-12-26
- No source repository linked (none found).

## 3. Reasons for care
- Six cases where data can leave the device (Hugging Face downloads, Wikipedia/Wikidata lookups, open links, model-opened pages up to three per reply, emailed reports, Device Sync on LAN); lookups/links/pages off by default | https://www.mortiseapp.com/privacy/ (updated 2026-11-02) | read 2026-12-26

## 4. Alternatives
- Locally AI, PocketPal AI, Private LLM, Enclave AI (existing reviews on this site)

## 5. What our page adds
- iOS 26 requirement, one-time price and data-flow facts together, 9 languages, maker claims attributed, nothing tested.
- Publisher: Exception To Policy, Seattle, Washington (privacy policy); governing law State of Washington, United States (terms) -> HQ US.
