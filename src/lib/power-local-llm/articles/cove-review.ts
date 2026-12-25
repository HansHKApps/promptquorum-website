// Cove Review: Mac AI chat app. Slug: cove-review. Sources read 2026-12-25, no hands-on testing: hicove.io, its privacy page, GitHub README, docs/faq, docs/privacy, docs/configuration, release notes beta.29.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://www.hicove.io/",
    "nugget": {
      "angle": "local history is not encrypted",
      "fact": "The README states that local-first describes storage, not model execution, and that local history is not encrypted by Cove.",
      "sourceUrl": "https://github.com/tokenfunplus/cove#features",
      "readDate": "2026-12-25"
    },
    "theme": "Easiest Desktop Apps",
    "title": "Cove Mac Review: History Is Unencrypted by Default",
    "seoTitle": "Cove Mac Review: History Is Unencrypted by Default",
    "intro": "Cove is a free, open-source AI chat app for Apple Silicon Macs. PromptQuorum has not installed or tested it; this review uses the maker's own pages.",
    "metaDescription": "Cove is a free open-source Mac app for offline and cloud AI chat. History stays on your Mac, unencrypted by default: check before installing this beta.",
    "twitterDescription": "Cove keeps AI chats on your Mac, but the database is not encrypted by default. What to know about this beta.",
    "audience": "Mac users who want one chat app for local and provider models and need to know where their text goes.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cove Mac review",
    "targetKeywords": [
      "Cove Mac review",
      "Cove AI app",
      "offline AI chat Mac",
      "compare AI models Mac app",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cove (version 0.1.0-beta.29, released 24 December 2026) is a free, MIT-licensed Mac app for chatting with models on your Mac or at a provider, including side-by-side comparison.** **It stores history locally, but the maker says that database is not encrypted by default.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Cove keep my prompts on my Mac?",
        "answer": "Yes with a model installed in Cove or a server on the same Mac such as Ollama, as long as web search is off. With a cloud provider, the prompt and selected context go to that provider.",
        "bullets": [
          "Needs an Apple Silicon Mac with macOS 13 or later; there is no Intel build.",
          "Offline chat models are downloaded inside the app.",
          "No account is needed for the Mac app.",
          "It is still a beta, published as a pre-release."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Cove?",
        "anchor": "what-is-cove"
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
            "text": "Cove is a menu-bar app that opens a chat window in your browser or a quick panel and talks to local or cloud models."
          },
          {
            "type": "plain-terms",
            "text": "One place to ask several AI models the same question, keep the answers on your Mac and pick the one you like."
          }
        ],
        "items": [
          "Maintenance: beta 29 was published on 24 December 2026, so no stale-project warning applies.",
          "Comparison: up to four models can answer one turn.",
          "Licence: MIT; third-party parts keep their own terms.",
          "Price: free; cloud providers bill their own usage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources read on 25 December 2026; PromptQuorum has not installed or tested Cove."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Cove",
        "content": "**Back up your Cove data before upgrading: beta 29 changes the database, and older builds cannot open it.**",
        "items": [
          "Storage: per the [privacy model](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md), Cove uses an unencrypted SQLite database by default; an encrypted volume is an option on macOS.",
          "Where text goes: the [README](https://github.com/tokenfunplus/cove#features) says local-first describes storage, not model execution.",
          "Upgrades: the [release notes](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md) warn that beta 28 and earlier cannot read upgraded data.",
          "Alternatives: [Jan](/power-local-llm/jan-review) or [LM Studio](/power-local-llm/lm-studio-review) if you also need Windows or Linux.",
          "What this page adds: the data destinations and upgrade risk before you download."
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "What Is Cove?",
        "content": [
          "**Cove combines local offline chat, connections to providers and model comparison in one Mac app.** A SwiftUI menu-bar launcher starts a small local service and opens the chat in your browser or a native quick panel.",
          "Beyond chat, it lists multi-model debates, attached files with citations, document search, Mini Apps, phone pairing over Wi-Fi and a companion Chrome extension."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Cove is a signed and notarized disk image for Apple Silicon.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Download",
            "How to get it": "[Beta 29 release](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29), DMG (about 222 MB)"
          },
          {
            "Option": "Price",
            "How to get it": "Free; no paid plan listed"
          },
          {
            "Option": "Website",
            "How to get it": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Website privacy page](https://www.hicove.io/privacy) and [privacy model](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "The release notes say the app and disk image are signed with Developer ID and notarized by Apple, and publish a SHA-256 checksum."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**Cove runs only on Apple Silicon Macs.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Chip",
            "What the sources say": "Apple Silicon (no Intel support)"
          },
          {
            "Item": "System",
            "What the sources say": "macOS 13 or later; some models need newer"
          },
          {
            "Item": "Local models",
            "What the sources say": "About 491 MB to about 2 GB each, optional"
          },
          {
            "Item": "Files",
            "What the sources say": "Up to four per turn, 4 MiB each"
          },
          {
            "Item": "Interface",
            "What the sources say": "English"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "items": [
          "**Providers.** Presets include Ollama, LM Studio, OpenAI, OpenRouter, NearAI, MiniMax and TrustedRouter, plus custom endpoints.",
          "**Offline models.** Models installed in the app run without a provider key or remote request.",
          "**Documents.** PDFs with text, Markdown and code can be attached; scanned PDFs need OCR first.",
          "**Web search.** Optional, through Tavily, Linkup or Exa; search queries then leave your Mac.",
          "**Encrypted inference.** For supported NEAR AI models, Cove lists browser-side encryption and attestation."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Cove has no account or cloud conversation store, and provider keys go into the macOS Keychain by default.** Prompts, chosen context and extracted text of attachments are sent to whichever provider you select.",
          "Phone pairing in standard mode contacts the hicove.io pairing site, which sees IP addresses and timing; chat content travels over an encrypted direct channel, per the privacy model."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker's statements. PromptQuorum has not inspected the app's network traffic or verified the encryption claims."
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
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Apache-2.0 (variant)",
            "Key difference": "Open-source chat app that also runs on Windows and Linux"
          },
          {
            "App": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Proprietary",
            "Key difference": "Free proprietary app with a large model browser"
          },
          {
            "App": "[Msty](/power-local-llm/msty-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Closed source",
            "Key difference": "Desktop chat app for local and cloud models"
          }
        ],
        "note": "None of these was tested against Cove; check each app's own page before choosing."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Cove read scanned PDFs?",
            "a": "Not directly. The FAQ says scanned-only PDFs need OCR before file chat can read them."
          },
          {
            "q": "Can I use a server I already run?",
            "a": "Yes. Ollama and LM Studio presets point at their default local addresses; load a model there first."
          },
          {
            "q": "Can I use it from my phone?",
            "a": "Yes, after pairing over the same Wi-Fi; the Mac runs the models and saves the changes."
          },
          {
            "q": "Is the interface translated?",
            "a": "No. The FAQ says it is English, though messages and titles accept other languages."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cove is an ambitious, fast-updating beta for Apple Silicon owners who want local and provider models side by side. Keep backups, treat the history file as readable by anyone with access to your account unless you encrypt it, and check which model a chat uses before pasting anything sensitive. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Cove website](https://www.hicove.io/)",
          "[Cove repository and README](https://github.com/tokenfunplus/cove)",
          "[Privacy and trust model](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[FAQ](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[Configuration reference](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[Beta 29 release](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Jan Review](/power-local-llm/jan-review) — open-source local chat for three systems.",
          "[LM Studio Review](/power-local-llm/lm-studio-review) — a desktop app with a model browser.",
          "[Msty Review](/power-local-llm/msty-review) — local and cloud chat in one app.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove Mac Review: History Is Unencrypted by Default",
      "description": "Cove is a free open-source Mac app for offline and cloud AI chat. History stays on your Mac, unencrypted by default: check before installing this beta.",
      "url": "https://www.promptquorum.com/power-local-llm/cove-review",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cove-review"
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
          "name": "Cove",
          "item": "https://www.promptquorum.com/power-local-llm/cove-review"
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
    "theme": "Easiest Desktop Apps",
    "title": "Cove für Mac Review: Verlauf ab Werk unverschlüsselt",
    "seoTitle": "Cove für Mac Review: Verlauf ab Werk unverschlüsselt",
    "intro": "Cove ist eine kostenlose, quelloffene KI-Chat-App für Macs mit Apple Silicon. PromptQuorum hat sie nicht installiert oder getestet; dieses Review stützt sich auf die Angaben des Anbieters.",
    "metaDescription": "Cove ist eine kostenlose Open-Source-App für Mac mit Offline- und Cloud-Chat. Der Verlauf bleibt lokal, aber ab Werk unverschlüsselt. Vor der Beta prüfen.",
    "twitterDescription": "Cove speichert KI-Chats auf Ihrem Mac, die Datenbank ist aber standardmäßig unverschlüsselt. Das sollten Sie wissen.",
    "audience": "Mac-Nutzer, die eine Chat-App für lokale und Anbieter-Modelle suchen und wissen möchten, wohin ihr Text geht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cove Mac Review",
    "targetKeywords": [
      "Cove Mac Review",
      "Cove KI App",
      "Offline KI Chat Mac",
      "KI-Modelle vergleichen Mac App",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cove (Version 0.1.0-beta.29, veröffentlicht am 24. Dezember 2026) ist eine kostenlose Mac-App unter MIT-Lizenz zum Chatten mit Modellen auf dem Mac oder bei einem Anbieter, auch im direkten Vergleich.** **Der Verlauf liegt lokal, laut Anbieter ist diese Datenbank aber standardmäßig nicht verschlüsselt.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Eingaben bei Cove auf dem Mac?",
        "answer": "Ja, mit einem in Cove installierten Modell oder einem Server auf demselben Mac wie Ollama, solange die Websuche aus ist. Bei einem Cloud-Anbieter gehen Eingabe und ausgewählter Kontext dorthin.",
        "bullets": [
          "Nötig ist ein Mac mit Apple Silicon und macOS 13 oder neuer; eine Intel-Version gibt es nicht.",
          "Offline-Modelle werden in der App heruntergeladen.",
          "Für die Mac-App ist kein Konto nötig.",
          "Die App ist noch eine Beta und als Vorabversion veröffentlicht."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Cove?",
        "anchor": "what-is-cove"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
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
            "text": "Cove ist eine Menüleisten-App, die ein Chatfenster im Browser oder ein Schnellfenster öffnet und lokale oder Cloud-Modelle anspricht."
          },
          {
            "type": "plain-terms",
            "text": "Ein Ort, um mehreren KI-Modellen dieselbe Frage zu stellen, die Antworten auf dem Mac zu behalten und die beste zu wählen."
          }
        ],
        "items": [
          "Pflege: Beta 29 erschien am 24. Dezember 2026, daher gilt keine Warnung vor einem stillstehenden Projekt.",
          "Vergleich: Bis zu vier Modelle können dieselbe Frage beantworten.",
          "Lizenz: MIT; Drittanbieter-Bestandteile haben eigene Bedingungen.",
          "Preis: kostenlos; Cloud-Anbieter rechnen ihre Nutzung selbst ab."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Quellen gelesen am 25. Dezember 2026; PromptQuorum hat Cove weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Cove installieren",
        "content": "**Sichern Sie Ihre Cove-Daten vor dem Update: Beta 29 ändert die Datenbank, und ältere Versionen können sie nicht mehr öffnen.**",
        "items": [
          "Speicherung: Laut [Datenschutzmodell](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md) nutzt Cove standardmäßig eine unverschlüsselte SQLite-Datenbank; unter macOS ist ein verschlüsseltes Volume möglich.",
          "Weg der Texte: Das [README](https://github.com/tokenfunplus/cove#features) sagt, „local-first“ beschreibe die Speicherung, nicht die Modellausführung.",
          "Updates: Die [Versionshinweise](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md) warnen, dass Beta 28 und älter die neuen Daten nicht lesen können.",
          "Alternativen: [Jan](/de/power-local-llm/jan-review) oder [LM Studio](/de/power-local-llm/lm-studio-review), wenn Sie auch Windows oder Linux brauchen.",
          "Was diese Seite ergänzt: die Datenziele und das Update-Risiko vor dem Download."
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "Was ist Cove?",
        "content": [
          "**Cove vereint Offline-Chat, Anbieteranbindung und Modellvergleich in einer Mac-App.** Ein SwiftUI-Starter in der Menüleiste startet einen kleinen lokalen Dienst und öffnet den Chat im Browser oder in einem nativen Schnellfenster.",
          "Darüber hinaus nennt das Projekt Debatten zwischen mehreren Modellen, angehängte Dateien mit Quellenverweisen, Dokumentensuche, Mini-Apps, Kopplung mit dem Telefon über WLAN und eine Chrome-Erweiterung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Cove ist ein signiertes und notarisiertes Disk-Image für Apple Silicon.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Download",
            "So bekommen Sie es": "[Release Beta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29), DMG (etwa 222 MB)"
          },
          {
            "Option": "Preis",
            "So bekommen Sie es": "Kostenlos; kein Bezahltarif genannt"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "[Datenschutzseite der Website](https://www.hicove.io/privacy) und [Datenschutzmodell](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "Laut Versionshinweisen sind App und Disk-Image mit Developer ID signiert und von Apple notarisiert; eine SHA-256-Prüfsumme liegt bei."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Cove läuft nur auf Macs mit Apple Silicon.**"
        ],
        "columns": [
          "Punkt",
          "Was die Quellen sagen"
        ],
        "rows": [
          {
            "Punkt": "Chip",
            "Was die Quellen sagen": "Apple Silicon (kein Intel)"
          },
          {
            "Punkt": "System",
            "Was die Quellen sagen": "macOS 13+; manche Modelle brauchen neuer"
          },
          {
            "Punkt": "Lokale Modelle",
            "Was die Quellen sagen": "Etwa 491 MB bis 2 GB je Modell, optional"
          },
          {
            "Punkt": "Dateien",
            "Was die Quellen sagen": "Bis zu vier pro Anfrage, je 4 MiB"
          },
          {
            "Punkt": "Oberfläche",
            "Was die Quellen sagen": "Englisch"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "items": [
          "**Anbieter.** Vorlagen für Ollama, LM Studio, OpenAI, OpenRouter, NearAI, MiniMax und TrustedRouter, dazu eigene Endpunkte.",
          "**Offline-Modelle.** In der App installierte Modelle laufen ohne API-Schlüssel und ohne Anfrage nach außen.",
          "**Dokumente.** PDFs mit Text, Markdown und Code lassen sich anhängen; gescannte PDFs brauchen vorher OCR.",
          "**Websuche.** Optional über Tavily, Linkup oder Exa; dann verlassen Suchanfragen den Mac.",
          "**Verschlüsselte Inferenz.** Für unterstützte NEAR-AI-Modelle nennt Cove Verschlüsselung im Browser und Attestierung."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Cove hat weder Konto noch Cloud-Speicher für Unterhaltungen; Anbieterschlüssel liegen standardmäßig im macOS-Schlüsselbund.** Eingaben, gewählter Kontext und der ausgelesene Text von Anhängen gehen an den gewählten Anbieter.",
          "Die Standard-Kopplung mit dem Telefon kontaktiert die Seite hicove.io, die IP-Adressen und Zeitpunkte sieht; Chatinhalte laufen laut Datenschutzmodell über einen verschlüsselten Direktkanal."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat weder den Netzwerkverkehr noch die Verschlüsselung geprüft."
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
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Apache-2.0 (Variante)",
            "Wichtigster Unterschied": "Quelloffene Chat-App auch für Windows und Linux"
          },
          {
            "App": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Proprietär",
            "Wichtigster Unterschied": "Kostenlose proprietäre App mit großem Modellkatalog"
          },
          {
            "App": "[Msty](/de/power-local-llm/msty-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Closed Source",
            "Wichtigster Unterschied": "Desktop-Chat für lokale und Cloud-Modelle"
          }
        ],
        "note": "Keine dieser Apps wurde gegen Cove getestet; prüfen Sie vor der Wahl die jeweilige Website."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Liest Cove gescannte PDFs?",
            "a": "Nicht direkt. Laut FAQ brauchen reine Scan-PDFs erst eine OCR, bevor der Datei-Chat sie lesen kann."
          },
          {
            "q": "Kann ich einen vorhandenen Server nutzen?",
            "a": "Ja. Die Vorlagen für Ollama und LM Studio zeigen auf deren lokale Standardadressen; laden Sie dort zuerst ein Modell."
          },
          {
            "q": "Kann ich Cove vom Telefon aus nutzen?",
            "a": "Ja, nach der Kopplung im selben WLAN; der Mac führt die Modelle aus und speichert Änderungen."
          },
          {
            "q": "Ist die Oberfläche auf Deutsch?",
            "a": "Nein. Laut FAQ ist sie auf Englisch; Nachrichten und Titel nehmen aber andere Sprachen an."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Cove ist eine ehrgeizige, häufig aktualisierte Beta für Besitzer von Apple-Silicon-Macs, die lokale und Anbieter-Modelle nebeneinander nutzen wollen. Sichern Sie Ihre Daten, behandeln Sie die Verlaufsdatei als lesbar für jeden mit Zugang zu Ihrem Benutzerkonto, solange Sie sie nicht verschlüsseln, und prüfen Sie vor sensiblen Eingaben, welches Modell antwortet. PromptQuorum hat die App nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Cove-Website](https://www.hicove.io/)",
          "[Cove-Repository und README](https://github.com/tokenfunplus/cove)",
          "[Datenschutz- und Vertrauensmodell](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[FAQ](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[Konfigurationsreferenz](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[Release Beta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Jan Review](/de/power-local-llm/jan-review) — quelloffener lokaler Chat für drei Systeme.",
          "[LM Studio Review](/de/power-local-llm/lm-studio-review) — Desktop-App mit Modellkatalog.",
          "[Msty Review](/de/power-local-llm/msty-review) — lokaler und Cloud-Chat in einer App.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog für lokale KI-Werkzeuge."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove für Mac Review: Verlauf ab Werk unverschlüsselt",
      "description": "Cove ist eine kostenlose Open-Source-App für Mac mit Offline- und Cloud-Chat. Der Verlauf bleibt lokal, aber ab Werk unverschlüsselt. Vor der Beta prüfen.",
      "url": "https://www.promptquorum.com/de/power-local-llm/cove-review",
      "inLanguage": "de",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/cove-review"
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
          "name": "Startseite",
          "item": "https://www.promptquorum.com/de"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/de/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cove",
          "item": "https://www.promptquorum.com/de/power-local-llm/cove-review"
        }
      ]
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Cove pour Mac : historique non chiffré par défaut",
    "seoTitle": "Cove pour Mac : historique non chiffré par défaut",
    "intro": "Cove est une application de chat IA gratuite et open source pour les Mac à puce Apple. PromptQuorum ne l’a ni installée ni testée ; cet avis repose sur les pages de l’éditeur.",
    "metaDescription": "Cove est une app Mac gratuite et open source pour le chat IA hors ligne ou cloud. L’historique reste local mais non chiffré par défaut : à vérifier avant.",
    "twitterDescription": "Cove garde vos discussions IA sur le Mac, mais la base n’est pas chiffrée par défaut. Ce qu’il faut savoir.",
    "audience": "Utilisateurs de Mac qui veulent une seule app pour des modèles locaux et de fournisseurs et savoir où part leur texte.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cove Mac avis",
    "targetKeywords": [
      "Cove Mac avis",
      "application IA Cove",
      "chat IA hors ligne Mac",
      "comparer modèles IA Mac",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cove (version 0.1.0-beta.29, publiée le 24 décembre 2026) est une application Mac gratuite sous licence MIT pour discuter avec des modèles sur le Mac ou chez un fournisseur, y compris côte à côte.** **L’historique est local, mais l’éditeur précise que cette base n’est pas chiffrée par défaut.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Mes consignes restent-elles sur mon Mac ?",
        "answer": "Oui avec un modèle installé dans Cove ou un serveur sur le même Mac comme Ollama, si la recherche web est désactivée. Avec un fournisseur cloud, la consigne et le contexte choisi lui sont envoyés.",
        "bullets": [
          "Il faut un Mac à puce Apple sous macOS 13 ou plus ; aucune version Intel.",
          "Les modèles hors ligne se téléchargent dans l’application.",
          "Aucun compte n’est requis pour l’app Mac.",
          "C’est encore une bêta, publiée en préversion."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Cove ?",
        "anchor": "what-is-cove"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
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
        "label": "Alternatives à comparer",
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
            "text": "Cove est une app de barre des menus qui ouvre une discussion dans le navigateur ou un panneau rapide, avec des modèles locaux ou cloud."
          },
          {
            "type": "plain-terms",
            "text": "Un seul endroit pour poser la même question à plusieurs modèles, garder les réponses sur le Mac et choisir la meilleure."
          }
        ],
        "items": [
          "Maintenance : la bêta 29 date du 24 décembre 2026, aucune alerte de projet à l’abandon ne s’applique.",
          "Comparaison : jusqu’à quatre modèles répondent au même tour.",
          "Licence : MIT ; les composants tiers gardent leurs conditions.",
          "Prix : gratuit ; les fournisseurs cloud facturent leur usage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sources consultées le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Cove."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Cove",
        "content": "**Sauvegardez vos données avant la mise à jour : la bêta 29 modifie la base et les anciennes versions ne peuvent plus l’ouvrir.**",
        "items": [
          "Stockage : selon le [modèle de confidentialité](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md), Cove utilise par défaut une base SQLite non chiffrée ; un volume chiffré est possible sous macOS.",
          "Destination du texte : le [README](https://github.com/tokenfunplus/cove#features) précise que « local-first » désigne le stockage, pas l’exécution du modèle.",
          "Mises à jour : les [notes de version](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md) avertissent que la bêta 28 et les précédentes ne lisent pas les données mises à niveau.",
          "Alternatives : [Jan](/fr/power-local-llm/jan-review) ou [LM Studio](/fr/power-local-llm/lm-studio-review) s’il vous faut aussi Windows ou Linux.",
          "Ce que cette page apporte : les destinations des données et le risque de mise à jour avant le téléchargement."
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "Qu’est-ce que Cove ?",
        "content": [
          "**Cove réunit discussion hors ligne, connexion à des fournisseurs et comparaison de modèles dans une app Mac.** Un lanceur SwiftUI dans la barre des menus démarre un petit service local et ouvre la discussion dans le navigateur ou un panneau natif.",
          "Le projet cite aussi les débats entre modèles, les fichiers joints avec citations, la recherche documentaire, les Mini Apps, l’appairage d’un téléphone en Wi-Fi et une extension Chrome."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Cove est une image disque signée et notarisée pour les puces Apple.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Téléchargement",
            "Comment l’obtenir": "[Version bêta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29), DMG (environ 222 Mo)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit ; aucune offre payante affichée"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Page confidentialité du site](https://www.hicove.io/privacy) et [modèle de confidentialité](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "Selon les notes de version, l’app et l’image disque sont signées Developer ID et notariées par Apple, avec une empreinte SHA-256 publiée."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Cove ne fonctionne que sur les Mac à puce Apple.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Puce",
            "Ce que disent les sources": "Apple Silicon (pas d’Intel)"
          },
          {
            "Élément": "Système",
            "Ce que disent les sources": "macOS 13+ ; certains modèles exigent plus"
          },
          {
            "Élément": "Modèles locaux",
            "Ce que disent les sources": "Environ 491 Mo à 2 Go chacun, optionnels"
          },
          {
            "Élément": "Fichiers",
            "Ce que disent les sources": "Quatre par message, 4 Mio chacun"
          },
          {
            "Élément": "Interface",
            "Ce que disent les sources": "Anglais"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "items": [
          "**Fournisseurs.** Préréglages Ollama, LM Studio, OpenAI, OpenRouter, NearAI, MiniMax et TrustedRouter, plus points d’accès personnalisés.",
          "**Modèles hors ligne.** Les modèles installés dans l’app tournent sans clé ni requête distante.",
          "**Documents.** PDF avec texte, Markdown et code peuvent être joints ; les PDF scannés exigent d’abord l’OCR.",
          "**Recherche web.** Facultative via Tavily, Linkup ou Exa ; les requêtes quittent alors le Mac.",
          "**Inférence chiffrée.** Pour certains modèles NEAR AI, Cove annonce un chiffrement côté navigateur et une attestation."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Cove n’a ni compte ni stockage cloud des conversations, et les clés fournisseur vont par défaut dans le trousseau macOS.** Consignes, contexte choisi et texte extrait des pièces jointes partent vers le fournisseur sélectionné.",
          "L’appairage standard d’un téléphone contacte le site hicove.io, qui voit les adresses IP et les horaires ; le contenu passe par un canal direct chiffré, selon le modèle de confidentialité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations de l’éditeur. PromptQuorum n’a ni inspecté le trafic ni vérifié le chiffrement."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives à comparer",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Apache-2.0 (variante)",
            "Différence principale": "App open source aussi sous Windows et Linux"
          },
          {
            "Application": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Propriétaire",
            "Différence principale": "App propriétaire gratuite au vaste catalogue"
          },
          {
            "Application": "[Msty](/fr/power-local-llm/msty-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Code fermé",
            "Différence principale": "Chat de bureau pour modèles locaux et cloud"
          }
        ],
        "note": "Aucune de ces apps n’a été comparée en test à Cove ; consultez chaque site avant de choisir."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Cove lit-il les PDF scannés ?",
            "a": "Pas directement. Selon la FAQ, les PDF uniquement scannés doivent passer par l’OCR avant la discussion sur fichier."
          },
          {
            "q": "Puis-je utiliser mon serveur existant ?",
            "a": "Oui. Les préréglages Ollama et LM Studio visent leurs adresses locales par défaut ; chargez d’abord un modèle."
          },
          {
            "q": "Peut-on l’utiliser depuis un téléphone ?",
            "a": "Oui, après appairage sur le même Wi-Fi ; le Mac exécute les modèles et enregistre les changements."
          },
          {
            "q": "L’interface est-elle en français ?",
            "a": "Non. La FAQ indique qu’elle est en anglais, mais messages et titres acceptent d’autres langues."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cove est une bêta ambitieuse et souvent mise à jour pour les possesseurs de Mac à puce Apple qui veulent modèles locaux et de fournisseurs côte à côte. Sauvegardez, considérez le fichier d’historique comme lisible par quiconque accède à votre session tant qu’il n’est pas chiffré, et vérifiez quel modèle répond avant d’y coller des données sensibles. PromptQuorum ne l’a pas testée."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Cove](https://www.hicove.io/)",
          "[Dépôt et README de Cove](https://github.com/tokenfunplus/cove)",
          "[Modèle de confidentialité et de confiance](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[FAQ](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[Référence de configuration](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[Version bêta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Jan](/fr/power-local-llm/jan-review) — chat local open source pour trois systèmes.",
          "[Avis LM Studio](/fr/power-local-llm/lm-studio-review) — application de bureau avec catalogue de modèles.",
          "[Avis Msty](/fr/power-local-llm/msty-review) — chat local et cloud dans une app.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove pour Mac : historique non chiffré par défaut",
      "description": "Cove est une app Mac gratuite et open source pour le chat IA hors ligne ou cloud. L’historique reste local mais non chiffré par défaut : à vérifier avant.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/cove-review",
      "inLanguage": "fr",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/cove-review"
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
          "name": "Accueil",
          "item": "https://www.promptquorum.com/fr"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/fr/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cove",
          "item": "https://www.promptquorum.com/fr/power-local-llm/cove-review"
        }
      ]
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Cove para Mac: el historial va sin cifrar por defecto",
    "seoTitle": "Cove para Mac: el historial va sin cifrar por defecto",
    "intro": "Cove es una app gratuita y de código abierto de chat con IA para Mac con Apple Silicon. PromptQuorum no la ha instalado ni probado; este análisis usa las páginas del creador.",
    "metaDescription": "Cove es una app gratuita y abierta de Mac para chat de IA sin conexión o en la nube. El historial queda local sin cifrar por defecto: revísalo antes.",
    "twitterDescription": "Cove guarda tus chats de IA en el Mac, pero la base no está cifrada por defecto. Lo que conviene saber.",
    "audience": "Usuarios de Mac que quieren una sola app para modelos locales y de proveedores y saber adónde va su texto.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cove Mac análisis",
    "targetKeywords": [
      "Cove Mac análisis",
      "app de IA Cove",
      "chat IA sin conexión Mac",
      "comparar modelos IA Mac",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cove (versión 0.1.0-beta.29, publicada el 24 de diciembre de 2026) es una app de Mac gratuita con licencia MIT para chatear con modelos en el Mac o en un proveedor, también en paralelo.** **El historial es local, pero el creador indica que esa base no está cifrada por defecto.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Mis consultas se quedan en el Mac?",
        "answer": "Sí con un modelo instalado en Cove o un servidor en el mismo Mac como Ollama, si la búsqueda web está desactivada. Con un proveedor en la nube, la consulta y el contexto elegido se envían a él.",
        "bullets": [
          "Requiere un Mac con Apple Silicon y macOS 13 o posterior; no hay versión para Intel.",
          "Los modelos sin conexión se descargan desde la app.",
          "La app de Mac no necesita cuenta.",
          "Sigue en beta y se publica como versión preliminar."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Cove?",
        "anchor": "what-is-cove"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Cove es una app de la barra de menús que abre un chat en el navegador o en un panel rápido con modelos locales o en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Un solo sitio para hacer la misma pregunta a varios modelos, guardar las respuestas en tu Mac y elegir la mejor."
          }
        ],
        "items": [
          "Mantenimiento: la beta 29 es del 24 de diciembre de 2026, así que no aplica ningún aviso de proyecto abandonado.",
          "Comparación: hasta cuatro modelos responden en el mismo turno.",
          "Licencia: MIT; los componentes de terceros mantienen sus condiciones.",
          "Precio: gratis; los proveedores en la nube cobran su uso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fuentes consultadas el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Cove."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Cove",
        "content": "**Haz copia de tus datos antes de actualizar: la beta 29 cambia la base de datos y las versiones anteriores no pueden abrirla.**",
        "items": [
          "Almacenamiento: según el [modelo de privacidad](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md), Cove usa por defecto una base SQLite sin cifrar; en macOS se puede usar un volumen cifrado.",
          "Destino del texto: el [README](https://github.com/tokenfunplus/cove#features) aclara que «local-first» se refiere al almacenamiento, no a dónde se ejecuta el modelo.",
          "Actualizaciones: las [notas de versión](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md) avisan de que la beta 28 y anteriores no leen los datos actualizados.",
          "Alternativas: [Jan](/es/power-local-llm/jan-review) o [LM Studio](/es/power-local-llm/lm-studio-review) si también necesitas Windows o Linux.",
          "Lo que añade esta página: los destinos de los datos y el riesgo de actualización antes de descargar."
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "¿Qué es Cove?",
        "content": [
          "**Cove reúne chat sin conexión, conexión con proveedores y comparación de modelos en una app de Mac.** Un lanzador en la barra de menús inicia un pequeño servicio local y abre el chat en el navegador o en un panel nativo.",
          "El proyecto menciona además debates entre modelos, archivos adjuntos con citas, búsqueda en documentos, Mini Apps, vinculación con el teléfono por Wi-Fi y una extensión de Chrome."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Cove es una imagen de disco firmada y notarizada para Apple Silicon.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "[Versión beta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29), DMG (unos 222 MB)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; no se anuncia plan de pago"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[Página de privacidad de la web](https://www.hicove.io/privacy) y [modelo de privacidad](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "Las notas de versión dicen que la app y la imagen están firmadas con Developer ID y notarizadas por Apple, y publican una suma SHA-256."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Cove solo funciona en Mac con Apple Silicon.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Chip",
            "Qué dicen las fuentes": "Apple Silicon (sin Intel)"
          },
          {
            "Aspecto": "Sistema",
            "Qué dicen las fuentes": "macOS 13+; algunos modelos piden más"
          },
          {
            "Aspecto": "Modelos locales",
            "Qué dicen las fuentes": "De unos 491 MB a 2 GB cada uno, opcionales"
          },
          {
            "Aspecto": "Archivos",
            "Qué dicen las fuentes": "Cuatro por turno, 4 MiB cada uno"
          },
          {
            "Aspecto": "Interfaz",
            "Qué dicen las fuentes": "Inglés"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "items": [
          "**Proveedores.** Ajustes para Ollama, LM Studio, OpenAI, OpenRouter, NearAI, MiniMax y TrustedRouter, además de direcciones propias.",
          "**Modelos sin conexión.** Los modelos instalados en la app funcionan sin clave ni peticiones remotas.",
          "**Documentos.** Se pueden adjuntar PDF con texto, Markdown y código; los PDF escaneados necesitan antes OCR.",
          "**Búsqueda web.** Opcional con Tavily, Linkup o Exa; las consultas salen entonces del Mac.",
          "**Inferencia cifrada.** Para ciertos modelos de NEAR AI, Cove anuncia cifrado en el navegador y atestación."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Cove no tiene cuenta ni almacén de conversaciones en la nube, y las claves van por defecto al Llavero de macOS.** Las consultas, el contexto elegido y el texto extraído de los adjuntos se envían al proveedor que selecciones.",
          "La vinculación estándar con el teléfono contacta con hicove.io, que ve direcciones IP y horarios; el contenido viaja por un canal directo cifrado, según el modelo de privacidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del creador. PromptQuorum no ha inspeccionado el tráfico ni verificado el cifrado."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Apache-2.0 (variante)",
            "Diferencia principal": "App de código abierto también en Windows y Linux"
          },
          {
            "App": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Propietaria",
            "Diferencia principal": "App propietaria gratuita con gran catálogo"
          },
          {
            "App": "[Msty](/es/power-local-llm/msty-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Código cerrado",
            "Diferencia principal": "Chat de escritorio para modelos locales y en la nube"
          }
        ],
        "note": "Ninguna de estas apps se probó frente a Cove; revisa cada web antes de elegir."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Lee Cove PDF escaneados?",
            "a": "No directamente. Según las preguntas frecuentes, los PDF solo escaneados necesitan OCR antes del chat con archivos."
          },
          {
            "q": "¿Puedo usar un servidor que ya tengo?",
            "a": "Sí. Los ajustes de Ollama y LM Studio apuntan a sus direcciones locales; carga antes un modelo allí."
          },
          {
            "q": "¿Puedo usarlo desde el móvil?",
            "a": "Sí, tras vincularlo en la misma Wi-Fi; el Mac ejecuta los modelos y guarda los cambios."
          },
          {
            "q": "¿La interfaz está en español?",
            "a": "No. Según las preguntas frecuentes está en inglés, aunque los mensajes y títulos admiten otros idiomas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Cove es una beta ambiciosa y muy actualizada para quien tiene un Mac con Apple Silicon y quiere modelos locales y de proveedores a la vez. Haz copias, considera que el archivo del historial puede leerlo quien acceda a tu cuenta mientras no lo cifres y comprueba qué modelo responde antes de pegar datos sensibles. PromptQuorum no la ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Cove](https://www.hicove.io/)",
          "[Repositorio y README de Cove](https://github.com/tokenfunplus/cove)",
          "[Modelo de privacidad y confianza](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[Preguntas frecuentes](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[Referencia de configuración](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[Versión beta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Jan](/es/power-local-llm/jan-review) — chat local de código abierto para tres sistemas.",
          "[Análisis de LM Studio](/es/power-local-llm/lm-studio-review) — app de escritorio con catálogo de modelos.",
          "[Análisis de Msty](/es/power-local-llm/msty-review) — chat local y en la nube en una app.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove para Mac: el historial va sin cifrar por defecto",
      "description": "Cove es una app gratuita y abierta de Mac para chat de IA sin conexión o en la nube. El historial queda local sin cifrar por defecto: revísalo antes.",
      "url": "https://www.promptquorum.com/es/power-local-llm/cove-review",
      "inLanguage": "es",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/cove-review"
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
          "name": "Inicio",
          "item": "https://www.promptquorum.com/es"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/es/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cove",
          "item": "https://www.promptquorum.com/es/power-local-llm/cove-review"
        }
      ]
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Cove para Mac: histórico sem criptografia por padrão",
    "seoTitle": "Cove para Mac: histórico sem criptografia por padrão",
    "intro": "O Cove é um app gratuito e de código aberto de chat com IA para Mac com Apple Silicon. O PromptQuorum não o instalou nem testou; esta análise usa as páginas do desenvolvedor.",
    "metaDescription": "Cove é um app gratuito e aberto para Mac com chat de IA offline ou na nuvem. O histórico fica local, sem criptografia por padrão: confira antes de usar.",
    "twitterDescription": "O Cove guarda seus chats de IA no Mac, mas o banco não é criptografado por padrão. Veja o que saber.",
    "audience": "Usuários de Mac que querem um só app para modelos locais e de provedores e saber para onde vai o texto.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cove Mac análise",
    "targetKeywords": [
      "Cove Mac análise",
      "app de IA Cove",
      "chat de IA offline Mac",
      "comparar modelos de IA Mac",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**O Cove (versão 0.1.0-beta.29, publicada em 24 de dezembro de 2026) é um app de Mac gratuito sob licença MIT para conversar com modelos no Mac ou em um provedor, inclusive lado a lado.** **O histórico é local, mas o desenvolvedor informa que esse banco não é criptografado por padrão.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Minhas perguntas ficam no Mac?",
        "answer": "Sim com um modelo instalado no Cove ou um servidor no mesmo Mac, como o Ollama, desde que a busca na web esteja desligada. Com um provedor na nuvem, a pergunta e o contexto escolhido vão para ele.",
        "bullets": [
          "Exige um Mac com Apple Silicon e macOS 13 ou mais recente; não há versão para Intel.",
          "Os modelos offline são baixados pelo app.",
          "O app de Mac não exige conta.",
          "Ainda é beta, publicado como pré-lançamento."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Cove?",
        "anchor": "what-is-cove"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
            "text": "O Cove é um app da barra de menus que abre um chat no navegador ou num painel rápido com modelos locais ou na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Um lugar só para fazer a mesma pergunta a vários modelos, guardar as respostas no Mac e escolher a melhor."
          }
        ],
        "items": [
          "Manutenção: a beta 29 é de 24 de dezembro de 2026, então não há aviso de projeto parado.",
          "Comparação: até quatro modelos respondem na mesma rodada.",
          "Licença: MIT; componentes de terceiros mantêm seus termos.",
          "Preço: gratuito; provedores na nuvem cobram o uso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fontes lidas em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Cove."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Cove",
        "content": "**Faça backup antes de atualizar: a beta 29 muda o banco de dados e versões antigas não conseguem abri-lo.**",
        "items": [
          "Armazenamento: segundo o [modelo de privacidade](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md), o Cove usa por padrão um banco SQLite sem criptografia; no macOS há a opção de volume criptografado.",
          "Destino do texto: o [README](https://github.com/tokenfunplus/cove#features) diz que \"local-first\" se refere ao armazenamento, não à execução do modelo.",
          "Atualizações: as [notas da versão](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md) avisam que a beta 28 e anteriores não leem os dados atualizados.",
          "Alternativas: [Jan](/pt/power-local-llm/jan-review) ou [LM Studio](/pt/power-local-llm/lm-studio-review) se você também precisa de Windows ou Linux.",
          "O que esta página acrescenta: os destinos dos dados e o risco de atualização antes do download."
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "O que é o Cove?",
        "content": [
          "**O Cove junta chat offline, conexão com provedores e comparação de modelos em um app de Mac.** Um lançador na barra de menus inicia um pequeno serviço local e abre o chat no navegador ou em um painel nativo.",
          "O projeto cita ainda debates entre modelos, arquivos anexos com citações, busca em documentos, Mini Apps, pareamento com o celular por Wi-Fi e uma extensão para Chrome."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**O Cove é uma imagem de disco assinada e notarizada para Apple Silicon.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Download",
            "Como obter": "[Release beta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29), DMG (cerca de 222 MB)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito; nenhum plano pago anunciado"
          },
          {
            "Opção": "Site",
            "Como obter": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Página de privacidade do site](https://www.hicove.io/privacy) e [modelo de privacidade](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "As notas da versão dizem que o app e a imagem são assinados com Developer ID e notarizados pela Apple, e publicam um SHA-256."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O Cove só roda em Macs com Apple Silicon.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Chip",
            "O que dizem as fontes": "Apple Silicon (sem Intel)"
          },
          {
            "Item": "Sistema",
            "O que dizem as fontes": "macOS 13+; alguns modelos pedem mais"
          },
          {
            "Item": "Modelos locais",
            "O que dizem as fontes": "Cerca de 491 MB a 2 GB cada, opcionais"
          },
          {
            "Item": "Arquivos",
            "O que dizem as fontes": "Quatro por mensagem, 4 MiB cada"
          },
          {
            "Item": "Interface",
            "O que dizem as fontes": "Inglês"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "items": [
          "**Provedores.** Predefinições para Ollama, LM Studio, OpenAI, OpenRouter, NearAI, MiniMax e TrustedRouter, além de endereços próprios.",
          "**Modelos offline.** Os modelos instalados no app rodam sem chave e sem pedidos remotos.",
          "**Documentos.** Dá para anexar PDFs com texto, Markdown e código; PDFs digitalizados precisam de OCR antes.",
          "**Busca na web.** Opcional via Tavily, Linkup ou Exa; as consultas então saem do Mac.",
          "**Inferência criptografada.** Para certos modelos da NEAR AI, o Cove anuncia criptografia no navegador e atestação."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O Cove não tem conta nem armazenamento de conversas na nuvem, e as chaves vão por padrão para o Keychain do macOS.** Perguntas, contexto escolhido e texto extraído dos anexos vão para o provedor selecionado.",
          "O pareamento padrão com o celular contata o hicove.io, que vê endereços IP e horários; o conteúdo segue por um canal direto criptografado, segundo o modelo de privacidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. O PromptQuorum não inspecionou o tráfego nem verificou a criptografia."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Apache-2.0 (variante)",
            "Principal diferença": "App de código aberto também no Windows e Linux"
          },
          {
            "App": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Proprietária",
            "Principal diferença": "App proprietário gratuito com grande catálogo"
          },
          {
            "App": "[Msty](/pt/power-local-llm/msty-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Código fechado",
            "Principal diferença": "Chat de desktop para modelos locais e na nuvem"
          }
        ],
        "note": "Nenhum desses apps foi testado contra o Cove; confira cada site antes de escolher."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Cove lê PDFs digitalizados?",
            "a": "Não diretamente. Segundo o FAQ, PDFs só digitalizados precisam de OCR antes do chat com arquivos."
          },
          {
            "q": "Posso usar um servidor que já tenho?",
            "a": "Sim. As predefinições de Ollama e LM Studio apontam para os endereços locais deles; carregue um modelo lá antes."
          },
          {
            "q": "Dá para usar pelo celular?",
            "a": "Sim, depois do pareamento na mesma rede Wi-Fi; o Mac roda os modelos e salva as mudanças."
          },
          {
            "q": "A interface é em português?",
            "a": "Não. Segundo o FAQ ela é em inglês, embora mensagens e títulos aceitem outros idiomas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Cove é uma beta ambiciosa e atualizada com frequência para quem tem Mac com Apple Silicon e quer modelos locais e de provedores juntos. Faça backups, considere que o arquivo do histórico pode ser lido por quem acessar sua conta enquanto não for criptografado e confira qual modelo responde antes de colar dados sensíveis. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Cove](https://www.hicove.io/)",
          "[Repositório e README do Cove](https://github.com/tokenfunplus/cove)",
          "[Modelo de privacidade e confiança](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[FAQ](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[Referência de configuração](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[Release beta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Jan](/pt/power-local-llm/jan-review) — chat local de código aberto para três sistemas.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) — app de desktop com catálogo de modelos.",
          "[Análise do Msty](/pt/power-local-llm/msty-review) — chat local e na nuvem em um app.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove para Mac: histórico sem criptografia por padrão",
      "description": "Cove é um app gratuito e aberto para Mac com chat de IA offline ou na nuvem. O histórico fica local, sem criptografia por padrão: confira antes de usar.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/cove-review",
      "inLanguage": "pt-BR",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/cove-review"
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
          "name": "Início",
          "item": "https://www.promptquorum.com/pt"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/pt/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cove",
          "item": "https://www.promptquorum.com/pt/power-local-llm/cove-review"
        }
      ]
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Cove（Mac版）：履歴は初期状態では暗号化されない",
    "seoTitle": "Cove（Mac版）：履歴は初期状態では暗号化されない",
    "intro": "CoveはApple Silicon搭載Mac向けの無料・オープンソースのAIチャットアプリです。PromptQuorumはインストールもテストもしておらず、開発者の公開情報に基づいています。",
    "metaDescription": "CoveはMac向けの無料オープンソースAIチャットアプリです。オフラインでもクラウドでも使え、履歴は端末内に保存されますが、初期状態では暗号化されません。導入前に確認を。",
    "twitterDescription": "CoveはAIとの会話をMacに保存しますが、初期状態ではデータベースは暗号化されません。",
    "audience": "ローカルモデルとクラウドモデルを一つのアプリで使い、入力内容の行き先を知りたいMacユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cove Mac レビュー",
    "targetKeywords": [
      "Cove Mac レビュー",
      "Cove AIアプリ",
      "Mac オフライン AIチャット",
      "AIモデル比較 Macアプリ",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cove（バージョン0.1.0-beta.29、2026年12月24日公開）はMITライセンスの無料Macアプリで、Mac上やプロバイダーのモデルと会話し、並べて比較できます。** **履歴は端末内に保存されますが、開発者によるとそのデータベースは初期状態で暗号化されません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "入力内容はMacの中にとどまりますか？",
        "answer": "Coveに導入したモデルや、同じMac上のOllamaなどのサーバーを使い、ウェブ検索がオフなら残ります。クラウドのプロバイダーでは入力と選んだ文脈が送られます。",
        "bullets": [
          "Apple SiliconのMacとmacOS 13以降が必要で、Intel版はありません。",
          "オフライン用モデルはアプリ内でダウンロードします。",
          "Macアプリにアカウントは不要です。",
          "まだベータ版で、プレリリースとして公開されています。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Coveとは",
        "anchor": "what-is-cove"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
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
        "label": "競合ツールとの比較",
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
            "text": "Coveはメニューバーから起動し、ブラウザーやクイックパネルでローカル・クラウドのモデルと会話するアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "同じ質問を複数のモデルに投げ、回答をMacに残して良いものを選べる場所です。"
          }
        ],
        "items": [
          "更新状況：ベータ29は2026年12月24日公開で、更新停止の警告は不要です。",
          "比較：1回の質問に最大4モデルが回答できます。",
          "ライセンス：MIT。同梱する他社部品には各自の条件があります。",
          "料金：無料。クラウドの利用料は各社が請求します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "出典は2026年12月25日に確認しました。PromptQuorumはCoveをインストール・テストしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Coveをインストールする前に",
        "content": "**更新前にCoveのデータをバックアップしてください。ベータ29はデータベースを変更し、旧版では開けなくなります。**",
        "items": [
          "保存：[プライバシー説明](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)によると、既定では暗号化されていないSQLiteデータベースです。macOSでは暗号化ボリュームも選べます。",
          "送信先：[README](https://github.com/tokenfunplus/cove#features)は、local-firstとは保存場所のことでモデルの実行場所ではないと説明しています。",
          "更新：[リリースノート](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md)は、ベータ28以前では更新後のデータを読めないと警告しています。",
          "代替候補：WindowsやLinuxも必要なら[Jan](/ja/power-local-llm/jan-review)や[LM Studio](/ja/power-local-llm/lm-studio-review)。",
          "このページで分かること：ダウンロード前に、データの行き先と更新のリスクを確認できます。"
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "Coveとは",
        "content": [
          "**Coveはオフラインチャット、プロバイダー接続、モデル比較を一つのMacアプリにまとめています。** メニューバーのランチャーが小さなローカルサービスを起動し、ブラウザーかネイティブのパネルで会話を開きます。",
          "ほかにモデル同士の討論、出典付きの添付ファイル、文書検索、Mini Apps、Wi-Fiでのスマホ連携、Chrome拡張が挙げられています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**CoveはApple Silicon向けの署名・公証済みディスクイメージです。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "ダウンロード",
            "入手方法": "[ベータ29のリリース](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)のDMG（約222 MB）"
          },
          {
            "項目": "料金",
            "入手方法": "無料。有料プランの表示はありません"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[公式サイトのプライバシーページ](https://www.hicove.io/privacy)と[プライバシー説明](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "リリースノートによると、アプリとディスクイメージはDeveloper IDで署名されAppleの公証を受けており、SHA-256も公開されています。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**CoveはApple Silicon搭載Macのみで動きます。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "チップ",
            "出典の記載": "Apple Silicon（Intel非対応）"
          },
          {
            "項目": "OS",
            "出典の記載": "macOS 13以降。一部モデルはさらに新しい版"
          },
          {
            "項目": "ローカルモデル",
            "出典の記載": "1つ約491 MB〜約2 GB、任意"
          },
          {
            "項目": "ファイル",
            "出典の記載": "1回に4件まで、各4 MiB"
          },
          {
            "項目": "画面表示",
            "出典の記載": "英語"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "items": [
          "**プロバイダー。** Ollama、LM Studio、OpenAI、OpenRouter、NearAI、MiniMax、TrustedRouterの設定と独自の接続先があります。",
          "**オフラインモデル。** アプリで導入したモデルは、キーも外部通信もなしで動きます。",
          "**文書。** 文字情報のあるPDF、Markdown、コードを添付できます。スキャンPDFは先にOCRが必要です。",
          "**ウェブ検索。** Tavily、Linkup、Exaを任意で利用でき、検索語はMacの外へ出ます。",
          "**暗号化推論。** 対応するNEAR AIモデルでは、ブラウザー側の暗号化と検証をうたっています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**アカウントも会話のクラウド保管もなく、APIキーは既定でmacOSのキーチェーンに保存されます。** 入力、選んだ文脈、添付から抽出した文章は、選んだプロバイダーに送られます。",
          "標準方式のスマホ連携はhicove.ioに接続し、IPアドレスと時刻が分かります。会話内容は暗号化された直接経路を通ると説明されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上は開発者の説明です。PromptQuorumは通信内容も暗号化も検証していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合ツールとの比較",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "Apache-2.0（改変版）",
            "主な違い": "WindowsやLinuxにも対応するオープンソース"
          },
          {
            "アプリ": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "プロプライエタリ",
            "主な違い": "モデル一覧が豊富な無料の非公開ソース製品"
          },
          {
            "アプリ": "[Msty](/ja/power-local-llm/msty-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "非公開ソース",
            "主な違い": "ローカルとクラウド向けのデスクトップチャット"
          }
        ],
        "note": "いずれもCoveと比較テストはしていません。選ぶ前に各公式サイトを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "スキャンしたPDFは読めますか？",
            "a": "直接は読めません。FAQによると、画像だけのPDFは先にOCRが必要です。"
          },
          {
            "q": "手元のサーバーを使えますか？",
            "a": "はい。OllamaとLM Studioの設定は既定のローカルアドレスを指します。先にモデルを読み込んでください。"
          },
          {
            "q": "日本語で使えますか？",
            "a": "FAQによると画面は英語ですが、メッセージやタイトルには日本語も使えます。"
          },
          {
            "q": "スマホから使えますか？",
            "a": "同じWi-Fiでペアリングすれば使えます。モデルの実行と保存はMac側です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Coveは、ローカルと各社のモデルを並べて使いたいApple Siliconの利用者向けの、意欲的で更新の多いベータ版です。バックアップを取り、暗号化しない限り履歴ファイルはアカウントに触れる人が読めると考え、機密情報の貼り付け前に回答するモデルを確認してください。PromptQuorumはテストしていません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Cove公式サイト](https://www.hicove.io/)",
          "[CoveのリポジトリとREADME](https://github.com/tokenfunplus/cove)",
          "[プライバシーと信頼の説明](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[よくある質問](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[設定リファレンス](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[ベータ29のリリース](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Janレビュー](/ja/power-local-llm/jan-review) — 3つのOSに対応するオープンソースのローカルチャット。",
          "[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — モデル一覧を備えたデスクトップアプリ。",
          "[Mstyレビュー](/ja/power-local-llm/msty-review) — ローカルとクラウドを一つのアプリで。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove（Mac版）：履歴は初期状態では暗号化されない",
      "description": "CoveはMac向けの無料オープンソースAIチャットアプリです。オフラインでもクラウドでも使え、履歴は端末内に保存されますが、初期状態では暗号化されません。導入前に確認を。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/cove-review",
      "inLanguage": "ja",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/cove-review"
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
          "name": "ホーム",
          "item": "https://www.promptquorum.com/ja"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ja/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cove",
          "item": "https://www.promptquorum.com/ja/power-local-llm/cove-review"
        }
      ]
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Cove Mac 版评测：本地聊天记录默认并不加密",
    "seoTitle": "Cove Mac 版评测：本地聊天记录默认并不加密",
    "intro": "Cove 是面向 Apple 芯片 Mac 的免费开源 AI 聊天应用。PromptQuorum 未安装或测试过它，本文依据开发者公开资料。",
    "metaDescription": "Cove 是免费开源的 Mac AI 聊天应用，支持离线与云端模型。聊天记录保存在本机但默认并未加密，本文整理安装这个测试版之前应当核对的几个事项。",
    "twitterDescription": "Cove 把 AI 对话存在你的 Mac 上，但数据库默认不加密。安装前需要知道这些。",
    "audience": "想用一个应用同时连接本地和服务商模型、并清楚文字去向的 Mac 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cove Mac 评测",
    "targetKeywords": [
      "Cove Mac 评测",
      "Cove AI 应用",
      "Mac 离线 AI 聊天",
      "Mac 模型对比应用",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cove（版本 0.1.0-beta.29，2026年12月24日发布）是 MIT 许可证的免费 Mac 应用，可与本机或服务商模型对话，并支持并排比较。** **记录保存在本地，但开发者说明该数据库默认未加密。**",
    "quickAnswerTop": {
      "zh": {
        "question": "我的提问会留在 Mac 上吗？",
        "answer": "使用 Cove 内安装的模型，或同一台 Mac 上的 Ollama 等服务，且未开启联网搜索时，会留在本机。使用云端服务商时，提问和所选上下文会发给对方。",
        "bullets": [
          "需要 Apple 芯片 Mac 和 macOS 13 以上，没有 Intel 版本。",
          "离线模型在应用内下载。",
          "Mac 应用无需账号。",
          "目前仍是测试版，以预发布形式提供。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "Cove 是什么",
        "anchor": "what-is-cove"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类工具对比",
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
            "text": "Cove 是菜单栏应用，在浏览器或快捷面板中与本地或云端模型对话。"
          },
          {
            "type": "plain-terms",
            "text": "一个地方向多个模型问同一个问题，把回答留在 Mac 上，挑出最好的那个。"
          }
        ],
        "items": [
          "维护情况：beta 29 于 2026年12月24日发布，不适用停更警告。",
          "对比：一轮最多四个模型回答。",
          "许可证：MIT；第三方组件适用各自条款。",
          "价格：免费；云端服务商按其用量收费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "来源查阅日期为2026年12月25日；PromptQuorum 未安装或测试过 Cove。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Cove 之前",
        "content": "**升级前请备份 Cove 数据：beta 29 会改变数据库，旧版本将无法打开。**",
        "items": [
          "存储：据[隐私模型](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)，默认使用未加密的 SQLite 数据库，macOS 上可选加密卷。",
          "文字去向：[README](https://github.com/tokenfunplus/cove#features) 说明 local-first 指的是存储位置，而不是模型在哪里运行。",
          "升级：[版本说明](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md)提醒 beta 28 及更早版本无法读取升级后的数据。",
          "替代选择：如还需要 Windows 或 Linux，可看 [Jan](/zh/power-local-llm/jan-review) 或 [LM Studio](/zh/power-local-llm/lm-studio-review)。",
          "本页补充：下载前先看清数据去向和升级风险。"
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "Cove 是什么",
        "content": [
          "**Cove 把离线聊天、服务商连接和模型对比整合进一个 Mac 应用。** 菜单栏启动器开启一个小型本地服务，在浏览器或原生快捷面板中打开对话。",
          "项目还列出模型间辩论、带引用的附件、文档搜索、Mini Apps、通过 Wi-Fi 配对手机以及 Chrome 扩展。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Cove 提供面向 Apple 芯片、已签名并公证的磁盘映像。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "下载",
            "获取方式": "[beta 29 发布页](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)的 DMG（约 222 MB）"
          },
          {
            "项目": "价格",
            "获取方式": "免费；未列出付费方案"
          },
          {
            "项目": "官方网站",
            "获取方式": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[官网隐私页](https://www.hicove.io/privacy)与[隐私模型](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "版本说明称应用和磁盘映像使用 Developer ID 签名并经 Apple 公证，同时公布 SHA-256。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "运行要求",
        "content": [
          "**Cove 只能在 Apple 芯片 Mac 上运行。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "芯片",
            "来源说明": "Apple 芯片（不支持 Intel）"
          },
          {
            "项目": "系统",
            "来源说明": "macOS 13 以上，部分模型要求更新版本"
          },
          {
            "项目": "本地模型",
            "来源说明": "每个约 491 MB 至 2 GB，可选"
          },
          {
            "项目": "附件",
            "来源说明": "每轮最多四个，各 4 MiB"
          },
          {
            "项目": "界面语言",
            "来源说明": "英语"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "items": [
          "**服务商。** 预设包含 Ollama、LM Studio、OpenAI、OpenRouter、NearAI、MiniMax、TrustedRouter，也可自定义接口。",
          "**离线模型。** 应用内安装的模型无需密钥，也不向外发请求。",
          "**文档。** 可附带文字版 PDF、Markdown 和代码；扫描版 PDF 需先做 OCR。",
          "**联网搜索。** 可选 Tavily、Linkup 或 Exa，此时搜索词会离开本机。",
          "**加密推理。** 对支持的 NEAR AI 模型，Cove 称提供浏览器端加密与证明。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**Cove 没有账号和云端会话库，服务商密钥默认存入 macOS 钥匙串。** 提问、所选上下文和附件提取文字会发送给你选的服务商。",
          "标准方式配对手机会连接 hicove.io 配对站点，对方能看到 IP 和时间；据隐私模型，内容走加密的直连通道。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说法。PromptQuorum 未检查流量，也未验证加密声明。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具对比",
        "columns": [
          "应用",
          "支持平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "支持平台": "macOS, Windows, Linux",
            "许可证": "Apache-2.0（变体）",
            "主要区别": "同样支持 Windows 和 Linux 的开源聊天应用"
          },
          {
            "应用": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "支持平台": "macOS, Windows, Linux",
            "许可证": "专有软件",
            "主要区别": "模型库丰富的免费专有软件"
          },
          {
            "应用": "[Msty](/zh/power-local-llm/msty-review)",
            "支持平台": "macOS, Windows, Linux",
            "许可证": "闭源",
            "主要区别": "面向本地与云端模型的桌面聊天"
          }
        ],
        "note": "以上应用均未与 Cove 做过对比测试，选择前请查看各自官网。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "能读取扫描版 PDF 吗？",
            "a": "不能直接读取。常见问题称纯扫描件需先 OCR。"
          },
          {
            "q": "能用我已经在运行的服务吗？",
            "a": "可以。Ollama 和 LM Studio 预设指向它们的本地默认地址，需先在那边加载模型。"
          },
          {
            "q": "能用中文提问吗？",
            "a": "可以。常见问题称界面为英语，但消息和标题支持中文。"
          },
          {
            "q": "手机上能用吗？",
            "a": "在同一 Wi-Fi 配对后可以，模型运行和保存都在 Mac 上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Cove 是更新频繁、目标不小的测试版，适合想把本地模型和服务商模型放在一起用的 Apple 芯片 Mac 用户。请做好备份；在加密之前，应认为能访问你账户的人可以读到记录文件；粘贴敏感内容前先确认回答的是哪个模型。PromptQuorum 未做测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Cove 官网](https://www.hicove.io/)",
          "[Cove 仓库与 README](https://github.com/tokenfunplus/cove)",
          "[隐私与信任模型](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[常见问题](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[配置参考](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[beta 29 发布页](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Jan 评测](/zh/power-local-llm/jan-review) — 支持三大系统的开源本地聊天。",
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review) — 带模型库的桌面应用。",
          "[Msty 评测](/zh/power-local-llm/msty-review) — 本地与云端合一的聊天应用。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove Mac 版评测：本地聊天记录默认并不加密",
      "description": "Cove 是免费开源的 Mac AI 聊天应用，支持离线与云端模型。聊天记录保存在本机但默认并未加密，本文整理安装这个测试版之前应当核对的几个事项。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/cove-review",
      "inLanguage": "zh",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/cove-review"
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
          "name": "首页",
          "item": "https://www.promptquorum.com/zh"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/zh/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cove",
          "item": "https://www.promptquorum.com/zh/power-local-llm/cove-review"
        }
      ]
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Cove لأجهزة Mac: سجل المحادثات غير مشفّر افتراضياً",
    "seoTitle": "Cove لأجهزة Mac: سجل المحادثات غير مشفّر افتراضياً",
    "intro": "Cove تطبيق دردشة مجاني مفتوح المصدر لأجهزة Mac بمعالج Apple. لم تثبّته PromptQuorum ولم تختبره؛ تعتمد المراجعة على صفحات المطوّر.",
    "metaDescription": "Cove تطبيق مجاني مفتوح المصدر لـ Mac للدردشة دون اتصال أو سحابياً. السجل محلي لكنه غير مشفّر افتراضياً، فتحقّق قبل تثبيت هذه النسخة.",
    "twitterDescription": "يحفظ Cove محادثاتك على جهاز Mac، لكن قاعدة البيانات غير مشفّرة افتراضياً.",
    "audience": "مستخدمو Mac الذين يريدون تطبيقاً واحداً للنماذج المحلية ونماذج المزوّدين ومعرفة وجهة نصوصهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Cove لـ Mac",
    "targetKeywords": [
      "مراجعة Cove لـ Mac",
      "تطبيق Cove",
      "دردشة ذكاء اصطناعي دون اتصال Mac",
      "مقارنة النماذج على Mac",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cove (الإصدار 0.1.0-beta.29، صدر في 24 ديسمبر 2026) تطبيق Mac مجاني برخصة MIT للتحدث مع نماذج على الجهاز أو لدى مزوّد، مع مقارنتها جنباً إلى جنب.** **يُحفظ السجل محلياً، لكن المطوّر يذكر أن قاعدة البيانات هذه غير مشفّرة افتراضياً.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تبقى أسئلتي على جهاز Mac؟",
        "answer": "نعم عند استخدام نموذج مثبّت في Cove أو خادم على جهاز Mac نفسه مثل Ollama، ما دام البحث في الويب متوقفاً. ومع مزوّد سحابي يُرسل السؤال والسياق المختار إليه.",
        "bullets": [
          "يتطلب Mac بمعالج Apple ونظام macOS 13 أو أحدث، ولا توجد نسخة لـ Intel.",
          "تُنزَّل النماذج دون اتصال من داخل التطبيق.",
          "لا يحتاج تطبيق Mac إلى حساب.",
          "ما زال نسخة تجريبية تُنشر كإصدار أولي."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Cove؟",
        "anchor": "what-is-cove"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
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
            "text": "Cove تطبيق في شريط القوائم يفتح المحادثة في المتصفح أو لوحة سريعة مع نماذج محلية أو سحابية."
          },
          {
            "type": "plain-terms",
            "text": "مكان واحد لطرح السؤال نفسه على عدة نماذج، وحفظ الإجابات على جهازك، واختيار الأفضل."
          }
        ],
        "items": [
          "الصيانة: صدرت النسخة 29 التجريبية في 24 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "المقارنة: يمكن لأربعة نماذج الإجابة في الجولة نفسها.",
          "الترخيص: MIT، ولمكوّنات الأطراف الأخرى شروطها.",
          "السعر: مجاني، ويحاسبك المزوّدون السحابيون على استخدامهم."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Cove ولم تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Cove",
        "content": "**انسخ بياناتك احتياطياً قبل الترقية: تغيّر النسخة 29 قاعدة البيانات ولا تستطيع الإصدارات الأقدم فتحها.**",
        "items": [
          "التخزين: وفق [نموذج الخصوصية](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)، يستخدم Cove قاعدة SQLite غير مشفّرة افتراضياً، ويتوفر على macOS خيار مجلد مشفّر.",
          "وجهة النص: يوضح [README](https://github.com/tokenfunplus/cove#features) أن local-first يصف مكان التخزين لا مكان تشغيل النموذج.",
          "الترقية: تحذّر [ملاحظات الإصدار](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md) من أن النسخة 28 وما قبلها لا تقرأ البيانات المرقّاة.",
          "البدائل: [Jan](/ar/power-local-llm/jan-review) أو [LM Studio](/ar/power-local-llm/lm-studio-review) إن احتجت أيضاً إلى Windows أو Linux.",
          "ما تضيفه هذه الصفحة: وجهات البيانات وخطر الترقية قبل التنزيل."
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "ما هو Cove؟",
        "content": [
          "**يجمع Cove الدردشة دون اتصال والاتصال بالمزوّدين ومقارنة النماذج في تطبيق Mac واحد.** يشغّل مُطلق في شريط القوائم خدمة محلية صغيرة ويفتح المحادثة في المتصفح أو في لوحة سريعة أصلية.",
          "ويذكر المشروع أيضاً مناظرات بين النماذج، ومرفقات مع استشهادات، والبحث في المستندات، وتطبيقات مصغّرة، وإقران الهاتف عبر Wi-Fi، وإضافة لمتصفح Chrome."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**يُقدَّم Cove كصورة قرص موقّعة وموثّقة لمعالجات Apple.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "التنزيل",
            "طريقة الحصول عليه": "[إصدار beta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)، ملف DMG (نحو 222 ميغابايت)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول عليه": "مجاني؛ لا توجد خطة مدفوعة معلنة"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[صفحة خصوصية الموقع](https://www.hicove.io/privacy) و[نموذج الخصوصية](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "تذكر ملاحظات الإصدار أن التطبيق وصورة القرص موقّعان بمعرّف المطوّر وموثّقان لدى Apple، مع نشر بصمة SHA-256."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**يعمل Cove على أجهزة Mac بمعالج Apple فقط.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "المعالج",
            "ما تقوله المصادر": "Apple Silicon (دون Intel)"
          },
          {
            "البند": "النظام",
            "ما تقوله المصادر": "macOS 13+، وبعض النماذج تتطلب أحدث"
          },
          {
            "البند": "النماذج المحلية",
            "ما تقوله المصادر": "نحو 491 ميغابايت إلى 2 غيغابايت، اختيارية"
          },
          {
            "البند": "الملفات",
            "ما تقوله المصادر": "حتى أربعة لكل رسالة، 4 MiB لكل ملف"
          },
          {
            "البند": "الواجهة",
            "ما تقوله المصادر": "الإنجليزية"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "items": [
          "**المزوّدون.** إعدادات لـ Ollama وLM Studio وOpenAI وOpenRouter وNearAI وMiniMax وTrustedRouter إضافةً إلى نقاط مخصصة.",
          "**نماذج دون اتصال.** تعمل النماذج المثبّتة في التطبيق دون مفتاح أو طلبات خارجية.",
          "**المستندات.** يمكن إرفاق PDF النصي وMarkdown والشيفرة، أما الممسوح ضوئياً فيحتاج OCR أولاً.",
          "**البحث في الويب.** اختياري عبر Tavily أو Linkup أو Exa، وعندها تغادر كلمات البحث الجهاز.",
          "**الاستدلال المشفّر.** لبعض نماذج NEAR AI يعلن Cove التشفير من المتصفح والتصديق."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**لا يملك Cove حساباً ولا مخزن محادثات سحابياً، وتُحفظ مفاتيح المزوّدين افتراضياً في سلسلة مفاتيح macOS.** تُرسل الأسئلة والسياق المختار والنص المستخرج من المرفقات إلى المزوّد الذي تختاره.",
          "يتصل الإقران القياسي بالهاتف بموقع hicove.io الذي يرى عناوين IP والتوقيت، ويمر المحتوى عبر قناة مباشرة مشفّرة وفق نموذج الخصوصية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر، ولم تفحص PromptQuorum حركة البيانات ولم تتحقق من التشفير."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "Apache-2.0 (نسخة معدّلة)",
            "الفرق الرئيسي": "تطبيق مفتوح المصدر يعمل أيضاً على Windows وLinux"
          },
          {
            "التطبيق": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "ملكية خاصة",
            "الفرق الرئيسي": "تطبيق مجاني مغلق المصدر بمكتبة نماذج كبيرة"
          },
          {
            "التطبيق": "[Msty](/ar/power-local-llm/msty-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "مغلق المصدر",
            "الفرق الرئيسي": "دردشة مكتبية للنماذج المحلية والسحابية"
          }
        ],
        "note": "لم تُقارَن هذه التطبيقات بـ Cove بالاختبار؛ راجع موقع كل منها قبل الاختيار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يقرأ Cove ملفات PDF الممسوحة؟",
            "a": "ليس مباشرةً. تقول الأسئلة الشائعة إن الملفات الممسوحة فقط تحتاج إلى OCR أولاً."
          },
          {
            "q": "هل أستطيع استخدام خادم لديّ؟",
            "a": "نعم. إعدادا Ollama وLM Studio يشيران إلى عنوانيهما المحليين، حمّل نموذجاً هناك أولاً."
          },
          {
            "q": "هل يمكن استخدامه من الهاتف؟",
            "a": "نعم بعد الإقران على شبكة Wi-Fi نفسها، ويشغّل الـ Mac النماذج ويحفظ التغييرات."
          },
          {
            "q": "هل الواجهة بالعربية؟",
            "a": "لا. تقول الأسئلة الشائعة إنها بالإنجليزية، لكن الرسائل والعناوين تقبل العربية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Cove نسخة تجريبية طموحة وكثيرة التحديث لأصحاب أجهزة Mac بمعالج Apple الراغبين في جمع النماذج المحلية ونماذج المزوّدين. احتفظ بنسخ احتياطية، واعتبر ملف السجل مقروءاً لمن يصل إلى حسابك ما لم تشفّره، وتأكد من النموذج المجيب قبل لصق بيانات حساسة. لم تختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Cove](https://www.hicove.io/)",
          "[مستودع Cove وملف README](https://github.com/tokenfunplus/cove)",
          "[نموذج الخصوصية والثقة](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[الأسئلة الشائعة](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[مرجع الإعدادات](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[إصدار beta 29](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة Jan](/ar/power-local-llm/jan-review) — دردشة محلية مفتوحة المصدر لثلاثة أنظمة.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) — تطبيق مكتبي بفهرس نماذج.",
          "[مراجعة Msty](/ar/power-local-llm/msty-review) — دردشة محلية وسحابية في تطبيق واحد.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove لأجهزة Mac: سجل المحادثات غير مشفّر افتراضياً",
      "description": "Cove تطبيق مجاني مفتوح المصدر لـ Mac للدردشة دون اتصال أو سحابياً. السجل محلي لكنه غير مشفّر افتراضياً، فتحقّق قبل تثبيت هذه النسخة.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/cove-review",
      "inLanguage": "ar",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/cove-review"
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
          "name": "الرئيسية",
          "item": "https://www.promptquorum.com/ar"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ar/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cove",
          "item": "https://www.promptquorum.com/ar/power-local-llm/cove-review"
        }
      ]
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Easiest Desktop Apps",
    "title": "Cove Mac 리뷰: 채팅 기록은 기본 암호화 안 됨",
    "seoTitle": "Cove Mac 리뷰: 채팅 기록은 기본 암호화 안 됨",
    "intro": "Cove는 Apple Silicon Mac용 무료 오픈소스 AI 채팅 앱입니다. PromptQuorum은 설치하거나 테스트하지 않았으며 개발자의 공개 자료를 바탕으로 합니다.",
    "metaDescription": "Cove는 Mac용 무료 오픈소스 AI 채팅 앱입니다. 오프라인과 클라우드 모델을 쓰지만 기록은 기본적으로 암호화 없이 저장됩니다. 설치 전 확인하십시오.",
    "twitterDescription": "Cove는 AI 대화를 Mac에 저장하지만 데이터베이스는 기본적으로 암호화되지 않습니다.",
    "audience": "로컬 모델과 제공업체 모델을 한 앱에서 쓰고 입력 내용이 어디로 가는지 알고 싶은 Mac 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Cove Mac 리뷰",
    "targetKeywords": [
      "Cove Mac 리뷰",
      "Cove AI 앱",
      "Mac 오프라인 AI 채팅",
      "AI 모델 비교 Mac 앱",
      "hicove"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Phi"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cove(버전 0.1.0-beta.29, 2026년 12월 24일 출시)는 MIT 라이선스의 무료 Mac 앱으로, Mac이나 제공업체의 모델과 대화하고 나란히 비교합니다.** **기록은 로컬에 저장되지만 개발자는 그 데이터베이스가 기본적으로 암호화되지 않는다고 밝힙니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "제 입력 내용은 Mac에만 남습니까?",
        "answer": "Cove에 설치한 모델이나 Ollama처럼 같은 Mac의 서버를 쓰고 웹 검색을 끄면 Mac에 남습니다. 클라우드 제공업체를 쓰면 입력과 선택한 맥락이 그쪽으로 전송됩니다.",
        "bullets": [
          "Apple Silicon Mac과 macOS 13 이상이 필요하며 Intel 버전은 없습니다.",
          "오프라인 모델은 앱 안에서 내려받습니다.",
          "Mac 앱은 계정이 필요 없습니다.",
          "아직 베타이며 사전 출시 버전입니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "핵심 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Cove란 무엇입니까",
        "anchor": "what-is-cove"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사양",
        "anchor": "requirements"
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
        "label": "대안 비교",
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
            "text": "Cove는 메뉴 막대 앱으로, 브라우저나 빠른 패널에서 로컬·클라우드 모델과 대화합니다."
          },
          {
            "type": "plain-terms",
            "text": "여러 모델에 같은 질문을 하고 답변을 Mac에 남겨 가장 좋은 것을 고르는 곳입니다."
          }
        ],
        "items": [
          "유지 관리: 베타 29는 2026년 12월 24일에 출시되어 업데이트 중단 경고가 적용되지 않습니다.",
          "비교: 한 번의 질문에 최대 네 개 모델이 답합니다.",
          "라이선스: MIT이며 타사 구성 요소는 각자의 조건을 따릅니다.",
          "가격: 무료이며 클라우드 사용료는 제공업체가 청구합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "출처는 2026년 12월 25일에 확인했습니다. PromptQuorum은 Cove를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Cove 설치 전에 확인할 점",
        "content": "**업데이트 전에 Cove 데이터를 백업하십시오. 베타 29는 데이터베이스를 바꾸며 이전 버전은 열 수 없습니다.**",
        "items": [
          "저장: [개인정보 모델](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)에 따르면 기본값은 암호화되지 않은 SQLite 데이터베이스이며 macOS에서는 암호화 볼륨을 선택할 수 있습니다.",
          "전송 위치: [README](https://github.com/tokenfunplus/cove#features)는 local-first가 저장 위치를 뜻할 뿐 모델 실행 위치는 아니라고 밝힙니다.",
          "업데이트: [릴리스 노트](https://github.com/tokenfunplus/cove/blob/main/docs/releases/0.1.0-beta.29.md)는 베타 28 이하가 업그레이드된 데이터를 읽지 못한다고 경고합니다.",
          "대안: Windows나 Linux도 필요하면 [Jan](/ko/power-local-llm/jan-review)이나 [LM Studio](/ko/power-local-llm/lm-studio-review)를 보십시오.",
          "이 페이지가 더하는 것: 내려받기 전에 데이터 전송 위치와 업데이트 위험을 확인할 수 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-cove",
        "title": "Cove란 무엇입니까",
        "content": [
          "**Cove는 오프라인 채팅, 제공업체 연결, 모델 비교를 하나의 Mac 앱에 담았습니다.** 메뉴 막대 런처가 작은 로컬 서비스를 시작하고 브라우저나 네이티브 패널에서 대화를 엽니다.",
          "그 밖에 모델 간 토론, 출처가 달린 첨부 파일, 문서 검색, Mini Apps, Wi-Fi 휴대폰 연결, Chrome 확장 프로그램이 소개되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Cove는 Apple Silicon용으로 서명·공증된 디스크 이미지입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "다운로드",
            "받는 방법": "[베타 29 릴리스](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)의 DMG(약 222 MB)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료이며 유료 요금제는 안내되지 않습니다"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[hicove.io](https://www.hicove.io/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[웹사이트 개인정보 페이지](https://www.hicove.io/privacy)와 [개인정보 모델](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/tokenfunplus/cove](https://github.com/tokenfunplus/cove)"
          }
        ],
        "note": "릴리스 노트에 따르면 앱과 디스크 이미지는 Developer ID로 서명되고 Apple 공증을 받았으며 SHA-256 값이 함께 공개됩니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사양",
        "content": [
          "**Cove는 Apple Silicon Mac에서만 실행됩니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "칩",
            "출처의 설명": "Apple Silicon(Intel 미지원)"
          },
          {
            "항목": "시스템",
            "출처의 설명": "macOS 13 이상, 일부 모델은 더 높은 버전"
          },
          {
            "항목": "로컬 모델",
            "출처의 설명": "개당 약 491MB~2GB, 선택"
          },
          {
            "항목": "파일",
            "출처의 설명": "한 번에 4개, 각 4 MiB"
          },
          {
            "항목": "화면 언어",
            "출처의 설명": "영어"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "items": [
          "**제공업체.** Ollama, LM Studio, OpenAI, OpenRouter, NearAI, MiniMax, TrustedRouter 설정과 사용자 지정 주소를 지원합니다.",
          "**오프라인 모델.** 앱에서 설치한 모델은 키와 외부 요청 없이 실행됩니다.",
          "**문서.** 텍스트 PDF, Markdown, 코드를 첨부할 수 있으며 스캔 PDF는 먼저 OCR이 필요합니다.",
          "**웹 검색.** Tavily, Linkup, Exa를 선택해 쓸 수 있고 검색어는 Mac 밖으로 나갑니다.",
          "**암호화 추론.** 지원되는 NEAR AI 모델에 대해 브라우저 측 암호화와 증명을 내세웁니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Cove에는 계정이나 클라우드 대화 저장소가 없고 제공업체 키는 기본적으로 macOS 키체인에 저장됩니다.** 입력, 선택한 맥락, 첨부에서 추출한 텍스트는 선택한 제공업체로 전송됩니다.",
          "표준 방식의 휴대폰 연결은 hicove.io에 접속하며 IP 주소와 시각이 보입니다. 개인정보 모델에 따르면 내용은 암호화된 직접 채널로 오갑니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 개발자의 설명입니다. PromptQuorum은 트래픽이나 암호화 주장을 검증하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 비교",
        "columns": [
          "앱",
          "지원 환경",
          "라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "지원 환경": "macOS, Windows, Linux",
            "라이선스": "Apache-2.0(변형)",
            "핵심 차이": "Windows와 Linux도 지원하는 오픈소스 채팅 앱"
          },
          {
            "앱": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "지원 환경": "macOS, Windows, Linux",
            "라이선스": "독점 라이선스",
            "핵심 차이": "모델 목록이 큰 무료 비공개 소스 앱"
          },
          {
            "앱": "[Msty](/ko/power-local-llm/msty-review)",
            "지원 환경": "macOS, Windows, Linux",
            "라이선스": "비공개 소스",
            "핵심 차이": "로컬·클라우드 모델용 데스크톱 채팅"
          }
        ],
        "note": "어느 앱도 Cove와 비교 테스트하지 않았습니다. 고르기 전에 각 웹사이트를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "스캔한 PDF를 읽습니까?",
            "a": "직접은 읽지 못합니다. FAQ에 따르면 스캔 전용 PDF는 먼저 OCR이 필요합니다."
          },
          {
            "q": "이미 쓰는 서버를 연결할 수 있습니까?",
            "a": "네. Ollama와 LM Studio 설정은 기본 로컬 주소를 가리키며 먼저 모델을 불러와야 합니다."
          },
          {
            "q": "한국어로 사용할 수 있습니까?",
            "a": "FAQ에 따르면 화면은 영어지만 메시지와 제목에는 한국어를 쓸 수 있습니다."
          },
          {
            "q": "휴대폰에서 쓸 수 있습니까?",
            "a": "같은 Wi-Fi에서 페어링하면 가능하며 모델 실행과 저장은 Mac에서 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Cove는 로컬 모델과 제공업체 모델을 나란히 쓰려는 Apple Silicon Mac 사용자를 위한, 업데이트가 잦은 야심 찬 베타입니다. 백업을 해 두고, 암호화하기 전까지는 계정에 접근하는 사람이 기록 파일을 읽을 수 있다고 보며, 민감한 내용을 붙여넣기 전에 어떤 모델이 답하는지 확인하십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Cove 웹사이트](https://www.hicove.io/)",
          "[Cove 저장소와 README](https://github.com/tokenfunplus/cove)",
          "[개인정보·신뢰 모델](https://github.com/tokenfunplus/cove/blob/main/docs/privacy.md)",
          "[자주 묻는 질문](https://github.com/tokenfunplus/cove/blob/main/docs/faq.md)",
          "[설정 참조](https://github.com/tokenfunplus/cove/blob/main/docs/configuration.md)",
          "[베타 29 릴리스](https://github.com/tokenfunplus/cove/releases/tag/v0.1.0-beta.29)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Jan 리뷰](/ko/power-local-llm/jan-review) — 세 운영체제용 오픈소스 로컬 채팅.",
          "[LM Studio 리뷰](/ko/power-local-llm/lm-studio-review) — 모델 목록을 갖춘 데스크톱 앱.",
          "[Msty 리뷰](/ko/power-local-llm/msty-review) — 로컬과 클라우드를 한 앱에서.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cove Mac 리뷰: 채팅 기록은 기본 암호화 안 됨",
      "description": "Cove는 Mac용 무료 오픈소스 AI 채팅 앱입니다. 오프라인과 클라우드 모델을 쓰지만 기록은 기본적으로 암호화 없이 저장됩니다. 설치 전 확인하십시오.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/cove-review",
      "inLanguage": "ko",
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
          "name": "Cove"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/cove-review"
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
          "name": "홈",
          "item": "https://www.promptquorum.com/ko"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ko/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Cove",
          "item": "https://www.promptquorum.com/ko/power-local-llm/cove-review"
        }
      ]
    }
  },
}
