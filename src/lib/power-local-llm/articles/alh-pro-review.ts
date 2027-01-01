// ALH Pro Review: free GPL-3.0 local AI video upscaler, frame interpolator and image upscaler for Windows and Android (Real-ESRGAN, Real-CUGAN, RIFE; the maker's site is Chinese only)
// Slug: alh-pro-review
// Companion to: upscayl-review, real-esrgan-ai-image-upscaler-review, chainner-review (image upscalers in the directory)
// Facts verified 2026-12-24 against alhpro.cn (home, /download, /faq, /privacy, /licenses, /pro; Chinese, read as is), github.com/AlLHHH/ALH-Pro (README, LICENSE, COPYRIGHT.txt, GitHub API: repo created 2026-08-30,
// releases v1.4.8 to v1.5.0, v1.5.0 published 2026-12-24) and github.com/AlLHHH/ALH-Pro-Mobile (README, LICENSE, TRADEMARK_AND_COMMERCIAL.md, GitHub API: repo created 2026-12-20, v1.1.1 published 2026-12-24).
// Statements about local processing, privacy, advertising, price and signing are the maker's (attributed). Maker: "AlL.H" (GitHub account AlLHHH, created 2023-11); no company, address, country or governing law is stated anywhere, so no HQ flag.
// Not hands-on tested, no network capture. No hands-on test page exists, so none is linked. Stale-project warning is OFF (releases and pushes on 2026-12-23/24). ALH Pro Max (Steam, announced) is a separate product and is only mentioned.
// Platform roundups (intake step 4b): not applicable, ALH Pro is a media tool, not an LLM chat app.
// Re-read 2027-01-01 (dateModified unchanged): ALH-Pro release v1.5.3, ALH-Pro-Mobile release v1.2.5, both READMEs, alhpro.cn home, download, faq, privacy, licenses, pro, changelog, tutorial.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-en.webp",
    "title": "ALH Pro Review: Free Offline Video Upscaler, PC and Phone",
    "seoTitle": "ALH Pro Review: Free Offline Video Upscaler, PC and Phone",
    "intro": "ALH Pro is a free, GPL-3.0 tool for Windows and Android that, according to its maker, upscales video and images and raises frame rates with AI models on your own device. The Windows version adds background removal and audio cleanup. Below: downloads, setup, hardware, usage examples, common mistakes, price and ads, privacy and alternatives.",
    "metaDescription": "ALH Pro review: a free GPL-3.0 video upscaler and frame interpolator for Windows and Android that runs offline. Setup, hardware, ads and alternatives.",
    "twitterDescription": "ALH Pro review: free GPL-3.0 video upscaling and frame interpolation on Windows and Android, processed on your own device.",
    "audience": "People who want to upscale videos and images or raise a clip’s frame rate on a Windows PC or an Android phone with a free tool, and who want to know what the maker documents about hardware, price, advertising and privacy.",
    "readTime": "8 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "alh pro review",
      "alh pro download",
      "alh pro video upscaler",
      "ai video frame interpolation windows",
      "free local ai video upscaler",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**ALH Pro upscales video and interpolates frames for free on your own Windows PC or Android phone, and processing works offline, according to its maker.** The repositories are licensed GPL-3.0, and the maker lists no account, membership or paid feature in this free version. The newest releases are Windows 1.5.3 (30 December 2026) and Android 1.2.5 (1 January 2027). The Windows app shows advertising cards, and the website is in Chinese.",
    "quickAnswerTop": {
      "en": {
        "question": "Is ALH Pro worth trying for upscaling video without uploading it?",
        "answer": "Yes, it is worth a trial if you want free video upscaling and frame interpolation on your own Windows PC or Android phone: the maker says processing works offline and no feature sits behind a paywall. The website and most documentation are in Chinese.",
        "bullets": [
          "One free package with the models included, on Windows and Android, per the maker; Windows also does background removal and audio cleanup.",
          "Check the hardware: for Windows the maker recommends 8 GB of RAM and a dedicated NVIDIA or AMD card with 6 GB of video memory or more; integrated graphics work, more slowly.",
          "Expect advertising cards on Windows and, on Android, an occasional sponsorship invitation after batches.",
          "The maker is named only as “AlL.H” with no company or country, and the Windows installer has no commercial code-signing certificate."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get ALH Pro",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Is",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "How to Set Up ALH Pro",
        "anchor": "setup"
      },
      {
        "label": "Hardware and Platforms",
        "anchor": "hardware"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Price and Licences",
        "anchor": "pricing"
      },
      {
        "label": "Privacy and Open Questions",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ALH Pro is a free tool for Windows and Android that, according to its maker, upscales video and images and interpolates frames with AI models on your own device."
          },
          {
            "type": "plain-terms",
            "text": "You add a video or image, pick a model, an enlargement factor and, for video, a target frame rate, and start; the maker says the footage stays on your device, and that the Windows version also removes backgrounds and cleans up audio."
          }
        ],
        "items": [
          "Price: free, according to the maker, whose FAQ says there is no membership, no in-app purchase and no feature behind a paywall; a separate paid edition, ALH Pro Max, is announced for Steam with no price given, and the Windows app shows advertising cards.",
          "Licence: GPL-3.0 for both GitHub repositories, with the licence file and a copyright notice for “AlL.H” in the repository; the engines and models inside carry their own licences, per the maker.",
          "Engines, per the maker: Real-ESRGAN, Real-CUGAN and waifu2x for upscaling, RIFE for frame interpolation, BiRefNet, ISNet and U²-Net for background removal and Demucs for audio separation, plus FFmpeg for encoding.",
          "Hardware, per the maker: Windows 10 or 11 on x64, 8 GB of RAM or more, a dedicated GPU with 6 GB of video memory or more recommended; Android 7.0 or later; no iOS, macOS or Linux version.",
          "Version and updates: Windows 1.5.3 (30 December 2026) and Android 1.2.5 (1 January 2027) on GitHub; the Windows repository was created on 30 August 2026 and the Android repository on 20 December 2026.",
          "Maker: the site and repositories name only “AlL.H” (GitHub account AlLHHH); no company, address, country or governing law is stated."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Source-based review: PromptQuorum has not hands-on tested ALH Pro. Features, speed and privacy behaviour are the maker’s statements."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get ALH Pro",
        "content": [
          "**According to the maker, ALH Pro is a free download for Windows and Android, with the installers hosted on GitHub.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website (Chinese)",
            "Link": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "Item": "Download page",
            "Link": "[ALH Pro download](https://alhpro.cn/download.html)"
          },
          {
            "Item": "Windows installer (GitHub)",
            "Link": "[ALH Pro releases](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "Item": "Android APK (GitHub)",
            "Link": "[ALH Pro Mobile releases](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "Item": "Source code (Windows)",
            "Link": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "Item": "Source code (Android)",
            "Link": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "Item": "ALH Pro Max (announced)",
            "Link": "[ALH Pro Max on Steam](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "Per the maker, the Windows installer is about 1.8 GiB with all free engines and models included, and it has no commercial code-signing certificate, so Windows may show “unknown publisher”. The download page offers gh-proxy.com and ghproxy.net mirrors, and the README also names the author’s Baidu Netdisk copy. On 1 January 2027 the download page still showed Windows 1.5.2 and Android 1.2.1, so GitHub has the newer files."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "ALH Pro"
        ],
        "rows": [
          {
            "Attribute": "Windows version",
            "ALH Pro": "1.5.3 (GitHub release, 30 Dec 2026)"
          },
          {
            "Attribute": "Android version",
            "ALH Pro": "1.2.5 (GitHub release, 1 Jan 2027)"
          },
          {
            "Attribute": "Repositories created",
            "ALH Pro": "30 Aug 2026 (Windows), 20 Dec 2026 (Android)"
          },
          {
            "Attribute": "Licence",
            "ALH Pro": "GPL-3.0 (GitHub repositories)"
          },
          {
            "Attribute": "Operating system",
            "ALH Pro": "Windows 10 / 11 x64; Android 7.0+"
          },
          {
            "Attribute": "Where it runs (maker)",
            "ALH Pro": "On your own device, per the maker"
          },
          {
            "Attribute": "Works offline (maker)",
            "ALH Pro": "Yes for processing, per the maker"
          },
          {
            "Attribute": "Account (maker)",
            "ALH Pro": "None required, per the maker"
          },
          {
            "Attribute": "Price (maker)",
            "ALH Pro": "Free, per the maker"
          },
          {
            "Attribute": "Advertising (maker)",
            "ALH Pro": "Cards in the Windows app; sponsorship invitation on Android"
          },
          {
            "Attribute": "Paid edition",
            "ALH Pro": "ALH Pro Max, announced for Steam"
          },
          {
            "Attribute": "RAM, Windows (maker)",
            "ALH Pro": "8 GB+; 16 GB+ for 4K or long video"
          },
          {
            "Attribute": "GPU, Windows (maker)",
            "ALH Pro": "Dedicated, 6 GB+ VRAM recommended"
          },
          {
            "Attribute": "Windows features (maker)",
            "ALH Pro": "Video and image upscaling, interpolation, motion blur, matting, audio"
          },
          {
            "Attribute": "Android features (maker)",
            "ALH Pro": "Image and video upscaling, interpolation, motion blur"
          },
          {
            "Attribute": "Website language (observed)",
            "ALH Pro": "Chinese"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "What ALH Pro Is",
        "content": [
          "**ALH Pro enlarges images and videos, raises video frame rates and, on Windows, removes backgrounds and cleans up audio, all with AI models.** The website calls it a free, open-source tool for video frame interpolation, video upscaling and image enlargement for Windows and Android. The repository README lists upscaling with Real-ESRGAN and Real-CUGAN, frame interpolation with Real-RIFE and a duplicate-frame removal option aimed at animation drawn on twos or threes.",
          "For video the maker lists 2x, 3x and 4x upscaling plus a 1x repair mode on Windows, frame interpolation to a higher or target frame rate, motion blur (added in Windows 1.5.3 and on Android), and H.264 or H.265 output. For audio the Windows version offers noise reduction, vocal and accompaniment separation based on Demucs, up-sampling of low sample rates and loudness normalisation. Background removal has models for portraits, products, anime and fast processing.",
          "The Android app lives in a separate repository and offers image upscaling, video upscaling, frame interpolation and motion blur with the models inside the APK; version 1.2.5 saves each item of a batch as it finishes. According to the maker’s FAQ, background removal and audio processing are Windows-only, and there is no iOS, macOS or Linux version.",
          "The maker is named as “AlL.H”, and the code sits under the GitHub account AlLHHH, created in November 2023. The site and repositories give no company, address or country."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up ALH Pro",
        "content": [
          "**Setup takes one installer or APK; per the maker, the free engines and models are included, so there is no separate model download.**"
        ],
        "numberedItems": [
          "Download the Windows installer or the Android APK from GitHub ([Windows](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3), [Android](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)) or from the download page.",
          "Compare the file’s SHA-256 with the value in the release notes; do not install if it differs.",
          "Windows: quit any running ALH Pro, including the tray icon, and run the installer. It installs to your user folder without administrator rights; check the checksum before you confirm an “unknown publisher” prompt.",
          "Android 7.0 or later: open the APK, follow the system prompts and accept the user agreement. Install over an older official version without uninstalling it.",
          "Process a clip of a few seconds first, check edges, subtitles and fast motion, then run the full file."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware and Platforms",
        "content": [
          "**The maker lists Windows 10 and 11 on x64 and Android 7.0 or later, and recommends a dedicated graphics card for the Windows version.** Its home page asks for a quad-core x64 processor (six cores or more recommended), 8 GB of RAM or more (16 GB or more for 4K or long videos) and a dedicated NVIDIA or AMD card with 6 GB of video memory or more, and says machines with integrated graphics or no dedicated card also run it, more slowly."
        ],
        "items": [
          "GPU support, per the maker’s FAQ: RTX 30 and 40 series and GTX 16 series cards are marked stable; RTX 50, RTX 20, GTX 10, recent AMD and Intel Arc cards are marked usable but possibly on a fallback path; older GTX and AMD cards are marked uncertain; integrated graphics is marked slow.",
          "Video export, per the maker: there is no CPU software encoding by default; without a usable hardware encoder (NVENC, AMF or QSV) the app stops and asks for a driver update. A setting for slower CPU export exists and is off by default.",
          "Speed: the FAQ publishes timings that the maker measured on an RTX 4060 Laptop GPU and says real speed varies with GPU, model and footage.",
          "Disk space: the FAQ warns that long videos can need tens of gigabytes of temporary space, and the 1.5.0 release notes say supported tasks now decode, process and encode in memory to reduce intermediate frame files.",
          "Android: 7.0 or later on phones and tablets, one APK for ARM64, ARMv7 and x86_64, models included, and NPU acceleration on some ARM64 devices, per the maker. The stated RAM and GPU figures apply to the Windows version.",
          "Windows: 10 version 2004 (build 19041) or later, or Windows 11, x64, according to the FAQ and the 1.5.3 release notes."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Anime clip: turn on duplicate-frame removal and scene detection, then interpolate at 2x to 4x, as the FAQ suggests.",
          "Soft or small photo: on Android, start with image upscaling at 2x and pick the anime or real-footage model to match the source.",
          "Product or portrait cut-out (Windows): remove the background with the ISNet fine-edge model and export a transparent PNG.",
          "Old voice recording (Windows): use sample-rate up-sampling for 8 to 32 kHz sources; for 44.1 kHz music the FAQ points to audio enhancement instead."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Wrong model: the FAQ recommends Real-CUGAN for anime and illustration and Real-ESRGAN for photos and live footage.",
          "Factor too high: 4x upscaling or 8x interpolation multiplies processing time; start with 1x repair or 2x.",
          "Too little disk space: long videos can need tens of gigabytes of temporary files; point the temporary folder to a large drive.",
          "Silent output: the “mute” option was ticked, or the source had no sound.",
          "Uninstalling before an update: install over the old version, because uninstalling on Android clears settings and tasks."
        ],
        "note": "Source: the [ALH Pro FAQ](https://alhpro.cn/faq.html) (Chinese)."
      },
      "pricing": {
        "id": "pricing",
        "title": "Price and Licences",
        "content": [
          "**ALH Pro is free, according to the maker, whose FAQ says the free version is completely free and open source (GPL-3.0), needs no registration or login and has no membership, in-app purchases or features locked behind a paywall.** Both GitHub repositories carry a GPL-3.0 licence file, and the Windows repository adds a copyright notice for “AlL.H”.",
          "The Windows app shows advertising cards. The maker’s privacy page says the advertising text and pictures are fetched from public repositories and mirrors, that nothing is personalised or sent back to advertisers, that a card can be closed with its “✕” and that the setting to hide ads for the current run lasts only until the app restarts, with no permanent switch. On Android, the 1.2.0 release notes say a sponsorship invitation can appear when you close the results page after every third successful batch, with options to pause it.",
          "A separate paid edition, ALH Pro Max, is announced for Steam. Its page says “coming soon”, describes image, video and audio tools and gives no price. This review does not cover the Max edition.",
          "Parts of the package carry other licences: the maker says the engines and models inside are under their own licences (MIT, BSD-3-Clause, Apache-2.0, GPLv3 and others) and offers the FFmpeg source for the GPL-built binaries. The Android repository’s trademark note reserves the name “ALH Pro” and its icon for the official build and asks forks to rename. GPL-3.0 has its own conditions for redistribution, so check them and the model licences yourself; this is not legal advice."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Open Questions",
        "content": [
          "**The maker says images, video and audio are processed on your own device and are not uploaded, with no account and no usage statistics.** Its privacy page says the Windows app sends no files or paths, uses no third-party analytics SDK and makes only three read-only network requests. What to weigh:"
        ],
        "items": [
          "The three Windows requests, per the maker: an update check against GitHub (with a public mirror as fallback), advertising text and pictures, and interface hint text fetched about every ten minutes, all from public repositories, a CDN and mirrors; the request carries only a program identifier and version, and the hosts can technically see the IP address. A failed request is ignored and processing keeps working.",
          "Android, per the maker: the models ship with the app, processing needs no internet and files are not uploaded; with automatic checks on, the app asks GitHub for new versions at launch and every two hours while in the foreground, and an option to stop update reminders turns the checks off.",
          "Logs and diagnostics, per the maker: logs stay on the device; on Android, logs you choose to share are filtered for file names, paths, links and accounts before the system share sheet opens; on Windows, a diagnostic package is only saved locally when you export it.",
          "Who is responsible: the privacy page, the licences page and the repositories name no company, address, country or governing law and point to an official chat group, so no legal entity or data-protection contact is identified there. The privacy page is written for Windows version 1.4.4 and later.",
          "The maker’s website, per its privacy page, loads no third-party scripts or analytics and sets no cookies; its home, download and changelog pages ask api.github.com for release information, and the host may keep ordinary access logs.",
          "Rights and quality: you stay responsible for having the rights to footage and audio you process and, when a recording contains other people’s voices or images, for their consent; this is not legal advice. Upscaled and interpolated frames contain pixels that were not in the source, and the maker’s FAQ lists artefacts such as jelly-like distortion and blur with the wrong model, so check results before you rely on them."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Pro vs. Alternatives",
        "content": [
          "Upscayl is a free desktop image upscaler in the directory, Real-ESRGAN is one of the model families ALH Pro lists, and chaiNNer chains image-processing steps."
        ],
        "columns": [
          "App",
          "Platforms",
          "Price model and licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "ALH Pro",
            "Platforms": "Windows, Android",
            "Price model and licence": "Free, GPL-3.0",
            "Key difference": "Video, images, audio; Chinese site"
          },
          {
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free, AGPL-3.0",
            "Key difference": "Images only; Vulkan GPU needed"
          },
          {
            "App": "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price model and licence": "Free, BSD-3-Clause",
            "Key difference": "Command-line image upscaler"
          },
          {
            "App": "[chaiNNer](/power-local-llm/chainner-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price model and licence": "Free, GPL-3.0",
            "Key difference": "Node editor chaining image steps"
          }
        ],
        "note": "Third-party features and prices change; check each project before deciding."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Who makes ALH Pro?",
            "a": "The website and the GitHub repositories name only “AlL.H” as copyright holder, and the code sits under the GitHub account AlLHHH, created in November 2023. No company, address or country is stated, and the maker lists an official chat group for contact."
          },
          {
            "q": "Does ALH Pro run locally?",
            "a": "According to the maker, yes: its home page says processing is done on your device and works offline, and its privacy page says files are not uploaded. The Windows app still fetches update information, advertising and hint text online, and the Android app checks GitHub for updates."
          },
          {
            "q": "Is ALH Pro free?",
            "a": "The free version is free and open source under GPL-3.0, according to the maker, with no membership or in-app purchase; the Windows app shows advertising cards. A separate paid edition, ALH Pro Max, is announced for Steam without a price. The Android app can show a sponsorship invitation after batches."
          },
          {
            "q": "Do I need a powerful graphics card?",
            "a": "The maker recommends a dedicated NVIDIA or AMD card with 6 GB of video memory or more for Windows and says integrated graphics also work, more slowly; by default, video export needs a hardware encoder. The stated GPU figures are for Windows."
          },
          {
            "q": "Is ALH Pro still being updated?",
            "a": "According to GitHub, yes: Windows 1.5.3 was published on 30 December 2026 and Android 1.2.5 on 1 January 2027. The project is young: the repositories were created on 30 August and 20 December 2026."
          },
          {
            "q": "Does it send my files anywhere?",
            "a": "The maker says no: files, file names, paths and frames stay on your device, and the only network requests are the update check, advertising text and pictures, and hint text, which carry no file or device data."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ALH Pro looks like a reasonable free option to trial if you want to upscale videos and images or interpolate frames on a Windows PC or an Android phone and can work with Chinese-language documentation, with the files processed on the device as the maker describes.",
          "Weigh these points: a young project (repositories from August and December 2026), a maker with no stated company or country, advertising cards on Windows and a sponsorship invitation on Android, a Windows installer without a commercial code-signing certificate, and upscaled or interpolated footage that contains AI-generated detail, so compare the result with the original before you rely on it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[ALH Pro website](https://alhpro.cn) — features, platforms and system requirements (Chinese).",
          "[ALH Pro download page](https://alhpro.cn/download.html) — installers, mirrors, signing and source notes (Chinese).",
          "[ALH Pro privacy page](https://alhpro.cn/privacy.html) — local processing, network requests and advertising (Chinese).",
          "[ALH Pro FAQ](https://alhpro.cn/faq.html) — GPU table, price and advertising answers (Chinese).",
          "[ALH Pro licences page](https://alhpro.cn/licenses.html) — GPL-3.0 and third-party licences (Chinese).",
          "[ALH Pro Max page](https://alhpro.cn/pro.html) — announced paid edition (Chinese).",
          "[ALH Pro on GitHub](https://github.com/AlLHHH/ALH-Pro) — README, GPL-3.0 licence file and copyright notice.",
          "[ALH Pro 1.5.3 release](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — Windows release of 30 December 2026.",
          "[ALH Pro Mobile on GitHub](https://github.com/AlLHHH/ALH-Pro-Mobile) — Android README, licence and trademark note.",
          "[ALH Pro Mobile 1.2.5 release](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — Android release of 1 January 2027.",
          "[ALH Pro Max on Steam](https://store.steampowered.com/app/5654960) — announced paid edition."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Upscayl Review](/power-local-llm/upscayl-review) — a free desktop image upscaler for local AI.",
          "[Real-ESRGAN Review](/power-local-llm/real-esrgan-ai-image-upscaler-review) — one of the upscaler families ALH Pro lists.",
          "[chaiNNer Review](/power-local-llm/chainner-review) — a node editor for chaining local AI upscaling steps.",
          "[Local LLM Images and Video Compared](/power-local-llm/local-llm-images-video-compared) — image and video tools side by side.",
          "[The Complete Local LLM Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://alhpro.cn",
    "nugget": {
      "angle": "free offline video upscaling and frame interpolation on Windows and Android",
      "fact": "Per the maker, the free version processes video on the user’s own device, works offline and locks no feature behind a paywall; it ships for Windows and Android.",
      "sourceUrl": "https://alhpro.cn/faq.html",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-de.webp",
    "title": "ALH Pro Rezension: Gratis Video-Upscaler, offline",
    "seoTitle": "ALH Pro Rezension: Gratis Video-Upscaler, offline",
    "intro": "ALH Pro ist ein kostenloses GPL-3.0-Werkzeug für Windows und Android, das laut Hersteller Videos und Bilder mit KI-Modellen auf dem eigenen Gerät hochskaliert und die Bildrate erhöht. Die Windows-Version kann zusätzlich freistellen und Audio aufbereiten. Unten finden Sie Downloads, Einrichtung, Hardware, Anwendungsbeispiele, häufige Fehler, Preis und Werbung, Datenschutz und Alternativen.",
    "metaDescription": "ALH Pro Rezension: kostenloser GPL-3.0-Video-Upscaler mit Zwischenbildern für Windows und Android, offline. Einrichtung, Hardware, Werbung, Alternativen.",
    "twitterDescription": "ALH Pro Rezension: Videos kostenlos hochskalieren und Zwischenbilder erzeugen unter Windows und Android, auf dem eigenen Gerät.",
    "audience": "Menschen, die Videos und Bilder hochskalieren oder die Bildrate eines Clips unter Windows oder auf einem Android-Smartphone mit einem kostenlosen Werkzeug erhöhen möchten und wissen wollen, was der Hersteller zu Hardware, Preis, Werbung und Datenschutz dokumentiert.",
    "readTime": "8 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "alh pro review",
      "alh pro download",
      "alh pro video upscaler",
      "ki video zwischenbilder windows",
      "kostenloser lokaler ki video upscaler",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**ALH Pro skaliert Videos kostenlos hoch und erzeugt Zwischenbilder auf dem eigenen Windows-PC oder Android-Handy, und die Verarbeitung funktioniert laut Hersteller offline.** Die Repositories stehen unter GPL-3.0, und der Hersteller nennt für diese Gratisversion weder Konto noch Mitgliedschaft noch kostenpflichtige Funktionen. Die neuesten Versionen sind Windows 1.5.3 (30. Dezember 2026) und Android 1.2.5 (1. Januar 2027). Die Windows-App zeigt Werbekarten, und die Website ist chinesisch.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich ALH Pro, um Videos ohne Upload hochzuskalieren?",
        "answer": "Ja, ein Versuch lohnt sich, wenn Sie Videos kostenlos auf dem eigenen Windows-PC oder Android-Handy hochskalieren und Zwischenbilder erzeugen wollen: Laut Hersteller funktioniert die Verarbeitung offline, und keine Funktion ist kostenpflichtig. Website und Dokumentation sind überwiegend chinesisch.",
        "bullets": [
          "Laut Hersteller ein kostenloses Paket mit enthaltenen Modellen für Windows und Android; unter Windows auch Freistellen und Audio-Aufbereitung.",
          "Hardware prüfen: Für Windows empfiehlt der Hersteller 8 GB RAM und eine dedizierte NVIDIA- oder AMD-Karte mit mindestens 6 GB Videospeicher; integrierte Grafik läuft langsamer.",
          "Unter Windows gibt es Werbekarten, unter Android gelegentlich eine Spendeneinladung nach Stapelläufen.",
          "Als Hersteller ist nur „AlL.H“ genannt, ohne Firma oder Land, und der Windows-Installer hat kein kommerzielles Codesignatur-Zertifikat."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "ALH Pro herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es ist",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "ALH Pro einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware und Plattformen",
        "anchor": "hardware"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Preis und Lizenzen",
        "anchor": "pricing"
      },
      {
        "label": "Datenschutz und offene Fragen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterlesen",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ALH Pro ist ein kostenloses Werkzeug für Windows und Android, das laut Hersteller Videos und Bilder hochskaliert und mit KI-Modellen auf dem eigenen Gerät Zwischenbilder berechnet."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen ein Video oder Bild hinzu, wählen ein Modell, einen Vergrößerungsfaktor und bei Videos eine Ziel-Bildrate und starten; laut Hersteller bleibt das Material auf Ihrem Gerät, und die Windows-Version stellt außerdem frei und bereinigt Audio."
          }
        ],
        "items": [
          "Preis: laut Hersteller kostenlos; seine FAQ nennt keine Mitgliedschaft, keine In-App-Käufe und keine Funktion hinter einer Bezahlschranke. Eine separate kostenpflichtige Ausgabe, ALH Pro Max, ist für Steam angekündigt, ohne Preisangabe, und die Windows-App zeigt Werbekarten.",
          "Lizenz: GPL-3.0 für beide GitHub-Repositories, mit Lizenzdatei und Urhebervermerk für „AlL.H“ im Repository; die enthaltenen Engines und Modelle stehen laut Hersteller unter eigenen Lizenzen.",
          "Engines laut Hersteller: Real-ESRGAN, Real-CUGAN und waifu2x zum Hochskalieren, RIFE für Zwischenbilder, BiRefNet, ISNet und U²-Net zum Freistellen und Demucs zur Audiotrennung, dazu FFmpeg zum Kodieren.",
          "Hardware laut Hersteller: Windows 10 oder 11 auf x64, mindestens 8 GB RAM, empfohlen eine dedizierte GPU mit mindestens 6 GB Videospeicher; Android 7.0 oder neuer; keine Version für iOS, macOS oder Linux.",
          "Version und Updates: Windows 1.5.3 (30. Dezember 2026) und Android 1.2.5 (1. Januar 2027) auf GitHub; das Windows-Repository wurde am 30. August 2026 angelegt, das Android-Repository am 20. Dezember 2026.",
          "Hersteller: Website und Repositories nennen nur „AlL.H“ (GitHub-Konto AlLHHH); Firma, Adresse, Land und anwendbares Recht sind nicht angegeben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Quellenbasierte Rezension: PromptQuorum hat ALH Pro nicht selbst getestet. Funktionen, Tempo und Datenschutzverhalten sind Angaben des Herstellers."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ALH Pro herunterladen",
        "content": [
          "**Laut Hersteller ist ALH Pro ein kostenloser Download für Windows und Android, die Installer liegen auf GitHub.**"
        ],
        "columns": [
          "Punkt",
          "Link"
        ],
        "rows": [
          {
            "Punkt": "Website (Chinesisch)",
            "Link": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "Punkt": "Download-Seite",
            "Link": "[ALH Pro Download](https://alhpro.cn/download.html)"
          },
          {
            "Punkt": "Windows-Installer (GitHub)",
            "Link": "[ALH Pro Releases](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "Punkt": "Android-APK (GitHub)",
            "Link": "[ALH Pro Mobile Releases](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "Punkt": "Quellcode (Windows)",
            "Link": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "Punkt": "Quellcode (Android)",
            "Link": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "Punkt": "ALH Pro Max (angekündigt)",
            "Link": "[ALH Pro Max auf Steam](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "Laut Hersteller ist der Windows-Installer etwa 1,8 GiB groß, enthält alle kostenlosen Engines und Modelle und hat kein kommerzielles Codesignatur-Zertifikat, sodass Windows „unbekannter Herausgeber“ anzeigen kann. Die Downloadseite bietet Spiegel über gh-proxy.com und ghproxy.net, und die README nennt auch die Baidu-Netdisk-Kopie des Autors. Am 1. Januar 2027 zeigte die Downloadseite noch Windows 1.5.2 und Android 1.2.1; die neueren Dateien liegen auf GitHub."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "ALH Pro"
        ],
        "rows": [
          {
            "Merkmal": "Windows-Version",
            "ALH Pro": "1.5.3 (GitHub-Release, 30. Dez. 2026)"
          },
          {
            "Merkmal": "Android-Version",
            "ALH Pro": "1.2.5 (GitHub-Release, 1. Jan. 2027)"
          },
          {
            "Merkmal": "Repositories angelegt",
            "ALH Pro": "30. Aug. 2026 (Windows), 20. Dez. 2026 (Android)"
          },
          {
            "Merkmal": "Lizenz",
            "ALH Pro": "GPL-3.0 (GitHub-Repositories)"
          },
          {
            "Merkmal": "Betriebssystem",
            "ALH Pro": "Windows 10 / 11 x64; Android 7.0+"
          },
          {
            "Merkmal": "Wo es läuft (Hersteller)",
            "ALH Pro": "Auf dem eigenen Gerät, laut Hersteller"
          },
          {
            "Merkmal": "Offline nutzbar (Hersteller)",
            "ALH Pro": "Ja für die Verarbeitung, laut Hersteller"
          },
          {
            "Merkmal": "Konto (Hersteller)",
            "ALH Pro": "Nicht nötig, laut Hersteller"
          },
          {
            "Merkmal": "Preis (Hersteller)",
            "ALH Pro": "Gratis, laut Hersteller"
          },
          {
            "Merkmal": "Werbung (Hersteller)",
            "ALH Pro": "Karten in der Windows-App; Spendeneinladung unter Android"
          },
          {
            "Merkmal": "Kostenpflichtige Ausgabe",
            "ALH Pro": "ALH Pro Max, für Steam angekündigt"
          },
          {
            "Merkmal": "RAM, Windows (Hersteller)",
            "ALH Pro": "8 GB+; 16 GB+ für 4K oder lange Videos"
          },
          {
            "Merkmal": "GPU, Windows (Hersteller)",
            "ALH Pro": "Dediziert, 6 GB+ VRAM empfohlen"
          },
          {
            "Merkmal": "Windows-Funktionen (Hersteller)",
            "ALH Pro": "Video- und Bild-Upscaling, Zwischenbilder, Bewegungsunschärfe, Freistellen, Audio"
          },
          {
            "Merkmal": "Android-Funktionen (Hersteller)",
            "ALH Pro": "Bild- und Video-Upscaling, Zwischenbilder, Bewegungsunschärfe"
          },
          {
            "Merkmal": "Sprache der Website (beobachtet)",
            "ALH Pro": "Chinesisch"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "Was ALH Pro ist",
        "content": [
          "**ALH Pro vergrößert Bilder und Videos, erhöht die Bildrate von Videos und stellt unter Windows Motive frei und bereinigt Audio, alles mit KI-Modellen.** Die Website nennt es ein kostenloses Open-Source-Werkzeug für Zwischenbild-Berechnung, Video-Upscaling und Bildvergrößerung unter Windows und Android. Das README des Repositories führt Upscaling mit Real-ESRGAN und Real-CUGAN, Zwischenbilder mit Real-RIFE und eine Funktion zum Entfernen doppelter Bilder für Animationen auf, die „auf Zweien“ oder „auf Dreien“ gezeichnet sind.",
          "Für Video nennt der Hersteller 2x-, 3x- und 4x-Upscaling plus einen 1x-Reparaturmodus unter Windows, Zwischenbildberechnung auf eine höhere oder vorgegebene Bildrate, Bewegungsunschärfe (neu in Windows 1.5.3 und unter Android) sowie H.264- oder H.265-Ausgabe. Für Audio bietet die Windows-Version Rauschunterdrückung, Trennung von Gesang und Begleitung auf Basis von Demucs, Hochrechnen niedriger Abtastraten und Lautheitsnormalisierung. Zum Freistellen gibt es Modelle für Porträts, Produkte, Anime und schnelle Verarbeitung.",
          "Die Android-App liegt in einem eigenen Repository und bietet Bild- und Video-Upscaling, Zwischenbilder und Bewegungsunschärfe mit den Modellen in der APK; Version 1.2.5 speichert jedes Element eines Stapels, sobald es fertig ist. Laut FAQ des Herstellers sind Freistellen und Audio-Verarbeitung nur unter Windows verfügbar, und es gibt keine Version für iOS, macOS oder Linux.",
          "Als Hersteller ist „AlL.H“ genannt, der Code liegt unter dem im November 2023 angelegten GitHub-Konto AlLHHH. Website und Repositories nennen weder Firma noch Adresse oder Land."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "ALH Pro einrichten",
        "content": [
          "**Zur Einrichtung genügt ein Installer bzw. eine APK; laut Hersteller sind die kostenlosen Engines und Modelle enthalten, ein separater Modell-Download entfällt.**"
        ],
        "numberedItems": [
          "Den Windows-Installer oder die Android-APK von GitHub ([Windows](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3), [Android](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)) oder von der Downloadseite laden.",
          "Die SHA-256-Prüfsumme der Datei mit dem Wert in den Release Notes vergleichen; bei Abweichung nicht installieren.",
          "Windows: ein laufendes ALH Pro samt Tray-Symbol beenden und den Installer starten. Er installiert ohne Administratorrechte in den Benutzerordner; vor dem Bestätigen von „unbekannter Herausgeber“ die Prüfsumme kontrollieren.",
          "Android ab 7.0: APK öffnen, den Systemdialogen folgen und die Nutzungsvereinbarung akzeptieren. Über eine ältere offizielle Version installieren, ohne sie vorher zu deinstallieren.",
          "Zuerst einen Clip von wenigen Sekunden verarbeiten, Kanten, Untertitel und schnelle Bewegungen prüfen, dann die ganze Datei."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware und Plattformen",
        "content": [
          "**Der Hersteller nennt Windows 10 und 11 auf x64 sowie Android 7.0 oder neuer und empfiehlt für die Windows-Version eine dedizierte Grafikkarte.** Seine Startseite verlangt einen x64-Vierkernprozessor (sechs oder mehr Kerne empfohlen), mindestens 8 GB RAM (16 GB oder mehr bei 4K oder langen Videos) und eine dedizierte NVIDIA- oder AMD-Karte mit mindestens 6 GB Videospeicher; Rechner mit integrierter Grafik oder ohne dedizierte Karte laufen laut Hersteller ebenfalls, nur langsamer."
        ],
        "items": [
          "GPU-Unterstützung laut FAQ des Herstellers: Karten der RTX-30- und RTX-40-Serie sowie der GTX-16-Serie gelten als stabil; RTX 50, RTX 20, GTX 10, aktuelle AMD- und Intel-Arc-Karten gelten als nutzbar, aber möglicherweise über einen Ausweichpfad; ältere GTX- und AMD-Karten gelten als ungewiss; integrierte Grafik gilt als langsam.",
          "Videoexport laut Hersteller: Standardmäßig gibt es keine CPU-Software-Kodierung; ohne nutzbaren Hardware-Encoder (NVENC, AMF oder QSV) stoppt die App und verlangt ein Treiber-Update. Eine Einstellung für den langsameren CPU-Export ist vorhanden und standardmäßig aus.",
          "Tempo: Die FAQ veröffentlicht Zeiten, die der Hersteller auf einer RTX-4060-Laptop-GPU gemessen hat, und sagt, das tatsächliche Tempo hänge von GPU, Modell und Material ab.",
          "Speicherplatz: Die FAQ warnt, dass lange Videos mehrere Dutzend Gigabyte temporären Speicher brauchen können, und die Release Notes zu 1.5.0 sagen, unterstützte Aufgaben würden nun im Arbeitsspeicher dekodiert, verarbeitet und kodiert, um Zwischenbilddateien zu reduzieren.",
          "Android: laut Hersteller ab 7.0 auf Smartphones und Tablets, eine APK für ARM64, ARMv7 und x86_64, Modelle enthalten, NPU-Beschleunigung auf einigen ARM64-Geräten. Die genannten RAM- und GPU-Werte gelten für die Windows-Version.",
          "Windows: Windows 10 ab Version 2004 (Build 19041) oder Windows 11, x64, laut FAQ und den Release Notes zu 1.5.3."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Anime-Clip: Entfernen doppelter Bilder und Szenenerkennung aktivieren, dann 2x bis 4x interpolieren, wie die FAQ vorschlägt.",
          "Weiches oder kleines Foto: unter Android mit Bild-Upscaling 2x beginnen und das Anime- oder Realbild-Modell passend zum Material wählen.",
          "Produkt- oder Porträtfreisteller (Windows): Hintergrund mit dem ISNet-Feinkantenmodell entfernen und als transparentes PNG exportieren.",
          "Alte Sprachaufnahme (Windows): Abtastraten-Hochrechnung für Quellen mit 8 bis 32 kHz nutzen; für Musik mit 44,1 kHz verweist die FAQ auf die Audioverbesserung."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "Falsches Modell: Die FAQ empfiehlt Real-CUGAN für Anime und Illustrationen und Real-ESRGAN für Fotos und Realmaterial.",
          "Zu hoher Faktor: 4x-Upscaling oder 8x-Interpolation vervielfacht die Rechenzeit; mit 1x-Reparatur oder 2x beginnen.",
          "Zu wenig Speicherplatz: Lange Videos können Dutzende Gigabyte temporärer Dateien brauchen; den temporären Ordner auf ein großes Laufwerk legen.",
          "Ausgabe ohne Ton: Die Option „Stumm“ war aktiviert, oder die Quelle hatte keinen Ton.",
          "Vor dem Update deinstallieren: Über die alte Version installieren, denn eine Deinstallation unter Android löscht Einstellungen und Aufgaben."
        ],
        "note": "Quelle: die [ALH-Pro-FAQ](https://alhpro.cn/faq.html) (Chinesisch)."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preis und Lizenzen",
        "content": [
          "**ALH Pro ist laut Hersteller kostenlos; seine FAQ sagt, die kostenlose Version sei vollständig gratis und Open Source (GPL-3.0), brauche keine Registrierung oder Anmeldung und habe keine Mitgliedschaft, keine In-App-Käufe und keine Funktionen hinter einer Bezahlschranke.** Beide GitHub-Repositories enthalten eine GPL-3.0-Lizenzdatei, das Windows-Repository zusätzlich einen Urhebervermerk für „AlL.H“.",
          "Die Windows-App zeigt Werbekarten. Laut Datenschutzseite des Herstellers werden Werbetexte und Bilder aus öffentlichen Repositories und Spiegeln geladen, nichts wird personalisiert oder an Werbetreibende zurückgesendet, eine Karte lässt sich über ihr „✕“ schließen, und die Einstellung zum Ausblenden der Werbung für den aktuellen Lauf gilt nur bis zum Neustart der App, einen dauerhaften Schalter gibt es nicht. Unter Android kann laut den Release Notes zu 1.2.0 nach jedem dritten erfolgreichen Stapel beim Schließen der Ergebnisseite eine Spendeneinladung erscheinen, die sich pausieren lässt.",
          "Eine separate kostenpflichtige Edition, ALH Pro Max, ist für Steam angekündigt. Deren Seite sagt „demnächst“, beschreibt Werkzeuge für Bild, Video und Audio und nennt keinen Preis. Diese Rezension behandelt die Max-Edition nicht.",
          "Teile des Pakets stehen unter anderen Lizenzen: Laut Hersteller gelten für die enthaltenen Engines und Modelle eigene Lizenzen (MIT, BSD-3-Clause, Apache-2.0, GPLv3 und andere), und er stellt den FFmpeg-Quellcode für die GPL-Binärdateien bereit. Der Markenhinweis im Android-Repository behält den Namen „ALH Pro“ und sein Icon dem offiziellen Build vor und bittet Forks um eine Umbenennung. GPL-3.0 knüpft die Weitergabe an eigene Bedingungen; prüfen Sie diese und die Modelllizenzen selbst, dies ist keine Rechtsberatung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und offene Fragen",
        "content": [
          "**Laut Hersteller werden Bilder, Videos und Audio auf Ihrem eigenen Gerät verarbeitet und nicht hochgeladen, ohne Konto und ohne Nutzungsstatistik.** Seine Datenschutzseite sagt, die Windows-App sende keine Dateien oder Pfade, nutze kein Analyse-SDK von Dritten und stelle nur drei lesende Netzwerkanfragen. Was zu bedenken ist:"
        ],
        "items": [
          "Die drei Windows-Anfragen laut Hersteller: eine Update-Prüfung bei GitHub (mit einem öffentlichen Spiegel als Ausweichlösung), Werbetexte und Bilder sowie Hinweistexte der Oberfläche, etwa alle zehn Minuten abgerufen, jeweils aus öffentlichen Repositories, einem CDN und Spiegeln; die Anfrage enthält nur eine Programmkennung und die Version, und die Hosts können technisch die IP-Adresse sehen. Eine fehlgeschlagene Anfrage wird ignoriert, die Verarbeitung läuft weiter.",
          "Android laut Hersteller: Die Modelle liegen der App bei, die Verarbeitung braucht kein Internet und Dateien werden nicht hochgeladen; bei eingeschalteter automatischer Prüfung fragt die App beim Start und im Vordergrund alle zwei Stunden bei GitHub nach neuen Versionen, und eine Option zum Abschalten der Update-Hinweise beendet die Prüfungen.",
          "Protokolle und Diagnose laut Hersteller: Protokolle bleiben auf dem Gerät; unter Android werden zum Teilen gewählte Protokolle vor dem Öffnen des System-Teilen-Dialogs von Dateinamen, Pfaden, Links und Konten bereinigt; unter Windows wird ein Diagnosepaket nur lokal gespeichert, wenn Sie es exportieren.",
          "Verantwortlichkeit: Datenschutzseite, Lizenzseite und Repositories nennen weder Firma noch Adresse, Land oder anwendbares Recht und verweisen auf eine offizielle Chatgruppe; eine juristische Person oder ein Datenschutzkontakt ist dort nicht benannt. Die Datenschutzseite gilt ab Windows-Version 1.4.4.",
          "Die Website des Herstellers lädt laut Datenschutzseite keine Skripte oder Analysedienste Dritter und setzt keine Cookies; Start-, Download- und Änderungsprotokollseite fragen Release-Informationen bei api.github.com ab, und der Hoster kann übliche Zugriffsprotokolle führen.",
          "Rechte und Qualität: Sie bleiben dafür verantwortlich, dass Sie die Rechte an Bild- und Tonmaterial besitzen, das Sie verarbeiten, und bei Aufnahmen mit Stimmen oder Bildern anderer Personen für deren Einwilligung; dies ist keine Rechtsberatung. Hochskalierte und interpolierte Bilder enthalten Pixel, die in der Quelle nicht vorhanden waren, und die FAQ des Herstellers nennt Artefakte wie gummiartige Verzerrungen und Unschärfe bei falscher Modellwahl; prüfen Sie Ergebnisse, bevor Sie sich darauf verlassen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Pro im Vergleich mit Alternativen",
        "content": [
          "Upscayl ist ein kostenloser Desktop-Bild-Upscaler im Verzeichnis, Real-ESRGAN ist eine der von ALH Pro genannten Modellfamilien, und chaiNNer verkettet Bildverarbeitungsschritte."
        ],
        "columns": [
          "App",
          "Plattformen",
          "Preismodell und Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "ALH Pro",
            "Plattformen": "Windows, Android",
            "Preismodell und Lizenz": "Gratis, GPL-3.0",
            "Wichtigster Unterschied": "Video, Bilder, Audio; chinesische Website"
          },
          {
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis, AGPL-3.0",
            "Wichtigster Unterschied": "Nur Bilder; Vulkan-GPU nötig"
          },
          {
            "App": "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preismodell und Lizenz": "Gratis, BSD-3-Clause",
            "Wichtigster Unterschied": "Kommandozeilen-Bild-Upscaler"
          },
          {
            "App": "[chaiNNer](/de/power-local-llm/chainner-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preismodell und Lizenz": "Gratis, GPL-3.0",
            "Wichtigster Unterschied": "Knoten-Editor für Bildschritte"
          }
        ],
        "note": "Funktionen und Preise von Drittanbietern ändern sich; prüfen Sie jedes Projekt vor der Entscheidung."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Wer steckt hinter ALH Pro?",
            "a": "Website und GitHub-Repositories nennen nur „AlL.H“ als Urheber, und der Code liegt unter dem im November 2023 angelegten GitHub-Konto AlLHHH. Firma, Adresse und Land sind nicht angegeben, und der Hersteller nennt eine offizielle Chatgruppe als Kontakt."
          },
          {
            "q": "Läuft ALH Pro lokal?",
            "a": "Laut Hersteller ja: Seine Startseite sagt, die Verarbeitung erfolge auf Ihrem Gerät und funktioniere offline, und seine Datenschutzseite sagt, Dateien würden nicht hochgeladen. Die Windows-App ruft dennoch Update-Informationen, Werbung und Hinweistexte online ab, und die Android-App prüft bei GitHub auf Updates."
          },
          {
            "q": "Ist ALH Pro kostenlos?",
            "a": "Laut Hersteller ist die kostenlose Version gratis und Open Source unter GPL-3.0, ohne Mitgliedschaft oder In-App-Kauf; die Windows-App zeigt Werbekarten. Eine separate kostenpflichtige Ausgabe, ALH Pro Max, ist für Steam ohne Preis angekündigt. Die Android-App kann nach Stapelläufen eine Spendeneinladung zeigen."
          },
          {
            "q": "Brauche ich eine leistungsstarke Grafikkarte?",
            "a": "Der Hersteller empfiehlt für Windows eine dedizierte NVIDIA- oder AMD-Karte mit mindestens 6 GB Videospeicher und sagt, integrierte Grafik funktioniere auch, nur langsamer; der Videoexport braucht standardmäßig einen Hardware-Encoder. Die genannten GPU-Werte gelten für Windows."
          },
          {
            "q": "Wird ALH Pro noch aktualisiert?",
            "a": "Laut GitHub ja: Windows 1.5.3 erschien am 30. Dezember 2026 und Android 1.2.5 am 1. Januar 2027. Das Projekt ist jung: Die Repositories wurden am 30. August und am 20. Dezember 2026 angelegt."
          },
          {
            "q": "Sendet es meine Dateien irgendwohin?",
            "a": "Laut Hersteller nein: Dateien, Dateinamen, Pfade und Bilder bleiben auf Ihrem Gerät, und die einzigen Netzwerkanfragen sind die Update-Prüfung, Werbetexte und Bilder sowie Hinweistexte, die keine Datei- oder Gerätedaten enthalten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "ALH Pro wirkt wie eine vertretbare kostenlose Option zum Ausprobieren, wenn Sie unter Windows oder auf einem Android-Smartphone Videos und Bilder hochskalieren oder Zwischenbilder berechnen möchten und mit chinesischsprachiger Dokumentation zurechtkommen, wobei die Dateien laut Hersteller auf dem Gerät verarbeitet werden.",
          "Abzuwägen sind: ein junges Projekt (Repositories aus August und Dezember 2026), ein Hersteller ohne genannte Firma und ohne Land, Werbekarten unter Windows und eine Spendeneinladung unter Android, ein Windows-Installer ohne kommerzielles Codesignatur-Zertifikat sowie hochskaliertes oder interpoliertes Material mit KI-erzeugten Details; vergleichen Sie das Ergebnis mit dem Original, bevor Sie sich darauf verlassen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[ALH Pro Website](https://alhpro.cn) — Funktionen, Plattformen und Systemanforderungen (Chinesisch).",
          "[ALH Pro Download-Seite](https://alhpro.cn/download.html) — Installer, Spiegel, Signatur- und Quellcode-Hinweise (Chinesisch).",
          "[ALH Pro Datenschutzseite](https://alhpro.cn/privacy.html) — lokale Verarbeitung, Netzwerkanfragen und Werbung (Chinesisch).",
          "[ALH Pro FAQ](https://alhpro.cn/faq.html) — GPU-Tabelle, Antworten zu Preis und Werbung (Chinesisch).",
          "[ALH Pro Lizenzseite](https://alhpro.cn/licenses.html) — GPL-3.0 und Lizenzen von Drittkomponenten (Chinesisch).",
          "[ALH Pro Max Seite](https://alhpro.cn/pro.html) — angekündigte kostenpflichtige Ausgabe (Chinesisch).",
          "[ALH Pro auf GitHub](https://github.com/AlLHHH/ALH-Pro) — README, GPL-3.0-Lizenzdatei und Urhebervermerk.",
          "[ALH Pro 1.5.3 Release](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — Windows-Release vom 30. Dezember 2026.",
          "[ALH Pro Mobile auf GitHub](https://github.com/AlLHHH/ALH-Pro-Mobile) — Android-README, Lizenz und Markenhinweis.",
          "[ALH Pro Mobile 1.2.5 Release](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — Android-Release vom 1. Januar 2027.",
          "[ALH Pro Max auf Steam](https://store.steampowered.com/app/5654960) — angekündigte kostenpflichtige Ausgabe."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Upscayl Rezension](/de/power-local-llm/upscayl-review) — ein kostenloser Desktop-Bild-Upscaler für lokale KI.",
          "[Real-ESRGAN Rezension](/de/power-local-llm/real-esrgan-ai-image-upscaler-review) — eine der von ALH Pro genannten Upscaler-Familien.",
          "[chaiNNer Rezension](/de/power-local-llm/chainner-review) — ein Knoten-Editor zum Verketten lokaler KI-Upscaling-Schritte.",
          "[Lokale LLMs für Bilder und Video im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — Bild- und Video-Werkzeuge nebeneinander.",
          "[Das vollständige Verzeichnis lokaler LLM-Software](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    },
    "originalSource": "https://alhpro.cn"
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-es.webp",
    "title": "Reseña de ALH Pro: escala vídeo gratis y sin conexión",
    "seoTitle": "Reseña de ALH Pro: escala vídeo gratis y sin conexión",
    "intro": "ALH Pro es una herramienta gratuita (GPL-3.0) para Windows y Android que, según su desarrollador, escala vídeos e imágenes y sube la tasa de fotogramas con modelos de IA en tu propio dispositivo. La versión de Windows añade recorte de fondo y limpieza de audio. Abajo: descargas, instalación, hardware, ejemplos de uso, errores frecuentes, precio y anuncios, privacidad y alternativas.",
    "metaDescription": "Reseña de ALH Pro: escalador de vídeo e interpolador gratis (GPL-3.0) para Windows y Android, sin conexión. Instalación, hardware, anuncios y opciones.",
    "twitterDescription": "Reseña de ALH Pro: escala vídeo e interpola fotogramas gratis en Windows y Android, en tu propio dispositivo.",
    "audience": "Personas que quieren ampliar vídeos e imágenes o aumentar los fotogramas de un clip en un PC con Windows o un móvil Android con una herramienta gratuita, y que quieren saber qué documenta el desarrollador sobre hardware, precio, publicidad y privacidad.",
    "readTime": "8 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "reseña alh pro",
      "alh pro descargar",
      "alh pro escalador de vídeo",
      "interpolación de fotogramas ia windows",
      "escalador de vídeo ia local gratis",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**ALH Pro escala vídeo e interpola fotogramas gratis en tu propio PC con Windows o móvil Android, y según el desarrollador el procesamiento funciona sin conexión.** Los repositorios tienen licencia GPL-3.0, y el desarrollador no indica cuenta, suscripción ni funciones de pago en esta versión gratuita. Las versiones más recientes son Windows 1.5.3 (30 de diciembre de 2026) y Android 1.2.5 (1 de enero de 2027). La aplicación de Windows muestra tarjetas publicitarias y la web está en chino.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena probar ALH Pro para escalar vídeo sin subirlo?",
        "answer": "Sí, merece la pena probarlo si quieres escalar vídeo e interpolar fotogramas gratis en tu PC con Windows o tu móvil Android: según el desarrollador, el procesamiento funciona sin conexión y ninguna función es de pago. La web y casi toda la documentación están en chino.",
        "bullets": [
          "Según el desarrollador, un paquete gratuito con los modelos incluidos para Windows y Android; en Windows también recorta fondos y limpia audio.",
          "Revisa el hardware: para Windows el desarrollador recomienda 8 GB de RAM y una tarjeta NVIDIA o AMD dedicada con 6 GB de memoria de vídeo o más; la gráfica integrada funciona, más despacio.",
          "Cuenta con tarjetas publicitarias en Windows y, en Android, una invitación ocasional a apoyar el proyecto tras varios lotes.",
          "Al desarrollador solo se le identifica como «AlL.H», sin empresa ni país, y el instalador de Windows no tiene certificado comercial de firma de código."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener ALH Pro",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "Cómo instalar ALH Pro",
        "anchor": "setup"
      },
      {
        "label": "Hardware y plataformas",
        "anchor": "hardware"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Precio y licencias",
        "anchor": "pricing"
      },
      {
        "label": "Privacidad y preguntas abiertas",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ALH Pro es una herramienta gratuita para Windows y Android que, según su desarrollador, amplía vídeo e imágenes e interpola fotogramas con modelos de IA en tu propio dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Añades un vídeo o una imagen, eliges un modelo, un factor de ampliación y, en vídeo, una tasa de fotogramas objetivo, y lo ejecutas; según el desarrollador, el material se queda en tu dispositivo, y la versión de Windows también recorta fondos y limpia audio."
          }
        ],
        "items": [
          "Precio: gratis según el desarrollador, cuya FAQ dice que no hay suscripción, compras dentro de la app ni funciones tras un muro de pago; una edición de pago aparte, ALH Pro Max, está anunciada para Steam sin precio, y la app de Windows muestra tarjetas publicitarias.",
          "Licencia: GPL-3.0 en los dos repositorios de GitHub, con el archivo de licencia y un aviso de derechos de autor de «AlL.H» en el repositorio; según el desarrollador, los motores y modelos incluidos tienen sus propias licencias.",
          "Motores, según el desarrollador: Real-ESRGAN, Real-CUGAN y waifu2x para ampliar, RIFE para interpolar, BiRefNet, ISNet y U²-Net para recortar fondos y Demucs para separar audio, además de FFmpeg para codificar.",
          "Hardware, según el desarrollador: Windows 10 u 11 en x64, 8 GB de RAM o más, GPU dedicada con 6 GB de memoria de vídeo o más recomendada; Android 7.0 o posterior; sin versión para iOS, macOS ni Linux.",
          "Versión y actualizaciones: Windows 1.5.3 (30 de diciembre de 2026) y Android 1.2.5 (1 de enero de 2027) en GitHub; el repositorio de Windows se creó el 30 de agosto de 2026 y el de Android el 20 de diciembre de 2026.",
          "Desarrollador: el sitio y los repositorios nombran solo a «AlL.H» (cuenta de GitHub AlLHHH); no se indica empresa, dirección, país ni ley aplicable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Reseña basada en fuentes: PromptQuorum no ha probado ALH Pro. Las funciones, la velocidad y el comportamiento de privacidad son afirmaciones del desarrollador."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener ALH Pro",
        "content": [
          "**Según el desarrollador, ALH Pro es una descarga gratuita para Windows y Android, con los instaladores alojados en GitHub.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web (chino)",
            "Enlace": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "Elemento": "Página de descarga",
            "Enlace": "[Descarga de ALH Pro](https://alhpro.cn/download.html)"
          },
          {
            "Elemento": "Instalador de Windows (GitHub)",
            "Enlace": "[Versiones de ALH Pro](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "Elemento": "APK de Android (GitHub)",
            "Enlace": "[Versiones de ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "Elemento": "Código fuente (Windows)",
            "Enlace": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "Elemento": "Código fuente (Android)",
            "Enlace": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "Elemento": "ALH Pro Max (anunciado)",
            "Enlace": "[ALH Pro Max en Steam](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "Según el desarrollador, el instalador de Windows ocupa unos 1,8 GiB, incluye todos los motores y modelos gratuitos y no tiene certificado comercial de firma de código, por lo que Windows puede mostrar «editor desconocido». La página de descarga ofrece espejos de gh-proxy.com y ghproxy.net, y el README cita además la copia del autor en Baidu Netdisk. El 1 de enero de 2027 la página de descarga seguía mostrando Windows 1.5.2 y Android 1.2.1: los archivos más nuevos están en GitHub."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "ALH Pro"
        ],
        "rows": [
          {
            "Atributo": "Versión de Windows",
            "ALH Pro": "1.5.3 (release de GitHub, 30 dic. 2026)"
          },
          {
            "Atributo": "Versión de Android",
            "ALH Pro": "1.2.5 (release de GitHub, 1 ene. 2027)"
          },
          {
            "Atributo": "Repositorios creados",
            "ALH Pro": "30 ago. 2026 (Windows), 20 dic. 2026 (Android)"
          },
          {
            "Atributo": "Licencia",
            "ALH Pro": "GPL-3.0 (repositorios de GitHub)"
          },
          {
            "Atributo": "Sistema operativo",
            "ALH Pro": "Windows 10 / 11 x64; Android 7.0+"
          },
          {
            "Atributo": "Dónde se ejecuta (desarrollador)",
            "ALH Pro": "En tu dispositivo, según el desarrollador"
          },
          {
            "Atributo": "Sin conexión (desarrollador)",
            "ALH Pro": "Sí para procesar, según el desarrollador"
          },
          {
            "Atributo": "Cuenta (desarrollador)",
            "ALH Pro": "No necesaria, según el desarrollador"
          },
          {
            "Atributo": "Precio (desarrollador)",
            "ALH Pro": "Gratis, según el desarrollador"
          },
          {
            "Atributo": "Publicidad (desarrollador)",
            "ALH Pro": "Tarjetas en la app de Windows; invitación de apoyo en Android"
          },
          {
            "Atributo": "Edición de pago",
            "ALH Pro": "ALH Pro Max, anunciada para Steam"
          },
          {
            "Atributo": "RAM Windows (desarrollador)",
            "ALH Pro": "8 GB+; 16 GB+ para 4K o vídeos largos"
          },
          {
            "Atributo": "GPU Windows (desarrollador)",
            "ALH Pro": "Dedicada, 6 GB+ de VRAM recomendados"
          },
          {
            "Atributo": "Funciones Windows (desarrollador)",
            "ALH Pro": "Escalado de vídeo e imagen, interpolación, desenfoque de movimiento, recorte, audio"
          },
          {
            "Atributo": "Funciones Android (desarrollador)",
            "ALH Pro": "Escalado de imagen y vídeo, interpolación, desenfoque de movimiento"
          },
          {
            "Atributo": "Idioma del sitio (observado)",
            "ALH Pro": "Chino"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "Qué es ALH Pro",
        "content": [
          "**ALH Pro amplía imágenes y vídeos, aumenta la tasa de fotogramas del vídeo y, en Windows, recorta fondos y limpia audio, todo con modelos de IA.** El sitio web lo presenta como una herramienta gratuita y de código abierto para interpolación de fotogramas, ampliación de vídeo y ampliación de imágenes en Windows y Android. El README del repositorio cita la ampliación con Real-ESRGAN y Real-CUGAN, la interpolación con Real-RIFE y una opción de eliminar fotogramas duplicados pensada para animación dibujada «a doses» o «a treses».",
          "Para vídeo, el desarrollador indica escalado 2x, 3x y 4x más un modo de reparación 1x en Windows, interpolación a una tasa de fotogramas mayor o elegida, desenfoque de movimiento (nuevo en Windows 1.5.3 y en Android) y salida H.264 o H.265. Para audio, la versión de Windows ofrece reducción de ruido, separación de voz y acompañamiento con Demucs, remuestreo de frecuencias bajas y normalización de volumen. El recorte de fondo tiene modelos para retratos, productos, anime y procesado rápido.",
          "La aplicación de Android está en un repositorio aparte y ofrece escalado de imagen y vídeo, interpolación y desenfoque de movimiento con los modelos dentro del APK; la versión 1.2.5 guarda cada elemento de un lote en cuanto termina. Según las preguntas frecuentes del desarrollador, el recorte de fondo y el audio son solo de Windows, y no hay versión para iOS, macOS ni Linux.",
          "El desarrollador figura como «AlL.H» y el código está bajo la cuenta de GitHub AlLHHH, creada en noviembre de 2023. El sitio y los repositorios no indican empresa, dirección ni país."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar ALH Pro",
        "content": [
          "**La instalación se reduce a un instalador o un APK; según el desarrollador, los motores y modelos gratuitos van incluidos y no hay que descargar modelos aparte.**"
        ],
        "numberedItems": [
          "Descarga el instalador de Windows o el APK de Android desde GitHub ([Windows](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3), [Android](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)) o desde la página de descarga.",
          "Compara el SHA-256 del archivo con el de las notas de la versión; si no coincide, no instales.",
          "Windows: cierra ALH Pro, incluido el icono de la bandeja, y ejecuta el instalador. Se instala en tu carpeta de usuario sin permisos de administrador; comprueba la suma antes de aceptar el aviso de «editor desconocido».",
          "Android 7.0 o posterior: abre el APK, sigue los avisos del sistema y acepta el acuerdo de usuario. Instala sobre una versión oficial anterior sin desinstalarla.",
          "Procesa primero un fragmento de pocos segundos, revisa bordes, subtítulos y movimientos rápidos, y después el archivo completo."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware y plataformas",
        "content": [
          "**El desarrollador indica Windows 10 y 11 en x64 y Android 7.0 o posterior, y recomienda una tarjeta gráfica dedicada para la versión de Windows.** Su página de inicio pide un procesador x64 de cuatro núcleos (se recomiendan seis o más), 8 GB de RAM o más (16 GB o más para 4K o vídeos largos) y una tarjeta dedicada NVIDIA o AMD con 6 GB de memoria de vídeo o más; según él, los equipos con gráficos integrados o sin tarjeta dedicada también lo ejecutan, más despacio."
        ],
        "items": [
          "Compatibilidad de GPU, según la FAQ del desarrollador: las tarjetas de las series RTX 30 y 40 y GTX 16 figuran como estables; RTX 50, RTX 20, GTX 10, tarjetas AMD recientes e Intel Arc figuran como utilizables pero posiblemente con una vía alternativa; las GTX y AMD más antiguas figuran como inciertas; los gráficos integrados figuran como lentos.",
          "Exportación de vídeo, según el desarrollador: por defecto no hay codificación por software en CPU; sin un codificador por hardware utilizable (NVENC, AMF o QSV) la aplicación se detiene y pide actualizar el controlador. Existe un ajuste para exportar por CPU, más lento y desactivado por defecto.",
          "Velocidad: las preguntas frecuentes publican tiempos medidos por el desarrollador en una GPU RTX 4060 Laptop y advierten que la velocidad real depende de la GPU, el modelo y el material.",
          "Espacio en disco: la FAQ advierte de que los vídeos largos pueden necesitar decenas de gigabytes de espacio temporal, y las notas de la versión 1.5.0 dicen que las tareas compatibles ahora decodifican, procesan y codifican en memoria para reducir los archivos de fotogramas intermedios.",
          "Android: según el desarrollador, 7.0 o posterior en móviles y tabletas, un solo APK para ARM64, ARMv7 y x86_64, modelos incluidos y aceleración NPU en algunos dispositivos ARM64. Las cifras de RAM y GPU indicadas son para la versión de Windows.",
          "Windows: Windows 10 versión 2004 (compilación 19041) o posterior, o Windows 11, x64, según las preguntas frecuentes y las notas de la versión 1.5.3."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Clip de anime: activa la eliminación de fotogramas duplicados y la detección de escenas, e interpola de 2x a 4x, como sugieren las preguntas frecuentes.",
          "Foto borrosa o pequeña: en Android, empieza con el escalado de imagen 2x y elige el modelo de anime o de imagen real según el original.",
          "Recorte de producto o retrato (Windows): quita el fondo con el modelo ISNet de bordes finos y exporta un PNG transparente.",
          "Grabación de voz antigua (Windows): usa el remuestreo para fuentes de 8 a 32 kHz; para música a 44,1 kHz las preguntas frecuentes remiten a la mejora de audio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "Modelo equivocado: las preguntas frecuentes recomiendan Real-CUGAN para anime e ilustración y Real-ESRGAN para fotos e imagen real.",
          "Factor demasiado alto: escalar a 4x o interpolar a 8x multiplica el tiempo de proceso; empieza con la reparación 1x o con 2x.",
          "Poco espacio en disco: los vídeos largos pueden necesitar decenas de gigabytes temporales; lleva la carpeta temporal a una unidad grande.",
          "Resultado sin sonido: la opción «silenciar» estaba marcada o el original no tenía audio.",
          "Desinstalar antes de actualizar: instala encima, porque desinstalar en Android borra ajustes y tareas."
        ],
        "note": "Fuente: las [preguntas frecuentes de ALH Pro](https://alhpro.cn/faq.html) (en chino)."
      },
      "pricing": {
        "id": "pricing",
        "title": "Precio y licencias",
        "content": [
          "**ALH Pro es gratis según el desarrollador, cuya FAQ dice que la versión gratuita es totalmente gratuita y de código abierto (GPL-3.0), no exige registro ni inicio de sesión y no tiene suscripción, compras dentro de la app ni funciones bloqueadas tras un muro de pago.** Los dos repositorios de GitHub incluyen un archivo de licencia GPL-3.0, y el de Windows añade un aviso de derechos de autor de «AlL.H».",
          "La app de Windows muestra tarjetas publicitarias. Según la página de privacidad del desarrollador, los textos e imágenes publicitarias se descargan de repositorios públicos y espejos, nada se personaliza ni se devuelve a los anunciantes, una tarjeta se puede cerrar con su «✕» y el ajuste para ocultar anuncios en la ejecución actual dura solo hasta reiniciar la app, sin interruptor permanente. En Android, las notas de la versión 1.2.0 indican que puede aparecer una invitación de apoyo al cerrar la página de resultados tras cada tercer lote completado, con opciones para pausarla.",
          "Hay anunciada en Steam una edición de pago aparte, ALH Pro Max. Su página dice «próximamente», describe herramientas de imagen, vídeo y audio y no indica precio. Esta reseña no cubre la edición Max.",
          "Partes del paquete tienen otras licencias: según el desarrollador, los motores y modelos incluidos tienen sus propias licencias (MIT, BSD-3-Clause, Apache-2.0, GPLv3 y otras) y ofrece el código fuente de FFmpeg para los binarios compilados con GPL. La nota de marca del repositorio de Android reserva el nombre «ALH Pro» y su icono para la versión oficial y pide a los forks que cambien el nombre. La GPL-3.0 tiene sus propias condiciones de redistribución; compruébalas y revisa también las licencias de los modelos, esto no es asesoramiento jurídico."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y preguntas abiertas",
        "content": [
          "**Según el desarrollador, las imágenes, los vídeos y el audio se procesan en tu propio dispositivo y no se suben, sin cuenta ni estadísticas de uso.** Su página de privacidad dice que la aplicación de Windows no envía archivos ni rutas, no usa ningún SDK de analítica de terceros y solo hace tres peticiones de red de lectura. Qué conviene sopesar:"
        ],
        "items": [
          "Las tres solicitudes de Windows, según el desarrollador: una comprobación de actualizaciones en GitHub (con un espejo público como alternativa), textos e imágenes publicitarias, y textos de ayuda de la interfaz que se descargan cada diez minutos aproximadamente, todo desde repositorios públicos, una CDN y espejos; la solicitud solo lleva un identificador del programa y la versión, y los servidores técnicamente pueden ver la dirección IP. Una solicitud fallida se ignora y el procesamiento sigue funcionando.",
          "Android, según el desarrollador: los modelos vienen con la app, el procesamiento no necesita internet y los archivos no se suben; con la comprobación automática activada, la app consulta a GitHub si hay versiones nuevas al iniciar y cada dos horas en primer plano, y una opción para dejar de recibir avisos de actualización desactiva las comprobaciones.",
          "Registros y diagnóstico, según el desarrollador: los registros se quedan en el dispositivo; en Android, los registros que decides compartir se filtran de nombres de archivo, rutas, enlaces y cuentas antes de abrir el menú de compartir del sistema; en Windows, un paquete de diagnóstico solo se guarda localmente si lo exportas.",
          "Responsable: la página de privacidad, la de licencias y los repositorios no nombran empresa, dirección, país ni legislación aplicable y remiten a un grupo de chat oficial; allí no figura ninguna entidad jurídica ni contacto de protección de datos. La página de privacidad se refiere a Windows 1.4.4 y posteriores.",
          "La web del desarrollador, según su página de privacidad, no carga scripts ni analítica de terceros y no pone cookies; las páginas de inicio, descarga y cambios consultan api.github.com para las versiones, y el alojamiento puede guardar registros de acceso habituales.",
          "Derechos y calidad: sigues siendo responsable de tener los derechos sobre el vídeo y el audio que procesas y, si una grabación contiene voces o imágenes de otras personas, de su consentimiento; esto no es asesoramiento jurídico. Los fotogramas ampliados e interpolados contienen píxeles que no estaban en el original, y la FAQ del desarrollador menciona artefactos como distorsión «gelatinosa» y desenfoque con un modelo equivocado; revisa los resultados antes de fiarte de ellos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Pro frente a las alternativas",
        "content": [
          "Upscayl es un escalador de imágenes de escritorio gratuito del directorio, Real-ESRGAN es una de las familias de modelos que cita ALH Pro, y chaiNNer encadena pasos de procesamiento de imagen."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de precio y licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "ALH Pro",
            "Plataformas": "Windows, Android",
            "Modelo de precio y licencia": "Gratis, GPL-3.0",
            "Diferencia clave": "Vídeo, imágenes, audio; sitio en chino"
          },
          {
            "App": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis, AGPL-3.0",
            "Diferencia clave": "Solo imágenes; requiere GPU Vulkan"
          },
          {
            "App": "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de precio y licencia": "Gratis, BSD-3-Clause",
            "Diferencia clave": "Escalador de imágenes por línea de comandos"
          },
          {
            "App": "[chaiNNer](/es/power-local-llm/chainner-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de precio y licencia": "Gratis, GPL-3.0",
            "Diferencia clave": "Editor de nodos para pasos de imagen"
          }
        ],
        "note": "Las funciones y los precios de terceros cambian; revisa cada proyecto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Quién hace ALH Pro?",
            "a": "El sitio web y los repositorios de GitHub nombran solo a «AlL.H» como titular de los derechos, y el código está bajo la cuenta de GitHub AlLHHH, creada en noviembre de 2023. No se indica empresa, dirección ni país, y el desarrollador menciona un grupo de chat oficial como contacto."
          },
          {
            "q": "¿ALH Pro funciona en local?",
            "a": "Según el desarrollador, sí: su página de inicio dice que el procesamiento se hace en tu dispositivo y funciona sin conexión, y su página de privacidad dice que los archivos no se suben. La app de Windows aun así descarga en línea información de actualización, publicidad y textos de ayuda, y la app de Android consulta a GitHub si hay actualizaciones."
          },
          {
            "q": "¿ALH Pro es gratis?",
            "a": "Según el desarrollador, la versión gratuita es gratis y de código abierto bajo GPL-3.0, sin suscripción ni compras dentro de la app; la app de Windows muestra tarjetas publicitarias. Una edición de pago aparte, ALH Pro Max, está anunciada para Steam sin precio. La aplicación de Android puede mostrar una invitación de apoyo tras varios lotes."
          },
          {
            "q": "¿Necesito una tarjeta gráfica potente?",
            "a": "Para Windows, el desarrollador recomienda una tarjeta NVIDIA o AMD dedicada con 6 GB de memoria de vídeo o más y dice que la gráfica integrada también funciona, más despacio; por defecto, exportar vídeo requiere un codificador por hardware. Las cifras de GPU indicadas son para Windows."
          },
          {
            "q": "¿ALH Pro sigue actualizándose?",
            "a": "Según GitHub, sí: Windows 1.5.3 se publicó el 30 de diciembre de 2026 y Android 1.2.5 el 1 de enero de 2027. El proyecto es joven: los repositorios se crearon el 30 de agosto y el 20 de diciembre de 2026."
          },
          {
            "q": "¿Envía mis archivos a algún sitio?",
            "a": "El desarrollador dice que no: archivos, nombres de archivo, rutas y fotogramas se quedan en tu dispositivo, y las únicas solicitudes de red son la comprobación de actualizaciones, los textos e imágenes publicitarias y los textos de ayuda, que no llevan datos de archivos ni del dispositivo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "ALH Pro parece una opción gratuita razonable para probar si quieres ampliar vídeos e imágenes o interpolar fotogramas en un PC con Windows o un móvil Android y puedes manejarte con documentación en chino, con los archivos procesados en el dispositivo como describe el desarrollador.",
          "Conviene sopesar: un proyecto joven (repositorios de agosto y diciembre de 2026), un desarrollador sin empresa ni país indicados, tarjetas publicitarias en Windows e invitación de apoyo en Android, un instalador de Windows sin certificado comercial de firma de código y material escalado o interpolado con detalles generados por IA: compara el resultado con el original antes de fiarte de él."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de ALH Pro](https://alhpro.cn) — funciones, plataformas y requisitos del sistema (chino).",
          "[Página de descarga de ALH Pro](https://alhpro.cn/download.html) — instaladores, espejos, firma y código fuente (chino).",
          "[Página de privacidad de ALH Pro](https://alhpro.cn/privacy.html) — procesamiento local, solicitudes de red y publicidad (chino).",
          "[FAQ de ALH Pro](https://alhpro.cn/faq.html) — tabla de GPU, respuestas sobre precio y publicidad (chino).",
          "[Página de licencias de ALH Pro](https://alhpro.cn/licenses.html) — GPL-3.0 y licencias de componentes de terceros (chino).",
          "[Página de ALH Pro Max](https://alhpro.cn/pro.html) — edición de pago anunciada (chino).",
          "[ALH Pro en GitHub](https://github.com/AlLHHH/ALH-Pro) — README, archivo de licencia GPL-3.0 y aviso de derechos de autor.",
          "[Versión 1.5.3 de ALH Pro](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — Versión de Windows del 30 de diciembre de 2026.",
          "[ALH Pro Mobile en GitHub](https://github.com/AlLHHH/ALH-Pro-Mobile) — README de Android, licencia y nota de marca.",
          "[Versión 1.2.5 de ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — Versión de Android del 1 de enero de 2027.",
          "[ALH Pro Max en Steam](https://store.steampowered.com/app/5654960) — edición de pago anunciada."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Upscayl](/es/power-local-llm/upscayl-review) — un escalador de imágenes de escritorio gratuito para IA local.",
          "[Reseña de Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review) — una de las familias de escaladores que cita ALH Pro.",
          "[Reseña de chaiNNer](/es/power-local-llm/chainner-review) — un editor de nodos para encadenar pasos de ampliación con IA local.",
          "[LLM locales para imágenes y vídeo, comparados](/es/power-local-llm/local-llm-images-video-compared) — herramientas de imagen y vídeo lado a lado.",
          "[El directorio completo de software de LLM local](/es/directory) — más herramientas de IA local."
        ]
      }
    },
    "originalSource": "https://alhpro.cn"
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-fr.webp",
    "title": "Avis ALH Pro : upscaler vidéo gratuit et hors ligne",
    "seoTitle": "Avis ALH Pro : upscaler vidéo gratuit et hors ligne",
    "intro": "ALH Pro est un outil gratuit sous GPL-3.0 pour Windows et Android qui, selon son éditeur, agrandit vidéos et images et augmente la fréquence d’images avec des modèles d’IA sur votre propre appareil. La version Windows ajoute le détourage et le nettoyage audio. Ci-dessous : téléchargements, installation, matériel, exemples d’usage, erreurs fréquentes, prix et publicité, confidentialité et alternatives.",
    "metaDescription": "Avis ALH Pro : upscaler vidéo et interpolation d’images gratuits sous GPL-3.0 pour Windows et Android, hors ligne. Installation, matériel, publicité.",
    "twitterDescription": "Avis ALH Pro : agrandir et fluidifier des vidéos gratuitement sous Windows et Android, sur votre propre appareil.",
    "audience": "Les personnes qui veulent agrandir des vidéos et des images ou augmenter la fréquence d’images d’un clip sur un PC Windows ou un téléphone Android avec un outil gratuit, et savoir ce que l’éditeur documente sur le matériel, le prix, la publicité et la vie privée.",
    "readTime": "8 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "test alh pro",
      "alh pro télécharger",
      "alh pro upscaler vidéo",
      "interpolation d’images ia windows",
      "upscaler vidéo ia local gratuit",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**ALH Pro agrandit des vidéos et interpole des images gratuitement sur votre PC Windows ou votre téléphone Android, et le traitement fonctionne hors ligne, selon l’éditeur.** Les dépôts sont sous licence GPL-3.0, et l’éditeur n’annonce ni compte, ni abonnement, ni fonction payante dans cette version gratuite. Les versions les plus récentes sont Windows 1.5.3 (30 décembre 2026) et Android 1.2.5 (1er janvier 2027). L’application Windows affiche des encarts publicitaires et le site est en chinois.",
    "quickAnswerTop": {
      "fr": {
        "question": "ALH Pro vaut-il l’essai pour agrandir des vidéos sans les envoyer en ligne ?",
        "answer": "Oui, l’essai en vaut la peine si vous voulez agrandir et fluidifier des vidéos gratuitement sur votre PC Windows ou votre téléphone Android : selon l’éditeur, le traitement fonctionne hors ligne et aucune fonction n’est payante. Le site et l’essentiel de la documentation sont en chinois.",
        "bullets": [
          "Selon l’éditeur, un paquet gratuit avec les modèles inclus, sous Windows et Android ; Windows ajoute le détourage et le nettoyage audio.",
          "Vérifiez le matériel : pour Windows, l’éditeur recommande 8 Go de RAM et une carte NVIDIA ou AMD dédiée avec au moins 6 Go de mémoire vidéo ; une puce graphique intégrée fonctionne, plus lentement.",
          "Attendez-vous à des encarts publicitaires sous Windows et, sous Android, à une invitation au don après certains lots.",
          "L’éditeur n’est désigné que par « AlL.H », sans société ni pays, et l’installateur Windows n’a pas de certificat de signature commercial."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir ALH Pro",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que c’est",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "Installer ALH Pro",
        "anchor": "setup"
      },
      {
        "label": "Matériel et plateformes",
        "anchor": "hardware"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Prix et licences",
        "anchor": "pricing"
      },
      {
        "label": "Vie privée et questions ouvertes",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ALH Pro est un outil gratuit pour Windows et Android qui, selon son éditeur, agrandit les vidéos et les images et génère des images intermédiaires avec des modèles d’IA sur votre propre appareil."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez une vidéo ou une image, choisissez un modèle, un facteur d’agrandissement et, pour la vidéo, une fréquence d’images cible, puis lancez ; selon l’éditeur, le contenu reste sur votre appareil, et la version Windows détoure aussi les images et nettoie l’audio."
          }
        ],
        "items": [
          "Prix : gratuit selon l’éditeur, dont la FAQ indique ni abonnement, ni achat intégré, ni fonction derrière un paywall ; une édition payante distincte, ALH Pro Max, est annoncée sur Steam sans prix, et l’application Windows affiche des cartes publicitaires.",
          "Licence : GPL-3.0 pour les deux dépôts GitHub, avec le fichier de licence et une mention de droits d’auteur pour « AlL.H » dans le dépôt ; selon l’éditeur, les moteurs et modèles inclus ont leurs propres licences.",
          "Moteurs, selon l’éditeur : Real-ESRGAN, Real-CUGAN et waifu2x pour l’agrandissement, RIFE pour l’interpolation, BiRefNet, ISNet et U²-Net pour le détourage et Demucs pour la séparation audio, plus FFmpeg pour l’encodage.",
          "Matériel, selon l’éditeur : Windows 10 ou 11 en x64, 8 Go de RAM ou plus, GPU dédié avec 6 Go de mémoire vidéo ou plus recommandé ; Android 7.0 ou plus récent ; pas de version iOS, macOS ni Linux.",
          "Version et mises à jour : Windows 1.5.3 (30 décembre 2026) et Android 1.2.5 (1er janvier 2027) sur GitHub ; le dépôt Windows a été créé le 30 août 2026 et le dépôt Android le 20 décembre 2026.",
          "Éditeur : le site et les dépôts ne nomment que « AlL.H » (compte GitHub AlLHHH) ; ni société, ni adresse, ni pays, ni droit applicable ne sont indiqués."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Avis fondé sur les sources : PromptQuorum n’a pas testé ALH Pro. Les fonctions, la vitesse et le comportement en matière de confidentialité sont les déclarations de l’éditeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir ALH Pro",
        "content": [
          "**Selon l’éditeur, ALH Pro se télécharge gratuitement pour Windows et Android, les installateurs étant hébergés sur GitHub.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web (chinois)",
            "Lien": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[Téléchargement d’ALH Pro](https://alhpro.cn/download.html)"
          },
          {
            "Élément": "Installateur Windows (GitHub)",
            "Lien": "[Versions d’ALH Pro](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "Élément": "APK Android (GitHub)",
            "Lien": "[Versions d’ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "Élément": "Code source (Windows)",
            "Lien": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "Élément": "Code source (Android)",
            "Lien": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "Élément": "ALH Pro Max (annoncé)",
            "Lien": "[ALH Pro Max sur Steam](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "Selon l’éditeur, l’installateur Windows pèse environ 1,8 Gio, inclut tous les moteurs et modèles gratuits et n’a pas de certificat de signature commercial : Windows peut donc afficher « éditeur inconnu ». La page de téléchargement propose des miroirs gh-proxy.com et ghproxy.net, et le README cite aussi la copie Baidu Netdisk de l’auteur. Le 1er janvier 2027, la page de téléchargement affichait encore Windows 1.5.2 et Android 1.2.1 : les fichiers plus récents sont sur GitHub."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "ALH Pro"
        ],
        "rows": [
          {
            "Attribut": "Version Windows",
            "ALH Pro": "1.5.3 (release GitHub, 30 déc. 2026)"
          },
          {
            "Attribut": "Version Android",
            "ALH Pro": "1.2.5 (release GitHub, 1er janv. 2027)"
          },
          {
            "Attribut": "Dépôts créés",
            "ALH Pro": "30 août 2026 (Windows), 20 déc. 2026 (Android)"
          },
          {
            "Attribut": "Licence",
            "ALH Pro": "GPL-3.0 (dépôts GitHub)"
          },
          {
            "Attribut": "Système",
            "ALH Pro": "Windows 10 / 11 x64 ; Android 7.0+"
          },
          {
            "Attribut": "Exécution (éditeur)",
            "ALH Pro": "Sur votre appareil, selon l’éditeur"
          },
          {
            "Attribut": "Hors ligne (éditeur)",
            "ALH Pro": "Oui pour le traitement, selon l’éditeur"
          },
          {
            "Attribut": "Compte (éditeur)",
            "ALH Pro": "Non requis, selon l’éditeur"
          },
          {
            "Attribut": "Prix (éditeur)",
            "ALH Pro": "Gratuit, selon l’éditeur"
          },
          {
            "Attribut": "Publicité (éditeur)",
            "ALH Pro": "Encarts dans l’application Windows ; invitation au don sous Android"
          },
          {
            "Attribut": "Édition payante",
            "ALH Pro": "ALH Pro Max, annoncée sur Steam"
          },
          {
            "Attribut": "RAM Windows (éditeur)",
            "ALH Pro": "8 Go+ ; 16 Go+ pour la 4K ou longues vidéos"
          },
          {
            "Attribut": "GPU Windows (éditeur)",
            "ALH Pro": "Dédié, 6 Go+ de VRAM recommandés"
          },
          {
            "Attribut": "Fonctions Windows (éditeur)",
            "ALH Pro": "Agrandissement vidéo et image, interpolation, flou de mouvement, détourage, audio"
          },
          {
            "Attribut": "Fonctions Android (éditeur)",
            "ALH Pro": "Agrandissement image et vidéo, interpolation, flou de mouvement"
          },
          {
            "Attribut": "Langue du site (observée)",
            "ALH Pro": "Chinois"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "Ce qu’est ALH Pro",
        "content": [
          "**ALH Pro agrandit les images et les vidéos, augmente la fréquence d’images des vidéos et, sous Windows, détoure les images et nettoie l’audio, le tout avec des modèles d’IA.** Le site web le présente comme un outil gratuit et open source d’interpolation d’images vidéo, d’agrandissement vidéo et d’agrandissement d’images pour Windows et Android. Le README du dépôt cite l’agrandissement avec Real-ESRGAN et Real-CUGAN, l’interpolation avec Real-RIFE et une option de suppression des images en double destinée aux animations dessinées « par deux » ou « par trois ».",
          "Pour la vidéo, l’éditeur annonce l’agrandissement 2x, 3x et 4x plus un mode de réparation 1x sous Windows, l’interpolation vers une fréquence d’images plus élevée ou choisie, le flou de mouvement (nouveau dans Windows 1.5.3 et sous Android) et une sortie H.264 ou H.265. Pour l’audio, la version Windows propose la réduction du bruit, la séparation voix et accompagnement avec Demucs, le suréchantillonnage des faibles fréquences et la normalisation du volume. Le détourage offre des modèles pour portraits, produits, anime et traitement rapide.",
          "L’application Android vit dans un dépôt séparé et propose l’agrandissement d’images et de vidéos, l’interpolation et le flou de mouvement avec les modèles dans l’APK ; la version 1.2.5 enregistre chaque élément d’un lot dès qu’il est terminé. Selon la FAQ de l’éditeur, le détourage et l’audio sont réservés à Windows, et il n’existe pas de version iOS, macOS ou Linux.",
          "L’éditeur est nommé « AlL.H » et le code se trouve sous le compte GitHub AlLHHH, créé en novembre 2023. Le site et les dépôts n’indiquent ni société, ni adresse, ni pays."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer ALH Pro",
        "content": [
          "**L’installation tient en un installateur ou un APK ; selon l’éditeur, les moteurs et modèles gratuits sont inclus, sans téléchargement de modèle à part.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur Windows ou l’APK Android depuis GitHub ([Windows](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3), [Android](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)) ou depuis la page de téléchargement.",
          "Comparez l’empreinte SHA-256 du fichier à celle des notes de version ; n’installez pas si elle diffère.",
          "Windows : fermez ALH Pro, y compris l’icône de la zone de notification, puis lancez l’installateur. Il s’installe dans votre dossier utilisateur sans droits d’administrateur ; vérifiez l’empreinte avant de confirmer l’alerte « éditeur inconnu ».",
          "Android 7.0 ou plus : ouvrez l’APK, suivez les invites système et acceptez le contrat d’utilisation. Installez par-dessus une ancienne version officielle sans la désinstaller.",
          "Traitez d’abord un extrait de quelques secondes, vérifiez contours, sous-titres et mouvements rapides, puis lancez le fichier entier."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Matériel et plateformes",
        "content": [
          "**L’éditeur indique Windows 10 et 11 en x64 et Android 7.0 ou plus récent, et recommande une carte graphique dédiée pour la version Windows.** Sa page d’accueil demande un processeur x64 à quatre cœurs (six cœurs ou plus recommandés), 8 Go de RAM ou plus (16 Go ou plus pour la 4K ou les longues vidéos) et une carte dédiée NVIDIA ou AMD avec 6 Go de mémoire vidéo ou plus ; selon lui, les machines à graphique intégré ou sans carte dédiée fonctionnent aussi, plus lentement."
        ],
        "items": [
          "Prise en charge des GPU, selon la FAQ de l’éditeur : les cartes RTX séries 30 et 40 et GTX série 16 sont signalées stables ; RTX 50, RTX 20, GTX 10, cartes AMD récentes et Intel Arc sont signalées utilisables mais éventuellement via une voie de repli ; les GTX et cartes AMD plus anciennes sont signalées incertaines ; les graphiques intégrés sont signalés lents.",
          "Export vidéo, selon l’éditeur : pas d’encodage logiciel sur CPU par défaut ; sans encodeur matériel utilisable (NVENC, AMF ou QSV), l’application s’arrête et demande une mise à jour du pilote. Un réglage pour l’export CPU, plus lent, existe et est désactivé par défaut.",
          "Vitesse : la FAQ publie des temps mesurés par l’éditeur sur un GPU RTX 4060 Laptop et précise que la vitesse réelle dépend du GPU, du modèle et des images.",
          "Espace disque : la FAQ avertit que les longues vidéos peuvent nécessiter plusieurs dizaines de gigaoctets d’espace temporaire, et les notes de version 1.5.0 indiquent que les tâches prises en charge décodent, traitent et encodent désormais en mémoire pour réduire les fichiers d’images intermédiaires.",
          "Android : selon l’éditeur, version 7.0 ou plus récente sur téléphones et tablettes, un seul APK pour ARM64, ARMv7 et x86_64, modèles inclus, accélération NPU sur certains appareils ARM64. Les valeurs de RAM et de GPU indiquées concernent la version Windows.",
          "Windows : Windows 10 version 2004 (build 19041) ou plus récent, ou Windows 11, x64, selon la FAQ et les notes de la version 1.5.3."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "Clip d’anime : activez la suppression des images en double et la détection de scènes, puis interpolez en 2x à 4x, comme le suggère la FAQ.",
          "Photo floue ou petite : sous Android, commencez par l’agrandissement 2x et choisissez le modèle anime ou prise de vue réelle selon la source.",
          "Détourage de produit ou de portrait (Windows) : supprimez l’arrière-plan avec le modèle ISNet à contours fins et exportez un PNG transparent.",
          "Ancien enregistrement vocal (Windows) : suréchantillonnez les sources de 8 à 32 kHz ; pour de la musique en 44,1 kHz, la FAQ renvoie vers l’amélioration audio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "Mauvais modèle : la FAQ recommande Real-CUGAN pour l’anime et l’illustration, Real-ESRGAN pour les photos et les prises de vue réelles.",
          "Facteur trop élevé : l’agrandissement 4x ou l’interpolation 8x multiplie le temps de calcul ; commencez par la réparation 1x ou par 2x.",
          "Disque trop petit : les longues vidéos peuvent exiger des dizaines de gigaoctets de fichiers temporaires ; placez le dossier temporaire sur un grand disque.",
          "Sortie muette : l’option « muet » était cochée, ou la source n’avait pas de son.",
          "Désinstaller avant une mise à jour : installez par-dessus, car la désinstallation sous Android efface réglages et tâches."
        ],
        "note": "Source : la [FAQ d’ALH Pro](https://alhpro.cn/faq.html) (en chinois)."
      },
      "pricing": {
        "id": "pricing",
        "title": "Prix et licences",
        "content": [
          "**ALH Pro est gratuit selon l’éditeur, dont la FAQ dit que la version gratuite est entièrement gratuite et open source (GPL-3.0), sans inscription ni connexion, et sans abonnement, achat intégré ni fonction verrouillée derrière un paywall.** Les deux dépôts GitHub contiennent un fichier de licence GPL-3.0, et le dépôt Windows ajoute une mention de droits d’auteur pour « AlL.H ».",
          "L’application Windows affiche des cartes publicitaires. Selon la page de confidentialité de l’éditeur, les textes et images publicitaires sont récupérés depuis des dépôts publics et des miroirs, rien n’est personnalisé ni renvoyé aux annonceurs, une carte peut être fermée avec son « ✕ », et le réglage pour masquer la publicité pour l’exécution en cours ne dure que jusqu’au redémarrage de l’application, sans interrupteur permanent. Sous Android, les notes de la version 1.2.0 indiquent qu’une invitation au don peut apparaître à la fermeture de la page de résultats après chaque troisième lot réussi, avec des options pour la mettre en pause.",
          "Une édition payante distincte, ALH Pro Max, est annoncée sur Steam. Sa page indique « bientôt disponible », décrit des outils image, vidéo et audio et ne donne aucun prix. Cet avis ne porte pas sur l’édition Max.",
          "Une partie du paquet relève d’autres licences : selon l’éditeur, les moteurs et modèles inclus ont leurs propres licences (MIT, BSD-3-Clause, Apache-2.0, GPLv3 et autres), et il propose le code source de FFmpeg pour les binaires compilés sous GPL. La note de marque du dépôt Android réserve le nom « ALH Pro » et son icône à la version officielle et demande aux forks de changer de nom. La GPL-3.0 pose ses propres conditions de redistribution ; vérifiez-les ainsi que les licences des modèles, ceci n’est pas un conseil juridique."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Vie privée et questions ouvertes",
        "content": [
          "**Selon l’éditeur, images, vidéos et audio sont traités sur votre appareil et ne sont pas envoyés en ligne, sans compte ni statistiques d’usage.** Sa page de confidentialité indique que l’application Windows n’envoie ni fichiers ni chemins, n’utilise aucun SDK d’analyse tiers et n’effectue que trois requêtes réseau en lecture seule. Points à considérer :"
        ],
        "items": [
          "Les trois requêtes Windows, selon l’éditeur : une vérification de mise à jour auprès de GitHub (avec un miroir public en secours), des textes et images publicitaires, et des textes d’aide de l’interface récupérés environ toutes les dix minutes, depuis des dépôts publics, un CDN et des miroirs ; la requête ne contient qu’un identifiant de programme et la version, et les hôtes peuvent techniquement voir l’adresse IP. Une requête échouée est ignorée et le traitement continue.",
          "Android, selon l’éditeur : les modèles sont livrés avec l’application, le traitement ne nécessite pas Internet et les fichiers ne sont pas envoyés ; avec la vérification automatique activée, l’application interroge GitHub au lancement puis toutes les deux heures au premier plan, et une option pour arrêter les rappels de mise à jour désactive ces vérifications.",
          "Journaux et diagnostic, selon l’éditeur : les journaux restent sur l’appareil ; sous Android, les journaux que vous choisissez de partager sont filtrés (noms de fichiers, chemins, liens, comptes) avant l’ouverture de la feuille de partage du système ; sous Windows, un paquet de diagnostic n’est enregistré localement que si vous l’exportez.",
          "Responsable : la page de confidentialité, la page des licences et les dépôts ne nomment ni société, ni adresse, ni pays, ni droit applicable, et renvoient vers un groupe de discussion officiel ; aucune entité juridique ni contact pour la protection des données n’y est désigné. La page de confidentialité vise Windows 1.4.4 et les versions suivantes.",
          "Le site de l’éditeur, selon sa page de confidentialité, ne charge ni script ni outil d’analyse tiers et ne dépose aucun cookie ; ses pages d’accueil, de téléchargement et de changements interrogent api.github.com pour les versions, et l’hébergeur peut conserver des journaux d’accès ordinaires.",
          "Droits et qualité : vous restez responsable de détenir les droits sur les vidéos et enregistrements que vous traitez et, si un enregistrement contient la voix ou l’image d’autres personnes, de leur consentement ; ceci n’est pas un conseil juridique. Les images agrandies et interpolées contiennent des pixels absents de la source, et la FAQ de l’éditeur cite des artefacts tels que des déformations « gélatineuses » et du flou avec un mauvais modèle ; vérifiez les résultats avant de vous y fier."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Pro face aux alternatives",
        "content": [
          "Upscayl est un upscaler d’images de bureau gratuit du répertoire, Real-ESRGAN est l’une des familles de modèles citées par ALH Pro, et chaiNNer enchaîne des étapes de traitement d’image."
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Modèle de prix et licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "ALH Pro",
            "Plateformes": "Windows, Android",
            "Modèle de prix et licence": "Gratuit, GPL-3.0",
            "Différence clé": "Vidéo, images, audio ; site en chinois"
          },
          {
            "Application": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit, AGPL-3.0",
            "Différence clé": "Images seules ; GPU Vulkan requis"
          },
          {
            "Application": "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Modèle de prix et licence": "Gratuit, BSD-3-Clause",
            "Différence clé": "Upscaler d’images en ligne de commande"
          },
          {
            "Application": "[chaiNNer](/fr/power-local-llm/chainner-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Modèle de prix et licence": "Gratuit, GPL-3.0",
            "Différence clé": "Éditeur de nœuds pour images"
          }
        ],
        "note": "Les fonctions et les prix des tiers évoluent ; vérifiez chaque projet avant de décider."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Qui fait ALH Pro ?",
            "a": "Le site web et les dépôts GitHub ne nomment que « AlL.H » comme titulaire des droits, et le code se trouve sous le compte GitHub AlLHHH, créé en novembre 2023. Ni société, ni adresse, ni pays ne sont indiqués, et l’éditeur cite un groupe de discussion officiel comme contact."
          },
          {
            "q": "ALH Pro fonctionne-t-il en local ?",
            "a": "Selon l’éditeur, oui : sa page d’accueil indique que le traitement se fait sur votre appareil et fonctionne hors ligne, et sa page de confidentialité que les fichiers ne sont pas envoyés. L’application Windows récupère toutefois en ligne des informations de mise à jour, de la publicité et des textes d’aide, et l’application Android vérifie les mises à jour sur GitHub."
          },
          {
            "q": "ALH Pro est-il gratuit ?",
            "a": "Selon l’éditeur, la version gratuite est gratuite et open source sous GPL-3.0, sans abonnement ni achat intégré ; l’application Windows affiche des cartes publicitaires. Une édition payante distincte, ALH Pro Max, est annoncée sur Steam sans prix. L’application Android peut afficher une invitation au don après des lots."
          },
          {
            "q": "Faut-il une carte graphique puissante ?",
            "a": "Pour Windows, l’éditeur recommande une carte NVIDIA ou AMD dédiée avec au moins 6 Go de mémoire vidéo et indique qu’une puce intégrée fonctionne aussi, plus lentement ; par défaut, l’export vidéo exige un encodeur matériel. Les valeurs GPU indiquées concernent Windows."
          },
          {
            "q": "ALH Pro est-il toujours mis à jour ?",
            "a": "D’après GitHub, oui : Windows 1.5.3 est paru le 30 décembre 2026 et Android 1.2.5 le 1er janvier 2027. Le projet est jeune : les dépôts ont été créés le 30 août et le 20 décembre 2026."
          },
          {
            "q": "Envoie-t-il mes fichiers quelque part ?",
            "a": "L’éditeur dit que non : fichiers, noms de fichiers, chemins et images restent sur votre appareil, et les seules requêtes réseau sont la vérification de mise à jour, les textes et images publicitaires et les textes d’aide, qui ne contiennent aucune donnée de fichier ou d’appareil."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ALH Pro semble une option gratuite raisonnable à essayer si vous voulez agrandir des vidéos et des images ou générer des images intermédiaires sur un PC Windows ou un téléphone Android et pouvez travailler avec une documentation en chinois, les fichiers étant traités sur l’appareil comme le décrit l’éditeur.",
          "Points à peser : un projet jeune (dépôts d’août et de décembre 2026), un éditeur sans société ni pays indiqués, des encarts publicitaires sous Windows et une invitation au don sous Android, un installateur Windows sans certificat de signature commercial, et des images agrandies ou interpolées qui contiennent des détails générés par l’IA : comparez le résultat à l’original avant de vous y fier."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site web d’ALH Pro](https://alhpro.cn) — fonctions, plateformes et configuration requise (chinois).",
          "[Page de téléchargement d’ALH Pro](https://alhpro.cn/download.html) — installateurs, miroirs, signature et code source (chinois).",
          "[Page de confidentialité d’ALH Pro](https://alhpro.cn/privacy.html) — traitement local, requêtes réseau et publicité (chinois).",
          "[FAQ d’ALH Pro](https://alhpro.cn/faq.html) — tableau des GPU, réponses sur le prix et la publicité (chinois).",
          "[Page des licences d’ALH Pro](https://alhpro.cn/licenses.html) — GPL-3.0 et licences des composants tiers (chinois).",
          "[Page ALH Pro Max](https://alhpro.cn/pro.html) — édition payante annoncée (chinois).",
          "[ALH Pro sur GitHub](https://github.com/AlLHHH/ALH-Pro) — README, fichier de licence GPL-3.0 et mention de droits d’auteur.",
          "[Version 1.5.3 d’ALH Pro](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — Version Windows du 30 décembre 2026.",
          "[ALH Pro Mobile sur GitHub](https://github.com/AlLHHH/ALH-Pro-Mobile) — README Android, licence et note de marque.",
          "[Version 1.2.5 d’ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — Version Android du 1er janvier 2027.",
          "[ALH Pro Max sur Steam](https://store.steampowered.com/app/5654960) — édition payante annoncée."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Upscayl](/fr/power-local-llm/upscayl-review) — un upscaler d’images de bureau gratuit pour IA locale.",
          "[Test de Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review) — l’une des familles d’upscalers citées par ALH Pro.",
          "[Test de chaiNNer](/fr/power-local-llm/chainner-review) — un éditeur de nœuds pour enchaîner des étapes d’agrandissement en IA locale.",
          "[LLM locaux pour l’image et la vidéo comparés](/fr/power-local-llm/local-llm-images-video-compared) — outils image et vidéo côte à côte.",
          "[Le répertoire complet des logiciels LLM locaux](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    },
    "originalSource": "https://alhpro.cn"
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-ja.webp",
    "title": "ALH Proレビュー：無料でオフライン動画超解像",
    "seoTitle": "ALH Proレビュー：無料でオフライン動画超解像",
    "intro": "ALH ProはWindowsとAndroid向けの無料（GPL-3.0）ツールで、開発元によると自分の端末上のAIモデルで動画や画像を超解像し、フレームレートを上げます。Windows版は背景除去と音声処理も備えます。以下ではダウンロード、導入手順、必要スペック、使用例、よくある失敗、価格と広告、プライバシー、代替ツールを紹介します。",
    "metaDescription": "ALH Proレビュー。WindowsとAndroid向けの無料（GPL-3.0）の動画超解像・フレーム補間ツールで、オフラインで処理できます。導入手順、必要スペック、広告、代替ツールを解説します。",
    "twitterDescription": "ALH Proレビュー：WindowsとAndroidで動画の超解像とフレーム補間を無料で、自分の端末上で実行できます。",
    "audience": "WindowsのPCやAndroidスマートフォンで、無料のツールを使って動画や画像を拡大したり、クリップのフレームレートを上げたりしたい人。ハードウェア、価格、広告、プライバシーについて開発元が何を示しているかを知りたい人。",
    "readTime": "8分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "alh pro レビュー",
      "alh pro ダウンロード",
      "alh pro 動画 アップスケール",
      "ai フレーム補間 windows",
      "無料 ローカルai 動画 高画質化",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**ALH Proは、自分のWindows PCやAndroidスマートフォンで動画の超解像とフレーム補間が無料ででき、開発元によると処理はオフラインで動作します。** リポジトリはGPL-3.0で公開されており、開発元はこの無料版にアカウント、会員登録、有料機能を設けていないとしています。最新版はWindows 1.5.3（2026年12月30日）とAndroid 1.2.5（2027年1月1日）です。Windows版には広告カードが表示され、公式サイトは中国語です。",
    "quickAnswerTop": {
      "ja": {
        "question": "動画をアップロードせずに超解像するなら、ALH Proは試す価値がありますか？",
        "answer": "はい。自分のWindows PCやAndroidスマートフォンで無料の超解像とフレーム補間をしたい人には試す価値があります。開発元によると処理はオフラインで動作し、有料でしか使えない機能はありません。サイトと説明の多くは中国語です。",
        "bullets": [
          "開発元によると、モデル同梱の無料パッケージがWindowsとAndroid向けに提供され、Windows版は背景除去と音声処理にも対応します。",
          "ハードウェアを確認しましょう。Windows版では8GBのRAMと、ビデオメモリ6GB以上のNVIDIAまたはAMDの専用GPUが推奨されています。内蔵GPUでも動きますが遅くなります。",
          "Windows版には広告カードがあり、Android版ではまとめて処理した後にときどき支援の案内が表示されます。",
          "開発元の表記は「AlL.H」のみで会社名や国はなく、Windows版インストーラーには商用のコード署名証明書がありません。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "ALH Proを入手する",
        "anchor": "get-it"
      },
      {
        "label": "ひと目でわかる概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "ALH Proとは",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "ALH Proの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェアと対応プラットフォーム",
        "anchor": "hardware"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "価格とライセンス",
        "anchor": "pricing"
      },
      {
        "label": "プライバシーと未解決の点",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ALH ProはWindowsとAndroid向けの無料ツールで、開発元によると、自分の端末でAIモデルを使い、動画や画像を拡大してフレームを補間します。"
          },
          {
            "type": "plain-terms",
            "text": "動画または画像を追加し、モデルと拡大率、動画ではさらに目標フレームレートを選んで実行します。開発元によると素材は端末の外に出ず、Windows版は背景除去と音声処理にも対応します。"
          }
        ],
        "items": [
          "価格：開発元によると無料で、FAQには会員制、アプリ内課金、有料の機能制限はないと書かれています。有料版のALH Pro MaxがSteamで予告されていますが価格は示されておらず、Windows版アプリには広告カードが表示されます。",
          "ライセンス：2つのGitHubリポジトリはGPL-3.0で、ライセンスファイルと「AlL.H」の著作権表示があります。開発元によると、同梱のエンジンとモデルはそれぞれ別のライセンスです。",
          "開発元によるエンジン：拡大にReal-ESRGAN、Real-CUGAN、waifu2x、フレーム補間にRIFE、背景除去にBiRefNet、ISNet、U²-Net、音声分離にDemucs、エンコードにFFmpegを使います。",
          "開発元によるハードウェア：x64のWindows 10または11、RAM 8 GB以上、ビデオメモリ6 GB以上の専用GPUを推奨。Android 7.0以降。iOS、macOS、Linux版はありません。",
          "バージョンと更新：GitHub上のWindows 1.5.3（2026年12月30日）とAndroid 1.2.5（2027年1月1日）。Windows版リポジトリは2026年8月30日、Android版は2026年12月20日に作成されました。",
          "開発元：サイトとリポジトリに記されているのは「AlL.H」（GitHubアカウントAlLHHH）のみで、会社、住所、国、準拠法は示されていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開資料に基づくレビューです。PromptQuorumはALH Proを実際に試していません。機能、速度、プライバシーの挙動は開発元の説明です。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ALH Proを入手する",
        "content": [
          "**開発元によると、ALH ProはWindowsとAndroid向けの無料ダウンロードで、インストーラーはGitHubで配布されています。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト（中国語）",
            "リンク": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[ALH Proのダウンロード](https://alhpro.cn/download.html)"
          },
          {
            "項目": "Windowsインストーラー（GitHub）",
            "リンク": "[ALH Proのリリース](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "項目": "Android APK（GitHub）",
            "リンク": "[ALH Pro Mobileのリリース](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "項目": "ソースコード（Windows）",
            "リンク": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "項目": "ソースコード（Android）",
            "リンク": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "項目": "ALH Pro Max（予告）",
            "リンク": "[SteamのALH Pro Max](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "開発元によると、Windows版インストーラーは約1.8GiBで無料のエンジンとモデルをすべて含み、商用のコード署名証明書がないため「不明な発行元」と表示されることがあります。ダウンロードページはgh-proxy.comとghproxy.netのミラーを案内し、READMEには作者のBaidu Netdisk版も記載されています。2027年1月1日時点でダウンロードページの表示はWindows 1.5.2とAndroid 1.2.1のままで、新しいファイルはGitHubにあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "ひと目でわかる概要",
        "columns": [
          "項目",
          "ALH Pro"
        ],
        "rows": [
          {
            "項目": "Windows版バージョン",
            "ALH Pro": "1.5.3（GitHubリリース、2026年12月30日）"
          },
          {
            "項目": "Android版バージョン",
            "ALH Pro": "1.2.5（GitHubリリース、2027年1月1日）"
          },
          {
            "項目": "リポジトリ作成日",
            "ALH Pro": "2026年8月30日（Windows）、12月20日（Android）"
          },
          {
            "項目": "ライセンス",
            "ALH Pro": "GPL-3.0（GitHubリポジトリ）"
          },
          {
            "項目": "対応OS",
            "ALH Pro": "Windows 10 / 11 x64、Android 7.0以降"
          },
          {
            "項目": "動作場所（開発元）",
            "ALH Pro": "自分の端末上（開発元の説明）"
          },
          {
            "項目": "オフライン動作（開発元）",
            "ALH Pro": "処理は可能（開発元の説明）"
          },
          {
            "項目": "アカウント（開発元）",
            "ALH Pro": "不要（開発元の説明）"
          },
          {
            "項目": "価格（開発元）",
            "ALH Pro": "無料（開発元の説明）"
          },
          {
            "項目": "広告（開発元）",
            "ALH Pro": "Windows版に広告カード、Android版に支援の案内"
          },
          {
            "項目": "有料版",
            "ALH Pro": "ALH Pro Max（Steamで予告）"
          },
          {
            "項目": "RAM、Windows（開発元）",
            "ALH Pro": "8 GB以上、4K・長尺は16 GB以上"
          },
          {
            "項目": "GPU、Windows（開発元）",
            "ALH Pro": "専用GPU、VRAM 6 GB以上を推奨"
          },
          {
            "項目": "Windows版の機能（開発元）",
            "ALH Pro": "動画・画像の超解像、補間、モーションブラー、切り抜き、音声"
          },
          {
            "項目": "Android版の機能（開発元）",
            "ALH Pro": "画像・動画の超解像、補間、モーションブラー"
          },
          {
            "項目": "サイトの言語（確認）",
            "ALH Pro": "中国語"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "ALH Proとは",
        "content": [
          "**ALH Proは、AIモデルで画像や動画を拡大し、動画のフレームレートを上げ、Windows版では背景除去と音声処理も行うツールです。** 公式サイトは、WindowsとAndroid向けの動画フレーム補間、動画の高解像度化、画像拡大のための無料のオープンソースツールとして紹介しています。リポジトリのREADMEには、Real-ESRGANとReal-CUGANによる拡大、Real-RIFEによるフレーム補間、そして「一拍二」「一拍三」で作画されたアニメ向けの重複フレーム除去オプションが挙げられています。",
          "動画では、2倍・3倍・4倍の超解像（Windows版は1倍の修復モードも）、より高いまたは指定したフレームレートへの補間、モーションブラー（Windows 1.5.3で追加、Android版にも搭載）、H.264またはH.265出力が挙げられています。音声ではWindows版にノイズ除去、Demucsによるボーカルと伴奏の分離、低いサンプリングレートの補完、音量の正規化があります。背景除去には人物、商品、アニメ、高速処理向けのモデルがあります。",
          "Android版は別のリポジトリで公開され、モデルをAPKに同梱して画像と動画の超解像、フレーム補間、モーションブラーを行います。1.2.5ではまとめて処理する際、終わった項目から順に保存します。開発元のFAQによると、背景除去と音声処理はWindows版のみで、iOS、macOS、Linux版はありません。",
          "開発元は「AlL.H」と記されており、コードは2023年11月に作成されたGitHubアカウントAlLHHHにあります。サイトとリポジトリには会社、住所、国は示されていません。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "ALH Proの導入手順",
        "content": [
          "**導入はインストーラーかAPKを1つ入れるだけです。開発元によると無料のエンジンとモデルは同梱されており、モデルを別途ダウンロードする必要はありません。**"
        ],
        "numberedItems": [
          "GitHub（[Windows版](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3)、[Android版](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)）またはダウンロードページから、インストーラーかAPKを入手します。",
          "ファイルのSHA-256をリリースノートの値と照合し、一致しなければインストールしないでください。",
          "Windows：タスクトレイのアイコンも含めてALH Proを終了し、インストーラーを実行します。管理者権限なしでユーザーフォルダに入ります。「不明な発行元」の表示を許可する前にハッシュ値を確認してください。",
          "Android 7.0以降：APKを開き、システムの案内に従って利用規約に同意します。旧公式版はアンインストールせず上書きします。",
          "まず数秒の映像で試し、輪郭、字幕、速い動きを確認してから全体を処理します。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "ハードウェアと対応プラットフォーム",
        "content": [
          "**開発元は、x64のWindows 10と11、およびAndroid 7.0以降を挙げ、Windows版には専用グラフィックスカードを推奨しています。** ホームページでは、4コアのx64プロセッサ（6コア以上を推奨）、RAM 8 GB以上（4Kや長尺動画では16 GB以上）、ビデオメモリ6 GB以上の専用NVIDIAまたはAMDカードを求めており、内蔵グラフィックスや専用カードなしのマシンでも遅いながら動作すると説明しています。"
        ],
        "items": [
          "開発元のFAQによるGPU対応：RTX 30・40シリーズとGTX 16シリーズは「安定」、RTX 50、RTX 20、GTX 10、最近のAMDカード、Intel Arcは「使えるが代替経路になる可能性あり」、古いGTXやAMDカードは「不明」、内蔵グラフィックスは「低速」とされています。",
          "動画の書き出し（開発元の説明）：標準ではCPUによるソフトウェアエンコードを行いません。使えるハードウェアエンコーダー（NVENC、AMF、QSV）がないと処理を止め、ドライバーの更新を求めます。速度の遅いCPU書き出しの設定もあり、初期状態はオフです。",
          "速度：FAQには開発元がRTX 4060 Laptop GPUで測定した時間が掲載され、実際の速度はGPU、モデル、素材で変わると説明されています。",
          "ディスク容量：FAQは、長い動画では数十GBの一時領域が必要になることがあると警告しています。1.5.0のリリースノートによると、対応する処理ではメモリ上でデコード、処理、エンコードを行い、中間フレームのファイルを減らします。",
          "Android：開発元によると7.0以降のスマートフォンとタブレットに対応し、ARM64、ARMv7、x86_64を1つのAPKでカバー、モデル同梱で、一部のARM64端末ではNPUを利用できます。記載のRAMとGPUの数値はWindows版向けです。",
          "Windows：FAQと1.5.3のリリースノートによると、Windows 10 バージョン2004（ビルド19041）以降またはWindows 11のx64です。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "アニメ映像：FAQの案内どおり、重複フレーム除去とシーン検出をオンにして2〜4倍で補間します。",
          "ぼやけた小さい写真：Android版で画像超解像の2倍から始め、素材に合わせてアニメ用か実写用のモデルを選びます。",
          "商品や人物の切り抜き（Windows）：ISNetの細かい輪郭向けモデルで背景を除去し、透過PNGで書き出します。",
          "古い音声録音（Windows）：8〜32kHzの素材にはサンプリングレートの補完を使います。44.1kHzの音楽には、FAQは音質強化を案内しています。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "モデルの選び間違い：FAQはアニメやイラストにReal-CUGAN、写真や実写にReal-ESRGANを勧めています。",
          "倍率が高すぎる：4倍の超解像や8倍の補間は処理時間が大きく増えます。1倍の修復か2倍から始めましょう。",
          "空き容量の不足：長い動画では一時ファイルが数十GB必要になることがあります。一時フォルダを大きいドライブに指定してください。",
          "音が出ない：「ミュート」にチェックが入っていたか、元の素材に音がありません。",
          "更新前のアンインストール：上書きインストールしてください。Androidではアンインストールすると設定とタスクが消えます。"
        ],
        "note": "出典：[ALH ProのFAQ](https://alhpro.cn/faq.html)（中国語）。"
      },
      "pricing": {
        "id": "pricing",
        "title": "価格とライセンス",
        "content": [
          "**開発元によると、ALH Proは無料です。FAQには、無料版は完全に無料のオープンソース（GPL-3.0）で、登録やログインは不要、会員制、アプリ内課金、有料で機能を制限する仕組みはないと書かれています。** 2つのGitHubリポジトリにはGPL-3.0のライセンスファイルがあり、Windows版リポジトリには「AlL.H」の著作権表示も加わります。",
          "Windows版アプリには広告カードが表示されます。開発元のプライバシーページによると、広告の文面と画像は公開リポジトリとミラーから取得され、パーソナライズや広告主への送信はなく、カードは「✕」で閉じられます。今回の実行で広告を隠す設定はアプリを再起動するまでしか続かず、恒久的なスイッチはありません。Android版では、1.2.0のリリースノートによると、処理の成功が3回たまるごとに結果画面を閉じたときに支援の案内が表示されることがあり、一時停止の選択肢があります。",
          "別の有料版「ALH Pro Max」がSteamで告知されています。ページには「近日登場」とあり、画像・動画・音声のツールが紹介され、価格は示されていません。このレビューはMax版を扱いません。",
          "パッケージの一部は別のライセンスです。開発元によると、同梱のエンジンとモデルはそれぞれ独自のライセンス（MIT、BSD-3-Clause、Apache-2.0、GPLv3など）で、GPLでビルドしたバイナリ用にFFmpegのソースコードが提供されています。Androidリポジトリの商標に関する注記は、「ALH Pro」の名称とアイコンを公式ビルド用に留保し、フォークには名称の変更を求めています。GPL-3.0には再配布の条件があります。ご自身でその条件とモデルのライセンスを確認してください。これは法的助言ではありません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと未解決の点",
        "content": [
          "**開発元によると、画像、動画、音声は自分の端末で処理されアップロードされず、アカウントも利用統計もありません。** プライバシーページには、Windows版アプリはファイルやパスを送信せず、第三者の分析SDKを使わず、読み取り専用のネットワーク要求は3種類だけだと書かれています。検討すべき点は次のとおりです。"
        ],
        "items": [
          "開発元によるWindows版の3つの要求：GitHubでの更新確認（代替として公開ミラー）、広告の文面と画像、約10分ごとに取得される画面上のヒント文。いずれも公開リポジトリ、CDN、ミラーから取得されます。要求にはプログラム識別子とバージョンだけが含まれ、技術的には接続先がIPアドレスを確認できます。失敗した要求は無視され、処理は続きます。",
          "開発元によるAndroid版：モデルはアプリに同梱され、処理にインターネットは不要でファイルはアップロードされません。自動確認がオンの場合、アプリは起動時とフォアグラウンドで2時間ごとにGitHubへ新バージョンを問い合わせ、更新通知を止めるオプションで確認を無効にできます。",
          "開発元によるログと診断：ログは端末内に残ります。Androidでは共有を選んだログから、システムの共有シートを開く前にファイル名、パス、リンク、アカウントが取り除かれます。Windowsの診断パッケージは、エクスポートしたときだけローカルに保存されます。",
          "運営者：プライバシーページ、ライセンスページ、リポジトリには会社、住所、国、準拠法の記載がなく、公式チャットグループが案内されているだけで、法人やデータ保護の窓口は示されていません。プライバシーページはWindows版1.4.4以降を対象にしています。",
          "開発元のサイトは、プライバシーページによると第三者のスクリプトや解析を読み込まず、Cookieも設定しません。トップ、ダウンロード、更新履歴の各ページはリリース情報をapi.github.comに問い合わせ、ホスティング事業者が通常のアクセスログを保持する場合があります。",
          "権利と品質：処理する動画や音声の権利を持つこと、録音に他人の声や映像が含まれる場合はその同意を得ることは、利用者の責任です。これは法的助言ではありません。拡大・補間されたフレームには元になかったピクセルが含まれ、開発元のFAQには、モデルの選択を誤ったときのゼリー状の歪みやぼやけが挙げられています。結果を確認してから利用してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Proと代替ツールの比較",
        "content": [
          "Upscaylはディレクトリにある無料のデスクトップ用画像アップスケーラー、Real-ESRGANはALH Proが挙げるモデルファミリーの1つ、chaiNNerは画像処理の手順をつなぐツールです。"
        ],
        "columns": [
          "アプリ",
          "対応環境",
          "価格モデルとライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "ALH Pro",
            "対応環境": "Windows、Android",
            "価格モデルとライセンス": "無料、GPL-3.0",
            "主な違い": "動画・画像・音声、中国語サイト"
          },
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格モデルとライセンス": "無料、AGPL-3.0",
            "主な違い": "画像のみ、Vulkan GPUが必要"
          },
          {
            "アプリ": "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "対応環境": "Windows、Mac、Linux",
            "価格モデルとライセンス": "無料、BSD-3-Clause",
            "主な違い": "コマンドライン画像拡大"
          },
          {
            "アプリ": "[chaiNNer](/ja/power-local-llm/chainner-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格モデルとライセンス": "無料、GPL-3.0",
            "主な違い": "画像処理のノードエディタ"
          }
        ],
        "note": "第三者の機能や価格は変わります。決める前に各プロジェクトを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ALH Proは誰が作っていますか？",
            "a": "サイトとGitHubリポジトリは著作権者として「AlL.H」とだけ記しており、コードは2023年11月に作成されたGitHubアカウントAlLHHHにあります。会社、住所、国は示されておらず、開発元は連絡先として公式チャットグループを挙げています。"
          },
          {
            "q": "ALH Proはローカルで動作しますか？",
            "a": "開発元によると、はい。ホームページは処理が端末上で行われオフラインでも動作すると説明し、プライバシーページはファイルがアップロードされないと説明しています。ただしWindows版アプリは更新情報、広告、ヒント文をオンラインで取得し、Android版アプリはGitHubで更新を確認します。"
          },
          {
            "q": "ALH Proは無料ですか？",
            "a": "開発元によると、無料版は無料のオープンソース（GPL-3.0）で、会員制やアプリ内課金はありません。Windows版アプリには広告カードが表示されます。有料版のALH Pro MaxがSteamで価格なしで予告されています。Android版では処理の後に支援の案内が表示されることがあります。"
          },
          {
            "q": "高性能なグラフィックスカードは必要ですか？",
            "a": "開発元はWindows版に、ビデオメモリ6GB以上のNVIDIAまたはAMDの専用GPUを推奨し、内蔵GPUでも遅いながら動くとしています。標準では動画の書き出しにハードウェアエンコーダーが必要です。記載のGPUの数値はWindows版向けです。"
          },
          {
            "q": "ALH Proは今も更新されていますか？",
            "a": "GitHubによると、はい。Windows 1.5.3は2026年12月30日、Android 1.2.5は2027年1月1日に公開されました。プロジェクトは新しく、リポジトリは2026年8月30日と12月20日に作成されています。"
          },
          {
            "q": "ファイルはどこかに送信されますか？",
            "a": "開発元は送信しないとしています。ファイル、ファイル名、パス、フレームは端末内に残り、ネットワーク要求は更新確認、広告の文面と画像、ヒント文だけで、ファイルや端末のデータは含まれません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "WindowsのPCやAndroidスマートフォンで動画や画像を拡大したりフレームを補間したりしたく、中国語のドキュメントを扱えるなら、ALH Proは試してみる価値のある無料の選択肢に見えます。開発元の説明では、ファイルは端末上で処理されます。",
          "次の点は考慮してください。新しいプロジェクト（リポジトリは2026年8月と12月）、会社や国の記載がない開発元、Windows版の広告カードとAndroid版の支援の案内、商用コード署名証明書のないWindows版インストーラー、そして超解像や補間をした映像にはAIが生成した細部が含まれることです。頼る前に元の素材と見比べてください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[ALH Proの公式サイト](https://alhpro.cn) — 機能、対応環境、システム要件（中国語）。",
          "[ALH Proのダウンロードページ](https://alhpro.cn/download.html) — インストーラー、ミラー、署名、ソースコードに関する注記（中国語）。",
          "[ALH Proのプライバシーページ](https://alhpro.cn/privacy.html) — ローカル処理、ネットワーク要求、広告（中国語）。",
          "[ALH ProのFAQ](https://alhpro.cn/faq.html) — GPU対応表、価格と広告に関する回答（中国語）。",
          "[ALH Proのライセンスページ](https://alhpro.cn/licenses.html) — GPL-3.0と第三者コンポーネントのライセンス（中国語）。",
          "[ALH Pro Maxのページ](https://alhpro.cn/pro.html) — 予告されている有料版（中国語）。",
          "[GitHubのALH Pro](https://github.com/AlLHHH/ALH-Pro) — README、GPL-3.0ライセンスファイル、著作権表示。",
          "[ALH Pro 1.5.3のリリース](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — 2026年12月30日のWindows版リリース。",
          "[GitHubのALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile) — AndroidのREADME、ライセンス、商標に関する注記。",
          "[ALH Pro Mobile 1.2.5のリリース](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — 2027年1月1日のAndroid版リリース。",
          "[SteamのALH Pro Max](https://store.steampowered.com/app/5654960) — 予告されている有料版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Upscaylレビュー](/ja/power-local-llm/upscayl-review) — ローカルAI用の無料デスクトップ画像アップスケーラー。",
          "[Real-ESRGANレビュー](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review) — ALH Proが挙げるアップスケーラーのファミリーの1つ。",
          "[chaiNNerレビュー](/ja/power-local-llm/chainner-review) — ローカルAIの拡大処理をつなぐノードエディタ。",
          "[画像・動画向けローカルLLMの比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像と動画のツールを並べて比較。",
          "[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    },
    "originalSource": "https://alhpro.cn"
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-zh.webp",
    "title": "ALH Pro 评测：免费离线视频超分，电脑手机都能用",
    "seoTitle": "ALH Pro 评测：免费离线视频超分，电脑手机都能用",
    "intro": "ALH Pro 是面向 Windows 和 Android 的免费（GPL-3.0）工具，据开发者称，它用设备本地的 AI 模型放大视频和图片并提高帧率。Windows 版另有抠图和音频处理。下文介绍下载、安装步骤、硬件要求、使用示例、常见错误、价格与广告、隐私和替代工具。",
    "metaDescription": "ALH Pro 评测：支持 Windows 和 Android 的免费（GPL-3.0）视频超分与补帧工具，可离线处理。本文介绍安装步骤、硬件要求、广告情况、常见错误和替代工具。",
    "twitterDescription": "ALH Pro 评测：在 Windows 和 Android 上免费做视频超分和补帧，素材在自己的设备上处理。",
    "audience": "想在 Windows 电脑或 Android 手机上用免费工具放大视频和图片、提高片段帧率，并想了解开发者对硬件、价格、广告和隐私有何说明的用户。",
    "readTime": "阅读约8分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "alh pro 评测",
      "alh pro 下载",
      "alh pro 视频超分",
      "ai 视频补帧 windows",
      "免费 本地 ai 视频放大",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**ALH Pro 可以在你自己的 Windows 电脑或 Android 手机上免费做视频超分和补帧，据开发者称处理过程可离线完成。** 代码仓库采用 GPL-3.0 许可，开发者称免费版没有账号、会员或付费功能。最新版本为 Windows 1.5.3（2026年12月30日）和 Android 1.2.5（2027年1月1日）。Windows 版会显示广告卡片，官网为中文。",
    "quickAnswerTop": {
      "zh": {
        "question": "想不上传视频就做超分，ALH Pro 值得试吗？",
        "answer": "值得试。如果你想在自己的 Windows 电脑或 Android 手机上免费做超分和补帧，它很合适：据开发者称处理可离线完成，没有任何功能需要付费。官网和多数文档为中文。",
        "bullets": [
          "据开发者称，Windows 和 Android 版都是自带模型的免费安装包；Windows 版还支持抠图和音频处理。",
          "先看硬件：Windows 版建议 8 GB 内存，以及显存 6 GB 以上的 NVIDIA 或 AMD 独立显卡；核显也能运行，只是较慢。",
          "Windows 版有广告卡片，Android 版在批量处理后偶尔会出现赞助邀请。",
          "开发者仅署名“AlL.H”，未注明公司或国家，Windows 安装包没有商业代码签名证书。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 ALH Pro",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "它是什么",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "如何安装 ALH Pro",
        "anchor": "setup"
      },
      {
        "label": "硬件与平台",
        "anchor": "hardware"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "价格与许可证",
        "anchor": "pricing"
      },
      {
        "label": "隐私与未决问题",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ALH Pro 是一款适用于 Windows 和 Android 的免费工具，据开发者称，它在你自己的设备上用 AI 模型放大视频和图片并生成中间帧。"
          },
          {
            "type": "plain-terms",
            "text": "添加视频或图片，选择模型、放大倍数，视频还可设定目标帧率，然后开始处理；据开发者称，素材留在你的设备上，Windows 版还支持抠图和音频处理。"
          }
        ],
        "items": [
          "价格：据开发者称免费，其常见问题写明没有会员、没有应用内购买、也没有付费墙后的功能；另有付费版 ALH Pro Max 在 Steam 预告，未给出价格；Windows 应用会显示广告卡。",
          "许可证：两个 GitHub 仓库均为 GPL-3.0，仓库内有许可证文件和“AlL.H”的版权声明；据开发者称，内置的引擎和模型各有自己的许可证。",
          "引擎（据开发者）：Real-ESRGAN、Real-CUGAN 和 waifu2x 用于放大，RIFE 用于补帧，BiRefNet、ISNet 和 U²-Net 用于抠图，Demucs 用于音频分离，另用 FFmpeg 编码。",
          "硬件（据开发者）：x64 的 Windows 10 或 11，内存 8 GB 或以上，推荐显存 6 GB 或以上的独立显卡；Android 7.0 或更高；没有 iOS、macOS 或 Linux 版本。",
          "版本与更新：GitHub 上的 Windows 1.5.3（2026年12月30日）和 Android 1.2.5（2027年1月1日）；Windows 仓库创建于2026年8月30日，Android 仓库创建于2026年12月20日。",
          "开发者：网站和仓库只写“AlL.H”（GitHub 账号 AlLHHH），未给出公司、地址、国家或适用法律。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据公开资料撰写，PromptQuorum 未实际测试 ALH Pro。功能、速度和隐私行为均为开发者说明。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 ALH Pro",
        "content": [
          "**据开发者称，ALH Pro 可免费下载，支持 Windows 和 Android，安装包托管在 GitHub。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网（中文）",
            "链接": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "项目": "下载页面",
            "链接": "[ALH Pro 下载](https://alhpro.cn/download.html)"
          },
          {
            "项目": "Windows 安装包（GitHub）",
            "链接": "[ALH Pro 发布页](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "项目": "Android APK（GitHub）",
            "链接": "[ALH Pro Mobile 发布页](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "项目": "源代码（Windows）",
            "链接": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "项目": "源代码（Android）",
            "链接": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "项目": "ALH Pro Max（预告）",
            "链接": "[Steam 上的 ALH Pro Max](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "据开发者称，Windows 安装包约 1.8 GiB，包含全部免费引擎和模型；由于没有商业代码签名证书，Windows 可能提示“未知发布者”。下载页提供 gh-proxy.com 和 ghproxy.net 备用链接，README 还列出作者的百度网盘。2027年1月1日时下载页仍显示 Windows 1.5.2 和 Android 1.2.1，更新的文件在 GitHub 上。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "ALH Pro"
        ],
        "rows": [
          {
            "属性": "Windows 版本",
            "ALH Pro": "1.5.3（GitHub 发布，2026年12月30日）"
          },
          {
            "属性": "Android 版本",
            "ALH Pro": "1.2.5（GitHub 发布，2027年1月1日）"
          },
          {
            "属性": "仓库创建日期",
            "ALH Pro": "2026 年 8 月 30 日（Windows）、12 月 20 日（Android）"
          },
          {
            "属性": "许可证",
            "ALH Pro": "GPL-3.0（GitHub 仓库）"
          },
          {
            "属性": "操作系统",
            "ALH Pro": "Windows 10 / 11 x64；Android 7.0+"
          },
          {
            "属性": "运行位置（开发者）",
            "ALH Pro": "你自己的设备上，据开发者称"
          },
          {
            "属性": "离线使用（开发者）",
            "ALH Pro": "处理可离线，据开发者称"
          },
          {
            "属性": "账号（开发者）",
            "ALH Pro": "无需账号，据开发者称"
          },
          {
            "属性": "价格（开发者）",
            "ALH Pro": "免费，据开发者称"
          },
          {
            "属性": "广告（开发者）",
            "ALH Pro": "Windows 版有广告卡片，Android 版有赞助邀请"
          },
          {
            "属性": "付费版",
            "ALH Pro": "ALH Pro Max，Steam 预告"
          },
          {
            "属性": "Windows 内存（开发者）",
            "ALH Pro": "8 GB 以上；4K 或长视频 16 GB 以上"
          },
          {
            "属性": "Windows 显卡（开发者）",
            "ALH Pro": "独立显卡，推荐显存 6 GB 以上"
          },
          {
            "属性": "Windows 功能（开发者）",
            "ALH Pro": "视频与图片超分、补帧、运动模糊、抠图、音频"
          },
          {
            "属性": "Android 功能（开发者）",
            "ALH Pro": "图片与视频超分、补帧、运动模糊"
          },
          {
            "属性": "网站语言（观察）",
            "ALH Pro": "中文"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "ALH Pro 是什么",
        "content": [
          "**ALH Pro 用 AI 模型放大图片和视频、提高视频帧率，Windows 版还能抠图和处理音频。** 官网称其为适用于 Windows 和 Android 的免费开源视频补帧、视频超分和图片放大工具。仓库 README 列出了用 Real-ESRGAN 和 Real-CUGAN 放大、用 Real-RIFE 补帧，以及面向“一拍二”“一拍三”动画的去除重复帧选项。",
          "视频方面，开发者列出 2x、3x、4x 超分（Windows 版另有 1x 修复模式）、补帧到更高或指定帧率、运动模糊（Windows 1.5.3 新增，Android 版也有）以及 H.264 或 H.265 输出。音频方面，Windows 版提供降噪、基于 Demucs 的人声与伴奏分离、低采样率升频和响度归一。抠图有人像、商品、动漫和快速处理模型。",
          "Android 版在单独的仓库发布，APK 内置模型，支持图片和视频超分、补帧和运动模糊；1.2.5 版批量处理时完成一项就保存一项。开发者的常见问题称抠图和音频处理仅限 Windows 版，没有 iOS、macOS 或 Linux 版。",
          "开发者署名为“AlL.H”，代码位于 2023 年 11 月创建的 GitHub 账号 AlLHHH 下。网站和仓库未给出公司、地址或国家。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 ALH Pro",
        "content": [
          "**安装只需一个安装包或 APK；据开发者称免费引擎和模型已内置，无需另外下载模型。**"
        ],
        "numberedItems": [
          "从 GitHub（[Windows 版](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3)、[Android 版](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)）或下载页获取安装包或 APK。",
          "将文件的 SHA-256 与发布说明中的值比对，不一致请勿安装。",
          "Windows：退出正在运行的 ALH Pro（包括托盘图标），运行安装包。默认装到当前用户目录，无需管理员权限；确认“未知发布者”提示前先核对校验值。",
          "Android 7.0 及以上：打开 APK，按系统提示安装并同意用户协议。旧版官方应用直接覆盖安装，不要先卸载。",
          "先处理几秒钟的片段，检查边缘、字幕和快速运动，再处理整个文件。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件与平台",
        "content": [
          "**开发者列出 x64 的 Windows 10 和 11 以及 Android 7.0 或更高版本，并为 Windows 版推荐独立显卡。** 其首页要求四核 x64 处理器（推荐六核或以上）、8 GB 或以上内存（4K 或长视频建议 16 GB 以上）和显存 6 GB 或以上的 NVIDIA 或 AMD 独立显卡，并称集成显卡或没有独显的机器同样可以运行，只是更慢。"
        ],
        "items": [
          "GPU 支持（据开发者的常见问题）：RTX 30 和 40 系列、GTX 16 系列标为稳定；RTX 50、RTX 20、GTX 10、较新的 AMD 显卡和 Intel Arc 标为可用但可能走备用路线；更老的 GTX 和 AMD 显卡标为存疑；集成显卡标为慢。",
          "视频导出（开发者说明）：默认不使用 CPU 软件编码；没有可用的硬件编码器（NVENC、AMF 或 QSV）时软件会停止并提示更新驱动。设置中有较慢的 CPU 导出选项，默认关闭。",
          "速度：常见问题页公布了开发者在 RTX 4060 Laptop GPU 上实测的耗时，并说明实际速度随显卡、模型和素材而变化。",
          "磁盘空间：常见问题提醒长视频可能需要几十 GB 的临时空间；1.5.0 更新说明称，受支持的任务现在直接在内存中解码、处理和编码，以减少中间帧文件。",
          "Android：据开发者称，支持 Android 7.0 及以上手机和平板，一个 APK 覆盖 ARM64、ARMv7 和 x86_64，内置模型，部分 ARM64 设备可用 NPU 加速。文中的内存和显卡数值针对 Windows 版。",
          "Windows：据常见问题页和 1.5.3 发布说明，需要 Windows 10 2004（内部版本 19041）及以上或 Windows 11，x64。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "动漫片段：按常见问题页的建议，开启去除重复帧和转场识别，再做 2x 到 4x 补帧。",
          "模糊或小尺寸照片：在 Android 版从图片 2x 超分开始，按素材选择动漫或实拍模型。",
          "商品或人像抠图（Windows）：用 ISNet 精细边缘模型去背景，导出透明 PNG。",
          "老旧语音录音（Windows）：8 到 32 kHz 的素材使用升采样率；44.1 kHz 的音乐，常见问题页建议改用“增强”。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "选错模型：常见问题页建议动漫和插画用 Real-CUGAN，照片和实拍用 Real-ESRGAN。",
          "倍率过高：4x 超分或 8x 补帧会让处理时间成倍增加；先从 1x 修复或 2x 开始。",
          "磁盘空间不足：长视频可能需要几十 GB 临时文件，请把临时目录指向空间大的磁盘。",
          "输出没有声音：勾选了“静音”，或源视频本身没有声音。",
          "更新前先卸载：应直接覆盖安装，Android 上卸载会清除设置和任务。"
        ],
        "note": "来源：[ALH Pro 常见问题](https://alhpro.cn/faq.html)（中文）。"
      },
      "pricing": {
        "id": "pricing",
        "title": "价格与许可证",
        "content": [
          "**据开发者称，ALH Pro 免费；其常见问题写明免费版完全免费并开源（GPL-3.0），无需注册或登录，没有会员、应用内购买，也没有锁在付费墙后的功能。** 两个 GitHub 仓库都有 GPL-3.0 许可证文件，Windows 仓库另有“AlL.H”的版权声明。",
          "Windows 应用会显示广告卡。据开发者的隐私页面，广告文案和图片取自公开仓库和镜像，不做个性化，也不向广告方回传数据，广告卡可用“✕”关闭，本次运行不显示广告的设置只在应用重启前有效，没有永久开关。Android 版的 1.2.0 发布说明称，每成功处理三批任务后，关闭结果页时可能出现赞助邀请，可选择暂停。",
          "另有一个付费版本 ALH Pro Max 在 Steam 预告。页面写明“即将推出”，介绍图像、视频和音频工具，未标价格。本评测不涉及 Max 版。",
          "软件包的部分内容适用其他许可证：据开发者称，内置的引擎和模型各有自己的许可证（MIT、BSD-3-Clause、Apache-2.0、GPLv3 等），并为按 GPL 构建的二进制提供 FFmpeg 源码。Android 仓库的商标说明保留“ALH Pro”名称及其图标仅用于官方构建，并要求分支版本更名。GPL-3.0 对再分发有自己的条件，请自行核对这些条件和各模型的许可证；这不是法律意见。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与未决问题",
        "content": [
          "**据开发者称，图片、视频和音频在你自己的设备上处理，不会上传，没有账号，也不做使用统计。** 隐私说明称 Windows 版不发送文件或路径，不使用第三方统计 SDK，只进行三类只读的网络请求。需要权衡的点："
        ],
        "items": [
          "Windows 版的三类请求（据开发者）：向 GitHub 检查更新（备用为公开镜像）、广告文案和图片，以及约每十分钟拉取一次的界面提示文案，均来自公开仓库、CDN 和镜像；请求只带程序标识和版本号，这些主机在技术上能看到 IP 地址。请求失败会被忽略，处理照常进行。",
          "Android 版（据开发者）：模型随应用提供，处理无需联网，文件不会上传；开启自动检查后，应用在启动时以及前台使用期间每两小时向 GitHub 查询新版本，关闭更新提醒的选项可停止检查。",
          "日志与诊断（据开发者）：日志保存在设备上；在 Android 上，你选择分享的日志会在打开系统分享面板前过滤文件名、路径、链接和账号；在 Windows 上，诊断包只有在你主动导出时才会保存到本机。",
          "责任主体：隐私说明、许可页面和仓库均未注明公司、地址、国家或适用法律，只给出官方交流群，其中没有列明法律实体或数据保护联系人。隐私说明适用于 Windows 1.4.4 及之后版本。",
          "据隐私说明，开发者官网不加载第三方脚本或统计代码，不设置 Cookie；首页、下载页和更新日志页会向 api.github.com 查询版本信息，主机服务商可能保留常规访问日志。",
          "权利与质量：你仍需自行确保拥有所处理视频和音频的权利，并在录音包含他人声音或影像时取得对方同意；这不是法律意见。放大和补帧得到的画面含有原片中不存在的像素，开发者的常见问题也提到模型选错时会出现果冻般的扭曲和模糊；请在依赖结果之前先检查。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Pro 与替代方案对比",
        "content": [
          "Upscayl 是目录中的免费桌面图像放大工具，Real-ESRGAN 是 ALH Pro 列出的模型系列之一，chaiNNer 用于串联图像处理步骤。"
        ],
        "columns": [
          "应用",
          "平台",
          "价格模式与许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "ALH Pro",
            "平台": "Windows、Android",
            "价格模式与许可证": "免费，GPL-3.0",
            "主要区别": "视频、图片、音频；中文网站"
          },
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Windows、Mac、Linux",
            "价格模式与许可证": "免费，AGPL-3.0",
            "主要区别": "仅图片；需要 Vulkan GPU"
          },
          {
            "应用": "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "平台": "Windows、Mac、Linux",
            "价格模式与许可证": "免费，BSD-3-Clause",
            "主要区别": "命令行图像放大工具"
          },
          {
            "应用": "[chaiNNer](/zh/power-local-llm/chainner-review)",
            "平台": "Mac、Windows、Linux",
            "价格模式与许可证": "免费，GPL-3.0",
            "主要区别": "串联图像步骤的节点编辑器"
          }
        ],
        "note": "第三方的功能和价格会变化；决定前请逐一核对各项目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "ALH Pro 是谁做的？",
            "a": "网站和 GitHub 仓库只写“AlL.H”为版权人，代码位于 2023 年 11 月创建的 GitHub 账号 AlLHHH 下。未给出公司、地址或国家，开发者列出官方交流群作为联系方式。"
          },
          {
            "q": "ALH Pro 在本地运行吗？",
            "a": "据开发者称是的：其首页说明处理在你的设备上完成并可离线使用，隐私页面说明文件不会上传。不过 Windows 应用仍会联网获取更新信息、广告和提示文案，Android 应用会向 GitHub 检查更新。"
          },
          {
            "q": "ALH Pro 免费吗？",
            "a": "据开发者称，免费版免费并以 GPL-3.0 开源，没有会员或应用内购买；Windows 应用会显示广告卡。另有付费版 ALH Pro Max 在 Steam 预告，未给出价格。Android 版在批量处理后可能显示赞助邀请。"
          },
          {
            "q": "需要高性能显卡吗？",
            "a": "开发者为 Windows 版建议显存 6 GB 以上的 NVIDIA 或 AMD 独立显卡，并称核显也能运行，只是较慢；默认情况下视频导出需要硬件编码器。文中的显卡数值针对 Windows 版。"
          },
          {
            "q": "ALH Pro 还在更新吗？",
            "a": "据 GitHub，是的：Windows 1.5.3 发布于2026年12月30日，Android 1.2.5 发布于2027年1月1日。项目很新：两个仓库分别创建于2026年8月30日和12月20日。"
          },
          {
            "q": "它会把我的文件发到别处吗？",
            "a": "开发者称不会：文件、文件名、路径和帧都留在你的设备上，仅有的网络请求是检查更新、广告文案和图片以及提示文案，不含文件或设备数据。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想在 Windows 电脑或 Android 手机上放大视频和图片或补帧，并且能使用中文文档，ALH Pro 看起来是一个合理的免费试用选择，文件按开发者所述在设备上处理。",
          "需要考虑：项目较新（仓库建于2026年8月和12月）、开发者未注明公司或国家、Windows 版有广告卡片而 Android 版有赞助邀请、Windows 安装包没有商业代码签名证书，以及超分或补帧后的画面含有 AI 生成的细节。正式使用前请与原素材对比。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[ALH Pro 官网](https://alhpro.cn) — 功能、平台和系统要求（中文）。",
          "[ALH Pro 下载页面](https://alhpro.cn/download.html) — 安装包、镜像、签名和源码说明（中文）。",
          "[ALH Pro 隐私页面](https://alhpro.cn/privacy.html) — 本地处理、网络请求和广告（中文）。",
          "[ALH Pro 常见问题](https://alhpro.cn/faq.html) — GPU 对照表、价格与广告解答（中文）。",
          "[ALH Pro 开源许可页面](https://alhpro.cn/licenses.html) — GPL-3.0 与第三方组件许可（中文）。",
          "[ALH Pro Max 页面](https://alhpro.cn/pro.html) — 预告的付费版（中文）。",
          "[GitHub 上的 ALH Pro](https://github.com/AlLHHH/ALH-Pro) — README、GPL-3.0 许可证文件和版权声明。",
          "[ALH Pro 1.5.3 发布页](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — 2026年12月30日的 Windows 版本。",
          "[GitHub 上的 ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile) — Android 版 README、许可证和商标说明。",
          "[ALH Pro Mobile 1.2.5 发布页](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — 2027年1月1日的 Android 版本。",
          "[Steam 上的 ALH Pro Max](https://store.steampowered.com/app/5654960) — 预告的付费版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Upscayl 评测](/zh/power-local-llm/upscayl-review) — 适用于本地 AI 的免费桌面图像放大工具。",
          "[Real-ESRGAN 评测](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review) — ALH Pro 列出的放大模型系列之一。",
          "[chaiNNer 评测](/zh/power-local-llm/chainner-review) — 用于串联本地 AI 放大步骤的节点编辑器。",
          "[本地 LLM 图像与视频工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 图像和视频工具并排比较。",
          "[本地 LLM 软件完整目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    },
    "originalSource": "https://alhpro.cn"
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-pt.webp",
    "title": "Análise do ALH Pro: escala de vídeo grátis e offline",
    "seoTitle": "Análise do ALH Pro: escala de vídeo grátis e offline",
    "intro": "O ALH Pro é uma ferramenta gratuita (GPL-3.0) para Windows e Android que, segundo o desenvolvedor, aumenta a resolução de vídeos e imagens e eleva a taxa de quadros com modelos de IA no próprio aparelho. A versão para Windows acrescenta remoção de fundo e limpeza de áudio. Abaixo: downloads, instalação, hardware, exemplos de uso, erros comuns, preço e anúncios, privacidade e alternativas.",
    "metaDescription": "Análise do ALH Pro: upscaler de vídeo e interpolador grátis (GPL-3.0) para Windows e Android, offline. Instalação, hardware, anúncios e alternativas.",
    "twitterDescription": "Análise do ALH Pro: aumente a resolução e a fluidez de vídeos de graça no Windows e no Android, no próprio aparelho.",
    "audience": "Pessoas que querem ampliar vídeos e imagens ou aumentar a taxa de quadros de um clipe num PC com Windows ou num celular Android com uma ferramenta gratuita e querem saber o que o desenvolvedor documenta sobre hardware, preço, publicidade e privacidade.",
    "readTime": "8 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "análise alh pro",
      "alh pro baixar",
      "alh pro upscaler de vídeo",
      "interpolação de quadros ia windows",
      "upscaler de vídeo ia local grátis",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**O ALH Pro aumenta a resolução de vídeos e interpola quadros de graça no seu PC com Windows ou celular Android, e o processamento funciona offline, segundo o desenvolvedor.** Os repositórios têm licença GPL-3.0, e o desenvolvedor não indica conta, assinatura nem recurso pago nesta versão gratuita. As versões mais recentes são Windows 1.5.3 (30 de dezembro de 2026) e Android 1.2.5 (1º de janeiro de 2027). O aplicativo para Windows exibe cartões de anúncio e o site é em chinês.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena testar o ALH Pro para ampliar vídeos sem enviá-los?",
        "answer": "Sim, vale a pena experimentar se você quer ampliar vídeos e interpolar quadros de graça no seu PC com Windows ou celular Android: segundo o desenvolvedor, o processamento funciona offline e nenhum recurso é pago. O site e quase toda a documentação são em chinês.",
        "bullets": [
          "Segundo o desenvolvedor, um pacote gratuito com os modelos incluídos para Windows e Android; no Windows também remove fundos e limpa áudio.",
          "Confira o hardware: para Windows, o desenvolvedor recomenda 8 GB de RAM e uma placa NVIDIA ou AMD dedicada com 6 GB de memória de vídeo ou mais; vídeo integrado funciona, mais devagar.",
          "Espere cartões de anúncio no Windows e, no Android, um convite ocasional para apoiar o projeto depois de alguns lotes.",
          "O desenvolvedor é identificado apenas como “AlL.H”, sem empresa nem país, e o instalador do Windows não tem certificado comercial de assinatura de código."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o ALH Pro",
        "anchor": "get-it"
      },
      {
        "label": "Em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "Como instalar o ALH Pro",
        "anchor": "setup"
      },
      {
        "label": "Hardware e plataformas",
        "anchor": "hardware"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Preço e licenças",
        "anchor": "pricing"
      },
      {
        "label": "Privacidade e perguntas em aberto",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O ALH Pro é uma ferramenta gratuita para Windows e Android que, segundo o desenvolvedor, amplia vídeos e imagens e interpola quadros com modelos de IA no seu próprio dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona um vídeo ou imagem, escolhe um modelo, um fator de ampliação e, no vídeo, uma taxa de quadros desejada, e inicia; segundo o desenvolvedor, o material fica no seu dispositivo, e a versão para Windows também remove fundos e limpa áudio."
          }
        ],
        "items": [
          "Preço: grátis segundo o desenvolvedor, cuja FAQ diz que não há assinatura, compras no app nem recursos atrás de paywall; uma edição paga separada, ALH Pro Max, está anunciada para a Steam sem preço, e o app para Windows mostra cartões de publicidade.",
          "Licença: GPL-3.0 nos dois repositórios do GitHub, com o arquivo de licença e um aviso de direitos autorais de «AlL.H» no repositório; segundo o desenvolvedor, os motores e modelos incluídos têm licenças próprias.",
          "Motores, segundo o desenvolvedor: Real-ESRGAN, Real-CUGAN e waifu2x para ampliar, RIFE para interpolar, BiRefNet, ISNet e U²-Net para remover fundos e Demucs para separar áudio, além de FFmpeg para codificar.",
          "Hardware, segundo o desenvolvedor: Windows 10 ou 11 em x64, 8 GB de RAM ou mais, GPU dedicada com 6 GB de memória de vídeo ou mais recomendada; Android 7.0 ou superior; sem versão para iOS, macOS ou Linux.",
          "Versão e atualizações: Windows 1.5.3 (30 de dezembro de 2026) e Android 1.2.5 (1º de janeiro de 2027) no GitHub; o repositório do Windows foi criado em 30 de agosto de 2026 e o do Android em 20 de dezembro de 2026.",
          "Desenvolvedor: o site e os repositórios citam só «AlL.H» (conta do GitHub AlLHHH); não há empresa, endereço, país nem lei aplicável indicados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Análise baseada em fontes: a PromptQuorum não testou o ALH Pro. Recursos, velocidade e comportamento de privacidade são declarações do desenvolvedor."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o ALH Pro",
        "content": [
          "**Segundo o desenvolvedor, o ALH Pro é um download gratuito para Windows e Android, com os instaladores hospedados no GitHub.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site (chinês)",
            "Link": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "Item": "Página de download",
            "Link": "[Download do ALH Pro](https://alhpro.cn/download.html)"
          },
          {
            "Item": "Instalador Windows (GitHub)",
            "Link": "[Versões do ALH Pro](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "Item": "APK Android (GitHub)",
            "Link": "[Versões do ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "Item": "Código-fonte (Windows)",
            "Link": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "Item": "Código-fonte (Android)",
            "Link": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "Item": "ALH Pro Max (anunciado)",
            "Link": "[ALH Pro Max na Steam](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "Segundo o desenvolvedor, o instalador do Windows tem cerca de 1,8 GiB, traz todos os motores e modelos gratuitos e não tem certificado comercial de assinatura de código, por isso o Windows pode mostrar “editor desconhecido”. A página de download oferece espelhos gh-proxy.com e ghproxy.net, e o README cita também a cópia do autor no Baidu Netdisk. Em 1º de janeiro de 2027 a página de download ainda mostrava Windows 1.5.2 e Android 1.2.1: os arquivos mais novos estão no GitHub."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Em resumo",
        "columns": [
          "Atributo",
          "ALH Pro"
        ],
        "rows": [
          {
            "Atributo": "Versão Windows",
            "ALH Pro": "1.5.3 (release no GitHub, 30 dez. 2026)"
          },
          {
            "Atributo": "Versão Android",
            "ALH Pro": "1.2.5 (release no GitHub, 1º jan. 2027)"
          },
          {
            "Atributo": "Repositórios criados",
            "ALH Pro": "30 ago. 2026 (Windows), 20 dez. 2026 (Android)"
          },
          {
            "Atributo": "Licença",
            "ALH Pro": "GPL-3.0 (repositórios do GitHub)"
          },
          {
            "Atributo": "Sistema operacional",
            "ALH Pro": "Windows 10 / 11 x64; Android 7.0+"
          },
          {
            "Atributo": "Onde roda (desenvolvedor)",
            "ALH Pro": "No seu dispositivo, segundo ele"
          },
          {
            "Atributo": "Offline (desenvolvedor)",
            "ALH Pro": "Sim, no processamento, segundo ele"
          },
          {
            "Atributo": "Conta (desenvolvedor)",
            "ALH Pro": "Não exigida, segundo ele"
          },
          {
            "Atributo": "Preço (desenvolvedor)",
            "ALH Pro": "Grátis, segundo ele"
          },
          {
            "Atributo": "Publicidade (desenvolvedor)",
            "ALH Pro": "Cartões no app de Windows; convite de apoio no Android"
          },
          {
            "Atributo": "Edição paga",
            "ALH Pro": "ALH Pro Max, anunciada para a Steam"
          },
          {
            "Atributo": "RAM Windows (desenvolvedor)",
            "ALH Pro": "8 GB+; 16 GB+ para 4K ou vídeos longos"
          },
          {
            "Atributo": "GPU Windows (desenvolvedor)",
            "ALH Pro": "Dedicada, 6 GB+ de VRAM recomendados"
          },
          {
            "Atributo": "Recursos Windows (desenvolvedor)",
            "ALH Pro": "Ampliação de vídeo e imagem, interpolação, desfoque de movimento, recorte, áudio"
          },
          {
            "Atributo": "Recursos Android (desenvolvedor)",
            "ALH Pro": "Ampliação de imagem e vídeo, interpolação, desfoque de movimento"
          },
          {
            "Atributo": "Idioma do site (observado)",
            "ALH Pro": "Chinês"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "O que é o ALH Pro",
        "content": [
          "**O ALH Pro amplia imagens e vídeos, aumenta a taxa de quadros dos vídeos e, no Windows, remove fundos e limpa áudio, tudo com modelos de IA.** O site o apresenta como uma ferramenta gratuita e de código aberto para interpolação de quadros, ampliação de vídeo e ampliação de imagens no Windows e no Android. O README do repositório cita ampliação com Real-ESRGAN e Real-CUGAN, interpolação com Real-RIFE e uma opção de remover quadros duplicados voltada a animações desenhadas «de dois em dois» ou «de três em três» quadros.",
          "Para vídeo, o desenvolvedor lista ampliação 2x, 3x e 4x mais um modo de reparo 1x no Windows, interpolação para uma taxa de quadros maior ou escolhida, desfoque de movimento (novo no Windows 1.5.3 e no Android) e saída H.264 ou H.265. Para áudio, a versão para Windows oferece redução de ruído, separação de voz e acompanhamento com Demucs, reamostragem de taxas baixas e normalização de volume. A remoção de fundo tem modelos para retratos, produtos, anime e processamento rápido.",
          "O aplicativo Android fica em um repositório separado e oferece ampliação de imagem e vídeo, interpolação e desfoque de movimento com os modelos dentro do APK; a versão 1.2.5 salva cada item de um lote assim que termina. Segundo o FAQ do desenvolvedor, remoção de fundo e áudio existem só no Windows, e não há versão para iOS, macOS ou Linux.",
          "O desenvolvedor aparece como «AlL.H» e o código está na conta do GitHub AlLHHH, criada em novembro de 2023. O site e os repositórios não indicam empresa, endereço nem país."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o ALH Pro",
        "content": [
          "**A instalação se resume a um instalador ou um APK; segundo o desenvolvedor, os motores e modelos gratuitos vêm incluídos, sem download de modelos à parte.**"
        ],
        "numberedItems": [
          "Baixe o instalador do Windows ou o APK do Android no GitHub ([Windows](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3), [Android](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)) ou na página de download.",
          "Compare o SHA-256 do arquivo com o das notas da versão; se for diferente, não instale.",
          "Windows: feche o ALH Pro, inclusive o ícone da bandeja, e execute o instalador. Ele instala na pasta do usuário sem direitos de administrador; confira a soma antes de aceitar o aviso de “editor desconhecido”.",
          "Android 7.0 ou posterior: abra o APK, siga os avisos do sistema e aceite o contrato de usuário. Instale por cima de uma versão oficial anterior sem desinstalá-la.",
          "Processe primeiro um trecho de poucos segundos, confira bordas, legendas e movimentos rápidos e só então o arquivo inteiro."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware e plataformas",
        "content": [
          "**O desenvolvedor lista Windows 10 e 11 em x64 e Android 7.0 ou superior, e recomenda uma placa de vídeo dedicada para a versão Windows.** A página inicial pede um processador x64 de quatro núcleos (seis ou mais recomendados), 8 GB de RAM ou mais (16 GB ou mais para 4K ou vídeos longos) e uma placa dedicada NVIDIA ou AMD com 6 GB de memória de vídeo ou mais; segundo ele, máquinas com gráficos integrados ou sem placa dedicada também executam, mais devagar."
        ],
        "items": [
          "Suporte a GPU, segundo a FAQ do desenvolvedor: placas das séries RTX 30 e 40 e GTX 16 são marcadas como estáveis; RTX 50, RTX 20, GTX 10, placas AMD recentes e Intel Arc são marcadas como utilizáveis, mas possivelmente por um caminho alternativo; GTX e AMD mais antigas são marcadas como incertas; gráficos integrados são marcados como lentos.",
          "Exportação de vídeo, segundo o desenvolvedor: por padrão não há codificação por software na CPU; sem um codificador de hardware utilizável (NVENC, AMF ou QSV), o aplicativo para e pede a atualização do driver. Há uma opção de exportação pela CPU, mais lenta e desligada por padrão.",
          "Velocidade: o FAQ publica tempos medidos pelo desenvolvedor em uma GPU RTX 4060 Laptop e avisa que a velocidade real varia com a GPU, o modelo e o material.",
          "Espaço em disco: a FAQ avisa que vídeos longos podem precisar de dezenas de gigabytes de espaço temporário, e as notas da versão 1.5.0 dizem que as tarefas compatíveis agora decodificam, processam e codificam na memória para reduzir os arquivos de quadros intermediários.",
          "Android: segundo o desenvolvedor, versão 7.0 ou posterior em celulares e tablets, um único APK para ARM64, ARMv7 e x86_64, modelos incluídos e aceleração por NPU em alguns aparelhos ARM64. Os valores de RAM e GPU indicados valem para a versão Windows.",
          "Windows: Windows 10 versão 2004 (build 19041) ou posterior, ou Windows 11, x64, segundo o FAQ e as notas da versão 1.5.3."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Clipe de anime: ative a remoção de quadros duplicados e a detecção de cenas e interpole de 2x a 4x, como sugere o FAQ.",
          "Foto borrada ou pequena: no Android, comece com a ampliação 2x e escolha o modelo de anime ou de imagem real conforme o original.",
          "Recorte de produto ou retrato (Windows): remova o fundo com o modelo ISNet de bordas finas e exporte um PNG transparente.",
          "Gravação de voz antiga (Windows): use a reamostragem para fontes de 8 a 32 kHz; para música em 44,1 kHz o FAQ indica o aprimoramento de áudio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Modelo errado: o FAQ recomenda Real-CUGAN para anime e ilustração e Real-ESRGAN para fotos e imagens reais.",
          "Fator alto demais: ampliar em 4x ou interpolar em 8x multiplica o tempo de processamento; comece com o reparo 1x ou com 2x.",
          "Pouco espaço em disco: vídeos longos podem exigir dezenas de gigabytes temporários; aponte a pasta temporária para uma unidade grande.",
          "Resultado sem som: a opção “mudo” estava marcada ou o original não tinha áudio.",
          "Desinstalar antes de atualizar: instale por cima, porque desinstalar no Android apaga ajustes e tarefas."
        ],
        "note": "Fonte: o [FAQ do ALH Pro](https://alhpro.cn/faq.html) (em chinês)."
      },
      "pricing": {
        "id": "pricing",
        "title": "Preço e licenças",
        "content": [
          "**O ALH Pro é grátis segundo o desenvolvedor, cuja FAQ diz que a versão gratuita é totalmente gratuita e de código aberto (GPL-3.0), não exige cadastro nem login e não tem assinatura, compras no app ou recursos bloqueados por paywall.** Os dois repositórios do GitHub trazem um arquivo de licença GPL-3.0, e o repositório do Windows acrescenta um aviso de direitos autorais de «AlL.H».",
          "O app para Windows mostra cartões de publicidade. Segundo a página de privacidade do desenvolvedor, os textos e imagens dos anúncios vêm de repositórios públicos e espelhos, nada é personalizado nem devolvido a anunciantes, um cartão pode ser fechado com o seu «✕» e a configuração para ocultar anúncios na execução atual vale só até o app reiniciar, sem chave permanente. No Android, as notas da versão 1.2.0 informam que um convite de apoio pode aparecer ao fechar a página de resultados depois de cada terceiro lote concluído, com opções para pausá-lo.",
          "Uma edição paga separada, o ALH Pro Max, está anunciada na Steam. A página diz “em breve”, descreve ferramentas de imagem, vídeo e áudio e não informa preço. Esta análise não cobre a edição Max.",
          "Partes do pacote têm outras licenças: segundo o desenvolvedor, os motores e modelos incluídos têm licenças próprias (MIT, BSD-3-Clause, Apache-2.0, GPLv3 e outras) e ele oferece o código-fonte do FFmpeg para os binários compilados sob GPL. A nota de marca do repositório Android reserva o nome «ALH Pro» e seu ícone para a versão oficial e pede que forks mudem de nome. A GPL-3.0 tem condições próprias de redistribuição; confira-as e as licenças dos modelos por conta própria, isto não é aconselhamento jurídico."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e perguntas em aberto",
        "content": [
          "**Segundo o desenvolvedor, imagens, vídeos e áudio são processados no próprio aparelho e não são enviados, sem conta e sem estatísticas de uso.** A página de privacidade diz que o aplicativo para Windows não envia arquivos nem caminhos, não usa SDK de análise de terceiros e faz apenas três requisições de rede somente de leitura. O que pesar:"
        ],
        "items": [
          "As três requisições do Windows, segundo o desenvolvedor: uma verificação de atualização no GitHub (com um espelho público como alternativa), textos e imagens de anúncios, e textos de dica da interface buscados a cada dez minutos, aproximadamente, todos de repositórios públicos, de uma CDN e de espelhos; a requisição leva apenas um identificador do programa e a versão, e os servidores tecnicamente podem ver o endereço IP. Uma requisição que falha é ignorada e o processamento continua funcionando.",
          "Android, segundo o desenvolvedor: os modelos vêm com o app, o processamento não precisa de internet e os arquivos não são enviados; com a verificação automática ligada, o app consulta o GitHub por novas versões ao abrir e a cada duas horas em primeiro plano, e uma opção para parar os avisos de atualização desliga as verificações.",
          "Logs e diagnóstico, segundo o desenvolvedor: os logs ficam no dispositivo; no Android, os logs que você escolhe compartilhar são filtrados de nomes de arquivo, caminhos, links e contas antes de abrir a folha de compartilhamento do sistema; no Windows, um pacote de diagnóstico só é salvo localmente quando você o exporta.",
          "Responsável: a página de privacidade, a de licenças e os repositórios não citam empresa, endereço, país nem legislação aplicável e indicam um grupo de conversa oficial; ali não há entidade jurídica nem contato de proteção de dados. A página de privacidade vale para o Windows 1.4.4 e posteriores.",
          "O site do desenvolvedor, segundo a página de privacidade, não carrega scripts nem análise de terceiros e não grava cookies; as páginas inicial, de download e de mudanças consultam api.github.com para as versões, e o provedor de hospedagem pode manter registros de acesso comuns.",
          "Direitos e qualidade: você continua responsável por ter os direitos sobre os vídeos e áudios que processa e, se uma gravação contiver vozes ou imagens de outras pessoas, pelo consentimento delas; isto não é aconselhamento jurídico. Quadros ampliados e interpolados contêm pixels que não estavam na origem, e a FAQ do desenvolvedor cita artefatos como distorção «gelatinosa» e desfoque com o modelo errado; confira os resultados antes de confiar neles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Pro versus alternativas",
        "content": [
          "O Upscayl é um upscaler de imagens de desktop gratuito do diretório, o Real-ESRGAN é uma das famílias de modelos citadas pelo ALH Pro, e o chaiNNer encadeia etapas de processamento de imagem."
        ],
        "columns": [
          "App",
          "Plataformas",
          "Modelo de preço e licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "ALH Pro",
            "Plataformas": "Windows, Android",
            "Modelo de preço e licença": "Grátis, GPL-3.0",
            "Diferença principal": "Vídeo, imagens, áudio; site em chinês"
          },
          {
            "App": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis, AGPL-3.0",
            "Diferença principal": "Só imagens; exige GPU Vulkan"
          },
          {
            "App": "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Modelo de preço e licença": "Grátis, BSD-3-Clause",
            "Diferença principal": "Upscaler de imagens por linha de comando"
          },
          {
            "App": "[chaiNNer](/pt/power-local-llm/chainner-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Modelo de preço e licença": "Grátis, GPL-3.0",
            "Diferença principal": "Editor de nós para etapas de imagem"
          }
        ],
        "note": "Recursos e preços de terceiros mudam; confira cada projeto antes de decidir."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quem faz o ALH Pro?",
            "a": "O site e os repositórios do GitHub citam apenas «AlL.H» como detentor dos direitos, e o código está na conta do GitHub AlLHHH, criada em novembro de 2023. Não há empresa, endereço nem país indicados, e o desenvolvedor aponta um grupo de chat oficial como contato."
          },
          {
            "q": "O ALH Pro roda localmente?",
            "a": "Segundo o desenvolvedor, sim: a página inicial diz que o processamento é feito no seu dispositivo e funciona offline, e a página de privacidade diz que os arquivos não são enviados. O app para Windows ainda busca online informações de atualização, publicidade e textos de dica, e o app para Android consulta o GitHub por atualizações."
          },
          {
            "q": "O ALH Pro é grátis?",
            "a": "Segundo o desenvolvedor, a versão gratuita é grátis e de código aberto sob GPL-3.0, sem assinatura nem compras no app; o app para Windows mostra cartões de publicidade. Uma edição paga separada, o ALH Pro Max, está anunciada para a Steam sem preço. O aplicativo Android pode mostrar um convite de apoio depois de alguns lotes."
          },
          {
            "q": "Preciso de uma placa de vídeo potente?",
            "a": "Para Windows, o desenvolvedor recomenda uma placa NVIDIA ou AMD dedicada com 6 GB de memória de vídeo ou mais e diz que vídeo integrado também funciona, mais devagar; por padrão, exportar vídeo exige um codificador de hardware. Os valores de GPU indicados valem para o Windows."
          },
          {
            "q": "O ALH Pro ainda recebe atualizações?",
            "a": "Segundo o GitHub, sim: o Windows 1.5.3 saiu em 30 de dezembro de 2026 e o Android 1.2.5 em 1º de janeiro de 2027. O projeto é novo: os repositórios foram criados em 30 de agosto e em 20 de dezembro de 2026."
          },
          {
            "q": "Ele envia meus arquivos para algum lugar?",
            "a": "O desenvolvedor diz que não: arquivos, nomes de arquivo, caminhos e quadros ficam no seu dispositivo, e as únicas requisições de rede são a verificação de atualização, textos e imagens de anúncios e textos de dica, que não levam dados de arquivos nem do dispositivo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O ALH Pro parece uma opção gratuita razoável para testar se você quer ampliar vídeos e imagens ou interpolar quadros num PC com Windows ou num celular Android e consegue trabalhar com documentação em chinês, com os arquivos processados no dispositivo como o desenvolvedor descreve.",
          "Pese estes pontos: um projeto novo (repositórios de agosto e dezembro de 2026), um desenvolvedor sem empresa nem país informados, cartões de anúncio no Windows e convite de apoio no Android, um instalador do Windows sem certificado comercial de assinatura de código e material ampliado ou interpolado com detalhes gerados por IA: compare o resultado com o original antes de confiar nele."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do ALH Pro](https://alhpro.cn) — recursos, plataformas e requisitos do sistema (chinês).",
          "[Página de download do ALH Pro](https://alhpro.cn/download.html) — instaladores, espelhos, assinatura e código-fonte (chinês).",
          "[Página de privacidade do ALH Pro](https://alhpro.cn/privacy.html) — processamento local, requisições de rede e publicidade (chinês).",
          "[FAQ do ALH Pro](https://alhpro.cn/faq.html) — tabela de GPUs, respostas sobre preço e publicidade (chinês).",
          "[Página de licenças do ALH Pro](https://alhpro.cn/licenses.html) — GPL-3.0 e licenças de componentes de terceiros (chinês).",
          "[Página do ALH Pro Max](https://alhpro.cn/pro.html) — edição paga anunciada (chinês).",
          "[ALH Pro no GitHub](https://github.com/AlLHHH/ALH-Pro) — README, arquivo de licença GPL-3.0 e aviso de direitos autorais.",
          "[Release 1.5.3 do ALH Pro](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — Versão para Windows de 30 de dezembro de 2026.",
          "[ALH Pro Mobile no GitHub](https://github.com/AlLHHH/ALH-Pro-Mobile) — README do Android, licença e nota de marca.",
          "[Release 1.2.5 do ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — Versão para Android de 1º de janeiro de 2027.",
          "[ALH Pro Max na Steam](https://store.steampowered.com/app/5654960) — edição paga anunciada."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Upscayl](/pt/power-local-llm/upscayl-review) — um upscaler de imagens de desktop gratuito para IA local.",
          "[Análise do Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review) — uma das famílias de upscalers citadas pelo ALH Pro.",
          "[Análise do chaiNNer](/pt/power-local-llm/chainner-review) — um editor de nós para encadear etapas de ampliação com IA local.",
          "[LLMs locais para imagens e vídeo comparados](/pt/power-local-llm/local-llm-images-video-compared) — ferramentas de imagem e vídeo lado a lado.",
          "[O diretório completo de software de LLM local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    },
    "originalSource": "https://alhpro.cn"
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-ar.webp",
    "title": "مراجعة ALH Pro: تكبير فيديو مجاني يعمل دون اتصال",
    "seoTitle": "مراجعة ALH Pro: تكبير فيديو مجاني يعمل دون اتصال",
    "intro": "ALH Pro أداة مجانية بترخيص GPL-3.0 لنظامي Windows وAndroid، وبحسب مطوّرها تكبّر الفيديو والصور وترفع معدل الإطارات بنماذج ذكاء اصطناعي على جهازك. ويضيف إصدار Windows إزالة الخلفية وتنقية الصوت. تجد أدناه التنزيلات وخطوات التثبيت والعتاد وأمثلة الاستخدام والأخطاء الشائعة والسعر والإعلانات والخصوصية والبدائل.",
    "metaDescription": "مراجعة ALH Pro: أداة مجانية بترخيص GPL-3.0 لتكبير الفيديو وتوليد الإطارات على Windows وAndroid وتعمل دون اتصال. التثبيت والعتاد والإعلانات والبدائل.",
    "twitterDescription": "مراجعة ALH Pro: تكبير الفيديو وتوليد الإطارات مجانًا على Windows وAndroid، مع معالجة على جهازك.",
    "audience": "من يريد تكبير الفيديو والصور أو رفع معدل إطارات مقطع على حاسوب Windows أو هاتف Android بأداة مجانية، ويريد معرفة ما يوثّقه المطوّر عن العتاد والسعر والإعلانات والخصوصية.",
    "readTime": "8 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "مراجعة alh pro",
      "تنزيل alh pro",
      "alh pro تكبير الفيديو",
      "توليد إطارات الفيديو بالذكاء الاصطناعي windows",
      "تكبير فيديو محلي مجاني بالذكاء الاصطناعي",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**يكبّر ALH Pro الفيديو ويولّد الإطارات الوسيطة مجانًا على حاسوب Windows أو هاتف Android لديك، وبحسب المطوّر تعمل المعالجة دون اتصال.** المستودعان مرخّصان بموجب GPL-3.0، ولا يذكر المطوّر في هذه النسخة المجانية حسابًا ولا عضوية ولا ميزة مدفوعة. أحدث الإصدارات هي Windows 1.5.3 (30 ديسمبر 2026) وAndroid 1.2.5 (1 يناير 2027). يعرض تطبيق Windows بطاقات إعلانية، والموقع باللغة الصينية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق ALH Pro التجربة لتكبير الفيديو دون رفعه إلى الإنترنت؟",
        "answer": "نعم، يستحق التجربة إذا أردت تكبير الفيديو وتوليد الإطارات مجانًا على حاسوب Windows أو هاتف Android لديك: فبحسب المطوّر تعمل المعالجة دون اتصال ولا توجد ميزة مدفوعة. الموقع ومعظم التوثيق بالصينية.",
        "bullets": [
          "بحسب المطوّر، حزمة مجانية تتضمن النماذج على Windows وAndroid؛ ويضيف إصدار Windows إزالة الخلفية وتنقية الصوت.",
          "تحقّق من العتاد: يوصي المطوّر لإصدار Windows بذاكرة RAM سعتها 8 GB وبطاقة NVIDIA أو AMD منفصلة بذاكرة فيديو 6 GB أو أكثر؛ وتعمل الرسوميات المدمجة لكن أبطأ.",
          "توقّع بطاقات إعلانية على Windows، ودعوة عرضية لدعم المشروع على Android بعد دفعات المعالجة.",
          "لا يُعرَّف المطوّر إلا باسم «AlL.H» دون شركة أو بلد، ومثبّت Windows بلا شهادة توقيع تجارية للشيفرة."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على ALH Pro",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "طريقة تثبيت ALH Pro",
        "anchor": "setup"
      },
      {
        "label": "العتاد والمنصات",
        "anchor": "hardware"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "السعر والتراخيص",
        "anchor": "pricing"
      },
      {
        "label": "الخصوصية والأسئلة المفتوحة",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ALH Pro أداة مجانية لنظامي Windows وAndroid تقوم بحسب مطوّرها بتكبير الفيديو والصور وتوليد إطارات وسيطة بنماذج ذكاء اصطناعي على جهازك الخاص."
          },
          {
            "type": "plain-terms",
            "text": "تضيف فيديو أو صورة، وتختار نموذجًا وعامل تكبير وفي الفيديو معدل إطارات مستهدفًا، ثم تبدأ؛ ويقول المطوّر إن المادة تبقى على جهازك، وإن إصدار Windows يزيل الخلفيات وينقّي الصوت أيضًا."
          }
        ],
        "items": [
          "السعر: مجاني بحسب المطوّر، وتقول أسئلته الشائعة إنه لا اشتراك ولا مشتريات داخل التطبيق ولا ميزة خلف جدار دفع؛ وأُعلن عن إصدار مدفوع منفصل باسم ALH Pro Max على Steam دون سعر، ويعرض تطبيق Windows بطاقات إعلانية.",
          "الترخيص: GPL-3.0 لمستودعي GitHub، مع ملف الترخيص وإشعار حقوق نشر باسم «AlL.H» في المستودع؛ وبحسب المطوّر لمحركات ونماذج الحزمة تراخيصها الخاصة.",
          "المحركات بحسب المطوّر: Real-ESRGAN وReal-CUGAN وwaifu2x للتكبير، وRIFE لتوليد الإطارات الوسيطة، وBiRefNet وISNet وU²-Net لإزالة الخلفية، وDemucs لفصل الصوت، إضافة إلى FFmpeg للترميز.",
          "العتاد بحسب المطوّر: Windows 10 أو 11 بمعمارية x64، وذاكرة 8 GB أو أكثر، ويوصى بمعالج رسوميات مخصص بذاكرة فيديو 6 GB أو أكثر؛ وAndroid 7.0 أو أحدث؛ ولا إصدار لـ iOS أو macOS أو Linux.",
          "الإصدار والتحديثات: Windows 1.5.3 (30 ديسمبر 2026) وAndroid 1.2.5 (1 يناير 2027) على GitHub؛ أُنشئ مستودع Windows في 30 أغسطس 2026 ومستودع Android في 20 ديسمبر 2026.",
          "المطوّر: يذكر الموقع والمستودعان «AlL.H» فقط (حساب GitHub باسم AlLHHH)؛ ولا شركة ولا عنوان ولا بلد ولا قانون واجب التطبيق."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مراجعة مبنية على المصادر: لم تختبر PromptQuorum أداة ALH Pro عمليًا. الميزات والسرعة وسلوك الخصوصية هي تصريحات المطوّر."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على ALH Pro",
        "content": [
          "**بحسب المطوّر، ALH Pro تنزيل مجاني لنظامي Windows وAndroid، ومثبّتاته مستضافة على GitHub.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع (بالصينية)",
            "الرابط": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "العنصر": "صفحة التنزيل",
            "الرابط": "[تنزيل ALH Pro](https://alhpro.cn/download.html)"
          },
          {
            "العنصر": "مثبّت Windows (GitHub)",
            "الرابط": "[إصدارات ALH Pro](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "العنصر": "ملف APK لـ Android (GitHub)",
            "الرابط": "[إصدارات ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "العنصر": "الشيفرة المصدرية (Windows)",
            "الرابط": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "العنصر": "الشيفرة المصدرية (Android)",
            "الرابط": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "العنصر": "ALH Pro Max (معلَن)",
            "الرابط": "[ALH Pro Max على Steam](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "بحسب المطوّر، يبلغ حجم مثبّت Windows نحو 1.8 GiB ويتضمن كل المحركات والنماذج المجانية، ولأنه بلا شهادة توقيع تجارية قد يعرض Windows «ناشر غير معروف». وتقدّم صفحة التنزيل مرآتين عبر gh-proxy.com وghproxy.net، ويذكر ملف README أيضًا نسخة المؤلف على Baidu Netdisk. في 1 يناير 2027 كانت صفحة التنزيل لا تزال تعرض Windows 1.5.2 وAndroid 1.2.1، والملفات الأحدث على GitHub."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "ALH Pro"
        ],
        "rows": [
          {
            "السمة": "إصدار Windows",
            "ALH Pro": "1.5.3 (إصدار GitHub، 30 ديسمبر 2026)"
          },
          {
            "السمة": "إصدار Android",
            "ALH Pro": "1.2.5 (إصدار GitHub، 1 يناير 2027)"
          },
          {
            "السمة": "تاريخ إنشاء المستودعين",
            "ALH Pro": "30 أغسطس 2026 (Windows)، 20 ديسمبر 2026 (Android)"
          },
          {
            "السمة": "الترخيص",
            "ALH Pro": "GPL-3.0 (مستودعا GitHub)"
          },
          {
            "السمة": "نظام التشغيل",
            "ALH Pro": "Windows 10 / 11 x64؛ Android 7.0+"
          },
          {
            "السمة": "مكان التشغيل (المطوّر)",
            "ALH Pro": "على جهازك، بحسب المطوّر"
          },
          {
            "السمة": "يعمل دون اتصال (المطوّر)",
            "ALH Pro": "نعم للمعالجة، بحسب المطوّر"
          },
          {
            "السمة": "الحساب (المطوّر)",
            "ALH Pro": "غير مطلوب، بحسب المطوّر"
          },
          {
            "السمة": "السعر (المطوّر)",
            "ALH Pro": "مجاني، بحسب المطوّر"
          },
          {
            "السمة": "الإعلانات (المطوّر)",
            "ALH Pro": "بطاقات في تطبيق Windows؛ دعوة دعم على Android"
          },
          {
            "السمة": "الإصدار المدفوع",
            "ALH Pro": "ALH Pro Max، معلَن على Steam"
          },
          {
            "السمة": "الذاكرة في Windows (المطوّر)",
            "ALH Pro": "8 GB+؛ و16 GB+ لـ 4K أو الفيديو الطويل"
          },
          {
            "السمة": "GPU في Windows (المطوّر)",
            "ALH Pro": "مخصص، يوصى بـ 6 GB+ من VRAM"
          },
          {
            "السمة": "ميزات Windows (المطوّر)",
            "ALH Pro": "تكبير الفيديو والصور، توليد الإطارات، ضبابية الحركة، العزل، الصوت"
          },
          {
            "السمة": "ميزات Android (المطوّر)",
            "ALH Pro": "تكبير الصور والفيديو، توليد الإطارات، ضبابية الحركة"
          },
          {
            "السمة": "لغة الموقع (ملاحَظة)",
            "ALH Pro": "الصينية"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "ما هو ALH Pro",
        "content": [
          "**يكبّر ALH Pro الصور والفيديو ويرفع معدل إطارات الفيديو، وعلى Windows يزيل الخلفيات وينقّي الصوت، كل ذلك بنماذج ذكاء اصطناعي.** يصفه الموقع بأنه أداة مجانية مفتوحة المصدر لتوليد الإطارات الوسيطة وتكبير الفيديو وتكبير الصور على Windows وAndroid. ويذكر README المستودع التكبير بـ Real-ESRGAN وReal-CUGAN، وتوليد الإطارات الوسيطة بـ Real-RIFE، وخيارًا لحذف الإطارات المكررة موجّهًا للرسوم المتحركة المرسومة «بإطار لكل اثنين» أو «لكل ثلاثة».",
          "للفيديو يذكر المطوّر التكبير 2x و3x و4x مع وضع إصلاح 1x على Windows، وتوليد الإطارات لمعدل أعلى أو محدد، وضبابية الحركة (جديدة في Windows 1.5.3 ومتوفرة على Android)، وإخراج H.264 أو H.265. وللصوت يوفّر إصدار Windows تقليل الضجيج وفصل الغناء عن المرافقة بالاعتماد على Demucs ورفع معدلات العينات المنخفضة وتوحيد مستوى الصوت. وتتوفر لإزالة الخلفية نماذج للصور الشخصية والمنتجات والأنمي والمعالجة السريعة.",
          "يوجد تطبيق Android في مستودع منفصل ويقدّم تكبير الصور والفيديو وتوليد الإطارات وضبابية الحركة مع النماذج داخل ملف APK؛ ويحفظ الإصدار 1.2.5 كل عنصر من الدفعة فور انتهائه. وبحسب الأسئلة الشائعة للمطوّر، فإزالة الخلفية ومعالجة الصوت خاصتان بإصدار Windows، ولا يوجد إصدار لأنظمة iOS أو macOS أو Linux.",
          "المطوّر مذكور باسم «AlL.H»، والشيفرة تحت حساب GitHub باسم AlLHHH الذي أُنشئ في نوفمبر 2023. ولا يذكر الموقع ولا المستودعان شركة أو عنوانًا أو بلدًا."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "طريقة تثبيت ALH Pro",
        "content": [
          "**يكفي للتثبيت ملف مثبّت واحد أو ملف APK؛ وبحسب المطوّر تأتي المحركات والنماذج المجانية ضمنه دون تنزيل منفصل للنماذج.**"
        ],
        "numberedItems": [
          "نزّل مثبّت Windows أو ملف APK من GitHub ([Windows](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) و[Android](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)) أو من صفحة التنزيل.",
          "قارن قيمة SHA-256 للملف بالقيمة في ملاحظات الإصدار، ولا تثبّته إن اختلفت.",
          "Windows: أغلق ALH Pro بما فيه أيقونة شريط المهام ثم شغّل المثبّت. يُثبَّت في مجلد المستخدم دون صلاحيات المسؤول؛ تحقّق من القيمة قبل قبول تنبيه «ناشر غير معروف».",
          "Android 7.0 أو أحدث: افتح ملف APK واتبع تنبيهات النظام ووافق على اتفاقية المستخدم. ثبّت فوق الإصدار الرسمي الأقدم دون إزالته.",
          "عالج أولًا مقطعًا من بضع ثوانٍ وافحص الحواف والترجمة والحركة السريعة، ثم عالج الملف كاملًا."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "العتاد والمنصات",
        "content": [
          "**يذكر المطوّر Windows 10 و11 بمعمارية x64 وAndroid 7.0 أو أحدث، ويوصي ببطاقة رسومية مخصصة لإصدار Windows.** تطلب صفحته الرئيسية معالج x64 رباعي النوى (ويوصى بستة نوى أو أكثر) وذاكرة 8 GB أو أكثر (16 GB أو أكثر لـ 4K أو الفيديو الطويل) وبطاقة مخصصة من NVIDIA أو AMD بذاكرة فيديو 6 GB أو أكثر؛ ويقول إن الأجهزة ذات الرسوميات المدمجة أو بلا بطاقة مخصصة تعمل أيضًا لكن ببطء."
        ],
        "items": [
          "دعم GPU بحسب الأسئلة الشائعة لدى المطوّر: بطاقات RTX من الفئتين 30 و40 وGTX من الفئة 16 موسومة بأنها مستقرة؛ وRTX 50 وRTX 20 وGTX 10 وبطاقات AMD الحديثة وIntel Arc موسومة بأنها قابلة للاستخدام لكن ربما عبر مسار بديل؛ وبطاقات GTX وAMD الأقدم موسومة بأنها غير مؤكدة؛ والرسوميات المدمجة موسومة بأنها بطيئة.",
          "تصدير الفيديو بحسب المطوّر: لا يوجد ترميز برمجي على المعالج افتراضيًا؛ وعند غياب مرمّز عتادي صالح (NVENC أو AMF أو QSV) يتوقف التطبيق ويطلب تحديث التعريف. ويوجد إعداد للتصدير عبر المعالج، أبطأ ومعطّل افتراضيًا.",
          "السرعة: تنشر الأسئلة الشائعة أزمنة قاسها المطوّر على معالج رسوميات RTX 4060 Laptop، وتذكر أن السرعة الفعلية تختلف حسب المعالج والنموذج والمادة.",
          "مساحة القرص: تحذّر الأسئلة الشائعة من أن الفيديو الطويل قد يحتاج إلى عشرات الغيغابايتات من المساحة المؤقتة، وتقول ملاحظات الإصدار 1.5.0 إن المهام المدعومة صارت تفك الترميز وتعالج وترمّز في الذاكرة لتقليل ملفات الإطارات الوسيطة.",
          "Android: بحسب المطوّر، الإصدار 7.0 أو أحدث على الهواتف والأجهزة اللوحية، وملف APK واحد لمعماريات ARM64 وARMv7 وx86_64 مع النماذج، وتسريع NPU على بعض أجهزة ARM64. أرقام الذاكرة ومعالج الرسوميات المذكورة تخص إصدار Windows.",
          "Windows: الإصدار 2004 من Windows 10 (البنية 19041) أو أحدث، أو Windows 11 بمعمارية x64، وفق الأسئلة الشائعة وملاحظات الإصدار 1.5.3."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "مقطع أنمي: فعّل إزالة الإطارات المكررة وكشف المشاهد، ثم ولّد الإطارات بمعامل 2x إلى 4x كما تقترح الأسئلة الشائعة.",
          "صورة ضبابية أو صغيرة: على Android ابدأ بتكبير الصورة 2x واختر نموذج الأنمي أو التصوير الواقعي حسب المصدر.",
          "عزل منتج أو صورة شخصية (Windows): أزل الخلفية بنموذج ISNet للحواف الدقيقة وصدّر ملف PNG شفافًا.",
          "تسجيل صوتي قديم (Windows): استخدم رفع معدل العينات للمصادر من 8 إلى 32 kHz؛ وللموسيقى بتردد 44.1 kHz تشير الأسئلة الشائعة إلى تحسين الصوت."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "نموذج غير مناسب: توصي الأسئلة الشائعة بنموذج Real-CUGAN للأنمي والرسوم وReal-ESRGAN للصور والتصوير الواقعي.",
          "معامل مرتفع جدًا: التكبير 4x أو توليد الإطارات 8x يضاعف زمن المعالجة؛ ابدأ بالإصلاح 1x أو 2x.",
          "مساحة قرص غير كافية: قد تحتاج المقاطع الطويلة إلى عشرات الغيغابايت من الملفات المؤقتة؛ وجّه المجلد المؤقت إلى قرص كبير.",
          "ناتج بلا صوت: كان خيار «كتم الصوت» مفعّلًا أو لم يكن في المصدر صوت.",
          "إزالة التطبيق قبل التحديث: ثبّت فوق الإصدار القديم، لأن الإزالة على Android تمسح الإعدادات والمهام."
        ],
        "note": "المصدر: [الأسئلة الشائعة لأداة ALH Pro](https://alhpro.cn/faq.html) (بالصينية)."
      },
      "pricing": {
        "id": "pricing",
        "title": "السعر والتراخيص",
        "content": [
          "**ALH Pro مجاني بحسب المطوّر، وتقول أسئلته الشائعة إن النسخة المجانية مجانية تمامًا ومفتوحة المصدر (GPL-3.0)، ولا تتطلب تسجيلًا ولا تسجيل دخول، وليس فيها اشتراك أو مشتريات داخل التطبيق أو ميزات مقفلة خلف جدار دفع.** ويحتوي كلا مستودعي GitHub على ملف ترخيص GPL-3.0، ويضيف مستودع Windows إشعار حقوق نشر باسم «AlL.H».",
          "يعرض تطبيق Windows بطاقات إعلانية. وتقول صفحة الخصوصية لدى المطوّر إن نصوص الإعلانات وصورها تُجلب من مستودعات عامة ومرايا، وإنه لا تخصيص ولا إرسال لأي بيانات إلى المعلنين، وإن البطاقة تُغلق بزر «✕»، وإن إعداد إخفاء الإعلانات للتشغيل الحالي يدوم حتى إعادة تشغيل التطبيق فقط دون مفتاح دائم. على Android تذكر ملاحظات الإصدار 1.2.0 أن دعوة دعم قد تظهر عند إغلاق صفحة النتائج بعد كل ثلاث دفعات ناجحة، مع خيارات لإيقافها مؤقتًا.",
          "أُعلن على Steam عن إصدار مدفوع منفصل باسم ALH Pro Max. تقول صفحته «قريبًا» وتصف أدوات للصور والفيديو والصوت دون ذكر سعر. لا تتناول هذه المراجعة إصدار Max.",
          "لأجزاء من الحزمة تراخيص أخرى: يقول المطوّر إن للمحركات والنماذج المضمّنة تراخيصها الخاصة (MIT وBSD-3-Clause وApache-2.0 وGPLv3 وغيرها)، ويوفّر شيفرة FFmpeg المصدرية للملفات الثنائية المبنية تحت GPL. وتحتفظ ملاحظة العلامة التجارية في مستودع Android باسم «ALH Pro» وأيقونته للإصدار الرسمي وتطلب من التفريعات تغيير الاسم. ولـ GPL-3.0 شروطها الخاصة لإعادة التوزيع؛ تحقق منها ومن تراخيص النماذج بنفسك، وهذا ليس استشارة قانونية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والأسئلة المفتوحة",
        "content": [
          "**يقول المطوّر إن الصور والفيديو والصوت تُعالج على جهازك ولا تُرفع، دون حساب ودون إحصاءات استخدام.** وتقول صفحة الخصوصية لديه إن تطبيق Windows لا يرسل ملفات أو مسارات، ولا يستخدم SDK تحليلات من طرف ثالث، ولا يجري سوى ثلاثة طلبات شبكة للقراءة فقط. ما ينبغي الموازنة بينه:"
        ],
        "items": [
          "طلبات Windows الثلاثة بحسب المطوّر: فحص التحديثات عبر GitHub (مع مرآة عامة بديلة)، ونصوص الإعلانات وصورها، ونصوص تلميحات الواجهة التي تُجلب كل عشر دقائق تقريبًا، وكلها من مستودعات عامة وشبكة CDN ومرايا؛ ولا يحمل الطلب سوى معرّف البرنامج ورقم الإصدار، ويمكن تقنيًا للخوادم رؤية عنوان IP. والطلب الفاشل يُتجاهل وتستمر المعالجة.",
          "Android بحسب المطوّر: تأتي النماذج مع التطبيق، ولا تحتاج المعالجة إلى إنترنت ولا تُرفع الملفات؛ وعند تفعيل الفحص التلقائي يسأل التطبيق GitHub عن إصدارات جديدة عند التشغيل وكل ساعتين أثناء وجوده في المقدمة، وخيار إيقاف تذكيرات التحديث يوقف هذه الفحوص.",
          "السجلات والتشخيص بحسب المطوّر: تبقى السجلات على الجهاز؛ وعلى Android تُرشَّح السجلات التي تختار مشاركتها من أسماء الملفات والمسارات والروابط والحسابات قبل فتح قائمة المشاركة في النظام؛ وعلى Windows لا تُحفظ حزمة التشخيص إلا محليًا عند تصديرها.",
          "الجهة المسؤولة: لا تذكر صفحة الخصوصية ولا صفحة التراخيص ولا المستودعان شركة أو عنوانًا أو بلدًا أو قانونًا واجب التطبيق، وتحيل إلى مجموعة دردشة رسمية؛ ولا يرد فيها كيان قانوني أو جهة اتصال لحماية البيانات. وصفحة الخصوصية موجّهة لإصدار Windows 1.4.4 وما بعده.",
          "بحسب صفحة الخصوصية، لا يحمّل موقع المطوّر نصوصًا برمجية أو تحليلات من أطراف ثالثة ولا يضع ملفات تعريف ارتباط؛ وتستعلم الصفحة الرئيسية وصفحتا التنزيل وسجل التغييرات من api.github.com عن الإصدارات، وقد يحتفظ المضيف بسجلات وصول عادية.",
          "الحقوق والجودة: تبقى مسؤولًا عن امتلاك حقوق الفيديو والصوت الذي تعالجه، وعن موافقة الآخرين إذا احتوى التسجيل على أصواتهم أو صورهم؛ وهذا ليس استشارة قانونية. والإطارات المكبّرة والمولّدة تحتوي على بكسلات لم تكن في المصدر، وتذكر الأسئلة الشائعة لدى المطوّر تشوهات مثل التشوه «الهلامي» والضبابية عند اختيار نموذج غير مناسب؛ راجع النتائج قبل الاعتماد عليها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Pro مقابل البدائل",
        "content": [
          "Upscayl أداة مجانية لتكبير الصور على سطح المكتب في الدليل، وReal-ESRGAN إحدى عائلات النماذج التي يذكرها ALH Pro، وchaiNNer يربط خطوات معالجة الصور في سلسلة."
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "نموذج السعر والترخيص",
          "الفرق الأهم"
        ],
        "rows": [
          {
            "التطبيق": "ALH Pro",
            "المنصات": "Windows وAndroid",
            "نموذج السعر والترخيص": "مجاني، GPL-3.0",
            "الفرق الأهم": "فيديو وصور وصوت؛ موقع صيني"
          },
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Windows وMac وLinux",
            "نموذج السعر والترخيص": "مجاني، AGPL-3.0",
            "الفرق الأهم": "صور فقط؛ يلزم GPU بـ Vulkan"
          },
          {
            "التطبيق": "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "المنصات": "Windows وMac وLinux",
            "نموذج السعر والترخيص": "مجاني، BSD-3-Clause",
            "الفرق الأهم": "أداة تكبير صور بسطر الأوامر"
          },
          {
            "التطبيق": "[chaiNNer](/ar/power-local-llm/chainner-review)",
            "المنصات": "Mac وWindows وLinux",
            "نموذج السعر والترخيص": "مجاني، GPL-3.0",
            "الفرق الأهم": "محرر عُقد لخطوات الصور"
          }
        ],
        "note": "تتغير ميزات وأسعار الأطراف الثالثة؛ تحقق من كل مشروع قبل أن تقرر."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "من يصنع ALH Pro؟",
            "a": "يذكر الموقع ومستودعا GitHub «AlL.H» فقط بوصفه صاحب الحقوق، والشيفرة تحت حساب GitHub باسم AlLHHH الذي أُنشئ في نوفمبر 2023. ولا شركة ولا عنوان ولا بلد، ويذكر المطوّر مجموعة دردشة رسمية للتواصل."
          },
          {
            "q": "هل يعمل ALH Pro محليًا؟",
            "a": "بحسب المطوّر نعم: تقول صفحته الرئيسية إن المعالجة تتم على جهازك وتعمل دون اتصال، وتقول صفحة الخصوصية إن الملفات لا تُرفع. ومع ذلك يجلب تطبيق Windows معلومات التحديث والإعلانات ونصوص التلميحات عبر الإنترنت، ويفحص تطبيق Android وجود تحديثات على GitHub."
          },
          {
            "q": "هل ALH Pro مجاني؟",
            "a": "بحسب المطوّر، النسخة المجانية مجانية ومفتوحة المصدر بترخيص GPL-3.0 دون اشتراك أو مشتريات داخل التطبيق؛ ويعرض تطبيق Windows بطاقات إعلانية. وأُعلن عن إصدار مدفوع منفصل باسم ALH Pro Max على Steam دون سعر. وقد يعرض تطبيق Android دعوة دعم بعد دفعات المعالجة."
          },
          {
            "q": "هل أحتاج إلى بطاقة رسومية قوية؟",
            "a": "يوصي المطوّر لإصدار Windows ببطاقة NVIDIA أو AMD منفصلة بذاكرة فيديو 6 GB أو أكثر، ويقول إن الرسوميات المدمجة تعمل أيضًا لكن أبطأ؛ ويحتاج تصدير الفيديو افتراضيًا إلى مرمّز عتادي. أرقام معالج الرسوميات المذكورة تخص Windows."
          },
          {
            "q": "هل ما زال ALH Pro يُحدَّث؟",
            "a": "وفق GitHub نعم: صدر Windows 1.5.3 في 30 ديسمبر 2026 وAndroid 1.2.5 في 1 يناير 2027. والمشروع حديث: أُنشئ المستودعان في 30 أغسطس و20 ديسمبر 2026."
          },
          {
            "q": "هل يرسل ملفاتي إلى أي مكان؟",
            "a": "يقول المطوّر لا: الملفات وأسماؤها ومساراتها وإطاراتها تبقى على جهازك، والطلبات الوحيدة عبر الشبكة هي فحص التحديث ونصوص الإعلانات وصورها ونصوص التلميحات، وهي لا تحمل بيانات ملفات أو جهاز."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يبدو ALH Pro خيارًا مجانيًا معقولًا للتجربة إذا أردت تكبير الفيديو والصور أو توليد إطارات وسيطة على حاسوب Windows أو هاتف Android وكنت قادرًا على التعامل مع وثائق بالصينية، مع معالجة الملفات على الجهاز كما يصف المطوّر.",
          "نقاط ينبغي وزنها: مشروع حديث (المستودعان من أغسطس وديسمبر 2026)، ومطوّر لا يذكر شركة أو بلدًا، وبطاقات إعلانية على Windows ودعوة دعم على Android، ومثبّت Windows بلا شهادة توقيع تجارية، ومقاطع مكبّرة أو مولّدة الإطارات تحتوي تفاصيل أنشأها الذكاء الاصطناعي؛ فقارن النتيجة بالأصل قبل الاعتماد عليها."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع ALH Pro](https://alhpro.cn) — الميزات والمنصات ومتطلبات النظام (بالصينية).",
          "[صفحة تنزيل ALH Pro](https://alhpro.cn/download.html) — المثبّتات والمرايا والتوقيع والشيفرة المصدرية (بالصينية).",
          "[صفحة خصوصية ALH Pro](https://alhpro.cn/privacy.html) — المعالجة المحلية وطلبات الشبكة والإعلانات (بالصينية).",
          "[الأسئلة الشائعة لـ ALH Pro](https://alhpro.cn/faq.html) — جدول GPU وإجابات عن السعر والإعلانات (بالصينية).",
          "[صفحة تراخيص ALH Pro](https://alhpro.cn/licenses.html) — GPL-3.0 وتراخيص المكونات الخارجية (بالصينية).",
          "[صفحة ALH Pro Max](https://alhpro.cn/pro.html) — الإصدار المدفوع المعلَن (بالصينية).",
          "[ALH Pro على GitHub](https://github.com/AlLHHH/ALH-Pro) — README وملف ترخيص GPL-3.0 وإشعار حقوق النشر.",
          "[إصدار ALH Pro 1.5.3](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — إصدار Windows بتاريخ 30 ديسمبر 2026.",
          "[ALH Pro Mobile على GitHub](https://github.com/AlLHHH/ALH-Pro-Mobile) — README الخاص بـ Android والترخيص وملاحظة العلامة التجارية.",
          "[إصدار ALH Pro Mobile 1.2.5](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — إصدار Android بتاريخ 1 يناير 2027.",
          "[ALH Pro Max على Steam](https://store.steampowered.com/app/5654960) — الإصدار المدفوع المعلَن."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Upscayl](/ar/power-local-llm/upscayl-review) — أداة مجانية لتكبير الصور على سطح المكتب بالذكاء الاصطناعي المحلي.",
          "[مراجعة Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review) — إحدى عائلات أدوات التكبير التي يذكرها ALH Pro.",
          "[مراجعة chaiNNer](/ar/power-local-llm/chainner-review) — محرر عُقد لربط خطوات التكبير بالذكاء الاصطناعي المحلي.",
          "[مقارنة نماذج LLM المحلية للصور والفيديو](/ar/power-local-llm/local-llm-images-video-compared) — أدوات الصور والفيديو جنبًا إلى جنب.",
          "[الدليل الكامل لبرمجيات LLM المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "originalSource": "https://alhpro.cn"
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Image & Video Generation",
    "heroImage": "/images/alh-pro-review-hero-ko.webp",
    "title": "ALH Pro 리뷰: 무료 오프라인 영상 업스케일러",
    "seoTitle": "ALH Pro 리뷰: 무료 오프라인 영상 업스케일러",
    "intro": "ALH Pro는 Windows와 Android용 무료(GPL-3.0) 도구로, 개발사에 따르면 내 기기의 AI 모델로 영상과 이미지를 확대하고 프레임 레이트를 높입니다. Windows 버전은 배경 제거와 오디오 정리도 지원합니다. 아래에서 다운로드, 설치 방법, 하드웨어, 사용 예, 자주 하는 실수, 가격과 광고, 개인정보, 대안을 다룹니다.",
    "metaDescription": "ALH Pro 리뷰. Windows와 Android에서 오프라인으로 쓰는 무료(GPL-3.0) 영상 업스케일·프레임 보간 도구입니다. 설치 방법, 하드웨어, 광고, 대안을 정리했습니다.",
    "twitterDescription": "ALH Pro 리뷰: Windows와 Android에서 영상 업스케일과 프레임 보간을 무료로, 내 기기에서 처리합니다.",
    "audience": "Windows PC나 Android 스마트폰에서 무료 도구로 영상과 이미지를 확대하거나 클립의 프레임레이트를 높이고 싶고, 개발사가 하드웨어·가격·광고·개인정보 보호에 대해 무엇을 밝히는지 알고 싶은 사용자입니다.",
    "readTime": "8분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ALH Pro review",
    "targetKeywords": [
      "alh pro 리뷰",
      "alh pro 다운로드",
      "alh pro 영상 업스케일러",
      "ai 프레임 보간 windows",
      "무료 로컬 ai 영상 확대",
      "alh pro android"
    ],
    "current_models_mentioned": [
      "Real-ESRGAN",
      "Real-CUGAN",
      "RIFE",
      "waifu2x",
      "BiRefNet",
      "Demucs"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GeForce",
      "AMD Radeon",
      "Vulkan GPU",
      "Android phone"
    ],
    "leadAnswerBlock": "**ALH Pro는 내 Windows PC나 Android 폰에서 영상 업스케일과 프레임 보간을 무료로 해 주며, 개발사에 따르면 처리는 오프라인으로 동작합니다.** 저장소는 GPL-3.0 라이선스이고, 개발사는 이 무료 버전에 계정, 멤버십, 유료 기능이 없다고 밝힙니다. 최신 버전은 Windows 1.5.3(2026년 12월 30일)과 Android 1.2.5(2027년 1월 1일)입니다. Windows 앱에는 광고 카드가 표시되고 웹사이트는 중국어입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "영상을 업로드하지 않고 업스케일하려면 ALH Pro를 써 볼 만한가요?",
        "answer": "네, 내 Windows PC나 Android 폰에서 무료로 업스케일과 프레임 보간을 하고 싶다면 써 볼 만합니다. 개발사에 따르면 처리는 오프라인으로 동작하며 유료 기능이 없습니다. 웹사이트와 문서 대부분은 중국어입니다.",
        "bullets": [
          "개발사에 따르면 모델이 포함된 무료 패키지를 Windows와 Android에서 제공하며, Windows 버전은 배경 제거와 오디오 정리도 합니다.",
          "하드웨어를 확인하세요. Windows 버전은 RAM 8GB와 비디오 메모리 6GB 이상의 NVIDIA 또는 AMD 외장 그래픽을 권장하며, 내장 그래픽도 더 느리게 동작합니다.",
          "Windows에는 광고 카드가 있고, Android에서는 일괄 처리 후 가끔 후원 안내가 나옵니다.",
          "개발사는 “AlL.H”로만 표기되고 회사나 국가가 없으며, Windows 설치 파일에는 상용 코드 서명 인증서가 없습니다."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "ALH Pro 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "ALH Pro란",
        "anchor": "what-is-alh-pro"
      },
      {
        "label": "ALH Pro 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어와 플랫폼",
        "anchor": "hardware"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "pricing"
      },
      {
        "label": "개인정보 보호와 열린 질문",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "결론",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ALH Pro는 Windows와 Android용 무료 도구로, 개발사에 따르면 내 기기에서 AI 모델로 영상과 이미지를 확대하고 프레임을 보간합니다."
          },
          {
            "type": "plain-terms",
            "text": "영상이나 이미지를 추가하고 모델과 확대 배율, 영상의 경우 목표 프레임레이트를 고른 뒤 실행합니다. 개발사에 따르면 소재는 내 기기에 남으며, Windows 버전은 배경 제거와 오디오 정리도 지원합니다."
          }
        ],
        "items": [
          "가격: 개발사에 따르면 무료이며, FAQ에는 회원제·앱 내 결제·유료 기능 잠금이 없다고 적혀 있습니다. 별도 유료판 ALH Pro Max가 Steam에 예고되어 있으나 가격은 없으며, Windows 앱에는 광고 카드가 표시됩니다.",
          "라이선스: 두 GitHub 저장소 모두 GPL-3.0이며, 저장소에 라이선스 파일과 “AlL.H”의 저작권 표시가 있습니다. 개발사에 따르면 포함된 엔진과 모델은 각자의 라이선스를 따릅니다.",
          "개발사가 밝힌 엔진: 확대에 Real-ESRGAN·Real-CUGAN·waifu2x, 프레임 보간에 RIFE, 배경 제거에 BiRefNet·ISNet·U²-Net, 오디오 분리에 Demucs, 인코딩에 FFmpeg를 사용합니다.",
          "개발사가 밝힌 하드웨어: x64 기반 Windows 10 또는 11, RAM 8 GB 이상, 비디오 메모리 6 GB 이상의 전용 GPU 권장, Android 7.0 이상. iOS·macOS·Linux 버전은 없습니다.",
          "버전과 업데이트: GitHub의 Windows 1.5.3(2026년 12월 30일)과 Android 1.2.5(2027년 1월 1일). Windows 저장소는 2026년 8월 30일, Android 저장소는 2026년 12월 20일에 만들어졌습니다.",
          "개발사: 사이트와 저장소에는 “AlL.H”(GitHub 계정 AlLHHH)만 나와 있으며 회사·주소·국가·준거법은 밝혀져 있지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개 자료를 바탕으로 한 리뷰입니다. PromptQuorum은 ALH Pro를 직접 테스트하지 않았습니다. 기능, 속도, 개인정보 동작은 개발사의 설명입니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ALH Pro 받기",
        "content": [
          "**개발사에 따르면 ALH Pro는 Windows와 Android용 무료 다운로드이며, 설치 파일은 GitHub에서 배포됩니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트(중국어)",
            "링크": "[alhpro.cn](https://alhpro.cn)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[ALH Pro 다운로드](https://alhpro.cn/download.html)"
          },
          {
            "항목": "Windows 설치 파일(GitHub)",
            "링크": "[ALH Pro 릴리스](https://github.com/AlLHHH/ALH-Pro/releases/latest)"
          },
          {
            "항목": "Android APK(GitHub)",
            "링크": "[ALH Pro Mobile 릴리스](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/latest)"
          },
          {
            "항목": "소스 코드(Windows)",
            "링크": "[AlLHHH/ALH-Pro](https://github.com/AlLHHH/ALH-Pro)"
          },
          {
            "항목": "소스 코드(Android)",
            "링크": "[AlLHHH/ALH-Pro-Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile)"
          },
          {
            "항목": "ALH Pro Max(예고)",
            "링크": "[Steam의 ALH Pro Max](https://store.steampowered.com/app/5654960)"
          }
        ],
        "note": "개발사에 따르면 Windows 설치 파일은 약 1.8GiB이며 무료 엔진과 모델을 모두 포함하고, 상용 코드 서명 인증서가 없어 Windows에서 “알 수 없는 게시자”가 표시될 수 있습니다. 다운로드 페이지는 gh-proxy.com과 ghproxy.net 미러를 제공하고, README에는 작성자의 Baidu Netdisk 사본도 나와 있습니다. 2027년 1월 1일 기준 다운로드 페이지는 여전히 Windows 1.5.2와 Android 1.2.1을 표시했으며, 더 새로운 파일은 GitHub에 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "ALH Pro"
        ],
        "rows": [
          {
            "항목": "Windows 버전",
            "ALH Pro": "1.5.3 (GitHub 릴리스, 2026년 12월 30일)"
          },
          {
            "항목": "Android 버전",
            "ALH Pro": "1.2.5 (GitHub 릴리스, 2027년 1월 1일)"
          },
          {
            "항목": "저장소 생성일",
            "ALH Pro": "2026년 8월 30일(Windows), 12월 20일(Android)"
          },
          {
            "항목": "라이선스",
            "ALH Pro": "GPL-3.0 (GitHub 저장소)"
          },
          {
            "항목": "운영체제",
            "ALH Pro": "Windows 10 / 11 x64, Android 7.0 이상"
          },
          {
            "항목": "실행 위치(개발사)",
            "ALH Pro": "내 기기에서, 개발사 설명"
          },
          {
            "항목": "오프라인 동작(개발사)",
            "ALH Pro": "처리는 가능, 개발사 설명"
          },
          {
            "항목": "계정(개발사)",
            "ALH Pro": "불필요, 개발사 설명"
          },
          {
            "항목": "가격(개발사)",
            "ALH Pro": "무료, 개발사 설명"
          },
          {
            "항목": "광고(개발사)",
            "ALH Pro": "Windows 앱의 광고 카드, Android의 후원 안내"
          },
          {
            "항목": "유료판",
            "ALH Pro": "ALH Pro Max, Steam 예고"
          },
          {
            "항목": "RAM, Windows(개발사)",
            "ALH Pro": "8 GB 이상, 4K·긴 영상은 16 GB 이상"
          },
          {
            "항목": "GPU, Windows(개발사)",
            "ALH Pro": "전용 GPU, VRAM 6 GB 이상 권장"
          },
          {
            "항목": "Windows 기능(개발사)",
            "ALH Pro": "영상·이미지 업스케일, 보간, 모션 블러, 배경 제거, 오디오"
          },
          {
            "항목": "Android 기능(개발사)",
            "ALH Pro": "이미지·영상 업스케일, 보간, 모션 블러"
          },
          {
            "항목": "사이트 언어(확인)",
            "ALH Pro": "중국어"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-alh-pro",
        "title": "ALH Pro란",
        "content": [
          "**ALH Pro는 AI 모델로 이미지와 영상을 확대하고 영상 프레임레이트를 높이며, Windows에서는 배경 제거와 오디오 정리도 합니다.** 웹사이트는 Windows와 Android용 무료 오픈소스 영상 프레임 보간·영상 해상도 향상·이미지 확대 도구로 소개합니다. 저장소 README에는 Real-ESRGAN과 Real-CUGAN으로 확대하고, Real-RIFE로 프레임을 보간하며, “2컷 1작화”·“3컷 1작화”로 그린 애니메이션을 위한 중복 프레임 제거 옵션이 있다고 나와 있습니다.",
          "영상의 경우 개발사는 2x·3x·4x 업스케일(Windows는 1x 복원 모드 추가), 더 높거나 지정한 프레임 레이트로의 보간, 모션 블러(Windows 1.5.3에 추가, Android에도 있음), H.264 또는 H.265 출력을 안내합니다. 오디오는 Windows 버전에서 노이즈 제거, Demucs 기반 보컬·반주 분리, 낮은 샘플링 레이트 보정, 음량 정규화를 지원합니다. 배경 제거에는 인물, 상품, 애니메이션, 빠른 처리용 모델이 있습니다.",
          "Android 앱은 별도 저장소에 있으며 APK에 모델을 담아 이미지·영상 업스케일, 프레임 보간, 모션 블러를 제공합니다. 1.2.5부터 일괄 처리에서 끝난 항목을 바로 저장합니다. 개발사의 FAQ에 따르면 배경 제거와 오디오 처리는 Windows 전용이며 iOS, macOS, Linux 버전은 없습니다.",
          "개발사는 “AlL.H”로 표기되며 코드는 2023년 11월에 만들어진 GitHub 계정 AlLHHH에 있습니다. 사이트와 저장소에는 회사·주소·국가가 나와 있지 않습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "ALH Pro 설치 방법",
        "content": [
          "**설치는 설치 파일 또는 APK 하나면 됩니다. 개발사에 따르면 무료 엔진과 모델이 포함되어 있어 모델을 따로 받을 필요가 없습니다.**"
        ],
        "numberedItems": [
          "GitHub([Windows](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3), [Android](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5)) 또는 다운로드 페이지에서 설치 파일이나 APK를 받습니다.",
          "파일의 SHA-256을 릴리스 노트의 값과 비교하고, 다르면 설치하지 마세요.",
          "Windows: 트레이 아이콘까지 포함해 ALH Pro를 종료한 뒤 설치 파일을 실행합니다. 관리자 권한 없이 사용자 폴더에 설치되며, “알 수 없는 게시자” 안내를 허용하기 전에 해시를 확인하세요.",
          "Android 7.0 이상: APK를 열고 시스템 안내를 따른 뒤 사용자 약관에 동의합니다. 이전 공식 버전은 삭제하지 말고 덮어 설치합니다.",
          "먼저 몇 초짜리 구간을 처리해 윤곽, 자막, 빠른 움직임을 확인한 다음 전체 파일을 처리합니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어와 플랫폼",
        "content": [
          "**개발사는 x64 기반 Windows 10·11과 Android 7.0 이상을 제시하며 Windows 버전에는 전용 그래픽카드를 권장합니다.** 홈페이지는 4코어 x64 프로세서(6코어 이상 권장), RAM 8 GB 이상(4K나 긴 영상은 16 GB 이상), 비디오 메모리 6 GB 이상의 NVIDIA 또는 AMD 전용 카드를 요구하며, 내장 그래픽이나 전용 카드가 없는 PC도 더 느리지만 실행된다고 설명합니다."
        ],
        "items": [
          "개발사 FAQ의 GPU 지원: RTX 30·40 시리즈와 GTX 16 시리즈는 안정, RTX 50·RTX 20·GTX 10·최신 AMD 카드·Intel Arc는 사용 가능하나 대체 경로를 탈 수 있음, 오래된 GTX와 AMD 카드는 불확실, 내장 그래픽은 느림으로 표시되어 있습니다.",
          "영상 내보내기(개발사 설명): 기본적으로 CPU 소프트웨어 인코딩을 하지 않으며, 사용할 수 있는 하드웨어 인코더(NVENC, AMF, QSV)가 없으면 멈추고 드라이버 업데이트를 요청합니다. 더 느린 CPU 내보내기 설정도 있고 기본값은 꺼짐입니다.",
          "속도: FAQ에는 개발사가 RTX 4060 Laptop GPU에서 측정한 시간이 실려 있으며, 실제 속도는 GPU, 모델, 소재에 따라 달라진다고 설명합니다.",
          "디스크 공간: FAQ는 긴 영상에는 수십 GB의 임시 공간이 필요할 수 있다고 경고합니다. 1.5.0 릴리스 노트에 따르면 지원되는 작업은 이제 메모리에서 디코딩·처리·인코딩하여 중간 프레임 파일을 줄입니다.",
          "Android: 개발사에 따르면 7.0 이상의 휴대전화와 태블릿, ARM64·ARMv7·x86_64를 지원하는 단일 APK, 모델 포함, 일부 ARM64 기기의 NPU 가속을 지원합니다. 안내된 RAM과 GPU 수치는 Windows 버전 기준입니다.",
          "Windows: FAQ와 1.5.3 릴리스 노트에 따르면 Windows 10 버전 2004(빌드 19041) 이상 또는 Windows 11, x64입니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "애니메이션 클립: FAQ의 안내처럼 중복 프레임 제거와 장면 감지를 켠 뒤 2x~4x로 보간합니다.",
          "흐리거나 작은 사진: Android에서 이미지 업스케일 2x로 시작하고 원본에 맞춰 애니메이션 또는 실사 모델을 고릅니다.",
          "상품·인물 누끼(Windows): ISNet 정밀 가장자리 모델로 배경을 지우고 투명 PNG로 내보냅니다.",
          "오래된 음성 녹음(Windows): 8~32kHz 원본에는 샘플링 레이트 업샘플링을 쓰고, 44.1kHz 음악에는 FAQ가 음질 향상 기능을 안내합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "모델 선택 오류: FAQ는 애니메이션과 일러스트에는 Real-CUGAN, 사진과 실사에는 Real-ESRGAN을 권장합니다.",
          "배율이 너무 높음: 4x 업스케일이나 8x 보간은 처리 시간이 크게 늘어납니다. 1x 복원이나 2x부터 시작하세요.",
          "디스크 공간 부족: 긴 영상은 임시 파일이 수십 GB 필요할 수 있으니 임시 폴더를 큰 드라이브로 지정하세요.",
          "소리 없는 결과물: “음소거”가 선택되어 있었거나 원본에 소리가 없습니다.",
          "업데이트 전에 삭제: 덮어 설치하세요. Android에서는 삭제하면 설정과 작업이 지워집니다."
        ],
        "note": "출처: [ALH Pro FAQ](https://alhpro.cn/faq.html)(중국어)."
      },
      "pricing": {
        "id": "pricing",
        "title": "가격과 라이선스",
        "content": [
          "**개발사에 따르면 ALH Pro는 무료입니다. FAQ에는 무료 버전이 완전히 무료이며 오픈소스(GPL-3.0)이고, 가입이나 로그인이 필요 없으며, 회원제·앱 내 결제·유료 잠금 기능이 없다고 적혀 있습니다.** 두 GitHub 저장소에는 GPL-3.0 라이선스 파일이 있고 Windows 저장소에는 “AlL.H”의 저작권 표시가 추가로 있습니다.",
          "Windows 앱에는 광고 카드가 표시됩니다. 개발사의 개인정보 페이지에 따르면 광고 문구와 이미지는 공개 저장소와 미러에서 가져오고, 개인화나 광고주에 대한 정보 전송은 없으며, 카드는 “✕”로 닫을 수 있습니다. 이번 실행에서 광고를 숨기는 설정은 앱을 다시 시작할 때까지만 유지되고 영구 스위치는 없습니다. Android에서는 1.2.0 릴리스 노트에 따르면 일괄 작업이 세 번 성공할 때마다 결과 화면을 닫을 때 후원 안내가 나타날 수 있으며, 일시 중지 옵션이 있습니다.",
          "별도의 유료 버전 ALH Pro Max가 Steam에 예고되어 있습니다. 페이지에는 “출시 예정”이라고 되어 있고 이미지·영상·오디오 도구를 소개하며 가격은 없습니다. 이 리뷰는 Max 버전을 다루지 않습니다.",
          "패키지의 일부는 다른 라이선스를 따릅니다. 개발사에 따르면 포함된 엔진과 모델은 각자의 라이선스(MIT, BSD-3-Clause, Apache-2.0, GPLv3 등)를 따르며, GPL로 빌드한 바이너리를 위해 FFmpeg 소스를 제공합니다. Android 저장소의 상표 안내는 “ALH Pro” 이름과 아이콘을 공식 빌드용으로 유보하고 포크에는 이름 변경을 요구합니다. GPL-3.0에는 재배포 조건이 있으므로 그 조건과 모델 라이선스를 직접 확인하십시오. 이는 법률 자문이 아닙니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보 보호와 열린 질문",
        "content": [
          "**개발사에 따르면 이미지·영상·오디오는 내 기기에서 처리되고 업로드되지 않으며, 계정도 사용 통계도 없습니다.** 개인정보 페이지는 Windows 앱이 파일이나 경로를 보내지 않고, 제3자 분석 SDK를 쓰지 않으며, 읽기 전용 네트워크 요청 세 가지만 보낸다고 밝힙니다. 따져 볼 점은 다음과 같습니다."
        ],
        "items": [
          "개발사가 밝힌 Windows의 세 가지 요청: GitHub에서의 업데이트 확인(대체로 공개 미러), 광고 문구와 이미지, 약 10분마다 가져오는 화면 안내 문구이며, 모두 공개 저장소·CDN·미러에서 가져옵니다. 요청에는 프로그램 식별자와 버전만 담기고, 해당 호스트는 기술적으로 IP 주소를 볼 수 있습니다. 실패한 요청은 무시되고 처리는 계속됩니다.",
          "개발사가 밝힌 Android: 모델은 앱에 포함되어 있고 처리에 인터넷이 필요 없으며 파일은 업로드되지 않습니다. 자동 확인을 켜면 앱은 실행 시와 포그라운드에서 2시간마다 GitHub에 새 버전을 묻고, 업데이트 알림을 끄는 옵션으로 확인을 중단할 수 있습니다.",
          "개발사가 밝힌 로그와 진단: 로그는 기기에 남습니다. Android에서는 공유하기로 선택한 로그에서 파일 이름·경로·링크·계정이 걸러진 뒤 시스템 공유 시트가 열리고, Windows의 진단 패키지는 내보낼 때만 로컬에 저장됩니다.",
          "책임 주체: 개인정보 페이지, 라이선스 페이지, 저장소에는 회사·주소·국가·준거법이 없고 공식 채팅 그룹만 안내하며, 법인이나 개인정보 보호 담당 연락처는 나와 있지 않습니다. 개인정보 페이지는 Windows 1.4.4 이상을 대상으로 합니다.",
          "개인정보 페이지에 따르면 개발사 웹사이트는 제3자 스크립트나 분석 도구를 불러오지 않고 쿠키를 설정하지 않습니다. 홈, 다운로드, 변경 내역 페이지는 릴리스 정보를 api.github.com에 조회하며, 호스팅 업체가 일반적인 접속 기록을 보관할 수 있습니다.",
          "권리와 품질: 처리하는 영상과 오디오의 권리를 갖는 일, 그리고 녹음에 다른 사람의 목소리나 모습이 담긴 경우 그 동의를 받는 일은 사용자의 책임입니다. 이는 법률 자문이 아닙니다. 확대·보간된 프레임에는 원본에 없던 픽셀이 들어 있고, 개발사의 FAQ는 모델을 잘못 고르면 젤리처럼 일렁이는 왜곡이나 흐림이 생길 수 있다고 적고 있으니, 결과를 확인한 뒤에 사용하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ALH Pro와 대안 비교",
        "content": [
          "Upscayl은 디렉터리에 있는 무료 데스크톱 이미지 업스케일러이고, Real-ESRGAN은 ALH Pro가 언급하는 모델 계열 중 하나이며, chaiNNer는 이미지 처리 단계를 이어 붙이는 도구입니다."
        ],
        "columns": [
          "앱",
          "플랫폼",
          "가격 모델과 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "ALH Pro",
            "플랫폼": "Windows, Android",
            "가격 모델과 라이선스": "무료, GPL-3.0",
            "주요 차이": "영상·이미지·오디오, 중국어 사이트"
          },
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "무료, AGPL-3.0",
            "주요 차이": "이미지 전용, Vulkan GPU 필요"
          },
          {
            "앱": "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 모델과 라이선스": "무료, BSD-3-Clause",
            "주요 차이": "명령줄 이미지 업스케일러"
          },
          {
            "앱": "[chaiNNer](/ko/power-local-llm/chainner-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 모델과 라이선스": "무료, GPL-3.0",
            "주요 차이": "이미지 단계용 노드 편집기"
          }
        ],
        "note": "제3자의 기능과 가격은 바뀝니다. 결정하기 전에 각 프로젝트를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ALH Pro는 누가 만드나요?",
            "a": "웹사이트와 GitHub 저장소는 저작권자로 “AlL.H”만 표기하며, 코드는 2023년 11월에 만들어진 GitHub 계정 AlLHHH에 있습니다. 회사·주소·국가는 나와 있지 않고, 개발사는 연락 수단으로 공식 채팅 그룹을 안내합니다."
          },
          {
            "q": "ALH Pro는 로컬에서 실행되나요?",
            "a": "개발사에 따르면 그렇습니다. 홈페이지는 처리가 내 기기에서 이루어지고 오프라인으로 동작한다고 하고, 개인정보 페이지는 파일이 업로드되지 않는다고 합니다. 다만 Windows 앱은 업데이트 정보·광고·안내 문구를 온라인으로 가져오고, Android 앱은 GitHub에서 업데이트를 확인합니다."
          },
          {
            "q": "ALH Pro는 무료인가요?",
            "a": "개발사에 따르면 무료 버전은 GPL-3.0 오픈소스로 무료이며 회원제나 앱 내 결제가 없습니다. Windows 앱에는 광고 카드가 표시됩니다. 별도 유료판 ALH Pro Max가 가격 없이 Steam에 예고되어 있습니다. Android 앱은 일괄 처리 후 후원 안내를 표시할 수 있습니다."
          },
          {
            "q": "성능 좋은 그래픽카드가 필요한가요?",
            "a": "개발사는 Windows 버전에 비디오 메모리 6GB 이상의 NVIDIA 또는 AMD 외장 그래픽을 권장하며, 내장 그래픽도 느리게 동작한다고 설명합니다. 기본 설정에서 영상 내보내기에는 하드웨어 인코더가 필요합니다. 안내된 GPU 수치는 Windows 기준입니다."
          },
          {
            "q": "ALH Pro는 아직 업데이트되나요?",
            "a": "GitHub에 따르면 그렇습니다. Windows 1.5.3은 2026년 12월 30일, Android 1.2.5는 2027년 1월 1일에 공개되었습니다. 프로젝트는 새로 시작한 편으로, 저장소는 2026년 8월 30일과 12월 20일에 만들어졌습니다."
          },
          {
            "q": "파일을 어딘가로 보내나요?",
            "a": "개발사는 보내지 않는다고 합니다. 파일·파일 이름·경로·프레임은 내 기기에 남고, 네트워크 요청은 업데이트 확인, 광고 문구와 이미지, 안내 문구뿐이며 파일이나 기기 데이터는 담기지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Windows PC나 Android 스마트폰에서 영상과 이미지를 확대하거나 프레임을 보간하고 싶고 중국어 문서를 다룰 수 있다면, ALH Pro는 써 볼 만한 무료 선택지로 보입니다. 개발사의 설명대로 파일은 기기에서 처리됩니다.",
          "따져 볼 점: 새 프로젝트(저장소는 2026년 8월과 12월 생성), 회사나 국가를 밝히지 않은 개발사, Windows의 광고 카드와 Android의 후원 안내, 상용 코드 서명 인증서가 없는 Windows 설치 파일, 그리고 업스케일하거나 보간한 영상에는 AI가 만든 디테일이 담긴다는 점입니다. 믿고 쓰기 전에 원본과 비교하세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[ALH Pro 웹사이트](https://alhpro.cn) — 기능, 플랫폼, 시스템 요건(중국어).",
          "[ALH Pro 다운로드 페이지](https://alhpro.cn/download.html) — 설치 파일, 미러, 서명, 소스 코드 안내(중국어).",
          "[ALH Pro 개인정보 페이지](https://alhpro.cn/privacy.html) — 로컬 처리, 네트워크 요청, 광고(중국어).",
          "[ALH Pro FAQ](https://alhpro.cn/faq.html) — GPU 표, 가격과 광고 답변(중국어).",
          "[ALH Pro 라이선스 페이지](https://alhpro.cn/licenses.html) — GPL-3.0과 제3자 구성 요소 라이선스(중국어).",
          "[ALH Pro Max 페이지](https://alhpro.cn/pro.html) — 예고된 유료판(중국어).",
          "[GitHub의 ALH Pro](https://github.com/AlLHHH/ALH-Pro) — README, GPL-3.0 라이선스 파일, 저작권 표시.",
          "[ALH Pro 1.5.3 릴리스](https://github.com/AlLHHH/ALH-Pro/releases/tag/v1.5.3) — 2026년 12월 30일 Windows 릴리스.",
          "[GitHub의 ALH Pro Mobile](https://github.com/AlLHHH/ALH-Pro-Mobile) — Android README, 라이선스, 상표 안내.",
          "[ALH Pro Mobile 1.2.5 릴리스](https://github.com/AlLHHH/ALH-Pro-Mobile/releases/tag/v1.2.5) — 2027년 1월 1일 Android 릴리스.",
          "[Steam의 ALH Pro Max](https://store.steampowered.com/app/5654960) — 예고된 유료판."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Upscayl 리뷰](/ko/power-local-llm/upscayl-review) — 로컬 AI용 무료 데스크톱 이미지 업스케일러.",
          "[Real-ESRGAN 리뷰](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review) — ALH Pro가 언급하는 업스케일러 계열 중 하나.",
          "[chaiNNer 리뷰](/ko/power-local-llm/chainner-review) — 로컬 AI 확대 단계를 이어 붙이는 노드 편집기.",
          "[이미지·영상용 로컬 LLM 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지와 영상 도구를 나란히 비교.",
          "[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    },
    "originalSource": "https://alhpro.cn"
  }
}
