# Reply Better AI — fact file (read 2026-12-25)

originalSource: https://replybetterai.com/
nugget angle: on-device mode lists 22 GB of free disk (https://replybetterai.com/on-device-ai, quoting Chrome documentation checked 2026-11-01)
EN title: Reply Better AI Review: On-Device Mode Lists 22 GB of Free Disk

## Freshness
- GitHub dantnan/reply-better-ai: release v1.8.1 published 2026-11-08 (default OpenRouter model Claude Haiku 5.5); v1.8.0 2026-11-08 (write-in language, writing rules, site off switch, activeTab permission removed). MIT, repo created 2025-03-28, not archived, 6 stars.
- Firefox AMO API: version 1.8.0, last updated 2026-11-08.
- Stale warning: off (47 days).

## Product
- Free MIT browser extension for Chrome (Web Store id dpdibbijcljdjnafjnmaljphpkfojlkb) and Firefox (AMO slug reply-better-ai); site says Edge, Brave, Arc use the Chrome listing. Maker: Antnan.
- Engines: on-device Gemini Nano (desktop Chrome only; EN/DE/ES/FR/JA); local Ollama / LM Studio / OpenAI-compatible server (opt-in, not used by Auto; CORS needed; base URL ends /v1); Groq (free key); OpenRouter (500+ models). Auto = on-device if supported, else Groq, else OpenRouter (README).
- On-device requirements per site (Chrome docs checked 2026-11-01): >=22 GB free disk, GPU >4 GB VRAM or 16 GB RAM + 4 cores, Windows 10/11, macOS 13+, Linux, ChromeOS Chromebook Plus; unmetered connection for first download; not Firefox, not phones.
- Privacy policy (updated 2026-11-07): no developer servers, no telemetry; keys stored unencrypted in browser storage.local; reply mode sends selected conversation text or, with Use page text, up to about 6000 characters; content script on http(s) pages, reads page text only on user action; only `storage` permission since 1.8.0.
- HQ: policy names no country or entity -> no flag.

## Alternatives linked
thunderai-review, lexicon-review, pretype-review (all exist in slugs.ts). No compare block (not in writing-documents tools list).
