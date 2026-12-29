# Crisp Video (read for /power-local-llm/crisp-video-review)

Original source: https://crispvideo.app/ (Kerr & Company LLC). All crispvideo.app pages read 2026-12-29; GitHub release asset dates read from the GitHub API on 2026-12-29. Not installed or run by PromptQuorum.

## 1. Not said up front
The home page leads with: "Old, low-res video, made sharp. On your computer.", "an offline AI video upscaler and enhancer for Mac and Windows", "Free to try, no account", "$13.87 once".
- The free copy stops enhanced videos (upscaled, restored or coloured) at 15 seconds per export; video and GIF exports carry a small "crispvideo.app" mark; every other export runs at full length; Mac photo upscales are unmarked, one at a time | https://crispvideo.app/free-vs-pro/ | read 2026-12-29
- Windows: the AI upscaler needs graphics that support Vulkan ("most PCs from 2016 on have them"); without it Crisp makes "a standard upscale, not AI"; smooth and slow motion also need Vulkan and are not offered there | https://crispvideo.app/windows/ | read 2026-12-29
- About 12 GB of free disk space, more for long videos | https://crispvideo.app/download/ | read 2026-12-29
- Mac: Apple silicon (M1 or later) and macOS 14 or later; Intel Macs are not supported (an email box says "On an older Mac? Leave your email and we'll tell you the day Crisp runs on it") | https://crispvideo.app/ | read 2026-12-29
- macOS 15 or later upscales with Core ML; macOS 14 uses Crisp's ncnn engine, "about 1.5 times as long"; maker's own timing on a Mac Studio (M1 Ultra), October 2026: 3.4 s with Core ML, 5.0 s with ncnn for a 3-second clip doubled to 720p | https://crispvideo.app/download/ | read 2026-12-29
- Max (generative restore): Mac only, part of Pro; one-time model pack of about 4.6 GB; Photo Max needs 16 GB of memory or more, Video Max 48 GB or more; maker's timing on an M1 Ultra: about 36 seconds per megapixel of output, "plan on about 3 hours for five seconds of 1080p" | https://crispvideo.app/ and https://crispvideo.app/download/ and https://crispvideo.app/support/ | read 2026-12-29
- No base memory (RAM) figure is stated for the app itself (we found none) | https://crispvideo.app/facts/ | read 2026-12-29
- Price: Pro $19 once; "27% off, only $13.87 until January 31" shown on 2026-12-29; US dollars, checkout shows local currency and tax | https://crispvideo.app/pricing/ | read 2026-12-29
- Version: the Windows installer is Crisp 1.0.2637; the Mac download carries no version number on the site | https://crispvideo.app/download/ | read 2026-12-29
- GitHub release assets (API, repo mattkerr09/crisp-site, tag v1): Crisp-1.0.2637-x64-setup.exe created 2026-12-27T16:19:59Z; Crisp.dmg created 2026-12-27T05:41:50Z; Crisp-1.0.2605.dmg created 2026-12-27T05:42:08Z. The release itself is titled "Crisp 1.0.2605 — current build", published 2026-08-14 (a rolling tag) | https://github.com/mattkerr09/crisp-site/releases/tag/v1 | read 2026-12-29

## 2. Known problems
- Maker's own tape test (rule set 2026-10-21, 13 tape and film clips): the fast 2× model drew letter-like shapes on 5 clips; the General detail model on none | https://crispvideo.app/learn/realesr-general-x4v3/ | read 2026-12-29
- Max "can also draw things that were not in the film, such as letter-like marks on a sign or a number plate, or eyelashes on an eye"; the maker calls Enhance (the default) "the safer choice for signs and number plates" | https://crispvideo.app/ (FAQ "Will it change my family's faces?") | read 2026-12-29
- Enhance has no face model; a tiny or out-of-focus face stays soft | https://crispvideo.app/ | read 2026-12-29
- Windows installer downloads Microsoft WebView2 when the PC lacks it; WebView2 "can also contact Microsoft on its own" | https://crispvideo.app/legal/privacy/ | read 2026-12-29
- No public issue tracker found; support is by email (support@crispvideo.app) | https://crispvideo.app/support/ | read 2026-12-29 (we found none; not proof there is none)
- Microsoft Store listing named on the download page: https://apps.microsoft.com/detail/xpdngln859ct8m (not opened by PromptQuorum)

## 3. Reasons for care
- Terms section 4: the models "reconstruct plausible detail rather than recovering information that is genuinely absent from the source"; output "must not be relied on as evidence, for forensic identification, for medical or diagnostic use, or in any context where invented detail could mislead" | https://crispvideo.app/legal/terms/ | read 2026-12-29
- Network use named in the privacy policy: licence activation and weekly re-check for Pro (live.dodopayments.com, or api.polar.sh for licences bought before 2026-08-20; sends the licence key, product identifier and a device label = this computer's name cut to 64 characters, which "often contain a person's name"); update checks (crispvideo.app, fallback raw.githubusercontent.com); update downloads (github.com); the optional Max pack on a Mac (huggingface.co, github.com, codeload.github.com, pypi.org, files.pythonhosted.org); a price check on a copy that is not Pro and up to six anonymous counts, each at most once per computer (kerr-lead-agent.kerrco.workers.dev) | https://crispvideo.app/legal/privacy/ | read 2026-12-29
- The policy says Crisp has "no analytics SDK, no crash reporter, no advertising identifiers, and no third-party scripts" and that "everything except licence activation, update checks, the price check and the optional Max download continues to work" with networking disabled | https://crispvideo.app/legal/privacy/ | read 2026-12-29
- Licence: one key covers up to 3 computers at a time, Mac or Windows, personal and commercial; "Every 1.x update is included"; terms: "we do not promise perpetual free upgrades to future major versions" | https://crispvideo.app/legal/terms/ (section 1) | read 2026-12-29
- Refund: 30 days, no reason; a refunded key turns Pro off at the next weekly check | https://crispvideo.app/legal/refunds/ | read 2026-12-29
- Merchant of record: Dodo Payments since 2026-08-20, Polar before | https://crispvideo.app/legal/privacy/ | read 2026-12-29
- Bundles FFmpeg (GPLv3) and open-source upscaling and restoration models; notices and a written offer for the GPL source ship inside the app | https://crispvideo.app/legal/terms/ (section 5) | read 2026-12-29
- Models named by the maker: Real-ESRGAN general x4v3 and WDN (standard upscaler), RIFE v4.6 (slow and smooth motion), SeedVR2 (Max, Mac) | https://crispvideo.app/learn/realesr-general-x4v3/ , https://crispvideo.app/learn/rife-v4-6/ , https://crispvideo.app/vs/topaz-alternative-mac/ | read 2026-12-29
- Closed source: the GitHub repository linked from the site (mattkerr09/crisp-site) holds the website files and the release downloads; no application source found | https://github.com/mattkerr09/crisp-site | read 2026-12-29
- Company: Kerr & Company LLC, a Michigan limited liability company, Grand Rapids, Michigan; terms governed by the laws of the State of Michigan, United States | https://crispvideo.app/legal/terms/ (section 11), https://crispvideo.app/about/ | read 2026-12-29
- The comparison tables on the maker's pages (Topaz, VideoProc, Aiarty, AVCLabs) are the maker's own, read by it on 2026-12-22 and 2026-12-28; PromptQuorum did not verify them

## 4. Alternatives (and when each is better)
- Topaz Video: subscription-only (from $299 a year), local GPU rendering plus optional credit-based cloud rendering, more models | our review topaz-video-review, tile read 2026-12-24
- VideoProc Converter AI: converter-first tool with upscaling and stabilisation, paid one-time or yearly | our review videoproc-converter-ai-review, tile read 2026-12-25
- Vapourkit: free GPL-3.0 video upscaler for Windows and Linux (no Mac build), most bundled models non-commercial | our review vapourkit-review, tile read 2026-12-26
- Waifu2x-Extension-GUI: free for personal use, Windows only, upscales images, GIFs and video with several engines | our review waifu2x-extension-gui-review, tile read 2026-12-25

## 5. What our page adds
- The free-copy limits, Windows graphics rule, Max requirements, network use and the terms' "not evidence" caveat in one place, in 9 languages, with the date they were read. The nugget (title): the 15-second free limit and the Vulkan rule.
