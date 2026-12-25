// TongueType Review: Mac dictation and file transcription app with an on-device speech model (A Beautiful Site, LLC)
// Slug: tonguetype-review
// Facts read 2026-12-25: tonguetype.app (home, /changelog, /docs, /docs/getting-started, /docs/pro, /docs/file-transcription, /docs/permissions, /privacy, /terms). Not hands-on tested. No pictures (owner rule 2026-12-25).
// Prices are vendor-billed USD (one-time Pro $19.99): de/fr/es/ja/pt/ko carry the canonical fallback note in the model table.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://tonguetype.app/",
    "nugget": {
      "angle": "free plan allows 5 minutes of dictation a week",
      "fact": "The Free vs Pro docs page says the free plan has a 5-minute weekly dictation budget that resets every Monday and caps file transcription at the first 10 seconds of each file, while Pro is a $19.99 one-time purchase.",
      "sourceUrl": "https://tonguetype.app/docs/pro",
      "readDate": "2026-12-25"
    },
    "title": "TongueType Review: Free Plan Allows 5 Minutes of Dictation a Week",
    "seoTitle": "TongueType: Free Plan Allows 5 Minutes of Dictation a Week",
    "intro": "[TongueType](https://tonguetype.app/) is a Mac menu-bar app for dictation and file transcription that, according to its maker, A Beautiful Site, LLC, runs its speech model on the Mac. Per the website, the free plan allows 5 minutes of live dictation a week and transcribes only the first 10 seconds of each file, while Pro is a $19.99 one-time purchase. It needs an Apple silicon Mac with macOS 14 or later. This review rests on the website, its docs, the changelog, the privacy policy and the terms; PromptQuorum has not installed or tested TongueType.",
    "metaDescription": "TongueType is a Mac dictation app that runs its speech model on-device. Per its site, Free allows 5 minutes of dictation a week and Pro costs $19.99 once.",
    "twitterDescription": "TongueType review: Mac dictation and file transcription with an on-device speech model. Its site says Free allows 5 minutes a week. Sources read, not tested.",
    "audience": "Mac users who want to know what TongueType needs, what its free plan allows and what its maker documents about privacy before they install it.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "tonguetype review",
      "tonguetype mac dictation",
      "offline dictation mac",
      "on-device speech to text mac",
      "tonguetype pro price"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**TongueType is a Mac menu-bar app that types what you say at the cursor and transcribes audio and video files with a speech model that runs on the Mac.** **Per its website, the free plan allows 5 minutes of live dictation a week and Pro is a $19.99 one-time purchase.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does TongueType keep my voice on my Mac?",
        "answer": "According to its privacy policy, audio is transcribed on the Mac and TongueType does not transmit it. The app connects to the internet only to download models, activate a Pro license and check for updates.",
        "bullets": [
          "Needs an Apple silicon Mac with macOS 14 or later; dictation supports 25 European languages.",
          "Latest release read: 2.0.2, published on 19 December 2026.",
          "Free: 5 minutes of live dictation a week; Pro: $19.99 once, up to 5 Macs."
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
        "label": "Before You Install TongueType",
        "anchor": "before-you-install"
      },
      {
        "label": "Get TongueType",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What TongueType Does",
        "anchor": "what-is"
      },
      {
        "label": "Model and Local Use",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Privacy and Limits",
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
            "text": "TongueType is a Mac app that turns your speech into text at the cursor and transcribes audio and video files."
          },
          {
            "type": "plain-terms",
            "text": "You hold a hotkey, speak and let go, and the text appears in the app you are using; the website says the speech model runs on your Mac."
          }
        ],
        "items": [
          "Free plan: 5 minutes of live dictation a week and the first 10 seconds of each file; Pro costs $19.99 once, per the website.",
          "Needs an Apple silicon Mac with macOS 14 or later and a one-time model download of about 630 MB.",
          "Dictation supports 25 European languages; the changelog says Japanese, Chinese and Korean were dropped in 2.0.0.",
          "Closed source; the privacy policy says there is no backend, analytics or telemetry."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install TongueType",
        "content": "**Check the Apple silicon requirement, the supported languages and the free-plan limits before you rely on TongueType.**",
        "items": [
          "Hardware: per the [getting-started guide](https://tonguetype.app/docs/getting-started), an Apple silicon Mac (M1 to M4) with macOS 14 or later; the speech model runs on the Neural Engine, which Intel Macs lack.",
          "First run: the setup wizard downloads the speech model from Hugging Face, about 630 MB, and needs about 650 MB of disk space; after that the docs say TongueType works offline.",
          "Languages: dictation supports 25 European languages, and the [changelog](https://tonguetype.app/changelog) says Japanese, Chinese and Korean are no longer available and the app is no longer translated into them.",
          "Free limits: per the [Free vs Pro page](https://tonguetype.app/docs/pro), live dictation has a 5-minute weekly budget that resets every Monday, and file transcription is capped at the first 10 seconds of each file.",
          "Permissions: per the [permissions page](https://tonguetype.app/docs/permissions), Microphone and Input Monitoring are needed for live dictation; Accessibility is optional, and without it text goes to the clipboard for you to paste."
        ],
        "note": "Read on 25 December 2026. Requirements, limits and prices can change."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get TongueType",
        "content": [
          "**Download the disk image from the website and drag TongueType to your Applications folder.** The changelog says 2.0.1 switched the download to a disk image."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://tonguetype.app/)"
          },
          {
            "Item": "Download (2.0.2)",
            "Link": "[Download (2.0.2)](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "Item": "Changelog",
            "Link": "[Changelog](https://tonguetype.app/changelog)"
          },
          {
            "Item": "Docs",
            "Link": "[Docs](https://tonguetype.app/docs)"
          },
          {
            "Item": "Free vs Pro",
            "Link": "[Free vs Pro](https://tonguetype.app/docs/pro)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://tonguetype.app/privacy)"
          },
          {
            "Item": "Terms of use",
            "Link": "[Terms of use](https://tonguetype.app/terms)"
          }
        ],
        "note": "The website lists only a Mac download; it offers no Windows, Linux or Intel Mac build."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "TongueType"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "TongueType": "2.0.2"
          },
          {
            "Attribute": "Last updated",
            "TongueType": "19 December 2026 (release 2.0.2)"
          },
          {
            "Attribute": "Licence",
            "TongueType": "Proprietary; the terms forbid reverse-engineering"
          },
          {
            "Attribute": "System",
            "TongueType": "macOS 14 or later, Apple silicon"
          },
          {
            "Attribute": "Price",
            "TongueType": "Free plan; Pro $19.99 one-time"
          },
          {
            "Attribute": "Speech model",
            "TongueType": "Parakeet Ultra, built on NVIDIA Parakeet (changelog)"
          },
          {
            "Attribute": "Languages",
            "TongueType": "25 European languages"
          },
          {
            "Attribute": "Maker",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What TongueType Does",
        "content": [
          "**TongueType types what you say at the cursor of any app, and transcribes audio and video files.** Per the website, you hold a hotkey (right Option by default), speak and release; the text lands at the cursor, matched to the capitalization and spacing around it.",
          "Per the [file docs](https://tonguetype.app/docs/file-transcription), it reads WAV, MP3, M4A, AIFF, CAF, FLAC, MOV, MP4, M4V and 3GP files, labels speakers on macOS 15 or later and saves subtitles as SRT or WebVTT. A custom vocabulary corrects names and terms; the changelog says it works best in English."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Model and Local Use",
        "content": [
          "**TongueType is local: the website and privacy policy say the speech model runs on the Mac and audio is not sent anywhere.**"
        ],
        "columns": [
          "Item",
          "What the maker says"
        ],
        "rows": [
          {
            "Item": "Speech model",
            "What the maker says": "Parakeet Ultra, built on NVIDIA Parakeet"
          },
          {
            "Item": "Model download",
            "What the maker says": "About 630 MB once, from Hugging Face"
          },
          {
            "Item": "Speaker labels",
            "What the maker says": "About 22 MB extra, macOS 15 or later"
          },
          {
            "Item": "Vocabulary add-on",
            "What the maker says": "About 105 MB on the first custom word"
          },
          {
            "Item": "Free plan",
            "What the maker says": "5 minutes of dictation a week; files cut at 10 seconds"
          },
          {
            "Item": "Pro",
            "What the maker says": "$19.99 one-time, up to 5 Macs"
          }
        ],
        "note": "Prices were read from the website on 25 December 2026 and can change."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Per its privacy policy (effective 11 December 2026), TongueType has no backend and collects no audio, text or identity.** We did not inspect network traffic to check this."
        ],
        "items": [
          "The policy lists three reasons for internet use: model downloads from Hugging Face, Pro license activation, and update checks through the Sparkle framework.",
          "For activation, the policy says the app sends a license key, an activation ID and a device name to the payment provider.",
          "Settings sync through iCloud is off by default, and the policy says only preference values sync, never audio or transcriptions.",
          "The privacy policy and terms name A Beautiful Site, LLC but give no address or country."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueType vs. Alternatives",
        "content": [
          "These dictation tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "TongueType",
            "Pick it when": "You want a polished Mac dictation app and accept a paid Pro tier",
            "Price": "Free plan; Pro $19.99"
          },
          {
            "Tool": "[MacParakeet](/power-local-llm/macparakeet-review)",
            "Pick it when": "You want a free Mac app that also records meetings",
            "Price": "Free; GPL-3.0"
          },
          {
            "Tool": "[Handy](/power-local-llm/handy-review)",
            "Pick it when": "You want free push-to-talk dictation on Mac, Windows or Linux",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Hex](/power-local-llm/hex-review)",
            "Pick it when": "You want free open-source push-to-talk dictation",
            "Price": "Free; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is TongueType free?",
            "a": "There is a free plan with 5 minutes of live dictation a week and file transcription of the first 10 seconds of each file. Pro is $19.99 one-time for up to 5 Macs, according to the website."
          },
          {
            "q": "Does TongueType work offline?",
            "a": "After the one-time model download, the docs say TongueType works completely offline. License activation and update checks use the internet."
          },
          {
            "q": "Does TongueType support Japanese, Chinese or Korean?",
            "a": "No. The changelog says dictation supports 25 European languages since 2.0.0 and that Japanese, Chinese and Korean are no longer available."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TongueType suits Apple silicon Mac users who dictate in one of 25 European languages and are fine with the free limits or a $19.99 one-time Pro.",
          "It does not suit Intel Macs, Japanese, Chinese or Korean dictation, or readers who need source code. Accuracy and the maker's privacy statements were not tested here."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[TongueType website](https://tonguetype.app/) — product description and pricing.",
          "[Changelog](https://tonguetype.app/changelog) — releases, dated 19 December 2026, model and language changes.",
          "[Getting started](https://tonguetype.app/docs/getting-started) — requirements and model download.",
          "[Free vs Pro](https://tonguetype.app/docs/pro) — plan limits and price.",
          "[Transcribing files](https://tonguetype.app/docs/file-transcription) — formats, speaker labels and subtitles.",
          "[Permissions](https://tonguetype.app/docs/permissions) — what each macOS permission does.",
          "[Privacy policy](https://tonguetype.app/privacy) — data flow, effective 11 December 2026.",
          "[Terms of use](https://tonguetype.app/terms) — licence, refunds and maker."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[MacParakeet review](/power-local-llm/macparakeet-review) — free Mac dictation and meeting recording.",
          "[Handy review](/power-local-llm/handy-review) — push-to-talk dictation on three systems.",
          "[Hex review](/power-local-llm/hex-review) — open-source push-to-talk dictation.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "TongueType Review: Gratis-Tarif erlaubt 5 Minuten Diktat pro Woche",
    "seoTitle": "TongueType: Gratis-Tarif erlaubt 5 Min. Diktat pro Woche",
    "intro": "[TongueType](https://tonguetype.app/) ist laut seinem Entwickler A Beautiful Site, LLC eine Mac-App in der Menüleiste für Diktat und Dateitranskription, deren Sprachmodell auf dem Mac läuft. Laut Website erlaubt der Gratis-Tarif 5 Minuten Live-Diktat pro Woche und transkribiert nur die ersten 10 Sekunden jeder Datei, während Pro ein einmaliger Kauf für 19,99 $ ist. Nötig sind ein Mac mit Apple Silicon und macOS 14 oder neuer. Grundlage sind Website, Doku, Changelog, Datenschutzerklärung und Nutzungsbedingungen; PromptQuorum hat TongueType nicht installiert oder getestet.",
    "metaDescription": "TongueType ist eine Mac-Diktier-App mit Sprachmodell auf dem Gerät. Laut Website erlaubt Gratis 5 Minuten Diktat pro Woche, Pro kostet einmalig 19,99 $.",
    "twitterDescription": "TongueType Review: Mac-Diktat und Dateitranskription mit Sprachmodell auf dem Gerät. Laut Website erlaubt Gratis 5 Minuten pro Woche. Quellen gelesen, nicht getestet.",
    "audience": "Mac-Nutzer, die vor der Installation wissen wollen, was TongueType braucht, was der Gratis-Tarif erlaubt und was der Entwickler zum Datenschutz dokumentiert.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "tonguetype review",
      "tonguetype mac diktat",
      "offline diktieren mac",
      "spracherkennung auf dem gerät mac",
      "tonguetype pro preis"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**TongueType ist eine Mac-App in der Menüleiste, die Gesprochenes an der Schreibmarke eintippt und Audio- und Videodateien transkribiert, mit einem Sprachmodell, das auf dem Mac läuft.** **Laut Website erlaubt der Gratis-Tarif 5 Minuten Live-Diktat pro Woche, und Pro ist ein einmaliger Kauf für 19,99 $.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt meine Stimme bei TongueType auf meinem Mac?",
        "answer": "Laut Datenschutzerklärung wird Audio auf dem Mac transkribiert, und TongueType überträgt es nicht. Die App verbindet sich nur zum Laden von Modellen, zur Aktivierung einer Pro-Lizenz und zur Update-Prüfung mit dem Internet.",
        "bullets": [
          "Braucht einen Mac mit Apple Silicon und macOS 14 oder neuer; Diktat unterstützt 25 europäische Sprachen.",
          "Zuletzt gelesene Version: 2.0.2 vom 19. Dezember 2026.",
          "Gratis: 5 Minuten Live-Diktat pro Woche; Pro: einmalig 19,99 $, bis zu 5 Macs."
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
        "label": "Bevor Sie TongueType installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "TongueType bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was TongueType macht",
        "anchor": "what-is"
      },
      {
        "label": "Modell und lokale Nutzung",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Datenschutz und Grenzen",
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
            "text": "TongueType ist eine Mac-App, die Ihre Sprache an der Schreibmarke in Text verwandelt und Audio- und Videodateien transkribiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie halten eine Tastenkombination, sprechen und lassen los, und der Text erscheint in der gerade genutzten App; laut Website läuft das Sprachmodell auf Ihrem Mac."
          }
        ],
        "items": [
          "Gratis-Tarif: 5 Minuten Live-Diktat pro Woche und die ersten 10 Sekunden jeder Datei; Pro kostet laut Website einmalig 19,99 $.",
          "Braucht einen Mac mit Apple Silicon und macOS 14 oder neuer sowie einen einmaligen Modell-Download von rund 630 MB.",
          "Diktat unterstützt 25 europäische Sprachen; laut Changelog wurden Japanisch, Chinesisch und Koreanisch mit 2.0.0 gestrichen.",
          "Closed Source; laut Datenschutzerklärung gibt es kein Backend, keine Analyse und keine Telemetrie."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie TongueType installieren",
        "content": "**Prüfen Sie die Apple-Silicon-Voraussetzung, die unterstützten Sprachen und die Grenzen des Gratis-Tarifs, bevor Sie sich auf TongueType verlassen.**",
        "items": [
          "Hardware: Laut [Einstiegsanleitung](https://tonguetype.app/docs/getting-started) ein Mac mit Apple Silicon (M1 bis M4) und macOS 14 oder neuer; das Sprachmodell läuft auf der Neural Engine, die Intel-Macs fehlt.",
          "Erster Start: Der Einrichtungsassistent lädt das Sprachmodell von Hugging Face, rund 630 MB, und braucht etwa 650 MB Speicherplatz; danach arbeitet TongueType laut Doku offline.",
          "Sprachen: Diktat unterstützt 25 europäische Sprachen, und laut [Changelog](https://tonguetype.app/changelog) sind Japanisch, Chinesisch und Koreanisch nicht mehr verfügbar und die App ist nicht mehr in diese Sprachen übersetzt.",
          "Gratis-Grenzen: Laut [Seite Gratis und Pro](https://tonguetype.app/docs/pro) hat das Live-Diktat ein Wochenbudget von 5 Minuten, das jeden Montag zurückgesetzt wird, und die Dateitranskription ist auf die ersten 10 Sekunden jeder Datei begrenzt.",
          "Berechtigungen: Laut [Seite zu Berechtigungen](https://tonguetype.app/docs/permissions) brauchen Mikrofon und Eingabeüberwachung das Live-Diktat; Bedienungshilfen sind optional, ohne sie landet der Text zum Einfügen in der Zwischenablage."
        ],
        "note": "Gelesen am 25. Dezember 2026. Anforderungen, Grenzen und Preise können sich ändern."
      },
      "getIt": {
        "id": "get-it",
        "title": "TongueType bekommen",
        "content": [
          "**Laden Sie das Disk-Image von der Website und ziehen Sie TongueType in den Ordner „Programme“.** Laut Changelog wurde der Download mit 2.0.1 auf ein Disk-Image umgestellt."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://tonguetype.app/)"
          },
          {
            "Eintrag": "Download (2.0.2)",
            "Link": "[Download (2.0.2)](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "Eintrag": "Changelog",
            "Link": "[Changelog](https://tonguetype.app/changelog)"
          },
          {
            "Eintrag": "Doku",
            "Link": "[Doku](https://tonguetype.app/docs)"
          },
          {
            "Eintrag": "Gratis und Pro",
            "Link": "[Gratis und Pro](https://tonguetype.app/docs/pro)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://tonguetype.app/privacy)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://tonguetype.app/terms)"
          }
        ],
        "note": "Die Website nennt nur einen Mac-Download; für Windows, Linux oder Intel-Macs gibt es keinen Build."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "TongueType"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "TongueType": "2.0.2"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "TongueType": "19. Dezember 2026 (Release 2.0.2)"
          },
          {
            "Merkmal": "Lizenz",
            "TongueType": "Proprietär; die Bedingungen verbieten Reverse Engineering"
          },
          {
            "Merkmal": "System",
            "TongueType": "macOS 14 oder neuer, Apple Silicon"
          },
          {
            "Merkmal": "Preis",
            "TongueType": "Gratis-Tarif; Pro einmalig 19,99 $"
          },
          {
            "Merkmal": "Sprachmodell",
            "TongueType": "Parakeet Ultra, auf NVIDIA Parakeet aufgebaut (Changelog)"
          },
          {
            "Merkmal": "Sprachen",
            "TongueType": "25 europäische Sprachen"
          },
          {
            "Merkmal": "Entwickler",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was TongueType macht",
        "content": [
          "**TongueType tippt Gesprochenes an der Schreibmarke jeder App ein und transkribiert Audio- und Videodateien.** Laut Website halten Sie eine Tastenkombination (standardmäßig die rechte Wahltaste), sprechen und lassen los; der Text erscheint an der Schreibmarke, angepasst an Groß-/Kleinschreibung und Abstände ringsum.",
          "Laut [Datei-Doku](https://tonguetype.app/docs/file-transcription) liest es WAV-, MP3-, M4A-, AIFF-, CAF-, FLAC-, MOV-, MP4-, M4V- und 3GP-Dateien, kennzeichnet Sprecher ab macOS 15 und speichert Untertitel als SRT oder WebVTT. Ein eigenes Vokabular korrigiert Namen und Begriffe; laut Changelog funktioniert es am besten auf Englisch."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modell und lokale Nutzung",
        "content": [
          "**TongueType ist lokal: Laut Website und Datenschutzerklärung läuft das Sprachmodell auf dem Mac, und Audio wird nirgendwohin gesendet.**"
        ],
        "columns": [
          "Eintrag",
          "Laut Entwickler"
        ],
        "rows": [
          {
            "Eintrag": "Sprachmodell",
            "Laut Entwickler": "Parakeet Ultra, auf NVIDIA Parakeet aufgebaut"
          },
          {
            "Eintrag": "Modell-Download",
            "Laut Entwickler": "Einmalig rund 630 MB von Hugging Face"
          },
          {
            "Eintrag": "Sprecherkennung",
            "Laut Entwickler": "Etwa 22 MB zusätzlich, ab macOS 15"
          },
          {
            "Eintrag": "Vokabular-Zusatz",
            "Laut Entwickler": "Etwa 105 MB beim ersten eigenen Wort"
          },
          {
            "Eintrag": "Gratis-Tarif",
            "Laut Entwickler": "5 Minuten Diktat pro Woche; Dateien nach 10 Sekunden gekürzt"
          },
          {
            "Eintrag": "Pro",
            "Laut Entwickler": "Einmalig 19,99 $, bis zu 5 Macs"
          }
        ],
        "note": "Preise am 25. Dezember 2026 auf der Website gelesen; sie können sich ändern. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung (gültig ab 11. Dezember 2026) hat TongueType kein Backend und erhebt weder Audio noch Text noch Identität.** Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Die Erklärung nennt drei Gründe für Internetzugriffe: Modell-Downloads von Hugging Face, die Aktivierung der Pro-Lizenz und Update-Prüfungen über das Sparkle-Framework.",
          "Zur Aktivierung sendet die App laut Erklärung einen Lizenzschlüssel, eine Aktivierungs-ID und einen Gerätenamen an den Zahlungsanbieter.",
          "Die Synchronisierung der Einstellungen über iCloud ist standardmäßig aus, und laut Erklärung werden nur Einstellungswerte synchronisiert, nie Audio oder Transkriptionen.",
          "Datenschutzerklärung und Nutzungsbedingungen nennen A Beautiful Site, LLC, geben aber weder Adresse noch Land an."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueType im Vergleich",
        "content": [
          "Diese Diktierwerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Besser, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "TongueType",
            "Besser, wenn": "Sie eine ausgereifte Mac-Diktier-App wollen und einen kostenpflichtigen Pro-Tarif akzeptieren",
            "Preis": "Gratis-Tarif; Pro 19,99 $"
          },
          {
            "Werkzeug": "[MacParakeet](/de/power-local-llm/macparakeet-review)",
            "Besser, wenn": "Sie eine kostenlose Mac-App wollen, die auch Meetings aufnimmt",
            "Preis": "Kostenlos; GPL-3.0"
          },
          {
            "Werkzeug": "[Handy](/de/power-local-llm/handy-review)",
            "Besser, wenn": "Sie kostenloses Push-to-Talk-Diktat auf Mac, Windows oder Linux wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[Hex](/de/power-local-llm/hex-review)",
            "Besser, wenn": "Sie kostenloses quelloffenes Push-to-Talk-Diktat wollen",
            "Preis": "Kostenlos; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist TongueType kostenlos?",
            "a": "Es gibt einen Gratis-Tarif mit 5 Minuten Live-Diktat pro Woche und der Transkription der ersten 10 Sekunden jeder Datei. Pro kostet laut Website einmalig 19,99 $ für bis zu 5 Macs."
          },
          {
            "q": "Funktioniert TongueType offline?",
            "a": "Nach dem einmaligen Modell-Download arbeitet TongueType laut Doku vollständig offline. Lizenzaktivierung und Update-Prüfungen nutzen das Internet."
          },
          {
            "q": "Unterstützt TongueType Japanisch, Chinesisch oder Koreanisch?",
            "a": "Nein. Laut Changelog unterstützt Diktat seit 2.0.0 25 europäische Sprachen, und Japanisch, Chinesisch und Koreanisch sind nicht mehr verfügbar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "TongueType eignet sich für Nutzer von Macs mit Apple Silicon, die in einer von 25 europäischen Sprachen diktieren und mit den Gratis-Grenzen oder einem einmaligen Pro für 19,99 $ leben können.",
          "Es eignet sich nicht für Intel-Macs, Diktat auf Japanisch, Chinesisch oder Koreanisch oder für Leser, die Quellcode brauchen. Genauigkeit und die Datenschutzaussagen des Entwicklers wurden hier nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von TongueType](https://tonguetype.app/) — Produktbeschreibung und Preise.",
          "[Changelog](https://tonguetype.app/changelog) — Releases, Stand 19. Dezember 2026, Modell- und Sprachänderungen.",
          "[Einstieg](https://tonguetype.app/docs/getting-started) — Anforderungen und Modell-Download.",
          "[Gratis und Pro](https://tonguetype.app/docs/pro) — Grenzen und Preis der Tarife.",
          "[Dateien transkribieren](https://tonguetype.app/docs/file-transcription) — Formate, Sprecherkennzeichnung und Untertitel.",
          "[Berechtigungen](https://tonguetype.app/docs/permissions) — wofür jede macOS-Berechtigung dient.",
          "[Datenschutzerklärung](https://tonguetype.app/privacy) — Datenfluss, gültig ab 11. Dezember 2026.",
          "[Nutzungsbedingungen](https://tonguetype.app/terms) — Lizenz, Erstattungen und Entwickler."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[MacParakeet im Überblick](/de/power-local-llm/macparakeet-review) — kostenloses Mac-Diktat und Meeting-Aufnahme.",
          "[Handy im Überblick](/de/power-local-llm/handy-review) — Push-to-Talk-Diktat auf drei Systemen.",
          "[Hex im Überblick](/de/power-local-llm/hex-review) — quelloffenes Push-to-Talk-Diktat.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "theme": "Overview & Reference",
    "title": "TongueType: el plan gratuito permite 5 minutos de dictado por semana",
    "seoTitle": "TongueType: el plan gratis permite 5 minutos por semana",
    "intro": "[TongueType](https://tonguetype.app/) es, según su desarrollador A Beautiful Site, LLC, una app para Mac en la barra de menús para dictado y transcripción de archivos cuyo modelo de voz se ejecuta en el Mac. Según el sitio web, el plan gratuito permite 5 minutos de dictado en directo por semana y transcribe solo los primeros 10 segundos de cada archivo, mientras que Pro es una compra única de 19,99 $. Requiere un Mac con Apple silicon y macOS 14 o posterior. Esta reseña se basa en el sitio web, su documentación, el registro de cambios, la política de privacidad y las condiciones; PromptQuorum no ha instalado ni probado TongueType.",
    "metaDescription": "TongueType es una app de dictado para Mac con modelo de voz en el dispositivo. Según su web, Gratis permite 5 min por semana y Pro cuesta 19,99 $ una vez.",
    "twitterDescription": "Reseña de TongueType: dictado y transcripción de archivos en Mac con modelo de voz en el dispositivo. Su web indica 5 minutos por semana en gratis. Fuentes leídas, sin probar.",
    "audience": "Usuarios de Mac que quieren saber qué exige TongueType, qué permite su plan gratuito y qué documenta su desarrollador sobre privacidad antes de instalarlo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "reseña tonguetype",
      "tonguetype dictado mac",
      "dictado sin conexión mac",
      "voz a texto en el dispositivo mac",
      "precio tonguetype pro"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**TongueType es una app de barra de menús para Mac que escribe lo que dices en el cursor y transcribe archivos de audio y vídeo, con un modelo de voz que se ejecuta en el Mac.** **Según su sitio web, el plan gratuito permite 5 minutos de dictado en directo por semana y Pro es una compra única de 19,99 $.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿TongueType mantiene mi voz en mi Mac?",
        "answer": "Según su política de privacidad, el audio se transcribe en el Mac y TongueType no lo transmite. La app solo se conecta a internet para descargar modelos, activar una licencia Pro y buscar actualizaciones.",
        "bullets": [
          "Requiere un Mac con Apple silicon y macOS 14 o posterior; el dictado admite 25 idiomas europeos.",
          "Última versión leída: 2.0.2, publicada el 19 de diciembre de 2026.",
          "Gratis: 5 minutos de dictado en directo por semana; Pro: 19,99 $ una vez, hasta 5 Mac."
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
        "label": "Antes de instalar TongueType",
        "anchor": "before-you-install"
      },
      {
        "label": "Cómo obtener TongueType",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace TongueType",
        "anchor": "what-is"
      },
      {
        "label": "Modelo y uso local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Privacidad y límites",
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
            "text": "TongueType es una app para Mac que convierte tu voz en texto en el cursor y transcribe archivos de audio y vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Mantienes pulsada una tecla, hablas y sueltas, y el texto aparece en la app que usas; según el sitio web, el modelo de voz se ejecuta en tu Mac."
          }
        ],
        "items": [
          "Plan gratuito: 5 minutos de dictado en directo por semana y los primeros 10 segundos de cada archivo; Pro cuesta 19,99 $ una vez, según el sitio web.",
          "Requiere un Mac con Apple silicon y macOS 14 o posterior, y una descarga única del modelo de unos 630 MB.",
          "El dictado admite 25 idiomas europeos; según el registro de cambios, japonés, chino y coreano se retiraron en la versión 2.0.0.",
          "Código cerrado; según la política de privacidad, no hay servidor, analítica ni telemetría."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar TongueType",
        "content": "**Revisa el requisito de Apple silicon, los idiomas admitidos y los límites del plan gratuito antes de depender de TongueType.**",
        "items": [
          "Hardware: según la [guía de inicio](https://tonguetype.app/docs/getting-started), un Mac con Apple silicon (M1 a M4) y macOS 14 o posterior; el modelo de voz se ejecuta en el Neural Engine, que los Mac con Intel no tienen.",
          "Primer arranque: el asistente descarga el modelo de voz de Hugging Face, unos 630 MB, y necesita unos 650 MB de espacio en disco; después, según la documentación, TongueType funciona sin conexión.",
          "Idiomas: el dictado admite 25 idiomas europeos, y según el [registro de cambios](https://tonguetype.app/changelog) japonés, chino y coreano ya no están disponibles y la app ya no está traducida a ellos.",
          "Límites gratuitos: según la [página Gratis y Pro](https://tonguetype.app/docs/pro), el dictado en directo tiene un presupuesto semanal de 5 minutos que se restablece cada lunes, y la transcripción de archivos se limita a los primeros 10 segundos de cada archivo.",
          "Permisos: según la [página de permisos](https://tonguetype.app/docs/permissions), Micrófono y Monitorización de entrada hacen falta para el dictado en directo; Accesibilidad es opcional y, sin ella, el texto va al portapapeles para pegarlo."
        ],
        "note": "Leído el 25 de diciembre de 2026. Los requisitos, límites y precios pueden cambiar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener TongueType",
        "content": [
          "**Descarga la imagen de disco desde el sitio web y arrastra TongueType a la carpeta Aplicaciones.** Según el registro de cambios, la versión 2.0.1 pasó la descarga a una imagen de disco."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://tonguetype.app/)"
          },
          {
            "Elemento": "Descarga (2.0.2)",
            "Enlace": "[Descarga (2.0.2)](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "Elemento": "Registro de cambios",
            "Enlace": "[Registro de cambios](https://tonguetype.app/changelog)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://tonguetype.app/docs)"
          },
          {
            "Elemento": "Gratis y Pro",
            "Enlace": "[Gratis y Pro](https://tonguetype.app/docs/pro)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://tonguetype.app/privacy)"
          },
          {
            "Elemento": "Condiciones de uso",
            "Enlace": "[Condiciones de uso](https://tonguetype.app/terms)"
          }
        ],
        "note": "El sitio solo ofrece una descarga para Mac; no hay versión para Windows, Linux ni Mac con Intel."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "TongueType"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "TongueType": "2.0.2"
          },
          {
            "Atributo": "Última actualización",
            "TongueType": "19 de diciembre de 2026 (versión 2.0.2)"
          },
          {
            "Atributo": "Licencia",
            "TongueType": "Propietaria; las condiciones prohíben la ingeniería inversa"
          },
          {
            "Atributo": "Sistema",
            "TongueType": "macOS 14 o posterior, Apple silicon"
          },
          {
            "Atributo": "Precio",
            "TongueType": "Plan gratuito; Pro 19,99 $ una vez"
          },
          {
            "Atributo": "Modelo de voz",
            "TongueType": "Parakeet Ultra, basado en NVIDIA Parakeet (registro)"
          },
          {
            "Atributo": "Idiomas",
            "TongueType": "25 idiomas europeos"
          },
          {
            "Atributo": "Desarrollador",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace TongueType",
        "content": [
          "**TongueType escribe lo que dices en el cursor de cualquier app y transcribe archivos de audio y vídeo.** Según el sitio web, mantienes una tecla (Opción derecha por defecto), hablas y sueltas; el texto llega al cursor, ajustado a las mayúsculas y los espacios de alrededor.",
          "Según la [documentación de archivos](https://tonguetype.app/docs/file-transcription), lee archivos WAV, MP3, M4A, AIFF, CAF, FLAC, MOV, MP4, M4V y 3GP, etiqueta a los hablantes desde macOS 15 y guarda subtítulos en SRT o WebVTT. Un vocabulario propio corrige nombres y términos; según el registro de cambios, funciona mejor en inglés."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelo y uso local",
        "content": [
          "**TongueType es local: según el sitio web y la política de privacidad, el modelo de voz se ejecuta en el Mac y el audio no se envía a ninguna parte.**"
        ],
        "columns": [
          "Elemento",
          "Según el desarrollador"
        ],
        "rows": [
          {
            "Elemento": "Modelo de voz",
            "Según el desarrollador": "Parakeet Ultra, basado en NVIDIA Parakeet"
          },
          {
            "Elemento": "Descarga del modelo",
            "Según el desarrollador": "Unos 630 MB una vez, desde Hugging Face"
          },
          {
            "Elemento": "Etiquetas de hablantes",
            "Según el desarrollador": "Unos 22 MB más, macOS 15 o posterior"
          },
          {
            "Elemento": "Módulo de vocabulario",
            "Según el desarrollador": "Unos 105 MB con la primera palabra propia"
          },
          {
            "Elemento": "Plan gratuito",
            "Según el desarrollador": "5 minutos de dictado por semana; archivos cortados a 10 s"
          },
          {
            "Elemento": "Pro",
            "Según el desarrollador": "19,99 $ una vez, hasta 5 Mac"
          }
        ],
        "note": "Precios leídos en el sitio web el 25 de diciembre de 2026; pueden cambiar. Los precios en tu país pueden variar según impuestos locales."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según su política de privacidad (vigente desde el 11 de diciembre de 2026), TongueType no tiene servidor y no recoge audio, texto ni identidad.** No hemos inspeccionado el tráfico de red."
        ],
        "items": [
          "La política cita tres motivos para usar internet: descargar modelos de Hugging Face, activar la licencia Pro y buscar actualizaciones con el framework Sparkle.",
          "Para la activación, la política dice que la app envía una clave de licencia, un ID de activación y un nombre de dispositivo al proveedor de pagos.",
          "La sincronización de ajustes por iCloud está desactivada por defecto y, según la política, solo se sincronizan valores de ajustes, nunca audio ni transcripciones.",
          "La política de privacidad y las condiciones nombran a A Beautiful Site, LLC pero no indican dirección ni país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueType frente a alternativas",
        "content": [
          "Estas herramientas de dictado también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "TongueType",
            "Elígela si": "Quieres una app de dictado para Mac muy cuidada y aceptas un Pro de pago",
            "Precio": "Plan gratuito; Pro 19,99 $"
          },
          {
            "Herramienta": "[MacParakeet](/es/power-local-llm/macparakeet-review)",
            "Elígela si": "Quieres una app gratuita para Mac que también grabe reuniones",
            "Precio": "Gratis; GPL-3.0"
          },
          {
            "Herramienta": "[Handy](/es/power-local-llm/handy-review)",
            "Elígela si": "Quieres dictado por pulsar y hablar gratis en Mac, Windows o Linux",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Hex](/es/power-local-llm/hex-review)",
            "Elígela si": "Quieres dictado por pulsar y hablar gratis y de código abierto",
            "Precio": "Gratis; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿TongueType es gratis?",
            "a": "Hay un plan gratuito con 5 minutos de dictado en directo por semana y transcripción de los primeros 10 segundos de cada archivo. Pro cuesta 19,99 $ una vez para hasta 5 Mac, según el sitio web."
          },
          {
            "q": "¿TongueType funciona sin conexión?",
            "a": "Tras la descarga única del modelo, según la documentación, TongueType funciona totalmente sin conexión. La activación de la licencia y la búsqueda de actualizaciones usan internet."
          },
          {
            "q": "¿TongueType admite japonés, chino o coreano?",
            "a": "No. Según el registro de cambios, el dictado admite 25 idiomas europeos desde la versión 2.0.0, y japonés, chino y coreano ya no están disponibles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "TongueType encaja con usuarios de Mac con Apple silicon que dictan en uno de los 25 idiomas europeos y se apañan con los límites gratuitos o con un Pro de 19,99 $ de pago único.",
          "No encaja con Mac con Intel, con dictado en japonés, chino o coreano, ni con quien necesite el código fuente. La precisión y las afirmaciones de privacidad del desarrollador no se probaron aquí."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de TongueType](https://tonguetype.app/) — descripción del producto y precios.",
          "[Registro de cambios](https://tonguetype.app/changelog) — versiones, fechado el 19 de diciembre de 2026, cambios de modelo e idiomas.",
          "[Primeros pasos](https://tonguetype.app/docs/getting-started) — requisitos y descarga del modelo.",
          "[Gratis y Pro](https://tonguetype.app/docs/pro) — límites y precio de los planes.",
          "[Transcribir archivos](https://tonguetype.app/docs/file-transcription) — formatos, hablantes y subtítulos.",
          "[Permisos](https://tonguetype.app/docs/permissions) — para qué sirve cada permiso de macOS.",
          "[Política de privacidad](https://tonguetype.app/privacy) — flujo de datos, vigente desde el 11 de diciembre de 2026.",
          "[Condiciones de uso](https://tonguetype.app/terms) — licencia, reembolsos y desarrollador."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de MacParakeet](/es/power-local-llm/macparakeet-review) — dictado gratuito en Mac y grabación de reuniones.",
          "[Reseña de Handy](/es/power-local-llm/handy-review) — dictado por pulsar y hablar en tres sistemas.",
          "[Reseña de Hex](/es/power-local-llm/hex-review) — dictado de código abierto por pulsar y hablar.",
          "[Directorio de aplicaciones de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "Overview & Reference",
    "title": "TongueType : le forfait gratuit permet 5 minutes de dictée par semaine",
    "seoTitle": "TongueType : forfait gratuit, 5 min de dictée par semaine",
    "intro": "[TongueType](https://tonguetype.app/) est, selon son développeur A Beautiful Site, LLC, une application Mac de barre des menus pour la dictée et la transcription de fichiers dont le modèle vocal s'exécute sur le Mac. Selon le site, le forfait gratuit permet 5 minutes de dictée en direct par semaine et ne transcrit que les 10 premières secondes de chaque fichier, tandis que Pro est un achat unique à 19,99 $. Il faut un Mac Apple silicon sous macOS 14 ou plus récent. Cet avis repose sur le site, sa documentation, le journal des modifications, la politique de confidentialité et les conditions d'utilisation ; PromptQuorum n'a ni installé ni testé TongueType.",
    "metaDescription": "TongueType est une appli de dictée Mac au modèle vocal local. Selon son site, Gratuit permet 5 min par semaine ; Pro coûte 19,99 $ une fois.",
    "twitterDescription": "Avis TongueType : dictée et transcription de fichiers sur Mac avec un modèle vocal sur l'appareil. Son site indique 5 minutes par semaine en gratuit. Sources lues, non testé.",
    "audience": "Utilisateurs de Mac qui veulent savoir ce qu'exige TongueType, ce que permet son forfait gratuit et ce que son développeur documente sur la confidentialité avant de l'installer.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "avis tonguetype",
      "tonguetype dictée mac",
      "dictée hors ligne mac",
      "reconnaissance vocale sur appareil mac",
      "tonguetype pro prix"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**TongueType est une application Mac de barre des menus qui saisit ce que vous dites au curseur et transcrit des fichiers audio et vidéo, avec un modèle vocal qui s'exécute sur le Mac.** **Selon son site, le forfait gratuit permet 5 minutes de dictée en direct par semaine et Pro est un achat unique à 19,99 $.**",
    "quickAnswerTop": {
      "fr": {
        "question": "TongueType garde-t-il ma voix sur mon Mac ?",
        "answer": "Selon sa politique de confidentialité, l'audio est transcrit sur le Mac et TongueType ne le transmet pas. L'application ne se connecte à internet que pour télécharger des modèles, activer une licence Pro et vérifier les mises à jour.",
        "bullets": [
          "Exige un Mac Apple silicon sous macOS 14 ou plus récent ; la dictée gère 25 langues européennes.",
          "Dernière version lue : 2.0.2, publiée le 19 décembre 2026.",
          "Gratuit : 5 minutes de dictée en direct par semaine ; Pro : 19,99 $ une fois, jusqu’à 5 Mac."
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
        "label": "Avant d’installer TongueType",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir TongueType",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait TongueType",
        "anchor": "what-is"
      },
      {
        "label": "Modèle et usage local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Confidentialité et limites",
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
        "label": "À lire aussi",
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
            "text": "TongueType est une application Mac qui transforme votre voix en texte au curseur et transcrit des fichiers audio et vidéo."
          },
          {
            "type": "plain-terms",
            "text": "Vous maintenez un raccourci, parlez puis relâchez, et le texte apparaît dans l'application utilisée ; selon le site, le modèle vocal s'exécute sur votre Mac."
          }
        ],
        "items": [
          "Forfait gratuit : 5 minutes de dictée en direct par semaine et les 10 premières secondes de chaque fichier ; Pro coûte 19,99 $ une fois, selon le site.",
          "Exige un Mac Apple silicon sous macOS 14 ou plus récent et un téléchargement unique du modèle d'environ 630 Mo.",
          "La dictée gère 25 langues européennes ; selon le journal des modifications, le japonais, le chinois et le coréen ont été retirés avec la version 2.0.0.",
          "Code fermé ; selon la politique de confidentialité, il n'y a ni serveur, ni analyse, ni télémétrie."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer TongueType",
        "content": "**Vérifiez l'exigence Apple silicon, les langues prises en charge et les limites du forfait gratuit avant de compter sur TongueType.**",
        "items": [
          "Matériel : selon le [guide de démarrage](https://tonguetype.app/docs/getting-started), un Mac Apple silicon (M1 à M4) sous macOS 14 ou plus récent ; le modèle vocal s'exécute sur le Neural Engine, absent des Mac Intel.",
          "Premier lancement : l'assistant télécharge le modèle vocal depuis Hugging Face, environ 630 Mo, et demande environ 650 Mo d'espace disque ; ensuite, selon la documentation, TongueType fonctionne hors ligne.",
          "Langues : la dictée gère 25 langues européennes, et selon le [journal des modifications](https://tonguetype.app/changelog) le japonais, le chinois et le coréen ne sont plus disponibles et l'application n'est plus traduite dans ces langues.",
          "Limites gratuites : selon la [page Gratuit et Pro](https://tonguetype.app/docs/pro), la dictée en direct dispose d'un budget de 5 minutes par semaine, remis à zéro chaque lundi, et la transcription de fichiers est limitée aux 10 premières secondes de chaque fichier.",
          "Autorisations : selon la [page des autorisations](https://tonguetype.app/docs/permissions), le micro et la surveillance de la saisie sont nécessaires à la dictée en direct ; l'accessibilité est facultative et, sans elle, le texte va dans le presse-papiers pour être collé."
        ],
        "note": "Lu le 25 décembre 2026. Les exigences, limites et prix peuvent changer."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir TongueType",
        "content": [
          "**Téléchargez l'image disque depuis le site et glissez TongueType dans le dossier Applications.** Selon le journal des modifications, la version 2.0.1 a basculé le téléchargement vers une image disque."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://tonguetype.app/)"
          },
          {
            "Élément": "Téléchargement (2.0.2)",
            "Lien": "[Téléchargement (2.0.2)](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "Élément": "Journal des modifications",
            "Lien": "[Journal des modifications](https://tonguetype.app/changelog)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://tonguetype.app/docs)"
          },
          {
            "Élément": "Gratuit et Pro",
            "Lien": "[Gratuit et Pro](https://tonguetype.app/docs/pro)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://tonguetype.app/privacy)"
          },
          {
            "Élément": "Conditions d'utilisation",
            "Lien": "[Conditions d'utilisation](https://tonguetype.app/terms)"
          }
        ],
        "note": "Le site ne propose qu'un téléchargement Mac ; il n'offre aucune version pour Windows, Linux ou Mac Intel."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "TongueType"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "TongueType": "2.0.2"
          },
          {
            "Attribut": "Dernière mise à jour",
            "TongueType": "19 décembre 2026 (version 2.0.2)"
          },
          {
            "Attribut": "Licence",
            "TongueType": "Propriétaire ; les conditions interdisent la rétro-ingénierie"
          },
          {
            "Attribut": "Système",
            "TongueType": "macOS 14 ou plus récent, Apple silicon"
          },
          {
            "Attribut": "Prix",
            "TongueType": "Forfait gratuit ; Pro 19,99 $ une fois"
          },
          {
            "Attribut": "Modèle vocal",
            "TongueType": "Parakeet Ultra, fondé sur NVIDIA Parakeet (journal)"
          },
          {
            "Attribut": "Langues",
            "TongueType": "25 langues européennes"
          },
          {
            "Attribut": "Développeur",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait TongueType",
        "content": [
          "**TongueType saisit ce que vous dites au curseur de n'importe quelle application et transcrit des fichiers audio et vidéo.** Selon le site, vous maintenez un raccourci (Option droite par défaut), parlez puis relâchez ; le texte arrive au curseur, adapté aux majuscules et aux espaces alentour.",
          "Selon la [documentation des fichiers](https://tonguetype.app/docs/file-transcription), il lit les fichiers WAV, MP3, M4A, AIFF, CAF, FLAC, MOV, MP4, M4V et 3GP, étiquette les locuteurs à partir de macOS 15 et enregistre des sous-titres en SRT ou WebVTT. Un vocabulaire personnalisé corrige les noms et termes ; selon le journal des modifications, il fonctionne mieux en anglais."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèle et usage local",
        "content": [
          "**TongueType est local : selon le site et la politique de confidentialité, le modèle vocal s'exécute sur le Mac et l'audio n'est envoyé nulle part.**"
        ],
        "columns": [
          "Élément",
          "Selon le développeur"
        ],
        "rows": [
          {
            "Élément": "Modèle vocal",
            "Selon le développeur": "Parakeet Ultra, fondé sur NVIDIA Parakeet"
          },
          {
            "Élément": "Téléchargement du modèle",
            "Selon le développeur": "Environ 630 Mo une fois, depuis Hugging Face"
          },
          {
            "Élément": "Étiquettes de locuteurs",
            "Selon le développeur": "Environ 22 Mo en plus, macOS 15 ou plus"
          },
          {
            "Élément": "Module de vocabulaire",
            "Selon le développeur": "Environ 105 Mo au premier mot ajouté"
          },
          {
            "Élément": "Forfait gratuit",
            "Selon le développeur": "5 minutes de dictée par semaine ; fichiers coupés à 10 s"
          },
          {
            "Élément": "Pro",
            "Selon le développeur": "19,99 $ une fois, jusqu’à 5 Mac"
          }
        ],
        "note": "Prix lus sur le site le 25 décembre 2026 ; ils peuvent changer. Prix en dollars US ; les prix en France peuvent varier."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon sa politique de confidentialité (en vigueur depuis le 11 décembre 2026), TongueType n'a pas de serveur et ne collecte ni audio, ni texte, ni identité.** Nous n'avons pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique cite trois raisons d'accéder à internet : télécharger des modèles depuis Hugging Face, activer la licence Pro et vérifier les mises à jour via le framework Sparkle.",
          "Pour l'activation, la politique indique que l'application envoie une clé de licence, un identifiant d'activation et un nom d'appareil au prestataire de paiement.",
          "La synchronisation des réglages via iCloud est désactivée par défaut, et selon la politique seules les valeurs de réglages sont synchronisées, jamais l'audio ni les transcriptions.",
          "La politique de confidentialité et les conditions nomment A Beautiful Site, LLC mais n'indiquent ni adresse ni pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueType face aux alternatives",
        "content": [
          "Ces outils de dictée figurent aussi dans l'annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "TongueType",
            "À choisir si": "Vous voulez une appli de dictée Mac soignée et acceptez un forfait Pro payant",
            "Prix": "Forfait gratuit ; Pro 19,99 $"
          },
          {
            "Outil": "[MacParakeet](/fr/power-local-llm/macparakeet-review)",
            "À choisir si": "Vous voulez une appli Mac gratuite qui enregistre aussi les réunions",
            "Prix": "Gratuit ; GPL-3.0"
          },
          {
            "Outil": "[Handy](/fr/power-local-llm/handy-review)",
            "À choisir si": "Vous voulez une dictée par raccourci gratuite sur Mac, Windows ou Linux",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Hex](/fr/power-local-llm/hex-review)",
            "À choisir si": "Vous voulez une dictée par raccourci gratuite et open source",
            "Prix": "Gratuit ; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "TongueType est-il gratuit ?",
            "a": "Il existe un forfait gratuit avec 5 minutes de dictée en direct par semaine et la transcription des 10 premières secondes de chaque fichier. Pro coûte 19,99 $ une fois pour jusqu'à 5 Mac, selon le site."
          },
          {
            "q": "TongueType fonctionne-t-il hors ligne ?",
            "a": "Après le téléchargement unique du modèle, selon la documentation, TongueType fonctionne entièrement hors ligne. L'activation de la licence et la vérification des mises à jour utilisent internet."
          },
          {
            "q": "TongueType gère-t-il le japonais, le chinois ou le coréen ?",
            "a": "Non. Selon le journal des modifications, la dictée gère 25 langues européennes depuis la version 2.0.0, et le japonais, le chinois et le coréen ne sont plus disponibles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "TongueType convient aux utilisateurs de Mac Apple silicon qui dictent dans l'une des 25 langues européennes et s'accommodent des limites gratuites ou d'un Pro à 19,99 $ en achat unique.",
          "Il ne convient pas aux Mac Intel, à la dictée en japonais, chinois ou coréen, ni à ceux qui ont besoin du code source. La précision et les déclarations de confidentialité du développeur n'ont pas été testées ici."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de TongueType](https://tonguetype.app/) — description du produit et prix.",
          "[Journal des modifications](https://tonguetype.app/changelog) — versions, datées du 19 décembre 2026, changements de modèle et de langues.",
          "[Démarrage](https://tonguetype.app/docs/getting-started) — exigences et téléchargement du modèle.",
          "[Gratuit et Pro](https://tonguetype.app/docs/pro) — limites et prix des forfaits.",
          "[Transcrire des fichiers](https://tonguetype.app/docs/file-transcription) — formats, locuteurs et sous-titres.",
          "[Autorisations](https://tonguetype.app/docs/permissions) — rôle de chaque autorisation macOS.",
          "[Politique de confidentialité](https://tonguetype.app/privacy) — flux de données, en vigueur depuis le 11 décembre 2026.",
          "[Conditions d'utilisation](https://tonguetype.app/terms) — licence, remboursements et développeur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis MacParakeet](/fr/power-local-llm/macparakeet-review) — dictée Mac gratuite et enregistrement de réunions.",
          "[Avis Handy](/fr/power-local-llm/handy-review) — dictée par raccourci sur trois systèmes.",
          "[Avis Hex](/fr/power-local-llm/hex-review) — dictée par raccourci open source.",
          "[Annuaire des applications d'IA locale](/fr/directory) — d'autres outils d'IA locale."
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
    "theme": "Overview & Reference",
    "title": "TongueTypeレビュー：無料プランは週5分の音声入力",
    "seoTitle": "TongueType：無料プランは週5分の音声入力まで",
    "intro": "[TongueType](https://tonguetype.app/)は、開発元のA Beautiful Site, LLCによると、音声モデルをMac上で動かす、メニューバー常駐の音声入力・ファイル文字起こしアプリです。サイトによれば、無料プランはライブ音声入力が週5分、ファイルは各ファイルの先頭10秒のみ文字起こしでき、Proは19.99ドルの買い切りです。Apple siliconのMacとmacOS 14以降が必要です。このレビューはWebサイト、ドキュメント、変更履歴、プライバシーポリシー、利用規約に基づいており、PromptQuorumはTongueTypeをインストールもテストもしていません。",
    "metaDescription": "TongueTypeは音声モデルを端末内で動かすMacの音声入力アプリ。サイトによれば無料は週5分、Proは19.99ドルの買い切り。変更履歴では日本語は非対応。",
    "twitterDescription": "TongueTypeレビュー：端末内の音声モデルを使うMacの音声入力と文字起こし。サイトによれば無料は週5分、変更履歴では日本語は非対応。出典を確認、未テスト。",
    "audience": "インストール前に、TongueTypeが何を必要とし、無料プランで何ができ、開発元がプライバシーについて何を文書化しているかを知りたいMacユーザー向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "tonguetype レビュー",
      "tonguetype mac 音声入力",
      "オフライン 音声入力 mac",
      "端末内 音声認識 mac",
      "tonguetype pro 価格"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**TongueTypeは、話した内容をカーソル位置に入力し、音声・動画ファイルを文字起こしする、メニューバー常駐のMacアプリで、音声モデルはMac上で動きます。** **サイトによれば、無料プランはライブ音声入力が週5分で、Proは19.99ドルの買い切りです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "TongueTypeは自分の声をMacの中に留めますか？",
        "answer": "プライバシーポリシーによれば、音声はMac上で文字起こしされ、TongueTypeは送信しません。アプリがインターネットに接続するのは、モデルのダウンロード、Proライセンスの認証、更新の確認のときだけです。",
        "bullets": [
          "Apple siliconのMacとmacOS 14以降が必要。音声入力は欧州の25言語に対応。",
          "確認した最新リリース：2.0.2（2026年12月19日公開）。",
          "無料：ライブ音声入力は週5分。Pro：19.99ドル（買い切り、最大5台のMac）。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "TongueTypeを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "TongueTypeの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "TongueTypeでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TongueTypeは、話した内容をカーソル位置のテキストに変え、音声・動画ファイルを文字起こしするMacアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "ホットキーを押しながら話して離すと、使っているアプリにテキストが入ります。サイトによれば、音声モデルはMac上で動きます。"
          }
        ],
        "items": [
          "無料プランはライブ音声入力が週5分、ファイルは先頭10秒のみ。サイトによればProは19.99ドルの買い切りです。",
          "Apple siliconのMac、macOS 14以降、約630MBのモデルの初回ダウンロードが必要です。",
          "音声入力は欧州の25言語に対応。変更履歴によれば、日本語・中国語・韓国語は2.0.0で外されました。",
          "クローズドソース。プライバシーポリシーは、バックエンドも分析もテレメトリーもないと述べています。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TongueTypeを入れる前に",
        "content": "**TongueTypeを当てにする前に、Apple siliconの要件、対応言語、無料プランの制限を確認してください。**",
        "items": [
          "ハードウェア：[はじめにのガイド](https://tonguetype.app/docs/getting-started)によれば、Apple siliconのMac（M1〜M4）とmacOS 14以降。音声モデルはNeural Engineで動き、Intel Macにはありません。",
          "初回起動：セットアップウィザードがHugging Faceから約630MBの音声モデルをダウンロードし、約650MBの空き容量が必要です。その後は、ドキュメントによればオフラインで動きます。",
          "言語：音声入力は欧州の25言語に対応し、[変更履歴](https://tonguetype.app/changelog)によれば、日本語・中国語・韓国語は利用できなくなり、アプリもそれらの言語に翻訳されなくなりました。",
          "無料プランの制限：[無料とProのページ](https://tonguetype.app/docs/pro)によれば、ライブ音声入力には毎週月曜にリセットされる週5分の枠があり、ファイルの文字起こしは各ファイルの先頭10秒までです。",
          "権限：[権限のページ](https://tonguetype.app/docs/permissions)によれば、ライブ音声入力にはマイクと入力監視が必要です。アクセシビリティは任意で、許可しないとテキストはクリップボードに入り、貼り付けることになります。"
        ],
        "note": "2026年12月25日に確認。要件、制限、価格は変わることがあります。"
      },
      "getIt": {
        "id": "get-it",
        "title": "TongueTypeの入手方法",
        "content": [
          "**サイトからディスクイメージをダウンロードし、TongueTypeを「アプリケーション」フォルダへドラッグします。** 変更履歴によれば、2.0.1でダウンロードがディスクイメージに変わりました。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://tonguetype.app/)"
          },
          {
            "項目": "ダウンロード（2.0.2）",
            "リンク": "[ダウンロード（2.0.2）](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "項目": "変更履歴",
            "リンク": "[変更履歴](https://tonguetype.app/changelog)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://tonguetype.app/docs)"
          },
          {
            "項目": "無料とPro",
            "リンク": "[無料とPro](https://tonguetype.app/docs/pro)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://tonguetype.app/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://tonguetype.app/terms)"
          }
        ],
        "note": "サイトにあるのはMac版のダウンロードのみで、Windows・Linux・Intel Mac向けのビルドはありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "TongueType"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "TongueType": "2.0.2"
          },
          {
            "項目": "最終更新",
            "TongueType": "2026年12月19日（リリース2.0.2）"
          },
          {
            "項目": "ライセンス",
            "TongueType": "プロプライエタリ。規約はリバースエンジニアリングを禁止"
          },
          {
            "項目": "システム",
            "TongueType": "macOS 14以降、Apple silicon"
          },
          {
            "項目": "価格",
            "TongueType": "無料プランあり。Proは19.99ドルの買い切り"
          },
          {
            "項目": "音声モデル",
            "TongueType": "Parakeet Ultra（NVIDIA Parakeetベース、変更履歴）"
          },
          {
            "項目": "言語",
            "TongueType": "欧州の25言語"
          },
          {
            "項目": "開発元",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "TongueTypeでできること",
        "content": [
          "**TongueTypeは、話した内容を任意のアプリのカーソル位置に入力し、音声・動画ファイルを文字起こしします。** サイトによれば、ホットキー（既定は右Option）を押しながら話して離すと、前後の大文字小文字やスペースに合わせてテキストがカーソル位置に入ります。",
          "[ファイルのドキュメント](https://tonguetype.app/docs/file-transcription)によれば、WAV、MP3、M4A、AIFF、CAF、FLAC、MOV、MP4、M4V、3GPを読み込み、macOS 15以降では話者を区別し、字幕をSRTまたはWebVTTで保存できます。カスタム語彙で名前や用語を補正でき、変更履歴によれば英語で最もよく動きます。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**TongueTypeはローカル動作です。サイトとプライバシーポリシーによれば、音声モデルはMac上で動き、音声はどこにも送られません。**"
        ],
        "columns": [
          "項目",
          "開発元の説明"
        ],
        "rows": [
          {
            "項目": "音声モデル",
            "開発元の説明": "Parakeet Ultra（NVIDIA Parakeetベース）"
          },
          {
            "項目": "モデルの取得",
            "開発元の説明": "Hugging Faceから初回のみ約630MB"
          },
          {
            "項目": "話者ラベル",
            "開発元の説明": "追加で約22MB、macOS 15以降"
          },
          {
            "項目": "語彙アドオン",
            "開発元の説明": "最初のカスタム語で約105MB"
          },
          {
            "項目": "無料プラン",
            "開発元の説明": "週5分の音声入力。ファイルは先頭10秒まで"
          },
          {
            "項目": "Pro",
            "開発元の説明": "19.99ドル買い切り、最大5台のMac"
          }
        ],
        "note": "価格は2026年12月25日にサイトで確認したもので、変更されることがあります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシー（2026年12月11日発効）によれば、TongueTypeにはバックエンドがなく、音声、テキスト、身元を収集しません。** ネットワーク通信は確認していません。"
        ],
        "items": [
          "ポリシーは、インターネットを使う理由として3つを挙げています。Hugging Faceからのモデルのダウンロード、Proライセンスの認証、Sparkleフレームワークによる更新の確認です。",
          "認証のため、アプリはライセンスキー、認証ID、デバイス名を決済事業者に送るとポリシーは述べています。",
          "iCloudによる設定の同期は既定でオフで、ポリシーによれば同期されるのは設定値だけで、音声や文字起こしは同期されません。",
          "プライバシーポリシーと利用規約はA Beautiful Site, LLCの名前を挙げていますが、住所も国も記載していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueTypeと代替ツール",
        "content": [
          "次の音声入力ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "TongueType",
            "向いている場合": "作り込まれたMacの音声入力アプリがよく、有料のProも許容できる",
            "価格": "無料プランあり、Pro 19.99ドル"
          },
          {
            "ツール": "[MacParakeet](/ja/power-local-llm/macparakeet-review)",
            "向いている場合": "会議の録音もできる無料のMacアプリがよい",
            "価格": "無料、GPL-3.0"
          },
          {
            "ツール": "[Handy](/ja/power-local-llm/handy-review)",
            "向いている場合": "Mac・Windows・Linuxで使える無料のホットキー音声入力がよい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Hex](/ja/power-local-llm/hex-review)",
            "向いている場合": "無料でオープンソースのホットキー音声入力がよい",
            "価格": "無料、MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "TongueTypeは無料ですか？",
            "a": "無料プランがあり、ライブ音声入力は週5分、ファイルは各ファイルの先頭10秒まで文字起こしできます。サイトによれば、Proは19.99ドルの買い切りで最大5台のMacで使えます。"
          },
          {
            "q": "TongueTypeはオフラインで動きますか？",
            "a": "初回のモデルのダウンロード後は、ドキュメントによれば完全にオフラインで動きます。ライセンスの認証と更新の確認ではインターネットを使います。"
          },
          {
            "q": "TongueTypeは日本語・中国語・韓国語に対応していますか？",
            "a": "いいえ。変更履歴によれば、2.0.0以降の音声入力は欧州の25言語に対応し、日本語・中国語・韓国語は利用できなくなりました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "欧州の25言語のいずれかで音声入力し、無料プランの制限か19.99ドルの買い切りProで足りるApple siliconのMacユーザーに向いています。",
          "Intel Mac、日本語・中国語・韓国語での音声入力、ソースコードが必要な人には向きません。認識精度と開発元のプライバシーに関する説明は、ここでは検証していません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[TongueType公式サイト](https://tonguetype.app/) — 製品説明と価格。",
          "[変更履歴](https://tonguetype.app/changelog) — リリース（2026年12月19日付）、モデルと言語の変更。",
          "[はじめに](https://tonguetype.app/docs/getting-started) — 要件とモデルのダウンロード。",
          "[無料とPro](https://tonguetype.app/docs/pro) — プランの制限と価格。",
          "[ファイルの文字起こし](https://tonguetype.app/docs/file-transcription) — 形式、話者ラベル、字幕。",
          "[権限](https://tonguetype.app/docs/permissions) — macOSの各権限の用途。",
          "[プライバシーポリシー](https://tonguetype.app/privacy) — データの流れ（2026年12月11日発効）。",
          "[利用規約](https://tonguetype.app/terms) — ライセンス、返金、開発元。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[MacParakeetレビュー](/ja/power-local-llm/macparakeet-review) — 無料のMac音声入力と会議録音。",
          "[Handyレビュー](/ja/power-local-llm/handy-review) — 3つのOSで使えるホットキー音声入力。",
          "[Hexレビュー](/ja/power-local-llm/hex-review) — オープンソースのホットキー音声入力。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "theme": "Overview & Reference",
    "title": "TongueType: o plano gratuito permite 5 minutos de ditado por semana",
    "seoTitle": "TongueType: o plano grátis permite 5 minutos por semana",
    "intro": "[TongueType](https://tonguetype.app/) é, segundo seu desenvolvedor A Beautiful Site, LLC, um app para Mac na barra de menus para ditado e transcrição de arquivos cujo modelo de voz roda no Mac. Segundo o site, o plano gratuito permite 5 minutos de ditado ao vivo por semana e transcreve só os primeiros 10 segundos de cada arquivo, enquanto o Pro é uma compra única de US$ 19,99. Exige um Mac com Apple silicon e macOS 14 ou posterior. Esta análise se baseia no site, na documentação, no registro de mudanças, na política de privacidade e nos termos; o PromptQuorum não instalou nem testou o TongueType.",
    "metaDescription": "TongueType é um app de ditado para Mac com modelo de voz no dispositivo. Segundo o site, o Grátis permite 5 min por semana e o Pro custa US$ 19,99 uma vez.",
    "twitterDescription": "Análise do TongueType: ditado e transcrição de arquivos no Mac com modelo de voz no dispositivo. O site indica 5 minutos por semana no grátis. Fontes lidas, sem teste.",
    "audience": "Usuários de Mac que querem saber o que o TongueType exige, o que seu plano gratuito permite e o que o desenvolvedor documenta sobre privacidade antes de instalar.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "análise tonguetype",
      "tonguetype ditado mac",
      "ditado offline mac",
      "voz para texto no dispositivo mac",
      "preço tonguetype pro"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O TongueType é um app de barra de menus para Mac que digita o que você diz no cursor e transcreve arquivos de áudio e vídeo, com um modelo de voz que roda no Mac.** **Segundo o site, o plano gratuito permite 5 minutos de ditado ao vivo por semana e o Pro é uma compra única de US$ 19,99.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O TongueType mantém minha voz no meu Mac?",
        "answer": "Segundo a política de privacidade, o áudio é transcrito no Mac e o TongueType não o transmite. O app só se conecta à internet para baixar modelos, ativar uma licença Pro e verificar atualizações.",
        "bullets": [
          "Exige um Mac com Apple silicon e macOS 14 ou posterior; o ditado aceita 25 idiomas europeus.",
          "Última versão lida: 2.0.2, publicada em 19 de dezembro de 2026.",
          "Grátis: 5 minutos de ditado ao vivo por semana; Pro: US$ 19,99 uma vez, até 5 Macs."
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
        "label": "Antes de instalar o TongueType",
        "anchor": "before-you-install"
      },
      {
        "label": "Como obter o TongueType",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o TongueType faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelo e uso local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Privacidade e limites",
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
        "label": "Leitura relacionada",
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
            "text": "O TongueType é um app para Mac que transforma sua fala em texto no cursor e transcreve arquivos de áudio e vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Você segura uma tecla, fala e solta, e o texto aparece no app que está usando; segundo o site, o modelo de voz roda no seu Mac."
          }
        ],
        "items": [
          "Plano gratuito: 5 minutos de ditado ao vivo por semana e os primeiros 10 segundos de cada arquivo; o Pro custa US$ 19,99 uma vez, segundo o site.",
          "Exige um Mac com Apple silicon e macOS 14 ou posterior e um download único do modelo de cerca de 630 MB.",
          "O ditado aceita 25 idiomas europeus; segundo o registro de mudanças, japonês, chinês e coreano foram retirados na versão 2.0.0.",
          "Código fechado; segundo a política de privacidade, não há servidor, análises nem telemetria."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o TongueType",
        "content": "**Confira a exigência de Apple silicon, os idiomas aceitos e os limites do plano gratuito antes de depender do TongueType.**",
        "items": [
          "Hardware: segundo o [guia de início](https://tonguetype.app/docs/getting-started), um Mac com Apple silicon (M1 a M4) e macOS 14 ou posterior; o modelo de voz roda no Neural Engine, que os Macs com Intel não têm.",
          "Primeira execução: o assistente baixa o modelo de voz do Hugging Face, cerca de 630 MB, e precisa de cerca de 650 MB de espaço em disco; depois, segundo a documentação, o TongueType funciona offline.",
          "Idiomas: o ditado aceita 25 idiomas europeus, e segundo o [registro de mudanças](https://tonguetype.app/changelog) japonês, chinês e coreano não estão mais disponíveis e o app não é mais traduzido para eles.",
          "Limites gratuitos: segundo a [página Grátis e Pro](https://tonguetype.app/docs/pro), o ditado ao vivo tem um orçamento semanal de 5 minutos, zerado toda segunda-feira, e a transcrição de arquivos é limitada aos primeiros 10 segundos de cada arquivo.",
          "Permissões: segundo a [página de permissões](https://tonguetype.app/docs/permissions), Microfone e Monitoramento de Entrada são necessários para o ditado ao vivo; Acessibilidade é opcional e, sem ela, o texto vai para a área de transferência para você colar."
        ],
        "note": "Lido em 25 de dezembro de 2026. Requisitos, limites e preços podem mudar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o TongueType",
        "content": [
          "**Baixe a imagem de disco no site e arraste o TongueType para a pasta Aplicativos.** Segundo o registro de mudanças, a versão 2.0.1 passou o download para uma imagem de disco."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://tonguetype.app/)"
          },
          {
            "Item": "Download (2.0.2)",
            "Link": "[Download (2.0.2)](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "Item": "Registro de mudanças",
            "Link": "[Registro de mudanças](https://tonguetype.app/changelog)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://tonguetype.app/docs)"
          },
          {
            "Item": "Grátis e Pro",
            "Link": "[Grátis e Pro](https://tonguetype.app/docs/pro)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://tonguetype.app/privacy)"
          },
          {
            "Item": "Termos de uso",
            "Link": "[Termos de uso](https://tonguetype.app/terms)"
          }
        ],
        "note": "O site oferece apenas um download para Mac; não há versão para Windows, Linux nem Mac com Intel."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "TongueType"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "TongueType": "2.0.2"
          },
          {
            "Atributo": "Última atualização",
            "TongueType": "19 de dezembro de 2026 (versão 2.0.2)"
          },
          {
            "Atributo": "Licença",
            "TongueType": "Proprietária; os termos proíbem engenharia reversa"
          },
          {
            "Atributo": "Sistema",
            "TongueType": "macOS 14 ou posterior, Apple silicon"
          },
          {
            "Atributo": "Preço",
            "TongueType": "Plano gratuito; Pro US$ 19,99 uma vez"
          },
          {
            "Atributo": "Modelo de voz",
            "TongueType": "Parakeet Ultra, baseado no NVIDIA Parakeet (registro)"
          },
          {
            "Atributo": "Idiomas",
            "TongueType": "25 idiomas europeus"
          },
          {
            "Atributo": "Desenvolvedor",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o TongueType faz",
        "content": [
          "**O TongueType digita o que você diz no cursor de qualquer app e transcreve arquivos de áudio e vídeo.** Segundo o site, você segura uma tecla (Option direita por padrão), fala e solta; o texto chega ao cursor, ajustado às maiúsculas e aos espaços ao redor.",
          "Segundo a [documentação de arquivos](https://tonguetype.app/docs/file-transcription), ele lê arquivos WAV, MP3, M4A, AIFF, CAF, FLAC, MOV, MP4, M4V e 3GP, identifica os falantes a partir do macOS 15 e salva legendas em SRT ou WebVTT. Um vocabulário próprio corrige nomes e termos; segundo o registro de mudanças, funciona melhor em inglês."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelo e uso local",
        "content": [
          "**O TongueType é local: segundo o site e a política de privacidade, o modelo de voz roda no Mac e o áudio não é enviado a lugar nenhum.**"
        ],
        "columns": [
          "Item",
          "Segundo o desenvolvedor"
        ],
        "rows": [
          {
            "Item": "Modelo de voz",
            "Segundo o desenvolvedor": "Parakeet Ultra, baseado no NVIDIA Parakeet"
          },
          {
            "Item": "Download do modelo",
            "Segundo o desenvolvedor": "Cerca de 630 MB uma vez, do Hugging Face"
          },
          {
            "Item": "Identificação de falantes",
            "Segundo o desenvolvedor": "Cerca de 22 MB a mais, macOS 15 ou posterior"
          },
          {
            "Item": "Módulo de vocabulário",
            "Segundo o desenvolvedor": "Cerca de 105 MB na primeira palavra própria"
          },
          {
            "Item": "Plano gratuito",
            "Segundo o desenvolvedor": "5 minutos de ditado por semana; arquivos cortados em 10 s"
          },
          {
            "Item": "Pro",
            "Segundo o desenvolvedor": "US$ 19,99 uma vez, até 5 Macs"
          }
        ],
        "note": "Preços lidos no site em 25 de dezembro de 2026; podem mudar. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade (em vigor desde 11 de dezembro de 2026), o TongueType não tem servidor e não coleta áudio, texto nem identidade.** Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "A política cita três motivos para usar a internet: baixar modelos do Hugging Face, ativar a licença Pro e verificar atualizações pelo framework Sparkle.",
          "Para a ativação, a política diz que o app envia uma chave de licença, um ID de ativação e um nome de dispositivo ao provedor de pagamento.",
          "A sincronização de ajustes pelo iCloud vem desativada por padrão e, segundo a política, só valores de ajustes são sincronizados, nunca áudio nem transcrições.",
          "A política de privacidade e os termos citam a A Beautiful Site, LLC, mas não informam endereço nem país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueType e alternativas",
        "content": [
          "Estas ferramentas de ditado também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "TongueType",
            "Escolha se": "Você quer um app de ditado para Mac bem acabado e aceita um Pro pago",
            "Preço": "Plano gratuito; Pro US$ 19,99"
          },
          {
            "Ferramenta": "[MacParakeet](/pt/power-local-llm/macparakeet-review)",
            "Escolha se": "Você quer um app gratuito para Mac que também grave reuniões",
            "Preço": "Grátis; GPL-3.0"
          },
          {
            "Ferramenta": "[Handy](/pt/power-local-llm/handy-review)",
            "Escolha se": "Você quer ditado por atalho gratuito no Mac, Windows ou Linux",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Hex](/pt/power-local-llm/hex-review)",
            "Escolha se": "Você quer ditado por atalho gratuito e de código aberto",
            "Preço": "Grátis; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O TongueType é gratuito?",
            "a": "Há um plano gratuito com 5 minutos de ditado ao vivo por semana e transcrição dos primeiros 10 segundos de cada arquivo. O Pro custa US$ 19,99 uma vez para até 5 Macs, segundo o site."
          },
          {
            "q": "O TongueType funciona offline?",
            "a": "Depois do download único do modelo, segundo a documentação, o TongueType funciona totalmente offline. A ativação da licença e a verificação de atualizações usam a internet."
          },
          {
            "q": "O TongueType aceita japonês, chinês ou coreano?",
            "a": "Não. Segundo o registro de mudanças, o ditado aceita 25 idiomas europeus desde a versão 2.0.0, e japonês, chinês e coreano não estão mais disponíveis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O TongueType serve a usuários de Mac com Apple silicon que ditam em um dos 25 idiomas europeus e convivem bem com os limites gratuitos ou com um Pro de US$ 19,99 em compra única.",
          "Não serve para Macs com Intel, ditado em japonês, chinês ou coreano, nem para quem precisa do código-fonte. A precisão e as afirmações de privacidade do desenvolvedor não foram testadas aqui."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do TongueType](https://tonguetype.app/) — descrição do produto e preços.",
          "[Registro de mudanças](https://tonguetype.app/changelog) — versões, datado de 19 de dezembro de 2026, mudanças de modelo e idiomas.",
          "[Primeiros passos](https://tonguetype.app/docs/getting-started) — requisitos e download do modelo.",
          "[Grátis e Pro](https://tonguetype.app/docs/pro) — limites e preço dos planos.",
          "[Transcrever arquivos](https://tonguetype.app/docs/file-transcription) — formatos, falantes e legendas.",
          "[Permissões](https://tonguetype.app/docs/permissions) — para que serve cada permissão do macOS.",
          "[Política de privacidade](https://tonguetype.app/privacy) — fluxo de dados, em vigor desde 11 de dezembro de 2026.",
          "[Termos de uso](https://tonguetype.app/terms) — licença, reembolsos e desenvolvedor."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do MacParakeet](/pt/power-local-llm/macparakeet-review) — ditado gratuito no Mac e gravação de reuniões.",
          "[Análise do Handy](/pt/power-local-llm/handy-review) — ditado por atalho em três sistemas.",
          "[Análise do Hex](/pt/power-local-llm/hex-review) — ditado de código aberto por atalho.",
          "[Diretório de aplicativos de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "Overview & Reference",
    "title": "مراجعة TongueType: الخطة المجانية تتيح 5 دقائق إملاء أسبوعياً",
    "seoTitle": "مراجعة TongueType: الخطة المجانية 5 دقائق إملاء أسبوعياً",
    "intro": "يُعدّ [TongueType](https://tonguetype.app/) تطبيق Mac في شريط القوائم للإملاء الصوتي ونسخ الملفات، بحسب مطوّره A Beautiful Site, LLC، ويشغّل نموذج الكلام على الجهاز نفسه. وبحسب الموقع، تتيح الخطة المجانية 5 دقائق من الإملاء المباشر أسبوعياً وتنسخ أول 10 ثوانٍ فقط من كل ملف، بينما Pro عملية شراء لمرة واحدة بسعر 19.99 دولاراً. يتطلب جهاز Mac بشريحة Apple ونظام macOS 14 أو أحدث. تستند هذه المراجعة إلى الموقع ووثائقه وسجل التغييرات وسياسة الخصوصية والشروط؛ ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "TongueType تطبيق إملاء لنظام Mac يشغّل نموذج الكلام على الجهاز. بحسب موقعه تتيح الخطة المجانية 5 دقائق أسبوعياً وPro بـ 19.99 دولاراً مرة واحدة.",
    "twitterDescription": "مراجعة TongueType: إملاء ونسخ ملفات على Mac بنموذج كلام على الجهاز. يذكر موقعه 5 دقائق أسبوعياً في الخطة المجانية. المصادر مقروءة دون اختبار.",
    "audience": "مستخدمو Mac الذين يريدون معرفة ما يتطلبه TongueType وما تتيحه خطته المجانية وما يوثّقه المطوّر عن الخصوصية قبل التثبيت.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "مراجعة tonguetype",
      "tonguetype إملاء mac",
      "إملاء دون اتصال mac",
      "تحويل الكلام إلى نص على الجهاز mac",
      "سعر tonguetype pro"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**TongueType تطبيق في شريط قوائم Mac يكتب ما تقوله عند المؤشر وينسخ ملفات الصوت والفيديو بنموذج كلام يعمل على الجهاز.** **بحسب موقعه، تتيح الخطة المجانية 5 دقائق من الإملاء المباشر أسبوعياً، وPro عملية شراء لمرة واحدة بسعر 19.99 دولاراً.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي TongueType صوتي على جهاز Mac؟",
        "answer": "بحسب سياسة الخصوصية، يُنسخ الصوت على الجهاز ولا ينقله TongueType. ولا يتصل التطبيق بالإنترنت إلا لتنزيل النماذج وتفعيل ترخيص Pro وفحص التحديثات.",
        "bullets": [
          "يتطلب Mac بشريحة Apple ونظام macOS 14 أو أحدث؛ ويدعم الإملاء 25 لغة أوروبية.",
          "آخر إصدار قُرئ: 2.0.2 المنشور في 19 ديسمبر 2026.",
          "المجاني: 5 دقائق إملاء مباشر أسبوعياً؛ Pro: 19.99 دولاراً مرة واحدة، حتى 5 أجهزة Mac."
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
        "label": "قبل تثبيت TongueType",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على TongueType",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله TongueType",
        "anchor": "what-is"
      },
      {
        "label": "النموذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
      },
      {
        "label": "الخصوصية والحدود",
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
            "text": "TongueType تطبيق لنظام Mac يحوّل كلامك إلى نص عند المؤشر وينسخ ملفات الصوت والفيديو."
          },
          {
            "type": "plain-terms",
            "text": "تضغط مفتاحاً مع الاستمرار وتتكلم ثم تترك، فيظهر النص في التطبيق الذي تستخدمه؛ وبحسب الموقع يعمل نموذج الكلام على جهاز Mac لديك."
          }
        ],
        "items": [
          "الخطة المجانية: 5 دقائق إملاء مباشر أسبوعياً وأول 10 ثوانٍ من كل ملف؛ وPro بـ 19.99 دولاراً مرة واحدة بحسب الموقع.",
          "يتطلب Mac بشريحة Apple ونظام macOS 14 أو أحدث وتنزيلاً لمرة واحدة للنموذج بنحو 630 ميجابايت.",
          "يدعم الإملاء 25 لغة أوروبية؛ وبحسب سجل التغييرات أُزيلت اليابانية والصينية والكورية في الإصدار 2.0.0.",
          "مغلق المصدر؛ وتقول سياسة الخصوصية إنه لا يوجد خادم خلفي ولا تحليلات ولا قياس عن بُعد."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت TongueType",
        "content": "**تحقّق من متطلب شريحة Apple واللغات المدعومة وحدود الخطة المجانية قبل أن تعتمد على TongueType.**",
        "items": [
          "العتاد: بحسب [دليل البدء](https://tonguetype.app/docs/getting-started) جهاز Mac بشريحة Apple (من M1 إلى M4) ونظام macOS 14 أو أحدث؛ ويعمل نموذج الكلام على Neural Engine الذي تفتقر إليه أجهزة Mac بمعالج Intel.",
          "التشغيل الأول: ينزّل معالج الإعداد نموذج الكلام من Hugging Face بنحو 630 ميجابايت ويحتاج إلى نحو 650 ميجابايت من مساحة القرص؛ وبعد ذلك يعمل TongueType دون اتصال بحسب الوثائق.",
          "اللغات: يدعم الإملاء 25 لغة أوروبية، وبحسب [سجل التغييرات](https://tonguetype.app/changelog) لم تعد اليابانية والصينية والكورية متاحة ولم يعد التطبيق مترجماً إليها.",
          "حدود المجاني: بحسب [صفحة المجاني وPro](https://tonguetype.app/docs/pro) للإملاء المباشر رصيد أسبوعي قدره 5 دقائق يُعاد ضبطه كل إثنين، ونسخ الملفات محدود بأول 10 ثوانٍ من كل ملف.",
          "الأذونات: بحسب [صفحة الأذونات](https://tonguetype.app/docs/permissions) يلزم الميكروفون ومراقبة الإدخال للإملاء المباشر؛ وإذن إمكانية الوصول اختياري، وبدونه يذهب النص إلى الحافظة لتلصقه بنفسك."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. قد تتغير المتطلبات والحدود والأسعار."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على TongueType",
        "content": [
          "**نزّل صورة القرص من الموقع واسحب TongueType إلى مجلد التطبيقات.** وبحسب سجل التغييرات حوّل الإصدار 2.0.1 التنزيل إلى صورة قرص."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[الموقع](https://tonguetype.app/)"
          },
          {
            "البند": "التنزيل (2.0.2)",
            "الرابط": "[التنزيل (2.0.2)](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "البند": "سجل التغييرات",
            "الرابط": "[سجل التغييرات](https://tonguetype.app/changelog)"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[الوثائق](https://tonguetype.app/docs)"
          },
          {
            "البند": "المجاني وPro",
            "الرابط": "[المجاني وPro](https://tonguetype.app/docs/pro)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://tonguetype.app/privacy)"
          },
          {
            "البند": "شروط الاستخدام",
            "الرابط": "[شروط الاستخدام](https://tonguetype.app/terms)"
          }
        ],
        "note": "يعرض الموقع تنزيلاً لنظام Mac فقط، ولا يوفّر نسخة لـ Windows أو Linux أو Mac بمعالج Intel."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "TongueType"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "TongueType": "2.0.2"
          },
          {
            "السمة": "آخر تحديث",
            "TongueType": "19 ديسمبر 2026 (الإصدار 2.0.2)"
          },
          {
            "السمة": "الترخيص",
            "TongueType": "مملوك؛ وتمنع الشروط الهندسة العكسية"
          },
          {
            "السمة": "النظام",
            "TongueType": "macOS 14 أو أحدث، شريحة Apple"
          },
          {
            "السمة": "السعر",
            "TongueType": "خطة مجانية؛ وPro بـ 19.99 دولاراً مرة واحدة"
          },
          {
            "السمة": "نموذج الكلام",
            "TongueType": "Parakeet Ultra المبني على NVIDIA Parakeet (سجل التغييرات)"
          },
          {
            "السمة": "اللغات",
            "TongueType": "25 لغة أوروبية"
          },
          {
            "السمة": "المطوّر",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله TongueType",
        "content": [
          "**يكتب TongueType ما تقوله عند مؤشر أي تطبيق وينسخ ملفات الصوت والفيديو.** بحسب الموقع تضغط مفتاحاً مع الاستمرار (Option الأيمن افتراضياً) وتتكلم ثم تترك؛ فيصل النص إلى المؤشر متوافقاً مع حالة الأحرف والمسافات المحيطة.",
          "بحسب [وثائق الملفات](https://tonguetype.app/docs/file-transcription) يقرأ ملفات WAV وMP3 وM4A وAIFF وCAF وFLAC وMOV وMP4 وM4V و3GP، ويميّز المتحدثين بدءاً من macOS 15، ويحفظ الترجمات النصية بصيغة SRT أو WebVTT. ويصحّح المفردات المخصصة الأسماء والمصطلحات؛ وبحسب سجل التغييرات يعمل بأفضل صورة مع الإنجليزية."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النموذج والاستخدام المحلي",
        "content": [
          "**TongueType محلي: بحسب الموقع وسياسة الخصوصية يعمل نموذج الكلام على Mac ولا يُرسل الصوت إلى أي مكان.**"
        ],
        "columns": [
          "البند",
          "ما يقوله المطوّر"
        ],
        "rows": [
          {
            "البند": "نموذج الكلام",
            "ما يقوله المطوّر": "Parakeet Ultra المبني على NVIDIA Parakeet"
          },
          {
            "البند": "تنزيل النموذج",
            "ما يقوله المطوّر": "نحو 630 ميجابايت مرة واحدة من Hugging Face"
          },
          {
            "البند": "تمييز المتحدثين",
            "ما يقوله المطوّر": "نحو 22 ميجابايت إضافية، macOS 15 أو أحدث"
          },
          {
            "البند": "إضافة المفردات",
            "ما يقوله المطوّر": "نحو 105 ميجابايت عند أول كلمة مخصصة"
          },
          {
            "البند": "الخطة المجانية",
            "ما يقوله المطوّر": "5 دقائق إملاء أسبوعياً؛ والملفات تُقتطع عند 10 ثوانٍ"
          },
          {
            "البند": "Pro",
            "ما يقوله المطوّر": "19.99 دولاراً مرة واحدة، حتى 5 أجهزة Mac"
          }
        ],
        "note": "قُرئت الأسعار من الموقع في 25 ديسمبر 2026 وقد تتغير."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب سياسة الخصوصية (سارية من 11 ديسمبر 2026) لا يملك TongueType خادماً خلفياً ولا يجمع الصوت أو النص أو الهوية.** لم نفحص حركة الشبكة."
        ],
        "items": [
          "تذكر السياسة ثلاثة أسباب لاستخدام الإنترنت: تنزيل النماذج من Hugging Face، وتفعيل ترخيص Pro، وفحص التحديثات عبر إطار Sparkle.",
          "وعند التفعيل تقول السياسة إن التطبيق يرسل مفتاح الترخيص ومعرّف التفعيل واسم الجهاز إلى مزوّد الدفع.",
          "مزامنة الإعدادات عبر iCloud متوقفة افتراضياً، وبحسب السياسة لا تُزامَن إلا قيم الإعدادات، ولا يُزامَن الصوت ولا النسخ النصية أبداً.",
          "تذكر سياسة الخصوصية والشروط اسم A Beautiful Site, LLC لكنهما لا تعطيان عنواناً ولا بلداً."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueType والبدائل",
        "content": [
          "أدوات الإملاء التالية موجودة أيضاً في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "TongueType",
            "اخترها عندما": "تريد تطبيق إملاء متقناً لنظام Mac وتقبل خطة Pro مدفوعة",
            "السعر": "خطة مجانية؛ Pro بـ 19.99 دولاراً"
          },
          {
            "الأداة": "[MacParakeet](/ar/power-local-llm/macparakeet-review)",
            "اخترها عندما": "تريد تطبيق Mac مجانياً يسجّل الاجتماعات أيضاً",
            "السعر": "مجاني؛ GPL-3.0"
          },
          {
            "الأداة": "[Handy](/ar/power-local-llm/handy-review)",
            "اخترها عندما": "تريد إملاءً بالضغط على مفتاح مجاناً على Mac أو Windows أو Linux",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Hex](/ar/power-local-llm/hex-review)",
            "اخترها عندما": "تريد إملاءً بالضغط على مفتاح مجانياً ومفتوح المصدر",
            "السعر": "مجاني؛ MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل TongueType مجاني؟",
            "a": "توجد خطة مجانية بـ 5 دقائق إملاء مباشر أسبوعياً ونسخ أول 10 ثوانٍ من كل ملف. وPro بـ 19.99 دولاراً مرة واحدة لما يصل إلى 5 أجهزة Mac بحسب الموقع."
          },
          {
            "q": "هل يعمل TongueType دون اتصال؟",
            "a": "بعد التنزيل الأول للنموذج، يعمل TongueType دون اتصال تماماً بحسب الوثائق. ويستخدم تفعيل الترخيص وفحص التحديثات الإنترنت."
          },
          {
            "q": "هل يدعم TongueType اليابانية أو الصينية أو الكورية؟",
            "a": "لا. بحسب سجل التغييرات يدعم الإملاء منذ الإصدار 2.0.0 خمساً وعشرين لغة أوروبية، ولم تعد اليابانية والصينية والكورية متاحة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب TongueType مستخدمي Mac بشريحة Apple الذين يملون بإحدى اللغات الأوروبية الخمس والعشرين ويرضون بحدود الخطة المجانية أو بخطة Pro بـ 19.99 دولاراً مرة واحدة.",
          "ولا يناسب أجهزة Mac بمعالج Intel ولا الإملاء باليابانية أو الصينية أو الكورية ولا من يحتاجون إلى الشيفرة المصدرية. لم تُختبر هنا دقة التعرف ولا أقوال المطوّر عن الخصوصية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع TongueType](https://tonguetype.app/) — وصف المنتج والأسعار.",
          "[سجل التغييرات](https://tonguetype.app/changelog) — الإصدارات بتاريخ 19 ديسمبر 2026 وتغييرات النموذج واللغات.",
          "[البدء](https://tonguetype.app/docs/getting-started) — المتطلبات وتنزيل النموذج.",
          "[المجاني وPro](https://tonguetype.app/docs/pro) — حدود الخطط وسعرها.",
          "[نسخ الملفات](https://tonguetype.app/docs/file-transcription) — الصيغ وتمييز المتحدثين والترجمات النصية.",
          "[الأذونات](https://tonguetype.app/docs/permissions) — وظيفة كل إذن في macOS.",
          "[سياسة الخصوصية](https://tonguetype.app/privacy) — تدفق البيانات، سارية من 11 ديسمبر 2026.",
          "[شروط الاستخدام](https://tonguetype.app/terms) — الترخيص والاسترداد والمطوّر."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة MacParakeet](/ar/power-local-llm/macparakeet-review) — إملاء مجاني على Mac وتسجيل الاجتماعات.",
          "[مراجعة Handy](/ar/power-local-llm/handy-review) — إملاء بالضغط على مفتاح على ثلاثة أنظمة.",
          "[مراجعة Hex](/ar/power-local-llm/hex-review) — إملاء مفتوح المصدر بالضغط على مفتاح.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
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
    "theme": "Overview & Reference",
    "title": "TongueType 评测：免费版每周仅 5 分钟听写",
    "seoTitle": "TongueType：免费版每周仅 5 分钟听写，不支持中文",
    "intro": "[TongueType](https://tonguetype.app/) 据其开发者 A Beautiful Site, LLC 介绍，是一款常驻菜单栏的 Mac 听写与文件转写应用，语音模型在 Mac 上运行。据官网，免费版每周提供 5 分钟实时听写，文件只转写每个文件的前 10 秒；Pro 为 19.99 美元一次性购买。它需要 Apple 芯片的 Mac 和 macOS 14 或更高版本。本评测依据官网、文档、更新日志、隐私政策和使用条款；PromptQuorum 未安装或测试过 TongueType。",
    "metaDescription": "TongueType 是在设备端运行语音模型的 Mac 听写应用。据官网，免费版每周 5 分钟，Pro 一次性 19.99 美元；据更新日志，不支持中文听写。",
    "twitterDescription": "TongueType 评测：在设备端运行语音模型的 Mac 听写与转写。据官网免费版每周 5 分钟；据更新日志不支持中文。已读来源，未实测。",
    "audience": "想在安装前了解 TongueType 有哪些要求、免费版能做什么、开发者就隐私记录了什么的 Mac 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "tonguetype 评测",
      "tonguetype mac 听写",
      "离线听写 mac",
      "设备端语音转文字 mac",
      "tonguetype pro 价格"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**TongueType 是一款常驻菜单栏的 Mac 应用，可把你说的话输入到光标处，并转写音频和视频文件，语音模型在 Mac 上运行。** **据官网，免费版每周提供 5 分钟实时听写，Pro 为 19.99 美元一次性购买。**",
    "quickAnswerTop": {
      "zh": {
        "question": "TongueType 会把我的语音留在我的 Mac 上吗？",
        "answer": "据其隐私政策，音频在 Mac 上转写，TongueType 不会传输。应用只会为下载模型、激活 Pro 许可证和检查更新而联网。",
        "bullets": [
          "需要 Apple 芯片的 Mac 和 macOS 14 或更高版本；听写支持 25 种欧洲语言。",
          "已读最新版本：2.0.2，发布于 2026 年 12 月 19 日。",
          "免费版：每周 5 分钟实时听写；Pro：一次性 19.99 美元，最多 5 台 Mac。"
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
        "label": "安装 TongueType 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 TongueType",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "TongueType 的功能",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "隐私与限制",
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
            "text": "TongueType 是一款 Mac 应用，可把你的语音变成光标处的文字，并转写音频和视频文件。"
          },
          {
            "type": "plain-terms",
            "text": "按住快捷键、说话、松开，文字就会出现在你正在使用的应用里；据官网，语音模型在你的 Mac 上运行。"
          }
        ],
        "items": [
          "免费版每周 5 分钟实时听写，文件只转写前 10 秒；据官网，Pro 为 19.99 美元一次性购买。",
          "需要 Apple 芯片的 Mac、macOS 14 或更高版本，以及一次性下载约 630 MB 的模型。",
          "听写支持 25 种欧洲语言；据更新日志，日语、中文和韩语已在 2.0.0 中移除。",
          "闭源；隐私政策称没有后端、分析或遥测。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 TongueType 之前",
        "content": "**在依赖 TongueType 之前，请先确认 Apple 芯片要求、支持的语言和免费版的限制。**",
        "items": [
          "硬件：据[入门指南](https://tonguetype.app/docs/getting-started)，需要 Apple 芯片的 Mac（M1 至 M4）和 macOS 14 或更高版本；语音模型在神经网络引擎上运行，Intel Mac 没有该引擎。",
          "首次运行：设置向导会从 Hugging Face 下载约 630 MB 的语音模型，并需要约 650 MB 磁盘空间；此后据文档，TongueType 可离线工作。",
          "语言：听写支持 25 种欧洲语言，据[更新日志](https://tonguetype.app/changelog)，日语、中文和韩语已不再可用，应用也不再提供这些语言的翻译。",
          "免费版限制：据[免费版与 Pro 页面](https://tonguetype.app/docs/pro)，实时听写每周有 5 分钟额度，每周一重置，文件转写限于每个文件的前 10 秒。",
          "权限：据[权限页面](https://tonguetype.app/docs/permissions)，实时听写需要麦克风和输入监控；辅助功能为可选，不授权时文字会进入剪贴板，需要你自己粘贴。"
        ],
        "note": "阅读于 2026 年 12 月 25 日。要求、限制和价格可能变化。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 TongueType",
        "content": [
          "**从官网下载磁盘映像，并把 TongueType 拖到“应用程序”文件夹。** 据更新日志，2.0.1 起改为以磁盘映像下载。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://tonguetype.app/)"
          },
          {
            "项目": "下载（2.0.2）",
            "链接": "[下载（2.0.2）](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "项目": "更新日志",
            "链接": "[更新日志](https://tonguetype.app/changelog)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://tonguetype.app/docs)"
          },
          {
            "项目": "免费版与 Pro",
            "链接": "[免费版与 Pro](https://tonguetype.app/docs/pro)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://tonguetype.app/privacy)"
          },
          {
            "项目": "使用条款",
            "链接": "[使用条款](https://tonguetype.app/terms)"
          }
        ],
        "note": "官网只提供 Mac 下载，没有 Windows、Linux 或 Intel Mac 版本。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "TongueType"
        ],
        "rows": [
          {
            "属性": "版本",
            "TongueType": "2.0.2"
          },
          {
            "属性": "最后更新",
            "TongueType": "2026 年 12 月 19 日（发布 2.0.2）"
          },
          {
            "属性": "许可证",
            "TongueType": "专有；条款禁止逆向工程"
          },
          {
            "属性": "系统",
            "TongueType": "macOS 14 或更高版本，Apple 芯片"
          },
          {
            "属性": "价格",
            "TongueType": "免费版；Pro 一次性 19.99 美元"
          },
          {
            "属性": "语音模型",
            "TongueType": "Parakeet Ultra，基于 NVIDIA Parakeet（更新日志）"
          },
          {
            "属性": "语言",
            "TongueType": "25 种欧洲语言"
          },
          {
            "属性": "开发者",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "TongueType 的功能",
        "content": [
          "**TongueType 会把你说的话输入到任意应用的光标处，并转写音频和视频文件。** 据官网，按住快捷键（默认右 Option）说话再松开，文字会出现在光标处，并匹配周围的大小写和空格。",
          "据[文件文档](https://tonguetype.app/docs/file-transcription)，它可读取 WAV、MP3、M4A、AIFF、CAF、FLAC、MOV、MP4、M4V 和 3GP 文件，在 macOS 15 或更高版本上区分说话人，并把字幕保存为 SRT 或 WebVTT。自定义词汇可纠正人名和术语；据更新日志，它在英语下效果最好。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**TongueType 是本地运行的：据官网和隐私政策，语音模型在 Mac 上运行，音频不会发送到任何地方。**"
        ],
        "columns": [
          "项目",
          "开发者说明"
        ],
        "rows": [
          {
            "项目": "语音模型",
            "开发者说明": "Parakeet Ultra，基于 NVIDIA Parakeet"
          },
          {
            "项目": "模型下载",
            "开发者说明": "仅一次，约 630 MB，来自 Hugging Face"
          },
          {
            "项目": "说话人标签",
            "开发者说明": "额外约 22 MB，需 macOS 15 或更高版本"
          },
          {
            "项目": "词汇附加模型",
            "开发者说明": "添加首个自定义词时约 105 MB"
          },
          {
            "项目": "免费版",
            "开发者说明": "每周 5 分钟听写；文件只转写前 10 秒"
          },
          {
            "项目": "Pro",
            "开发者说明": "一次性 19.99 美元，最多 5 台 Mac"
          }
        ],
        "note": "价格读取自官网，日期为 2026 年 12 月 25 日，可能变化。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据其隐私政策（2026 年 12 月 11 日生效），TongueType 没有后端，不收集音频、文字或身份信息。** 我们没有检查网络流量。"
        ],
        "items": [
          "政策列出三种联网原因：从 Hugging Face 下载模型、激活 Pro 许可证，以及通过 Sparkle 框架检查更新。",
          "激活时，政策称应用会向支付服务商发送许可证密钥、激活 ID 和设备名称。",
          "通过 iCloud 同步设置默认关闭，据政策只同步设置值，绝不同步音频或转写内容。",
          "隐私政策和使用条款都写明 A Beautiful Site, LLC，但没有给出地址或国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueType 与替代方案",
        "content": [
          "以下听写工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "TongueType",
            "适合场景": "想要精致的 Mac 听写应用，并接受付费 Pro",
            "价格": "免费版；Pro 19.99 美元"
          },
          {
            "工具": "[MacParakeet](/zh/power-local-llm/macparakeet-review)",
            "适合场景": "想要同时能录制会议的免费 Mac 应用",
            "价格": "免费；GPL-3.0"
          },
          {
            "工具": "[Handy](/zh/power-local-llm/handy-review)",
            "适合场景": "想在 Mac、Windows 或 Linux 上用免费的按键听写",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Hex](/zh/power-local-llm/hex-review)",
            "适合场景": "想要免费开源的按键听写",
            "价格": "免费；MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "TongueType 免费吗？",
            "a": "有免费版，每周 5 分钟实时听写，文件只转写前 10 秒。据官网，Pro 为 19.99 美元一次性购买，最多可用于 5 台 Mac。"
          },
          {
            "q": "TongueType 能离线使用吗？",
            "a": "据文档，一次性下载模型后，TongueType 可完全离线工作。许可证激活和检查更新需要联网。"
          },
          {
            "q": "TongueType 支持日语、中文或韩语吗？",
            "a": "不支持。据更新日志，自 2.0.0 起听写支持 25 种欧洲语言，日语、中文和韩语已不再可用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "TongueType 适合用 25 种欧洲语言之一听写、能接受免费版限制或一次性 19.99 美元 Pro 的 Apple 芯片 Mac 用户。",
          "它不适合 Intel Mac、需要日语、中文或韩语听写的用户，也不适合需要源代码的读者。识别准确度和开发者关于隐私的说法，本文均未测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[TongueType 官网](https://tonguetype.app/) — 产品介绍和价格。",
          "[更新日志](https://tonguetype.app/changelog) — 发布版本，日期为 2026 年 12 月 19 日，模型和语言变更。",
          "[入门指南](https://tonguetype.app/docs/getting-started) — 要求和模型下载。",
          "[免费版与 Pro](https://tonguetype.app/docs/pro) — 套餐限制和价格。",
          "[转写文件](https://tonguetype.app/docs/file-transcription) — 格式、说话人标签和字幕。",
          "[权限](https://tonguetype.app/docs/permissions) — 每项 macOS 权限的用途。",
          "[隐私政策](https://tonguetype.app/privacy) — 数据流向，2026 年 12 月 11 日生效。",
          "[使用条款](https://tonguetype.app/terms) — 许可证、退款和开发者。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[MacParakeet 评测](/zh/power-local-llm/macparakeet-review) — 免费的 Mac 听写和会议录制。",
          "[Handy 评测](/zh/power-local-llm/handy-review) — 三个系统上的按键听写。",
          "[Hex 评测](/zh/power-local-llm/hex-review) — 开源的按键听写。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "theme": "Overview & Reference",
    "title": "TongueType 리뷰: 무료 플랜은 주 5분 받아쓰기",
    "seoTitle": "TongueType: 무료 플랜은 주 5분 받아쓰기, 한국어 미지원",
    "intro": "[TongueType](https://tonguetype.app/)은 개발사 A Beautiful Site, LLC에 따르면 음성 모델을 Mac에서 실행하는 메뉴 막대 상주형 받아쓰기·파일 전사 앱입니다. 웹사이트에 따르면 무료 플랜은 실시간 받아쓰기를 주 5분 허용하고 파일은 각 파일의 처음 10초만 전사하며, Pro는 19.99달러 일회성 구매입니다. Apple 실리콘 Mac과 macOS 14 이상이 필요합니다. 이 리뷰는 웹사이트, 문서, 변경 기록, 개인정보 처리방침, 이용 약관을 바탕으로 하며 PromptQuorum은 TongueType을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "TongueType은 음성 모델을 기기에서 실행하는 Mac 받아쓰기 앱입니다. 사이트에 따르면 무료는 주 5분, Pro는 19.99달러 일회성이며 변경 기록상 한국어는 미지원입니다.",
    "twitterDescription": "TongueType 리뷰: 기기 내 음성 모델을 쓰는 Mac 받아쓰기·전사. 사이트는 무료 주 5분, 변경 기록상 한국어는 미지원. 출처 확인, 미테스트.",
    "audience": "설치 전에 TongueType이 무엇을 요구하고 무료 플랜으로 무엇을 할 수 있으며 개발사가 개인정보에 대해 무엇을 문서화했는지 알고 싶은 Mac 사용자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tonguetype review",
    "targetKeywords": [
      "tonguetype 리뷰",
      "tonguetype mac 받아쓰기",
      "오프라인 받아쓰기 mac",
      "기기 내 음성 인식 mac",
      "tonguetype pro 가격"
    ],
    "current_models_mentioned": [
      "Parakeet Ultra",
      "NVIDIA Parakeet"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**TongueType은 말한 내용을 커서 위치에 입력하고 오디오·비디오 파일을 전사하는 메뉴 막대 상주형 Mac 앱으로, 음성 모델은 Mac에서 실행됩니다.** **웹사이트에 따르면 무료 플랜은 실시간 받아쓰기를 주 5분 허용하고 Pro는 19.99달러 일회성 구매입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "TongueType은 내 음성을 Mac에 남겨 두나요?",
        "answer": "개인정보 처리방침에 따르면 오디오는 Mac에서 전사되며 TongueType은 이를 전송하지 않습니다. 앱은 모델 다운로드, Pro 라이선스 활성화, 업데이트 확인을 위해서만 인터넷에 연결합니다.",
        "bullets": [
          "Apple 실리콘 Mac과 macOS 14 이상이 필요하며, 받아쓰기는 유럽 25개 언어를 지원합니다.",
          "확인한 최신 릴리스: 2.0.2(2026년 12월 19일 공개).",
          "무료: 실시간 받아쓰기 주 5분. Pro: 19.99달러 일회성, 최대 5대의 Mac."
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
        "label": "TongueType 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "TongueType 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "TongueType이 하는 일",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "TongueType은 말을 커서 위치의 텍스트로 바꾸고 오디오·비디오 파일을 전사하는 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누른 채 말하고 놓으면 쓰고 있는 앱에 텍스트가 들어갑니다. 웹사이트에 따르면 음성 모델은 내 Mac에서 실행됩니다."
          }
        ],
        "items": [
          "무료 플랜은 실시간 받아쓰기 주 5분, 파일은 처음 10초만. 웹사이트에 따르면 Pro는 19.99달러 일회성입니다.",
          "Apple 실리콘 Mac, macOS 14 이상, 약 630MB 모델의 최초 다운로드가 필요합니다.",
          "받아쓰기는 유럽 25개 언어를 지원하며, 변경 기록에 따르면 일본어·중국어·한국어는 2.0.0에서 빠졌습니다.",
          "비공개 소스이며, 개인정보 처리방침은 백엔드·분석·텔레메트리가 없다고 밝힙니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TongueType 설치 전에",
        "content": "**TongueType에 의존하기 전에 Apple 실리콘 요건, 지원 언어, 무료 플랜의 제한을 확인하세요.**",
        "items": [
          "하드웨어: [시작 가이드](https://tonguetype.app/docs/getting-started)에 따르면 Apple 실리콘 Mac(M1~M4)과 macOS 14 이상이 필요합니다. 음성 모델은 Intel Mac에 없는 Neural Engine에서 실행됩니다.",
          "첫 실행: 설정 마법사가 Hugging Face에서 약 630MB의 음성 모델을 내려받으며 약 650MB의 디스크 공간이 필요합니다. 그 후에는 문서에 따르면 오프라인으로 동작합니다.",
          "언어: 받아쓰기는 유럽 25개 언어를 지원하며, [변경 기록](https://tonguetype.app/changelog)에 따르면 일본어·중국어·한국어는 더 이상 쓸 수 없고 앱도 이 언어들로 번역되지 않습니다.",
          "무료 제한: [무료와 Pro 페이지](https://tonguetype.app/docs/pro)에 따르면 실시간 받아쓰기에는 매주 월요일 초기화되는 주 5분의 한도가 있고, 파일 전사는 각 파일의 처음 10초로 제한됩니다.",
          "권한: [권한 페이지](https://tonguetype.app/docs/permissions)에 따르면 실시간 받아쓰기에는 마이크와 입력 모니터링이 필요합니다. 손쉬운 사용은 선택이며, 허용하지 않으면 텍스트가 클립보드로 들어가 직접 붙여 넣어야 합니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 요구 사항, 제한, 가격은 바뀔 수 있습니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "TongueType 받기",
        "content": [
          "**웹사이트에서 디스크 이미지를 내려받아 TongueType을 응용 프로그램 폴더로 끌어다 놓으세요.** 변경 기록에 따르면 2.0.1부터 다운로드가 디스크 이미지로 바뀌었습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://tonguetype.app/)"
          },
          {
            "항목": "다운로드(2.0.2)",
            "링크": "[다운로드(2.0.2)](https://downloads.abeautifulsite.net/tonguetype/TongueType-2.0.2.dmg)"
          },
          {
            "항목": "변경 기록",
            "링크": "[변경 기록](https://tonguetype.app/changelog)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://tonguetype.app/docs)"
          },
          {
            "항목": "무료와 Pro",
            "링크": "[무료와 Pro](https://tonguetype.app/docs/pro)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://tonguetype.app/privacy)"
          },
          {
            "항목": "이용 약관",
            "링크": "[이용 약관](https://tonguetype.app/terms)"
          }
        ],
        "note": "웹사이트에는 Mac 다운로드만 있으며 Windows, Linux, Intel Mac용 빌드는 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "TongueType"
        ],
        "rows": [
          {
            "항목": "버전",
            "TongueType": "2.0.2"
          },
          {
            "항목": "마지막 업데이트",
            "TongueType": "2026년 12월 19일(릴리스 2.0.2)"
          },
          {
            "항목": "라이선스",
            "TongueType": "독점. 약관이 리버스 엔지니어링을 금지"
          },
          {
            "항목": "시스템",
            "TongueType": "macOS 14 이상, Apple 실리콘"
          },
          {
            "항목": "가격",
            "TongueType": "무료 플랜 있음, Pro는 19.99달러 일회성"
          },
          {
            "항목": "음성 모델",
            "TongueType": "Parakeet Ultra(NVIDIA Parakeet 기반, 변경 기록)"
          },
          {
            "항목": "언어",
            "TongueType": "유럽 25개 언어"
          },
          {
            "항목": "개발사",
            "TongueType": "A Beautiful Site, LLC"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "TongueType이 하는 일",
        "content": [
          "**TongueType은 말한 내용을 모든 앱의 커서 위치에 입력하고 오디오·비디오 파일을 전사합니다.** 웹사이트에 따르면 단축키(기본은 오른쪽 Option)를 누른 채 말하고 놓으면, 주변의 대소문자와 띄어쓰기에 맞춰 커서 위치에 텍스트가 들어갑니다.",
          "[파일 문서](https://tonguetype.app/docs/file-transcription)에 따르면 WAV, MP3, M4A, AIFF, CAF, FLAC, MOV, MP4, M4V, 3GP 파일을 읽고, macOS 15 이상에서는 화자를 구분하며, 자막을 SRT나 WebVTT로 저장합니다. 사용자 어휘는 이름과 용어를 바로잡아 주며, 변경 기록에 따르면 영어에서 가장 잘 동작합니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**TongueType은 로컬 동작입니다. 웹사이트와 개인정보 처리방침에 따르면 음성 모델은 Mac에서 실행되고 오디오는 어디로도 전송되지 않습니다.**"
        ],
        "columns": [
          "항목",
          "개발사 설명"
        ],
        "rows": [
          {
            "항목": "음성 모델",
            "개발사 설명": "Parakeet Ultra(NVIDIA Parakeet 기반)"
          },
          {
            "항목": "모델 다운로드",
            "개발사 설명": "Hugging Face에서 최초 1회 약 630MB"
          },
          {
            "항목": "화자 라벨",
            "개발사 설명": "추가 약 22MB, macOS 15 이상"
          },
          {
            "항목": "어휘 애드온",
            "개발사 설명": "첫 사용자 단어 추가 시 약 105MB"
          },
          {
            "항목": "무료 플랜",
            "개발사 설명": "받아쓰기 주 5분, 파일은 10초까지"
          },
          {
            "항목": "Pro",
            "개발사 설명": "19.99달러 일회성, 최대 5대의 Mac"
          }
        ],
        "note": "가격은 2026년 12월 25일에 웹사이트에서 확인했으며 바뀔 수 있습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침(2026년 12월 11일 시행)에 따르면 TongueType에는 백엔드가 없고 오디오, 텍스트, 신원을 수집하지 않습니다.** 네트워크 트래픽은 확인하지 않았습니다."
        ],
        "items": [
          "방침은 인터넷을 쓰는 이유 세 가지를 듭니다. Hugging Face에서 모델 다운로드, Pro 라이선스 활성화, Sparkle 프레임워크를 통한 업데이트 확인입니다.",
          "활성화할 때 앱이 라이선스 키, 활성화 ID, 기기 이름을 결제 대행사에 보낸다고 방침은 밝힙니다.",
          "iCloud를 통한 설정 동기화는 기본적으로 꺼져 있으며, 방침에 따르면 설정 값만 동기화되고 오디오나 전사 내용은 동기화되지 않습니다.",
          "개인정보 처리방침과 약관은 A Beautiful Site, LLC를 밝히지만 주소나 국가는 적지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "TongueType과 대안",
        "content": [
          "다음 받아쓰기 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "TongueType",
            "이럴 때 선택": "완성도 높은 Mac 받아쓰기 앱을 원하고 유료 Pro도 괜찮을 때",
            "가격": "무료 플랜, Pro 19.99달러"
          },
          {
            "도구": "[MacParakeet](/ko/power-local-llm/macparakeet-review)",
            "이럴 때 선택": "회의 녹음도 되는 무료 Mac 앱을 원할 때",
            "가격": "무료, GPL-3.0"
          },
          {
            "도구": "[Handy](/ko/power-local-llm/handy-review)",
            "이럴 때 선택": "Mac·Windows·Linux에서 쓰는 무료 단축키 받아쓰기를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Hex](/ko/power-local-llm/hex-review)",
            "이럴 때 선택": "무료 오픈소스 단축키 받아쓰기를 원할 때",
            "가격": "무료, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "TongueType은 무료인가요?",
            "a": "무료 플랜이 있으며 실시간 받아쓰기는 주 5분, 파일은 각 파일의 처음 10초까지 전사합니다. 웹사이트에 따르면 Pro는 19.99달러 일회성으로 최대 5대의 Mac에서 쓸 수 있습니다."
          },
          {
            "q": "TongueType은 오프라인에서 동작하나요?",
            "a": "모델을 한 번 내려받은 뒤에는 문서에 따르면 완전히 오프라인으로 동작합니다. 라이선스 활성화와 업데이트 확인에는 인터넷을 씁니다."
          },
          {
            "q": "TongueType은 일본어·중국어·한국어를 지원하나요?",
            "a": "아니요. 변경 기록에 따르면 2.0.0부터 받아쓰기는 유럽 25개 언어를 지원하며 일본어·중국어·한국어는 더 이상 쓸 수 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "유럽 25개 언어 중 하나로 받아쓰고, 무료 플랜의 제한이나 19.99달러 일회성 Pro로 충분한 Apple 실리콘 Mac 사용자에게 맞습니다.",
          "Intel Mac, 일본어·중국어·한국어 받아쓰기, 소스 코드가 필요한 사람에게는 맞지 않습니다. 인식 정확도와 개발사의 개인정보 관련 설명은 여기서 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[TongueType 웹사이트](https://tonguetype.app/) — 제품 설명과 가격.",
          "[변경 기록](https://tonguetype.app/changelog) — 릴리스(2026년 12월 19일자), 모델과 언어 변경.",
          "[시작하기](https://tonguetype.app/docs/getting-started) — 요구 사항과 모델 다운로드.",
          "[무료와 Pro](https://tonguetype.app/docs/pro) — 플랜 제한과 가격.",
          "[파일 전사](https://tonguetype.app/docs/file-transcription) — 형식, 화자 라벨, 자막.",
          "[권한](https://tonguetype.app/docs/permissions) — macOS 권한별 용도.",
          "[개인정보 처리방침](https://tonguetype.app/privacy) — 데이터 흐름(2026년 12월 11일 시행).",
          "[이용 약관](https://tonguetype.app/terms) — 라이선스, 환불, 개발사."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[MacParakeet 리뷰](/ko/power-local-llm/macparakeet-review) — 무료 Mac 받아쓰기와 회의 녹음.",
          "[Handy 리뷰](/ko/power-local-llm/handy-review) — 세 가지 OS의 단축키 받아쓰기.",
          "[Hex 리뷰](/ko/power-local-llm/hex-review) — 오픈소스 단축키 받아쓰기.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
