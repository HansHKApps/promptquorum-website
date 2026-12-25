// Blitztext Review (cmagnussen/blitztext-app, Blackboat Internet GmbH) — slug blitztext-review
// Sources read 2026-12-25, no hands-on testing: blitztext.de (home, FAQ, Windows download page), github.com/cmagnussen/blitztext-app (README, docs/privacy.md, LICENSE MIT,
// GitHub API releases/commits), App Store listing id6762252905, blackboat.com impressum and datenschutz. Mac release 1.21.1 published 2026-12-18; last commit 2026-12-25.
// Free; no prices, so no currency localisation. HQ DE (Blackboat imprint, Hamburg). Stale warning OFF.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://blitztext.de/",
    "nugget": {
      "angle": "local writing modes need macOS 26",
      "fact": "The FAQ says the writing modes run locally with Apple Intelligence from macOS 26; without it you enter your own model provider or use plain dictation.",
      "sourceUrl": "https://blitztext.de/#faq",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Blitztext Review: Local Writing Modes Need macOS 26",
    "seoTitle": "Blitztext Review: Local Writing Modes Need macOS 26",
    "intro": "[Blitztext](https://blitztext.de/) is a free, MIT-licensed dictation app from Blackboat Internet GmbH of Hamburg for Mac and iPhone, with a Windows beta. This review is based on its website, its [repository](https://github.com/cmagnussen/blitztext-app), the App Store listing and Blackboat’s imprint and privacy policy, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Blitztext is a free, MIT-licensed dictation app for Mac and iPhone. Its AI writing modes run locally only with Apple Intelligence on macOS 26 or later.",
    "twitterDescription": "Blitztext review: free dictation for Mac and iPhone from Blackboat. Local writing modes need Apple Intelligence on macOS 26; otherwise you add a provider.",
    "audience": "Mac and iPhone users who want free, open-source dictation and want to know what the AI writing modes need before installing.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "blitztext",
    "targetKeywords": [
      "blitztext",
      "blitztext review",
      "blitztext app",
      "blitztext mac dictation",
      "blitztext windows beta"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**Blitztext is a free dictation app for Mac and iPhone, plus a Windows beta: you hold a shortcut, speak, release it, and the text appears at the cursor.** **According to its [FAQ](https://blitztext.de/#faq), the AI writing modes run locally only with Apple Intelligence on macOS 26 or later; otherwise you add your own model provider or stay with plain dictation.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Blitztext keep my voice on my device?",
        "answer": "According to the maker, yes: the [privacy notes](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) say speech recognition runs on your Mac or iPhone and that Blitztext has no backend. Models are downloaded from Hugging Face, the update check goes to GitHub, and a model provider you add yourself receives the recognized text, not audio.",
        "bullets": [
          "Free and MIT-licensed for the Mac app, per the website; the Windows beta code is not public.",
          "Mac: macOS 14 or later; iPhone: iOS 18 or later; Windows beta: Windows 11 24H2.",
          "Latest Mac release read: 1.21.1, published on 18 December 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Blitztext",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Blitztext?",
        "anchor": "what-is-blitztext"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features According to the Maker",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Permissions",
        "anchor": "privacy"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "Blitztext is a free dictation app for Mac and iPhone from Blackboat that, per the maker, transcribes on the device with Parakeet or Whisper models."
          },
          {
            "type": "plain-terms",
            "text": "You hold a shortcut such as fn + Shift, speak, and release; the text is pasted at the cursor. Three more modes rewrite the text, calm it down or add emojis."
          }
        ],
        "items": [
          "Mac release [1.21.1](https://github.com/cmagnussen/blitztext-app/releases) was published on 18 December 2026 and a fix was merged on 25 December 2026, so no stale-project warning applies.",
          "License: [MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE) for the Mac app code; the website says there is no subscription, account or Pro version.",
          "Writing modes: local only with Apple Intelligence on macOS 26 or later, per the FAQ.",
          "Company: Blackboat Internet GmbH, Hamburg, Germany, per its imprint."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, repository, App Store listing and privacy notes. PromptQuorum has not installed, run or benchmarked Blitztext; accuracy and speed are unverified."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Blitztext",
        "content": "**Check the macOS version and the platform before you install.**",
        "items": [
          "The [FAQ](https://blitztext.de/#faq) says the writing modes run locally with Apple Intelligence from macOS 26; without it you enter your own model provider, which then receives the recognized text, or you use plain dictation.",
          "The Windows version is a first beta that only dictates; the [site](https://blitztext.de/download/windows) says its code is not in the public repository and that it needs Windows 11 24H2 on x64 and about 3 GB of free space. The site lists Windows 10 as not supported.",
          "Meetings are marked beta, need Apple Silicon, and the local language model for meetings needs at least 16 GB of memory, according to the FAQ; the maker asks you to get everyone’s consent before recording.",
          "The site calls Blitztext a learning project with no warranty and no promised support. It still describes the interface as German, while the 1.21 release notes say English was added."
        ],
        "note": "Read on 25 December 2026; none of this was tested by PromptQuorum."
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "What Is Blitztext?",
        "content": [
          "**Blitztext is a dictation app with four modes: verbatim text, a written-out version, a calmer version and a version with emojis added.** Each mode has its own shortcut, and the mode can be set per app or website. It lives in the Mac menu bar; the iPhone app adds its own dictation keyboard.",
          "Blackboat Internet GmbH publishes it as a project of its own, and the [imprint](https://www.blackboat.com/impressum) names Hamburg as the company’s seat. Other apps and forks with similar names, such as community ports for Windows and Linux, are not from Blackboat, according to the site."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**On a Mac you unpack the release archive and move the app to Applications; on the iPhone you use the App Store.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS 14+",
            "How to get it": "Blitztext-macOS-1.21.1-57-download.zip from the [releases page](https://github.com/cmagnussen/blitztext-app/releases); unpack it and move Blitztext.app to Applications"
          },
          {
            "Option": "iPhone, iOS 18+",
            "How to get it": "[Blitztext by Blackboat](https://apps.apple.com/us/app/blitztext-by-blackboat/id6762252905) in the App Store"
          },
          {
            "Option": "Windows 11 24H2 (beta)",
            "How to get it": "[Download page](https://blitztext.de/download/windows); dictation only"
          },
          {
            "Option": "Website",
            "How to get it": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Blackboat privacy policy](https://www.blackboat.com/datenschutz) and the [app privacy notes](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Source code",
            "How to get it": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app), MIT"
          }
        ],
        "note": "The Mac archive is signed and notarized by Apple, according to the release notes. Parakeet Ultra runs on every Mac, while Whisper needs Apple Silicon, per the FAQ."
      },
      "features": {
        "id": "key-features",
        "title": "Features According to the Maker",
        "content": [
          "**Each point comes from the website, the repository and the App Store listing; none was tested.**"
        ],
        "items": [
          "**Four modes.** Verbatim dictation, a written-out version, a calmer version and a version with emojis, with a style (formal, neutral or casual) and custom instructions.",
          "**Speech models.** Parakeet Ultra covers 25 European languages and Whisper about 100, according to the FAQ; models are downloaded once.",
          "**Meetings (beta).** Records a room or an online call, detects who is speaking and writes a summary with decisions and to-dos; the recording is deleted afterwards, per the site.",
          "**Dictionary and replacements.** Fixed spellings for names and terms, and voice messages can be dropped onto the app to get text.",
          "**iPhone.** Same modes and an own dictation keyboard, with recognition on the phone, per the site.",
          "**Windows beta.** Dictation with Parakeet Ultra (2.5 GB) or Cohere Transcribe 2 Nano (646 MB); modes, meetings and the dictionary are not in yet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Permissions",
        "content": [
          "**According to the maker, Blitztext has no account, no analytics and no backend; speech recognition, the Apple Intelligence writing modes and meetings run on your device.** The [privacy notes](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) list what leaves it: model downloads from Hugging Face, an update check against GitHub that can be switched off, and an optional model provider you enter yourself, which receives the recognized text but not audio.",
          "On Windows, the beta also downloads the installer and checks for updates through the maker’s own server about once a day, which can be switched off. A dictation tool reads what you say into any app; ask everyone before recording a meeting, as the maker also advises."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements. PromptQuorum did not inspect the code or the network traffic."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy and speed.** No dictation was run, so we cannot say how well either speech model performs.",
          "**Privacy statements.** The no-telemetry and no-audio-leaves statements were not checked against network traffic.",
          "**Windows beta.** Its code is not public, so its behavior cannot be read in the repository."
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
            "App": "[FluidVoice](/power-local-llm/fluidvoice-review)",
            "Platforms": "Mac",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Free Mac dictation app with on-device speech models and optional local text cleanup"
          },
          {
            "App": "[VoiceInk](/power-local-llm/voiceink-review)",
            "Platforms": "Mac",
            "Price / license": "Paid, one-time / GPL-3.0 source",
            "Key difference": "Mac dictation with local models and a one-time price"
          },
          {
            "App": "[OpenWhispr](/power-local-llm/openwhispr-review)",
            "Platforms": "Windows, Mac, Linux, iPhone",
            "Price / license": "Freemium / MIT",
            "Key difference": "Dictation and meeting notes on more platforms; paid plans add cloud features"
          }
        ],
        "note": "Check current license and platforms on each project’s own page; none of these was tested side by side."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Blitztext free?",
            "a": "Yes, according to the FAQ: free and open source under the MIT license, with no subscription, account or Pro version; a model provider you add yourself bills you separately."
          },
          {
            "q": "Does Blitztext work on Windows?",
            "a": "Only as a first beta that dictates and nothing more, for Windows 11 24H2 on x64, per the site; for Windows 10, Blackboat points to a community port it does not maintain."
          },
          {
            "q": "Which languages does Blitztext understand?",
            "a": "The FAQ says Parakeet Ultra recognizes 25 European languages, including German and English, and Whisper about 100. PromptQuorum did not test accuracy."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Blitztext suits Mac and iPhone users who want free, open-source dictation from a named German company and accept that the local AI writing modes need Apple Intelligence on macOS 26 or a provider of their own.",
          "The reservations: PromptQuorum did not test it, the Windows beta only dictates and its code is closed, meetings are beta, and the maker offers no warranty or promised support."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Blitztext website](https://blitztext.de/) — features, FAQ, privacy and downloads, read 25 December 2026.",
          "[App privacy notes](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — what stays on the device and what leaves it, read 25 December 2026.",
          "[GitHub repository](https://github.com/cmagnussen/blitztext-app) — code and MIT license, read 25 December 2026.",
          "[Releases](https://github.com/cmagnussen/blitztext-app/releases) — Mac version 1.21.1 and install steps, read 25 December 2026.",
          "[App Store listing](https://apps.apple.com/us/app/blitztext-by-blackboat/id6762252905) — iPhone app and seller, read 25 December 2026.",
          "[Blackboat imprint](https://www.blackboat.com/impressum) — company and seat, read 25 December 2026.",
          "[Blackboat privacy policy](https://www.blackboat.com/datenschutz) — company privacy policy, read 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[FluidVoice Review](/power-local-llm/fluidvoice-review) — a free Mac dictation app.",
          "[VoiceInk Review](/power-local-llm/voiceink-review) — Mac dictation with a one-time price.",
          "[OpenWhispr Review](/power-local-llm/openwhispr-review) — dictation and meeting notes on several platforms.",
          "[Local LLM Voice and Audio Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Local LLM Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Blitztext Review: Local Writing Modes Need macOS 26",
      "description": "Blitztext is a free, MIT-licensed dictation app for Mac and iPhone. Its AI writing modes run locally only with Apple Intelligence on macOS 26 or later.",
      "url": "https://www.promptquorum.com/power-local-llm/blitztext-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Blitztext"
        },
        {
          "@type": "Thing",
          "name": "Local speech-to-text dictation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/blitztext-review"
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
          "name": "Blitztext Review",
          "item": "https://www.promptquorum.com/power-local-llm/blitztext-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Blitztext im Check: Schreib-Modi brauchen macOS 26",
    "seoTitle": "Blitztext im Check: Schreib-Modi brauchen macOS 26",
    "intro": "[Blitztext](https://blitztext.de/) ist eine kostenlose Diktier-App unter MIT-Lizenz der Blackboat Internet GmbH aus Hamburg für Mac und iPhone, mit einer Windows-Beta. Diese Übersicht stützt sich auf die Website, das [Repository](https://github.com/cmagnussen/blitztext-app), den App-Store-Eintrag sowie Impressum und Datenschutzerklärung von Blackboat, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Blitztext ist eine kostenlose Diktier-App (MIT) für Mac und iPhone. Die KI-Schreib-Modi laufen nur mit Apple Intelligence ab macOS 26 lokal auf dem Gerät.",
    "twitterDescription": "Blitztext: kostenloses Diktat für Mac und iPhone von Blackboat. Lokale Schreib-Modi brauchen Apple Intelligence ab macOS 26; sonst tragen Sie einen Anbieter ein.",
    "audience": "Mac- und iPhone-Nutzer, die kostenloses Open-Source-Diktat wollen und vor der Installation wissen möchten, was die KI-Schreib-Modi voraussetzen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "blitztext app",
    "targetKeywords": [
      "blitztext",
      "blitztext app",
      "blitztext mac diktat",
      "blitztext iphone",
      "blitztext windows beta"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**Blitztext ist eine kostenlose Diktier-App für Mac und iPhone sowie eine Windows-Beta: Sie halten ein Kürzel, sprechen, lassen los, und der Text steht am Cursor.** **Laut [FAQ](https://blitztext.de/#faq) laufen die KI-Schreib-Modi nur mit Apple Intelligence ab macOS 26 lokal; sonst tragen Sie einen eigenen Modell-Anbieter ein oder nutzen reines Diktieren.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt meine Stimme bei Blitztext auf dem Gerät?",
        "answer": "Laut Hersteller ja: Die [Datenschutzhinweise](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) sagen, die Spracherkennung laufe auf Ihrem Mac oder iPhone und Blitztext habe kein Backend. Modelle kommen von Hugging Face, die Update-Prüfung geht an GitHub, und ein selbst eingetragener Modell-Anbieter erhält den erkannten Text, kein Audio.",
        "bullets": [
          "Kostenlos und unter MIT-Lizenz für die Mac-App, laut Website; der Code der Windows-Beta ist nicht öffentlich.",
          "Mac: ab macOS 14; iPhone: ab iOS 18; Windows-Beta: Windows 11 24H2.",
          "Zuletzt gelesene Mac-Version: 1.21.1, veröffentlicht am 18. Dezember 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Blitztext",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Blitztext?",
        "anchor": "what-is-blitztext"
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
        "label": "Datenfluss und Berechtigungen",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht überprüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "Blitztext ist eine kostenlose Diktier-App von Blackboat für Mac und iPhone, die laut Hersteller auf dem Gerät mit Parakeet- oder Whisper-Modellen transkribiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten ein Kürzel wie fn + Shift, sprechen und lassen los; der Text wird am Cursor eingefügt. Drei weitere Modi formulieren um, beruhigen den Ton oder ergänzen Emojis."
          }
        ],
        "items": [
          "Die Mac-Version [1.21.1](https://github.com/cmagnussen/blitztext-app/releases) erschien am 18. Dezember 2026, am 25. Dezember 2026 wurde eine Korrektur eingespielt; eine Warnung vor einem veralteten Projekt gilt daher nicht.",
          "Lizenz: [MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE) für den Code der Mac-App; laut Website gibt es kein Abo, keinen Account und keine Pro-Version.",
          "Schreib-Modi: lokal nur mit Apple Intelligence ab macOS 26, laut FAQ.",
          "Unternehmen: Blackboat Internet GmbH, Hamburg, Deutschland, laut Impressum."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basiert auf Website, Repository, App-Store-Eintrag und Datenschutzhinweisen. PromptQuorum hat Blitztext nicht installiert, ausgeführt oder gemessen; Genauigkeit und Tempo sind ungeprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Blitztext",
        "content": "**Prüfen Sie vor der Installation die macOS-Version und die Plattform.**",
        "items": [
          "Laut [FAQ](https://blitztext.de/#faq) laufen die Schreib-Modi ab macOS 26 lokal mit Apple Intelligence; ohne sie tragen Sie einen eigenen Modell-Anbieter ein, der dann den erkannten Text erhält, oder nutzen reines Diktieren.",
          "Die Windows-Version ist eine erste Beta, die nur diktiert; laut [Website](https://blitztext.de/download/windows) liegt ihr Code nicht im öffentlichen Repository, und sie braucht Windows 11 24H2 auf x64 und etwa 3 GB freien Speicher. Windows 10 wird laut Website nicht unterstützt.",
          "Meetings sind als Beta gekennzeichnet, brauchen Apple Silicon, und das lokale Sprachmodell für Meetings braucht laut FAQ mindestens 16 GB Arbeitsspeicher; der Hersteller bittet, vor jeder Aufnahme alle um Einverständnis zu fragen.",
          "Die Website nennt Blitztext ein Lernprojekt ohne Gewähr und ohne zugesagten Support. Sie beschreibt die Oberfläche noch als deutsch, während die Release-Notes zu 1.21 Englisch als neu nennen."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat nichts davon getestet."
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "Was ist Blitztext?",
        "content": [
          "**Blitztext ist eine Diktier-App mit vier Modi: wörtlicher Text, eine ausformulierte Fassung, eine ruhigere Fassung und eine Fassung mit Emojis.** Jeder Modus hat ein eigenes Kürzel und lässt sich je App oder Website festlegen. Die App sitzt in der Mac-Menüleiste; die iPhone-App bringt eine eigene Diktat-Tastatur mit.",
          "Die Blackboat Internet GmbH veröffentlicht sie als eigenes Projekt, und das [Impressum](https://www.blackboat.com/impressum) nennt Hamburg als Sitz. Andere Apps und Forks mit ähnlichem Namen, etwa Community-Portierungen für Windows und Linux, stammen laut Website nicht von Blackboat."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Auf dem Mac entpacken Sie das Release-Archiv und ziehen die App in die Programme; auf dem iPhone nutzen Sie den App Store.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "macOS 14+",
            "So erhalten Sie es": "Blitztext-macOS-1.21.1-57-download.zip von der [Release-Seite](https://github.com/cmagnussen/blitztext-app/releases); entpacken und Blitztext.app in die Programme ziehen"
          },
          {
            "Option": "iPhone, iOS 18+",
            "So erhalten Sie es": "[Blitztext by Blackboat](https://apps.apple.com/de/app/blitztext-by-blackboat/id6762252905) im App Store"
          },
          {
            "Option": "Windows 11 24H2 (Beta)",
            "So erhalten Sie es": "[Download-Seite](https://blitztext.de/download/windows); nur Diktat"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[Datenschutzerklärung von Blackboat](https://www.blackboat.com/datenschutz) und die [Datenschutzhinweise der App](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app), MIT"
          }
        ],
        "note": "Das Mac-Archiv ist laut Release-Notes signiert und von Apple notarisiert. Parakeet Ultra läuft auf jedem Mac, Whisper nur auf Apple Silicon, laut FAQ."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Hersteller",
        "content": [
          "**Jeder Punkt stammt aus Website, Repository und App-Store-Eintrag; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Vier Modi.** Wörtliches Diktat, eine ausformulierte Fassung, eine ruhigere Fassung und eine Fassung mit Emojis, mit Stil (formell, neutral oder locker) und eigenen Anweisungen.",
          "**Sprachmodelle.** Parakeet Ultra erkennt 25 europäische Sprachen, Whisper rund 100, laut FAQ; die Modelle werden einmal geladen.",
          "**Meetings (Beta).** Nimmt einen Raum oder ein Online-Gespräch auf, erkennt, wer spricht, und schreibt eine Zusammenfassung mit Entscheidungen und To-dos; die Aufnahme wird danach gelöscht, laut Website.",
          "**Wörterbuch und Ersetzungen.** Feste Schreibweisen für Namen und Begriffe; Sprachnachrichten lassen sich auf die App ziehen, um Text zu erhalten.",
          "**iPhone.** Dieselben Modi und eine eigene Diktat-Tastatur, mit Erkennung auf dem Telefon, laut Website.",
          "**Windows-Beta.** Diktat mit Parakeet Ultra (2,5 GB) oder Cohere Transcribe 2 Nano (646 MB); Modi, Meetings und Wörterbuch fehlen noch."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Berechtigungen",
        "content": [
          "**Laut Hersteller hat Blitztext keinen Account, keine Analytik und kein Backend; Spracherkennung, die Schreib-Modi mit Apple Intelligence und Meetings laufen auf Ihrem Gerät.** Die [Datenschutzhinweise](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) listen, was das Gerät verlässt: Modell-Downloads von Hugging Face, eine abschaltbare Update-Prüfung bei GitHub und ein optionaler Modell-Anbieter, den Sie selbst eintragen und der den erkannten Text, aber kein Audio erhält.",
          "Unter Windows lädt die Beta außerdem den Installer herunter und prüft etwa einmal täglich über den eigenen Server des Herstellers auf Updates, was sich abschalten lässt. Eine Diktier-App liest in jeder App mit, was Sie sagen; fragen Sie vor einer Meeting-Aufnahme alle Beteiligten, wie es auch der Hersteller rät."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Herstellers. PromptQuorum hat weder den Code noch den Netzwerkverkehr geprüft."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Genauigkeit und Tempo.** Wir haben nichts diktiert und können daher nicht sagen, wie gut eines der Sprachmodelle arbeitet.",
          "**Datenschutzangaben.** Die Aussagen „keine Telemetrie“ und „kein Audio verlässt das Gerät“ wurden nicht am Netzwerkverkehr geprüft.",
          "**Windows-Beta.** Ihr Code ist nicht öffentlich, ihr Verhalten lässt sich daher nicht im Repository nachlesen."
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
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[FluidVoice](/de/power-local-llm/fluidvoice-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Hauptunterschied": "Kostenlose Diktier-App für den Mac mit lokalen Sprachmodellen und optionaler lokaler Textbereinigung"
          },
          {
            "App": "[VoiceInk](/de/power-local-llm/voiceink-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Bezahlt, einmalig / GPL-3.0-Quellcode",
            "Hauptunterschied": "Mac-Diktat mit lokalen Modellen und Einmalpreis"
          },
          {
            "App": "[OpenWhispr](/de/power-local-llm/openwhispr-review)",
            "Plattformen": "Windows, Mac, Linux, iPhone",
            "Preis / Lizenz": "Freemium / MIT",
            "Hauptunterschied": "Diktat und Meeting-Notizen auf mehr Plattformen; Bezahlpläne ergänzen Cloud-Funktionen"
          }
        ],
        "note": "Prüfen Sie Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keine davon wurde im direkten Vergleich getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Blitztext kostenlos?",
            "a": "Ja, laut FAQ: kostenlos und Open Source unter MIT-Lizenz, ohne Abo, Account oder Pro-Version; ein selbst eingetragener Modell-Anbieter rechnet gesondert mit Ihnen ab."
          },
          {
            "q": "Läuft Blitztext unter Windows?",
            "a": "Nur als erste Beta, die ausschließlich diktiert, für Windows 11 24H2 auf x64, laut Website; für Windows 10 verweist Blackboat auf eine Community-Portierung, die es nicht pflegt."
          },
          {
            "q": "Welche Sprachen versteht Blitztext?",
            "a": "Laut FAQ erkennt Parakeet Ultra 25 europäische Sprachen, darunter Deutsch und Englisch, Whisper rund 100. PromptQuorum hat die Genauigkeit nicht getestet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Blitztext passt zu Mac- und iPhone-Nutzern, die kostenloses Open-Source-Diktat von einem benannten deutschen Unternehmen wollen und akzeptieren, dass die lokalen KI-Schreib-Modi Apple Intelligence ab macOS 26 oder einen eigenen Anbieter brauchen.",
          "Die Vorbehalte: PromptQuorum hat die App nicht getestet, die Windows-Beta diktiert nur und ihr Code ist nicht öffentlich, Meetings sind eine Beta, und der Hersteller bietet weder Gewähr noch zugesagten Support."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Blitztext-Website](https://blitztext.de/) — Funktionen, FAQ, Datenschutz und Downloads, gelesen am 25. Dezember 2026.",
          "[Datenschutzhinweise der App](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — was auf dem Gerät bleibt und was es verlässt, gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/cmagnussen/blitztext-app) — Code und MIT-Lizenz, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/cmagnussen/blitztext-app/releases) — Mac-Version 1.21.1 und Installationsschritte, gelesen am 25. Dezember 2026.",
          "[App-Store-Eintrag](https://apps.apple.com/de/app/blitztext-by-blackboat/id6762252905) — iPhone-App und Anbieter, gelesen am 25. Dezember 2026.",
          "[Impressum von Blackboat](https://www.blackboat.com/impressum) — Unternehmen und Sitz, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung von Blackboat](https://www.blackboat.com/datenschutz) — Datenschutzerklärung des Unternehmens, gelesen am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[FluidVoice Review](/de/power-local-llm/fluidvoice-review) — eine kostenlose Diktier-App für den Mac.",
          "[VoiceInk Review](/de/power-local-llm/voiceink-review) — Mac-Diktat mit Einmalpreis.",
          "[OpenWhispr Review](/de/power-local-llm/openwhispr-review) — Diktat und Meeting-Notizen auf mehreren Plattformen.",
          "[Lokale LLMs für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprachwerkzeuge nebeneinander.",
          "[Software-Verzeichnis für lokale LLMs](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Blitztext : les modes d’écriture exigent macOS 26",
    "seoTitle": "Blitztext : les modes d’écriture exigent macOS 26",
    "intro": "[Blitztext](https://blitztext.de/) est une application de dictée gratuite sous licence MIT de Blackboat Internet GmbH, à Hambourg, pour Mac et iPhone, avec une bêta pour Windows. Cette fiche repose sur le site, le [dépôt](https://github.com/cmagnussen/blitztext-app), la fiche de l’App Store ainsi que les mentions légales et la politique de confidentialité de Blackboat, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.",
    "metaDescription": "Blitztext est une appli de dictée gratuite (MIT) pour Mac et iPhone. Ses modes d’écriture IA ne tournent en local qu’avec Apple Intelligence sous macOS 26.",
    "twitterDescription": "Blitztext : dictée gratuite pour Mac et iPhone par Blackboat. Les modes d’écriture locaux demandent Apple Intelligence (macOS 26) ; sinon, ajoutez un fournisseur.",
    "audience": "Les utilisateurs de Mac et d’iPhone qui veulent une dictée open source gratuite et veulent savoir, avant d’installer, ce que demandent les modes d’écriture IA.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "blitztext avis",
    "targetKeywords": [
      "blitztext",
      "blitztext avis",
      "blitztext application",
      "blitztext dictée mac",
      "blitztext windows bêta"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**Blitztext est une application de dictée gratuite pour Mac et iPhone, avec une bêta pour Windows : vous maintenez un raccourci, vous parlez, vous relâchez, et le texte apparaît au curseur.** **Selon sa [FAQ](https://blitztext.de/#faq), les modes d’écriture IA ne tournent en local qu’avec Apple Intelligence sous macOS 26 ou ultérieur ; sinon, vous ajoutez votre propre fournisseur de modèle ou vous vous limitez à la dictée simple.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Blitztext garde-t-il ma voix sur mon appareil ?",
        "answer": "Selon l’éditeur, oui : les [notes de confidentialité](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) indiquent que la reconnaissance vocale tourne sur votre Mac ou votre iPhone et que Blitztext n’a pas de backend. Les modèles viennent de Hugging Face, la vérification des mises à jour interroge GitHub, et un fournisseur de modèle que vous ajoutez reçoit le texte reconnu, pas l’audio.",
        "bullets": [
          "Gratuit et sous licence MIT pour l’appli Mac, selon le site ; le code de la bêta Windows n’est pas public.",
          "Mac : macOS 14 ou ultérieur ; iPhone : iOS 18 ou ultérieur ; bêta Windows : Windows 11 24H2.",
          "Dernière version Mac lue : 1.21.1, publiée le 18 décembre 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Blitztext",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Blitztext ?",
        "anchor": "what-is-blitztext"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions selon l’éditeur",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et autorisations",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "Blitztext est une appli de dictée gratuite de Blackboat pour Mac et iPhone qui, selon l’éditeur, transcrit sur l’appareil avec des modèles Parakeet ou Whisper."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci comme fn + Maj, vous parlez, vous relâchez ; le texte est collé au curseur. Trois autres modes reformulent, apaisent le ton ou ajoutent des émojis."
          }
        ],
        "items": [
          "La version Mac [1.21.1](https://github.com/cmagnussen/blitztext-app/releases) a été publiée le 18 décembre 2026 et un correctif a été fusionné le 25 décembre 2026 ; aucun avertissement de projet abandonné ne s’applique.",
          "Licence : [MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE) pour le code de l’appli Mac ; selon le site, il n’y a ni abonnement, ni compte, ni version Pro.",
          "Modes d’écriture : en local uniquement avec Apple Intelligence sous macOS 26 ou ultérieur, selon la FAQ.",
          "Entreprise : Blackboat Internet GmbH, Hambourg, Allemagne, selon ses mentions légales."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, le dépôt, la fiche de l’App Store et les notes de confidentialité. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Blitztext ; la précision et la vitesse ne sont pas vérifiées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Blitztext",
        "content": "**Vérifiez la version de macOS et la plateforme avant d’installer.**",
        "items": [
          "La [FAQ](https://blitztext.de/#faq) indique que les modes d’écriture tournent en local avec Apple Intelligence à partir de macOS 26 ; sans cela, vous saisissez votre propre fournisseur de modèle, qui reçoit alors le texte reconnu, ou vous utilisez la dictée simple.",
          "La version Windows est une première bêta qui ne fait que dicter ; selon le [site](https://blitztext.de/download/windows), son code n’est pas dans le dépôt public, et elle demande Windows 11 24H2 en x64 et environ 3 Go d’espace libre. Selon le site, Windows 10 n’est pas pris en charge.",
          "Les réunions sont indiquées en bêta, exigent Apple Silicon, et le modèle de langage local pour les réunions demande au moins 16 Go de mémoire, selon la FAQ ; l’éditeur demande le consentement de tous avant d’enregistrer.",
          "Le site présente Blitztext comme un projet d’apprentissage, sans garantie ni assistance promise. Il décrit encore l’interface comme allemande, alors que les notes de version 1.21 annoncent l’ajout de l’anglais."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n’a rien testé de tout cela."
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "Qu’est-ce que Blitztext ?",
        "content": [
          "**Blitztext est une appli de dictée à quatre modes : texte mot à mot, version rédigée, version plus calme et version avec émojis.** Chaque mode a son raccourci et peut être réglé par appli ou par site. Elle vit dans la barre des menus du Mac ; l’appli iPhone ajoute son propre clavier de dictée.",
          "Blackboat Internet GmbH la publie comme un projet à part, et les [mentions légales](https://www.blackboat.com/impressum) indiquent Hambourg comme siège. D’autres applis et forks au nom proche, comme des portages communautaires pour Windows et Linux, ne viennent pas de Blackboat, selon le site."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Sur Mac, vous décompressez l’archive de la version et déplacez l’appli dans Applications ; sur iPhone, vous passez par l’App Store.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS 14+",
            "Comment l’obtenir": "Blitztext-macOS-1.21.1-57-download.zip sur la [page des versions](https://github.com/cmagnussen/blitztext-app/releases) ; décompressez et déplacez Blitztext.app dans Applications"
          },
          {
            "Option": "iPhone, iOS 18+",
            "Comment l’obtenir": "[Blitztext by Blackboat](https://apps.apple.com/fr/app/blitztext-by-blackboat/id6762252905) sur l’App Store"
          },
          {
            "Option": "Windows 11 24H2 (bêta)",
            "Comment l’obtenir": "[Page de téléchargement](https://blitztext.de/download/windows) ; dictée uniquement"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité de Blackboat](https://www.blackboat.com/datenschutz) et [notes de confidentialité de l’appli](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app), MIT"
          }
        ],
        "note": "L’archive Mac est signée et notariée par Apple, selon les notes de version. Parakeet Ultra fonctionne sur tous les Mac, Whisper seulement sur Apple Silicon, selon la FAQ."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions selon l’éditeur",
        "content": [
          "**Chaque point vient du site, du dépôt et de la fiche de l’App Store ; rien n’a été testé.**"
        ],
        "items": [
          "**Quatre modes.** Dictée mot à mot, version rédigée, version plus calme et version avec émojis, avec un style (formel, neutre ou décontracté) et des consignes personnalisées.",
          "**Modèles vocaux.** Parakeet Ultra couvre 25 langues européennes et Whisper environ 100, selon la FAQ ; les modèles se téléchargent une fois.",
          "**Réunions (bêta).** Enregistre une salle ou un appel en ligne, repère qui parle et rédige un résumé avec décisions et tâches ; l’enregistrement est ensuite supprimé, selon le site.",
          "**Dictionnaire et remplacements.** Orthographes fixes pour noms et termes ; des messages vocaux peuvent être déposés sur l’appli pour obtenir du texte.",
          "**iPhone.** Mêmes modes et clavier de dictée propre, avec reconnaissance sur le téléphone, selon le site.",
          "**Bêta Windows.** Dictée avec Parakeet Ultra (2,5 Go) ou Cohere Transcribe 2 Nano (646 Mo) ; modes, réunions et dictionnaire n’y sont pas encore."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et autorisations",
        "content": [
          "**Selon l’éditeur, Blitztext n’a ni compte, ni analyse d’usage, ni backend ; la reconnaissance vocale, les modes d’écriture avec Apple Intelligence et les réunions tournent sur votre appareil.** Les [notes de confidentialité](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) listent ce qui en sort : téléchargements de modèles depuis Hugging Face, une vérification des mises à jour auprès de GitHub que l’on peut désactiver, et un fournisseur de modèle optionnel que vous saisissez vous-même, qui reçoit le texte reconnu mais pas l’audio.",
          "Sous Windows, la bêta télécharge aussi l’installateur et vérifie les mises à jour via le serveur de l’éditeur environ une fois par jour, ce qui peut être désactivé. Une appli de dictée lit ce que vous dites dans n’importe quelle appli ; demandez l’accord de tous avant d’enregistrer une réunion, comme le conseille l’éditeur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l’éditeur. PromptQuorum n’a inspecté ni le code ni le trafic réseau."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision et vitesse.** Rien n’a été dicté ; nous ne pouvons donc pas dire comment fonctionne chaque modèle vocal.",
          "**Déclarations de confidentialité.** Les affirmations « pas de télémétrie » et « aucun audio ne quitte l’appareil » n’ont pas été vérifiées dans le trafic réseau.",
          "**Bêta Windows.** Son code n’est pas public ; son comportement ne peut donc pas être lu dans le dépôt."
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
            "Appli": "[FluidVoice](/fr/power-local-llm/fluidvoice-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Appli de dictée gratuite pour Mac avec modèles vocaux locaux et nettoyage de texte local optionnel"
          },
          {
            "Appli": "[VoiceInk](/fr/power-local-llm/voiceink-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Payant, achat unique / source GPL-3.0",
            "Différence principale": "Dictée Mac avec modèles locaux et prix unique "
          },
          {
            "Appli": "[OpenWhispr](/fr/power-local-llm/openwhispr-review)",
            "Plateformes": "Windows, Mac, Linux, iPhone",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Dictée et notes de réunion sur plus de plateformes ; des forfaits payants ajoutent des fonctions cloud"
          }
        ],
        "note": "Vérifiez la licence et les plateformes sur la page de chaque projet ; aucune de ces applis n’a été comparée côte à côte."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Blitztext est-il gratuit ?",
            "a": "Oui, selon la FAQ : gratuit et open source sous licence MIT, sans abonnement, compte ni version Pro ; un fournisseur de modèle que vous ajoutez facture séparément."
          },
          {
            "q": "Blitztext fonctionne-t-il sous Windows ?",
            "a": "Seulement comme première bêta qui ne fait que dicter, pour Windows 11 24H2 en x64, selon le site ; pour Windows 10, Blackboat renvoie à un portage communautaire qu’il ne maintient pas."
          },
          {
            "q": "Quelles langues Blitztext comprend-il ?",
            "a": "Selon la FAQ, Parakeet Ultra reconnaît 25 langues européennes, dont l’allemand et l’anglais, et Whisper environ 100. PromptQuorum n’a pas testé la précision."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Blitztext convient aux utilisateurs de Mac et d’iPhone qui veulent une dictée open source gratuite d’une entreprise allemande identifiée et acceptent que les modes d’écriture IA locaux exigent Apple Intelligence sous macOS 26 ou un fournisseur de leur choix.",
          "Les réserves : PromptQuorum ne l’a pas testé, la bêta Windows ne fait que dicter et son code est fermé, les réunions sont en bêta, et l’éditeur n’offre ni garantie ni assistance promise."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Blitztext](https://blitztext.de/) — fonctions, FAQ, confidentialité et téléchargements, lu le 25 décembre 2026.",
          "[Notes de confidentialité de l’appli](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — ce qui reste sur l’appareil et ce qui en sort, lu le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/cmagnussen/blitztext-app) — code et licence MIT, lu le 25 décembre 2026.",
          "[Versions](https://github.com/cmagnussen/blitztext-app/releases) — version Mac 1.21.1 et étapes d’installation, lu le 25 décembre 2026.",
          "[Fiche de l’App Store](https://apps.apple.com/fr/app/blitztext-by-blackboat/id6762252905) — appli iPhone et vendeur, lu le 25 décembre 2026.",
          "[Mentions légales de Blackboat](https://www.blackboat.com/impressum) — entreprise et siège, lu le 25 décembre 2026.",
          "[Politique de confidentialité de Blackboat](https://www.blackboat.com/datenschutz) — politique de confidentialité de l’entreprise, lu le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[FluidVoice Review](/fr/power-local-llm/fluidvoice-review) — une appli de dictée gratuite pour Mac.",
          "[VoiceInk Review](/fr/power-local-llm/voiceink-review) — dictée Mac à prix unique.",
          "[OpenWhispr Review](/fr/power-local-llm/openwhispr-review) — dictée et notes de réunion sur plusieurs plateformes.",
          "[LLM locaux pour la voix et l’audio comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — outils vocaux côte à côte.",
          "[Répertoire de logiciels LLM locaux](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Blitztext: los modos de escritura exigen macOS 26",
    "seoTitle": "Blitztext: los modos de escritura exigen macOS 26",
    "intro": "[Blitztext](https://blitztext.de/) es una app de dictado gratuita con licencia MIT de Blackboat Internet GmbH, de Hamburgo, para Mac y iPhone, con una beta para Windows. Esta reseña se basa en el sitio web, el [repositorio](https://github.com/cmagnussen/blitztext-app), la ficha de la App Store y el aviso legal y la política de privacidad de Blackboat, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Blitztext es una app de dictado gratuita (MIT) para Mac y iPhone. Sus modos de escritura con IA solo son locales con Apple Intelligence en macOS 26.",
    "twitterDescription": "Blitztext: dictado gratis para Mac y iPhone de Blackboat. Los modos de escritura locales requieren Apple Intelligence (macOS 26); si no, añades un proveedor.",
    "audience": "Usuarios de Mac y iPhone que quieren dictado gratuito y de código abierto y quieren saber, antes de instalar, qué necesitan los modos de escritura con IA.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "blitztext opiniones",
    "targetKeywords": [
      "blitztext",
      "blitztext opiniones",
      "blitztext app",
      "blitztext dictado mac",
      "blitztext windows beta"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**Blitztext es una app de dictado gratuita para Mac e iPhone, con una beta para Windows: mantienes un atajo, hablas, lo sueltas y el texto aparece en el cursor.** **Según su [FAQ](https://blitztext.de/#faq), los modos de escritura con IA solo son locales con Apple Intelligence en macOS 26 o posterior; si no, añades tu propio proveedor de modelos o te quedas con el dictado simple.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Blitztext mantiene mi voz en mi dispositivo?",
        "answer": "Según el desarrollador, sí: las [notas de privacidad](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) dicen que el reconocimiento de voz se ejecuta en tu Mac o iPhone y que Blitztext no tiene backend. Los modelos se descargan de Hugging Face, la comprobación de actualizaciones consulta GitHub y un proveedor de modelos que añadas tú recibe el texto reconocido, no el audio.",
        "bullets": [
          "Gratis y con licencia MIT para la app de Mac, según el sitio web; el código de la beta de Windows no es público.",
          "Mac: macOS 14 o posterior; iPhone: iOS 18 o posterior; beta de Windows: Windows 11 24H2.",
          "Última versión de Mac leída: 1.21.1, publicada el 18 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Blitztext",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Blitztext?",
        "anchor": "what-is-blitztext"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones según el desarrollador",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y permisos",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "Blitztext es una app de dictado gratuita de Blackboat para Mac e iPhone que, según el desarrollador, transcribe en el dispositivo con modelos Parakeet o Whisper."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes un atajo como fn + Mayús, hablas y lo sueltas; el texto se pega en el cursor. Otros tres modos reescriben, suavizan el tono o añaden emojis."
          }
        ],
        "items": [
          "La versión de Mac [1.21.1](https://github.com/cmagnussen/blitztext-app/releases) se publicó el 18 de diciembre de 2026 y se fusionó una corrección el 25 de diciembre de 2026, así que no se aplica ninguna advertencia de proyecto abandonado.",
          "Licencia: [MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE) para el código de la app de Mac; según el sitio web, no hay suscripción, cuenta ni versión Pro.",
          "Modos de escritura: locales solo con Apple Intelligence en macOS 26 o posterior, según la FAQ.",
          "Empresa: Blackboat Internet GmbH, Hamburgo, Alemania, según su aviso legal."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio web, el repositorio, la ficha de la App Store y las notas de privacidad. PromptQuorum no ha instalado, ejecutado ni medido Blitztext; la precisión y la velocidad no están verificadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Blitztext",
        "content": "**Comprueba la versión de macOS y la plataforma antes de instalar.**",
        "items": [
          "La [FAQ](https://blitztext.de/#faq) dice que los modos de escritura se ejecutan en local con Apple Intelligence desde macOS 26; sin ella, introduces tu propio proveedor de modelos, que entonces recibe el texto reconocido, o usas el dictado simple.",
          "La versión de Windows es una primera beta que solo dicta; según el [sitio](https://blitztext.de/download/windows), su código no está en el repositorio público y necesita Windows 11 24H2 en x64 y unos 3 GB libres. Según el sitio, Windows 10 no es compatible.",
          "Las reuniones figuran como beta, requieren Apple Silicon, y el modelo de lenguaje local para reuniones necesita al menos 16 GB de memoria, según la FAQ; el desarrollador pide el consentimiento de todos antes de grabar.",
          "El sitio presenta Blitztext como un proyecto de aprendizaje, sin garantía ni soporte prometido. Aún describe la interfaz como alemana, mientras que las notas de la versión 1.21 indican que se añadió el inglés."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no probó nada de esto."
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "¿Qué es Blitztext?",
        "content": [
          "**Blitztext es una app de dictado con cuatro modos: texto literal, versión redactada, versión más serena y versión con emojis.** Cada modo tiene su atajo y puede asignarse por app o sitio web. Vive en la barra de menús del Mac; la app de iPhone añade su propio teclado de dictado.",
          "Blackboat Internet GmbH la publica como un proyecto propio, y el [aviso legal](https://www.blackboat.com/impressum) indica Hamburgo como sede. Otras apps y forks con nombre parecido, como portes de la comunidad para Windows y Linux, no son de Blackboat, según el sitio."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**En Mac descomprimes el archivo de la versión y mueves la app a Aplicaciones; en iPhone usas la App Store.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS 14+",
            "Cómo conseguirlo": "Blitztext-macOS-1.21.1-57-download.zip en la [página de versiones](https://github.com/cmagnussen/blitztext-app/releases); descomprime y mueve Blitztext.app a Aplicaciones"
          },
          {
            "Opción": "iPhone, iOS 18+",
            "Cómo conseguirlo": "[Blitztext by Blackboat](https://apps.apple.com/es/app/blitztext-by-blackboat/id6762252905) en la App Store"
          },
          {
            "Opción": "Windows 11 24H2 (beta)",
            "Cómo conseguirlo": "[Página de descarga](https://blitztext.de/download/windows); solo dictado"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Política de privacidad de Blackboat](https://www.blackboat.com/datenschutz) y [notas de privacidad de la app](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app), MIT"
          }
        ],
        "note": "El archivo de Mac está firmado y notarizado por Apple, según las notas de la versión. Parakeet Ultra funciona en cualquier Mac, mientras que Whisper requiere Apple Silicon, según la FAQ."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones según el desarrollador",
        "content": [
          "**Cada punto procede del sitio web, el repositorio y la ficha de la App Store; nada se probó.**"
        ],
        "items": [
          "**Cuatro modos.** Dictado literal, versión redactada, versión más serena y versión con emojis, con estilo (formal, neutro o informal) e instrucciones propias.",
          "**Modelos de voz.** Parakeet Ultra cubre 25 idiomas europeos y Whisper unos 100, según la FAQ; los modelos se descargan una vez.",
          "**Reuniones (beta).** Graba una sala o una llamada en línea, detecta quién habla y escribe un resumen con decisiones y tareas; después se borra la grabación, según el sitio.",
          "**Diccionario y reemplazos.** Grafías fijas para nombres y términos; se pueden arrastrar mensajes de voz a la app para obtener texto.",
          "**iPhone.** Los mismos modos y un teclado de dictado propio, con reconocimiento en el teléfono, según el sitio.",
          "**Beta de Windows.** Dictado con Parakeet Ultra (2,5 GB) o Cohere Transcribe 2 Nano (646 MB); aún no incluye modos, reuniones ni diccionario."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y permisos",
        "content": [
          "**Según el desarrollador, Blitztext no tiene cuenta, analítica ni backend; el reconocimiento de voz, los modos de escritura con Apple Intelligence y las reuniones se ejecutan en tu dispositivo.** Las [notas de privacidad](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) enumeran lo que sale de él: descargas de modelos desde Hugging Face, una comprobación de actualizaciones contra GitHub que se puede desactivar y un proveedor de modelos opcional que introduces tú, que recibe el texto reconocido pero no el audio.",
          "En Windows, la beta también descarga el instalador y comprueba actualizaciones mediante el servidor del desarrollador aproximadamente una vez al día, algo que se puede desactivar. Una app de dictado lee lo que dices en cualquier app; pide permiso a todos antes de grabar una reunión, como también aconseja el desarrollador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no inspeccionó el código ni el tráfico de red."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión y velocidad.** No se dictó nada, así que no podemos decir cómo rinde cada modelo de voz.",
          "**Declaraciones de privacidad.** Las afirmaciones «sin telemetría» y «ningún audio sale del dispositivo» no se contrastaron con el tráfico de red.",
          "**Beta de Windows.** Su código no es público, así que su comportamiento no se puede leer en el repositorio."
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
            "App": "[FluidVoice](/es/power-local-llm/fluidvoice-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "App de dictado gratuita para Mac con modelos de voz locales y limpieza de texto local opcional"
          },
          {
            "App": "[VoiceInk](/es/power-local-llm/voiceink-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "De pago, único / código GPL-3.0",
            "Diferencia clave": "Dictado en Mac con modelos locales y precio único"
          },
          {
            "App": "[OpenWhispr](/es/power-local-llm/openwhispr-review)",
            "Plataformas": "Windows, Mac, Linux, iPhone",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Dictado y notas de reuniones en más plataformas; los planes de pago añaden funciones en la nube"
          }
        ],
        "note": "Comprueba la licencia y las plataformas en la página de cada proyecto; ninguna se probó en paralelo."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Blitztext es gratis?",
            "a": "Sí, según la FAQ: gratuito y de código abierto con licencia MIT, sin suscripción, cuenta ni versión Pro; un proveedor de modelos que añadas tú factura por separado."
          },
          {
            "q": "¿Blitztext funciona en Windows?",
            "a": "Solo como una primera beta que únicamente dicta, para Windows 11 24H2 en x64, según el sitio; para Windows 10, Blackboat remite a un porte de la comunidad que no mantiene."
          },
          {
            "q": "¿Qué idiomas entiende Blitztext?",
            "a": "Según la FAQ, Parakeet Ultra reconoce 25 idiomas europeos, entre ellos alemán e inglés, y Whisper unos 100. PromptQuorum no probó la precisión."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Blitztext encaja con usuarios de Mac e iPhone que quieren dictado gratuito y de código abierto de una empresa alemana identificada y aceptan que los modos de escritura locales con IA requieren Apple Intelligence en macOS 26 o un proveedor propio.",
          "Las reservas: PromptQuorum no lo probó, la beta de Windows solo dicta y su código es cerrado, las reuniones son beta y el desarrollador no ofrece garantía ni soporte prometido."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Blitztext](https://blitztext.de/) — funciones, FAQ, privacidad y descargas, leído el 25 de diciembre de 2026.",
          "[Notas de privacidad de la app](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — qué se queda en el dispositivo y qué sale de él, leído el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/cmagnussen/blitztext-app) — código y licencia MIT, leído el 25 de diciembre de 2026.",
          "[Versiones](https://github.com/cmagnussen/blitztext-app/releases) — versión de Mac 1.21.1 y pasos de instalación, leído el 25 de diciembre de 2026.",
          "[Ficha de la App Store](https://apps.apple.com/es/app/blitztext-by-blackboat/id6762252905) — app de iPhone y vendedor, leído el 25 de diciembre de 2026.",
          "[Aviso legal de Blackboat](https://www.blackboat.com/impressum) — empresa y sede, leído el 25 de diciembre de 2026.",
          "[Política de privacidad de Blackboat](https://www.blackboat.com/datenschutz) — política de privacidad de la empresa, leído el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[FluidVoice Review](/es/power-local-llm/fluidvoice-review) — una app de dictado gratuita para Mac.",
          "[VoiceInk Review](/es/power-local-llm/voiceink-review) — dictado en Mac con precio único.",
          "[OpenWhispr Review](/es/power-local-llm/openwhispr-review) — dictado y notas de reuniones en varias plataformas.",
          "[LLM locales de voz y audio comparados](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Directorio de software de LLM locales](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Blitztext: os modos de escrita exigem o macOS 26",
    "seoTitle": "Blitztext: os modos de escrita exigem o macOS 26",
    "intro": "O [Blitztext](https://blitztext.de/) é um app de ditado gratuito com licença MIT da Blackboat Internet GmbH, de Hamburgo, para Mac e iPhone, com uma versão beta para Windows. Esta análise se baseia no site, no [repositório](https://github.com/cmagnussen/blitztext-app), na página da App Store e no aviso legal e na política de privacidade da Blackboat, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem o testou.",
    "metaDescription": "O Blitztext é um app de ditado gratuito (MIT) para Mac e iPhone. Seus modos de escrita com IA só são locais com o Apple Intelligence no macOS 26.",
    "twitterDescription": "Blitztext: ditado grátis para Mac e iPhone da Blackboat. Os modos de escrita locais exigem Apple Intelligence (macOS 26); senão, você adiciona um provedor.",
    "audience": "Usuários de Mac e iPhone que querem ditado gratuito e de código aberto e querem saber, antes de instalar, o que os modos de escrita com IA exigem.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "blitztext análise",
    "targetKeywords": [
      "blitztext",
      "blitztext análise",
      "blitztext app",
      "blitztext ditado mac",
      "blitztext windows beta"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**O Blitztext é um app de ditado gratuito para Mac e iPhone, com uma beta para Windows: você segura um atalho, fala, solta, e o texto aparece no cursor.** **Segundo o [FAQ](https://blitztext.de/#faq), os modos de escrita com IA só são locais com o Apple Intelligence no macOS 26 ou posterior; do contrário, você adiciona o seu próprio provedor de modelos ou fica com o ditado simples.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Blitztext mantém minha voz no meu dispositivo?",
        "answer": "Segundo o desenvolvedor, sim: as [notas de privacidade](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) dizem que o reconhecimento de voz roda no seu Mac ou iPhone e que o Blitztext não tem backend. Os modelos são baixados do Hugging Face, a verificação de atualizações consulta o GitHub, e um provedor de modelos que você adicionar recebe o texto reconhecido, não o áudio.",
        "bullets": [
          "Gratuito e com licença MIT para o app de Mac, segundo o site; o código da beta do Windows não é público.",
          "Mac: macOS 14 ou posterior; iPhone: iOS 18 ou posterior; beta do Windows: Windows 11 24H2.",
          "Última versão do Mac lida: 1.21.1, publicada em 18 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Blitztext",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Blitztext?",
        "anchor": "what-is-blitztext"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos segundo o desenvolvedor",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e permissões",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O Blitztext é um app de ditado gratuito da Blackboat para Mac e iPhone que, segundo o desenvolvedor, transcreve no dispositivo com modelos Parakeet ou Whisper."
          },
          {
            "type": "plain-terms",
            "text": "Você segura um atalho como fn + Shift, fala e solta; o texto é colado no cursor. Outros três modos reescrevem, suavizam o tom ou acrescentam emojis."
          }
        ],
        "items": [
          "A versão do Mac [1.21.1](https://github.com/cmagnussen/blitztext-app/releases) foi publicada em 18 de dezembro de 2026 e uma correção foi incorporada em 25 de dezembro de 2026, portanto não se aplica aviso de projeto abandonado.",
          "Licença: [MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE) para o código do app de Mac; segundo o site, não há assinatura, conta nem versão Pro.",
          "Modos de escrita: locais apenas com o Apple Intelligence no macOS 26 ou posterior, segundo o FAQ.",
          "Empresa: Blackboat Internet GmbH, Hamburgo, Alemanha, segundo o aviso legal."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, no repositório, na página da App Store e nas notas de privacidade. O PromptQuorum não instalou, executou nem mediu o Blitztext; precisão e velocidade não foram verificadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Blitztext",
        "content": "**Confira a versão do macOS e a plataforma antes de instalar.**",
        "items": [
          "O [FAQ](https://blitztext.de/#faq) diz que os modos de escrita rodam localmente com o Apple Intelligence a partir do macOS 26; sem ele, você informa o seu próprio provedor de modelos, que então recebe o texto reconhecido, ou usa o ditado simples.",
          "A versão para Windows é uma primeira beta que só dita; segundo o [site](https://blitztext.de/download/windows), o código dela não está no repositório público, e ela exige Windows 11 24H2 em x64 e cerca de 3 GB livres. Segundo o site, o Windows 10 não é suportado.",
          "As reuniões estão marcadas como beta, exigem Apple Silicon, e o modelo de linguagem local para reuniões precisa de pelo menos 16 GB de memória, segundo o FAQ; o desenvolvedor pede o consentimento de todos antes de gravar.",
          "O site chama o Blitztext de projeto de aprendizado, sem garantia e sem suporte prometido. Ele ainda descreve a interface como alemã, enquanto as notas da versão 1.21 dizem que o inglês foi adicionado."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não testou nada disso."
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "O que é o Blitztext?",
        "content": [
          "**O Blitztext é um app de ditado com quatro modos: texto literal, versão redigida, versão mais calma e versão com emojis.** Cada modo tem seu atalho e pode ser definido por app ou site. Ele fica na barra de menus do Mac; o app de iPhone traz um teclado de ditado próprio.",
          "A Blackboat Internet GmbH o publica como um projeto próprio, e o [aviso legal](https://www.blackboat.com/impressum) indica Hamburgo como sede. Outros apps e forks com nome parecido, como portes da comunidade para Windows e Linux, não são da Blackboat, segundo o site."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**No Mac você descompacta o arquivo da versão e move o app para Aplicativos; no iPhone você usa a App Store.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS 14+",
            "Como obter": "Blitztext-macOS-1.21.1-57-download.zip na [página de versões](https://github.com/cmagnussen/blitztext-app/releases); descompacte e mova o Blitztext.app para Aplicativos"
          },
          {
            "Opção": "iPhone, iOS 18+",
            "Como obter": "[Blitztext by Blackboat](https://apps.apple.com/br/app/blitztext-by-blackboat/id6762252905) na App Store"
          },
          {
            "Opção": "Windows 11 24H2 (beta)",
            "Como obter": "[Página de download](https://blitztext.de/download/windows); apenas ditado"
          },
          {
            "Opção": "Site",
            "Como obter": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política de privacidade da Blackboat](https://www.blackboat.com/datenschutz) e [notas de privacidade do app](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app), MIT"
          }
        ],
        "note": "O arquivo do Mac é assinado e notarizado pela Apple, segundo as notas da versão. O Parakeet Ultra roda em qualquer Mac, e o Whisper só em Apple Silicon, segundo o FAQ."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos segundo o desenvolvedor",
        "content": [
          "**Cada ponto vem do site, do repositório e da página da App Store; nada foi testado.**"
        ],
        "items": [
          "**Quatro modos.** Ditado literal, versão redigida, versão mais calma e versão com emojis, com estilo (formal, neutro ou informal) e instruções próprias.",
          "**Modelos de voz.** O Parakeet Ultra cobre 25 idiomas europeus e o Whisper cerca de 100, segundo o FAQ; os modelos são baixados uma vez.",
          "**Reuniões (beta).** Grava uma sala ou uma chamada on-line, detecta quem fala e escreve um resumo com decisões e tarefas; a gravação é apagada depois, segundo o site.",
          "**Dicionário e substituições.** Grafias fixas para nomes e termos; mensagens de voz podem ser arrastadas para o app para obter texto.",
          "**iPhone.** Os mesmos modos e um teclado de ditado próprio, com reconhecimento no telefone, segundo o site.",
          "**Beta do Windows.** Ditado com Parakeet Ultra (2,5 GB) ou Cohere Transcribe 2 Nano (646 MB); modos, reuniões e dicionário ainda não estão incluídos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e permissões",
        "content": [
          "**Segundo o desenvolvedor, o Blitztext não tem conta, análise de uso nem backend; o reconhecimento de voz, os modos de escrita com Apple Intelligence e as reuniões rodam no seu dispositivo.** As [notas de privacidade](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) listam o que sai dele: downloads de modelos do Hugging Face, uma verificação de atualizações no GitHub que pode ser desativada e um provedor de modelos opcional que você mesmo informa, que recebe o texto reconhecido, mas não o áudio.",
          "No Windows, a beta também baixa o instalador e verifica atualizações pelo servidor do desenvolvedor cerca de uma vez por dia, o que pode ser desativado. Um app de ditado lê o que você diz em qualquer app; peça o consentimento de todos antes de gravar uma reunião, como o desenvolvedor também recomenda."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. O PromptQuorum não inspecionou o código nem o tráfego de rede."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão e velocidade.** Nada foi ditado, então não podemos dizer como cada modelo de voz se sai.",
          "**Declarações de privacidade.** As afirmações «sem telemetria» e «nenhum áudio sai do dispositivo» não foram conferidas no tráfego de rede.",
          "**Beta do Windows.** O código dela não é público, então seu comportamento não pode ser lido no repositório."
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
            "App": "[FluidVoice](/pt/power-local-llm/fluidvoice-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Grátis / GPL-3.0",
            "Diferença principal": "App de ditado gratuito para Mac com modelos de voz locais e limpeza de texto local opcional"
          },
          {
            "App": "[VoiceInk](/pt/power-local-llm/voiceink-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Pago, único / código GPL-3.0",
            "Diferença principal": "Ditado no Mac com modelos locais e preço único"
          },
          {
            "App": "[OpenWhispr](/pt/power-local-llm/openwhispr-review)",
            "Plataformas": "Windows, Mac, Linux, iPhone",
            "Preço / licença": "Freemium / MIT",
            "Diferença principal": "Ditado e notas de reuniões em mais plataformas; planos pagos acrescentam recursos em nuvem"
          }
        ],
        "note": "Confira a licença e as plataformas na página de cada projeto; nenhum deles foi testado lado a lado."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Blitztext é gratuito?",
            "a": "Sim, segundo o FAQ: gratuito e de código aberto com licença MIT, sem assinatura, conta ou versão Pro; um provedor de modelos que você adicionar cobra separadamente."
          },
          {
            "q": "O Blitztext funciona no Windows?",
            "a": "Só como uma primeira beta que apenas dita, para Windows 11 24H2 em x64, segundo o site; para o Windows 10, a Blackboat indica um porte da comunidade que ela não mantém."
          },
          {
            "q": "Quais idiomas o Blitztext entende?",
            "a": "Segundo o FAQ, o Parakeet Ultra reconhece 25 idiomas europeus, incluindo alemão e inglês, e o Whisper cerca de 100. O PromptQuorum não testou a precisão."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Blitztext serve para usuários de Mac e iPhone que querem ditado gratuito e de código aberto de uma empresa alemã identificada e aceitam que os modos de escrita locais com IA exigem o Apple Intelligence no macOS 26 ou um provedor próprio.",
          "As ressalvas: o PromptQuorum não o testou, a beta do Windows só dita e o código dela é fechado, as reuniões são beta, e o desenvolvedor não oferece garantia nem suporte prometido."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Blitztext](https://blitztext.de/) — recursos, FAQ, privacidade e downloads, lido em 25 de dezembro de 2026.",
          "[Notas de privacidade do app](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — o que fica no dispositivo e o que sai dele, lido em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/cmagnussen/blitztext-app) — código e licença MIT, lido em 25 de dezembro de 2026.",
          "[Versões](https://github.com/cmagnussen/blitztext-app/releases) — versão do Mac 1.21.1 e etapas de instalação, lido em 25 de dezembro de 2026.",
          "[Página da App Store](https://apps.apple.com/br/app/blitztext-by-blackboat/id6762252905) — app de iPhone e vendedor, lido em 25 de dezembro de 2026.",
          "[Aviso legal da Blackboat](https://www.blackboat.com/impressum) — empresa e sede, lido em 25 de dezembro de 2026.",
          "[Política de privacidade da Blackboat](https://www.blackboat.com/datenschutz) — política de privacidade da empresa, lido em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[FluidVoice Review](/pt/power-local-llm/fluidvoice-review) — um app de ditado gratuito para Mac.",
          "[VoiceInk Review](/pt/power-local-llm/voiceink-review) — ditado no Mac com preço único.",
          "[OpenWhispr Review](/pt/power-local-llm/openwhispr-review) — ditado e notas de reuniões em várias plataformas.",
          "[LLMs locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de voz lado a lado.",
          "[Diretório de software de LLMs locais](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Blitztext レビュー：文章モードはmacOS 26が必要",
    "seoTitle": "Blitztext レビュー：文章モードはmacOS 26が必要",
    "intro": "[Blitztext](https://blitztext.de/)は、ハンブルクのBlackboat Internet GmbHが公開する、MacとiPhone向けのMITライセンス無料音声入力アプリで、Windows版はベータです。このレビューは公式サイト、[リポジトリ](https://github.com/cmagnussen/blitztext-app)、App Storeの掲載情報、Blackboatの運営者情報とプライバシーポリシーを2026年12月25日に確認した内容に基づき、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "BlitztextはMacとiPhone向けのMITライセンス無料音声入力アプリ。AI文章モードがローカルで動くのは、macOS 26以降のApple Intelligenceを使う場合のみです。",
    "twitterDescription": "Blitztextレビュー：Blackboatの無料音声入力アプリ。ローカルの文章モードにはmacOS 26のApple Intelligenceが必要で、なければ外部プロバイダを設定します。",
    "audience": "無料のオープンソース音声入力を探すMac・iPhoneユーザーで、導入前にAI文章モードの条件を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "blitztext レビュー",
    "targetKeywords": [
      "blitztext",
      "blitztext レビュー",
      "blitztext アプリ",
      "blitztext Mac 音声入力",
      "blitztext Windows ベータ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**Blitztextは、MacとiPhone向け（Windowsはベータ）の無料音声入力アプリで、ショートカットを押したまま話して離すと、カーソル位置にテキストが入ります。** **[FAQ](https://blitztext.de/#faq)によると、AI文章モードがローカルで動くのはmacOS 26以降でApple Intelligenceを使う場合のみで、それ以外は独自のモデルプロバイダを追加するか、通常の音声入力だけを使います。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Blitztextは音声を端末内に留めますか？",
        "answer": "開発元によると、はい。[プライバシーの説明](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)では、音声認識はMacまたはiPhone上で動き、Blitztextにバックエンドはないとされています。モデルはHugging Faceから、更新確認はGitHubへ、自分で追加したモデルプロバイダには認識後のテキスト（音声ではない）が送られます。",
        "bullets": [
          "公式サイトによると、Mac版は無料でMITライセンス。Windowsベータのコードは非公開です。",
          "Mac：macOS 14以降、iPhone：iOS 18以降、Windowsベータ：Windows 11 24H2。",
          "確認したMac版の最新リリース：1.21.1（2026年12月18日公開）。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Blitztextを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Blitztextとは",
        "anchor": "what-is-blitztext"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "開発元が示す機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと権限",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替候補",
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
            "text": "Blitztextは、開発元によると端末上でParakeetやWhisperのモデルで文字起こしする、Blackboatの無料のMac・iPhone向け音声入力アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "fn + Shiftなどのショートカットを押したまま話して離すと、カーソル位置にテキストが貼り付けられます。ほかの3つのモードは、書き直し、穏やかな文面への調整、絵文字の追加を行います。"
          }
        ],
        "items": [
          "Mac版[1.21.1](https://github.com/cmagnussen/blitztext-app/releases)は2026年12月18日に公開され、2026年12月25日に修正が取り込まれたため、放置プロジェクトの警告は該当しません。",
          "ライセンス：Mac版アプリのコードは[MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE)。公式サイトによると、サブスクリプション、アカウント、Pro版はありません。",
          "文章モード：FAQによると、ローカルで動くのはmacOS 26以降のApple Intelligenceを使う場合のみ。",
          "運営会社：運営者情報によると、ドイツ・ハンブルクのBlackboat Internet GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、リポジトリ、App Storeの掲載情報、プライバシーの説明に基づきます。PromptQuorumはBlitztextのインストール、実行、計測をしておらず、精度と速度は未検証です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Blitztextを導入する前に",
        "content": "**インストール前に、macOSのバージョンと対応プラットフォームを確認してください。**",
        "items": [
          "[FAQ](https://blitztext.de/#faq)によると、文章モードがローカルで動くのはmacOS 26以降のApple Intelligenceを使う場合です。使えない場合は、認識後のテキストを受け取る独自のモデルプロバイダを設定するか、通常の音声入力だけを使います。",
          "Windows版は音声入力のみの初のベータです。[サイト](https://blitztext.de/download/windows)によると、コードは公開リポジトリになく、x64のWindows 11 24H2と約3 GBの空き容量が必要です。公式サイトによると、Windows 10は対象外です。",
          "会議機能はベータ表記で、Apple Siliconが必要です。FAQによると、会議用のローカル言語モデルには16 GB以上のメモリが必要で、開発元は録音前に全員の同意を取るよう求めています。",
          "公式サイトはBlitztextを、保証もサポートの約束もない学習用プロジェクトとしています。インターフェースはドイツ語と説明されたままですが、1.21のリリースノートには英語対応が追加されたとあります。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはテストしていません。"
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "Blitztextとは",
        "content": [
          "**Blitztextは、逐語、文章化、穏やかな文面、絵文字付きの4つのモードを持つ音声入力アプリです。** モードごとにショートカットがあり、アプリやサイトごとに割り当てられます。Macではメニューバーに常駐し、iPhone版は専用の音声入力キーボードを備えます。",
          "Blackboat Internet GmbHが独自のプロジェクトとして公開しており、[運営者情報](https://www.blackboat.com/impressum)はハンブルクを所在地としています。WindowsやLinux向けのコミュニティ製ポートなど、名前の似たアプリやフォークはBlackboat製ではないと公式サイトは説明しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Macではリリースのアーカイブを展開してアプリをアプリケーションフォルダへ移し、iPhoneではApp Storeを使います。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "macOS 14以降",
            "入手先": "[リリースページ](https://github.com/cmagnussen/blitztext-app/releases)のBlitztext-macOS-1.21.1-57-download.zip。展開してBlitztext.appをアプリケーションへ移動"
          },
          {
            "項目": "iPhone、iOS 18以降",
            "入手先": "App Storeの[Blitztext by Blackboat](https://apps.apple.com/jp/app/blitztext-by-blackboat/id6762252905)"
          },
          {
            "項目": "Windows 11 24H2（ベータ）",
            "入手先": "[ダウンロードページ](https://blitztext.de/download/windows)。音声入力のみ"
          },
          {
            "項目": "公式サイト",
            "入手先": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[Blackboatのプライバシーポリシー](https://www.blackboat.com/datenschutz)と[アプリのプライバシーの説明](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app)、MIT"
          }
        ],
        "note": "リリースノートによると、Mac版のアーカイブは署名され、Appleの公証を受けています。FAQによると、Parakeet UltraはどのMacでも動き、WhisperはApple Siliconのみです。"
      },
      "features": {
        "id": "key-features",
        "title": "開発元が示す機能",
        "content": [
          "**各項目は公式サイト、リポジトリ、App Storeの掲載情報の記載で、テストはしていません。**"
        ],
        "items": [
          "**4つのモード。** 逐語の音声入力、文章化、穏やかな文面、絵文字付き。文体（丁寧、標準、くだけた）や独自の指示も設定できます。",
          "**音声モデル。** FAQによると、Parakeet Ultraは25のヨーロッパ言語、Whisperは約100言語に対応し、モデルは一度ダウンロードします。",
          "**会議（ベータ）。** 会議室やオンライン通話を録音し、話者を判別して、決定事項とToDoを含む要約を作ります。公式サイトによると録音は後で削除されます。",
          "**辞書と置換。** 名前や用語の表記を固定でき、ボイスメッセージをアプリにドロップして文字にできます。",
          "**iPhone。** 同じモードと専用の音声入力キーボードを備え、公式サイトによると認識は端末上で行います。",
          "**Windowsベータ。** Parakeet Ultra（2.5 GB）またはCohere Transcribe 2 Nano（646 MB）で音声入力のみ。モード、会議、辞書は未搭載です。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと権限",
        "content": [
          "**開発元によると、Blitztextにはアカウントも分析もバックエンドもなく、音声認識、Apple Intelligenceを使う文章モード、会議は端末上で動きます。** 外へ出る通信は[プライバシーの説明](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)に列挙されています。Hugging Faceからのモデルのダウンロード、オフにできるGitHubへの更新確認、自分で入力する任意のモデルプロバイダ（認識後のテキストを受け取り、音声は受け取らない）です。",
          "Windowsベータは、インストーラーのダウンロードと更新確認に開発元のサーバーを約1日1回使い、更新確認はオフにできます。音声入力アプリはどのアプリでも話した内容を扱います。開発元も勧めているとおり、会議を録音する前に全員の同意を得てください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の説明です。PromptQuorumはコードも通信も調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**精度と速度。** 音声入力を実行していないため、各音声モデルの性能は判断できません。",
          "**プライバシーの記載。** テレメトリなし、音声は端末外に出ないという記載を、ネットワーク通信で確認していません。",
          "**Windowsベータ。** コードが非公開のため、リポジトリで動作を確認できません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応OS",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[FluidVoice](/ja/power-local-llm/fluidvoice-review)",
            "対応OS": "Mac",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "ローカル音声モデルと任意のローカルテキスト整形を備えた、Mac向け無料音声入力アプリ"
          },
          {
            "アプリ": "[VoiceInk](/ja/power-local-llm/voiceink-review)",
            "対応OS": "Mac",
            "価格 / ライセンス": "有料・買い切り / GPL-3.0ソース",
            "主な違い": "ローカルモデルと買い切り価格のMac向け音声入力。iPhone版は別アプリ"
          },
          {
            "アプリ": "[OpenWhispr](/ja/power-local-llm/openwhispr-review)",
            "対応OS": "Windows、Mac、Linux、iPhone",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "より多くのプラットフォームで使える音声入力と会議メモ。有料プランでクラウド機能が加わる"
          }
        ],
        "note": "ライセンスと対応OSは各プロジェクトのページで確認してください。並べての比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Blitztextは無料ですか？",
            "a": "はい。FAQによると、MITライセンスの無料オープンソースで、サブスクリプション、アカウント、Pro版はありません。自分で追加したモデルプロバイダは別途課金されます。"
          },
          {
            "q": "BlitztextはWindowsで使えますか？",
            "a": "公式サイトによると、x64のWindows 11 24H2向けの、音声入力のみの初のベータとしてのみ利用できます。Windows 10向けには、Blackboatが保守していないコミュニティ製ポートが案内されています。"
          },
          {
            "q": "Blitztextはどの言語に対応しますか？",
            "a": "FAQによると、Parakeet Ultraはドイツ語と英語を含む25のヨーロッパ言語、Whisperは約100言語を認識します。PromptQuorumは精度をテストしていません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Blitztextは、社名が明示されたドイツ企業の無料オープンソース音声入力を使いたいMac・iPhoneユーザーで、ローカルのAI文章モードにmacOS 26のApple Intelligenceか独自のプロバイダが必要な点を受け入れられる方に向いています。",
          "留意点：PromptQuorumはテストしておらず、Windowsベータは音声入力のみでコードは非公開、会議はベータで、開発元は保証もサポートの約束もしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Blitztext公式サイト](https://blitztext.de/) — 機能、FAQ、プライバシー、ダウンロード, 2026年12月25日確認.",
          "[アプリのプライバシーの説明](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — 端末内に残るものと外へ出るもの, 2026年12月25日確認.",
          "[GitHubリポジトリ](https://github.com/cmagnussen/blitztext-app) — コードとMITライセンス, 2026年12月25日確認.",
          "[リリース](https://github.com/cmagnussen/blitztext-app/releases) — Mac版1.21.1とインストール手順, 2026年12月25日確認.",
          "[App Storeの掲載情報](https://apps.apple.com/jp/app/blitztext-by-blackboat/id6762252905) — iPhoneアプリと販売元, 2026年12月25日確認.",
          "[Blackboatの運営者情報](https://www.blackboat.com/impressum) — 会社と所在地, 2026年12月25日確認.",
          "[Blackboatのプライバシーポリシー](https://www.blackboat.com/datenschutz) — 会社のプライバシーポリシー, 2026年12月25日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FluidVoice Review](/ja/power-local-llm/fluidvoice-review) — Mac向けの無料音声入力アプリ。",
          "[VoiceInk Review](/ja/power-local-llm/voiceink-review) — 買い切り価格のMac向け音声入力。",
          "[OpenWhispr Review](/ja/power-local-llm/openwhispr-review) — 複数のプラットフォームで使える音声入力と会議メモ。",
          "[ローカルLLMの音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[ローカルLLMソフトウェア一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Blitztext 点评：写作模式需 macOS 26",
    "seoTitle": "Blitztext 点评：写作模式需 macOS 26",
    "intro": "[Blitztext](https://blitztext.de/) 是汉堡 Blackboat Internet GmbH 发布的采用 MIT 许可证的免费听写应用，支持 Mac 和 iPhone，另有 Windows 测试版。本点评基于其官网、[代码仓库](https://github.com/cmagnussen/blitztext-app)、App Store 页面以及 Blackboat 的公司信息和隐私政策（阅读于2026年12月25日）；PromptQuorum 未安装也未测试该应用。",
    "metaDescription": "Blitztext 是适用于 Mac 和 iPhone 的免费 MIT 听写应用。其 AI 写作模式只有在 macOS 26 及以上并使用 Apple Intelligence 时才在本地运行。",
    "twitterDescription": "Blitztext 点评：Blackboat 的免费 Mac 和 iPhone 听写应用。本地写作模式需要 macOS 26 的 Apple Intelligence，否则需自行添加模型服务商。",
    "audience": "想用免费开源听写工具的 Mac 和 iPhone 用户，希望在安装前了解 AI 写作模式的要求。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "blitztext 点评",
    "targetKeywords": [
      "blitztext",
      "blitztext 点评",
      "blitztext 应用",
      "blitztext Mac 听写",
      "blitztext Windows 测试版"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**Blitztext 是适用于 Mac 和 iPhone（Windows 为测试版）的免费听写应用：按住快捷键说话，松开后文字出现在光标处。** **据其 [FAQ](https://blitztext.de/#faq)，AI 写作模式只有在 macOS 26 及以上并使用 Apple Intelligence 时才在本地运行；否则需要自行添加模型服务商，或只使用普通听写。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Blitztext 会把我的语音留在设备上吗？",
        "answer": "据开发者称，会：[隐私说明](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)称语音识别在你的 Mac 或 iPhone 上运行，Blitztext 没有后端。模型从 Hugging Face 下载，更新检查访问 GitHub，你自己添加的模型服务商会收到识别后的文本，而不是音频。",
        "bullets": [
          "据官网，Mac 应用免费并采用 MIT 许可证；Windows 测试版代码未公开。",
          "Mac：macOS 14 及以上；iPhone：iOS 18 及以上；Windows 测试版：Windows 11 24H2。",
          "已阅读的 Mac 最新版本：1.21.1，发布于 2026 年 12 月 18 日。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Blitztext 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Blitztext 是什么？",
        "anchor": "what-is-blitztext"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "开发者列出的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流与权限",
        "anchor": "privacy"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
            "text": "Blitztext 是 Blackboat 推出的免费 Mac 和 iPhone 听写应用，据开发者称在设备上用 Parakeet 或 Whisper 模型转写。"
          },
          {
            "type": "plain-terms",
            "text": "按住 fn + Shift 之类的快捷键说话，松开后文字粘贴到光标处。另外三种模式可改写文字、缓和语气或添加表情符号。"
          }
        ],
        "items": [
          "Mac 版 [1.21.1](https://github.com/cmagnussen/blitztext-app/releases) 发布于 2026 年 12 月 18 日，并在 2026 年 12 月 25 日合并了一处修复，因此不适用项目停更警告。",
          "许可证：Mac 应用代码采用 [MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE)；据官网，没有订阅、账号或 Pro 版本。",
          "写作模式：据 FAQ，只有在 macOS 26 及以上并使用 Apple Intelligence 时才在本地运行。",
          "公司：据其公司信息，为德国汉堡的 Blackboat Internet GmbH。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "基于官网、代码仓库、App Store 页面和隐私说明。PromptQuorum 未安装、运行或测评 Blitztext；准确度和速度未经验证。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Blitztext 之前",
        "content": "**安装前请先确认 macOS 版本和平台。**",
        "items": [
          "[FAQ](https://blitztext.de/#faq) 称，写作模式在 macOS 26 及以上借助 Apple Intelligence 在本地运行；没有它时，你需要填写自己的模型服务商（它会收到识别后的文本），或只使用普通听写。",
          "Windows 版是首个测试版，只能听写；据[官网](https://blitztext.de/download/windows)，其代码不在公开仓库中，需要 x64 的 Windows 11 24H2 和约 3 GB 可用空间，据官网，不支持 Windows 10。",
          "会议功能标注为测试版，需要 Apple Silicon；据 FAQ，会议用的本地语言模型至少需要 16 GB 内存；开发者要求录音前征得所有人同意。",
          "官网称 Blitztext 是没有保证、也不承诺支持的学习项目。官网仍把界面描述为德语，而 1.21 版发布说明称已加入英语。"
        ],
        "note": "阅读于2026年12月25日；PromptQuorum 未测试其中任何内容。"
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "Blitztext 是什么？",
        "content": [
          "**Blitztext 是一款有四种模式的听写应用：逐字文本、书面化版本、语气更平和的版本和带表情符号的版本。** 每种模式有自己的快捷键，可按应用或网站设置。它常驻 Mac 菜单栏；iPhone 应用带有自己的听写键盘。",
          "Blackboat Internet GmbH 将其作为独立项目发布，其[公司信息](https://www.blackboat.com/impressum)注明总部在汉堡。据官网，名称相近的其他应用和分支（如 Windows 和 Linux 的社区移植）并非 Blackboat 出品。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在 Mac 上解压发布压缩包并把应用移到“应用程序”；在 iPhone 上通过 App Store 获取。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "macOS 14 及以上",
            "获取方式": "[发布页面](https://github.com/cmagnussen/blitztext-app/releases)上的 Blitztext-macOS-1.21.1-57-download.zip；解压后把 Blitztext.app 移到“应用程序”"
          },
          {
            "选项": "iPhone，iOS 18 及以上",
            "获取方式": "App Store 上的 [Blitztext by Blackboat](https://apps.apple.com/us/app/blitztext-by-blackboat/id6762252905)"
          },
          {
            "选项": "Windows 11 24H2（测试版）",
            "获取方式": "[下载页面](https://blitztext.de/download/windows)；仅支持听写"
          },
          {
            "选项": "官方网站",
            "获取方式": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "选项": "隐私政策",
            "获取方式": "[Blackboat 隐私政策](https://www.blackboat.com/datenschutz)和[应用隐私说明](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "选项": "源代码",
            "获取方式": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app)，MIT"
          }
        ],
        "note": "据发布说明，Mac 压缩包已签名并经 Apple 公证。据 FAQ，Parakeet Ultra 可在所有 Mac 上运行，Whisper 只支持 Apple Silicon。"
      },
      "features": {
        "id": "key-features",
        "title": "开发者列出的功能",
        "content": [
          "**每一项都来自官网、代码仓库和 App Store 页面，均未测试。**"
        ],
        "items": [
          "**四种模式。** 逐字听写、书面化版本、语气更平和的版本和带表情符号的版本，可设置文风（正式、中性或随意）和自定义指令。",
          "**语音模型。** 据 FAQ，Parakeet Ultra 覆盖 25 种欧洲语言，Whisper 约 100 种；模型只需下载一次。",
          "**会议（测试版）。** 录制会议室或在线通话，识别谁在说话，并生成包含决定和待办的摘要；据官网，录音随后删除。",
          "**词典与替换。** 为姓名和术语固定写法；也可把语音消息拖到应用上得到文字。",
          "**iPhone。** 相同的模式和专用听写键盘，据官网识别在手机上进行。",
          "**Windows 测试版。** 用 Parakeet Ultra（2.5 GB）或 Cohere Transcribe 2 Nano（646 MB）听写；模式、会议和词典尚未提供。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流与权限",
        "content": [
          "**据开发者称，Blitztext 没有账号、统计分析和后端；语音识别、使用 Apple Intelligence 的写作模式和会议都在你的设备上运行。** [隐私说明](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)列出了会离开设备的内容：从 Hugging Face 下载模型、可关闭的 GitHub 更新检查，以及你自己填写的可选模型服务商（它会收到识别后的文本，不会收到音频）。",
          "Windows 测试版还通过开发者自己的服务器下载安装程序并约每天检查一次更新，更新检查可以关闭。听写应用会读取你对任何应用说的话；如开发者所建议，录制会议前请征得所有人同意。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说法。PromptQuorum 未检查代码或网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确度与速度。** 我们没有运行任何听写，因此无法评价两种语音模型的表现。",
          "**隐私说法。** “无遥测”和“音频不离开设备”的说法未对照网络流量核实。",
          "**Windows 测试版。** 其代码未公开，无法在仓库中查看其行为。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[FluidVoice](/zh/power-local-llm/fluidvoice-review)",
            "平台": "Mac",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "带本地语音模型和可选本地文本润色的免费 Mac 听写应用"
          },
          {
            "应用": "[VoiceInk](/zh/power-local-llm/voiceink-review)",
            "平台": "Mac",
            "价格 / 许可证": "付费，一次性 / GPL-3.0 源码",
            "主要区别": "使用本地模型、一次性付费的 Mac 听写"
          },
          {
            "应用": "[OpenWhispr](/zh/power-local-llm/openwhispr-review)",
            "平台": "Windows、Mac、Linux、iPhone",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "支持更多平台的听写和会议笔记；付费方案增加云功能"
          }
        ],
        "note": "许可证和平台请以各项目自己的页面为准；这些应用均未做并排测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Blitztext 免费吗？",
            "a": "免费，据 FAQ：采用 MIT 许可证的免费开源软件，没有订阅、账号或 Pro 版本；你自己添加的模型服务商另行收费。"
          },
          {
            "q": "Blitztext 能在 Windows 上用吗？",
            "a": "据官网，目前只有首个仅支持听写的测试版，适用于 x64 的 Windows 11 24H2；对于 Windows 10，Blackboat 指向一个并非由其维护的社区移植版。"
          },
          {
            "q": "Blitztext 支持哪些语言？",
            "a": "据 FAQ，Parakeet Ultra 识别 25 种欧洲语言（含德语和英语），Whisper 约 100 种。PromptQuorum 未测试准确度。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Blitztext 适合想用一家署名的德国公司提供的免费开源听写工具、并接受本地 AI 写作模式需要 macOS 26 的 Apple Intelligence 或自备服务商的 Mac 和 iPhone 用户。",
          "需要保留的方面：PromptQuorum 未测试；Windows 测试版只能听写且代码未公开；会议为测试版；开发者不提供保证，也不承诺支持。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Blitztext 官网](https://blitztext.de/) — 功能、FAQ、隐私和下载, 2026年12月25日阅读.",
          "[应用隐私说明](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — 哪些留在设备上、哪些会离开, 2026年12月25日阅读.",
          "[GitHub 仓库](https://github.com/cmagnussen/blitztext-app) — 代码和 MIT 许可证, 2026年12月25日阅读.",
          "[发布页面](https://github.com/cmagnussen/blitztext-app/releases) — Mac 版 1.21.1 及安装步骤, 2026年12月25日阅读.",
          "[App Store 页面](https://apps.apple.com/us/app/blitztext-by-blackboat/id6762252905) — iPhone 应用和发行方, 2026年12月25日阅读.",
          "[Blackboat 公司信息](https://www.blackboat.com/impressum) — 公司与总部, 2026年12月25日阅读.",
          "[Blackboat 隐私政策](https://www.blackboat.com/datenschutz) — 公司隐私政策, 2026年12月25日阅读."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[FluidVoice Review](/zh/power-local-llm/fluidvoice-review) — 一款免费的 Mac 听写应用。",
          "[VoiceInk Review](/zh/power-local-llm/voiceink-review) — 一次性付费的 Mac 听写。",
          "[OpenWhispr Review](/zh/power-local-llm/openwhispr-review) — 多平台听写与会议笔记。",
          "[本地 LLM 语音与音频对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 并排比较语音工具。",
          "[本地 LLM 软件目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "مراجعة Blitztext: أوضاع الكتابة المحلية تتطلب macOS 26",
    "seoTitle": "مراجعة Blitztext: أوضاع الكتابة المحلية تتطلب macOS 26",
    "intro": "[Blitztext](https://blitztext.de/) تطبيق إملاء مجاني بترخيص MIT من شركة Blackboat Internet GmbH في هامبورغ لأجهزة Mac وiPhone، مع نسخة تجريبية لنظام Windows. تستند هذه المراجعة إلى موقعه و[مستودعه](https://github.com/cmagnussen/blitztext-app) وصفحته في App Store وبيانات Blackboat القانونية وسياسة خصوصيتها كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق ولم يختبره.",
    "metaDescription": "Blitztext تطبيق إملاء مجاني (MIT) لـ Mac وiPhone. تعمل أوضاع الكتابة بالذكاء الاصطناعي محليًّا فقط مع Apple Intelligence على macOS 26 أو أحدث.",
    "twitterDescription": "مراجعة Blitztext: إملاء مجاني لـ Mac وiPhone من Blackboat. الأوضاع المحلية تتطلب Apple Intelligence على macOS 26، وإلا تضيف مزوّدًا بنفسك.",
    "audience": "مستخدمو Mac وiPhone الذين يريدون إملاءً مجانيًّا ومفتوح المصدر ويريدون معرفة متطلبات أوضاع الكتابة بالذكاء الاصطناعي قبل التثبيت.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة blitztext",
    "targetKeywords": [
      "blitztext",
      "مراجعة blitztext",
      "تطبيق blitztext",
      "إملاء blitztext على Mac",
      "blitztext نسخة Windows التجريبية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**Blitztext تطبيق إملاء مجاني لـ Mac وiPhone مع نسخة تجريبية لـ Windows: تضغط اختصارًا وتتكلم ثم تفلته فيظهر النص عند المؤشر.** **بحسب [الأسئلة الشائعة](https://blitztext.de/#faq) تعمل أوضاع الكتابة بالذكاء الاصطناعي محليًّا فقط مع Apple Intelligence على macOS 26 أو أحدث؛ وإلا تضيف مزوّد نماذج خاصًّا بك أو تكتفي بالإملاء العادي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Blitztext صوتي على جهازي؟",
        "answer": "بحسب المطوّر نعم: تقول [ملاحظات الخصوصية](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) إن التعرّف على الكلام يعمل على Mac أو iPhone وإن Blitztext بلا خادم خلفي. تُنزَّل النماذج من Hugging Face، ويتصل فحص التحديثات بـ GitHub، أما مزوّد النماذج الذي تضيفه بنفسك فيتلقى النص المُتعرَّف عليه لا الصوت.",
        "bullets": [
          "مجاني وبترخيص MIT لتطبيق Mac بحسب الموقع؛ وشيفرة النسخة التجريبية لـ Windows غير علنية.",
          "Mac: macOS 14 أو أحدث؛ iPhone: iOS 18 أو أحدث؛ النسخة التجريبية لـ Windows: Windows 11 24H2.",
          "آخر إصدار Mac قُرئ: 1.21.1، نُشر في 18 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Blitztext",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Blitztext؟",
        "anchor": "what-is-blitztext"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات بحسب المطوّر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والأذونات",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
        "label": "مقالات ذات صلة",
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
            "text": "Blitztext تطبيق إملاء مجاني من Blackboat لـ Mac وiPhone ينسخ الكلام بحسب المطوّر على الجهاز بنماذج Parakeet أو Whisper."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا مثل fn + Shift وتتكلم ثم تفلته فيُلصق النص عند المؤشر. وتعيد ثلاثة أوضاع أخرى صياغة النص أو تهدّئ نبرته أو تضيف رموزًا تعبيرية."
          }
        ],
        "items": [
          "نُشر إصدار Mac [1.21.1](https://github.com/cmagnussen/blitztext-app/releases) في 18 ديسمبر 2026 ودُمج إصلاح في 25 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: [MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE) لشيفرة تطبيق Mac؛ وبحسب الموقع لا اشتراك ولا حساب ولا نسخة Pro.",
          "أوضاع الكتابة: محلية فقط مع Apple Intelligence على macOS 26 أو أحدث، بحسب الأسئلة الشائعة.",
          "الشركة: Blackboat Internet GmbH في هامبورغ بألمانيا، بحسب بياناتها القانونية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى الموقع والمستودع وصفحة App Store وملاحظات الخصوصية. لم يثبّت PromptQuorum تطبيق Blitztext ولم يشغّله ولم يقِس أداءه؛ الدقة والسرعة غير مُتحقَّق منهما."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Blitztext",
        "content": "**تحقّق من إصدار macOS والمنصة قبل التثبيت.**",
        "items": [
          "تقول [الأسئلة الشائعة](https://blitztext.de/#faq) إن أوضاع الكتابة تعمل محليًّا مع Apple Intelligence بدءًا من macOS 26؛ وبدونه تُدخل مزوّد نماذج خاصًّا بك فيتلقى النص المُتعرَّف عليه، أو تستخدم الإملاء العادي.",
          "نسخة Windows أول نسخة تجريبية وهي للإملاء فقط؛ وبحسب [الموقع](https://blitztext.de/download/windows) ليست شيفرتها في المستودع العلني، وتتطلب Windows 11 24H2 على معالج x64 ونحو 3 غيغابايت من المساحة الحرة. ولا يُدعم Windows 10 بحسب الموقع.",
          "الاجتماعات موسومة تجريبية وتتطلب Apple Silicon، ويحتاج النموذج اللغوي المحلي للاجتماعات إلى 16 غيغابايت من الذاكرة على الأقل بحسب الأسئلة الشائعة؛ ويطلب المطوّر موافقة الجميع قبل التسجيل.",
          "يصف الموقع Blitztext بأنه مشروع تعليمي بلا ضمان وبلا دعم موعود. ولا يزال يصف الواجهة بأنها ألمانية، بينما تذكر ملاحظات الإصدار 1.21 إضافة الإنجليزية."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ لم يختبر PromptQuorum أيًّا من هذا."
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "ما هو Blitztext؟",
        "content": [
          "**Blitztext تطبيق إملاء بأربعة أوضاع: نص حرفي ونسخة مكتوبة ونسخة أهدأ ونسخة مع رموز تعبيرية.** لكل وضع اختصاره، ويمكن تحديده لكل تطبيق أو موقع. يعمل من شريط قوائم Mac، ويضيف تطبيق iPhone لوحة مفاتيح إملاء خاصة به.",
          "تنشره Blackboat Internet GmbH بوصفه مشروعًا خاصًّا بها، وتذكر [بياناتها القانونية](https://www.blackboat.com/impressum) هامبورغ مقرًّا. أما التطبيقات والتفرّعات المشابهة في الاسم، مثل منافذ المجتمع لـ Windows وLinux، فليست من Blackboat بحسب الموقع."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**على Mac تفك ضغط أرشيف الإصدار وتنقل التطبيق إلى التطبيقات؛ وعلى iPhone تستخدم App Store.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS 14+",
            "طريقة الحصول عليه": "Blitztext-macOS-1.21.1-57-download.zip من [صفحة الإصدارات](https://github.com/cmagnussen/blitztext-app/releases)؛ فكّ الضغط وانقل Blitztext.app إلى التطبيقات"
          },
          {
            "الخيار": "iPhone، iOS 18+",
            "طريقة الحصول عليه": "[Blitztext by Blackboat](https://apps.apple.com/sa/app/blitztext-by-blackboat/id6762252905) في App Store"
          },
          {
            "الخيار": "Windows 11 24H2 (تجريبي)",
            "طريقة الحصول عليه": "[صفحة التنزيل](https://blitztext.de/download/windows)؛ للإملاء فقط"
          },
          {
            "الخيار": "الموقع الإلكتروني",
            "طريقة الحصول عليه": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[سياسة خصوصية Blackboat](https://www.blackboat.com/datenschutz) و[ملاحظات خصوصية التطبيق](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app)، MIT"
          }
        ],
        "note": "أرشيف Mac موقَّع وموثَّق من Apple بحسب ملاحظات الإصدار. ويعمل Parakeet Ultra على كل أجهزة Mac، بينما يتطلب Whisper معالج Apple Silicon، بحسب الأسئلة الشائعة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات بحسب المطوّر",
        "content": [
          "**كل نقطة مأخوذة من الموقع والمستودع وصفحة App Store، ولم يُختبر أيٌّ منها.**"
        ],
        "items": [
          "**أربعة أوضاع.** إملاء حرفي ونسخة مكتوبة ونسخة أهدأ ونسخة مع رموز تعبيرية، مع أسلوب (رسمي أو محايد أو غير رسمي) وتعليمات خاصة.",
          "**نماذج الكلام.** يغطي Parakeet Ultra 25 لغة أوروبية ويغطي Whisper نحو 100 لغة بحسب الأسئلة الشائعة؛ وتُنزَّل النماذج مرة واحدة.",
          "**الاجتماعات (تجريبي).** يسجّل غرفة أو مكالمة عبر الإنترنت ويحدد من يتكلم ويكتب ملخصًّا بالقرارات والمهام؛ وتُحذف التسجيلات بعد ذلك بحسب الموقع.",
          "**القاموس والاستبدالات.** كتابة ثابتة للأسماء والمصطلحات، ويمكن إسقاط الرسائل الصوتية على التطبيق للحصول على نص.",
          "**iPhone.** الأوضاع نفسها ولوحة مفاتيح إملاء خاصة، والتعرّف على الهاتف بحسب الموقع.",
          "**النسخة التجريبية لـ Windows.** إملاء بـ Parakeet Ultra (2.5 غيغابايت) أو Cohere Transcribe 2 Nano (646 ميغابايت)؛ والأوضاع والاجتماعات والقاموس غير متوفرة بعد."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والأذونات",
        "content": [
          "**بحسب المطوّر لا حساب في Blitztext ولا تحليلات ولا خادم خلفي؛ ويعمل التعرّف على الكلام وأوضاع الكتابة مع Apple Intelligence والاجتماعات على جهازك.** تسرد [ملاحظات الخصوصية](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) ما يغادر الجهاز: تنزيل النماذج من Hugging Face، وفحص تحديثات عند GitHub يمكن إيقافه، ومزوّد نماذج اختياري تُدخله بنفسك فيتلقى النص المُتعرَّف عليه دون الصوت.",
          "وعلى Windows تنزّل النسخة التجريبية المثبّت وتفحص التحديثات عبر خادم المطوّر نحو مرة يوميًّا ويمكن إيقاف ذلك. وتطبيق الإملاء يقرأ ما تقوله في أي تطبيق؛ فاطلب موافقة الجميع قبل تسجيل اجتماع كما ينصح المطوّر أيضًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم يفحص PromptQuorum الشيفرة ولا حركة الشبكة."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة والسرعة.** لم نجرِ أي إملاء، لذا لا نستطيع الحكم على أداء أيٍّ من نموذجي الكلام.",
          "**تصريحات الخصوصية.** لم نتحقق من «بلا قياس عن بُعد» ومن «لا يغادر الصوت الجهاز» عبر حركة الشبكة.",
          "**النسخة التجريبية لـ Windows.** شيفرتها غير علنية، فلا يمكن قراءة سلوكها في المستودع."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[FluidVoice](/ar/power-local-llm/fluidvoice-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "تطبيق إملاء مجاني لـ Mac بنماذج كلام محلية وتنقيح نص محلي اختياري"
          },
          {
            "التطبيق": "[VoiceInk](/ar/power-local-llm/voiceink-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مدفوع، مرة واحدة / مصدر GPL-3.0",
            "الفرق الرئيسي": "إملاء على Mac بنماذج محلية وسعر لمرة واحدة"
          },
          {
            "التطبيق": "[OpenWhispr](/ar/power-local-llm/openwhispr-review)",
            "المنصات": "Windows وMac وLinux وiPhone",
            "السعر / الترخيص": "مجاني جزئيًّا / MIT",
            "الفرق الرئيسي": "إملاء وملاحظات اجتماعات على منصات أكثر؛ والخطط المدفوعة تضيف ميزات سحابية"
          }
        ],
        "note": "تحقق من الترخيص والمنصات في صفحة كل مشروع؛ ولم يُختبر أيٌّ منها جنبًا إلى جنب."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Blitztext مجاني؟",
            "a": "نعم بحسب الأسئلة الشائعة: مجاني ومفتوح المصدر بترخيص MIT، بلا اشتراك أو حساب أو نسخة Pro؛ ويحاسبك مزوّد النماذج الذي تضيفه بنفسك على حدة."
          },
          {
            "q": "هل يعمل Blitztext على Windows؟",
            "a": "فقط كأول نسخة تجريبية للإملاء وحده، لنظام Windows 11 24H2 على x64، بحسب الموقع؛ أما Windows 10 فتحيل Blackboat إلى منفذ من المجتمع لا تتولى صيانته."
          },
          {
            "q": "ما اللغات التي يفهمها Blitztext؟",
            "a": "تقول الأسئلة الشائعة إن Parakeet Ultra يتعرّف على 25 لغة أوروبية منها الألمانية والإنجليزية، وWhisper على نحو 100. ولم يختبر PromptQuorum الدقة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Blitztext مستخدمي Mac وiPhone الذين يريدون إملاءً مجانيًّا مفتوح المصدر من شركة ألمانية معروفة ويقبلون أن أوضاع الكتابة المحلية بالذكاء الاصطناعي تتطلب Apple Intelligence على macOS 26 أو مزوّدًا خاصًّا بهم.",
          "التحفظات: لم يختبره PromptQuorum، والنسخة التجريبية لـ Windows للإملاء فقط وشيفرتها غير علنية، والاجتماعات تجريبية، ولا يقدّم المطوّر ضمانًا ولا دعمًا موعودًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Blitztext](https://blitztext.de/) — الميزات والأسئلة الشائعة والخصوصية والتنزيلات, قُرئ في 25 ديسمبر 2026.",
          "[ملاحظات خصوصية التطبيق](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — ما يبقى على الجهاز وما يغادره, قُرئ في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/cmagnussen/blitztext-app) — الشيفرة وترخيص MIT, قُرئ في 25 ديسمبر 2026.",
          "[الإصدارات](https://github.com/cmagnussen/blitztext-app/releases) — إصدار Mac 1.21.1 وخطوات التثبيت, قُرئ في 25 ديسمبر 2026.",
          "[صفحة App Store](https://apps.apple.com/sa/app/blitztext-by-blackboat/id6762252905) — تطبيق iPhone والناشر, قُرئ في 25 ديسمبر 2026.",
          "[البيانات القانونية لـ Blackboat](https://www.blackboat.com/impressum) — الشركة والمقر, قُرئ في 25 ديسمبر 2026.",
          "[سياسة خصوصية Blackboat](https://www.blackboat.com/datenschutz) — سياسة خصوصية الشركة, قُرئ في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[FluidVoice Review](/ar/power-local-llm/fluidvoice-review) — تطبيق إملاء مجاني لـ Mac.",
          "[VoiceInk Review](/ar/power-local-llm/voiceink-review) — إملاء على Mac بسعر لمرة واحدة.",
          "[OpenWhispr Review](/ar/power-local-llm/openwhispr-review) — إملاء وملاحظات اجتماعات على عدة منصات.",
          "[مقارنة نماذج LLM المحلية للصوت](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الصوت جنبًا إلى جنب.",
          "[دليل برمجيات LLM المحلية](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "title": "Blitztext 리뷰: 글쓰기 모드는 macOS 26 필요",
    "seoTitle": "Blitztext 리뷰: 글쓰기 모드는 macOS 26 필요",
    "intro": "[Blitztext](https://blitztext.de/)는 함부르크의 Blackboat Internet GmbH가 공개한 Mac·iPhone용 MIT 라이선스 무료 받아쓰기 앱이며 Windows 베타도 있습니다. 이 리뷰는 공식 웹사이트, [저장소](https://github.com/cmagnussen/blitztext-app), App Store 정보, Blackboat의 사업자 정보와 개인정보 처리방침을 2026년 12월 25일에 확인한 내용에 기반하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Blitztext는 Mac·iPhone용 MIT 라이선스 무료 받아쓰기 앱입니다. AI 글쓰기 모드는 macOS 26 이상의 Apple Intelligence에서만 로컬로 동작합니다.",
    "twitterDescription": "Blitztext 리뷰: Blackboat의 무료 Mac·iPhone 받아쓰기 앱. 로컬 글쓰기 모드는 macOS 26의 Apple Intelligence가 필요하며, 없으면 제공업체를 직접 추가합니다.",
    "audience": "무료 오픈소스 받아쓰기를 찾는 Mac·iPhone 사용자로, 설치 전에 AI 글쓰기 모드의 조건을 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "blitztext 리뷰",
    "targetKeywords": [
      "blitztext",
      "blitztext 리뷰",
      "blitztext 앱",
      "blitztext Mac 받아쓰기",
      "blitztext Windows 베타"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Mac",
      "iPhone",
      "Windows"
    ],
    "leadAnswerBlock": "**Blitztext는 Mac과 iPhone용(Windows는 베타) 무료 받아쓰기 앱으로, 단축키를 누른 채 말하고 놓으면 커서 위치에 텍스트가 나타납니다.** **[FAQ](https://blitztext.de/#faq)에 따르면 AI 글쓰기 모드는 macOS 26 이상에서 Apple Intelligence를 쓸 때만 로컬로 동작하며, 그렇지 않으면 자신의 모델 제공업체를 추가하거나 일반 받아쓰기만 사용합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Blitztext는 내 목소리를 기기에 두나요?",
        "answer": "개발사에 따르면 그렇습니다. [개인정보 설명](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)은 음성 인식이 Mac이나 iPhone에서 동작하며 Blitztext에는 백엔드가 없다고 밝힙니다. 모델은 Hugging Face에서 받고, 업데이트 확인은 GitHub로 가며, 직접 추가한 모델 제공업체는 인식된 텍스트(오디오는 아님)를 받습니다.",
        "bullets": [
          "공식 웹사이트에 따르면 Mac 앱은 무료이며 MIT 라이선스입니다. Windows 베타의 코드는 공개되지 않았습니다.",
          "Mac: macOS 14 이상, iPhone: iOS 18 이상, Windows 베타: Windows 11 24H2.",
          "확인한 Mac 최신 릴리스: 1.21.1(2026년 12월 18일 공개)."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Blitztext 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Blitztext 소개",
        "anchor": "what-is-blitztext"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "개발사가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 권한",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
            "text": "Blitztext는 개발사에 따르면 기기에서 Parakeet나 Whisper 모델로 전사하는 Blackboat의 무료 Mac·iPhone 받아쓰기 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "fn + Shift 같은 단축키를 누른 채 말하고 놓으면 텍스트가 커서 위치에 붙여 넣어집니다. 나머지 세 모드는 글을 다시 쓰거나, 어조를 누그러뜨리거나, 이모지를 더합니다."
          }
        ],
        "items": [
          "Mac 릴리스 [1.21.1](https://github.com/cmagnussen/blitztext-app/releases)은 2026년 12월 18일에 공개되었고 2026년 12월 25일에 수정이 병합되어 방치된 프로젝트 경고는 해당하지 않습니다.",
          "라이선스: Mac 앱 코드는 [MIT](https://github.com/cmagnussen/blitztext-app/blob/main/LICENSE)입니다. 공식 웹사이트에 따르면 구독, 계정, Pro 버전이 없습니다.",
          "글쓰기 모드: FAQ에 따르면 macOS 26 이상의 Apple Intelligence에서만 로컬로 동작합니다.",
          "회사: 사업자 정보에 따르면 독일 함부르크의 Blackboat Internet GmbH."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 웹사이트, 저장소, App Store 정보, 개인정보 설명에 기반합니다. PromptQuorum은 Blitztext를 설치, 실행, 측정하지 않았으며 정확도와 속도는 검증되지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Blitztext 설치 전에",
        "content": "**설치 전에 macOS 버전과 플랫폼을 확인하세요.**",
        "items": [
          "[FAQ](https://blitztext.de/#faq)에 따르면 글쓰기 모드는 macOS 26부터 Apple Intelligence로 로컬 동작합니다. 없으면 인식된 텍스트를 받는 자신의 모델 제공업체를 입력하거나 일반 받아쓰기만 사용합니다.",
          "Windows 버전은 받아쓰기만 되는 첫 베타입니다. [웹사이트](https://blitztext.de/download/windows)에 따르면 코드는 공개 저장소에 없으며, x64의 Windows 11 24H2와 약 3 GB의 여유 공간이 필요합니다. 웹사이트에 따르면 Windows 10은 지원하지 않습니다.",
          "회의 기능은 베타로 표시되어 있고 Apple Silicon이 필요합니다. FAQ에 따르면 회의용 로컬 언어 모델에는 16 GB 이상의 메모리가 필요하며, 개발사는 녹음 전에 모두의 동의를 받으라고 요청합니다.",
          "웹사이트는 Blitztext를 보증과 약속된 지원이 없는 학습용 프로젝트라고 설명합니다. 인터페이스를 여전히 독일어라고 설명하지만, 1.21 릴리스 노트에는 영어가 추가되었다고 나와 있습니다."
        ],
        "note": "2026년 12월 25일 확인. PromptQuorum은 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-blitztext",
        "title": "Blitztext 소개",
        "content": [
          "**Blitztext는 글자 그대로, 글로 풀어쓴 버전, 더 차분한 버전, 이모지를 더한 버전의 네 가지 모드가 있는 받아쓰기 앱입니다.** 모드마다 단축키가 있으며 앱이나 웹사이트별로 지정할 수 있습니다. Mac에서는 메뉴 막대에 상주하고, iPhone 앱에는 전용 받아쓰기 키보드가 있습니다.",
          "Blackboat Internet GmbH가 독자적인 프로젝트로 공개하며, [사업자 정보](https://www.blackboat.com/impressum)에는 함부르크가 소재지로 나옵니다. Windows와 Linux용 커뮤니티 포트처럼 이름이 비슷한 다른 앱과 포크는 웹사이트에 따르면 Blackboat 제품이 아닙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Mac에서는 릴리스 압축 파일을 풀어 앱을 응용 프로그램 폴더로 옮기고, iPhone에서는 App Store를 사용합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS 14 이상",
            "받는 방법": "[릴리스 페이지](https://github.com/cmagnussen/blitztext-app/releases)의 Blitztext-macOS-1.21.1-57-download.zip. 압축을 풀고 Blitztext.app을 응용 프로그램으로 이동"
          },
          {
            "항목": "iPhone, iOS 18 이상",
            "받는 방법": "App Store의 [Blitztext by Blackboat](https://apps.apple.com/kr/app/blitztext-by-blackboat/id6762252905)"
          },
          {
            "항목": "Windows 11 24H2(베타)",
            "받는 방법": "[다운로드 페이지](https://blitztext.de/download/windows). 받아쓰기 전용"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[blitztext.de](https://blitztext.de/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[Blackboat 개인정보 처리방침](https://www.blackboat.com/datenschutz)과 [앱 개인정보 설명](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[cmagnussen/blitztext-app](https://github.com/cmagnussen/blitztext-app), MIT"
          }
        ],
        "note": "릴리스 노트에 따르면 Mac 압축 파일은 서명되어 Apple의 공증을 받았습니다. FAQ에 따르면 Parakeet Ultra는 모든 Mac에서 동작하고 Whisper는 Apple Silicon에서만 동작합니다."
      },
      "features": {
        "id": "key-features",
        "title": "개발사가 밝힌 기능",
        "content": [
          "**각 항목은 웹사이트, 저장소, App Store 정보에서 가져온 것이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**네 가지 모드.** 글자 그대로의 받아쓰기, 글로 풀어쓴 버전, 더 차분한 버전, 이모지를 더한 버전. 문체(격식, 중립, 편안함)와 사용자 지침을 설정할 수 있습니다.",
          "**음성 모델.** FAQ에 따르면 Parakeet Ultra는 유럽 언어 25개, Whisper는 약 100개를 지원하며 모델은 한 번만 내려받습니다.",
          "**회의(베타).** 회의실이나 온라인 통화를 녹음하고 화자를 구분해 결정 사항과 할 일이 담긴 요약을 만듭니다. 웹사이트에 따르면 녹음은 이후 삭제됩니다.",
          "**사전과 치환.** 이름과 용어의 표기를 고정할 수 있고, 음성 메시지를 앱에 끌어다 놓으면 텍스트를 얻습니다.",
          "**iPhone.** 같은 모드와 전용 받아쓰기 키보드를 제공하며, 웹사이트에 따르면 인식은 휴대폰에서 이루어집니다.",
          "**Windows 베타.** Parakeet Ultra(2.5 GB) 또는 Cohere Transcribe 2 Nano(646 MB)로 받아쓰기만 지원하며, 모드, 회의, 사전은 아직 없습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 권한",
        "content": [
          "**개발사에 따르면 Blitztext에는 계정, 분석, 백엔드가 없으며 음성 인식, Apple Intelligence 글쓰기 모드, 회의는 기기에서 동작합니다.** 기기 밖으로 나가는 내용은 [개인정보 설명](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md)에 나열되어 있습니다. Hugging Face에서 받는 모델, 끌 수 있는 GitHub 업데이트 확인, 직접 입력하는 선택적 모델 제공업체(인식된 텍스트를 받고 오디오는 받지 않음)입니다.",
          "Windows 베타는 설치 파일 다운로드와 업데이트 확인에 개발사 서버를 하루에 한 번쯤 사용하며, 업데이트 확인은 끌 수 있습니다. 받아쓰기 앱은 어떤 앱에서든 말한 내용을 다룹니다. 개발사도 권하듯 회의를 녹음하기 전에 모두의 동의를 받으세요."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발사의 설명입니다. PromptQuorum은 코드와 네트워크 트래픽을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도와 속도.** 받아쓰기를 실행하지 않았으므로 두 음성 모델의 성능은 말할 수 없습니다.",
          "**개인정보 관련 설명.** 텔레메트리가 없고 오디오가 기기를 떠나지 않는다는 설명은 네트워크 트래픽으로 확인하지 않았습니다.",
          "**Windows 베타.** 코드가 공개되지 않아 저장소에서 동작을 확인할 수 없습니다."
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
            "앱": "[FluidVoice](/ko/power-local-llm/fluidvoice-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "로컬 음성 모델과 선택적 로컬 텍스트 정리를 갖춘 Mac용 무료 받아쓰기 앱"
          },
          {
            "앱": "[VoiceInk](/ko/power-local-llm/voiceink-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "유료, 1회 결제 / GPL-3.0 소스",
            "주요 차이": "로컬 모델과 1회 결제 가격의 Mac 받아쓰기. iPhone 앱은 별도"
          },
          {
            "앱": "[OpenWhispr](/ko/power-local-llm/openwhispr-review)",
            "플랫폼": "Windows, Mac, Linux, iPhone",
            "가격 / 라이선스": "프리미엄 / MIT",
            "주요 차이": "더 많은 플랫폼의 받아쓰기와 회의 노트. 유료 플랜은 클라우드 기능 추가"
          }
        ],
        "note": "라이선스와 플랫폼은 각 프로젝트의 공식 페이지에서 확인하세요. 나란히 비교 테스트하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Blitztext는 무료인가요?",
            "a": "네. FAQ에 따르면 MIT 라이선스의 무료 오픈소스이며 구독, 계정, Pro 버전이 없습니다. 직접 추가한 모델 제공업체는 따로 요금을 청구합니다."
          },
          {
            "q": "Blitztext는 Windows에서 쓸 수 있나요?",
            "a": "웹사이트에 따르면 x64의 Windows 11 24H2용으로 받아쓰기만 되는 첫 베타만 있습니다. Windows 10에 대해서는 Blackboat이 유지보수하지 않는 커뮤니티 포트를 안내합니다."
          },
          {
            "q": "Blitztext는 어떤 언어를 인식하나요?",
            "a": "FAQ에 따르면 Parakeet Ultra는 독일어와 영어를 포함한 유럽 언어 25개, Whisper는 약 100개를 인식합니다. PromptQuorum은 정확도를 테스트하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Blitztext는 실명이 밝혀진 독일 기업의 무료 오픈소스 받아쓰기를 원하고, 로컬 AI 글쓰기 모드에 macOS 26의 Apple Intelligence나 자신의 제공업체가 필요하다는 점을 받아들이는 Mac·iPhone 사용자에게 맞습니다.",
          "유의할 점: PromptQuorum은 테스트하지 않았고, Windows 베타는 받아쓰기만 되며 코드가 공개되지 않았고, 회의는 베타이며, 개발사는 보증이나 약속된 지원을 제공하지 않습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Blitztext 웹사이트](https://blitztext.de/) — 기능, FAQ, 개인정보, 다운로드, 2026년 12월 25일 확인.",
          "[앱 개인정보 설명](https://github.com/cmagnussen/blitztext-app/blob/main/docs/privacy.md) — 기기에 남는 것과 나가는 것, 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/cmagnussen/blitztext-app) — 코드와 MIT 라이선스, 2026년 12월 25일 확인.",
          "[릴리스](https://github.com/cmagnussen/blitztext-app/releases) — Mac 버전 1.21.1과 설치 단계, 2026년 12월 25일 확인.",
          "[App Store 정보](https://apps.apple.com/kr/app/blitztext-by-blackboat/id6762252905) — iPhone 앱과 판매자, 2026년 12월 25일 확인.",
          "[Blackboat 사업자 정보](https://www.blackboat.com/impressum) — 회사와 소재지, 2026년 12월 25일 확인.",
          "[Blackboat 개인정보 처리방침](https://www.blackboat.com/datenschutz) — 회사 개인정보 처리방침, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[FluidVoice Review](/ko/power-local-llm/fluidvoice-review) — Mac용 무료 받아쓰기 앱.",
          "[VoiceInk Review](/ko/power-local-llm/voiceink-review) — 1회 결제 가격의 Mac 받아쓰기.",
          "[OpenWhispr Review](/ko/power-local-llm/openwhispr-review) — 여러 플랫폼의 받아쓰기와 회의 노트.",
          "[로컬 LLM 음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
