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
    nugget: {
      angle: "many services side by side including local Ollama",
      fact: "The README lists over 20 services from Apple Dictionary to online translators and local Ollama models, compared in one window.",
      sourceUrl: "https://github.com/tisfeng/Easydict#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Easydict Review: Mac Dictionary and Translator With Ollama",
    seoTitle: "Easydict Review: Mac Dictionary and Translator With Ollama",
    intro: "Easydict is a free, GPL-3.0 dictionary and translator for macOS. This review reflects its website and documentation, source files and release 2.31.0, as checked on 25 December 2026 and 1 January 2027.",
    metaDescription: "Easydict review: a free Mac dictionary and translator that shows many services side by side, with screenshot OCR, Ollama and Apple offline translation.",
    twitterDescription: "Easydict review: a free Mac dictionary and translator that shows many services side by side, with screenshot OCR, Ollama and Apple offline translation.",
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
    leadAnswerBlock: "**Easydict is a free, open-source Mac dictionary and translator that shows answers from many services side by side, including a local Ollama model, and reads text from screenshots.** **A new install enables Youdao, DeepL and Built-in AI, which are online services, so change the list before working with private text.**",
    quickAnswerTop: {
      en: {
        question: "Can Easydict translate with a local model?",
        answer: "Yes. It has an Ollama service that uses a server on your Mac by default or a server address you enter. Apple Dictionary, imported MDict files and Apple offline translation on macOS 15 or later are further options that work locally.",
        bullets: [
          "Requires macOS 13 or later.",
          "Install from the DMG or with Homebrew.",
          "Screenshot text recognition uses Apple Vision by default.",
          "Online services can be disabled one by one."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Easydict",
        anchor: "before-you-install"
      },
      {
        label: "What Is Easydict?",
        anchor: "what-is-easydict"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Easydict",
        anchor: "setup"
      },
      {
        label: "Local Models With Ollama",
        anchor: "local-models"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "What Leaves Your Device",
        anchor: "privacy"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Easydict is an open-source Mac app that looks up and translates text with dictionaries, translation services and AI models side by side."
          },
          {
            type: "plain-terms",
            text: "You select or screenshot a word, and a small window shows results from each service you have switched on."
          }
        ],
        items: [
          "Version: [2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), released on 27 December 2026. It adds a command-line tool, seven more interface languages and screenshot OCR through supported vision models.",
          "Licence: GPL-3.0; the project accepts sponsorship.",
          "Platform: macOS only."
        ],
        callouts: [
          {
            type: "note",
            text: "Source-based review, not hands-on tested: statements about behaviour come from the documentation, source files and release notes."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Easydict",
        content: "**Plan which services may see your text, then turn the others off.**",
        items: [
          "**Choose your services first:** the [services page](https://easydict.app/docs/services/) says new installations enable Youdao, DeepL and Built-in AI. For local use, enable Ollama or the offline options and disable the online ones.",
          "Crash logs and analytics default to on, per the [settings defaults](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). The app’s privacy text names Sentry and Firebase and says the data is not tied to your identity; the settings include a switch for each.",
          "The [usage guide](https://easydict.app/docs/) lists Accessibility and Screen Recording permissions for selection and screenshot translation.",
          "Diagnostic screenshots are saved in the app log folder; [release 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0) keeps the last five instead of ten. Check them before sharing logs.",
          "Alternatives: [Immersive Translate](/power-local-llm/immersive-translate-review), [Linguister](/power-local-llm/linguister-review) or [LibreTranslate](/power-local-llm/libretranslate-review); the table below says when each fits."
        ],
        note: "Read on 25 December 2026 and 1 January 2027."
      },
      overview: {
        id: "what-is-easydict",
        title: "What Is Easydict?",
        content: [
          "**Easydict is a macOS window that queries several dictionaries, translators and AI models at once and lists their answers.** The website names 52 translation languages with automatic language detection.",
          "You can type, select text and use a shortcut, or capture part of the screen for text recognition; it can also read text aloud."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download the disk image or install with Homebrew.**"
        ],
        columns: [
          "Option",
          "Where"
        ],
        rows: [
          {
            Option: "Download page",
            Where: "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            Option: "Homebrew",
            Where: "`brew install --cask easydict`"
          },
          {
            Option: "Release files",
            Where: "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
          },
          {
            Option: "Website",
            Where: "[easydict.app](https://easydict.app)"
          },
          {
            Option: "Documentation and privacy notes",
            Where: "[Usage guide](https://easydict.app/docs/)"
          },
          {
            Option: "Source code",
            Where: "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        note: "The README now says macOS 14 or later and points macOS 13 users to 2.31.0; macOS 11 and 12 users are pointed to [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)."
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        content: [
          "**Easydict is a Mac app; release 2.31.0 runs on macOS 13 or later.**"
        ],
        items: [
          "**Newer versions:** the README says macOS 14 or later.",
          "**Older Macs:** macOS 11 and 12 users are pointed to [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2).",
          "**Apple offline translation:** needs macOS 15 or later.",
          "**Local AI:** you run Ollama yourself, on the Mac or on a server; no hardware minimum is published."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Easydict",
        content: [
          "**Steps from the [usage guide](https://easydict.app/docs/).**"
        ],
        numberedItems: [
          "Install with `brew install --cask easydict`, or download the app from GitHub Releases.",
          "Under System Settings → Privacy & Security, grant Accessibility (selected text) and Screen Recording (screenshots).",
          "Open Settings → Services, switch off the services you do not want and switch on the ones you do.",
          "Decide on the crash log and analytics switches.",
          "Select text and press Option + D, or press Option + S to translate part of the screen."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Models With Ollama",
        content: [
          "**Easydict has an Ollama service that needs no key**, per the [services page](https://easydict.app/docs/services/)."
        ],
        items: [
          "**Where it runs.** Use Ollama on your Mac or enter a server URL.",
          "**Proofreading.** Add a Custom OpenAI entry with the endpoint `http://localhost:11434/v1/chat/completions`, an installed model name and `ollama` as a placeholder key.",
          "**Other local options.** Apple Dictionary, your own MDict files and Apple offline translation, which is off until you enable it."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**The project lists more than 20 services, from system dictionaries to online translators and AI models.**"
        ],
        items: [
          "**Selection and screenshot translation.** Shortcuts and a lookup icon; silent screenshot OCR copies text to the clipboard.",
          "**Dictionaries.** Apple Dictionary, your own [MDict files](https://easydict.app/docs/mdict/) and Youdao.",
          "**Local options.** Ollama, plus [Apple offline translation](https://easydict.app/docs/apple-translate/) on macOS 15 or later, which is off until you enable it.",
          "**Online services.** DeepL, Google, Bing and others, and AI providers with your own keys, including OpenAI-compatible endpoints.",
          "**Command-line services.** It can use signed-in Claude Code, Codex, GitHub Copilot or Antigravity tools."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Type to look up.** Option + A opens input translation.",
          "**Read in place.** Select text and press Option + D.",
          "**Copy text from an image.** Option + Shift + S recognizes text and puts it on the clipboard.",
          "**From Terminal.** Turn on Enable command line tool under Settings → General → Integrations, then run `edict translate \"Hello, world!\" --to zh-Hans`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "What Leaves Your Device",
        content: [
          "**Text goes to every service you leave enabled.** With only local dictionaries and a local Ollama server, the lookup itself stays on the Mac.",
          "The [analytics code](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) logs the service used, source and target language and a text-length range, not the text itself; crash reports are a separate switch."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Keeping the default services for private text.** Switch off the online ones first.",
          "**Missing permissions.** If selection or screenshot fails, check Accessibility or Screen Recording and restart the app.",
          "**No lookup icon.** Check the language and length filters.",
          "**Settings not applying.** Quit and reopen, and run only one copy.",
          "**Sharing logs unchecked.** They can sit next to diagnostic screenshots."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Licence",
          "When it fits better"
        ],
        rows: [
          {
            App: "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            Platforms: "Browsers, mobile apps",
            Licence: "Closed source",
            "When it fits better": "You mainly translate web pages, PDFs and subtitles"
          },
          {
            App: "[Linguister](/power-local-llm/linguister-review)",
            Platforms: "Chrome, Firefox",
            Licence: "Open source",
            "When it fits better": "You want translation inside the browser"
          },
          {
            App: "[LibreTranslate](/power-local-llm/libretranslate-review)",
            Platforms: "Self-hosted server",
            Licence: "AGPL-3.0",
            "When it fits better": "You need an offline translation API for other software"
          }
        ],
        note: "Based on the PromptQuorum directory entries for each app."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Easydict free?",
            a: "Yes. It is GPL-3.0 software. Some optional services need your own API key or account and may charge for use."
          },
          {
            q: "Does Easydict run on Windows?",
            a: "No. The website offers it for macOS only."
          },
          {
            q: "Does Built-in AI run on my Mac?",
            a: "No local model is described for it. The documentation says it uses access provided by the project, and the source code lists GLM models."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Easydict suits Mac users who want dictionary and translation pop-ups with a free choice of services, including Ollama. Before private text, spend a minute in settings: a new install uses online services and has analytics switched on."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Easydict website](https://easydict.app), official site, checked 25 December 2026.",
          "[Usage guide](https://easydict.app/docs/), [services page](https://easydict.app/docs/services/), [README](https://github.com/tisfeng/Easydict#readme) and [command-line guide](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md), read 1 January 2027.",
          "[Release 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), read 1 January 2027.",
          "[Settings defaults](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) and [analytics code](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review) — bilingual reading in the browser.",
          "[Linguister Review](/power-local-llm/linguister-review) — a browser translation extension.",
          "[Ollama Review](/power-local-llm/ollama-review) — the local model server Easydict can use.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Easydict Review: Mac Dictionary and Translator With Ollama",
      description: "Easydict review: a free Mac dictionary and translator that shows many services side by side, with screenshot OCR, Ollama and Apple offline translation.",
      url: "https://www.promptquorum.com/power-local-llm/easydict-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Easydict",
          operatingSystem: "macOS 13 or later",
          softwareVersion: "2.31.0",
          url: "https://easydict.app"
        },
        {
          "@type": "Thing",
          name: "Dictionary and translator for Mac"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/easydict-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Easydict Review",
          item: "https://www.promptquorum.com/power-local-llm/easydict-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Easydict Rezension: Wörterbuch und Übersetzer für Mac",
    seoTitle: "Easydict Rezension: Wörterbuch und Übersetzer für Mac",
    intro: "Easydict ist ein kostenloses Wörterbuch- und Übersetzungsprogramm für macOS unter GPL-3.0. Diese Rezension stützt sich auf Website und Dokumentation, Quelldateien und Version 2.31.0, geprüft am 25. Dezember 2026 und 1. Januar 2027.",
    metaDescription: "Easydict Rezension: kostenloses Wörterbuch und Übersetzer für Mac mit vielen Diensten nebeneinander, Screenshot-OCR, Ollama und Apple offline.",
    twitterDescription: "Easydict Rezension: kostenloses Wörterbuch und Übersetzer für Mac mit vielen Diensten nebeneinander, Screenshot-OCR, Ollama und Apple offline.",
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
    leadAnswerBlock: "**Easydict ist ein kostenloses Open-Source-Wörterbuch und Übersetzungsprogramm für macOS, das Antworten vieler Dienste nebeneinander zeigt, auch eines lokalen Ollama-Modells, und Text aus Screenshots erkennt.** **Eine neue Installation aktiviert Youdao, DeepL und Built-in AI, also Online-Dienste; ändern Sie die Liste, bevor Sie vertrauliche Texte bearbeiten.**",
    quickAnswerTop: {
      de: {
        question: "Kann Easydict mit einem lokalen Modell übersetzen?",
        answer: "Ja. Der Ollama-Dienst nutzt standardmäßig einen Server auf Ihrem Mac oder eine eingetragene Serveradresse. Apple Dictionary, importierte MDict-Dateien und die Apple-Offline-Übersetzung ab macOS 15 arbeiten ebenfalls lokal.",
        bullets: [
          "Benötigt macOS 13 oder neuer.",
          "Installation per DMG oder Homebrew.",
          "Texterkennung in Screenshots nutzt standardmäßig Apple Vision.",
          "Online-Dienste lassen sich einzeln abschalten."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Easydict",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Easydict?",
        anchor: "what-is-easydict"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Systemanforderungen",
        anchor: "requirements"
      },
      {
        label: "So richten Sie Easydict ein",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle mit Ollama",
        anchor: "local-models"
      },
      {
        label: "Wichtigste Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Was Ihr Gerät verlässt",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Easydict ist eine Open-Source-App für den Mac, die Text mit Wörterbüchern, Übersetzungsdiensten und KI-Modellen nebeneinander nachschlägt und übersetzt."
          },
          {
            type: "plain-terms",
            text: "Sie markieren oder fotografieren ein Wort, und ein kleines Fenster zeigt die Ergebnisse jedes eingeschalteten Dienstes."
          }
        ],
        items: [
          "Version: [2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), veröffentlicht am 27. Dezember 2026. Neu sind ein Kommandozeilenwerkzeug, sieben weitere Oberflächensprachen und Screenshot-OCR über unterstützte Vision-Modelle.",
          "Lizenz: GPL-3.0; das Projekt nimmt Sponsoring an.",
          "Plattform: nur macOS."
        ],
        callouts: [
          {
            type: "note",
            text: "Quellenbasierte Rezension, ohne eigenen Praxistest: Angaben zum Verhalten stammen aus Dokumentation, Quelldateien und Versionshinweisen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Easydict",
        content: "**Legen Sie fest, welche Dienste Ihren Text sehen dürfen, und schalten Sie die übrigen ab.**",
        items: [
          "**Zuerst die Dienste wählen:** Laut [Dienste-Seite](https://easydict.app/docs/services/) sind bei neuen Installationen Youdao, DeepL und Built-in AI aktiv. Für lokale Nutzung aktivieren Sie Ollama oder die Offline-Optionen und schalten die Online-Dienste ab.",
          "Absturzberichte und Analyse sind laut [Voreinstellungen](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) standardmäßig an. Der Datenschutztext der App nennt Sentry und Firebase und sagt, die Daten seien nicht mit Ihrer Identität verknüpft; für beides gibt es einen Schalter.",
          "Die [Anleitung](https://easydict.app/docs/) nennt die Berechtigungen Bedienungshilfen und Bildschirmaufnahme für Auswahl- und Screenshot-Übersetzung.",
          "Diagnose-Screenshots liegen im Protokollordner der App; seit [Version 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0) bleiben die letzten fünf statt zehn. Prüfen Sie sie, bevor Sie Protokolle weitergeben.",
          "Alternativen: [Immersive Translate](/de/power-local-llm/immersive-translate-review), [Linguister](/de/power-local-llm/linguister-review) oder [LibreTranslate](/de/power-local-llm/libretranslate-review); die Tabelle unten nennt, wann welche passt."
        ],
        note: "Gelesen am 25. Dezember 2026 und 1. Januar 2027."
      },
      overview: {
        id: "what-is-easydict",
        title: "Was ist Easydict?",
        content: [
          "**Easydict ist ein macOS-Fenster, das mehrere Wörterbücher, Übersetzer und KI-Modelle gleichzeitig abfragt und die Antworten auflistet.** Die Website nennt 52 Übersetzungssprachen mit automatischer Spracherkennung.",
          "Sie können tippen, Text markieren und ein Tastenkürzel nutzen oder einen Bildschirmausschnitt zur Texterkennung erfassen; die App liest Text auch vor."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Disk-Image laden oder per Homebrew installieren.**"
        ],
        columns: [
          "Variante",
          "Wo"
        ],
        rows: [
          {
            Variante: "Download-Seite",
            Wo: "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            Variante: "Homebrew",
            Wo: "`brew install --cask easydict`"
          },
          {
            Variante: "Release-Dateien",
            Wo: "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
          },
          {
            Variante: "Website",
            Wo: "[easydict.app](https://easydict.app)"
          },
          {
            Variante: "Dokumentation und Datenschutzhinweise",
            Wo: "[Anleitung](https://easydict.app/docs/)"
          },
          {
            Variante: "Quellcode",
            Wo: "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        note: "Die README nennt inzwischen macOS 14 oder neuer und verweist bei macOS 13 auf 2.31.0; für macOS 11 und 12 auf [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)."
      },
      requirements: {
        id: "requirements",
        title: "Systemanforderungen",
        content: [
          "**Easydict ist eine Mac-App; Version 2.31.0 läuft ab macOS 13.**"
        ],
        items: [
          "**Neuere Versionen:** Die README nennt macOS 14 oder neuer.",
          "**Ältere Macs:** Für macOS 11 und 12 wird auf [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2) verwiesen.",
          "**Apple-Offline-Übersetzung:** ab macOS 15.",
          "**Lokale KI:** Ollama betreiben Sie selbst, auf dem Mac oder einem Server; Mindesthardware ist nicht angegeben."
        ]
      },
      setup: {
        id: "setup",
        title: "So richten Sie Easydict ein",
        content: [
          "**Schritte nach der [Nutzungsanleitung](https://easydict.app/docs/).**"
        ],
        numberedItems: [
          "Installieren Sie mit `brew install --cask easydict` oder laden Sie die App von GitHub Releases.",
          "Erlauben Sie unter Systemeinstellungen → Datenschutz & Sicherheit die Bedienungshilfen (markierter Text) und die Bildschirmaufnahme (Screenshots).",
          "Öffnen Sie Settings → Services, schalten Sie unerwünschte Dienste ab und die gewünschten ein.",
          "Entscheiden Sie über die Schalter für Absturzberichte und Analyse.",
          "Markieren Sie Text und drücken Sie Option + D, oder übersetzen Sie mit Option + S einen Bildschirmausschnitt."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle mit Ollama",
        content: [
          "**Easydict hat einen Ollama-Dienst, der keinen Schlüssel braucht**, so die [Dienste-Seite](https://easydict.app/docs/services/)."
        ],
        items: [
          "**Wo er läuft.** Nutzen Sie Ollama auf Ihrem Mac oder tragen Sie eine Server-URL ein.",
          "**Korrekturlesen.** Legen Sie einen Custom-OpenAI-Eintrag mit dem Endpunkt `http://localhost:11434/v1/chat/completions`, dem Namen eines installierten Modells und `ollama` als Platzhalterschlüssel an.",
          "**Weitere lokale Optionen.** Apple-Wörterbuch, eigene MDict-Dateien und Apple-Offline-Übersetzung, die erst nach Aktivierung läuft."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Das Projekt nennt mehr als 20 Dienste, vom Systemwörterbuch bis zu Online-Übersetzern und KI-Modellen.**"
        ],
        items: [
          "**Auswahl- und Screenshot-Übersetzung.** Tastenkürzel und ein Lupensymbol; die stille Screenshot-OCR kopiert Text in die Zwischenablage.",
          "**Wörterbücher.** Apple Dictionary, eigene [MDict-Dateien](https://easydict.app/docs/mdict/) und Youdao.",
          "**Lokale Optionen.** Ollama sowie [Apple-Offline-Übersetzung](https://easydict.app/docs/apple-translate/) ab macOS 15, die erst nach Aktivierung läuft.",
          "**Online-Dienste.** DeepL, Google, Bing und weitere sowie KI-Anbieter mit eigenem Schlüssel, auch OpenAI-kompatible Endpunkte.",
          "**Kommandozeilen-Dienste.** Angemeldete Werkzeuge wie Claude Code, Codex, GitHub Copilot oder Antigravity lassen sich nutzen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Eintippen und nachschlagen.** Option + A öffnet die Eingabe.",
          "**Beim Lesen.** Text markieren und Option + D drücken.",
          "**Text aus Bildern kopieren.** Option + Shift + S erkennt Text und legt ihn in die Zwischenablage.",
          "**Im Terminal.** Aktivieren Sie unter Settings → General → Integrations die Option Enable command line tool und führen Sie `edict translate \"Hello, world!\" --to zh-Hans` aus."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Was Ihr Gerät verlässt",
        content: [
          "**Text geht an jeden Dienst, den Sie eingeschaltet lassen.** Mit nur lokalen Wörterbüchern und einem lokalen Ollama-Server bleibt die Abfrage selbst auf dem Mac.",
          "Der [Analyse-Code](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) protokolliert Dienst, Ausgangs- und Zielsprache und eine Textlängenspanne, nicht den Text selbst; Absturzberichte haben einen eigenen Schalter."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Standarddienste für vertrauliche Texte behalten.** Schalten Sie zuerst die Online-Dienste ab.",
          "**Fehlende Berechtigungen.** Klappen Markierung oder Screenshot nicht, prüfen Sie Bedienungshilfen bzw. Bildschirmaufnahme und starten Sie neu.",
          "**Kein Symbol zum Nachschlagen.** Prüfen Sie Sprach- und Längenfilter.",
          "**Einstellungen greifen nicht.** Beenden, neu öffnen und nur eine Kopie laufen lassen.",
          "**Protokolle ungeprüft teilen.** Daneben können Diagnose-Screenshots liegen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Passt besser, wenn"
        ],
        rows: [
          {
            App: "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            Plattformen: "Browser, Mobil-Apps",
            Lizenz: "Closed Source",
            "Passt besser, wenn": "Sie vor allem Webseiten, PDFs und Untertitel übersetzen"
          },
          {
            App: "[Linguister](/de/power-local-llm/linguister-review)",
            Plattformen: "Chrome, Firefox",
            Lizenz: "Open Source",
            "Passt besser, wenn": "Sie im Browser übersetzen wollen"
          },
          {
            App: "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            Plattformen: "Selbst gehosteter Server",
            Lizenz: "AGPL-3.0",
            "Passt besser, wenn": "Sie eine Offline-API für andere Software brauchen"
          }
        ],
        note: "Auf Basis der PromptQuorum-Verzeichniseinträge der jeweiligen App."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Easydict kostenlos?",
            a: "Ja, es ist GPL-3.0-Software. Manche optionalen Dienste brauchen einen eigenen API-Schlüssel oder ein Konto und können Kosten verursachen."
          },
          {
            q: "Läuft Easydict unter Windows?",
            a: "Nein. Die Website bietet die App nur für macOS an."
          },
          {
            q: "Läuft Built-in AI auf meinem Mac?",
            a: "Ein lokales Modell ist dafür nicht beschrieben. Laut Dokumentation nutzt der Dienst vom Projekt bereitgestellten Zugang; der Quellcode listet GLM-Modelle."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Easydict passt zu Mac-Nutzern, die Wörterbuch- und Übersetzungsfenster mit freier Dienstwahl samt Ollama wollen. Nehmen Sie sich vor vertraulichen Texten eine Minute für die Einstellungen: Eine neue Installation nutzt Online-Dienste und hat die Analyse eingeschaltet."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Easydict-Website](https://easydict.app), offizielle Seite, geprüft am 25. Dezember 2026.",
          "[Nutzungsanleitung](https://easydict.app/docs/), [Dienste-Seite](https://easydict.app/docs/services/), [README](https://github.com/tisfeng/Easydict#readme) und [Kommandozeilen-Anleitung](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md), gelesen am 1. Januar 2027.",
          "[Version 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), gelesen am 1. Januar 2027.",
          "[Voreinstellungen](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) und [Analyse-Code](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Immersive Translate im Überblick](/de/power-local-llm/immersive-translate-review) — zweisprachiges Lesen im Browser.",
          "[Linguister im Überblick](/de/power-local-llm/linguister-review) — eine Übersetzungs-Erweiterung für den Browser.",
          "[Ollama im Überblick](/de/power-local-llm/ollama-review) — der lokale Modellserver, den Easydict nutzen kann.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Tools."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Avis Easydict : dictionnaire et traducteur pour Mac",
    seoTitle: "Avis Easydict : dictionnaire et traducteur pour Mac",
    intro: "Easydict est un dictionnaire et traducteur gratuit pour macOS, sous licence GPL-3.0. Cet avis s’appuie sur son site et sa documentation, ses fichiers source et la version 2.31.0, consultés le 25 décembre 2026 et le 1er janvier 2027.",
    metaDescription: "Avis sur Easydict : dictionnaire et traducteur Mac gratuit, plusieurs services côte à côte, OCR de captures, Ollama et traduction hors ligne d’Apple.",
    twitterDescription: "Avis sur Easydict : dictionnaire et traducteur Mac gratuit, plusieurs services côte à côte, OCR de captures, Ollama et traduction hors ligne d’Apple.",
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
    leadAnswerBlock: "**Easydict est un dictionnaire et traducteur Mac gratuit et open source qui affiche côte à côte les réponses de nombreux services, dont un modèle Ollama local, et lit le texte des captures d’écran.** **Une nouvelle installation active Youdao, DeepL et Built-in AI, des services en ligne : modifiez la liste avant de traiter du texte privé.**",
    quickAnswerTop: {
      fr: {
        question: "Easydict peut-il traduire avec un modèle local ?",
        answer: "Oui. Son service Ollama utilise par défaut un serveur sur votre Mac, ou l’adresse que vous saisissez. Apple Dictionary, des fichiers MDict importés et la traduction hors ligne d’Apple sous macOS 15 ou plus fonctionnent aussi en local.",
        bullets: [
          "Nécessite macOS 13 ou plus récent.",
          "Installation par DMG ou Homebrew.",
          "La reconnaissance de texte utilise Apple Vision par défaut.",
          "Les services en ligne se désactivent un par un."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Easydict",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce qu’Easydict ?",
        anchor: "what-is-easydict"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer et régler Easydict",
        anchor: "setup"
      },
      {
        label: "Modèles locaux avec Ollama",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Ce qui quitte votre appareil",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Easydict est une application Mac open source qui cherche et traduit du texte avec dictionnaires, services de traduction et modèles d’IA côte à côte."
          },
          {
            type: "plain-terms",
            text: "Vous sélectionnez ou capturez un mot, et une petite fenêtre affiche les résultats de chaque service activé."
          }
        ],
        items: [
          "Version : [2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), publiée le 27 décembre 2026. Elle ajoute un outil en ligne de commande, sept langues d’interface et l’OCR de captures via des modèles de vision compatibles.",
          "Licence : GPL-3.0 ; le projet accepte le parrainage.",
          "Plateforme : macOS uniquement."
        ],
        callouts: [
          {
            type: "note",
            text: "Avis fondé sur les sources, sans essai pratique : les descriptions de comportement viennent de la documentation, des fichiers source et des notes de version."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Easydict",
        content: "**Décidez quels services peuvent voir votre texte, puis désactivez les autres.**",
        items: [
          "**Choisissez d’abord vos services :** la [page des services](https://easydict.app/docs/services/) indique qu’une nouvelle installation active Youdao, DeepL et Built-in AI. Pour un usage local, activez Ollama ou les options hors ligne et désactivez les services en ligne.",
          "Rapports de plantage et statistiques sont activés par défaut, selon les [réglages par défaut](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). Le texte de confidentialité de l’application cite Sentry et Firebase et dit que les données ne sont pas liées à votre identité ; chacun a son interrupteur.",
          "Le [guide d’utilisation](https://easydict.app/docs/) indique les autorisations Accessibilité et Enregistrement de l’écran pour la traduction de sélections et de captures.",
          "Les captures de diagnostic sont enregistrées dans le dossier des journaux ; la [version 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0) en garde cinq au lieu de dix. Vérifiez-les avant de partager les journaux.",
          "Alternatives : [Immersive Translate](/fr/power-local-llm/immersive-translate-review), [Linguister](/fr/power-local-llm/linguister-review) ou [LibreTranslate](/fr/power-local-llm/libretranslate-review) ; le tableau ci-dessous indique quand choisir chacune."
        ],
        note: "Consulté le 25 décembre 2026 et le 1er janvier 2027."
      },
      overview: {
        id: "what-is-easydict",
        title: "Qu’est-ce qu’Easydict ?",
        content: [
          "**Easydict est une fenêtre macOS qui interroge en même temps plusieurs dictionnaires, traducteurs et modèles d’IA et liste leurs réponses.** Le site annonce 52 langues avec détection automatique.",
          "Vous pouvez saisir, sélectionner du texte puis utiliser un raccourci, ou capturer une zone de l’écran pour reconnaître le texte ; l’application sait aussi le lire à voix haute."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Téléchargez l’image disque ou installez avec Homebrew.**"
        ],
        columns: [
          "Option",
          "Où"
        ],
        rows: [
          {
            Option: "Page de téléchargement",
            "Où": "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            Option: "Homebrew",
            "Où": "`brew install --cask easydict`"
          },
          {
            Option: "Fichiers de version",
            "Où": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
          },
          {
            Option: "Site web",
            "Où": "[easydict.app](https://easydict.app)"
          },
          {
            Option: "Documentation et notes de confidentialité",
            "Où": "[Guide d’utilisation](https://easydict.app/docs/)"
          },
          {
            Option: "Code source",
            "Où": "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        note: "Le README indique désormais macOS 14 ou plus récent et renvoie les utilisateurs de macOS 13 vers la 2.31.0, ceux de macOS 11 et 12 vers la [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)."
      },
      requirements: {
        id: "requirements",
        title: "Configuration requise",
        content: [
          "**Easydict est une application Mac ; la version 2.31.0 fonctionne à partir de macOS 13.**"
        ],
        items: [
          "**Versions suivantes :** le README indique macOS 14 ou plus récent.",
          "**Anciens Mac :** macOS 11 et 12 sont renvoyés vers la [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2).",
          "**Traduction hors ligne d’Apple :** macOS 15 ou plus récent.",
          "**IA locale :** vous exécutez Ollama vous-même, sur le Mac ou un serveur ; aucun matériel minimal n’est publié."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et régler Easydict",
        content: [
          "**Étapes d’après le [guide d’utilisation](https://easydict.app/docs/).**"
        ],
        numberedItems: [
          "Installez avec `brew install --cask easydict` ou téléchargez l’application depuis GitHub Releases.",
          "Dans Réglages Système → Confidentialité et sécurité, autorisez l’Accessibilité (texte sélectionné) et l’Enregistrement de l’écran (captures).",
          "Ouvrez Settings → Services, désactivez les services inutiles et activez ceux que vous voulez.",
          "Choisissez l’état des rapports de plantage et des statistiques.",
          "Sélectionnez du texte et appuyez sur Option + D, ou sur Option + S pour traduire une zone de l’écran."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux avec Ollama",
        content: [
          "**Easydict propose un service Ollama sans clé**, selon la [page des services](https://easydict.app/docs/services/)."
        ],
        items: [
          "**Où il tourne.** Utilisez Ollama sur votre Mac ou saisissez l’URL d’un serveur.",
          "**Relecture.** Ajoutez une entrée Custom OpenAI avec le point d’accès `http://localhost:11434/v1/chat/completions`, le nom d’un modèle installé et `ollama` comme clé factice.",
          "**Autres options locales.** Le dictionnaire Apple, vos fichiers MDict et la traduction hors ligne d’Apple, désactivée tant que vous ne l’activez pas."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Le projet annonce plus de 20 services, du dictionnaire système aux traducteurs en ligne et modèles d’IA.**"
        ],
        items: [
          "**Traduction de sélections et de captures.** Raccourcis et icône de recherche ; l’OCR silencieuse copie le texte dans le presse-papiers.",
          "**Dictionnaires.** Apple Dictionary, vos [fichiers MDict](https://easydict.app/docs/mdict/) et Youdao.",
          "**Options locales.** Ollama et la [traduction hors ligne d’Apple](https://easydict.app/docs/apple-translate/) sous macOS 15 ou plus, désactivée tant que vous ne l’activez pas.",
          "**Services en ligne.** DeepL, Google, Bing et d’autres, ainsi que des fournisseurs d’IA avec vos clés, dont des points d’accès compatibles OpenAI.",
          "**Services en ligne de commande.** Outils connectés comme Claude Code, Codex, GitHub Copilot ou Antigravity."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Saisir et chercher.** Option + A ouvre la saisie.",
          "**En lisant.** Sélectionnez du texte et appuyez sur Option + D.",
          "**Copier le texte d’une image.** Option + Maj + S reconnaît le texte et le place dans le presse-papiers.",
          "**Dans le Terminal.** Activez Enable command line tool sous Settings → General → Integrations, puis lancez `edict translate \"Hello, world!\" --to zh-Hans`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Ce qui quitte votre appareil",
        content: [
          "**Le texte part vers chaque service laissé activé.** Avec seulement des dictionnaires locaux et un serveur Ollama local, la requête elle-même reste sur le Mac.",
          "Le [code statistique](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) enregistre le service utilisé, les langues source et cible et une tranche de longueur, pas le texte ; les rapports de plantage ont leur propre interrupteur."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Garder les services par défaut pour du texte privé.** Désactivez d’abord les services en ligne.",
          "**Autorisations manquantes.** Si la sélection ou la capture échoue, vérifiez Accessibilité ou Enregistrement de l’écran et relancez.",
          "**Pas d’icône de recherche.** Vérifiez les filtres de langue et de longueur.",
          "**Réglages sans effet.** Quittez, rouvrez et ne lancez qu’une copie.",
          "**Partager des journaux sans les vérifier.** Des captures de diagnostic peuvent les accompagner."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Préférable si"
        ],
        rows: [
          {
            Application: "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            Plateformes: "Navigateurs, mobiles",
            Licence: "Code fermé",
            "Préférable si": "Vous traduisez surtout pages web, PDF et sous-titres"
          },
          {
            Application: "[Linguister](/fr/power-local-llm/linguister-review)",
            Plateformes: "Chrome, Firefox",
            Licence: "Open source",
            "Préférable si": "Vous voulez traduire dans le navigateur"
          },
          {
            Application: "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            Plateformes: "Serveur auto-hébergé",
            Licence: "AGPL-3.0",
            "Préférable si": "Il vous faut une API hors ligne pour d’autres logiciels"
          }
        ],
        note: "D’après les fiches de l’annuaire PromptQuorum de chaque application."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Easydict est-il gratuit ?",
            a: "Oui, c’est un logiciel GPL-3.0. Certains services facultatifs demandent votre clé API ou un compte et peuvent être payants."
          },
          {
            q: "Easydict fonctionne-t-il sous Windows ?",
            a: "Non. Le site ne le propose que pour macOS."
          },
          {
            q: "Built-in AI tourne-t-il sur mon Mac ?",
            a: "Aucun modèle local n’est décrit. La documentation indique un accès fourni par le projet, et le code source liste des modèles GLM."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Easydict convient aux utilisateurs de Mac qui veulent des fenêtres de dictionnaire et de traduction avec un libre choix de services, dont Ollama. Avant tout texte privé, passez une minute dans les réglages : une nouvelle installation utilise des services en ligne et active les statistiques."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site d’Easydict](https://easydict.app), site officiel, consulté le 25 décembre 2026.",
          "[Guide d’utilisation](https://easydict.app/docs/), [page des services](https://easydict.app/docs/services/), [README](https://github.com/tisfeng/Easydict#readme) et [guide de la ligne de commande](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md), lus le 1er janvier 2027.",
          "[Version 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), lue le 1er janvier 2027.",
          "[Réglages par défaut](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) et [code statistique](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Immersive Translate](/fr/power-local-llm/immersive-translate-review) — la lecture bilingue dans le navigateur.",
          "[Avis sur Linguister](/fr/power-local-llm/linguister-review) — une extension de traduction pour navigateur.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — le serveur de modèles local qu’Easydict peut utiliser.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Reseña de Easydict: diccionario y traductor para Mac",
    seoTitle: "Reseña de Easydict: diccionario y traductor para Mac",
    intro: "Easydict es un diccionario y traductor gratuito para macOS con licencia GPL-3.0. Esta reseña se basa en su web y documentación, archivos fuente y la versión 2.31.0, revisados el 25 de diciembre de 2026 y el 1 de enero de 2027.",
    metaDescription: "Reseña de Easydict: diccionario y traductor gratuito para Mac con varios servicios a la vez, OCR de capturas, Ollama y traducción sin conexión de Apple.",
    twitterDescription: "Reseña de Easydict: diccionario y traductor gratuito para Mac con varios servicios a la vez, OCR de capturas, Ollama y traducción sin conexión de Apple.",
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
    leadAnswerBlock: "**Easydict es un diccionario y traductor gratuito y de código abierto para Mac que muestra juntas las respuestas de muchos servicios, incluido un modelo local de Ollama, y lee texto de capturas de pantalla.** **Una instalación nueva activa Youdao, DeepL y Built-in AI, que son servicios en línea; cambia la lista antes de trabajar con texto privado.**",
    quickAnswerTop: {
      es: {
        question: "¿Easydict puede traducir con un modelo local?",
        answer: "Sí. Su servicio de Ollama usa por defecto un servidor en tu Mac o la dirección que indiques. Apple Dictionary, los archivos MDict importados y la traducción sin conexión de Apple en macOS 15 o posterior también funcionan en local.",
        bullets: [
          "Requiere macOS 13 o posterior.",
          "Se instala con DMG o Homebrew.",
          "El reconocimiento de texto usa Apple Vision por defecto.",
          "Los servicios en línea se desactivan uno a uno."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Easydict",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Easydict?",
        anchor: "what-is-easydict"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar y configurar Easydict",
        anchor: "setup"
      },
      {
        label: "Modelos locales con Ollama",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Qué sale de tu dispositivo",
        anchor: "privacy"
      },
      {
        label: "Errores habituales",
        anchor: "common-mistakes"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Easydict es una app de Mac de código abierto que consulta y traduce texto con diccionarios, traductores y modelos de IA a la vez."
          },
          {
            type: "plain-terms",
            text: "Seleccionas o capturas una palabra y una ventana pequeña muestra los resultados de cada servicio activado."
          }
        ],
        items: [
          "Versión: [2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), publicada el 27 de diciembre de 2026. Añade una herramienta de línea de comandos, siete idiomas de interfaz y OCR de capturas con modelos de visión compatibles.",
          "Licencia: GPL-3.0; el proyecto admite patrocinio.",
          "Plataforma: solo macOS."
        ],
        callouts: [
          {
            type: "note",
            text: "Reseña basada en fuentes, sin prueba práctica: lo que se dice sobre su funcionamiento procede de la documentación, los archivos fuente y las notas de versión."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Easydict",
        content: "**Decide qué servicios pueden ver tu texto y apaga los demás.**",
        items: [
          "**Elige primero tus servicios:** la [página de servicios](https://easydict.app/docs/services/) dice que una instalación nueva activa Youdao, DeepL y Built-in AI. Para uso local, activa Ollama o las opciones sin conexión y desactiva los servicios en línea.",
          "Los informes de fallos y la analítica vienen activados, según los [ajustes por defecto](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). El texto de privacidad de la app cita Sentry y Firebase y dice que los datos no se vinculan a tu identidad; cada uno tiene su interruptor.",
          "La [guía de uso](https://easydict.app/docs/) indica los permisos de Accesibilidad y Grabación de pantalla para traducir selecciones y capturas.",
          "Las capturas de diagnóstico se guardan en la carpeta de registros; la [versión 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0) conserva cinco en lugar de diez. Revísalas antes de compartir registros.",
          "Alternativas: [Immersive Translate](/es/power-local-llm/immersive-translate-review), [Linguister](/es/power-local-llm/linguister-review) o [LibreTranslate](/es/power-local-llm/libretranslate-review); la tabla de abajo indica cuándo encaja cada una."
        ],
        note: "Consultado el 25 de diciembre de 2026 y el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-easydict",
        title: "¿Qué es Easydict?",
        content: [
          "**Easydict es una ventana de macOS que consulta a la vez varios diccionarios, traductores y modelos de IA y muestra sus respuestas.** La web indica 52 idiomas con detección automática.",
          "Puedes escribir, seleccionar texto y usar un atajo, o capturar una zona de la pantalla para reconocer el texto; también lo lee en voz alta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Descarga la imagen de disco o instala con Homebrew.**"
        ],
        columns: [
          "Opción",
          "Dónde"
        ],
        rows: [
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
            "Dónde": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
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
        note: "El README indica ahora macOS 14 o posterior y remite a los usuarios de macOS 13 a la 2.31.0; a los de macOS 11 y 12, a la [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**Easydict es una aplicación para Mac; la versión 2.31.0 funciona desde macOS 13.**"
        ],
        items: [
          "**Versiones posteriores:** el README indica macOS 14 o posterior.",
          "**Mac antiguos:** para macOS 11 y 12 se remite a la [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2).",
          "**Traducción sin conexión de Apple:** macOS 15 o posterior.",
          "**IA local:** Ollama lo ejecutas tú, en el Mac o en un servidor; no se publica hardware mínimo."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar y configurar Easydict",
        content: [
          "**Pasos según la [guía de uso](https://easydict.app/docs/).**"
        ],
        numberedItems: [
          "Instala con `brew install --cask easydict` o descarga la aplicación desde GitHub Releases.",
          "En Ajustes del Sistema → Privacidad y seguridad, concede Accesibilidad (texto seleccionado) y Grabación de pantalla (capturas).",
          "Abre Settings → Services, desactiva los servicios que no quieras y activa los que sí.",
          "Decide sobre los interruptores de informes de fallos y analítica.",
          "Selecciona texto y pulsa Option + D, o pulsa Option + S para traducir una zona de la pantalla."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales con Ollama",
        content: [
          "**Easydict tiene un servicio de Ollama que no necesita clave**, según la [página de servicios](https://easydict.app/docs/services/)."
        ],
        items: [
          "**Dónde se ejecuta.** Usa Ollama en tu Mac o introduce la URL de un servidor.",
          "**Corrección de textos.** Crea una entrada Custom OpenAI con el punto de acceso `http://localhost:11434/v1/chat/completions`, el nombre de un modelo instalado y `ollama` como clave de relleno.",
          "**Otras opciones locales.** El diccionario de Apple, tus archivos MDict y la traducción sin conexión de Apple, desactivada hasta que la habilites."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**El proyecto anuncia más de 20 servicios, desde diccionarios del sistema hasta traductores en línea y modelos de IA.**"
        ],
        items: [
          "**Traducción de selecciones y capturas.** Atajos e icono de búsqueda; el OCR silencioso copia el texto al portapapeles.",
          "**Diccionarios.** Apple Dictionary, tus [archivos MDict](https://easydict.app/docs/mdict/) y Youdao.",
          "**Opciones locales.** Ollama y la [traducción sin conexión de Apple](https://easydict.app/docs/apple-translate/) en macOS 15 o posterior, apagada hasta que la actives.",
          "**Servicios en línea.** DeepL, Google, Bing y otros, y proveedores de IA con tus claves, incluidos endpoints compatibles con OpenAI.",
          "**Servicios de terminal.** Herramientas con sesión iniciada como Claude Code, Codex, GitHub Copilot o Antigravity."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Escribir y consultar.** Option + A abre la entrada de texto.",
          "**Mientras lees.** Selecciona texto y pulsa Option + D.",
          "**Copiar texto de una imagen.** Option + Mayús + S reconoce el texto y lo deja en el portapapeles.",
          "**Desde el Terminal.** Activa Enable command line tool en Settings → General → Integrations y ejecuta `edict translate \"Hello, world!\" --to zh-Hans`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Qué sale de tu dispositivo",
        content: [
          "**El texto va a cada servicio que dejes activado.** Solo con diccionarios locales y un servidor Ollama local, la consulta en sí se queda en el Mac.",
          "El [código de analítica](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) registra el servicio usado, los idiomas de origen y destino y un rango de longitud, no el texto; los informes de fallos tienen su propio interruptor."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores habituales",
        items: [
          "**Dejar los servicios predeterminados para texto privado.** Desactiva primero los servicios en línea.",
          "**Permisos sin conceder.** Si fallan la selección o la captura, revisa Accesibilidad o Grabación de pantalla y reinicia.",
          "**No aparece el icono de consulta.** Revisa los filtros de idioma y longitud.",
          "**Los ajustes no se aplican.** Cierra, vuelve a abrir y ejecuta una sola copia.",
          "**Compartir registros sin revisarlos.** Pueden ir junto a capturas de diagnóstico."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Encaja mejor si"
        ],
        rows: [
          {
            App: "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            Plataformas: "Navegadores, móviles",
            Licencia: "Código cerrado",
            "Encaja mejor si": "Traduces sobre todo webs, PDF y subtítulos"
          },
          {
            App: "[Linguister](/es/power-local-llm/linguister-review)",
            Plataformas: "Chrome, Firefox",
            Licencia: "Código abierto",
            "Encaja mejor si": "Quieres traducir dentro del navegador"
          },
          {
            App: "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            Plataformas: "Servidor autoalojado",
            Licencia: "AGPL-3.0",
            "Encaja mejor si": "Necesitas una API sin conexión para otro software"
          }
        ],
        note: "Según las fichas del directorio de PromptQuorum de cada aplicación."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Easydict es gratis?",
            a: "Sí, es software GPL-3.0. Algunos servicios opcionales piden tu clave de API o una cuenta y pueden cobrar."
          },
          {
            q: "¿Easydict funciona en Windows?",
            a: "No. La web solo lo ofrece para macOS."
          },
          {
            q: "¿Built-in AI se ejecuta en mi Mac?",
            a: "No se describe ningún modelo local. La documentación dice que usa un acceso del proyecto, y el código fuente lista modelos GLM."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Easydict encaja con usuarios de Mac que quieren ventanas de diccionario y traducción con libre elección de servicios, Ollama incluido. Antes de usar texto privado, dedica un minuto a los ajustes: una instalación nueva usa servicios en línea y trae la analítica activada."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Easydict](https://easydict.app), web oficial, revisada el 25 de diciembre de 2026.",
          "[Guía de uso](https://easydict.app/docs/), [página de servicios](https://easydict.app/docs/services/), [README](https://github.com/tisfeng/Easydict#readme) y [guía de línea de comandos](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md), consultados el 1 de enero de 2027.",
          "[Versión 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), consultada el 1 de enero de 2027.",
          "[Ajustes por defecto](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) y [código de analítica](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Immersive Translate](/es/power-local-llm/immersive-translate-review) — lectura bilingüe en el navegador.",
          "[Reseña de Linguister](/es/power-local-llm/linguister-review) — una extensión de traducción para el navegador.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el servidor local de modelos que Easydict puede usar.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Análise do Easydict: dicionário e tradutor para Mac",
    seoTitle: "Análise do Easydict: dicionário e tradutor para Mac",
    intro: "O Easydict é um dicionário e tradutor gratuito para macOS com licença GPL-3.0. Esta análise se baseia no site e na documentação, nos arquivos-fonte e na versão 2.31.0, verificados em 25 de dezembro de 2026 e 1º de janeiro de 2027.",
    metaDescription: "Análise do Easydict: dicionário e tradutor gratuito para Mac com vários serviços lado a lado, OCR de capturas, Ollama e tradução offline da Apple.",
    twitterDescription: "Análise do Easydict: dicionário e tradutor gratuito para Mac com vários serviços lado a lado, OCR de capturas, Ollama e tradução offline da Apple.",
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
    leadAnswerBlock: "**O Easydict é um dicionário e tradutor gratuito e de código aberto para Mac que mostra lado a lado as respostas de muitos serviços, inclusive um modelo local do Ollama, e lê texto de capturas de tela.** **Uma instalação nova ativa Youdao, DeepL e Built-in AI, que são serviços online; mude a lista antes de trabalhar com texto privado.**",
    quickAnswerTop: {
      pt: {
        question: "O Easydict traduz com um modelo local?",
        answer: "Sim. O serviço Ollama usa por padrão um servidor no seu Mac ou o endereço que você informar. Apple Dictionary, arquivos MDict importados e a tradução offline da Apple no macOS 15 ou superior também funcionam localmente.",
        bullets: [
          "Exige macOS 13 ou superior.",
          "Instalação por DMG ou Homebrew.",
          "O reconhecimento de texto usa o Apple Vision por padrão.",
          "Os serviços online podem ser desligados um a um."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Easydict",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Easydict?",
        anchor: "what-is-easydict"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar e configurar o Easydict",
        anchor: "setup"
      },
      {
        label: "Modelos locais com Ollama",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "O que sai do seu aparelho",
        anchor: "privacy"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Easydict é um app de Mac de código aberto que consulta e traduz texto com dicionários, tradutores e modelos de IA lado a lado."
          },
          {
            type: "plain-terms",
            text: "Você seleciona ou captura uma palavra, e uma pequena janela mostra o resultado de cada serviço ativado."
          }
        ],
        items: [
          "Versão: [2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), lançada em 27 de dezembro de 2026. Traz ferramenta de linha de comando, mais sete idiomas de interface e OCR de capturas com modelos de visão compatíveis.",
          "Licença: GPL-3.0; o projeto aceita patrocínio.",
          "Plataforma: apenas macOS."
        ],
        callouts: [
          {
            type: "note",
            text: "Análise baseada em fontes, sem teste prático: as afirmações sobre o comportamento vêm da documentação, dos arquivos-fonte e das notas de versão."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Easydict",
        content: "**Decida quais serviços podem ver seu texto e desligue os demais.**",
        items: [
          "**Escolha primeiro os serviços:** a [página de serviços](https://easydict.app/docs/services/) diz que instalações novas ativam Youdao, DeepL e Built-in AI. Para uso local, ative o Ollama ou as opções offline e desligue os serviços online.",
          "Relatórios de falha e análise de uso vêm ligados, segundo os [padrões de configuração](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). O texto de privacidade do app cita Sentry e Firebase e diz que os dados não são ligados à sua identidade; cada um tem um botão.",
          "O [guia de uso](https://easydict.app/docs/) lista as permissões de Acessibilidade e Gravação de Tela para traduzir seleções e capturas.",
          "Capturas de diagnóstico ficam na pasta de registros do app; a [versão 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0) mantém cinco em vez de dez. Confira-as antes de compartilhar registros.",
          "Alternativas: [Immersive Translate](/pt/power-local-llm/immersive-translate-review), [Linguister](/pt/power-local-llm/linguister-review) ou [LibreTranslate](/pt/power-local-llm/libretranslate-review); a tabela abaixo mostra quando cada uma serve."
        ],
        note: "Lido em 25 de dezembro de 2026 e 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-easydict",
        title: "O que é o Easydict?",
        content: [
          "**O Easydict é uma janela do macOS que consulta ao mesmo tempo vários dicionários, tradutores e modelos de IA e lista as respostas.** O site informa 52 idiomas com detecção automática.",
          "Você pode digitar, selecionar texto e usar um atalho, ou capturar uma área da tela para reconhecer o texto; o app também lê em voz alta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Baixe a imagem de disco ou instale com o Homebrew.**"
        ],
        columns: [
          "Opção",
          "Onde"
        ],
        rows: [
          {
            "Opção": "Página de download",
            Onde: "[easydict.app/download](https://easydict.app/download/)"
          },
          {
            "Opção": "Homebrew",
            Onde: "`brew install --cask easydict`"
          },
          {
            "Opção": "Arquivos da versão",
            Onde: "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
          },
          {
            "Opção": "Site",
            Onde: "[easydict.app](https://easydict.app)"
          },
          {
            "Opção": "Documentação e notas de privacidade",
            Onde: "[Guia de uso](https://easydict.app/docs/)"
          },
          {
            "Opção": "Código-fonte",
            Onde: "[github.com/tisfeng/Easydict](https://github.com/tisfeng/Easydict)"
          }
        ],
        note: "O README agora indica macOS 14 ou superior e direciona quem usa macOS 13 para a 2.31.0; macOS 11 e 12, para a [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        content: [
          "**O Easydict é um app para Mac; a versão 2.31.0 roda a partir do macOS 13.**"
        ],
        items: [
          "**Versões seguintes:** o README indica macOS 14 ou superior.",
          "**Macs antigos:** para macOS 11 e 12 a indicação é a [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2).",
          "**Tradução offline da Apple:** macOS 15 ou superior.",
          "**IA local:** você mesmo roda o Ollama, no Mac ou em um servidor; não há hardware mínimo publicado."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar e configurar o Easydict",
        content: [
          "**Passos do [guia de uso](https://easydict.app/docs/).**"
        ],
        numberedItems: [
          "Instale com `brew install --cask easydict` ou baixe o app no GitHub Releases.",
          "Em Ajustes do Sistema → Privacidade e Segurança, libere Acessibilidade (texto selecionado) e Gravação de Tela (capturas).",
          "Abra Settings → Services, desligue os serviços que não quiser e ligue os que quiser.",
          "Decida sobre as opções de relatórios de falha e análise de uso.",
          "Selecione um texto e pressione Option + D, ou Option + S para traduzir parte da tela."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais com Ollama",
        content: [
          "**O Easydict tem um serviço Ollama que não exige chave**, segundo a [página de serviços](https://easydict.app/docs/services/)."
        ],
        items: [
          "**Onde roda.** Use o Ollama no seu Mac ou informe a URL de um servidor.",
          "**Revisão de texto.** Crie uma entrada Custom OpenAI com o endpoint `http://localhost:11434/v1/chat/completions`, o nome de um modelo instalado e `ollama` como chave fictícia.",
          "**Outras opções locais.** Dicionário da Apple, seus arquivos MDict e a tradução offline da Apple, desligada até você ativar."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**O projeto lista mais de 20 serviços, de dicionários do sistema a tradutores online e modelos de IA.**"
        ],
        items: [
          "**Tradução de seleções e capturas.** Atalhos e ícone de consulta; o OCR silencioso copia o texto para a área de transferência.",
          "**Dicionários.** Apple Dictionary, seus [arquivos MDict](https://easydict.app/docs/mdict/) e Youdao.",
          "**Opções locais.** Ollama e a [tradução offline da Apple](https://easydict.app/docs/apple-translate/) no macOS 15 ou superior, desligada até você ativar.",
          "**Serviços online.** DeepL, Google, Bing e outros, além de provedores de IA com suas chaves, inclusive endpoints compatíveis com OpenAI.",
          "**Serviços de linha de comando.** Ferramentas já conectadas como Claude Code, Codex, GitHub Copilot ou Antigravity."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Digitar e consultar.** Option + A abre a entrada de texto.",
          "**Durante a leitura.** Selecione o texto e pressione Option + D.",
          "**Copiar texto de uma imagem.** Option + Shift + S reconhece o texto e o coloca na área de transferência.",
          "**No Terminal.** Ative Enable command line tool em Settings → General → Integrations e rode `edict translate \"Hello, world!\" --to zh-Hans`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "O que sai do seu aparelho",
        content: [
          "**O texto vai para cada serviço que você deixar ativado.** Só com dicionários locais e um servidor Ollama local, a consulta em si fica no Mac.",
          "O [código de análise de uso](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) registra o serviço usado, os idiomas de origem e destino e uma faixa de tamanho, não o texto; os relatórios de falha têm botão próprio."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Manter os serviços padrão para texto privado.** Desligue antes os serviços online.",
          "**Permissões faltando.** Se a seleção ou a captura falhar, confira Acessibilidade ou Gravação de Tela e reinicie.",
          "**Ícone de consulta não aparece.** Confira os filtros de idioma e de tamanho.",
          "**Ajustes sem efeito.** Feche, abra de novo e rode só uma cópia.",
          "**Compartilhar registros sem conferir.** Pode haver capturas de diagnóstico junto."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Serve melhor se"
        ],
        rows: [
          {
            App: "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            Plataformas: "Navegadores, celulares",
            "Licença": "Código fechado",
            "Serve melhor se": "Você traduz principalmente sites, PDFs e legendas"
          },
          {
            App: "[Linguister](/pt/power-local-llm/linguister-review)",
            Plataformas: "Chrome, Firefox",
            "Licença": "Código aberto",
            "Serve melhor se": "Você quer traduzir dentro do navegador"
          },
          {
            App: "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            Plataformas: "Servidor auto-hospedado",
            "Licença": "AGPL-3.0",
            "Serve melhor se": "Você precisa de uma API offline para outros programas"
          }
        ],
        note: "Com base nas fichas de cada app no diretório do PromptQuorum."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Easydict é gratuito?",
            a: "Sim, é software GPL-3.0. Alguns serviços opcionais exigem sua chave de API ou conta e podem cobrar."
          },
          {
            q: "O Easydict roda no Windows?",
            a: "Não. O site o oferece só para macOS."
          },
          {
            q: "O Built-in AI roda no meu Mac?",
            a: "Não há modelo local descrito. A documentação diz que usa um acesso fornecido pelo projeto, e o código-fonte lista modelos GLM."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Easydict atende quem usa Mac e quer janelas de dicionário e tradução com livre escolha de serviços, incluindo o Ollama. Antes de textos privados, reserve um minuto para os ajustes: a instalação nova usa serviços online e vem com a análise de uso ligada."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Easydict](https://easydict.app), site oficial, verificado em 25 de dezembro de 2026.",
          "[Guia de uso](https://easydict.app/docs/), [página de serviços](https://easydict.app/docs/services/), [README](https://github.com/tisfeng/Easydict#readme) e [guia da linha de comando](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md), lidos em 1º de janeiro de 2027.",
          "[Versão 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), lida em 1º de janeiro de 2027.",
          "[Padrões de configuração](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) e [código de análise](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review) — leitura bilíngue no navegador.",
          "[Análise do Linguister](/pt/power-local-llm/linguister-review) — uma extensão de tradução para o navegador.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o servidor local de modelos que o Easydict pode usar.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Easydictレビュー：Macの辞書・翻訳アプリ",
    seoTitle: "Easydictレビュー：Macの辞書・翻訳アプリ",
    intro: "EasydictはmacOS向けの無料の辞書・翻訳アプリで、ライセンスはGPL-3.0です。このレビューは、2026年12月25日と2027年1月1日に確認した公式サイトとドキュメント、ソース、バージョン2.31.0に基づきます。",
    metaDescription: "Easydictレビュー。Mac向けの無料の辞書・翻訳アプリで、多数のサービスを並べて表示し、画面OCR、Ollama、Appleのオフライン翻訳に対応。導入手順と設定の要点を解説。",
    twitterDescription: "Easydictレビュー。Mac向けの無料の辞書・翻訳アプリで、多数のサービスを並べて表示し、画面OCR、Ollama、Appleのオフライン翻訳に対応。導入手順と設定の要点を解説。",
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
    leadAnswerBlock: "**Easydictは、ローカルのOllamaモデルを含む多数のサービスの結果を並べて表示し、画面の切り抜きから文字も読み取る、Mac向けの無料オープンソース辞書・翻訳アプリです。** **新規導入ではオンラインのYoudao、DeepL、Built-in AIが有効なので、非公開の文章を扱う前に一覧を変えてください。**",
    quickAnswerTop: {
      ja: {
        question: "Easydictはローカルモデルで翻訳できますか？",
        answer: "できます。Ollamaサービスは初期設定でMac上のサーバーを使い、別のアドレスも指定できます。Apple辞書、取り込んだMDictファイル、macOS 15以降のAppleオフライン翻訳もローカルで動きます。",
        bullets: [
          "macOS 13以降が必要です。",
          "DMGかHomebrewで導入します。",
          "画面の文字認識は初期設定でApple Visionを使います。",
          "オンラインサービスは個別に無効化できます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡易回答",
        anchor: "quick-answer"
      },
      {
        label: "Easydictを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Easydictとは",
        anchor: "what-is-easydict"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作環境",
        anchor: "requirements"
      },
      {
        label: "Easydictの導入と設定",
        anchor: "setup"
      },
      {
        label: "Ollamaでローカルモデルを使う",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "機器の外に出るもの",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "競合と代替",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "情報源",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Easydictは、辞書、翻訳サービス、AIモデルを並べて文章を調べて訳せるオープンソースのMacアプリです。"
          },
          {
            type: "plain-terms",
            text: "単語を選ぶか画面を切り抜くと、有効にした各サービスの結果が小さな窓に表示されます。"
          }
        ],
        items: [
          "バージョン：[2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)（2026年12月27日公開）。コマンドラインツール、7つの表示言語、対応するビジョンモデルによる画面OCRが加わりました。",
          "ライセンス：GPL-3.0。プロジェクトは支援を受け付けています。",
          "対応環境：macOSのみ。"
        ],
        callouts: [
          {
            type: "note",
            text: "資料に基づくレビューで、実機検証はしていません。動作の記述はドキュメント、ソース、リリースノートによります。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Easydictを導入する前に",
        content: "**文章を見せてよいサービスを決め、それ以外は無効にしましょう。**",
        items: [
          "**まずサービスを選ぶ：**[サービス一覧ページ](https://easydict.app/docs/services/)によると、新規導入ではYoudao、DeepL、Built-in AIが有効です。ローカルで使うならOllamaやオフライン機能を有効にし、オンラインのサービスは無効にします。",
          "[初期値の定義](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)では、クラッシュ記録と利用状況の収集が有効です。アプリのプライバシー説明はSentryとFirebaseを挙げ、身元とは結び付けないとしています。それぞれ切り替えがあります。",
          "[利用ガイド](https://easydict.app/docs/)は、選択翻訳と画面翻訳にアクセシビリティと画面収録の許可を挙げています。",
          "診断用スクリーンショットはアプリのログフォルダに保存されます。[2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)からは10枚ではなく直近5枚です。ログを共有する前に確認してください。",
          "代替：[Immersive Translate](/ja/power-local-llm/immersive-translate-review)、[Linguister](/ja/power-local-llm/linguister-review)、[LibreTranslate](/ja/power-local-llm/libretranslate-review)。下の表でそれぞれが合う場面を示します。"
        ],
        note: "2026年12月25日と2027年1月1日に確認。"
      },
      overview: {
        id: "what-is-easydict",
        title: "Easydictとは",
        content: [
          "**Easydictは、複数の辞書、翻訳サービス、AIモデルに同時に問い合わせ、回答を並べるmacOSのウィンドウです。** 公式サイトは自動言語判定付きの52言語を挙げています。",
          "入力、文章を選んでのショートカット、画面の一部の文字認識に対応し、読み上げもできます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**ディスクイメージをダウンロードするか、Homebrewで導入します。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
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
            "入手先": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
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
        note: "READMEは現在macOS 14以降と記し、macOS 13には2.31.0、macOS 11と12には[2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)を案内しています。"
      },
      requirements: {
        id: "requirements",
        title: "動作環境",
        content: [
          "**EasydictはMac向けアプリで、2.31.0はmacOS 13以降で動作します。**"
        ],
        items: [
          "**今後の版：**READMEはmacOS 14以降と記しています。",
          "**古いMac：**macOS 11と12には[2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)が案内されています。",
          "**Appleのオフライン翻訳：**macOS 15以降が必要です。",
          "**ローカルAI：**OllamaはMacかサーバーで自分で動かします。最小ハードウェアは公開されていません。"
        ]
      },
      setup: {
        id: "setup",
        title: "Easydictの導入と設定",
        content: [
          "**[使い方ガイド](https://easydict.app/docs/)に沿った手順です。**"
        ],
        numberedItems: [
          "`brew install --cask easydict`でインストールするか、GitHub Releasesからダウンロードします。",
          "システム設定の「プライバシーとセキュリティ」で、アクセシビリティ（選択テキスト）と画面収録（スクリーンショット）を許可します。",
          "Settings → Servicesで、不要なサービスを無効にし、使うものを有効にします。",
          "クラッシュ記録と利用状況収集の切り替えを決めます。",
          "テキストを選んでOption + D、画面の一部を訳すならOption + Sを押します。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "Ollamaでローカルモデルを使う",
        content: [
          "**[サービス一覧](https://easydict.app/docs/services/)によると、EasydictのOllamaサービスはキーが不要です。**"
        ],
        items: [
          "**実行場所。** 手元のMacのOllamaを使うか、サーバーのURLを入力します。",
          "**校正。** Custom OpenAIの項目を作り、エンドポイント`http://localhost:11434/v1/chat/completions`、導入済みモデル名、仮のキーとして`ollama`を設定します。",
          "**その他のローカル機能。** Apple辞書、自分のMDictファイル、Appleのオフライン翻訳（有効にするまでオフ）。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**プロジェクトは、システム辞書からオンライン翻訳、AIモデルまで20を超えるサービスを挙げています。**"
        ],
        items: [
          "**選択と画面の翻訳。** ショートカットと検索アイコンに対応し、無音の画面OCRは文字をクリップボードに写します。",
          "**辞書。** Apple辞書、手持ちの[MDictファイル](https://easydict.app/docs/mdict/)、Youdao。",
          "**ローカル機能。** Ollamaと、macOS 15以降の[Appleオフライン翻訳](https://easydict.app/docs/apple-translate/)です。後者は有効にするまで使われません。",
          "**オンラインサービス。** DeepL、Google、Bingなどのほか、自分のキーを使うAI提供元やOpenAI互換の接続先に対応します。",
          "**コマンドライン連携。** ログイン済みのClaude Code、Codex、GitHub Copilot、Antigravityを利用できます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**入力して調べる。** Option + Aで入力欄を開きます。",
          "**読みながら。** テキストを選んでOption + Dを押します。",
          "**画像の文字をコピー。** Option + Shift + Sで認識し、クリップボードに入れます。",
          "**ターミナルから。** Settings → General → IntegrationsでEnable command line toolを有効にして`edict translate \"Hello, world!\" --to zh-Hans`を実行します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "機器の外に出るもの",
        content: [
          "**文章は、有効にしているすべてのサービスに送られます。** ローカル辞書とローカルのOllamaだけなら、問い合わせ自体はMac内にとどまります。",
          "[利用状況収集のコード](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)は、使ったサービス、翻訳元と翻訳先の言語、文字数の範囲を記録し、本文は含みません。クラッシュ記録は別の切り替えです。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**非公開の文章を初期設定のまま扱う。** 先にオンラインサービスを無効にします。",
          "**権限の不足。** 選択やスクリーンショットが動かない場合は、アクセシビリティや画面収録を確認して再起動します。",
          "**検索アイコンが出ない。** 言語と文字数のフィルターを確認します。",
          "**設定が反映されない。** 一度終了して開き直し、起動は1つだけにします。",
          "**ログを確認せず共有する。** 診断用スクリーンショットが一緒にある場合があります。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス",
          "向いている場面"
        ],
        rows: [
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
        note: "各アプリのPromptQuorumディレクトリ掲載情報に基づきます。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Easydictは無料ですか？",
            a: "はい。GPL-3.0のソフトです。任意のサービスには自分のAPIキーやアカウントが必要で、料金がかかる場合があります。"
          },
          {
            q: "Windowsで使えますか？",
            a: "使えません。公式サイトはmacOS版のみを提供しています。"
          },
          {
            q: "Built-in AIはMac内で動きますか？",
            a: "ローカルモデルの説明はありません。ドキュメントはプロジェクトが提供する接続を使うとしており、ソースにはGLMのモデルが並んでいます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Easydictは、Ollamaを含めてサービスを自由に選べる辞書・翻訳ポップアップを求めるMacユーザーに向きます。非公開の文章を扱う前に設定を確認してください。新規導入ではオンラインサービスを使い、利用状況の収集も有効です。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Easydict公式サイト](https://easydict.app)（2026年12月25日確認）。",
          "[使い方ガイド](https://easydict.app/docs/)、[サービス一覧](https://easydict.app/docs/services/)、[README](https://github.com/tisfeng/Easydict#readme)、[コマンドラインガイド](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md)（2027年1月1日確認）。",
          "[バージョン2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)（2027年1月1日確認）。",
          "[初期値の定義](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)と[利用状況収集のコード](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review) — ブラウザでの対訳表示。",
          "[Linguisterレビュー](/ja/power-local-llm/linguister-review) — ブラウザの翻訳拡張機能。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Easydictが使えるローカルのモデルサーバー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Easydict 评测：Mac 词典翻译与 Ollama",
    seoTitle: "Easydict 评测：Mac 词典翻译与 Ollama",
    intro: "Easydict 是 macOS 上的免费词典翻译应用，采用 GPL-3.0 许可证。本评测依据 2026 年 12 月 25 日和 2027 年 1 月 1 日查阅的官网与文档、源文件和 2.31.0 版本。",
    metaDescription: "Easydict 评测：免费开源的 Mac 词典翻译应用，可并排显示多项服务结果，支持截图识字、本地 Ollama 模型和苹果离线翻译。本文整理安装步骤与设置要点。",
    twitterDescription: "Easydict 评测：免费开源的 Mac 词典翻译应用，可并排显示多项服务结果，支持截图识字、本地 Ollama 模型和苹果离线翻译。本文整理安装步骤与设置要点。",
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
    leadAnswerBlock: "**Easydict 是免费开源的 Mac 词典翻译应用，可并排显示多项服务的结果（包括本地 Ollama 模型），还能识别截图中的文字。** **新安装默认启用有道、DeepL 和 Built-in AI 三项在线服务，处理私密文字前请先调整服务列表。**",
    quickAnswerTop: {
      zh: {
        question: "Easydict 能用本地模型翻译吗？",
        answer: "可以。其 Ollama 服务默认连接本机服务器，也可填写其他地址。苹果系统词典、导入的 MDict 文件，以及 macOS 15 及以上的苹果离线翻译同样在本地运行。",
        bullets: [
          "需要 macOS 13 或更高版本。",
          "通过 DMG 或 Homebrew 安装。",
          "截图文字识别默认使用 Apple Vision。",
          "在线服务可逐项关闭。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Easydict 之前",
        anchor: "before-you-install"
      },
      {
        label: "Easydict 是什么？",
        anchor: "what-is-easydict"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "安装与设置 Easydict",
        anchor: "setup"
      },
      {
        label: "用 Ollama 运行本地模型",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "哪些内容会离开设备",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Easydict 是开源的 Mac 应用，可同时用词典、翻译服务和 AI 模型查询并翻译文字。"
          },
          {
            type: "plain-terms",
            text: "划选或截取一个词，小窗口里就会列出每项已启用服务的结果。"
          }
        ],
        items: [
          "版本：[2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)，2026 年 12 月 27 日发布。新增命令行工具、七种界面语言，以及借助受支持的视觉模型进行截图识字。",
          "许可证：GPL-3.0，项目接受赞助。",
          "平台：仅限 macOS。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测基于公开资料，未经实际操作测试：关于其行为的描述来自文档、源文件和版本说明。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Easydict 之前",
        content: "**先决定哪些服务可以看到你的文字，再关掉其余的。**",
        items: [
          "**先选好服务：**[服务页面](https://easydict.app/docs/services/)写明，新安装默认启用有道、DeepL 和 Built-in AI。若要本地使用，请启用 Ollama 或离线功能，并关闭在线服务。",
          "按[默认设置定义](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)，崩溃日志和使用统计默认开启。应用内隐私说明提到 Sentry 和 Firebase，称数据不与身份关联；两者各有开关。",
          "[使用指南](https://easydict.app/zh/docs/)列出划词与截图翻译所需的辅助功能和屏幕录制权限。",
          "诊断截图保存在应用日志文件夹中；[2.31.0 版](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)起只保留最近 5 张（此前为 10 张）。分享日志前请先检查。",
          "替代方案：[Immersive Translate](/zh/power-local-llm/immersive-translate-review)、[Linguister](/zh/power-local-llm/linguister-review) 或 [LibreTranslate](/zh/power-local-llm/libretranslate-review)，下表说明各自适合的场景。"
        ],
        note: "读取于 2026 年 12 月 25 日和 2027 年 1 月 1 日。"
      },
      overview: {
        id: "what-is-easydict",
        title: "Easydict 是什么？",
        content: [
          "**Easydict 是一个 macOS 查询窗口，同时向多个词典、翻译服务和 AI 模型查询并列出结果。** 官网称支持 52 种语言并自动识别。",
          "可以直接输入、划词后按快捷键，或截取屏幕区域识别文字，还支持朗读。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**下载磁盘映像，或用 Homebrew 安装。**"
        ],
        columns: [
          "方式",
          "地址"
        ],
        rows: [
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
            "地址": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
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
        note: "README 现标注需 macOS 14 或更高版本，macOS 13 用户请用 2.31.0，macOS 11 和 12 用户请用 [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)。"
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        content: [
          "**Easydict 是 Mac 应用；2.31.0 版可在 macOS 13 及更高版本运行。**"
        ],
        items: [
          "**后续版本：**README 标注需 macOS 14 或更高版本。",
          "**旧款 Mac：**macOS 11 和 12 用户请使用 [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)。",
          "**苹果离线翻译：**需要 macOS 15 或更高版本。",
          "**本地 AI：**Ollama 需自行在 Mac 或服务器上运行；未公布最低硬件要求。"
        ]
      },
      setup: {
        id: "setup",
        title: "安装与设置 Easydict",
        content: [
          "**以下步骤依据[使用指南](https://easydict.app/docs/)。**"
        ],
        numberedItems: [
          "用 `brew install --cask easydict` 安装，或从 GitHub Releases 下载应用。",
          "在“系统设置 → 隐私与安全性”中授予辅助功能（划选文字）和屏幕录制（截图）权限。",
          "打开 Settings → Services，关闭不需要的服务，启用需要的服务。",
          "决定是否开启崩溃日志和使用统计。",
          "选中文字按 Option + D，或按 Option + S 翻译屏幕区域。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "用 Ollama 运行本地模型",
        content: [
          "**据[服务页面](https://easydict.app/docs/services/)，Easydict 的 Ollama 服务无需密钥。**"
        ],
        items: [
          "**运行位置。** 使用本机 Ollama，或填写服务器地址。",
          "**润色校对。** 新建一个 Custom OpenAI 条目，接口填 `http://localhost:11434/v1/chat/completions`，填写已安装的模型名，密钥用占位值 `ollama`。",
          "**其他本地功能。** 苹果词典、自己的 MDict 词典文件和苹果离线翻译（需手动开启）。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**项目列出 20 多项服务，从系统词典到在线翻译和 AI 模型。**"
        ],
        items: [
          "**划词与截图翻译。** 支持快捷键和查询图标，静默截图 OCR 会把文字复制到剪贴板。",
          "**词典。** 苹果系统词典、自备的 [MDict 文件](https://easydict.app/zh/docs/mdict/)和有道。",
          "**本地选项。** Ollama，以及 macOS 15 及以上的[苹果离线翻译](https://easydict.app/zh/docs/apple-translate/)，后者需手动开启。",
          "**在线服务。** DeepL、谷歌、必应等，以及用自己密钥接入的 AI 服务和 OpenAI 兼容接口。",
          "**命令行服务。** 可调用已登录的 Claude Code、Codex、GitHub Copilot 或 Antigravity。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**输入查词。** Option + A 打开输入窗口。",
          "**阅读时取词。** 选中文字后按 Option + D。",
          "**从图片复制文字。** Option + Shift + S 识别文字并放入剪贴板。",
          "**在终端使用。** 在 Settings → General → Integrations 中开启 Enable command line tool，然后运行 `edict translate \"Hello, world!\" --to zh-Hans`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "哪些内容会离开设备",
        content: [
          "**文字会发给所有保持启用的服务。** 只用本地词典和本机 Ollama 时，查询本身留在 Mac 上。",
          "[统计代码](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)记录所用服务、源语言与目标语言以及文本长度区间，不记录正文；崩溃报告另有开关。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**处理私密文字时沿用默认服务。** 请先关闭在线服务。",
          "**缺少权限。** 划词或截图无效时，检查辅助功能或屏幕录制权限并重启应用。",
          "**不出现查询图标。** 检查语言和长度过滤设置。",
          "**设置不生效。** 退出后重新打开，且只运行一个副本。",
          "**未检查就分享日志。** 旁边可能存有诊断截图。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "更适合的情况"
        ],
        rows: [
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
        note: "依据 PromptQuorum 目录中各应用的条目。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Easydict 免费吗？",
            a: "免费，采用 GPL-3.0。部分可选服务需要自己的 API 密钥或账号，并可能收费。"
          },
          {
            q: "Easydict 有 Windows 版吗？",
            a: "没有。官网只提供 macOS 版本。"
          },
          {
            q: "Built-in AI 在我的 Mac 上运行吗？",
            a: "文档没有描述本地模型，称其使用项目提供的接入，源代码列出的是 GLM 模型。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "想要词典与翻译弹窗、并能自由选择服务（包括 Ollama）的 Mac 用户适合使用 Easydict。处理私密文字前请花一分钟调整设置：新安装会使用在线服务，使用统计也处于开启状态。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Easydict 官网](https://easydict.app)（2026 年 12 月 25 日查阅）。",
          "[使用指南](https://easydict.app/docs/)、[服务页面](https://easydict.app/docs/services/)、[README](https://github.com/tisfeng/Easydict#readme) 和[命令行指南](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md)（2027 年 1 月 1 日读取）。",
          "[2.31.0 版本](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)（2027 年 1 月 1 日读取）。",
          "[默认设置定义](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)和[统计代码](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Immersive Translate 评测](/zh/power-local-llm/immersive-translate-review) — 浏览器里的双语阅读。",
          "[Linguister 评测](/zh/power-local-llm/linguister-review) — 浏览器翻译扩展。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Easydict 可使用的本地模型服务。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整清单。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Easydict: قاموس ومترجم لنظام Mac مع Ollama",
    seoTitle: "مراجعة Easydict: قاموس ومترجم لنظام Mac مع Ollama",
    intro: "Easydict قاموس ومترجم مجاني لنظام macOS برخصة GPL-3.0. تستند هذه المراجعة إلى موقعه ووثائقه وملفاته المصدرية والإصدار 2.31.0، كما فُحصت في 25 ديسمبر 2026 و1 يناير 2027.",
    metaDescription: "مراجعة Easydict: قاموس ومترجم مجاني لنظام Mac يعرض نتائج خدمات عديدة معاً، مع التعرف على نص اللقطات ودعم Ollama وترجمة Apple دون اتصال.",
    twitterDescription: "مراجعة Easydict: قاموس ومترجم مجاني لنظام Mac يعرض نتائج خدمات عديدة معاً، مع التعرف على نص اللقطات ودعم Ollama وترجمة Apple دون اتصال.",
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
    leadAnswerBlock: "**‏Easydict قاموس ومترجم مجاني مفتوح المصدر لنظام Mac، يعرض إجابات خدمات عديدة جنباً إلى جنب، بينها نموذج Ollama محلي، ويقرأ النص من لقطات الشاشة.** **يفعّل التثبيت الجديد Youdao وDeepL وBuilt-in AI، وهي خدمات عبر الإنترنت، فعدّل القائمة قبل التعامل مع نص خاص.**",
    quickAnswerTop: {
      ar: {
        question: "هل يترجم Easydict بنموذج محلي؟",
        answer: "نعم. تستخدم خدمة Ollama فيه خادمًا على جهاز Mac افتراضيًا أو عنوانًا تدخله. كما يعمل محليًا قاموس Apple وملفات MDict المستوردة وترجمة Apple دون اتصال على macOS 15 أو أحدث.",
        bullets: [
          "يتطلب macOS 13 أو أحدث.",
          "يُثبَّت عبر DMG أو Homebrew.",
          "يستخدم التعرف على النص في اللقطات Apple Vision افتراضيًا.",
          "يمكن تعطيل خدمات الإنترنت واحدة واحدة."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Easydict",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Easydict؟",
        anchor: "what-is-easydict"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "إعداد Easydict",
        anchor: "setup"
      },
      {
        label: "النماذج المحلية عبر Ollama",
        anchor: "local-models"
      },
      {
        label: "أبرز الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "ما الذي يغادر جهازك",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Easydict تطبيق Mac مفتوح المصدر يبحث في النص ويترجمه بالقواميس وخدمات الترجمة ونماذج الذكاء الاصطناعي جنبًا إلى جنب."
          },
          {
            type: "plain-terms",
            text: "تحدد كلمة أو تلتقطها من الشاشة، فتعرض نافذة صغيرة نتائج كل خدمة فعّلتها."
          }
        ],
        items: [
          "الإصدار: [2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)، صدر في 27 ديسمبر 2026. يضيف أداة سطر أوامر وسبع لغات للواجهة والتعرف على نص اللقطات عبر نماذج رؤية مدعومة.",
          "الترخيص: GPL-3.0، ويقبل المشروع الرعاية.",
          "المنصة: macOS فقط."
        ],
        callouts: [
          {
            type: "note",
            text: "مراجعة مبنية على المصادر دون تجربة عملية: ما يرد عن سلوكه مأخوذ من الوثائق والملفات المصدرية وملاحظات الإصدار."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Easydict",
        content: "**حدّد الخدمات المسموح لها برؤية نصك، ثم عطّل الباقي.**",
        items: [
          "**اختر خدماتك أولاً:** تذكر [صفحة الخدمات](https://easydict.app/docs/services/) أن التثبيت الجديد يفعّل Youdao وDeepL وBuilt-in AI. للاستخدام المحلي فعّل Ollama أو الخيارات دون اتصال وعطّل خدمات الإنترنت.",
          "سجلات الأعطال والتحليلات مفعّلة وفق [القيم الافتراضية](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift). يذكر نص الخصوصية في التطبيق Sentry وFirebase ويقول إن البيانات لا تُربط بهويتك، ولكل منهما مفتاح.",
          "يذكر [دليل الاستخدام](https://easydict.app/docs/) إذني إمكانية الوصول وتسجيل الشاشة لترجمة التحديد واللقطات.",
          "تُحفظ لقطات التشخيص في مجلد سجلات التطبيق؛ ويحتفظ [الإصدار 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0) بآخر خمس بدلاً من عشر. راجعها قبل مشاركة السجلات.",
          "البدائل: [Immersive Translate](/ar/power-local-llm/immersive-translate-review) أو [Linguister](/ar/power-local-llm/linguister-review) أو [LibreTranslate](/ar/power-local-llm/libretranslate-review)، ويبيّن الجدول أدناه متى يناسب كل منها."
        ],
        note: "قُرئ في 25 ديسمبر 2026 و1 يناير 2027."
      },
      overview: {
        id: "what-is-easydict",
        title: "ما هو Easydict؟",
        content: [
          "**Easydict نافذة على macOS تستعلم في وقت واحد من عدة قواميس ومترجمين ونماذج ذكاء اصطناعي وتعرض إجاباتها.** يذكر الموقع 52 لغة مع كشف تلقائي للغة.",
          "يمكنك الكتابة، أو تحديد نص واستخدام اختصار، أو التقاط جزء من الشاشة للتعرف على النص، كما يقرأ النص بصوت."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**نزّل صورة القرص أو ثبّته عبر Homebrew.**"
        ],
        columns: [
          "الخيار",
          "المكان"
        ],
        rows: [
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
            "المكان": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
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
        note: "يذكر ملف README الآن macOS 14 أو أحدث، ويوجّه مستخدمي macOS 13 إلى 2.31.0، ومستخدمي macOS 11 و12 إلى [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)."
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        content: [
          "**‏Easydict تطبيق لنظام Mac؛ ويعمل الإصدار 2.31.0 على macOS 13 أو أحدث.**"
        ],
        items: [
          "**الإصدارات اللاحقة:** يذكر README أنها تتطلب macOS 14 أو أحدث.",
          "**أجهزة Mac الأقدم:** يُوجَّه مستخدمو macOS 11 و12 إلى [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2).",
          "**ترجمة Apple دون اتصال:** تتطلب macOS 15 أو أحدث.",
          "**الذكاء المحلي:** تشغّل Ollama بنفسك على Mac أو على خادم، ولا يوجد حد أدنى منشور للعتاد."
        ]
      },
      setup: {
        id: "setup",
        title: "إعداد Easydict",
        content: [
          "**الخطوات بحسب [دليل الاستخدام](https://easydict.app/docs/).**"
        ],
        numberedItems: [
          "ثبّته بالأمر `brew install --cask easydict` أو نزّل التطبيق من GitHub Releases.",
          "في إعدادات النظام ← الخصوصية والأمن، امنح إذن تسهيلات الاستخدام (النص المحدد) وتسجيل الشاشة (اللقطات).",
          "افتح Settings → Services وعطّل الخدمات غير المطلوبة وفعّل المطلوبة.",
          "قرّر بشأن مفتاحي سجلات الأعطال والتحليلات.",
          "حدّد نصاً واضغط Option + D، أو Option + S لترجمة جزء من الشاشة."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية عبر Ollama",
        content: [
          "**في Easydict خدمة Ollama لا تحتاج إلى مفتاح**، بحسب [صفحة الخدمات](https://easydict.app/docs/services/)."
        ],
        items: [
          "**مكان التشغيل.** استخدم Ollama على جهازك أو أدخل عنوان خادم.",
          "**التدقيق اللغوي.** أنشئ عنصر Custom OpenAI بالعنوان `http://localhost:11434/v1/chat/completions` واسم نموذج مثبّت و`ollama` مفتاحاً شكلياً.",
          "**خيارات محلية أخرى.** قاموس Apple وملفات MDict الخاصة بك وترجمة Apple دون اتصال، وهي معطلة حتى تفعّلها."
        ]
      },
      features: {
        id: "key-features",
        title: "أبرز الميزات",
        content: [
          "**يذكر المشروع أكثر من 20 خدمة، من قواميس النظام إلى مترجمي الإنترنت ونماذج الذكاء الاصطناعي.**"
        ],
        items: [
          "**ترجمة التحديد واللقطات.** اختصارات وأيقونة بحث، ويَنسخ التعرف الصامت على اللقطة النص إلى الحافظة.",
          "**القواميس.** قاموس Apple و[ملفات MDict](https://easydict.app/docs/mdict/) الخاصة بك وYoudao.",
          "**الخيارات المحلية.** Ollama و[ترجمة Apple دون اتصال](https://easydict.app/docs/apple-translate/) على macOS 15 أو أحدث، وتبقى معطلة حتى تفعّلها.",
          "**خدمات الإنترنت.** DeepL وGoogle وBing وغيرها، ومزوّدو ذكاء اصطناعي بمفاتيحك، ومنها نقاط متوافقة مع OpenAI.",
          "**خدمات سطر الأوامر.** أدوات مسجَّل الدخول إليها مثل Claude Code وCodex وGitHub Copilot وAntigravity."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**اكتب وابحث.** يفتح Option + A نافذة الإدخال.",
          "**أثناء القراءة.** حدّد النص واضغط Option + D.",
          "**نسخ نص من صورة.** يتعرف Option + Shift + S على النص ويضعه في الحافظة.",
          "**من الطرفية.** فعّل Enable command line tool ضمن Settings → General → Integrations ثم شغّل `edict translate \"Hello, world!\" --to zh-Hans`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "ما الذي يغادر جهازك",
        content: [
          "**يذهب النص إلى كل خدمة تتركها مفعّلة.** مع القواميس المحلية وخادم Ollama محلي فقط يبقى الاستعلام نفسه على جهاز Mac.",
          "تسجّل [شيفرة التحليلات](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift) الخدمة المستخدمة ولغتي المصدر والهدف ونطاق طول النص لا النص نفسه، ولتقارير الأعطال مفتاح منفصل."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام الخدمات الافتراضية مع نص خاص.** عطّل خدمات الإنترنت أولاً.",
          "**أذونات ناقصة.** إذا فشل التحديد أو اللقطة فتحقق من تسهيلات الاستخدام أو تسجيل الشاشة وأعد التشغيل.",
          "**عدم ظهور أيقونة البحث.** راجع مرشحات اللغة والطول.",
          "**الإعدادات لا تسري.** أغلق التطبيق وافتحه وشغّل نسخة واحدة فقط.",
          "**مشاركة السجلات دون مراجعة.** قد تكون معها لقطات تشخيص."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "أنسب عندما"
        ],
        rows: [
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
        note: "استناداً إلى بطاقات كل تطبيق في دليل PromptQuorum."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Easydict مجاني؟",
            a: "نعم، فهو برنامج برخصة GPL-3.0. بعض الخدمات الاختيارية تحتاج إلى مفتاح API أو حساب خاص بك وقد تكون مدفوعة."
          },
          {
            q: "هل يعمل Easydict على Windows؟",
            a: "لا. يقدّمه الموقع لنظام macOS فقط."
          },
          {
            q: "هل تعمل Built-in AI على جهازي؟",
            a: "لا يوصف نموذج محلي لها. تقول الوثائق إنها تستخدم وصولًا يوفره المشروع، وتسرد الشيفرة المصدرية نماذج GLM."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Easydict مستخدمي Mac الذين يريدون نوافذ قاموس وترجمة مع حرية اختيار الخدمات، ومنها Ollama. قبل النصوص الخاصة خصّص دقيقة للإعدادات: فالتثبيت الجديد يستخدم خدمات الإنترنت والتحليلات فيه مفعّلة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Easydict](https://easydict.app)، الموقع الرسمي، فُحص في 25 ديسمبر 2026.",
          "[دليل الاستخدام](https://easydict.app/docs/) و[صفحة الخدمات](https://easydict.app/docs/services/) و[README](https://github.com/tisfeng/Easydict#readme) و[دليل سطر الأوامر](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md)، قُرئت في 1 يناير 2027.",
          "[الإصدار 2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)، قُرئ في 1 يناير 2027.",
          "[القيم الافتراضية](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift) و[شيفرة التحليلات](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review) — قراءة ثنائية اللغة في المتصفح.",
          "[مراجعة Linguister](/ar/power-local-llm/linguister-review) — إضافة ترجمة للمتصفح.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم النماذج المحلي الذي يمكن لـ Easydict استخدامه.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Easydict 리뷰: Ollama를 쓰는 Mac 사전·번역 앱",
    seoTitle: "Easydict 리뷰: Ollama를 쓰는 Mac 사전·번역 앱",
    intro: "Easydict는 macOS용 무료 사전·번역 앱이며 GPL-3.0 라이선스입니다. 이 리뷰는 2026년 12월 25일과 2027년 1월 1일에 확인한 공식 사이트와 문서, 소스 파일, 2.31.0 버전을 바탕으로 합니다.",
    metaDescription: "Easydict 리뷰: 여러 서비스 결과를 나란히 보여 주는 무료 Mac 사전·번역 앱. 화면 OCR, 로컬 Ollama, Apple 오프라인 번역을 지원합니다.",
    twitterDescription: "Easydict 리뷰: 여러 서비스 결과를 나란히 보여 주는 무료 Mac 사전·번역 앱. 화면 OCR, 로컬 Ollama, Apple 오프라인 번역을 지원합니다.",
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
    leadAnswerBlock: "**Easydict는 로컬 Ollama 모델을 포함한 여러 서비스의 결과를 나란히 보여 주고 화면 캡처의 글자도 읽는 Mac용 무료 오픈소스 사전·번역 앱입니다.** **새로 설치하면 온라인 서비스인 Youdao, DeepL, Built-in AI가 켜지므로 비공개 글을 다루기 전에 목록을 바꾸십시오.**",
    quickAnswerTop: {
      ko: {
        question: "Easydict는 로컬 모델로 번역할 수 있습니까?",
        answer: "할 수 있습니다. Ollama 서비스는 기본으로 Mac의 서버를 사용하며 다른 주소도 지정할 수 있습니다. Apple 사전, 가져온 MDict 파일, macOS 15 이상의 Apple 오프라인 번역도 로컬에서 동작합니다.",
        bullets: [
          "macOS 13 이상이 필요합니다.",
          "DMG나 Homebrew로 설치합니다.",
          "화면 글자 인식은 기본으로 Apple Vision을 씁니다.",
          "온라인 서비스는 하나씩 끌 수 있습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Easydict 설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Easydict는 무엇입니까?",
        anchor: "what-is-easydict"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "필요 환경",
        anchor: "requirements"
      },
      {
        label: "Easydict 설치와 설정",
        anchor: "setup"
      },
      {
        label: "Ollama로 로컬 모델 사용",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "기기 밖으로 나가는 것",
        anchor: "privacy"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Easydict는 사전, 번역 서비스, AI 모델을 나란히 사용해 글을 찾아보고 번역하는 오픈소스 Mac 앱입니다."
          },
          {
            type: "plain-terms",
            text: "단어를 선택하거나 캡처하면 작은 창에 켜 둔 서비스별 결과가 표시됩니다."
          }
        ],
        items: [
          "버전: [2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0), 2026년 12월 27일 출시. 명령줄 도구, 7개의 인터페이스 언어, 지원되는 비전 모델을 통한 화면 OCR이 추가되었습니다.",
          "라이선스: GPL-3.0이며 프로젝트는 후원을 받습니다.",
          "플랫폼: macOS 전용."
        ],
        callouts: [
          {
            type: "note",
            text: "자료를 바탕으로 한 리뷰이며 직접 사용해 보지 않았습니다. 동작 설명은 문서, 소스 파일, 릴리스 노트에 근거합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Easydict 설치 전 확인",
        content: "**어떤 서비스가 글을 볼 수 있게 할지 정하고 나머지는 끄십시오.**",
        items: [
          "**먼저 서비스를 고르십시오:** [서비스 페이지](https://easydict.app/docs/services/)에 따르면 새로 설치하면 Youdao, DeepL, Built-in AI가 켜집니다. 로컬로 쓰려면 Ollama나 오프라인 기능을 켜고 온라인 서비스를 끕니다.",
          "[기본값 정의](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)에 따르면 충돌 기록과 분석이 기본으로 켜져 있습니다. 앱의 개인정보 안내는 Sentry와 Firebase를 언급하며 신원과 연결하지 않는다고 설명하고, 각각 스위치가 있습니다.",
          "[사용 안내](https://easydict.app/docs/)는 선택·화면 번역에 손쉬운 사용과 화면 기록 권한을 안내합니다.",
          "진단 스크린샷은 앱 로그 폴더에 저장되며, [2.31.0](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)부터는 10장이 아닌 최근 5장을 보관합니다. 로그를 공유하기 전에 확인하십시오.",
          "대안: [Immersive Translate](/ko/power-local-llm/immersive-translate-review), [Linguister](/ko/power-local-llm/linguister-review), [LibreTranslate](/ko/power-local-llm/libretranslate-review)이며, 아래 표에 각각 어울리는 상황이 있습니다."
        ],
        note: "2026년 12월 25일과 2027년 1월 1일에 확인."
      },
      overview: {
        id: "what-is-easydict",
        title: "Easydict는 무엇입니까?",
        content: [
          "**Easydict는 여러 사전, 번역기, AI 모델에 동시에 조회해 답을 나열하는 macOS 창입니다.** 공식 사이트는 자동 언어 감지와 함께 52개 언어를 안내합니다.",
          "직접 입력하거나, 글을 선택해 단축키를 쓰거나, 화면 일부를 캡처해 글자를 인식할 수 있고 읽어 주기도 합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**디스크 이미지를 내려받거나 Homebrew로 설치합니다.**"
        ],
        columns: [
          "방식",
          "위치"
        ],
        rows: [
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
            "위치": "[GitHub Releases](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)"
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
        note: "README는 이제 macOS 14 이상을 안내하며, macOS 13 사용자는 2.31.0, macOS 11·12 사용자는 [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)를 쓰라고 합니다."
      },
      requirements: {
        id: "requirements",
        title: "필요 환경",
        content: [
          "**Easydict는 Mac 앱이며 2.31.0은 macOS 13 이상에서 실행됩니다.**"
        ],
        items: [
          "**이후 버전:** README는 macOS 14 이상을 안내합니다.",
          "**구형 Mac:** macOS 11·12는 [2.7.2](https://github.com/tisfeng/Easydict/releases/tag/2.7.2)를 안내합니다.",
          "**Apple 오프라인 번역:** macOS 15 이상이 필요합니다.",
          "**로컬 AI:** Ollama는 Mac이나 서버에서 직접 실행하며, 최소 사양은 공개되어 있지 않습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Easydict 설치와 설정",
        content: [
          "**[사용 안내](https://easydict.app/docs/)에 따른 단계입니다.**"
        ],
        numberedItems: [
          "`brew install --cask easydict`로 설치하거나 GitHub Releases에서 내려받습니다.",
          "시스템 설정 → 개인정보 보호 및 보안에서 손쉬운 사용(선택한 글)과 화면 기록(스크린샷) 권한을 허용합니다.",
          "Settings → Services에서 원치 않는 서비스를 끄고 필요한 것을 켭니다.",
          "충돌 기록과 분석 스위치를 정합니다.",
          "글을 선택해 Option + D를 누르거나, Option + S로 화면 일부를 번역합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Ollama로 로컬 모델 사용",
        content: [
          "**[서비스 페이지](https://easydict.app/docs/services/)에 따르면 Easydict의 Ollama 서비스는 키가 필요 없습니다.**"
        ],
        items: [
          "**실행 위치.** Mac의 Ollama를 쓰거나 서버 URL을 입력합니다.",
          "**교정.** Custom OpenAI 항목을 만들어 엔드포인트 `http://localhost:11434/v1/chat/completions`, 설치된 모델 이름, 자리표시 키 `ollama`를 넣습니다.",
          "**기타 로컬 기능.** Apple 사전, 직접 가진 MDict 파일, Apple 오프라인 번역(켜기 전에는 꺼져 있음)."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**프로젝트는 시스템 사전부터 온라인 번역기와 AI 모델까지 20개가 넘는 서비스를 소개합니다.**"
        ],
        items: [
          "**선택·화면 번역.** 단축키와 조회 아이콘을 지원하며, 무음 화면 OCR은 글자를 클립보드에 복사합니다.",
          "**사전.** Apple 사전, 보유한 [MDict 파일](https://easydict.app/docs/mdict/), Youdao.",
          "**로컬 선택지.** Ollama와 macOS 15 이상의 [Apple 오프라인 번역](https://easydict.app/docs/apple-translate/)이며, 후자는 켜기 전까지 꺼져 있습니다.",
          "**온라인 서비스.** DeepL, Google, Bing 등과 직접 발급한 키를 쓰는 AI 제공자, OpenAI 호환 주소를 지원합니다.",
          "**명령줄 서비스.** 로그인된 Claude Code, Codex, GitHub Copilot, Antigravity를 사용할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**입력해 찾기.** Option + A로 입력 창을 엽니다.",
          "**읽으면서.** 글을 선택하고 Option + D를 누릅니다.",
          "**이미지의 글 복사.** Option + Shift + S가 글자를 인식해 클립보드에 넣습니다.",
          "**터미널에서.** Settings → General → Integrations에서 Enable command line tool을 켠 뒤 `edict translate \"Hello, world!\" --to zh-Hans`를 실행합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "기기 밖으로 나가는 것",
        content: [
          "**글은 켜 둔 모든 서비스로 전송됩니다.** 로컬 사전과 로컬 Ollama 서버만 쓰면 조회 자체는 Mac 안에 남습니다.",
          "[분석 코드](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)는 사용한 서비스, 원문·번역 언어, 글자 수 구간을 기록하며 본문은 기록하지 않습니다. 충돌 보고는 별도 스위치입니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**비공개 글에 기본 서비스를 그대로 쓰는 것.** 먼저 온라인 서비스를 끄십시오.",
          "**권한 누락.** 선택이나 스크린샷이 안 되면 손쉬운 사용 또는 화면 기록을 확인하고 다시 시작합니다.",
          "**조회 아이콘이 안 보임.** 언어와 길이 필터를 확인합니다.",
          "**설정이 적용되지 않음.** 종료 후 다시 열고 하나만 실행합니다.",
          "**확인 없이 로그 공유.** 진단 스크린샷이 함께 있을 수 있습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "더 어울리는 경우"
        ],
        rows: [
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
        note: "각 앱의 PromptQuorum 디렉터리 항목을 기준으로 합니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Easydict는 무료입니까?",
            a: "네, GPL-3.0 소프트웨어입니다. 일부 선택 서비스는 직접 발급한 API 키나 계정이 필요하며 요금이 있을 수 있습니다."
          },
          {
            q: "Windows에서도 쓸 수 있습니까?",
            a: "아닙니다. 공식 사이트는 macOS용만 제공합니다."
          },
          {
            q: "Built-in AI는 내 Mac에서 실행됩니까?",
            a: "로컬 모델에 대한 설명은 없습니다. 문서는 프로젝트가 제공하는 접속을 쓴다고 하며, 소스 코드에는 GLM 모델이 나열되어 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Easydict는 Ollama를 포함해 서비스를 자유롭게 고르는 사전·번역 팝업을 원하는 Mac 사용자에게 맞습니다. 비공개 글을 다루기 전에 설정을 잠시 확인하십시오. 새 설치는 온라인 서비스를 사용하고 분석이 켜져 있습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Easydict 웹사이트](https://easydict.app), 공식 사이트, 2026년 12월 25일 확인.",
          "[사용 안내](https://easydict.app/docs/), [서비스 페이지](https://easydict.app/docs/services/), [README](https://github.com/tisfeng/Easydict#readme), [명령줄 안내](https://github.com/tisfeng/Easydict/blob/dev/docs/user-docs/en/CLI.md)(2027년 1월 1일 확인).",
          "[2.31.0 릴리스](https://github.com/tisfeng/Easydict/releases/tag/2.31.0)(2027년 1월 1일 확인).",
          "[기본값 정의](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Configuration/Defaults/Defaults%2BKeys.swift)와 [분석 코드](https://github.com/tisfeng/Easydict/blob/dev/Easydict/Infrastructure/Logging/AnalyticsService.swift)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review) — 브라우저에서 대역 읽기.",
          "[Linguister 리뷰](/ko/power-local-llm/linguister-review) — 브라우저 번역 확장 프로그램.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Easydict가 사용할 수 있는 로컬 모델 서버.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
