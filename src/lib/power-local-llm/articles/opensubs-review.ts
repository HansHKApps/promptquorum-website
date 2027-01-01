// OpenSubs Review. Slug: opensubs-review
// Sources (all read 2026-12-25, no hands-on testing): opensubs.app (home, privacy, terms; robots.txt read first), github.com/open-subs/opensubs (README, docs/install.md, releases, issues, commits), App Store lookup id6814209431.
// Fact file: docs/name-search-facts/opensubs.md. Stale-project warning OFF (release 1.0.6 on 2026-10-27, App Store listing updated 2026-12-08).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://opensubs.app",
    "nugget": {
      "angle": "free subtitles while the video stays on your device",
      "fact": "OpenSubs runs Whisper in the browser and, per the maker, has no upload endpoint for video; SRT, VTT, ASS and TXT export needs no account.",
      "sourceUrl": "https://opensubs.app",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenSubs Review: Free Subtitles Without Uploading Video",
    "seoTitle": "OpenSubs Review: Free Subtitles Without Uploading Video",
    "intro": "[OpenSubs](https://opensubs.app) is a free, open-source subtitle generator that, according to its maker, runs the Whisper speech model in your browser, on the desktop or on an iPhone and does not upload the video. The latest GitHub release we read is 1.0.6 (browser extension, 27 October 2026); the App Store listing was updated on 8 December 2026. This review rests on the maker's site and repository read on 1 January 2027. The last repository commit was on 22 December 2026.",
    "metaDescription": "OpenSubs makes free subtitles with Whisper on your own device, and per the maker your video is never uploaded. Setup, downloads, limits and alternatives.",
    "twitterDescription": "OpenSubs makes free subtitles with Whisper on your own device, and per the maker your video is never uploaded. Setup, downloads, limits and alternatives.",
    "audience": "People who want to add subtitles to their own videos without uploading them, and who want to know what needs an account or a connection.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenSubs review",
    "targetKeywords": [
      "opensubs review",
      "opensubs subtitles",
      "opensubs download",
      "open source subtitle generator",
      "offline subtitle generator whisper",
      "burn subtitles into video free",
      "opensubs desktop"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[OpenSubs](https://opensubs.app) makes subtitles for your own video with Whisper on your device, free, and according to its maker the video is never uploaded.** **SRT, VTT, ASS and TXT files export without an account; burning them into a video takes a free sign-in and adds no watermark, per the site.**",
    "quickAnswerTop": {
      "en": {
        "question": "Why try OpenSubs?",
        "answer": "Because you get subtitles without sending your footage to a server: the maker says there is no upload endpoint, and the code is open source. Only subtitle text, or a trimmed audio span, leaves the device if you choose a cloud option.",
        "bullets": [
          "Free; code under AGPL-3.0-or-later.",
          "Web app, browser extension, desktop app, iPhone and iPad.",
          "Latest GitHub release read: 1.0.6, 27 October 2026."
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
        "label": "Before You Install OpenSubs",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OpenSubs?",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Hardware and Model Requirements",
        "anchor": "requirements"
      },
      {
        "label": "How to Set Up OpenSubs",
        "anchor": "setup"
      },
      {
        "label": "What It Does",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Data Flow and Licensing",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "OpenSubs is a free, open-source tool that makes subtitles from the speech in a video and can burn them into the picture."
          },
          {
            "type": "plain-terms",
            "text": "You open the page or app, pick a video and a speech model, edit the text, then export subtitle files or a video with the subtitles."
          }
        ],
        "items": [
          "Speech model: Whisper, downloaded once (40 MB to 250 MB in the browser, per the site).",
          "Subtitle files need no account; burning in the web app takes a free sign-in.",
          "GitHub desktop installers are unsigned; Linux needs ffmpeg with libass.",
          "Latest GitHub release read: 1.0.6 (browser extension), 27 October 2026; desktop installers 1.0.3; App Store listing updated 8 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on published material only. PromptQuorum has not run OpenSubs, so its accuracy and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OpenSubs",
        "content": "**Check the sign-in, the installers and the terms first.**",
        "items": [
          "**Burning needs a sign-in:** in the web app, burning subtitles into a video takes a free sign-in and a connection; the subtitle files do not ([site](https://opensubs.app)).",
          "**Unsigned desktop builds:** the GitHub installers are unsigned, so macOS and Windows ask you to confirm once; the site says Windows is also on the Microsoft Store. Linux needs ffmpeg built with libass ([install guide](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Extension limit:** it cannot capture DRM-protected video such as Netflix, which comes out as silence ([install guide](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Terms:** the [terms page](https://opensubs.app/terms) calls itself a first draft pending legal review and names no company or country.",
          "**Mobile:** the install guide says mobile is not released, while the site links an [App Store listing](https://apps.apple.com/app/id6814209431) (iOS 18.5 or later, version 1.0, updated 8 December 2026)."
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "What Is OpenSubs?",
        "content": [
          "**OpenSubs transcribes the speech in a video, lets you edit and translate the subtitles and can burn them into the picture.** The site calls it an open-source alternative to VEED and Kapwing and lists 12 subtitle styles.",
          "According to the README there are four ways to run it: the web app, a browser extension for Chrome, Edge and Firefox that adds live subtitles over a playing video, a desktop app for macOS, Windows and Linux, and a command-line tool built from source. The site also lists an iPhone and iPad app and a Telegram Mini App. The maker is named only as the OpenSubs team; the code is on [GitHub](https://github.com/open-subs/opensubs)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The web app needs no install; the desktop builds are on the GitHub releases page.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[opensubs.app](https://opensubs.app)"
          },
          {
            "Option": "Web app",
            "How to get it": "Runs in a browser tab; WebAssembly needed"
          },
          {
            "Option": "Browser extension",
            "How to get it": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "Option": "Desktop",
            "How to get it": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "Option": "iPhone and iPad",
            "How to get it": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "Option": "Command line",
            "How to get it": "Build from source with Rust; no prebuilt binary"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[opensubs.app/privacy](https://opensubs.app/privacy)"
          }
        ],
        "note": "Also in the [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh) and [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/opensubs/) stores. Desktop files: .dmg (Apple silicon), .exe and .msi, .deb, .rpm and .AppImage. Cloud translation on the maker's backend costs credits; the site says US$5 for 1,000 credits."
      },
      "requirements": {
        "id": "requirements",
        "title": "Hardware and Model Requirements",
        "items": [
          "**Web app:** a browser with WebAssembly; the maker says WebGPU makes transcription roughly ten times faster.",
          "**Web models:** Whisper Tiny (English only, about 40 MB), Base (about 80 MB) or Small (about 250 MB), downloaded once and cached.",
          "**Desktop models:** tiny.en (78 MB), base.en (148 MB) or large-v3-turbo (1.6 GB, 99 languages).",
          "**On-device translation:** desktop Chrome 138 or later.",
          "**Linux desktop:** ffmpeg built with libass; the macOS and Windows installers include it."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up OpenSubs",
        "numberedItems": [
          "**Open** [opensubs.app](https://opensubs.app); the web app needs no install.",
          "**Choose a file** (MP4, MOV, WebM, MKV, MP3, WAV or M4A) and pick a speech model.",
          "**Generate** the subtitles; the model downloads the first time.",
          "**Check** each line and fix names, jargon and timings.",
          "**Export** .srt, .vtt, .ass or .txt, or sign in for free and burn them into the video.",
          "**For the desktop app,** download it from [GitHub Releases](https://github.com/open-subs/opensubs/releases) or the Microsoft Store and press Download a model."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**Features as the maker describes them.**"
        ],
        "items": [
          "**Transcription.** Whisper models run in the browser through WebGPU or WebAssembly; the web models are about 40 MB (English only), 80 MB and 250 MB. The desktop app offers tiny.en (78 MB), base.en (148 MB) and large-v3-turbo (1.6 GB, 99 languages).",
          "**Editing and styles.** Edit each line, pick one of 12 subtitle styles, trim the video and set the resolution.",
          "**Translation.** On-device into 20 languages with desktop Chrome 138 or later, or cloud translation with Claude, OpenAI, an OpenAI-compatible server or the maker’s credits.",
          "**Export.** .srt, .vtt, .ass and .txt files, or a burned-in MP4 (WebM where the browser cannot make MP4) without a watermark, per the site.",
          "**Limits.** One video at a time on web, desktop and command line; the site points to the desktop app for long files.",
          "**Extension.** Live subtitles over a playing video, about one window (10 to 30 seconds) behind the audio."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Subtitle your own clip** in the browser and export an SRT file for your video platform or editor.",
          "**Subtitle a playing video:** the browser extension shows lines about 10 to 30 seconds behind the audio and can save them as .srt.",
          "**Fix an existing file:** open an .srt or .vtt, edit text and timings, and save it in another format.",
          "**Script it** with the command line tool, built from source: `opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Licensing",
        "content": [
          "**According to the maker, the video stays on your device; the network is used for the speech model, updates and any cloud option you choose.** The [privacy page](https://opensubs.app/privacy) adds that the site counts page views with self-hosted analytics and no cookies, and the web app keeps anonymous counts of task steps, never video, audio, subtitles or file names. Models download from Hugging Face, or ModelScope in mainland China."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The terms page calls itself a first draft pending legal review. The code is AGPL-3.0-or-later; the README says two prebuilt account and credit packages ship compiled, without published source. Only process videos you have the right to use; this is not legal advice."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Taking a pre-release for the stable app.** As of 27 November 2026 the site names 1.0.3 as the latest stable desktop app; releases 1.0.5 and 1.0.6 are the extension, and the 1.0.5 desktop builds are test builds ([releases](https://github.com/open-subs/opensubs/releases)).",
          "**Using an ffmpeg without libass on Linux.** Burning then fails and the app names the missing filter ([install guide](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Capturing DRM or CORS-blocked video.** The extension records silence from DRM services and cannot capture a cross-origin file served without CORS headers ([install guide](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Expecting mobile behaviour to match every iOS version.** The install guide reports that iOS 26 works at roughly 6x realtime and that versions between 17 and 26 are untested by the maker."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Buzz Captions](/power-local-llm/buzz-captions-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline Whisper desktop app that exports subtitles"
          },
          {
            "App": "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Subtitle editor with optional local Whisper engines"
          },
          {
            "App": "[Tero Subtitler](/power-local-llm/tero-subtitler-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / MPL-2.0",
            "Key difference": "Subtitle editor; Whisper engines run on the computer"
          },
          {
            "App": "[Vibe](/power-local-llm/vibe-transcribe-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop transcription of files with Whisper and Parakeet"
          }
        ],
        "note": "Short descriptions from our own reviews."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenSubs free?",
            "a": "The site says the subtitle generator is free, including burning, all 12 styles and export, and that you can use your own API keys. Cloud translation on the maker’s backend costs credits (US$5 for 1,000 credits, per the site)."
          },
          {
            "q": "Does OpenSubs work offline?",
            "a": "Partly. The site says OpenSubs needs a connection to open and burning needs one; transcribing and editing keep working if the connection drops after the page and model have loaded."
          },
          {
            "q": "Which languages does it support?",
            "a": "The install guide says the large-v3-turbo model covers 99 languages, and the site lists 20 translation targets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenSubs is worth a try if you want free subtitles for your own videos while the footage stays on your device, as the maker describes. Plan for a free sign-in and a connection when burning in the web app, confirm the prompt for the unsigned GitHub desktop builds, and note that the terms are a draft. If you mainly need a subtitle editor, look at Subtitle Edit as well."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — README and licence",
          "[Install guide](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — platforms, models and limits",
          "[Releases](https://github.com/open-subs/opensubs/releases) — versions 1.0.6 and 1.0.3",
          "[Website](https://opensubs.app) — features, plans and requirements",
          "[Privacy policy](https://opensubs.app/privacy) — data flow",
          "[Terms](https://opensubs.app/terms) — draft status",
          "[App Store](https://apps.apple.com/app/id6814209431) — listing, version 1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Vibe](/power-local-llm/vibe-transcribe-review) — free desktop transcription for files.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OpenSubs Review: Free Subtitles Without Uploading Video",
      "description": "OpenSubs makes free subtitles with Whisper on your own device, and per the maker your video is never uploaded. Setup, downloads, limits and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/opensubs-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "OpenSubs"
        },
        {
          "@type": "Thing",
          "name": "Subtitle generation"
        },
        {
          "@type": "Thing",
          "name": "Whisper"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/opensubs-review"
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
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
          "name": "OpenSubs Review",
          "item": "https://www.promptquorum.com/power-local-llm/opensubs-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenSubs Review: gratis Untertitel ohne Video-Upload",
    "seoTitle": "OpenSubs Review: gratis Untertitel ohne Video-Upload",
    "intro": "[OpenSubs](https://opensubs.app/de) ist ein kostenloser Open-Source-Untertitelgenerator, der laut Hersteller das Sprachmodell Whisper im Browser, auf dem Desktop oder auf dem iPhone ausführt und das Video nicht hochlädt. Die neueste gelesene GitHub-Version ist 1.0.6 (Browser-Erweiterung, 27. Oktober 2026); der App-Store-Eintrag wurde am 8. Dezember 2026 aktualisiert. Dieser Bericht stützt sich auf Website und Repository des Herstellers, gelesen am 1. Januar 2027. Der letzte Commit im Repository stammt vom 22. Dezember 2026.",
    "metaDescription": "OpenSubs erzeugt gratis Untertitel mit Whisper auf Ihrem Gerät; laut Hersteller wird das Video nie hochgeladen. Einrichtung, Downloads und Alternativen.",
    "twitterDescription": "OpenSubs erzeugt gratis Untertitel mit Whisper auf Ihrem Gerät; laut Hersteller wird das Video nie hochgeladen. Einrichtung, Downloads und Alternativen.",
    "audience": "Alle, die eigene Videos untertiteln wollen, ohne sie hochzuladen, und wissen möchten, was ein Konto oder eine Verbindung braucht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenSubs Übersicht",
    "targetKeywords": [
      "opensubs",
      "opensubs untertitel",
      "opensubs download",
      "open source untertitel generator",
      "untertitel offline whisper",
      "untertitel ins video einbrennen kostenlos",
      "opensubs desktop"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[OpenSubs](https://opensubs.app/de) erzeugt kostenlos Untertitel für Ihr Video mit Whisper auf dem eigenen Gerät, und laut Hersteller wird das Video nie hochgeladen.** **SRT-, VTT-, ASS- und TXT-Dateien gibt es ohne Konto; das Einbrennen ins Video verlangt ein kostenloses Login und setzt laut Website kein Wasserzeichen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Warum OpenSubs ausprobieren?",
        "answer": "Weil Sie Untertitel bekommen, ohne Ihr Material an einen Server zu schicken: Laut Hersteller gibt es keinen Upload-Endpunkt, und der Code ist quelloffen. Nur Untertiteltext oder ein zugeschnittener Audioabschnitt verlässt das Gerät, wenn Sie eine Cloud-Option wählen.",
        "bullets": [
          "Kostenlos; Code unter AGPL-3.0-or-later.",
          "Web-App, Browser-Erweiterung, Desktop-App, iPhone und iPad.",
          "Neueste gelesene GitHub-Version: 1.0.6, 27. Oktober 2026."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von OpenSubs",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OpenSubs?",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Hardware und Modelle",
        "anchor": "requirements"
      },
      {
        "label": "OpenSubs einrichten",
        "anchor": "setup"
      },
      {
        "label": "Was die App kann",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Datenfluss und Lizenzen",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterführende Artikel",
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
            "text": "OpenSubs ist ein kostenloses Open-Source-Werkzeug, das aus der Sprache in einem Video Untertitel erzeugt und sie ins Bild einbrennen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen Seite oder App, wählen Video und Sprachmodell, bearbeiten den Text und exportieren Untertiteldateien oder ein Video mit Untertiteln."
          }
        ],
        "items": [
          "Sprachmodell: Whisper, einmal geladen (laut Website 40 bis 250 MB im Browser).",
          "Untertiteldateien brauchen kein Konto; das Einbrennen in der Web-App erfordert ein kostenloses Login.",
          "Die Desktop-Installer auf GitHub sind unsigniert; Linux braucht ffmpeg mit libass.",
          "Neueste gelesene GitHub-Version: 1.0.6 (Browser-Erweiterung), 27. Oktober 2026; Desktop-Installer 1.0.3; App-Store-Eintrag am 8. Dezember 2026 aktualisiert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beruht nur auf veröffentlichtem Material. PromptQuorum hat OpenSubs nicht ausgeführt; Genauigkeit und Tempo sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OpenSubs",
        "content": "**Prüfen Sie zuerst Login, Installer und Nutzungsbedingungen.**",
        "items": [
          "**Einbrennen braucht ein Login:** In der Web-App erfordert das Einbrennen von Untertiteln ins Video ein kostenloses Login und eine Verbindung; die Untertiteldateien nicht ([Website](https://opensubs.app/de)).",
          "**Unsignierte Desktop-Builds:** Die GitHub-Installer sind unsigniert, daher verlangen macOS und Windows einmal eine Bestätigung; laut Website gibt es Windows auch im Microsoft Store. Linux braucht ffmpeg mit libass ([Installationsanleitung](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Grenze der Erweiterung:** DRM-geschützte Videos wie Netflix nimmt sie nicht auf, es entsteht Stille ([Installationsanleitung](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Bedingungen:** Die [Nutzungsbedingungen](https://opensubs.app/terms) nennen sich einen ersten Entwurf vor der rechtlichen Prüfung und nennen weder Firma noch Land.",
          "**Mobil:** Die Installationsanleitung nennt Mobile unveröffentlicht, die Website verlinkt aber einen [App-Store-Eintrag](https://apps.apple.com/app/id6814209431) (iOS 18.5 oder neuer, Version 1.0, aktualisiert am 8. Dezember 2026)."
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "Was ist OpenSubs?",
        "content": [
          "**OpenSubs transkribiert die Sprache in einem Video, lässt Sie die Untertitel bearbeiten und übersetzen und kann sie ins Bild einbrennen.** Die Website nennt es eine Open-Source-Alternative zu VEED und Kapwing und führt 12 Untertitelstile auf.",
          "Laut README gibt es vier Wege: die Web-App, eine Browser-Erweiterung für Chrome, Edge und Firefox mit Live-Untertiteln über einem laufenden Video, eine Desktop-App für macOS, Windows und Linux sowie ein Kommandozeilenwerkzeug zum Selbstbauen. Die Website nennt außerdem eine App für iPhone und iPad und eine Telegram Mini App. Der Hersteller heißt nur „OpenSubs-Team“; der Code liegt auf [GitHub](https://github.com/open-subs/opensubs)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Web-App braucht keine Installation; die Desktop-Builds liegen auf der GitHub-Releases-Seite.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So bekommen Sie es": "[opensubs.app/de](https://opensubs.app/de)"
          },
          {
            "Option": "Web-App",
            "So bekommen Sie es": "Läuft im Browser-Tab; WebAssembly nötig"
          },
          {
            "Option": "Browser-Erweiterung",
            "So bekommen Sie es": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "Option": "Desktop",
            "So bekommen Sie es": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "Option": "iPhone und iPad",
            "So bekommen Sie es": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "Option": "Kommandozeile",
            "So bekommen Sie es": "Aus dem Quellcode mit Rust bauen; keine fertige Datei"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[opensubs.app/de/privacy](https://opensubs.app/de/privacy)"
          }
        ],
        "note": "Auch in den Stores [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh) und [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/opensubs/). Desktop-Dateien: .dmg (Apple Silicon), .exe und .msi, .deb, .rpm und .AppImage. Cloud-Übersetzung über das Backend des Herstellers kostet Credits; laut Website 5 US-Dollar für 1.000 Credits. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "requirements": {
        "id": "requirements",
        "title": "Hardware und Modelle",
        "items": [
          "**Web-App:** ein Browser mit WebAssembly; laut Hersteller macht WebGPU die Transkription etwa zehnmal schneller.",
          "**Web-Modelle:** Whisper Tiny (nur Englisch, ca. 40 MB), Base (ca. 80 MB) oder Small (ca. 250 MB), einmal geladen und zwischengespeichert.",
          "**Desktop-Modelle:** tiny.en (78 MB), base.en (148 MB) oder large-v3-turbo (1,6 GB, 99 Sprachen).",
          "**Übersetzung auf dem Gerät:** Desktop-Chrome 138 oder neuer.",
          "**Linux-Desktop:** ffmpeg mit libass; die Installer für macOS und Windows bringen es mit."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "OpenSubs einrichten",
        "numberedItems": [
          "**Öffnen** Sie [opensubs.app](https://opensubs.app/de); die Web-App braucht keine Installation.",
          "**Datei wählen** (MP4, MOV, WebM, MKV, MP3, WAV oder M4A) und ein Sprachmodell aussuchen.",
          "**Untertitel erzeugen;** beim ersten Mal wird das Modell geladen.",
          "**Zeilen prüfen** und Namen, Fachbegriffe und Zeiten korrigieren.",
          "**Exportieren** als .srt, .vtt, .ass oder .txt, oder kostenlos anmelden und ins Video einbrennen.",
          "**Desktop-App:** aus den [GitHub Releases](https://github.com/open-subs/opensubs/releases) oder dem Microsoft Store laden und „Download a model“ drücken."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was die App kann",
        "content": [
          "**Funktionen laut Hersteller.**"
        ],
        "items": [
          "**Transkription.** Whisper-Modelle laufen im Browser über WebGPU oder WebAssembly; die Web-Modelle haben etwa 40 MB (nur Englisch), 80 MB und 250 MB. Die Desktop-App bietet tiny.en (78 MB), base.en (148 MB) und large-v3-turbo (1,6 GB, 99 Sprachen).",
          "**Bearbeiten und Stile.** Jede Zeile bearbeiten, einen von 12 Untertitelstilen wählen, das Video kürzen und die Auflösung festlegen.",
          "**Übersetzung.** Auf dem Gerät in 20 Sprachen mit Desktop-Chrome 138 oder neuer, oder Cloud-Übersetzung mit Claude, OpenAI, einem OpenAI-kompatiblen Server oder den Credits des Herstellers.",
          "**Export.** Dateien .srt, .vtt, .ass und .txt oder ein eingebranntes MP4 (WebM, wo der Browser kein MP4 erzeugen kann) ohne Wasserzeichen, laut Website.",
          "**Grenzen.** Ein Video nach dem anderen in Web, Desktop und Kommandozeile; für lange Dateien verweist die Website auf die Desktop-App.",
          "**Erweiterung.** Live-Untertitel über einem laufenden Video, etwa ein Fenster (10 bis 30 Sekunden) hinter dem Ton."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Eigenen Clip untertiteln:** im Browser erzeugen und als SRT für Videoplattform oder Schnittprogramm exportieren.",
          "**Laufendes Video untertiteln:** Die Browser-Erweiterung zeigt die Zeilen etwa 10 bis 30 Sekunden hinter dem Ton und speichert sie als .srt.",
          "**Vorhandene Datei korrigieren:** .srt oder .vtt öffnen, Text und Zeiten bearbeiten, in anderem Format speichern.",
          "**Automatisieren** mit dem aus dem Quellcode gebauten Kommandozeilenwerkzeug: `opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Lizenzen",
        "content": [
          "**Laut Hersteller bleibt das Video auf Ihrem Gerät; das Netz dient dem Sprachmodell, Updates und jeder Cloud-Option, die Sie wählen.** Die [Datenschutzerklärung](https://opensubs.app/de/privacy) ergänzt: Die Website zählt Seitenaufrufe mit selbst betriebener Analyse ohne Cookies, die Web-App führt anonyme Zähler für Aufgabenschritte, nie Video, Audio, Untertitel oder Dateinamen. Modelle kommen von Hugging Face, in Festlandchina von ModelScope."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Die Nutzungsbedingungen nennen sich einen ersten Entwurf vor der rechtlichen Prüfung. Der Code steht unter AGPL-3.0-or-later; laut README werden zwei vorkompilierte Pakete für Konten und Credits ohne veröffentlichten Quellcode ausgeliefert. Verarbeiten Sie nur Videos, an denen Sie die Rechte haben; das ist keine Rechtsberatung."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Eine Vorabversion für die stabile App halten.** Stand 27. November 2026 nennt die Website 1.0.3 als neueste stabile Desktop-App; 1.0.5 und 1.0.6 sind Erweiterungs-Releases, die Desktop-Builds von 1.0.5 sind Testbuilds ([Releases](https://github.com/open-subs/opensubs/releases)).",
          "**Unter Linux ein ffmpeg ohne libass nutzen.** Dann scheitert das Einbrennen, und die App nennt den fehlenden Filter ([Installationsanleitung](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**DRM- oder CORS-gesperrtes Video erfassen.** Die Erweiterung nimmt bei DRM-Diensten nur Stille auf und erfasst keine fremde Datei ohne CORS-Header ([Installationsanleitung](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Auf jeder iOS-Version dasselbe erwarten.** Laut Installationsanleitung läuft iOS 26 mit etwa 6-facher Echtzeit; Versionen zwischen 17 und 26 hat der Hersteller nicht geprüft."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Buzz Captions](/de/power-local-llm/buzz-captions-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Offline-Whisper-Desktop-App mit Untertitel-Export"
          },
          {
            "App": "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Untertitel-Editor mit optionalen lokalen Whisper-Engines"
          },
          {
            "App": "[Tero Subtitler](/de/power-local-llm/tero-subtitler-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MPL-2.0",
            "Wesentlicher Unterschied": "Untertitel-Editor; Whisper läuft auf dem Rechner"
          },
          {
            "App": "[Vibe](/de/power-local-llm/vibe-transcribe-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Dateien mit Whisper und Parakeet transkribieren"
          }
        ],
        "note": "Kurzbeschreibungen aus unseren eigenen Berichten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist OpenSubs kostenlos?",
            "a": "Laut Website ist der Untertitelgenerator kostenlos, einschließlich Einbrennen, aller 12 Stile und Export, und eigene API-Schlüssel sind nutzbar. Cloud-Übersetzung über das Backend des Herstellers kostet Credits (laut Website 5 US-Dollar für 1.000 Credits)."
          },
          {
            "q": "Funktioniert OpenSubs offline?",
            "a": "Teilweise. Laut Website braucht OpenSubs eine Verbindung zum Öffnen, ebenso das Einbrennen; Transkribieren und Bearbeiten laufen weiter, wenn die Verbindung nach dem Laden von Seite und Modell abbricht."
          },
          {
            "q": "Welche Sprachen werden unterstützt?",
            "a": "Laut Installationsanleitung deckt das Modell large-v3-turbo 99 Sprachen ab, die Website nennt 20 Übersetzungsziele."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OpenSubs lohnt einen Versuch, wenn Sie eigene Videos kostenlos untertiteln wollen und das Material auf dem Gerät bleiben soll, wie der Hersteller es beschreibt. Rechnen Sie beim Einbrennen in der Web-App mit kostenlosem Login und Verbindung, bestätigen Sie bei den unsignierten GitHub-Desktop-Builds die Systemabfrage und beachten Sie, dass die Bedingungen ein Entwurf sind. Wer vor allem einen Untertitel-Editor sucht, sollte auch Subtitle Edit ansehen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — README und Lizenz",
          "[Installationsanleitung](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — Plattformen, Modelle und Grenzen",
          "[Releases](https://github.com/open-subs/opensubs/releases) — Versionen 1.0.6 und 1.0.3",
          "[Website](https://opensubs.app/de) — Funktionen, Tarife und Voraussetzungen",
          "[Datenschutzerklärung](https://opensubs.app/de/privacy) — Datenfluss",
          "[Nutzungsbedingungen](https://opensubs.app/terms) — Entwurfsstatus",
          "[App Store](https://apps.apple.com/app/id6814209431) — Eintrag, Version 1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprach-Tools nebeneinander.",
          "[Vibe](/de/power-local-llm/vibe-transcribe-review) — kostenlose Desktop-Transkription für Dateien.",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenSubs Review: subtítulos gratis sin subir el vídeo",
    "seoTitle": "OpenSubs Review: subtítulos gratis sin subir el vídeo",
    "intro": "[OpenSubs](https://opensubs.app/es) es un generador de subtítulos gratuito y de código abierto que, según su fabricante, ejecuta el modelo de voz Whisper en el navegador, en el escritorio o en un iPhone y no sube el vídeo. La última versión de GitHub que leímos es la 1.0.6 (extensión del navegador, 27 de octubre de 2026); la ficha de la App Store se actualizó el 8 de diciembre de 2026. Esta reseña se basa en el sitio y el repositorio del fabricante, leídos el 1 de enero de 2027. El último commit del repositorio es del 22 de diciembre de 2026.",
    "metaDescription": "OpenSubs crea subtítulos gratis con Whisper en tu equipo; según el fabricante, el vídeo nunca se sube. Instalación, descargas, límites y alternativas.",
    "twitterDescription": "OpenSubs crea subtítulos gratis con Whisper en tu equipo; según el fabricante, el vídeo nunca se sube. Instalación, descargas, límites y alternativas.",
    "audience": "Quienes quieren subtitular sus propios vídeos sin subirlos y saber qué necesita cuenta o conexión.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de OpenSubs",
    "targetKeywords": [
      "opensubs",
      "opensubs subtítulos",
      "opensubs descargar",
      "generador de subtítulos código abierto",
      "subtítulos sin conexión whisper",
      "incrustar subtítulos en vídeo gratis",
      "opensubs escritorio"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[OpenSubs](https://opensubs.app/es) crea gratis los subtítulos de tu vídeo con Whisper en tu propio equipo, y según el fabricante el vídeo nunca se sube.** **Los archivos SRT, VTT, ASS y TXT se exportan sin cuenta; grabarlos en el vídeo pide un registro gratuito y no añade marca de agua, según el sitio.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar OpenSubs?",
        "answer": "Porque obtienes subtítulos sin enviar tu material a un servidor: el fabricante dice que no existe ningún punto de subida y el código es abierto. Solo el texto de los subtítulos, o un tramo de audio recortado, sale del equipo si eliges una opción en la nube.",
        "bullets": [
          "Gratis; código bajo AGPL-3.0-or-later.",
          "App web, extensión del navegador, escritorio, iPhone y iPad.",
          "Última versión de GitHub leída: 1.0.6, 27 de octubre de 2026."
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
        "label": "Antes de instalar OpenSubs",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OpenSubs?",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos de equipo y modelos",
        "anchor": "requirements"
      },
      {
        "label": "Cómo instalar OpenSubs",
        "anchor": "setup"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Flujo de datos y licencias",
        "anchor": "privacy"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
            "text": "OpenSubs es una herramienta gratuita y de código abierto que genera subtítulos a partir de la voz de un vídeo y puede grabarlos en la imagen."
          },
          {
            "type": "plain-terms",
            "text": "Abres la página o la app, eliges un vídeo y un modelo de voz, editas el texto y exportas archivos de subtítulos o un vídeo con ellos."
          }
        ],
        "items": [
          "Modelo de voz: Whisper, que se descarga una vez (de 40 MB a 250 MB en el navegador, según el sitio).",
          "Los archivos de subtítulos no necesitan cuenta; grabar en la app web exige un registro gratuito.",
          "Los instaladores de escritorio de GitHub no están firmados; Linux necesita ffmpeg con libass.",
          "Última versión de GitHub leída: 1.0.6 (extensión), 27 de octubre de 2026; instaladores de escritorio 1.0.3; ficha de la App Store actualizada el 8 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado solo en material publicado. PromptQuorum no ha ejecutado OpenSubs, así que su precisión y velocidad no se evalúan."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OpenSubs",
        "content": "**Revisa antes el registro, los instaladores y las condiciones.**",
        "items": [
          "**Grabar exige registro:** en la app web, grabar subtítulos en un vídeo exige un registro gratuito y conexión; los archivos de subtítulos, no ([sitio](https://opensubs.app/es)).",
          "**Escritorio sin firmar:** los instaladores de GitHub no están firmados, así que macOS y Windows piden confirmar una vez; el sitio dice que Windows también está en Microsoft Store. Linux necesita ffmpeg con libass ([guía de instalación](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Límite de la extensión:** no captura vídeo con DRM, como Netflix; sale silencio ([guía de instalación](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Condiciones:** las [condiciones de uso](https://opensubs.app/terms) se describen como un primer borrador pendiente de revisión legal y no nombran empresa ni país.",
          "**Móvil:** la guía dice que el móvil no está publicado, pero el sitio enlaza una [ficha de la App Store](https://apps.apple.com/app/id6814209431) (iOS 18.5 o posterior, versión 1.0, actualizada el 8 de diciembre de 2026)."
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "¿Qué es OpenSubs?",
        "content": [
          "**OpenSubs transcribe la voz de un vídeo, te deja editar y traducir los subtítulos y puede grabarlos en la imagen.** El sitio lo presenta como alternativa de código abierto a VEED y Kapwing y lista 12 estilos de subtítulos.",
          "Según el README hay cuatro formas de usarlo: la app web, una extensión para Chrome, Edge y Firefox con subtítulos en vivo sobre un vídeo en reproducción, una app de escritorio para macOS, Windows y Linux y una herramienta de línea de comandos que se compila. El sitio también lista una app para iPhone y iPad y una Mini App de Telegram. El fabricante figura solo como equipo de OpenSubs; el código está en [GitHub](https://github.com/open-subs/opensubs)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La app web no necesita instalación; las versiones de escritorio están en la página de releases de GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[opensubs.app/es](https://opensubs.app/es)"
          },
          {
            "Opción": "App web",
            "Cómo conseguirlo": "Funciona en una pestaña del navegador; requiere WebAssembly"
          },
          {
            "Opción": "Extensión del navegador",
            "Cómo conseguirlo": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "Opción": "Escritorio",
            "Cómo conseguirlo": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "Opción": "iPhone y iPad",
            "Cómo conseguirlo": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "Se compila desde el código con Rust; sin binario listo"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[opensubs.app/es/privacy](https://opensubs.app/es/privacy)"
          }
        ],
        "note": "También en las tiendas [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh) y [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/opensubs/). Archivos de escritorio: .dmg (Apple Silicon), .exe y .msi, .deb, .rpm y .AppImage. La traducción en la nube del fabricante cuesta créditos; el sitio indica 5 US$ por 1.000 créditos. Los precios en tu país pueden variar según impuestos locales."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos de equipo y modelos",
        "items": [
          "**App web:** un navegador con WebAssembly; según el fabricante, WebGPU hace la transcripción unas diez veces más rápida.",
          "**Modelos web:** Whisper Tiny (solo inglés, unos 40 MB), Base (unos 80 MB) o Small (unos 250 MB), se descargan una vez y quedan en caché.",
          "**Modelos de escritorio:** tiny.en (78 MB), base.en (148 MB) o large-v3-turbo (1,6 GB, 99 idiomas).",
          "**Traducción en el equipo:** Chrome 138 o posterior de escritorio.",
          "**Escritorio en Linux:** ffmpeg compilado con libass; los instaladores de macOS y Windows lo incluyen."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar OpenSubs",
        "numberedItems": [
          "**Abre** [opensubs.app](https://opensubs.app/es); la app web no requiere instalación.",
          "**Elige un archivo** (MP4, MOV, WebM, MKV, MP3, WAV o M4A) y un modelo de voz.",
          "**Genera** los subtítulos; el modelo se descarga la primera vez.",
          "**Revisa** cada línea y corrige nombres, jerga y tiempos.",
          "**Exporta** .srt, .vtt, .ass o .txt, o regístrate gratis y grábalos en el vídeo.",
          "**Para la app de escritorio,** descárgala de [GitHub Releases](https://github.com/open-subs/opensubs/releases) o Microsoft Store y pulsa «Download a model»."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Funciones tal como las describe el fabricante.**"
        ],
        "items": [
          "**Transcripción.** Los modelos Whisper se ejecutan en el navegador con WebGPU o WebAssembly; los modelos web pesan unos 40 MB (solo inglés), 80 MB y 250 MB. La app de escritorio ofrece tiny.en (78 MB), base.en (148 MB) y large-v3-turbo (1,6 GB, 99 idiomas).",
          "**Edición y estilos.** Edita cada línea, elige uno de 12 estilos, recorta el vídeo y fija la resolución.",
          "**Traducción.** En el equipo a 20 idiomas con Chrome de escritorio 138 o posterior, o en la nube con Claude, OpenAI, un servidor compatible con OpenAI o los créditos del fabricante.",
          "**Exportación.** Archivos .srt, .vtt, .ass y .txt, o un MP4 con los subtítulos grabados (WebM si el navegador no genera MP4) sin marca de agua, según el sitio.",
          "**Límites.** Un vídeo cada vez en web, escritorio y línea de comandos; para archivos largos el sitio remite a la app de escritorio.",
          "**Extensión.** Subtítulos en vivo sobre un vídeo en reproducción, con un retraso de una ventana (10 a 30 segundos)."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Subtitular un clip propio** en el navegador y exportar un SRT para tu plataforma o editor de vídeo.",
          "**Subtitular un vídeo en reproducción:** la extensión muestra las líneas unos 10 a 30 segundos por detrás del audio y las guarda como .srt.",
          "**Corregir un archivo existente:** abre un .srt o .vtt, edita texto y tiempos y guárdalo en otro formato.",
          "**Automatizarlo** con la herramienta de línea de comandos, compilada desde el código: `opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y licencias",
        "content": [
          "**Según el fabricante, el vídeo se queda en tu equipo; la red se usa para el modelo de voz, las actualizaciones y cualquier opción en la nube que elijas.** La [política de privacidad](https://opensubs.app/es/privacy) añade que el sitio cuenta visitas con analítica propia sin cookies y que la app web guarda recuentos anónimos de pasos, nunca vídeo, audio, subtítulos ni nombres de archivo. Los modelos se descargan de Hugging Face, o de ModelScope en China continental."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Las condiciones de uso se describen como un primer borrador pendiente de revisión legal. El código es AGPL-3.0-or-later; según el README, dos paquetes precompilados de cuentas y créditos se entregan sin código fuente publicado. Procesa solo vídeos sobre los que tengas derechos; esto no es asesoramiento legal."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Confundir una versión previa con la estable.** A 27 de noviembre de 2026 el sitio señala la 1.0.3 como última app de escritorio estable; las versiones 1.0.5 y 1.0.6 son de la extensión y las compilaciones de escritorio 1.0.5 son de prueba ([versiones](https://github.com/open-subs/opensubs/releases)).",
          "**Usar en Linux un ffmpeg sin libass.** La grabación falla y la app indica el filtro que falta ([guía de instalación](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Capturar vídeo con DRM o bloqueado por CORS.** La extensión solo recoge silencio en servicios con DRM y no captura un archivo de otro origen sin cabeceras CORS ([guía de instalación](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Esperar lo mismo en cualquier versión de iOS.** Según la guía, iOS 26 funciona a unas 6 veces el tiempo real; el fabricante no ha probado las versiones entre la 17 y la 26."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Buzz Captions](/es/power-local-llm/buzz-captions-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "App de escritorio con Whisper sin conexión y exporta subtítulos"
          },
          {
            "App": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Editor de subtítulos con motores Whisper locales opcionales"
          },
          {
            "App": "[Tero Subtitler](/es/power-local-llm/tero-subtitler-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MPL-2.0",
            "Diferencia clave": "Editor de subtítulos; Whisper se ejecuta en el equipo"
          },
          {
            "App": "[Vibe](/es/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Transcribe archivos con Whisper y Parakeet"
          }
        ],
        "note": "Descripciones breves de nuestras propias fichas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenSubs es gratis?",
            "a": "El sitio dice que el generador de subtítulos es gratuito, incluidos grabado, los 12 estilos y la exportación, y que puedes usar tus propias claves de API. La traducción en la nube del fabricante cuesta créditos (5 US$ por 1.000 créditos, según el sitio)."
          },
          {
            "q": "¿OpenSubs funciona sin conexión?",
            "a": "En parte. Según el sitio, necesita conexión para abrirse y para grabar; transcribir y editar siguen funcionando si la conexión se corta después de cargar la página y el modelo."
          },
          {
            "q": "¿Qué idiomas admite?",
            "a": "La guía de instalación dice que el modelo large-v3-turbo cubre 99 idiomas, y el sitio lista 20 idiomas de traducción."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Merece la pena probar OpenSubs si quieres subtitular tus vídeos gratis sin que el material salga de tu equipo, como describe el fabricante. Cuenta con un registro gratuito y conexión para grabar en la app web, confirma el aviso de las versiones de escritorio de GitHub sin firma y ten en cuenta que las condiciones son un borrador. Si buscas sobre todo un editor de subtítulos, mira también Subtitle Edit."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — README y licencia",
          "[Guía de instalación](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — plataformas, modelos y límites",
          "[Releases](https://github.com/open-subs/opensubs/releases) — versiones 1.0.6 y 1.0.3",
          "[Website](https://opensubs.app/es) — funciones, planes y requisitos",
          "[Política de privacidad](https://opensubs.app/es/privacy) — flujo de datos",
          "[Condiciones de uso](https://opensubs.app/terms) — estado de borrador",
          "[App Store](https://apps.apple.com/app/id6814209431) — ficha, versión 1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LLM locales de voz y audio: comparativa](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Vibe](/es/power-local-llm/vibe-transcribe-review) — transcripción de escritorio gratuita para archivos.",
          "[Directorio de software de IA local](/es/directory)"
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenSubs Review : sous-titres gratuits sans envoi vidéo",
    "seoTitle": "OpenSubs Review : sous-titres gratuits sans envoi vidéo",
    "intro": "[OpenSubs](https://opensubs.app) est un générateur de sous-titres libre et gratuit qui, selon son éditeur, exécute le modèle vocal Whisper dans le navigateur, sur ordinateur ou sur iPhone sans envoyer la vidéo. La dernière version GitHub lue est la 1.0.6 (extension de navigateur, 27 octobre 2026) ; la fiche App Store a été mise à jour le 8 décembre 2026. Cet article s’appuie sur le site et le dépôt de l’éditeur, lus le 1er janvier 2027. Le dernier commit du dépôt date du 22 décembre 2026.",
    "metaDescription": "OpenSubs crée des sous-titres gratuits avec Whisper sur votre appareil ; selon l’éditeur, la vidéo n’est jamais envoyée. Installation et limites.",
    "twitterDescription": "OpenSubs crée des sous-titres gratuits avec Whisper sur votre appareil ; selon l’éditeur, la vidéo n’est jamais envoyée. Installation et limites.",
    "audience": "Ceux qui veulent sous-titrer leurs propres vidéos sans les envoyer et savoir ce qui exige un compte ou une connexion.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis OpenSubs",
    "targetKeywords": [
      "opensubs",
      "opensubs sous-titres",
      "opensubs télécharger",
      "générateur de sous-titres open source",
      "sous-titres hors ligne whisper",
      "incruster sous-titres vidéo gratuit",
      "opensubs bureau"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[OpenSubs](https://opensubs.app) crée gratuitement les sous-titres de votre vidéo avec Whisper sur votre appareil, et selon l’éditeur la vidéo n’est jamais envoyée.** **Les fichiers SRT, VTT, ASS et TXT s’exportent sans compte ; l’incrustation demande un compte gratuit et n’ajoute pas de filigrane, d’après le site.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer OpenSubs ?",
        "answer": "Parce que vous obtenez des sous-titres sans envoyer vos images à un serveur : l’éditeur indique qu’aucun point d’envoi n’existe, et le code est libre. Seul le texte des sous-titres, ou un extrait audio découpé, quitte l’appareil si vous choisissez une option cloud.",
        "bullets": [
          "Gratuit ; code sous AGPL-3.0-or-later.",
          "Appli web, extension, appli de bureau, iPhone et iPad.",
          "Dernière version GitHub lue : 1.0.6, 27 octobre 2026."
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
        "label": "Avant d’installer OpenSubs",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OpenSubs ?",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Matériel et modèles requis",
        "anchor": "requirements"
      },
      {
        "label": "Installer OpenSubs",
        "anchor": "setup"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Flux de données et licences",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "OpenSubs est un outil libre et gratuit qui crée des sous-titres à partir de la parole d’une vidéo et peut les incruster dans l’image."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez la page ou l’appli, choisissez une vidéo et un modèle vocal, corrigez le texte, puis exportez des fichiers de sous-titres ou une vidéo sous-titrée."
          }
        ],
        "items": [
          "Modèle vocal : Whisper, téléchargé une fois (40 à 250 Mo dans le navigateur, selon le site).",
          "Les fichiers de sous-titres n’exigent aucun compte ; l’incrustation dans l’appli web, un compte gratuit.",
          "Les installeurs de bureau sur GitHub ne sont pas signés ; Linux exige ffmpeg avec libass.",
          "Dernière version GitHub lue : 1.0.6 (extension), 27 octobre 2026 ; installeurs de bureau 1.0.3 ; fiche App Store mise à jour le 8 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé uniquement sur des documents publiés. PromptQuorum n’a pas exécuté OpenSubs : sa précision et sa vitesse ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OpenSubs",
        "content": "**Vérifiez d’abord le compte, les installeurs et les conditions.**",
        "items": [
          "**L’incrustation exige un compte :** dans l’appli web, incruster des sous-titres dans une vidéo exige un compte gratuit et une connexion ; les fichiers de sous-titres, non ([site](https://opensubs.app)).",
          "**Versions bureau non signées :** les installeurs GitHub ne sont pas signés, donc macOS et Windows demandent une confirmation ; selon le site, Windows est aussi sur le Microsoft Store. Linux exige ffmpeg avec libass ([guide d’installation](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Limite de l’extension :** elle ne capte pas les vidéos protégées par DRM comme Netflix ; le résultat est du silence ([guide d’installation](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Conditions :** les [conditions d’utilisation](https://opensubs.app/terms) se disent un premier brouillon en attente de relecture juridique et ne nomment ni société ni pays.",
          "**Mobile :** le guide dit que le mobile n’est pas publié, mais le site renvoie à une [fiche App Store](https://apps.apple.com/app/id6814209431) (iOS 18.5 ou plus, version 1.0, mise à jour le 8 décembre 2026)."
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "Qu’est-ce que OpenSubs ?",
        "content": [
          "**OpenSubs transcrit la parole d’une vidéo, permet de corriger et de traduire les sous-titres et peut les incruster dans l’image.** Le site le présente comme une alternative libre à VEED et Kapwing et liste 12 styles de sous-titres.",
          "Selon le README, il existe quatre façons de l’utiliser : l’appli web, une extension pour Chrome, Edge et Firefox qui ajoute des sous-titres en direct sur une vidéo en lecture, une appli de bureau pour macOS, Windows et Linux, et un outil en ligne de commande à compiler. Le site cite aussi une appli iPhone et iPad et une Mini App Telegram. L’éditeur n’est nommé que comme équipe OpenSubs ; le code est sur [GitHub](https://github.com/open-subs/opensubs)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’appli web n’exige aucune installation ; les versions de bureau sont sur la page des releases GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[opensubs.app](https://opensubs.app)"
          },
          {
            "Option": "Appli web",
            "Comment l’obtenir": "Tourne dans un onglet du navigateur ; WebAssembly requis"
          },
          {
            "Option": "Extension de navigateur",
            "Comment l’obtenir": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "Option": "Bureau",
            "Comment l’obtenir": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "Option": "iPhone et iPad",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "Option": "Ligne de commande",
            "Comment l’obtenir": "À compiler depuis le code avec Rust ; pas de binaire prêt"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[opensubs.app/privacy](https://opensubs.app/privacy)"
          }
        ],
        "note": "Aussi dans les boutiques [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh) et [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/opensubs/). Fichiers de bureau : .dmg (Apple Silicon), .exe et .msi, .deb, .rpm et .AppImage. La traduction cloud de l’éditeur coûte des crédits ; le site indique 5 US$ pour 1 000 crédits. Prix en dollars US ; les prix en France peuvent varier."
      },
      "requirements": {
        "id": "requirements",
        "title": "Matériel et modèles requis",
        "items": [
          "**Appli web :** un navigateur avec WebAssembly ; selon l’éditeur, WebGPU rend la transcription environ dix fois plus rapide.",
          "**Modèles web :** Whisper Tiny (anglais seul, env. 40 Mo), Base (env. 80 Mo) ou Small (env. 250 Mo), téléchargés une fois puis mis en cache.",
          "**Modèles de bureau :** tiny.en (78 Mo), base.en (148 Mo) ou large-v3-turbo (1,6 Go, 99 langues).",
          "**Traduction sur l’appareil :** Chrome 138 ou plus sur ordinateur.",
          "**Bureau sous Linux :** un ffmpeg compilé avec libass ; les installateurs macOS et Windows l’incluent."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer OpenSubs",
        "numberedItems": [
          "**Ouvrez** [opensubs.app](https://opensubs.app) ; l’appli web ne demande aucune installation.",
          "**Choisissez un fichier** (MP4, MOV, WebM, MKV, MP3, WAV ou M4A) et un modèle vocal.",
          "**Générez** les sous-titres ; le modèle se télécharge la première fois.",
          "**Relisez** chaque ligne et corrigez noms, jargon et calages.",
          "**Exportez** en .srt, .vtt, .ass ou .txt, ou connectez-vous gratuitement pour incruster.",
          "**Pour l’app de bureau,** téléchargez-la depuis [GitHub Releases](https://github.com/open-subs/opensubs/releases) ou le Microsoft Store et appuyez sur « Download a model »."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait l’appli",
        "content": [
          "**Fonctions telles que l’éditeur les décrit.**"
        ],
        "items": [
          "**Transcription.** Les modèles Whisper tournent dans le navigateur via WebGPU ou WebAssembly ; les modèles web font environ 40 Mo (anglais seul), 80 Mo et 250 Mo. L’appli de bureau propose tiny.en (78 Mo), base.en (148 Mo) et large-v3-turbo (1,6 Go, 99 langues).",
          "**Édition et styles.** Corrigez chaque ligne, choisissez l’un des 12 styles, coupez la vidéo et réglez la résolution.",
          "**Traduction.** Sur l’appareil vers 20 langues avec Chrome de bureau 138 ou plus, ou dans le cloud avec Claude, OpenAI, un serveur compatible OpenAI ou les crédits de l’éditeur.",
          "**Export.** Fichiers .srt, .vtt, .ass et .txt, ou un MP4 avec sous-titres incrustés (WebM si le navigateur ne sait pas produire du MP4) sans filigrane, selon le site.",
          "**Limites.** Une vidéo à la fois sur le web, le bureau et la ligne de commande ; pour les longs fichiers le site renvoie à l’appli de bureau.",
          "**Extension.** Sous-titres en direct sur une vidéo en lecture, avec un décalage d’une fenêtre (10 à 30 secondes)."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Sous-titrer votre propre clip** dans le navigateur et exporter un SRT pour votre plateforme ou votre logiciel de montage.",
          "**Sous-titrer une vidéo en lecture :** l’extension affiche les lignes environ 10 à 30 secondes après le son et les enregistre en .srt.",
          "**Corriger un fichier existant :** ouvrez un .srt ou .vtt, modifiez texte et calages, enregistrez dans un autre format.",
          "**Automatiser** avec l’outil en ligne de commande, compilé depuis les sources : `opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et licences",
        "content": [
          "**Selon l’éditeur, la vidéo reste sur votre appareil ; le réseau sert au modèle vocal, aux mises à jour et aux options cloud que vous choisissez.** La [politique de confidentialité](https://opensubs.app/privacy) ajoute que le site compte les pages vues avec une analyse auto-hébergée sans cookies et que l’appli web garde des compteurs anonymes d’étapes, jamais la vidéo, l’audio, les sous-titres ni les noms de fichiers. Les modèles viennent de Hugging Face, ou de ModelScope en Chine continentale."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Les conditions d’utilisation se disent un premier brouillon en attente de relecture juridique. Le code est sous AGPL-3.0-or-later ; selon le README, deux paquets précompilés pour les comptes et les crédits sont fournis sans code source publié. Ne traitez que des vidéos dont vous détenez les droits ; ceci n’est pas un conseil juridique."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Prendre une préversion pour la version stable.** Au 27 novembre 2026, le site désigne la 1.0.3 comme dernière app de bureau stable ; les versions 1.0.5 et 1.0.6 concernent l’extension, et les builds de bureau 1.0.5 sont des tests ([versions](https://github.com/open-subs/opensubs/releases)).",
          "**Utiliser sous Linux un ffmpeg sans libass.** L’incrustation échoue et l’app nomme le filtre manquant ([guide d’installation](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Capturer une vidéo protégée par DRM ou bloquée par CORS.** L’extension n’enregistre que du silence sur les services DRM et ne capte pas un fichier tiers sans en-têtes CORS ([guide d’installation](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Attendre le même comportement sur toutes les versions d’iOS.** D’après le guide, iOS 26 fonctionne à environ 6 fois le temps réel ; les versions entre 17 et 26 n’ont pas été essayées par l’éditeur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Appli": "[Buzz Captions](/fr/power-local-llm/buzz-captions-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Appli de bureau Whisper hors ligne, exporte les sous-titres"
          },
          {
            "Appli": "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Éditeur de sous-titres avec moteurs Whisper locaux en option"
          },
          {
            "Appli": "[Tero Subtitler](/fr/power-local-llm/tero-subtitler-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MPL-2.0",
            "Différence clé": "Éditeur de sous-titres ; Whisper tourne sur l’ordinateur"
          },
          {
            "Appli": "[Vibe](/fr/power-local-llm/vibe-transcribe-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Transcrit des fichiers avec Whisper et Parakeet"
          }
        ],
        "note": "Descriptions tirées de nos propres fiches."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenSubs est-il gratuit ?",
            "a": "Le site dit que le générateur de sous-titres est gratuit, incrustation, 12 styles et export compris, et que vous pouvez utiliser vos propres clés d’API. La traduction cloud de l’éditeur coûte des crédits (5 US$ pour 1 000 crédits, selon le site)."
          },
          {
            "q": "OpenSubs fonctionne-t-il hors ligne ?",
            "a": "En partie. Selon le site, il faut une connexion pour l’ouvrir et pour incruster ; la transcription et l’édition continuent si la connexion tombe après le chargement de la page et du modèle."
          },
          {
            "q": "Quelles langues sont prises en charge ?",
            "a": "Le guide d’installation indique que le modèle large-v3-turbo couvre 99 langues, et le site liste 20 langues de traduction."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OpenSubs vaut un essai si vous voulez sous-titrer vos vidéos gratuitement en gardant les images sur votre appareil, comme le décrit l’éditeur. Prévoyez un compte gratuit et une connexion pour l’incrustation dans l’appli web, confirmez l’alerte pour les versions de bureau GitHub non signées et notez que les conditions sont un brouillon. Si vous cherchez surtout un éditeur de sous-titres, regardez aussi Subtitle Edit."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — README et licence",
          "[Guide d’installation](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — plateformes, modèles et limites",
          "[Releases](https://github.com/open-subs/opensubs/releases) — versions 1.0.6 et 1.0.3",
          "[Website](https://opensubs.app) — fonctions, offres et prérequis",
          "[Politique de confidentialité](https://opensubs.app/privacy) — flux de données",
          "[Conditions d’utilisation](https://opensubs.app/terms) — statut de brouillon",
          "[App Store](https://apps.apple.com/app/id6814209431) — fiche, version 1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LLM locaux pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — les outils vocaux côte à côte.",
          "[Vibe](/fr/power-local-llm/vibe-transcribe-review) — transcription de bureau gratuite pour les fichiers.",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenSubs Review: legendas grátis sem enviar o vídeo",
    "seoTitle": "OpenSubs Review: legendas grátis sem enviar o vídeo",
    "intro": "[OpenSubs](https://opensubs.app/pt) é um gerador de legendas gratuito e de código aberto que, segundo o fabricante, executa o modelo de voz Whisper no navegador, no desktop ou no iPhone e não envia o vídeo. A versão mais recente do GitHub que lemos é a 1.0.6 (extensão do navegador, 27 de outubro de 2026); a página da App Store foi atualizada em 8 de dezembro de 2026. Esta análise se baseia no site e no repositório do fabricante, lidos em 1º de janeiro de 2027. O último commit do repositório é de 22 de dezembro de 2026.",
    "metaDescription": "OpenSubs cria legendas grátis com Whisper no seu aparelho; segundo o fabricante, o vídeo nunca é enviado. Instalação, downloads, limites e alternativas.",
    "twitterDescription": "OpenSubs cria legendas grátis com Whisper no seu aparelho; segundo o fabricante, o vídeo nunca é enviado. Instalação, downloads, limites e alternativas.",
    "audience": "Quem quer legendar os próprios vídeos sem enviá-los e saber o que exige conta ou conexão.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do OpenSubs",
    "targetKeywords": [
      "opensubs",
      "opensubs legendas",
      "opensubs baixar",
      "gerador de legendas código aberto",
      "legendas offline whisper",
      "gravar legendas no vídeo grátis",
      "opensubs desktop"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O [OpenSubs](https://opensubs.app/pt) cria de graça as legendas do seu vídeo com o Whisper no próprio aparelho, e segundo o fabricante o vídeo nunca é enviado.** **Arquivos SRT, VTT, ASS e TXT são exportados sem conta; gravá-los no vídeo exige um cadastro gratuito e não adiciona marca d’água, segundo o site.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o OpenSubs?",
        "answer": "Porque você ganha legendas sem mandar seu material a um servidor: o fabricante diz que não existe ponto de envio, e o código é aberto. Só o texto das legendas, ou um trecho de áudio recortado, sai do aparelho se você escolher uma opção na nuvem.",
        "bullets": [
          "Gratuito; código sob AGPL-3.0-or-later.",
          "App web, extensão do navegador, desktop, iPhone e iPad.",
          "Última versão do GitHub lida: 1.0.6, 27 de outubro de 2026."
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
        "label": "Antes de instalar o OpenSubs",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OpenSubs?",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos de hardware e modelos",
        "anchor": "requirements"
      },
      {
        "label": "Como instalar o OpenSubs",
        "anchor": "setup"
      },
      {
        "label": "O que ele faz",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Fluxo de dados e licenças",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
        "label": "Leituras relacionadas",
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
            "text": "O OpenSubs é uma ferramenta gratuita e de código aberto que cria legendas a partir da fala de um vídeo e pode gravá-las na imagem."
          },
          {
            "type": "plain-terms",
            "text": "Você abre a página ou o app, escolhe um vídeo e um modelo de voz, edita o texto e exporta arquivos de legenda ou um vídeo legendado."
          }
        ],
        "items": [
          "Modelo de voz: Whisper, baixado uma vez (de 40 MB a 250 MB no navegador, segundo o site).",
          "Arquivos de legenda não exigem conta; gravar no app web exige um cadastro gratuito.",
          "Os instaladores desktop do GitHub não são assinados; o Linux precisa do ffmpeg com libass.",
          "Última versão do GitHub lida: 1.0.6 (extensão), 27 de outubro de 2026; instaladores desktop 1.0.3; página da App Store atualizada em 8 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado apenas em material publicado. A PromptQuorum não executou o OpenSubs, então precisão e velocidade não foram avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OpenSubs",
        "content": "**Confira antes o cadastro, os instaladores e os termos.**",
        "items": [
          "**Gravar exige cadastro:** no app web, gravar legendas em um vídeo exige um cadastro gratuito e conexão; os arquivos de legenda, não ([site](https://opensubs.app/pt)).",
          "**Desktop sem assinatura:** os instaladores do GitHub não são assinados, então macOS e Windows pedem uma confirmação; segundo o site, o Windows também está na Microsoft Store. O Linux precisa do ffmpeg com libass ([guia de instalação](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Limite da extensão:** ela não captura vídeo com DRM, como a Netflix; o resultado é silêncio ([guia de instalação](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Termos:** os [termos de uso](https://opensubs.app/terms) se descrevem como um primeiro rascunho pendente de revisão jurídica e não citam empresa nem país.",
          "**Celular:** o guia diz que o app móvel não foi lançado, mas o site liga a uma [página da App Store](https://apps.apple.com/app/id6814209431) (iOS 18.5 ou superior, versão 1.0, atualizada em 8 de dezembro de 2026)."
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "O que é o OpenSubs?",
        "content": [
          "**O OpenSubs transcreve a fala de um vídeo, deixa você editar e traduzir as legendas e pode gravá-las na imagem.** O site o apresenta como alternativa de código aberto ao VEED e ao Kapwing e lista 12 estilos de legenda.",
          "Segundo o README, há quatro formas de usar: o app web, uma extensão para Chrome, Edge e Firefox com legendas ao vivo sobre um vídeo em reprodução, um app desktop para macOS, Windows e Linux e uma ferramenta de linha de comando compilada a partir do código. O site também lista um app para iPhone e iPad e um Mini App do Telegram. O fabricante aparece só como equipe OpenSubs; o código está no [GitHub](https://github.com/open-subs/opensubs)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O app web não precisa de instalação; as versões desktop estão na página de releases do GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[opensubs.app/pt](https://opensubs.app/pt)"
          },
          {
            "Opção": "App web",
            "Como obter": "Roda em uma aba do navegador; exige WebAssembly"
          },
          {
            "Opção": "Extensão do navegador",
            "Como obter": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "Opção": "Desktop",
            "Como obter": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "Opção": "iPhone e iPad",
            "Como obter": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "Opção": "Linha de comando",
            "Como obter": "Compilado do código com Rust; sem binário pronto"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[opensubs.app/pt/privacy](https://opensubs.app/pt/privacy)"
          }
        ],
        "note": "Também nas lojas [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh) e [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/opensubs/). Arquivos desktop: .dmg (Apple Silicon), .exe e .msi, .deb, .rpm e .AppImage. A tradução na nuvem do fabricante custa créditos; o site informa 5 US$ por 1.000 créditos. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos de hardware e modelos",
        "items": [
          "**App web:** um navegador com WebAssembly; segundo o fabricante, o WebGPU deixa a transcrição cerca de dez vezes mais rápida.",
          "**Modelos web:** Whisper Tiny (só inglês, cerca de 40 MB), Base (cerca de 80 MB) ou Small (cerca de 250 MB), baixados uma vez e guardados em cache.",
          "**Modelos desktop:** tiny.en (78 MB), base.en (148 MB) ou large-v3-turbo (1,6 GB, 99 idiomas).",
          "**Tradução no aparelho:** Chrome 138 ou mais recente no computador.",
          "**Desktop no Linux:** ffmpeg compilado com libass; os instaladores de macOS e Windows já o incluem."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o OpenSubs",
        "numberedItems": [
          "**Abra** o [opensubs.app](https://opensubs.app/pt); o app web não precisa de instalação.",
          "**Escolha um arquivo** (MP4, MOV, WebM, MKV, MP3, WAV ou M4A) e um modelo de voz.",
          "**Gere** as legendas; o modelo é baixado na primeira vez.",
          "**Revise** cada linha e corrija nomes, jargão e tempos.",
          "**Exporte** .srt, .vtt, .ass ou .txt, ou cadastre-se grátis e grave no vídeo.",
          "**Para o app desktop,** baixe pelo [GitHub Releases](https://github.com/open-subs/opensubs/releases) ou pela Microsoft Store e clique em «Download a model»."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Recursos como o fabricante descreve.**"
        ],
        "items": [
          "**Transcrição.** Os modelos Whisper rodam no navegador via WebGPU ou WebAssembly; os modelos web têm cerca de 40 MB (só inglês), 80 MB e 250 MB. O app desktop oferece tiny.en (78 MB), base.en (148 MB) e large-v3-turbo (1,6 GB, 99 idiomas).",
          "**Edição e estilos.** Edite cada linha, escolha um dos 12 estilos, corte o vídeo e defina a resolução.",
          "**Tradução.** No aparelho para 20 idiomas com Chrome desktop 138 ou superior, ou na nuvem com Claude, OpenAI, um servidor compatível com OpenAI ou os créditos do fabricante.",
          "**Exportação.** Arquivos .srt, .vtt, .ass e .txt, ou um MP4 com as legendas gravadas (WebM onde o navegador não gera MP4) sem marca d’água, segundo o site.",
          "**Limites.** Um vídeo por vez na web, no desktop e na linha de comando; para arquivos longos o site indica o app desktop.",
          "**Extensão.** Legendas ao vivo sobre um vídeo em reprodução, com atraso de uma janela (10 a 30 segundos)."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Legendar um clipe próprio** no navegador e exportar um SRT para sua plataforma ou editor de vídeo.",
          "**Legendar um vídeo em reprodução:** a extensão mostra as linhas cerca de 10 a 30 segundos depois do áudio e as salva como .srt.",
          "**Corrigir um arquivo existente:** abra um .srt ou .vtt, edite texto e tempos e salve em outro formato.",
          "**Automatizar** com a ferramenta de linha de comando, compilada do código-fonte: `opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e licenças",
        "content": [
          "**Segundo o fabricante, o vídeo fica no seu aparelho; a rede serve ao modelo de voz, às atualizações e a qualquer opção na nuvem que você escolher.** A [política de privacidade](https://opensubs.app/pt/privacy) acrescenta que o site conta visitas com análise própria e sem cookies, e que o app web guarda contagens anônimas de etapas, nunca vídeo, áudio, legendas ou nomes de arquivo. Os modelos vêm do Hugging Face, ou do ModelScope na China continental."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Os termos de uso se descrevem como um primeiro rascunho pendente de revisão jurídica. O código é AGPL-3.0-or-later; segundo o README, dois pacotes pré-compilados de contas e créditos acompanham sem código-fonte publicado. Processe só vídeos sobre os quais você tem direitos; isto não é aconselhamento jurídico."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Confundir uma pré-versão com a estável.** Em 27 de novembro de 2026 o site aponta a 1.0.3 como o app desktop estável mais recente; as versões 1.0.5 e 1.0.6 são da extensão, e os builds desktop 1.0.5 são de teste ([versões](https://github.com/open-subs/opensubs/releases)).",
          "**Usar no Linux um ffmpeg sem libass.** A gravação falha e o app informa o filtro que falta ([guia de instalação](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Capturar vídeo com DRM ou bloqueado por CORS.** A extensão grava só silêncio em serviços com DRM e não captura um arquivo de outra origem sem cabeçalhos CORS ([guia de instalação](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**Esperar o mesmo em qualquer versão do iOS.** Segundo o guia, o iOS 26 roda a cerca de 6 vezes o tempo real; o fabricante não testou as versões entre a 17 e a 26."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Buzz Captions](/pt/power-local-llm/buzz-captions-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App desktop Whisper offline que exporta legendas"
          },
          {
            "App": "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Editor de legendas com motores Whisper locais opcionais"
          },
          {
            "App": "[Tero Subtitler](/pt/power-local-llm/tero-subtitler-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MPL-2.0",
            "Principal diferença": "Editor de legendas; o Whisper roda no computador"
          },
          {
            "App": "[Vibe](/pt/power-local-llm/vibe-transcribe-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcreve arquivos com Whisper e Parakeet"
          }
        ],
        "note": "Descrições curtas das nossas próprias fichas."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenSubs é gratuito?",
            "a": "O site diz que o gerador de legendas é gratuito, incluindo gravação, os 12 estilos e a exportação, e que você pode usar suas próprias chaves de API. A tradução na nuvem do fabricante custa créditos (5 US$ por 1.000 créditos, segundo o site)."
          },
          {
            "q": "O OpenSubs funciona offline?",
            "a": "Em parte. Segundo o site, ele precisa de conexão para abrir e para gravar; transcrever e editar continuam funcionando se a conexão cair depois de carregar a página e o modelo."
          },
          {
            "q": "Quais idiomas ele aceita?",
            "a": "O guia de instalação diz que o modelo large-v3-turbo cobre 99 idiomas, e o site lista 20 idiomas de tradução."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Vale a pena experimentar o OpenSubs se você quer legendar os próprios vídeos de graça sem que o material saia do aparelho, como o fabricante descreve. Conte com um cadastro gratuito e conexão para gravar no app web, confirme o aviso das versões desktop do GitHub sem assinatura e note que os termos são um rascunho. Se você procura principalmente um editor de legendas, veja também o Subtitle Edit."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — README e licença",
          "[Guia de instalação](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — plataformas, modelos e limites",
          "[Releases](https://github.com/open-subs/opensubs/releases) — versões 1.0.6 e 1.0.3",
          "[Website](https://opensubs.app/pt) — recursos, planos e requisitos",
          "[Política de privacidade](https://opensubs.app/pt/privacy) — fluxo de dados",
          "[Termos de uso](https://opensubs.app/terms) — status de rascunho",
          "[App Store](https://apps.apple.com/app/id6814209431) — página, versão 1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Vibe](/pt/power-local-llm/vibe-transcribe-review) — transcrição desktop gratuita para arquivos.",
          "[Diretório de software de IA local](/pt/directory)"
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenSubsレビュー：動画を送らず無料で字幕作成",
    "seoTitle": "OpenSubsレビュー：動画を送らず無料で字幕作成",
    "intro": "[OpenSubs](https://opensubs.app/ja)は、開発元によると動画をアップロードせずにブラウザ、デスクトップ、iPhoneで音声認識モデルWhisperを実行する、無料のオープンソース字幕生成ツールです。今回確認したGitHubの最新リリースは1.0.6（ブラウザ拡張機能、2026年10月27日）で、App Storeの掲載は2026年12月8日に更新されています。本レビューは2027年1月1日に確認した開発元のサイトとリポジトリに基づいています。リポジトリの最終コミットは2026年12月22日です。",
    "metaDescription": "OpenSubsは端末上のWhisperで字幕を作る無料ツール。開発元によると動画はアップロードされません。導入と注意点を解説。",
    "twitterDescription": "OpenSubsは端末上のWhisperで字幕を作る無料ツール。開発元によると動画はアップロードされません。導入と注意点を解説。",
    "audience": "自分の動画をアップロードせずに字幕を付けたい方、アカウントや接続が必要な場面を知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenSubs レビュー",
    "targetKeywords": [
      "opensubs",
      "opensubs 字幕",
      "opensubs ダウンロード",
      "オープンソース 字幕 生成",
      "字幕 自動生成 オフライン whisper",
      "動画 字幕 焼き込み 無料",
      "opensubs デスクトップ"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[OpenSubs](https://opensubs.app/ja)は端末上のWhisperで自分の動画の字幕を無料で作れます。開発元によると動画はアップロードされません。** **SRT、VTT、ASS、TXTはアカウント不要で書き出せます。サイトによると、動画への焼き込みは無料サインインが必要で、透かしは入りません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenSubsを試す理由は？",
        "answer": "映像をサーバーに送らずに字幕が作れるからです。開発元はアップロード先が存在しないと説明し、コードはオープンソースです。クラウド機能を選んだ場合のみ、字幕テキストか切り出した音声区間が端末の外に出ます。",
        "bullets": [
          "無料。コードはAGPL-3.0-or-later。",
          "Webアプリ、ブラウザ拡張機能、デスクトップ、iPhone/iPad。",
          "確認したGitHubの最新リリース：1.0.6（2026年10月27日）。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenSubsをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenSubsとは",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境とモデル",
        "anchor": "requirements"
      },
      {
        "label": "OpenSubsの始め方",
        "anchor": "setup"
      },
      {
        "label": "できること",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "データの流れとライセンス",
        "anchor": "privacy"
      },
      {
        "label": "よくあるミス",
        "anchor": "common-mistakes"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
            "text": "OpenSubsは、動画の音声から字幕を作り、映像に焼き込むこともできる無料のオープンソースツールです。"
          },
          {
            "type": "plain-terms",
            "text": "ページやアプリを開き、動画と音声認識モデルを選び、テキストを編集して、字幕ファイルまたは字幕付き動画を書き出します。"
          }
        ],
        "items": [
          "音声モデル：Whisper。一度ダウンロードします（サイトによるとブラウザ版は40MB〜250MB）。",
          "字幕ファイルはアカウント不要。Webアプリでの焼き込みは無料サインインが必要です。",
          "GitHubのデスクトップ版は署名なしです。Linuxはlibassつきのffmpegが必要です。",
          "確認した最新リリース：1.0.6（拡張機能、2026年10月27日）。デスクトップ版は1.0.3。App Storeの掲載は2026年12月8日更新。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公開情報のみに基づきます。PromptQuorumはOpenSubsを実行していないため、精度と速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenSubsをインストールする前に",
        "content": "**まずサインイン、インストーラー、利用規約を確認してください。**",
        "items": [
          "**焼き込みにはサインインが必要：**Webアプリで字幕を動画に焼き込むには無料サインインと接続が必要です。字幕ファイルは不要です（[サイト](https://opensubs.app/ja)）。",
          "**署名なしのデスクトップ版：**GitHubのインストーラーは署名されておらず、macOSとWindowsで一度確認を求められます。サイトによるとWindowsはMicrosoft Storeにもあります。Linuxはlibassつきのffmpegが必要です（[インストールガイド](https://github.com/open-subs/opensubs/blob/main/docs/install.md)）。",
          "**拡張機能の制限：**NetflixなどDRM保護の動画は取り込めず、無音になります（[インストールガイド](https://github.com/open-subs/opensubs/blob/main/docs/install.md)）。",
          "**規約：**[利用規約](https://opensubs.app/terms)は「法的確認前の初稿」とされ、会社名も国も書かれていません。",
          "**モバイル：**インストールガイドはモバイル版を未公開としていますが、サイトは[App Storeの掲載](https://apps.apple.com/app/id6814209431)にリンクしています（iOS 18.5以降、バージョン1.0、2026年12月8日更新）。"
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "OpenSubsとは",
        "content": [
          "**OpenSubsは、動画内の音声を文字に起こし、字幕の編集と翻訳を行い、映像に焼き込めるツールです。**サイトではVEEDやKapwingのオープンソース代替と説明され、12種類の字幕スタイルが挙げられています。",
          "READMEによると使い方は4通りです。Webアプリ、再生中の動画にライブ字幕を重ねるChrome・Edge・Firefox向け拡張機能、macOS・Windows・Linux向けデスクトップアプリ、ソースからビルドするコマンドラインツール。サイトにはiPhone/iPadアプリとTelegramミニアプリも載っています。開発元は「OpenSubsチーム」としか記載されておらず、コードは[GitHub](https://github.com/open-subs/opensubs)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Webアプリはインストール不要で、デスクトップ版はGitHubのリリースページにあります。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[opensubs.app/ja](https://opensubs.app/ja)"
          },
          {
            "項目": "Webアプリ",
            "入手方法": "ブラウザのタブで動作。WebAssemblyが必要"
          },
          {
            "項目": "ブラウザ拡張機能",
            "入手方法": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "項目": "デスクトップ",
            "入手方法": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "項目": "iPhone/iPad",
            "入手方法": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "ソースからRustでビルド。配布バイナリなし"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[opensubs.app/ja/privacy](https://opensubs.app/ja/privacy)"
          }
        ],
        "note": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh)と[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/opensubs/)にも掲載されています。デスクトップ版のファイル：.dmg（Apple silicon）、.exeと.msi、.deb、.rpm、.AppImage。開発元のバックエンドでのクラウド翻訳はクレジット制で、サイトでは1,000クレジットが5米ドルとされています。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境とモデル",
        "items": [
          "**Webアプリ：**WebAssembly対応ブラウザ。開発元によるとWebGPUがあると文字起こしは約10倍速くなります。",
          "**Web版モデル：**Whisper Tiny（英語のみ、約40MB）、Base（約80MB）、Small（約250MB）。初回に取得してキャッシュします。",
          "**デスクトップ版モデル：**tiny.en（78MB）、base.en（148MB）、large-v3-turbo（1.6GB、99言語）。",
          "**端末内翻訳：**デスクトップ版Chrome 138以降。",
          "**Linux版：**libass対応のffmpegが必要。macOSとWindowsのインストーラーには同梱されています。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "OpenSubsの始め方",
        "numberedItems": [
          "**[opensubs.app](https://opensubs.app/ja)を開きます。**Webアプリはインストール不要です。",
          "**ファイルを選び**（MP4、MOV、WebM、MKV、MP3、WAV、M4A）、音声モデルを指定します。",
          "**字幕を生成します。**初回はモデルがダウンロードされます。",
          "**各行を確認し、**固有名詞や専門用語、タイミングを直します。",
          "**.srt、.vtt、.ass、.txtで書き出すか、**無料サインインして動画に焼き込みます。",
          "**デスクトップ版は**[GitHub Releases](https://github.com/open-subs/opensubs/releases)かMicrosoft Storeから入手し、「Download a model」を押します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "できること",
        "content": [
          "**開発元が説明する機能です。**"
        ],
        "items": [
          "**文字起こし：**WhisperモデルはWebGPUまたはWebAssemblyでブラウザ内実行。Webのモデルは約40MB（英語のみ）、80MB、250MB。デスクトップ版はtiny.en（78MB）、base.en（148MB）、large-v3-turbo（1.6GB、99言語）を選べます。",
          "**編集とスタイル：**各行の編集、12種類のスタイル、動画のトリミング、解像度の設定。",
          "**翻訳：**デスクトップ版Chrome 138以降なら端末上で20言語へ。クラウド翻訳はClaude、OpenAI、OpenAI互換サーバー、または開発元のクレジットを利用します。",
          "**書き出し：**.srt、.vtt、.ass、.txtのファイル、または字幕を焼き込んだMP4（ブラウザがMP4を作れない場合はWebM）。サイトによると透かしはありません。",
          "**制限：**Web、デスクトップ、コマンドラインとも一度に動画1本。長いファイルにはデスクトップ版をサイトが勧めています。",
          "**拡張機能：**再生中の動画に、音声から約1ウィンドウ（10〜30秒）遅れてライブ字幕を表示します。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "items": [
          "**自分の動画に字幕：**ブラウザで生成し、動画サイトや編集ソフト向けにSRTを書き出します。",
          "**再生中の動画に字幕：**拡張機能は音声から約10～30秒遅れで表示し、.srtで保存できます。",
          "**既存ファイルの修正：**.srtや.vttを開いて本文と時間を直し、別形式で保存します。",
          "**自動化：**ソースからビルドするコマンドラインツールを使います。`opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとライセンス",
        "content": [
          "**開発元によると、動画は端末から出ません。通信は音声モデル、更新、選んだクラウド機能に使われます。**[プライバシーページ](https://opensubs.app/ja/privacy)によると、サイトはCookieなしの自社運用の解析でページビューを数え、Webアプリは作業手順の匿名カウントのみを保持し、動画・音声・字幕・ファイル名は含みません。モデルはHugging Face（中国本土ではModelScope）から取得します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "利用規約は法的確認前の初稿とされています。コードはAGPL-3.0-or-laterで、READMEによるとアカウントとクレジット用の事前ビルド済みパッケージ2つはソース非公開で同梱されています。権利を持つ動画のみ処理してください。法的助言ではありません。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるミス",
        "items": [
          "**プレリリースを安定版と取り違える。**2026年11月27日時点でサイトは最新の安定版デスクトップアプリを1.0.3としています。1.0.5と1.0.6は拡張機能のリリースで、1.0.5のデスクトップ版はテストビルドです（[リリース](https://github.com/open-subs/opensubs/releases)）。",
          "**Linuxでlibassなしのffmpegを使う。**焼き込みが失敗し、アプリが不足フィルターを表示します（[インストールガイド](https://github.com/open-subs/opensubs/blob/main/docs/install.md)）。",
          "**DRMやCORSで保護された動画を取り込もうとする。**拡張機能はDRMサービスでは無音になり、CORSヘッダーのない別オリジンのファイルは取り込めません（[インストールガイド](https://github.com/open-subs/opensubs/blob/main/docs/install.md)）。",
          "**どのiOSでも同じ動作を期待する。**ガイドではiOS 26が実時間の約6倍で動作し、17と26の間のバージョンは開発元も未確認です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Buzz Captions](/ja/power-local-llm/buzz-captions-review)",
            "対応環境": "Windows, Mac, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "Whisperをオフライン実行し字幕を書き出すデスクトップアプリ"
          },
          {
            "アプリ": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "対応環境": "Windows, Mac, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "ローカルWhisperエンジンを選べる字幕エディター"
          },
          {
            "アプリ": "[Tero Subtitler](/ja/power-local-llm/tero-subtitler-review)",
            "対応環境": "Windows, Mac, Linux",
            "価格・ライセンス": "無料 / MPL-2.0",
            "主な違い": "字幕エディター。Whisperはパソコン上で実行"
          },
          {
            "アプリ": "[Vibe](/ja/power-local-llm/vibe-transcribe-review)",
            "対応環境": "Windows, Mac, Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "WhisperとParakeetでファイルを文字起こし"
          }
        ],
        "note": "当サイトの各レビューに基づく簡単な説明です。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenSubsは無料ですか。",
            "a": "サイトでは、焼き込み、12種類のスタイル、書き出しを含め字幕生成は無料で、自分のAPIキーも使えるとされています。開発元のバックエンドでのクラウド翻訳はクレジット制です（サイトでは1,000クレジットが5米ドル）。"
          },
          {
            "q": "オフラインで使えますか。",
            "a": "一部のみです。サイトによると、開くときと焼き込みには接続が必要です。ページとモデルを読み込んだ後は、接続が切れても文字起こしと編集は続けられます。"
          },
          {
            "q": "対応言語は？",
            "a": "インストールガイドではlarge-v3-turboモデルが99言語に対応し、サイトの翻訳先は20言語です。サイトには日本語ページ（opensubs.app/ja）があり、拡張機能1.0.6のパネルも日本語など8言語の表示に対応します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "映像を端末内に保ったまま自分の動画に無料で字幕を付けたいなら、OpenSubsは試す価値があります（開発元の説明による）。Webアプリでの焼き込みには無料サインインと接続が必要で、署名なしのGitHubデスクトップ版は起動時の確認操作が必要、規約は初稿です。字幕エディターが主目的なら、Subtitle Editも検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — READMEとライセンス",
          "[インストールガイド](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — 対応環境、モデル、制限",
          "[Releases](https://github.com/open-subs/opensubs/releases) — バージョン1.0.6と1.0.3",
          "[Website](https://opensubs.app/ja) — 機能、プラン、要件",
          "[プライバシーポリシー](https://opensubs.app/ja/privacy) — データの流れ",
          "[利用規約](https://opensubs.app/terms) — 初稿の記載",
          "[App Store](https://apps.apple.com/app/id6814209431) — 掲載情報、バージョン1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールの並列比較。",
          "[Vibe](/ja/power-local-llm/vibe-transcribe-review) — ファイルを文字起こしできる無料のデスクトップアプリ。",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenSubs 评测：不上传视频的免费字幕工具",
    "seoTitle": "OpenSubs 评测：不上传视频的免费字幕工具",
    "intro": "[OpenSubs](https://opensubs.app/zh-Hans) 是一款免费开源的字幕生成工具，据开发者称，它可在浏览器、桌面端或 iPhone 上运行 Whisper 语音模型，且不上传视频。我们读到的 GitHub 最新版本是 1.0.6（浏览器扩展，2026 年 10 月 27 日）；App Store 页面于 2026 年 12 月 8 日更新。本评测依据 2027 年 1 月 1 日阅读的开发者网站和代码仓库。代码仓库最近一次提交是 2026 年 12 月 22 日。",
    "metaDescription": "OpenSubs 用本机 Whisper 免费生成字幕，开发者称视频不会上传。本文介绍安装、下载、限制与替代品。",
    "twitterDescription": "OpenSubs 用本机 Whisper 免费生成字幕，开发者称视频不会上传。本文介绍安装、下载、限制与替代品。",
    "audience": "想给自己的视频加字幕又不想上传，并想知道哪些功能需要账号或联网的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenSubs 评测",
    "targetKeywords": [
      "opensubs",
      "opensubs 字幕",
      "opensubs 下载",
      "开源字幕生成器",
      "离线字幕 whisper",
      "免费 字幕烧录 视频",
      "opensubs 桌面版"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[OpenSubs](https://opensubs.app/zh-Hans) 在你的设备上用 Whisper 免费为视频生成字幕，开发者称视频从不上传。** **SRT、VTT、ASS、TXT 文件无需账户即可导出；据网站介绍，烧录进视频需免费登录，且不加水印。**",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 OpenSubs？",
        "answer": "因为不把素材发给服务器也能得到字幕：开发者称产品中没有上传接口，代码开源。只有当你选择云端选项时，字幕文本或裁剪出的音频片段才会离开设备。",
        "bullets": [
          "免费；代码采用 AGPL-3.0-or-later。",
          "网页版、浏览器扩展、桌面端、iPhone 和 iPad。",
          "读到的 GitHub 最新版本：1.0.6（2026 年 10 月 27 日）。"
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
        "label": "安装 OpenSubs 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenSubs 是什么？",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "硬件与模型要求",
        "anchor": "requirements"
      },
      {
        "label": "OpenSubs 上手步骤",
        "anchor": "setup"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "数据去向与许可",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "同类工具与替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenSubs 是一款免费开源工具，可从视频语音生成字幕并烧录进画面。"
          },
          {
            "type": "plain-terms",
            "text": "打开网页或应用，选择视频和语音模型，编辑文字，再导出字幕文件或带字幕的视频。"
          }
        ],
        "items": [
          "语音模型：Whisper，下载一次（据网站，浏览器版为 40 MB 至 250 MB）。",
          "字幕文件无需账号；网页版烧录需要免费登录。",
          "GitHub 上的桌面安装包未签名；Linux 需要带 libass 的 ffmpeg。",
          "读到的最新版本：1.0.6（扩展，2026 年 10 月 27 日）；桌面安装包 1.0.3；App Store 页面于 2026 年 12 月 8 日更新。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据公开资料。PromptQuorum 没有运行过 OpenSubs，因此未评估准确度和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OpenSubs 之前",
        "content": "**请先确认登录、安装包和条款。**",
        "items": [
          "**烧录需要登录：**网页版把字幕烧录进视频需要免费登录和联网；字幕文件不需要（[网站](https://opensubs.app/zh-Hans)）。",
          "**桌面版未签名：**GitHub 安装包未签名，macOS 和 Windows 会要求确认一次；网站称 Windows 版也在 Microsoft Store。Linux 需要带 libass 的 ffmpeg（[安装指南](https://github.com/open-subs/opensubs/blob/main/docs/install.md)）。",
          "**扩展的限制：**无法采集 Netflix 等受 DRM 保护的视频，结果是静音（[安装指南](https://github.com/open-subs/opensubs/blob/main/docs/install.md)）。",
          "**条款：**[服务条款](https://opensubs.app/terms)自称是“尚待法律审阅的初稿”，未写明公司或国家。",
          "**移动端：**安装指南称移动版未发布，但网站链接了 [App Store 页面](https://apps.apple.com/app/id6814209431)（iOS 18.5 或更高，版本 1.0，2026 年 12 月 8 日更新）。"
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "OpenSubs 是什么？",
        "content": [
          "**OpenSubs 把视频中的语音转写成文字，可编辑并翻译字幕，还能把字幕烧录进画面。**网站称其为 VEED 和 Kapwing 的开源替代品，列出 12 种字幕样式。",
          "据 README，有四种用法：网页版；为 Chrome、Edge 和 Firefox 提供、在播放视频上叠加实时字幕的浏览器扩展；适用于 macOS、Windows 和 Linux 的桌面应用；以及需从源码构建的命令行工具。网站还列出 iPhone 和 iPad 应用及 Telegram 小程序。开发者只署名为 OpenSubs 团队；代码在 [GitHub](https://github.com/open-subs/opensubs)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**网页版无需安装；桌面版在 GitHub 的发布页。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[opensubs.app/zh-Hans](https://opensubs.app/zh-Hans)"
          },
          {
            "项目": "网页版",
            "获取方式": "在浏览器标签页中运行；需要 WebAssembly"
          },
          {
            "项目": "浏览器扩展",
            "获取方式": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "项目": "桌面版",
            "获取方式": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "项目": "iPhone 和 iPad",
            "获取方式": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "项目": "命令行",
            "获取方式": "用 Rust 从源码构建；无现成程序"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[opensubs.app/zh-Hans/privacy](https://opensubs.app/zh-Hans/privacy)"
          }
        ],
        "note": "也可在 [Edge 加载项](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh)和 [Firefox 附加组件](https://addons.mozilla.org/en-US/firefox/addon/opensubs/)商店获取。桌面文件：.dmg（Apple 芯片）、.exe 和 .msi、.deb、.rpm、.AppImage。开发者后端的云端翻译按积分计费；网站称 5 美元可得 1,000 积分。"
      },
      "requirements": {
        "id": "requirements",
        "title": "硬件与模型要求",
        "items": [
          "**网页版：**支持 WebAssembly 的浏览器；开发者称有 WebGPU 时转写大约快十倍。",
          "**网页模型：**Whisper Tiny（仅英语，约 40 MB）、Base（约 80 MB）或 Small（约 250 MB），首次下载后缓存。",
          "**桌面模型：**tiny.en（78 MB）、base.en（148 MB）或 large-v3-turbo（1.6 GB，99 种语言）。",
          "**设备端翻译：**桌面版 Chrome 138 或更高版本。",
          "**Linux 桌面版：**需要带 libass 的 ffmpeg；macOS 和 Windows 安装包已自带。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "OpenSubs 上手步骤",
        "numberedItems": [
          "**打开** [opensubs.app](https://opensubs.app/zh-Hans)，网页版无需安装。",
          "**选择文件**（MP4、MOV、WebM、MKV、MP3、WAV 或 M4A）和语音模型。",
          "**生成字幕**，首次会下载模型。",
          "**逐行检查**，修正人名、术语和时间轴。",
          "**导出** .srt、.vtt、.ass 或 .txt，或免费登录后烧录进视频。",
          "**桌面版**从 [GitHub Releases](https://github.com/open-subs/opensubs/releases) 或 Microsoft Store 下载，然后点击“Download a model”。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下功能来自开发者的描述。**"
        ],
        "items": [
          "**转写。**Whisper 模型通过 WebGPU 或 WebAssembly 在浏览器中运行；网页模型约 40 MB（仅英语）、80 MB 和 250 MB。桌面版提供 tiny.en（78 MB）、base.en（148 MB）和 large-v3-turbo（1.6 GB，99 种语言）。",
          "**编辑与样式。**逐行编辑，从 12 种字幕样式中选择，裁剪视频并设置分辨率。",
          "**翻译。**使用桌面版 Chrome 138 或更高版本，可在设备上翻译为 20 种语言；云端翻译可用 Claude、OpenAI、兼容 OpenAI 的服务器或开发者的积分。",
          "**导出。**.srt、.vtt、.ass 和 .txt 文件，或烧录字幕的 MP4（浏览器无法生成 MP4 时为 WebM），据网站无水印。",
          "**限制。**网页、桌面和命令行一次只处理一个视频；长文件网站建议用桌面版。",
          "**扩展。**在播放的视频上显示实时字幕，比声音滞后约一个窗口（10 至 30 秒）。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**给自己的视频加字幕：**在浏览器中生成并导出 SRT，用于视频平台或剪辑软件。",
          "**给正在播放的视频加字幕：**扩展比声音滞后约 10 到 30 秒显示，并可保存为 .srt。",
          "**修改已有字幕：**打开 .srt 或 .vtt，编辑文字和时间后另存为其他格式。",
          "**脚本化：**使用从源码编译的命令行工具：`opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据去向与许可",
        "content": [
          "**据开发者称，视频留在你的设备上；网络用于下载语音模型、更新和你选择的云端选项。**[隐私页面](https://opensubs.app/zh-Hans/privacy)补充说，网站用自建、无 Cookie 的统计服务统计页面浏览，网页版只保留匿名的步骤计数，不含视频、音频、字幕或文件名。模型从 Hugging Face 下载，中国大陆用 ModelScope。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "服务条款自称是尚待法律审阅的初稿。代码采用 AGPL-3.0-or-later；据 README，账号与积分相关的两个预编译包未公开源码。请只处理你有权使用的视频；以上不构成法律意见。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**把预发布版当作稳定版。**网站称截至 2026 年 11 月 27 日，最新稳定桌面版是 1.0.3；1.0.5 和 1.0.6 是扩展版本，1.0.5 桌面版只是测试构建（[版本列表](https://github.com/open-subs/opensubs/releases)）。",
          "**在 Linux 上用不带 libass 的 ffmpeg。**烧录会失败，应用会指出缺少的滤镜（[安装指南](https://github.com/open-subs/opensubs/blob/main/docs/install.md)）。",
          "**抓取 DRM 或受 CORS 限制的视频。**扩展在 DRM 服务上只能录到静音，也无法抓取没有 CORS 头的跨域文件（[安装指南](https://github.com/open-subs/opensubs/blob/main/docs/install.md)）。",
          "**以为所有 iOS 版本表现一致。**安装指南称 iOS 26 约以 6 倍实时速度运行，17 到 26 之间的版本开发者也未验证。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类工具与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Buzz Captions](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "离线运行 Whisper 并导出字幕的桌面应用"
          },
          {
            "应用": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "可选本地 Whisper 引擎的字幕编辑器"
          },
          {
            "应用": "[Tero Subtitler](/zh/power-local-llm/tero-subtitler-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费 / MPL-2.0",
            "主要区别": "字幕编辑器；Whisper 在电脑上运行"
          },
          {
            "应用": "[Vibe](/zh/power-local-llm/vibe-transcribe-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "用 Whisper 和 Parakeet 转写文件"
          }
        ],
        "note": "以上为本站各评测的简要描述。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenSubs 免费吗？",
            "a": "网站称字幕生成器免费，包括烧录、全部 12 种样式和导出，也可使用自己的 API 密钥。开发者后端的云端翻译按积分计费（据网站，5 美元 1,000 积分）。"
          },
          {
            "q": "OpenSubs 可以离线使用吗？",
            "a": "部分可以。据网站，打开和烧录都需要联网；页面和模型加载后，即使断网，转写和编辑仍可继续。"
          },
          {
            "q": "支持哪些语言？",
            "a": "据安装指南，large-v3-turbo 模型覆盖 99 种语言，网站列出 20 种翻译目标语言。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想免费给自己的视频加字幕，并让素材留在设备上（开发者如此描述），OpenSubs 值得一试。网页版烧录需要免费登录和联网，未签名的 GitHub 桌面版首次打开需手动确认，条款目前是初稿。如果主要需要字幕编辑器，也可以看看 Subtitle Edit。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — README 与许可证",
          "[安装指南](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — 平台、模型与限制",
          "[Releases](https://github.com/open-subs/opensubs/releases) — 版本 1.0.6 与 1.0.3",
          "[Website](https://opensubs.app/zh-Hans) — 功能、方案与要求",
          "[隐私政策](https://opensubs.app/zh-Hans/privacy) — 数据流向",
          "[服务条款](https://opensubs.app/terms) — 初稿说明",
          "[App Store](https://apps.apple.com/app/id6814209431) — 页面，版本 1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[Vibe](/zh/power-local-llm/vibe-transcribe-review) — 免费的桌面文件转写应用。",
          "[本地 AI 软件目录](/zh/directory)"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة OpenSubs: ترجمات مجانية دون رفع الفيديو",
    "seoTitle": "مراجعة OpenSubs: ترجمات مجانية دون رفع الفيديو",
    "intro": "[OpenSubs](https://opensubs.app) مولّد ترجمات نصية مجاني ومفتوح المصدر يشغّل، بحسب الشركة المطوّرة، نموذج الكلام Whisper في المتصفح أو على سطح المكتب أو على الآيفون دون رفع الفيديو. أحدث إصدار قرأناه على GitHub هو 1.0.6 (إضافة المتصفح، 27 أكتوبر 2026)، وجرى تحديث صفحة App Store في 8 ديسمبر 2026. تعتمد هذه المراجعة على موقع المطوّر ومستودعه كما قُرئا في 1 يناير 2027. وآخر إيداع في المستودع بتاريخ 22 ديسمبر 2026.",
    "metaDescription": "ينشئ OpenSubs ترجمات نصية مجاناً بنموذج Whisper على جهازك، وبحسب المطوّر لا يُرفع الفيديو أبداً. خطوات الاستخدام والتنزيل والقيود والبدائل.",
    "twitterDescription": "ينشئ OpenSubs ترجمات نصية مجاناً بنموذج Whisper على جهازك، وبحسب المطوّر لا يُرفع الفيديو أبداً. خطوات الاستخدام والتنزيل والقيود والبدائل.",
    "audience": "من يريد إضافة ترجمات نصية لفيديوهاته دون رفعها، ويريد معرفة ما يتطلب حساباً أو اتصالاً.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة OpenSubs",
    "targetKeywords": [
      "opensubs",
      "opensubs ترجمات",
      "تحميل opensubs",
      "مولد ترجمات مفتوح المصدر",
      "ترجمة فيديو دون اتصال whisper",
      "دمج الترجمة في الفيديو مجانا",
      "opensubs سطح المكتب"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ينشئ [OpenSubs](https://opensubs.app) ترجمات نصية لفيديوك مجاناً بنموذج Whisper على جهازك، وبحسب المطوّر لا يُرفع الفيديو أبداً.** **تُصدَّر ملفات SRT وVTT وASS وTXT دون حساب؛ أما دمجها في الفيديو فيتطلب تسجيل دخول مجانياً ولا يضيف علامة مائية، بحسب الموقع.**",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب OpenSubs؟",
        "answer": "لأنك تحصل على الترجمة دون إرسال مقاطعك إلى خادم: يقول المطوّر إنه لا توجد نقطة رفع أصلاً، والكود مفتوح المصدر. لا يغادر الجهاز إلا نص الترجمة أو مقطع صوتي مقصوص إذا اخترت خياراً سحابياً.",
        "bullets": [
          "مجاني؛ الشيفرة بترخيص AGPL-3.0-or-later.",
          "تطبيق ويب وإضافة متصفح وتطبيق سطح مكتب وآيفون وآيباد.",
          "أحدث إصدار قرأناه على GitHub: 1.0.6 في 27 أكتوبر 2026."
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
        "label": "قبل تثبيت OpenSubs",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OpenSubs؟",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "متطلبات العتاد والنماذج",
        "anchor": "requirements"
      },
      {
        "label": "طريقة استخدام OpenSubs",
        "anchor": "setup"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
      },
      {
        "label": "تدفق البيانات والتراخيص",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "OpenSubs أداة مجانية مفتوحة المصدر تنشئ ترجمات نصية من كلام الفيديو ويمكنها دمجها في الصورة."
          },
          {
            "type": "plain-terms",
            "text": "تفتح الصفحة أو التطبيق، وتختار فيديو ونموذج كلام، وتعدّل النص، ثم تصدّر ملفات ترجمة أو فيديو مدموجاً بها."
          }
        ],
        "items": [
          "نموذج الكلام: Whisper، يُنزَّل مرة واحدة (من 40 إلى 250 MB في المتصفح بحسب الموقع).",
          "ملفات الترجمة لا تتطلب حساباً؛ والدمج في تطبيق الويب يتطلب تسجيل دخول مجاناً.",
          "مثبّتات سطح المكتب على GitHub غير موقّعة؛ ويحتاج Linux إلى ffmpeg مع libass.",
          "أحدث إصدار قرأناه: 1.0.6 (الإضافة) في 27 أكتوبر 2026؛ مثبّتات سطح المكتب 1.0.3؛ صفحة App Store حُدّثت في 8 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "مبني على مواد منشورة فقط. لم تشغّل PromptQuorum تطبيق OpenSubs، لذا لا تقييم لـدقته وسرعته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OpenSubs",
        "content": "**تحقق أولاً من تسجيل الدخول والمثبّتات والشروط.**",
        "items": [
          "**الدمج يتطلب تسجيل دخول:** في تطبيق الويب يتطلب دمج الترجمة في الفيديو تسجيل دخول مجانياً واتصالاً؛ أما ملفات الترجمة فلا ([الموقع](https://opensubs.app)).",
          "**نسخ سطح المكتب غير موقّعة:** مثبّتات GitHub غير موقّعة، لذا يطلب macOS وWindows تأكيداً مرة واحدة؛ ويقول الموقع إن نسخة Windows متاحة أيضاً في Microsoft Store. يحتاج Linux إلى ffmpeg مع libass ([دليل التثبيت](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**حد الإضافة:** لا تلتقط الفيديو المحمي بـ DRM مثل Netflix، فتكون النتيجة صمتاً ([دليل التثبيت](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**الشروط:** تصف [صفحة الشروط](https://opensubs.app/terms) نفسها بأنها مسودة أولى بانتظار المراجعة القانونية، ولا تذكر شركة ولا بلداً.",
          "**الجوّال:** يقول دليل التثبيت إن نسخة الجوّال لم تصدر، بينما يربط الموقع بـ[صفحة App Store](https://apps.apple.com/app/id6814209431) (iOS 18.5 أو أحدث، الإصدار 1.0، حُدّثت في 8 ديسمبر 2026)."
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "ما هو OpenSubs؟",
        "content": [
          "**يفرّغ OpenSubs الكلام في الفيديو نصاً، ويتيح تعديل الترجمات وترجمتها ودمجها في الصورة.** يصفه الموقع بأنه بديل مفتوح المصدر لـ VEED وKapwing، ويذكر 12 نمطاً للترجمة.",
          "بحسب ملف README هناك أربع طرق للاستخدام: تطبيق الويب، وإضافة لمتصفحات Chrome وEdge وFirefox تضيف ترجمات مباشرة فوق فيديو قيد التشغيل، وتطبيق سطح مكتب لأنظمة macOS وWindows وLinux، وأداة سطر أوامر تُبنى من المصدر. ويذكر الموقع أيضاً تطبيقاً للآيفون والآيباد وتطبيقاً مصغّراً على Telegram. لا يُذكر المطوّر إلا باسم فريق OpenSubs؛ والشيفرة على [GitHub](https://github.com/open-subs/opensubs)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**لا يحتاج تطبيق الويب إلى تثبيت؛ ونسخ سطح المكتب على صفحة الإصدارات في GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[opensubs.app](https://opensubs.app)"
          },
          {
            "الخيار": "تطبيق الويب",
            "طريقة الحصول": "يعمل في تبويب المتصفح؛ يتطلب WebAssembly"
          },
          {
            "الخيار": "إضافة المتصفح",
            "طريقة الحصول": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "الخيار": "سطح المكتب",
            "طريقة الحصول": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "الخيار": "آيفون وآيباد",
            "طريقة الحصول": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول": "يُبنى من المصدر بـ Rust؛ لا ملف جاهز"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[opensubs.app/privacy](https://opensubs.app/privacy)"
          }
        ],
        "note": "متاحة أيضاً في متجري [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh) و[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/opensubs/). ملفات سطح المكتب: .dmg (Apple silicon) و.exe و.msi و.deb و.rpm و.AppImage. الترجمة السحابية على خادم المطوّر تُحتسب بالرصيد؛ يذكر الموقع 5 دولارات مقابل 1,000 رصيد."
      },
      "requirements": {
        "id": "requirements",
        "title": "متطلبات العتاد والنماذج",
        "items": [
          "**تطبيق الويب:** متصفح يدعم WebAssembly؛ ويقول المطوّر إن WebGPU يسرّع التفريغ نحو عشرة أضعاف.",
          "**نماذج الويب:** Whisper Tiny (الإنجليزية فقط، نحو 40 ميغابايت) أو Base (نحو 80) أو Small (نحو 250)، تُنزَّل مرة وتُحفظ.",
          "**نماذج سطح المكتب:** tiny.en (78 ميغابايت) أو base.en (148) أو large-v3-turbo (1.6 غيغابايت، 99 لغة).",
          "**الترجمة على الجهاز:** Chrome 138 أو أحدث على الحاسوب.",
          "**سطح المكتب على Linux:** ffmpeg مبني مع libass؛ ومثبّتا macOS وWindows يتضمنانه."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "طريقة استخدام OpenSubs",
        "numberedItems": [
          "**افتح** [opensubs.app](https://opensubs.app)؛ تطبيق الويب لا يحتاج إلى تثبيت.",
          "**اختر ملفاً** (MP4 أو MOV أو WebM أو MKV أو MP3 أو WAV أو M4A) ونموذج الكلام.",
          "**أنشئ** الترجمة؛ يُنزَّل النموذج في المرة الأولى.",
          "**راجع** كل سطر وصحّح الأسماء والمصطلحات والتوقيت.",
          "**صدّر** ملف .srt أو .vtt أو .ass أو .txt، أو سجّل الدخول مجاناً لدمجها في الفيديو.",
          "**لتطبيق سطح المكتب** نزّله من [GitHub Releases](https://github.com/open-subs/opensubs/releases) أو Microsoft Store ثم اضغط «Download a model»."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**الميزات كما يصفها المطوّر.**"
        ],
        "items": [
          "**التفريغ.** تعمل نماذج Whisper في المتصفح عبر WebGPU أو WebAssembly؛ وحجم نماذج الويب نحو 40 MB (إنجليزية فقط) و80 MB و250 MB. ويقدّم تطبيق سطح المكتب tiny.en (78 MB) وbase.en (148 MB) وlarge-v3-turbo (1.6 GB، 99 لغة).",
          "**التحرير والأنماط.** عدّل كل سطر، واختر واحداً من 12 نمطاً، واقتطع الفيديو وحدّد الدقة.",
          "**الترجمة.** على الجهاز إلى 20 لغة مع Chrome لسطح المكتب 138 أو أحدث، أو سحابياً عبر Claude وOpenAI وخادم متوافق مع OpenAI أو رصيد المطوّر.",
          "**التصدير.** ملفات .srt و.vtt و.ass و.txt، أو MP4 مدموج فيه الترجمة (أو WebM حيث لا ينتج المتصفح MP4) دون علامة مائية بحسب الموقع.",
          "**الحدود.** فيديو واحد في كل مرة على الويب وسطح المكتب وسطر الأوامر؛ وللملفات الطويلة يوجّه الموقع إلى تطبيق سطح المكتب.",
          "**الإضافة.** ترجمات مباشرة فوق فيديو قيد التشغيل، متأخرة عن الصوت بنحو نافذة واحدة (10 إلى 30 ثانية)."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**ترجمة مقطعك الخاص** في المتصفح وتصدير SRT لمنصة الفيديو أو برنامج المونتاج.",
          "**ترجمة فيديو أثناء تشغيله:** تعرض الإضافة السطور متأخرة نحو 10 إلى 30 ثانية عن الصوت وتحفظها بصيغة .srt.",
          "**تصحيح ملف موجود:** افتح ملف .srt أو .vtt وعدّل النص والتوقيت واحفظه بصيغة أخرى.",
          "**الأتمتة** بأداة سطر الأوامر المبنية من المصدر: `opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والتراخيص",
        "content": [
          "**بحسب المطوّر يبقى الفيديو على جهازك؛ وتُستخدم الشبكة لنموذج الكلام والتحديثات وأي خيار سحابي تختاره.** تضيف [صفحة الخصوصية](https://opensubs.app/privacy) أن الموقع يحصي مرات المشاهدة بتحليلات مستضافة ذاتياً دون ملفات تعريف ارتباط، وأن تطبيق الويب يحتفظ بأعداد مجهولة لخطوات المهام، ولا يشمل ذلك الفيديو ولا الصوت ولا الترجمات ولا أسماء الملفات. تُنزَّل النماذج من Hugging Face أو من ModelScope في البر الرئيسي للصين."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تصف صفحة الشروط نفسها بأنها مسودة أولى بانتظار المراجعة القانونية. الشيفرة بترخيص AGPL-3.0-or-later؛ وبحسب README تُشحن حزمتان مبنيتان مسبقاً للحسابات والرصيد دون نشر شيفرتهما. عالج فقط الفيديوهات التي تملك حق استخدامها؛ وهذا ليس استشارة قانونية."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الخلط بين إصدار تجريبي والإصدار المستقر.** يذكر الموقع أن أحدث تطبيق مستقر لسطح المكتب حتى 27 نوفمبر 2026 هو 1.0.3؛ وأن 1.0.5 و1.0.6 إصدارات للإضافة، وأن نسخ سطح المكتب 1.0.5 تجريبية ([الإصدارات](https://github.com/open-subs/opensubs/releases)).",
          "**استخدام ffmpeg دون libass على Linux.** يفشل الدمج ويسمّي التطبيق المرشّح الناقص ([دليل التثبيت](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**التقاط فيديو محمي بـ DRM أو مقيّد بـ CORS.** لا تلتقط الإضافة من خدمات DRM سوى الصمت، ولا تلتقط ملفاً من مصدر آخر دون ترويسات CORS ([دليل التثبيت](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**توقّع السلوك نفسه في كل إصدارات iOS.** يذكر الدليل أن iOS 26 يعمل بنحو 6 أضعاف الزمن الحقيقي، وأن الإصدارات بين 17 و26 لم يختبرها المطوّر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Buzz Captions](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تطبيق مكتبي بنموذج Whisper دون اتصال يصدّر الترجمات"
          },
          {
            "التطبيق": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "محرر ترجمات بمحركات Whisper محلية اختيارية"
          },
          {
            "التطبيق": "[Tero Subtitler](/ar/power-local-llm/tero-subtitler-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MPL-2.0",
            "الفرق الأساسي": "محرر ترجمات؛ يعمل Whisper على الحاسوب"
          },
          {
            "التطبيق": "[Vibe](/ar/power-local-llm/vibe-transcribe-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تفريغ الملفات بنماذج Whisper وParakeet"
          }
        ],
        "note": "أوصاف مختصرة من مراجعاتنا."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenSubs مجاني؟",
            "a": "يقول الموقع إن مولّد الترجمات مجاني، ويشمل الدمج والأنماط الـ12 والتصدير، ويمكنك استخدام مفاتيح API الخاصة بك. أما الترجمة السحابية على خادم المطوّر فتُحتسب بالرصيد (5 دولارات مقابل 1,000 رصيد بحسب الموقع)."
          },
          {
            "q": "هل يعمل OpenSubs دون اتصال؟",
            "a": "جزئياً. بحسب الموقع يحتاج فتحه والدمج إلى اتصال؛ ويستمر التفريغ والتحرير إذا انقطع الاتصال بعد تحميل الصفحة والنموذج."
          },
          {
            "q": "ما اللغات المدعومة؟",
            "a": "يقول دليل التثبيت إن نموذج large-v3-turbo يغطي 99 لغة، ويذكر الموقع 20 لغة هدف للترجمة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق OpenSubs التجربة إن أردت ترجمات مجانية لفيديوهاتك مع بقاء المقاطع على جهازك، كما يصف المطوّر. احسب حساب تسجيل دخول مجاني واتصال عند الدمج في تطبيق الويب، وأكّد تنبيه النظام لنسخ سطح المكتب غير الموقّعة على GitHub، ولاحظ أن الشروط مسودة. وإن كنت تحتاج أساساً إلى محرر ترجمات فانظر أيضاً إلى Subtitle Edit."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — README والترخيص",
          "[دليل التثبيت](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — المنصات والنماذج والحدود",
          "[Releases](https://github.com/open-subs/opensubs/releases) — الإصداران 1.0.6 و1.0.3",
          "[Website](https://opensubs.app) — الميزات والخطط والمتطلبات",
          "[سياسة الخصوصية](https://opensubs.app/privacy) — تدفق البيانات",
          "[الشروط](https://opensubs.app/terms) — وصف المسودة",
          "[App Store](https://apps.apple.com/app/id6814209431) — الصفحة، الإصدار 1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[Vibe](/ar/power-local-llm/vibe-transcribe-review) — تفريغ مكتبي مجاني للملفات.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "OpenSubs 리뷰: 영상 업로드 없는 무료 자막",
    "seoTitle": "OpenSubs 리뷰: 영상 업로드 없는 무료 자막",
    "intro": "[OpenSubs](https://opensubs.app/ko)는 개발사에 따르면 영상을 업로드하지 않고 브라우저, 데스크톱, iPhone에서 음성 모델 Whisper를 실행하는 무료 오픈소스 자막 생성 도구입니다. 확인한 GitHub 최신 릴리스는 1.0.6(브라우저 확장 프로그램, 2026년 10월 27일)이며, App Store 정보는 2026년 12월 8일에 업데이트되었습니다. 이 리뷰는 2027년 1월 1일에 확인한 개발사 사이트와 저장소에 근거합니다. 저장소의 마지막 커밋은 2026년 12월 22일입니다.",
    "metaDescription": "OpenSubs는 기기에서 Whisper로 무료 자막을 만듭니다. 개발사에 따르면 영상은 업로드되지 않습니다. 설치, 제한, 대안을 정리했습니다.",
    "twitterDescription": "OpenSubs는 기기에서 Whisper로 무료 자막을 만듭니다. 개발사에 따르면 영상은 업로드되지 않습니다. 설치, 제한, 대안을 정리했습니다.",
    "audience": "자신의 영상을 업로드하지 않고 자막을 넣고 싶고, 계정이나 연결이 필요한 부분을 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OpenSubs 리뷰",
    "targetKeywords": [
      "opensubs",
      "opensubs 자막",
      "opensubs 다운로드",
      "오픈소스 자막 생성기",
      "오프라인 자막 whisper",
      "영상 자막 입히기 무료",
      "opensubs 데스크톱"
    ],
    "current_models_mentioned": [
      "Whisper"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[OpenSubs](https://opensubs.app/ko)는 내 기기의 Whisper로 영상 자막을 무료로 만들어 주며, 개발사에 따르면 영상은 업로드되지 않습니다.** **SRT, VTT, ASS, TXT 파일은 계정 없이 내보낼 수 있고, 사이트에 따르면 영상에 입히려면 무료 로그인이 필요하며 워터마크는 없습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenSubs를 써 볼 이유는?",
        "answer": "영상을 서버로 보내지 않고 자막을 얻을 수 있기 때문입니다. 개발사는 업로드 경로 자체가 없다고 밝히며 코드는 오픈소스입니다. 클라우드 옵션을 선택할 때만 자막 텍스트나 잘라낸 오디오 구간이 기기를 벗어납니다.",
        "bullets": [
          "무료이며 코드는 AGPL-3.0-or-later입니다.",
          "웹 앱, 브라우저 확장 프로그램, 데스크톱, iPhone·iPad.",
          "확인한 GitHub 최신 릴리스: 1.0.6(2026년 10월 27일)."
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
        "label": "OpenSubs 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "OpenSubs란?",
        "anchor": "what-is-opensubs"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "하드웨어와 모델 요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "OpenSubs 사용 방법",
        "anchor": "setup"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "활용 예시",
        "anchor": "usage"
      },
      {
        "label": "데이터 흐름과 라이선스",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "경쟁 도구와 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OpenSubs는 영상 속 음성으로 자막을 만들고 화면에 입힐 수 있는 무료 오픈소스 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "페이지나 앱을 열고 영상과 음성 모델을 고른 뒤 텍스트를 편집하고, 자막 파일이나 자막이 들어간 영상을 내보냅니다."
          }
        ],
        "items": [
          "음성 모델: Whisper. 한 번 내려받습니다(사이트에 따르면 브라우저에서 40MB~250MB).",
          "자막 파일은 계정이 필요 없고, 웹 앱에서 입히려면 무료 로그인이 필요합니다.",
          "GitHub 데스크톱 설치 파일은 서명되지 않았으며 Linux는 libass가 포함된 ffmpeg가 필요합니다.",
          "확인한 최신 릴리스: 1.0.6(확장 프로그램, 2026년 10월 27일), 데스크톱 1.0.3, App Store 정보는 2026년 12월 8일 업데이트."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공개 자료만을 바탕으로 합니다. PromptQuorum은 OpenSubs을(를) 실행하지 않았으므로 정확도와 속도은(는) 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OpenSubs 설치 전에 확인할 것",
        "content": "**먼저 로그인, 설치 파일, 약관을 확인하세요.**",
        "items": [
          "**입히기에는 로그인이 필요:** 웹 앱에서 자막을 영상에 입히려면 무료 로그인과 연결이 필요하며, 자막 파일은 필요 없습니다([사이트](https://opensubs.app/ko)).",
          "**서명되지 않은 데스크톱 빌드:** GitHub 설치 파일은 서명되지 않아 macOS와 Windows에서 한 번 확인이 필요합니다. 사이트에 따르면 Windows는 Microsoft Store에도 있습니다. Linux는 libass가 포함된 ffmpeg가 필요합니다([설치 가이드](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**확장 프로그램의 한계:** Netflix 같은 DRM 보호 영상은 캡처하지 못하고 무음이 됩니다([설치 가이드](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**약관:** [이용약관](https://opensubs.app/terms)은 법률 검토 전 초안이라고 밝히며 회사나 국가를 적지 않았습니다.",
          "**모바일:** 설치 가이드는 모바일을 미출시로 적었지만, 사이트는 [App Store 정보](https://apps.apple.com/app/id6814209431)를 연결합니다(iOS 18.5 이상, 버전 1.0, 2026년 12월 8일 업데이트)."
        ]
      },
      "overview": {
        "id": "what-is-opensubs",
        "title": "OpenSubs란?",
        "content": [
          "**OpenSubs는 영상 속 음성을 글로 옮기고, 자막을 편집·번역하며, 화면에 입힐 수 있는 도구입니다.** 사이트는 VEED와 Kapwing의 오픈소스 대안이라고 설명하며 12가지 자막 스타일을 소개합니다.",
          "README에 따르면 사용 방법은 네 가지입니다. 웹 앱, 재생 중인 영상에 실시간 자막을 얹는 Chrome·Edge·Firefox 확장 프로그램, macOS·Windows·Linux 데스크톱 앱, 소스에서 빌드하는 명령줄 도구입니다. 사이트에는 iPhone·iPad 앱과 Telegram 미니 앱도 나옵니다. 개발사는 OpenSubs 팀으로만 표기되며 코드는 [GitHub](https://github.com/open-subs/opensubs)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**웹 앱은 설치가 필요 없고, 데스크톱 빌드는 GitHub 릴리스 페이지에 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[opensubs.app/ko](https://opensubs.app/ko)"
          },
          {
            "항목": "웹 앱",
            "받는 방법": "브라우저 탭에서 실행, WebAssembly 필요"
          },
          {
            "항목": "브라우저 확장 프로그램",
            "받는 방법": "[Chrome](https://chromewebstore.google.com/detail/live-subtitles-in-your-br/ebiggkbolhfmhhiclmhkjkjofnflbepd)"
          },
          {
            "항목": "데스크톱",
            "받는 방법": "[GitHub](https://github.com/open-subs/opensubs/releases)"
          },
          {
            "항목": "iPhone·iPad",
            "받는 방법": "[App Store](https://apps.apple.com/app/id6814209431)"
          },
          {
            "항목": "명령줄",
            "받는 방법": "Rust로 소스에서 빌드, 배포 바이너리 없음"
          },
          {
            "항목": "개인정보 처리",
            "받는 방법": "[opensubs.app/ko/privacy](https://opensubs.app/ko/privacy)"
          }
        ],
        "note": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/live-subtitles-in-your-br/ocegdknngeahbblajpajaekoekghgdnh)와 [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/opensubs/) 스토어에도 있습니다. 데스크톱 파일: .dmg(Apple silicon), .exe와 .msi, .deb, .rpm, .AppImage. 개발사 백엔드의 클라우드 번역은 크레딧제이며 사이트는 1,000크레딧에 5달러라고 안내합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "하드웨어와 모델 요구 사항",
        "items": [
          "**웹 앱:** WebAssembly를 지원하는 브라우저. 개발사에 따르면 WebGPU가 있으면 받아쓰기가 약 10배 빠릅니다.",
          "**웹 모델:** Whisper Tiny(영어 전용, 약 40MB), Base(약 80MB), Small(약 250MB). 한 번 내려받아 캐시에 저장합니다.",
          "**데스크톱 모델:** tiny.en(78MB), base.en(148MB), large-v3-turbo(1.6GB, 99개 언어).",
          "**기기 내 번역:** 데스크톱 Chrome 138 이상.",
          "**Linux 데스크톱:** libass가 포함된 ffmpeg가 필요하며, macOS와 Windows 설치 파일에는 포함돼 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "OpenSubs 사용 방법",
        "numberedItems": [
          "**[opensubs.app](https://opensubs.app/ko)을 엽니다.** 웹 앱은 설치가 필요 없습니다.",
          "**파일을 선택하고**(MP4, MOV, WebM, MKV, MP3, WAV, M4A) 음성 모델을 고릅니다.",
          "**자막을 생성합니다.** 처음에는 모델을 내려받습니다.",
          "**줄마다 확인해** 이름, 전문 용어, 타이밍을 고칩니다.",
          "**.srt, .vtt, .ass, .txt로 내보내거나** 무료 로그인 후 영상에 입힙니다.",
          "**데스크톱 앱은** [GitHub Releases](https://github.com/open-subs/opensubs/releases)나 Microsoft Store에서 받은 뒤 ‘Download a model’을 누릅니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**개발사가 설명하는 기능입니다.**"
        ],
        "items": [
          "**전사:** Whisper 모델이 WebGPU 또는 WebAssembly로 브라우저에서 실행됩니다. 웹 모델은 약 40MB(영어 전용), 80MB, 250MB입니다. 데스크톱 앱은 tiny.en(78MB), base.en(148MB), large-v3-turbo(1.6GB, 99개 언어)를 제공합니다.",
          "**편집과 스타일:** 줄별 편집, 12가지 자막 스타일, 영상 자르기, 해상도 설정.",
          "**번역:** 데스크톱 Chrome 138 이상에서는 기기 내에서 20개 언어로 번역하고, 클라우드 번역은 Claude, OpenAI, OpenAI 호환 서버 또는 개발사 크레딧을 씁니다.",
          "**내보내기:** .srt, .vtt, .ass, .txt 파일 또는 자막을 입힌 MP4(브라우저가 MP4를 만들 수 없으면 WebM). 사이트에 따르면 워터마크가 없습니다.",
          "**제한:** 웹, 데스크톱, 명령줄 모두 한 번에 영상 하나이며, 긴 파일은 데스크톱 앱을 권합니다.",
          "**확장 프로그램:** 재생 중인 영상에 소리보다 약 한 구간(10~30초) 늦게 실시간 자막을 보여 줍니다."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "활용 예시",
        "items": [
          "**내 영상 자막:** 브라우저에서 만들어 영상 플랫폼이나 편집기용 SRT로 내보냅니다.",
          "**재생 중인 영상 자막:** 확장 프로그램은 소리보다 약 10~30초 늦게 표시하며 .srt로 저장할 수 있습니다.",
          "**기존 파일 수정:** .srt나 .vtt를 열어 글과 타이밍을 고치고 다른 형식으로 저장합니다.",
          "**자동화:** 소스에서 빌드한 명령줄 도구를 사용합니다. `opensubs burn talk.mp4 --model ~/.cache/opensubs-models/ggml-base.en.bin --translate-to zh --srt talk.srt`"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 라이선스",
        "content": [
          "**개발사에 따르면 영상은 기기에 남고, 네트워크는 음성 모델, 업데이트, 사용자가 고른 클라우드 옵션에 쓰입니다.** [개인정보 처리 페이지](https://opensubs.app/ko/privacy)에 따르면 사이트는 쿠키 없는 자체 운영 분석으로 페이지뷰를 세고, 웹 앱은 작업 단계의 익명 횟수만 보관하며 영상, 오디오, 자막, 파일 이름은 포함하지 않습니다. 모델은 Hugging Face(중국 본토는 ModelScope)에서 내려받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이용약관은 법률 검토 전 초안이라고 밝힙니다. 코드는 AGPL-3.0-or-later이며 README에 따르면 계정·크레딧용 사전 빌드 패키지 2개는 소스 없이 포함됩니다. 사용 권리가 있는 영상만 처리하세요. 법률 자문이 아닙니다."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**프리릴리스를 안정 버전으로 착각하기.** 2026년 11월 27일 기준 사이트는 최신 안정 데스크톱 앱을 1.0.3으로 안내합니다. 1.0.5와 1.0.6은 확장 프로그램 릴리스이고 1.0.5 데스크톱 빌드는 테스트용입니다([릴리스](https://github.com/open-subs/opensubs/releases)).",
          "**Linux에서 libass 없는 ffmpeg 쓰기.** 영상에 입히기가 실패하고 앱이 빠진 필터를 알려 줍니다([설치 가이드](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**DRM이나 CORS로 막힌 영상 캡처하기.** 확장 프로그램은 DRM 서비스에서는 무음만 받고, CORS 헤더가 없는 다른 출처의 파일은 캡처하지 못합니다([설치 가이드](https://github.com/open-subs/opensubs/blob/main/docs/install.md)).",
          "**모든 iOS 버전에서 같은 동작 기대하기.** 가이드에 따르면 iOS 26은 실시간의 약 6배 속도로 동작하며, 17과 26 사이 버전은 개발사도 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Buzz Captions](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "오프라인 Whisper 데스크톱 앱, 자막 내보내기"
          },
          {
            "앱": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Whisper 엔진을 고를 수 있는 자막 편집기"
          },
          {
            "앱": "[Tero Subtitler](/ko/power-local-llm/tero-subtitler-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MPL-2.0",
            "주요 차이": "자막 편집기, Whisper는 컴퓨터에서 실행"
          },
          {
            "앱": "[Vibe](/ko/power-local-llm/vibe-transcribe-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "Whisper·Parakeet으로 파일 전사"
          }
        ],
        "note": "자체 리뷰를 바탕으로 한 간단한 설명입니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenSubs는 무료인가요?",
            "a": "사이트는 입히기, 12가지 스타일, 내보내기를 포함해 자막 생성기가 무료이고 자신의 API 키도 쓸 수 있다고 안내합니다. 개발사 백엔드의 클라우드 번역은 크레딧제입니다(사이트 기준 1,000크레딧 5달러)."
          },
          {
            "q": "오프라인에서도 쓸 수 있나요?",
            "a": "일부만 가능합니다. 사이트에 따르면 열 때와 입힐 때는 연결이 필요하고, 페이지와 모델을 불러온 뒤에는 연결이 끊겨도 전사와 편집은 계속됩니다."
          },
          {
            "q": "어떤 언어를 지원하나요?",
            "a": "설치 가이드는 large-v3-turbo 모델이 99개 언어를 지원한다고 하고, 사이트는 번역 대상 20개 언어를 안내합니다. 사이트에는 한국어 페이지(opensubs.app/ko)가 있고 확장 프로그램 1.0.6 패널도 한국어를 포함한 8개 언어 표시를 지원합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "영상을 기기에 둔 채 내 영상에 무료로 자막을 넣고 싶다면 OpenSubs는 써 볼 만합니다(개발사 설명 기준). 웹 앱에서 영상에 입히려면 무료 로그인과 연결이 필요하고, 서명되지 않은 GitHub 데스크톱 빌드는 실행 확인을 거쳐야 하며, 약관은 초안입니다. 자막 편집기가 주목적이라면 Subtitle Edit도 살펴보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/open-subs/opensubs) — README와 라이선스",
          "[설치 가이드](https://github.com/open-subs/opensubs/blob/main/docs/install.md) — 플랫폼, 모델, 제한",
          "[Releases](https://github.com/open-subs/opensubs/releases) — 버전 1.0.6과 1.0.3",
          "[Website](https://opensubs.app/ko) — 기능, 요금제, 요구 사항",
          "[개인정보 처리방침](https://opensubs.app/ko/privacy) — 데이터 흐름",
          "[이용약관](https://opensubs.app/terms) — 초안 표기",
          "[App Store](https://apps.apple.com/app/id6814209431) — 스토어 정보, 버전 1.0"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구 나란히 비교.",
          "[Vibe](/ko/power-local-llm/vibe-transcribe-review) — 파일을 전사하는 무료 데스크톱 앱.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
