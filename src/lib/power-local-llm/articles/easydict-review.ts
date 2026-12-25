// Easydict Review: a new install queries online services by default
// Slug: easydict-review
// Companion to: immersive-translate-review, linguister-review, libretranslate-review
// Sources (all read 2026-12-25, no hands-on testing): easydict.app (home, download, docs, services, Apple Translate, MDict), the tisfeng/Easydict
// English README, Defaults+Keys.swift, AnalyticsService.swift, BuiltInAIService.swift, OllamaService.swift, the in-app privacy text and release 2.30.0.
// Website ownership: repository homepage field points to easydict.app.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://easydict.app",
    nugget: {"angle": "default services are online", "fact": "The services page says new installations enable Youdao, DeepL and Built-in AI by default, so a lookup goes online until you change the list; crash logs and analytics are also on by default.", "sourceUrl": "https://easydict.app/docs/services/", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Easydict Review: Online Services Are On by Default",
    seoTitle: "Easydict: A New Install Sends Lookups to Online Services",
    intro: "Easydict is a free, GPL-3.0 dictionary and translator for macOS. This review reflects its website and documentation, source files and release 2.30.0, as checked on 25 December 2026.",
    metaDescription: "Easydict for Mac enables Youdao, DeepL and a built-in AI service on a new install. How to switch to Ollama or offline options, and what to compare.",
    twitterDescription: "Easydict for Mac enables Youdao, DeepL and a built-in AI service on a new install. How to switch to Ollama or offline options, and what to compare.",
    audience: "Mac users who want pop-up dictionary and translation and need to know where their selected text goes before using it on private material.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Easydict review",
    targetKeywords: [
      "easydict review",
      "easydict ollama",
      "easydict offline translation",
      "easydict privacy",
      "mac dictionary translator",
      "mac translator local llm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Easydict (version 2.30.0, released 16 December 2026) is a free, open-source macOS app that translates typed text, selected text and screenshots.** **Its documentation says new installations enable Youdao, DeepL and Built-in AI, which are online services, so change the list before working with private text.**",
    quickAnswerTop: {
      "en": {
        "question": "Can Easydict translate with a local model?",
        "answer": "Yes. It has an Ollama service that uses a server on your Mac by default or a server address you enter. Apple Dictionary, imported MDict files and Apple offline translation on macOS 15 or later are further options that work locally.",
        "bullets": [
          "Requires macOS 13 or later.",
          "Install from the DMG or with Homebrew.",
          "Screenshot text recognition uses Apple Vision by default.",
          "Online services can be disabled one by one."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Easydict",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Easydict?",
        "anchor": "what-is-easydict"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "What Leaves Your Device",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Easydict is an open-source Mac app that looks up and translates text with dictionaries, translation services and AI models side by side."
          },
          {
            "type": "plain-terms",
            "text": "You select or screenshot a word, and a small window shows results from each service you have switched on."
          }
        ],
        "items": [
          "Maintenance: release 2.30.0 is from 16 December 2026 and commits continue to 25 December 2026, so no stale-project warning applies.",
          "Licence: GPL-3.0; the project accepts sponsorship.",
          "Platform: macOS only.",
          "Crash logs and analytics are on by default and have switches."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed or tested Easydict. Statements about behaviour come from its documentation and source files."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Easydict",
        "content": "**Plan which services may see your text, then turn the others off.**",
        "items": [
          "Not on the home page: the [services page](https://easydict.app/docs/services/) says new installations enable Youdao, DeepL and Built-in AI. For local use, enable Ollama or the offline options and disable the online ones.",
          "Crash logs and analytics default to on, per the [settings defaults](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). The app’s privacy text names Sentry and Firebase and says the data is not tied to your identity; the settings include a switch for each.",
          "The [usage guide](https://easydict.app/docs/) lists Accessibility and Screen Recording permissions for selection and screenshot translation.",
          "Diagnostic screenshots are saved in the app log folder by default, the last 10, according to the [usage guide](https://easydict.app/docs/). Check them before sharing logs.",
          "Alternatives: [Immersive Translate](/power-local-llm/immersive-translate-review), [Linguister](/power-local-llm/linguister-review) or [LibreTranslate](/power-local-llm/libretranslate-review); the table below says when each fits."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "What Is Easydict?",
        "content": [
          "**Easydict is a macOS window that queries several dictionaries, translators and AI models at once and lists their answers.** The website names 52 translation languages with automatic language detection.",
          "You can type, select text and use a shortcut, or capture part of the screen for text recognition; it can also read text aloud."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the disk image or install with Homebrew.**"
        ],
        "columns": [
          "Option",
          "Where"
        ],
        "rows": [
          {
            "Option": "Download page",
            "Where": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "Option": "Homebrew",
            "Where": "`brew install --cask easydict`"
          },
          {
            "Option": "Release files",
            "Where": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "Option": "Website",
            "Where": "[easydict.app](https://easydict.app)"
          },
          {
            "Option": "Documentation and privacy notes",
            "Where": "[Usage guide](https://easydict.app/docs/)"
          },
          {
            "Option": "Source code",
            "Where": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "macOS 11 and 12 users are pointed to the older version 2.7.2."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The items below are the project’s descriptions and were not tested here.**"
        ],
        "items": [
          "**Selection and screenshot translation.** Shortcuts and a lookup icon; silent screenshot OCR copies text to the clipboard.",
          "**Dictionaries.** Apple Dictionary, your own [MDict files](https://easydict.app/docs/mdict/) and Youdao.",
          "**Local options.** Ollama, plus [Apple offline translation](https://easydict.app/docs/apple-translate/) on macOS 15 or later, which is off until you enable it.",
          "**Online services.** DeepL, Google, Bing and others, and AI providers with your own keys, including OpenAI-compatible endpoints.",
          "**Command-line services.** It can use signed-in Claude Code, Codex, GitHub Copilot or Antigravity tools."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "What Leaves Your Device",
        "content": [
          "**Text goes to every service you leave enabled.** With only local dictionaries and a local Ollama server, the lookup itself stays on the Mac.",
          "The [analytics code](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) logs the service used, source and target language and a text-length range, not the text itself; crash reports are a separate switch."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Licence",
          "When it fits better"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Platforms": "Browsers, mobile apps",
            "Licence": "Closed source",
            "When it fits better": "You mainly translate web pages, PDFs and subtitles"
          },
          {
            "App": "[Linguister](/power-local-llm/linguister-review)",
            "Platforms": "Chrome, Firefox",
            "Licence": "Open source",
            "When it fits better": "You want translation inside the browser"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Platforms": "Self-hosted server",
            "Licence": "AGPL-3.0",
            "When it fits better": "You need an offline translation API for other software"
          }
        ],
        "note": "Based on the PromptQuorum directory entries for each app; none was tested against Easydict."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Easydict free?",
            "a": "Yes. It is GPL-3.0 software. Some optional services need your own API key or account and may charge for use."
          },
          {
            "q": "Does Easydict run on Windows?",
            "a": "No. The website offers it for macOS only."
          },
          {
            "q": "Does Built-in AI run on my Mac?",
            "a": "No local model is described for it. The documentation says it uses access provided by the project, and the source code lists GLM models."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Easydict suits Mac users who want dictionary and translation pop-ups with a free choice of services, including Ollama. The main reservation is the out-of-the-box setup: it queries online services and has analytics switched on. Spend a minute in settings before using it on anything private."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Easydict website](https://easydict.app) — official site, checked 25 December 2026.",
          "[Usage guide](https://easydict.app/docs/) and [services page](https://easydict.app/docs/services/).",
          "[Release 2.30.0](https://github.com/tisfeng/Easydict/releases/tag/2.30.0).",
          "[Settings defaults](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) and [analytics code](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review) — bilingual reading in the browser.",
          "[Linguister Review](/power-local-llm/linguister-review) — a browser translation extension.",
          "[Ollama Review](/power-local-llm/ollama-review) — the local model server Easydict can use.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Easydict Review: Online Services Are On by Default",
      "description": "Easydict for Mac enables Youdao, DeepL and a built-in AI service on a new install. How to switch to Ollama or offline options, and what to compare.",
      "url": "https://www.promptquorum.com/power-local-llm/easydict-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Easydict",
          "operatingSystem": "macOS 13 or later",
          "softwareVersion": "2.30.0",
          "url": "https://easydict.app"
        },
        {
          "@type": "Thing",
          "name": "Dictionary and translator for Mac"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/easydict-review"
      }
    },
    breadcrumbSchema: {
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
          "name": "Easydict Review",
          "item": "https://www.promptquorum.com/power-local-llm/easydict-review"
        }
      ]
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Easydict Rezension: Online-Dienste sind ab Werk aktiv",
    seoTitle: "Easydict: Neue Installationen nutzen Online-Dienste",
    intro: "Easydict ist ein kostenloses Wörterbuch- und Übersetzungsprogramm für macOS unter GPL-3.0. Diese Rezension stützt sich auf Website und Dokumentation, Quelldateien und Version 2.30.0, geprüft am 25. Dezember 2026.",
    metaDescription: "Easydict aktiviert bei Neuinstallation Youdao, DeepL und eine eingebaute KI. So wechseln Sie zu Ollama oder Offline-Optionen und vergleichen Alternativen.",
    twitterDescription: "Easydict aktiviert bei Neuinstallation Youdao, DeepL und eine eingebaute KI. So wechseln Sie zu Ollama oder Offline-Optionen und vergleichen Alternativen.",
    audience: "Für Mac-Nutzer, die Wörterbuch und Übersetzung als Pop-up wollen und vor vertraulichen Texten wissen müssen, wohin die Auswahl geht.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Easydict Rezension",
    targetKeywords: [
      "easydict rezension",
      "easydict ollama",
      "easydict offline übersetzen",
      "easydict datenschutz",
      "mac wörterbuch übersetzer",
      "mac übersetzer lokales llm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Easydict (Version 2.30.0 vom 16. Dezember 2026) ist eine kostenlose Open-Source-App für macOS, die getippten Text, markierten Text und Bildschirmausschnitte übersetzt.** **Laut Dokumentation sind bei neuen Installationen Youdao, DeepL und Built-in AI aktiv, also Online-Dienste; ändern Sie die Liste, bevor Sie vertrauliche Texte bearbeiten.**",
    quickAnswerTop: {
      "de": {
        "question": "Kann Easydict mit einem lokalen Modell übersetzen?",
        "answer": "Ja. Der Ollama-Dienst nutzt standardmäßig einen Server auf Ihrem Mac oder eine eingetragene Serveradresse. Apple Dictionary, importierte MDict-Dateien und die Apple-Offline-Übersetzung ab macOS 15 arbeiten ebenfalls lokal.",
        "bullets": [
          "Benötigt macOS 13 oder neuer.",
          "Installation per DMG oder Homebrew.",
          "Texterkennung in Screenshots nutzt standardmäßig Apple Vision.",
          "Online-Dienste lassen sich einzeln abschalten."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Easydict",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Easydict?",
        "anchor": "what-is-easydict"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Was Ihr Gerät verlässt",
        "anchor": "privacy"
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Easydict ist eine Open-Source-App für den Mac, die Text mit Wörterbüchern, Übersetzungsdiensten und KI-Modellen nebeneinander nachschlägt und übersetzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie markieren oder fotografieren ein Wort, und ein kleines Fenster zeigt die Ergebnisse jedes eingeschalteten Dienstes."
          }
        ],
        "items": [
          "Pflege: Version 2.30.0 ist vom 16. Dezember 2026, Commits reichen bis 25. Dezember 2026; ein Warnhinweis entfällt.",
          "Lizenz: GPL-3.0; das Projekt nimmt Sponsoring an.",
          "Plattform: nur macOS.",
          "Absturzberichte und Analyse sind ab Werk an und abschaltbar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Easydict weder installiert noch getestet. Angaben zum Verhalten stammen aus Dokumentation und Quelldateien."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Easydict",
        "content": "**Legen Sie fest, welche Dienste Ihren Text sehen dürfen, und schalten Sie die übrigen ab.**",
        "items": [
          "Nicht auf der Startseite: Laut [Dienste-Seite](https://easydict.app/docs/services/) sind bei Neuinstallationen Youdao, DeepL und Built-in AI aktiv. Für lokale Nutzung aktivieren Sie Ollama oder die Offline-Optionen und schalten die Online-Dienste ab.",
          "Absturzberichte und Analyse sind laut [Voreinstellungen](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) standardmäßig an. Der Datenschutztext der App nennt Sentry und Firebase und sagt, die Daten seien nicht mit Ihrer Identität verknüpft; für beides gibt es einen Schalter.",
          "Die [Anleitung](https://easydict.app/docs/) nennt die Berechtigungen Bedienungshilfen und Bildschirmaufnahme für Auswahl- und Screenshot-Übersetzung.",
          "Diagnose-Screenshots werden laut [Anleitung](https://easydict.app/docs/) standardmäßig im Log-Ordner gespeichert, die letzten 10. Prüfen Sie sie, bevor Sie Logs weitergeben.",
          "Alternativen: [Immersive Translate](/de/power-local-llm/immersive-translate-review), [Linguister](/de/power-local-llm/linguister-review) oder [LibreTranslate](/de/power-local-llm/libretranslate-review); die Tabelle unten nennt, wann welche passt."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "Was ist Easydict?",
        "content": [
          "**Easydict ist ein macOS-Fenster, das mehrere Wörterbücher, Übersetzer und KI-Modelle gleichzeitig abfragt und die Antworten auflistet.** Die Website nennt 52 Übersetzungssprachen mit automatischer Spracherkennung.",
          "Sie können tippen, Text markieren und ein Tastenkürzel nutzen oder einen Bildschirmausschnitt zur Texterkennung erfassen; die App liest Text auch vor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Disk-Image laden oder per Homebrew installieren.**"
        ],
        "columns": [
          "Variante",
          "Wo"
        ],
        "rows": [
          {
            "Variante": "Download-Seite",
            "Wo": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "Variante": "Homebrew",
            "Wo": "`brew install --cask easydict`"
          },
          {
            "Variante": "Release-Dateien",
            "Wo": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "Variante": "Website",
            "Wo": "[easydict.app](https://easydict.app)"
          },
          {
            "Variante": "Dokumentation und Datenschutzhinweise",
            "Wo": "[Anleitung](https://easydict.app/docs/)"
          },
          {
            "Variante": "Quellcode",
            "Wo": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "Für macOS 11 und 12 wird auf die ältere Version 2.7.2 verwiesen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Die folgenden Punkte sind Angaben des Projekts und wurden hier nicht getestet.**"
        ],
        "items": [
          "**Auswahl- und Screenshot-Übersetzung.** Tastenkürzel und ein Lupensymbol; die stille Screenshot-OCR kopiert Text in die Zwischenablage.",
          "**Wörterbücher.** Apple Dictionary, eigene [MDict-Dateien](https://easydict.app/docs/mdict/) und Youdao.",
          "**Lokale Optionen.** Ollama sowie [Apple-Offline-Übersetzung](https://easydict.app/docs/apple-translate/) ab macOS 15, die erst nach Aktivierung läuft.",
          "**Online-Dienste.** DeepL, Google, Bing und weitere sowie KI-Anbieter mit eigenem Schlüssel, auch OpenAI-kompatible Endpunkte.",
          "**Kommandozeilen-Dienste.** Angemeldete Werkzeuge wie Claude Code, Codex, GitHub Copilot oder Antigravity lassen sich nutzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Was Ihr Gerät verlässt",
        "content": [
          "**Text geht an jeden Dienst, den Sie eingeschaltet lassen.** Mit nur lokalen Wörterbüchern und einem lokalen Ollama-Server bleibt die Abfrage selbst auf dem Mac.",
          "Der [Analyse-Code](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) protokolliert Dienst, Ausgangs- und Zielsprache und eine Textlängenspanne, nicht den Text selbst; Absturzberichte haben einen eigenen Schalter."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Passt besser, wenn"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Plattformen": "Browser, Mobil-Apps",
            "Lizenz": "Closed Source",
            "Passt besser, wenn": "Sie vor allem Webseiten, PDFs und Untertitel übersetzen"
          },
          {
            "App": "[Linguister](/de/power-local-llm/linguister-review)",
            "Plattformen": "Chrome, Firefox",
            "Lizenz": "Open Source",
            "Passt besser, wenn": "Sie im Browser übersetzen wollen"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Plattformen": "Selbst gehosteter Server",
            "Lizenz": "AGPL-3.0",
            "Passt besser, wenn": "Sie eine Offline-API für andere Software brauchen"
          }
        ],
        "note": "Grundlage sind die Einträge im PromptQuorum-Verzeichnis; keine App wurde gegen Easydict getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Easydict kostenlos?",
            "a": "Ja, es ist GPL-3.0-Software. Manche optionalen Dienste brauchen einen eigenen API-Schlüssel oder ein Konto und können Kosten verursachen."
          },
          {
            "q": "Läuft Easydict unter Windows?",
            "a": "Nein. Die Website bietet die App nur für macOS an."
          },
          {
            "q": "Läuft Built-in AI auf meinem Mac?",
            "a": "Ein lokales Modell ist dafür nicht beschrieben. Laut Dokumentation nutzt der Dienst vom Projekt bereitgestellten Zugang; der Quellcode listet GLM-Modelle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Easydict passt zu Mac-Nutzern, die Wörterbuch- und Übersetzungs-Pop-ups mit freier Dienstwahl inklusive Ollama wollen. Der wichtigste Vorbehalt ist die Werkseinstellung: Sie fragt Online-Dienste ab und hat die Analyse eingeschaltet. Nehmen Sie sich vor vertraulichen Texten eine Minute für die Einstellungen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Easydict-Website](https://easydict.app) — offizielle Seite, geprüft am 25. Dezember 2026.",
          "[Anleitung](https://easydict.app/docs/) und [Dienste-Seite](https://easydict.app/docs/services/).",
          "[Version 2.30.0](https://github.com/tisfeng/Easydict/releases/tag/2.30.0).",
          "[Voreinstellungen](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) und [Analyse-Code](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Immersive Translate im Überblick](/de/power-local-llm/immersive-translate-review) — zweisprachiges Lesen im Browser.",
          "[Linguister im Überblick](/de/power-local-llm/linguister-review) — eine Übersetzungs-Erweiterung für den Browser.",
          "[Ollama im Überblick](/de/power-local-llm/ollama-review) — der lokale Modellserver, den Easydict nutzen kann.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools."
        ]
      }
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Avis Easydict : des services en ligne activés par défaut",
    seoTitle: "Easydict : une nouvelle installation interroge le web",
    intro: "Easydict est un dictionnaire et traducteur gratuit pour macOS, sous licence GPL-3.0. Cet avis s’appuie sur son site et sa documentation, ses fichiers source et la version 2.30.0, consultés le 25 décembre 2026.",
    metaDescription: "Easydict active Youdao, DeepL et une IA intégrée dès l’installation. Comment passer à Ollama ou aux options hors ligne, et quelles alternatives.",
    twitterDescription: "Easydict active Youdao, DeepL et une IA intégrée dès l’installation. Comment passer à Ollama ou aux options hors ligne, et quelles alternatives.",
    audience: "Pour les utilisateurs de Mac qui veulent un dictionnaire et une traduction en pop-up et doivent savoir où part le texte sélectionné.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis Easydict",
    targetKeywords: [
      "avis easydict",
      "easydict ollama",
      "easydict traduction hors ligne",
      "easydict confidentialité",
      "dictionnaire traducteur mac",
      "traducteur mac llm local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Easydict (version 2.30.0 du 16 décembre 2026) est une application macOS gratuite et open source qui traduit du texte saisi, sélectionné ou capturé à l’écran.** **Selon sa documentation, une nouvelle installation active Youdao, DeepL et Built-in AI, des services en ligne : modifiez la liste avant de traiter du texte privé.**",
    quickAnswerTop: {
      "fr": {
        "question": "Easydict peut-il traduire avec un modèle local ?",
        "answer": "Oui. Son service Ollama utilise par défaut un serveur sur votre Mac, ou l’adresse que vous saisissez. Apple Dictionary, des fichiers MDict importés et la traduction hors ligne d’Apple sous macOS 15 ou plus fonctionnent aussi en local.",
        "bullets": [
          "Nécessite macOS 13 ou plus récent.",
          "Installation par DMG ou Homebrew.",
          "La reconnaissance de texte utilise Apple Vision par défaut.",
          "Les services en ligne se désactivent un par un."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Easydict",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’Easydict ?",
        "anchor": "what-is-easydict"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Ce qui quitte votre appareil",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Easydict est une application Mac open source qui cherche et traduit du texte avec dictionnaires, services de traduction et modèles d’IA côte à côte."
          },
          {
            "type": "plain-terms",
            "text": "Vous sélectionnez ou capturez un mot, et une petite fenêtre affiche les résultats de chaque service activé."
          }
        ],
        "items": [
          "Maintenance : la version 2.30.0 date du 16 décembre 2026 et les commits vont jusqu’au 25 décembre 2026 ; pas d’avertissement.",
          "Licence : GPL-3.0 ; le projet accepte le parrainage.",
          "Plateforme : macOS uniquement.",
          "Rapports de plantage et statistiques activés par défaut, avec des interrupteurs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni testé Easydict. Les descriptions de comportement viennent de la documentation et des fichiers source."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Easydict",
        "content": "**Décidez quels services peuvent voir votre texte, puis désactivez les autres.**",
        "items": [
          "Absent de la page d’accueil : selon la [page des services](https://easydict.app/docs/services/), une nouvelle installation active Youdao, DeepL et Built-in AI. Pour un usage local, activez Ollama ou les options hors ligne et coupez les services en ligne.",
          "Rapports de plantage et statistiques sont activés par défaut, selon les [réglages par défaut](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). Le texte de confidentialité de l’application cite Sentry et Firebase et dit que les données ne sont pas liées à votre identité ; chacun a son interrupteur.",
          "Le [guide d’utilisation](https://easydict.app/docs/) indique les autorisations Accessibilité et Enregistrement de l’écran pour la traduction de sélections et de captures.",
          "Des captures de diagnostic sont enregistrées par défaut dans le dossier des journaux, les 10 dernières, selon le [guide](https://easydict.app/docs/). Vérifiez-les avant de partager des journaux.",
          "Alternatives : [Immersive Translate](/fr/power-local-llm/immersive-translate-review), [Linguister](/fr/power-local-llm/linguister-review) ou [LibreTranslate](/fr/power-local-llm/libretranslate-review) ; le tableau ci-dessous indique quand choisir chacune."
        ],
        "note": "Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "Qu’est-ce qu’Easydict ?",
        "content": [
          "**Easydict est une fenêtre macOS qui interroge en même temps plusieurs dictionnaires, traducteurs et modèles d’IA et liste leurs réponses.** Le site annonce 52 langues avec détection automatique.",
          "Vous pouvez saisir, sélectionner du texte puis utiliser un raccourci, ou capturer une zone de l’écran pour reconnaître le texte ; l’application sait aussi le lire à voix haute."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez l’image disque ou installez avec Homebrew.**"
        ],
        "columns": [
          "Option",
          "Où"
        ],
        "rows": [
          {
            "Option": "Page de téléchargement",
            "Où": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "Option": "Homebrew",
            "Où": "`brew install --cask easydict`"
          },
          {
            "Option": "Fichiers de version",
            "Où": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "Option": "Site web",
            "Où": "[easydict.app](https://easydict.app)"
          },
          {
            "Option": "Documentation et notes de confidentialité",
            "Où": "[Guide d’utilisation](https://easydict.app/docs/)"
          },
          {
            "Option": "Code source",
            "Où": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "Pour macOS 11 et 12, le site renvoie à l’ancienne version 2.7.2."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Les éléments suivants sont les descriptions du projet, non testées ici.**"
        ],
        "items": [
          "**Traduction de sélections et de captures.** Raccourcis et icône de recherche ; l’OCR silencieuse copie le texte dans le presse-papiers.",
          "**Dictionnaires.** Apple Dictionary, vos [fichiers MDict](https://easydict.app/docs/mdict/) et Youdao.",
          "**Options locales.** Ollama et la [traduction hors ligne d’Apple](https://easydict.app/docs/apple-translate/) sous macOS 15 ou plus, désactivée tant que vous ne l’activez pas.",
          "**Services en ligne.** DeepL, Google, Bing et d’autres, ainsi que des fournisseurs d’IA avec vos clés, dont des points d’accès compatibles OpenAI.",
          "**Services en ligne de commande.** Outils connectés comme Claude Code, Codex, GitHub Copilot ou Antigravity."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Ce qui quitte votre appareil",
        "content": [
          "**Le texte part vers chaque service laissé activé.** Avec seulement des dictionnaires locaux et un serveur Ollama local, la requête elle-même reste sur le Mac.",
          "Le [code statistique](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) enregistre le service utilisé, les langues source et cible et une tranche de longueur, pas le texte ; les rapports de plantage ont leur propre interrupteur."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Préférable si"
        ],
        "rows": [
          {
            "Application": "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "Plateformes": "Navigateurs, mobiles",
            "Licence": "Code fermé",
            "Préférable si": "Vous traduisez surtout pages web, PDF et sous-titres"
          },
          {
            "Application": "[Linguister](/fr/power-local-llm/linguister-review)",
            "Plateformes": "Chrome, Firefox",
            "Licence": "Open source",
            "Préférable si": "Vous voulez traduire dans le navigateur"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Serveur auto-hébergé",
            "Licence": "AGPL-3.0",
            "Préférable si": "Il vous faut une API hors ligne pour d’autres logiciels"
          }
        ],
        "note": "D’après les fiches de l’annuaire PromptQuorum ; aucune n’a été testée face à Easydict."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Easydict est-il gratuit ?",
            "a": "Oui, c’est un logiciel GPL-3.0. Certains services facultatifs demandent votre clé API ou un compte et peuvent être payants."
          },
          {
            "q": "Easydict fonctionne-t-il sous Windows ?",
            "a": "Non. Le site ne le propose que pour macOS."
          },
          {
            "q": "Built-in AI tourne-t-il sur mon Mac ?",
            "a": "Aucun modèle local n’est décrit. La documentation indique un accès fourni par le projet, et le code source liste des modèles GLM."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Easydict convient aux utilisateurs de Mac qui veulent dictionnaire et traduction en pop-up avec le choix des services, Ollama compris. La principale réserve tient au réglage initial : il interroge des services en ligne et active les statistiques. Passez une minute dans les réglages avant d’y mettre du contenu privé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site d’Easydict](https://easydict.app) — site officiel, consulté le 25 décembre 2026.",
          "[Guide d’utilisation](https://easydict.app/docs/) et [page des services](https://easydict.app/docs/services/).",
          "[Version 2.30.0](https://github.com/tisfeng/Easydict/releases/tag/2.30.0).",
          "[Réglages par défaut](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) et [code statistique](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Immersive Translate](/fr/power-local-llm/immersive-translate-review) — la lecture bilingue dans le navigateur.",
          "[Avis sur Linguister](/fr/power-local-llm/linguister-review) — une extension de traduction pour navigateur.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — le serveur de modèles local qu’Easydict peut utiliser.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Easydict: los servicios en línea vienen activados",
    seoTitle: "Easydict: una instalación nueva consulta servicios web",
    intro: "Easydict es un diccionario y traductor gratuito para macOS con licencia GPL-3.0. Esta reseña se basa en su web y documentación, archivos fuente y la versión 2.30.0, revisados el 25 de diciembre de 2026.",
    metaDescription: "Easydict activa Youdao, DeepL y una IA integrada en una instalación nueva. Cómo pasar a Ollama u opciones sin conexión y qué alternativas mirar.",
    twitterDescription: "Easydict activa Youdao, DeepL y una IA integrada en una instalación nueva. Cómo pasar a Ollama u opciones sin conexión y qué alternativas mirar.",
    audience: "Para usuarios de Mac que quieren diccionario y traducción emergentes y necesitan saber adónde va el texto seleccionado.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Easydict",
    targetKeywords: [
      "easydict reseña",
      "easydict ollama",
      "easydict traducir sin conexión",
      "easydict privacidad",
      "diccionario traductor mac",
      "traductor mac llm local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Easydict (versión 2.30.0, del 16 de diciembre de 2026) es una app gratuita de código abierto para macOS que traduce texto escrito, seleccionado o capturado en pantalla.** **Según su documentación, una instalación nueva activa Youdao, DeepL y Built-in AI, que son servicios en línea; cambia la lista antes de trabajar con texto privado.**",
    quickAnswerTop: {
      "es": {
        "question": "¿Easydict puede traducir con un modelo local?",
        "answer": "Sí. Su servicio de Ollama usa por defecto un servidor en tu Mac o la dirección que indiques. Apple Dictionary, los archivos MDict importados y la traducción sin conexión de Apple en macOS 15 o posterior también funcionan en local.",
        "bullets": [
          "Requiere macOS 13 o posterior.",
          "Se instala con DMG o Homebrew.",
          "El reconocimiento de texto usa Apple Vision por defecto.",
          "Los servicios en línea se desactivan uno a uno."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Easydict",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Easydict?",
        "anchor": "what-is-easydict"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Qué sale de tu dispositivo",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Easydict es una app de Mac de código abierto que consulta y traduce texto con diccionarios, traductores y modelos de IA a la vez."
          },
          {
            "type": "plain-terms",
            "text": "Seleccionas o capturas una palabra y una ventana pequeña muestra los resultados de cada servicio activado."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.30.0 es del 16 de diciembre de 2026 y hay commits hasta el 25 de diciembre; no hay aviso de abandono.",
          "Licencia: GPL-3.0; el proyecto admite patrocinio.",
          "Plataforma: solo macOS.",
          "Informes de fallos y analítica activados por defecto, con interruptores."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni probado Easydict. Lo que se dice sobre su funcionamiento procede de la documentación y los archivos fuente."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Easydict",
        "content": "**Decide qué servicios pueden ver tu texto y apaga los demás.**",
        "items": [
          "No está en la portada: según la [página de servicios](https://easydict.app/docs/services/), una instalación nueva activa Youdao, DeepL y Built-in AI. Para uso local, activa Ollama o las opciones sin conexión y desactiva las en línea.",
          "Los informes de fallos y la analítica vienen activados, según los [ajustes por defecto](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). El texto de privacidad de la app cita Sentry y Firebase y dice que los datos no se vinculan a tu identidad; cada uno tiene su interruptor.",
          "La [guía de uso](https://easydict.app/docs/) indica los permisos de Accesibilidad y Grabación de pantalla para traducir selecciones y capturas.",
          "Por defecto se guardan capturas de diagnóstico en la carpeta de registros, las últimas 10, según la [guía](https://easydict.app/docs/). Revísalas antes de compartir registros.",
          "Alternativas: [Immersive Translate](/es/power-local-llm/immersive-translate-review), [Linguister](/es/power-local-llm/linguister-review) o [LibreTranslate](/es/power-local-llm/libretranslate-review); la tabla de abajo indica cuándo encaja cada una."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "¿Qué es Easydict?",
        "content": [
          "**Easydict es una ventana de macOS que consulta a la vez varios diccionarios, traductores y modelos de IA y muestra sus respuestas.** La web indica 52 idiomas con detección automática.",
          "Puedes escribir, seleccionar texto y usar un atajo, o capturar una zona de la pantalla para reconocer el texto; también lo lee en voz alta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga la imagen de disco o instala con Homebrew.**"
        ],
        "columns": [
          "Opción",
          "Dónde"
        ],
        "rows": [
          {
            "Opción": "Página de descarga",
            "Dónde": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "Opción": "Homebrew",
            "Dónde": "`brew install --cask easydict`"
          },
          {
            "Opción": "Archivos de la versión",
            "Dónde": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "Opción": "Sitio web",
            "Dónde": "[easydict.app](https://easydict.app)"
          },
          {
            "Opción": "Documentación y notas de privacidad",
            "Dónde": "[Guía de uso](https://easydict.app/docs/)"
          },
          {
            "Opción": "Código fuente",
            "Dónde": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "Para macOS 11 y 12 se remite a la versión antigua 2.7.2."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Los puntos siguientes son descripciones del proyecto y no se han probado aquí.**"
        ],
        "items": [
          "**Traducción de selecciones y capturas.** Atajos e icono de búsqueda; el OCR silencioso copia el texto al portapapeles.",
          "**Diccionarios.** Apple Dictionary, tus [archivos MDict](https://easydict.app/docs/mdict/) y Youdao.",
          "**Opciones locales.** Ollama y la [traducción sin conexión de Apple](https://easydict.app/docs/apple-translate/) en macOS 15 o posterior, apagada hasta que la actives.",
          "**Servicios en línea.** DeepL, Google, Bing y otros, y proveedores de IA con tus claves, incluidos endpoints compatibles con OpenAI.",
          "**Servicios de terminal.** Herramientas con sesión iniciada como Claude Code, Codex, GitHub Copilot o Antigravity."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Qué sale de tu dispositivo",
        "content": [
          "**El texto va a cada servicio que dejes activado.** Solo con diccionarios locales y un servidor Ollama local, la consulta en sí se queda en el Mac.",
          "El [código de analítica](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) registra el servicio usado, los idiomas de origen y destino y un rango de longitud, no el texto; los informes de fallos tienen su propio interruptor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Encaja mejor si"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Plataformas": "Navegadores, móviles",
            "Licencia": "Código cerrado",
            "Encaja mejor si": "Traduces sobre todo webs, PDF y subtítulos"
          },
          {
            "App": "[Linguister](/es/power-local-llm/linguister-review)",
            "Plataformas": "Chrome, Firefox",
            "Licencia": "Código abierto",
            "Encaja mejor si": "Quieres traducir dentro del navegador"
          },
          {
            "App": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Plataformas": "Servidor autoalojado",
            "Licencia": "AGPL-3.0",
            "Encaja mejor si": "Necesitas una API sin conexión para otro software"
          }
        ],
        "note": "Según las fichas del directorio de PromptQuorum; ninguna se ha probado frente a Easydict."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Easydict es gratis?",
            "a": "Sí, es software GPL-3.0. Algunos servicios opcionales piden tu clave de API o una cuenta y pueden cobrar."
          },
          {
            "q": "¿Easydict funciona en Windows?",
            "a": "No. La web solo lo ofrece para macOS."
          },
          {
            "q": "¿Built-in AI se ejecuta en mi Mac?",
            "a": "No se describe ningún modelo local. La documentación dice que usa un acceso del proyecto, y el código fuente lista modelos GLM."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Easydict encaja con usuarios de Mac que quieren diccionario y traducción emergentes eligiendo servicios, Ollama incluido. La principal reserva es la configuración inicial: consulta servicios en línea y tiene la analítica activada. Dedica un minuto a los ajustes antes de usarlo con algo privado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de Easydict](https://easydict.app) — sitio oficial, consultado el 25 de diciembre de 2026.",
          "[Guía de uso](https://easydict.app/docs/) y [página de servicios](https://easydict.app/docs/services/).",
          "[Versión 2.30.0](https://github.com/tisfeng/Easydict/releases/tag/2.30.0).",
          "[Ajustes por defecto](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) y [código de analítica](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Immersive Translate](/es/power-local-llm/immersive-translate-review) — lectura bilingüe en el navegador.",
          "[Reseña de Linguister](/es/power-local-llm/linguister-review) — una extensión de traducción para el navegador.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el servidor local de modelos que Easydict puede usar.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Easydict: serviços online já vêm ativados no padrão",
    seoTitle: "Easydict: a instalação nova consulta serviços online",
    intro: "O Easydict é um dicionário e tradutor gratuito para macOS com licença GPL-3.0. Esta análise se baseia no site e na documentação, nos arquivos-fonte e na versão 2.30.0, verificados em 25 de dezembro de 2026.",
    metaDescription: "O Easydict ativa Youdao, DeepL e uma IA embutida em uma instalação nova. Como mudar para o Ollama ou opções offline e quais alternativas existem.",
    twitterDescription: "O Easydict ativa Youdao, DeepL e uma IA embutida em uma instalação nova. Como mudar para o Ollama ou opções offline e quais alternativas existem.",
    audience: "Para usuários de Mac que querem dicionário e tradução em pop-up e precisam saber para onde vai o texto selecionado.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Easydict",
    targetKeywords: [
      "easydict análise",
      "easydict ollama",
      "easydict tradução offline",
      "easydict privacidade",
      "dicionário tradutor mac",
      "tradutor mac llm local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Easydict (versão 2.30.0, de 16 de dezembro de 2026) é um app gratuito e de código aberto para macOS que traduz texto digitado, selecionado ou capturado na tela.** **Segundo a documentação, uma instalação nova ativa Youdao, DeepL e Built-in AI, que são serviços online; mude a lista antes de trabalhar com texto privado.**",
    quickAnswerTop: {
      "pt": {
        "question": "O Easydict traduz com um modelo local?",
        "answer": "Sim. O serviço Ollama usa por padrão um servidor no seu Mac ou o endereço que você informar. Apple Dictionary, arquivos MDict importados e a tradução offline da Apple no macOS 15 ou superior também funcionam localmente.",
        "bullets": [
          "Exige macOS 13 ou superior.",
          "Instalação por DMG ou Homebrew.",
          "O reconhecimento de texto usa o Apple Vision por padrão.",
          "Os serviços online podem ser desligados um a um."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Easydict",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Easydict?",
        "anchor": "what-is-easydict"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "O que sai do seu aparelho",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Easydict é um app de Mac de código aberto que consulta e traduz texto com dicionários, tradutores e modelos de IA lado a lado."
          },
          {
            "type": "plain-terms",
            "text": "Você seleciona ou captura uma palavra, e uma pequena janela mostra o resultado de cada serviço ativado."
          }
        ],
        "items": [
          "Manutenção: a versão 2.30.0 é de 16 de dezembro de 2026 e há commits até 25 de dezembro; não há aviso de abandono.",
          "Licença: GPL-3.0; o projeto aceita patrocínio.",
          "Plataforma: apenas macOS.",
          "Relatórios de falha e análise de uso vêm ligados, com botões para desligar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não instalou nem testou o Easydict. As afirmações sobre o comportamento vêm da documentação e dos arquivos-fonte."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Easydict",
        "content": "**Decida quais serviços podem ver seu texto e desligue os demais.**",
        "items": [
          "Não está na página inicial: segundo a [página de serviços](https://easydict.app/docs/services/), uma instalação nova ativa Youdao, DeepL e Built-in AI. Para uso local, ative o Ollama ou as opções offline e desligue os serviços online.",
          "Relatórios de falha e análise de uso vêm ligados, segundo os [padrões de configuração](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). O texto de privacidade do app cita Sentry e Firebase e diz que os dados não são ligados à sua identidade; cada um tem um botão.",
          "O [guia de uso](https://easydict.app/docs/) lista as permissões de Acessibilidade e Gravação de Tela para traduzir seleções e capturas.",
          "Capturas de diagnóstico são salvas por padrão na pasta de logs, as últimas 10, segundo o [guia](https://easydict.app/docs/). Confira antes de compartilhar logs.",
          "Alternativas: [Immersive Translate](/pt/power-local-llm/immersive-translate-review), [Linguister](/pt/power-local-llm/linguister-review) ou [LibreTranslate](/pt/power-local-llm/libretranslate-review); a tabela abaixo mostra quando cada uma serve."
        ],
        "note": "Consultado em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "O que é o Easydict?",
        "content": [
          "**O Easydict é uma janela do macOS que consulta ao mesmo tempo vários dicionários, tradutores e modelos de IA e lista as respostas.** O site informa 52 idiomas com detecção automática.",
          "Você pode digitar, selecionar texto e usar um atalho, ou capturar uma área da tela para reconhecer o texto; o app também lê em voz alta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe a imagem de disco ou instale com o Homebrew.**"
        ],
        "columns": [
          "Opção",
          "Onde"
        ],
        "rows": [
          {
            "Opção": "Página de download",
            "Onde": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "Opção": "Homebrew",
            "Onde": "`brew install --cask easydict`"
          },
          {
            "Opção": "Arquivos da versão",
            "Onde": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "Opção": "Site",
            "Onde": "[easydict.app](https://easydict.app)"
          },
          {
            "Opção": "Documentação e notas de privacidade",
            "Onde": "[Guia de uso](https://easydict.app/docs/)"
          },
          {
            "Opção": "Código-fonte",
            "Onde": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "Para macOS 11 e 12, o site indica a versão antiga 2.7.2."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens abaixo são descrições do projeto e não foram testados aqui.**"
        ],
        "items": [
          "**Tradução de seleções e capturas.** Atalhos e ícone de consulta; o OCR silencioso copia o texto para a área de transferência.",
          "**Dicionários.** Apple Dictionary, seus [arquivos MDict](https://easydict.app/docs/mdict/) e Youdao.",
          "**Opções locais.** Ollama e a [tradução offline da Apple](https://easydict.app/docs/apple-translate/) no macOS 15 ou superior, desligada até você ativar.",
          "**Serviços online.** DeepL, Google, Bing e outros, além de provedores de IA com suas chaves, inclusive endpoints compatíveis com OpenAI.",
          "**Serviços de linha de comando.** Ferramentas já conectadas como Claude Code, Codex, GitHub Copilot ou Antigravity."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "O que sai do seu aparelho",
        "content": [
          "**O texto vai para cada serviço que você deixar ativado.** Só com dicionários locais e um servidor Ollama local, a consulta em si fica no Mac.",
          "O [código de análise de uso](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) registra o serviço usado, os idiomas de origem e destino e uma faixa de tamanho, não o texto; os relatórios de falha têm botão próprio."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Serve melhor se"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Plataformas": "Navegadores, celulares",
            "Licença": "Código fechado",
            "Serve melhor se": "Você traduz principalmente sites, PDFs e legendas"
          },
          {
            "App": "[Linguister](/pt/power-local-llm/linguister-review)",
            "Plataformas": "Chrome, Firefox",
            "Licença": "Código aberto",
            "Serve melhor se": "Você quer traduzir dentro do navegador"
          },
          {
            "App": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Plataformas": "Servidor auto-hospedado",
            "Licença": "AGPL-3.0",
            "Serve melhor se": "Você precisa de uma API offline para outros programas"
          }
        ],
        "note": "Com base nas fichas do diretório do PromptQuorum; nenhuma foi testada contra o Easydict."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Easydict é gratuito?",
            "a": "Sim, é software GPL-3.0. Alguns serviços opcionais exigem sua chave de API ou conta e podem cobrar."
          },
          {
            "q": "O Easydict roda no Windows?",
            "a": "Não. O site o oferece só para macOS."
          },
          {
            "q": "O Built-in AI roda no meu Mac?",
            "a": "Não há modelo local descrito. A documentação diz que usa um acesso fornecido pelo projeto, e o código-fonte lista modelos GLM."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Easydict serve a usuários de Mac que querem dicionário e tradução em pop-up escolhendo os serviços, inclusive o Ollama. A principal ressalva é a configuração inicial: ele consulta serviços online e vem com a análise de uso ligada. Gaste um minuto nos ajustes antes de usá-lo com algo privado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Easydict](https://easydict.app) — site oficial, consultado em 25 de dezembro de 2026.",
          "[Guia de uso](https://easydict.app/docs/) e [página de serviços](https://easydict.app/docs/services/).",
          "[Versão 2.30.0](https://github.com/tisfeng/Easydict/releases/tag/2.30.0).",
          "[Padrões de configuração](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) e [código de análise](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review) — leitura bilíngue no navegador.",
          "[Análise do Linguister](/pt/power-local-llm/linguister-review) — uma extensão de tradução para o navegador.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o servidor local de modelos que o Easydict pode usar.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Easydictは初期状態でオンラインサービスが有効",
    seoTitle: "Easydictは新規導入でオンライン検索が有効",
    intro: "EasydictはmacOS向けの無料の辞書・翻訳アプリで、ライセンスはGPL-3.0です。このレビューは、2026年12月25日に確認した公式サイトとドキュメント、ソース、バージョン2.30.0に基づきます。",
    metaDescription: "Easydictは新規導入時にYoudao、DeepL、内蔵AIが有効です。Ollamaやオフライン機能への切り替え方と、比較したい代替候補を解説します。",
    twitterDescription: "Easydictは新規導入時にYoudao、DeepL、内蔵AIが有効です。Ollamaやオフライン機能への切り替え方と、比較したい代替候補を解説します。",
    audience: "ポップアップの辞書と翻訳を使いたいMacユーザーで、選択した文章の送り先を非公開の資料で使う前に知りたい人向けです。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Easydict レビュー",
    targetKeywords: [
      "easydict レビュー",
      "easydict ollama",
      "easydict オフライン翻訳",
      "easydict プライバシー",
      "mac 辞書 翻訳アプリ",
      "mac 翻訳 ローカルllm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Easydict（2026年12月16日公開のバージョン2.30.0）は、入力した文章、選択した文章、画面の切り抜きを翻訳する、macOS向けの無料オープンソースアプリです。** **ドキュメントによると、新規導入ではオンラインのYoudao、DeepL、Built-in AIが有効なので、非公開の文章を扱う前に一覧を変えてください。**",
    quickAnswerTop: {
      "ja": {
        "question": "Easydictはローカルモデルで翻訳できますか？",
        "answer": "できます。Ollamaサービスは初期設定でMac上のサーバーを使い、別のアドレスも指定できます。Apple辞書、取り込んだMDictファイル、macOS 15以降のAppleオフライン翻訳もローカルで動きます。",
        "bullets": [
          "macOS 13以降が必要です。",
          "DMGかHomebrewで導入します。",
          "画面の文字認識は初期設定でApple Visionを使います。",
          "オンラインサービスは個別に無効化できます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Easydictを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Easydictとは",
        "anchor": "what-is-easydict"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "機器の外に出るもの",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Easydictは、辞書、翻訳サービス、AIモデルを並べて文章を調べて訳せるオープンソースのMacアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "単語を選ぶか画面を切り抜くと、有効にした各サービスの結果が小さな窓に表示されます。"
          }
        ],
        "items": [
          "メンテナンス：バージョン2.30.0は2026年12月16日付で、コミットは12月25日まで続いており、警告は該当しません。",
          "ライセンス：GPL-3.0。プロジェクトは支援を受け付けています。",
          "対応環境：macOSのみ。",
          "クラッシュ記録と利用状況の収集は初期状態で有効で、切り替えがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはEasydictをインストールも検証もしていません。動作の記述はドキュメントとソースに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Easydictを導入する前に",
        "content": "**文章を見せてよいサービスを決め、それ以外は無効にしましょう。**",
        "items": [
          "トップページには書かれていない点：[サービスのページ](https://easydict.app/docs/services/)によると、新規導入ではYoudao、DeepL、Built-in AIが有効です。ローカルで使うならOllamaやオフライン機能を有効にし、オンラインは無効にします。",
          "[初期値の定義](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)では、クラッシュ記録と利用状況の収集が有効です。アプリのプライバシー説明はSentryとFirebaseを挙げ、身元とは結び付けないとしています。それぞれ切り替えがあります。",
          "[利用ガイド](https://easydict.app/docs/)は、選択翻訳と画面翻訳にアクセシビリティと画面収録の許可を挙げています。",
          "[利用ガイド](https://easydict.app/docs/)によると、診断用の画面画像が初期設定でログフォルダーに直近10枚保存されます。ログを共有する前に確認してください。",
          "代替：[Immersive Translate](/ja/power-local-llm/immersive-translate-review)、[Linguister](/ja/power-local-llm/linguister-review)、[LibreTranslate](/ja/power-local-llm/libretranslate-review)。下の表でそれぞれが合う場面を示します。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "Easydictとは",
        "content": [
          "**Easydictは、複数の辞書、翻訳サービス、AIモデルに同時に問い合わせ、回答を並べるmacOSのウィンドウです。** 公式サイトは自動言語判定付きの52言語を挙げています。",
          "入力、文章を選んでのショートカット、画面の一部の文字認識に対応し、読み上げもできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ディスクイメージをダウンロードするか、Homebrewで導入します。**"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "ダウンロードページ",
            "入手先": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "方法": "Homebrew",
            "入手先": "`brew install --cask easydict`"
          },
          {
            "方法": "リリースファイル",
            "入手先": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[easydict.app](https://easydict.app)"
          },
          {
            "方法": "ドキュメントとプライバシー",
            "入手先": "[利用ガイド](https://easydict.app/docs/)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "macOS 11と12には、旧版の2.7.2が案内されています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はプロジェクト側の説明で、当サイトでは検証していません。**"
        ],
        "items": [
          "**選択と画面の翻訳。** ショートカットと検索アイコンに対応し、無音の画面OCRは文字をクリップボードに写します。",
          "**辞書。** Apple辞書、手持ちの[MDictファイル](https://easydict.app/docs/mdict/)、Youdao。",
          "**ローカル機能。** Ollamaと、macOS 15以降の[Appleオフライン翻訳](https://easydict.app/docs/apple-translate/)です。後者は有効にするまで使われません。",
          "**オンラインサービス。** DeepL、Google、Bingなどのほか、自分のキーを使うAI提供元やOpenAI互換の接続先に対応します。",
          "**コマンドライン連携。** ログイン済みのClaude Code、Codex、GitHub Copilot、Antigravityを利用できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "機器の外に出るもの",
        "content": [
          "**文章は、有効にしているすべてのサービスに送られます。** ローカル辞書とローカルのOllamaだけなら、問い合わせ自体はMac内にとどまります。",
          "[利用状況収集のコード](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)は、使ったサービス、翻訳元と翻訳先の言語、文字数の範囲を記録し、本文は含みません。クラッシュ記録は別の切り替えです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "向いている場面"
        ],
        "rows": [
          {
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応環境": "ブラウザ、モバイル",
            "ライセンス": "非公開",
            "向いている場面": "主にWeb、PDF、字幕を訳す"
          },
          {
            "アプリ": "[Linguister](/ja/power-local-llm/linguister-review)",
            "対応環境": "Chrome、Firefox",
            "ライセンス": "オープンソース",
            "向いている場面": "ブラウザ内で翻訳したい"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応環境": "セルフホストのサーバー",
            "ライセンス": "AGPL-3.0",
            "向いている場面": "他のソフト向けのオフラインAPIが必要"
          }
        ],
        "note": "PromptQuorumの一覧の掲載内容に基づくもので、Easydictとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Easydictは無料ですか？",
            "a": "はい。GPL-3.0のソフトです。任意のサービスには自分のAPIキーやアカウントが必要で、料金がかかる場合があります。"
          },
          {
            "q": "Windowsで使えますか？",
            "a": "使えません。公式サイトはmacOS版のみを提供しています。"
          },
          {
            "q": "Built-in AIはMac内で動きますか？",
            "a": "ローカルモデルの説明はありません。ドキュメントはプロジェクトが提供する接続を使うとしており、ソースにはGLMのモデルが並んでいます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Easydictは、Ollamaを含めてサービスを選べる辞書・翻訳のポップアップが欲しいMacユーザーに向きます。最大の注意点は初期設定です。オンラインサービスに問い合わせ、利用状況の収集も有効です。非公開の文章に使う前に、設定を少し見直してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Easydict公式サイト](https://easydict.app) — 2026年12月25日確認。",
          "[利用ガイド](https://easydict.app/docs/)と[サービスのページ](https://easydict.app/docs/services/)。",
          "[バージョン2.30.0](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)。",
          "[初期値の定義](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)と[利用状況収集のコード](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review) — ブラウザでの対訳表示。",
          "[Linguisterレビュー](/ja/power-local-llm/linguister-review) — ブラウザの翻訳拡張機能。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Easydictが使えるローカルのモデルサーバー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Easydict 评测：新装默认启用在线服务",
    seoTitle: "Easydict 新安装默认会向在线服务查询：如何改为本地",
    intro: "Easydict 是 macOS 上的免费词典翻译应用，采用 GPL-3.0 许可证。本评测依据 2026年12月25日查阅的官网与文档、源文件和 2.30.0 版本。",
    metaDescription: "Easydict 新安装会启用有道、DeepL 和内置 AI 三项在线服务。本页说明如何改用本地 Ollama 或离线功能、默认开启的统计开关，以及可比较的替代工具。",
    twitterDescription: "Easydict 新安装会启用有道、DeepL 和内置 AI 三项在线服务。本页说明如何改用本地 Ollama 或离线功能、默认开启的统计开关，以及可比较的替代工具。",
    audience: "想用划词词典和翻译、并希望在处理私密内容前弄清所选文字会发到哪里的 Mac 用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Easydict 评测",
    targetKeywords: [
      "easydict 评测",
      "easydict ollama",
      "easydict 离线翻译",
      "easydict 隐私",
      "mac 词典翻译软件",
      "mac 翻译 本地大模型"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Easydict（2026年12月16日发布的 2.30.0 版）是免费开源的 macOS 应用，可翻译输入文字、划选文字和截图内容。** **文档写明：新安装默认启用有道、DeepL 和 Built-in AI 三项在线服务，处理私密文字前请先调整服务列表。**",
    quickAnswerTop: {
      "zh": {
        "question": "Easydict 能用本地模型翻译吗？",
        "answer": "可以。其 Ollama 服务默认连接本机服务器，也可填写其他地址。苹果系统词典、导入的 MDict 文件，以及 macOS 15 及以上的苹果离线翻译同样在本地运行。",
        "bullets": [
          "需要 macOS 13 或更高版本。",
          "通过 DMG 或 Homebrew 安装。",
          "截图文字识别默认使用 Apple Vision。",
          "在线服务可逐项关闭。"
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Easydict 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Easydict 是什么？",
        "anchor": "what-is-easydict"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "哪些内容会离开设备",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Easydict 是开源的 Mac 应用，可同时用词典、翻译服务和 AI 模型查询并翻译文字。"
          },
          {
            "type": "plain-terms",
            "text": "划选或截取一个词，小窗口里就会列出每项已启用服务的结果。"
          }
        ],
        "items": [
          "维护情况：2.30.0 版发布于 2026年12月16日，提交持续到 12月25日，不适用停更提醒。",
          "许可证：GPL-3.0，项目接受赞助。",
          "平台：仅限 macOS。",
          "崩溃日志和使用统计默认开启，均有开关。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装或测试过 Easydict。关于其行为的描述来自文档和源文件。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Easydict 之前",
        "content": "**先决定哪些服务可以看到你的文字，再关掉其余的。**",
        "items": [
          "首页没有写明的一点：[服务页面](https://easydict.app/zh/docs/services/)说明新安装默认启用有道、DeepL 和 Built-in AI。若只想本地使用，请启用 Ollama 或离线功能，并关闭在线服务。",
          "按[默认设置定义](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)，崩溃日志和使用统计默认开启。应用内隐私说明提到 Sentry 和 Firebase，称数据不与身份关联；两者各有开关。",
          "[使用指南](https://easydict.app/zh/docs/)列出划词与截图翻译所需的辅助功能和屏幕录制权限。",
          "按[使用指南](https://easydict.app/zh/docs/)，诊断截图默认保存在应用日志目录，保留最近 10 张。分享日志前请检查。",
          "替代方案：[Immersive Translate](/zh/power-local-llm/immersive-translate-review)、[Linguister](/zh/power-local-llm/linguister-review) 或 [LibreTranslate](/zh/power-local-llm/libretranslate-review)，下表说明各自适合的场景。"
        ],
        "note": "2026年12月25日查阅。"
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "Easydict 是什么？",
        "content": [
          "**Easydict 是一个 macOS 查询窗口，同时向多个词典、翻译服务和 AI 模型查询并列出结果。** 官网称支持 52 种语言并自动识别。",
          "可以直接输入、划词后按快捷键，或截取屏幕区域识别文字，还支持朗读。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**下载磁盘映像，或用 Homebrew 安装。**"
        ],
        "columns": [
          "方式",
          "地址"
        ],
        "rows": [
          {
            "方式": "下载页",
            "地址": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "方式": "Homebrew",
            "地址": "`brew install --cask easydict`"
          },
          {
            "方式": "发布文件",
            "地址": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "方式": "官网",
            "地址": "[easydict.app](https://easydict.app/zh/)"
          },
          {
            "方式": "文档与隐私说明",
            "地址": "[使用指南](https://easydict.app/zh/docs/)"
          },
          {
            "方式": "源代码",
            "地址": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "macOS 11 和 12 用户可使用旧版 2.7.2。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下为项目方的描述，本站未做测试。**"
        ],
        "items": [
          "**划词与截图翻译。** 支持快捷键和查询图标，静默截图 OCR 会把文字复制到剪贴板。",
          "**词典。** 苹果系统词典、自备的 [MDict 文件](https://easydict.app/zh/docs/mdict/)和有道。",
          "**本地选项。** Ollama，以及 macOS 15 及以上的[苹果离线翻译](https://easydict.app/zh/docs/apple-translate/)，后者需手动开启。",
          "**在线服务。** DeepL、谷歌、必应等，以及用自己密钥接入的 AI 服务和 OpenAI 兼容接口。",
          "**命令行服务。** 可调用已登录的 Claude Code、Codex、GitHub Copilot 或 Antigravity。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "哪些内容会离开设备",
        "content": [
          "**文字会发给所有保持启用的服务。** 只用本地词典和本机 Ollama 时，查询本身留在 Mac 上。",
          "[统计代码](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)记录所用服务、源语言与目标语言以及文本长度区间，不记录正文；崩溃报告另有开关。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "更适合的情况"
        ],
        "rows": [
          {
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "平台": "浏览器、手机应用",
            "许可证": "闭源",
            "更适合的情况": "主要翻译网页、PDF 和字幕"
          },
          {
            "应用": "[Linguister](/zh/power-local-llm/linguister-review)",
            "平台": "Chrome、Firefox",
            "许可证": "开源",
            "更适合的情况": "想在浏览器内翻译"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "平台": "自托管服务器",
            "许可证": "AGPL-3.0",
            "更适合的情况": "需要给其他软件用的离线接口"
          }
        ],
        "note": "依据 PromptQuorum 目录中各应用的条目，未与 Easydict 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Easydict 免费吗？",
            "a": "免费，采用 GPL-3.0。部分可选服务需要自己的 API 密钥或账号，并可能收费。"
          },
          {
            "q": "Easydict 有 Windows 版吗？",
            "a": "没有。官网只提供 macOS 版本。"
          },
          {
            "q": "Built-in AI 在我的 Mac 上运行吗？",
            "a": "文档没有描述本地模型，称其使用项目提供的接入，源代码列出的是 GLM 模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Easydict 适合想要划词词典翻译、并能自由选择服务（包括 Ollama）的 Mac 用户。主要顾虑在于开箱设置：默认查询在线服务并开启使用统计。处理私密内容前，花一分钟检查设置。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Easydict 官网](https://easydict.app/zh/) — 2026年12月25日查阅。",
          "[使用指南](https://easydict.app/zh/docs/)与[服务页面](https://easydict.app/zh/docs/services/)。",
          "[2.30.0 版本](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)。",
          "[默认设置定义](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)和[统计代码](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immersive Translate 评测](/zh/power-local-llm/immersive-translate-review) — 浏览器里的双语阅读。",
          "[Linguister 评测](/zh/power-local-llm/linguister-review) — 浏览器翻译扩展。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Easydict 可使用的本地模型服务。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
        ]
      }
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Easydict: الخدمات عبر الإنترنت مفعّلة افتراضيًا",
    seoTitle: "Easydict: التثبيت الجديد يستعلم من خدمات الإنترنت",
    intro: "Easydict قاموس ومترجم مجاني لنظام macOS برخصة GPL-3.0. تستند هذه المراجعة إلى موقعه ووثائقه وملفاته المصدرية والإصدار 2.30.0، كما فُحصت في 25 ديسمبر 2026.",
    metaDescription: "يفعّل Easydict خدمات Youdao وDeepL وذكاء مدمجًا عند التثبيت الجديد. تعرّف على الانتقال إلى Ollama أو الخيارات دون اتصال والبدائل.",
    twitterDescription: "يفعّل Easydict خدمات Youdao وDeepL وذكاء مدمجًا عند التثبيت الجديد. تعرّف على الانتقال إلى Ollama أو الخيارات دون اتصال والبدائل.",
    audience: "لمستخدمي Mac الذين يريدون قاموسًا وترجمة منبثقين ويحتاجون إلى معرفة وجهة النص المحدد قبل استخدامه في مواد خاصة.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Easydict",
    targetKeywords: [
      "مراجعة easydict",
      "easydict ollama",
      "easydict ترجمة دون اتصال",
      "easydict الخصوصية",
      "قاموس ومترجم ماك",
      "مترجم ماك بنموذج محلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Easydict (الإصدار 2.30.0 الصادر في 16 ديسمبر 2026) تطبيق مجاني مفتوح المصدر لنظام macOS يترجم النص المكتوب أو المحدد أو الملتقط من الشاشة.** **تقول وثائقه إن التثبيت الجديد يفعّل Youdao وDeepL وBuilt-in AI، وهي خدمات عبر الإنترنت، فعدّل القائمة قبل التعامل مع نص خاص.**",
    quickAnswerTop: {
      "ar": {
        "question": "هل يترجم Easydict بنموذج محلي؟",
        "answer": "نعم. تستخدم خدمة Ollama فيه خادمًا على جهاز Mac افتراضيًا أو عنوانًا تدخله. كما يعمل محليًا قاموس Apple وملفات MDict المستوردة وترجمة Apple دون اتصال على macOS 15 أو أحدث.",
        "bullets": [
          "يتطلب macOS 13 أو أحدث.",
          "يُثبَّت عبر DMG أو Homebrew.",
          "يستخدم التعرف على النص في اللقطات Apple Vision افتراضيًا.",
          "يمكن تعطيل خدمات الإنترنت واحدة واحدة."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Easydict",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Easydict؟",
        "anchor": "what-is-easydict"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "ما الذي يغادر جهازك",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Easydict تطبيق Mac مفتوح المصدر يبحث في النص ويترجمه بالقواميس وخدمات الترجمة ونماذج الذكاء الاصطناعي جنبًا إلى جنب."
          },
          {
            "type": "plain-terms",
            "text": "تحدد كلمة أو تلتقطها من الشاشة، فتعرض نافذة صغيرة نتائج كل خدمة فعّلتها."
          }
        ],
        "items": [
          "الصيانة: الإصدار 2.30.0 بتاريخ 16 ديسمبر 2026 والتعديلات مستمرة حتى 25 ديسمبر، فلا ينطبق تحذير الإهمال.",
          "الترخيص: GPL-3.0، ويقبل المشروع الرعاية.",
          "المنصة: macOS فقط.",
          "سجلات الأعطال والتحليلات مفعّلة افتراضيًا ولكل منها مفتاح."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يثبّت PromptQuorum تطبيق Easydict ولم يختبره. ما يرد عن سلوكه مأخوذ من وثائقه وملفاته المصدرية."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Easydict",
        "content": "**حدّد الخدمات المسموح لها برؤية نصك، ثم عطّل الباقي.**",
        "items": [
          "ما لا تذكره الصفحة الرئيسية: وفق [صفحة الخدمات](https://easydict.app/docs/services/) يفعّل التثبيت الجديد Youdao وDeepL وBuilt-in AI. للاستخدام المحلي فعّل Ollama أو الخيارات دون اتصال وعطّل خدمات الإنترنت.",
          "سجلات الأعطال والتحليلات مفعّلة وفق [القيم الافتراضية](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). يذكر نص الخصوصية في التطبيق Sentry وFirebase ويقول إن البيانات لا تُربط بهويتك، ولكل منهما مفتاح.",
          "يذكر [دليل الاستخدام](https://easydict.app/docs/) إذني إمكانية الوصول وتسجيل الشاشة لترجمة التحديد واللقطات.",
          "تُحفظ لقطات تشخيصية افتراضيًا في مجلد السجلات، آخر 10 منها، وفق [الدليل](https://easydict.app/docs/). راجعها قبل مشاركة السجلات.",
          "البدائل: [Immersive Translate](/ar/power-local-llm/immersive-translate-review) أو [Linguister](/ar/power-local-llm/linguister-review) أو [LibreTranslate](/ar/power-local-llm/libretranslate-review)، ويبيّن الجدول أدناه متى يناسب كل منها."
        ],
        "note": "قُرئت في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "ما هو Easydict؟",
        "content": [
          "**Easydict نافذة على macOS تستعلم في وقت واحد من عدة قواميس ومترجمين ونماذج ذكاء اصطناعي وتعرض إجاباتها.** يذكر الموقع 52 لغة مع كشف تلقائي للغة.",
          "يمكنك الكتابة، أو تحديد نص واستخدام اختصار، أو التقاط جزء من الشاشة للتعرف على النص، كما يقرأ النص بصوت."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**نزّل صورة القرص أو ثبّته عبر Homebrew.**"
        ],
        "columns": [
          "الخيار",
          "المكان"
        ],
        "rows": [
          {
            "الخيار": "صفحة التنزيل",
            "المكان": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "الخيار": "Homebrew",
            "المكان": "`brew install --cask easydict`"
          },
          {
            "الخيار": "ملفات الإصدار",
            "المكان": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "الخيار": "الموقع",
            "المكان": "[easydict.app](https://easydict.app)"
          },
          {
            "الخيار": "الوثائق وملاحظات الخصوصية",
            "المكان": "[دليل الاستخدام](https://easydict.app/docs/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "المكان": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "يحيل الموقع مستخدمي macOS 11 و12 إلى الإصدار الأقدم 2.7.2."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**البنود التالية وصف المشروع نفسه ولم نختبرها.**"
        ],
        "items": [
          "**ترجمة التحديد واللقطات.** اختصارات وأيقونة بحث، ويَنسخ التعرف الصامت على اللقطة النص إلى الحافظة.",
          "**القواميس.** قاموس Apple و[ملفات MDict](https://easydict.app/docs/mdict/) الخاصة بك وYoudao.",
          "**الخيارات المحلية.** Ollama و[ترجمة Apple دون اتصال](https://easydict.app/docs/apple-translate/) على macOS 15 أو أحدث، وتبقى معطلة حتى تفعّلها.",
          "**خدمات الإنترنت.** DeepL وGoogle وBing وغيرها، ومزوّدو ذكاء اصطناعي بمفاتيحك، ومنها نقاط متوافقة مع OpenAI.",
          "**خدمات سطر الأوامر.** أدوات مسجَّل الدخول إليها مثل Claude Code وCodex وGitHub Copilot وAntigravity."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ما الذي يغادر جهازك",
        "content": [
          "**يذهب النص إلى كل خدمة تتركها مفعّلة.** مع القواميس المحلية وخادم Ollama محلي فقط يبقى الاستعلام نفسه على جهاز Mac.",
          "تسجّل [شيفرة التحليلات](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) الخدمة المستخدمة ولغتي المصدر والهدف ونطاق طول النص لا النص نفسه، ولتقارير الأعطال مفتاح منفصل."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "أنسب عندما"
        ],
        "rows": [
          {
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "المنصات": "المتصفحات والهواتف",
            "الترخيص": "مغلق المصدر",
            "أنسب عندما": "تترجم غالبًا صفحات الويب وPDF والترجمات"
          },
          {
            "التطبيق": "[Linguister](/ar/power-local-llm/linguister-review)",
            "المنصات": "Chrome وFirefox",
            "الترخيص": "مفتوح المصدر",
            "أنسب عندما": "تريد الترجمة داخل المتصفح"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "المنصات": "خادم ذاتي الاستضافة",
            "الترخيص": "AGPL-3.0",
            "أنسب عندما": "تحتاج واجهة دون اتصال لبرامج أخرى"
          }
        ],
        "note": "استنادًا إلى مداخل دليل PromptQuorum؛ لم يُختبر أي منها مقابل Easydict."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Easydict مجاني؟",
            "a": "نعم، فهو برنامج برخصة GPL-3.0. بعض الخدمات الاختيارية تحتاج إلى مفتاح API أو حساب خاص بك وقد تكون مدفوعة."
          },
          {
            "q": "هل يعمل Easydict على Windows؟",
            "a": "لا. يقدّمه الموقع لنظام macOS فقط."
          },
          {
            "q": "هل تعمل Built-in AI على جهازي؟",
            "a": "لا يوصف نموذج محلي لها. تقول الوثائق إنها تستخدم وصولًا يوفره المشروع، وتسرد الشيفرة المصدرية نماذج GLM."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Easydict مستخدمي Mac الذين يريدون قاموسًا وترجمة منبثقين مع حرية اختيار الخدمات ومنها Ollama. وأبرز تحفظ هو الإعداد الأولي: يستعلم من خدمات الإنترنت والتحليلات مفعّلة. خصّص دقيقة للإعدادات قبل استخدامه مع أي محتوى خاص."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Easydict](https://easydict.app) — الموقع الرسمي، فُحص في 25 ديسمبر 2026.",
          "[دليل الاستخدام](https://easydict.app/docs/) و[صفحة الخدمات](https://easydict.app/docs/services/).",
          "[الإصدار 2.30.0](https://github.com/tisfeng/Easydict/releases/tag/2.30.0).",
          "[القيم الافتراضية](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) و[شيفرة التحليلات](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review) — قراءة ثنائية اللغة في المتصفح.",
          "[مراجعة Linguister](/ar/power-local-llm/linguister-review) — إضافة ترجمة للمتصفح.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم النماذج المحلي الذي يمكن لـ Easydict استخدامه.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "Easydict 리뷰: 온라인 서비스가 기본으로 켜집니다",
    seoTitle: "Easydict 새 설치는 온라인 서비스로 조회합니다",
    intro: "Easydict는 macOS용 무료 사전·번역 앱이며 GPL-3.0 라이선스입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트와 문서, 소스 파일, 2.30.0 버전을 바탕으로 합니다.",
    metaDescription: "Easydict는 새로 설치하면 Youdao, DeepL, 내장 AI가 켜집니다. Ollama나 오프라인 기능으로 바꾸는 방법과 비교할 대안을 정리했습니다.",
    twitterDescription: "Easydict는 새로 설치하면 Youdao, DeepL, 내장 AI가 켜집니다. Ollama나 오프라인 기능으로 바꾸는 방법과 비교할 대안을 정리했습니다.",
    audience: "팝업 사전과 번역을 쓰려는 Mac 사용자로, 비공개 자료에 쓰기 전에 선택한 글이 어디로 가는지 알아야 하는 분을 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Easydict 리뷰",
    targetKeywords: [
      "easydict 리뷰",
      "easydict ollama",
      "easydict 오프라인 번역",
      "easydict 개인정보",
      "맥 사전 번역 앱",
      "맥 번역 로컬 llm"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Easydict(2026년 12월 16일 출시된 2.30.0 버전)는 입력한 글, 선택한 글, 화면 캡처를 번역하는 macOS용 무료 오픈소스 앱입니다.** **문서에 따르면 새로 설치하면 온라인 서비스인 Youdao, DeepL, Built-in AI가 켜지므로 비공개 글을 다루기 전에 목록을 바꾸십시오.**",
    quickAnswerTop: {
      "ko": {
        "question": "Easydict는 로컬 모델로 번역할 수 있습니까?",
        "answer": "할 수 있습니다. Ollama 서비스는 기본으로 Mac의 서버를 사용하며 다른 주소도 지정할 수 있습니다. Apple 사전, 가져온 MDict 파일, macOS 15 이상의 Apple 오프라인 번역도 로컬에서 동작합니다.",
        "bullets": [
          "macOS 13 이상이 필요합니다.",
          "DMG나 Homebrew로 설치합니다.",
          "화면 글자 인식은 기본으로 Apple Vision을 씁니다.",
          "온라인 서비스는 하나씩 끌 수 있습니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    toc: [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Easydict 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Easydict는 무엇입니까?",
        "anchor": "what-is-easydict"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "기기 밖으로 나가는 것",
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
    sections: {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Easydict는 사전, 번역 서비스, AI 모델을 나란히 사용해 글을 찾아보고 번역하는 오픈소스 Mac 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "단어를 선택하거나 캡처하면 작은 창에 켜 둔 서비스별 결과가 표시됩니다."
          }
        ],
        "items": [
          "유지 관리: 2.30.0 버전은 2026년 12월 16일자이고 커밋은 12월 25일까지 이어져 방치 경고 대상이 아닙니다.",
          "라이선스: GPL-3.0이며 프로젝트는 후원을 받습니다.",
          "플랫폼: macOS 전용.",
          "충돌 기록과 분석이 기본으로 켜져 있고 끄는 스위치가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Easydict를 설치하거나 시험하지 않았습니다. 동작 설명은 문서와 소스 파일에 근거합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Easydict 설치 전 확인",
        "content": "**어떤 서비스가 글을 볼 수 있게 할지 정하고 나머지는 끄십시오.**",
        "items": [
          "첫 화면에 없는 점: [서비스 페이지](https://easydict.app/docs/services/)에 따르면 새 설치에서는 Youdao, DeepL, Built-in AI가 켜집니다. 로컬로 쓰려면 Ollama나 오프라인 기능을 켜고 온라인 서비스는 끄십시오.",
          "[기본값 정의](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)에 따르면 충돌 기록과 분석이 기본으로 켜져 있습니다. 앱의 개인정보 안내는 Sentry와 Firebase를 언급하며 신원과 연결하지 않는다고 설명하고, 각각 스위치가 있습니다.",
          "[사용 안내](https://easydict.app/docs/)는 선택·화면 번역에 손쉬운 사용과 화면 기록 권한을 안내합니다.",
          "[사용 안내](https://easydict.app/docs/)에 따르면 진단용 화면 캡처가 기본으로 로그 폴더에 최근 10장 저장됩니다. 로그를 공유하기 전에 확인하십시오.",
          "대안: [Immersive Translate](/ko/power-local-llm/immersive-translate-review), [Linguister](/ko/power-local-llm/linguister-review), [LibreTranslate](/ko/power-local-llm/libretranslate-review)이며, 아래 표에 각각 어울리는 상황이 있습니다."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-easydict",
        "title": "Easydict는 무엇입니까?",
        "content": [
          "**Easydict는 여러 사전, 번역기, AI 모델에 동시에 조회해 답을 나열하는 macOS 창입니다.** 공식 사이트는 자동 언어 감지와 함께 52개 언어를 안내합니다.",
          "직접 입력하거나, 글을 선택해 단축키를 쓰거나, 화면 일부를 캡처해 글자를 인식할 수 있고 읽어 주기도 합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**디스크 이미지를 내려받거나 Homebrew로 설치합니다.**"
        ],
        "columns": [
          "방식",
          "위치"
        ],
        "rows": [
          {
            "방식": "다운로드 페이지",
            "위치": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "방식": "Homebrew",
            "위치": "`brew install --cask easydict`"
          },
          {
            "방식": "릴리스 파일",
            "위치": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.30.0)"
          },
          {
            "방식": "웹사이트",
            "위치": "[easydict.app](https://easydict.app)"
          },
          {
            "방식": "문서와 개인정보 안내",
            "위치": "[사용 안내](https://easydict.app/docs/)"
          },
          {
            "방식": "소스 코드",
            "위치": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        "note": "macOS 11과 12 사용자에게는 이전 버전 2.7.2를 안내합니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 항목은 프로젝트의 설명이며 여기서 시험하지 않았습니다.**"
        ],
        "items": [
          "**선택·화면 번역.** 단축키와 조회 아이콘을 지원하며, 무음 화면 OCR은 글자를 클립보드에 복사합니다.",
          "**사전.** Apple 사전, 보유한 [MDict 파일](https://easydict.app/docs/mdict/), Youdao.",
          "**로컬 선택지.** Ollama와 macOS 15 이상의 [Apple 오프라인 번역](https://easydict.app/docs/apple-translate/)이며, 후자는 켜기 전까지 꺼져 있습니다.",
          "**온라인 서비스.** DeepL, Google, Bing 등과 직접 발급한 키를 쓰는 AI 제공자, OpenAI 호환 주소를 지원합니다.",
          "**명령줄 서비스.** 로그인된 Claude Code, Codex, GitHub Copilot, Antigravity를 사용할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "기기 밖으로 나가는 것",
        "content": [
          "**글은 켜 둔 모든 서비스로 전송됩니다.** 로컬 사전과 로컬 Ollama 서버만 쓰면 조회 자체는 Mac 안에 남습니다.",
          "[분석 코드](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)는 사용한 서비스, 원문·번역 언어, 글자 수 구간을 기록하며 본문은 기록하지 않습니다. 충돌 보고는 별도 스위치입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "더 어울리는 경우"
        ],
        "rows": [
          {
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "플랫폼": "브라우저, 모바일",
            "라이선스": "비공개",
            "더 어울리는 경우": "주로 웹, PDF, 자막을 번역할 때"
          },
          {
            "앱": "[Linguister](/ko/power-local-llm/linguister-review)",
            "플랫폼": "Chrome, Firefox",
            "라이선스": "오픈소스",
            "더 어울리는 경우": "브라우저 안에서 번역하고 싶을 때"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "플랫폼": "셀프호스팅 서버",
            "라이선스": "AGPL-3.0",
            "더 어울리는 경우": "다른 소프트웨어용 오프라인 API가 필요할 때"
          }
        ],
        "note": "PromptQuorum 디렉터리 항목을 바탕으로 했으며 Easydict와의 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Easydict는 무료입니까?",
            "a": "네, GPL-3.0 소프트웨어입니다. 일부 선택 서비스는 직접 발급한 API 키나 계정이 필요하며 요금이 있을 수 있습니다."
          },
          {
            "q": "Windows에서도 쓸 수 있습니까?",
            "a": "아닙니다. 공식 사이트는 macOS용만 제공합니다."
          },
          {
            "q": "Built-in AI는 내 Mac에서 실행됩니까?",
            "a": "로컬 모델에 대한 설명은 없습니다. 문서는 프로젝트가 제공하는 접속을 쓴다고 하며, 소스 코드에는 GLM 모델이 나열되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Easydict는 Ollama를 포함해 서비스를 고를 수 있는 팝업 사전·번역을 원하는 Mac 사용자에게 맞습니다. 가장 큰 주의점은 초기 설정입니다. 온라인 서비스에 조회하고 분석도 켜져 있습니다. 비공개 글에 쓰기 전에 설정을 잠시 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Easydict 공식 사이트](https://easydict.app) — 2026년 12월 25일 확인.",
          "[사용 안내](https://easydict.app/docs/)와 [서비스 페이지](https://easydict.app/docs/services/).",
          "[2.30.0 버전](https://github.com/tisfeng/Easydict/releases/tag/2.30.0).",
          "[기본값 정의](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)와 [분석 코드](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review) — 브라우저에서 대역 읽기.",
          "[Linguister 리뷰](/ko/power-local-llm/linguister-review) — 브라우저 번역 확장 프로그램.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Easydict가 사용할 수 있는 로컬 모델 서버.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    },
  },
}
