// SeparateVocals Review (browser-based vocal remover and stem splitter: local Standard mode, optional cloud Enhanced HD)
// Slug: separatevocals-review
// Companion to: ultimate-vocal-remover-review, audioghost-ai-review, nextgenup-review
// Sources (all read 2026-12-29, no hands-on testing): separatevocals.com (home incl. how-it-works and technical specs, /pricing, /privacy, /terms, /about, /changelog).
// HQ NOT stated on any page (no company, address or country) -> no flag. No founder badge. Prices are vendor-billed US dollars (allowlisted for local currency).
// Fact file: docs/name-search-facts/separatevocals.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://separatevocals.com/",
    "nugget": {
      "angle": "free vocal remover that runs in your browser, no upload",
      "fact": "SeparateVocals’ free Standard mode splits a song into vocals and instrumental inside your own browser tab, for files up to 5 minutes with no sign-up, and the maker says no audio is uploaded in that mode.",
      "sourceUrl": "https://separatevocals.com/",
      "readDate": "2026-12-29"
    },
    "title": "SeparateVocals Review: Free Vocal Remover That Runs in Your Browser",
    "seoTitle": "SeparateVocals Review: Free Browser Vocal Remover",
    "intro": "SeparateVocals is a web app that splits a song or a video soundtrack into vocals and instrumental. By the maker’s account its free Standard mode does the work inside your own browser tab, with no upload and no sign-up, for files up to 5 minutes. An optional paid cloud mode, Enhanced HD, adds 4-stem splitting. The latest release is v1.5, dated 17 December 2026 on the maker’s [changelog](https://separatevocals.com/changelog). PromptQuorum read the maker’s pages on 29 December 2026 and has not run the tool or listened to its output.",
    "metaDescription": "SeparateVocals review: free browser vocal remover. Standard mode runs in your tab up to 5 min; the Enhanced HD cloud mode adds 4 stems. Prices and limits.",
    "twitterDescription": "SeparateVocals removes vocals from a song in your browser tab, free up to 5 minutes. An optional cloud mode adds 4 stems.",
    "audience": "Singers, musicians and video makers who want a quick vocal remover or karaoke track and need to know what runs in the browser and what is uploaded.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SeparateVocals review",
    "targetKeywords": [
      "separatevocals review",
      "separatevocals",
      "vocal remover in browser",
      "free vocal remover no upload",
      "ai stem splitter online",
      "karaoke maker browser",
      "offline vocal remover"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**SeparateVocals removes vocals from a song or video in your browser, free for files up to 5 minutes and, by the maker’s account, without uploading the audio.** **An optional paid cloud mode, Enhanced HD, is the only way to get 4 stems, and it does upload your file.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does SeparateVocals upload my song?",
        "answer": "Not in Standard mode, according to the maker: decoding, separation and export run inside your browser tab. Enhanced HD is a separate, optional cloud mode that does upload the file; the maker says uploads are deleted after 7 days and finished stems after 30 days.",
        "bullets": [
          "Free Standard mode for tracks up to 5 minutes, no sign-up, says the maker.",
          "Exports Vocals and Instrumental stems as 16-bit WAV or 320 kbps MP3.",
          "4 stems (Vocals, Drums, Bass, Other) only in the paid cloud mode.",
          "Web app for Windows, macOS, Linux, iPhone and Android; nothing to install."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Use SeparateVocals",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is SeparateVocals?",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Maker Describes",
        "anchor": "key-features"
      },
      {
        "label": "Requirements and Limits",
        "anchor": "requirements"
      },
      {
        "label": "Prices and Licence",
        "anchor": "licences"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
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
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SeparateVocals is a web app that splits a song or video into a vocals stem and an instrumental stem, with a free Standard mode that the maker says runs inside your browser and an optional paid cloud mode."
          },
          {
            "type": "plain-terms",
            "text": "You open a web page, pick a file from your device and get two audio files back; for tracks up to 5 minutes the maker says the work happens on your own computer or phone instead of on a server."
          }
        ],
        "items": [
          "Maintenance: version 1.5, dated 17 December 2026 on the maker’s changelog, so no stale-project warning applies.",
          "Two modes: Standard runs in the browser, Enhanced HD runs in the maker’s cloud and also offers 4 stems.",
          "Platforms: a current browser on Windows, macOS, Linux, iPhone or Android; there is no downloadable app.",
          "Prices: Standard mode is free up to 5 minutes; subscriptions and minute packs for longer tracks and Enhanced HD are billed in US dollars."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s home, pricing, privacy, terms, about and changelog pages, read on 29 December 2026. PromptQuorum has not run SeparateVocals, listened to its output or watched its network traffic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Use SeparateVocals",
        "content": "**Check four things first: which mode you are in, how long your track is, which device you use and who runs the service.**",
        "items": [
          "Not said up front: the headline says “free” and “zero uploads”, but that applies to Standard mode and to tracks up to 5 minutes; longer tracks, 4 stems and the cloud mode need a subscription or minute pack (see Prices and Licence).",
          "Phones use a lighter method: per the maker’s [privacy policy](https://separatevocals.com/privacy), desktop browsers with WebGPU run a neural model, while mobile and other browsers use spectral separation, and the home page warns it can leave audible vocal traces with centred instruments or heavy reverb.",
          "Limits named by the maker: one track at a time, no YouTube or streaming links, no live microphone or call processing, and video is split into audio stems without being put back into a video file.",
          "Reasons for care: the [terms](https://separatevocals.com/terms) say to process only recordings you own or have permission to edit, and the pages name no company, address or country.",
          "Alternatives: [Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review) is a free, open-source desktop app; [AudioGhost](/power-local-llm/audioghost-ai-review) removes or keeps a sound you describe."
        ],
        "note": "Read on 29 December 2026."
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "What Is SeparateVocals?",
        "content": [
          "**SeparateVocals is a browser-based vocal remover and stem splitter that returns a Vocals stem and an Instrumental stem from an audio or video file.** You drop a file on the page, listen to both stems side by side, adjust separation strength, bass cut-off and vocal high-cut in a tuning drawer, and download the result.",
          "The [about page](https://separatevocals.com/about) calls it “an independent web audio tool” and names no company, address or country; the only contact given is an email address. The changelog starts with a public launch on 25 November 2026 and lists releases 1.2 to 1.5 in the following weeks, so the tool is about a month old."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**SeparateVocals is used in the browser; there is nothing to download or install.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Web app",
            "Details": "[Open SeparateVocals](https://separatevocals.com): a current browser on Windows, macOS, Linux, iPhone (Safari) or Android (Chrome), per the maker"
          },
          {
            "Item": "Website",
            "Details": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "Item": "Pricing",
            "Details": "[Pricing page](https://separatevocals.com/pricing)"
          },
          {
            "Item": "Version history",
            "Details": "[Changelog](https://separatevocals.com/changelog): v1.5 on 17 December 2026"
          },
          {
            "Item": "Source code",
            "Details": "None found"
          },
          {
            "Item": "Privacy policy",
            "Details": "[SeparateVocals privacy policy](https://separatevocals.com/privacy), last updated 26 November 2026"
          }
        ],
        "note": "Version 1.5, read on 29 December 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Maker Describes",
        "content": "**These functions come from the maker’s pages; none has been tested here.**",
        "items": [
          "**Two stems in Standard mode:** a Vocals stem and an Instrumental stem, with Instrumental, Vocals and Original playback modes and stem faders.",
          "**Tuning drawer:** separation strength (40 to 100%, default 82%), bass preserve cut-off (80 to 400 Hz, default 180 Hz) and vocal high-cut (3,000 to 14,000 Hz, default 7,500 Hz), with re-separation without reloading the file.",
          "**Export:** 16-bit stereo WAV or 320 kbps MP3 in Standard mode; 320 kbps stereo MP3 stems in Enhanced HD.",
          "**Inputs:** MP3, WAV, FLAC, M4A, OGG, AAC, WEBM, MP4, MOV, MKV and AVI files up to 500 MB. For video it exports audio stems and does not put the audio back into a video file.",
          "**Enhanced HD (cloud):** 2 stems or 4 stems (Vocals, Drums, Bass, Other) for tracks up to 20 minutes, which the maker recommends for mono, live-room and heavy-reverb recordings.",
          "**Preview:** a free 30-second preview of a track in both modes, and sample tracks to try."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements and Limits",
        "content": "**SeparateVocals needs a current browser and a file on your device; a desktop browser with WebGPU gets the neural model, other devices get a lighter method.**",
        "items": [
          "Desktop browsers with WebGPU: Standard mode runs the Kim Vocal 2 model (MDX-Net, ONNX) in the browser after a one-time download that the privacy policy calls a read-only cache.",
          "Phones and browsers without WebGPU: Standard mode uses a 2048-point spectral separation (STFT through the Web Audio API) instead of a neural model, per the privacy policy and terms; on a phone Standard mode is capped at 15 minutes.",
          "Length: Standard mode is free up to 5 minutes, and longer tracks need a Weekly or Monthly subscription. Enhanced HD takes tracks up to 20 minutes.",
          "File size: up to 500 MB per file.",
          "One track at a time: the maker says the workspace has no batch queue.",
          "Local files only: YouTube and Spotify links and DRM-protected downloads cannot be opened.",
          "Not for live use: the maker says it processes recorded files, not microphone input or calls.",
          "Quality: the terms say mono recordings, low-bitrate streams and heavy reverb may leave residual artefacts, and PromptQuorum measured nothing."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Prices and Licence",
        "content": "**Standard mode is free up to 5 minutes; everything beyond that is paid, in US dollars.**",
        "items": [
          "**Free:** Standard mode for tracks up to 5 minutes with no sign-up, a free 30-second preview in both modes, and 2 free Enhanced HD minutes when you sign up.",
          "**Weekly:** US$4.90 per week (listed as 17% off a regular US$5.90) with unlimited Standard length and 120 Enhanced HD minutes per week.",
          "**Monthly:** US$14.99 per month (listed as 25% off a regular US$19.90) with unlimited Standard length and 500 Enhanced HD minutes per month.",
          "**Pay As You Go:** 60, 180 or 500 minutes for US$4.90, US$9.90 or US$19.90; minutes do not expire. A 2-stem track uses 1 minute per minute and a 4-stem track 2. The pricing page lists local wallets such as Pix, KakaoPay, PayPay, Alipay and WeChat Pay for one-time packs, depending on region.",
          "**Subscriptions renew automatically** until you cancel under Dashboard, Billing, and unused subscription minutes do not roll over. Payments run through Waffo as merchant of record, per the pricing page.",
          "**Your music:** the maker says it claims no rights over your files and never uses them to train AI; the terms ask you to process only recordings you own or may edit.",
          "**The tool itself:** a closed web service; no licence text and no source code were found, and the terms offer it “as is”. The maker names Kim Vocal 2 and Demucs as its models; PromptQuorum did not check their licences."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Prices are the maker’s listed US dollar prices on 29 December 2026 and can change. This summarises what the pages say; it is not legal advice."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per the maker, Standard mode decodes, separates and exports audio inside your browser tab and uploads nothing, while Enhanced HD uploads the file to the maker’s cloud.** The [privacy policy](https://separatevocals.com/privacy) says Enhanced HD uploads are encrypted in transit, never used for AI training and deleted automatically after 7 days, and finished stems after 30 days.",
          "The maker invites you to check this yourself: its [about page](https://separatevocals.com/about) suggests watching the Network tab in your browser’s developer tools, or disconnecting from Wi-Fi after the page has loaded.",
          "Other data flows named in the policy: PVUV.ai page-view analytics on public pages, which you can switch off under Cookie settings; fonts loaded from Google Fonts; and an account email plus billing records if you sign in or buy minutes. The page and the model must load once, so “offline” means after the first load."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This comes from reading the maker’s pages, not from monitoring network traffic."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Ultimate Vocal Remover](/power-local-llm/ultimate-vocal-remover-review)",
            "Platforms": "Windows, macOS",
            "Price / license": "Free / MIT (app code)",
            "Key difference": "Desktop app that runs on your computer; no web page or minute packs"
          },
          {
            "App": "[AudioGhost](/power-local-llm/audioghost-ai-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT (app)",
            "Key difference": "Removes or keeps one sound you describe in words"
          },
          {
            "App": "[NextGenUp](/power-local-llm/nextgenup-review)",
            "Platforms": "macOS, Windows, Linux, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Toolbox with a vocal splitter and audio cleaning; built around image and video upscaling"
          }
        ],
        "note": "These are related audio tools, not identical products. None was tested against SeparateVocals."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does SeparateVocals work offline?",
            "a": "Not as an installed app. The page and the model have to load first; after that the maker says Standard mode runs in the browser, and its about page suggests disconnecting from Wi-Fi after page load to check. PromptQuorum did not test this."
          },
          {
            "q": "Can it split a song into drums and bass?",
            "a": "Only in Enhanced HD, the paid cloud mode, which offers 4 stems: Vocals, Drums, Bass and Other. Standard mode gives Vocals and Instrumental."
          },
          {
            "q": "Which files does it open?",
            "a": "MP3, WAV, FLAC, M4A, OGG, AAC and WEBM audio, and MP4, MOV, MKV and AVI video, up to 500 MB. It does not open YouTube or streaming links."
          },
          {
            "q": "Does it work on an iPhone or Android phone?",
            "a": "Yes, in Safari on iPhone and Chrome on Android, per the maker, with a 15-minute cap in Standard mode and the lighter spectral method instead of the neural model."
          },
          {
            "q": "Can I use the stems commercially?",
            "a": "The maker says it claims no rights over your files, but its terms say to process only recordings you own or have permission to edit, so the rights to the original recording still decide. This is general information, not legal advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SeparateVocals is a quick, recently updated way to make a karaoke or acapella track without installing anything, and the maker says the free Standard mode keeps your audio in the browser for files up to 5 minutes. The mode matters more than the price: the phone and fallback method is lighter than the desktop model, 4 stems need the paid cloud mode that does upload your file, and the pages name no company or country. PromptQuorum has not listened to the output, so try the free 30-second preview before you rely on it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SeparateVocals home page](https://separatevocals.com) and [pricing page](https://separatevocals.com/pricing), read 29 December 2026.",
          "[Changelog](https://separatevocals.com/changelog) and [about page](https://separatevocals.com/about), read 29 December 2026.",
          "[Privacy policy](https://separatevocals.com/privacy) and [terms of service](https://separatevocals.com/terms), both last updated 26 November 2026 and read 29 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ultimate Vocal Remover Review](/power-local-llm/ultimate-vocal-remover-review) — free desktop app for stem separation.",
          "[AudioGhost Review](/power-local-llm/audioghost-ai-review) — remove or keep a sound you describe.",
          "[NextGenUp Review](/power-local-llm/nextgenup-review) — toolbox with a vocal splitter and audio cleaning.",
          "[Best Local AI Music and Audio Apps](/power-local-llm/best-local-ai-music-audio-apps) — picks by job.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "SeparateVocals Review: Free Vocal Remover That Runs in Your Browser",
      "description": "SeparateVocals review: free browser vocal remover. Standard mode runs in your tab up to 5 min; the Enhanced HD cloud mode adds 4 stems. Prices and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/separatevocals-review",
      "inLanguage": "en",
      "datePublished": "2026-12-29",
      "dateModified": "2026-12-29",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Singers, musicians and video makers who want a free vocal remover"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "SeparateVocals"
        },
        {
          "@type": "Thing",
          "name": "Vocal removal"
        },
        {
          "@type": "Thing",
          "name": "Stem separation"
        },
        {
          "@type": "Thing",
          "name": "Karaoke tracks"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/separatevocals-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "SeparateVocals Review",
          "item": "https://www.promptquorum.com/power-local-llm/separatevocals-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "title": "SeparateVocals Review: kostenloser Vokalentferner im Browser",
    "seoTitle": "SeparateVocals Review: Vokalentferner im Browser",
    "intro": "SeparateVocals ist eine Web-App, die einen Song oder eine Video-Tonspur in Gesang und Instrumental trennt. Laut Hersteller arbeitet der kostenlose Standard-Modus im eigenen Browser-Tab, ohne Upload und ohne Anmeldung, bei Dateien bis 5 Minuten. Ein optionaler kostenpflichtiger Cloud-Modus, Enhanced HD, trennt zusätzlich in 4 Stems. Die aktuelle Version ist v1.5 vom 17. Dezember 2026 laut [Changelog](https://separatevocals.com/changelog) des Herstellers. PromptQuorum hat die Seiten des Herstellers am 29. Dezember 2026 gelesen und das Tool weder ausgeführt noch das Ergebnis angehört.",
    "metaDescription": "SeparateVocals Review: Vokalentferner im Browser. Standard bis 5 Min. im Tab, Cloud-Modus Enhanced HD mit 4 Stems. Preise und Grenzen im Überblick.",
    "twitterDescription": "SeparateVocals entfernt den Gesang aus einem Song im Browser-Tab, kostenlos bis 5 Minuten. Ein optionaler Cloud-Modus liefert 4 Stems.",
    "audience": "Für Sängerinnen, Sänger, Musiker und Videomacher, die schnell Gesang entfernen oder einen Karaoke-Track erstellen wollen und wissen müssen, was im Browser läuft und was hochgeladen wird.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SeparateVocals Review",
    "targetKeywords": [
      "separatevocals review",
      "separatevocals",
      "vocal remover browser",
      "gesang entfernen kostenlos ohne upload",
      "ki stem splitter online",
      "karaoke erstellen browser",
      "vocal remover offline"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**SeparateVocals entfernt den Gesang aus einem Song oder Video im Browser, kostenlos für Dateien bis 5 Minuten und laut Hersteller ohne Upload des Audios.** **Ein optionaler kostenpflichtiger Cloud-Modus, Enhanced HD, ist der einzige Weg zu 4 Stems, und er lädt Ihre Datei hoch.**",
    "quickAnswerTop": {
      "de": {
        "question": "Lädt SeparateVocals meinen Song hoch?",
        "answer": "Im Standard-Modus laut Hersteller nicht: Dekodieren, Trennen und Export laufen in Ihrem Browser-Tab. Enhanced HD ist ein eigener, optionaler Cloud-Modus, der die Datei hochlädt; laut Hersteller werden Uploads nach 7 Tagen und fertige Stems nach 30 Tagen gelöscht.",
        "bullets": [
          "Kostenloser Standard-Modus für Titel bis 5 Minuten, laut Hersteller ohne Anmeldung.",
          "Exportiert Vocals- und Instrumental-Stems als 16-Bit-WAV oder MP3 mit 320 kbit/s.",
          "4 Stems (Vocals, Drums, Bass, Other) nur im kostenpflichtigen Cloud-Modus.",
          "Web-App für Windows, macOS, Linux, iPhone und Android; nichts zu installieren."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Nutzung von SeparateVocals",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist SeparateVocals?",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Hersteller",
        "anchor": "key-features"
      },
      {
        "label": "Voraussetzungen und Grenzen",
        "anchor": "requirements"
      },
      {
        "label": "Preise und Lizenz",
        "anchor": "licences"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SeparateVocals ist eine Web-App, die einen Song oder ein Video in einen Vocals-Stem und einen Instrumental-Stem trennt, mit einem kostenlosen Standard-Modus, der laut Hersteller im Browser läuft, und einem optionalen kostenpflichtigen Cloud-Modus."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen eine Webseite, wählen eine Datei von Ihrem Gerät und erhalten zwei Audiodateien zurück; bei Titeln bis 5 Minuten rechnet laut Hersteller Ihr eigener Computer oder Ihr Handy statt eines Servers."
          }
        ],
        "items": [
          "Pflege: Version 1.5 vom 17. Dezember 2026 laut Changelog des Herstellers, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Zwei Modi: Standard läuft im Browser, Enhanced HD läuft in der Cloud des Herstellers und bietet auch 4 Stems.",
          "Plattformen: ein aktueller Browser unter Windows, macOS, Linux, iPhone oder Android; es gibt keine herunterladbare App.",
          "Preise: Der Standard-Modus ist bis 5 Minuten kostenlos; Abos und Minutenpakete für längere Titel und Enhanced HD werden in US-Dollar abgerechnet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Review beruht auf den Seiten des Herstellers zu Start, Preisen, Datenschutz, Nutzungsbedingungen, Über uns und Changelog, gelesen am 29. Dezember 2026. PromptQuorum hat SeparateVocals weder ausgeführt noch das Ergebnis angehört oder den Netzwerkverkehr beobachtet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Nutzung von SeparateVocals",
        "content": "**Prüfen Sie zuerst vier Dinge: welchen Modus Sie nutzen, wie lang Ihr Titel ist, welches Gerät Sie verwenden und wer den Dienst betreibt.**",
        "items": [
          "Nicht auf den ersten Blick gesagt: Die Überschrift verspricht „kostenlos“ und „keine Uploads“, das gilt aber nur für den Standard-Modus und für Titel bis 5 Minuten; längere Titel, 4 Stems und der Cloud-Modus brauchen ein Abo oder ein Minutenpaket (siehe Preise und Lizenz).",
          "Handys nutzen ein einfacheres Verfahren: Laut [Datenschutzerklärung](https://separatevocals.com/privacy) führen Desktop-Browser mit WebGPU ein neuronales Modell aus, mobile und andere Browser nutzen eine spektrale Trennung, und die Startseite warnt, dass bei mittig liegenden Instrumenten oder viel Hall hörbare Gesangsreste bleiben können.",
          "Vom Hersteller genannte Grenzen: ein Titel nach dem anderen, keine YouTube- oder Streaming-Links, keine Live-Verarbeitung von Mikrofon oder Anrufen, und Videos werden in Audio-Stems getrennt, ohne dass der Ton wieder in eine Videodatei zurückgeschrieben wird.",
          "Gründe für Vorsicht: Die [Nutzungsbedingungen](https://separatevocals.com/terms) verlangen, nur Aufnahmen zu verarbeiten, die Sie besitzen oder bearbeiten dürfen, und die Seiten nennen weder Firma noch Adresse noch Land.",
          "Alternativen: [Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review) ist eine kostenlose Open-Source-Desktop-App; [AudioGhost](/de/power-local-llm/audioghost-ai-review) entfernt oder behält ein beschriebenes Geräusch."
        ],
        "note": "Gelesen am 29. Dezember 2026."
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "Was ist SeparateVocals?",
        "content": [
          "**SeparateVocals ist ein browserbasierter Vokalentferner und Stem-Splitter, der aus einer Audio- oder Videodatei einen Vocals-Stem und einen Instrumental-Stem liefert.** Sie ziehen eine Datei auf die Seite, hören beide Stems nebeneinander, stellen Trennstärke, Bass-Grenzfrequenz und Gesangs-Höhenbegrenzung in einer Feineinstellung ein und laden das Ergebnis herunter.",
          "Die [Über-uns-Seite](https://separatevocals.com/about) nennt es „ein unabhängiges Web-Audio-Tool“ und nennt weder Firma noch Adresse noch Land; als Kontakt ist nur eine E-Mail-Adresse angegeben. Der Changelog beginnt mit dem öffentlichen Start am 25. November 2026 und führt in den folgenden Wochen die Versionen 1.2 bis 1.5 auf, das Tool ist also etwa einen Monat alt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": "**SeparateVocals wird im Browser genutzt; es gibt nichts herunterzuladen oder zu installieren.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Web-App",
            "Angaben": "[SeparateVocals öffnen](https://separatevocals.com): ein aktueller Browser unter Windows, macOS, Linux, iPhone (Safari) oder Android (Chrome), laut Hersteller"
          },
          {
            "Punkt": "Website",
            "Angaben": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "Punkt": "Preise",
            "Angaben": "[Preisseite](https://separatevocals.com/pricing)"
          },
          {
            "Punkt": "Versionsverlauf",
            "Angaben": "[Changelog](https://separatevocals.com/changelog): v1.5 vom 17. Dezember 2026"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "Keiner gefunden"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[Datenschutzerklärung von SeparateVocals](https://separatevocals.com/privacy), zuletzt aktualisiert am 26. November 2026"
          }
        ],
        "note": "Version 1.5, gelesen am 29. Dezember 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": "**Diese Funktionen stammen von den Seiten des Herstellers; keine wurde hier getestet.**",
        "items": [
          "**Zwei Stems im Standard-Modus:** ein Vocals-Stem und ein Instrumental-Stem, mit Wiedergabemodi Instrumental, Vocals und Original sowie Stem-Fadern.",
          "**Feineinstellung:** Trennstärke (40 bis 100 %, Standard 82 %), Bass-Grenzfrequenz (80 bis 400 Hz, Standard 180 Hz) und Gesangs-Höhenbegrenzung (3.000 bis 14.000 Hz, Standard 7.500 Hz), mit erneuter Trennung ohne Neuladen der Datei.",
          "**Export:** 16-Bit-Stereo-WAV oder MP3 mit 320 kbit/s im Standard-Modus; Stereo-MP3-Stems mit 320 kbit/s in Enhanced HD.",
          "**Eingaben:** MP3, WAV, FLAC, M4A, OGG, AAC, WEBM, MP4, MOV, MKV und AVI bis 500 MB. Bei Videos werden Audio-Stems exportiert; der Ton wird nicht wieder in eine Videodatei geschrieben.",
          "**Enhanced HD (Cloud):** 2 oder 4 Stems (Vocals, Drums, Bass, Other) für Titel bis 20 Minuten, laut Hersteller empfohlen für Mono-, Live- und stark verhallte Aufnahmen.",
          "**Vorschau:** eine kostenlose 30-Sekunden-Vorschau eines Titels in beiden Modi sowie Beispieltitel zum Ausprobieren."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen und Grenzen",
        "content": "**SeparateVocals braucht einen aktuellen Browser und eine Datei auf Ihrem Gerät; ein Desktop-Browser mit WebGPU bekommt das neuronale Modell, andere Geräte ein einfacheres Verfahren.**",
        "items": [
          "Desktop-Browser mit WebGPU: Der Standard-Modus führt das Modell Kim Vocal 2 (MDX-Net, ONNX) im Browser aus, nach einem einmaligen Download, den die Datenschutzerklärung als schreibgeschützten Cache bezeichnet.",
          "Handys und Browser ohne WebGPU: Der Standard-Modus nutzt laut Datenschutzerklärung und Nutzungsbedingungen eine spektrale Trennung mit 2048 Punkten (STFT über die Web Audio API) statt eines neuronalen Modells; auf dem Handy ist der Standard-Modus auf 15 Minuten begrenzt.",
          "Länge: Der Standard-Modus ist bis 5 Minuten kostenlos, längere Titel brauchen ein Wochen- oder Monatsabo. Enhanced HD nimmt Titel bis 20 Minuten.",
          "Dateigröße: bis 500 MB pro Datei.",
          "Ein Titel nach dem anderen: Laut Hersteller gibt es keine Stapelverarbeitung.",
          "Nur lokale Dateien: YouTube- und Spotify-Links sowie DRM-geschützte Downloads lassen sich nicht öffnen.",
          "Nicht für Live-Einsatz: Laut Hersteller verarbeitet es aufgenommene Dateien, keine Mikrofoneingabe und keine Anrufe.",
          "Qualität: Laut Nutzungsbedingungen können Mono-Aufnahmen, Streams mit niedriger Bitrate und viel Hall Rückstände hinterlassen; PromptQuorum hat nichts gemessen."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Preise und Lizenz",
        "content": "**Der Standard-Modus ist bis 5 Minuten kostenlos; alles darüber hinaus kostet Geld, in US-Dollar.**",
        "items": [
          "**Kostenlos:** Standard-Modus für Titel bis 5 Minuten ohne Anmeldung, eine kostenlose 30-Sekunden-Vorschau in beiden Modi und 2 kostenlose Enhanced-HD-Minuten bei der Anmeldung.",
          "**Wöchentlich:** 4,90 US-Dollar pro Woche (als 17 % Rabatt auf regulär 5,90 US-Dollar angegeben) mit unbegrenzter Standard-Länge und 120 Enhanced-HD-Minuten pro Woche.",
          "**Monatlich:** 14,99 US-Dollar pro Monat (als 25 % Rabatt auf regulär 19,90 US-Dollar angegeben) mit unbegrenzter Standard-Länge und 500 Enhanced-HD-Minuten pro Monat.",
          "**Pay As You Go:** 60, 180 oder 500 Minuten für 4,90, 9,90 oder 19,90 US-Dollar; die Minuten verfallen nicht. Ein 2-Stem-Titel verbraucht 1 Minute pro Minute, ein 4-Stem-Titel 2. Die Preisseite nennt je nach Region lokale Wallets wie Pix, KakaoPay, PayPay, Alipay und WeChat Pay für Einmalpakete.",
          "**Abos verlängern sich automatisch**, bis Sie unter Dashboard, Billing kündigen, und nicht genutzte Abo-Minuten werden nicht übertragen. Die Zahlung läuft laut Preisseite über Waffo als Merchant of Record.",
          "**Ihre Musik:** Laut Hersteller erhebt er keine Rechte an Ihren Dateien und nutzt sie nie zum KI-Training; die Nutzungsbedingungen verlangen, nur Aufnahmen zu verarbeiten, die Sie besitzen oder bearbeiten dürfen.",
          "**Das Tool selbst:** ein geschlossener Webdienst; weder ein Lizenztext noch Quellcode wurde gefunden, und die Nutzungsbedingungen bieten ihn „wie besehen“ an. Der Hersteller nennt Kim Vocal 2 und Demucs als Modelle; PromptQuorum hat deren Lizenzen nicht geprüft."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Preise sind die vom Hersteller am 29. Dezember 2026 genannten US-Dollar-Preise und können sich ändern. Das fasst zusammen, was die Seiten sagen; es ist keine Rechtsberatung."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Hersteller dekodiert, trennt und exportiert der Standard-Modus das Audio in Ihrem Browser-Tab und lädt nichts hoch, während Enhanced HD die Datei in die Cloud des Herstellers hochlädt.** Die [Datenschutzerklärung](https://separatevocals.com/privacy) sagt, Enhanced-HD-Uploads würden verschlüsselt übertragen, nie für KI-Training genutzt und nach 7 Tagen automatisch gelöscht, fertige Stems nach 30 Tagen.",
          "Der Hersteller lädt dazu ein, das selbst zu prüfen: Seine [Über-uns-Seite](https://separatevocals.com/about) schlägt vor, den Netzwerk-Tab der Entwicklerwerkzeuge des Browsers zu beobachten oder nach dem Laden der Seite das WLAN zu trennen.",
          "Weitere in der Erklärung genannte Datenflüsse: PVUV.ai-Seitenaufruf-Analytik auf öffentlichen Seiten, die Sie unter Cookie-Einstellungen abschalten können; Schriften von Google Fonts; und eine Konto-E-Mail samt Abrechnungsdaten, wenn Sie sich anmelden oder Minuten kaufen. Seite und Modell müssen einmal geladen werden, „offline“ heißt also nach dem ersten Laden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das beruht auf dem Lesen der Seiten des Herstellers, nicht auf einer Messung des Netzwerkverkehrs."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Ultimate Vocal Remover](/de/power-local-llm/ultimate-vocal-remover-review)",
            "Plattformen": "Windows, macOS",
            "Preis / Lizenz": "Kostenlos / MIT (App-Code)",
            "Wichtigster Unterschied": "Desktop-App, die auf Ihrem Rechner läuft; keine Webseite, keine Minutenpakete"
          },
          {
            "App": "[AudioGhost](/de/power-local-llm/audioghost-ai-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT (App)",
            "Wichtigster Unterschied": "Entfernt oder behält ein in Worten beschriebenes Geräusch"
          },
          {
            "App": "[NextGenUp](/de/power-local-llm/nextgenup-review)",
            "Plattformen": "macOS, Windows, Linux, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Toolbox mit Gesangstrenner und Audio-Reinigung; ausgelegt auf Bild- und Video-Upscaling"
          }
        ],
        "note": "Das sind verwandte Audio-Tools, keine gleichen Produkte. Keines wurde gegen SeparateVocals getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Funktioniert SeparateVocals offline?",
            "a": "Nicht als installierte App. Seite und Modell müssen zuerst geladen werden; danach läuft der Standard-Modus laut Hersteller im Browser, und die Über-uns-Seite schlägt zur Kontrolle vor, nach dem Laden das WLAN zu trennen. PromptQuorum hat das nicht getestet."
          },
          {
            "q": "Kann es einen Song in Drums und Bass trennen?",
            "a": "Nur in Enhanced HD, dem kostenpflichtigen Cloud-Modus, der 4 Stems bietet: Vocals, Drums, Bass und Other. Der Standard-Modus liefert Vocals und Instrumental."
          },
          {
            "q": "Welche Dateien öffnet es?",
            "a": "Audio als MP3, WAV, FLAC, M4A, OGG, AAC und WEBM sowie Video als MP4, MOV, MKV und AVI, bis 500 MB. YouTube- oder Streaming-Links öffnet es nicht."
          },
          {
            "q": "Funktioniert es auf iPhone oder Android-Handy?",
            "a": "Ja, laut Hersteller in Safari auf dem iPhone und Chrome auf Android, mit 15 Minuten Obergrenze im Standard-Modus und dem einfacheren spektralen Verfahren statt des neuronalen Modells."
          },
          {
            "q": "Darf ich die Stems kommerziell nutzen?",
            "a": "Laut Hersteller erhebt er keine Rechte an Ihren Dateien, doch seine Nutzungsbedingungen verlangen, nur Aufnahmen zu verarbeiten, die Sie besitzen oder bearbeiten dürfen; entscheidend bleiben also die Rechte an der Originalaufnahme. Das ist allgemeine Information, keine Rechtsberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "SeparateVocals ist ein schneller, kürzlich aktualisierter Weg zu einem Karaoke- oder Acapella-Track ohne Installation, und laut Hersteller behält der kostenlose Standard-Modus Ihr Audio bei Dateien bis 5 Minuten im Browser. Der Modus zählt mehr als der Preis: Das Verfahren für Handys und den Ausweichfall ist einfacher als das Desktop-Modell, 4 Stems brauchen den kostenpflichtigen Cloud-Modus, der Ihre Datei hochlädt, und die Seiten nennen weder Firma noch Land. PromptQuorum hat das Ergebnis nicht angehört; probieren Sie die kostenlose 30-Sekunden-Vorschau, bevor Sie sich darauf verlassen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Startseite von SeparateVocals](https://separatevocals.com) und [Preisseite](https://separatevocals.com/pricing), gelesen am 29. Dezember 2026.",
          "[Changelog](https://separatevocals.com/changelog) und [Über-uns-Seite](https://separatevocals.com/about), gelesen am 29. Dezember 2026.",
          "[Datenschutzerklärung](https://separatevocals.com/privacy) und [Nutzungsbedingungen](https://separatevocals.com/terms), beide zuletzt aktualisiert am 26. November 2026 und gelesen am 29. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Ultimate Vocal Remover Review](/de/power-local-llm/ultimate-vocal-remover-review) — kostenlose Desktop-App zur Stem-Trennung.",
          "[AudioGhost Review](/de/power-local-llm/audioghost-ai-review) — ein beschriebenes Geräusch entfernen oder behalten.",
          "[NextGenUp Review](/de/power-local-llm/nextgenup-review) — Toolbox mit Gesangstrenner und Audio-Reinigung.",
          "[Beste lokale KI-Musik- und Audio-Apps](/de/power-local-llm/best-local-ai-music-audio-apps) — Empfehlungen nach Aufgabe.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "title": "Avis SeparateVocals : suppresseur de voix gratuit dans le navigateur",
    "seoTitle": "Avis SeparateVocals : suppresseur de voix en ligne",
    "intro": "SeparateVocals est une application web qui sépare une chanson ou la bande son d’une vidéo en voix et instrumental. D’après l’éditeur, son mode Standard gratuit travaille dans votre propre onglet de navigateur, sans envoi ni inscription, pour les fichiers jusqu’à 5 minutes. Un mode cloud payant en option, Enhanced HD, ajoute la séparation en 4 pistes. La dernière version est la v1.5, datée du 17 décembre 2026 dans le [journal des modifications](https://separatevocals.com/changelog) de l’éditeur. PromptQuorum a lu les pages de l’éditeur le 29 décembre 2026 et n’a ni lancé l’outil ni écouté son résultat.",
    "metaDescription": "Avis SeparateVocals : suppresseur de voix dans le navigateur. Mode Standard gratuit jusqu’à 5 min, cloud Enhanced HD pour 4 pistes. Prix et limites.",
    "twitterDescription": "SeparateVocals retire la voix d’une chanson dans votre onglet, gratuitement jusqu’à 5 minutes. Un mode cloud en option ajoute 4 pistes.",
    "audience": "Chanteurs, musiciens et vidéastes qui veulent retirer une voix ou créer un karaoké rapidement et savoir ce qui tourne dans le navigateur et ce qui est envoyé.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis SeparateVocals",
    "targetKeywords": [
      "avis separatevocals",
      "separatevocals",
      "supprimer la voix navigateur",
      "retirer voix gratuit sans envoi",
      "séparateur de pistes ia en ligne",
      "créer karaoké navigateur",
      "suppresseur de voix hors ligne"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**SeparateVocals retire la voix d’une chanson ou d’une vidéo dans votre navigateur, gratuitement jusqu’à 5 minutes et, d’après l’éditeur, sans envoyer l’audio.** **Un mode cloud payant en option, Enhanced HD, est le seul moyen d’obtenir 4 pistes, et il envoie votre fichier.**",
    "quickAnswerTop": {
      "fr": {
        "question": "SeparateVocals envoie-t-il ma chanson sur un serveur ?",
        "answer": "Pas en mode Standard, selon l’éditeur : le décodage, la séparation et l’export se font dans votre onglet. Enhanced HD est un mode cloud distinct et optionnel qui envoie le fichier ; l’éditeur indique que les envois sont supprimés après 7 jours et les pistes finies après 30 jours.",
        "bullets": [
          "Mode Standard gratuit jusqu’à 5 minutes, sans inscription, selon l’éditeur.",
          "Exporte les pistes Voix et Instrumental en WAV 16 bits ou MP3 320 kbit/s.",
          "4 pistes (Vocals, Drums, Bass, Other) seulement dans le mode cloud payant.",
          "Application web pour Windows, macOS, Linux, iPhone et Android ; rien à installer."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’utiliser SeparateVocals",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que SeparateVocals ?",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Configuration et limites",
        "anchor": "requirements"
      },
      {
        "label": "Prix et licence",
        "anchor": "licences"
      },
      {
        "label": "Circulation des données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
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
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SeparateVocals est une application web qui sépare une chanson ou une vidéo en une piste de voix et une piste instrumentale, avec un mode Standard gratuit qui, d’après l’éditeur, tourne dans le navigateur, et un mode cloud payant en option."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez une page web, choisissez un fichier de votre appareil et récupérez deux fichiers audio ; jusqu’à 5 minutes, d’après l’éditeur, le travail se fait sur votre ordinateur ou votre téléphone plutôt que sur un serveur."
          }
        ],
        "items": [
          "Maintenance : version 1.5 datée du 17 décembre 2026 dans le journal de l’éditeur, donc aucun avertissement de projet abandonné.",
          "Deux modes : Standard tourne dans le navigateur, Enhanced HD tourne dans le cloud de l’éditeur et propose aussi 4 pistes.",
          "Plateformes : un navigateur récent sous Windows, macOS, Linux, iPhone ou Android ; il n’y a pas d’application à télécharger.",
          "Prix : le mode Standard est gratuit jusqu’à 5 minutes ; abonnements et forfaits de minutes pour les morceaux plus longs et Enhanced HD, facturés en dollars américains."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur les pages d’accueil, de tarifs, de confidentialité, de conditions, « à propos » et du journal des modifications de l’éditeur, lues le 29 décembre 2026. PromptQuorum n’a pas lancé SeparateVocals, écouté son résultat ni observé son trafic réseau."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’utiliser SeparateVocals",
        "content": "**Vérifiez d’abord quatre points : le mode utilisé, la durée de votre morceau, votre appareil et qui exploite le service.**",
        "items": [
          "Non précisé d’emblée : le titre annonce « gratuit » et « zéro envoi », mais cela vaut pour le mode Standard et les morceaux jusqu’à 5 minutes ; les morceaux plus longs, les 4 pistes et le mode cloud demandent un abonnement ou un forfait de minutes (voir Prix et licence).",
          "Les téléphones utilisent une méthode plus légère : selon la [politique de confidentialité](https://separatevocals.com/privacy) de l’éditeur, les navigateurs de bureau avec WebGPU exécutent un modèle neuronal, tandis que les navigateurs mobiles et les autres utilisent une séparation spectrale, et la page d’accueil prévient qu’elle peut laisser des traces de voix audibles avec des instruments centrés ou beaucoup de réverbération.",
          "Limites citées par l’éditeur : un morceau à la fois, pas de liens YouTube ni de streaming, pas de traitement du micro ou des appels en direct, et la vidéo est séparée en pistes audio sans que le son soit remis dans un fichier vidéo.",
          "Raisons de prudence : les [conditions d’utilisation](https://separatevocals.com/terms) demandent de ne traiter que des enregistrements que vous possédez ou avez le droit de modifier, et les pages ne nomment ni société, ni adresse, ni pays.",
          "Alternatives : [Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) est une application de bureau gratuite et open source ; [AudioGhost](/fr/power-local-llm/audioghost-ai-review) retire ou garde un son que vous décrivez."
        ],
        "note": "Lu le 29 décembre 2026."
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "Qu’est-ce que SeparateVocals ?",
        "content": [
          "**SeparateVocals est un suppresseur de voix et séparateur de pistes dans le navigateur, qui renvoie une piste de voix et une piste instrumentale à partir d’un fichier audio ou vidéo.** Vous déposez un fichier sur la page, écoutez les deux pistes côte à côte, réglez la force de séparation, la coupure des basses et la coupure haute de la voix dans un tiroir de réglages, puis téléchargez le résultat.",
          "La [page « à propos »](https://separatevocals.com/about) le présente comme « un outil audio web indépendant » et ne nomme ni société, ni adresse, ni pays ; le seul contact indiqué est une adresse e-mail. Le journal des modifications commence par un lancement public le 25 novembre 2026 et liste les versions 1.2 à 1.5 dans les semaines suivantes, l’outil a donc environ un mois."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": "**SeparateVocals s’utilise dans le navigateur ; il n’y a rien à télécharger ni à installer.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Application web",
            "Détails": "[Ouvrir SeparateVocals](https://separatevocals.com) : un navigateur récent sous Windows, macOS, Linux, iPhone (Safari) ou Android (Chrome), selon l’éditeur"
          },
          {
            "Élément": "Site web",
            "Détails": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "Élément": "Tarifs",
            "Détails": "[Page des tarifs](https://separatevocals.com/pricing)"
          },
          {
            "Élément": "Historique des versions",
            "Détails": "[Journal des modifications](https://separatevocals.com/changelog) : v1.5 le 17 décembre 2026"
          },
          {
            "Élément": "Code source",
            "Détails": "Aucun trouvé"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[Politique de confidentialité de SeparateVocals](https://separatevocals.com/privacy), mise à jour le 26 novembre 2026"
          }
        ],
        "note": "Version 1.5, lue le 29 décembre 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par l’éditeur",
        "content": "**Ces fonctions viennent des pages de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Deux pistes en mode Standard :** une piste de voix et une piste instrumentale, avec les modes d’écoute Instrumental, Voix et Original et des faders par piste.",
          "**Tiroir de réglages :** force de séparation (40 à 100 %, 82 % par défaut), coupure de préservation des basses (80 à 400 Hz, 180 Hz par défaut) et coupure haute de la voix (3 000 à 14 000 Hz, 7 500 Hz par défaut), avec une nouvelle séparation sans recharger le fichier.",
          "**Export :** WAV stéréo 16 bits ou MP3 320 kbit/s en mode Standard ; pistes MP3 stéréo 320 kbit/s en Enhanced HD.",
          "**Entrées :** fichiers MP3, WAV, FLAC, M4A, OGG, AAC, WEBM, MP4, MOV, MKV et AVI jusqu’à 500 Mo. Pour la vidéo, il exporte des pistes audio et ne remet pas le son dans un fichier vidéo.",
          "**Enhanced HD (cloud) :** 2 ou 4 pistes (Vocals, Drums, Bass, Other) pour des morceaux jusqu’à 20 minutes, que l’éditeur recommande pour les enregistrements mono, live ou très réverbérés.",
          "**Aperçu :** un aperçu gratuit de 30 secondes d’un morceau dans les deux modes, et des morceaux d’exemple à essayer."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration et limites",
        "content": "**SeparateVocals demande un navigateur récent et un fichier sur votre appareil ; un navigateur de bureau avec WebGPU reçoit le modèle neuronal, les autres appareils une méthode plus légère.**",
        "items": [
          "Navigateurs de bureau avec WebGPU : le mode Standard exécute le modèle Kim Vocal 2 (MDX-Net, ONNX) dans le navigateur après un téléchargement unique que la politique de confidentialité appelle un cache en lecture seule.",
          "Téléphones et navigateurs sans WebGPU : le mode Standard utilise, selon la politique de confidentialité et les conditions, une séparation spectrale sur 2048 points (STFT via la Web Audio API) au lieu d’un modèle neuronal ; sur téléphone, le mode Standard est limité à 15 minutes.",
          "Durée : le mode Standard est gratuit jusqu’à 5 minutes, les morceaux plus longs demandent un abonnement hebdomadaire ou mensuel. Enhanced HD accepte les morceaux jusqu’à 20 minutes.",
          "Taille de fichier : jusqu’à 500 Mo par fichier.",
          "Un morceau à la fois : l’éditeur indique qu’il n’y a pas de file de traitement par lots.",
          "Fichiers locaux uniquement : les liens YouTube et Spotify et les téléchargements protégés par DRM ne peuvent pas être ouverts.",
          "Pas pour le direct : l’éditeur indique qu’il traite des fichiers enregistrés, pas l’entrée micro ni les appels.",
          "Qualité : les conditions indiquent que les enregistrements mono, les flux à faible débit et la forte réverbération peuvent laisser des artefacts résiduels ; PromptQuorum n’a rien mesuré."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Prix et licence",
        "content": "**Le mode Standard est gratuit jusqu’à 5 minutes ; tout le reste est payant, en dollars américains.**",
        "items": [
          "**Gratuit :** mode Standard pour les morceaux jusqu’à 5 minutes sans inscription, un aperçu gratuit de 30 secondes dans les deux modes et 2 minutes Enhanced HD gratuites à l’inscription.",
          "**Hebdomadaire :** 4,90 $ US par semaine (présenté comme 17 % de remise sur 5,90 $ US) avec durée Standard illimitée et 120 minutes Enhanced HD par semaine.",
          "**Mensuel :** 14,99 $ US par mois (présenté comme 25 % de remise sur 19,90 $ US) avec durée Standard illimitée et 500 minutes Enhanced HD par mois.",
          "**Pay As You Go :** 60, 180 ou 500 minutes pour 4,90, 9,90 ou 19,90 $ US ; les minutes n’expirent pas. Un morceau en 2 pistes consomme 1 minute par minute, un morceau en 4 pistes 2. La page des tarifs cite, selon la région, des portefeuilles locaux comme Pix, KakaoPay, PayPay, Alipay et WeChat Pay pour les forfaits ponctuels.",
          "**Les abonnements se renouvellent automatiquement** jusqu’à résiliation sous Dashboard, Billing, et les minutes d’abonnement non utilisées ne sont pas reportées. Les paiements passent par Waffo comme commerçant officiel (merchant of record), selon la page des tarifs.",
          "**Votre musique :** l’éditeur indique ne revendiquer aucun droit sur vos fichiers et ne jamais les utiliser pour entraîner une IA ; les conditions demandent de ne traiter que des enregistrements que vous possédez ou avez le droit de modifier.",
          "**L’outil lui-même :** un service web fermé ; aucun texte de licence ni code source n’a été trouvé, et les conditions le fournissent « en l’état ». L’éditeur cite Kim Vocal 2 et Demucs comme modèles ; PromptQuorum n’a pas vérifié leurs licences."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les prix sont ceux en dollars américains indiqués par l’éditeur le 29 décembre 2026 et peuvent changer. Ceci résume ce que disent les pages ; ce n’est pas un conseil juridique."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Selon l’éditeur, le mode Standard décode, sépare et exporte l’audio dans votre onglet et n’envoie rien, tandis qu’Enhanced HD envoie le fichier dans le cloud de l’éditeur.** La [politique de confidentialité](https://separatevocals.com/privacy) indique que les envois Enhanced HD sont chiffrés pendant le transfert, jamais utilisés pour l’entraînement d’IA et supprimés automatiquement après 7 jours, les pistes terminées après 30 jours.",
          "L’éditeur invite à le vérifier soi-même : sa [page « à propos »](https://separatevocals.com/about) suggère d’observer l’onglet Réseau des outils de développement du navigateur ou de couper le Wi-Fi une fois la page chargée.",
          "Autres flux de données cités dans la politique : mesure d’audience PVUV.ai sur les pages publiques, désactivable dans les paramètres des cookies ; polices chargées depuis Google Fonts ; et un e-mail de compte avec des données de facturation si vous vous connectez ou achetez des minutes. La page et le modèle doivent être chargés une fois, « hors ligne » veut donc dire après le premier chargement."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ceci vient de la lecture des pages de l’éditeur, pas d’une observation du trafic réseau."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review)",
            "Plateformes": "Windows, macOS",
            "Prix / licence": "Gratuit / MIT (code de l’appli)",
            "Différence principale": "Application de bureau qui tourne sur votre ordinateur ; ni page web ni forfaits de minutes"
          },
          {
            "Application": "[AudioGhost](/fr/power-local-llm/audioghost-ai-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT (appli)",
            "Différence principale": "Retire ou garde un son décrit avec des mots"
          },
          {
            "Application": "[NextGenUp](/fr/power-local-llm/nextgenup-review)",
            "Plateformes": "macOS, Windows, Linux, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Boîte à outils avec séparateur de voix et nettoyage audio ; centrée sur l’agrandissement d’images et de vidéos"
          }
        ],
        "note": "Ce sont des outils audio voisins, pas des produits identiques. Aucun n’a été testé face à SeparateVocals."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SeparateVocals fonctionne-t-il hors ligne ?",
            "a": "Pas comme une application installée. La page et le modèle doivent d’abord se charger ; ensuite, selon l’éditeur, le mode Standard tourne dans le navigateur, et sa page « à propos » suggère de couper le Wi-Fi après le chargement pour le vérifier. PromptQuorum ne l’a pas testé."
          },
          {
            "q": "Peut-il séparer une chanson en batterie et basse ?",
            "a": "Seulement en Enhanced HD, le mode cloud payant, qui propose 4 pistes : Vocals, Drums, Bass et Other. Le mode Standard donne Voix et Instrumental."
          },
          {
            "q": "Quels fichiers ouvre-t-il ?",
            "a": "Audio MP3, WAV, FLAC, M4A, OGG, AAC et WEBM, et vidéo MP4, MOV, MKV et AVI, jusqu’à 500 Mo. Il n’ouvre pas les liens YouTube ni de streaming."
          },
          {
            "q": "Fonctionne-t-il sur iPhone ou téléphone Android ?",
            "a": "Oui, selon l’éditeur, dans Safari sur iPhone et Chrome sur Android, avec une limite de 15 minutes en mode Standard et la méthode spectrale plus légère au lieu du modèle neuronal."
          },
          {
            "q": "Puis-je utiliser les pistes à des fins commerciales ?",
            "a": "L’éditeur dit ne revendiquer aucun droit sur vos fichiers, mais ses conditions demandent de ne traiter que des enregistrements que vous possédez ou avez le droit de modifier ; les droits sur l’enregistrement d’origine restent donc déterminants. Ceci est une information générale, pas un conseil juridique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "SeparateVocals est un moyen rapide et récemment mis à jour de produire un karaoké ou une acapella sans rien installer, et, d’après l’éditeur, le mode Standard gratuit garde votre audio dans le navigateur pour les fichiers jusqu’à 5 minutes. Le mode compte plus que le prix : la méthode pour téléphones et le repli sont plus légers que le modèle de bureau, les 4 pistes demandent le mode cloud payant qui envoie votre fichier, et les pages ne nomment ni société ni pays. PromptQuorum n’a pas écouté le résultat ; essayez l’aperçu gratuit de 30 secondes avant de vous y fier."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’accueil de SeparateVocals](https://separatevocals.com) et [page des tarifs](https://separatevocals.com/pricing), lues le 29 décembre 2026.",
          "[Journal des modifications](https://separatevocals.com/changelog) et [page « à propos »](https://separatevocals.com/about), lus le 29 décembre 2026.",
          "[Politique de confidentialité](https://separatevocals.com/privacy) et [conditions d’utilisation](https://separatevocals.com/terms), toutes deux mises à jour le 26 novembre 2026 et lues le 29 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Ultimate Vocal Remover](/fr/power-local-llm/ultimate-vocal-remover-review) — application de bureau gratuite de séparation de pistes.",
          "[Avis AudioGhost](/fr/power-local-llm/audioghost-ai-review) — retirer ou garder un son décrit.",
          "[Avis NextGenUp](/fr/power-local-llm/nextgenup-review) — boîte à outils avec séparateur de voix et nettoyage audio.",
          "[Meilleures applications audio et musique IA locales](/fr/power-local-llm/best-local-ai-music-audio-apps) — choix par tâche.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "title": "Reseña de SeparateVocals: quitavoces gratis que funciona en el navegador",
    "seoTitle": "Reseña de SeparateVocals: quitavoces en el navegador",
    "intro": "SeparateVocals es una aplicación web que separa una canción o la pista de audio de un vídeo en voz e instrumental. Según el fabricante, su modo Standard gratuito trabaja dentro de tu propia pestaña del navegador, sin subir nada ni registrarte, con archivos de hasta 5 minutos. Un modo en la nube de pago y opcional, Enhanced HD, añade la separación en 4 pistas. La última versión es la v1.5, fechada el 17 de diciembre de 2026 en el [registro de cambios](https://separatevocals.com/changelog) del fabricante. PromptQuorum leyó las páginas del fabricante el 29 de diciembre de 2026 y no ha ejecutado la herramienta ni escuchado su resultado.",
    "metaDescription": "Reseña de SeparateVocals: quitavoces en el navegador. Modo Standard gratis hasta 5 min, nube Enhanced HD con 4 pistas. Precios y límites.",
    "twitterDescription": "SeparateVocals quita la voz de una canción en tu pestaña, gratis hasta 5 minutos. Un modo en la nube opcional añade 4 pistas.",
    "audience": "Cantantes, músicos y creadores de vídeo que quieren quitar la voz o hacer una pista de karaoke rápido y necesitan saber qué se procesa en el navegador y qué se sube.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de SeparateVocals",
    "targetKeywords": [
      "reseña separatevocals",
      "separatevocals",
      "quitar voz en el navegador",
      "quitavoces gratis sin subir archivos",
      "separador de pistas ia online",
      "hacer karaoke en el navegador",
      "quitavoces sin conexión"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**SeparateVocals quita la voz de una canción o un vídeo en tu navegador, gratis para archivos de hasta 5 minutos y, según el fabricante, sin subir el audio.** **Un modo en la nube de pago y opcional, Enhanced HD, es la única forma de obtener 4 pistas, y sí sube tu archivo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿SeparateVocals sube mi canción a un servidor?",
        "answer": "No en el modo Standard, según el fabricante: la decodificación, la separación y la exportación ocurren dentro de tu pestaña. Enhanced HD es un modo en la nube aparte y opcional que sí sube el archivo; el fabricante dice que las subidas se borran a los 7 días y las pistas terminadas a los 30.",
        "bullets": [
          "Modo Standard gratis para canciones de hasta 5 minutos, sin registro, según el fabricante.",
          "Exporta las pistas de voz e instrumental en WAV de 16 bits o MP3 de 320 kbps.",
          "4 pistas (Vocals, Drums, Bass, Other) solo en el modo en la nube de pago.",
          "Aplicación web para Windows, macOS, Linux, iPhone y Android; no hay nada que instalar."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de usar SeparateVocals",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es SeparateVocals?",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describe el fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos y límites",
        "anchor": "requirements"
      },
      {
        "label": "Precios y licencia",
        "anchor": "licences"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Competidores y alternativas",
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SeparateVocals es una aplicación web que separa una canción o un vídeo en una pista de voz y una instrumental, con un modo Standard gratuito que, según el fabricante, funciona en el navegador, y un modo en la nube de pago y opcional."
          },
          {
            "type": "plain-terms",
            "text": "Abres una página web, eliges un archivo de tu dispositivo y recibes dos archivos de audio; hasta 5 minutos, según el fabricante, el trabajo lo hace tu propio equipo o móvil en lugar de un servidor."
          }
        ],
        "items": [
          "Mantenimiento: versión 1.5, fechada el 17 de diciembre de 2026 en el registro de cambios del fabricante, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Dos modos: Standard funciona en el navegador, Enhanced HD funciona en la nube del fabricante y ofrece también 4 pistas.",
          "Plataformas: un navegador actual en Windows, macOS, Linux, iPhone o Android; no hay aplicación descargable.",
          "Precios: el modo Standard es gratis hasta 5 minutos; suscripciones y paquetes de minutos para canciones más largas y Enhanced HD, facturados en dólares estadounidenses."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas de inicio, precios, privacidad, términos, «acerca de» y registro de cambios del fabricante, leídas el 29 de diciembre de 2026. PromptQuorum no ha ejecutado SeparateVocals, escuchado su resultado ni observado su tráfico de red."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de usar SeparateVocals",
        "content": "**Comprueba primero cuatro cosas: en qué modo estás, cuánto dura tu canción, qué dispositivo usas y quién opera el servicio.**",
        "items": [
          "No se dice de entrada: el titular habla de «gratis» y «cero subidas», pero eso vale para el modo Standard y para canciones de hasta 5 minutos; las canciones más largas, las 4 pistas y el modo en la nube requieren una suscripción o un paquete de minutos (consulta Precios y licencia).",
          "Los móviles usan un método más ligero: según la [política de privacidad](https://separatevocals.com/privacy) del fabricante, los navegadores de escritorio con WebGPU ejecutan un modelo neuronal, mientras que los móviles y otros navegadores usan separación espectral, y la página de inicio avisa de que puede dejar rastros de voz audibles con instrumentos centrados o mucha reverberación.",
          "Límites que cita el fabricante: una canción cada vez, sin enlaces de YouTube ni de streaming, sin procesar micrófono ni llamadas en directo, y el vídeo se separa en pistas de audio sin volver a meter el sonido en un archivo de vídeo.",
          "Motivos de cautela: los [términos](https://separatevocals.com/terms) piden procesar solo grabaciones que poseas o tengas permiso para editar, y las páginas no nombran empresa, dirección ni país.",
          "Alternativas: [Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) es una aplicación de escritorio gratuita y de código abierto; [AudioGhost](/es/power-local-llm/audioghost-ai-review) quita o conserva un sonido que describes."
        ],
        "note": "Leído el 29 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "¿Qué es SeparateVocals?",
        "content": [
          "**SeparateVocals es un quitavoces y separador de pistas en el navegador que devuelve una pista de voz y una instrumental a partir de un archivo de audio o vídeo.** Sueltas un archivo en la página, escuchas ambas pistas una junto a otra, ajustas la fuerza de separación, el corte de graves y el corte alto de la voz en un panel de ajuste, y descargas el resultado.",
          "La [página «acerca de»](https://separatevocals.com/about) lo llama «una herramienta de audio web independiente» y no nombra empresa, dirección ni país; el único contacto es una dirección de correo. El registro de cambios empieza con el lanzamiento público el 25 de noviembre de 2026 y recoge las versiones 1.2 a 1.5 en las semanas siguientes, así que la herramienta tiene alrededor de un mes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**SeparateVocals se usa en el navegador; no hay nada que descargar ni instalar.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Aplicación web",
            "Detalles": "[Abrir SeparateVocals](https://separatevocals.com): un navegador actual en Windows, macOS, Linux, iPhone (Safari) o Android (Chrome), según el fabricante"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "Elemento": "Precios",
            "Detalles": "[Página de precios](https://separatevocals.com/pricing)"
          },
          {
            "Elemento": "Historial de versiones",
            "Detalles": "[Registro de cambios](https://separatevocals.com/changelog): v1.5 el 17 de diciembre de 2026"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "No se encontró"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[Política de privacidad de SeparateVocals](https://separatevocals.com/privacy), actualizada el 26 de noviembre de 2026"
          }
        ],
        "note": "Versión 1.5, leída el 29 de diciembre de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describe el fabricante",
        "content": "**Estas funciones proceden de las páginas del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Dos pistas en el modo Standard:** una pista de voz y una instrumental, con modos de reproducción Instrumental, Voz y Original y faders por pista.",
          "**Panel de ajuste:** fuerza de separación (del 40 al 100 %, 82 % por defecto), corte de conservación de graves (80 a 400 Hz, 180 Hz por defecto) y corte alto de la voz (3000 a 14 000 Hz, 7500 Hz por defecto), con nueva separación sin recargar el archivo.",
          "**Exportación:** WAV estéreo de 16 bits o MP3 de 320 kbps en el modo Standard; pistas MP3 estéreo de 320 kbps en Enhanced HD.",
          "**Entradas:** archivos MP3, WAV, FLAC, M4A, OGG, AAC, WEBM, MP4, MOV, MKV y AVI de hasta 500 MB. Con vídeo exporta pistas de audio y no vuelve a meter el sonido en un archivo de vídeo.",
          "**Enhanced HD (nube):** 2 o 4 pistas (Vocals, Drums, Bass, Other) para canciones de hasta 20 minutos, que el fabricante recomienda para grabaciones mono, en directo o con mucha reverberación.",
          "**Vista previa:** una vista previa gratuita de 30 segundos de una canción en ambos modos y canciones de ejemplo para probar."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos y límites",
        "content": "**SeparateVocals necesita un navegador actual y un archivo en tu dispositivo; un navegador de escritorio con WebGPU recibe el modelo neuronal y los demás dispositivos un método más ligero.**",
        "items": [
          "Navegadores de escritorio con WebGPU: el modo Standard ejecuta el modelo Kim Vocal 2 (MDX-Net, ONNX) en el navegador tras una descarga única que la política de privacidad llama caché de solo lectura.",
          "Móviles y navegadores sin WebGPU: según la política de privacidad y los términos, el modo Standard usa una separación espectral de 2048 puntos (STFT mediante la Web Audio API) en lugar de un modelo neuronal; en el móvil el modo Standard está limitado a 15 minutos.",
          "Duración: el modo Standard es gratis hasta 5 minutos y las canciones más largas requieren una suscripción semanal o mensual. Enhanced HD admite canciones de hasta 20 minutos.",
          "Tamaño de archivo: hasta 500 MB por archivo.",
          "Una canción cada vez: el fabricante dice que el espacio de trabajo no tiene cola por lotes.",
          "Solo archivos locales: no se pueden abrir enlaces de YouTube ni de Spotify ni descargas con DRM.",
          "No es para uso en directo: el fabricante dice que procesa archivos grabados, no la entrada del micrófono ni llamadas.",
          "Calidad: los términos indican que las grabaciones mono, las transmisiones de baja tasa de bits y la mucha reverberación pueden dejar artefactos residuales; PromptQuorum no midió nada."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Precios y licencia",
        "content": "**El modo Standard es gratis hasta 5 minutos; todo lo demás es de pago, en dólares estadounidenses.**",
        "items": [
          "**Gratis:** modo Standard para canciones de hasta 5 minutos sin registro, una vista previa gratuita de 30 segundos en ambos modos y 2 minutos gratuitos de Enhanced HD al registrarte.",
          "**Semanal:** US$4.90 por semana (indicado como 17 % de descuento sobre US$5.90) con duración Standard ilimitada y 120 minutos de Enhanced HD por semana.",
          "**Mensual:** US$14.99 al mes (indicado como 25 % de descuento sobre US$19.90) con duración Standard ilimitada y 500 minutos de Enhanced HD al mes.",
          "**Pay As You Go:** 60, 180 o 500 minutos por US$4.90, US$9.90 o US$19.90; los minutos no caducan. Una canción en 2 pistas gasta 1 minuto por minuto y una en 4 pistas, 2. La página de precios menciona, según la región, monederos locales como Pix, KakaoPay, PayPay, Alipay y WeChat Pay para los paquetes de pago único.",
          "**Las suscripciones se renuevan automáticamente** hasta que las canceles en Dashboard, Billing, y los minutos de suscripción no usados no se acumulan. Los pagos pasan por Waffo como comerciante registrado (merchant of record), según la página de precios.",
          "**Tu música:** el fabricante dice que no reclama derechos sobre tus archivos y que nunca los usa para entrenar IA; los términos piden procesar solo grabaciones que poseas o puedas editar.",
          "**La herramienta en sí:** un servicio web cerrado; no se encontró texto de licencia ni código fuente, y los términos lo ofrecen «tal cual». El fabricante nombra Kim Vocal 2 y Demucs como sus modelos; PromptQuorum no comprobó sus licencias."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Los precios son los precios en dólares estadounidenses que el fabricante indicaba el 29 de diciembre de 2026 y pueden cambiar. Esto resume lo que dicen las páginas; no es asesoramiento jurídico. Los precios en tu país pueden variar según impuestos locales."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el fabricante, el modo Standard decodifica, separa y exporta el audio dentro de tu pestaña y no sube nada, mientras que Enhanced HD sube el archivo a la nube del fabricante.** La [política de privacidad](https://separatevocals.com/privacy) dice que las subidas de Enhanced HD se cifran en tránsito, nunca se usan para entrenar IA y se borran automáticamente a los 7 días, y las pistas terminadas a los 30.",
          "El fabricante invita a comprobarlo uno mismo: su [página «acerca de»](https://separatevocals.com/about) sugiere observar la pestaña Red de las herramientas de desarrollo del navegador o desconectar el Wi-Fi después de cargar la página.",
          "Otros flujos de datos que nombra la política: analítica de visitas PVUV.ai en las páginas públicas, que puedes desactivar en la configuración de cookies; fuentes cargadas desde Google Fonts; y un correo de cuenta con datos de facturación si inicias sesión o compras minutos. La página y el modelo deben cargarse una vez, así que «sin conexión» significa después de la primera carga."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esto procede de leer las páginas del fabricante, no de supervisar el tráfico de red."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Aplicación": "[Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, macOS",
            "Precio / licencia": "Gratis / MIT (código de la app)",
            "Diferencia clave": "Aplicación de escritorio que funciona en tu equipo; sin página web ni paquetes de minutos"
          },
          {
            "Aplicación": "[AudioGhost](/es/power-local-llm/audioghost-ai-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT (app)",
            "Diferencia clave": "Quita o conserva un sonido descrito con palabras"
          },
          {
            "Aplicación": "[NextGenUp](/es/power-local-llm/nextgenup-review)",
            "Plataformas": "macOS, Windows, Linux, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Caja de herramientas con separador de voz y limpieza de audio; centrada en el escalado de imagen y vídeo"
          }
        ],
        "note": "Son herramientas de audio relacionadas, no productos idénticos. Ninguna se probó frente a SeparateVocals."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona SeparateVocals sin conexión?",
            "a": "No como aplicación instalada. La página y el modelo deben cargarse primero; después, según el fabricante, el modo Standard funciona en el navegador, y su página «acerca de» sugiere desconectar el Wi-Fi tras la carga para comprobarlo. PromptQuorum no lo probó."
          },
          {
            "q": "¿Puede separar una canción en batería y bajo?",
            "a": "Solo en Enhanced HD, el modo en la nube de pago, que ofrece 4 pistas: Vocals, Drums, Bass y Other. El modo Standard da Voz e Instrumental."
          },
          {
            "q": "¿Qué archivos abre?",
            "a": "Audio MP3, WAV, FLAC, M4A, OGG, AAC y WEBM, y vídeo MP4, MOV, MKV y AVI, de hasta 500 MB. No abre enlaces de YouTube ni de streaming."
          },
          {
            "q": "¿Funciona en un iPhone o un móvil Android?",
            "a": "Sí, según el fabricante, en Safari en iPhone y Chrome en Android, con un límite de 15 minutos en el modo Standard y el método espectral más ligero en lugar del modelo neuronal."
          },
          {
            "q": "¿Puedo usar las pistas con fines comerciales?",
            "a": "El fabricante dice que no reclama derechos sobre tus archivos, pero sus términos piden procesar solo grabaciones que poseas o tengas permiso para editar, así que siguen decidiendo los derechos de la grabación original. Es información general, no asesoramiento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "SeparateVocals es una forma rápida y recién actualizada de hacer una pista de karaoke o una acapela sin instalar nada, y según el fabricante el modo Standard gratuito mantiene tu audio en el navegador con archivos de hasta 5 minutos. El modo importa más que el precio: el método para móviles y el de respaldo es más ligero que el modelo de escritorio, las 4 pistas requieren el modo en la nube de pago que sí sube tu archivo, y las páginas no nombran empresa ni país. PromptQuorum no ha escuchado el resultado; prueba la vista previa gratuita de 30 segundos antes de depender de ella."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de inicio de SeparateVocals](https://separatevocals.com) y [página de precios](https://separatevocals.com/pricing), leídas el 29 de diciembre de 2026.",
          "[Registro de cambios](https://separatevocals.com/changelog) y [página «acerca de»](https://separatevocals.com/about), leídos el 29 de diciembre de 2026.",
          "[Política de privacidad](https://separatevocals.com/privacy) y [términos del servicio](https://separatevocals.com/terms), ambos actualizados el 26 de noviembre de 2026 y leídos el 29 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Ultimate Vocal Remover](/es/power-local-llm/ultimate-vocal-remover-review) — aplicación de escritorio gratuita para separar pistas.",
          "[Reseña de AudioGhost](/es/power-local-llm/audioghost-ai-review) — quitar o conservar un sonido descrito.",
          "[Reseña de NextGenUp](/es/power-local-llm/nextgenup-review) — caja de herramientas con separador de voz y limpieza de audio.",
          "[Mejores apps de música y audio con IA local](/es/power-local-llm/best-local-ai-music-audio-apps) — selección por tarea.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "title": "Análise do SeparateVocals: removedor de voz grátis que roda no navegador",
    "seoTitle": "Análise do SeparateVocals: removedor de voz online",
    "intro": "O SeparateVocals é um app web que separa uma música ou a trilha de um vídeo em voz e instrumental. Segundo o fabricante, o modo Standard gratuito faz o trabalho dentro da sua própria aba do navegador, sem upload e sem cadastro, em arquivos de até 5 minutos. Um modo em nuvem pago e opcional, o Enhanced HD, acrescenta a separação em 4 faixas. A versão mais recente é a v1.5, datada de 17 de dezembro de 2026 no [registro de alterações](https://separatevocals.com/changelog) do fabricante. O PromptQuorum leu as páginas do fabricante em 29 de dezembro de 2026 e não executou a ferramenta nem ouviu o resultado.",
    "metaDescription": "Análise do SeparateVocals: removedor de voz no navegador. Modo Standard grátis até 5 min, nuvem Enhanced HD com 4 faixas. Preços e limites.",
    "twitterDescription": "O SeparateVocals remove a voz de uma música na aba do navegador, grátis até 5 minutos. Um modo em nuvem opcional acrescenta 4 faixas.",
    "audience": "Cantores, músicos e criadores de vídeo que querem remover a voz ou fazer um karaokê rápido e precisam saber o que roda no navegador e o que é enviado.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do SeparateVocals",
    "targetKeywords": [
      "análise separatevocals",
      "separatevocals",
      "remover voz no navegador",
      "removedor de voz grátis sem upload",
      "separador de faixas ia online",
      "fazer karaokê no navegador",
      "removedor de voz offline"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**O SeparateVocals remove a voz de uma música ou vídeo no seu navegador, grátis para arquivos de até 5 minutos e, segundo o fabricante, sem enviar o áudio.** **Um modo em nuvem pago e opcional, o Enhanced HD, é o único jeito de obter 4 faixas, e ele envia o seu arquivo.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O SeparateVocals envia a minha música para um servidor?",
        "answer": "No modo Standard não, segundo o fabricante: a decodificação, a separação e a exportação acontecem dentro da sua aba. O Enhanced HD é um modo em nuvem separado e opcional que envia o arquivo; o fabricante diz que os envios são apagados após 7 dias e as faixas prontas após 30 dias.",
        "bullets": [
          "Modo Standard grátis para músicas de até 5 minutos, sem cadastro, diz o fabricante.",
          "Exporta as faixas de voz e instrumental em WAV de 16 bits ou MP3 de 320 kbps.",
          "4 faixas (Vocals, Drums, Bass, Other) só no modo em nuvem pago.",
          "App web para Windows, macOS, Linux, iPhone e Android; nada para instalar."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de usar o SeparateVocals",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o SeparateVocals?",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelo fabricante",
        "anchor": "key-features"
      },
      {
        "label": "Requisitos e limites",
        "anchor": "requirements"
      },
      {
        "label": "Preços e licença",
        "anchor": "licences"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Concorrentes e alternativas",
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
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O SeparateVocals é um app web que separa uma música ou um vídeo em uma faixa de voz e uma instrumental, com um modo Standard gratuito que, segundo o fabricante, roda no navegador, e um modo em nuvem pago e opcional."
          },
          {
            "type": "plain-terms",
            "text": "Você abre uma página web, escolhe um arquivo do seu aparelho e recebe dois arquivos de áudio; até 5 minutos, segundo o fabricante, o trabalho é feito no seu próprio computador ou celular em vez de em um servidor."
          }
        ],
        "items": [
          "Manutenção: versão 1.5, datada de 17 de dezembro de 2026 no registro de alterações do fabricante, então não há aviso de projeto abandonado.",
          "Dois modos: o Standard roda no navegador; o Enhanced HD roda na nuvem do fabricante e também oferece 4 faixas.",
          "Plataformas: um navegador atual no Windows, macOS, Linux, iPhone ou Android; não existe app para baixar.",
          "Preços: o modo Standard é grátis até 5 minutos; assinaturas e pacotes de minutos para músicas mais longas e Enhanced HD, cobrados em dólares americanos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas inicial, de preços, de privacidade, de termos, «sobre» e de registro de alterações do fabricante, lidas em 29 de dezembro de 2026. O PromptQuorum não executou o SeparateVocals, não ouviu o resultado nem observou o tráfego de rede."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de usar o SeparateVocals",
        "content": "**Confira primeiro quatro coisas: em que modo você está, quanto dura a sua música, qual aparelho você usa e quem opera o serviço.**",
        "items": [
          "Não dito de cara: o título fala em «grátis» e «zero uploads», mas isso vale para o modo Standard e para músicas de até 5 minutos; músicas mais longas, as 4 faixas e o modo em nuvem exigem assinatura ou um pacote de minutos (veja Preços e licença).",
          "Celulares usam um método mais leve: segundo a [política de privacidade](https://separatevocals.com/privacy) do fabricante, navegadores de desktop com WebGPU executam um modelo neural, enquanto navegadores móveis e outros usam separação espectral, e a página inicial avisa que ela pode deixar vestígios audíveis de voz com instrumentos centralizados ou muita reverberação.",
          "Limites citados pelo fabricante: uma música por vez, sem links do YouTube ou de streaming, sem processamento de microfone ou chamadas ao vivo, e o vídeo é separado em faixas de áudio sem que o som volte a ser colocado em um arquivo de vídeo.",
          "Motivos de cautela: os [termos](https://separatevocals.com/terms) pedem que você processe apenas gravações que possui ou tem permissão para editar, e as páginas não informam empresa, endereço nem país.",
          "Alternativas: o [Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) é um app de desktop gratuito e de código aberto; o [AudioGhost](/pt/power-local-llm/audioghost-ai-review) remove ou mantém um som que você descreve."
        ],
        "note": "Lido em 29 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "O que é o SeparateVocals?",
        "content": [
          "**O SeparateVocals é um removedor de voz e separador de faixas no navegador que devolve uma faixa de voz e uma instrumental a partir de um arquivo de áudio ou vídeo.** Você solta um arquivo na página, ouve as duas faixas lado a lado, ajusta a força da separação, o corte de graves e o corte agudo da voz em uma gaveta de ajustes e baixa o resultado.",
          "A [página «sobre»](https://separatevocals.com/about) o chama de «uma ferramenta de áudio web independente» e não informa empresa, endereço nem país; o único contato é um endereço de e-mail. O registro de alterações começa com o lançamento público em 25 de novembro de 2026 e lista as versões 1.2 a 1.5 nas semanas seguintes, então a ferramenta tem cerca de um mês."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O SeparateVocals é usado no navegador; não há nada para baixar nem instalar.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "App web",
            "Detalhes": "[Abrir o SeparateVocals](https://separatevocals.com): um navegador atual no Windows, macOS, Linux, iPhone (Safari) ou Android (Chrome), segundo o fabricante"
          },
          {
            "Item": "Site",
            "Detalhes": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "Item": "Preços",
            "Detalhes": "[Página de preços](https://separatevocals.com/pricing)"
          },
          {
            "Item": "Histórico de versões",
            "Detalhes": "[Registro de alterações](https://separatevocals.com/changelog): v1.5 em 17 de dezembro de 2026"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "Nenhum encontrado"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[Política de privacidade do SeparateVocals](https://separatevocals.com/privacy), atualizada em 26 de novembro de 2026"
          }
        ],
        "note": "Versão 1.5, lida em 29 de dezembro de 2026."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelo fabricante",
        "content": "**Estes recursos vêm das páginas do fabricante; nenhum foi testado aqui.**",
        "items": [
          "**Duas faixas no modo Standard:** uma faixa de voz e uma instrumental, com modos de reprodução Instrumental, Voz e Original e faders por faixa.",
          "**Gaveta de ajustes:** força da separação (40 a 100%, padrão 82%), corte de preservação dos graves (80 a 400 Hz, padrão 180 Hz) e corte agudo da voz (3.000 a 14.000 Hz, padrão 7.500 Hz), com nova separação sem recarregar o arquivo.",
          "**Exportação:** WAV estéreo de 16 bits ou MP3 de 320 kbps no modo Standard; faixas MP3 estéreo de 320 kbps no Enhanced HD.",
          "**Entradas:** arquivos MP3, WAV, FLAC, M4A, OGG, AAC, WEBM, MP4, MOV, MKV e AVI de até 500 MB. Com vídeo, exporta faixas de áudio e não devolve o som a um arquivo de vídeo.",
          "**Enhanced HD (nuvem):** 2 ou 4 faixas (Vocals, Drums, Bass, Other) para músicas de até 20 minutos, que o fabricante recomenda para gravações mono, ao vivo e com muita reverberação.",
          "**Prévia:** uma prévia gratuita de 30 segundos de uma música nos dois modos e músicas de exemplo para testar."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos e limites",
        "content": "**O SeparateVocals precisa de um navegador atual e de um arquivo no seu aparelho; um navegador de desktop com WebGPU recebe o modelo neural e os demais aparelhos um método mais leve.**",
        "items": [
          "Navegadores de desktop com WebGPU: o modo Standard executa o modelo Kim Vocal 2 (MDX-Net, ONNX) no navegador após um download único que a política de privacidade chama de cache somente leitura.",
          "Celulares e navegadores sem WebGPU: segundo a política de privacidade e os termos, o modo Standard usa uma separação espectral de 2048 pontos (STFT pela Web Audio API) em vez de um modelo neural; no celular o modo Standard é limitado a 15 minutos.",
          "Duração: o modo Standard é grátis até 5 minutos, e músicas mais longas exigem assinatura semanal ou mensal. O Enhanced HD aceita músicas de até 20 minutos.",
          "Tamanho do arquivo: até 500 MB por arquivo.",
          "Uma música por vez: o fabricante diz que o espaço de trabalho não tem fila em lote.",
          "Só arquivos locais: links do YouTube e do Spotify e downloads com DRM não podem ser abertos.",
          "Não é para uso ao vivo: o fabricante diz que processa arquivos gravados, não entrada de microfone nem chamadas.",
          "Qualidade: os termos dizem que gravações mono, streams de baixa taxa de bits e muita reverberação podem deixar artefatos residuais; o PromptQuorum não mediu nada."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "Preços e licença",
        "content": "**O modo Standard é grátis até 5 minutos; todo o resto é pago, em dólares americanos.**",
        "items": [
          "**Grátis:** modo Standard para músicas de até 5 minutos sem cadastro, uma prévia gratuita de 30 segundos nos dois modos e 2 minutos gratuitos de Enhanced HD ao se cadastrar.",
          "**Semanal:** US$4.90 por semana (apresentado como 17% de desconto sobre US$5.90) com duração Standard ilimitada e 120 minutos de Enhanced HD por semana.",
          "**Mensal:** US$14.99 por mês (apresentado como 25% de desconto sobre US$19.90) com duração Standard ilimitada e 500 minutos de Enhanced HD por mês.",
          "**Pay As You Go:** 60, 180 ou 500 minutos por US$4.90, US$9.90 ou US$19.90; os minutos não expiram. Uma música em 2 faixas consome 1 minuto por minuto e uma em 4 faixas, 2. A página de preços cita, conforme a região, carteiras locais como Pix, KakaoPay, PayPay, Alipay e WeChat Pay para os pacotes avulsos.",
          "**As assinaturas renovam automaticamente** até você cancelar em Dashboard, Billing, e os minutos de assinatura não usados não são acumulados. Os pagamentos passam pela Waffo como merchant of record, segundo a página de preços.",
          "**Sua música:** o fabricante diz que não reivindica direitos sobre os seus arquivos e nunca os usa para treinar IA; os termos pedem que você processe apenas gravações que possui ou pode editar.",
          "**A ferramenta em si:** um serviço web fechado; não foi encontrado texto de licença nem código-fonte, e os termos o oferecem «no estado em que se encontra». O fabricante cita Kim Vocal 2 e Demucs como seus modelos; o PromptQuorum não verificou as licenças deles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Os preços são os preços em dólares americanos que o fabricante listava em 29 de dezembro de 2026 e podem mudar. Isto resume o que as páginas dizem; não é aconselhamento jurídico. Os preços no Brasil podem variar bastante devido a impostos."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o fabricante, o modo Standard decodifica, separa e exporta o áudio dentro da sua aba e não envia nada, enquanto o Enhanced HD envia o arquivo para a nuvem do fabricante.** A [política de privacidade](https://separatevocals.com/privacy) diz que os envios do Enhanced HD são criptografados em trânsito, nunca usados para treinar IA e apagados automaticamente após 7 dias, e as faixas prontas após 30 dias.",
          "O fabricante convida a conferir por conta própria: a [página «sobre»](https://separatevocals.com/about) sugere observar a aba Rede das ferramentas de desenvolvedor do navegador ou desligar o Wi-Fi depois que a página carregar.",
          "Outros fluxos de dados citados na política: análise de visitas PVUV.ai nas páginas públicas, que você pode desligar em Configurações de cookies; fontes carregadas do Google Fonts; e um e-mail de conta com registros de cobrança se você entrar ou comprar minutos. A página e o modelo precisam carregar uma vez, então «offline» significa depois do primeiro carregamento."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Isto vem da leitura das páginas do fabricante, não do monitoramento do tráfego de rede."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review)",
            "Plataformas": "Windows, macOS",
            "Preço / licença": "Grátis / MIT (código do app)",
            "Principal diferença": "App de desktop que roda no seu computador; sem página web nem pacotes de minutos"
          },
          {
            "App": "[AudioGhost](/pt/power-local-llm/audioghost-ai-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT (app)",
            "Principal diferença": "Remove ou mantém um som descrito em palavras"
          },
          {
            "App": "[NextGenUp](/pt/power-local-llm/nextgenup-review)",
            "Plataformas": "macOS, Windows, Linux, Android",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Caixa de ferramentas com separador de voz e limpeza de áudio; voltada à ampliação de imagens e vídeos"
          }
        ],
        "note": "São ferramentas de áudio relacionadas, não produtos idênticos. Nenhuma foi testada contra o SeparateVocals."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SeparateVocals funciona offline?",
            "a": "Não como app instalado. A página e o modelo precisam carregar primeiro; depois disso, segundo o fabricante, o modo Standard roda no navegador, e a página «sobre» sugere desligar o Wi-Fi após o carregamento para conferir. O PromptQuorum não testou isso."
          },
          {
            "q": "Ele consegue separar uma música em bateria e baixo?",
            "a": "Só no Enhanced HD, o modo em nuvem pago, que oferece 4 faixas: Vocals, Drums, Bass e Other. O modo Standard entrega Voz e Instrumental."
          },
          {
            "q": "Quais arquivos ele abre?",
            "a": "Áudio MP3, WAV, FLAC, M4A, OGG, AAC e WEBM, e vídeo MP4, MOV, MKV e AVI, de até 500 MB. Ele não abre links do YouTube nem de streaming."
          },
          {
            "q": "Funciona em iPhone ou celular Android?",
            "a": "Sim, segundo o fabricante, no Safari do iPhone e no Chrome do Android, com limite de 15 minutos no modo Standard e o método espectral mais leve em vez do modelo neural."
          },
          {
            "q": "Posso usar as faixas comercialmente?",
            "a": "O fabricante diz que não reivindica direitos sobre os seus arquivos, mas os termos pedem que você processe apenas gravações que possui ou tem permissão para editar, então os direitos da gravação original continuam decidindo. É informação geral, não aconselhamento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O SeparateVocals é um jeito rápido e recém-atualizado de fazer um karaokê ou uma acapella sem instalar nada, e segundo o fabricante o modo Standard gratuito mantém o seu áudio no navegador em arquivos de até 5 minutos. O modo importa mais que o preço: o método para celulares e o de reserva é mais leve que o modelo de desktop, as 4 faixas exigem o modo em nuvem pago que envia o seu arquivo, e as páginas não informam empresa nem país. O PromptQuorum não ouviu o resultado; teste a prévia gratuita de 30 segundos antes de depender dele."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página inicial do SeparateVocals](https://separatevocals.com) e [página de preços](https://separatevocals.com/pricing), lidas em 29 de dezembro de 2026.",
          "[Registro de alterações](https://separatevocals.com/changelog) e [página «sobre»](https://separatevocals.com/about), lidos em 29 de dezembro de 2026.",
          "[Política de privacidade](https://separatevocals.com/privacy) e [termos de serviço](https://separatevocals.com/terms), ambos atualizados em 26 de novembro de 2026 e lidos em 29 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Ultimate Vocal Remover](/pt/power-local-llm/ultimate-vocal-remover-review) — app de desktop gratuito para separar faixas.",
          "[Análise do AudioGhost](/pt/power-local-llm/audioghost-ai-review) — remover ou manter um som descrito.",
          "[Análise do NextGenUp](/pt/power-local-llm/nextgenup-review) — caixa de ferramentas com separador de voz e limpeza de áudio.",
          "[Melhores apps de música e áudio com IA local](/pt/power-local-llm/best-local-ai-music-audio-apps) — escolhas por tarefa.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "title": "SeparateVocalsレビュー：ブラウザで動く無料のボーカル除去ツール",
    "seoTitle": "SeparateVocalsレビュー：ブラウザのボーカル除去",
    "intro": "SeparateVocalsは、曲や動画の音声をボーカルとインストゥルメンタルに分けるWebアプリです。メーカーによれば、無料のStandardモードは5分までのファイルをアップロードや登録なしで自分のブラウザのタブ内で処理します。有料でオプションのクラウドモードEnhanced HDでは4ステム分離にも対応します。最新版はメーカーの[更新履歴](https://separatevocals.com/changelog)で2026年12月17日付けのv1.5です。PromptQuorumは2026年12月29日にメーカーのページを読みましたが、ツールを実行したり出力を聴いたりはしていません。",
    "metaDescription": "SeparateVocalsレビュー：ブラウザで使える無料のボーカル除去。Standardは5分までタブ内で処理、クラウドのEnhanced HDで4ステム。料金と制限。",
    "twitterDescription": "SeparateVocalsは曲のボーカルをブラウザのタブ内で除去し、5分まで無料。オプションのクラウドモードで4ステムにも対応。",
    "audience": "ボーカル除去やカラオケ音源づくりを手早く済ませたい歌い手、音楽家、動画制作者で、ブラウザ内で動く部分とアップロードされる部分を知りたい人向け。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SeparateVocalsレビュー",
    "targetKeywords": [
      "separatevocals レビュー",
      "separatevocals",
      "ボーカル除去 ブラウザ",
      "ボーカル除去 無料 アップロードなし",
      "ステム分離 オンライン ai",
      "カラオケ 音源 作成 ブラウザ",
      "ボーカルリムーバー オフライン"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**SeparateVocalsは曲や動画のボーカルをブラウザ内で除去し、5分までのファイルなら無料で、メーカーによれば音声のアップロードもありません。** **4ステムが使えるのは有料でオプションのクラウドモードEnhanced HDだけで、こちらはファイルをアップロードします。**",
    "quickAnswerTop": {
      "ja": {
        "question": "SeparateVocalsは曲をアップロードしますか。",
        "answer": "メーカーによれば、Standardモードではアップロードしません。デコード、分離、書き出しはブラウザのタブ内で行われます。Enhanced HDは別のオプションのクラウドモードで、ファイルをアップロードします。メーカーは、アップロードは7日後、完成したステムは30日後に削除されるとしています。",
        "bullets": [
          "Standardモードは5分までの曲が無料で、メーカーによれば登録は不要です。",
          "VocalsとInstrumentalのステムを16ビットWAVまたは320 kbpsのMP3で書き出せます。",
          "4ステム（Vocals、Drums、Bass、Other）は有料のクラウドモードのみです。",
          "Windows、macOS、Linux、iPhone、Android向けのWebアプリで、インストールは不要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "SeparateVocalsを使う前に",
        "anchor": "before-you-install"
      },
      {
        "label": "SeparateVocalsとは",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "メーカーが説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "動作条件と制限",
        "anchor": "requirements"
      },
      {
        "label": "料金とライセンス",
        "anchor": "licences"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SeparateVocalsは、曲や動画をボーカルとインストゥルメンタルの2つのステムに分けるWebアプリで、メーカーによればブラウザ内で動く無料のStandardモードと、有料でオプションのクラウドモードがあります。"
          },
          {
            "type": "plain-terms",
            "text": "Webページを開き、手元のファイルを選ぶと、2つの音声ファイルが返ってきます。5分までの曲なら、メーカーによれば処理はサーバーではなく自分のパソコンやスマートフォンで行われます。"
          }
        ],
        "items": [
          "メンテナンス：メーカーの更新履歴で2026年12月17日付けのバージョン1.5のため、更新停止の警告は付きません。",
          "2つのモード：Standardはブラウザ内で動き、Enhanced HDはメーカーのクラウドで動き、4ステムにも対応します。",
          "対応環境：Windows、macOS、Linux、iPhone、Androidの最新ブラウザで、ダウンロードできるアプリはありません。",
          "料金：Standardモードは5分まで無料で、それより長い曲やEnhanced HD向けのサブスクリプションと分数パックは米ドルで請求されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、メーカーのトップ、料金、プライバシー、利用規約、概要、更新履歴の各ページを2026年12月29日に読んだ内容に基づいています。PromptQuorumはSeparateVocalsを実行しておらず、出力を聴いたりネットワーク通信を観察したりもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SeparateVocalsを使う前に",
        "content": "**最初に次の4点を確認してください：使うモード、曲の長さ、使う端末、そしてサービスの運営者です。**",
        "items": [
          "最初に書かれていないこと：見出しには「無料」「アップロードなし」とありますが、これはStandardモードと5分までの曲に当てはまる話です。それより長い曲、4ステム、クラウドモードにはサブスクリプションか分数パックが必要です（料金とライセンスを参照）。",
          "スマートフォンでは軽い方式になります：メーカーの[プライバシーポリシー](https://separatevocals.com/privacy)によれば、WebGPU対応のデスクトップブラウザはニューラルモデルを実行し、モバイルなどのブラウザはスペクトル分離を使います。トップページには、中央定位の楽器や強いリバーブがあるとボーカルが聞こえる形で残ることがあると書かれています。",
          "メーカーが挙げる制限：一度に1曲だけ、YouTubeやストリーミングのリンクは使えない、マイクや通話のライブ処理はできない、動画は音声ステムに分かれるだけで動画ファイルには戻されない、の4点です。",
          "注意したい点：[利用規約](https://separatevocals.com/terms)は、自分が所有するか編集を許可された録音だけを処理するよう求めています。また各ページには会社名、住所、国の記載がありません。",
          "代替：[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)は無料のオープンソースのデスクトップアプリ、[AudioGhost](/ja/power-local-llm/audioghost-ai-review)は言葉で指定した音を除去または抽出します。"
        ],
        "note": "2026年12月29日に読みました。"
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "SeparateVocalsとは",
        "content": [
          "**SeparateVocalsは、音声や動画のファイルからVocalsステムとInstrumentalステムを返す、ブラウザ上のボーカル除去・ステム分離ツールです。** ページにファイルをドロップし、2つのステムを並べて聴き、調整パネルで分離の強さ、低音のカットオフ、ボーカルの高域カットを変えて、結果をダウンロードします。",
          "[概要ページ](https://separatevocals.com/about)は「独立したWebオーディオツール」と説明するだけで、会社名、住所、国は示していません。連絡先はメールアドレスのみです。更新履歴は2026年11月25日の公開から始まり、その後の数週間でバージョン1.2から1.5までが並んでいるため、ツールは公開から約1か月です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**SeparateVocalsはブラウザで使います。ダウンロードやインストールは必要ありません。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Webアプリ",
            "内容": "[SeparateVocalsを開く](https://separatevocals.com)：メーカーによれば、Windows、macOS、Linux、iPhone（Safari）、Android（Chrome）の最新ブラウザで使えます"
          },
          {
            "項目": "公式サイト",
            "内容": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "項目": "料金",
            "内容": "[料金ページ](https://separatevocals.com/pricing)"
          },
          {
            "項目": "バージョン履歴",
            "内容": "[更新履歴](https://separatevocals.com/changelog)：2026年12月17日にv1.5"
          },
          {
            "項目": "ソースコード",
            "内容": "見つかりませんでした"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[SeparateVocalsのプライバシーポリシー](https://separatevocals.com/privacy)（最終更新2026年11月26日）"
          }
        ],
        "note": "バージョン1.5。2026年12月29日に読みました。"
      },
      "features": {
        "id": "key-features",
        "title": "メーカーが説明する機能",
        "content": "**これらの機能はメーカーのページの記載で、ここでは試していません。**",
        "items": [
          "**Standardモードの2ステム：** VocalsステムとInstrumentalステム。再生はInstrumental、Vocals、Originalの各モードに切り替えられ、ステムごとのフェーダーがあります。",
          "**調整パネル：** 分離の強さ（40〜100%、初期値82%）、低音保持のカットオフ（80〜400 Hz、初期値180 Hz）、ボーカルの高域カット（3,000〜14,000 Hz、初期値7,500 Hz）で、ファイルを読み込み直さずに再分離できます。",
          "**書き出し：** Standardモードは16ビットのステレオWAVまたは320 kbpsのMP3、Enhanced HDは320 kbpsのステレオMP3ステムです。",
          "**入力：** 500 MBまでのMP3、WAV、FLAC、M4A、OGG、AAC、WEBM、MP4、MOV、MKV、AVI。動画は音声ステムとして書き出され、音声を動画ファイルに戻すことはしません。",
          "**Enhanced HD（クラウド）：** 20分までの曲で2ステムまたは4ステム（Vocals、Drums、Bass、Other）。メーカーは、モノラル、ライブ録音、リバーブの強い録音に勧めています。",
          "**プレビュー：** 両モードで曲の冒頭30秒を無料でプレビューでき、試せるサンプル曲もあります。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作条件と制限",
        "content": "**SeparateVocalsには最新のブラウザと端末内のファイルが必要で、WebGPU対応のデスクトップブラウザではニューラルモデル、それ以外の端末では軽い方式が使われます。**",
        "items": [
          "WebGPU対応のデスクトップブラウザ：Standardモードは、プライバシーポリシーが読み取り専用キャッシュと呼ぶ1回限りのダウンロードのあと、ブラウザ内でKim Vocal 2（MDX-Net、ONNX）モデルを実行します。",
          "スマートフォンとWebGPU非対応ブラウザ：プライバシーポリシーと利用規約によれば、Standardモードはニューラルモデルではなく2048ポイントのスペクトル分離（Web Audio API経由のSTFT）を使います。スマートフォンではStandardモードは15分までです。",
          "長さ：Standardモードは5分まで無料で、それより長い曲には週額または月額のサブスクリプションが必要です。Enhanced HDは20分までの曲に対応します。",
          "ファイルサイズ：1ファイルあたり500 MBまで。",
          "一度に1曲：メーカーによれば、ワークスペースにバッチ処理のキューはありません。",
          "ローカルファイルのみ：YouTubeやSpotifyのリンク、DRM付きのダウンロードは開けません。",
          "ライブ用途には不向き：メーカーによれば、処理するのは録音済みのファイルで、マイク入力や通話は対象外です。",
          "品質：利用規約には、モノラル録音、低ビットレートのストリーム、強いリバーブでは残留ノイズが出ることがあると書かれています。PromptQuorumは何も測定していません。"
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "料金とライセンス",
        "content": "**Standardモードは5分まで無料で、それを超える分はすべて米ドルの有料です。**",
        "items": [
          "**無料：** 登録なしで5分までの曲に使えるStandardモード、両モードの30秒無料プレビュー、登録時の2分間のEnhanced HD無料分。",
          "**週額：** 週4.90米ドル（通常5.90米ドルの17%オフと表示）で、Standardの長さは無制限、Enhanced HDは週120分。",
          "**月額：** 月14.99米ドル（通常19.90米ドルの25%オフと表示）で、Standardの長さは無制限、Enhanced HDは月500分。",
          "**Pay As You Go：** 60分、180分、500分がそれぞれ4.90、9.90、19.90米ドルで、分数に有効期限はありません。2ステムは1分につき1分、4ステムは2分を消費します。料金ページには、地域によって、単発パック向けにPayPay、KakaoPay、Pix、Alipay、WeChat Payなどのローカル決済が使えると書かれています。",
          "**サブスクリプションは自動更新**で、Dashboard、Billingで解約するまで続き、使い切れなかった分は繰り越されません。料金ページによれば、支払いはWaffoがmerchant of recordとして処理します。",
          "**あなたの音楽：** メーカーは、ファイルに対する権利を主張せず、AIの学習にも使わないとしています。利用規約は、自分が所有するか編集できる録音だけを処理するよう求めています。",
          "**ツール自体：** クローズドなWebサービスで、ライセンス文もソースコードも見つからず、利用規約では「現状有姿」で提供されます。メーカーはKim Vocal 2とDemucsをモデルとして挙げていますが、PromptQuorumはそれらのライセンスを確認していません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "料金は2026年12月29日時点でメーカーが表示している米ドル価格で、変更される場合があります。ページの記載をまとめたものであり、法的助言ではありません。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**メーカーによれば、Standardモードは音声のデコード、分離、書き出しをブラウザのタブ内で行い何もアップロードしませんが、Enhanced HDはファイルをメーカーのクラウドにアップロードします。** [プライバシーポリシー](https://separatevocals.com/privacy)によれば、Enhanced HDのアップロードは転送中に暗号化され、AIの学習には使われず、7日後に自動削除され、完成したステムは30日後に削除されます。",
          "メーカーは自分で確かめることを勧めています。[概要ページ](https://separatevocals.com/about)では、ブラウザの開発者ツールのNetworkタブを見るか、ページを読み込んだあとにWi-Fiを切ることを提案しています。",
          "ポリシーにあるその他のデータの流れ：公開ページでのPVUV.aiによるページビュー解析（Cookie設定でオフにできます）、Google Fontsから読み込むフォント、そしてログインや分数の購入をした場合のアカウントのメールアドレスと請求記録です。ページとモデルは一度読み込む必要があるため、「オフライン」は最初の読み込みのあとという意味です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはメーカーのページを読んだ内容であり、ネットワーク通信を監視した結果ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Ultimate Vocal Remover](/ja/power-local-llm/ultimate-vocal-remover-review)",
            "対応OS": "Windows、macOS",
            "価格／ライセンス": "無料／MIT（アプリのコード）",
            "主な違い": "自分のパソコンで動くデスクトップアプリ。Webページも分数パックもなし"
          },
          {
            "アプリ": "[AudioGhost](/ja/power-local-llm/audioghost-ai-review)",
            "対応OS": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／MIT（アプリ）",
            "主な違い": "言葉で指定した音を除去または抽出"
          },
          {
            "アプリ": "[NextGenUp](/ja/power-local-llm/nextgenup-review)",
            "対応OS": "macOS、Windows、Linux、Android",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ボーカル分離とオーディオクリーニングを備えたツール集。画像・動画の高画質化が中心"
          }
        ],
        "note": "これらは関連するオーディオツールであり、同じ製品ではありません。SeparateVocalsとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SeparateVocalsはオフラインで使えますか。",
            "a": "インストール型のアプリとしては使えません。まずページとモデルを読み込む必要があり、そのあとはメーカーによればStandardモードがブラウザ内で動きます。概要ページは、確認のために読み込み後にWi-Fiを切ることを提案しています。PromptQuorumは試していません。"
          },
          {
            "q": "曲をドラムとベースに分けられますか。",
            "a": "分けられるのは有料のクラウドモードEnhanced HDだけで、Vocals、Drums、Bass、Otherの4ステムに対応します。Standardモードで得られるのはVocalsとInstrumentalです。"
          },
          {
            "q": "どのファイルを開けますか。",
            "a": "音声はMP3、WAV、FLAC、M4A、OGG、AAC、WEBM、動画はMP4、MOV、MKV、AVIで、500 MBまでです。YouTubeやストリーミングのリンクは開けません。"
          },
          {
            "q": "iPhoneやAndroidスマートフォンでも動きますか。",
            "a": "メーカーによれば、iPhoneのSafariとAndroidのChromeで動きます。ただしStandardモードは15分までで、ニューラルモデルではなく軽いスペクトル方式になります。"
          },
          {
            "q": "カラオケ練習用の音源を作ってもよいですか。",
            "a": "メーカーは、練習や学習、カラオケのために、自分が所有するか編集を許可された録音だけを処理するよう利用規約で求めています。そのため、元の録音の権利が引き続き重要です。これは一般的な情報であり、法的助言ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "SeparateVocalsは、何もインストールせずにカラオケ音源やアカペラを作れる、更新されたばかりの手軽な方法で、メーカーによれば無料のStandardモードは5分までのファイルで音声をブラウザ内にとどめます。料金よりモードの違いが重要です。スマートフォンや代替の方式はデスクトップのモデルより軽く、4ステムにはファイルをアップロードする有料のクラウドモードが必要で、各ページは会社名も国も示していません。PromptQuorumは出力を聴いていないため、頼る前に無料の30秒プレビューで試してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[SeparateVocalsのトップページ](https://separatevocals.com)と[料金ページ](https://separatevocals.com/pricing)、2026年12月29日に閲覧。",
          "[更新履歴](https://separatevocals.com/changelog)と[概要ページ](https://separatevocals.com/about)、2026年12月29日に閲覧。",
          "[プライバシーポリシー](https://separatevocals.com/privacy)と[利用規約](https://separatevocals.com/terms)、いずれも最終更新2026年11月26日、2026年12月29日に閲覧。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ultimate Vocal Removerレビュー](/ja/power-local-llm/ultimate-vocal-remover-review) — ステム分離用の無料デスクトップアプリ。",
          "[AudioGhostレビュー](/ja/power-local-llm/audioghost-ai-review) — 言葉で指定した音を除去または抽出。",
          "[NextGenUpレビュー](/ja/power-local-llm/nextgenup-review) — ボーカル分離とオーディオクリーニングを備えたツール集。",
          "[ローカルAI音楽・オーディオアプリのおすすめ](/ja/power-local-llm/best-local-ai-music-audio-apps) — 用途別の選び方。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの完全なカタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "title": "SeparateVocals 评测：在浏览器中运行的免费人声消除工具",
    "seoTitle": "SeparateVocals 评测：浏览器人声消除工具",
    "intro": "SeparateVocals 是一款网页应用，可把歌曲或视频音轨分成人声和伴奏。据厂商称，其免费的 Standard 模式在你自己的浏览器标签页内完成处理，5 分钟以内的文件无需上传、无需注册。可选的付费云端模式 Enhanced HD 另外提供 4 轨分离。最新版本是 v1.5，厂商[更新日志](https://separatevocals.com/changelog)标注日期为2026年12月17日。PromptQuorum 于2026年12月29日阅读了厂商页面，未运行该工具，也未听过其输出。",
    "metaDescription": "SeparateVocals 评测：免费的浏览器人声消除工具。Standard 模式在标签页内处理 5 分钟以内的文件；云端 Enhanced HD 提供 4 轨。含价格与限制。",
    "twitterDescription": "SeparateVocals 在浏览器标签页内消除歌曲人声，5 分钟以内免费。可选云端模式提供 4 轨分离。",
    "audience": "想快速消除人声或制作卡拉 OK 伴奏的歌手、音乐人和视频创作者，需要了解哪些处理在浏览器内完成、哪些会被上传。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SeparateVocals 评测",
    "targetKeywords": [
      "separatevocals 评测",
      "separatevocals",
      "浏览器人声消除",
      "免费人声消除 不上传",
      "在线 AI 分轨",
      "浏览器制作卡拉OK伴奏",
      "离线人声消除"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**SeparateVocals 在浏览器中消除歌曲或视频里的人声，5 分钟以内的文件免费，且据厂商称不上传音频。** **想要 4 轨只能用可选的付费云端模式 Enhanced HD，而它会上传你的文件。**",
    "quickAnswerTop": {
      "zh": {
        "question": "SeparateVocals 会上传我的歌曲吗？",
        "answer": "据厂商称，Standard 模式不会：解码、分离和导出都在浏览器标签页内完成。Enhanced HD 是另外的可选云端模式，会上传文件；厂商称上传的文件 7 天后删除，生成的分轨 30 天后删除。",
        "bullets": [
          "免费的 Standard 模式支持 5 分钟以内的歌曲，据厂商称无需注册。",
          "可把人声和伴奏分轨导出为 16 位 WAV 或 320 kbps MP3。",
          "4 轨（Vocals、Drums、Bass、Other）仅限付费云端模式。",
          "适用于 Windows、macOS、Linux、iPhone 和 Android 的网页应用，无需安装。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "使用 SeparateVocals 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 SeparateVocals？",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "厂商描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "运行要求与限制",
        "anchor": "requirements"
      },
      {
        "label": "价格与许可",
        "anchor": "licences"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代方案",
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
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SeparateVocals 是一款网页应用，把歌曲或视频分成人声轨和伴奏轨，据厂商称免费的 Standard 模式在浏览器内运行，另有可选的付费云端模式。"
          },
          {
            "type": "plain-terms",
            "text": "你打开网页，选择设备上的文件，就会得到两个音频文件；5 分钟以内的歌曲据厂商称由你自己的电脑或手机处理，而不是由服务器处理。"
          }
        ],
        "items": [
          "维护情况：厂商更新日志中版本 1.5 的日期为2026年12月17日，因此不适用“项目停更”警告。",
          "两种模式：Standard 在浏览器内运行，Enhanced HD 在厂商的云端运行，并提供 4 轨。",
          "平台：Windows、macOS、Linux、iPhone 或 Android 上的较新浏览器；没有可下载的应用。",
          "价格：Standard 模式 5 分钟以内免费；更长歌曲和 Enhanced HD 所需的订阅与分钟包以美元计费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于厂商的首页、价格、隐私、条款、关于和更新日志页面，阅读日期为2026年12月29日。PromptQuorum 未运行 SeparateVocals，也未听过其输出或观察其网络流量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "使用 SeparateVocals 之前",
        "content": "**先确认四件事：你使用的模式、歌曲时长、所用设备，以及谁在运营这项服务。**",
        "items": [
          "一开始没有说明的：标题写着“免费”和“零上传”，但这只适用于 Standard 模式和 5 分钟以内的歌曲；更长的歌曲、4 轨和云端模式需要订阅或分钟包（见价格与许可）。",
          "手机使用更轻量的方法：据厂商[隐私政策](https://separatevocals.com/privacy)，支持 WebGPU 的桌面浏览器运行神经网络模型，而移动端和其他浏览器使用频谱分离；首页提醒，若乐器居中或混响很重，可能残留可听见的人声。",
          "厂商列出的限制：一次只处理一首、不支持 YouTube 或流媒体链接、不支持实时麦克风或通话处理，视频只会被拆成音频分轨，不会把声音重新合成回视频文件。",
          "需要留意的地方：[服务条款](https://separatevocals.com/terms)要求只处理你拥有或获准编辑的录音，而这些页面没有写明公司、地址或国家。",
          "替代方案：[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review) 是免费的开源桌面应用；[AudioGhost](/zh/power-local-llm/audioghost-ai-review) 可按你的文字描述移除或保留某种声音。"
        ],
        "note": "阅读日期：2026年12月29日。"
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "什么是 SeparateVocals？",
        "content": [
          "**SeparateVocals 是一款基于浏览器的人声消除与分轨工具，可从音频或视频文件得到一条人声轨和一条伴奏轨。** 你把文件拖到页面上，并排试听两条分轨，在调节面板中设置分离强度、低频截止点和人声高频截止，然后下载结果。",
          "[关于页面](https://separatevocals.com/about)称它是“一款独立的网页音频工具”，没有写明公司、地址或国家，唯一的联系方式是一个电子邮箱。更新日志从2026年11月25日的公开发布开始，随后几周列出了 1.2 到 1.5 版，所以这款工具大约只有一个月的历史。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**SeparateVocals 在浏览器中使用，无需下载或安装。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "网页应用",
            "说明": "[打开 SeparateVocals](https://separatevocals.com)：据厂商称，可在 Windows、macOS、Linux、iPhone（Safari）或 Android（Chrome）的较新浏览器中使用"
          },
          {
            "项目": "官网",
            "说明": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "项目": "价格",
            "说明": "[价格页面](https://separatevocals.com/pricing)"
          },
          {
            "项目": "版本历史",
            "说明": "[更新日志](https://separatevocals.com/changelog)：v1.5，2026年12月17日"
          },
          {
            "项目": "源代码",
            "说明": "未找到"
          },
          {
            "项目": "隐私政策",
            "说明": "[SeparateVocals 隐私政策](https://separatevocals.com/privacy)，最近更新于2026年11月26日"
          }
        ],
        "note": "版本 1.5，阅读日期：2026年12月29日。"
      },
      "features": {
        "id": "key-features",
        "title": "厂商描述的功能",
        "content": "**以下功能来自厂商页面的描述，此处均未测试。**",
        "items": [
          "**Standard 模式的两条分轨：** 一条人声轨和一条伴奏轨，可在 Instrumental、Vocals 和 Original 三种播放模式间切换，并有分轨推子。",
          "**调节面板：** 分离强度（40% 至 100%，默认 82%）、低频保留截止点（80 至 400 Hz，默认 180 Hz）和人声高频截止（3,000 至 14,000 Hz，默认 7,500 Hz），无需重新加载文件即可重新分离。",
          "**导出：** Standard 模式导出 16 位立体声 WAV 或 320 kbps MP3；Enhanced HD 导出 320 kbps 立体声 MP3 分轨。",
          "**输入：** 最大 500 MB 的 MP3、WAV、FLAC、M4A、OGG、AAC、WEBM、MP4、MOV、MKV 和 AVI 文件。处理视频时导出音频分轨，不会把声音放回视频文件。",
          "**Enhanced HD（云端）：** 对 20 分钟以内的歌曲提供 2 轨或 4 轨（Vocals、Drums、Bass、Other），厂商推荐用于单声道、现场和混响很重的录音。",
          "**预览：** 两种模式都提供歌曲前 30 秒的免费预览，还有可试用的示例曲目。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求与限制",
        "content": "**SeparateVocals 需要较新的浏览器和设备上的文件；支持 WebGPU 的桌面浏览器使用神经网络模型，其他设备使用更轻量的方法。**",
        "items": [
          "支持 WebGPU 的桌面浏览器：Standard 模式在一次性下载（隐私政策称之为只读缓存）后，在浏览器内运行 Kim Vocal 2（MDX-Net、ONNX）模型。",
          "手机和不支持 WebGPU 的浏览器：据隐私政策和条款，Standard 模式使用 2048 点频谱分离（通过 Web Audio API 的 STFT），而不是神经网络模型；在手机上 Standard 模式限 15 分钟。",
          "时长：Standard 模式 5 分钟以内免费，更长的歌曲需要周付或月付订阅。Enhanced HD 支持最长 20 分钟的歌曲。",
          "文件大小：每个文件最大 500 MB。",
          "一次一首：厂商称工作区没有批量队列。",
          "仅限本地文件：无法打开 YouTube 和 Spotify 链接以及带 DRM 的下载。",
          "不适合实时使用：厂商称它处理的是已录制的文件，不处理麦克风输入或通话。",
          "质量：条款称单声道录音、低码率音频流和重混响可能留下残留痕迹；PromptQuorum 未做任何测量。"
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "价格与许可",
        "content": "**Standard 模式 5 分钟以内免费，超出部分全部收费，以美元计价。**",
        "items": [
          "**免费：** 5 分钟以内的歌曲可用 Standard 模式且无需注册，两种模式都有 30 秒免费预览，注册时赠送 2 分钟 Enhanced HD。",
          "**周付：** 每周 $4.90（标注为常规价 $5.90 的 17% 折扣），Standard 时长不限，每周含 120 分钟 Enhanced HD。",
          "**月付：** 每月 $14.99（标注为常规价 $19.90 的 25% 折扣），Standard 时长不限，每月含 500 分钟 Enhanced HD。",
          "**Pay As You Go：** 60、180 或 500 分钟，价格分别为 $4.90、$9.90 或 $19.90；分钟数不会过期。2 轨每分钟消耗 1 分钟，4 轨消耗 2 分钟。价格页面称，一次性分钟包可按地区使用 Pix、KakaoPay、PayPay、支付宝（Alipay）和微信支付（WeChat Pay）等本地钱包。",
          "**订阅自动续费**，直到你在 Dashboard、Billing 中取消，未用完的订阅分钟不会结转。据价格页面，付款由 Waffo 作为 merchant of record 处理。",
          "**你的音乐：** 厂商称不对你的文件主张任何权利，也从不用于训练 AI；条款要求只处理你拥有或可以编辑的录音。",
          "**工具本身：** 闭源网络服务；未找到许可证文本和源代码，条款按“现状”提供。厂商称所用模型为 Kim Vocal 2 和 Demucs；PromptQuorum 未核对这些模型的许可证。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "价格为厂商在2026年12月29日列出的美元价格，可能变动。以上总结的是页面所述内容，不构成法律意见。"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据厂商称，Standard 模式在你的浏览器标签页内解码、分离并导出音频，不上传任何内容，而 Enhanced HD 会把文件上传到厂商的云端。** [隐私政策](https://separatevocals.com/privacy)称，Enhanced HD 上传的文件在传输中加密，从不用于训练 AI，并在 7 天后自动删除，生成的分轨在 30 天后删除。",
          "厂商鼓励你自行验证：其[关于页面](https://separatevocals.com/about)建议查看浏览器开发者工具的 Network 标签页，或在页面加载后断开 Wi-Fi。",
          "政策中提到的其他数据流：公开页面上的 PVUV.ai 访问统计（可在 Cookie 设置中关闭）、从 Google Fonts 加载的字体，以及你登录或购买分钟包时的账户邮箱和账单记录。页面和模型需要先加载一次，所以“离线”指的是首次加载之后。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上内容来自阅读厂商页面，而不是监测网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Ultimate Vocal Remover](/zh/power-local-llm/ultimate-vocal-remover-review)",
            "平台": "Windows、macOS",
            "价格／许可证": "免费／MIT（应用代码）",
            "主要区别": "在你自己的电脑上运行的桌面应用；没有网页，也没有分钟包"
          },
          {
            "应用": "[AudioGhost](/zh/power-local-llm/audioghost-ai-review)",
            "平台": "Windows、macOS、Linux",
            "价格／许可证": "免费／MIT（应用）",
            "主要区别": "按文字描述移除或保留某种声音"
          },
          {
            "应用": "[NextGenUp](/zh/power-local-llm/nextgenup-review)",
            "平台": "macOS、Windows、Linux、Android",
            "价格／许可证": "免费／MIT",
            "主要区别": "带人声分离和音频清理的工具箱；以图像和视频放大为主"
          }
        ],
        "note": "这些是相关的音频工具，并非完全相同的产品。均未与 SeparateVocals 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SeparateVocals 可以离线使用吗？",
            "a": "不能作为已安装的应用离线使用。需要先加载页面和模型；之后据厂商称 Standard 模式在浏览器内运行，其关于页面建议加载后断开 Wi-Fi 来验证。PromptQuorum 未测试这一点。"
          },
          {
            "q": "能把歌曲分成鼓和贝斯吗？",
            "a": "只能用 Enhanced HD，即付费云端模式，它提供 4 轨：Vocals、Drums、Bass 和 Other。Standard 模式只给出人声和伴奏。"
          },
          {
            "q": "它能打开哪些文件？",
            "a": "音频支持 MP3、WAV、FLAC、M4A、OGG、AAC 和 WEBM，视频支持 MP4、MOV、MKV 和 AVI，最大 500 MB。无法打开 YouTube 或流媒体链接。"
          },
          {
            "q": "能在 iPhone 或 Android 手机上用吗？",
            "a": "据厂商称可以，在 iPhone 的 Safari 和 Android 的 Chrome 中使用；Standard 模式限 15 分钟，并使用更轻量的频谱方法而不是神经网络模型。"
          },
          {
            "q": "分轨可以商用吗？",
            "a": "厂商称不对你的文件主张权利，但其条款要求只处理你拥有或获准编辑的录音，所以原始录音的权利仍然起决定作用。以上仅为一般信息，不构成法律意见。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "SeparateVocals 是一种无需安装、刚刚更新过的快速制作卡拉 OK 或清唱音轨的方法，据厂商称，免费的 Standard 模式在 5 分钟以内的文件上把音频留在浏览器中。模式比价格更重要：手机和备用方法比桌面模型更轻量，4 轨需要会上传文件的付费云端模式，而页面没有写明公司和国家。PromptQuorum 没有听过输出，因此在依赖它之前请先试试免费的 30 秒预览。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[SeparateVocals 首页](https://separatevocals.com)和[价格页面](https://separatevocals.com/pricing)，阅读日期：2026年12月29日。",
          "[更新日志](https://separatevocals.com/changelog)和[关于页面](https://separatevocals.com/about)，阅读日期：2026年12月29日。",
          "[隐私政策](https://separatevocals.com/privacy)和[服务条款](https://separatevocals.com/terms)，均更新于2026年11月26日，阅读日期：2026年12月29日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ultimate Vocal Remover 评测](/zh/power-local-llm/ultimate-vocal-remover-review) — 用于分轨的免费桌面应用。",
          "[AudioGhost 评测](/zh/power-local-llm/audioghost-ai-review) — 按描述移除或保留某种声音。",
          "[NextGenUp 评测](/zh/power-local-llm/nextgenup-review) — 带人声分离和音频清理的工具箱。",
          "[最佳本地 AI 音乐与音频应用](/zh/power-local-llm/best-local-ai-music-audio-apps) — 按用途挑选。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة SeparateVocals: أداة مجانية لإزالة الغناء تعمل داخل المتصفح",
    "seoTitle": "مراجعة SeparateVocals: إزالة الغناء في المتصفح",
    "intro": "SeparateVocals تطبيق ويب يفصل أغنية أو مسار صوت فيديو إلى غناء وموسيقى مصاحبة. وبحسب الجهة المطوّرة، يعمل وضع Standard المجاني داخل علامة تبويب متصفحك دون رفع ودون تسجيل، للملفات حتى 5 دقائق. ويضيف وضع سحابي مدفوع واختياري هو Enhanced HD الفصل إلى 4 مسارات. أحدث إصدار هو v1.5 بتاريخ 17 ديسمبر 2026 في [سجل التغييرات](https://separatevocals.com/changelog) لدى الجهة المطوّرة. قرأ PromptQuorum صفحات الجهة المطوّرة في 29 ديسمبر 2026 ولم يشغّل الأداة ولم يستمع إلى مخرجاتها.",
    "metaDescription": "مراجعة SeparateVocals: أداة مجانية لإزالة الغناء في المتصفح. وضع Standard يعمل في التبويب حتى 5 دقائق، والسحابة Enhanced HD تضيف 4 مسارات. الأسعار والحدود.",
    "twitterDescription": "تزيل SeparateVocals الغناء من أغنية داخل تبويب المتصفح، مجانًا حتى 5 دقائق. ويضيف وضع سحابي اختياري 4 مسارات.",
    "audience": "للمغنين والموسيقيين وصنّاع الفيديو الذين يريدون إزالة الغناء أو صنع مسار كاريوكي بسرعة ويحتاجون إلى معرفة ما يعمل داخل المتصفح وما يُرفع.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة SeparateVocals",
    "targetKeywords": [
      "مراجعة separatevocals",
      "separatevocals",
      "إزالة الغناء في المتصفح",
      "إزالة الغناء مجانًا بدون رفع",
      "فصل المسارات بالذكاء الاصطناعي أونلاين",
      "صنع كاريوكي في المتصفح",
      "إزالة الغناء دون اتصال"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**تزيل SeparateVocals الغناء من أغنية أو فيديو داخل متصفحك، مجانًا للملفات حتى 5 دقائق، وبحسب الجهة المطوّرة دون رفع الصوت.** **الوضع السحابي المدفوع والاختياري Enhanced HD هو الطريقة الوحيدة للحصول على 4 مسارات، وهو يرفع ملفك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل ترفع SeparateVocals أغنيتي؟",
        "answer": "ليس في وضع Standard بحسب الجهة المطوّرة: فك الترميز والفصل والتصدير تتم داخل علامة تبويب متصفحك. أما Enhanced HD فوضع سحابي منفصل واختياري يرفع الملف؛ وتقول الجهة المطوّرة إن المرفوعات تُحذف بعد 7 أيام والمسارات الجاهزة بعد 30 يومًا.",
        "bullets": [
          "وضع Standard مجاني للأغاني حتى 5 دقائق ودون تسجيل، بحسب الجهة المطوّرة.",
          "يصدّر مساري الغناء والموسيقى المصاحبة بصيغة WAV بدقة 16 بت أو MP3 بمعدل 320 kbps.",
          "4 مسارات (Vocals وDrums وBass وOther) في الوضع السحابي المدفوع فقط.",
          "تطبيق ويب لأنظمة Windows وmacOS وLinux وiPhone وAndroid؛ لا شيء يُثبَّت."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل استخدام SeparateVocals",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو SeparateVocals؟",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات التي تصفها الجهة المطوّرة",
        "anchor": "key-features"
      },
      {
        "label": "المتطلبات والقيود",
        "anchor": "requirements"
      },
      {
        "label": "الأسعار والترخيص",
        "anchor": "licences"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "المنافسون والبدائل",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SeparateVocals تطبيق ويب يفصل أغنية أو فيديو إلى مسار غناء ومسار موسيقى مصاحبة، مع وضع Standard مجاني يعمل بحسب الجهة المطوّرة داخل المتصفح، ووضع سحابي مدفوع واختياري."
          },
          {
            "type": "plain-terms",
            "text": "تفتح صفحة ويب وتختار ملفًا من جهازك فتحصل على ملفي صوت؛ وحتى 5 دقائق يتم العمل بحسب الجهة المطوّرة على حاسوبك أو هاتفك بدل خادم."
          }
        ],
        "items": [
          "الصيانة: الإصدار 1.5 بتاريخ 17 ديسمبر 2026 في سجل تغييرات الجهة المطوّرة، فلا ينطبق تحذير المشروع المتوقف.",
          "وضعان: Standard يعمل في المتصفح، وEnhanced HD يعمل في سحابة الجهة المطوّرة ويقدّم 4 مسارات أيضًا.",
          "المنصات: متصفح حديث على Windows أو macOS أو Linux أو iPhone أو Android؛ ولا يوجد تطبيق للتنزيل.",
          "الأسعار: وضع Standard مجاني حتى 5 دقائق؛ والاشتراكات وحزم الدقائق للأغاني الأطول ولوضع Enhanced HD تُحتسب بالدولار الأمريكي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات الجهة المطوّرة: الرئيسية والأسعار والخصوصية والشروط و«حول» وسجل التغييرات، وقد قُرئت في 29 ديسمبر 2026. لم يشغّل PromptQuorum أداة SeparateVocals ولم يستمع إلى مخرجاتها ولم يراقب حركة الشبكة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل استخدام SeparateVocals",
        "content": "**تحقق أولًا من أربعة أمور: الوضع الذي تستخدمه، وطول أغنيتك، وجهازك، ومن يشغّل الخدمة.**",
        "items": [
          "ما لا يُقال من البداية: العنوان يقول «مجاني» و«بلا رفع»، لكن ذلك ينطبق على وضع Standard وعلى الأغاني حتى 5 دقائق؛ أما الأغاني الأطول و4 مسارات والوضع السحابي فتحتاج إلى اشتراك أو حزمة دقائق (انظر الأسعار والترخيص).",
          "الهواتف تستخدم طريقة أخف: بحسب [سياسة الخصوصية](https://separatevocals.com/privacy) لدى الجهة المطوّرة، تشغّل متصفحات سطح المكتب التي تدعم WebGPU نموذجًا عصبيًا، بينما تستخدم متصفحات الجوال وغيرها فصلًا طيفيًا، وتحذّر الصفحة الرئيسية من أنه قد يترك آثارًا مسموعة من الغناء مع الآلات المتمركزة أو الصدى الكثيف.",
          "حدود تذكرها الجهة المطوّرة: أغنية واحدة في كل مرة، ولا روابط YouTube أو البث، ولا معالجة مباشرة للميكروفون أو المكالمات، ويُفصل الفيديو إلى مسارات صوت دون إعادة الصوت إلى ملف فيديو.",
          "أسباب للحذر: تطلب [الشروط](https://separatevocals.com/terms) معالجة التسجيلات التي تملكها أو لديك إذن بتعديلها فقط، ولا تذكر الصفحات شركة أو عنوانًا أو دولة.",
          "البدائل: [Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) تطبيق سطح مكتب مجاني ومفتوح المصدر؛ و[AudioGhost](/ar/power-local-llm/audioghost-ai-review) يزيل صوتًا تصفه أو يُبقيه."
        ],
        "note": "قُرئ في 29 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "ما هو SeparateVocals؟",
        "content": [
          "**SeparateVocals أداة في المتصفح لإزالة الغناء وفصل المسارات، تُعيد مسار غناء ومسار موسيقى مصاحبة من ملف صوتي أو فيديو.** تسحب ملفًا إلى الصفحة، وتستمع إلى المسارين جنبًا إلى جنب، وتضبط قوة الفصل وحد قطع الجهير وقطع الترددات العالية للغناء في لوحة ضبط، ثم تنزّل النتيجة.",
          "تصفها [صفحة «حول»](https://separatevocals.com/about) بأنها «أداة صوت ويب مستقلة» ولا تذكر شركة أو عنوانًا أو دولة؛ ووسيلة الاتصال الوحيدة عنوان بريد إلكتروني. يبدأ سجل التغييرات بإطلاق عام في 25 نوفمبر 2026 ويسرد الإصدارات من 1.2 إلى 1.5 في الأسابيع التالية، فعمر الأداة نحو شهر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**تُستخدم SeparateVocals في المتصفح؛ لا يوجد ما يُنزَّل أو يُثبَّت.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "تطبيق الويب",
            "التفاصيل": "[افتح SeparateVocals](https://separatevocals.com): متصفح حديث على Windows أو macOS أو Linux أو iPhone (Safari) أو Android (Chrome)، بحسب الجهة المطوّرة"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "البند": "الأسعار",
            "التفاصيل": "[صفحة الأسعار](https://separatevocals.com/pricing)"
          },
          {
            "البند": "سجل الإصدارات",
            "التفاصيل": "[سجل التغييرات](https://separatevocals.com/changelog): الإصدار v1.5 في 17 ديسمبر 2026"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "لم يُعثر على شيء"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[سياسة خصوصية SeparateVocals](https://separatevocals.com/privacy)، آخر تحديث 26 نوفمبر 2026"
          }
        ],
        "note": "الإصدار 1.5، قُرئ في 29 ديسمبر 2026."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تصفها الجهة المطوّرة",
        "content": "**تأتي هذه الوظائف من صفحات الجهة المطوّرة؛ ولم تُختبر أي منها هنا.**",
        "items": [
          "**مساران في وضع Standard:** مسار غناء ومسار موسيقى مصاحبة، مع أوضاع تشغيل Instrumental وVocals وOriginal ومنزلقات لكل مسار.",
          "**لوحة الضبط:** قوة الفصل (من 40 إلى 100%، الافتراضي 82%)، وحد قطع حفظ الجهير (من 80 إلى 400 Hz، الافتراضي 180 Hz)، وقطع الترددات العالية للغناء (من 3,000 إلى 14,000 Hz، الافتراضي 7,500 Hz)، مع إعادة الفصل دون إعادة تحميل الملف.",
          "**التصدير:** WAV ستيريو بدقة 16 بت أو MP3 بمعدل 320 kbps في وضع Standard؛ ومسارات MP3 ستيريو بمعدل 320 kbps في Enhanced HD.",
          "**المدخلات:** ملفات MP3 وWAV وFLAC وM4A وOGG وAAC وWEBM وMP4 وMOV وMKV وAVI حتى 500 MB. ومع الفيديو يصدّر مسارات صوت ولا يعيد الصوت إلى ملف فيديو.",
          "**Enhanced HD (سحابي):** مساران أو 4 مسارات (Vocals وDrums وBass وOther) للأغاني حتى 20 دقيقة، وتوصي به الجهة المطوّرة للتسجيلات أحادية القناة والحية وكثيفة الصدى.",
          "**المعاينة:** معاينة مجانية لمدة 30 ثانية من الأغنية في الوضعين، وأغانٍ تجريبية للتجربة."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات والقيود",
        "content": "**تحتاج SeparateVocals إلى متصفح حديث وملف على جهازك؛ ويحصل متصفح سطح المكتب الداعم لـ WebGPU على النموذج العصبي، وتحصل الأجهزة الأخرى على طريقة أخف.**",
        "items": [
          "متصفحات سطح المكتب الداعمة لـ WebGPU: يشغّل وضع Standard نموذج Kim Vocal 2 (MDX-Net وONNX) داخل المتصفح بعد تنزيل لمرة واحدة تسميه سياسة الخصوصية ذاكرة مؤقتة للقراءة فقط.",
          "الهواتف والمتصفحات دون WebGPU: بحسب سياسة الخصوصية والشروط، يستخدم وضع Standard فصلًا طيفيًا بـ 2048 نقطة (STFT عبر Web Audio API) بدل نموذج عصبي؛ وعلى الهاتف يقتصر وضع Standard على 15 دقيقة.",
          "المدة: وضع Standard مجاني حتى 5 دقائق، وتحتاج الأغاني الأطول إلى اشتراك أسبوعي أو شهري. ويقبل Enhanced HD أغاني حتى 20 دقيقة.",
          "حجم الملف: حتى 500 MB للملف الواحد.",
          "أغنية واحدة في كل مرة: تقول الجهة المطوّرة إن مساحة العمل بلا طابور دفعات.",
          "ملفات محلية فقط: لا يمكن فتح روابط YouTube وSpotify ولا التنزيلات المحمية بـ DRM.",
          "ليس للاستخدام المباشر: تقول الجهة المطوّرة إنه يعالج ملفات مسجّلة، لا مدخل الميكروفون ولا المكالمات.",
          "الجودة: تقول الشروط إن التسجيلات أحادية القناة والتدفقات منخفضة معدل البت والصدى الكثيف قد تترك آثارًا متبقية؛ ولم يقِس PromptQuorum شيئًا."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "الأسعار والترخيص",
        "content": "**وضع Standard مجاني حتى 5 دقائق؛ وكل ما بعد ذلك مدفوع بالدولار الأمريكي.**",
        "items": [
          "**مجاني:** وضع Standard للأغاني حتى 5 دقائق دون تسجيل، ومعاينة مجانية لمدة 30 ثانية في الوضعين، ودقيقتان مجانيتان من Enhanced HD عند التسجيل.",
          "**أسبوعي:** 4.90 دولار أمريكي في الأسبوع (معروض بخصم 17% عن السعر المعتاد 5.90 دولار) مع مدة Standard غير محدودة و120 دقيقة Enhanced HD أسبوعيًا.",
          "**شهري:** 14.99 دولار أمريكي في الشهر (معروض بخصم 25% عن السعر المعتاد 19.90 دولار) مع مدة Standard غير محدودة و500 دقيقة Enhanced HD شهريًا.",
          "**Pay As You Go:** 60 أو 180 أو 500 دقيقة مقابل 4.90 أو 9.90 أو 19.90 دولار أمريكي؛ ولا تنتهي صلاحية الدقائق. تستهلك أغنية بمسارين دقيقة لكل دقيقة، وبأربعة مسارات دقيقتين. وتذكر صفحة الأسعار محافظ محلية مثل Pix وKakaoPay وPayPay وAlipay وWeChat Pay للحزم لمرة واحدة بحسب المنطقة.",
          "**تتجدد الاشتراكات تلقائيًا** حتى تلغيها من Dashboard ثم Billing، ولا تُرحَّل دقائق الاشتراك غير المستخدمة. وتتم المدفوعات عبر Waffo بصفته merchant of record بحسب صفحة الأسعار.",
          "**موسيقاك:** تقول الجهة المطوّرة إنها لا تدّعي أي حقوق على ملفاتك ولا تستخدمها أبدًا لتدريب الذكاء الاصطناعي؛ وتطلب الشروط معالجة التسجيلات التي تملكها أو يحق لك تعديلها فقط.",
          "**الأداة نفسها:** خدمة ويب مغلقة؛ لم يُعثر على نص ترخيص ولا على شيفرة مصدرية، وتقدمها الشروط «كما هي». وتذكر الجهة المطوّرة Kim Vocal 2 وDemucs نموذجين لها؛ ولم يتحقق PromptQuorum من ترخيصيهما."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "الأسعار هي أسعار الدولار الأمريكي التي عرضتها الجهة المطوّرة في 29 ديسمبر 2026 وقد تتغير. هذا تلخيص لما تقوله الصفحات وليس استشارة قانونية."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**بحسب الجهة المطوّرة، يفك وضع Standard ترميز الصوت ويفصله ويصدّره داخل علامة تبويب متصفحك ولا يرفع شيئًا، بينما يرفع Enhanced HD الملف إلى سحابة الجهة المطوّرة.** تقول [سياسة الخصوصية](https://separatevocals.com/privacy) إن مرفوعات Enhanced HD مشفّرة أثناء النقل ولا تُستخدم لتدريب الذكاء الاصطناعي وتُحذف تلقائيًا بعد 7 أيام، والمسارات الجاهزة بعد 30 يومًا.",
          "تدعوك الجهة المطوّرة إلى التحقق بنفسك: فتقترح [صفحة «حول»](https://separatevocals.com/about) مراقبة تبويب Network في أدوات المطوّر بالمتصفح، أو قطع Wi-Fi بعد تحميل الصفحة.",
          "تدفقات بيانات أخرى تذكرها السياسة: تحليلات مشاهدة الصفحات PVUV.ai في الصفحات العامة ويمكن إيقافها من إعدادات ملفات تعريف الارتباط؛ وخطوط تُحمَّل من Google Fonts؛ وبريد إلكتروني للحساب مع سجلات الفوترة إذا سجّلت الدخول أو اشتريت دقائق. ويجب تحميل الصفحة والنموذج مرة واحدة، فـ«دون اتصال» تعني بعد التحميل الأول."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا مأخوذ من قراءة صفحات الجهة المطوّرة، لا من مراقبة حركة الشبكة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review)",
            "المنصات": "Windows وmacOS",
            "السعر / الترخيص": "مجاني / MIT (شيفرة التطبيق)",
            "الفرق الأساسي": "تطبيق سطح مكتب يعمل على حاسوبك؛ بلا صفحة ويب ولا حزم دقائق"
          },
          {
            "التطبيق": "[AudioGhost](/ar/power-local-llm/audioghost-ai-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / MIT (التطبيق)",
            "الفرق الأساسي": "يزيل صوتًا تصفه بالكلمات أو يُبقيه"
          },
          {
            "التطبيق": "[NextGenUp](/ar/power-local-llm/nextgenup-review)",
            "المنصات": "macOS وWindows وLinux وAndroid",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "صندوق أدوات يضم فاصل غناء وتنظيف صوت؛ محوره تكبير الصور والفيديو"
          }
        ],
        "note": "هذه أدوات صوت متقاربة وليست منتجات متطابقة. ولم يُختبر أي منها مقابل SeparateVocals."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل تعمل SeparateVocals دون اتصال؟",
            "a": "ليس كتطبيق مثبّت. يجب تحميل الصفحة والنموذج أولًا؛ وبعدها يعمل وضع Standard بحسب الجهة المطوّرة داخل المتصفح، وتقترح صفحة «حول» قطع Wi-Fi بعد التحميل للتحقق. ولم يختبر PromptQuorum ذلك."
          },
          {
            "q": "هل يمكنها فصل أغنية إلى طبول وجهير؟",
            "a": "فقط في Enhanced HD، الوضع السحابي المدفوع، الذي يقدّم 4 مسارات: Vocals وDrums وBass وOther. أما وضع Standard فيعطي الغناء والموسيقى المصاحبة."
          },
          {
            "q": "ما الملفات التي تفتحها؟",
            "a": "صوت MP3 وWAV وFLAC وM4A وOGG وAAC وWEBM، وفيديو MP4 وMOV وMKV وAVI، حتى 500 MB. ولا تفتح روابط YouTube أو البث."
          },
          {
            "q": "هل تعمل على iPhone أو هاتف Android؟",
            "a": "نعم بحسب الجهة المطوّرة، في Safari على iPhone وChrome على Android، مع حد 15 دقيقة في وضع Standard والطريقة الطيفية الأخف بدل النموذج العصبي."
          },
          {
            "q": "هل يمكنني استخدام المسارات تجاريًا؟",
            "a": "تقول الجهة المطوّرة إنها لا تدّعي حقوقًا على ملفاتك، لكن شروطها تطلب معالجة التسجيلات التي تملكها أو لديك إذن بتعديلها فقط، فتظل حقوق التسجيل الأصلي هي الحاسمة. هذه معلومات عامة وليست استشارة قانونية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "SeparateVocals طريقة سريعة ومحدّثة حديثًا لصنع مسار كاريوكي أو أكابيلا دون تثبيت شيء، وبحسب الجهة المطوّرة يُبقي وضع Standard المجاني صوتك داخل المتصفح للملفات حتى 5 دقائق. والوضع أهم من السعر: فطريقة الهواتف والطريقة الاحتياطية أخف من نموذج سطح المكتب، و4 مسارات تتطلب الوضع السحابي المدفوع الذي يرفع ملفك، ولا تذكر الصفحات شركة ولا دولة. لم يستمع PromptQuorum إلى المخرجات، فجرّب المعاينة المجانية لمدة 30 ثانية قبل أن تعتمد عليها."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الصفحة الرئيسية لـ SeparateVocals](https://separatevocals.com) و[صفحة الأسعار](https://separatevocals.com/pricing)، قُرئتا في 29 ديسمبر 2026.",
          "[سجل التغييرات](https://separatevocals.com/changelog) و[صفحة «حول»](https://separatevocals.com/about)، قُرئا في 29 ديسمبر 2026.",
          "[سياسة الخصوصية](https://separatevocals.com/privacy) و[شروط الخدمة](https://separatevocals.com/terms)، وكلاهما آخر تحديث 26 نوفمبر 2026 وقُرئا في 29 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Ultimate Vocal Remover](/ar/power-local-llm/ultimate-vocal-remover-review) — تطبيق سطح مكتب مجاني لفصل المسارات.",
          "[مراجعة AudioGhost](/ar/power-local-llm/audioghost-ai-review) — إزالة صوت تصفه أو إبقاؤه.",
          "[مراجعة NextGenUp](/ar/power-local-llm/nextgenup-review) — صندوق أدوات يضم فاصل غناء وتنظيف صوت.",
          "[أفضل تطبيقات الموسيقى والصوت بالذكاء الاصطناعي المحلي](/ar/power-local-llm/best-local-ai-music-audio-apps) — اختيارات حسب المهمة.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-29",
    "dateModified": "2026-12-29",
    "next_refresh_due": "2027-06-29",
    "theme": "Voice, Speech & Multimodal",
    "title": "SeparateVocals 리뷰: 브라우저에서 돌아가는 무료 보컬 제거 도구",
    "seoTitle": "SeparateVocals 리뷰: 브라우저 보컬 제거",
    "intro": "SeparateVocals는 노래나 영상의 소리를 보컬과 반주로 나누는 웹 앱입니다. 제작사에 따르면 무료 Standard 모드는 5분까지의 파일을 업로드나 가입 없이 내 브라우저 탭 안에서 처리합니다. 선택형 유료 클라우드 모드인 Enhanced HD는 4스템 분리도 지원합니다. 최신 버전은 제작사 [변경 내역](https://separatevocals.com/changelog)에 2026년 12월 17일로 적힌 v1.5입니다. PromptQuorum은 2026년 12월 29일에 제작사 페이지를 읽었으며 도구를 직접 실행하거나 결과물을 들어 보지는 않았습니다.",
    "metaDescription": "SeparateVocals 리뷰: 브라우저에서 쓰는 무료 보컬 제거. Standard는 5분까지 탭 안에서 처리하고 클라우드 Enhanced HD는 4스템 지원. 가격과 제한.",
    "twitterDescription": "SeparateVocals는 노래의 보컬을 브라우저 탭 안에서 제거하며 5분까지 무료입니다. 선택형 클라우드 모드는 4스템을 지원합니다.",
    "audience": "보컬 제거나 노래방 반주를 빠르게 만들고 싶으며 어디까지가 브라우저 안에서 처리되고 무엇이 업로드되는지 알아야 하는 가수, 음악가, 영상 제작자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "SeparateVocals 리뷰",
    "targetKeywords": [
      "separatevocals 리뷰",
      "separatevocals",
      "브라우저 보컬 제거",
      "보컬 제거 무료 업로드 없이",
      "온라인 ai 스템 분리",
      "브라우저 mr 만들기",
      "오프라인 보컬 제거"
    ],
    "current_models_mentioned": [
      "Kim Vocal 2",
      "Demucs htdemucs"
    ],
    "current_hardware_mentioned": [
      "WebGPU browser",
      "iPhone Safari",
      "Android Chrome"
    ],
    "leadAnswerBlock": "**SeparateVocals는 노래나 영상의 보컬을 브라우저에서 제거하며, 5분까지의 파일은 무료이고 제작사에 따르면 오디오를 업로드하지 않습니다.** **4스템은 선택형 유료 클라우드 모드인 Enhanced HD에서만 쓸 수 있으며, 이 모드는 파일을 업로드합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "SeparateVocals는 내 노래를 업로드하나요?",
        "answer": "제작사에 따르면 Standard 모드에서는 업로드하지 않습니다. 디코딩, 분리, 내보내기가 모두 브라우저 탭 안에서 이루어집니다. Enhanced HD는 별도의 선택형 클라우드 모드로 파일을 업로드하며, 제작사는 업로드 파일은 7일 후, 완성된 스템은 30일 후에 삭제된다고 밝힙니다.",
        "bullets": [
          "Standard 모드는 5분까지의 곡이 무료이며 제작사에 따르면 가입이 필요 없습니다.",
          "보컬과 반주 스템을 16비트 WAV 또는 320 kbps MP3로 내보냅니다.",
          "4스템(Vocals, Drums, Bass, Other)은 유료 클라우드 모드에서만 가능합니다.",
          "Windows, macOS, Linux, iPhone, Android용 웹 앱이며 설치할 것이 없습니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "SeparateVocals를 쓰기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "SeparateVocals란?",
        "anchor": "what-is-separatevocals"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "제작사가 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "요구 사항과 제한",
        "anchor": "requirements"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "licences"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "SeparateVocals는 노래나 영상을 보컬 스템과 반주 스템으로 나누는 웹 앱으로, 제작사에 따르면 브라우저 안에서 도는 무료 Standard 모드와 선택형 유료 클라우드 모드가 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "웹 페이지를 열고 기기의 파일을 고르면 오디오 파일 두 개가 돌아옵니다. 5분까지의 곡은 제작사에 따르면 서버가 아니라 내 컴퓨터나 휴대폰에서 처리됩니다."
          }
        ],
        "items": [
          "유지 관리: 제작사 변경 내역에 2026년 12월 17일로 적힌 버전 1.5이므로 업데이트 중단 경고는 해당되지 않습니다.",
          "두 가지 모드: Standard는 브라우저 안에서, Enhanced HD는 제작사 클라우드에서 실행되며 4스템도 지원합니다.",
          "플랫폼: Windows, macOS, Linux, iPhone, Android의 최신 브라우저이며 내려받는 앱은 없습니다.",
          "가격: Standard 모드는 5분까지 무료이며, 더 긴 곡과 Enhanced HD용 구독 및 분 단위 팩은 미국 달러로 청구됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 제작사의 홈, 가격, 개인정보, 약관, 소개, 변경 내역 페이지를 2026년 12월 29일에 읽은 내용에 기반합니다. PromptQuorum은 SeparateVocals를 실행하거나 결과물을 들어 보거나 네트워크 트래픽을 관찰하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "SeparateVocals를 쓰기 전에",
        "content": "**먼저 네 가지를 확인하세요: 사용하는 모드, 곡의 길이, 사용하는 기기, 그리고 서비스 운영 주체입니다.**",
        "items": [
          "처음에 적혀 있지 않은 점: 헤드라인에는 “무료”와 “업로드 없음”이 있지만 이는 Standard 모드와 5분까지의 곡에만 해당합니다. 더 긴 곡, 4스템, 클라우드 모드에는 구독이나 분 단위 팩이 필요합니다(가격과 라이선스 참조).",
          "휴대폰은 더 가벼운 방식을 씁니다: 제작사의 [개인정보 처리방침](https://separatevocals.com/privacy)에 따르면 WebGPU를 지원하는 데스크톱 브라우저는 신경망 모델을 실행하고, 모바일 및 기타 브라우저는 스펙트럼 분리를 사용합니다. 홈페이지는 중앙에 놓인 악기나 강한 리버브가 있으면 들릴 만한 보컬 잔여음이 남을 수 있다고 경고합니다.",
          "제작사가 밝힌 제한: 한 번에 한 곡, YouTube나 스트리밍 링크 불가, 마이크나 통화의 실시간 처리 불가, 영상은 오디오 스템으로만 나뉘고 소리를 영상 파일에 다시 합치지 않습니다.",
          "주의할 점: [이용 약관](https://separatevocals.com/terms)은 본인이 소유했거나 편집 권한이 있는 녹음만 처리하라고 하며, 각 페이지에는 회사, 주소, 국가가 적혀 있지 않습니다.",
          "대안: [Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)는 무료 오픈소스 데스크톱 앱이고, [AudioGhost](/ko/power-local-llm/audioghost-ai-review)는 말로 설명한 소리를 제거하거나 남깁니다."
        ],
        "note": "2026년 12월 29일에 읽었습니다."
      },
      "overview": {
        "id": "what-is-separatevocals",
        "title": "SeparateVocals란?",
        "content": [
          "**SeparateVocals는 오디오나 영상 파일에서 보컬 스템과 반주 스템을 돌려주는 브라우저 기반 보컬 제거 및 스템 분리 도구입니다.** 페이지에 파일을 끌어다 놓고 두 스템을 나란히 들어 본 뒤, 조정 패널에서 분리 강도, 저음 컷오프, 보컬 고음 컷을 바꾸고 결과를 내려받습니다.",
          "[소개 페이지](https://separatevocals.com/about)는 “독립적인 웹 오디오 도구”라고만 설명하며 회사, 주소, 국가를 밝히지 않습니다. 연락처는 이메일 주소뿐입니다. 변경 내역은 2026년 11월 25일의 정식 공개로 시작해 이후 몇 주 동안 1.2부터 1.5까지의 버전을 싣고 있어, 이 도구는 출시 약 한 달 된 셈입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**SeparateVocals는 브라우저에서 사용하며 내려받거나 설치할 것이 없습니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "웹 앱",
            "내용": "[SeparateVocals 열기](https://separatevocals.com): 제작사에 따르면 Windows, macOS, Linux, iPhone(Safari), Android(Chrome)의 최신 브라우저에서 사용할 수 있습니다"
          },
          {
            "항목": "웹사이트",
            "내용": "[separatevocals.com](https://separatevocals.com)"
          },
          {
            "항목": "가격",
            "내용": "[가격 페이지](https://separatevocals.com/pricing)"
          },
          {
            "항목": "버전 내역",
            "내용": "[변경 내역](https://separatevocals.com/changelog): 2026년 12월 17일에 v1.5"
          },
          {
            "항목": "소스 코드",
            "내용": "찾지 못했습니다"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[SeparateVocals 개인정보 처리방침](https://separatevocals.com/privacy), 최종 수정일 2026년 11월 26일"
          }
        ],
        "note": "버전 1.5, 2026년 12월 29일에 읽었습니다."
      },
      "features": {
        "id": "key-features",
        "title": "제작사가 설명하는 기능",
        "content": "**이 기능들은 제작사 페이지의 설명이며 여기서는 직접 테스트하지 않았습니다.**",
        "items": [
          "**Standard 모드의 2스템:** 보컬 스템과 반주 스템이며, Instrumental, Vocals, Original 재생 모드와 스템별 페이더가 있습니다.",
          "**조정 패널:** 분리 강도(40~100%, 기본 82%), 저음 보존 컷오프(80~400 Hz, 기본 180 Hz), 보컬 고음 컷(3,000~14,000 Hz, 기본 7,500 Hz)이며 파일을 다시 불러오지 않고 재분리할 수 있습니다.",
          "**내보내기:** Standard 모드는 16비트 스테레오 WAV 또는 320 kbps MP3, Enhanced HD는 320 kbps 스테레오 MP3 스템입니다.",
          "**입력:** 최대 500 MB의 MP3, WAV, FLAC, M4A, OGG, AAC, WEBM, MP4, MOV, MKV, AVI 파일. 영상은 오디오 스템으로 내보내며 소리를 영상 파일에 다시 넣지 않습니다.",
          "**Enhanced HD(클라우드):** 20분까지의 곡에 대해 2스템 또는 4스템(Vocals, Drums, Bass, Other)을 제공하며, 제작사는 모노, 라이브, 리버브가 강한 녹음에 권장합니다.",
          "**미리듣기:** 두 모드 모두 곡의 앞 30초를 무료로 미리 들을 수 있고, 체험용 샘플 곡이 있습니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항과 제한",
        "content": "**SeparateVocals에는 최신 브라우저와 기기 안의 파일이 필요하며, WebGPU를 지원하는 데스크톱 브라우저는 신경망 모델을, 그 밖의 기기는 더 가벼운 방식을 씁니다.**",
        "items": [
          "WebGPU 지원 데스크톱 브라우저: Standard 모드는 개인정보 처리방침이 읽기 전용 캐시라고 부르는 1회 다운로드 뒤 브라우저 안에서 Kim Vocal 2(MDX-Net, ONNX) 모델을 실행합니다.",
          "휴대폰과 WebGPU 미지원 브라우저: 개인정보 처리방침과 약관에 따르면 Standard 모드는 신경망 모델 대신 2048포인트 스펙트럼 분리(Web Audio API의 STFT)를 사용하며, 휴대폰에서 Standard 모드는 15분까지로 제한됩니다.",
          "길이: Standard 모드는 5분까지 무료이고 더 긴 곡에는 주간 또는 월간 구독이 필요합니다. Enhanced HD는 20분까지의 곡을 받습니다.",
          "파일 크기: 파일당 최대 500 MB.",
          "한 번에 한 곡: 제작사는 작업 공간에 일괄 처리 대기열이 없다고 밝힙니다.",
          "로컬 파일만: YouTube나 Spotify 링크, DRM이 걸린 다운로드는 열 수 없습니다.",
          "실시간 용도 아님: 제작사는 녹음된 파일을 처리하며 마이크 입력이나 통화는 처리하지 않는다고 밝힙니다.",
          "품질: 약관은 모노 녹음, 낮은 비트레이트의 스트림, 강한 리버브에서는 잔여 아티팩트가 남을 수 있다고 적고 있으며 PromptQuorum은 아무것도 측정하지 않았습니다."
        ]
      },
      "licensing": {
        "id": "licences",
        "title": "가격과 라이선스",
        "content": "**Standard 모드는 5분까지 무료이고 그 이상은 모두 유료이며 미국 달러로 책정됩니다.**",
        "items": [
          "**무료:** 가입 없이 5분까지의 곡에 쓰는 Standard 모드, 두 모드의 30초 무료 미리듣기, 가입 시 Enhanced HD 2분 무료 제공.",
          "**주간:** 주당 US$4.90(정가 US$5.90에서 17% 할인으로 표시)이며 Standard 길이는 무제한, Enhanced HD는 주당 120분.",
          "**월간:** 월 US$14.99(정가 US$19.90에서 25% 할인으로 표시)이며 Standard 길이는 무제한, Enhanced HD는 월 500분.",
          "**Pay As You Go:** 60분, 180분, 500분이 각각 US$4.90, US$9.90, US$19.90이며 분은 만료되지 않습니다. 2스템은 1분당 1분, 4스템은 2분이 차감됩니다. 가격 페이지에는 지역에 따라 일회성 팩에 KakaoPay, PayPay, Pix, Alipay, WeChat Pay 같은 현지 결제수단이 쓰일 수 있다고 적혀 있습니다.",
          "**구독은 자동 갱신**되며 Dashboard, Billing에서 해지할 때까지 이어지고, 쓰지 않은 구독 분은 이월되지 않습니다. 가격 페이지에 따르면 결제는 Waffo가 merchant of record로서 처리합니다.",
          "**내 음악:** 제작사는 파일에 대한 권리를 주장하지 않으며 AI 학습에 쓰지 않는다고 밝힙니다. 약관은 본인이 소유했거나 편집할 수 있는 녹음만 처리하라고 합니다.",
          "**도구 자체:** 비공개 웹 서비스이며 라이선스 문구도 소스 코드도 찾지 못했고, 약관은 “있는 그대로” 제공한다고 합니다. 제작사는 Kim Vocal 2와 Demucs를 모델로 밝히며, PromptQuorum은 두 모델의 라이선스를 확인하지 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "가격은 2026년 12월 29일 기준으로 제작사가 표시한 미국 달러 가격이며 바뀔 수 있습니다. 페이지 내용을 요약한 것이며 법률 자문이 아닙니다. 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**제작사에 따르면 Standard 모드는 오디오를 브라우저 탭 안에서 디코딩, 분리, 내보내며 아무것도 업로드하지 않고, Enhanced HD는 파일을 제작사의 클라우드로 업로드합니다.** [개인정보 처리방침](https://separatevocals.com/privacy)은 Enhanced HD 업로드가 전송 중 암호화되고 AI 학습에 쓰이지 않으며 7일 후 자동 삭제되고, 완성된 스템은 30일 후 삭제된다고 밝힙니다.",
          "제작사는 직접 확인해 보라고 권합니다. [소개 페이지](https://separatevocals.com/about)는 브라우저 개발자 도구의 Network 탭을 지켜보거나 페이지를 불러온 뒤 Wi-Fi를 끊어 보라고 제안합니다.",
          "방침에 나온 그 밖의 데이터 흐름: 공개 페이지의 PVUV.ai 페이지뷰 분석(쿠키 설정에서 끌 수 있음), Google Fonts에서 불러오는 글꼴, 로그인하거나 분을 구매할 때의 계정 이메일과 결제 기록입니다. 페이지와 모델은 한 번 불러와야 하므로 “오프라인”은 첫 로드 이후를 뜻합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 제작사 페이지를 읽은 내용이며 네트워크 트래픽을 감시한 결과가 아닙니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Ultimate Vocal Remover](/ko/power-local-llm/ultimate-vocal-remover-review)",
            "플랫폼": "Windows, macOS",
            "가격 / 라이선스": "무료 / MIT(앱 코드)",
            "주요 차이": "내 컴퓨터에서 실행되는 데스크톱 앱이며 웹 페이지나 분 단위 팩이 없음"
          },
          {
            "앱": "[AudioGhost](/ko/power-local-llm/audioghost-ai-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT(앱)",
            "주요 차이": "말로 설명한 소리를 제거하거나 남김"
          },
          {
            "앱": "[NextGenUp](/ko/power-local-llm/nextgenup-review)",
            "플랫폼": "macOS, Windows, Linux, Android",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "보컬 분리와 오디오 정리를 갖춘 도구 모음이며 이미지·영상 업스케일링이 중심"
          }
        ],
        "note": "이들은 관련된 오디오 도구이지 같은 제품이 아닙니다. SeparateVocals와 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SeparateVocals는 오프라인에서 작동하나요?",
            "a": "설치형 앱으로는 아닙니다. 먼저 페이지와 모델을 불러와야 하고, 그 뒤에는 제작사에 따르면 Standard 모드가 브라우저 안에서 작동합니다. 소개 페이지는 확인용으로 로드 후 Wi-Fi를 끊어 보라고 제안합니다. PromptQuorum은 이를 테스트하지 않았습니다."
          },
          {
            "q": "곡을 드럼과 베이스로 나눌 수 있나요?",
            "a": "유료 클라우드 모드인 Enhanced HD에서만 가능하며 Vocals, Drums, Bass, Other의 4스템을 제공합니다. Standard 모드는 보컬과 반주를 제공합니다."
          },
          {
            "q": "어떤 파일을 열 수 있나요?",
            "a": "오디오는 MP3, WAV, FLAC, M4A, OGG, AAC, WEBM, 영상은 MP4, MOV, MKV, AVI이며 최대 500 MB입니다. YouTube나 스트리밍 링크는 열 수 없습니다."
          },
          {
            "q": "아이폰이나 안드로이드 휴대폰에서도 작동하나요?",
            "a": "제작사에 따르면 iPhone의 Safari와 Android의 Chrome에서 작동합니다. Standard 모드는 15분까지로 제한되고 신경망 모델 대신 더 가벼운 스펙트럼 방식을 씁니다."
          },
          {
            "q": "노래방 연습용 반주로 써도 되나요?",
            "a": "제작사 약관은 개인 연습, 학습, 노래방(karaoke)을 위해 본인이 소유했거나 편집 권한이 있는 녹음만 처리하라고 합니다. 따라서 원곡 녹음의 권리가 여전히 중요합니다. 이는 일반적인 정보이며 법률 자문이 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "SeparateVocals는 아무것도 설치하지 않고 노래방 반주나 아카펠라 트랙을 만들 수 있는, 최근 업데이트된 빠른 방법이며, 제작사에 따르면 무료 Standard 모드는 5분까지의 파일에서 오디오를 브라우저 안에 둡니다. 가격보다 모드가 더 중요합니다. 휴대폰용과 대체 방식은 데스크톱 모델보다 가볍고, 4스템에는 파일을 업로드하는 유료 클라우드 모드가 필요하며, 각 페이지는 회사나 국가를 밝히지 않습니다. PromptQuorum은 결과물을 들어 보지 않았으므로 의존하기 전에 무료 30초 미리듣기를 먼저 써 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[SeparateVocals 홈페이지](https://separatevocals.com)와 [가격 페이지](https://separatevocals.com/pricing), 2026년 12월 29일에 읽음.",
          "[변경 내역](https://separatevocals.com/changelog)과 [소개 페이지](https://separatevocals.com/about), 2026년 12월 29일에 읽음.",
          "[개인정보 처리방침](https://separatevocals.com/privacy)과 [이용 약관](https://separatevocals.com/terms), 모두 최종 수정일 2026년 11월 26일, 2026년 12월 29일에 읽음."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Ultimate Vocal Remover 리뷰](/ko/power-local-llm/ultimate-vocal-remover-review) — 스템 분리용 무료 데스크톱 앱.",
          "[AudioGhost 리뷰](/ko/power-local-llm/audioghost-ai-review) — 말로 설명한 소리를 제거하거나 남김.",
          "[NextGenUp 리뷰](/ko/power-local-llm/nextgenup-review) — 보컬 분리와 오디오 정리를 갖춘 도구 모음.",
          "[최고의 로컬 AI 음악·오디오 앱](/ko/power-local-llm/best-local-ai-music-audio-apps) — 용도별 추천.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그."
        ]
      }
    }
  },
}
