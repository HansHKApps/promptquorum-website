// RWKV App Review: Local AI Chat With RWKV Models
// Slug: rwkv-app-review
// Companion to: pocketpal-ai-review, mlc-chat-review, locally-ai-review, layla-review
// Sources (all read 2026-12-25, no hands-on testing): rwkv.halowang.cloud, the RWKV-APP/RWKV_APP README (branch dev), release 4.9.4+769 (2026-12-18, asset list), App Store listing "RWKV Chat - Local AI" (id6740192639).
// Free everywhere, no prices: non-EN blocks carry no currency figures. No HQ country stated in sources read; no privacy policy read (stated in the text).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://rwkv.halowang.cloud",
    "nugget": {
      "angle": "an experimental early-stage app with a device limit for larger models",
      "fact": "The README calls the app an experimental early-stage version and warns that devices older than iPhone 14 may not run the 1.5B and 2.9B models smoothly.",
      "sourceUrl": "https://github.com/RWKV-APP/RWKV_APP",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Mobile & Edge LLMs",
    "title": "RWKV App Review: Local AI Chat With RWKV Models",
    "seoTitle": "RWKV App: Early-Stage Local AI Chat With RWKV Models",
    "intro": "RWKV App, published in stores as RWKV Chat, is a free, Apache-2.0 local AI chat app for Android, iOS, Windows, macOS and Linux that runs RWKV language models. This review reflects its product page, README, store listing and the 4.9.4 release of 18 December 2026, checked on 25 December 2026. PromptQuorum has not installed or tested it.",
    "metaDescription": "RWKV App runs RWKV models locally on phones and PCs. Its README calls it early-stage, and old iPhones may struggle with large models. Limits.",
    "twitterDescription": "RWKV App runs RWKV models locally on phones and PCs. Its README calls it early-stage, and old iPhones may struggle with large models. Limits.",
    "audience": "People who want to run RWKV language models locally on a phone or computer and need to know what the project says about maturity, device limits and downloads.",
    "readTime": "7 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RWKV App review",
    "targetKeywords": [
      "rwkv app review",
      "rwkv chat local ai",
      "rwkv on iphone",
      "rwkv android app",
      "run rwkv models locally",
      "rwkv app download"
    ],
    "leadAnswerBlock": "**RWKV App (version 4.9.4, released 18 December 2026) is a free, Apache-2.0 local AI chat app for Android, iOS, Windows, macOS and Linux that, according to its README, runs RWKV models on the device.** **The README calls it an experimental early-stage version and says devices older than iPhone 14 may not run the larger models smoothly.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does RWKV App run its models on the device?",
        "answer": "According to its README and product page, yes: it is local-first, you download a model from Hugging Face, and chat then runs on your device. PromptQuorum has not verified this by testing.",
        "bullets": [
          "Runs on Android, iOS 16 or newer, Windows (x64 and ARM64), macOS and Linux.",
          "Free, Apache-2.0 licensed, with the code on GitHub.",
          "Per the README, models are downloaded from Hugging Face; the 1.5B and 2.9B models may run poorly on devices older than iPhone 14.",
          "The README describes the app as an experimental early-stage version."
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
        "label": "Before You Install RWKV App",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is RWKV App?",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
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
            "text": "RWKV App is a free, open-source chat app that runs RWKV language models locally on phones and computers."
          },
          {
            "type": "plain-terms",
            "text": "You install the app, download an RWKV model, and chat with it without a cloud service; the README also mentions text-to-speech and image input."
          }
        ],
        "items": [
          "Maintenance: version 4.9.4 was released on 18 December 2026, within three months of this review, so no stale-project warning applies.",
          "License: Apache-2.0; the store listings show it as free.",
          "Maturity: the README calls it an experimental early-stage version.",
          "Devices: the README says devices older than iPhone 14 may not run the 1.5B and 2.9B models smoothly.",
          "Basis: README, product page, store listing and release page, read on 25 December 2026, with no hands-on testing."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked RWKV App. Speed, quality and privacy statements below are the maker's."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install RWKV App",
        "content": "**RWKV App describes itself as an experimental early-stage app, so expect rough edges and check that your device can run the model size you want.**",
        "items": [
          "What the store pages do not lead with: the [README](https://github.com/RWKV-APP/RWKV_APP) calls it an experimental early-stage version and warns that devices older than iPhone 14 may not run the 1.5B and 2.9B models smoothly.",
          "Known limit: models are downloaded from Hugging Face before first use, per the [README](https://github.com/RWKV-APP/RWKV_APP); the page gives no total download size, and the Windows x64 installer alone is about 512 MB.",
          "Be careful: this review read no privacy policy for the app; the [product page](https://rwkv.halowang.cloud) says \"Privacy First\", which is the maker's claim and was not checked.",
          "Alternatives: [PocketPal AI](/power-local-llm/pocketpal-ai-review), [MLC Chat](/power-local-llm/mlc-chat-review) or [Locally AI](/power-local-llm/locally-ai-review).",
          "What this page adds: the platform builds, the maturity warning and the unchecked privacy claim in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested RWKV App."
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "What Is RWKV App?",
        "content": [
          "**RWKV App is a cross-platform chat app, built with Flutter, for running RWKV language models locally.** The product page presents it as the download page for RWKV Chat, and the code lives at [RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP).",
          "Per the README and product page, you pick a model, download it, and chat; the README also lists text-to-speech, vision input and, on desktop, an optional OpenAI-compatible local API. The product page names Qualcomm Snapdragon NPU and Apple MLX support for hardware acceleration."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**RWKV App is a free download from Google Play, the App Store, the project's GitHub release page and Hugging Face, linked from the product page.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Android (APK)",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "System": "Android (Google Play)",
            "Download": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "System": "iPhone and iPad (iOS 16+)",
            "Download": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "System": "Windows x64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "System": "Windows ARM64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "System": "macOS",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "System": "Linux x64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "System": "Website",
            "Download": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "System": "Source code",
            "Download": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "Version reviewed: 4.9.4 (build 769), published on 18 December 2026 per the GitHub release page and the App Store listing, which is the latest upstream update at the time of checking. The store name is RWKV Chat."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**RWKV App needs a supported operating system and enough free memory and storage for the model you download; the sources give no minimum figures.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "iPhone and iPad",
            "What the sources say": "iOS 16.0 or newer, per the App Store listing"
          },
          {
            "Item": "Older iPhones",
            "What the sources say": "Before iPhone 14, 1.5B and 2.9B may run poorly"
          },
          {
            "Item": "Android, Windows, Mac, Linux",
            "What the sources say": "Builds on the release page; versions not stated"
          },
          {
            "Item": "Models",
            "What the sources say": "Downloaded from Hugging Face; total size not stated"
          },
          {
            "Item": "Acceleration",
            "What the sources say": "Snapdragon NPU and Apple MLX, per the product page"
          },
          {
            "Item": "RAM and disk",
            "What the sources say": "Not stated in the sources read"
          }
        ],
        "note": "The sources read do not say which models run on which phone beyond the iPhone 14 warning."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Every item below comes from the README, product page or release notes; none has been tested.**"
        ],
        "items": [
          "**Local chat.** The README describes a local-first chat app that runs downloaded RWKV models on the device.",
          "**Model download.** Models are fetched from Hugging Face inside the app, per the README.",
          "**Text-to-speech and vision.** The README lists TTS and vision input; the product page mentions OCR translation.",
          "**Local API on desktop.** The README mentions an optional OpenAI-compatible local API on desktop.",
          "**Release 4.9.4.** The notes say some models read long messages faster on supported Apple devices, mention speculative decoding in development on Apple devices, and say some models respond faster on Windows, Linux and Android."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [product page](https://rwkv.halowang.cloud) says the app is \"Offline Ready\" and \"Privacy First\", and the README calls it local-first.** After a model is downloaded, the README says chat runs on your device.",
          "Model downloads come from Hugging Face over the network, and the stores and release page see your downloads. This review read no privacy policy for the app, so it cannot say what data the app collects or sends. The optional desktop local API is a feature of the README; whether it is exposed beyond your computer is not stated."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements, not audit results. PromptQuorum has not inspected the app's network traffic or read a privacy policy."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**RWKV enthusiasts** who want the project's own app on a phone or computer and accept an early-stage release.",
          "**Phone users with a recent iPhone or a capable Android device** who want to try a local model without a cloud account.",
          "**People who want a desktop local API** and are comfortable testing it themselves."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Speed and answer quality.** The sources give no benchmark; PromptQuorum ran none.",
          "**Privacy.** No privacy policy was read, and network traffic was not inspected.",
          "**Hardware needs.** The sources give no RAM, disk or phone-model table beyond the iPhone 14 warning.",
          "**Stability.** The README calls the app early-stage; no crash or bug data was reviewed.",
          "**Model sizes.** The page names 1.5B and 2.9B models but gives no download sizes."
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
            "App": "[PocketPal AI](/power-local-llm/pocketpal-ai-review)",
            "Platforms": "iPhone, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Mobile chat client for GGUF models downloaded from Hugging Face"
          },
          {
            "App": "[MLC Chat](/power-local-llm/mlc-chat-review)",
            "Platforms": "iPhone, Android",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Mobile app that runs compiled models through the MLC engine"
          },
          {
            "App": "[Locally AI](/power-local-llm/locally-ai-review)",
            "Platforms": "Android",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Android app for on-device models with chat and other tools"
          }
        ],
        "note": "Check current platforms and licenses on each app's own page; none was tested against RWKV App."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is RWKV App the same as RWKV Chat?",
            "a": "The store listings use the name RWKV Chat, while the GitHub project is called RWKV App. The product page presents the download page for RWKV Chat."
          },
          {
            "q": "Does it run on an older iPhone?",
            "a": "The README warns that devices older than iPhone 14 may not run the 1.5B and 2.9B models smoothly. The App Store lists iOS 16.0 as the minimum system. PromptQuorum did not test any device."
          },
          {
            "q": "Where do the models come from?",
            "a": "Per the README, models are downloaded from Hugging Face. The sources read give no total download size."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RWKV App is a free, open-source way to run RWKV models on phones and computers, with builds for five platforms and a recent release. Against that, the README calls it an experimental early-stage version, larger models may struggle on older iPhones, no privacy policy was read, and none of its speed or quality claims was tested here. It suits RWKV enthusiasts who accept an early-stage app; anyone who wants a mature, widely used phone client should compare the alternatives first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Product page](https://rwkv.halowang.cloud) - download links and feature claims, checked 25 December 2026.",
          "[README and repository](https://github.com/RWKV-APP/RWKV_APP) - platforms, license, model downloads and the early-stage note, checked 25 December 2026.",
          "[Release 4.9.4](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - release date, notes and file list, checked 25 December 2026.",
          "[App Store listing](https://apps.apple.com/app/id6740192639) - store name, minimum iOS version and release date, checked 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) - a mobile client for local GGUF models.",
          "[MLC Chat Review](/power-local-llm/mlc-chat-review) - an app that runs compiled models on phones.",
          "[Locally AI Review](/power-local-llm/locally-ai-review) - open models on iPhone, iPad and Mac.",
          "[Layla Review](/power-local-llm/layla-review) - a local AI assistant app for phones.",
          "[Local LLM Software Directory](/directory) - the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "RWKV App Review: Local AI Chat With RWKV Models",
      "description": "RWKV App runs RWKV models locally on phones and PCs. Its README calls it early-stage, and old iPhones may struggle with large models. Limits.",
      "url": "https://www.promptquorum.com/power-local-llm/rwkv-app-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want to run RWKV language models on a phone or computer"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "RWKV App"
        },
        {
          "@type": "Thing",
          "name": "RWKV Chat"
        },
        {
          "@type": "Thing",
          "name": "Local AI chat"
        },
        {
          "@type": "Thing",
          "name": "RWKV language models"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/rwkv-app-review"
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
          "name": "RWKV App Review: Local AI Chat With RWKV Models",
          "item": "https://www.promptquorum.com/power-local-llm/rwkv-app-review"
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
    "theme": "Mobile & Edge LLMs",
    "title": "RWKV App Review: Lokale KI-Chat-App mit RWKV-Modellen",
    "seoTitle": "RWKV App: Lokale KI-Chat-App noch im frühen Stadium",
    "intro": "RWKV App, in den Stores als RWKV Chat veröffentlicht, ist eine kostenlose lokale KI-Chat-App unter Apache-2.0 für Android, iOS, Windows, macOS und Linux, die RWKV-Sprachmodelle ausführt. Diese Review gibt Produktseite, README, Store-Eintrag und das Release 4.9.4 vom 18. Dezember 2026 wieder, Stand 25. Dezember 2026. PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "RWKV App führt RWKV-Modelle lokal auf Handy und PC aus. Laut README noch im frühen Stadium, alte iPhones tun sich mit großen Modellen schwer.",
    "twitterDescription": "RWKV App führt RWKV-Modelle lokal auf Handy und PC aus. Laut README noch im frühen Stadium, alte iPhones tun sich mit großen Modellen schwer.",
    "audience": "Menschen, die RWKV-Sprachmodelle lokal auf Handy oder Rechner nutzen möchten und wissen wollen, was das Projekt zu Reifegrad, Geräte-Grenzen und Downloads sagt.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RWKV App Review",
    "targetKeywords": [
      "rwkv app review",
      "rwkv chat lokale ki",
      "rwkv auf dem iphone",
      "rwkv android app",
      "rwkv modelle lokal ausführen",
      "rwkv app download"
    ],
    "leadAnswerBlock": "**RWKV App (Version 4.9.4, veröffentlicht am 18. Dezember 2026) ist eine kostenlose lokale KI-Chat-App unter Apache-2.0 für Android, iOS, Windows, macOS und Linux, die laut README RWKV-Modelle auf dem Gerät ausführt.** **Das README nennt sie eine experimentelle Version im frühen Stadium und sagt, Geräte älter als das iPhone 14 kämen mit den größeren Modellen eventuell nicht flüssig zurecht.**",
    "quickAnswerTop": {
      "de": {
        "question": "Führt RWKV App seine Modelle auf dem Gerät aus?",
        "answer": "Laut README und Produktseite ja: Die App ist local-first, Sie laden ein Modell von Hugging Face herunter, und der Chat läuft danach auf Ihrem Gerät. PromptQuorum hat das nicht durch Tests geprüft.",
        "bullets": [
          "Läuft unter Android, iOS 16 oder neuer, Windows (x64 und ARM64), macOS und Linux.",
          "Kostenlos, unter Apache-2.0 lizenziert, der Code liegt auf GitHub.",
          "Laut README werden Modelle von Hugging Face geladen; die Modelle 1.5B und 2.9B laufen auf Geräten älter als das iPhone 14 eventuell schlecht.",
          "Das README beschreibt die App als experimentelle Version im frühen Stadium."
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
        "label": "Bevor Sie RWKV App installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist RWKV App?",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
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
            "text": "RWKV App ist eine kostenlose Open-Source-Chat-App, die RWKV-Sprachmodelle lokal auf Handys und Rechnern ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App, laden ein RWKV-Modell herunter und chatten ohne Cloud-Dienst; das README nennt außerdem Sprachausgabe und Bildeingabe."
          }
        ],
        "items": [
          "Pflege: Version 4.9.4 erschien am 18. Dezember 2026, innerhalb von drei Monaten vor dieser Review, daher gilt keine Warnung vor einem veralteten Projekt.",
          "Lizenz: Apache-2.0; die Store-Einträge zeigen die App als kostenlos.",
          "Reifegrad: Das README nennt sie eine experimentelle Version im frühen Stadium.",
          "Geräte: Laut README laufen die Modelle 1.5B und 2.9B auf Geräten älter als das iPhone 14 eventuell nicht flüssig.",
          "Grundlage: README, Produktseite, Store-Eintrag und Release-Seite, gelesen am 25. Dezember 2026, ohne eigenen Praxistest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat RWKV App weder installiert noch ausgeführt oder gemessen. Aussagen zu Tempo, Qualität und Datenschutz unten stammen vom Hersteller."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie RWKV App installieren",
        "content": "**RWKV App bezeichnet sich selbst als experimentelle App im frühen Stadium; rechnen Sie mit Ecken und Kanten und prüfen Sie, ob Ihr Gerät die gewünschte Modellgröße schafft.**",
        "items": [
          "Was die Store-Seiten nicht voranstellen: Laut [README](https://github.com/RWKV-APP/RWKV_APP) ist es eine experimentelle Version im frühen Stadium, und Geräte älter als das iPhone 14 kommen mit den Modellen 1.5B und 2.9B eventuell nicht flüssig zurecht.",
          "Bekannte Grenze: Modelle werden laut [README](https://github.com/RWKV-APP/RWKV_APP) vor dem ersten Gebrauch von Hugging Face geladen; die Seite nennt keine Gesamtgröße, allein der Windows-x64-Installer umfasst rund 512 MB.",
          "Vorsicht: Diese Review hat keine Datenschutzerklärung der App gelesen; die [Produktseite](https://rwkv.halowang.cloud) sagt „Privacy First“, das ist eine Herstelleraussage und wurde nicht geprüft.",
          "Alternativen: [PocketPal AI](/de/power-local-llm/pocketpal-ai-review), [MLC Chat](/de/power-local-llm/mlc-chat-review) oder [Locally AI](/de/power-local-llm/locally-ai-review).",
          "Was diese Seite ergänzt: die Builds je Plattform, die Warnung zum Reifegrad und die ungeprüfte Datenschutzaussage an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat RWKV App nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "Was ist RWKV App?",
        "content": [
          "**RWKV App ist eine plattformübergreifende Chat-App, mit Flutter gebaut, zum lokalen Ausführen von RWKV-Sprachmodellen.** Die Produktseite stellt sich als Download-Seite für RWKV Chat dar, der Code liegt bei [RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP).",
          "Laut README und Produktseite wählen Sie ein Modell, laden es herunter und chatten; das README nennt zudem Sprachausgabe, Bildeingabe und am Desktop eine optionale OpenAI-kompatible lokale API. Die Produktseite erwähnt Qualcomm Snapdragon NPU und Apple MLX für die Hardwarebeschleunigung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**RWKV App ist ein kostenloser Download über Google Play, den App Store, die GitHub-Release-Seite des Projekts und Hugging Face, verlinkt von der Produktseite.**"
        ],
        "columns": [
          "System",
          "Download"
        ],
        "rows": [
          {
            "System": "Android (APK)",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "System": "Android (Google Play)",
            "Download": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "System": "iPhone und iPad (iOS 16+)",
            "Download": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "System": "Windows x64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "System": "Windows ARM64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "System": "macOS",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "System": "Linux x64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "System": "Website",
            "Download": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "System": "Quellcode",
            "Download": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "Geprüfte Version: 4.9.4 (Build 769), laut GitHub-Release-Seite und App-Store-Eintrag am 18. Dezember 2026 veröffentlicht; das ist zum Prüfzeitpunkt das jüngste Upstream-Update. Der Store-Name lautet RWKV Chat."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Das brauchen Sie",
        "content": [
          "**RWKV App braucht ein unterstütztes Betriebssystem sowie genug freien Speicher für das geladene Modell; Mindestwerte nennen die Quellen nicht.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "iPhone und iPad",
            "Was die Quellen sagen": "iOS 16.0 oder neuer, laut App-Store-Eintrag"
          },
          {
            "Punkt": "Ältere iPhones",
            "Was die Quellen sagen": "Vor dem iPhone 14 laufen 1.5B und 2.9B eventuell schlecht"
          },
          {
            "Punkt": "Android, Windows, Mac, Linux",
            "Was die Quellen sagen": "Builds auf der Release-Seite; Versionen nicht genannt"
          },
          {
            "Punkt": "Modelle",
            "Was die Quellen sagen": "Von Hugging Face geladen; Gesamtgröße nicht genannt"
          },
          {
            "Punkt": "Beschleunigung",
            "Was die Quellen sagen": "Snapdragon NPU und Apple MLX, laut Produktseite"
          },
          {
            "Punkt": "RAM und Festplatte",
            "Was die Quellen sagen": "In den gelesenen Quellen nicht genannt"
          }
        ],
        "note": "Die gelesenen Quellen sagen über die iPhone-14-Warnung hinaus nicht, welche Modelle auf welchem Handy laufen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Jeder Punkt unten stammt aus dem README, von der Produktseite oder den Release-Hinweisen; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Lokaler Chat.** Das README beschreibt eine local-first Chat-App, die heruntergeladene RWKV-Modelle auf dem Gerät ausführt.",
          "**Modell-Download.** Modelle werden laut README in der App von Hugging Face geladen.",
          "**Sprachausgabe und Bildeingabe.** Das README nennt TTS und Bildeingabe; die Produktseite erwähnt OCR-Übersetzung.",
          "**Lokale API am Desktop.** Das README erwähnt eine optionale OpenAI-kompatible lokale API am Desktop.",
          "**Release 4.9.4.** Laut Hinweisen lesen manche Modelle auf unterstützten Apple-Geräten lange Nachrichten schneller, spekulatives Decoding ist auf Apple-Geräten in Entwicklung, und manche Modelle antworten unter Windows, Linux und Android schneller."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die [Produktseite](https://rwkv.halowang.cloud) nennt die App „Offline Ready“ und „Privacy First“, und das README bezeichnet sie als local-first.** Nach dem Modell-Download läuft der Chat laut README auf Ihrem Gerät.",
          "Modell-Downloads kommen über das Netzwerk von Hugging Face, und Stores sowie Release-Seite sehen Ihre Downloads. Diese Review hat keine Datenschutzerklärung der App gelesen und kann daher nicht sagen, welche Daten die App erfasst oder sendet. Die optionale lokale API am Desktop ist eine Angabe aus dem README; ob sie über Ihren Rechner hinaus erreichbar ist, wird nicht gesagt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr untersucht noch eine Datenschutzerklärung gelesen."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**RWKV-Interessierte**, die die App des Projekts auf Handy oder Rechner möchten und ein frühes Release akzeptieren.",
          "**Handy-Nutzer mit aktuellem iPhone oder leistungsfähigem Android-Gerät**, die ein lokales Modell ohne Cloud-Konto ausprobieren wollen.",
          "**Menschen, die eine lokale API am Desktop wünschen** und sie selbst testen können."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht überprüfen konnten",
        "items": [
          "**Tempo und Antwortqualität.** Die Quellen nennen keinen Benchmark; PromptQuorum hat keinen durchgeführt.",
          "**Datenschutz.** Es wurde keine Datenschutzerklärung gelesen und kein Netzwerkverkehr untersucht.",
          "**Hardwarebedarf.** Die Quellen nennen über die iPhone-14-Warnung hinaus keine RAM-, Platten- oder Handy-Tabelle.",
          "**Stabilität.** Das README nennt die App früh im Stadium; Absturz- oder Fehlerdaten wurden nicht geprüft.",
          "**Modellgrößen.** Die Seite nennt Modelle mit 1.5B und 2.9B, aber keine Downloadgrößen."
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
            "App": "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
            "Plattformen": "iPhone, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Mobiler Chat-Client für GGUF-Modelle von Hugging Face"
          },
          {
            "App": "[MLC Chat](/de/power-local-llm/mlc-chat-review)",
            "Plattformen": "iPhone, Android",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Hauptunterschied": "Mobile App, die kompilierte Modelle über die MLC-Engine ausführt"
          },
          {
            "App": "[Locally AI](/de/power-local-llm/locally-ai-review)",
            "Plattformen": "iPhone, iPad, Mac",
            "Preis / Lizenz": "Kostenlos / Closed Source",
            "Hauptunterschied": "Führt offene Modelle auf Apple-Geräten über MLX aus"
          }
        ],
        "note": "Aktuelle Plattformen und Lizenzen finden Sie auf der Seite der jeweiligen App; keine davon wurde gegen RWKV App getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist RWKV App dasselbe wie RWKV Chat?",
            "a": "Die Store-Einträge heißen RWKV Chat, das GitHub-Projekt RWKV App. Die Produktseite stellt die Download-Seite für RWKV Chat dar."
          },
          {
            "q": "Läuft sie auf einem älteren iPhone?",
            "a": "Das README warnt, Geräte älter als das iPhone 14 kämen mit den Modellen 1.5B und 2.9B eventuell nicht flüssig zurecht. Der App Store nennt iOS 16.0 als Mindestsystem. PromptQuorum hat kein Gerät getestet."
          },
          {
            "q": "Woher kommen die Modelle?",
            "a": "Laut README werden die Modelle von Hugging Face geladen. Die gelesenen Quellen nennen keine Gesamtgröße des Downloads."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "RWKV App ist eine kostenlose Open-Source-Möglichkeit, RWKV-Modelle auf Handys und Rechnern auszuführen, mit Builds für fünf Plattformen und einem aktuellen Release. Dagegen nennt das README sie eine experimentelle Version im frühen Stadium, größere Modelle könnten auf älteren iPhones Probleme machen, es wurde keine Datenschutzerklärung gelesen, und keine Aussage zu Tempo oder Qualität wurde hier getestet. Sie eignet sich für RWKV-Interessierte, die eine App im frühen Stadium akzeptieren; wer einen ausgereiften, verbreiteten Handy-Client sucht, sollte zuerst die Alternativen vergleichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite](https://rwkv.halowang.cloud) - Download-Links und Funktionsangaben, geprüft am 25. Dezember 2026.",
          "[README und Repository](https://github.com/RWKV-APP/RWKV_APP) - Plattformen, Lizenz, Modell-Downloads und Hinweis zum frühen Stadium, geprüft am 25. Dezember 2026.",
          "[Release 4.9.4](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - Veröffentlichungsdatum, Hinweise und Dateiliste, geprüft am 25. Dezember 2026.",
          "[App-Store-Eintrag](https://apps.apple.com/app/id6740192639) - Store-Name, Mindest-iOS-Version und Veröffentlichungsdatum, geprüft am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[PocketPal-AI-Review](/de/power-local-llm/pocketpal-ai-review) - ein mobiler Client für lokale GGUF-Modelle.",
          "[MLC-Chat-Review](/de/power-local-llm/mlc-chat-review) - eine App, die kompilierte Modelle auf Handys ausführt.",
          "[Locally-AI-Review](/de/power-local-llm/locally-ai-review) - offene Modelle auf iPhone, iPad und Mac.",
          "[Layla-Review](/de/power-local-llm/layla-review) - eine lokale KI-Assistenten-App für Handys.",
          "[Lokales KI-Software-Verzeichnis](/de/directory) - der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Análisis de RWKV App: chat de IA local con modelos RWKV",
    "seoTitle": "RWKV App: chat de IA local en fase inicial con RWKV",
    "intro": "RWKV App, publicada en las tiendas como RWKV Chat, es una app de chat de IA local, gratuita y con licencia Apache-2.0, para Android, iOS, Windows, macOS y Linux que ejecuta modelos de lenguaje RWKV. Este análisis recoge su página de producto, el README, la ficha de tienda y la versión 4.9.4 del 18 de diciembre de 2026, consultados el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "RWKV App ejecuta modelos RWKV en local en móviles y PC. Su README la sitúa en fase inicial y los iPhone viejos van justos con modelos grandes.",
    "twitterDescription": "RWKV App ejecuta modelos RWKV en local en móviles y PC. Su README la sitúa en fase inicial y los iPhone viejos van justos con modelos grandes.",
    "audience": "Personas que quieren ejecutar modelos de lenguaje RWKV en local en un móvil u ordenador y necesitan saber qué dice el proyecto sobre madurez, límites de dispositivo y descargas.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de RWKV App",
    "targetKeywords": [
      "análisis rwkv app",
      "rwkv chat ia local",
      "rwkv en iphone",
      "app rwkv android",
      "ejecutar modelos rwkv en local",
      "descargar rwkv app"
    ],
    "leadAnswerBlock": "**RWKV App (versión 4.9.4, publicada el 18 de diciembre de 2026) es una app de chat de IA local, gratuita y con licencia Apache-2.0, para Android, iOS, Windows, macOS y Linux que, según su README, ejecuta modelos RWKV en el dispositivo.** **El README la llama versión experimental en fase inicial y avisa de que los dispositivos anteriores al iPhone 14 pueden no mover con fluidez los modelos más grandes.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿RWKV App ejecuta sus modelos en el dispositivo?",
        "answer": "Según su README y su página de producto, sí: prioriza lo local, descargas un modelo de Hugging Face y el chat funciona luego en tu dispositivo. PromptQuorum no lo ha verificado con pruebas.",
        "bullets": [
          "Funciona en Android, iOS 16 o posterior, Windows (x64 y ARM64), macOS y Linux.",
          "Gratuita, con licencia Apache-2.0 y el código en GitHub.",
          "Según el README, los modelos se descargan de Hugging Face; los de 1.5B y 2.9B pueden ir mal en dispositivos anteriores al iPhone 14.",
          "El README describe la app como una versión experimental en fase inicial."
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
        "label": "Antes de instalar RWKV App",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es RWKV App?",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "Dónde conseguirla",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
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
            "text": "RWKV App es una app de chat gratuita y de código abierto que ejecuta modelos de lenguaje RWKV en local en móviles y ordenadores."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la app, descargas un modelo RWKV y chateas sin servicio en la nube; el README menciona además síntesis de voz y entrada de imágenes."
          }
        ],
        "items": [
          "Mantenimiento: la versión 4.9.4 salió el 18 de diciembre de 2026, dentro de los tres meses previos a este análisis, así que no aplica el aviso de proyecto obsoleto.",
          "Licencia: Apache-2.0; las fichas de tienda la muestran como gratuita.",
          "Madurez: el README la llama versión experimental en fase inicial.",
          "Dispositivos: según el README, los modelos de 1.5B y 2.9B pueden no ir con fluidez en dispositivos anteriores al iPhone 14.",
          "Base: README, página de producto, ficha de tienda y página de la versión, leídos el 25 de diciembre de 2026, sin pruebas propias."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido RWKV App. Lo que se dice abajo sobre velocidad, calidad y privacidad son afirmaciones del fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar RWKV App",
        "content": "**RWKV App se define como una app experimental en fase inicial, así que cuenta con asperezas y comprueba que tu dispositivo aguante el tamaño de modelo que quieres.**",
        "items": [
          "Lo que las tiendas no ponen primero: el [README](https://github.com/RWKV-APP/RWKV_APP) la llama versión experimental en fase inicial y avisa de que los dispositivos anteriores al iPhone 14 pueden no mover con fluidez los modelos de 1.5B y 2.9B.",
          "Límite conocido: según el [README](https://github.com/RWKV-APP/RWKV_APP), los modelos se descargan de Hugging Face antes del primer uso; la página no indica el tamaño total y solo el instalador de Windows x64 ronda los 512 MB.",
          "Ojo: este análisis no leyó ninguna política de privacidad de la app; la [página de producto](https://rwkv.halowang.cloud) dice «Privacy First», una afirmación del fabricante que no se comprobó.",
          "Alternativas: [PocketPal AI](/es/power-local-llm/pocketpal-ai-review), [MLC Chat](/es/power-local-llm/mlc-chat-review) o [Locally AI](/es/power-local-llm/locally-ai-review).",
          "Lo que añade esta página: las versiones por plataforma, el aviso de madurez y la afirmación de privacidad sin comprobar, en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado RWKV App."
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "¿Qué es RWKV App?",
        "content": [
          "**RWKV App es una app de chat multiplataforma, creada con Flutter, para ejecutar modelos de lenguaje RWKV en local.** La página de producto se presenta como la página de descarga de RWKV Chat y el código está en [RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP).",
          "Según el README y la página de producto, eliges un modelo, lo descargas y chateas; el README añade síntesis de voz, entrada de imágenes y, en escritorio, una API local opcional compatible con OpenAI. La página de producto cita la NPU Qualcomm Snapdragon y Apple MLX para la aceleración por hardware."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirla",
        "content": [
          "**RWKV App es una descarga gratuita desde Google Play, la App Store, la página de versiones de GitHub del proyecto y Hugging Face, enlazadas desde la página de producto.**"
        ],
        "columns": [
          "Sistema",
          "Descarga"
        ],
        "rows": [
          {
            "Sistema": "Android (APK)",
            "Descarga": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "Sistema": "Android (Google Play)",
            "Descarga": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "Sistema": "iPhone y iPad (iOS 16+)",
            "Descarga": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "Sistema": "Windows x64",
            "Descarga": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "Sistema": "Windows ARM64",
            "Descarga": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "Sistema": "macOS",
            "Descarga": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "Sistema": "Linux x64",
            "Descarga": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "Sistema": "Sitio web",
            "Descarga": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "Sistema": "Código fuente",
            "Descarga": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "Versión analizada: 4.9.4 (compilación 769), publicada el 18 de diciembre de 2026 según la página de versiones de GitHub y la ficha de la App Store, la última actualización del proyecto en el momento de la comprobación. El nombre en las tiendas es RWKV Chat."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**RWKV App necesita un sistema operativo compatible y suficiente memoria y espacio libres para el modelo descargado; las fuentes no dan mínimos.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "iPhone y iPad",
            "Qué dicen las fuentes": "iOS 16.0 o posterior, según la App Store"
          },
          {
            "Elemento": "iPhone antiguos",
            "Qué dicen las fuentes": "Antes del iPhone 14, 1.5B y 2.9B pueden ir mal"
          },
          {
            "Elemento": "Android, Windows, Mac, Linux",
            "Qué dicen las fuentes": "Versiones en la página de lanzamientos; sin detallar"
          },
          {
            "Elemento": "Modelos",
            "Qué dicen las fuentes": "Se descargan de Hugging Face; tamaño total sin indicar"
          },
          {
            "Elemento": "Aceleración",
            "Qué dicen las fuentes": "NPU Snapdragon y Apple MLX, según la web"
          },
          {
            "Elemento": "RAM y disco",
            "Qué dicen las fuentes": "No se indican en las fuentes leídas"
          }
        ],
        "note": "Las fuentes leídas no dicen qué modelos van en qué móvil más allá del aviso del iPhone 14."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todo lo que sigue procede del README, la página de producto o las notas de la versión; nada se ha probado.**"
        ],
        "items": [
          "**Chat local.** El README describe una app de chat que prioriza lo local y ejecuta en el dispositivo los modelos RWKV descargados.",
          "**Descarga de modelos.** Según el README, los modelos se obtienen de Hugging Face desde la propia app.",
          "**Síntesis de voz y visión.** El README cita TTS y entrada de imágenes; la página de producto menciona traducción con OCR.",
          "**API local en escritorio.** El README menciona una API local opcional compatible con OpenAI en escritorio.",
          "**Versión 4.9.4.** Las notas dicen que algunos modelos leen mensajes largos más rápido en dispositivos Apple compatibles, citan la decodificación especulativa en desarrollo en Apple y dicen que algunos modelos responden más rápido en Windows, Linux y Android."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La [página de producto](https://rwkv.halowang.cloud) dice que la app es «Offline Ready» y «Privacy First», y el README la define como local-first.** Tras descargar un modelo, el README indica que el chat se ejecuta en tu dispositivo.",
          "Las descargas de modelos llegan de Hugging Face por la red, y las tiendas y la página de versiones ven tus descargas. Este análisis no leyó ninguna política de privacidad de la app, así que no puede decir qué datos recoge o envía. La API local opcional de escritorio es una función del README; no se indica si es accesible fuera de tu ordenador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del fabricante, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red de la app ni leído una política de privacidad."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Aficionados a RWKV** que quieren la app del propio proyecto en móvil u ordenador y aceptan una versión inicial.",
          "**Usuarios de móviles recientes** (iPhone actual o Android potente) que quieren probar un modelo local sin cuenta en la nube.",
          "**Quienes quieren una API local en escritorio** y pueden probarla por su cuenta."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Velocidad y calidad de las respuestas.** Las fuentes no dan ninguna prueba comparativa; PromptQuorum no hizo ninguna.",
          "**Privacidad.** No se leyó ninguna política de privacidad ni se inspeccionó el tráfico de red.",
          "**Requisitos de hardware.** Las fuentes no dan tabla de RAM, disco o móviles más allá del aviso del iPhone 14.",
          "**Estabilidad.** El README la califica de fase inicial; no se revisaron datos de fallos o errores.",
          "**Tamaño de los modelos.** La página cita modelos de 1.5B y 2.9B, pero no los tamaños de descarga."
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
            "App": "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
            "Plataformas": "iPhone, Android",
            "Precio / licencia": "Gratuita / MIT",
            "Diferencia clave": "Cliente de chat móvil para modelos GGUF descargados de Hugging Face"
          },
          {
            "App": "[MLC Chat](/es/power-local-llm/mlc-chat-review)",
            "Plataformas": "iPhone, Android",
            "Precio / licencia": "Gratuita / Apache-2.0",
            "Diferencia clave": "App móvil que ejecuta modelos compilados con el motor MLC"
          },
          {
            "App": "[Locally AI](/es/power-local-llm/locally-ai-review)",
            "Plataformas": "iPhone, iPad, Mac",
            "Precio / licencia": "Gratuita / código cerrado",
            "Diferencia clave": "Ejecuta modelos abiertos en dispositivos Apple mediante MLX"
          }
        ],
        "note": "Consulta las plataformas y licencias actuales en la página de cada app; ninguna se probó frente a RWKV App."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿RWKV App es lo mismo que RWKV Chat?",
            "a": "Las fichas de tienda usan el nombre RWKV Chat y el proyecto de GitHub se llama RWKV App. La página de producto se presenta como la de descarga de RWKV Chat."
          },
          {
            "q": "¿Funciona en un iPhone antiguo?",
            "a": "El README avisa de que los dispositivos anteriores al iPhone 14 pueden no mover con fluidez los modelos de 1.5B y 2.9B. La App Store indica iOS 16.0 como sistema mínimo. PromptQuorum no probó ningún dispositivo."
          },
          {
            "q": "¿De dónde vienen los modelos?",
            "a": "Según el README, los modelos se descargan de Hugging Face. Las fuentes leídas no indican el tamaño total de la descarga."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "RWKV App es una forma gratuita y de código abierto de ejecutar modelos RWKV en móviles y ordenadores, con versiones para cinco plataformas y una publicación reciente. En contra, el README la llama versión experimental en fase inicial, los modelos grandes pueden ir justos en iPhone antiguos, no se leyó ninguna política de privacidad y ninguna de sus afirmaciones de velocidad o calidad se probó aquí. Encaja con aficionados a RWKV que aceptan una app inicial; quien busque un cliente móvil maduro y extendido debería comparar antes las alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de producto](https://rwkv.halowang.cloud) - enlaces de descarga y funciones, consultada el 25 de diciembre de 2026.",
          "[README y repositorio](https://github.com/RWKV-APP/RWKV_APP) - plataformas, licencia, descargas de modelos y la nota de fase inicial, consultados el 25 de diciembre de 2026.",
          "[Versión 4.9.4](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - fecha, notas y lista de archivos, consultada el 25 de diciembre de 2026.",
          "[Ficha de la App Store](https://apps.apple.com/app/id6740192639) - nombre en la tienda, iOS mínimo y fecha de publicación, consultada el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) - un cliente móvil para modelos GGUF locales.",
          "[Análisis de MLC Chat](/es/power-local-llm/mlc-chat-review) - una app que ejecuta modelos compilados en móviles.",
          "[Análisis de Locally AI](/es/power-local-llm/locally-ai-review) - modelos abiertos en iPhone, iPad y Mac.",
          "[Análisis de Layla](/es/power-local-llm/layla-review) - una app de asistente de IA local para móviles.",
          "[Directorio de software de IA local](/es/directory) - el catálogo completo de herramientas de IA local."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Avis sur RWKV App : chat IA local avec les modèles RWKV",
    "seoTitle": "RWKV App : chat IA local encore à un stade précoce",
    "intro": "RWKV App, publiée dans les boutiques sous le nom RWKV Chat, est une appli de chat IA locale, gratuite et sous licence Apache-2.0, pour Android, iOS, Windows, macOS et Linux, qui exécute des modèles de langage RWKV. Cet avis reprend sa page produit, le README, la fiche de boutique et la version 4.9.4 du 18 décembre 2026, consultés le 25 décembre 2026. PromptQuorum ne l'a ni installée ni testée.",
    "metaDescription": "RWKV App exécute des modèles RWKV en local sur mobile et PC. Son README la dit précoce et les vieux iPhone peinent avec les gros modèles. Limites.",
    "twitterDescription": "RWKV App exécute des modèles RWKV en local sur mobile et PC. Son README la dit précoce et les vieux iPhone peinent avec les gros modèles. Limites.",
    "audience": "Personnes qui veulent exécuter des modèles de langage RWKV en local sur un mobile ou un ordinateur et savoir ce que dit le projet sur sa maturité, les limites d'appareil et les téléchargements.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis RWKV App",
    "targetKeywords": [
      "avis rwkv app",
      "rwkv chat ia locale",
      "rwkv sur iphone",
      "appli rwkv android",
      "exécuter des modèles rwkv en local",
      "télécharger rwkv app"
    ],
    "leadAnswerBlock": "**RWKV App (version 4.9.4, sortie le 18 décembre 2026) est une appli de chat IA locale, gratuite et sous licence Apache-2.0, pour Android, iOS, Windows, macOS et Linux qui, selon son README, exécute des modèles RWKV sur l'appareil.** **Le README la qualifie de version expérimentale à un stade précoce et indique que les appareils plus anciens que l'iPhone 14 peuvent ne pas exécuter les plus gros modèles de façon fluide.**",
    "quickAnswerTop": {
      "fr": {
        "question": "RWKV App exécute-t-elle ses modèles sur l'appareil ?",
        "answer": "Selon son README et sa page produit, oui : elle privilégie le local, vous téléchargez un modèle depuis Hugging Face et le chat tourne ensuite sur votre appareil. PromptQuorum ne l'a pas vérifié par des tests.",
        "bullets": [
          "Fonctionne sous Android, iOS 16 ou plus récent, Windows (x64 et ARM64), macOS et Linux.",
          "Gratuite, sous licence Apache-2.0, avec le code sur GitHub.",
          "D'après le README, les modèles sont téléchargés depuis Hugging Face ; ceux de 1.5B et 2.9B peuvent mal tourner sur les appareils plus anciens que l'iPhone 14.",
          "Le README décrit l'appli comme une version expérimentale à un stade précoce."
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
        "label": "Avant d’installer RWKV App",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que RWKV App ?",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Prérequis",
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
            "text": "RWKV App est une appli de chat gratuite et open source qui exécute des modèles de langage RWKV en local sur mobiles et ordinateurs."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l'appli, téléchargez un modèle RWKV et discutez sans service cloud ; le README mentionne aussi la synthèse vocale et l'entrée d'images."
          }
        ],
        "items": [
          "Maintenance : la version 4.9.4 est sortie le 18 décembre 2026, dans les trois mois précédant cet avis ; aucun avertissement de projet abandonné ne s'applique.",
          "Licence : Apache-2.0 ; les fiches de boutique la montrent comme gratuite.",
          "Maturité : le README la qualifie de version expérimentale à un stade précoce.",
          "Appareils : d'après le README, les modèles de 1.5B et 2.9B peuvent ne pas tourner de façon fluide sur les appareils plus anciens que l'iPhone 14.",
          "Base : README, page produit, fiche de boutique et page de version, lus le 25 décembre 2026, sans test pratique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n'a ni installé, ni exécuté, ni mesuré RWKV App. Les affirmations ci-dessous sur la vitesse, la qualité et la confidentialité sont celles de l'éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer RWKV App",
        "content": "**RWKV App se présente comme une appli expérimentale à un stade précoce : attendez-vous à des aspérités et vérifiez que votre appareil supporte la taille de modèle voulue.**",
        "items": [
          "Ce que les boutiques ne mettent pas en avant : le [README](https://github.com/RWKV-APP/RWKV_APP) parle d'une version expérimentale à un stade précoce et prévient que les appareils plus anciens que l'iPhone 14 peuvent ne pas exécuter les modèles de 1.5B et 2.9B de façon fluide.",
          "Limite connue : d'après le [README](https://github.com/RWKV-APP/RWKV_APP), les modèles sont téléchargés depuis Hugging Face avant la première utilisation ; la page n'indique pas la taille totale, et l'installeur Windows x64 pèse à lui seul environ 512 Mo.",
          "Prudence : cet avis n'a lu aucune politique de confidentialité de l'appli ; la [page produit](https://rwkv.halowang.cloud) dit « Privacy First », une affirmation de l'éditeur qui n'a pas été vérifiée.",
          "Alternatives : [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review), [MLC Chat](/fr/power-local-llm/mlc-chat-review) ou [Locally AI](/fr/power-local-llm/locally-ai-review).",
          "Ce que cette page ajoute : les versions par plateforme, l'avertissement de maturité et l'affirmation de confidentialité non vérifiée au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé RWKV App."
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "Qu’est-ce que RWKV App ?",
        "content": [
          "**RWKV App est une appli de chat multiplateforme, créée avec Flutter, pour exécuter des modèles de langage RWKV en local.** La page produit se présente comme la page de téléchargement de RWKV Chat, et le code est sur [RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP).",
          "D'après le README et la page produit, vous choisissez un modèle, le téléchargez et discutez ; le README cite aussi la synthèse vocale, l'entrée d'images et, sur ordinateur, une API locale optionnelle compatible OpenAI. La page produit mentionne le NPU Qualcomm Snapdragon et Apple MLX pour l'accélération matérielle."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**RWKV App se télécharge gratuitement depuis Google Play, l'App Store, la page de versions GitHub du projet et Hugging Face, liés depuis la page produit.**"
        ],
        "columns": [
          "Système",
          "Téléchargement"
        ],
        "rows": [
          {
            "Système": "Android (APK)",
            "Téléchargement": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "Système": "Android (Google Play)",
            "Téléchargement": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "Système": "iPhone et iPad (iOS 16+)",
            "Téléchargement": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "Système": "Windows x64",
            "Téléchargement": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "Système": "Windows ARM64",
            "Téléchargement": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "Système": "macOS",
            "Téléchargement": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "Système": "Linux x64",
            "Téléchargement": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "Système": "Site web",
            "Téléchargement": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "Système": "Code source",
            "Téléchargement": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "Version examinée : 4.9.4 (build 769), publiée le 18 décembre 2026 d'après la page de versions GitHub et la fiche App Store, soit la dernière mise à jour du projet au moment de la vérification. Le nom en boutique est RWKV Chat."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Prérequis",
        "content": [
          "**RWKV App exige un système d'exploitation compatible et assez de mémoire et d'espace libres pour le modèle téléchargé ; les sources ne donnent aucun minimum.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "iPhone et iPad",
            "Ce que disent les sources": "iOS 16.0 ou plus récent, selon l'App Store"
          },
          {
            "Élément": "Anciens iPhone",
            "Ce que disent les sources": "Avant l'iPhone 14, 1.5B et 2.9B peuvent mal tourner"
          },
          {
            "Élément": "Android, Windows, Mac, Linux",
            "Ce que disent les sources": "Versions sur la page de version ; non précisées"
          },
          {
            "Élément": "Modèles",
            "Ce que disent les sources": "Téléchargés depuis Hugging Face ; taille totale non indiquée"
          },
          {
            "Élément": "Accélération",
            "Ce que disent les sources": "NPU Snapdragon et Apple MLX, selon la page produit"
          },
          {
            "Élément": "RAM et disque",
            "Ce que disent les sources": "Non indiqués dans les sources lues"
          }
        ],
        "note": "Les sources lues ne disent pas quels modèles tournent sur quel mobile au-delà de l'avertissement sur l'iPhone 14."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Tout ce qui suit provient du README, de la page produit ou des notes de version ; rien n'a été testé.**"
        ],
        "items": [
          "**Chat local.** Le README décrit une appli de chat qui privilégie le local et exécute sur l'appareil les modèles RWKV téléchargés.",
          "**Téléchargement de modèles.** D'après le README, les modèles sont récupérés depuis Hugging Face dans l'appli.",
          "**Synthèse vocale et vision.** Le README cite la synthèse vocale et l'entrée d'images ; la page produit mentionne la traduction par OCR.",
          "**API locale sur ordinateur.** Le README mentionne une API locale optionnelle compatible OpenAI sur ordinateur.",
          "**Version 4.9.4.** Les notes disent que certains modèles lisent plus vite les longs messages sur les appareils Apple compatibles, citent le décodage spéculatif en cours de développement sur Apple et indiquent que certains modèles répondent plus vite sous Windows, Linux et Android."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La [page produit](https://rwkv.halowang.cloud) dit que l'appli est « Offline Ready » et « Privacy First », et le README la qualifie de local-first.** Une fois un modèle téléchargé, le README indique que le chat tourne sur votre appareil.",
          "Les téléchargements de modèles viennent de Hugging Face via le réseau, et les boutiques et la page de version voient vos téléchargements. Cet avis n'a lu aucune politique de confidentialité de l'appli et ne peut donc pas dire quelles données elle collecte ou envoie. L'API locale optionnelle sur ordinateur est une fonction du README ; on ne dit pas si elle est accessible au-delà de votre ordinateur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont des déclarations de l'éditeur, pas des résultats d'audit. PromptQuorum n'a ni inspecté le trafic réseau de l'appli ni lu de politique de confidentialité."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les passionnés de RWKV** qui veulent l'appli du projet sur mobile ou ordinateur et acceptent une version précoce.",
          "**Les utilisateurs de mobiles récents** (iPhone récent ou Android puissant) qui veulent essayer un modèle local sans compte cloud.",
          "**Ceux qui veulent une API locale sur ordinateur** et peuvent la tester eux-mêmes."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Vitesse et qualité des réponses.** Les sources ne donnent aucun benchmark ; PromptQuorum n'en a mené aucun.",
          "**Confidentialité.** Aucune politique de confidentialité n'a été lue et le trafic réseau n'a pas été inspecté.",
          "**Besoins matériels.** Les sources ne donnent aucun tableau de RAM, de disque ou de mobiles au-delà de l'avertissement sur l'iPhone 14.",
          "**Stabilité.** Le README la dit à un stade précoce ; aucune donnée de plantages ou de bogues n'a été examinée.",
          "**Taille des modèles.** La page cite des modèles de 1.5B et 2.9B mais aucune taille de téléchargement."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
            "Plateformes": "iPhone, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Client de chat mobile pour modèles GGUF téléchargés depuis Hugging Face"
          },
          {
            "Application": "[MLC Chat](/fr/power-local-llm/mlc-chat-review)",
            "Plateformes": "iPhone, Android",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Appli mobile qui exécute des modèles compilés avec le moteur MLC"
          },
          {
            "Application": "[Locally AI](/fr/power-local-llm/locally-ai-review)",
            "Plateformes": "iPhone, iPad, Mac",
            "Prix / licence": "Gratuit / code fermé",
            "Différence clé": "Exécute des modèles ouverts sur appareils Apple via MLX"
          }
        ],
        "note": "Vérifiez les plateformes et licences actuelles sur la page de chaque appli ; aucune n'a été testée face à RWKV App."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "RWKV App est-elle la même chose que RWKV Chat ?",
            "a": "Les fiches de boutique portent le nom RWKV Chat, alors que le projet GitHub s'appelle RWKV App. La page produit se présente comme la page de téléchargement de RWKV Chat."
          },
          {
            "q": "Fonctionne-t-elle sur un ancien iPhone ?",
            "a": "Le README prévient que les appareils plus anciens que l'iPhone 14 peuvent ne pas exécuter les modèles de 1.5B et 2.9B de façon fluide. L'App Store indique iOS 16.0 comme système minimum. PromptQuorum n'a testé aucun appareil."
          },
          {
            "q": "D'où viennent les modèles ?",
            "a": "D'après le README, les modèles sont téléchargés depuis Hugging Face. Les sources lues n'indiquent pas la taille totale du téléchargement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RWKV App est un moyen gratuit et open source d'exécuter des modèles RWKV sur mobiles et ordinateurs, avec des versions pour cinq plateformes et une publication récente. En revanche, le README la qualifie de version expérimentale à un stade précoce, les gros modèles peuvent peiner sur les vieux iPhone, aucune politique de confidentialité n'a été lue et aucune de ses affirmations de vitesse ou de qualité n'a été testée ici. Elle convient aux passionnés de RWKV qui acceptent une appli précoce ; qui veut un client mobile mûr et répandu devrait d'abord comparer les alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit](https://rwkv.halowang.cloud) - liens de téléchargement et fonctions annoncées, consultée le 25 décembre 2026.",
          "[README et dépôt](https://github.com/RWKV-APP/RWKV_APP) - plateformes, licence, téléchargements de modèles et note de stade précoce, consultés le 25 décembre 2026.",
          "[Version 4.9.4](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - date, notes et liste de fichiers, consultée le 25 décembre 2026.",
          "[Fiche App Store](https://apps.apple.com/app/id6740192639) - nom en boutique, iOS minimum et date de publication, consultée le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) - un client mobile pour modèles GGUF locaux.",
          "[Avis sur MLC Chat](/fr/power-local-llm/mlc-chat-review) - une appli qui exécute des modèles compilés sur mobile.",
          "[Avis sur Locally AI](/fr/power-local-llm/locally-ai-review) - des modèles ouverts sur iPhone, iPad et Mac.",
          "[Avis sur Layla](/fr/power-local-llm/layla-review) - une appli d'assistant IA local pour mobiles.",
          "[Répertoire des logiciels d'IA locale](/fr/directory) - le catalogue complet des outils d'IA locale."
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
    "theme": "Mobile & Edge LLMs",
    "title": "RWKV Appレビュー：RWKVモデルを動かすローカルAIチャット",
    "seoTitle": "RWKV App：RWKVモデルを動かす初期段階のローカルAI",
    "intro": "RWKV Appは、ストアではRWKV Chatの名前で公開されている、Android、iOS、Windows、macOS、Linux向けの無料のローカルAIチャットアプリです。ライセンスはApache-2.0で、RWKV言語モデルを実行します。このレビューは公式ページ、README、ストアの掲載情報、2026年12月18日公開のバージョン4.9.4を2026年12月25日に確認した内容に基づいています。PromptQuorumはインストールも動作確認もしていません。",
    "metaDescription": "RWKV Appはスマホやパソコンで RWKVモデルをローカル実行します。READMEは初期段階と説明し、古いiPhoneでは大きなモデルが厳しい場合も。制限と代替アプリを紹介します。",
    "twitterDescription": "RWKV Appはスマホやパソコンで RWKVモデルをローカル実行します。READMEは初期段階と説明し、古いiPhoneでは大きなモデルが厳しい場合も。制限と代替アプリを紹介します。",
    "audience": "RWKV言語モデルをスマホやパソコンでローカル実行したい人で、成熟度、端末の制限、ダウンロードについてプロジェクトが何と言っているかを知りたい人。",
    "readTime": "7分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RWKV App レビュー",
    "targetKeywords": [
      "rwkv app レビュー",
      "rwkv chat ローカルai",
      "rwkv iphone",
      "rwkv android アプリ",
      "rwkv モデル ローカル実行",
      "rwkv app ダウンロード"
    ],
    "leadAnswerBlock": "**RWKV App（バージョン4.9.4、2026年12月18日公開）は、Android、iOS、Windows、macOS、Linux向けの無料のローカルAIチャットアプリで、ライセンスはApache-2.0です。READMEによると、RWKVモデルを端末上で実行します。** **READMEは「実験的な初期バージョン」としており、iPhone 14より古い端末では大きめのモデルが滑らかに動かない場合があると述べています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "RWKV Appはモデルを端末上で実行しますか。",
        "answer": "READMEと公式ページによると、はい。ローカル優先の設計で、Hugging Faceからモデルをダウンロードすると、以後のチャットは端末上で動きます。PromptQuorumはテストで確認していません。",
        "bullets": [
          "Android、iOS 16以降、Windows（x64とARM64）、macOS、Linuxで動作します。",
          "無料で、ライセンスはApache-2.0、コードはGitHubにあります。",
          "READMEによると、モデルはHugging Faceからダウンロードします。1.5Bと2.9BのモデルはiPhone 14より古い端末では動きが悪い場合があります。",
          "READMEはこのアプリを実験的な初期バージョンと説明しています。"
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
        "label": "RWKV Appをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "RWKV Appとは",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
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
        "label": "確認できなかった点",
        "anchor": "who-should-not-use"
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
            "text": "RWKV Appは、RWKV言語モデルをスマホやパソコンでローカル実行する、無料のオープンソースのチャットアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを入れてRWKVモデルをダウンロードすれば、クラウドサービスなしでチャットできます。READMEには音声合成と画像入力も挙げられています。"
          }
        ],
        "items": [
          "メンテナンス：バージョン4.9.4は2026年12月18日に公開され、このレビューの3か月以内なので、放置プロジェクトの警告は付きません。",
          "ライセンス：Apache-2.0。ストアの掲載では無料です。",
          "成熟度：READMEは実験的な初期バージョンとしています。",
          "端末：READMEによると、1.5Bと2.9BのモデルはiPhone 14より古い端末では滑らかに動かない場合があります。",
          "根拠：README、公式ページ、ストア掲載、リリースページを2026年12月25日に確認。実機テストは行っていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはRWKV Appをインストール、実行、計測していません。以下の速度、品質、プライバシーの記述は開発元の説明です。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "RWKV Appをインストールする前に",
        "content": "**RWKV Appは自らを実験的な初期段階のアプリとしているため、粗い部分があることを前提に、使いたいモデルの大きさに端末が耐えられるか確認してください。**",
        "items": [
          "ストアのページが前面に出していない点：[README](https://github.com/RWKV-APP/RWKV_APP)は実験的な初期バージョンとし、iPhone 14より古い端末では1.5Bと2.9Bのモデルが滑らかに動かない場合があると警告しています。",
          "既知の制限：[README](https://github.com/RWKV-APP/RWKV_APP)によると、モデルは初回利用前にHugging Faceからダウンロードします。合計サイズは記載がなく、Windows x64のインストーラーだけで約512 MBあります。",
          "注意：このレビューではアプリのプライバシーポリシーを読んでいません。[公式ページ](https://rwkv.halowang.cloud)は「Privacy First」と述べていますが、これは開発元の主張で、確認していません。",
          "代替：[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[MLC Chat](/ja/power-local-llm/mlc-chat-review)、[Locally AI](/ja/power-local-llm/locally-ai-review)。",
          "このページの付加価値：プラットフォーム別のビルド、成熟度の警告、未確認のプライバシー主張を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはRWKV Appをインストールも動作確認もしていません。"
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "RWKV Appとは",
        "content": [
          "**RWKV Appは、Flutterで作られたクロスプラットフォームのチャットアプリで、RWKV言語モデルをローカル実行します。** 公式ページはRWKV Chatのダウンロードページとして案内されており、コードは[RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP)にあります。",
          "READMEと公式ページによると、モデルを選んでダウンロードし、チャットします。READMEには音声合成、画像入力、デスクトップ向けのOpenAI互換ローカルAPI（任意）も挙げられています。公式ページはハードウェア高速化としてQualcomm Snapdragon NPUとApple MLXに触れています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**RWKV Appは、Google Play、App Store、プロジェクトのGitHubリリースページ、Hugging Faceから無料でダウンロードでき、公式ページからリンクされています。**"
        ],
        "columns": [
          "システム",
          "ダウンロード"
        ],
        "rows": [
          {
            "システム": "Android（APK）",
            "ダウンロード": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "システム": "Android（Google Play）",
            "ダウンロード": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "システム": "iPhoneとiPad（iOS 16以降）",
            "ダウンロード": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "システム": "Windows x64",
            "ダウンロード": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "システム": "Windows ARM64",
            "ダウンロード": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "システム": "macOS",
            "ダウンロード": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "システム": "Linux x64",
            "ダウンロード": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "システム": "公式サイト",
            "ダウンロード": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "システム": "ソースコード",
            "ダウンロード": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "確認したバージョン：4.9.4（ビルド769）。GitHubのリリースページとApp Storeの掲載によると2026年12月18日に公開されており、確認時点で最新のアップストリーム更新です。ストアでの名称はRWKV Chatです。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "必要な環境",
        "content": [
          "**RWKV Appには対応OSと、ダウンロードするモデル用の十分な空きメモリと容量が必要ですが、最低要件は情報源に記載がありません。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "iPhoneとiPad",
            "情報源の記載": "iOS 16.0以降（App Store掲載）"
          },
          {
            "項目": "古いiPhone",
            "情報源の記載": "iPhone 14より前は1.5Bと2.9Bが重い場合あり"
          },
          {
            "項目": "Android、Windows、Mac、Linux",
            "情報源の記載": "リリースページにビルドあり。版は記載なし"
          },
          {
            "項目": "モデル",
            "情報源の記載": "Hugging Faceから取得。合計サイズは記載なし"
          },
          {
            "項目": "高速化",
            "情報源の記載": "Snapdragon NPUとApple MLX（公式ページ）"
          },
          {
            "項目": "RAMとディスク",
            "情報源の記載": "確認した情報源には記載なし"
          }
        ],
        "note": "確認した情報源には、iPhone 14に関する警告以外に、どのスマホでどのモデルが動くかの記載はありません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下の項目はすべてREADME、公式ページ、リリースノートに基づくもので、いずれもテストしていません。**"
        ],
        "items": [
          "**ローカルチャット。** READMEは、ダウンロードしたRWKVモデルを端末上で実行するローカル優先のチャットアプリと説明しています。",
          "**モデルのダウンロード。** READMEによると、モデルはアプリ内でHugging Faceから取得します。",
          "**音声合成と画像入力。** READMEはTTSと画像入力を挙げ、公式ページはOCR翻訳に触れています。",
          "**デスクトップのローカルAPI。** READMEは、デスクトップ向けのOpenAI互換ローカルAPI（任意）に触れています。",
          "**リリース4.9.4。** ノートによると、対応するApple端末では一部のモデルが長いメッセージをより速く読み込み、Apple端末では投機的デコーディングを開発中で、Windows、Linux、Androidでは一部のモデルの応答が速くなったとされています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[公式ページ](https://rwkv.halowang.cloud)はこのアプリを「Offline Ready」「Privacy First」とし、READMEはローカル優先と説明しています。** モデルをダウンロードした後は、READMEによるとチャットは端末上で動きます。",
          "モデルのダウンロードはネットワーク経由でHugging Faceから行われ、ストアやリリースページはダウンロードを把握します。このレビューではアプリのプライバシーポリシーを読んでいないため、アプリがどのデータを収集・送信するかは述べられません。デスクトップの任意のローカルAPIはREADMEの記載で、パソコンの外から到達できるかは書かれていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発元の記述であり、監査結果ではありません。PromptQuorumはアプリの通信を調べておらず、プライバシーポリシーも読んでいません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**RWKVに関心がある人**で、プロジェクト自身のアプリをスマホやパソコンで使いたく、初期版を受け入れられる人。",
          "**新しいiPhoneや高性能なAndroidを使う人**で、クラウドアカウントなしでローカルモデルを試したい人。",
          "**デスクトップのローカルAPIがほしい人**で、自分で検証できる人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかった点",
        "items": [
          "**速度と回答の品質。** 情報源にベンチマークはなく、PromptQuorumも実施していません。",
          "**プライバシー。** プライバシーポリシーを読んでおらず、通信も調べていません。",
          "**ハードウェア要件。** iPhone 14の警告以外、RAM、ディスク、スマホ機種の表は情報源にありません。",
          "**安定性。** READMEは初期段階としていますが、クラッシュや不具合のデータは確認していません。",
          "**モデルのサイズ。** ページは1.5Bと2.9Bのモデルに触れていますが、ダウンロードサイズはありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応プラットフォーム",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
            "対応プラットフォーム": "iPhone, Android",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "Hugging FaceのGGUFモデルを使うモバイル向けチャットクライアント"
          },
          {
            "アプリ": "[MLC Chat](/ja/power-local-llm/mlc-chat-review)",
            "対応プラットフォーム": "iPhone, Android",
            "価格／ライセンス": "無料 / Apache-2.0",
            "主な違い": "MLCエンジンでコンパイル済みモデルを動かすモバイルアプリ"
          },
          {
            "アプリ": "[Locally AI](/ja/power-local-llm/locally-ai-review)",
            "対応プラットフォーム": "iPhone、iPad、Mac",
            "価格／ライセンス": "無料 / クローズドソース",
            "主な違い": "MLXでApple端末上のオープンモデルを動かす"
          }
        ],
        "note": "最新の対応プラットフォームとライセンスは各アプリの公式ページで確認してください。RWKV Appとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "RWKV AppとRWKV Chatは同じものですか。",
            "a": "ストアの掲載名はRWKV Chat、GitHubのプロジェクト名はRWKV Appです。公式ページはRWKV Chatのダウンロードページとして案内されています。"
          },
          {
            "q": "古いiPhoneで動きますか。",
            "a": "READMEは、iPhone 14より古い端末では1.5Bと2.9Bのモデルが滑らかに動かない場合があると警告しています。App Storeの最低システムはiOS 16.0です。PromptQuorumは端末でのテストを行っていません。"
          },
          {
            "q": "モデルはどこから来ますか。",
            "a": "READMEによると、モデルはHugging Faceからダウンロードします。確認した情報源にダウンロードの合計サイズは記載がありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "RWKV Appは、RWKVモデルをスマホやパソコンで動かせる無料のオープンソースの選択肢で、5つのプラットフォームのビルドと最近のリリースがあります。一方で、READMEは実験的な初期バージョンとしており、古いiPhoneでは大きなモデルが厳しい場合があり、プライバシーポリシーは読んでおらず、速度や品質に関する主張はここでは検証していません。初期段階のアプリを受け入れられるRWKV愛好家に向いており、成熟して広く使われているスマホクライアントを求める人は、まず代替アプリを比較してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[公式ページ](https://rwkv.halowang.cloud) - ダウンロードリンクと機能の記載。2026年12月25日確認。",
          "[READMEとリポジトリ](https://github.com/RWKV-APP/RWKV_APP) - 対応プラットフォーム、ライセンス、モデルのダウンロード、初期段階の注記。2026年12月25日確認。",
          "[リリース4.9.4](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - 公開日、ノート、ファイル一覧。2026年12月25日確認。",
          "[App Store掲載](https://apps.apple.com/app/id6740192639) - ストア名、最低iOSバージョン、公開日。2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) - ローカルGGUFモデル向けのモバイルクライアント。",
          "[MLC Chatレビュー](/ja/power-local-llm/mlc-chat-review) - コンパイル済みモデルをスマホで動かすアプリ。",
          "[Locally AIレビュー](/ja/power-local-llm/locally-ai-review) - iPhone、iPad、Macで動くオープンモデル。",
          "[Laylaレビュー](/ja/power-local-llm/layla-review) - スマホ向けのローカルAIアシスタントアプリ。",
          "[ローカルAIソフトウェア一覧](/ja/directory) - ローカルAIツールの完全なカタログ。"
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
    "theme": "Mobile & Edge LLMs",
    "title": "Análise do RWKV App: chat de IA local com modelos RWKV",
    "seoTitle": "RWKV App: chat de IA local em fase inicial com RWKV",
    "intro": "O RWKV App, publicado nas lojas como RWKV Chat, é um app de chat de IA local, gratuito e com licença Apache-2.0, para Android, iOS, Windows, macOS e Linux que executa modelos de linguagem RWKV. Esta análise reflete a página do produto, o README, a ficha da loja e a versão 4.9.4 de 18 de dezembro de 2026, consultados em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.",
    "metaDescription": "O RWKV App roda modelos RWKV localmente em celulares e PCs. O README o chama de fase inicial, e iPhones antigos podem sofrer com modelos grandes. Limites.",
    "twitterDescription": "O RWKV App roda modelos RWKV localmente em celulares e PCs. O README o chama de fase inicial, e iPhones antigos podem sofrer com modelos grandes. Limites.",
    "audience": "Pessoas que querem rodar modelos de linguagem RWKV localmente em um celular ou computador e precisam saber o que o projeto diz sobre maturidade, limites de aparelho e downloads.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do RWKV App",
    "targetKeywords": [
      "análise rwkv app",
      "rwkv chat ia local",
      "rwkv no iphone",
      "app rwkv android",
      "rodar modelos rwkv localmente",
      "baixar rwkv app"
    ],
    "leadAnswerBlock": "**O RWKV App (versão 4.9.4, lançada em 18 de dezembro de 2026) é um app de chat de IA local, gratuito e com licença Apache-2.0, para Android, iOS, Windows, macOS e Linux que, segundo o README, roda modelos RWKV no aparelho.** **O README o chama de versão experimental em fase inicial e diz que aparelhos mais antigos que o iPhone 14 podem não rodar os modelos maiores com fluidez.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O RWKV App roda os modelos no aparelho?",
        "answer": "Segundo o README e a página do produto, sim: ele prioriza o local, você baixa um modelo do Hugging Face e o chat passa a rodar no seu aparelho. A PromptQuorum não verificou isso com testes.",
        "bullets": [
          "Funciona em Android, iOS 16 ou mais recente, Windows (x64 e ARM64), macOS e Linux.",
          "Gratuito, com licença Apache-2.0 e o código no GitHub.",
          "Segundo o README, os modelos são baixados do Hugging Face; os de 1.5B e 2.9B podem rodar mal em aparelhos mais antigos que o iPhone 14.",
          "O README descreve o app como uma versão experimental em fase inicial."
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
        "label": "Antes de instalar o RWKV App",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o RWKV App?",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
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
            "text": "O RWKV App é um app de chat gratuito e de código aberto que roda modelos de linguagem RWKV localmente em celulares e computadores."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o app, baixa um modelo RWKV e conversa sem serviço na nuvem; o README também cita síntese de voz e entrada de imagem."
          }
        ],
        "items": [
          "Manutenção: a versão 4.9.4 saiu em 18 de dezembro de 2026, dentro de três meses antes desta análise, então não vale o aviso de projeto abandonado.",
          "Licença: Apache-2.0; as fichas das lojas mostram o app como gratuito.",
          "Maturidade: o README o chama de versão experimental em fase inicial.",
          "Aparelhos: segundo o README, os modelos de 1.5B e 2.9B podem não rodar com fluidez em aparelhos mais antigos que o iPhone 14.",
          "Base: README, página do produto, ficha da loja e página da versão, lidos em 25 de dezembro de 2026, sem teste prático."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o RWKV App. As afirmações abaixo sobre velocidade, qualidade e privacidade são do fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o RWKV App",
        "content": "**O RWKV App se descreve como um app experimental em fase inicial; espere arestas e confirme se o seu aparelho aguenta o tamanho de modelo que você quer.**",
        "items": [
          "O que as lojas não destacam: o [README](https://github.com/RWKV-APP/RWKV_APP) o chama de versão experimental em fase inicial e avisa que aparelhos mais antigos que o iPhone 14 podem não rodar os modelos de 1.5B e 2.9B com fluidez.",
          "Limite conhecido: segundo o [README](https://github.com/RWKV-APP/RWKV_APP), os modelos são baixados do Hugging Face antes do primeiro uso; a página não informa o tamanho total, e só o instalador do Windows x64 tem cerca de 512 MB.",
          "Cuidado: esta análise não leu nenhuma política de privacidade do app; a [página do produto](https://rwkv.halowang.cloud) diz \"Privacy First\", uma afirmação do fabricante que não foi verificada.",
          "Alternativas: [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review), [MLC Chat](/pt/power-local-llm/mlc-chat-review) ou [Locally AI](/pt/power-local-llm/locally-ai-review).",
          "O que esta página acrescenta: as versões por plataforma, o aviso de maturidade e a afirmação de privacidade não verificada num só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o RWKV App."
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "O que é o RWKV App?",
        "content": [
          "**O RWKV App é um app de chat multiplataforma, feito com Flutter, para rodar modelos de linguagem RWKV localmente.** A página do produto se apresenta como a página de download do RWKV Chat, e o código está em [RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP).",
          "Segundo o README e a página do produto, você escolhe um modelo, baixa e conversa; o README também cita síntese de voz, entrada de imagem e, no desktop, uma API local opcional compatível com a OpenAI. A página do produto menciona a NPU Qualcomm Snapdragon e o Apple MLX para aceleração por hardware."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**O RWKV App é um download gratuito pelo Google Play, pela App Store, pela página de versões do projeto no GitHub e pelo Hugging Face, com links na página do produto.**"
        ],
        "columns": [
          "Sistema",
          "Download"
        ],
        "rows": [
          {
            "Sistema": "Android (APK)",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "Sistema": "Android (Google Play)",
            "Download": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "Sistema": "iPhone e iPad (iOS 16+)",
            "Download": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "Sistema": "Windows x64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "Sistema": "Windows ARM64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "Sistema": "macOS",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "Sistema": "Linux x64",
            "Download": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "Sistema": "Site",
            "Download": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "Sistema": "Código-fonte",
            "Download": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "Versão analisada: 4.9.4 (build 769), publicada em 18 de dezembro de 2026 segundo a página de versões do GitHub e a ficha da App Store, a atualização mais recente do projeto no momento da verificação. O nome nas lojas é RWKV Chat."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O RWKV App precisa de um sistema operacional compatível e de memória e espaço livres suficientes para o modelo baixado; as fontes não dão mínimos.**"
        ],
        "columns": [
          "Item",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Item": "iPhone e iPad",
            "O que as fontes dizem": "iOS 16.0 ou mais recente, segundo a App Store"
          },
          {
            "Item": "iPhones antigos",
            "O que as fontes dizem": "Antes do iPhone 14, 1.5B e 2.9B podem rodar mal"
          },
          {
            "Item": "Android, Windows, Mac, Linux",
            "O que as fontes dizem": "Versões na página de lançamentos; sem detalhes"
          },
          {
            "Item": "Modelos",
            "O que as fontes dizem": "Baixados do Hugging Face; tamanho total não informado"
          },
          {
            "Item": "Aceleração",
            "O que as fontes dizem": "NPU Snapdragon e Apple MLX, segundo o site"
          },
          {
            "Item": "RAM e disco",
            "O que as fontes dizem": "Não informados nas fontes lidas"
          }
        ],
        "note": "As fontes lidas não dizem quais modelos rodam em qual celular além do aviso do iPhone 14."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Tudo abaixo vem do README, da página do produto ou das notas da versão; nada foi testado.**"
        ],
        "items": [
          "**Chat local.** O README descreve um app de chat que prioriza o local e roda no aparelho os modelos RWKV baixados.",
          "**Download de modelos.** Segundo o README, os modelos são obtidos do Hugging Face dentro do app.",
          "**Síntese de voz e visão.** O README cita TTS e entrada de imagem; a página do produto menciona tradução com OCR.",
          "**API local no desktop.** O README menciona uma API local opcional compatível com a OpenAI no desktop.",
          "**Versão 4.9.4.** As notas dizem que alguns modelos leem mensagens longas mais rápido em aparelhos Apple compatíveis, citam a decodificação especulativa em desenvolvimento na Apple e dizem que alguns modelos respondem mais rápido no Windows, Linux e Android."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A [página do produto](https://rwkv.halowang.cloud) diz que o app é \"Offline Ready\" e \"Privacy First\", e o README o chama de local-first.** Depois de baixar um modelo, o README indica que o chat roda no seu aparelho.",
          "Os downloads de modelos vêm do Hugging Face pela rede, e as lojas e a página de versões veem seus downloads. Esta análise não leu nenhuma política de privacidade do app, então não pode dizer quais dados ele coleta ou envia. A API local opcional do desktop é um recurso citado no README; não se diz se ela fica acessível fora do seu computador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São afirmações do fabricante, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do app nem leu uma política de privacidade."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Entusiastas do RWKV** que querem o app do próprio projeto no celular ou computador e aceitam uma versão inicial.",
          "**Usuários de celulares recentes** (iPhone atual ou Android potente) que querem testar um modelo local sem conta na nuvem.",
          "**Quem quer uma API local no desktop** e pode testá-la por conta própria."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Velocidade e qualidade das respostas.** As fontes não trazem benchmark; a PromptQuorum não fez nenhum.",
          "**Privacidade.** Nenhuma política de privacidade foi lida e o tráfego de rede não foi inspecionado.",
          "**Requisitos de hardware.** As fontes não trazem tabela de RAM, disco ou celulares além do aviso do iPhone 14.",
          "**Estabilidade.** O README fala em fase inicial; não foram revisados dados de falhas ou bugs.",
          "**Tamanho dos modelos.** A página cita modelos de 1.5B e 2.9B, mas não os tamanhos de download."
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
            "App": "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
            "Plataformas": "iPhone, Android",
            "Preço / licença": "Gratuito / MIT",
            "Diferença principal": "Cliente de chat móvel para modelos GGUF baixados do Hugging Face"
          },
          {
            "App": "[MLC Chat](/pt/power-local-llm/mlc-chat-review)",
            "Plataformas": "iPhone, Android",
            "Preço / licença": "Gratuito / Apache-2.0",
            "Diferença principal": "App móvel que roda modelos compilados com o motor MLC"
          },
          {
            "App": "[Locally AI](/pt/power-local-llm/locally-ai-review)",
            "Plataformas": "iPhone, iPad, Mac",
            "Preço / licença": "Gratuito / código fechado",
            "Diferença principal": "Roda modelos abertos em aparelhos Apple via MLX"
          }
        ],
        "note": "Confira as plataformas e licenças atuais na página de cada app; nenhum foi testado contra o RWKV App."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O RWKV App é o mesmo que o RWKV Chat?",
            "a": "As fichas das lojas usam o nome RWKV Chat, e o projeto no GitHub se chama RWKV App. A página do produto se apresenta como a de download do RWKV Chat."
          },
          {
            "q": "Roda em um iPhone antigo?",
            "a": "O README avisa que aparelhos mais antigos que o iPhone 14 podem não rodar os modelos de 1.5B e 2.9B com fluidez. A App Store indica iOS 16.0 como sistema mínimo. A PromptQuorum não testou nenhum aparelho."
          },
          {
            "q": "De onde vêm os modelos?",
            "a": "Segundo o README, os modelos são baixados do Hugging Face. As fontes lidas não informam o tamanho total do download."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O RWKV App é uma forma gratuita e de código aberto de rodar modelos RWKV em celulares e computadores, com versões para cinco plataformas e uma publicação recente. Em contrapartida, o README o chama de versão experimental em fase inicial, modelos maiores podem sofrer em iPhones antigos, nenhuma política de privacidade foi lida e nenhuma afirmação de velocidade ou qualidade foi testada aqui. Serve para entusiastas do RWKV que aceitam um app inicial; quem busca um cliente móvel maduro e difundido deve comparar antes as alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto](https://rwkv.halowang.cloud) - links de download e funções anunciadas, consultada em 25 de dezembro de 2026.",
          "[README e repositório](https://github.com/RWKV-APP/RWKV_APP) - plataformas, licença, downloads de modelos e a nota de fase inicial, consultados em 25 de dezembro de 2026.",
          "[Versão 4.9.4](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - data, notas e lista de arquivos, consultada em 25 de dezembro de 2026.",
          "[Ficha da App Store](https://apps.apple.com/app/id6740192639) - nome na loja, iOS mínimo e data de publicação, consultada em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) - um cliente móvel para modelos GGUF locais.",
          "[Análise do MLC Chat](/pt/power-local-llm/mlc-chat-review) - um app que roda modelos compilados em celulares.",
          "[Análise do Locally AI](/pt/power-local-llm/locally-ai-review) - modelos abertos no iPhone, iPad e Mac.",
          "[Análise do Layla](/pt/power-local-llm/layla-review) - um app de assistente de IA local para celulares.",
          "[Diretório de software de IA local](/pt/directory) - o catálogo completo de ferramentas de IA local."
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
    "theme": "Mobile & Edge LLMs",
    "title": "مراجعة RWKV App: تطبيق دردشة بذكاء اصطناعي محلي مع نماذج RWKV",
    "seoTitle": "RWKV App: دردشة ذكاء اصطناعي محلية في مرحلة مبكرة",
    "intro": "RWKV App، المنشور في المتاجر باسم RWKV Chat، تطبيق دردشة مجاني بذكاء اصطناعي محلي وبترخيص Apache-2.0 لأنظمة Android وiOS وWindows وmacOS وLinux، ويشغّل نماذج RWKV اللغوية. تعكس هذه المراجعة صفحة المنتج وملف README وصفحة المتجر والإصدار 4.9.4 الصادر في 18 ديسمبر 2026، وقد راجعناها في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "يشغّل RWKV App نماذج RWKV محليًا على الهواتف والحواسيب. يصفه README بأنه في مرحلة مبكرة، وقد تتعثر هواتف iPhone الأقدم مع النماذج الكبيرة. القيود.",
    "twitterDescription": "يشغّل RWKV App نماذج RWKV محليًا على الهواتف والحواسيب. يصفه README بأنه في مرحلة مبكرة، وقد تتعثر هواتف iPhone الأقدم مع النماذج الكبيرة. القيود.",
    "audience": "من يريد تشغيل نماذج RWKV اللغوية محليًا على هاتف أو حاسوب ويحتاج إلى معرفة ما يقوله المشروع عن النضج وحدود الأجهزة والتنزيلات.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة RWKV App",
    "targetKeywords": [
      "مراجعة rwkv app",
      "rwkv chat ذكاء اصطناعي محلي",
      "rwkv على آيفون",
      "تطبيق rwkv للأندرويد",
      "تشغيل نماذج rwkv محليا",
      "تنزيل rwkv app"
    ],
    "leadAnswerBlock": "**RWKV App (الإصدار 4.9.4، صدر في 18 ديسمبر 2026) تطبيق دردشة مجاني بذكاء اصطناعي محلي وبترخيص Apache-2.0 لأنظمة Android وiOS وWindows وmacOS وLinux، ويشغّل نماذج RWKV على الجهاز بحسب ملف README.** **يصفه README بأنه نسخة تجريبية في مرحلة مبكرة، ويقول إن الأجهزة الأقدم من iPhone 14 قد لا تشغّل النماذج الأكبر بسلاسة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل RWKV App نماذجه على الجهاز؟",
        "answer": "بحسب README وصفحة المنتج، نعم: التطبيق يعطي الأولوية للتشغيل المحلي، وتنزّل نموذجًا من Hugging Face ثم تعمل الدردشة على جهازك. لم تتحقق PromptQuorum من ذلك بالاختبار.",
        "bullets": [
          "يعمل على Android وiOS 16 أو أحدث وWindows (x64 وARM64) وmacOS وLinux.",
          "مجاني وبترخيص Apache-2.0، والشيفرة على GitHub.",
          "بحسب README تُنزَّل النماذج من Hugging Face، وقد تعمل نماذج 1.5B و2.9B بشكل سيئ على الأجهزة الأقدم من iPhone 14.",
          "يصف README التطبيق بأنه نسخة تجريبية في مرحلة مبكرة."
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
        "label": "قبل تثبيت RWKV App",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو RWKV App؟",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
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
            "text": "RWKV App تطبيق دردشة مجاني ومفتوح المصدر يشغّل نماذج RWKV اللغوية محليًا على الهواتف والحواسيب."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق وتنزّل نموذج RWKV وتتحدث معه دون خدمة سحابية، ويذكر README أيضًا تحويل النص إلى كلام وإدخال الصور."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 4.9.4 في 18 ديسمبر 2026، أي خلال ثلاثة أشهر قبل هذه المراجعة، فلا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: Apache-2.0، وتعرضه صفحات المتاجر مجانيًا.",
          "النضج: يصفه README بأنه نسخة تجريبية في مرحلة مبكرة.",
          "الأجهزة: بحسب README قد لا تعمل نماذج 1.5B و2.9B بسلاسة على الأجهزة الأقدم من iPhone 14.",
          "الأساس: README وصفحة المنتج وصفحة المتجر وصفحة الإصدار، قُرئت في 25 ديسمبر 2026 دون اختبار عملي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تثبّت PromptQuorum تطبيق RWKV App ولم تشغّله ولم تقِس أداءه. ما يرد أدناه عن السرعة والجودة والخصوصية هو من أقوال الجهة المطوّرة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت RWKV App",
        "content": "**يصف RWKV App نفسه بأنه تطبيق تجريبي في مرحلة مبكرة، لذا توقّع بعض الخشونة وتأكد من أن جهازك يتحمل حجم النموذج الذي تريده.**",
        "items": [
          "ما لا تبرزه صفحات المتاجر: يصفه [README](https://github.com/RWKV-APP/RWKV_APP) بأنه نسخة تجريبية في مرحلة مبكرة ويحذّر من أن الأجهزة الأقدم من iPhone 14 قد لا تشغّل نماذج 1.5B و2.9B بسلاسة.",
          "قيد معروف: بحسب [README](https://github.com/RWKV-APP/RWKV_APP) تُنزَّل النماذج من Hugging Face قبل أول استخدام، ولا تذكر الصفحة الحجم الإجمالي، ومثبّت Windows x64 وحده نحو 512 ميغابايت.",
          "احذر: لم تقرأ هذه المراجعة أي سياسة خصوصية للتطبيق، وتقول [صفحة المنتج](https://rwkv.halowang.cloud) «Privacy First»، وهذا ادعاء من الجهة المطوّرة لم يُتحقق منه.",
          "البدائل: [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [MLC Chat](/ar/power-local-llm/mlc-chat-review) أو [Locally AI](/ar/power-local-llm/locally-ai-review).",
          "ما تضيفه هذه الصفحة: الإصدارات لكل منصة وتحذير النضج وادعاء الخصوصية غير المؤكد في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق RWKV App ولم تختبره."
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "ما هو RWKV App؟",
        "content": [
          "**RWKV App تطبيق دردشة متعدد المنصات مبني بـ Flutter لتشغيل نماذج RWKV اللغوية محليًا.** تقدّم صفحة المنتج نفسها بوصفها صفحة تنزيل RWKV Chat، والشيفرة على [RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP).",
          "بحسب README وصفحة المنتج تختار نموذجًا وتنزّله ثم تتحدث معه؛ ويذكر README أيضًا تحويل النص إلى كلام وإدخال الصور وواجهة برمجية محلية اختيارية متوافقة مع OpenAI على سطح المكتب. وتذكر صفحة المنتج وحدة Qualcomm Snapdragon NPU وApple MLX للتسريع بالعتاد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**RWKV App متاح للتنزيل مجانًا من Google Play وApp Store وصفحة إصدارات المشروع على GitHub وHugging Face، وروابطها في صفحة المنتج.**"
        ],
        "columns": [
          "النظام",
          "التنزيل"
        ],
        "rows": [
          {
            "النظام": "Android (APK)",
            "التنزيل": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "النظام": "Android (Google Play)",
            "التنزيل": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "النظام": "iPhone وiPad (iOS 16+)",
            "التنزيل": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "النظام": "Windows x64",
            "التنزيل": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "النظام": "Windows ARM64",
            "التنزيل": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "النظام": "macOS",
            "التنزيل": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "النظام": "Linux x64",
            "التنزيل": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "النظام": "الموقع",
            "التنزيل": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "النظام": "الشيفرة المصدرية",
            "التنزيل": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "الإصدار الذي رُوجع: 4.9.4 (البناء 769)، نُشر في 18 ديسمبر 2026 بحسب صفحة إصدارات GitHub وصفحة App Store، وهو أحدث تحديث للمشروع وقت الفحص. اسمه في المتاجر RWKV Chat."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يحتاج RWKV App إلى نظام تشغيل مدعوم وذاكرة ومساحة تخزين حرة تكفي النموذج المنزَّل، ولا تذكر المصادر حدودًا دنيا.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "iPhone وiPad",
            "ما تقوله المصادر": "iOS 16.0 أو أحدث بحسب App Store"
          },
          {
            "البند": "هواتف iPhone الأقدم",
            "ما تقوله المصادر": "قبل iPhone 14 قد تعمل 1.5B و2.9B بشكل سيئ"
          },
          {
            "البند": "Android وWindows وMac وLinux",
            "ما تقوله المصادر": "إصدارات في صفحة الإصدارات؛ دون تفاصيل"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "تُنزَّل من Hugging Face؛ الحجم الإجمالي غير مذكور"
          },
          {
            "البند": "التسريع",
            "ما تقوله المصادر": "Snapdragon NPU وApple MLX بحسب صفحة المنتج"
          },
          {
            "البند": "الذاكرة والقرص",
            "ما تقوله المصادر": "غير مذكورة في المصادر المقروءة"
          }
        ],
        "note": "لا تقول المصادر المقروءة أي النماذج تعمل على أي هاتف، فيما عدا تحذير iPhone 14."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي أكدتها المصادر",
        "content": [
          "**كل بند أدناه مصدره README أو صفحة المنتج أو ملاحظات الإصدار، ولم يُختبر أيٌّ منها.**"
        ],
        "items": [
          "**دردشة محلية.** يصف README تطبيق دردشة يعطي الأولوية للتشغيل المحلي ويشغّل نماذج RWKV المنزَّلة على الجهاز.",
          "**تنزيل النماذج.** بحسب README تُجلب النماذج من Hugging Face داخل التطبيق.",
          "**تحويل النص إلى كلام والرؤية.** يذكر README تحويل النص إلى كلام وإدخال الصور، وتذكر صفحة المنتج الترجمة عبر OCR.",
          "**واجهة محلية على سطح المكتب.** يذكر README واجهة برمجية محلية اختيارية متوافقة مع OpenAI على سطح المكتب.",
          "**الإصدار 4.9.4.** تقول الملاحظات إن بعض النماذج تقرأ الرسائل الطويلة أسرع على أجهزة Apple المدعومة، وتذكر فك الترميز التخميني قيد التطوير على أجهزة Apple، وتقول إن بعض النماذج تستجيب أسرع على Windows وLinux وAndroid."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [صفحة المنتج](https://rwkv.halowang.cloud) إن التطبيق «Offline Ready» و«Privacy First»، ويصفه README بأنه يعطي الأولوية للمحلي.** وبعد تنزيل النموذج يقول README إن الدردشة تعمل على جهازك.",
          "تأتي تنزيلات النماذج من Hugging Face عبر الشبكة، وترى المتاجر وصفحة الإصدارات تنزيلاتك. لم تقرأ هذه المراجعة أي سياسة خصوصية للتطبيق، فلا تستطيع القول ما البيانات التي يجمعها أو يرسلها. الواجهة المحلية الاختيارية على سطح المكتب ميزة مذكورة في README، ولا يُذكر إن كانت متاحة خارج حاسوبك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال الجهة المطوّرة وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للتطبيق ولم تقرأ سياسة خصوصية."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المهتمون بـ RWKV** الذين يريدون تطبيق المشروع نفسه على الهاتف أو الحاسوب ويقبلون إصدارًا مبكرًا.",
          "**مستخدمو الهواتف الحديثة** (iPhone حديث أو Android قوي) ممن يريدون تجربة نموذج محلي دون حساب سحابي.",
          "**من يريد واجهة محلية على سطح المكتب** ويستطيع اختبارها بنفسه."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**السرعة وجودة الإجابات.** لا تقدم المصادر اختبار أداء، ولم تجرِ PromptQuorum أي اختبار.",
          "**الخصوصية.** لم تُقرأ أي سياسة خصوصية ولم تُفحص حركة الشبكة.",
          "**متطلبات العتاد.** لا تقدم المصادر جدولًا للذاكرة أو القرص أو الهواتف غير تحذير iPhone 14.",
          "**الاستقرار.** يصفه README بأنه في مرحلة مبكرة، ولم تُراجع بيانات الأعطال أو الأخطاء.",
          "**أحجام النماذج.** تذكر الصفحة نماذج 1.5B و2.9B دون أحجام التنزيل."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "التطبيق": "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
            "المنصات": "iPhone, Android",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الأبرز": "عميل دردشة للجوال لنماذج GGUF من Hugging Face"
          },
          {
            "التطبيق": "[MLC Chat](/ar/power-local-llm/mlc-chat-review)",
            "المنصات": "iPhone, Android",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الأبرز": "تطبيق جوال يشغّل نماذج مُجمَّعة بمحرك MLC"
          },
          {
            "التطبيق": "[Locally AI](/ar/power-local-llm/locally-ai-review)",
            "المنصات": "iPhone وiPad وMac",
            "السعر / الرخصة": "مجاني / مغلق المصدر",
            "الفرق الأبرز": "يشغّل نماذج مفتوحة على أجهزة Apple عبر MLX"
          }
        ],
        "note": "راجع المنصات والتراخيص الحالية في صفحة كل تطبيق؛ لم يُختبر أي منها مقابل RWKV App."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل RWKV App هو نفسه RWKV Chat؟",
            "a": "تستخدم صفحات المتاجر اسم RWKV Chat، بينما يسمى مشروع GitHub باسم RWKV App. وتقدّم صفحة المنتج نفسها بوصفها صفحة تنزيل RWKV Chat."
          },
          {
            "q": "هل يعمل على iPhone قديم؟",
            "a": "يحذّر README من أن الأجهزة الأقدم من iPhone 14 قد لا تشغّل نماذج 1.5B و2.9B بسلاسة. ويذكر App Store نظام iOS 16.0 حدًّا أدنى. لم تختبر PromptQuorum أي جهاز."
          },
          {
            "q": "من أين تأتي النماذج؟",
            "a": "بحسب README تُنزَّل النماذج من Hugging Face. ولا تذكر المصادر المقروءة الحجم الإجمالي للتنزيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "RWKV App وسيلة مجانية ومفتوحة المصدر لتشغيل نماذج RWKV على الهواتف والحواسيب، مع إصدارات لخمس منصات وإصدار حديث. في المقابل يصفه README بأنه نسخة تجريبية في مرحلة مبكرة، وقد تتعثر النماذج الكبيرة على هواتف iPhone الأقدم، ولم تُقرأ أي سياسة خصوصية، ولم يُختبر هنا أي ادعاء عن السرعة أو الجودة. يناسب المهتمين بـ RWKV ممن يقبلون تطبيقًا مبكرًا؛ ومن يريد عميل جوال ناضجًا وواسع الانتشار فليقارن البدائل أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة المنتج](https://rwkv.halowang.cloud) - روابط التنزيل والميزات المعلنة، رُوجعت في 25 ديسمبر 2026.",
          "[README والمستودع](https://github.com/RWKV-APP/RWKV_APP) - المنصات والترخيص وتنزيل النماذج وملاحظة المرحلة المبكرة، رُوجعت في 25 ديسمبر 2026.",
          "[الإصدار 4.9.4](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - التاريخ والملاحظات وقائمة الملفات، رُوجع في 25 ديسمبر 2026.",
          "[صفحة App Store](https://apps.apple.com/app/id6740192639) - الاسم في المتجر وأدنى إصدار iOS وتاريخ النشر، رُوجعت في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) - عميل جوال لنماذج GGUF المحلية.",
          "[مراجعة MLC Chat](/ar/power-local-llm/mlc-chat-review) - تطبيق يشغّل نماذج مُجمَّعة على الهواتف.",
          "[مراجعة Locally AI](/ar/power-local-llm/locally-ai-review) - نماذج مفتوحة على iPhone وiPad وMac.",
          "[مراجعة Layla](/ar/power-local-llm/layla-review) - تطبيق مساعد ذكاء اصطناعي محلي للهواتف.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) - الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Mobile & Edge LLMs",
    "title": "RWKV App 点评：运行 RWKV 模型的本地 AI 聊天应用",
    "seoTitle": "RWKV App：处于早期阶段的本地 AI 聊天应用",
    "intro": "RWKV App 在应用商店中名为 RWKV Chat，是一款面向 Android、iOS、Windows、macOS 和 Linux 的免费本地 AI 聊天应用，采用 Apache-2.0 许可，运行 RWKV 语言模型。本点评依据其产品页、README、商店页面以及 2026 年 12 月 18 日发布的 4.9.4 版本，核查日期为 2026 年 12 月 25 日。PromptQuorum 没有安装或测试过它。",
    "metaDescription": "RWKV App 可在手机和电脑上本地运行 RWKV 模型。README 称其处于早期阶段，较旧的 iPhone 可能跑不动大模型。了解限制与替代方案。",
    "twitterDescription": "RWKV App 可在手机和电脑上本地运行 RWKV 模型。README 称其处于早期阶段，较旧的 iPhone 可能跑不动大模型。了解限制与替代方案。",
    "audience": "想在手机或电脑上本地运行 RWKV 语言模型，并想了解项目对成熟度、设备限制和下载的说法的读者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RWKV App 点评",
    "targetKeywords": [
      "rwkv app 点评",
      "rwkv chat 本地 ai",
      "iphone 运行 rwkv",
      "rwkv 安卓应用",
      "本地运行 rwkv 模型",
      "rwkv app 下载"
    ],
    "leadAnswerBlock": "**RWKV App（版本 4.9.4，2026 年 12 月 18 日发布）是面向 Android、iOS、Windows、macOS 和 Linux 的免费本地 AI 聊天应用，采用 Apache-2.0 许可；据其 README，它在设备上运行 RWKV 模型。** **README 称它是处于早期阶段的实验版本，并提醒早于 iPhone 14 的设备可能无法流畅运行较大的模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "RWKV App 会在设备上运行模型吗？",
        "answer": "据其 README 和产品页，会：它以本地优先，你从 Hugging Face 下载模型后，聊天就在你的设备上运行。PromptQuorum 没有通过测试验证这一点。",
        "bullets": [
          "可在 Android、iOS 16 及以上、Windows（x64 和 ARM64）、macOS 和 Linux 上运行。",
          "免费，采用 Apache-2.0 许可，代码在 GitHub 上。",
          "据 README，模型从 Hugging Face 下载；1.5B 和 2.9B 模型在早于 iPhone 14 的设备上可能运行不佳。",
          "README 将该应用描述为处于早期阶段的实验版本。"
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
        "label": "安装 RWKV App 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "RWKV App 是什么？",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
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
        "label": "我们未能核实的内容",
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
            "text": "RWKV App 是一款免费的开源聊天应用，可在手机和电脑上本地运行 RWKV 语言模型。"
          },
          {
            "type": "plain-terms",
            "text": "安装应用、下载一个 RWKV 模型，就能不借助云服务聊天；README 还提到语音合成和图像输入。"
          }
        ],
        "items": [
          "维护情况：4.9.4 版本于 2026 年 12 月 18 日发布，在本点评之前三个月内，因此不适用停更警告。",
          "许可：Apache-2.0；商店页面显示为免费。",
          "成熟度：README 称其为处于早期阶段的实验版本。",
          "设备：据 README，早于 iPhone 14 的设备可能无法流畅运行 1.5B 和 2.9B 模型。",
          "依据：README、产品页、商店页面和发布页，阅读于 2026 年 12 月 25 日，未做实际测试。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、运行或测量过 RWKV App。下文关于速度、质量和隐私的说法均来自开发方。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 RWKV App 之前",
        "content": "**RWKV App 自称是处于早期阶段的实验性应用，请预期会有粗糙之处，并确认你的设备能承受想用的模型大小。**",
        "items": [
          "商店页面没有突出的信息：[README](https://github.com/RWKV-APP/RWKV_APP) 称其为处于早期阶段的实验版本，并提醒早于 iPhone 14 的设备可能无法流畅运行 1.5B 和 2.9B 模型。",
          "已知限制：据 [README](https://github.com/RWKV-APP/RWKV_APP)，模型在首次使用前需从 Hugging Face 下载；页面未给出总大小，仅 Windows x64 安装包就约 512 MB。",
          "注意：本点评没有读到该应用的隐私政策；[产品页](https://rwkv.halowang.cloud)写的是“Privacy First”，这是开发方的说法，未经核实。",
          "替代方案：[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)、[MLC Chat](/zh/power-local-llm/mlc-chat-review) 或 [Locally AI](/zh/power-local-llm/locally-ai-review)。",
          "本页补充的内容：各平台的版本、成熟度警告和未经核实的隐私说法，集中在一处。"
        ],
        "note": "阅读于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 RWKV App。"
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "RWKV App 是什么？",
        "content": [
          "**RWKV App 是一款用 Flutter 开发的跨平台聊天应用，用于在本地运行 RWKV 语言模型。** 产品页以 RWKV Chat 下载页的形式出现，代码位于 [RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP)。",
          "据 README 和产品页，你选择并下载模型后即可聊天；README 还列出语音合成、图像输入，以及桌面端可选的兼容 OpenAI 的本地 API。产品页提到 Qualcomm Snapdragon NPU 和 Apple MLX 硬件加速。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**RWKV App 可从 Google Play、App Store、项目的 GitHub 发布页和 Hugging Face 免费下载，产品页提供了这些链接。**"
        ],
        "columns": [
          "系统",
          "下载"
        ],
        "rows": [
          {
            "系统": "Android（APK）",
            "下载": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "系统": "Android（Google Play）",
            "下载": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "系统": "iPhone 和 iPad（iOS 16+）",
            "下载": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "系统": "Windows x64",
            "下载": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "系统": "Windows ARM64",
            "下载": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "系统": "macOS",
            "下载": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "系统": "Linux x64",
            "下载": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "系统": "官网",
            "下载": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "系统": "源代码",
            "下载": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "所核查的版本：4.9.4（构建 769），据 GitHub 发布页和 App Store 页面于 2026 年 12 月 18 日发布，是核查时的最新上游更新。商店中的名称为 RWKV Chat。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "配置要求",
        "content": [
          "**RWKV App 需要受支持的操作系统，以及足够容纳所下载模型的空闲内存和存储空间；来源未给出最低要求。**"
        ],
        "columns": [
          "项目",
          "来源的说法"
        ],
        "rows": [
          {
            "项目": "iPhone 和 iPad",
            "来源的说法": "iOS 16.0 及以上（App Store）"
          },
          {
            "项目": "较旧的 iPhone",
            "来源的说法": "iPhone 14 之前跑 1.5B 和 2.9B 可能不佳"
          },
          {
            "项目": "Android、Windows、Mac、Linux",
            "来源的说法": "发布页有安装包；未写版本"
          },
          {
            "项目": "模型",
            "来源的说法": "从 Hugging Face 下载；总大小未写"
          },
          {
            "项目": "加速",
            "来源的说法": "Snapdragon NPU 和 Apple MLX（产品页）"
          },
          {
            "项目": "内存和磁盘",
            "来源的说法": "所读来源未写"
          }
        ],
        "note": "所读来源除 iPhone 14 的提醒外，没有说明哪些模型能在哪些手机上运行。"
      },
      "features": {
        "id": "key-features",
        "title": "来源已证实的功能",
        "content": [
          "**以下每一项都来自 README、产品页或发布说明，均未经测试。**"
        ],
        "items": [
          "**本地聊天。** README 描述了一款本地优先的聊天应用，在设备上运行已下载的 RWKV 模型。",
          "**模型下载。** 据 README，模型在应用内从 Hugging Face 获取。",
          "**语音合成与视觉。** README 列出 TTS 和图像输入；产品页提到 OCR 翻译。",
          "**桌面端本地 API。** README 提到桌面端可选的兼容 OpenAI 的本地 API。",
          "**4.9.4 版本。** 说明称，在受支持的 Apple 设备上，部分模型读取长消息更快；Apple 设备上的推测解码尚在开发；在 Windows、Linux 和 Android 上部分模型响应更快。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[产品页](https://rwkv.halowang.cloud)称该应用“Offline Ready”和“Privacy First”，README 称其本地优先。** 模型下载完成后，据 README，聊天在你的设备上运行。",
          "模型下载通过网络来自 Hugging Face，商店和发布页能看到你的下载。本点评没有读到该应用的隐私政策，因此无法说明它收集或发送哪些数据。桌面端可选的本地 API 是 README 中的功能，是否能从你的电脑之外访问并未说明。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是开发方的说法，不是审计结果。PromptQuorum 没有检查应用的网络流量，也没有读到隐私政策。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**RWKV 爱好者**：想在手机或电脑上使用项目自己的应用，并能接受早期版本。",
          "**使用新款手机的用户**（较新的 iPhone 或性能强的 Android），想不用云账号就试用本地模型。",
          "**想要桌面端本地 API 的人**，并能自行测试。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**速度和回答质量。** 来源没有基准测试，PromptQuorum 也没有做。",
          "**隐私。** 没有读到隐私政策，也没有检查网络流量。",
          "**硬件要求。** 除 iPhone 14 的提醒外，来源没有内存、磁盘或手机型号表。",
          "**稳定性。** README 称其处于早期阶段；没有查看崩溃或缺陷数据。",
          "**模型大小。** 页面提到 1.5B 和 2.9B 模型，但没有下载大小。"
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
            "应用": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
            "平台": "iPhone, Android",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向手机的聊天客户端，使用从 Hugging Face 下载的 GGUF 模型"
          },
          {
            "应用": "[MLC Chat](/zh/power-local-llm/mlc-chat-review)",
            "平台": "iPhone, Android",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "通过 MLC 引擎运行已编译模型的手机应用"
          },
          {
            "应用": "[Locally AI](/zh/power-local-llm/locally-ai-review)",
            "平台": "iPhone、iPad、Mac",
            "价格 / 许可证": "免费 / 闭源",
            "主要区别": "通过 MLX 在 Apple 设备上运行开放模型"
          }
        ],
        "note": "请在各应用自己的页面核对当前平台和许可；它们均未与 RWKV App 对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "RWKV App 和 RWKV Chat 是同一个应用吗？",
            "a": "商店页面使用 RWKV Chat 这个名称，GitHub 项目叫 RWKV App。产品页以 RWKV Chat 下载页的形式出现。"
          },
          {
            "q": "旧款 iPhone 能运行吗？",
            "a": "README 提醒，早于 iPhone 14 的设备可能无法流畅运行 1.5B 和 2.9B 模型。App Store 标明最低系统为 iOS 16.0。PromptQuorum 没有测试任何设备。"
          },
          {
            "q": "模型从哪里来？",
            "a": "据 README，模型从 Hugging Face 下载。所读来源没有给出下载总大小。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "RWKV App 是一种免费、开源的方式，可在手机和电脑上运行 RWKV 模型，提供五个平台的版本，且近期有发布。但 README 称其为处于早期阶段的实验版本，较大的模型在旧款 iPhone 上可能吃力，没有读到隐私政策，其速度和质量方面的说法在此均未经测试。它适合能接受早期应用的 RWKV 爱好者；想要成熟、用户广泛的手机客户端的人，应先对比替代方案。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[产品页](https://rwkv.halowang.cloud) - 下载链接与功能说法，核查于 2026 年 12 月 25 日。",
          "[README 与代码仓库](https://github.com/RWKV-APP/RWKV_APP) - 平台、许可、模型下载及早期阶段说明，核查于 2026 年 12 月 25 日。",
          "[4.9.4 发布页](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - 发布日期、说明和文件列表，核查于 2026 年 12 月 25 日。",
          "[App Store 页面](https://apps.apple.com/app/id6740192639) - 商店名称、最低 iOS 版本和发布日期，核查于 2026 年 12 月 25 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PocketPal AI 点评](/zh/power-local-llm/pocketpal-ai-review) - 面向本地 GGUF 模型的手机客户端。",
          "[MLC Chat 点评](/zh/power-local-llm/mlc-chat-review) - 在手机上运行已编译模型的应用。",
          "[Locally AI 点评](/zh/power-local-llm/locally-ai-review) - 在 iPhone、iPad 和 Mac 上运行开放模型。",
          "[Layla 点评](/zh/power-local-llm/layla-review) - 面向手机的本地 AI 助手应用。",
          "[本地 AI 软件目录](/zh/directory) - 本地 AI 工具的完整目录。"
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
    "theme": "Mobile & Edge LLMs",
    "title": "RWKV App 리뷰: RWKV 모델을 돌리는 로컬 AI 채팅 앱",
    "seoTitle": "RWKV App: 초기 단계의 로컬 AI 채팅 앱",
    "intro": "RWKV App은 스토어에서 RWKV Chat이라는 이름으로 공개된, Android, iOS, Windows, macOS, Linux용 무료 로컬 AI 채팅 앱입니다. 라이선스는 Apache-2.0이며 RWKV 언어 모델을 실행합니다. 이 리뷰는 공식 페이지, README, 스토어 등록 정보, 2026년 12월 18일 공개된 4.9.4 버전을 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "RWKV App은 휴대폰과 PC에서 RWKV 모델을 로컬로 실행합니다. README는 초기 단계라고 밝히며, 오래된 iPhone은 큰 모델이 버거울 수 있습니다. 제한과 대안을 정리했습니다.",
    "twitterDescription": "RWKV App은 휴대폰과 PC에서 RWKV 모델을 로컬로 실행합니다. README는 초기 단계라고 밝히며, 오래된 iPhone은 큰 모델이 버거울 수 있습니다. 제한과 대안을 정리했습니다.",
    "audience": "RWKV 언어 모델을 휴대폰이나 PC에서 로컬로 실행하고 싶고, 성숙도와 기기 제한, 다운로드에 대해 프로젝트가 무엇을 말하는지 알고 싶은 사람.",
    "readTime": "7분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "RWKV App 리뷰",
    "targetKeywords": [
      "rwkv app 리뷰",
      "rwkv chat 로컬 ai",
      "iphone rwkv",
      "rwkv 안드로이드 앱",
      "rwkv 모델 로컬 실행",
      "rwkv app 다운로드"
    ],
    "leadAnswerBlock": "**RWKV App(버전 4.9.4, 2026년 12월 18일 공개)은 Android, iOS, Windows, macOS, Linux용 무료 로컬 AI 채팅 앱이며 라이선스는 Apache-2.0입니다. README에 따르면 RWKV 모델을 기기에서 실행합니다.** **README는 이를 초기 단계의 실험적 버전이라고 하며, iPhone 14보다 오래된 기기에서는 더 큰 모델이 매끄럽게 돌지 않을 수 있다고 경고합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "RWKV App은 모델을 기기에서 실행합니까?",
        "answer": "README와 공식 페이지에 따르면 그렇습니다. 로컬을 우선하며, Hugging Face에서 모델을 내려받으면 이후 채팅은 기기에서 실행됩니다. PromptQuorum은 테스트로 확인하지 않았습니다.",
        "bullets": [
          "Android, iOS 16 이상, Windows(x64와 ARM64), macOS, Linux에서 실행됩니다.",
          "무료이며 Apache-2.0 라이선스이고 코드는 GitHub에 있습니다.",
          "README에 따르면 모델은 Hugging Face에서 내려받으며, 1.5B와 2.9B 모델은 iPhone 14보다 오래된 기기에서 잘 돌지 않을 수 있습니다.",
          "README는 이 앱을 초기 단계의 실험적 버전으로 설명합니다."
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
        "label": "RWKV App 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "RWKV App란?",
        "anchor": "what-is-rwkv-app"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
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
            "text": "RWKV App은 RWKV 언어 모델을 휴대폰과 PC에서 로컬로 실행하는 무료 오픈소스 채팅 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 RWKV 모델을 내려받으면 클라우드 서비스 없이 대화할 수 있으며, README에는 음성 합성과 이미지 입력도 언급되어 있습니다."
          }
        ],
        "items": [
          "유지 관리: 4.9.4 버전이 2026년 12월 18일에 공개되어 이 리뷰 기준 3개월 이내이므로 방치 프로젝트 경고는 적용되지 않습니다.",
          "라이선스: Apache-2.0이며 스토어 등록 정보에는 무료로 표시됩니다.",
          "성숙도: README는 초기 단계의 실험적 버전이라고 합니다.",
          "기기: README에 따르면 iPhone 14보다 오래된 기기에서는 1.5B와 2.9B 모델이 매끄럽게 돌지 않을 수 있습니다.",
          "근거: README, 공식 페이지, 스토어 등록 정보, 릴리스 페이지를 2026년 12월 25일에 읽었으며 직접 테스트는 하지 않았습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 RWKV App을 설치, 실행, 측정하지 않았습니다. 아래의 속도, 품질, 개인정보 관련 서술은 개발 측의 설명입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "RWKV App 설치하기 전에",
        "content": "**RWKV App은 스스로를 초기 단계의 실험적 앱이라고 하므로 거친 부분이 있을 수 있음을 감안하고, 원하는 모델 크기를 기기가 감당하는지 확인하세요.**",
        "items": [
          "스토어 페이지가 앞세우지 않는 점: [README](https://github.com/RWKV-APP/RWKV_APP)는 초기 단계의 실험적 버전이라고 하며 iPhone 14보다 오래된 기기에서는 1.5B와 2.9B 모델이 매끄럽게 돌지 않을 수 있다고 경고합니다.",
          "알려진 제한: [README](https://github.com/RWKV-APP/RWKV_APP)에 따르면 모델은 처음 쓰기 전에 Hugging Face에서 내려받습니다. 전체 크기는 나와 있지 않으며 Windows x64 설치 파일만 약 512 MB입니다.",
          "주의: 이 리뷰는 앱의 개인정보 처리방침을 읽지 않았습니다. [공식 페이지](https://rwkv.halowang.cloud)는 \"Privacy First\"라고 하는데, 이는 개발 측의 주장이며 확인하지 않았습니다.",
          "대안: [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [MLC Chat](/ko/power-local-llm/mlc-chat-review), [Locally AI](/ko/power-local-llm/locally-ai-review).",
          "이 페이지가 더하는 것: 플랫폼별 빌드, 성숙도 경고, 확인되지 않은 개인정보 주장을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 읽음. PromptQuorum은 RWKV App을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-rwkv-app",
        "title": "RWKV App란?",
        "content": [
          "**RWKV App은 Flutter로 만든 크로스 플랫폼 채팅 앱으로, RWKV 언어 모델을 로컬에서 실행합니다.** 공식 페이지는 RWKV Chat 다운로드 페이지로 소개되며, 코드는 [RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP)에 있습니다.",
          "README와 공식 페이지에 따르면 모델을 고르고 내려받은 뒤 대화합니다. README에는 음성 합성, 이미지 입력, 데스크톱의 선택적 OpenAI 호환 로컬 API도 나옵니다. 공식 페이지는 하드웨어 가속으로 Qualcomm Snapdragon NPU와 Apple MLX를 언급합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**RWKV App은 Google Play, App Store, 프로젝트의 GitHub 릴리스 페이지, Hugging Face에서 무료로 내려받을 수 있으며 공식 페이지에 링크가 있습니다.**"
        ],
        "columns": [
          "시스템",
          "다운로드"
        ],
        "rows": [
          {
            "시스템": "Android (APK)",
            "다운로드": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (APK, 287 MB)"
          },
          {
            "시스템": "Android (Google Play)",
            "다운로드": "[Google Play](https://play.google.com/store/apps/details?id=com.rwkvzone.chat)"
          },
          {
            "시스템": "iPhone, iPad (iOS 16 이상)",
            "다운로드": "[App Store](https://apps.apple.com/app/id6740192639)"
          },
          {
            "시스템": "Windows x64",
            "다운로드": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 512 MB)"
          },
          {
            "시스템": "Windows ARM64",
            "다운로드": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (setup, 69 MB)"
          },
          {
            "시스템": "macOS",
            "다운로드": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (DMG, 64 MB)"
          },
          {
            "시스템": "Linux x64",
            "다운로드": "[GitHub release](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) (AppImage, 57 MB)"
          },
          {
            "시스템": "웹사이트",
            "다운로드": "[rwkv.halowang.cloud](https://rwkv.halowang.cloud)"
          },
          {
            "시스템": "소스 코드",
            "다운로드": "[github.com/RWKV-APP/RWKV_APP](https://github.com/RWKV-APP/RWKV_APP) (Apache-2.0)"
          }
        ],
        "note": "확인한 버전: 4.9.4(빌드 769). GitHub 릴리스 페이지와 App Store 등록 정보에 따르면 2026년 12월 18일에 공개되었으며, 확인 시점의 최신 업스트림 업데이트입니다. 스토어 이름은 RWKV Chat입니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "필요한 사양",
        "content": [
          "**RWKV App에는 지원되는 운영체제와, 내려받는 모델을 담을 충분한 여유 메모리와 저장 공간이 필요하지만 출처에는 최소 사양이 없습니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "iPhone, iPad",
            "출처의 설명": "iOS 16.0 이상 (App Store 정보)"
          },
          {
            "항목": "오래된 iPhone",
            "출처의 설명": "iPhone 14 이전은 1.5B, 2.9B가 버거울 수 있음"
          },
          {
            "항목": "Android, Windows, Mac, Linux",
            "출처의 설명": "릴리스 페이지에 빌드 있음, 버전 미기재"
          },
          {
            "항목": "모델",
            "출처의 설명": "Hugging Face에서 내려받음, 전체 크기 미기재"
          },
          {
            "항목": "가속",
            "출처의 설명": "Snapdragon NPU, Apple MLX (공식 페이지)"
          },
          {
            "항목": "RAM, 디스크",
            "출처의 설명": "읽은 출처에는 없음"
          }
        ],
        "note": "읽은 출처에는 iPhone 14 경고 외에 어떤 휴대폰에서 어떤 모델이 도는지 나와 있지 않습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**아래 항목은 모두 README, 공식 페이지, 릴리스 노트에 근거하며 어느 것도 테스트하지 않았습니다.**"
        ],
        "items": [
          "**로컬 채팅.** README는 내려받은 RWKV 모델을 기기에서 실행하는 로컬 우선 채팅 앱이라고 설명합니다.",
          "**모델 다운로드.** README에 따르면 모델은 앱 안에서 Hugging Face로부터 받습니다.",
          "**음성 합성과 비전.** README는 TTS와 이미지 입력을 나열하고, 공식 페이지는 OCR 번역을 언급합니다.",
          "**데스크톱 로컬 API.** README는 데스크톱의 선택적 OpenAI 호환 로컬 API를 언급합니다.",
          "**릴리스 4.9.4.** 노트에 따르면 지원되는 Apple 기기에서 일부 모델이 긴 메시지를 더 빨리 읽고, Apple 기기에서는 추측 디코딩을 개발 중이며, Windows, Linux, Android에서는 일부 모델의 응답이 더 빨라졌다고 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보 보호",
        "content": [
          "**[공식 페이지](https://rwkv.halowang.cloud)는 이 앱을 \"Offline Ready\", \"Privacy First\"라고 하고, README는 로컬 우선이라고 설명합니다.** 모델을 내려받은 뒤에는 README에 따르면 채팅이 기기에서 실행됩니다.",
          "모델 다운로드는 네트워크를 통해 Hugging Face에서 이루어지며, 스토어와 릴리스 페이지는 다운로드를 알 수 있습니다. 이 리뷰는 앱의 개인정보 처리방침을 읽지 않았으므로 앱이 어떤 데이터를 수집하거나 보내는지 말할 수 없습니다. 데스크톱의 선택적 로컬 API는 README에 나온 기능이며, 컴퓨터 밖에서 접근할 수 있는지는 나와 있지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이것은 개발 측의 설명이며 감사 결과가 아닙니다. PromptQuorum은 앱의 네트워크 트래픽을 조사하지 않았고 개인정보 처리방침도 읽지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**RWKV에 관심 있는 사람**으로, 프로젝트의 공식 앱을 휴대폰이나 PC에서 쓰고 싶고 초기 버전을 받아들일 수 있는 사람.",
          "**최신 휴대폰 사용자**(최근 iPhone이나 성능 좋은 Android)로 클라우드 계정 없이 로컬 모델을 써보고 싶은 사람.",
          "**데스크톱 로컬 API가 필요한 사람**으로 직접 검증할 수 있는 사람."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**속도와 답변 품질.** 출처에 벤치마크가 없고 PromptQuorum도 하지 않았습니다.",
          "**개인정보.** 개인정보 처리방침을 읽지 않았고 네트워크 트래픽도 조사하지 않았습니다.",
          "**하드웨어 요구 사항.** iPhone 14 경고 외에 RAM, 디스크, 휴대폰 기종 표가 출처에 없습니다.",
          "**안정성.** README는 초기 단계라고 하며, 충돌이나 버그 데이터는 검토하지 않았습니다.",
          "**모델 크기.** 페이지는 1.5B와 2.9B 모델을 언급하지만 다운로드 크기는 없습니다."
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
            "앱": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
            "플랫폼": "iPhone, Android",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "Hugging Face의 GGUF 모델을 쓰는 모바일 채팅 클라이언트"
          },
          {
            "앱": "[MLC Chat](/ko/power-local-llm/mlc-chat-review)",
            "플랫폼": "iPhone, Android",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "MLC 엔진으로 컴파일된 모델을 실행하는 모바일 앱"
          },
          {
            "앱": "[Locally AI](/ko/power-local-llm/locally-ai-review)",
            "플랫폼": "iPhone, iPad, Mac",
            "가격 / 라이선스": "무료 / 비공개 소스",
            "핵심 차이": "MLX로 Apple 기기에서 공개 모델을 실행"
          }
        ],
        "note": "현재 지원 플랫폼과 라이선스는 각 앱의 공식 페이지에서 확인하세요. RWKV App과 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "RWKV App과 RWKV Chat은 같은 앱입니까?",
            "a": "스토어 등록 이름은 RWKV Chat이고 GitHub 프로젝트 이름은 RWKV App입니다. 공식 페이지는 RWKV Chat 다운로드 페이지로 소개됩니다."
          },
          {
            "q": "오래된 iPhone에서 실행됩니까?",
            "a": "README는 iPhone 14보다 오래된 기기에서는 1.5B와 2.9B 모델이 매끄럽게 돌지 않을 수 있다고 경고합니다. App Store의 최소 시스템은 iOS 16.0입니다. PromptQuorum은 어떤 기기도 테스트하지 않았습니다."
          },
          {
            "q": "모델은 어디서 받습니까?",
            "a": "README에 따르면 모델은 Hugging Face에서 내려받습니다. 읽은 출처에는 다운로드 전체 크기가 나와 있지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "RWKV App은 RWKV 모델을 휴대폰과 PC에서 실행하는 무료 오픈소스 방법으로, 다섯 플랫폼 빌드와 최근 릴리스가 있습니다. 반면 README는 초기 단계의 실험적 버전이라고 하고, 큰 모델은 오래된 iPhone에서 버거울 수 있으며, 개인정보 처리방침은 읽지 않았고, 속도와 품질에 관한 주장은 여기서 테스트하지 않았습니다. 초기 단계 앱을 받아들일 수 있는 RWKV 애호가에게 맞고, 성숙하고 널리 쓰이는 모바일 클라이언트를 원한다면 먼저 대안을 비교해 보세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 페이지](https://rwkv.halowang.cloud) - 다운로드 링크와 기능 설명, 2026년 12월 25일 확인.",
          "[README와 저장소](https://github.com/RWKV-APP/RWKV_APP) - 플랫폼, 라이선스, 모델 다운로드, 초기 단계 안내, 2026년 12월 25일 확인.",
          "[릴리스 4.9.4](https://github.com/RWKV-APP/RWKV_APP/releases/tag/4.9.4%2B769) - 공개일, 노트, 파일 목록, 2026년 12월 25일 확인.",
          "[App Store 등록 정보](https://apps.apple.com/app/id6740192639) - 스토어 이름, 최소 iOS 버전, 공개일, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) - 로컬 GGUF 모델용 모바일 클라이언트.",
          "[MLC Chat 리뷰](/ko/power-local-llm/mlc-chat-review) - 컴파일된 모델을 휴대폰에서 실행하는 앱.",
          "[Locally AI 리뷰](/ko/power-local-llm/locally-ai-review) - iPhone, iPad, Mac에서 공개 모델 실행.",
          "[Layla 리뷰](/ko/power-local-llm/layla-review) - 휴대폰용 로컬 AI 어시스턴트 앱.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) - 로컬 AI 도구의 전체 카탈로그."
        ]
      }
    }
  },
}
