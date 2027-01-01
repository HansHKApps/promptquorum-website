// TypeWhisper Review: GPLv3 dictation app with local engines; what needs a Commercial license, platform versions and data flow (FeatureAppPost)
// Slug: typewhisper-review
// Companion to: superwhisper-review, whispering-review, macwhisper-review, whisper-notes-review
// Sources (all read 2026-12-26, no hands-on testing): typewhisper.com (home /en/, /en/pricing, /en/changelog, /en/privacy (last updated December 2026),
// /en/legal-notice, /en/docs incl. mac/windows/ios/android installation and android engines pages; robots.txt allows all), GitHub TypeWhisper org
// (typewhisper-mac release v1.9.0 published 2026-12-22, stable; GPL-3.0). Windows 1.3.1 dated 2026-12-23 on the changelog.
// HQ: legal notice names Marco Hillger, Zeuthen, Germany -> hqCountry DE. Prices are EUR (vendor-billed): fr/es/de keep EUR; pt/ja/ko carry the fallback note.
// geo-translation: APPLIED (8 locales). ja/ko local example: none found. Site has only EN and DE versions: DE block links /de/, others link /en/.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://www.typewhisper.com/en/",
    "nugget": {
      "angle": "free local dictation on Mac and Windows",
      "fact": "The maker says core dictation with local engines is free under GPLv3 and needs no account.",
      "sourceUrl": "https://www.typewhisper.com/en/pricing/",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "TypeWhisper Review: Free Local Dictation for Mac, Windows",
    "seoTitle": "TypeWhisper Review: Free Local Dictation for Mac, Windows",
    "intro": "[TypeWhisper](https://www.typewhisper.com/en/) is a speech-to-text app for macOS, Windows, iPhone, iPad and Android that, per its website, runs local engines on the device and keeps cloud providers off until you add one. Its core is free under GPLv3, while some features sit behind a Commercial license from €5 a month.",
    "metaDescription": "TypeWhisper review: free GPLv3 dictation with local speech engines on Mac and Windows, no account needed per the maker. Setup, downloads and requirements.",
    "twitterDescription": "TypeWhisper review: free GPLv3 dictation with local speech engines on Mac and Windows, no account needed per the maker. Setup, downloads and requirements.",
    "audience": "People who want to know what TypeWhisper does on the device, which features need a Commercial license, how its platforms differ in version, and what the sources leave unconfirmed.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypeWhisper review",
    "targetKeywords": [
      "typewhisper review",
      "typewhisper mac",
      "typewhisper windows",
      "typewhisper pricing",
      "typewhisper offline dictation",
      "typewhisper open source",
      "typewhisper vs superwhisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**TypeWhisper lets you dictate into apps on Mac and Windows with speech engines that run on your own computer, and the [maker](https://www.typewhisper.com/en/pricing/) says this core is free under GPLv3 with no account required.** The macOS release 1.9.2 is dated 30 December 2026; apps for iPhone, iPad and Android exist too, and sync and learning from corrections need a Commercial license.",
    "quickAnswerTop": {
      "en": {
        "question": "Does TypeWhisper keep my voice on my device?",
        "answer": "With local engines, yes according to its privacy policy: audio processing, transcription and storage happen on the device by default. If you add and select a cloud engine, the data for that request goes to the provider you chose.",
        "bullets": [
          "Local engines named on the website include WhisperKit, Parakeet TDT v3 and, on Windows, whisper.cpp.",
          "Per the website there is no telemetry and no account is needed for the core features.",
          "Cloud engines such as OpenAI or Zoom Scribe are optional and need your own setup.",
          "Premium sync and learning from corrections need a Commercial license from €5 a month."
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
        "label": "Before You Install TypeWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is TypeWhisper?",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up TypeWhisper",
        "anchor": "setup"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
        "label": "What You Need",
        "anchor": "requirements"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "TypeWhisper is a dictation app for Mac, Windows, iPhone, iPad and Android that transcribes with local engines by default and treats cloud engines as an opt-in."
          },
          {
            "type": "plain-terms",
            "text": "You press a hotkey, speak, and the text is inserted into the active field; the speech model runs on your own device unless you choose a cloud provider, per the maker."
          }
        ],
        "items": [
          "Maintenance: macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) was released on 30 December 2026 and Windows 1.3.1 on 23 December 2026; no stale-project warning applies.",
          "Licence: the core is GPLv3 and free, including internal use at work per the pricing page; Commercial plans start at €5 a month.",
          "Versions differ: macOS 1.9.2, Windows 1.3.1, iOS 1.3.2 and Android 1.2.1.",
          "Maker: the legal notice names Marco Hillger in Zeuthen, Germany as responsible for the site and the project."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked TypeWhisper. Speed, accuracy and privacy statements below are the project’s own."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install TypeWhisper",
        "content": "**The free GPLv3 core covers dictation with local engines, but sync, learning from corrections and Ask History need a Commercial license, and the Windows installer from GitHub is not code-signed.**",
        "items": [
          "What the home page does not lead with: per the [pricing page](https://www.typewhisper.com/en/pricing/), a Commercial license from €5 a month unlocks Sync Dictionary & Snippets, Learn from Corrections and Ask History; licensing is described as honor-based.",
          "Known limit: the [Windows changelog](https://www.typewhisper.com/en/changelog/) says the GitHub installers, including the MSI, are not code-signed, so Windows SmartScreen may ask for confirmation; the Windows docs recommend the Microsoft Store version instead.",
          "Be careful: if you add a cloud engine or a language-model provider, the [privacy policy](https://www.typewhisper.com/en/privacy/) says the data for that request, including excerpts sent by Ask History, goes to that provider.",
          "Alternatives: [Superwhisper](/power-local-llm/superwhisper-review) for a closed-source option on the same five platforms, or [Whispering](/power-local-llm/whispering-review) under AGPL-3.0."
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "What Is TypeWhisper?",
        "content": [
          "**TypeWhisper is a speech-to-text app that, per its website, dictates into the active text field of any app and offers local engines, per-app rules and workflows on the same device.** Its tagline is “Speak once. Keep writing everywhere.” and it ships for macOS, Windows, iOS and iPadOS (with an Apple Watch app) and Android.",
          "The code is public on GitHub under the TypeWhisper organization, with separate repositories for macOS and Windows under GPL-3.0. The legal notice names Marco Hillger in Zeuthen, Germany as the party responsible for the site and the project, and the site is marked “Made in Germany”."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**TypeWhisper is installed from a direct download, Homebrew or a store, depending on the platform.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Mac (macOS 14 or later)",
            "How to get it": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg) or `brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "Option": "Windows 10 or 11 (x64)",
            "How to get it": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) or [GitHub releases](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "Option": "iPhone and iPad (iOS 18 or later)",
            "How to get it": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "Option": "Android (Android 10 or later)",
            "How to get it": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "Option": "Website",
            "How to get it": "[typewhisper.com](https://www.typewhisper.com/en/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "Versions: macOS 1.9.2 (30 December 2026) and Windows 1.3.1 (23 December 2026); the site also lists iOS 1.3.2 and Android 1.2.1. The Commercial plans are listed in euros: Individual from €5 a month, Team from €19 a month and Enterprise from €199 a month, and the site says you may pay more than the listed price."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up TypeWhisper",
        "content": [
          "**The steps follow the [Mac installation guide](https://www.typewhisper.com/en/docs/mac/installation/) and the [Windows getting-started guide](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Mac: download the DMG from the releases page or run `brew install --cask typewhisper/tap/typewhisper`. Windows: use the Microsoft Store or the installer from GitHub releases.",
          "Open the app; on the Mac it sits in the menu bar, on Windows a setup wizard starts.",
          "Download a local speech model (on Windows, install a transcription plugin first). This step needs an internet connection.",
          "Grant microphone access and set your recording shortcut. New Windows profiles default to Ctrl+Shift.",
          "On the Mac, grant Accessibility access if TypeWhisper should paste for you; without it, press ⌘V yourself.",
          "Click into a text field, start recording, speak and stop."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Speech recognition and text processing are chosen separately, per the [Mac README](https://github.com/TypeWhisper/typewhisper-mac#readme).**"
        ],
        "columns": [
          "Topic",
          "Detail"
        ],
        "rows": [
          {
            "Topic": "Speech to text (Mac)",
            "Detail": "WhisperKit, Parakeet, Apple SpeechAnalyzer (macOS 26 or later) and further engines"
          },
          {
            "Topic": "Speech to text (Windows)",
            "Detail": "Local transcription plugins, including whisper.cpp"
          },
          {
            "Topic": "Text processing on the Mac",
            "Detail": "The Local LLM (MLX) plugin runs on Apple silicon; Gemma 4 E2B and E4B 4-bit are the recommended models"
          },
          {
            "Topic": "Other servers",
            "Detail": "An OpenAI-compatible provider can be added"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Clean up dictation.** A workflow removes filler words, fixes punctuation or translates with the language model you choose.",
          "**Transcribe files.** Drop audio or video files in, or let a watch folder process them; subtitles export as SRT or WebVTT.",
          "**Script it.** A local HTTP API and a command-line tool control the running app."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Text is not inserted on the Mac.** The [troubleshooting page](https://www.typewhisper.com/en/docs/mac/troubleshooting/) points to a missing or stale Accessibility permission: remove the entry, restart and grant it again.",
          "**Permissions broken after reinstalling.** Remove TypeWhisper from both the Accessibility and Microphone lists, then grant them again.",
          "**Using the Mac App Store edition and expecting pasting.** The README says its 1.9.1 edition copies dictations to the clipboard.",
          "**Portable Windows copy on a USB drive.** The guide says anyone who can open an exFAT or FAT32 drive can read your history and settings."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "What You Need",
        "content": [
          "**The Mac docs name macOS 14 or later with 8 GB of RAM as the minimum; other platforms list their own limits.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Mac",
            "What the sources say": "macOS 14.0 (Sonoma) or later; Apple silicon recommended, Intel supported; 8 GB RAM minimum, 16 GB or more recommended"
          },
          {
            "Item": "Mac extras",
            "What the sources say": "Apple SpeechAnalyzer and Apple Intelligence features need macOS 26 or later; Apple Translate features need macOS 15 or later"
          },
          {
            "Item": "Windows",
            "What the sources say": "Windows 10 (build 19041) or 11, x64, .NET 11 runtime; optional NVIDIA CUDA, Vulkan or AMD ROCm acceleration for local models"
          },
          {
            "Item": "iPhone and iPad",
            "What the sources say": "iOS or iPadOS 18 or later; Apple Watch app needs watchOS 11 or later"
          },
          {
            "Item": "Android",
            "What the sources say": "Android 10 or later"
          },
          {
            "Item": "Disk",
            "What the sources say": "Free space for the local models you download; they are fetched inside the app"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These are the features the website and docs describe.**"
        ],
        "items": [
          "**Dictation anywhere.** A hotkey inserts speech into the active field, with per-app or per-website rules; on Mac, Accessibility access is optional and the text otherwise goes to the clipboard for ⌘V.",
          "**Local engines.** WhisperKit (Whisper models, 99+ languages), Parakeet TDT v3 (25 European languages), Apple SpeechAnalyzer on macOS 26 and later, and a whisper.cpp add-on on Windows.",
          "**Workflows.** Steps that remove filler words, fix punctuation, format notes and translate, using the language model you choose.",
          "**Files and history.** File and video transcription with a watch folder, searchable history, snippets and a personal dictionary.",
          "**Automation.** A local API, a command-line tool, an SDK and add-ons, including Obsidian and MCP; the site counts 64 add-ons.",
          "**Phones.** iPhone, iPad and Android apps, and a paired phone can transcribe with the Mac’s models over the local network, which is a Premium option per the docs."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Per its privacy policy, TypeWhisper collects no telemetry by default and processes and stores audio and transcriptions on your device; a cloud or custom endpoint only receives the data for requests you route to it.** The Android section lists cloud speech engines and language-model providers that work only after you pick them and enter your own API key.",
          "The website uses a self-hosted Plausible instance for aggregate page statistics, and an optional “Improve TypeWhisper” feature can send selected corrections after you review and confirm them manually. Ask History sends your question and matching excerpts of your history to the language-model provider you choose; audio is not sent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements, not audit results."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People on several platforms** who want one dictation app for Mac, Windows, iPhone and Android with an open-source core.",
          "**Privacy-minded users** who want to choose a local engine and add a cloud provider only when they need one.",
          "**Teams and developers** who want a local API, a command-line tool or managed settings, which the docs describe for Mac and Windows."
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
            "App": "[Superwhisper](/power-local-llm/superwhisper-review)",
            "Platforms": "Mac, Windows, Linux, iPhone, Android",
            "Price / license": "Free plan / paid Pro, closed source",
            "Key difference": "Dictation with on-device and cloud models, on five platforms"
          },
          {
            "App": "[Whispering](/power-local-llm/whispering-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Open-source dictation with local models or a cloud service you choose"
          },
          {
            "App": "[MacWhisper](/power-local-llm/macwhisper-review)",
            "Platforms": "Mac, iPhone, iPad",
            "Price / license": "Freemium / proprietary",
            "Key difference": "Local Whisper and Parakeet transcription for files and dictation on Apple devices"
          },
          {
            "App": "[Whisper Notes](/power-local-llm/whisper-notes-review)",
            "Platforms": "iPhone, iPad, Mac",
            "Price / license": "Paid / closed source",
            "Key difference": "Offline transcription on Apple devices with speaker labels"
          }
        ],
        "note": "Competitor details change often; confirm each app’s current price, license and platforms on its own listing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is TypeWhisper free?",
            "a": "The core app is free and open source under GPLv3, including internal use at work, according to the pricing page. This is not legal advice. Premium features need a Commercial license from €5 a month."
          },
          {
            "q": "Does TypeWhisper work offline?",
            "a": "The docs say its local engines work offline once the model is downloaded."
          },
          {
            "q": "Which TypeWhisper features need a license?",
            "a": "Per the pricing page: syncing the dictionary and snippets, Learn from Corrections and Ask History, plus non-GPL terms, procurement and priority support."
          },
          {
            "q": "Who makes TypeWhisper?",
            "a": "The legal notice names Marco Hillger in Zeuthen, Germany as responsible for the site and the project."
          },
          {
            "q": "What is the latest version of TypeWhisper?",
            "a": "The latest stable versions are macOS 1.9.2, released on 30 December 2026, and Windows 1.3.1, released on 23 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TypeWhisper is an actively released dictation app that, per its website, runs local engines on the device, covers Mac, Windows, iPhone and Android, and keeps its core free under GPLv3. Start with the free core and a local engine, and add a cloud provider only when you need one. Buy a Commercial license if you want synced dictionaries or learning from corrections."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[TypeWhisper website](https://www.typewhisper.com/en/) — product summary, platforms and engines, checked 26 December 2026.",
          "[Pricing and licensing](https://www.typewhisper.com/en/pricing/) — GPLv3 core and Commercial plans.",
          "[Changelog](https://www.typewhisper.com/en/changelog/) — stable versions and the Windows installer note.",
          "[Privacy policy](https://www.typewhisper.com/en/privacy/) — data flow, last updated December 2026.",
          "[Legal notice](https://www.typewhisper.com/en/legal-notice/) — responsible party.",
          "[TypeWhisper on GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — macOS 1.9.2 release notes and download."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Superwhisper Review](/power-local-llm/superwhisper-review) — dictation for five platforms with local and cloud models.",
          "[Whispering Review](/power-local-llm/whispering-review) — free AGPL-licensed dictation for desktop.",
          "[MacWhisper Review](/power-local-llm/macwhisper-review) — local Whisper transcription for Apple devices.",
          "[Whisper Notes Review](/power-local-llm/whisper-notes-review) — offline transcription with speaker labels.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "TypeWhisper Review: Free Local Dictation for Mac, Windows",
      "description": "TypeWhisper review: free GPLv3 dictation with local speech engines on Mac and Windows, no account needed per the maker. Setup, downloads and requirements.",
      "url": "https://www.promptquorum.com/power-local-llm/typewhisper-review",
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
      "audience": {
        "@type": "Audience",
        "audienceType": "People evaluating a dictation app that runs speech engines locally"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "TypeWhisper",
          "url": "https://www.typewhisper.com/en/",
          "applicationCategory": "UtilitiesApplication",
          "operatingSystem": "macOS, Windows, iOS, iPadOS, Android",
          "softwareVersion": "1.9.0",
          "license": "https://www.gnu.org/licenses/gpl-3.0.html",
          "offers": {
            "@type": "Offer",
            "price": 0,
            "priceCurrency": "EUR"
          }
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/typewhisper-review"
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
          "name": "TypeWhisper Review",
          "item": "https://www.promptquorum.com/power-local-llm/typewhisper-review"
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
    "title": "TypeWhisper-Rezension: lokal diktieren auf Mac und Windows",
    "seoTitle": "TypeWhisper-Rezension: lokal diktieren auf Mac und Windows",
    "intro": "[TypeWhisper](https://www.typewhisper.com/de/) ist eine Diktier-App für macOS, Windows, iPhone, iPad und Android, die laut Website lokale Engines auf dem Gerät ausführt und Cloud-Anbieter erst nutzt, wenn Sie einen hinzufügen. Der Kern ist unter GPLv3 kostenlos, einige Funktionen erfordern eine Commercial-Lizenz ab 5 € im Monat. Diese Rezension gibt Website, Dokumentation, Changelog, Datenschutzerklärung und Impressum wieder, gelesen am 26.",
    "metaDescription": "TypeWhisper-Rezension: kostenloses GPLv3-Diktieren mit lokalen Modellen auf Mac und Windows, laut Hersteller ohne Konto. Einrichtung und Anforderungen.",
    "twitterDescription": "TypeWhisper-Rezension: kostenloses GPLv3-Diktieren mit lokalen Modellen auf Mac und Windows, laut Hersteller ohne Konto. Einrichtung und Anforderungen.",
    "audience": "Menschen, die wissen möchten, was TypeWhisper auf dem Gerät leistet, welche Funktionen eine Commercial-Lizenz brauchen, wie sich die Plattformen in der Version unterscheiden und was die Quellen offenlassen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypeWhisper Rezension",
    "targetKeywords": [
      "typewhisper rezension",
      "typewhisper mac",
      "typewhisper windows",
      "typewhisper preis",
      "typewhisper offline diktieren",
      "typewhisper open source",
      "typewhisper vs superwhisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**Mit TypeWhisper diktieren Sie auf Mac und Windows in Ihre Programme, wobei die Spracherkennung auf dem eigenen Rechner läuft; dieser Kern ist laut [Hersteller](https://www.typewhisper.com/en/pricing/) unter GPLv3 kostenlos und braucht kein Konto.** Die macOS-Version 1.9.2 stammt vom 30. Dezember 2026; es gibt auch Apps für iPhone, iPad und Android, Synchronisierung und Lernen aus Korrekturen erfordern eine Commercial-Lizenz.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt meine Stimme bei TypeWhisper auf dem Gerät?",
        "answer": "Mit lokalen Engines ja, laut Datenschutzerklärung: Audioverarbeitung, Transkription und Speicherung erfolgen standardmäßig auf dem Gerät. Wenn Sie eine Cloud-Engine hinzufügen und auswählen, gehen die Daten dieser Anfrage an den gewählten Anbieter.",
        "bullets": [
          "Auf der Website genannte lokale Engines sind WhisperKit, Parakeet TDT v3 und unter Windows whisper.cpp.",
          "Laut Website gibt es keine Telemetrie, und für die Kernfunktionen ist kein Konto nötig.",
          "Cloud-Engines wie OpenAI oder Zoom Scribe sind optional und erfordern eigene Einrichtung.",
          "Premium-Sync und Lernen aus Korrekturen brauchen eine Commercial-Lizenz ab 5 € im Monat."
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
        "label": "Bevor Sie TypeWhisper installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist TypeWhisper?",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "TypeWhisper einrichten",
        "anchor": "setup"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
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
        "label": "Das brauchen Sie",
        "anchor": "requirements"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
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
            "text": "TypeWhisper ist eine Diktier-App für Mac, Windows, iPhone, iPad und Android, die standardmäßig mit lokalen Engines transkribiert und Cloud-Engines nur auf Wunsch einbindet."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken eine Tastenkombination, sprechen, und der Text landet im aktiven Feld; das Sprachmodell läuft laut Hersteller auf Ihrem Gerät, sofern Sie keinen Cloud-Anbieter wählen."
          }
        ],
        "items": [
          "Pflege: macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) erschien am 30. Dezember 2026, Windows 1.3.1 am 23. Dezember 2026; eine Veraltungswarnung entfällt.",
          "Lizenz: Der Kern steht unter GPLv3 und ist kostenlos, laut Preisseite auch für den internen Einsatz im Beruf; Commercial-Pläne beginnen bei 5 € im Monat.",
          "Versionen weichen ab: macOS 1.9.2, Windows 1.3.1, iOS 1.3.2 und Android 1.2.1.",
          "Hersteller: Das Impressum nennt Marco Hillger in Zeuthen, Deutschland, als Verantwortlichen für Website und Projekt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat TypeWhisper weder installiert noch ausgeführt oder gemessen. Aussagen zu Geschwindigkeit, Genauigkeit und Datenschutz unten sind die des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie TypeWhisper installieren",
        "content": "**Der freie GPLv3-Kern deckt Diktat mit lokalen Engines ab, aber Sync, Lernen aus Korrekturen und Ask History brauchen eine Commercial-Lizenz, und der Windows-Installer von GitHub ist nicht codesigniert.**",
        "items": [
          "Was die Startseite nicht in den Vordergrund stellt: Laut [Preisseite](https://www.typewhisper.com/de/pricing/) schaltet eine Commercial-Lizenz ab 5 € im Monat Wörterbuch- und Snippet-Sync, Lernen aus Korrekturen und Ask History frei; die Lizenzierung wird als auf Vertrauen beruhend beschrieben.",
          "Bekannte Einschränkung: Der [Windows-Changelog](https://www.typewhisper.com/de/changelog/) nennt die GitHub-Installer, auch die MSI, nicht codesigniert, sodass Windows SmartScreen nachfragen kann; die Windows-Doku empfiehlt stattdessen die Microsoft-Store-Version.",
          "Vorsicht: Wenn Sie eine Cloud-Engine oder einen Sprachmodell-Anbieter hinzufügen, gehen laut [Datenschutzerklärung](https://www.typewhisper.com/de/privacy/) die Daten dieser Anfrage, auch Auszüge aus Ask History, an diesen Anbieter.",
          "Alternativen: [Superwhisper](/de/power-local-llm/superwhisper-review) als Closed-Source-Option auf denselben fünf Plattformen oder [Whispering](/de/power-local-llm/whispering-review) unter AGPL-3.0."
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "Was ist TypeWhisper?",
        "content": [
          "**TypeWhisper ist eine Sprache-zu-Text-App, die laut Website in das aktive Textfeld jeder App diktiert und lokale Engines, Regeln pro App und Workflows auf demselben Gerät bietet.** Der Slogan lautet „Speak once. Keep writing everywhere.“, und die App erscheint für macOS, Windows, iOS und iPadOS (mit Apple-Watch-App) und Android.",
          "Der Code liegt öffentlich bei GitHub in der Organisation TypeWhisper, mit getrennten Repositories für macOS und Windows unter GPL-3.0. Das Impressum nennt Marco Hillger in Zeuthen, Deutschland, als Verantwortlichen für Website und Projekt, und die Seite trägt den Hinweis „Made in Germany“."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**TypeWhisper wird je nach Plattform per Direkt-Download, Homebrew oder Store installiert.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie sie"
        ],
        "rows": [
          {
            "Option": "Mac (macOS 14 oder neuer)",
            "So erhalten Sie sie": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg) oder `brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "Option": "Windows 10 oder 11 (x64)",
            "So erhalten Sie sie": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) oder [GitHub-Releases](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "Option": "iPhone und iPad (iOS 18 oder neuer)",
            "So erhalten Sie sie": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "Option": "Android (Android 10 oder neuer)",
            "So erhalten Sie sie": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "Option": "Website",
            "So erhalten Sie sie": "[typewhisper.com](https://www.typewhisper.com/de/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie sie": "[typewhisper.com/de/privacy](https://www.typewhisper.com/de/privacy/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie sie": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "Versionen: macOS 1.9.2 (30. Dezember 2026) und Windows 1.3.1 (23. Dezember 2026); die Website nennt außerdem iOS 1.3.2 und Android 1.2.1. Die Commercial-Pläne stehen in Euro: Individual ab 5 € im Monat, Team ab 19 € im Monat und Enterprise ab 199 € im Monat; laut Seite dürfen Sie mehr als den genannten Preis zahlen."
      },
      "setup": {
        "id": "setup",
        "title": "TypeWhisper einrichten",
        "content": [
          "**Die Schritte folgen der [Installationsanleitung für den Mac](https://www.typewhisper.com/en/docs/mac/installation/) und dem [Windows-Einstieg](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Mac: Laden Sie das DMG von der Release-Seite oder führen Sie `brew install --cask typewhisper/tap/typewhisper` aus. Windows: Microsoft Store oder Installationsprogramm aus den GitHub-Releases.",
          "Öffnen Sie die App; am Mac sitzt sie in der Menüleiste, unter Windows startet ein Assistent.",
          "Laden Sie ein lokales Sprachmodell (unter Windows zuerst ein Transkriptions-Plugin installieren). Dafür ist eine Internetverbindung nötig.",
          "Erlauben Sie den Mikrofonzugriff und legen Sie den Aufnahme-Kurzbefehl fest. Neue Windows-Profile nutzen standardmäßig Strg+Umschalt.",
          "Erteilen Sie am Mac die Bedienungshilfen-Berechtigung, wenn TypeWhisper selbst einfügen soll; sonst drücken Sie ⌘V.",
          "Klicken Sie in ein Textfeld, starten Sie die Aufnahme, sprechen Sie und beenden Sie sie."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Spracherkennung und Textverarbeitung wählen Sie getrennt, laut [Mac-README](https://github.com/TypeWhisper/typewhisper-mac#readme).**"
        ],
        "columns": [
          "Punkt",
          "Angabe"
        ],
        "rows": [
          {
            "Punkt": "Sprache zu Text (Mac)",
            "Angabe": "WhisperKit, Parakeet, Apple SpeechAnalyzer (ab macOS 26) und weitere Engines"
          },
          {
            "Punkt": "Sprache zu Text (Windows)",
            "Angabe": "Lokale Transkriptions-Plugins, darunter whisper.cpp"
          },
          {
            "Punkt": "Textverarbeitung am Mac",
            "Angabe": "Das Plugin Local LLM (MLX) läuft auf Apple Silicon; empfohlen werden Gemma 4 E2B und E4B in 4 Bit"
          },
          {
            "Punkt": "Andere Server",
            "Angabe": "Ein OpenAI-kompatibler Anbieter lässt sich hinzufügen"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Diktat aufräumen.** Ein Workflow entfernt Füllwörter, korrigiert die Zeichensetzung oder übersetzt mit dem gewählten Sprachmodell.",
          "**Dateien transkribieren.** Audio- oder Videodateien hineinziehen oder einen Überwachungsordner nutzen; Untertitel gibt es als SRT oder WebVTT.",
          "**Automatisieren.** Eine lokale HTTP-API und ein Kommandozeilenwerkzeug steuern die laufende App."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Am Mac wird kein Text eingefügt.** Die [Fehlerbehebung](https://www.typewhisper.com/en/docs/mac/troubleshooting/) nennt eine fehlende oder veraltete Bedienungshilfen-Berechtigung: Eintrag entfernen, neu starten, erneut erlauben.",
          "**Berechtigungen nach Neuinstallation defekt.** Entfernen Sie TypeWhisper aus den Listen Bedienungshilfen und Mikrofon und erlauben Sie beides neu.",
          "**Bei der Mac-App-Store-Ausgabe automatisches Einfügen erwarten.** Laut README kopiert deren Version 1.9.1 Diktate in die Zwischenablage.",
          "**Portable Windows-Version auf einem USB-Stick.** Laut Anleitung kann jeder, der ein exFAT- oder FAT32-Laufwerk öffnet, Verlauf und Einstellungen lesen."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Das brauchen Sie",
        "content": [
          "**Die Mac-Doku nennt macOS 14 oder neuer mit mindestens 8 GB RAM; andere Plattformen nennen eigene Grenzen.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Mac",
            "Was die Quellen sagen": "macOS 14.0 (Sonoma) oder neuer; Apple Silicon empfohlen, Intel unterstützt; mindestens 8 GB RAM, empfohlen 16 GB oder mehr"
          },
          {
            "Punkt": "Mac-Extras",
            "Was die Quellen sagen": "Apple SpeechAnalyzer und Apple-Intelligence-Funktionen brauchen macOS 26 oder neuer; Apple-Translate-Funktionen brauchen macOS 15 oder neuer"
          },
          {
            "Punkt": "Windows",
            "Was die Quellen sagen": "Windows 10 (Build 19041) oder 11, x64, .NET-11-Runtime; optionale Beschleunigung mit NVIDIA CUDA, Vulkan oder AMD ROCm für lokale Modelle"
          },
          {
            "Punkt": "iPhone und iPad",
            "Was die Quellen sagen": "iOS oder iPadOS 18 oder neuer; die Apple-Watch-App braucht watchOS 11 oder neuer"
          },
          {
            "Punkt": "Android",
            "Was die Quellen sagen": "Android 10 oder neuer"
          },
          {
            "Punkt": "Speicher",
            "Was die Quellen sagen": "Freier Platz für die lokalen Modelle, die Sie laden; sie werden in der App heruntergeladen"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Diese Funktionen beschreiben Website und Dokumentation.**"
        ],
        "items": [
          "**Diktat überall.** Eine Tastenkombination fügt Sprache in das aktive Feld ein, mit Regeln pro App oder Website; auf dem Mac ist der Bedienungshilfen-Zugriff optional, sonst landet der Text in der Zwischenablage für ⌘V.",
          "**Lokale Engines.** WhisperKit (Whisper-Modelle, über 99 Sprachen), Parakeet TDT v3 (25 europäische Sprachen), Apple SpeechAnalyzer ab macOS 26 und ein whisper.cpp-Add-on unter Windows.",
          "**Workflows.** Schritte, die Füllwörter entfernen, Zeichensetzung korrigieren, Notizen formatieren und übersetzen, mit dem Sprachmodell Ihrer Wahl.",
          "**Dateien und Verlauf.** Datei- und Video-Transkription mit Überwachungsordner, durchsuchbarer Verlauf, Snippets und ein persönliches Wörterbuch.",
          "**Automatisierung.** Eine lokale API, ein Kommandozeilenwerkzeug, ein SDK und Add-ons, darunter Obsidian und MCP; die Website zählt 64 Add-ons.",
          "**Smartphones.** Apps für iPhone, iPad und Android; ein gekoppeltes Telefon kann laut Doku mit den Modellen des Mac über das lokale Netzwerk transkribieren, eine Premium-Option."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung erhebt TypeWhisper standardmäßig keine Telemetrie und verarbeitet und speichert Audio und Transkriptionen auf Ihrem Gerät; ein Cloud- oder eigener Endpunkt erhält nur die Daten der Anfragen, die Sie dorthin leiten.** Der Android-Abschnitt nennt Cloud-Sprach-Engines und Sprachmodell-Anbieter, die erst funktionieren, wenn Sie sie wählen und einen eigenen API-Schlüssel eintragen.",
          "Die Website nutzt eine selbst betriebene Plausible-Instanz für aggregierte Seitenstatistik, und die optionale Funktion „Improve TypeWhisper“ kann ausgewählte Korrekturen senden, nachdem Sie sie geprüft und manuell bestätigt haben. Ask History sendet Ihre Frage und passende Auszüge Ihres Verlaufs an den Sprachmodell-Anbieter Ihrer Wahl; Audio wird nicht gesendet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers, keine Prüfergebnisse."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Menschen mit mehreren Plattformen**, die eine Diktier-App für Mac, Windows, iPhone und Android mit Open-Source-Kern wünschen.",
          "**Datenschutzbewusste Nutzer**, die eine lokale Engine wählen und einen Cloud-Anbieter nur bei Bedarf hinzufügen möchten.",
          "**Teams und Entwickler**, die eine lokale API, ein Kommandozeilenwerkzeug oder verwaltete Einstellungen wollen, die die Doku für Mac und Windows beschreibt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Superwhisper](/de/power-local-llm/superwhisper-review)",
            "Plattformen": "Mac, Windows, Linux, iPhone, Android",
            "Preis / Lizenz": "Gratis-Tarif / kostenpflichtiges Pro, Closed Source",
            "Wichtigster Unterschied": "Diktat mit Modellen auf dem Gerät und in der Cloud auf fünf Plattformen"
          },
          {
            "App": "[Whispering](/de/power-local-llm/whispering-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Open-Source-Diktat mit lokalen Modellen oder einem Cloud-Dienst Ihrer Wahl"
          },
          {
            "App": "[MacWhisper](/de/power-local-llm/macwhisper-review)",
            "Plattformen": "Mac, iPhone, iPad",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wichtigster Unterschied": "Lokale Whisper- und Parakeet-Transkription für Dateien und Diktat auf Apple-Geräten"
          },
          {
            "App": "[Whisper Notes](/de/power-local-llm/whisper-notes-review)",
            "Plattformen": "iPhone, iPad, Mac",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Wichtigster Unterschied": "Offline-Transkription auf Apple-Geräten mit Sprecherkennzeichnung"
          }
        ],
        "note": "Details der Wettbewerber ändern sich oft; prüfen Sie Preis, Lizenz und Plattformen jeder App auf ihrer eigenen Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist TypeWhisper kostenlos?",
            "a": "Laut Preisseite ist die Kern-App kostenlos und Open Source unter GPLv3, auch für den internen Einsatz im Beruf. Das ist keine Rechtsberatung. Premium-Funktionen brauchen eine Commercial-Lizenz ab 5 € im Monat."
          },
          {
            "q": "Funktioniert TypeWhisper offline?",
            "a": "Laut Doku arbeiten die lokalen Engines offline, sobald das Modell geladen ist."
          },
          {
            "q": "Welche Funktionen von TypeWhisper brauchen eine Lizenz?",
            "a": "Laut Preisseite: Sync von Wörterbuch und Snippets, Lernen aus Korrekturen und Ask History sowie Nicht-GPL-Bedingungen, Beschaffung und bevorzugter Support."
          },
          {
            "q": "Wer entwickelt TypeWhisper?",
            "a": "Das Impressum nennt Marco Hillger in Zeuthen, Deutschland, als Verantwortlichen für Website und Projekt."
          },
          {
            "q": "Was ist die aktuelle Version von TypeWhisper?",
            "a": "Die neuesten stabilen Versionen sind macOS 1.9.2 vom 30. Dezember 2026 und Windows 1.3.1 vom 23. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "TypeWhisper ist eine aktiv weiterentwickelte Diktier-App, die laut Website lokale Engines auf dem Gerät nutzt, Mac, Windows, iPhone und Android abdeckt und den Kern unter GPLv3 kostenlos lässt. Beginnen Sie mit dem freien Kern und einer lokalen Engine und fügen Sie einen Cloud-Anbieter erst bei Bedarf hinzu. Eine Commercial-Lizenz lohnt sich für synchronisierte Wörterbücher oder Lernen aus Korrekturen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[TypeWhisper-Website](https://www.typewhisper.com/de/) — Produktüberblick, Plattformen und Engines, geprüft am 26. Dezember 2026.",
          "[Preise und Lizenz](https://www.typewhisper.com/de/pricing/) — GPLv3-Kern und Commercial-Pläne.",
          "[Changelog](https://www.typewhisper.com/de/changelog/) — stabile Versionen und Hinweis zum Windows-Installer.",
          "[Datenschutzerklärung](https://www.typewhisper.com/de/privacy/) — Datenfluss, zuletzt aktualisiert im Dezember 2026.",
          "[Impressum](https://www.typewhisper.com/de/legal-notice/) — Verantwortlicher.",
          "[TypeWhisper auf GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — Release-Notizen und Download für macOS 1.9.2."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Superwhisper Rezension](/de/power-local-llm/superwhisper-review) — Diktat für fünf Plattformen mit lokalen und Cloud-Modellen.",
          "[Whispering Rezension](/de/power-local-llm/whispering-review) — kostenloses Diktat unter AGPL für den Desktop.",
          "[MacWhisper Rezension](/de/power-local-llm/macwhisper-review) — lokale Whisper-Transkription für Apple-Geräte.",
          "[Whisper Notes Rezension](/de/power-local-llm/whisper-notes-review) — Offline-Transkription mit Sprecherkennzeichnung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI."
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
    "title": "Reseña de TypeWhisper: dictado local en Mac y Windows",
    "seoTitle": "Reseña de TypeWhisper: dictado local en Mac y Windows",
    "intro": "[TypeWhisper](https://www.typewhisper.com/en/) es una app de voz a texto para macOS, Windows, iPhone, iPad y Android que, según su web, ejecuta motores locales en el dispositivo y no usa proveedores en la nube hasta que añades uno. Su núcleo es gratuito bajo GPLv3, mientras que algunas funciones requieren una licencia Commercial desde 5 € al mes.",
    "metaDescription": "Reseña de TypeWhisper: dictado GPLv3 gratuito con motores locales en Mac y Windows, sin cuenta según el desarrollador. Instalación y requisitos.",
    "twitterDescription": "Reseña de TypeWhisper: dictado GPLv3 gratuito con motores locales en Mac y Windows, sin cuenta según el desarrollador. Instalación y requisitos.",
    "audience": "Personas que quieren saber qué hace TypeWhisper en el dispositivo, qué funciones requieren una licencia Commercial, cómo difieren las versiones por plataforma y qué dejan sin confirmar las fuentes.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de TypeWhisper",
    "targetKeywords": [
      "reseña typewhisper",
      "typewhisper mac",
      "typewhisper windows",
      "typewhisper precio",
      "typewhisper dictado sin conexión",
      "typewhisper código abierto",
      "typewhisper vs superwhisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**Con TypeWhisper dictas en tus programas de Mac y Windows con motores de voz que se ejecutan en tu propio ordenador, y el [desarrollador](https://www.typewhisper.com/en/pricing/) indica que este núcleo es gratuito bajo GPLv3 y no exige cuenta.** La versión 1.9.2 para macOS es del 30 de diciembre de 2026; también hay apps para iPhone, iPad y Android, y la sincronización y el aprendizaje de correcciones requieren una licencia Commercial.",
    "quickAnswerTop": {
      "es": {
        "question": "¿TypeWhisper mantiene mi voz en mi dispositivo?",
        "answer": "Con motores locales, sí según su política de privacidad: el procesamiento de audio, la transcripción y el almacenamiento ocurren por defecto en el dispositivo. Si añades y seleccionas un motor en la nube, los datos de esa solicitud van al proveedor elegido.",
        "bullets": [
          "Los motores locales que cita la web incluyen WhisperKit, Parakeet TDT v3 y, en Windows, whisper.cpp.",
          "Según la web no hay telemetría y no hace falta cuenta para las funciones básicas.",
          "Los motores en la nube como OpenAI o Zoom Scribe son opcionales y requieren configuración propia.",
          "La sincronización Premium y el aprendizaje de correcciones requieren una licencia Commercial desde 5 € al mes."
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
        "label": "Antes de instalar TypeWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es TypeWhisper?",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar TypeWhisper",
        "anchor": "setup"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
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
        "label": "Qué necesitas",
        "anchor": "requirements"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "TypeWhisper es una app de dictado para Mac, Windows, iPhone, iPad y Android que transcribe por defecto con motores locales y trata los motores en la nube como opción voluntaria."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas un atajo, hablas y el texto se inserta en el campo activo; el modelo de voz se ejecuta en tu dispositivo salvo que elijas un proveedor en la nube, según el desarrollador."
          }
        ],
        "items": [
          "Mantenimiento: macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) salió el 30 de diciembre de 2026 y Windows 1.3.1 el 23 de diciembre de 2026; no corresponde aviso de proyecto abandonado.",
          "Licencia: el núcleo es GPLv3 y gratuito, también para uso interno en el trabajo según la página de precios; los planes Commercial empiezan en 5 € al mes.",
          "Las versiones difieren: macOS 1.9.2, Windows 1.3.1, iOS 1.3.2 y Android 1.2.1.",
          "Desarrollador: el aviso legal nombra a Marco Hillger, en Zeuthen (Alemania), como responsable del sitio y del proyecto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido TypeWhisper. Las afirmaciones sobre velocidad, precisión y privacidad de abajo son las del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar TypeWhisper",
        "content": "**El núcleo GPLv3 gratuito cubre el dictado con motores locales, pero la sincronización, el aprendizaje de correcciones y Ask History requieren una licencia Commercial, y el instalador de Windows de GitHub no está firmado.**",
        "items": [
          "Lo que la portada no destaca: según la [página de precios](https://www.typewhisper.com/en/pricing/), una licencia Commercial desde 5 € al mes desbloquea la sincronización de diccionario y fragmentos, el aprendizaje de correcciones y Ask History; la licencia se describe como basada en la confianza.",
          "Límite conocido: el [registro de cambios de Windows](https://www.typewhisper.com/en/changelog/) indica que los instaladores de GitHub, incluido el MSI, no están firmados, por lo que Windows SmartScreen puede pedir confirmación; la documentación de Windows recomienda la versión de Microsoft Store.",
          "Cuidado: si añades un motor en la nube o un proveedor de modelos de lenguaje, la [política de privacidad](https://www.typewhisper.com/en/privacy/) indica que los datos de esa solicitud, incluidos los fragmentos de Ask History, van a ese proveedor.",
          "Alternativas: [Superwhisper](/es/power-local-llm/superwhisper-review) como opción de código cerrado en las mismas cinco plataformas, o [Whispering](/es/power-local-llm/whispering-review) bajo AGPL-3.0."
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "¿Qué es TypeWhisper?",
        "content": [
          "**TypeWhisper es una app de voz a texto que, según su web, dicta en el campo de texto activo de cualquier app y ofrece motores locales, reglas por app y flujos de trabajo en el mismo dispositivo.** Su lema es “Speak once. Keep writing everywhere.” y existe para macOS, Windows, iOS e iPadOS (con app para Apple Watch) y Android.",
          "El código es público en GitHub bajo la organización TypeWhisper, con repositorios separados para macOS y Windows bajo GPL-3.0. El aviso legal nombra a Marco Hillger, en Zeuthen (Alemania), como responsable de la web y el proyecto, y el sitio lleva la mención “Made in Germany”."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**TypeWhisper se instala con descarga directa, Homebrew o una tienda, según la plataforma.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirla"
        ],
        "rows": [
          {
            "Opción": "Mac (macOS 14 o posterior)",
            "Cómo conseguirla": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg) o `brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "Opción": "Windows 10 u 11 (x64)",
            "Cómo conseguirla": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) o [versiones en GitHub](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "Opción": "iPhone y iPad (iOS 18 o posterior)",
            "Cómo conseguirla": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "Opción": "Android (Android 10 o posterior)",
            "Cómo conseguirla": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirla": "[typewhisper.com](https://www.typewhisper.com/en/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirla": "[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirla": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "Versiones: macOS 1.9.2 (30 de diciembre de 2026) y Windows 1.3.1 (23 de diciembre de 2026); la web indica además iOS 1.3.2 y Android 1.2.1. Los planes Commercial figuran en euros: Individual desde 5 € al mes, Team desde 19 € al mes y Enterprise desde 199 € al mes, y la web dice que puedes pagar más que el precio indicado."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar TypeWhisper",
        "content": [
          "**Los pasos siguen la [guía de instalación para Mac](https://www.typewhisper.com/en/docs/mac/installation/) y la [guía de inicio para Windows](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Mac: descarga el DMG de la página de versiones o ejecuta `brew install --cask typewhisper/tap/typewhisper`. Windows: usa Microsoft Store o el instalador de GitHub.",
          "Abre la app; en Mac queda en la barra de menús y en Windows arranca un asistente.",
          "Descarga un modelo de voz local (en Windows instala antes un plugin de transcripción). Este paso necesita conexión a internet.",
          "Concede acceso al micrófono y define el atajo de grabación. En Windows, los perfiles nuevos usan Ctrl+Mayús.",
          "En Mac, concede acceso de Accesibilidad si quieres que TypeWhisper pegue el texto; si no, pulsa ⌘V.",
          "Haz clic en un campo de texto, inicia la grabación, habla y detenla."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**El reconocimiento de voz y el procesado del texto se eligen por separado, según el [README de Mac](https://github.com/TypeWhisper/typewhisper-mac#readme).**"
        ],
        "columns": [
          "Aspecto",
          "Detalle"
        ],
        "rows": [
          {
            "Aspecto": "Voz a texto (Mac)",
            "Detalle": "WhisperKit, Parakeet, Apple SpeechAnalyzer (macOS 26 o posterior) y otros motores"
          },
          {
            "Aspecto": "Voz a texto (Windows)",
            "Detalle": "Plugins de transcripción locales, entre ellos whisper.cpp"
          },
          {
            "Aspecto": "Procesado de texto en Mac",
            "Detalle": "El plugin Local LLM (MLX) funciona en Apple silicon; se recomiendan Gemma 4 E2B y E4B de 4 bits"
          },
          {
            "Aspecto": "Otros servidores",
            "Detalle": "Se puede añadir un proveedor compatible con OpenAI"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Limpiar el dictado.** Un flujo quita muletillas, corrige la puntuación o traduce con el modelo que elijas.",
          "**Transcribir archivos.** Arrastra audios o vídeos, o usa una carpeta vigilada; los subtítulos se exportan en SRT o WebVTT.",
          "**Automatizar.** Una API HTTP local y una herramienta de línea de comandos controlan la app en marcha."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**En Mac no se inserta el texto.** La [solución de problemas](https://www.typewhisper.com/en/docs/mac/troubleshooting/) apunta a un permiso de Accesibilidad ausente u obsoleto: elimina la entrada, reinicia y concédelo de nuevo.",
          "**Permisos rotos tras reinstalar.** Quita TypeWhisper de las listas de Accesibilidad y Micrófono y vuelve a autorizarlo.",
          "**Esperar pegado automático en la edición de la Mac App Store.** Según el README, su versión 1.9.1 copia los dictados al portapapeles.",
          "**Versión portátil de Windows en un USB.** La guía advierte que cualquiera que abra una unidad exFAT o FAT32 puede leer tu historial y ajustes."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Qué necesitas",
        "content": [
          "**La documentación de Mac indica macOS 14 o posterior con 8 GB de RAM como mínimo; otras plataformas listan sus propios límites.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Mac",
            "Qué dicen las fuentes": "macOS 14.0 (Sonoma) o posterior; se recomienda Apple silicon, Intel compatible; mínimo 8 GB de RAM, recomendado 16 GB o más"
          },
          {
            "Elemento": "Extras de Mac",
            "Qué dicen las fuentes": "Apple SpeechAnalyzer y las funciones de Apple Intelligence requieren macOS 26 o posterior; las funciones de Apple Translate requieren macOS 15 o posterior"
          },
          {
            "Elemento": "Windows",
            "Qué dicen las fuentes": "Windows 10 (compilación 19041) u 11, x64, runtime .NET 11; aceleración opcional con NVIDIA CUDA, Vulkan o AMD ROCm para modelos locales"
          },
          {
            "Elemento": "iPhone y iPad",
            "Qué dicen las fuentes": "iOS o iPadOS 18 o posterior; la app de Apple Watch requiere watchOS 11 o posterior"
          },
          {
            "Elemento": "Android",
            "Qué dicen las fuentes": "Android 10 o posterior"
          },
          {
            "Elemento": "Disco",
            "Qué dicen las fuentes": "Espacio libre para los modelos locales que descargues; se obtienen dentro de la app"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estas son las funciones que describen la web y la documentación.**"
        ],
        "items": [
          "**Dictado en cualquier sitio.** Un atajo inserta la voz en el campo activo, con reglas por app o sitio web; en Mac el acceso de Accesibilidad es opcional y, si no, el texto va al portapapeles para ⌘V.",
          "**Motores locales.** WhisperKit (modelos Whisper, más de 99 idiomas), Parakeet TDT v3 (25 idiomas europeos), Apple SpeechAnalyzer desde macOS 26 y un complemento whisper.cpp en Windows.",
          "**Flujos de trabajo.** Pasos que quitan muletillas, corrigen la puntuación, dan formato a notas y traducen, con el modelo de lenguaje que elijas.",
          "**Archivos e historial.** Transcripción de archivos y vídeo con carpeta vigilada, historial con búsqueda, fragmentos y diccionario personal.",
          "**Automatización.** Una API local, una herramienta de línea de comandos, un SDK y complementos, incluidos Obsidian y MCP; la web cuenta 64 complementos.",
          "**Móviles.** Apps para iPhone, iPad y Android; un móvil emparejado puede transcribir con los modelos del Mac por la red local, una opción Premium según la documentación."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según su política de privacidad, TypeWhisper no recoge telemetría por defecto y procesa y guarda audio y transcripciones en tu dispositivo; un endpoint en la nube o personalizado solo recibe los datos de las solicitudes que le envías.** La sección de Android lista motores de voz en la nube y proveedores de modelos de lenguaje que solo funcionan cuando los eliges e introduces tu propia clave de API.",
          "La web usa una instancia autoalojada de Plausible para estadísticas agregadas de visitas, y la función opcional “Improve TypeWhisper” puede enviar correcciones seleccionadas después de que las revises y confirmes manualmente. Ask History envía tu pregunta y fragmentos de tu historial al proveedor de modelos de lenguaje que elijas; el audio no se envía."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del desarrollador, no resultados de una auditoría."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Personas con varias plataformas** que quieren una sola app de dictado para Mac, Windows, iPhone y Android con núcleo de código abierto.",
          "**Usuarios atentos a la privacidad** que quieren elegir un motor local y añadir un proveedor en la nube solo cuando lo necesiten.",
          "**Equipos y desarrolladores** que quieren una API local, una herramienta de línea de comandos o ajustes gestionados, que la documentación describe para Mac y Windows."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Superwhisper](/es/power-local-llm/superwhisper-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Precio / licencia": "Plan gratuito / Pro de pago, código cerrado",
            "Diferencia clave": "Dictado con modelos en el dispositivo y en la nube en cinco plataformas"
          },
          {
            "App": "[Whispering](/es/power-local-llm/whispering-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Dictado de código abierto con modelos locales o un servicio en la nube a tu elección"
          },
          {
            "App": "[MacWhisper](/es/power-local-llm/macwhisper-review)",
            "Plataformas": "Mac, iPhone, iPad",
            "Precio / licencia": "Freemium / propietario",
            "Diferencia clave": "Transcripción local con Whisper y Parakeet para archivos y dictado en dispositivos Apple"
          },
          {
            "App": "[Whisper Notes](/es/power-local-llm/whisper-notes-review)",
            "Plataformas": "iPhone, iPad, Mac",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia clave": "Transcripción sin conexión en dispositivos Apple con etiquetas de hablante"
          }
        ],
        "note": "Los datos de la competencia cambian a menudo; confirma el precio, la licencia y las plataformas de cada app en su propia ficha."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿TypeWhisper es gratis?",
            "a": "Según la página de precios, la app base es gratuita y de código abierto bajo GPLv3, también para uso interno en el trabajo. Esto no es asesoramiento legal. Las funciones Premium requieren una licencia Commercial desde 5 € al mes."
          },
          {
            "q": "¿TypeWhisper funciona sin conexión?",
            "a": "La documentación dice que sus motores locales funcionan sin conexión una vez descargado el modelo."
          },
          {
            "q": "¿Qué funciones de TypeWhisper requieren licencia?",
            "a": "Según la página de precios: sincronizar diccionario y fragmentos, Learn from Corrections y Ask History, además de términos no GPL, compras corporativas y soporte prioritario."
          },
          {
            "q": "¿Quién desarrolla TypeWhisper?",
            "a": "El aviso legal nombra a Marco Hillger, en Zeuthen (Alemania), como responsable de la web y el proyecto."
          },
          {
            "q": "¿Cuál es la última versión de TypeWhisper?",
            "a": "Las últimas versiones estables son macOS 1.9.2, del 30 de diciembre de 2026, y Windows 1.3.1, del 23 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "TypeWhisper es una app de dictado con versiones frecuentes que, según su web, usa motores locales en el dispositivo, cubre Mac, Windows, iPhone y Android y mantiene gratuito su núcleo GPLv3. Empieza con el núcleo libre y un motor local, y añade un proveedor en la nube solo cuando lo necesites. La licencia Commercial sirve si quieres diccionarios sincronizados o aprendizaje de correcciones."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de TypeWhisper](https://www.typewhisper.com/en/) — resumen del producto, plataformas y motores, consultado el 26 de diciembre de 2026.",
          "[Precios y licencias](https://www.typewhisper.com/en/pricing/) — núcleo GPLv3 y planes Commercial.",
          "[Registro de cambios](https://www.typewhisper.com/en/changelog/) — versiones estables y nota sobre el instalador de Windows.",
          "[Política de privacidad](https://www.typewhisper.com/en/privacy/) — flujo de datos, actualizada por última vez en diciembre de 2026.",
          "[Aviso legal](https://www.typewhisper.com/en/legal-notice/) — responsable.",
          "[TypeWhisper en GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — notas de la versión y descarga de macOS 1.9.2."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Superwhisper](/es/power-local-llm/superwhisper-review) — dictado para cinco plataformas con modelos locales y en la nube.",
          "[Reseña de Whispering](/es/power-local-llm/whispering-review) — dictado gratuito con licencia AGPL para escritorio.",
          "[Reseña de MacWhisper](/es/power-local-llm/macwhisper-review) — transcripción local con Whisper para dispositivos Apple.",
          "[Reseña de Whisper Notes](/es/power-local-llm/whisper-notes-review) — transcripción sin conexión con etiquetas de hablante.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Avis TypeWhisper : dictée locale sur Mac et Windows",
    "seoTitle": "Avis TypeWhisper : dictée locale sur Mac et Windows",
    "intro": "[TypeWhisper](https://www.typewhisper.com/en/) est une appli de transcription vocale pour macOS, Windows, iPhone, iPad et Android qui, selon son site, exécute des moteurs locaux sur l’appareil et n’utilise un fournisseur cloud que si vous en ajoutez un. Son noyau est gratuit sous GPLv3, tandis que certaines fonctions demandent une licence Commercial à partir de 5 € par mois.",
    "metaDescription": "Avis sur TypeWhisper : dictée GPLv3 gratuite avec moteurs locaux sur Mac et Windows, sans compte selon l’éditeur. Installation et configuration requise.",
    "twitterDescription": "Avis sur TypeWhisper : dictée GPLv3 gratuite avec moteurs locaux sur Mac et Windows, sans compte selon l’éditeur. Installation et configuration requise.",
    "audience": "Les personnes qui veulent savoir ce que TypeWhisper fait sur l’appareil, quelles fonctions exigent une licence Commercial, comment les versions diffèrent selon la plateforme et ce que les sources laissent sans confirmation.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis TypeWhisper",
    "targetKeywords": [
      "avis typewhisper",
      "typewhisper mac",
      "typewhisper windows",
      "typewhisper prix",
      "typewhisper dictée hors ligne",
      "typewhisper open source",
      "typewhisper vs superwhisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**TypeWhisper permet de dicter dans vos logiciels sur Mac et Windows avec des moteurs vocaux exécutés sur votre ordinateur, et l’[éditeur](https://www.typewhisper.com/en/pricing/) indique que ce noyau est gratuit sous GPLv3 et sans compte obligatoire.** La version 1.9.2 pour macOS date du 30 décembre 2026 ; des applications iPhone, iPad et Android existent aussi, et la synchronisation comme l’apprentissage des corrections exigent une licence Commercial.",
    "quickAnswerTop": {
      "fr": {
        "question": "TypeWhisper garde-t-il ma voix sur mon appareil ?",
        "answer": "Avec les moteurs locaux, oui selon sa politique de confidentialité : le traitement audio, la transcription et le stockage se font par défaut sur l’appareil. Si vous ajoutez et sélectionnez un moteur cloud, les données de cette requête partent chez le fournisseur choisi.",
        "bullets": [
          "Les moteurs locaux cités sur le site incluent WhisperKit, Parakeet TDT v3 et, sous Windows, whisper.cpp.",
          "Selon le site, il n’y a pas de télémétrie et aucun compte n’est nécessaire pour les fonctions de base.",
          "Les moteurs cloud comme OpenAI ou Zoom Scribe sont facultatifs et demandent votre propre configuration.",
          "La synchro Premium et l’apprentissage des corrections exigent une licence Commercial dès 5 € par mois."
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
        "label": "Avant d’installer TypeWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que TypeWhisper ?",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configurer TypeWhisper",
        "anchor": "setup"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Ce qu’il vous faut",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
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
        "label": "Lectures associées",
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
            "text": "TypeWhisper est une appli de dictée pour Mac, Windows, iPhone, iPad et Android qui transcrit par défaut avec des moteurs locaux et traite les moteurs cloud comme une option."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur un raccourci, vous parlez, et le texte s’insère dans le champ actif ; le modèle vocal tourne sur votre appareil sauf si vous choisissez un fournisseur cloud, selon l’éditeur."
          }
        ],
        "items": [
          "Maintenance : macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) est sorti le 30 décembre 2026 et Windows 1.3.1 le 23 décembre 2026 ; aucun avertissement de projet à l’abandon.",
          "Licence : le noyau est sous GPLv3 et gratuit, y compris pour un usage interne au travail selon la page tarifaire ; les offres Commercial commencent à 5 € par mois.",
          "Les versions diffèrent : macOS 1.9.2, Windows 1.3.1, iOS 1.3.2 et Android 1.2.1.",
          "Éditeur : les mentions légales désignent Marco Hillger, à Zeuthen (Allemagne), comme responsable du site et du projet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni exécuté, ni mesuré TypeWhisper. Les affirmations sur la vitesse, la précision et la confidentialité ci-dessous sont celles du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer TypeWhisper",
        "content": "**Le noyau GPLv3 gratuit couvre la dictée avec moteurs locaux, mais la synchro, l’apprentissage des corrections et Ask History exigent une licence Commercial, et l’installeur Windows de GitHub n’est pas signé.**",
        "items": [
          "Ce que la page d’accueil ne met pas en avant : selon la [page des tarifs](https://www.typewhisper.com/en/pricing/), une licence Commercial dès 5 € par mois débloque la synchro du dictionnaire et des extraits, l’apprentissage des corrections et Ask History ; la licence est décrite comme reposant sur la confiance.",
          "Limite connue : le [journal des modifications Windows](https://www.typewhisper.com/en/changelog/) indique que les installeurs GitHub, MSI compris, ne sont pas signés, si bien que Windows SmartScreen peut demander confirmation ; la documentation Windows recommande la version du Microsoft Store.",
          "Attention : si vous ajoutez un moteur cloud ou un fournisseur de modèles de langage, la [politique de confidentialité](https://www.typewhisper.com/en/privacy/) indique que les données de cette requête, y compris les extraits d’Ask History, vont à ce fournisseur.",
          "Alternatives : [Superwhisper](/fr/power-local-llm/superwhisper-review), option à code fermé sur les mêmes cinq plateformes, ou [Whispering](/fr/power-local-llm/whispering-review) sous AGPL-3.0."
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "Qu’est-ce que TypeWhisper ?",
        "content": [
          "**TypeWhisper est une appli de transcription vocale qui, selon son site, dicte dans le champ de texte actif de n’importe quelle appli et propose des moteurs locaux, des règles par appli et des workflows sur le même appareil.** Sa devise est « Speak once. Keep writing everywhere. » et elle existe pour macOS, Windows, iOS et iPadOS (avec une appli Apple Watch) et Android.",
          "Le code est public sur GitHub dans l’organisation TypeWhisper, avec des dépôts distincts pour macOS et Windows sous GPL-3.0. Les mentions légales nomment Marco Hillger, à Zeuthen (Allemagne), comme responsable du site et du projet, et le site porte la mention « Made in Germany »."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**TypeWhisper s’installe par téléchargement direct, Homebrew ou une boutique, selon la plateforme.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Mac (macOS 14 ou plus récent)",
            "Comment l’obtenir": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg) ou `brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "Option": "Windows 10 ou 11 (x64)",
            "Comment l’obtenir": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) ou [versions GitHub](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "Option": "iPhone et iPad (iOS 18 ou plus récent)",
            "Comment l’obtenir": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "Option": "Android (Android 10 ou plus récent)",
            "Comment l’obtenir": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[typewhisper.com](https://www.typewhisper.com/en/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "Versions : macOS 1.9.2 (30 décembre 2026) et Windows 1.3.1 (23 décembre 2026) ; le site indique aussi iOS 1.3.2 et Android 1.2.1. Les offres Commercial sont affichées en euros : Individual à partir de 5 € par mois, Team à partir de 19 € par mois et Enterprise à partir de 199 € par mois, et le site précise que vous pouvez payer davantage."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer TypeWhisper",
        "content": [
          "**Les étapes suivent le [guide d’installation Mac](https://www.typewhisper.com/en/docs/mac/installation/) et le [guide de démarrage Windows](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Mac : téléchargez le DMG depuis la page des versions ou lancez `brew install --cask typewhisper/tap/typewhisper`. Windows : Microsoft Store ou installateur des versions GitHub.",
          "Ouvrez l’application ; sur Mac elle se loge dans la barre des menus, sous Windows un assistant démarre.",
          "Téléchargez un modèle vocal local (sous Windows, installez d’abord un module de transcription). Cette étape nécessite une connexion.",
          "Autorisez le microphone et définissez le raccourci d’enregistrement. Les nouveaux profils Windows utilisent Ctrl+Maj.",
          "Sur Mac, accordez l’accès Accessibilité pour que TypeWhisper colle le texte ; sinon, faites ⌘V.",
          "Cliquez dans un champ de texte, lancez l’enregistrement, parlez puis arrêtez."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**La reconnaissance vocale et le traitement du texte se choisissent séparément, selon le [README Mac](https://github.com/TypeWhisper/typewhisper-mac#readme).**"
        ],
        "columns": [
          "Point",
          "Détail"
        ],
        "rows": [
          {
            "Point": "Voix vers texte (Mac)",
            "Détail": "WhisperKit, Parakeet, Apple SpeechAnalyzer (macOS 26 ou plus) et d’autres moteurs"
          },
          {
            "Point": "Voix vers texte (Windows)",
            "Détail": "Modules de transcription locaux, dont whisper.cpp"
          },
          {
            "Point": "Traitement du texte sur Mac",
            "Détail": "Le module Local LLM (MLX) tourne sur Apple silicon ; Gemma 4 E2B et E4B en 4 bits sont recommandés"
          },
          {
            "Point": "Autres serveurs",
            "Détail": "Un fournisseur compatible OpenAI peut être ajouté"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Nettoyer la dictée.** Un workflow retire les hésitations, corrige la ponctuation ou traduit avec le modèle choisi.",
          "**Transcrire des fichiers.** Déposez audio ou vidéo, ou utilisez un dossier surveillé ; export des sous-titres en SRT ou WebVTT.",
          "**Automatiser.** Une API HTTP locale et un outil en ligne de commande pilotent l’application."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Le texte ne s’insère pas sur Mac.** La [page de dépannage](https://www.typewhisper.com/en/docs/mac/troubleshooting/) évoque une autorisation Accessibilité absente ou périmée : supprimez l’entrée, redémarrez et autorisez à nouveau.",
          "**Autorisations cassées après réinstallation.** Retirez TypeWhisper des listes Accessibilité et Microphone puis autorisez-le de nouveau.",
          "**Attendre le collage automatique dans l’édition Mac App Store.** Selon le README, sa version 1.9.1 copie les dictées dans le presse-papiers.",
          "**Version portable Windows sur clé USB.** Le guide signale que toute personne ouvrant un disque exFAT ou FAT32 peut lire l’historique et les réglages."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Ce qu’il vous faut",
        "content": [
          "**La documentation Mac indique macOS 14 ou plus récent avec 8 Go de RAM au minimum ; les autres plateformes listent leurs propres limites.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Mac",
            "Ce que disent les sources": "macOS 14.0 (Sonoma) ou plus récent ; Apple silicon recommandé, Intel pris en charge ; 8 Go de RAM minimum, 16 Go ou plus recommandés"
          },
          {
            "Élément": "Extras Mac",
            "Ce que disent les sources": "Apple SpeechAnalyzer et les fonctions Apple Intelligence exigent macOS 26 ou plus récent ; les fonctions Apple Translate exigent macOS 15 ou plus récent"
          },
          {
            "Élément": "Windows",
            "Ce que disent les sources": "Windows 10 (build 19041) ou 11, x64, runtime .NET 11 ; accélération facultative NVIDIA CUDA, Vulkan ou AMD ROCm pour les modèles locaux"
          },
          {
            "Élément": "iPhone et iPad",
            "Ce que disent les sources": "iOS ou iPadOS 18 ou plus récent ; l’appli Apple Watch exige watchOS 11 ou plus récent"
          },
          {
            "Élément": "Android",
            "Ce que disent les sources": "Android 10 ou plus récent"
          },
          {
            "Élément": "Disque",
            "Ce que disent les sources": "Espace libre pour les modèles locaux que vous téléchargez ; ils sont récupérés dans l’appli"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Voici les fonctions décrites par le site et la documentation.**"
        ],
        "items": [
          "**Dictée partout.** Un raccourci insère la parole dans le champ actif, avec des règles par appli ou par site ; sur Mac, l’accès Accessibilité est facultatif et sinon le texte va dans le presse-papiers pour ⌘V.",
          "**Moteurs locaux.** WhisperKit (modèles Whisper, plus de 99 langues), Parakeet TDT v3 (25 langues européennes), Apple SpeechAnalyzer à partir de macOS 26 et un module whisper.cpp sous Windows.",
          "**Workflows.** Des étapes qui suppriment les mots parasites, corrigent la ponctuation, mettent en forme les notes et traduisent, avec le modèle de langage de votre choix.",
          "**Fichiers et historique.** Transcription de fichiers et de vidéos avec dossier surveillé, historique consultable, extraits et dictionnaire personnel.",
          "**Automatisation.** Une API locale, un outil en ligne de commande, un SDK et des modules, dont Obsidian et MCP ; le site compte 64 modules.",
          "**Téléphones.** Applis iPhone, iPad et Android ; un téléphone couplé peut transcrire avec les modèles du Mac via le réseau local, une option Premium selon la documentation."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon sa politique de confidentialité, TypeWhisper ne collecte aucune télémétrie par défaut et traite et stocke audio et transcriptions sur votre appareil ; un point d’accès cloud ou personnalisé ne reçoit que les données des requêtes que vous lui envoyez.** La section Android liste des moteurs vocaux cloud et des fournisseurs de modèles de langage qui ne fonctionnent qu’après votre choix et la saisie de votre propre clé d’API.",
          "Le site utilise une instance Plausible auto-hébergée pour des statistiques de visites agrégées, et la fonction facultative « Improve TypeWhisper » peut envoyer des corrections choisies après votre relecture et votre confirmation manuelle. Ask History envoie votre question et des extraits de votre historique au fournisseur de modèles de langage que vous choisissez ; l’audio n’est pas envoyé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur, pas des résultats d’audit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les personnes multiplateformes** qui veulent une seule appli de dictée pour Mac, Windows, iPhone et Android avec un noyau open source.",
          "**Les utilisateurs attentifs à la confidentialité** qui veulent choisir un moteur local et n’ajouter un fournisseur cloud qu’en cas de besoin.",
          "**Les équipes et les développeurs** qui veulent une API locale, un outil en ligne de commande ou des réglages gérés, que la documentation décrit pour Mac et Windows."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Appli",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Appli": "[Superwhisper](/fr/power-local-llm/superwhisper-review)",
            "Plateformes": "Mac, Windows, Linux, iPhone, Android",
            "Prix / licence": "Offre gratuite / Pro payant, code fermé",
            "Différence principale": "Dictée avec modèles sur l’appareil et cloud sur cinq plateformes"
          },
          {
            "Appli": "[Whispering](/fr/power-local-llm/whispering-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Dictée open source avec modèles locaux ou service cloud de votre choix"
          },
          {
            "Appli": "[MacWhisper](/fr/power-local-llm/macwhisper-review)",
            "Plateformes": "Mac, iPhone, iPad",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Transcription locale Whisper et Parakeet pour fichiers et dictée sur appareils Apple"
          },
          {
            "Appli": "[Whisper Notes](/fr/power-local-llm/whisper-notes-review)",
            "Plateformes": "iPhone, iPad, Mac",
            "Prix / licence": "Payant / code fermé",
            "Différence principale": "Transcription hors ligne sur appareils Apple avec étiquettes de locuteur"
          }
        ],
        "note": "Les détails des concurrents changent souvent ; vérifiez le prix, la licence et les plateformes de chaque appli sur sa propre fiche."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "TypeWhisper est-il gratuit ?",
            "a": "Selon la page des tarifs, l’appli de base est gratuite et open source sous GPLv3, y compris pour un usage interne au travail. Ceci ne constitue pas un conseil juridique. Les fonctions Premium exigent une licence Commercial dès 5 € par mois."
          },
          {
            "q": "TypeWhisper fonctionne-t-il hors ligne ?",
            "a": "La documentation dit que ses moteurs locaux fonctionnent hors ligne une fois le modèle téléchargé."
          },
          {
            "q": "Quelles fonctions de TypeWhisper exigent une licence ?",
            "a": "Selon la page des tarifs : la synchro du dictionnaire et des extraits, Learn from Corrections et Ask History, ainsi que des conditions non GPL, les achats d’entreprise et un support prioritaire."
          },
          {
            "q": "Qui édite TypeWhisper ?",
            "a": "Les mentions légales nomment Marco Hillger, à Zeuthen (Allemagne), comme responsable du site et du projet."
          },
          {
            "q": "Quelle est la dernière version de TypeWhisper ?",
            "a": "Les dernières versions stables sont macOS 1.9.2, du 30 décembre 2026, et Windows 1.3.1, du 23 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TypeWhisper est une application de dictée régulièrement mise à jour qui, selon son site, utilise des moteurs locaux sur l’appareil, couvre Mac, Windows, iPhone et Android et garde son noyau gratuit sous GPLv3. Commencez avec le noyau libre et un moteur local, puis ajoutez un fournisseur cloud seulement si nécessaire. La licence Commercial sert pour les dictionnaires synchronisés ou l’apprentissage des corrections."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de TypeWhisper](https://www.typewhisper.com/en/) — présentation du produit, plateformes et moteurs, consulté le 26 décembre 2026.",
          "[Tarifs et licences](https://www.typewhisper.com/en/pricing/) — noyau GPLv3 et formules Commercial.",
          "[Journal des modifications](https://www.typewhisper.com/en/changelog/) — versions stables et note sur l’installeur Windows.",
          "[Politique de confidentialité](https://www.typewhisper.com/en/privacy/) — flux de données, dernière mise à jour en décembre 2026.",
          "[Mentions légales](https://www.typewhisper.com/en/legal-notice/) — responsable.",
          "[TypeWhisper sur GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — notes de version et téléchargement de macOS 1.9.2."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis Superwhisper](/fr/power-local-llm/superwhisper-review) — dictée pour cinq plateformes avec modèles locaux et cloud.",
          "[Avis Whispering](/fr/power-local-llm/whispering-review) — dictée gratuite sous AGPL pour ordinateur.",
          "[Avis MacWhisper](/fr/power-local-llm/macwhisper-review) — transcription locale Whisper pour appareils Apple.",
          "[Avis Whisper Notes](/fr/power-local-llm/whisper-notes-review) — transcription hors ligne avec étiquettes de locuteur.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "TypeWhisperレビュー：無料のローカル音声入力",
    "seoTitle": "TypeWhisperレビュー：無料のローカル音声入力",
    "intro": "[TypeWhisper](https://www.typewhisper.com/en/)はmacOS、Windows、iPhone、iPad、Android向けの音声入力アプリで、公式サイトによるとローカルエンジンを端末上で動かし、ユーザーが追加するまでクラウドを使いません。コアはGPLv3で無料ですが、一部機能は月額€5からのCommercialライセンスが必要です。",
    "metaDescription": "TypeWhisperレビュー：MacとWindowsで使える無料（GPLv3）のローカル音声入力。開発元によるとアカウント不要。設定手順、ダウンロード、動作要件。",
    "twitterDescription": "TypeWhisperレビュー：MacとWindowsで使える無料（GPLv3）のローカル音声入力。開発元によるとアカウント不要。設定手順、ダウンロード、動作要件。",
    "audience": "TypeWhisperが端末上で何をするか、どの機能にCommercialライセンスが必要か、プラットフォームごとにバージョンがどう違うか、情報源で確認できなかった点は何かを知りたい人。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypeWhisper レビュー",
    "targetKeywords": [
      "typewhisper レビュー",
      "typewhisper mac",
      "typewhisper windows",
      "typewhisper 料金",
      "typewhisper オフライン 音声入力",
      "typewhisper オープンソース",
      "typewhisper superwhisper 比較"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**TypeWhisperは、自分のパソコン上で動く音声認識エンジンを使ってMacやWindowsのアプリに音声入力できます。[開発元](https://www.typewhisper.com/en/pricing/)によると、この基本機能はGPLv3で無料、アカウントも不要です。** macOS版1.9.2は2026年12月30日公開です。iPhone、iPad、Android向けアプリもあり、同期と修正内容の学習にはCommercialライセンスが必要です。",
    "quickAnswerTop": {
      "ja": {
        "question": "TypeWhisperは音声を端末内にとどめますか？",
        "answer": "ローカルエンジンを使う場合は、プライバシーポリシーによると音声処理、文字起こし、保存はデフォルトで端末上で行われます。クラウドエンジンを追加して選ぶと、そのリクエストのデータは選んだ事業者に送られます。",
        "bullets": [
          "公式サイトが挙げるローカルエンジンには、WhisperKit、Parakeet TDT v3、Windowsではwhisper.cppがあります。",
          "公式サイトによるとテレメトリはなく、基本機能にアカウントは不要です。",
          "OpenAIやZoom Scribeなどのクラウドエンジンは任意で、自分で設定が必要です。",
          "Premiumの同期と修正の学習には月額€5からのCommercialライセンスが必要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "TypeWhisperをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "TypeWhisperとは？",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "TypeWhisperの設定手順",
        "anchor": "setup"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "必要な環境",
        "anchor": "requirements"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TypeWhisperはMac、Windows、iPhone、iPad、Android向けの音声入力アプリで、標準ではローカルエンジンで文字起こしし、クラウドエンジンは任意です。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して話すと、アクティブな入力欄にテキストが入ります。開発元によると、クラウドを選ばない限り音声モデルは自分の端末で動きます。"
          }
        ],
        "items": [
          "メンテナンス：macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2)は2026年12月30日、Windows 1.3.1は2026年12月23日公開です。放置の警告は該当しません。",
          "ライセンス：コアはGPLv3で無料、料金ページによると職場での社内利用も含まれます。Commercialプランは月額€5からです。",
          "バージョンは環境ごとに異なります：macOS 1.9.2、Windows 1.3.1、iOS 1.3.2、Android 1.2.1。",
          "開発元：法的表示はドイツ・ツォイテンのMarco Hillgerをサイトとプロジェクトの責任者としています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはTypeWhisperをインストール、実行、計測していません。以下の速度、精度、プライバシーに関する記述はプロジェクト側の主張です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TypeWhisperをインストールする前に",
        "content": "**無料のGPLv3コアはローカルエンジンでの音声入力をカバーしますが、同期、修正からの学習、Ask HistoryにはCommercialライセンスが必要で、GitHubのWindowsインストーラーはコード署名されていません。**",
        "items": [
          "トップページが前面に出していないこと：[料金ページ](https://www.typewhisper.com/en/pricing/)によると、月額€5からのCommercialライセンスで辞書とスニペットの同期、修正からの学習、Ask Historyが使えます。ライセンスは性善説による運用と説明されています。",
          "既知の制限：[Windowsの変更履歴](https://www.typewhisper.com/en/changelog/)は、MSIを含むGitHubのインストーラーはコード署名されておらず、Windows SmartScreenが確認を求める場合があると述べています。WindowsのドキュメントはMicrosoft Store版を勧めています。",
          "注意：クラウドエンジンや言語モデル事業者を追加すると、[プライバシーポリシー](https://www.typewhisper.com/en/privacy/)によれば、Ask Historyの抜粋を含むそのリクエストのデータがその事業者に送られます。",
          "代替：同じ5プラットフォームで使えるクローズドソースの[Superwhisper](/ja/power-local-llm/superwhisper-review)、またはAGPL-3.0の[Whispering](/ja/power-local-llm/whispering-review)。"
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "TypeWhisperとは？",
        "content": [
          "**TypeWhisperは、公式サイトによるとあらゆるアプリのアクティブな入力欄へ音声入力でき、ローカルエンジン、アプリごとのルール、ワークフローを同じ端末で使える音声認識アプリです。** キャッチコピーは「Speak once. Keep writing everywhere.」で、macOS、Windows、iOS/iPadOS（Apple Watchアプリ付き）、Android向けに提供されています。",
          "コードはGitHubのTypeWhisper組織で公開されており、macOS版とWindows版は別リポジトリでGPL-3.0です。法的表示はドイツ・ツォイテンのMarco Hillgerをサイトとプロジェクトの責任者としており、サイトには「Made in Germany」と記されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**TypeWhisperはプラットフォームに応じて、直接ダウンロード、Homebrew、ストアのいずれかで入手します。**"
        ],
        "columns": [
          "方法",
          "入手方法"
        ],
        "rows": [
          {
            "方法": "Mac（macOS 14以降）",
            "入手方法": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg)または`brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "方法": "Windows 10/11（x64）",
            "入手方法": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0)または[GitHubリリース](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "方法": "iPhoneとiPad（iOS 18以降）",
            "入手方法": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "方法": "Android（Android 10以降）",
            "入手方法": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "方法": "公式サイト",
            "入手方法": "[typewhisper.com](https://www.typewhisper.com/en/)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手方法": "[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)"
          },
          {
            "方法": "ソースコード",
            "入手方法": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "バージョン：macOS 1.9.2（2026年12月30日）、Windows 1.3.1（2026年12月23日）。公式サイトはiOS 1.3.2とAndroid 1.2.1も掲載しています。Commercialプランはユーロ建てで、Individualは月額€5から、Teamは月額€19から、Enterpriseは月額€199からです。表示価格より多く支払うこともできると公式サイトは述べています。価格はユーロ表記で、日本での価格は地域や販売店によって異なります。"
      },
      "setup": {
        "id": "setup",
        "title": "TypeWhisperの設定手順",
        "content": [
          "**手順は[Macのインストール案内](https://www.typewhisper.com/en/docs/mac/installation/)と[Windowsの開始ガイド](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md)に沿っています。**"
        ],
        "numberedItems": [
          "Mac：リリースページからDMGを入手するか、`brew install --cask typewhisper/tap/typewhisper`を実行します。Windows：Microsoft StoreかGitHubのインストーラーを使います。",
          "アプリを開きます。Macではメニューバーに常駐し、Windowsではウィザードが始まります。",
          "ローカル音声モデルをダウンロードします（Windowsは先に文字起こしプラグインを導入）。この手順にはインターネット接続が必要です。",
          "マイクを許可し、録音のショートカットを設定します。Windowsの新規プロファイルの初期値はCtrl+Shiftです。",
          "MacでTypeWhisperに自動で貼り付けさせるにはアクセシビリティを許可します。許可しない場合は⌘Vで貼り付けます。",
          "入力欄をクリックし、録音を始めて話し、停止します。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**[Mac版README](https://github.com/TypeWhisper/typewhisper-mac#readme)によると、音声認識と文章処理は別々に選びます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "音声認識（Mac）",
            "内容": "WhisperKit、Parakeet、Apple SpeechAnalyzer（macOS 26以降）などのエンジン"
          },
          {
            "項目": "音声認識（Windows）",
            "内容": "whisper.cppを含むローカル文字起こしプラグイン"
          },
          {
            "項目": "Macでの文章処理",
            "内容": "Local LLM（MLX）プラグインはApple siliconで動作。推奨はGemma 4 E2B／E4Bの4ビット版"
          },
          {
            "項目": "その他のサーバー",
            "内容": "OpenAI互換のプロバイダーを追加できます"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**音声入力を整える。**ワークフローで言いよどみの削除、句読点の修正、翻訳を選んだ言語モデルで行います。",
          "**ファイルを文字起こし。**音声や動画をドラッグするか監視フォルダーを使います。字幕はSRTやWebVTTで書き出せます。",
          "**自動化。**ローカルHTTP APIとコマンドラインツールで起動中のアプリを操作できます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**Macで文字が入力されない。**[トラブルシューティング](https://www.typewhisper.com/en/docs/mac/troubleshooting/)は、アクセシビリティ権限の不足や古い登録を原因に挙げています。項目を削除して再起動し、許可し直します。",
          "**再インストール後に権限が効かない。**アクセシビリティとマイクの一覧からTypeWhisperを削除し、許可し直します。",
          "**Mac App Store版で自動貼り付けを期待する。**READMEによると、同版の1.9.1はクリップボードにコピーします。",
          "**Windowsのポータブル版をUSBで使う。**ガイドは、exFATやFAT32のドライブを開ける人は履歴や設定を読めると注意しています。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要な環境",
        "content": [
          "**Mac向けドキュメントはmacOS 14以降とRAM最低8GBを挙げ、他のプラットフォームはそれぞれ別の要件を示しています。**"
        ],
        "columns": [
          "項目",
          "情報源の記述"
        ],
        "rows": [
          {
            "項目": "Mac",
            "情報源の記述": "macOS 14.0（Sonoma）以降。Apple silicon推奨、Intelも対応。RAMは最低8GB、16GB以上を推奨"
          },
          {
            "項目": "Macの追加機能",
            "情報源の記述": "Apple SpeechAnalyzerとApple Intelligence関連機能にはmacOS 26以降、Apple Translate関連機能にはmacOS 15以降が必要"
          },
          {
            "項目": "Windows",
            "情報源の記述": "Windows 10（ビルド19041）または11、x64、.NET 11ランタイム。ローカルモデル向けにNVIDIA CUDA、Vulkan、AMD ROCmによる高速化が任意で使用可能"
          },
          {
            "項目": "iPhoneとiPad",
            "情報源の記述": "iOSまたはiPadOS 18以降。Apple WatchアプリにはwatchOS 11以降が必要"
          },
          {
            "項目": "Android",
            "情報源の記述": "Android 10以降"
          },
          {
            "項目": "ディスク",
            "情報源の記述": "ダウンロードするローカルモデル用の空き容量。モデルはアプリ内で取得されます"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**公式サイトとドキュメントが説明する機能です。**"
        ],
        "items": [
          "**どこでも音声入力。** ショートカットでアクティブな入力欄に音声を入力します。アプリやWebサイトごとのルールも設定可能。Macではアクセシビリティ許可は任意で、許可しない場合はクリップボードにコピーされ⌘Vで貼り付けます。",
          "**ローカルエンジン。** WhisperKit（Whisperモデル、99以上の言語）、Parakeet TDT v3（欧州25言語）、macOS 26以降のApple SpeechAnalyzer、Windows用のwhisper.cppアドオン。",
          "**ワークフロー。** 選んだ言語モデルを使い、フィラーの除去、句読点の修正、メモの整形、翻訳を行う手順。",
          "**ファイルと履歴。** 監視フォルダー付きのファイル・動画の文字起こし、検索できる履歴、スニペット、個人辞書。",
          "**自動化。** ローカルAPI、コマンドラインツール、SDK、ObsidianやMCPを含むアドオン。公式サイトでは64個のアドオンが数えられています。",
          "**スマートフォン。** iPhone、iPad、Androidアプリ。ドキュメントによると、ペアリングしたスマートフォンはローカルネットワーク経由でMacのモデルを使って文字起こしでき、これはPremiumのオプションです。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシーによると、TypeWhisperは既定でテレメトリを収集せず、音声と文字起こしを端末上で処理・保存します。クラウドやカスタムのエンドポイントには、ユーザーがそこへ送るリクエストのデータだけが渡ります。** Androidの項には、ユーザーが選び自分のAPIキーを入力して初めて動作するクラウド音声エンジンと言語モデル事業者が挙げられています。",
          "公式サイトは集計用のアクセス統計に自社運用のPlausibleを使っており、任意機能「Improve TypeWhisper」は、ユーザーが確認して手動で承認した修正だけを送信できます。Ask Historyは質問と履歴の該当箇所を、選んだ言語モデル事業者に送ります。音声は送られません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の主張であり、監査結果ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**複数のプラットフォームを使う人**で、オープンソースのコアを持つ音声入力アプリをMac、Windows、iPhone、Androidで1つにまとめたい人。",
          "**プライバシーを重視する人**で、まずローカルエンジンを選び、必要なときだけクラウドを追加したい人。",
          "**チームや開発者**で、ドキュメントがMacとWindowsについて説明しているローカルAPI、コマンドラインツール、管理設定を使いたい人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Superwhisper](/ja/power-local-llm/superwhisper-review)",
            "対応環境": "Mac、Windows、Linux、iPhone、Android",
            "価格／ライセンス": "無料プランあり／有料Pro、クローズドソース",
            "主な違い": "5つのプラットフォームで端末上モデルとクラウドモデルを使う音声入力"
          },
          {
            "アプリ": "[Whispering](/ja/power-local-llm/whispering-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "ローカルモデルまたは好きなクラウドサービスを使うオープンソースの音声入力"
          },
          {
            "アプリ": "[MacWhisper](/ja/power-local-llm/macwhisper-review)",
            "対応環境": "Mac、iPhone、iPad",
            "価格／ライセンス": "フリーミアム／プロプライエタリ",
            "主な違い": "Apple端末でファイルと音声入力をローカルのWhisperとParakeetで文字起こし"
          },
          {
            "アプリ": "[Whisper Notes](/ja/power-local-llm/whisper-notes-review)",
            "対応環境": "iPhone、iPad、Mac",
            "価格／ライセンス": "有料／クローズドソース",
            "主な違い": "Apple端末でのオフライン文字起こし、話者ラベル付き"
          }
        ],
        "note": "競合の情報は変わりやすいため、価格、ライセンス、対応環境は各アプリの公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "TypeWhisperは無料ですか？",
            "a": "料金ページによると、基本アプリはGPLv3の無料オープンソースで、職場での社内利用も含まれます。これは法的助言ではありません。Premium機能には月額€5からのCommercialライセンスが必要です。"
          },
          {
            "q": "TypeWhisperはオフラインで動きますか？",
            "a": "ドキュメントによると、ローカルエンジンはモデルをダウンロードした後はオフラインで動作します。"
          },
          {
            "q": "TypeWhisperでライセンスが必要な機能は？",
            "a": "料金ページによると、辞書とスニペットの同期、Learn from Corrections、Ask Historyのほか、非GPL条件、調達対応、優先サポートです。"
          },
          {
            "q": "TypeWhisperは誰が作っていますか？",
            "a": "法的表示はドイツ・ツォイテンのMarco Hillgerをサイトとプロジェクトの責任者としています。"
          },
          {
            "q": "TypeWhisperの最新バージョンは？",
            "a": "最新の安定版は、2026年12月30日公開のmacOS 1.9.2と、2026年12月23日公開のWindows 1.3.1です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "TypeWhisperは更新が活発な音声入力アプリです。公式サイトによると端末上のローカルエンジンを使い、Mac、Windows、iPhone、Androidに対応し、コアはGPLv3で無料です。まず無料のコアとローカルエンジンで試し、必要になったらクラウドを追加してください。辞書の同期や修正の学習が欲しい場合はCommercialライセンスが役立ちます。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[TypeWhisper公式サイト](https://www.typewhisper.com/en/) — 製品概要、対応環境、エンジン（2026年12月26日確認）。",
          "[料金とライセンス](https://www.typewhisper.com/en/pricing/) — GPLv3のコアとCommercialプラン。",
          "[変更履歴](https://www.typewhisper.com/en/changelog/) — 安定版とWindowsインストーラーに関する注記。",
          "[プライバシーポリシー](https://www.typewhisper.com/en/privacy/) — データの流れ（最終更新は2026年12月）。",
          "[法的表示](https://www.typewhisper.com/en/legal-notice/) — 責任者。",
          "[GitHubのTypeWhisper](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — macOS 1.9.2のリリースノートとダウンロード。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Superwhisperレビュー](/ja/power-local-llm/superwhisper-review) — 端末上モデルとクラウドモデルを使う5プラットフォーム対応の音声入力。",
          "[Whisperingレビュー](/ja/power-local-llm/whispering-review) — AGPLライセンスの無料デスクトップ音声入力。",
          "[MacWhisperレビュー](/ja/power-local-llm/macwhisper-review) — Apple端末向けのローカルWhisper文字起こし。",
          "[Whisper Notesレビュー](/ja/power-local-llm/whisper-notes-review) — 話者ラベル付きのオフライン文字起こし。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "Análise do TypeWhisper: ditado local no Mac e no Windows",
    "seoTitle": "Análise do TypeWhisper: ditado local no Mac e no Windows",
    "intro": "[TypeWhisper](https://www.typewhisper.com/en/) é um app de fala para texto para macOS, Windows, iPhone, iPad e Android que, segundo o site, executa mecanismos locais no dispositivo e só usa provedores na nuvem quando você adiciona um. O núcleo é gratuito sob a GPLv3, enquanto alguns recursos exigem uma licença Commercial a partir de €5 por mês.",
    "metaDescription": "Análise do TypeWhisper: ditado GPLv3 grátis com motores locais no Mac e no Windows, sem conta segundo o desenvolvedor. Instalação e requisitos.",
    "twitterDescription": "Análise do TypeWhisper: ditado GPLv3 grátis com motores locais no Mac e no Windows, sem conta segundo o desenvolvedor. Instalação e requisitos.",
    "audience": "Pessoas que querem saber o que o TypeWhisper faz no dispositivo, quais recursos exigem uma licença Commercial, como as versões variam por plataforma e o que as fontes deixam sem confirmação.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise TypeWhisper",
    "targetKeywords": [
      "análise typewhisper",
      "typewhisper mac",
      "typewhisper windows",
      "typewhisper preço",
      "typewhisper ditado offline",
      "typewhisper código aberto",
      "typewhisper vs superwhisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**Com o TypeWhisper você dita nos programas do Mac e do Windows usando motores de voz que rodam no próprio computador, e o [desenvolvedor](https://www.typewhisper.com/en/pricing/) informa que esse núcleo é gratuito sob GPLv3 e não exige conta.** A versão 1.9.2 para macOS é de 30 de dezembro de 2026; há também apps para iPhone, iPad e Android, e a sincronização e o aprendizado com correções pedem licença Commercial.",
    "quickAnswerTop": {
      "pt": {
        "question": "O TypeWhisper mantém minha voz no meu dispositivo?",
        "answer": "Com mecanismos locais, sim, segundo a política de privacidade: o processamento de áudio, a transcrição e o armazenamento acontecem por padrão no dispositivo. Se você adicionar e selecionar um mecanismo na nuvem, os dados dessa solicitação vão para o provedor escolhido.",
        "bullets": [
          "Os mecanismos locais citados no site incluem WhisperKit, Parakeet TDT v3 e, no Windows, whisper.cpp.",
          "Segundo o site, não há telemetria e não é preciso conta para os recursos básicos.",
          "Mecanismos na nuvem como OpenAI ou Zoom Scribe são opcionais e exigem configuração própria.",
          "A sincronização Premium e o aprendizado com correções exigem uma licença Commercial a partir de €5 por mês."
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
        "label": "Antes de instalar o TypeWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o TypeWhisper?",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o TypeWhisper",
        "anchor": "setup"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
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
        "label": "O que você precisa",
        "anchor": "requirements"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
        "label": "Veredicto",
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
            "text": "O TypeWhisper é um app de ditado para Mac, Windows, iPhone, iPad e Android que transcreve por padrão com mecanismos locais e trata os mecanismos na nuvem como opção voluntária."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta um atalho, fala e o texto entra no campo ativo; o modelo de voz roda no seu dispositivo, a menos que você escolha um provedor na nuvem, segundo o desenvolvedor."
          }
        ],
        "items": [
          "Manutenção: macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) saiu em 30 de dezembro de 2026 e Windows 1.3.1 em 23 de dezembro de 2026; não cabe aviso de projeto parado.",
          "Licença: o núcleo é GPLv3 e gratuito, inclusive para uso interno no trabalho segundo a página de preços; os planos Commercial começam em € 5 por mês.",
          "As versões diferem: macOS 1.9.2, Windows 1.3.1, iOS 1.3.2 e Android 1.2.1.",
          "Desenvolvedor: o aviso legal cita Marco Hillger, em Zeuthen (Alemanha), como responsável pelo site e pelo projeto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o TypeWhisper. As afirmações sobre velocidade, precisão e privacidade abaixo são as do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o TypeWhisper",
        "content": "**O núcleo GPLv3 gratuito cobre o ditado com mecanismos locais, mas a sincronização, o aprendizado com correções e o Ask History exigem uma licença Commercial, e o instalador do Windows no GitHub não é assinado.**",
        "items": [
          "O que a página inicial não destaca: segundo a [página de preços](https://www.typewhisper.com/en/pricing/), uma licença Commercial a partir de €5 por mês libera a sincronização de dicionário e trechos, o aprendizado com correções e o Ask History; o licenciamento é descrito como baseado na confiança.",
          "Limite conhecido: o [registro de alterações do Windows](https://www.typewhisper.com/en/changelog/) diz que os instaladores do GitHub, inclusive o MSI, não são assinados, então o Windows SmartScreen pode pedir confirmação; a documentação do Windows recomenda a versão da Microsoft Store.",
          "Cuidado: se você adicionar um mecanismo na nuvem ou um provedor de modelos de linguagem, a [política de privacidade](https://www.typewhisper.com/en/privacy/) diz que os dados dessa solicitação, inclusive trechos do Ask History, vão para esse provedor.",
          "Alternativas: o [Superwhisper](/pt/power-local-llm/superwhisper-review), opção de código fechado nas mesmas cinco plataformas, ou o [Whispering](/pt/power-local-llm/whispering-review) sob AGPL-3.0."
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "O que é o TypeWhisper?",
        "content": [
          "**O TypeWhisper é um app de fala para texto que, segundo o site, dita no campo de texto ativo de qualquer app e oferece mecanismos locais, regras por app e fluxos de trabalho no mesmo dispositivo.** O lema é “Speak once. Keep writing everywhere.” e ele existe para macOS, Windows, iOS e iPadOS (com app para Apple Watch) e Android.",
          "O código é público no GitHub, na organização TypeWhisper, com repositórios separados para macOS e Windows sob GPL-3.0. O aviso legal nomeia Marco Hillger, em Zeuthen (Alemanha), como responsável pelo site e pelo projeto, e o site traz a marca “Made in Germany”."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O TypeWhisper é instalado por download direto, Homebrew ou loja, conforme a plataforma.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Mac (macOS 14 ou posterior)",
            "Como obter": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg) ou `brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "Opção": "Windows 10 ou 11 (x64)",
            "Como obter": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) ou [versões no GitHub](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "Opção": "iPhone e iPad (iOS 18 ou posterior)",
            "Como obter": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "Opção": "Android (Android 10 ou posterior)",
            "Como obter": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "Opção": "Site",
            "Como obter": "[typewhisper.com](https://www.typewhisper.com/en/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "Versões: macOS 1.9.2 (30 de dezembro de 2026) e Windows 1.3.1 (23 de dezembro de 2026); o site também lista iOS 1.3.2 e Android 1.2.1. Os planos Commercial aparecem em euros: Individual a partir de € 5 por mês, Team a partir de € 19 por mês e Enterprise a partir de € 199 por mês, e o site diz que você pode pagar mais que o preço listado. Não há preço local publicado em reais."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o TypeWhisper",
        "content": [
          "**Os passos seguem o [guia de instalação no Mac](https://www.typewhisper.com/en/docs/mac/installation/) e o [guia inicial do Windows](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Mac: baixe o DMG na página de versões ou rode `brew install --cask typewhisper/tap/typewhisper`. Windows: use a Microsoft Store ou o instalador do GitHub.",
          "Abra o app; no Mac ele fica na barra de menus e no Windows abre um assistente.",
          "Baixe um modelo de voz local (no Windows, instale antes um plugin de transcrição). Essa etapa exige internet.",
          "Libere o microfone e defina o atalho de gravação. Perfis novos no Windows usam Ctrl+Shift.",
          "No Mac, conceda acesso de Acessibilidade para o TypeWhisper colar o texto; sem isso, use ⌘V.",
          "Clique em um campo de texto, inicie a gravação, fale e pare."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Reconhecimento de voz e processamento de texto são escolhidos separadamente, segundo o [README do Mac](https://github.com/TypeWhisper/typewhisper-mac#readme).**"
        ],
        "columns": [
          "Item",
          "Detalhe"
        ],
        "rows": [
          {
            "Item": "Voz para texto (Mac)",
            "Detalhe": "WhisperKit, Parakeet, Apple SpeechAnalyzer (macOS 26 ou superior) e outros motores"
          },
          {
            "Item": "Voz para texto (Windows)",
            "Detalhe": "Plugins locais de transcrição, incluindo whisper.cpp"
          },
          {
            "Item": "Processamento de texto no Mac",
            "Detalhe": "O plugin Local LLM (MLX) roda em Apple silicon; os recomendados são Gemma 4 E2B e E4B de 4 bits"
          },
          {
            "Item": "Outros servidores",
            "Detalhe": "É possível adicionar um provedor compatível com OpenAI"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Limpar o ditado.** Um fluxo remove vícios de fala, ajusta a pontuação ou traduz com o modelo escolhido.",
          "**Transcrever arquivos.** Arraste áudio ou vídeo, ou use uma pasta monitorada; as legendas saem em SRT ou WebVTT.",
          "**Automatizar.** Uma API HTTP local e uma ferramenta de linha de comando controlam o app em execução."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**O texto não é inserido no Mac.** A [página de solução de problemas](https://www.typewhisper.com/en/docs/mac/troubleshooting/) aponta permissão de Acessibilidade ausente ou desatualizada: remova a entrada, reinicie e autorize de novo.",
          "**Permissões quebradas após reinstalar.** Remova o TypeWhisper das listas de Acessibilidade e Microfone e autorize novamente.",
          "**Esperar colagem automática na edição da Mac App Store.** Segundo o README, a versão 1.9.1 dela copia os ditados para a área de transferência.",
          "**Versão portátil do Windows em pen drive.** O guia avisa que quem abrir uma unidade exFAT ou FAT32 consegue ler histórico e configurações."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "O que você precisa",
        "content": [
          "**A documentação do Mac cita macOS 14 ou posterior com no mínimo 8 GB de RAM; as outras plataformas listam limites próprios.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Mac",
            "O que dizem as fontes": "macOS 14.0 (Sonoma) ou posterior; Apple silicon recomendado, Intel compatível; mínimo de 8 GB de RAM, recomendado 16 GB ou mais"
          },
          {
            "Item": "Extras do Mac",
            "O que dizem as fontes": "Apple SpeechAnalyzer e os recursos do Apple Intelligence exigem macOS 26 ou posterior; os recursos do Apple Translate exigem macOS 15 ou posterior"
          },
          {
            "Item": "Windows",
            "O que dizem as fontes": "Windows 10 (build 19041) ou 11, x64, runtime .NET 11; aceleração opcional com NVIDIA CUDA, Vulkan ou AMD ROCm para modelos locais"
          },
          {
            "Item": "iPhone e iPad",
            "O que dizem as fontes": "iOS ou iPadOS 18 ou posterior; o app do Apple Watch exige watchOS 11 ou posterior"
          },
          {
            "Item": "Android",
            "O que dizem as fontes": "Android 10 ou posterior"
          },
          {
            "Item": "Disco",
            "O que dizem as fontes": "Espaço livre para os modelos locais que você baixar; eles são obtidos dentro do app"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estes são os recursos descritos pelo site e pela documentação.**"
        ],
        "items": [
          "**Ditado em qualquer lugar.** Um atalho insere a fala no campo ativo, com regras por app ou site; no Mac o acesso de Acessibilidade é opcional e, sem ele, o texto vai para a área de transferência para ⌘V.",
          "**Mecanismos locais.** WhisperKit (modelos Whisper, mais de 99 idiomas), Parakeet TDT v3 (25 idiomas europeus), Apple SpeechAnalyzer a partir do macOS 26 e um complemento whisper.cpp no Windows.",
          "**Fluxos de trabalho.** Etapas que removem hesitações, corrigem a pontuação, formatam notas e traduzem, com o modelo de linguagem que você escolher.",
          "**Arquivos e histórico.** Transcrição de arquivos e vídeos com pasta monitorada, histórico pesquisável, trechos e dicionário pessoal.",
          "**Automação.** Uma API local, uma ferramenta de linha de comando, um SDK e complementos, incluindo Obsidian e MCP; o site conta 64 complementos.",
          "**Celulares.** Apps para iPhone, iPad e Android; um celular pareado pode transcrever com os modelos do Mac pela rede local, uma opção Premium segundo a documentação."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a política de privacidade, o TypeWhisper não coleta telemetria por padrão e processa e armazena áudio e transcrições no seu dispositivo; um endpoint na nuvem ou personalizado só recebe os dados das solicitações que você envia a ele.** A seção do Android lista mecanismos de voz na nuvem e provedores de modelos de linguagem que só funcionam depois que você os escolhe e informa sua própria chave de API.",
          "O site usa uma instância própria do Plausible para estatísticas agregadas de visitas, e o recurso opcional “Improve TypeWhisper” pode enviar correções selecionadas depois que você as revisa e confirma manualmente. O Ask History envia sua pergunta e trechos do seu histórico ao provedor de modelos de linguagem que você escolher; o áudio não é enviado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor, não resultados de auditoria."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Pessoas com várias plataformas** que querem um único app de ditado para Mac, Windows, iPhone e Android com núcleo de código aberto.",
          "**Usuários atentos à privacidade** que querem escolher um mecanismo local e adicionar um provedor na nuvem só quando precisarem.",
          "**Equipes e desenvolvedores** que querem uma API local, uma ferramenta de linha de comando ou configurações gerenciadas, que a documentação descreve para Mac e Windows."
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Superwhisper](/pt/power-local-llm/superwhisper-review)",
            "Plataformas": "Mac, Windows, Linux, iPhone, Android",
            "Preço / licença": "Plano grátis / Pro pago, código fechado",
            "Diferença principal": "Ditado com modelos no dispositivo e na nuvem em cinco plataformas"
          },
          {
            "App": "[Whispering](/pt/power-local-llm/whispering-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Diferença principal": "Ditado de código aberto com modelos locais ou um serviço na nuvem à sua escolha"
          },
          {
            "App": "[MacWhisper](/pt/power-local-llm/macwhisper-review)",
            "Plataformas": "Mac, iPhone, iPad",
            "Preço / licença": "Freemium / proprietário",
            "Diferença principal": "Transcrição local com Whisper e Parakeet para arquivos e ditado em dispositivos Apple"
          },
          {
            "App": "[Whisper Notes](/pt/power-local-llm/whisper-notes-review)",
            "Plataformas": "iPhone, iPad, Mac",
            "Preço / licença": "Pago / código fechado",
            "Diferença principal": "Transcrição offline em dispositivos Apple com rótulos de falante"
          }
        ],
        "note": "Os detalhes dos concorrentes mudam com frequência; confirme preço, licença e plataformas de cada app na própria página."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O TypeWhisper é gratuito?",
            "a": "Segundo a página de preços, o app básico é gratuito e de código aberto sob a GPLv3, inclusive para uso interno no trabalho. Isto não é aconselhamento jurídico. Os recursos Premium exigem uma licença Commercial a partir de €5 por mês."
          },
          {
            "q": "O TypeWhisper funciona offline?",
            "a": "A documentação diz que os mecanismos locais funcionam offline depois que o modelo é baixado."
          },
          {
            "q": "Quais recursos do TypeWhisper exigem licença?",
            "a": "Segundo a página de preços: sincronizar dicionário e trechos, Learn from Corrections e Ask History, além de termos não GPL, compras corporativas e suporte prioritário."
          },
          {
            "q": "Quem desenvolve o TypeWhisper?",
            "a": "O aviso legal nomeia Marco Hillger, em Zeuthen (Alemanha), como responsável pelo site e pelo projeto."
          },
          {
            "q": "Qual é a versão mais recente do TypeWhisper?",
            "a": "As versões estáveis mais recentes são macOS 1.9.2, de 30 de dezembro de 2026, e Windows 1.3.1, de 23 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O TypeWhisper é um app de ditado com lançamentos frequentes que, segundo o site, usa motores locais no aparelho, atende Mac, Windows, iPhone e Android e mantém o núcleo GPLv3 gratuito. Comece pelo núcleo livre com um motor local e adicione um provedor na nuvem só quando precisar. A licença Commercial vale para dicionários sincronizados ou aprendizado com correções."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do TypeWhisper](https://www.typewhisper.com/en/) — resumo do produto, plataformas e mecanismos, consultado em 26 de dezembro de 2026.",
          "[Preços e licenças](https://www.typewhisper.com/en/pricing/) — núcleo GPLv3 e planos Commercial.",
          "[Registro de alterações](https://www.typewhisper.com/en/changelog/) — versões estáveis e nota sobre o instalador do Windows.",
          "[Política de privacidade](https://www.typewhisper.com/en/privacy/) — fluxo de dados, atualizada pela última vez em dezembro de 2026.",
          "[Aviso legal](https://www.typewhisper.com/en/legal-notice/) — responsável.",
          "[TypeWhisper no GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — notas da versão e download do macOS 1.9.2."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Superwhisper](/pt/power-local-llm/superwhisper-review) — ditado para cinco plataformas com modelos locais e na nuvem.",
          "[Análise do Whispering](/pt/power-local-llm/whispering-review) — ditado gratuito sob AGPL para desktop.",
          "[Análise do MacWhisper](/pt/power-local-llm/macwhisper-review) — transcrição local com Whisper para dispositivos Apple.",
          "[Análise do Whisper Notes](/pt/power-local-llm/whisper-notes-review) — transcrição offline com rótulos de falante.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة TypeWhisper: إملاء محلي على Mac وWindows",
    "seoTitle": "مراجعة TypeWhisper: إملاء محلي على Mac وWindows",
    "intro": "تطبيق [TypeWhisper](https://www.typewhisper.com/en/) لتحويل الكلام إلى نص على macOS وWindows وiPhone وiPad وAndroid، ووفق موقعه يشغّل محركات محلية على الجهاز ولا يستخدم مزودي السحابة حتى تضيف أحدهم بنفسك. نواته مجانية بترخيص GPLv3، بينما تتطلب بعض الميزات ترخيص Commercial يبدأ من €5 شهريًا.",
    "metaDescription": "مراجعة TypeWhisper: إملاء مجاني بترخيص GPLv3 بمحركات محلية على Mac وWindows، دون حساب وفق المطوّر. خطوات الإعداد والتنزيل ومتطلبات التشغيل.",
    "twitterDescription": "مراجعة TypeWhisper: إملاء مجاني بترخيص GPLv3 بمحركات محلية على Mac وWindows، دون حساب وفق المطوّر. خطوات الإعداد والتنزيل ومتطلبات التشغيل.",
    "audience": "من يريد معرفة ما يفعله TypeWhisper على الجهاز، وأي الميزات تتطلب ترخيص Commercial، وكيف تختلف الإصدارات بين المنصات، وما الذي تتركه المصادر دون تأكيد.",
    "readTime": "قراءة في 7 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة TypeWhisper",
    "targetKeywords": [
      "مراجعة typewhisper",
      "typewhisper mac",
      "typewhisper windows",
      "سعر typewhisper",
      "typewhisper إملاء بدون إنترنت",
      "typewhisper مفتوح المصدر",
      "typewhisper مقابل superwhisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**يتيح TypeWhisper الإملاء داخل برامج Mac وWindows بمحركات صوتية تعمل على حاسوبك، ويقول [المطوّر](https://www.typewhisper.com/en/pricing/) إن هذه النواة مجانية بترخيص GPLv3 ولا تتطلب حسابًا.** صدر الإصدار 1.9.2 لنظام macOS في 30 ديسمبر 2026؛ وتتوفر أيضًا تطبيقات iPhone وiPad وAndroid، وتتطلب المزامنة والتعلّم من التصحيحات ترخيص Commercial.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي TypeWhisper صوتي على جهازي؟",
        "answer": "مع المحركات المحلية نعم وفق سياسة الخصوصية: معالجة الصوت والتفريغ والتخزين تتم افتراضيًا على الجهاز. وإذا أضفت محركًا سحابيًا واخترته، تذهب بيانات ذلك الطلب إلى المزوّد الذي اخترته.",
        "bullets": [
          "من المحركات المحلية التي يذكرها الموقع WhisperKit وParakeet TDT v3 وwhisper.cpp على Windows.",
          "وفق الموقع لا توجد قياسات عن بُعد ولا حاجة إلى حساب للميزات الأساسية.",
          "المحركات السحابية مثل OpenAI وZoom Scribe اختيارية وتتطلب إعدادًا منك.",
          "مزامنة Premium والتعلم من التصحيحات يتطلبان ترخيص Commercial من €5 شهريًا."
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
        "label": "قبل تثبيت TypeWhisper",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو TypeWhisper؟",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "طريقة إعداد TypeWhisper",
        "anchor": "setup"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "ما تحتاجه",
        "anchor": "requirements"
      },
      {
        "label": "الميزات التي أكدتها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "TypeWhisper تطبيق إملاء لأنظمة Mac وWindows وiPhone وiPad وAndroid ينسخ افتراضيًا بمحركات محلية ويعامل المحركات السحابية كخيار اختياري."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتتكلم فيُدرج النص في الحقل النشط؛ ووفق المطوّر يعمل نموذج الصوت على جهازك ما لم تختر مزوّدًا سحابيًا."
          }
        ],
        "items": [
          "الصيانة: صدر macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) في 30 ديسمبر 2026 وWindows 1.3.1 في 23 ديسمبر 2026؛ ولا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: النواة بترخيص GPLv3 ومجانية، وتشمل الاستخدام الداخلي في العمل وفق صفحة الأسعار؛ وتبدأ خطط Commercial من €5 شهريًا.",
          "تختلف الإصدارات: macOS 1.9.2 وWindows 1.3.1 وiOS 1.3.2 وAndroid 1.2.1.",
          "الجهة المطوّرة: يذكر الإشعار القانوني Marco Hillger في تسويتن (Zeuthen) بألمانيا مسؤولًا عن الموقع والمشروع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق TypeWhisper ولم تشغّله ولم تقِسه. ما يرد أدناه عن السرعة والدقة والخصوصية هو ما يقوله المشروع نفسه."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت TypeWhisper",
        "content": "**تغطي النواة المجانية بترخيص GPLv3 الإملاء بمحركات محلية، لكن المزامنة والتعلم من التصحيحات وAsk History تتطلب ترخيص Commercial، كما أن مثبّت Windows من GitHub غير موقّع رقميًا.**",
        "items": [
          "ما لا تبرزه الصفحة الرئيسية: وفق [صفحة الأسعار](https://www.typewhisper.com/en/pricing/) يفتح ترخيص Commercial من €5 شهريًا مزامنة القاموس والمقتطفات والتعلم من التصحيحات وAsk History؛ ويوصف الترخيص بأنه قائم على الثقة.",
          "قيد معروف: يذكر [سجل تغييرات Windows](https://www.typewhisper.com/en/changelog/) أن مثبّتات GitHub، ومنها MSI، غير موقّعة رقميًا، فقد يطلب Windows SmartScreen تأكيدًا؛ وتوصي وثائق Windows بنسخة Microsoft Store.",
          "احذر: إذا أضفت محركًا سحابيًا أو مزوّد نماذج لغوية فإن [سياسة الخصوصية](https://www.typewhisper.com/en/privacy/) تقول إن بيانات ذلك الطلب، ومنها مقتطفات Ask History، تذهب إلى ذلك المزوّد.",
          "البدائل: [Superwhisper](/ar/power-local-llm/superwhisper-review) خيار مغلق المصدر على المنصات الخمس نفسها، أو [Whispering](/ar/power-local-llm/whispering-review) بترخيص AGPL-3.0."
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "ما هو TypeWhisper؟",
        "content": [
          "**TypeWhisper تطبيق لتحويل الكلام إلى نص يُملي، وفق موقعه، في حقل النص النشط داخل أي تطبيق، ويقدّم محركات محلية وقواعد لكل تطبيق وسير عمل على الجهاز نفسه.** شعاره «Speak once. Keep writing everywhere.» ويتوفر لأنظمة macOS وWindows وiOS وiPadOS (مع تطبيق لساعة Apple Watch) وAndroid.",
          "الشيفرة منشورة على GitHub ضمن مؤسسة TypeWhisper، مع مستودعين منفصلين لـ macOS وWindows بترخيص GPL-3.0. يذكر الإشعار القانوني Marco Hillger في تسويتن بألمانيا مسؤولًا عن الموقع والمشروع، ويحمل الموقع عبارة «Made in Germany»."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**يُثبَّت TypeWhisper بتنزيل مباشر أو عبر Homebrew أو متجر، بحسب المنصة.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "Mac (macOS 14 أو أحدث)",
            "كيف تحصل عليه": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg) أو `brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "الخيار": "Windows 10 أو 11 (x64)",
            "كيف تحصل عليه": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) أو [إصدارات GitHub](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "الخيار": "iPhone وiPad (iOS 18 أو أحدث)",
            "كيف تحصل عليه": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "الخيار": "Android (Android 10 أو أحدث)",
            "كيف تحصل عليه": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[typewhisper.com](https://www.typewhisper.com/en/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "الإصدارات: macOS 1.9.2 (30 ديسمبر 2026) وWindows 1.3.1 (23 ديسمبر 2026)؛ ويعرض الموقع أيضًا iOS 1.3.2 وAndroid 1.2.1. خطط Commercial مسعّرة باليورو: Individual من €5 شهريًا وTeam من €19 شهريًا وEnterprise من €199 شهريًا، ويقول الموقع إن بإمكانك دفع أكثر من السعر المعلن."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد TypeWhisper",
        "content": [
          "**الخطوات مأخوذة من [دليل التثبيت على Mac](https://www.typewhisper.com/en/docs/mac/installation/) و[دليل البدء على Windows](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "على Mac: نزّل ملف DMG من صفحة الإصدارات أو نفّذ `brew install --cask typewhisper/tap/typewhisper`. على Windows: استخدم Microsoft Store أو مثبّت GitHub.",
          "افتح التطبيق؛ يظهر في شريط القوائم على Mac، ويبدأ معالج إعداد على Windows.",
          "نزّل نموذجًا صوتيًا محليًا (على Windows ثبّت إضافة التفريغ أولًا). تحتاج هذه الخطوة إلى الإنترنت.",
          "امنح إذن الميكروفون وحدد اختصار التسجيل. الملفات الشخصية الجديدة على Windows تستخدم Ctrl+Shift افتراضيًا.",
          "على Mac امنح إذن إمكانية الوصول ليقوم TypeWhisper باللصق، وإلا فاضغط ⌘V بنفسك.",
          "انقر داخل حقل نصي وابدأ التسجيل وتحدث ثم أوقفه."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**يُختار التعرف على الكلام ومعالجة النص كلٌّ على حدة وفق [ملف README لنسخة Mac](https://github.com/TypeWhisper/typewhisper-mac#readme).**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الكلام إلى نص (Mac)",
            "التفاصيل": "WhisperKit وParakeet وApple SpeechAnalyzer (macOS 26 أو أحدث) ومحركات أخرى"
          },
          {
            "البند": "الكلام إلى نص (Windows)",
            "التفاصيل": "إضافات تفريغ محلية منها whisper.cpp"
          },
          {
            "البند": "معالجة النص على Mac",
            "التفاصيل": "تعمل إضافة Local LLM (MLX) على Apple silicon، والموصى به Gemma 4 E2B وE4B بدقة 4 بت"
          },
          {
            "البند": "خوادم أخرى",
            "التفاصيل": "يمكن إضافة مزوّد متوافق مع OpenAI"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تنقيح الإملاء.** يحذف سير عمل كلمات الحشو أو يصحح الترقيم أو يترجم بالنموذج الذي تختاره.",
          "**تفريغ الملفات.** اسحب ملفات صوت أو فيديو أو استخدم مجلدًا مراقَبًا؛ وتُصدَّر الترجمة بصيغة SRT أو WebVTT.",
          "**الأتمتة.** تتحكم واجهة HTTP محلية وأداة سطر أوامر في التطبيق أثناء تشغيله."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**لا يُدرج النص على Mac.** تشير [صفحة حل المشكلات](https://www.typewhisper.com/en/docs/mac/troubleshooting/) إلى إذن إمكانية وصول مفقود أو قديم: احذف المدخلة وأعد التشغيل وامنحه من جديد.",
          "**أذونات معطّلة بعد إعادة التثبيت.** احذف TypeWhisper من قائمتي إمكانية الوصول والميكروفون ثم امنحه الإذن مجددًا.",
          "**توقّع اللصق التلقائي في نسخة Mac App Store.** يقول ملف README إن إصدارها 1.9.1 ينسخ الإملاء إلى الحافظة.",
          "**النسخة المحمولة لـ Windows على ذاكرة USB.** ينبه الدليل إلى أن من يفتح قرصًا بصيغة exFAT أو FAT32 يستطيع قراءة السجل والإعدادات."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "ما تحتاجه",
        "content": [
          "**تذكر وثائق Mac نظام macOS 14 أو أحدث مع 8 غيغابايت من الذاكرة كحد أدنى؛ وللمنصات الأخرى حدودها الخاصة.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Mac",
            "ما تقوله المصادر": "macOS 14.0 (Sonoma) أو أحدث؛ يُنصح بمعالج Apple silicon ويُدعم Intel؛ 8 غيغابايت ذاكرة كحد أدنى ويُنصح بـ 16 غيغابايت أو أكثر"
          },
          {
            "البند": "إضافات Mac",
            "ما تقوله المصادر": "تتطلب ميزات Apple SpeechAnalyzer وApple Intelligence نظام macOS 26 أو أحدث؛ وتتطلب ميزات Apple Translate نظام macOS 15 أو أحدث"
          },
          {
            "البند": "Windows",
            "ما تقوله المصادر": "Windows 10 (الإصدار 19041) أو 11، معمارية x64، وبيئة تشغيل .NET 11؛ وتسريع اختياري عبر NVIDIA CUDA أو Vulkan أو AMD ROCm للنماذج المحلية"
          },
          {
            "البند": "iPhone وiPad",
            "ما تقوله المصادر": "iOS أو iPadOS 18 أو أحدث؛ ويتطلب تطبيق الساعة watchOS 11 أو أحدث"
          },
          {
            "البند": "Android",
            "ما تقوله المصادر": "Android 10 أو أحدث"
          },
          {
            "البند": "القرص",
            "ما تقوله المصادر": "مساحة حرة للنماذج المحلية التي تنزّلها؛ وتُجلب داخل التطبيق"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**هذه هي الميزات التي يصفها الموقع والتوثيق.**"
        ],
        "items": [
          "**إملاء في كل مكان.** اختصار لوحة مفاتيح يُدرج الكلام في الحقل النشط مع قواعد لكل تطبيق أو موقع؛ وعلى Mac إذن إتاحة الوصول اختياري، وبدونه يذهب النص إلى الحافظة لتلصقه بـ ⌘V.",
          "**محركات محلية.** WhisperKit (نماذج Whisper، أكثر من 99 لغة) وParakeet TDT v3 (25 لغة أوروبية) وApple SpeechAnalyzer ابتداءً من macOS 26 وإضافة whisper.cpp على Windows.",
          "**سير العمل.** خطوات تحذف كلمات الحشو وتصحح علامات الترقيم وتنسّق الملاحظات وتترجم، بالنموذج اللغوي الذي تختاره.",
          "**الملفات والسجل.** تفريغ الملفات ومقاطع الفيديو مع مجلد مراقَب، وسجل قابل للبحث ومقتطفات وقاموس شخصي.",
          "**الأتمتة.** واجهة برمجية محلية وأداة سطر أوامر وSDK وإضافات منها Obsidian وMCP؛ ويحصي الموقع 64 إضافة.",
          "**الهواتف.** تطبيقات iPhone وiPad وAndroid؛ ووفق التوثيق يمكن لهاتف مقترن أن ينسخ بنماذج Mac عبر الشبكة المحلية، وهو خيار ضمن Premium."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وفق سياسة الخصوصية لا يجمع TypeWhisper قياسات عن بُعد افتراضيًا ويعالج الصوت والتفريغ ويخزنهما على جهازك؛ ولا تتلقى نقطة النهاية السحابية أو المخصصة سوى بيانات الطلبات التي ترسلها إليها.** ويسرد قسم Android محركات صوت سحابية ومزوّدي نماذج لغوية لا تعمل إلا بعد أن تختارها وتدخل مفتاح API الخاص بك.",
          "يستخدم الموقع نسخة Plausible مستضافة ذاتيًا لإحصاءات الزيارات المجمّعة، ويمكن للميزة الاختيارية «Improve TypeWhisper» إرسال تصحيحات مختارة بعد أن تراجعها وتؤكدها يدويًا. ويرسل Ask History سؤالك والمقتطفات المطابقة من سجلك إلى مزوّد النماذج اللغوية الذي تختاره؛ ولا يُرسل الصوت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال الجهة المطوّرة وليست نتائج تدقيق."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يستخدمون منصات متعددة** ويريدون تطبيق إملاء واحدًا بنواة مفتوحة المصدر لأنظمة Mac وWindows وiPhone وAndroid.",
          "**المهتمون بالخصوصية** الذين يريدون اختيار محرك محلي وإضافة مزوّد سحابي عند الحاجة فقط.",
          "**الفرق والمطورون** الذين يريدون واجهة برمجية محلية أو أداة سطر أوامر أو إعدادات مُدارة، وهي ما تصفه الوثائق لنظامي Mac وWindows."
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
          "الفرق الأهم"
        ],
        "rows": [
          {
            "التطبيق": "[Superwhisper](/ar/power-local-llm/superwhisper-review)",
            "المنصات": "Mac وWindows وLinux وiPhone وAndroid",
            "السعر / الترخيص": "خطة مجانية / Pro مدفوع، مغلق المصدر",
            "الفرق الأهم": "إملاء بنماذج على الجهاز وسحابية على خمس منصات"
          },
          {
            "التطبيق": "[Whispering](/ar/power-local-llm/whispering-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأهم": "إملاء مفتوح المصدر بنماذج محلية أو بخدمة سحابية تختارها"
          },
          {
            "التطبيق": "[MacWhisper](/ar/power-local-llm/macwhisper-review)",
            "المنصات": "Mac وiPhone وiPad",
            "السعر / الترخيص": "مجاني بخطة مدفوعة / ملكية خاصة",
            "الفرق الأهم": "تفريغ محلي بنماذج Whisper وParakeet للملفات والإملاء على أجهزة Apple"
          },
          {
            "التطبيق": "[Whisper Notes](/ar/power-local-llm/whisper-notes-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الأهم": "تفريغ بلا إنترنت على أجهزة Apple مع تمييز المتحدثين"
          }
        ],
        "note": "تفاصيل المنافسين تتغير كثيرًا؛ تأكد من السعر والترخيص والمنصات الحالية في صفحة كل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل TypeWhisper مجاني؟",
            "a": "وفق صفحة الأسعار التطبيق الأساسي مجاني ومفتوح المصدر بترخيص GPLv3، ويشمل الاستخدام الداخلي في العمل. هذا لا يُعد استشارة قانونية. وتتطلب ميزات Premium ترخيص Commercial من €5 شهريًا."
          },
          {
            "q": "هل يعمل TypeWhisper بلا إنترنت؟",
            "a": "تقول الوثائق إن محركاته المحلية تعمل بلا اتصال بعد تنزيل النموذج."
          },
          {
            "q": "أي ميزات TypeWhisper تتطلب ترخيصًا؟",
            "a": "وفق صفحة الأسعار: مزامنة القاموس والمقتطفات وLearn from Corrections وAsk History، إضافة إلى شروط غير GPL والمشتريات المؤسسية والدعم ذي الأولوية."
          },
          {
            "q": "من يطوّر TypeWhisper؟",
            "a": "يذكر الإشعار القانوني Marco Hillger في تسويتن بألمانيا مسؤولًا عن الموقع والمشروع."
          },
          {
            "q": "ما أحدث إصدار من TypeWhisper؟",
            "a": "أحدث الإصدارات المستقرة: macOS 1.9.2 الصادر في 30 ديسمبر 2026 وWindows 1.3.1 الصادر في 23 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "TypeWhisper تطبيق إملاء تتوالى إصداراته، ويستخدم وفق موقعه محركات محلية على الجهاز، ويدعم Mac وWindows وiPhone وAndroid، ويبقي نواته مجانية بترخيص GPLv3. ابدأ بالنواة المجانية ومحرك محلي، وأضف مزوّدًا سحابيًا عند الحاجة فقط. يفيدك ترخيص Commercial إذا أردت قواميس متزامنة أو تعلّمًا من التصحيحات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع TypeWhisper](https://www.typewhisper.com/en/) — ملخص المنتج والمنصات والمحركات، جرى التحقق في 26 ديسمبر 2026.",
          "[الأسعار والتراخيص](https://www.typewhisper.com/en/pricing/) — نواة GPLv3 وخطط Commercial.",
          "[سجل التغييرات](https://www.typewhisper.com/en/changelog/) — الإصدارات المستقرة وملاحظة مثبّت Windows.",
          "[سياسة الخصوصية](https://www.typewhisper.com/en/privacy/) — تدفق البيانات، آخر تحديث في ديسمبر 2026.",
          "[الإشعار القانوني](https://www.typewhisper.com/en/legal-notice/) — الجهة المسؤولة.",
          "[TypeWhisper على GitHub](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — ملاحظات إصدار macOS 1.9.2 والتنزيل."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Superwhisper](/ar/power-local-llm/superwhisper-review) — إملاء لخمس منصات بنماذج محلية وسحابية.",
          "[مراجعة Whispering](/ar/power-local-llm/whispering-review) — إملاء مجاني بترخيص AGPL لسطح المكتب.",
          "[مراجعة MacWhisper](/ar/power-local-llm/macwhisper-review) — تفريغ محلي بنماذج Whisper لأجهزة Apple.",
          "[مراجعة Whisper Notes](/ar/power-local-llm/whisper-notes-review) — تفريغ بلا إنترنت مع تمييز المتحدثين.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "TypeWhisper 评测：免费本地语音输入",
    "seoTitle": "TypeWhisper 评测：免费本地语音输入",
    "intro": "[TypeWhisper](https://www.typewhisper.com/en/) 是一款面向 macOS、Windows、iPhone、iPad 和 Android 的语音转文字应用，据其官网介绍，本地引擎在设备上运行，只有你自己添加后才会使用云服务。核心部分以 GPLv3 免费提供，部分功能需要每月 €5 起的 Commercial 许可。",
    "metaDescription": "TypeWhisper 评测：Mac 和 Windows 上使用本地引擎的免费 GPLv3 语音输入工具，开发者称无需账号。本文介绍安装步骤、下载方式和系统要求。",
    "twitterDescription": "TypeWhisper 评测：Mac 和 Windows 上使用本地引擎的免费 GPLv3 语音输入工具，开发者称无需账号。本文介绍安装步骤、下载方式和系统要求。",
    "audience": "想了解 TypeWhisper 在设备上做什么、哪些功能需要 Commercial 许可、各平台版本有何差异，以及资料中哪些内容无法确认的读者。",
    "readTime": "阅读约 7 分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypeWhisper 评测",
    "targetKeywords": [
      "typewhisper 评测",
      "typewhisper mac",
      "typewhisper windows",
      "typewhisper 价格",
      "typewhisper 离线听写",
      "typewhisper 开源",
      "typewhisper vs superwhisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**使用 TypeWhisper，可以借助运行在自己电脑上的语音引擎，在 Mac 和 Windows 的各种程序里语音输入；[开发者](https://www.typewhisper.com/en/pricing/)称这部分核心功能按 GPLv3 免费，且无需账号。** macOS 版 1.9.2 发布于 2026年12月30日；另有 iPhone、iPad 和 Android 应用，同步与从修改中学习需要 Commercial 许可。",
    "quickAnswerTop": {
      "zh": {
        "question": "TypeWhisper 会把我的声音留在设备上吗？",
        "answer": "使用本地引擎时，据其隐私政策，音频处理、转写和存储默认都在设备上完成。如果你添加并选择云引擎，该次请求的数据会发送给你选定的服务商。",
        "bullets": [
          "官网列出的本地引擎包括 WhisperKit、Parakeet TDT v3，以及 Windows 上的 whisper.cpp。",
          "据官网介绍，没有遥测，基础功能无需账户。",
          "OpenAI、Zoom Scribe 等云引擎是可选的，需要自己配置。",
          "Premium 同步和纠错学习需要每月 €5 起的 Commercial 许可。"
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
        "label": "安装 TypeWhisper 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "TypeWhisper 是什么？",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 TypeWhisper",
        "anchor": "setup"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
        "label": "配置要求",
        "anchor": "requirements"
      },
      {
        "label": "来源已证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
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
            "text": "TypeWhisper 是面向 Mac、Windows、iPhone、iPad 和 Android 的听写应用，默认使用本地引擎转写，云引擎仅为可选项。"
          },
          {
            "type": "plain-terms",
            "text": "按下快捷键说话，文字就会插入当前输入框；据开发者介绍，除非你选择云服务商，语音模型都在你自己的设备上运行。"
          }
        ],
        "items": [
          "维护情况：macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) 发布于 2026年12月30日，Windows 1.3.1 发布于 2026年12月23日，无需停更提示。",
          "许可：核心按 GPLv3 免费，定价页称也包括工作中的内部使用；Commercial 方案每月 €5 起。",
          "各平台版本不同：macOS 1.9.2、Windows 1.3.1、iOS 1.3.2、Android 1.2.1。",
          "开发者：法律声明指明德国措伊滕的 Marco Hillger 为网站和项目负责人。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、运行或测试 TypeWhisper。下文关于速度、准确度和隐私的说法均为项目自己的陈述。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 TypeWhisper 之前",
        "content": "**免费的 GPLv3 核心涵盖使用本地引擎的听写，但同步、纠错学习和 Ask History 需要 Commercial 许可，而且 GitHub 上的 Windows 安装包没有代码签名。**",
        "items": [
          "首页没有突出的内容：据[价格页](https://www.typewhisper.com/en/pricing/)，每月 €5 起的 Commercial 许可可解锁词典与片段同步、纠错学习和 Ask History；许可被描述为基于自觉。",
          "已知限制：[Windows 更新日志](https://www.typewhisper.com/en/changelog/)说明 GitHub 安装包（包括 MSI）没有代码签名，Windows SmartScreen 可能要求确认；Windows 文档推荐使用 Microsoft Store 版本。",
          "注意：如果你添加云引擎或语言模型服务商，据[隐私政策](https://www.typewhisper.com/en/privacy/)，该次请求的数据（包括 Ask History 发送的摘录）会发送给该服务商。",
          "替代方案：同样覆盖五个平台的闭源应用 [Superwhisper](/zh/power-local-llm/superwhisper-review)，或采用 AGPL-3.0 的 [Whispering](/zh/power-local-llm/whispering-review)。"
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "TypeWhisper 是什么？",
        "content": [
          "**TypeWhisper 是一款语音转文字应用，据官网介绍，可在任意应用的当前文本框中听写，并在同一设备上提供本地引擎、按应用设置的规则和工作流。** 它的口号是“Speak once. Keep writing everywhere.”，提供 macOS、Windows、iOS 和 iPadOS（含 Apple Watch 应用）以及 Android 版本。",
          "代码公开在 GitHub 的 TypeWhisper 组织下，macOS 和 Windows 各有独立仓库，均为 GPL-3.0。法律声明将德国措伊滕的 Marco Hillger 列为网站和项目的负责人，网站标有“Made in Germany”。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**TypeWhisper 按平台通过直接下载、Homebrew 或应用商店安装。**"
        ],
        "columns": [
          "方式",
          "获取方法"
        ],
        "rows": [
          {
            "方式": "Mac（macOS 14 或更高）",
            "获取方法": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg) 或 `brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "方式": "Windows 10 或 11（x64）",
            "获取方法": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) 或 [GitHub 发布页](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "方式": "iPhone 和 iPad（iOS 18 或更高）",
            "获取方法": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "方式": "Android（Android 10 或更高）",
            "获取方法": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "方式": "官网",
            "获取方法": "[typewhisper.com](https://www.typewhisper.com/en/)"
          },
          {
            "方式": "隐私政策",
            "获取方法": "[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)"
          },
          {
            "方式": "源代码",
            "获取方法": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "版本：macOS 1.9.2（2026年12月30日）、Windows 1.3.1（2026年12月23日）；官网另列出 iOS 1.3.2 和 Android 1.2.1。Commercial 方案以欧元标价：Individual 每月 €5 起、Team 每月 €19 起、Enterprise 每月 €199 起，官网称可以支付高于标价的金额。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 TypeWhisper",
        "content": [
          "**步骤依照 [Mac 安装指南](https://www.typewhisper.com/en/docs/mac/installation/)和 [Windows 入门指南](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md)。**"
        ],
        "numberedItems": [
          "Mac：从发布页下载 DMG，或运行 `brew install --cask typewhisper/tap/typewhisper`。Windows：使用 Microsoft Store 或 GitHub 发布页的安装程序。",
          "打开应用：Mac 上常驻菜单栏，Windows 上会启动设置向导。",
          "下载本地语音模型（Windows 上需先安装转写插件）。此步骤需要联网。",
          "授予麦克风权限并设置录音快捷键。Windows 新配置默认是 Ctrl+Shift。",
          "Mac 上若希望自动粘贴，请授予辅助功能权限；否则按 ⌘V。",
          "点击文本框，开始录音、说话、停止。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**据 [Mac 版 README](https://github.com/TypeWhisper/typewhisper-mac#readme)，语音识别和文本处理分开选择。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "语音转文字（Mac）",
            "说明": "WhisperKit、Parakeet、Apple SpeechAnalyzer（macOS 26 及以上）等引擎"
          },
          {
            "项目": "语音转文字（Windows）",
            "说明": "本地转写插件，包括 whisper.cpp"
          },
          {
            "项目": "Mac 上的文本处理",
            "说明": "Local LLM（MLX）插件在 Apple 芯片上运行，推荐 4 位量化的 Gemma 4 E2B 和 E4B"
          },
          {
            "项目": "其他服务器",
            "说明": "可添加 OpenAI 兼容的提供方"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**整理口述内容。**用工作流去掉口头语、修正标点，或用所选语言模型翻译。",
          "**转写文件。**拖入音频或视频，或使用监视文件夹；字幕可导出为 SRT 或 WebVTT。",
          "**自动化。**本地 HTTP API 和命令行工具可以控制运行中的应用。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**Mac 上文字没有插入。**[故障排除页](https://www.typewhisper.com/en/docs/mac/troubleshooting/)指出原因多为缺少或过期的辅助功能权限：删除条目、重启后重新授权。",
          "**重装后权限失效。**从辅助功能和麦克风列表中删除 TypeWhisper，再重新授权。",
          "**以为 Mac App Store 版会自动粘贴。**README 称其 1.9.1 版会把口述内容复制到剪贴板。",
          "**在 U 盘上使用 Windows 便携版。**指南提醒，能打开 exFAT 或 FAT32 磁盘的人都能读取历史记录和设置。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "配置要求",
        "content": [
          "**Mac 文档要求 macOS 14 或更高，内存至少 8 GB；其他平台各有自己的要求。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "Mac",
            "资料说明": "macOS 14.0（Sonoma）或更高；推荐 Apple 芯片，支持 Intel；内存至少 8 GB，推荐 16 GB 或以上"
          },
          {
            "项目": "Mac 附加功能",
            "资料说明": "Apple SpeechAnalyzer 和 Apple Intelligence 功能需要 macOS 26 或更高；Apple Translate 功能需要 macOS 15 或更高"
          },
          {
            "项目": "Windows",
            "资料说明": "Windows 10（build 19041）或 11，x64，.NET 11 运行时；本地模型可选用 NVIDIA CUDA、Vulkan 或 AMD ROCm 加速"
          },
          {
            "项目": "iPhone 和 iPad",
            "资料说明": "iOS 或 iPadOS 18 或更高；Apple Watch 应用需要 watchOS 11 或更高"
          },
          {
            "项目": "Android",
            "资料说明": "Android 10 或更高"
          },
          {
            "项目": "磁盘",
            "资料说明": "为你下载的本地模型预留空间；模型在应用内获取"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下是官网和文档介绍的功能。**"
        ],
        "items": [
          "**随处听写。** 快捷键把语音插入当前输入框，可按应用或网站设置规则；在 Mac 上辅助功能权限是可选的，不授权时文字会进入剪贴板，再按 ⌘V 粘贴。",
          "**本地引擎。** WhisperKit（Whisper 模型，99 种以上语言）、Parakeet TDT v3（25 种欧洲语言）、macOS 26 及以上的 Apple SpeechAnalyzer，以及 Windows 上的 whisper.cpp 附加组件。",
          "**工作流。** 借助你选择的语言模型，去除口头禅、修正标点、整理笔记并翻译的步骤。",
          "**文件与历史。** 带监视文件夹的文件和视频转写、可搜索的历史记录、片段和个人词典。",
          "**自动化。** 本地 API、命令行工具、SDK 和附加组件，包括 Obsidian 和 MCP；官网统计有 64 个附加组件。",
          "**手机。** iPhone、iPad 和 Android 应用；据文档，配对的手机可通过本地网络使用 Mac 的模型转写，这是 Premium 选项。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据隐私政策，TypeWhisper 默认不收集遥测，音频和转写内容在你的设备上处理和存储；云端或自定义端点只会收到你发送给它们的请求数据。** Android 部分列出了云语音引擎和语言模型服务商，只有在你选择并填入自己的 API 密钥后才会工作。",
          "网站使用自行托管的 Plausible 做聚合访问统计，可选功能“Improve TypeWhisper”只会在你审阅并手动确认后发送选定的纠错内容。Ask History 会把你的问题和历史记录中的相关摘录发送给你选择的语言模型服务商；音频不会发送。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发者的陈述，不是审计结果。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**使用多个平台的人**，想用一款核心开源的听写应用同时覆盖 Mac、Windows、iPhone 和 Android。",
          "**注重隐私的用户**，希望先选本地引擎，仅在需要时再添加云服务商。",
          "**团队和开发者**，需要文档中针对 Mac 和 Windows 描述的本地 API、命令行工具或托管设置。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Superwhisper](/zh/power-local-llm/superwhisper-review)",
            "平台": "Mac、Windows、Linux、iPhone、Android",
            "价格 / 许可": "有免费方案 / 付费 Pro，闭源",
            "主要区别": "在五个平台上使用设备端和云端模型的听写"
          },
          {
            "应用": "[Whispering](/zh/power-local-llm/whispering-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / AGPL-3.0",
            "主要区别": "开源听写，使用本地模型或你选择的云服务"
          },
          {
            "应用": "[MacWhisper](/zh/power-local-llm/macwhisper-review)",
            "平台": "Mac、iPhone、iPad",
            "价格 / 许可": "免费增值 / 专有",
            "主要区别": "在苹果设备上用本地 Whisper 和 Parakeet 转写文件并听写"
          },
          {
            "应用": "[Whisper Notes](/zh/power-local-llm/whisper-notes-review)",
            "平台": "iPhone、iPad、Mac",
            "价格 / 许可": "付费 / 闭源",
            "主要区别": "苹果设备上的离线转写，带说话人标签"
          }
        ],
        "note": "竞品信息经常变化，请在各应用自己的页面上确认当前价格、许可和平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "TypeWhisper 免费吗？",
            "a": "据价格页，基础应用以 GPLv3 免费开源，也包括工作中的内部使用。这不构成法律建议。Premium 功能需要每月 €5 起的 Commercial 许可。"
          },
          {
            "q": "TypeWhisper 能离线使用吗？",
            "a": "文档说，本地引擎在模型下载后可离线工作。"
          },
          {
            "q": "TypeWhisper 的哪些功能需要许可？",
            "a": "据价格页：词典和片段同步、Learn from Corrections 和 Ask History，以及非 GPL 条款、采购和优先支持。"
          },
          {
            "q": "谁开发 TypeWhisper？",
            "a": "法律声明将 德国措伊滕的 Marco Hillger 列为网站和项目的负责人。"
          },
          {
            "q": "TypeWhisper 的最新版本是什么？",
            "a": "最新稳定版为 2026年12月30日发布的 macOS 1.9.2 和 2026年12月23日发布的 Windows 1.3.1。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "TypeWhisper 是一款更新频繁的语音输入应用。据官网，它在设备上使用本地引擎，支持 Mac、Windows、iPhone 和 Android，核心按 GPLv3 免费。建议先用免费核心和本地引擎，需要时再添加云服务。想同步词典或让它从修改中学习，可购买 Commercial 许可。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[TypeWhisper 官网](https://www.typewhisper.com/en/) — 产品概述、平台与引擎，核对于 2026 年 12 月 26 日。",
          "[价格与许可](https://www.typewhisper.com/en/pricing/) — GPLv3 核心与 Commercial 套餐。",
          "[更新日志](https://www.typewhisper.com/en/changelog/) — 稳定版本和 Windows 安装包说明。",
          "[隐私政策](https://www.typewhisper.com/en/privacy/) — 数据流向，最后更新于 2026 年 12 月。",
          "[法律声明](https://www.typewhisper.com/en/legal-notice/) — 负责人。",
          "[GitHub 上的 TypeWhisper](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — macOS 1.9.2 发布说明和下载。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Superwhisper 评测](/zh/power-local-llm/superwhisper-review) — 覆盖五个平台、使用本地和云端模型的听写。",
          "[Whispering 评测](/zh/power-local-llm/whispering-review) — 采用 AGPL 的免费桌面听写。",
          "[MacWhisper 评测](/zh/power-local-llm/macwhisper-review) — 面向苹果设备的本地 Whisper 转写。",
          "[Whisper Notes 评测](/zh/power-local-llm/whisper-notes-review) — 带说话人标签的离线转写。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    "title": "TypeWhisper 리뷰: Mac·Windows 로컬 음성 입력",
    "seoTitle": "TypeWhisper 리뷰: Mac·Windows 로컬 음성 입력",
    "intro": "[TypeWhisper](https://www.typewhisper.com/en/)는 macOS, Windows, iPhone, iPad, Android용 음성 받아쓰기 앱으로, 공식 사이트에 따르면 로컬 엔진을 기기에서 실행하며 사용자가 직접 추가하기 전에는 클라우드를 쓰지 않습니다. 코어는 GPLv3로 무료이고, 일부 기능은 월 €5부터의 Commercial 라이선스가 필요합니다.",
    "metaDescription": "TypeWhisper 리뷰: Mac과 Windows에서 로컬 엔진으로 쓰는 무료 GPLv3 음성 입력. 개발자에 따르면 계정이 필요 없습니다. 설정, 다운로드, 요구 사항.",
    "twitterDescription": "TypeWhisper 리뷰: Mac과 Windows에서 로컬 엔진으로 쓰는 무료 GPLv3 음성 입력. 개발자에 따르면 계정이 필요 없습니다. 설정, 다운로드, 요구 사항.",
    "audience": "TypeWhisper가 기기에서 무엇을 하는지, 어떤 기능에 Commercial 라이선스가 필요한지, 플랫폼별 버전이 어떻게 다른지, 출처로 확인하지 못한 내용이 무엇인지 알고 싶은 사람.",
    "readTime": "7분 소요",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "TypeWhisper 리뷰",
    "targetKeywords": [
      "typewhisper 리뷰",
      "typewhisper mac",
      "typewhisper windows",
      "typewhisper 가격",
      "typewhisper 오프라인 받아쓰기",
      "typewhisper 오픈소스",
      "typewhisper vs superwhisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac",
      "Windows PC",
      "iPhone",
      "Android phone"
    ],
    "leadAnswerBlock": "**TypeWhisper는 내 컴퓨터에서 실행되는 음성 인식 엔진으로 Mac과 Windows의 앱에 받아쓰기를 할 수 있으며, [개발자](https://www.typewhisper.com/en/pricing/)에 따르면 이 핵심 기능은 GPLv3로 무료이고 계정이 필요 없습니다.** macOS 1.9.2는 2026년 12월 30일에 나왔습니다. iPhone, iPad, Android 앱도 있으며 동기화와 수정 학습에는 Commercial 라이선스가 필요합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "TypeWhisper는 내 목소리를 기기 안에 두나요?",
        "answer": "로컬 엔진을 쓰면 개인정보 처리방침에 따라 음성 처리, 전사, 저장이 기본적으로 기기에서 이루어집니다. 클라우드 엔진을 추가하고 선택하면 그 요청의 데이터가 선택한 사업자에게 전송됩니다.",
        "bullets": [
          "공식 사이트가 든 로컬 엔진에는 WhisperKit, Parakeet TDT v3, Windows의 whisper.cpp가 있습니다.",
          "공식 사이트에 따르면 텔레메트리가 없고 기본 기능에는 계정이 필요 없습니다.",
          "OpenAI, Zoom Scribe 같은 클라우드 엔진은 선택 사항이며 직접 설정해야 합니다.",
          "Premium 동기화와 교정 학습에는 월 €5부터의 Commercial 라이선스가 필요합니다."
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
        "label": "TypeWhisper를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "TypeWhisper란?",
        "anchor": "what-is-typewhisper"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "TypeWhisper 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "필요한 사양",
        "anchor": "requirements"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보 보호",
        "anchor": "privacy"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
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
            "text": "TypeWhisper는 Mac, Windows, iPhone, iPad, Android용 받아쓰기 앱으로, 기본적으로 로컬 엔진으로 전사하고 클라우드 엔진은 선택 사항입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 말하면 활성 입력란에 텍스트가 들어갑니다. 개발사에 따르면 클라우드 사업자를 고르지 않는 한 음성 모델은 사용자의 기기에서 실행됩니다."
          }
        ],
        "items": [
          "유지 관리: macOS [1.9.2](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2)는 2026년 12월 30일, Windows 1.3.1은 2026년 12월 23일에 나왔습니다. 방치 경고는 해당하지 않습니다.",
          "라이선스: 코어는 GPLv3로 무료이며 가격 페이지에 따르면 업무상 내부 사용도 포함됩니다. Commercial 요금제는 월 €5부터입니다.",
          "버전은 플랫폼마다 다릅니다: macOS 1.9.2, Windows 1.3.1, iOS 1.3.2, Android 1.2.1.",
          "개발자: 법적 고지에는 독일 초이텐의 Marco Hillger가 사이트와 프로젝트 책임자로 적혀 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 TypeWhisper를 설치하거나 실행하거나 측정하지 않았습니다. 아래의 속도, 정확도, 개인정보 관련 설명은 프로젝트 측 주장입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TypeWhisper를 설치하기 전에",
        "content": "**무료 GPLv3 코어는 로컬 엔진을 쓴 받아쓰기를 다루지만, 동기화, 교정 학습, Ask History에는 Commercial 라이선스가 필요하고 GitHub의 Windows 설치 파일에는 코드 서명이 없습니다.**",
        "items": [
          "첫 화면이 앞세우지 않는 점: [가격 페이지](https://www.typewhisper.com/en/pricing/)에 따르면 월 €5부터의 Commercial 라이선스로 사전과 스니펫 동기화, 교정 학습, Ask History를 쓸 수 있으며, 라이선스는 양심에 맡기는 방식이라고 설명합니다.",
          "알려진 제한: [Windows 변경 내역](https://www.typewhisper.com/en/changelog/)은 MSI를 포함한 GitHub 설치 파일에 코드 서명이 없어 Windows SmartScreen이 확인을 요구할 수 있다고 밝히며, Windows 문서는 Microsoft Store 버전을 권합니다.",
          "주의: 클라우드 엔진이나 언어 모델 사업자를 추가하면 [개인정보 처리방침](https://www.typewhisper.com/en/privacy/)에 따라 Ask History가 보내는 발췌를 포함한 그 요청의 데이터가 해당 사업자에게 전송됩니다.",
          "대안: 같은 다섯 플랫폼에서 쓰는 비공개 소스 앱 [Superwhisper](/ko/power-local-llm/superwhisper-review), 또는 AGPL-3.0의 [Whispering](/ko/power-local-llm/whispering-review)."
        ]
      },
      "overview": {
        "id": "what-is-typewhisper",
        "title": "TypeWhisper란?",
        "content": [
          "**TypeWhisper는 공식 사이트에 따르면 모든 앱의 활성 입력란에 받아쓰기를 입력하고, 같은 기기에서 로컬 엔진, 앱별 규칙, 워크플로를 제공하는 음성 인식 앱입니다.** 슬로건은 “Speak once. Keep writing everywhere.”이며 macOS, Windows, iOS와 iPadOS(Apple Watch 앱 포함), Android용으로 나옵니다.",
          "코드는 GitHub의 TypeWhisper 조직에 공개되어 있고 macOS와 Windows는 별도 저장소로 GPL-3.0입니다. 법적 고지는 독일 초이텐의 Marco Hillger를 사이트와 프로젝트의 책임자로 밝히며, 사이트에는 “Made in Germany”라고 표시되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**TypeWhisper는 플랫폼에 따라 직접 다운로드, Homebrew, 스토어로 설치합니다.**"
        ],
        "columns": [
          "방법",
          "입수 방법"
        ],
        "rows": [
          {
            "방법": "Mac(macOS 14 이상)",
            "입수 방법": "[TypeWhisper-v1.9.2.dmg](https://github.com/TypeWhisper/typewhisper-mac/releases/download/v1.9.2/TypeWhisper-v1.9.2.dmg) 또는 `brew install --cask typewhisper/tap/typewhisper`"
          },
          {
            "방법": "Windows 10 또는 11(x64)",
            "입수 방법": "[Microsoft Store](https://apps.microsoft.com/detail/9pf42zcr0jr0) 또는 [GitHub 릴리스](https://github.com/TypeWhisper/typewhisper-win/releases)"
          },
          {
            "방법": "iPhone과 iPad(iOS 18 이상)",
            "입수 방법": "[App Store](https://apps.apple.com/us/app/typewhisper-app/id6759319267)"
          },
          {
            "방법": "Android(Android 10 이상)",
            "입수 방법": "[Google Play](https://play.google.com/store/apps/details?id=com.typewhisper.android)"
          },
          {
            "방법": "공식 사이트",
            "입수 방법": "[typewhisper.com](https://www.typewhisper.com/en/)"
          },
          {
            "방법": "개인정보 처리방침",
            "입수 방법": "[typewhisper.com/en/privacy](https://www.typewhisper.com/en/privacy/)"
          },
          {
            "방법": "소스 코드",
            "입수 방법": "[github.com/TypeWhisper](https://github.com/TypeWhisper)"
          }
        ],
        "note": "버전: macOS 1.9.2(2026년 12월 30일), Windows 1.3.1(2026년 12월 23일). 웹사이트에는 iOS 1.3.2와 Android 1.2.1도 있습니다. Commercial 요금제는 유로로 표시됩니다. Individual 월 €5부터, Team 월 €19부터, Enterprise 월 €199부터이며 표시 가격보다 더 낼 수 있다고 안내합니다."
      },
      "setup": {
        "id": "setup",
        "title": "TypeWhisper 설정 방법",
        "content": [
          "**순서는 [Mac 설치 안내](https://www.typewhisper.com/en/docs/mac/installation/)와 [Windows 시작 안내](https://github.com/TypeWhisper/typewhisper-win/blob/main/docs/GETTING-STARTED.md)를 따릅니다.**"
        ],
        "numberedItems": [
          "Mac: 릴리스 페이지에서 DMG를 받거나 `brew install --cask typewhisper/tap/typewhisper`를 실행합니다. Windows: Microsoft Store 또는 GitHub 설치 파일을 사용합니다.",
          "앱을 엽니다. Mac에서는 메뉴 막대에 있고 Windows에서는 설정 마법사가 시작됩니다.",
          "로컬 음성 모델을 내려받습니다(Windows는 먼저 전사 플러그인 설치). 이 단계에는 인터넷이 필요합니다.",
          "마이크 권한을 허용하고 녹음 단축키를 정합니다. Windows 새 프로필의 기본값은 Ctrl+Shift입니다.",
          "Mac에서 자동 붙여넣기를 원하면 손쉬운 사용 권한을 허용하고, 아니면 ⌘V를 누릅니다.",
          "입력란을 클릭하고 녹음을 시작해 말한 뒤 멈춥니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**[Mac README](https://github.com/TypeWhisper/typewhisper-mac#readme)에 따르면 음성 인식과 텍스트 처리는 따로 고릅니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "음성 인식(Mac)",
            "내용": "WhisperKit, Parakeet, Apple SpeechAnalyzer(macOS 26 이상) 등의 엔진"
          },
          {
            "항목": "음성 인식(Windows)",
            "내용": "whisper.cpp를 포함한 로컬 전사 플러그인"
          },
          {
            "항목": "Mac의 텍스트 처리",
            "내용": "Local LLM(MLX) 플러그인은 Apple 실리콘에서 실행되며 4비트 Gemma 4 E2B·E4B를 권장합니다"
          },
          {
            "항목": "기타 서버",
            "내용": "OpenAI 호환 제공자를 추가할 수 있습니다"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**받아쓰기 다듬기.** 워크플로가 군말을 지우고 문장 부호를 고치거나 선택한 언어 모델로 번역합니다.",
          "**파일 전사.** 오디오나 영상을 끌어다 놓거나 감시 폴더를 씁니다. 자막은 SRT나 WebVTT로 내보냅니다.",
          "**자동화.** 로컬 HTTP API와 명령줄 도구로 실행 중인 앱을 제어합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Mac에서 글자가 입력되지 않음.** [문제 해결 페이지](https://www.typewhisper.com/en/docs/mac/troubleshooting/)는 손쉬운 사용 권한이 없거나 오래된 경우를 꼽습니다. 항목을 지우고 다시 시작한 뒤 허용하세요.",
          "**재설치 후 권한이 작동하지 않음.** 손쉬운 사용과 마이크 목록에서 TypeWhisper를 지우고 다시 허용합니다.",
          "**Mac App Store 버전에서 자동 붙여넣기 기대.** README에 따르면 이 버전 1.9.1은 받아쓴 내용을 클립보드에 복사합니다.",
          "**Windows 휴대용 버전을 USB에서 사용.** 안내는 exFAT나 FAT32 드라이브를 열 수 있는 사람은 기록과 설정을 읽을 수 있다고 경고합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "필요한 사양",
        "content": [
          "**Mac 문서는 macOS 14 이상과 최소 8GB RAM을 요구하며, 다른 플랫폼은 각자의 조건을 제시합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "Mac",
            "출처의 설명": "macOS 14.0(Sonoma) 이상. Apple silicon 권장, Intel 지원. RAM 최소 8GB, 16GB 이상 권장"
          },
          {
            "항목": "Mac 추가 기능",
            "출처의 설명": "Apple SpeechAnalyzer와 Apple Intelligence 기능은 macOS 26 이상, Apple Translate 기능은 macOS 15 이상 필요"
          },
          {
            "항목": "Windows",
            "출처의 설명": "Windows 10(빌드 19041) 또는 11, x64, .NET 11 런타임. 로컬 모델용 NVIDIA CUDA, Vulkan, AMD ROCm 가속은 선택 사항"
          },
          {
            "항목": "iPhone과 iPad",
            "출처의 설명": "iOS 또는 iPadOS 18 이상. Apple Watch 앱은 watchOS 11 이상 필요"
          },
          {
            "항목": "Android",
            "출처의 설명": "Android 10 이상"
          },
          {
            "항목": "디스크",
            "출처의 설명": "내려받는 로컬 모델을 위한 여유 공간. 모델은 앱 안에서 받습니다"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**웹사이트와 문서가 설명하는 기능입니다.**"
        ],
        "items": [
          "**어디서나 받아쓰기.** 단축키로 활성 입력란에 음성을 입력하며 앱별 또는 웹사이트별 규칙을 둘 수 있습니다. Mac에서는 손쉬운 사용 권한이 선택 사항이고, 없으면 텍스트가 클립보드로 가서 ⌘V로 붙여 넣습니다.",
          "**로컬 엔진.** WhisperKit(Whisper 모델, 99개 이상 언어), Parakeet TDT v3(유럽 25개 언어), macOS 26 이상의 Apple SpeechAnalyzer, Windows용 whisper.cpp 애드온.",
          "**워크플로.** 선택한 언어 모델로 군말 제거, 문장부호 교정, 메모 서식 정리, 번역을 하는 단계.",
          "**파일과 기록.** 감시 폴더가 있는 파일·동영상 전사, 검색 가능한 기록, 스니펫, 개인 사전.",
          "**자동화.** 로컬 API, 명령줄 도구, SDK, Obsidian과 MCP를 포함한 애드온. 사이트는 애드온을 64개로 집계합니다.",
          "**스마트폰.** iPhone, iPad, Android 앱. 문서에 따르면 페어링한 스마트폰은 로컬 네트워크로 Mac의 모델을 써서 전사할 수 있으며 이는 Premium 옵션입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**개인정보 처리방침에 따르면 TypeWhisper는 기본적으로 텔레메트리를 수집하지 않으며 음성과 전사를 기기에서 처리·저장합니다. 클라우드나 사용자 지정 엔드포인트는 사용자가 보낸 요청의 데이터만 받습니다.** Android 항목은 사용자가 선택하고 자신의 API 키를 입력해야만 작동하는 클라우드 음성 엔진과 언어 모델 사업자를 나열합니다.",
          "사이트는 집계용 방문 통계에 자체 운영하는 Plausible을 쓰며, 선택 기능 “Improve TypeWhisper”는 사용자가 검토하고 수동으로 확인한 교정만 보낼 수 있습니다. Ask History는 질문과 기록의 관련 발췌를 사용자가 고른 언어 모델 사업자에게 보내며 음성은 보내지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 주장이며 감사 결과가 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**여러 플랫폼을 쓰는 사람**으로, 오픈소스 코어를 가진 받아쓰기 앱 하나로 Mac, Windows, iPhone, Android를 모두 쓰고 싶은 사람.",
          "**개인정보를 중시하는 사용자**로, 로컬 엔진을 고르고 필요할 때만 클라우드 사업자를 추가하고 싶은 사람.",
          "**팀과 개발자**로, 문서가 Mac과 Windows에 대해 설명하는 로컬 API, 명령줄 도구, 관리형 설정이 필요한 사람."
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
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Superwhisper](/ko/power-local-llm/superwhisper-review)",
            "플랫폼": "Mac, Windows, Linux, iPhone, Android",
            "가격 / 라이선스": "무료 플랜 / 유료 Pro, 비공개 소스",
            "핵심 차이": "다섯 플랫폼에서 기기 내 모델과 클라우드 모델을 쓰는 받아쓰기"
          },
          {
            "앱": "[Whispering](/ko/power-local-llm/whispering-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "핵심 차이": "로컬 모델 또는 원하는 클라우드 서비스를 쓰는 오픈소스 받아쓰기"
          },
          {
            "앱": "[MacWhisper](/ko/power-local-llm/macwhisper-review)",
            "플랫폼": "Mac, iPhone, iPad",
            "가격 / 라이선스": "프리미엄 모델 / 독점",
            "핵심 차이": "Apple 기기에서 파일과 받아쓰기를 로컬 Whisper와 Parakeet으로 전사"
          },
          {
            "앱": "[Whisper Notes](/ko/power-local-llm/whisper-notes-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "핵심 차이": "Apple 기기의 오프라인 전사, 화자 레이블 포함"
          }
        ],
        "note": "경쟁 앱 정보는 자주 바뀌므로 가격, 라이선스, 플랫폼은 각 앱의 공식 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "TypeWhisper는 무료인가요?",
            "a": "가격 페이지에 따르면 기본 앱은 GPLv3의 무료 오픈소스이며 직장 내 사용도 포함됩니다. 법률 자문이 아닙니다. Premium 기능에는 월 €5부터의 Commercial 라이선스가 필요합니다."
          },
          {
            "q": "TypeWhisper는 오프라인에서 작동하나요?",
            "a": "문서에 따르면 로컬 엔진은 모델을 내려받은 뒤 오프라인에서 작동합니다."
          },
          {
            "q": "TypeWhisper의 어떤 기능에 라이선스가 필요한가요?",
            "a": "가격 페이지에 따르면 사전과 스니펫 동기화, Learn from Corrections, Ask History, 그리고 비GPL 조건, 조달, 우선 지원입니다."
          },
          {
            "q": "TypeWhisper는 누가 만드나요?",
            "a": "법적 고지는 독일 초이텐의 Marco Hillger를 사이트와 프로젝트의 책임자로 밝힙니다."
          },
          {
            "q": "TypeWhisper의 최신 버전은 무엇인가요?",
            "a": "최신 안정 버전은 2026년 12월 30일에 나온 macOS 1.9.2와 2026년 12월 23일에 나온 Windows 1.3.1입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "TypeWhisper는 업데이트가 활발한 받아쓰기 앱입니다. 웹사이트에 따르면 기기의 로컬 엔진을 사용하고 Mac, Windows, iPhone, Android를 지원하며 코어는 GPLv3로 무료입니다. 무료 코어와 로컬 엔진으로 시작하고 필요할 때만 클라우드를 추가하세요. 사전 동기화나 수정 학습이 필요하면 Commercial 라이선스가 유용합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[TypeWhisper 공식 사이트](https://www.typewhisper.com/en/) — 제품 개요, 플랫폼, 엔진(2026년 12월 26일 확인).",
          "[가격과 라이선스](https://www.typewhisper.com/en/pricing/) — GPLv3 코어와 Commercial 플랜.",
          "[변경 내역](https://www.typewhisper.com/en/changelog/) — 안정 버전과 Windows 설치 파일 안내.",
          "[개인정보 처리방침](https://www.typewhisper.com/en/privacy/) — 데이터 흐름, 마지막 업데이트 2026년 12월.",
          "[법적 고지](https://www.typewhisper.com/en/legal-notice/) — 책임자.",
          "[GitHub의 TypeWhisper](https://github.com/TypeWhisper/typewhisper-mac/releases/tag/v1.9.2) — macOS 1.9.2 릴리스 노트와 다운로드."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Superwhisper 리뷰](/ko/power-local-llm/superwhisper-review) — 로컬 모델과 클라우드 모델을 쓰는 다섯 플랫폼용 받아쓰기.",
          "[Whispering 리뷰](/ko/power-local-llm/whispering-review) — AGPL 라이선스의 무료 데스크톱 받아쓰기.",
          "[MacWhisper 리뷰](/ko/power-local-llm/macwhisper-review) — Apple 기기용 로컬 Whisper 전사.",
          "[Whisper Notes 리뷰](/ko/power-local-llm/whisper-notes-review) — 화자 레이블이 있는 오프라인 전사.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  }
}
