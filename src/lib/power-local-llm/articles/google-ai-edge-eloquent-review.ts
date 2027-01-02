// Google AI Edge Eloquent Review (App Store id6756505519)
// Slug: google-ai-edge-eloquent-review.
// Sources (read 2027-01-02, no hands-on testing): US App Store listing (description, release notes, privacy label, compatibility), iTunes lookup API, Google privacy policy. See docs/name-search-facts/google-ai-edge-eloquent.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-en.webp",
    "title": "Google AI Edge Eloquent Review: Free On-Device Dictation",
    "seoTitle": "Google AI Edge Eloquent: Free On-Device Dictation App",
    "intro": "Google AI Edge Eloquent is a free dictation app from Google for iPhone and iPad. Its App Store version is 1.4.2, released on 5 November 2026. This review rests on the [App Store listing](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519) and Google’s pages, read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "Google AI Edge Eloquent is a free iPhone and iPad dictation app that turns speech into cleaned-up text with Gemma models running on the device.",
    "twitterDescription": "Google AI Edge Eloquent: free dictation with on-device Gemma models.",
    "audience": "iPhone and iPad users who dictate notes and messages.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Google AI Edge Eloquent Review",
    "targetKeywords": [
      "Google AI Edge Eloquent Review",
      "ai edge eloquent",
      "google eloquent app",
      "offline dictation iphone",
      "gemma dictation",
      "eloquent google ios",
      "free dictation app",
      "eloquent privacy"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Eloquent turns rambling speech into tidy text on your iPhone.** **It drops filler words and mid-sentence corrections before you copy the result.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Google AI Edge Eloquent work offline?",
        "answer": "Yes, according to Google: its speech and text processing runs on the device, while some optional advanced features use the cloud.",
        "bullets": [
          "Free with no usage limits, Google states.",
          "Needs iOS or iPadOS 16 or later.",
          "Builds a personal dictionary from your vocabulary."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Google AI Edge Eloquent",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Google AI Edge Eloquent?",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
            "text": "Eloquent is Google’s free dictation app with on-device models."
          },
          {
            "type": "plain-terms",
            "text": "You speak loosely, and the app hands you the sentence you meant to say."
          }
        ],
        "items": [
          "Languages: 15 for dictation, after the update that added 14.",
          "Dictionary: editable, and optionally filled from your Google account.",
          "Missing for now: the listing announces a keyboard as coming soon."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on official sources read on 2 January 2027. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Google AI Edge Eloquent",
        "content": "**Read the privacy label as well as the on-device promise.**",
        "items": [
          "Data collection: the [App Store privacy label](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), filled in by Google and not verified by Apple, lists data that may be collected and linked to you, including user content, contact details, identifiers and usage data.",
          "What stays local: Google states that your audio and conversations never leave the device, and that some optional features need the cloud.",
          "Google account: connecting it for the dictionary is a choice you can skip.",
          "Interface: the listing names English as the app language."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "What Is Google AI Edge Eloquent?",
        "content": [
          "**Eloquent is an advanced dictation app built on Google’s open-weight Gemma models.** Google describes it on the [product page](https://developers.google.com/edge/eloquent) and in the store listing.",
          "Unlike word-for-word dictation, it rewrites stumbles into clean prose."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Install it from the App Store.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "iPhone / iPad",
            "Details": "iOS or iPadOS 16.0 or later"
          },
          {
            "Item": "Apple Vision",
            "Details": "visionOS 1.0 or later"
          },
          {
            "Item": "Download",
            "Details": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), 140.2 MB listed"
          },
          {
            "Item": "Website",
            "Details": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "Source code is not published for this app."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**From Google’s listing; not tested here.**",
        "items": [
          "**Text polish:** removes “um” and “uh” and fixes self-corrections.",
          "**Personal dictionary:** learns your terms.",
          "**Offline use:** works without a connection.",
          "**Languages:** including Spanish, German, Chinese, Japanese, Korean and Hindi."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Google states that machine learning processing runs entirely on your iOS device.** Audio and confidential conversations are said to stay there.",
          "Which data is collected can vary with the features you use, the label notes. Google’s [privacy policy](https://policies.google.com/privacy) applies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are statements by the maker. PromptQuorum has not inspected network traffic or audited the code."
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
            "App": "[Whisper Notes](/power-local-llm/whisper-notes-review)",
            "Platforms": "iOS, macOS",
            "Price / license": "Free and paid, Proprietary",
            "Key difference": "Offline transcription app for iPhone and Mac"
          },
          {
            "App": "[Hex](/power-local-llm/hex-review)",
            "Platforms": "macOS, Windows, Linux, iOS, Android",
            "Price / license": "Free, MIT",
            "Key difference": "Open-source dictation across desktop and mobile"
          },
          {
            "App": "[OpenLess](/power-local-llm/openless-review)",
            "Platforms": "macOS, Windows, Linux, Android, iOS",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Open-source dictation with text polishing"
          }
        ],
        "note": "Pick by the job you need done. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Eloquent free?",
            "a": "Yes, the listing says there are no usage limits."
          },
          {
            "q": "Is it on Android?",
            "a": "The listing read for this review covers Apple devices only."
          },
          {
            "q": "Can I type with it in other apps?",
            "a": "Not as a keyboard yet; the listing says one is coming."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Eloquent suits iPhone users who want clean dictated text at no cost. If data collection matters to you, read the privacy label and leave the optional cloud features off."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Whisper Notes](/power-local-llm/whisper-notes-review): Offline transcription app for iPhone and Mac",
          "[Hex](/power-local-llm/hex-review): Open-source dictation across desktop and mobile",
          "[OpenLess](/power-local-llm/openless-review): Open-source dictation with text polishing",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Google AI Edge Eloquent Review: Free On-Device Dictation",
      "description": "Google AI Edge Eloquent is a free iPhone and iPad dictation app that turns speech into cleaned-up text with Gemma models running on the device.",
      "url": "https://www.promptquorum.com/power-local-llm/google-ai-edge-eloquent-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "iPhone and iPad users who dictate notes and messages."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Google AI Edge Eloquent"
        },
        {
          "@type": "Thing",
          "name": "Dictation"
        },
        {
          "@type": "Thing",
          "name": "Speech recognition"
        },
        {
          "@type": "Thing",
          "name": "On-device AI"
        },
        {
          "@type": "Thing",
          "name": "Gemma"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/google-ai-edge-eloquent-review"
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
          "name": "Google AI Edge Eloquent Review",
          "item": "https://www.promptquorum.com/power-local-llm/google-ai-edge-eloquent-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-de.webp",
    "title": "Google AI Edge Eloquent im Überblick: Diktat direkt am Gerät",
    "seoTitle": "Google AI Edge Eloquent: Diktier-App mit lokaler KI",
    "intro": "Google AI Edge Eloquent ist eine kostenlose Diktier-App von Google für iPhone und iPad. Im App Store steht Version 1.4.2 vom 5. November 2026. Grundlage: den [App-Store-Eintrag](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519) und Seiten von Google, gelesen am 2. Januar 2027; PromptQuorum hat nichts installiert oder getestet.",
    "metaDescription": "Google AI Edge Eloquent ist eine kostenlose Diktier-App für iPhone und iPad, die Sprache mit Gemma-Modellen auf dem Gerät in sauberen Text wandelt.",
    "twitterDescription": "Google AI Edge Eloquent: kostenloses Diktieren mit Gemma-Modellen auf dem Gerät.",
    "audience": "iPhone- und iPad-Nutzer, die Notizen und Nachrichten diktieren.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Google AI Edge Eloquent im Überblick",
    "targetKeywords": [
      "Google AI Edge Eloquent im Überblick",
      "ai edge eloquent",
      "google eloquent app",
      "offline diktieren iphone",
      "gemma diktat",
      "eloquent google ios",
      "kostenlose diktier app",
      "eloquent datenschutz"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Eloquent macht auf dem iPhone aus freier Rede ordentlichen Text.** **Füllwörter und Satzabbrüche verschwinden, bevor Sie das Ergebnis kopieren.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Google AI Edge Eloquent offline?",
        "answer": "Ja, laut Google: Sprach- und Textverarbeitung laufen auf dem Gerät, einige optionale Zusatzfunktionen nutzen die Cloud.",
        "bullets": [
          "Laut Google kostenlos und ohne Nutzungslimit.",
          "Braucht iOS oder iPadOS 16 oder neuer.",
          "Baut ein persönliches Wörterbuch aus Ihrem Wortschatz auf."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Google AI Edge Eloquent",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Google AI Edge Eloquent?",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "Eloquent ist Googles kostenlose Diktier-App mit Modellen auf dem Gerät."
          },
          {
            "type": "plain-terms",
            "text": "Sie sprechen locker, und die App liefert den Satz, den Sie meinten."
          }
        ],
        "items": [
          "Sprachen: 15 zum Diktieren, nach dem Update mit 14 neuen.",
          "Wörterbuch: bearbeitbar, auf Wunsch aus dem Google-Konto befüllt.",
          "Noch nicht da: Eine Tastatur kündigt der Eintrag als kommend an."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beruht auf offiziellen Quellen, gelesen am 2. Januar 2027. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Google AI Edge Eloquent",
        "content": "**Lesen Sie neben dem Lokal-Versprechen auch die Datenschutzangaben.**",
        "items": [
          "Datenerfassung: Die [Datenschutzangaben im App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), von Google ausgefüllt und von Apple nicht geprüft, nennen Daten, die erfasst und mit Ihnen verknüpft werden können, darunter Nutzerinhalte, Kontaktdaten, Kennungen und Nutzungsdaten.",
          "Was lokal bleibt: Laut Google verlassen Audio und Gespräche das Gerät nie, einige optionale Funktionen brauchen die Cloud.",
          "Google-Konto: Die Verbindung für das Wörterbuch ist freiwillig.",
          "Oberfläche: Als App-Sprache nennt der Eintrag Englisch."
        ],
        "note": "Stand: 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "Was ist Google AI Edge Eloquent?",
        "content": [
          "**Eloquent ist eine Diktier-App auf Basis von Googles offenen Gemma-Modellen.** Google beschreibt sie auf der [Produktseite](https://developers.google.com/edge/eloquent) und im Store-Eintrag.",
          "Anders als wortgetreues Diktieren formt sie Versprecher zu sauberer Prosa."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": "**Installation über den App Store.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "iPhone / iPad",
            "Details": "iOS oder iPadOS 16.0 oder neuer"
          },
          {
            "Punkt": "Apple Vision",
            "Details": "visionOS 1.0 oder neuer"
          },
          {
            "Punkt": "Download",
            "Details": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), Größe laut Eintrag 140,2 MB"
          },
          {
            "Punkt": "Website",
            "Details": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "Ein Quellcode ist für diese App nicht veröffentlicht."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Angaben aus Googles Eintrag; hier nicht getestet.**",
        "items": [
          "**Textpolitur:** entfernt „ähm“ und korrigiert Selbstverbesserungen.",
          "**Persönliches Wörterbuch:** lernt Ihre Begriffe.",
          "**Offline:** funktioniert ohne Verbindung.",
          "**Sprachen:** unter anderem Spanisch, Deutsch, Chinesisch, Japanisch, Koreanisch und Hindi."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Google läuft die gesamte KI-Verarbeitung auf Ihrem iOS-Gerät.** Audio und vertrauliche Gespräche sollen dort bleiben.",
          "Welche Daten erfasst werden, kann laut Angaben je nach genutzten Funktionen variieren. Es gilt die [Datenschutzerklärung](https://policies.google.com/privacy) von Google."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat weder Netzwerkverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        "rows": [
          {
            "App": "[Whisper Notes](/de/power-local-llm/whisper-notes-review)",
            "Plattformen": "iOS, macOS",
            "Preis / Lizenz": "Kostenlos und kostenpflichtig, Proprietary",
            "Unterschied": "Offline-Transkription für iPhone und Mac"
          },
          {
            "App": "[Hex](/de/power-local-llm/hex-review)",
            "Plattformen": "macOS, Windows, Linux, iOS, Android",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Unterschied": "Open-Source-Diktat für Desktop und Mobilgeräte"
          },
          {
            "App": "[OpenLess](/de/power-local-llm/openless-review)",
            "Plattformen": "macOS, Windows, Linux, Android, iOS",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Unterschied": "Open-Source-Diktat mit Textpolitur"
          }
        ],
        "note": "Wählen Sie nach Ihrer Aufgabe. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Eloquent kostenlos?",
            "a": "Ja, laut Eintrag ohne Nutzungslimit."
          },
          {
            "q": "Gibt es sie für Android?",
            "a": "Der für diesen Überblick gelesene Eintrag betrifft nur Apple-Geräte."
          },
          {
            "q": "Kann ich damit in anderen Apps tippen?",
            "a": "Noch nicht als Tastatur; der Eintrag kündigt eine an."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Eloquent passt zu iPhone-Nutzern, die kostenlos sauberen Diktattext wollen. Wenn Ihnen Datenerfassung wichtig ist, lesen Sie die Datenschutzangaben und lassen Sie die optionalen Cloud-Funktionen aus."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Whisper Notes](/de/power-local-llm/whisper-notes-review): Offline-Transkription für iPhone und Mac",
          "[Hex](/de/power-local-llm/hex-review): Open-Source-Diktat für Desktop und Mobilgeräte",
          "[OpenLess](/de/power-local-llm/openless-review): Open-Source-Diktat mit Textpolitur",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-fr.webp",
    "title": "Avis Google AI Edge Eloquent : dictée gratuite sur l’appareil",
    "seoTitle": "Google AI Edge Eloquent : dictée gratuite et locale",
    "intro": "Google AI Edge Eloquent est une application de dictée gratuite de Google pour iPhone et iPad. La version de l’App Store est la 1.4.2, du 5 novembre 2026. Cet avis repose sur la [fiche App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519) et des pages de Google, lus le 2 janvier 2027 ; PromptQuorum n’a rien installé ni testé.",
    "metaDescription": "Google AI Edge Eloquent est une application de dictée gratuite pour iPhone et iPad qui met la parole au propre avec des modèles Gemma sur l’appareil.",
    "twitterDescription": "Google AI Edge Eloquent : dictée gratuite avec des modèles Gemma sur l’appareil.",
    "audience": "Utilisateurs d’iPhone et d’iPad qui dictent notes et messages.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis Google AI Edge Eloquent",
    "targetKeywords": [
      "Avis Google AI Edge Eloquent",
      "ai edge eloquent",
      "application google eloquent",
      "dictée hors ligne iphone",
      "dictée gemma",
      "eloquent google ios",
      "dictée gratuite",
      "eloquent confidentialité"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Sur iPhone, Eloquent transforme une parole décousue en texte soigné.** **Il retire hésitations et reprises avant que vous copiiez le résultat.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Google AI Edge Eloquent fonctionne-t-il hors ligne ?",
        "answer": "Oui, selon Google : le traitement de la voix et du texte se fait sur l’appareil, certaines options avancées utilisant le cloud.",
        "bullets": [
          "Gratuit et sans limite d’usage, indique Google.",
          "iOS ou iPadOS 16 minimum.",
          "Construit un dictionnaire personnel à partir de votre vocabulaire."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Google AI Edge Eloquent",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Google AI Edge Eloquent ?",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "Obtenir l’application",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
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
            "text": "Eloquent est l’application de dictée gratuite de Google avec des modèles embarqués."
          },
          {
            "type": "plain-terms",
            "text": "Vous parlez librement, l’application vous rend la phrase que vous vouliez dire."
          }
        ],
        "items": [
          "Langues : 15 pour la dictée, après la mise à jour qui en a ajouté 14.",
          "Dictionnaire : modifiable, alimenté au choix par votre compte Google.",
          "Pas encore là : un clavier est annoncé comme à venir."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après des sources officielles lues le 2 janvier 2027. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Google AI Edge Eloquent",
        "content": "**Lisez l’étiquette de confidentialité autant que la promesse locale.**",
        "items": [
          "Collecte : l’[étiquette de confidentialité de l’App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), remplie par Google et non vérifiée par Apple, cite des données pouvant être collectées et liées à vous, dont contenus, coordonnées, identifiants et données d’usage.",
          "Ce qui reste local : selon Google, l’audio et les conversations ne quittent jamais l’appareil ; certaines options exigent le cloud.",
          "Compte Google : sa connexion pour le dictionnaire est facultative.",
          "Interface : la fiche indique l’anglais comme langue de l’application."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "Qu’est-ce que Google AI Edge Eloquent ?",
        "content": [
          "**Eloquent est une application de dictée fondée sur les modèles ouverts Gemma de Google.** Google la présente sur sa [page produit](https://developers.google.com/edge/eloquent) et dans la boutique.",
          "Contrairement à la dictée mot à mot, elle réécrit les hésitations en prose claire."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": "**L’installation passe par l’App Store.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "iPhone / iPad",
            "Détails": "iOS ou iPadOS 16.0 ou plus"
          },
          {
            "Élément": "Apple Vision",
            "Détails": "visionOS 1.0 ou plus"
          },
          {
            "Élément": "Téléchargement",
            "Détails": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), 140,2 Mo indiqués"
          },
          {
            "Élément": "Site web",
            "Détails": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "Aucun code source n’est publié pour cette application."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**D’après la fiche de Google ; non testé ici.**",
        "items": [
          "**Mise au propre :** retire les « euh » et les reprises.",
          "**Dictionnaire personnel :** apprend vos termes.",
          "**Hors ligne :** fonctionne sans connexion.",
          "**Langues :** espagnol, allemand, chinois, japonais, coréen et hindi, entre autres."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon Google, tout le traitement d’IA a lieu sur votre appareil iOS.** L’audio et les conversations confidentielles y resteraient.",
          "Les données collectées peuvent varier selon les fonctions utilisées, précise l’étiquette. La [politique de confidentialité](https://policies.google.com/privacy) de Google s’applique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[Whisper Notes](/fr/power-local-llm/whisper-notes-review)",
            "Plateformes": "iOS, macOS",
            "Prix / licence": "Gratuit et payant, Proprietary",
            "Différence clé": "Transcription hors ligne pour iPhone et Mac"
          },
          {
            "Application": "[Hex](/fr/power-local-llm/hex-review)",
            "Plateformes": "macOS, Windows, Linux, iOS, Android",
            "Prix / licence": "Gratuit, MIT",
            "Différence clé": "Dictée open source sur ordinateur et mobile"
          },
          {
            "Application": "[OpenLess](/fr/power-local-llm/openless-review)",
            "Plateformes": "macOS, Windows, Linux, Android, iOS",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence clé": "Dictée open source avec mise au propre"
          }
        ],
        "note": "Choisissez selon votre besoin. Ces outils n’ont pas été testés entre eux."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Eloquent est-il gratuit ?",
            "a": "Oui, sans limite d’usage selon la fiche."
          },
          {
            "q": "Existe-t-il sur Android ?",
            "a": "La fiche lue pour cet avis ne concerne que les appareils Apple."
          },
          {
            "q": "Peut-on l’utiliser comme clavier ?",
            "a": "Pas encore ; la fiche annonce qu’un clavier arrive."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Eloquent convient aux utilisateurs d’iPhone qui veulent un texte dicté propre sans payer. Si la collecte de données compte pour vous, lisez l’étiquette et laissez les options cloud désactivées."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Whisper Notes](/fr/power-local-llm/whisper-notes-review): Transcription hors ligne pour iPhone et Mac",
          "[Hex](/fr/power-local-llm/hex-review): Dictée open source sur ordinateur et mobile",
          "[OpenLess](/fr/power-local-llm/openless-review): Dictée open source avec mise au propre",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-es.webp",
    "title": "Reseña de Google AI Edge Eloquent: dictado en el dispositivo",
    "seoTitle": "Google AI Edge Eloquent: dictado local y gratuito",
    "intro": "Google AI Edge Eloquent es una app de dictado gratuita de Google para iPhone y iPad. En el App Store está la versión 1.4.2, del 5 de noviembre de 2026. Esta reseña se basa en la [ficha del App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519) y páginas de Google, leídos el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Google AI Edge Eloquent es una app gratuita de dictado para iPhone y iPad que convierte la voz en texto limpio con modelos Gemma en el dispositivo.",
    "twitterDescription": "Google AI Edge Eloquent: dictado gratis con modelos Gemma en el dispositivo.",
    "audience": "Usuarios de iPhone y iPad que dictan notas y mensajes.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de Google AI Edge Eloquent",
    "targetKeywords": [
      "Reseña de Google AI Edge Eloquent",
      "ai edge eloquent",
      "app google eloquent",
      "dictado sin conexión iphone",
      "dictado gemma",
      "eloquent google ios",
      "app de dictado gratis",
      "eloquent privacidad"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Eloquent convierte en el iPhone un habla desordenada en texto cuidado.** **Quita muletillas y correcciones antes de que copies el resultado.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Google AI Edge Eloquent funciona sin conexión?",
        "answer": "Sí, según Google: el procesamiento de voz y texto ocurre en el dispositivo, y algunas funciones opcionales avanzadas usan la nube.",
        "bullets": [
          "Gratis y sin límites de uso, afirma Google.",
          "Requiere iOS o iPadOS 16 o posterior.",
          "Crea un diccionario personal con tu vocabulario."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Google AI Edge Eloquent",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Google AI Edge Eloquent?",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
            "text": "Eloquent es la app de dictado gratuita de Google con modelos en el dispositivo."
          },
          {
            "type": "plain-terms",
            "text": "Hablas con soltura y la app te devuelve la frase que querías decir."
          }
        ],
        "items": [
          "Idiomas: 15 de dictado, tras la actualización que añadió 14.",
          "Diccionario: editable y, si quieres, alimentado desde tu cuenta de Google.",
          "Aún no está: la ficha anuncia un teclado próximamente."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en fuentes oficiales leídas el 2 de enero de 2027. No se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Google AI Edge Eloquent",
        "content": "**Lee la etiqueta de privacidad además de la promesa de procesamiento local.**",
        "items": [
          "Recogida de datos: la [etiqueta de privacidad del App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), rellenada por Google y no verificada por Apple, incluye datos que pueden recogerse y vincularse a ti, como contenido, datos de contacto, identificadores y datos de uso.",
          "Qué se queda en local: según Google, el audio y las conversaciones no salen del dispositivo; algunas funciones opcionales necesitan la nube.",
          "Cuenta de Google: conectarla para el diccionario es opcional.",
          "Interfaz: la ficha indica inglés como idioma de la app."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "¿Qué es Google AI Edge Eloquent?",
        "content": [
          "**Eloquent es una app de dictado basada en los modelos abiertos Gemma de Google.** Google la describe en su [página de producto](https://developers.google.com/edge/eloquent) y en la tienda.",
          "A diferencia del dictado literal, reescribe los tropiezos en una prosa limpia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Se instala desde el App Store.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "iPhone / iPad",
            "Detalles": "iOS o iPadOS 16.0 o posterior"
          },
          {
            "Elemento": "Apple Vision",
            "Detalles": "visionOS 1.0 o posterior"
          },
          {
            "Elemento": "Descarga",
            "Detalles": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), 140,2 MB según la ficha"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "No se publica el código fuente de esta app."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Según la ficha de Google; no probado aquí.**",
        "items": [
          "**Pulido de texto:** elimina los «eh» y las correcciones sobre la marcha.",
          "**Diccionario personal:** aprende tus términos.",
          "**Sin conexión:** funciona sin red.",
          "**Idiomas:** español, alemán, chino, japonés, coreano e hindi, entre otros."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Google afirma que todo el procesamiento de IA ocurre en tu dispositivo iOS.** El audio y las conversaciones confidenciales se quedarían allí.",
          "Los datos recogidos pueden variar según las funciones que uses, señala la etiqueta. Se aplica la [política de privacidad](https://policies.google.com/privacy) de Google."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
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
            "App": "[Whisper Notes](/es/power-local-llm/whisper-notes-review)",
            "Plataformas": "iOS, macOS",
            "Precio / licencia": "Gratis y de pago, Proprietary",
            "Diferencia clave": "Transcripción sin conexión para iPhone y Mac"
          },
          {
            "App": "[Hex](/es/power-local-llm/hex-review)",
            "Plataformas": "macOS, Windows, Linux, iOS, Android",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Dictado de código abierto en escritorio y móvil"
          },
          {
            "App": "[OpenLess](/es/power-local-llm/openless-review)",
            "Plataformas": "macOS, Windows, Linux, Android, iOS",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia clave": "Dictado de código abierto con pulido de texto"
          }
        ],
        "note": "Elige según la tarea. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Eloquent es gratis?",
            "a": "Sí, sin límites de uso según la ficha."
          },
          {
            "q": "¿Está en Android?",
            "a": "La ficha leída para esta reseña solo cubre dispositivos Apple."
          },
          {
            "q": "¿Puedo usarlo como teclado?",
            "a": "Todavía no; la ficha anuncia que llegará."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Eloquent encaja con usuarios de iPhone que quieren texto dictado y limpio sin pagar. Si te importa la recogida de datos, lee la etiqueta y deja apagadas las funciones opcionales en la nube."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Whisper Notes](/es/power-local-llm/whisper-notes-review): Transcripción sin conexión para iPhone y Mac",
          "[Hex](/es/power-local-llm/hex-review): Dictado de código abierto en escritorio y móvil",
          "[OpenLess](/es/power-local-llm/openless-review): Dictado de código abierto con pulido de texto",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-pt.webp",
    "title": "Análise do Google AI Edge Eloquent: ditado no próprio aparelho",
    "seoTitle": "Google AI Edge Eloquent: ditado grátis e offline",
    "intro": "O Google AI Edge Eloquent é um app de ditado gratuito do Google para iPhone e iPad. Na App Store está a versão 1.4.2, de 5 de novembro de 2026. Esta análise se baseia em a [página na App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519) e páginas do Google, lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou.",
    "metaDescription": "O Google AI Edge Eloquent é um app gratuito de ditado para iPhone e iPad que transforma a fala em texto limpo com modelos Gemma no aparelho.",
    "twitterDescription": "Google AI Edge Eloquent: ditado grátis com modelos Gemma no aparelho.",
    "audience": "Usuários de iPhone e iPad que ditam notas e mensagens.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Google AI Edge Eloquent",
    "targetKeywords": [
      "Análise do Google AI Edge Eloquent",
      "ai edge eloquent",
      "app google eloquent",
      "ditado offline iphone",
      "ditado gemma",
      "eloquent google ios",
      "app de ditado grátis",
      "eloquent privacidade"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**No iPhone, o Eloquent transforma fala solta em texto arrumado.** **Ele tira hesitações e correções antes de você copiar o resultado.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Google AI Edge Eloquent funciona offline?",
        "answer": "Sim, segundo o Google: o processamento de voz e texto acontece no aparelho, e alguns recursos opcionais avançados usam a nuvem.",
        "bullets": [
          "Grátis e sem limite de uso, afirma o Google.",
          "Exige iOS ou iPadOS 16 ou mais recente.",
          "Monta um dicionário pessoal com o seu vocabulário."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Google AI Edge Eloquent",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Google AI Edge Eloquent?",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
        "label": "Leia também",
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
            "text": "O Eloquent é o app de ditado gratuito do Google com modelos no aparelho."
          },
          {
            "type": "plain-terms",
            "text": "Você fala à vontade e o app devolve a frase que você queria dizer."
          }
        ],
        "items": [
          "Idiomas: 15 para ditado, após a atualização que adicionou 14.",
          "Dicionário: editável e, se quiser, alimentado pela conta Google.",
          "Ainda falta: a página anuncia um teclado para breve."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base em fontes oficiais lidas em 2 de janeiro de 2027. Nada foi instalado nem medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Google AI Edge Eloquent",
        "content": "**Leia o rótulo de privacidade além da promessa de processamento local.**",
        "items": [
          "Coleta de dados: o [rótulo de privacidade da App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), preenchido pelo Google e não verificado pela Apple, lista dados que podem ser coletados e vinculados a você, como conteúdo, contatos, identificadores e dados de uso.",
          "O que fica local: segundo o Google, áudio e conversas não saem do aparelho; alguns recursos opcionais precisam da nuvem.",
          "Conta Google: conectá-la para o dicionário é opcional.",
          "Interface: a página indica inglês como idioma do app."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "O que é o Google AI Edge Eloquent?",
        "content": [
          "**O Eloquent é um app de ditado baseado nos modelos abertos Gemma do Google.** O Google o descreve na [página do produto](https://developers.google.com/edge/eloquent) e na loja.",
          "Diferente do ditado literal, ele reescreve tropeços em um texto limpo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**A instalação é pela App Store.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "iPhone / iPad",
            "Detalhes": "iOS ou iPadOS 16.0 ou mais recente"
          },
          {
            "Item": "Apple Vision",
            "Detalhes": "visionOS 1.0 ou mais recente"
          },
          {
            "Item": "Download",
            "Detalhes": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), 140,2 MB informados"
          },
          {
            "Item": "Site",
            "Detalhes": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "O código-fonte deste app não é publicado."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Segundo a página do Google; não testado aqui.**",
        "items": [
          "**Polimento de texto:** remove os “hum” e as autocorreções.",
          "**Dicionário pessoal:** aprende seus termos.",
          "**Offline:** funciona sem conexão.",
          "**Idiomas:** espanhol, alemão, chinês, japonês, coreano e híndi, entre outros."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O Google afirma que todo o processamento de IA roda no seu aparelho iOS.** Áudio e conversas confidenciais ficariam nele.",
          "Os dados coletados podem variar conforme os recursos usados, diz o rótulo. Vale a [política de privacidade](https://policies.google.com/privacy) do Google."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Whisper Notes](/pt/power-local-llm/whisper-notes-review)",
            "Plataformas": "iOS, macOS",
            "Preço / licença": "Grátis e pago, Proprietary",
            "Diferença principal": "Transcrição offline para iPhone e Mac"
          },
          {
            "App": "[Hex](/pt/power-local-llm/hex-review)",
            "Plataformas": "macOS, Windows, Linux, iOS, Android",
            "Preço / licença": "Grátis, MIT",
            "Diferença principal": "Ditado de código aberto em desktop e celular"
          },
          {
            "App": "[OpenLess](/pt/power-local-llm/openless-review)",
            "Plataformas": "macOS, Windows, Linux, Android, iOS",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Diferença principal": "Ditado de código aberto com polimento de texto"
          }
        ],
        "note": "Escolha pela tarefa. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Eloquent é grátis?",
            "a": "Sim, sem limite de uso segundo a página."
          },
          {
            "q": "Existe para Android?",
            "a": "A página lida para esta análise cobre só aparelhos Apple."
          },
          {
            "q": "Dá para usar como teclado?",
            "a": "Ainda não; a página anuncia que vai chegar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Eloquent serve para quem tem iPhone e quer texto ditado limpo sem pagar. Se a coleta de dados pesa para você, leia o rótulo e deixe os recursos opcionais em nuvem desligados."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Whisper Notes](/pt/power-local-llm/whisper-notes-review): Transcrição offline para iPhone e Mac",
          "[Hex](/pt/power-local-llm/hex-review): Ditado de código aberto em desktop e celular",
          "[OpenLess](/pt/power-local-llm/openless-review): Ditado de código aberto com polimento de texto",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-ja.webp",
    "title": "Google AI Edge Eloquentレビュー：端末内で整う音声入力",
    "seoTitle": "Google AI Edge Eloquent：端末内の音声入力",
    "intro": "Google AI Edge Eloquentは、GoogleがiPhoneとiPad向けに提供する無料の音声入力アプリです。App Storeの版は2026年11月5日公開の1.4.2です。本記事は[App Storeの掲載情報](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)とGoogleのページ（2027年1月2日確認）に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Google AI Edge EloquentはiPhoneとiPad向けの無料の音声入力アプリ。端末内のGemmaモデルが話し言葉を整った文章に仕上げます。",
    "twitterDescription": "Google AI Edge Eloquent：端末内のGemmaモデルを使う無料の音声入力。",
    "audience": "メモやメッセージを音声で入力するiPhone・iPadの利用者。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Google AI Edge Eloquentレビュー",
    "targetKeywords": [
      "Google AI Edge Eloquentレビュー",
      "AI Edge Eloquent",
      "Google Eloquent アプリ",
      "オフライン 音声入力 iPhone",
      "Gemma 音声入力",
      "Eloquent Google iOS",
      "無料 音声入力アプリ",
      "Eloquent プライバシー"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Eloquentは、iPhone上でまとまりのない話し言葉を整った文章にします。****言いよどみや言い直しを除いた結果をコピーできます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "オフラインで使えますか。",
        "answer": "使えます。Googleによると音声と文章の処理は端末内で行われ、任意の高度な機能の一部はクラウドを使います。",
        "bullets": [
          "Googleは利用回数の制限がない無料アプリとしています。",
          "iOSまたはiPadOS 16以降が必要です。",
          "語彙から個人用の辞書を作ります。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Google AI Edge Eloquentを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Google AI Edge Eloquentとは",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
            "text": "Eloquentは、端末内モデルを使うGoogleの無料音声入力アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "自由に話すと、言いたかった文章にまとめて返します。"
          }
        ],
        "items": [
          "言語：14言語を追加した更新で、音声入力は15言語。",
          "辞書：編集でき、任意でGoogleアカウントから取り込めます。",
          "未対応：キーボードは今後提供予定と記載されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に読んだ公式情報に基づきます。インストールも計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Google AI Edge Eloquentを入れる前に",
        "content": "**端末内処理の説明と合わせて、プライバシー表示も確認してください。**",
        "items": [
          "データ収集：Googleが記入しAppleが未検証の[App Storeのプライバシー表示](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)には、収集され利用者に紐づく可能性のあるデータとして、コンテンツ、連絡先情報、識別子、利用データなどが挙げられています。",
          "端末に残るもの：Googleは音声と会話は端末外に出ないとし、任意機能の一部はクラウドが必要としています。",
          "Googleアカウント：辞書用の連携は任意です。",
          "画面：掲載情報のアプリ言語は英語です。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "Google AI Edge Eloquentとは",
        "content": [
          "**Googleのオープンモデル「Gemma」を使う音声入力アプリです。**Googleは[製品ページ](https://developers.google.com/edge/eloquent)とストアで紹介しています。",
          "聞いたまま書き取る入力と違い、言いよどみを読みやすい文に直します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**App Storeからインストールします。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "iPhone / iPad",
            "内容": "iOS または iPadOS 16.0 以降"
          },
          {
            "項目": "Apple Vision",
            "内容": "visionOS 1.0 以降"
          },
          {
            "項目": "ダウンロード",
            "内容": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)、掲載サイズ140.2 MB"
          },
          {
            "項目": "公式サイト",
            "内容": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "このアプリのソースコードは公開されていません。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**Googleの掲載情報に基づきます。当サイトでは試していません。**",
        "items": [
          "**文章の整形：**「えー」などを除き、言い直しを反映します。",
          "**個人辞書：**よく使う用語を覚えます。",
          "**オフライン：**通信なしで動きます。",
          "**言語：**スペイン語、ドイツ語、中国語、日本語、韓国語、ヒンディー語など。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**Googleは、AI処理がすべてiOS端末内で行われるとしています。**音声や機密の会話は端末に残るという説明です。",
          "収集されるデータは使う機能によって変わることがあると表示に注記されています。Googleの[プライバシーポリシー](https://policies.google.com/privacy)が適用されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元の説明です。PromptQuorumは通信内容の確認もコード監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Whisper Notes](/ja/power-local-llm/whisper-notes-review)",
            "対応環境": "iOS, macOS",
            "価格 / ライセンス": "無料と有料、Proprietary",
            "主な違い": "iPhoneとMacで使えるオフライン文字起こし"
          },
          {
            "アプリ": "[Hex](/ja/power-local-llm/hex-review)",
            "対応環境": "macOS, Windows, Linux, iOS, Android",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "PCとスマートフォンで使えるオープンソースの音声入力"
          },
          {
            "アプリ": "[OpenLess](/ja/power-local-llm/openless-review)",
            "対応環境": "macOS, Windows, Linux, Android, iOS",
            "価格 / ライセンス": "無料、AGPL-3.0",
            "主な違い": "文章整形つきのオープンソース音声入力"
          }
        ],
        "note": "用途に合わせて選んでください。これらを比較テストしたわけではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無料ですか。",
            "a": "無料です。掲載情報では利用制限はありません。"
          },
          {
            "q": "Android版はありますか。",
            "a": "本記事で確認した掲載情報はApple製品のみが対象です。"
          },
          {
            "q": "キーボードとして使えますか。",
            "a": "まだ使えません。提供予定と記載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Eloquentは、費用をかけずに整った音声入力をしたいiPhone利用者に向いています。データ収集が気になる場合は表示を読み、任意のクラウド機能はオフのままにしてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Whisper Notes](/ja/power-local-llm/whisper-notes-review)：iPhoneとMacで使えるオフライン文字起こし",
          "[Hex](/ja/power-local-llm/hex-review)：PCとスマートフォンで使えるオープンソースの音声入力",
          "[OpenLess](/ja/power-local-llm/openless-review)：文章整形つきのオープンソース音声入力",
          "[ローカルAIソフト一覧](/ja/directory)：全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-zh.webp",
    "title": "Google AI Edge Eloquent 解读：手机本地听写应用",
    "seoTitle": "Google AI Edge Eloquent：本地听写应用",
    "intro": "Google AI Edge Eloquent 是 Google 为 iPhone 和 iPad 提供的免费听写应用。App Store 版本为 1.4.2，发布于 2026年11月5日。本文依据[App Store 页面](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)与 Google 的网页（2027年1月2日查阅）；PromptQuorum 未安装或测试过。",
    "metaDescription": "Google AI Edge Eloquent 是面向 iPhone 和 iPad 的免费听写应用，用运行在设备上的 Gemma 模型把口语整理成通顺文字。",
    "twitterDescription": "Google AI Edge Eloquent：用设备端 Gemma 模型的免费听写应用。",
    "audience": "用语音记笔记、写消息的 iPhone 与 iPad 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Google AI Edge Eloquent 评测解读",
    "targetKeywords": [
      "Google AI Edge Eloquent 评测解读",
      "AI Edge Eloquent",
      "Google Eloquent 应用",
      "iPhone 离线听写",
      "Gemma 听写",
      "Eloquent Google iOS",
      "免费听写应用",
      "Eloquent 隐私"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Eloquent 在 iPhone 上把零散的口语整理成干净的文字。****复制结果之前，口头语和中途改口已被去掉。**",
    "quickAnswerTop": {
      "zh": {
        "question": "可以离线使用吗？",
        "answer": "可以。Google 称语音和文字处理在设备上完成，部分可选的高级功能会使用云端。",
        "bullets": [
          "Google 称免费且没有使用次数限制。",
          "需要 iOS 或 iPadOS 16 及以上。",
          "根据你的用词建立个人词典。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Google AI Edge Eloquent 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Google AI Edge Eloquent 是什么？",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类与替代方案",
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
        "label": "延伸阅读",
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
            "text": "Eloquent 是 Google 使用设备端模型的免费听写应用。"
          },
          {
            "type": "plain-terms",
            "text": "你随意地说，应用还给你本来想说的那句话。"
          }
        ],
        "items": [
          "语言：更新新增 14 种后，听写支持 15 种。",
          "词典：可编辑，也可选择从 Google 账号导入。",
          "暂缺：页面称键盘功能即将推出。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日查阅的官方资料。未做安装或实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Google AI Edge Eloquent 之前",
        "content": "**除了本地处理的说法，也请看一下隐私标签。**",
        "items": [
          "数据收集：由 Google 填写、未经 Apple 核实的 [App Store 隐私标签](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)列出了可能收集并与你关联的数据，包括用户内容、联系信息、标识符和使用数据。",
          "本地部分：Google 称音频和对话不会离开设备，部分可选功能需要云端。",
          "Google 账号：为词典而连接账号是可选项。",
          "界面：页面标注的应用语言为英语。"
        ],
        "note": "查阅于 2027年1月2日。"
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "Google AI Edge Eloquent 是什么？",
        "content": [
          "**它是基于 Google 开放权重 Gemma 模型的听写应用。**Google 在[产品页](https://developers.google.com/edge/eloquent)和应用商店中介绍它。",
          "与逐字听写不同，它会把磕绊改写成通顺的句子。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**从 App Store 安装。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "iPhone / iPad",
            "详情": "iOS 或 iPadOS 16.0 及以上"
          },
          {
            "项目": "Apple Vision",
            "详情": "visionOS 1.0 及以上"
          },
          {
            "项目": "下载",
            "详情": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)，页面标注 140.2 MB"
          },
          {
            "项目": "官网",
            "详情": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "该应用未公开源代码。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**来自 Google 的页面说明，本站未测试。**",
        "items": [
          "**文字润色：**删除“嗯”“呃”，处理改口。",
          "**个人词典：**学习你的术语。",
          "**离线：**无网络也能用。",
          "**语言：**包括西班牙语、德语、中文、日语、韩语和印地语等。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**Google 称所有 AI 处理都在你的 iOS 设备上进行。**音频和机密对话按其说法留在设备中。",
          "标签注明，收集的数据可能因所用功能而异。适用 Google 的[隐私政策](https://policies.google.com/privacy)。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方的说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Whisper Notes](/zh/power-local-llm/whisper-notes-review)",
            "平台": "iOS, macOS",
            "价格 / 许可证": "免费与付费、Proprietary",
            "主要区别": "iPhone 和 Mac 上的离线转写应用"
          },
          {
            "应用": "[Hex](/zh/power-local-llm/hex-review)",
            "平台": "macOS, Windows, Linux, iOS, Android",
            "价格 / 许可证": "免费、MIT",
            "主要区别": "覆盖桌面与手机的开源听写工具"
          },
          {
            "应用": "[OpenLess](/zh/power-local-llm/openless-review)",
            "平台": "macOS, Windows, Linux, Android, iOS",
            "价格 / 许可证": "免费、AGPL-3.0",
            "主要区别": "带文字润色的开源听写工具"
          }
        ],
        "note": "请按实际任务选择。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "免费吗？",
            "a": "免费，页面称没有使用限制。"
          },
          {
            "q": "有安卓版吗？",
            "a": "本文查阅的页面只涉及 Apple 设备。"
          },
          {
            "q": "能当键盘用吗？",
            "a": "暂时不能，页面称即将推出。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Eloquent 适合想免费得到干净听写文字的 iPhone 用户。如果在意数据收集，请阅读隐私标签，并保持可选云功能关闭。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Whisper Notes](/zh/power-local-llm/whisper-notes-review)：iPhone 和 Mac 上的离线转写应用",
          "[Hex](/zh/power-local-llm/hex-review)：覆盖桌面与手机的开源听写工具",
          "[OpenLess](/zh/power-local-llm/openless-review)：带文字润色的开源听写工具",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-ar.webp",
    "title": "مراجعة Google AI Edge Eloquent: إملاء مجاني على الجهاز",
    "seoTitle": "Google AI Edge Eloquent: تطبيق إملاء مجاني على الجهاز",
    "intro": "Google AI Edge Eloquent تطبيق إملاء مجاني من Google لأجهزة iPhone وiPad. إصداره في App Store هو 1.4.2 بتاريخ 5 نوفمبر 2026. يستند هذا العرض إلى [صفحة App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519) وصفحات Google، وقد قُرئت في 2 يناير 2027؛ ولم تثبّته PromptQuorum أو تختبره.",
    "metaDescription": "Google AI Edge Eloquent تطبيق إملاء مجاني لأجهزة iPhone وiPad يحوّل الكلام إلى نص مرتب بنماذج Gemma تعمل على الجهاز نفسه.",
    "twitterDescription": "Google AI Edge Eloquent: إملاء مجاني بنماذج Gemma على الجهاز.",
    "audience": "مستخدمو iPhone وiPad الذين يُملون الملاحظات والرسائل.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Google AI Edge Eloquent",
    "targetKeywords": [
      "مراجعة Google AI Edge Eloquent",
      "AI Edge Eloquent",
      "تطبيق Google Eloquent",
      "إملاء دون إنترنت iPhone",
      "إملاء Gemma",
      "Eloquent iOS",
      "تطبيق إملاء مجاني",
      "خصوصية Eloquent"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحوّل Eloquent الكلام المتشعب إلى نص مرتب على iPhone.** **ويحذف كلمات التردد والتصحيحات قبل أن تنسخ الناتج.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Google AI Edge Eloquent دون إنترنت؟",
        "answer": "نعم وفق Google، فمعالجة الصوت والنص تتم على الجهاز، وتستخدم بعض الميزات الاختيارية المتقدمة السحابة.",
        "bullets": [
          "مجاني دون حدود استخدام كما تقول Google.",
          "يتطلب iOS أو iPadOS 16 أو أحدث.",
          "يبني قاموسًا شخصيًا من مفرداتك."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Google AI Edge Eloquent",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Google AI Edge Eloquent؟",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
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
        "label": "قراءة ذات صلة",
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
            "text": "Eloquent هو تطبيق الإملاء المجاني من Google بنماذج على الجهاز."
          },
          {
            "type": "plain-terms",
            "text": "تتكلم بعفوية فيعيد إليك الجملة التي قصدتها."
          }
        ],
        "items": [
          "اللغات: 15 للإملاء بعد التحديث الذي أضاف 14.",
          "القاموس: قابل للتعديل، ويمكن ملؤه من حساب Google اختياريًا.",
          "غير متوفر بعد: تعلن الصفحة عن لوحة مفاتيح قريبًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى مصادر رسمية قُرئت في 2 يناير 2027. لم يُثبَّت أو يُقَس أي شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Google AI Edge Eloquent",
        "content": "**اقرأ بطاقة الخصوصية إلى جانب وعد المعالجة المحلية.**",
        "items": [
          "جمع البيانات: تسرد [بطاقة الخصوصية في App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)، التي ملأتها Google ولم تتحقق منها Apple، بيانات قد تُجمع وتُربط بك، منها المحتوى ومعلومات الاتصال والمعرّفات وبيانات الاستخدام.",
          "ما يبقى محليًا: تقول Google إن الصوت والمحادثات لا تغادر الجهاز، وإن بعض الميزات الاختيارية تحتاج السحابة.",
          "حساب Google: ربطه لأجل القاموس اختياري.",
          "الواجهة: تذكر الصفحة الإنجليزية لغةً للتطبيق."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "ما هو Google AI Edge Eloquent؟",
        "content": [
          "**هو تطبيق إملاء مبني على نماذج Gemma المفتوحة الأوزان من Google.** وتصفه Google في [صفحة المنتج](https://developers.google.com/edge/eloquent) وفي المتجر.",
          "وبخلاف الإملاء الحرفي يعيد صياغة التعثرات في نص نظيف."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**ثبّته من App Store.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "iPhone / iPad",
            "التفاصيل": "iOS أو iPadOS 16.0 أو أحدث"
          },
          {
            "البند": "Apple Vision",
            "التفاصيل": "visionOS 1.0 أو أحدث"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)، الحجم المعلن 140.2 MB"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "لا تُنشر الشيفرة المصدرية لهذا التطبيق."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**من صفحة Google، ولم نختبرها.**",
        "items": [
          "**تهذيب النص:** يزيل أصوات التردد ويعالج التصحيحات.",
          "**قاموس شخصي:** يتعلم مصطلحاتك.",
          "**دون إنترنت:** يعمل بلا اتصال.",
          "**اللغات:** منها الإسبانية والألمانية والصينية واليابانية والكورية والهندية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول Google إن كل معالجة الذكاء الاصطناعي تتم على جهاز iOS.** ويبقى الصوت والمحادثات السرية فيه وفق قولها.",
          "وتشير البطاقة إلى أن البيانات المجمعة قد تختلف حسب الميزات المستخدمة، وتنطبق [سياسة الخصوصية](https://policies.google.com/privacy) الخاصة بـ Google."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الجهة المطوِّرة. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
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
            "التطبيق": "[Whisper Notes](/ar/power-local-llm/whisper-notes-review)",
            "المنصات": "iOS, macOS",
            "السعر / الترخيص": "مجاني ومدفوع, Proprietary",
            "الفرق الأساسي": "تطبيق تفريغ دون إنترنت لأجهزة iPhone وMac"
          },
          {
            "التطبيق": "[Hex](/ar/power-local-llm/hex-review)",
            "المنصات": "macOS, Windows, Linux, iOS, Android",
            "السعر / الترخيص": "مجاني, MIT",
            "الفرق الأساسي": "إملاء مفتوح المصدر للحاسوب والهاتف"
          },
          {
            "التطبيق": "[OpenLess](/ar/power-local-llm/openless-review)",
            "المنصات": "macOS, Windows, Linux, Android, iOS",
            "السعر / الترخيص": "مجاني, AGPL-3.0",
            "الفرق الأساسي": "إملاء مفتوح المصدر مع تهذيب النص"
          }
        ],
        "note": "اختر حسب المهمة المطلوبة. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Eloquent مجاني؟",
            "a": "نعم، دون حدود استخدام وفق الصفحة."
          },
          {
            "q": "هل يتوفر على Android؟",
            "a": "الصفحة التي قرأناها تخص أجهزة Apple فقط."
          },
          {
            "q": "هل يعمل كلوحة مفاتيح؟",
            "a": "ليس بعد، وتقول الصفحة إنها قادمة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Eloquent مستخدمي iPhone الذين يريدون نصًا مملى ونظيفًا دون دفع. وإن كان جمع البيانات يهمك فاقرأ البطاقة وأبقِ الميزات السحابية الاختيارية معطلة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Whisper Notes](/ar/power-local-llm/whisper-notes-review): تطبيق تفريغ دون إنترنت لأجهزة iPhone وMac",
          "[Hex](/ar/power-local-llm/hex-review): إملاء مفتوح المصدر للحاسوب والهاتف",
          "[OpenLess](/ar/power-local-llm/openless-review): إملاء مفتوح المصدر مع تهذيب النص",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
    "nugget": {
      "angle": "on-device dictation that removes filler words and self-corrections",
      "fact": "Google AI Edge Eloquent runs Gemma-based models on the iPhone to turn speech into cleaned-up text, removing filler words and mid-sentence corrections, free of charge.",
      "sourceUrl": "https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/google-ai-edge-eloquent-review-hero-ko.webp",
    "title": "Google AI Edge Eloquent 리뷰: 기기에서 하는 무료 받아쓰기",
    "seoTitle": "Google AI Edge Eloquent: 온디바이스 받아쓰기",
    "intro": "Google AI Edge Eloquent는 Google이 iPhone과 iPad용으로 제공하는 무료 받아쓰기 앱입니다. App Store 버전은 2026년 11월 5일에 나온 1.4.2입니다. 이 글은 [App Store 등록 정보](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)와 Google 페이지(2027년 1월 2일 확인)을 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Google AI Edge Eloquent는 iPhone과 iPad용 무료 받아쓰기 앱입니다. 기기에서 도는 Gemma 모델이 말을 정돈된 글로 바꿔 줍니다.",
    "twitterDescription": "Google AI Edge Eloquent: 기기 내 Gemma 모델을 쓰는 무료 받아쓰기.",
    "audience": "메모와 메시지를 음성으로 입력하는 iPhone·iPad 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Google AI Edge Eloquent 리뷰",
    "targetKeywords": [
      "Google AI Edge Eloquent 리뷰",
      "AI Edge Eloquent",
      "Google Eloquent 앱",
      "iPhone 오프라인 받아쓰기",
      "Gemma 받아쓰기",
      "Eloquent Google iOS",
      "무료 받아쓰기 앱",
      "Eloquent 개인정보"
    ],
    "current_models_mentioned": [
      "Gemma"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Eloquent는 iPhone에서 두서없는 말을 깔끔한 글로 바꿉니다.** **군말과 말 고침을 걸러 낸 결과를 복사할 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "오프라인에서 작동합니까?",
        "answer": "작동합니다. Google에 따르면 음성과 글 처리는 기기에서 이뤄지며, 일부 선택적 고급 기능은 클라우드를 씁니다.",
        "bullets": [
          "Google은 사용 제한 없는 무료라고 밝힙니다.",
          "iOS 또는 iPadOS 16 이상이 필요합니다.",
          "사용자의 어휘로 개인 사전을 만듭니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Google AI Edge Eloquent 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Google AI Edge Eloquent란?",
        "anchor": "what-is-google-ai-edge-eloquent"
      },
      {
        "label": "다운로드와 설치",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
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
            "text": "Eloquent는 기기 내 모델을 쓰는 Google의 무료 받아쓰기 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "편하게 말하면 의도한 문장으로 정리해 돌려줍니다."
          }
        ],
        "items": [
          "언어: 14개를 추가한 업데이트 이후 받아쓰기는 15개 언어입니다.",
          "사전: 편집할 수 있고 원하면 Google 계정에서 채웁니다.",
          "아직 없음: 키보드는 곧 제공한다고 안내합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 공식 자료를 바탕으로 합니다. 설치하거나 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Google AI Edge Eloquent 설치 전에",
        "content": "**기기 내 처리 설명과 함께 개인정보 라벨도 읽으십시오.**",
        "items": [
          "데이터 수집: Google이 작성하고 Apple이 검증하지 않은 [App Store 개인정보 라벨](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)에는 수집되어 사용자와 연결될 수 있는 데이터로 콘텐츠, 연락처 정보, 식별자, 사용 데이터 등이 적혀 있습니다.",
          "기기에 남는 것: Google은 음성과 대화가 기기를 벗어나지 않으며 일부 선택 기능에는 클라우드가 필요하다고 밝힙니다.",
          "Google 계정: 사전을 위한 연결은 선택 사항입니다.",
          "화면: 등록 정보의 앱 언어는 영어입니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-google-ai-edge-eloquent",
        "title": "Google AI Edge Eloquent란?",
        "content": [
          "**Google의 오픈 웨이트 Gemma 모델을 기반으로 한 받아쓰기 앱입니다.** Google은 [제품 페이지](https://developers.google.com/edge/eloquent)와 스토어에서 소개합니다.",
          "그대로 옮겨 적는 받아쓰기와 달리 더듬은 부분을 매끄러운 문장으로 고칩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드와 설치",
        "content": "**App Store에서 설치합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "iPhone / iPad",
            "내용": "iOS 또는 iPadOS 16.0 이상"
          },
          {
            "항목": "Apple Vision",
            "내용": "visionOS 1.0 이상"
          },
          {
            "항목": "다운로드",
            "내용": "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519), 표시 용량 140.2 MB"
          },
          {
            "항목": "웹사이트",
            "내용": "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)"
          }
        ],
        "note": "이 앱의 소스 코드는 공개되어 있지 않습니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**Google 등록 정보의 내용이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**글 다듬기:** “음”, “어”를 지우고 말 고침을 반영합니다.",
          "**개인 사전:** 자주 쓰는 용어를 익힙니다.",
          "**오프라인:** 연결 없이 작동합니다.",
          "**언어:** 스페인어, 독일어, 중국어, 일본어, 한국어, 힌디어 등."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Google은 모든 AI 처리가 iOS 기기에서 이뤄진다고 밝힙니다.** 음성과 기밀 대화는 기기에 남는다는 설명입니다.",
          "수집 데이터는 사용하는 기능에 따라 다를 수 있다고 라벨에 적혀 있습니다. Google의 [개인정보처리방침](https://policies.google.com/privacy)이 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사가 밝힌 내용입니다. PromptQuorum은 네트워크 트래픽을 확인하거나 코드를 감사하지 않았습니다."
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
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Whisper Notes](/ko/power-local-llm/whisper-notes-review)",
            "플랫폼": "iOS, macOS",
            "가격 / 라이선스": "무료·유료, Proprietary",
            "핵심 차이": "iPhone과 Mac용 오프라인 전사 앱"
          },
          {
            "앱": "[Hex](/ko/power-local-llm/hex-review)",
            "플랫폼": "macOS, Windows, Linux, iOS, Android",
            "가격 / 라이선스": "무료, MIT",
            "핵심 차이": "PC와 모바일용 오픈소스 받아쓰기"
          },
          {
            "앱": "[OpenLess](/ko/power-local-llm/openless-review)",
            "플랫폼": "macOS, Windows, Linux, Android, iOS",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "핵심 차이": "글 다듬기가 있는 오픈소스 받아쓰기"
          }
        ],
        "note": "필요한 작업에 맞춰 고르십시오. 이 도구들은 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "무료입니까?",
            "a": "그렇습니다. 등록 정보에 따르면 사용 제한이 없습니다."
          },
          {
            "q": "Android에도 있습니까?",
            "a": "이 글에서 확인한 등록 정보는 Apple 기기만 다룹니다."
          },
          {
            "q": "키보드로 쓸 수 있습니까?",
            "a": "아직은 아닙니다. 곧 제공한다고 안내합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Eloquent는 비용 없이 깔끔한 받아쓰기 글을 원하는 iPhone 사용자에게 맞습니다. 데이터 수집이 신경 쓰이면 라벨을 읽고 선택적 클라우드 기능은 꺼 두십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[App Store](https://apps.apple.com/us/app/google-ai-edge-eloquent/id6756505519)",
          "[developers.google.com/edge/eloquent](https://developers.google.com/edge/eloquent)",
          "[Google Privacy Policy](https://policies.google.com/privacy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Whisper Notes](/ko/power-local-llm/whisper-notes-review): iPhone과 Mac용 오프라인 전사 앱",
          "[Hex](/ko/power-local-llm/hex-review): PC와 모바일용 오픈소스 받아쓰기",
          "[OpenLess](/ko/power-local-llm/openless-review): 글 다듬기가 있는 오픈소스 받아쓰기",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
