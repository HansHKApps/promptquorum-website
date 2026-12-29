# SeparateVocals (read for /power-local-llm/separatevocals-review)

Original source: https://separatevocals.com/ (maker not named). All pages read 2026-12-29 (home incl. how-it-works and technical specs, /pricing, /privacy, /terms, /about, /changelog). Not run or tested by PromptQuorum.

## 1. Not said up front
The home page leads with "Remove vocals from any audio or video file in seconds", "Free for files up to 5 min in your browser—zero uploads, no signup, plus optional 4-stem HD".
- Free applies to Standard mode and to tracks up to 5 minutes; longer tracks need Weekly/Monthly; 4 stems and cloud need Enhanced HD minutes | https://separatevocals.com/pricing | read 2026-12-29
- Prices (USD): Weekly $4.90 (regular $5.90) with 120 HD min/week; Monthly $14.99 (regular $19.90) with 500 HD min/month; Pay As You Go 60 / 180 / 500 min for $4.90 / $9.90 / $19.90; 2-stem 1 min per minute, 4-stem 2 | https://separatevocals.com/pricing | read 2026-12-29
- Subscriptions renew automatically; unused subscription minutes do not roll over; payments via Waffo (Merchant of Record) | https://separatevocals.com/pricing | read 2026-12-29
- Mobile Standard mode is capped at 15 minutes; files up to 500 MB; Enhanced HD tracks up to 20 minutes | https://separatevocals.com/ (Technical specs, FAQ) | read 2026-12-29
- Desktop browsers with WebGPU run Kim Vocal 2 (MDX-Net ONNX); mobile and non-WebGPU use 2048-point STFT spectral separation (Web Audio API), not a neural model | https://separatevocals.com/privacy and /terms | read 2026-12-29
- Latest version v1.5, dated 2026-12-17 ("Upgraded Enhanced HD cloud neural engine..."); v1.4 2026-12-02, v1.3 2026-12-01, v1.2 2026-11-28, v1.0 2026-11-25 (public launch) | https://separatevocals.com/changelog | read 2026-12-29

## 2. Known problems
- The maker's own list of limits: no YouTube/Spotify links, no live mic or call processing, no re-muxing into video, one track at a time (no batch) | https://separatevocals.com/ ("When SeparateVocals is not the best fit") | read 2026-12-29
- Mobile or non-WebGPU fallback can leave "audible vocal traces" with centred instruments or dense reverb | https://separatevocals.com/ | read 2026-12-29
- Terms: mono recordings, low-bitrate streams or heavily reverbed vocals may leave residual artifacts; service "as is" | https://separatevocals.com/terms | read 2026-12-29
- No source repository or open-source statement found (we found none; not proof there is none) | read 2026-12-29

## 3. Reasons for care
- No company, address or country on About, Privacy, Terms; contact is support@separatevocals.com only; About says "an independent web audio tool" | https://separatevocals.com/about, /privacy, /terms | read 2026-12-29
- Enhanced HD uploads audio: "encrypted in transit, never used for AI training, automatically deleted after 7 days (finished stems after 30 days)" | https://separatevocals.com/privacy | read 2026-12-29
- Standard mode claim "We do not upload, inspect, log, or store copies of songs processed in Standard mode" is the maker's; network traffic not checked by us | https://separatevocals.com/privacy | read 2026-12-29
- Analytics: PVUV.ai on public pages (switch off under Cookie settings); Google Fonts; account email + billing records when signing in | https://separatevocals.com/privacy | read 2026-12-29
- Terms ask users to process only recordings they own or have permission to edit | https://separatevocals.com/terms | read 2026-12-29
- The maker's MUSDB18 SI-SDR numbers (changelog v1.5) are the maker's own claims; we repeat none of them | https://separatevocals.com/changelog | read 2026-12-29

## 4. Alternatives (and when each is better)
- Ultimate Vocal Remover: free open-source desktop app, runs on your computer, no minute packs; Windows and macOS | our review ultimate-vocal-remover-review
- AudioGhost: removes or keeps a sound you describe; Windows/macOS/Linux | our review audioghost-ai-review
- NextGenUp: toolbox with a vocal splitter and audio cleaning, image/video upscaling first | our review nextgenup-review

## 5. What our page adds
- The mode split (what is local, what uploads), the 5-minute cap, phone fallback and prices in one place, in 9 languages, with the date read. The nugget (title): a free vocal remover that runs in the browser tab with no upload (per the maker).
