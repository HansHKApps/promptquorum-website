// STranslate Review: Windows translation and OCR tool with plugins
// Slug: stranslate-review
// Sources (all read 2026-12-25, no hands-on testing): stranslate.zggsong.com (home, docs), github.com/STranslate/STranslate (README, LICENSE,
// PRIVACY.md, source, release v2.0.12 of 2026-11-21, last main commit 2026-12-09), STranslate.Plugin.Translate.Ollama, docs.ollama.com/cloud.
// HQ: no country stated on any primary page -> no flag. Free, no prices. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "STranslate Review: Translate Screen Text, Local or Online",
    seoTitle: "STranslate Review: Screen Translation, Local or Online",
    intro: "STranslate is a free, MIT-licensed translation and OCR tool for Windows with its own [official website](https://stranslate.zggsong.com). You select text or capture part of the screen and read results from several services side by side.",
    metaDescription: "STranslate translates selected text and screenshots on Windows, side by side across services, including local MTranServer or Ollama. Free, MIT.",
    twitterDescription: "STranslate review: free Windows translation and OCR with several services side by side, local options, setup steps and common fixes.",
    audience: "Windows users who want to translate selected text or screenshots and need to know which parts of STranslate run on their own PC.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    originalSource: "https://stranslate.zggsong.com",
    nugget: {
      angle: "several translation services side by side on screen text",
      fact: "STranslate translates selected text and screenshots and can call several translation services at once to compare results in one window.",
      sourceUrl: "https://stranslate.zggsong.com/docs/getting-started/",
      readDate: "2027-01-01"
    },
    primaryTerm: "STranslate review",
    targetKeywords: [
      "STranslate review",
      "stranslate ollama",
      "stranslate download",
      "stranslate offline ocr",
      "stranslate windows translator",
      "stranslate local translation",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**STranslate translates selected text and screenshots on Windows with one hotkey and shows results from several services side by side, per the project.** It can use a local MTranServer or an Ollama model, and it also includes online services, so check which one is switched on before you select private text.",
    quickAnswerTop: {
      en: {
        question: "Can STranslate translate without sending text to the cloud?",
        answer: "Yes, if you configure it that way. STranslate can call several services at once; for local use the repository ships a plugin for a local MTranServer, and a separate Ollama plugin points to your own computer by default.",
        bullets: [
          "Windows only; installer and portable ZIP.",
          "Free, MIT license.",
          "Version 2.0.12, last repository change 1 January 2027."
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
        label: "Before You Install STranslate",
        anchor: "before-you-install"
      },
      {
        label: "What Is STranslate?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up STranslate",
        anchor: "setup"
      },
      {
        label: "Hardware and Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Limits to Know",
        anchor: "who-should-not-use"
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
            text: "STranslate is a free Windows tool that translates selected text and screenshots through services you add as plugins."
          },
          {
            type: "plain-terms",
            text: "You press a hotkey on some text and the translation appears. Whether the text leaves your PC depends on the service you chose."
          }
        ],
        items: [
          "Maintenance: version 2.0.12 was published on 21 November 2026 and the newest change on the main branch is dated 1 January 2027.",
          "Local options: MTranServer (included) or the Ollama plugin (separate download).",
          "OCR: a built-in WeChat OCR engine that, per the project, works offline.",
          "Online services are included as well, among them Google, Microsoft, DeepL and Baidu plugins."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the project website, documentation and source code, read on 25 December 2026. PromptQuorum has not hands-on tested STranslate, so translation and OCR quality are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install STranslate",
        content: "**Decide which service gets your text before the first hotkey.**",
        items: [
          "Not said up front: the Ollama plugin is a separate download, and its [preset model list](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) holds `qwen3.5` plus two entries ending in `:cloud`. Ollama says [cloud models](https://docs.ollama.com/cloud) run on its servers, so pick a model without that suffix.",
          "Fixed problem: per the [2.0.12 release notes](https://github.com/STranslate/STranslate/releases/tag/v2.0.12), HTTP logs could record API keys and access tokens in plain text. Update older copies, and consider replacing keys that may be in old logs.",
          "Careful with the [privacy policy](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (Chinese, dated 22 September 2025): it says the app collects no personal data and has no analytics, but any online translation service you use still receives your text.",
          "Alternatives: [Argos Translate](/power-local-llm/argos-translate-review) for offline library use, or [LibreTranslate](/power-local-llm/libretranslate-review) for a self-hosted server.",
          "Plugins are separate programs, including community ones; install only those whose source you trust."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is STranslate?",
        content: [
          "**STranslate is a desktop tool for looking up and translating text you see on a Windows screen.** It handles selected text, typed input, screenshot OCR and translation placed over an image, and can read text aloud and save words.",
          "Services are added as plugins. The repository includes translation, OCR, speech and vocabulary plugins, and the website has a [plugin market](https://stranslate.zggsong.com/plugins/) with official and community entries."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**STranslate is a free download from the project releases, linked from its website.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Windows installer",
            Details: "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            Item: "Windows portable",
            Details: "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            Item: "Scoop",
            Details: "`scoop install extras/stranslate`, per the [install guide](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            Item: "Website",
            Details: "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            Item: "Privacy policy",
            Details: "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            Item: "Source code",
            Details: "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "Version reviewed: 2.0.12. The install guide says the .NET 10 Desktop Runtime may be requested at first start. No macOS or Linux build is listed."
      },
      setup: {
        id: "setup",
        title: "How to Set Up STranslate",
        content: [
          "**Install, enable a service, set your hotkey.**"
        ],
        numberedItems: [
          "Download the installer or portable ZIP from the releases page; install the .NET 10 Desktop Runtime if asked at first start.",
          "In the welcome screen choose language, theme, services and shortcuts.",
          "Enable the translation service you want in Settings; for local use pick MTranServer or the Ollama plugin.",
          "For Ollama: install the plugin’s `.spkg` file, restart STranslate and run `ollama pull qwen3.5`.",
          "Set a global hotkey, then translate typed, selected or captured text."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware and Requirements",
        content: [
          "**A Windows PC; local models add their own needs.**"
        ],
        items: [
          "Windows.",
          ".NET 10 Desktop Runtime if the app asks for it.",
          "For local translation: a running MTranServer, or Ollama with a model pulled."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Two routes keep translation on your own computer.**"
        ],
        items: [
          "**MTranServer plugin:** points to `localhost:8989`; the server is a separate program you run.",
          "**Ollama plugin:** points to `localhost:11434`; choose a model without the `:cloud` suffix.",
          "**OpenAI-compatible plugin:** points to OpenAI until you change the address."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**What the project describes, from selected text to screenshots.**"
        ],
        items: [
          "**Selection and incremental translation.** Results from several services appear next to each other.",
          "**Screenshot OCR and image translation.** Needs an OCR service and an image translation service to be enabled.",
          "**Local HTTP interface.** Other tools can call STranslate on port 50020; the source code leaves it off by default.",
          "**AI prompts.** Large-model plugins can also polish, summarize or explain text with your own prompts.",
          "**Interface languages.** The repository has interface files for English, Chinese, Japanese, Korean and a few others."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Everyday use:**"
        ],
        items: [
          "**Selected text:** press your hotkey and compare several services in one window.",
          "**Screenshot:** capture part of the screen for OCR, or translate over the image.",
          "**Study:** read text aloud and save words.",
          "**Other tools:** enable the local HTTP interface on port 50020, off by default."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**From the project’s FAQ and setup notes:**"
        ],
        items: [
          "**Selection is not captured.** Try running STranslate as administrator (Settings, General), and check for antivirus software that blocks it.",
          "**Image translation does nothing.** Enable an OCR service and an image translation service first.",
          "**OpenAI OCR errors with another provider.** Check that its API is compatible with the OpenAI OCR format.",
          "**A cloud model by mistake.** Preset entries ending in `:cloud` run on Ollama’s servers."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Where text goes depends on the plugin.** An online service receives the text or image you send to it, under its own terms.",
          "For local use, the MTranServer plugin points to `localhost:8989` and needs that server running separately. The [Ollama plugin](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) points to `localhost:11434` and needs Ollama with a model pulled. The included OpenAI-compatible plugin points to OpenAI until you change its address."
        ],
        callouts: [
          {
            type: "note",
            text: "The source code switches automatic update checks on by default."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits to Know",
        items: [
          "**Windows only.** No macOS or Linux build is listed.",
          "**Offline OCR** with the WeChat engine is the project’s statement.",
          "**Hardware.** No memory or GPU requirement is published; local models set their own needs.",
          "**Stability.** Open reports by users include freezes and a blank window in a virtual machine; see the [issue list](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Runs on",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Runs on": "Browsers, iOS, Android",
            "Price / license": "Freemium / closed source",
            "Key difference": "Translates web pages, PDFs and subtitles inside the browser"
          },
          {
            App: "[Argos Translate](/power-local-llm/argos-translate-review)",
            "Runs on": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline translation library with downloadable language packages"
          },
          {
            App: "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Runs on": "Self-hosted server",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Web page and API built on Argos Translate"
          }
        ],
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is STranslate free?",
            a: "Yes. The code is MIT-licensed and no paid plan is listed; online services may charge for their own API keys."
          },
          {
            q: "Does STranslate run on a Mac?",
            a: "No Mac build is listed. The website describes it as a tool for Windows."
          },
          {
            q: "Which local server does STranslate support out of the box?",
            a: "MTranServer. The plugin is in the main repository; the server itself is a separate program you run."
          },
          {
            q: "How do I report a problem?",
            a: "Through the [GitHub issues](https://github.com/STranslate/STranslate/issues); the documentation asks you to hide API keys in screenshots and logs."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "STranslate suits Windows users who want one hotkey tool for text and screenshot translation and are willing to set up services themselves. It can stay local with MTranServer or a non-cloud Ollama model, but that is a choice you have to make, not a guarantee of the download. Anyone on macOS or Linux needs another tool."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[STranslate website](https://stranslate.zggsong.com) — features, documentation and plugin market, checked 25 December 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — license, source code and privacy policy, checked 25 December 2026.",
          "[Release 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — assets and change notes, published 21 November 2026.",
          "[Ollama plugin](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — setup and default settings, checked 25 December 2026.",
          "[Ollama cloud documentation](https://docs.ollama.com/cloud) — where cloud models run, checked 25 December 2026.",
          "[Getting started](https://stranslate.zggsong.com/docs/getting-started/) and [FAQ](https://stranslate.zggsong.com/docs/faq/) — setup and fixes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local AI translation apps compared](/power-local-llm/local-ai-translation-apps-compared) — translation tools side by side.",
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review) — bilingual translation in the browser.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) — an offline translation library.",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a translation server you host.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "STranslate-Rezension: Bildschirmtext übersetzen",
    seoTitle: "STranslate-Rezension: Übersetzen lokal oder online",
    intro: "STranslate ist ein kostenloses Übersetzungs- und OCR-Tool für Windows unter MIT-Lizenz mit eigener [offizieller Website](https://stranslate.zggsong.com). Sie markieren Text oder erfassen einen Bildschirmbereich und sehen die Ergebnisse mehrerer Dienste nebeneinander.",
    metaDescription: "STranslate übersetzt markierten Text und Screenshots unter Windows mit mehreren Diensten nebeneinander, auch lokal mit MTranServer oder Ollama.",
    twitterDescription: "STranslate-Rezension: kostenlose Windows-Übersetzung mit OCR, mehrere Dienste nebeneinander, lokale Wege, Einrichtung und Fehlerhilfe.",
    audience: "Windows-Nutzer, die markierten Text oder Screenshots übersetzen und wissen wollen, welche Teile von STranslate auf dem eigenen PC laufen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "STranslate Test",
    targetKeywords: [
      "STranslate Test",
      "stranslate ollama",
      "stranslate download",
      "stranslate offline ocr",
      "stranslate übersetzer windows",
      "stranslate lokal übersetzen",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**STranslate übersetzt laut Projekt unter Windows markierten Text und Screenshots per Tastenkürzel und zeigt die Ergebnisse mehrerer Dienste nebeneinander.** Es kann einen lokalen MTranServer oder ein Ollama-Modell nutzen, bringt aber auch Online-Dienste mit; prüfen Sie also, welcher aktiv ist, bevor Sie private Texte markieren.",
    quickAnswerTop: {
      de: {
        question: "Kann STranslate übersetzen, ohne Text in die Cloud zu senden?",
        answer: "Ja, wenn Sie es so einrichten. STranslate kann mehrere Dienste gleichzeitig aufrufen; für lokale Nutzung liefert das Repository ein Plugin für einen lokalen MTranServer, und ein separates Ollama-Plugin zeigt standardmäßig auf Ihren Rechner.",
        bullets: [
          "Nur Windows; Installer und portable ZIP.",
          "Kostenlos, MIT-Lizenz.",
          "Version 2.0.12, letzte Änderung im Repository am 1. Januar 2027."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie STranslate installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist STranslate?",
        anchor: "what-is"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "STranslate einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware und Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Grenzen, die Sie kennen sollten",
        anchor: "who-should-not-use"
      },
      {
        label: "Alternativen im Vergleich",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        label: "Weiterlesen",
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
            text: "STranslate ist ein kostenloses Windows-Tool, das markierten Text und Screenshots über Plugin-Dienste übersetzt."
          },
          {
            type: "plain-terms",
            text: "Sie drücken eine Tastenkombination auf einem Text und die Übersetzung erscheint. Ob der Text Ihren PC verlässt, hängt vom gewählten Dienst ab."
          }
        ],
        items: [
          "Pflege: Version 2.0.12 erschien am 21. November 2026, die neueste Änderung im Hauptzweig datiert vom 1. Januar 2027.",
          "Lokale Wege: MTranServer (enthalten) oder das Ollama-Plugin (separater Download).",
          "OCR: eine eingebaute WeChat-OCR-Engine, die laut Projekt offline arbeitet.",
          "Auch Online-Dienste sind enthalten, darunter Plugins für Google, Microsoft, DeepL und Baidu."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Dokumentation und Quellcode, gelesen am 25. Dezember 2026. PromptQuorum hat STranslate nicht selbst getestet; die Qualität von Übersetzung und OCR ist daher nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie STranslate installieren",
        content: "**Legen Sie vor der ersten Tastenkombination fest, welcher Dienst Ihren Text bekommt.**",
        items: [
          "Nicht gleich sichtbar: Das Ollama-Plugin ist ein separater Download, und seine [voreingestellte Modellliste](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) enthält `qwen3.5` sowie zwei Einträge mit der Endung `:cloud`. Laut Ollama laufen [Cloud-Modelle](https://docs.ollama.com/cloud) auf Ollamas Servern; wählen Sie also ein Modell ohne diese Endung.",
          "Behobenes Problem: Laut den [Versionshinweisen 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) konnten HTTP-Protokolle API-Schlüssel und Zugriffstoken im Klartext speichern. Aktualisieren Sie ältere Installationen und erwägen Sie, Schlüssel aus alten Protokollen zu ersetzen.",
          "Vorsicht bei der [Datenschutzerklärung](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (auf Chinesisch, vom 22. September 2025): Demnach erhebt die App keine personenbezogenen Daten und enthält keine Analyse, ein von Ihnen genutzter Online-Dienst erhält Ihren Text aber trotzdem.",
          "Alternativen: [Argos Translate](/de/power-local-llm/argos-translate-review) als Offline-Bibliothek oder [LibreTranslate](/de/power-local-llm/libretranslate-review) als selbst gehosteter Server.",
          "Plugins sind eigene Programme, auch aus der Community; installieren Sie nur solche, deren Quelle Sie vertrauen."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist STranslate?",
        content: [
          "**STranslate ist ein Desktop-Werkzeug zum Nachschlagen und Übersetzen von Text auf einem Windows-Bildschirm.** Es verarbeitet markierten Text, Eingaben, Screenshot-OCR und Übersetzungen direkt im Bild, kann vorlesen und Wörter speichern.",
          "Dienste kommen als Plugins hinzu. Das Repository enthält Plugins für Übersetzung, OCR, Sprachausgabe und Vokabeln, und die Website hat einen [Plugin-Marktplatz](https://stranslate.zggsong.com/plugins/) mit offiziellen und Community-Einträgen."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**STranslate ist ein kostenloser Download aus den Releases des Projekts, verlinkt von der Website.**"
        ],
        columns: [
          "Punkt",
          "Angaben"
        ],
        rows: [
          {
            Punkt: "Windows-Installer",
            Angaben: "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            Punkt: "Windows portabel",
            Angaben: "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            Punkt: "Scoop",
            Angaben: "`scoop install extras/stranslate`, laut [Installationsanleitung](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            Punkt: "Website",
            Angaben: "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            Punkt: "Datenschutzerklärung",
            Angaben: "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            Punkt: "Quellcode",
            Angaben: "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "Geprüfte Version: 2.0.12. Laut Installationsanleitung kann beim ersten Start die .NET 10 Desktop Runtime verlangt werden. Ein Build für macOS oder Linux ist nicht aufgeführt."
      },
      setup: {
        id: "setup",
        title: "STranslate einrichten",
        content: [
          "**Installieren, Dienst aktivieren, Tastenkürzel setzen.**"
        ],
        numberedItems: [
          "Laden Sie Installer oder portable ZIP von der Release-Seite; installieren Sie die .NET 10 Desktop Runtime, falls beim ersten Start verlangt.",
          "Wählen Sie im Willkommensbildschirm Sprache, Design, Dienste und Kürzel.",
          "Aktivieren Sie in den Einstellungen den gewünschten Übersetzungsdienst; lokal: MTranServer oder das Ollama-Plugin.",
          "Für Ollama: die `.spkg`-Datei des Plugins installieren, STranslate neu starten und `ollama pull qwen3.5` ausführen.",
          "Globales Kürzel setzen und getippten, markierten oder erfassten Text übersetzen."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware und Voraussetzungen",
        content: [
          "**Ein Windows-PC; lokale Modelle haben eigene Anforderungen.**"
        ],
        items: [
          "Windows.",
          ".NET 10 Desktop Runtime, falls die App sie verlangt.",
          "Für lokale Übersetzung: ein laufender MTranServer oder Ollama mit geladenem Modell."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Zwei Wege halten die Übersetzung auf Ihrem Rechner.**"
        ],
        items: [
          "**MTranServer-Plugin:** zeigt auf `localhost:8989`; der Server ist ein separates Programm, das Sie betreiben.",
          "**Ollama-Plugin:** zeigt auf `localhost:11434`; wählen Sie ein Modell ohne den Zusatz `:cloud`.",
          "**OpenAI-kompatibles Plugin:** zeigt auf OpenAI, bis Sie die Adresse ändern."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Was das Projekt beschreibt, von markiertem Text bis zum Screenshot.**"
        ],
        items: [
          "**Übersetzung von Markierungen, auch fortlaufend.** Ergebnisse mehrerer Dienste stehen nebeneinander.",
          "**Screenshot-OCR und Bildübersetzung.** Dafür müssen ein OCR-Dienst und ein Bildübersetzungsdienst aktiviert sein.",
          "**Lokale HTTP-Schnittstelle.** Andere Werkzeuge können STranslate auf Port 50020 aufrufen; im Quellcode ist sie standardmäßig aus.",
          "**KI-Prompts.** Plugins für große Modelle können mit eigenen Prompts auch glätten, zusammenfassen oder erklären.",
          "**Oberflächensprachen.** Das Repository enthält Sprachdateien für Englisch, Chinesisch, Japanisch, Koreanisch und einige weitere; Deutsch ist nicht darunter."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Im Alltag:**"
        ],
        items: [
          "**Markierter Text:** Kürzel drücken und mehrere Dienste in einem Fenster vergleichen.",
          "**Screenshot:** Bildschirmbereich für OCR erfassen oder direkt über dem Bild übersetzen.",
          "**Lernen:** Text vorlesen lassen und Wörter speichern.",
          "**Andere Tools:** die lokale HTTP-Schnittstelle auf Port 50020 aktivieren (standardmäßig aus)."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Aus FAQ und Einrichtungshinweisen des Projekts:**"
        ],
        items: [
          "**Markierung wird nicht erfasst.** STranslate als Administrator starten (Einstellungen, Allgemein) und blockierende Antivirensoftware prüfen.",
          "**Bildübersetzung reagiert nicht.** Zuerst einen OCR-Dienst und einen Bildübersetzungsdienst aktivieren.",
          "**OpenAI-OCR meldet Fehler bei anderem Anbieter.** Prüfen, ob dessen API zum OpenAI-OCR-Format passt.",
          "**Versehentlich ein Cloud-Modell.** Voreinträge mit `:cloud` laufen auf Servern von Ollama."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Wohin der Text geht, hängt vom Plugin ab.** Ein Online-Dienst erhält den Text oder das Bild, das Sie ihm senden, zu seinen eigenen Bedingungen.",
          "Für die lokale Nutzung zeigt das MTranServer-Plugin auf `localhost:8989` und braucht diesen Server separat. Das [Ollama-Plugin](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) zeigt auf `localhost:11434` und braucht Ollama mit heruntergeladenem Modell. Das mitgelieferte OpenAI-kompatible Plugin zeigt auf OpenAI, bis Sie die Adresse ändern."
        ],
        callouts: [
          {
            type: "note",
            text: "Im Quellcode ist die automatische Update-Prüfung standardmäßig eingeschaltet."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen, die Sie kennen sollten",
        items: [
          "**Nur Windows.** Ein Build für macOS oder Linux ist nicht aufgeführt.",
          "**Offline-OCR** mit der WeChat-Engine ist eine Angabe des Projekts.",
          "**Hardware.** Eine Speicher- oder GPU-Anforderung ist nicht veröffentlicht; lokale Modelle haben eigene Anforderungen.",
          "**Stabilität.** Offene Nutzermeldungen nennen Einfrieren und ein leeres Fenster in einer virtuellen Maschine; siehe die [Issue-Liste](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen im Vergleich",
        itemHeadings: true,
        columns: [
          "App",
          "Läuft auf",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Läuft auf": "Browser, iOS, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wesentlicher Unterschied": "Übersetzt Webseiten, PDFs und Untertitel im Browser"
          },
          {
            App: "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            "Läuft auf": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Offline-Übersetzungsbibliothek mit ladbaren Sprachpaketen"
          },
          {
            App: "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Läuft auf": "Eigener Server",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wesentlicher Unterschied": "Weboberfläche und API auf Basis von Argos Translate"
          }
        ],
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist STranslate kostenlos?",
            a: "Ja. Der Code steht unter MIT-Lizenz und ein kostenpflichtiger Tarif ist nicht aufgeführt; Online-Dienste können für ihre API-Schlüssel Geld verlangen."
          },
          {
            q: "Läuft STranslate auf dem Mac?",
            a: "Ein Mac-Build ist nicht aufgeführt. Die Website beschreibt es als Werkzeug für Windows."
          },
          {
            q: "Welchen lokalen Server unterstützt STranslate ab Werk?",
            a: "MTranServer. Das Plugin liegt im Haupt-Repository; der Server selbst ist ein eigenes Programm, das Sie betreiben."
          },
          {
            q: "Wie melde ich ein Problem?",
            a: "Über die [GitHub-Issues](https://github.com/STranslate/STranslate/issues); die Dokumentation bittet darum, API-Schlüssel in Screenshots und Protokollen zu verbergen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "STranslate passt zu Windows-Nutzern, die ein Tastenkombinations-Werkzeug für Text- und Screenshot-Übersetzung wollen und die Dienste selbst einrichten. Mit MTranServer oder einem Ollama-Modell ohne Cloud-Endung kann es lokal bleiben, doch das müssen Sie selbst wählen. Unter macOS oder Linux brauchen Sie ein anderes Werkzeug."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[STranslate-Website](https://stranslate.zggsong.com) — Funktionen, Dokumentation und Plugin-Marktplatz, geprüft am 25. Dezember 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — Lizenz, Quellcode und Datenschutzerklärung, geprüft am 25. Dezember 2026.",
          "[Release 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — Dateien und Änderungen, veröffentlicht am 21. November 2026.",
          "[Ollama-Plugin](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — Einrichtung und Voreinstellungen, geprüft am 25. Dezember 2026.",
          "[Ollama-Cloud-Dokumentation](https://docs.ollama.com/cloud) — wo Cloud-Modelle laufen, geprüft am 25. Dezember 2026.",
          "[Schnellstart](https://stranslate.zggsong.com/docs/getting-started/) und [FAQ](https://stranslate.zggsong.com/docs/faq/) — Einrichtung und Lösungen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Lokale Übersetzungs-Apps im Vergleich](/de/power-local-llm/local-ai-translation-apps-compared) — Übersetzungswerkzeuge nebeneinander.",
          "[Immersive Translate im Check](/de/power-local-llm/immersive-translate-review) — zweisprachig übersetzen im Browser.",
          "[Argos Translate im Check](/de/power-local-llm/argos-translate-review) — Offline-Übersetzungsbibliothek.",
          "[LibreTranslate im Check](/de/power-local-llm/libretranslate-review) — eigener Übersetzungsserver.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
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
    title: "Avis STranslate : traduire le texte affiché à l’écran",
    seoTitle: "Avis STranslate : traduction d’écran locale ou en ligne",
    intro: "STranslate est un outil gratuit de traduction et d'OCR pour Windows sous licence MIT, doté de son propre [site officiel](https://stranslate.zggsong.com). Vous sélectionnez du texte ou capturez une zone de l'écran et comparez les résultats de plusieurs services.",
    metaDescription: "STranslate traduit texte sélectionné et captures sous Windows, plusieurs services côte à côte, dont MTranServer ou Ollama en local. Gratuit.",
    twitterDescription: "Avis STranslate : traduction et OCR gratuits sous Windows, plusieurs services côte à côte, options locales, installation et dépannage.",
    audience: "Les utilisateurs Windows qui traduisent du texte ou des captures et veulent savoir ce qui tourne sur leur PC.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis STranslate",
    targetKeywords: [
      "avis STranslate",
      "stranslate ollama",
      "télécharger stranslate",
      "stranslate ocr hors ligne",
      "traducteur windows stranslate",
      "traduction locale stranslate",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**STranslate traduit sous Windows le texte sélectionné et les captures d’écran avec un raccourci et affiche les résultats de plusieurs services côte à côte, selon le projet.** Il peut utiliser un MTranServer local ou un modèle Ollama, mais inclut aussi des services en ligne : vérifiez lequel est actif avant de sélectionner un texte privé.",
    quickAnswerTop: {
      fr: {
        question: "STranslate peut-il traduire sans envoyer de texte dans le cloud ?",
        answer: "Oui, si vous le configurez ainsi. STranslate peut appeler plusieurs services à la fois ; en local, le dépôt fournit un plugin pour un MTranServer local, et un plugin Ollama distinct pointe par défaut vers votre ordinateur.",
        bullets: [
          "Windows uniquement ; installateur et ZIP portable.",
          "Gratuit, licence MIT.",
          "Version 2.0.12, dernière modification du dépôt le 1er janvier 2027."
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
        label: "Avant d'installer STranslate",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que STranslate ?",
        anchor: "what-is"
      },
      {
        label: "Téléchargement",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer STranslate",
        anchor: "setup"
      },
      {
        label: "Matériel et prérequis",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Limites à connaître",
        anchor: "who-should-not-use"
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
            text: "STranslate est un outil Windows gratuit qui traduit texte sélectionné et captures via des services ajoutés en plugins."
          },
          {
            type: "plain-terms",
            text: "Vous appuyez sur un raccourci sur un texte et la traduction apparaît. Qu'il quitte ou non votre PC dépend du service choisi."
          }
        ],
        items: [
          "Maintenance : la version 2.0.12 date du 21 novembre 2026 et la dernière modification de la branche principale du 1er janvier 2027.",
          "Options locales : MTranServer (inclus) ou le plugin Ollama (à télécharger à part).",
          "OCR : un moteur WeChat OCR intégré qui, selon le projet, fonctionne hors ligne.",
          "Des services en ligne sont aussi inclus, dont des plugins Google, Microsoft, DeepL et Baidu."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur le site, la documentation et le code source, lus le 25 décembre 2026. PromptQuorum n'a pas testé STranslate : la qualité de traduction et d'OCR n'est pas évaluée."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer STranslate",
        content: "**Décidez quel service reçoit votre texte avant le premier raccourci.**",
        items: [
          "Non annoncé d'emblée : le plugin Ollama se télécharge à part, et sa [liste de modèles par défaut](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) contient `qwen3.5` et deux entrées en `:cloud`. Ollama indique que les [modèles cloud](https://docs.ollama.com/cloud) s'exécutent sur ses serveurs ; choisissez un modèle sans ce suffixe.",
          "Problème corrigé : d'après les [notes de la 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12), les journaux HTTP pouvaient enregistrer clés d'API et jetons en clair. Mettez à jour les anciennes copies et pensez à remplacer les clés présentes dans d'anciens journaux.",
          "Prudence avec la [politique de confidentialité](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (en chinois, datée du 22 septembre 2025) : elle dit que l'application ne collecte aucune donnée personnelle et n'intègre pas d'analytique, mais tout service en ligne utilisé reçoit quand même votre texte.",
          "Alternatives : [Argos Translate](/fr/power-local-llm/argos-translate-review) comme bibliothèque hors ligne, ou [LibreTranslate](/fr/power-local-llm/libretranslate-review) comme serveur auto-hébergé.",
          "Les plugins sont des programmes distincts, y compris communautaires ; n'installez que ceux dont vous approuvez la source."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu'est-ce que STranslate ?",
        content: [
          "**STranslate est un outil de bureau pour traduire le texte affiché sur un écran Windows.** Il gère le texte sélectionné ou saisi, l'OCR de captures et la traduction superposée à l'image, lit à voix haute et mémorise des mots.",
          "Les services s'ajoutent en plugins. Le dépôt contient des plugins de traduction, d'OCR, de synthèse vocale et de vocabulaire, et le site propose un [marché de plugins](https://stranslate.zggsong.com/plugins/) officiels et communautaires."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Téléchargement",
        content: [
          "**STranslate se télécharge gratuitement depuis les versions publiées du projet, liées depuis son site.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "Installateur Windows",
            "Détails": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Élément": "Version portable",
            "Détails": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Élément": "Scoop",
            "Détails": "`scoop install extras/stranslate`, selon le [guide d’installation](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            "Élément": "Site web",
            "Détails": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "Élément": "Code source",
            "Détails": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "Version examinée : 2.0.12. Le guide d'installation indique que .NET 10 Desktop Runtime peut être demandé au premier lancement. Aucune version macOS ou Linux n'est listée."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer STranslate",
        content: [
          "**Installez, activez un service, définissez le raccourci.**"
        ],
        numberedItems: [
          "Téléchargez l’installeur ou le ZIP portable sur la page des versions ; installez .NET 10 Desktop Runtime s’il est demandé au premier lancement.",
          "Dans l’écran d’accueil, choisissez langue, thème, services et raccourcis.",
          "Activez dans les réglages le service de traduction voulu ; en local, MTranServer ou le plugin Ollama.",
          "Pour Ollama : installez le fichier `.spkg` du plugin, relancez STranslate et exécutez `ollama pull qwen3.5`.",
          "Définissez un raccourci global puis traduisez du texte saisi, sélectionné ou capturé."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Matériel et prérequis",
        content: [
          "**Un PC Windows ; les modèles locaux ont leurs propres exigences.**"
        ],
        items: [
          "Windows.",
          ".NET 10 Desktop Runtime si l’application le demande.",
          "Pour la traduction locale : un MTranServer en marche, ou Ollama avec un modèle téléchargé."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Deux voies gardent la traduction sur votre ordinateur.**"
        ],
        items: [
          "**Plugin MTranServer :** pointe vers `localhost:8989` ; le serveur est un programme séparé que vous lancez.",
          "**Plugin Ollama :** pointe vers `localhost:11434` ; choisissez un modèle sans le suffixe `:cloud`.",
          "**Plugin compatible OpenAI :** pointe vers OpenAI tant que vous ne changez pas l’adresse."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Ce que le projet décrit, du texte sélectionné à la capture.**"
        ],
        items: [
          "**Traduction de sélection, y compris incrémentale.** Les résultats de plusieurs services s’affichent côte à côte.",
          "**OCR de captures et traduction d'images.** Un service d'OCR et un service de traduction d'image doivent être activés.",
          "**Interface HTTP locale.** D'autres outils peuvent appeler STranslate sur le port 50020 ; le code la laisse désactivée par défaut.",
          "**Prompts IA.** Les plugins de grands modèles peuvent aussi reformuler, résumer ou expliquer avec vos prompts.",
          "**Langues d'interface.** Le dépôt contient des fichiers pour l'anglais, le chinois, le japonais, le coréen et quelques autres ; le français n'y figure pas."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Au quotidien :**"
        ],
        items: [
          "**Texte sélectionné :** appuyez sur le raccourci et comparez plusieurs services dans une fenêtre.",
          "**Capture :** sélectionnez une zone pour l’OCR ou traduisez par-dessus l’image.",
          "**Apprentissage :** faites lire le texte et enregistrez des mots.",
          "**Autres outils :** activez l’interface HTTP locale sur le port 50020, désactivée par défaut."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        content: [
          "**D’après la FAQ et les notes d’installation du projet :**"
        ],
        items: [
          "**La sélection n’est pas captée.** Essayez de lancer STranslate en administrateur (Réglages, Général) et vérifiez l’antivirus.",
          "**La traduction d’image ne fait rien.** Activez d’abord un service OCR et un service de traduction d’image.",
          "**Erreur OpenAI OCR avec un autre fournisseur.** Vérifiez que son API est compatible avec le format OCR d’OpenAI.",
          "**Un modèle cloud par erreur.** Les entrées préréglées finissant par `:cloud` tournent sur les serveurs d’Ollama."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La destination du texte dépend du plugin.** Un service en ligne reçoit le texte ou l'image envoyés, selon ses propres conditions.",
          "En local, le plugin MTranServer vise `localhost:8989` et suppose ce serveur lancé à part. Le [plugin Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) vise `localhost:11434` et demande Ollama avec un modèle téléchargé. Le plugin compatible OpenAI fourni pointe vers OpenAI tant que vous ne changez pas l'adresse."
        ],
        callouts: [
          {
            type: "note",
            text: "Le code active par défaut la recherche automatique de mises à jour."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites à connaître",
        items: [
          "**Windows seulement.** Aucune version macOS ou Linux n’est listée.",
          "**OCR hors ligne** avec le moteur WeChat : c’est une affirmation du projet.",
          "**Matériel.** Aucune exigence de mémoire ou de GPU n’est publiée ; les modèles locaux ont les leurs.",
          "**Stabilité.** Des signalements ouverts d’utilisateurs évoquent des blocages et une fenêtre vide en machine virtuelle ; voir la [liste des tickets](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Fonctionne sur",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "Fonctionne sur": "Navigateurs, iOS, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Traduit pages web, PDF et sous-titres dans le navigateur"
          },
          {
            Application: "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            "Fonctionne sur": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Bibliothèque de traduction hors ligne avec paquets de langues"
          },
          {
            Application: "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Fonctionne sur": "Serveur auto-hébergé",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Page web et API bâties sur Argos Translate"
          }
        ],
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "STranslate est-il gratuit ?",
            a: "Oui. Le code est sous licence MIT et aucune offre payante n'est listée ; les services en ligne peuvent facturer leurs clés d'API."
          },
          {
            q: "STranslate fonctionne-t-il sur Mac ?",
            a: "Aucune version Mac n'est listée. Le site le présente comme un outil pour Windows."
          },
          {
            q: "Quel serveur local est pris en charge d’origine ?",
            a: "MTranServer. Le plugin est dans le dépôt principal ; le serveur est un programme distinct que vous lancez."
          },
          {
            q: "Comment signaler un problème ?",
            a: "Via les [issues GitHub](https://github.com/STranslate/STranslate/issues) ; la documentation demande de masquer les clés d'API dans les captures et journaux."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "STranslate convient aux utilisateurs Windows qui veulent un outil à raccourci pour traduire texte et captures et acceptent de configurer les services. Avec MTranServer ou un modèle Ollama non cloud, il peut rester local, mais c'est un choix à faire vous-même. Sous macOS ou Linux, il faut un autre outil."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site STranslate](https://stranslate.zggsong.com) — fonctions, documentation et marché de plugins, consulté le 25 décembre 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — licence, code source et politique de confidentialité, consulté le 25 décembre 2026.",
          "[Version 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — fichiers et notes, publiée le 21 novembre 2026.",
          "[Plugin Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — configuration et réglages par défaut, consulté le 25 décembre 2026.",
          "[Documentation Ollama Cloud](https://docs.ollama.com/cloud) — où tournent les modèles cloud, consultée le 25 décembre 2026.",
          "[Démarrage](https://stranslate.zggsong.com/docs/getting-started/) et [FAQ](https://stranslate.zggsong.com/docs/faq/) — installation et dépannage."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Applications de traduction locale comparées](/fr/power-local-llm/local-ai-translation-apps-compared) — les outils côte à côte.",
          "[Avis Immersive Translate](/fr/power-local-llm/immersive-translate-review) — traduction bilingue dans le navigateur.",
          "[Avis Argos Translate](/fr/power-local-llm/argos-translate-review) — bibliothèque de traduction hors ligne.",
          "[Avis LibreTranslate](/fr/power-local-llm/libretranslate-review) — un serveur de traduction à soi.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Reseña de STranslate: traduce el texto de tu pantalla",
    seoTitle: "Reseña de STranslate: traducción local o en línea",
    intro: "STranslate es una herramienta gratuita de traducción y OCR para Windows con licencia MIT y [sitio web oficial](https://stranslate.zggsong.com) propio. Seleccionas texto o capturas parte de la pantalla y ves los resultados de varios servicios juntos.",
    metaDescription: "STranslate traduce texto seleccionado y capturas en Windows, con varios servicios a la vez, incluidos MTranServer u Ollama en local. Gratis.",
    twitterDescription: "Reseña de STranslate: traducción y OCR gratis en Windows, varios servicios a la vez, opciones locales, instalación y soluciones.",
    audience: "Usuarios de Windows que traducen texto o capturas y quieren saber qué partes de STranslate se ejecutan en su PC.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análisis STranslate",
    targetKeywords: [
      "análisis STranslate",
      "stranslate ollama",
      "descargar stranslate",
      "stranslate ocr sin conexión",
      "traductor windows stranslate",
      "traducción local stranslate",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**STranslate traduce en Windows texto seleccionado y capturas con un atajo y muestra los resultados de varios servicios uno junto a otro, según el proyecto.** Puede usar un MTranServer local o un modelo de Ollama, pero también incluye servicios en línea, así que comprueba cuál está activo antes de seleccionar texto privado.",
    quickAnswerTop: {
      es: {
        question: "¿Puede STranslate traducir sin enviar texto a la nube?",
        answer: "Sí, si lo configuras así. STranslate puede llamar a varios servicios a la vez; para uso local el repositorio incluye un plugin para un MTranServer local, y un plugin de Ollama aparte apunta por defecto a tu equipo.",
        bullets: [
          "Solo Windows; instalador y ZIP portátil.",
          "Gratis, licencia MIT.",
          "Versión 2.0.12, último cambio en el repositorio el 1 de enero de 2027."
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
        label: "Antes de instalar STranslate",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es STranslate?",
        anchor: "what-is"
      },
      {
        label: "Descarga",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar STranslate",
        anchor: "setup"
      },
      {
        label: "Hardware y requisitos",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Límites que conviene saber",
        anchor: "who-should-not-use"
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
            text: "STranslate es una herramienta gratuita para Windows que traduce texto seleccionado y capturas mediante servicios añadidos como plugins."
          },
          {
            type: "plain-terms",
            text: "Pulsas un atajo sobre un texto y aparece la traducción. Que el texto salga de tu PC depende del servicio elegido."
          }
        ],
        items: [
          "Mantenimiento: la versión 2.0.12 se publicó el 21 de noviembre de 2026 y el cambio más reciente de la rama principal es del 1 de enero de 2027.",
          "Opciones locales: MTranServer (incluido) o el plugin de Ollama (descarga aparte).",
          "OCR: un motor WeChat OCR integrado que, según el proyecto, funciona sin conexión.",
          "También incluye servicios en línea, entre ellos plugins de Google, Microsoft, DeepL y Baidu."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el sitio, la documentación y el código fuente, leídos el 25 de diciembre de 2026. PromptQuorum no ha probado STranslate, así que no evalúa la calidad de traducción ni de OCR."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar STranslate",
        content: "**Decide qué servicio recibe tu texto antes del primer atajo.**",
        items: [
          "Lo que no se dice de entrada: el plugin de Ollama se descarga aparte y su [lista de modelos predefinida](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) contiene `qwen3.5` y dos entradas terminadas en `:cloud`. Ollama explica que los [modelos en la nube](https://docs.ollama.com/cloud) se ejecutan en sus servidores; elige uno sin ese sufijo.",
          "Problema corregido: según las [notas de la 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12), los registros HTTP podían guardar claves de API y tokens en texto plano. Actualiza copias antiguas y plantéate cambiar las claves que aparezcan en registros viejos.",
          "Ojo con la [política de privacidad](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (en chino, fechada el 22 de septiembre de 2025): dice que la app no recoge datos personales ni incluye analítica, pero cualquier servicio en línea que uses recibe igualmente tu texto.",
          "Alternativas: [Argos Translate](/es/power-local-llm/argos-translate-review) como biblioteca sin conexión, o [LibreTranslate](/es/power-local-llm/libretranslate-review) como servidor propio.",
          "Los plugins son programas aparte, algunos de la comunidad; instala solo los de fuentes en las que confíes."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es STranslate?",
        content: [
          "**STranslate es una herramienta de escritorio para traducir el texto que ves en una pantalla de Windows.** Trabaja con texto seleccionado o escrito, OCR de capturas y traducción sobre la imagen, lee en voz alta y guarda palabras.",
          "Los servicios se añaden como plugins. El repositorio incluye plugins de traducción, OCR, voz y vocabulario, y el sitio tiene un [mercado de plugins](https://stranslate.zggsong.com/plugins/) oficiales y de la comunidad."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descarga",
        content: [
          "**STranslate se descarga gratis desde las versiones del proyecto, enlazadas desde su sitio.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "Instalador de Windows",
            Detalles: "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            Elemento: "Versión portátil",
            Detalles: "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            Elemento: "Scoop",
            Detalles: "`scoop install extras/stranslate`, según la [guía de instalación](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            Elemento: "Sitio web",
            Detalles: "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            Elemento: "Privacidad",
            Detalles: "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "Versión analizada: 2.0.12. La guía de instalación indica que en el primer arranque puede pedirse .NET 10 Desktop Runtime. No figura versión para macOS ni Linux."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar STranslate",
        content: [
          "**Instala, activa un servicio y configura el atajo.**"
        ],
        numberedItems: [
          "Descarga el instalador o el ZIP portátil de la página de versiones; instala .NET 10 Desktop Runtime si se pide en el primer inicio.",
          "En la pantalla de bienvenida elige idioma, tema, servicios y atajos.",
          "Activa en Ajustes el servicio de traducción que quieras; en local, MTranServer o el plugin de Ollama.",
          "Para Ollama: instala el archivo `.spkg` del plugin, reinicia STranslate y ejecuta `ollama pull qwen3.5`.",
          "Define un atajo global y traduce texto escrito, seleccionado o capturado."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware y requisitos",
        content: [
          "**Un PC con Windows; los modelos locales tienen sus propios requisitos.**"
        ],
        items: [
          "Windows.",
          ".NET 10 Desktop Runtime si la app lo pide.",
          "Para traducir en local: un MTranServer en marcha u Ollama con un modelo descargado."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Dos vías mantienen la traducción en tu equipo.**"
        ],
        items: [
          "**Plugin MTranServer:** apunta a `localhost:8989`; el servidor es un programa aparte que ejecutas.",
          "**Plugin de Ollama:** apunta a `localhost:11434`; elige un modelo sin el sufijo `:cloud`.",
          "**Plugin compatible con OpenAI:** apunta a OpenAI hasta que cambies la dirección."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Lo que describe el proyecto, del texto seleccionado a las capturas.**"
        ],
        items: [
          "**Traducción de selección, también incremental.** Los resultados de varios servicios aparecen juntos.",
          "**OCR de capturas y traducción de imágenes.** Requiere activar un servicio de OCR y uno de traducción de imágenes.",
          "**Interfaz HTTP local.** Otras herramientas pueden llamar a STranslate en el puerto 50020; el código la deja desactivada por defecto.",
          "**Prompts de IA.** Los plugins de modelos grandes pueden además pulir, resumir o explicar con tus prompts.",
          "**Idiomas de la interfaz.** El repositorio tiene archivos para inglés, chino, japonés, coreano y algunos más; el español no está."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**En el día a día:**"
        ],
        items: [
          "**Texto seleccionado:** pulsa el atajo y compara varios servicios en una ventana.",
          "**Captura:** selecciona una zona para OCR o traduce sobre la imagen.",
          "**Estudio:** escucha el texto y guarda palabras.",
          "**Otras herramientas:** activa la interfaz HTTP local en el puerto 50020, desactivada por defecto."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: [
          "**De las preguntas frecuentes y notas de instalación del proyecto:**"
        ],
        items: [
          "**No capta la selección.** Prueba a ejecutar STranslate como administrador (Ajustes, General) y revisa el antivirus.",
          "**La traducción de imagen no hace nada.** Activa primero un servicio de OCR y otro de traducción de imágenes.",
          "**Error de OpenAI OCR con otro proveedor.** Comprueba que su API sea compatible con el formato OCR de OpenAI.",
          "**Un modelo en la nube sin querer.** Las entradas predefinidas que acaban en `:cloud` se ejecutan en los servidores de Ollama."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El destino del texto depende del plugin.** Un servicio en línea recibe el texto o la imagen que le envías, bajo sus propias condiciones.",
          "Para uso local, el plugin MTranServer apunta a `localhost:8989` y necesita ese servidor en marcha. El [plugin de Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) apunta a `localhost:11434` y requiere Ollama con un modelo descargado. El plugin compatible con OpenAI apunta a OpenAI hasta que cambies la dirección."
        ],
        callouts: [
          {
            type: "note",
            text: "El código activa por defecto la comprobación automática de actualizaciones."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites que conviene saber",
        items: [
          "**Solo Windows.** No figura ninguna versión para macOS o Linux.",
          "**OCR sin conexión** con el motor de WeChat: es una afirmación del proyecto.",
          "**Hardware.** No se publican requisitos de memoria o GPU; los modelos locales tienen los suyos.",
          "**Estabilidad.** Informes abiertos de usuarios mencionan bloqueos y una ventana en blanco en una máquina virtual; consulta la [lista de incidencias](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Aplicación",
          "Funciona en",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Funciona en": "Navegadores, iOS, Android",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia principal": "Traduce páginas web, PDF y subtítulos en el navegador"
          },
          {
            "Aplicación": "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            "Funciona en": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Biblioteca de traducción sin conexión con paquetes de idioma"
          },
          {
            "Aplicación": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Funciona en": "Servidor propio",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Página web y API sobre Argos Translate"
          }
        ],
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿STranslate es gratis?",
            a: "Sí. El código tiene licencia MIT y no figura ningún plan de pago; los servicios en línea pueden cobrar por sus claves de API."
          },
          {
            q: "¿Funciona en Mac?",
            a: "No figura versión para Mac. El sitio lo describe como una herramienta para Windows."
          },
          {
            q: "¿Qué servidor local admite de serie?",
            a: "MTranServer. El plugin está en el repositorio principal; el servidor es un programa aparte que tú ejecutas."
          },
          {
            q: "¿Cómo informo de un problema?",
            a: "En las [incidencias de GitHub](https://github.com/STranslate/STranslate/issues); la documentación pide ocultar las claves de API en capturas y registros."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "STranslate encaja con usuarios de Windows que quieren una herramienta con atajos para traducir texto y capturas y están dispuestos a configurar los servicios. Con MTranServer o un modelo de Ollama que no sea de la nube puede quedarse en local, pero eso lo eliges tú. En macOS o Linux hace falta otra herramienta."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de STranslate](https://stranslate.zggsong.com) — funciones, documentación y mercado de plugins, consultado el 25 de diciembre de 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — licencia, código y política de privacidad, consultado el 25 de diciembre de 2026.",
          "[Versión 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — archivos y cambios, publicada el 21 de noviembre de 2026.",
          "[Plugin de Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — configuración y valores por defecto, consultado el 25 de diciembre de 2026.",
          "[Documentación de Ollama Cloud](https://docs.ollama.com/cloud) — dónde se ejecutan los modelos en la nube, consultada el 25 de diciembre de 2026.",
          "[Primeros pasos](https://stranslate.zggsong.com/docs/getting-started/) y [preguntas frecuentes](https://stranslate.zggsong.com/docs/faq/) — instalación y soluciones."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Comparativa de apps de traducción local](/es/power-local-llm/local-ai-translation-apps-compared) — herramientas lado a lado.",
          "[Análisis de Immersive Translate](/es/power-local-llm/immersive-translate-review) — traducción bilingüe en el navegador.",
          "[Análisis de Argos Translate](/es/power-local-llm/argos-translate-review) — biblioteca de traducción sin conexión.",
          "[Análisis de LibreTranslate](/es/power-local-llm/libretranslate-review) — tu propio servidor de traducción.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Análise do STranslate: traduza o texto da sua tela",
    seoTitle: "Análise do STranslate: tradução de tela local ou online",
    intro: "O STranslate é uma ferramenta gratuita de tradução e OCR para Windows, sob licença MIT, com [site oficial](https://stranslate.zggsong.com) próprio. Você seleciona um texto ou captura parte da tela e vê os resultados de vários serviços lado a lado.",
    metaDescription: "O STranslate traduz texto selecionado e capturas no Windows, com vários serviços lado a lado, incluindo MTranServer ou Ollama locais. Grátis.",
    twitterDescription: "Análise do STranslate: tradução e OCR grátis no Windows, vários serviços lado a lado, opções locais, instalação e soluções.",
    audience: "Usuários de Windows que traduzem textos ou capturas e querem saber o que o STranslate roda no próprio PC.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise STranslate",
    targetKeywords: [
      "análise STranslate",
      "stranslate ollama",
      "baixar stranslate",
      "stranslate ocr offline",
      "tradutor windows stranslate",
      "tradução local stranslate",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**O STranslate traduz no Windows texto selecionado e capturas de tela com um atalho e mostra os resultados de vários serviços lado a lado, segundo o projeto.** Ele pode usar um MTranServer local ou um modelo do Ollama, mas também inclui serviços online, então confira qual está ativo antes de selecionar texto privado.",
    quickAnswerTop: {
      pt: {
        question: "O STranslate consegue traduzir sem enviar texto para a nuvem?",
        answer: "Sim, se você configurar assim. O STranslate pode chamar vários serviços ao mesmo tempo; para uso local o repositório traz um plugin para um MTranServer local, e um plugin separado do Ollama aponta por padrão para o seu computador.",
        bullets: [
          "Somente Windows; instalador e ZIP portátil.",
          "Grátis, licença MIT.",
          "Versão 2.0.12, última alteração no repositório em 1º de janeiro de 2027."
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
        label: "Antes de instalar o STranslate",
        anchor: "before-you-install"
      },
      {
        label: "O que é o STranslate?",
        anchor: "what-is"
      },
      {
        label: "Download",
        anchor: "get-it"
      },
      {
        label: "Como configurar o STranslate",
        anchor: "setup"
      },
      {
        label: "Hardware e requisitos",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Limites para conhecer",
        anchor: "who-should-not-use"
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
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leia também",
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
            text: "O STranslate é uma ferramenta gratuita para Windows que traduz textos selecionados e capturas por meio de serviços adicionados como plugins."
          },
          {
            type: "plain-terms",
            text: "Você aperta um atalho sobre um texto e a tradução aparece. Se o texto sai do seu PC depende do serviço escolhido."
          }
        ],
        items: [
          "Manutenção: a versão 2.0.12 saiu em 21 de novembro de 2026 e a alteração mais recente do ramo principal é de 1º de janeiro de 2027.",
          "Opções locais: MTranServer (incluído) ou o plugin do Ollama (download separado).",
          "OCR: um mecanismo WeChat OCR integrado que, segundo o projeto, funciona offline.",
          "Há também serviços online incluídos, como plugins do Google, Microsoft, DeepL e Baidu."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site, na documentação e no código-fonte, lidos em 25 de dezembro de 2026. A PromptQuorum não testou o STranslate, portanto a qualidade de tradução e OCR não foi avaliada."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o STranslate",
        content: "**Decida qual serviço recebe seu texto antes do primeiro atalho.**",
        items: [
          "O que não aparece de cara: o plugin do Ollama é um download separado, e a [lista de modelos predefinida](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) traz `qwen3.5` e duas entradas terminadas em `:cloud`. O Ollama informa que os [modelos em nuvem](https://docs.ollama.com/cloud) rodam nos servidores dele; escolha um modelo sem esse sufixo.",
          "Problema corrigido: segundo as [notas da 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12), os registros HTTP podiam guardar chaves de API e tokens em texto puro. Atualize cópias antigas e considere trocar as chaves que estejam em registros antigos.",
          "Atenção à [política de privacidade](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (em chinês, de 22 de setembro de 2025): ela diz que o app não coleta dados pessoais nem tem análise de uso, mas qualquer serviço online usado recebe seu texto mesmo assim.",
          "Alternativas: [Argos Translate](/pt/power-local-llm/argos-translate-review) como biblioteca offline ou [LibreTranslate](/pt/power-local-llm/libretranslate-review) como servidor próprio.",
          "Plugins são programas separados, inclusive da comunidade; instale apenas os de fontes em que você confia."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o STranslate?",
        content: [
          "**O STranslate é uma ferramenta de desktop para traduzir o texto que você vê na tela do Windows.** Lida com texto selecionado ou digitado, OCR de capturas e tradução sobre a imagem, lê em voz alta e salva palavras.",
          "Os serviços entram como plugins. O repositório inclui plugins de tradução, OCR, voz e vocabulário, e o site tem um [mercado de plugins](https://stranslate.zggsong.com/plugins/) oficiais e da comunidade."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Download",
        content: [
          "**O STranslate é baixado gratuitamente nas versões do projeto, com link no site.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "Instalador para Windows",
            Detalhes: "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            Item: "Versão portátil",
            Detalhes: "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            Item: "Scoop",
            Detalhes: "`scoop install extras/stranslate`, conforme o [guia de instalação](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            Item: "Site",
            Detalhes: "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            Item: "Privacidade",
            Detalhes: "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "Versão analisada: 2.0.12. O guia de instalação diz que o .NET 10 Desktop Runtime pode ser pedido no primeiro uso. Não há versão para macOS ou Linux listada."
      },
      setup: {
        id: "setup",
        title: "Como configurar o STranslate",
        content: [
          "**Instale, ative um serviço e defina o atalho.**"
        ],
        numberedItems: [
          "Baixe o instalador ou o ZIP portátil na página de versões; instale o .NET 10 Desktop Runtime se for pedido na primeira execução.",
          "Na tela de boas-vindas escolha idioma, tema, serviços e atalhos.",
          "Ative nas configurações o serviço de tradução desejado; no modo local, MTranServer ou o plugin do Ollama.",
          "Para o Ollama: instale o arquivo `.spkg` do plugin, reinicie o STranslate e rode `ollama pull qwen3.5`.",
          "Defina um atalho global e traduza texto digitado, selecionado ou capturado."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware e requisitos",
        content: [
          "**Um PC com Windows; modelos locais têm requisitos próprios.**"
        ],
        items: [
          "Windows.",
          ".NET 10 Desktop Runtime, se o app pedir.",
          "Para traduzir localmente: um MTranServer em execução ou o Ollama com um modelo baixado."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**Dois caminhos mantêm a tradução no seu computador.**"
        ],
        items: [
          "**Plugin MTranServer:** aponta para `localhost:8989`; o servidor é um programa separado que você executa.",
          "**Plugin do Ollama:** aponta para `localhost:11434`; escolha um modelo sem o sufixo `:cloud`.",
          "**Plugin compatível com OpenAI:** aponta para a OpenAI até você mudar o endereço."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**O que o projeto descreve, do texto selecionado às capturas.**"
        ],
        items: [
          "**Tradução de seleção, inclusive incremental.** Resultados de vários serviços aparecem lado a lado.",
          "**OCR de capturas e tradução de imagens.** É preciso ativar um serviço de OCR e um de tradução de imagem.",
          "**Interface HTTP local.** Outras ferramentas podem chamar o STranslate na porta 50020; o código a deixa desligada por padrão.",
          "**Prompts de IA.** Plugins de modelos grandes também podem revisar, resumir ou explicar com seus prompts.",
          "**Idiomas da interface.** O repositório tem arquivos para inglês, chinês, japonês, coreano e alguns outros; português não está entre eles."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**No dia a dia:**"
        ],
        items: [
          "**Texto selecionado:** aperte o atalho e compare vários serviços numa janela.",
          "**Captura:** selecione uma área para OCR ou traduza sobre a imagem.",
          "**Estudo:** ouça o texto e salve palavras.",
          "**Outras ferramentas:** ative a interface HTTP local na porta 50020, desligada por padrão."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Do FAQ e das notas de instalação do projeto:**"
        ],
        items: [
          "**A seleção não é capturada.** Tente rodar o STranslate como administrador (Configurações, Geral) e confira o antivírus.",
          "**A tradução de imagem não faz nada.** Ative antes um serviço de OCR e um de tradução de imagem.",
          "**Erro no OpenAI OCR com outro provedor.** Confira se a API dele é compatível com o formato de OCR da OpenAI.",
          "**Um modelo na nuvem por engano.** Entradas predefinidas que terminam em `:cloud` rodam nos servidores do Ollama."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O destino do texto depende do plugin.** Um serviço online recebe o texto ou a imagem que você envia, nos termos dele.",
          "Para uso local, o plugin MTranServer aponta para `localhost:8989` e precisa desse servidor rodando. O [plugin do Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) aponta para `localhost:11434` e exige o Ollama com um modelo baixado. O plugin compatível com OpenAI aponta para a OpenAI até você mudar o endereço."
        ],
        callouts: [
          {
            type: "note",
            text: "O código deixa a verificação automática de atualizações ligada por padrão."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites para conhecer",
        items: [
          "**Só Windows.** Não há versão para macOS ou Linux listada.",
          "**OCR offline** com o motor do WeChat: é uma afirmação do projeto.",
          "**Hardware.** Não há requisito de memória ou GPU publicado; os modelos locais têm os seus.",
          "**Estabilidade.** Relatos abertos de usuários citam travamentos e uma janela em branco em máquina virtual; veja a [lista de issues](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Aplicativo",
          "Roda em",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Roda em": "Navegadores, iOS, Android",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Traduz páginas, PDFs e legendas no navegador"
          },
          {
            Aplicativo: "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            "Roda em": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Biblioteca de tradução offline com pacotes de idioma"
          },
          {
            Aplicativo: "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Roda em": "Servidor próprio",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Página web e API sobre o Argos Translate"
          }
        ],
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O STranslate é gratuito?",
            a: "Sim. O código é MIT e não há plano pago listado; serviços online podem cobrar pelas próprias chaves de API."
          },
          {
            q: "Funciona no Mac?",
            a: "Não há versão para Mac listada. O site o descreve como ferramenta para Windows."
          },
          {
            q: "Qual servidor local ele suporta de fábrica?",
            a: "MTranServer. O plugin está no repositório principal; o servidor é um programa separado que você executa."
          },
          {
            q: "Como relato um problema?",
            a: "Pelas [issues do GitHub](https://github.com/STranslate/STranslate/issues); a documentação pede para esconder chaves de API em capturas e registros."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O STranslate serve a usuários de Windows que querem uma ferramenta por atalho para traduzir textos e capturas e topam configurar os serviços. Com MTranServer ou um modelo do Ollama que não seja de nuvem, ele pode ficar local, mas essa escolha é sua. Em macOS ou Linux é preciso outra ferramenta."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do STranslate](https://stranslate.zggsong.com) — recursos, documentação e mercado de plugins, consultado em 25 de dezembro de 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — licença, código e política de privacidade, consultado em 25 de dezembro de 2026.",
          "[Versão 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — arquivos e mudanças, publicada em 21 de novembro de 2026.",
          "[Plugin do Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — configuração e padrões, consultado em 25 de dezembro de 2026.",
          "[Documentação do Ollama Cloud](https://docs.ollama.com/cloud) — onde rodam os modelos em nuvem, consultada em 25 de dezembro de 2026.",
          "[Primeiros passos](https://stranslate.zggsong.com/docs/getting-started/) e [FAQ](https://stranslate.zggsong.com/docs/faq/) — instalação e soluções."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Apps de tradução local comparados](/pt/power-local-llm/local-ai-translation-apps-compared) — ferramentas lado a lado.",
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review) — tradução bilíngue no navegador.",
          "[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — biblioteca de tradução offline.",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — seu próprio servidor de tradução.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "STranslateレビュー：画面の文字をすぐ翻訳",
    seoTitle: "STranslateレビュー：ローカルもオンラインも翻訳",
    intro: "STranslateは、独自の[公式サイト](https://stranslate.zggsong.com)を持つMITライセンスの無料Windows向け翻訳・OCRツールです。文字を選択するか画面の一部を取り込むと、複数サービスの結果を並べて読めます。この記事は2026年12月25日に読んだ公式サイト、ドキュメント、ソースコード、プラグインのリポジトリに基づきます。",
    metaDescription: "STranslateはWindowsで選択した文字やスクリーンショットを翻訳し、複数サービスを並べて表示。MTranServerやOllamaでローカル利用も可能な無料ツール。",
    twitterDescription: "STranslateレビュー：Windows向けの無料翻訳・OCR。複数サービスの並列表示、ローカル利用、設定手順と対処法。",
    audience: "選択した文字やスクリーンショットを翻訳したく、どの部分が自分のPCで動くか知りたいWindowsユーザー。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "STranslate レビュー",
    targetKeywords: [
      "STranslate レビュー",
      "stranslate ollama",
      "stranslate ダウンロード",
      "stranslate オフライン ocr",
      "stranslate windows 翻訳",
      "stranslate ローカル翻訳",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**プロジェクトによると、STranslateはWindowsで選択した文字やスクリーンショットをショートカット1つで翻訳し、複数サービスの結果を並べて表示します。** ローカルのMTranServerやOllamaのモデルも使えますが、オンラインサービスも含まれるため、個人的な文章を選ぶ前にどれが有効かを確認してください。",
    quickAnswerTop: {
      ja: {
        question: "STranslateは文章をクラウドに送らずに翻訳できますか？",
        answer: "そのように設定すれば可能です。STranslateは複数のサービスを同時に呼び出せます。ローカル利用向けにリポジトリはローカルMTranServer用プラグインを含み、別配布のOllamaプラグインは既定で自分のPCを指します。",
        bullets: [
          "Windows専用。インストーラーとポータブルZIP。",
          "無料、MITライセンス。",
          "バージョン2.0.12、リポジトリの最終変更は2027年1月1日。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な答え",
        anchor: "quick-answer"
      },
      {
        label: "STranslateを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "STranslateとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "STranslateのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェアと環境",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "知っておきたい制限",
        anchor: "who-should-not-use"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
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
            text: "STranslateは、プラグインで追加したサービスを使って選択文字やスクリーンショットを翻訳する無料のWindowsツールです。"
          },
          {
            type: "plain-terms",
            text: "文字の上でショートカットを押すと翻訳が表示されます。文字がPCの外に出るかは選んだサービスで決まります。"
          }
        ],
        items: [
          "更新状況：バージョン2.0.12は2026年11月21日公開、メインブランチの最新変更は2027年1月1日です。",
          "ローカルの選択肢：MTranServer（同梱）またはOllamaプラグイン（別途ダウンロード）。",
          "OCR：内蔵のWeChat OCRエンジン。プロジェクトによればオフラインで動きます。",
          "Google、Microsoft、DeepL、Baiduなどのオンラインサービス用プラグインも含まれます。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式サイト、ドキュメント、ソースコードを2026年12月25日に確認した内容です。PromptQuorumはSTranslateを実機で試していないため、翻訳やOCRの精度は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "STranslateを入れる前に",
        content: "**最初にショートカットを使う前に、どのサービスが文章を受け取るか決めてください。**",
        items: [
          "最初は目立たない点：Ollamaプラグインは別途ダウンロードが必要で、[初期モデル一覧](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs)には`qwen3.5`と、末尾が`:cloud`の項目が2つあります。Ollamaによれば[クラウドモデル](https://docs.ollama.com/cloud)はOllama側のサーバーで動くため、この接尾辞のないモデルを選んでください。",
          "修正済みの問題：[2.0.12のリリースノート](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)によると、HTTPログにAPIキーやアクセストークンが平文で残る可能性がありました。古い版は更新し、古いログに残ったキーは交換を検討してください。",
          "[プライバシーポリシー](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)（中国語、2025年9月22日付）に注意：アプリは個人情報を収集せず解析も含まないとしていますが、使ったオンライン翻訳サービスには文章が届きます。",
          "代替：オフラインライブラリなら[Argos Translate](/ja/power-local-llm/argos-translate-review)、自前サーバーなら[LibreTranslate](/ja/power-local-llm/libretranslate-review)。",
          "プラグインはコミュニティ製を含む別プログラムです。信頼できる配布元のものだけを入れてください。"
        ]
      },
      overview: {
        id: "what-is",
        title: "STranslateとは",
        content: [
          "**STranslateはWindowsの画面に表示された文章を調べて翻訳するデスクトップツールです。** 選択文字や入力文字、スクリーンショットのOCR、画像上への翻訳表示に対応し、読み上げや単語保存もできます。",
          "サービスはプラグインで追加します。リポジトリには翻訳、OCR、音声、単語帳のプラグインがあり、サイトには公式とコミュニティ製の[プラグイン市場](https://stranslate.zggsong.com/plugins/)があります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**STranslateは、公式サイトからリンクされたプロジェクトのリリースで無料配布されています。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "Windowsインストーラー",
            "内容": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "項目": "ポータブル版",
            "内容": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "項目": "Scoop",
            "内容": "`scoop install extras/stranslate`（[インストール手順](https://stranslate.zggsong.com/docs/install/)による）"
          },
          {
            "項目": "公式サイト",
            "内容": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "項目": "プライバシー",
            "内容": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "項目": "ソースコード",
            "内容": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "確認した版は2.0.12です。インストール手順によると、初回起動時に.NET 10 Desktop Runtimeを求められる場合があります。macOS版やLinux版は掲載されていません。"
      },
      setup: {
        id: "setup",
        title: "STranslateのセットアップ手順",
        content: [
          "**インストールし、サービスを有効にして、ショートカットを設定します。**"
        ],
        numberedItems: [
          "リリースページからインストーラーかポータブルZIPを入手し、初回に求められたら.NET 10 Desktop Runtimeを入れます。",
          "ようこそ画面で言語、テーマ、サービス、ショートカットを選びます。",
          "設定で使う翻訳サービスを有効にします。ローカルならMTranServerかOllamaプラグインです。",
          "Ollamaの場合：プラグインの `.spkg` を入れ、STranslateを再起動して `ollama pull qwen3.5` を実行します。",
          "グローバルショートカットを設定し、入力・選択・取り込んだ文字を翻訳します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "必要なハードウェアと環境",
        content: [
          "**Windows PCが必要です。ローカルモデルには別途要件があります。**"
        ],
        items: [
          "Windows。",
          "アプリに求められた場合は.NET 10 Desktop Runtime。",
          "ローカル翻訳には、起動中のMTranServer、またはモデルを取得済みのOllama。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**翻訳を自分のPC内に保つ方法は2つです。**"
        ],
        items: [
          "**MTranServerプラグイン：** `localhost:8989` を指します。サーバーは自分で動かす別プログラムです。",
          "**Ollamaプラグイン：** `localhost:11434` を指します。`:cloud` が付かないモデルを選んでください。",
          "**OpenAI互換プラグイン：** アドレスを変えるまでOpenAIを指します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**選択文字からスクリーンショットまで、プロジェクトが説明する内容です。**"
        ],
        items: [
          "**選択翻訳と追加翻訳。** 複数サービスの結果が並んで表示されます。",
          "**スクリーンショットOCRと画像翻訳。** OCRサービスと画像翻訳サービスを有効にする必要があります。",
          "**ローカルHTTPインターフェース。** 他のツールがポート50020で呼び出せます。ソース上、初期状態はオフです。",
          "**AIプロンプト。** 大規模モデル用プラグインでは、独自のプロンプトで推敲、要約、解説もできます。",
          "**画面の言語。** リポジトリには日本語、韓国語、英語、中国語などの言語ファイルがあり、日本語のメニューで使えます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: [
          "**日常の使い方：**"
        ],
        items: [
          "**選択した文字：** ショートカットを押し、1つの画面で複数サービスを比べます。",
          "**スクリーンショット：** 範囲を取り込んでOCR、または画像上で翻訳します。",
          "**学習：** 読み上げと単語の保存。",
          "**他ツール連携：** ポート50020のローカルHTTP機能を有効にします（既定はオフ）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**プロジェクトのFAQと導入メモより：**"
        ],
        items: [
          "**選択した文字が取れない。** 管理者として起動（設定、一般）し、ウイルス対策ソフトを確認します。",
          "**画像翻訳が動かない。** 先にOCRサービスと画像翻訳サービスを有効にします。",
          "**他社APIでOpenAI OCRがエラー。** そのAPIがOpenAIのOCR形式に対応するか確認します。",
          "**うっかりクラウドモデル。** `:cloud` で終わる候補はOllamaのサーバーで実行されます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**文章の行き先はプラグインで決まります。** オンラインサービスには、送った文章や画像がそのサービスの規約に基づいて届きます。",
          "ローカル利用では、MTranServerプラグインは`localhost:8989`を指し、サーバーを別に起動する必要があります。[Ollamaプラグイン](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama)は`localhost:11434`を指し、モデルを取得したOllamaが必要です。同梱のOpenAI互換プラグインは、アドレスを変えるまでOpenAIを指します。"
        ],
        callouts: [
          {
            type: "note",
            text: "ソースコードでは自動更新確認が初期状態で有効です。"
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "知っておきたい制限",
        items: [
          "**Windows専用。** macOS版やLinux版は掲載されていません。",
          "**WeChat OCRのオフライン動作**はプロジェクトの説明です。",
          "**ハードウェア。** メモリやGPUの要件は公開されておらず、ローカルモデルはそれぞれの要件があります。",
          "**安定性。** 利用者の未解決の報告に、フリーズや仮想マシンでの白画面があります。[Issue一覧](https://github.com/STranslate/STranslate/issues)を参照。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応環境": "ブラウザー、iOS、Android",
            "価格・ライセンス": "フリーミアム / 非公開ソース",
            "主な違い": "ブラウザー内でウェブページ、PDF、字幕を翻訳"
          },
          {
            "アプリ": "[Argos Translate](/ja/power-local-llm/argos-translate-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "言語パッケージを取得して使うオフライン翻訳ライブラリ"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応環境": "自前サーバー",
            "価格・ライセンス": "無料 / AGPL-3.0",
            "主な違い": "Argos Translateを土台にしたウェブ画面とAPI"
          }
        ],
        note: "対応環境と価格は各ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "STranslateは無料ですか？",
            a: "はい。コードはMITライセンスで有料プランの記載はありません。オンラインサービスはAPIキーに課金する場合があります。"
          },
          {
            q: "Macで使えますか？",
            a: "Mac版の掲載はありません。サイトはWindows向けのツールとして説明しています。"
          },
          {
            q: "標準で対応するローカルサーバーは？",
            a: "MTranServerです。プラグインは本体のリポジトリにあり、サーバーは自分で動かす別プログラムです。"
          },
          {
            q: "不具合はどう報告しますか？",
            a: "[GitHubのIssue](https://github.com/STranslate/STranslate/issues)で受け付けています。ドキュメントは画像やログのAPIキーを隠すよう求めています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "STranslateは、ショートカットで文章やスクリーンショットを翻訳したく、サービスの設定も自分で行えるWindowsユーザーに向きます。MTranServerやクラウドでないOllamaモデルを使えばローカルで完結できますが、それは利用者の選択です。macOSやLinuxでは別のツールが必要です。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[STranslate公式サイト](https://stranslate.zggsong.com) — 機能、ドキュメント、プラグイン市場。2026年12月25日確認。",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — ライセンス、ソース、プライバシーポリシー。2026年12月25日確認。",
          "[リリース2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — 配布ファイルと変更点。2026年11月21日公開。",
          "[Ollamaプラグイン](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — 設定と初期値。2026年12月25日確認。",
          "[Ollama Cloudのドキュメント](https://docs.ollama.com/cloud) — クラウドモデルの実行場所。2026年12月25日確認。",
          "[クイックスタート](https://stranslate.zggsong.com/docs/getting-started/)と[FAQ](https://stranslate.zggsong.com/docs/faq/) — 設定と対処法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカル翻訳アプリの比較](/ja/power-local-llm/local-ai-translation-apps-compared) — 翻訳ツールを並べて比較。",
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review) — ブラウザーでの対訳翻訳。",
          "[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review) — オフライン翻訳ライブラリ。",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — 自分で立てる翻訳サーバー。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "STranslate 评测：屏幕上的文字即划即译",
    seoTitle: "STranslate 评测：本地或在线翻译屏幕文字",
    intro: "STranslate是一款采用MIT许可证的免费Windows翻译与OCR工具，拥有自己的[官方网站](https://stranslate.zggsong.com)。选中文字或截取屏幕区域，即可并排查看多个服务的结果。",
    metaDescription: "STranslate 在 Windows 上翻译划词和截图，多个服务并排显示，支持本地 MTranServer 或 Ollama，免费开源（MIT）。含安装步骤与常见问题。",
    twitterDescription: "STranslate 评测：Windows 免费翻译与 OCR 工具，多服务并排、本地方案、安装步骤与常见问题处理。",
    audience: "需要翻译选中文字或截图、并想了解哪些部分在自己电脑上运行的Windows用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "STranslate评测",
    targetKeywords: [
      "STranslate评测",
      "stranslate ollama",
      "stranslate下载",
      "stranslate离线ocr",
      "stranslate windows翻译",
      "stranslate本地翻译",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**据项目介绍，STranslate 在 Windows 上用一个快捷键翻译划选文字和截图，并把多个服务的结果并排显示。** 它可以使用本地 MTranServer 或 Ollama 模型，但也自带在线服务，因此划选隐私内容前请确认启用的是哪一个。",
    quickAnswerTop: {
      zh: {
        question: "STranslate能否不把文本发到云端就完成翻译？",
        answer: "可以，前提是这样配置。STranslate 能同时调用多个服务；本地使用方面，仓库提供本地 MTranServer 插件，另有 Ollama 插件默认指向你自己的电脑。",
        bullets: [
          "仅支持Windows；安装版和便携版ZIP。",
          "免费，MIT许可证。",
          "版本2.0.12，仓库最近一次改动为2026年12月9日。"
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
        label: "安装 STranslate 之前",
        anchor: "before-you-install"
      },
      {
        label: "STranslate 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 STranslate",
        anchor: "setup"
      },
      {
        label: "硬件与环境要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "需要了解的限制",
        anchor: "who-should-not-use"
      },
      {
        label: "同类工具与替代方案",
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
        label: "来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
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
            text: "STranslate是一款免费的Windows工具，通过插件形式的服务翻译选中文字和截图。"
          },
          {
            type: "plain-terms",
            text: "在文字上按下快捷键即可看到译文。文字是否离开电脑，取决于您选择的服务。"
          }
        ],
        items: [
          "维护情况：2.0.12版于2026年11月21日发布，主分支最新改动为2026年12月9日，因此无需停更警告。",
          "本地方案：MTranServer（自带）或Ollama插件（另行下载）。",
          "OCR：内置微信OCR引擎，项目称可离线使用。",
          "同时自带联网服务插件，包括Google、Microsoft、DeepL和百度。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据官网、文档和源代码，阅读日期2026年12月25日。PromptQuorum 未实际测试 STranslate，因此不评价翻译与 OCR 质量。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 STranslate 之前",
        content: "**在第一次按快捷键前，先决定哪个服务接收您的文本。**",
        items: [
          "容易忽略：Ollama插件需另行下载，其[预设模型列表](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs)包含`qwen3.5`以及两个以`:cloud`结尾的条目。Ollama说明[云端模型](https://docs.ollama.com/cloud)在其服务器上运行，请选择不带该后缀的模型。",
          "已修复问题：据[2.0.12发布说明](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)，HTTP日志曾可能以明文记录API密钥和访问令牌。请更新旧版本，并考虑更换旧日志中出现过的密钥。",
          "请留意[隐私政策](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)（中文，2025年9月22日）：其称软件不收集个人信息、不含分析功能，但您使用的任何联网翻译服务仍会收到文本。",
          "替代方案：需要离线库可用[Argos Translate](/zh/power-local-llm/argos-translate-review)，需要自建服务器可用[LibreTranslate](/zh/power-local-llm/libretranslate-review)。",
          "插件是独立程序，含社区作品；只安装来源可信的插件。"
        ]
      },
      overview: {
        id: "what-is",
        title: "STranslate 是什么？",
        content: [
          "**STranslate是用于查阅和翻译Windows屏幕文字的桌面工具。** 支持划词、输入、截图OCR和图上翻译，还能朗读并收藏生词。",
          "服务以插件方式添加。仓库内含翻译、OCR、语音和生词本插件，官网还有包含官方与社区插件的[插件市场](https://stranslate.zggsong.com/plugins/)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**STranslate可从项目发布页免费下载，官网提供链接。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "Windows安装版",
            "说明": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "项目": "Windows便携版",
            "说明": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "项目": "Scoop",
            "说明": "`scoop install extras/stranslate`（见[安装说明](https://stranslate.zggsong.com/docs/install/)）"
          },
          {
            "项目": "官网",
            "说明": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "项目": "隐私政策",
            "说明": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "项目": "源代码",
            "说明": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "本文对应版本2.0.12。安装说明称首次启动时可能要求安装.NET 10 Desktop Runtime。未列出macOS或Linux版本。"
      },
      setup: {
        id: "setup",
        title: "如何设置 STranslate",
        content: [
          "**安装、启用服务、设置快捷键。**"
        ],
        numberedItems: [
          "从发布页下载安装版或便携版 ZIP；首次启动如有提示，安装 .NET 10 Desktop Runtime。",
          "在欢迎界面选择语言、主题、常用服务和快捷键。",
          "在设置中启用需要的翻译服务；本地使用选 MTranServer 或 Ollama 插件。",
          "使用 Ollama：安装插件的 `.spkg` 文件，重启 STranslate，并执行 `ollama pull qwen3.5`。",
          "设置全局热键，翻译输入、划选或截取的文字。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件与环境要求",
        content: [
          "**需要一台 Windows 电脑，本地模型另有要求。**"
        ],
        items: [
          "Windows。",
          "应用提示时安装 .NET 10 Desktop Runtime。",
          "本地翻译需运行中的 MTranServer，或已拉取模型的 Ollama。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**两种方式可让翻译留在本机。**"
        ],
        items: [
          "**MTranServer 插件：** 指向 `localhost:8989`，服务器是需自行运行的独立程序。",
          "**Ollama 插件：** 指向 `localhost:11434`，请选不带 `:cloud` 后缀的模型。",
          "**OpenAI 兼容插件：** 在你修改地址前指向 OpenAI。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**从划词到截图，以下是项目描述的功能。**"
        ],
        items: [
          "**划词与增量翻译。** 多个服务的结果并排显示。",
          "**截图OCR与图片翻译。** 需启用一个OCR服务和一个图片翻译服务。",
          "**本地HTTP接口。** 其他工具可通过50020端口调用；源代码中默认关闭。",
          "**AI提示词。** 大模型插件可按自定义提示词润色、总结或解释文本。",
          "**界面语言。** 仓库含简体中文、繁体中文、英文、日文、韩文等语言文件。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**日常用法：**"
        ],
        items: [
          "**划词：** 按快捷键，在同一窗口对比多个服务。",
          "**截图：** 框选区域做 OCR，或直接在图片上翻译。",
          "**学习：** 朗读文字并保存生词。",
          "**与其他工具配合：** 启用 50020 端口的本地 HTTP 接口（默认关闭）。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**来自项目常见问题与安装说明：**"
        ],
        items: [
          "**取不到划选文字。** 尝试以管理员权限启动（设置、常规），并检查杀毒软件。",
          "**图片翻译没反应。** 先启用 OCR 服务和图片翻译服务。",
          "**用其他厂商 API 时 OpenAI OCR 报错。** 确认其接口兼容 OpenAI OCR 格式。",
          "**误用云端模型。** 以 `:cloud` 结尾的预设项在 Ollama 服务器上运行。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**文本去向取决于插件。** 联网服务会按其自身条款接收您发送的文字或图片。",
          "本地使用时，MTranServer插件指向`localhost:8989`，需另行运行该服务器。[Ollama插件](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama)指向`localhost:11434`，需要已拉取模型的Ollama。自带的OpenAI兼容插件在您修改地址前指向OpenAI。"
        ],
        callouts: [
          {
            type: "note",
            text: "源代码默认开启自动检查更新。"
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "需要了解的限制",
        items: [
          "**仅限 Windows。** 未列出 macOS 或 Linux 版本。",
          "**微信 OCR 离线可用**是项目方的说法。",
          "**硬件。** 未公布内存或 GPU 要求，本地模型有各自的需求。",
          "**稳定性。** 用户的未解决反馈包括卡死和虚拟机中窗口空白，见[问题列表](https://github.com/STranslate/STranslate/issues)。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "同类工具与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "运行平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "运行平台": "浏览器、iOS、Android",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "在浏览器内翻译网页、PDF和字幕"
          },
          {
            "应用": "[Argos Translate](/zh/power-local-llm/argos-translate-review)",
            "运行平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "下载语言包后离线使用的翻译库"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "运行平台": "自建服务器",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "基于Argos Translate的网页与API"
          }
        ],
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "STranslate免费吗？",
            a: "免费。代码采用MIT许可证，未列出付费方案；联网服务可能对其API密钥收费。"
          },
          {
            q: "能在Mac上运行吗？",
            a: "未列出Mac版本。官网将其描述为Windows工具。"
          },
          {
            q: "默认支持哪种本地服务器？",
            a: "MTranServer。插件在主仓库中，服务器是需要您自行运行的独立程序。"
          },
          {
            q: "如何反馈问题？",
            a: "通过[GitHub Issues](https://github.com/STranslate/STranslate/issues)；文档提醒在截图和日志中隐藏API密钥。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "STranslate适合想用快捷键翻译文字和截图、并愿意自行配置服务的Windows用户。使用MTranServer或非云端的Ollama模型即可保持本地，但这需要您主动选择。macOS或Linux用户需要其他工具。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[STranslate官网](https://stranslate.zggsong.com) — 功能、文档与插件市场，2026年12月25日查阅。",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — 许可证、源代码与隐私政策，2026年12月25日查阅。",
          "[2.0.12版发布页](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — 文件与更新说明，2026年11月21日发布。",
          "[Ollama插件](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — 设置与默认值，2026年12月25日查阅。",
          "[Ollama Cloud文档](https://docs.ollama.com/cloud) — 云端模型在何处运行，2026年12月25日查阅。",
          "[快速开始](https://stranslate.zggsong.com/docs/getting-started/)与[常见问题](https://stranslate.zggsong.com/docs/faq/)——设置与解决办法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[本地翻译应用对比](/zh/power-local-llm/local-ai-translation-apps-compared) — 并排比较翻译工具。",
          "[Immersive Translate评测](/zh/power-local-llm/immersive-translate-review) — 浏览器内双语翻译。",
          "[Argos Translate评测](/zh/power-local-llm/argos-translate-review) — 离线翻译库。",
          "[LibreTranslate评测](/zh/power-local-llm/libretranslate-review) — 自建翻译服务器。",
          "[本地LLM软件目录](/zh/directory) — 完整的本地AI工具目录。"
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
    title: "مراجعة STranslate: ترجم النص الظاهر على شاشتك",
    seoTitle: "مراجعة STranslate: ترجمة محلية أو عبر الإنترنت",
    intro: "STranslate أداة مجانية للترجمة والتعرف الضوئي على الحروف لنظام Windows برخصة MIT ولها [موقع رسمي](https://stranslate.zggsong.com) خاص. تحدد نصًا أو تلتقط جزءًا من الشاشة فتظهر نتائج عدة خدمات جنبًا إلى جنب.",
    metaDescription: "يترجم STranslate النص المحدد ولقطات الشاشة على Windows مع عدة خدمات جنبًا إلى جنب، ومنها MTranServer أو Ollama محليًا. مجاني (MIT).",
    twitterDescription: "مراجعة STranslate: ترجمة وOCR مجانيان على Windows، وعدة خدمات جنبًا إلى جنب، وخيارات محلية، والإعداد والحلول.",
    audience: "مستخدمو Windows الذين يترجمون نصوصًا أو لقطات شاشة ويريدون معرفة ما يعمل على أجهزتهم.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة STranslate",
    targetKeywords: [
      "مراجعة STranslate",
      "stranslate ollama",
      "تحميل stranslate",
      "stranslate ocr بدون إنترنت",
      "مترجم ويندوز stranslate",
      "ترجمة محلية stranslate",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**وفق المشروع، يترجم STranslate على Windows النص المحدد ولقطات الشاشة باختصار واحد ويعرض نتائج عدة خدمات جنبًا إلى جنب.** يمكنه استخدام MTranServer محلي أو نموذج Ollama، لكنه يتضمن خدمات عبر الإنترنت أيضًا، فتحقق من الخدمة المفعّلة قبل تحديد نص خاص.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع STranslate الترجمة دون إرسال النص إلى السحابة؟",
        answer: "نعم إن ضبطته كذلك. يستطيع STranslate استدعاء عدة خدمات معًا، وللاستخدام المحلي يوفّر المستودع إضافة لخادم MTranServer محلي، كما تشير إضافة Ollama المنفصلة إلى جهازك افتراضيًا.",
        bullets: [
          "Windows فقط؛ مثبّت وملف ZIP محمول.",
          "مجاني برخصة MIT.",
          "الإصدار 2.0.12، وآخر تغيير في المستودع في 1 يناير 2027."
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
        label: "قبل تثبيت STranslate",
        anchor: "before-you-install"
      },
      {
        label: "ما هو STranslate؟",
        anchor: "what-is"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد STranslate",
        anchor: "setup"
      },
      {
        label: "العتاد والمتطلبات",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أهم الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "حدود ينبغي معرفتها",
        anchor: "who-should-not-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
        anchor: "faq"
      },
      {
        label: "الحكم",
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
            text: "STranslate أداة مجانية لنظام Windows تترجم النص المحدد ولقطات الشاشة عبر خدمات تضاف كإضافات."
          },
          {
            type: "plain-terms",
            text: "تضغط اختصارًا على نص فتظهر الترجمة. ومغادرة النص جهازك من عدمها تتوقف على الخدمة المختارة."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 2.0.12 في 21 نوفمبر 2026 وأحدث تغيير في الفرع الرئيسي في 1 يناير 2027.",
          "خيارات محلية: MTranServer (مرفق) أو إضافة Ollama (تنزيل منفصل).",
          "التعرف الضوئي: محرك WeChat OCR مدمج يعمل دون اتصال بحسب المشروع.",
          "وتُرفق خدمات عبر الإنترنت أيضًا، منها إضافات Google وMicrosoft وDeepL وBaidu."
        ],
        callouts: [
          {
            type: "note",
            text: "يستند هذا إلى الموقع والتوثيق والشيفرة، وقُرئت في 25 ديسمبر 2026. لم تختبر PromptQuorum أداة STranslate عملياً، لذا لا تقيّم جودة الترجمة أو التعرف الضوئي."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت STranslate",
        content: "**حدد قبل أول اختصار أي خدمة ستستلم نصك.**",
        items: [
          "ما لا يظهر أولًا: إضافة Ollama تنزيل منفصل، و[قائمة نماذجها المضبوطة مسبقًا](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) تضم `qwen3.5` ومدخلين ينتهيان بـ `:cloud`. ويوضح Ollama أن [النماذج السحابية](https://docs.ollama.com/cloud) تعمل على خوادمه، فاختر نموذجًا بلا هذه اللاحقة.",
          "مشكلة أُصلحت: بحسب [ملاحظات الإصدار 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) كان بإمكان سجلات HTTP تخزين مفاتيح API ورموز الوصول نصًا صريحًا. حدّث النسخ القديمة وفكّر في استبدال المفاتيح الواردة في السجلات القديمة.",
          "انتبه إلى [سياسة الخصوصية](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (بالصينية، بتاريخ 22 سبتمبر 2025): تقول إن التطبيق لا يجمع بيانات شخصية ولا يتضمن تحليلات، لكن أي خدمة ترجمة عبر الإنترنت تستخدمها تستلم نصك.",
          "البدائل: [Argos Translate](/ar/power-local-llm/argos-translate-review) كمكتبة دون اتصال، أو [LibreTranslate](/ar/power-local-llm/libretranslate-review) كخادم تستضيفه بنفسك.",
          "الإضافات برامج منفصلة وبعضها من المجتمع؛ ثبّت ما تثق بمصدره فقط."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو STranslate؟",
        content: [
          "**STranslate أداة سطح مكتب للبحث في النص الظاهر على شاشة Windows وترجمته.** تتعامل مع النص المحدد أو المكتوب، والتعرف الضوئي على اللقطات، والترجمة فوق الصورة، وتقرأ بصوت عالٍ وتحفظ الكلمات.",
          "تضاف الخدمات كإضافات. يضم المستودع إضافات للترجمة والتعرف الضوئي والصوت والمفردات، وفي الموقع [متجر إضافات](https://stranslate.zggsong.com/plugins/) رسمية ومجتمعية."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**يمكن تنزيل STranslate مجانًا من إصدارات المشروع التي يرتبط بها موقعه.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
          {
            "البند": "مثبّت Windows",
            "التفاصيل": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "البند": "النسخة المحمولة",
            "التفاصيل": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "البند": "Scoop",
            "التفاصيل": "`scoop install extras/stranslate` بحسب [دليل التثبيت](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "الإصدار المراجَع 2.0.12. يذكر دليل التثبيت أنه قد يُطلب .NET 10 Desktop Runtime عند أول تشغيل. لا تظهر نسخة لنظام macOS أو Linux."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد STranslate",
        content: [
          "**ثبّت وفعّل خدمة واضبط الاختصار.**"
        ],
        numberedItems: [
          "نزّل المثبّت أو ملف ZIP المحمول من صفحة الإصدارات، وثبّت ‎.NET 10 Desktop Runtime إن طُلب عند أول تشغيل.",
          "في شاشة الترحيب اختر اللغة والمظهر والخدمات والاختصارات.",
          "فعّل في الإعدادات خدمة الترجمة المطلوبة، وللمحلي MTranServer أو إضافة Ollama.",
          "لـ Ollama: ثبّت ملف `.spkg` للإضافة وأعد تشغيل STranslate ونفّذ `ollama pull qwen3.5`.",
          "اضبط اختصارًا عامًا ثم ترجم النص المكتوب أو المحدد أو الملتقط."
        ]
      },
      requirements: {
        id: "requirements",
        title: "العتاد والمتطلبات",
        content: [
          "**يلزم حاسوب Windows، وللنماذج المحلية متطلباتها.**"
        ],
        items: [
          "Windows.",
          "‎.NET 10 Desktop Runtime إن طلبه التطبيق.",
          "للترجمة المحلية: خادم MTranServer يعمل أو Ollama مع نموذج منزّل."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**طريقان يُبقيان الترجمة على جهازك.**"
        ],
        items: [
          "**إضافة MTranServer:** تشير إلى `localhost:8989`، والخادم برنامج منفصل تشغّله أنت.",
          "**إضافة Ollama:** تشير إلى `localhost:11434`، فاختر نموذجًا دون اللاحقة `:cloud`.",
          "**الإضافة المتوافقة مع OpenAI:** تشير إلى OpenAI حتى تغيّر العنوان."
        ]
      },
      features: {
        id: "key-features",
        title: "أهم الميزات",
        content: [
          "**ما يصفه المشروع، من النص المحدد إلى لقطات الشاشة.**"
        ],
        items: [
          "**ترجمة التحديد والترجمة التراكمية.** تظهر نتائج عدة خدمات جنبًا إلى جنب.",
          "**التعرف الضوئي على اللقطات وترجمة الصور.** يلزم تفعيل خدمة OCR وخدمة ترجمة صور.",
          "**واجهة HTTP محلية.** يمكن لأدوات أخرى استدعاء STranslate على المنفذ 50020، وهي متوقفة افتراضيًا في الشيفرة.",
          "**أوامر الذكاء الاصطناعي.** يمكن لإضافات النماذج الكبيرة التنقيح أو التلخيص أو الشرح بأوامرك.",
          "**لغات الواجهة.** يضم المستودع ملفات للإنجليزية والصينية واليابانية والكورية وغيرها، ولا توجد العربية بينها."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**في الاستخدام اليومي:**"
        ],
        items: [
          "**النص المحدد:** اضغط الاختصار وقارن عدة خدمات في نافذة واحدة.",
          "**لقطة الشاشة:** حدّد منطقة لقراءة النص أو ترجم فوق الصورة.",
          "**التعلم:** استمع إلى النص واحفظ الكلمات.",
          "**أدوات أخرى:** فعّل واجهة HTTP المحلية على المنفذ 50020، وهي مغلقة افتراضيًا."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**من الأسئلة الشائعة وملاحظات التثبيت:**"
        ],
        items: [
          "**لا يُلتقط النص المحدد.** جرّب تشغيل STranslate بصلاحيات المسؤول (الإعدادات، عام) وتحقق من مضاد الفيروسات.",
          "**ترجمة الصور لا تعمل.** فعّل أولًا خدمة OCR وخدمة ترجمة الصور.",
          "**خطأ OpenAI OCR مع مزود آخر.** تأكد من توافق واجهته مع صيغة OCR في OpenAI.",
          "**نموذج سحابي دون قصد.** الخيارات المنتهية بـ `:cloud` تعمل على خوادم Ollama."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وجهة النص تتوقف على الإضافة.** تستلم الخدمة عبر الإنترنت النص أو الصورة التي ترسلها وفق شروطها.",
          "للاستخدام المحلي تشير إضافة MTranServer إلى `localhost:8989` وتحتاج إلى تشغيل الخادم بشكل منفصل. وتشير [إضافة Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) إلى `localhost:11434` وتتطلب Ollama مع نموذج مُنزّل. أما الإضافة المتوافقة مع OpenAI فتشير إلى OpenAI حتى تغيّر العنوان."
        ],
        callouts: [
          {
            type: "note",
            text: "الشيفرة تفعّل التحقق التلقائي من التحديثات افتراضيًا."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "حدود ينبغي معرفتها",
        items: [
          "**Windows فقط.** لا توجد نسخة مذكورة لـ macOS أو Linux.",
          "**OCR دون اتصال** بمحرك WeChat هو قول المشروع.",
          "**العتاد.** لم تُنشر متطلبات ذاكرة أو بطاقة رسوميات، وللنماذج المحلية متطلباتها.",
          "**الاستقرار.** تذكر بلاغات مفتوحة من المستخدمين تجمدًا ونافذة فارغة في آلة افتراضية؛ انظر [قائمة المشكلات](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "يعمل على",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "يعمل على": "المتصفحات، iOS، Android",
            "السعر / الترخيص": "مجاني مع مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "يترجم صفحات الويب وPDF والترجمات داخل المتصفح"
          },
          {
            "التطبيق": "[Argos Translate](/ar/power-local-llm/argos-translate-review)",
            "يعمل على": "Mac، Windows، Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مكتبة ترجمة دون اتصال بحزم لغات قابلة للتنزيل"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "يعمل على": "خادم ذاتي الاستضافة",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "صفحة ويب وAPI مبنية على Argos Translate"
          }
        ],
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل STranslate مجاني؟",
            a: "نعم. الشيفرة برخصة MIT ولا توجد خطة مدفوعة مذكورة؛ وقد تتقاضى الخدمات عبر الإنترنت رسوم مفاتيح API."
          },
          {
            q: "هل يعمل على Mac؟",
            a: "لا توجد نسخة لنظام Mac. ويصفه الموقع بأنه أداة لنظام Windows."
          },
          {
            q: "ما الخادم المحلي المدعوم افتراضيًا؟",
            a: "MTranServer. الإضافة في المستودع الرئيسي، أما الخادم فبرنامج منفصل تشغّله بنفسك."
          },
          {
            q: "كيف أبلغ عن مشكلة؟",
            a: "عبر [مشكلات GitHub](https://github.com/STranslate/STranslate/issues)؛ ويطلب التوثيق إخفاء مفاتيح API في اللقطات والسجلات."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "يناسب STranslate مستخدمي Windows الذين يريدون أداة باختصارات لترجمة النصوص واللقطات ويقبلون إعداد الخدمات بأنفسهم. ومع MTranServer أو نموذج Ollama غير سحابي يمكن أن يبقى محليًا، لكن هذا اختيارك. أما على macOS أو Linux فتحتاج إلى أداة أخرى."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع STranslate](https://stranslate.zggsong.com) — الميزات والتوثيق ومتجر الإضافات، روجع في 25 ديسمبر 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — الرخصة والشيفرة وسياسة الخصوصية، روجع في 25 ديسمبر 2026.",
          "[الإصدار 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — الملفات وملاحظات التغيير، نُشر في 21 نوفمبر 2026.",
          "[إضافة Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — الإعداد والقيم الافتراضية، روجعت في 25 ديسمبر 2026.",
          "[توثيق Ollama Cloud](https://docs.ollama.com/cloud) — مكان تشغيل النماذج السحابية، روجع في 25 ديسمبر 2026.",
          "[البدء السريع](https://stranslate.zggsong.com/docs/getting-started/) و[الأسئلة الشائعة](https://stranslate.zggsong.com/docs/faq/) — الإعداد والحلول."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مقارنة تطبيقات الترجمة المحلية](/ar/power-local-llm/local-ai-translation-apps-compared) — الأدوات جنبًا إلى جنب.",
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review) — ترجمة ثنائية اللغة في المتصفح.",
          "[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة ترجمة دون اتصال.",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — خادم ترجمة تستضيفه.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "STranslate 리뷰: 화면의 글자를 바로 번역",
    seoTitle: "STranslate 리뷰: 로컬과 온라인 화면 번역",
    intro: "STranslate는 자체 [공식 웹사이트](https://stranslate.zggsong.com)가 있는 MIT 라이선스의 무료 Windows 번역·OCR 도구입니다. 글자를 선택하거나 화면 일부를 캡처하면 여러 서비스의 결과를 나란히 볼 수 있습니다. 이 글은 2026년 12월 25일에 읽은 웹사이트, 문서, 소스 코드, 플러그인 저장소를 바탕으로 합니다.",
    metaDescription: "STranslate는 Windows에서 선택한 글과 스크린샷을 번역해 여러 서비스 결과를 나란히 보여 줍니다. 로컬 MTranServer·Ollama 지원 무료 도구.",
    twitterDescription: "STranslate 리뷰: Windows용 무료 번역·OCR. 여러 서비스 나란히 보기, 로컬 옵션, 설치 단계와 문제 해결.",
    audience: "선택한 글이나 스크린샷을 번역하면서 어떤 부분이 자신의 PC에서 실행되는지 알고 싶은 Windows 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "STranslate 리뷰",
    targetKeywords: [
      "STranslate 리뷰",
      "stranslate ollama",
      "stranslate 다운로드",
      "stranslate 오프라인 ocr",
      "stranslate 윈도우 번역",
      "stranslate 로컬 번역",
      "zggsong stranslate"
    ],
    current_models_mentioned: [
      "Qwen"
    ],
    current_hardware_mentioned: [
      "Windows PC"
    ],
    leadAnswerBlock: "**프로젝트에 따르면 STranslate는 Windows에서 선택한 글과 스크린샷을 단축키 하나로 번역하고 여러 서비스의 결과를 나란히 보여 줍니다.** 로컬 MTranServer나 Ollama 모델을 쓸 수 있지만 온라인 서비스도 포함되어 있으니, 민감한 글을 선택하기 전에 어떤 서비스가 켜져 있는지 확인하십시오.",
    quickAnswerTop: {
      ko: {
        question: "STranslate는 글을 클라우드로 보내지 않고 번역할 수 있습니까?",
        answer: "그렇게 설정하면 가능합니다. STranslate는 여러 서비스를 동시에 호출할 수 있습니다. 로컬용으로 저장소에 로컬 MTranServer 플러그인이 있고, 별도의 Ollama 플러그인은 기본적으로 내 컴퓨터를 가리킵니다.",
        bullets: [
          "Windows 전용이며 설치 파일과 포터블 ZIP이 있습니다.",
          "무료, MIT 라이선스입니다.",
          "버전 2.0.12, 저장소의 마지막 변경은 2027년 1월 1일입니다."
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
        label: "STranslate 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "STranslate란?",
        anchor: "what-is"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "STranslate 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어와 요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "알아 둘 제한",
        anchor: "who-should-not-use"
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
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
            text: "STranslate는 플러그인으로 추가한 서비스를 통해 선택한 글과 스크린샷을 번역하는 무료 Windows 도구입니다."
          },
          {
            type: "plain-terms",
            text: "글에서 단축키를 누르면 번역이 나타납니다. 글이 PC를 벗어나는지는 선택한 서비스에 달려 있습니다."
          }
        ],
        items: [
          "유지 관리: 2.0.12 버전은 2026년 11월 21일에 공개되었고 기본 브랜치의 최신 변경은 2027년 1월 1일입니다.",
          "로컬 선택지: MTranServer(포함) 또는 Ollama 플러그인(별도 다운로드).",
          "OCR: 내장 WeChat OCR 엔진이며 프로젝트에 따르면 오프라인에서 동작합니다.",
          "Google, Microsoft, DeepL, Baidu 등 온라인 서비스 플러그인도 포함되어 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "웹사이트, 문서, 소스 코드를 2026년 12월 25일에 확인했습니다. PromptQuorum은 STranslate를 직접 테스트하지 않았으므로 번역과 OCR 품질은 평가하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "STranslate 설치 전에",
        content: "**첫 단축키를 누르기 전에 어떤 서비스가 글을 받을지 정하십시오.**",
        items: [
          "처음에는 드러나지 않는 점: Ollama 플러그인은 별도 다운로드이며 [기본 모델 목록](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs)에 `qwen3.5`와 `:cloud`로 끝나는 항목 두 개가 있습니다. Ollama에 따르면 [클라우드 모델](https://docs.ollama.com/cloud)은 Ollama 서버에서 실행되므로 이 접미사가 없는 모델을 선택하십시오.",
          "수정된 문제: [2.0.12 릴리스 노트](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)에 따르면 HTTP 로그에 API 키와 액세스 토큰이 평문으로 남을 수 있었습니다. 이전 버전은 업데이트하고 오래된 로그에 있는 키는 교체를 검토하십시오.",
          "[개인정보 처리방침](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)(중국어, 2025년 9월 22일자)에 주의하십시오. 앱은 개인정보를 수집하지 않고 분석 도구도 없다고 하지만, 사용하는 온라인 번역 서비스는 글을 받게 됩니다.",
          "대안: 오프라인 라이브러리는 [Argos Translate](/ko/power-local-llm/argos-translate-review), 직접 운영하는 서버는 [LibreTranslate](/ko/power-local-llm/libretranslate-review)입니다.",
          "플러그인은 커뮤니티 제작을 포함한 별도 프로그램이므로 출처를 신뢰할 수 있는 것만 설치하십시오."
        ]
      },
      overview: {
        id: "what-is",
        title: "STranslate란?",
        content: [
          "**STranslate는 Windows 화면의 글을 찾아보고 번역하는 데스크톱 도구입니다.** 선택한 글과 입력한 글, 스크린샷 OCR, 이미지 위 번역을 지원하며 읽어 주기와 단어 저장도 가능합니다.",
          "서비스는 플러그인으로 추가합니다. 저장소에는 번역, OCR, 음성, 단어장 플러그인이 있고 웹사이트에는 공식·커뮤니티 [플러그인 마켓](https://stranslate.zggsong.com/plugins/)이 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**STranslate는 웹사이트에 연결된 프로젝트 릴리스에서 무료로 받을 수 있습니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "Windows 설치 파일",
            "내용": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "항목": "포터블 버전",
            "내용": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "항목": "Scoop",
            "내용": "`scoop install extras/stranslate` ([설치 안내](https://stranslate.zggsong.com/docs/install/) 참조)"
          },
          {
            "항목": "웹사이트",
            "내용": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "항목": "소스 코드",
            "내용": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        note: "확인한 버전은 2.0.12입니다. 설치 안내에 따르면 첫 실행 때 .NET 10 Desktop Runtime 설치를 요청할 수 있습니다. macOS나 Linux 빌드는 목록에 없습니다."
      },
      setup: {
        id: "setup",
        title: "STranslate 설정 방법",
        content: [
          "**설치하고 서비스를 켠 뒤 단축키를 정합니다.**"
        ],
        numberedItems: [
          "릴리스 페이지에서 설치 파일이나 포터블 ZIP을 받고, 첫 실행 때 요청하면 .NET 10 Desktop Runtime을 설치합니다.",
          "환영 화면에서 언어, 테마, 서비스, 단축키를 고릅니다.",
          "설정에서 사용할 번역 서비스를 켭니다. 로컬이면 MTranServer나 Ollama 플러그인입니다.",
          "Ollama: 플러그인의 `.spkg` 파일을 설치하고 STranslate를 다시 실행한 뒤 `ollama pull qwen3.5`를 실행합니다.",
          "전역 단축키를 정하고 입력, 선택, 캡처한 글을 번역합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어와 요구 사항",
        content: [
          "**Windows PC가 필요하며 로컬 모델은 별도 사양이 필요합니다.**"
        ],
        items: [
          "Windows.",
          "앱이 요청하면 .NET 10 Desktop Runtime.",
          "로컬 번역에는 실행 중인 MTranServer 또는 모델을 받은 Ollama."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**번역을 내 컴퓨터 안에 두는 방법은 두 가지입니다.**"
        ],
        items: [
          "**MTranServer 플러그인:** `localhost:8989`를 가리키며, 서버는 직접 실행하는 별도 프로그램입니다.",
          "**Ollama 플러그인:** `localhost:11434`를 가리키며, `:cloud`가 붙지 않은 모델을 고르십시오.",
          "**OpenAI 호환 플러그인:** 주소를 바꾸기 전까지 OpenAI를 가리킵니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**선택한 글부터 스크린샷까지, 프로젝트가 설명하는 기능입니다.**"
        ],
        items: [
          "**선택 번역과 누적 번역.** 여러 서비스의 결과가 나란히 표시됩니다.",
          "**스크린샷 OCR과 이미지 번역.** OCR 서비스와 이미지 번역 서비스를 켜야 합니다.",
          "**로컬 HTTP 인터페이스.** 다른 도구가 50020 포트로 호출할 수 있으며 소스상 기본값은 꺼짐입니다.",
          "**AI 프롬프트.** 대형 모델 플러그인은 직접 만든 프롬프트로 다듬기, 요약, 설명도 합니다.",
          "**화면 언어.** 저장소에 한국어 언어 파일이 있어 한국어 메뉴로 사용할 수 있으며 영어, 중국어, 일본어 등도 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**일상에서의 사용:**"
        ],
        items: [
          "**선택한 글:** 단축키를 눌러 한 창에서 여러 서비스를 비교합니다.",
          "**스크린샷:** 영역을 캡처해 OCR하거나 이미지 위에 번역합니다.",
          "**학습:** 글을 소리 내어 읽고 단어를 저장합니다.",
          "**다른 도구 연동:** 기본은 꺼져 있는 50020 포트 로컬 HTTP 기능을 켭니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: [
          "**프로젝트 FAQ와 설치 안내 기준:**"
        ],
        items: [
          "**선택한 글이 잡히지 않음.** 관리자 권한으로 실행해 보고(설정, 일반) 백신 프로그램을 확인합니다.",
          "**이미지 번역이 작동하지 않음.** 먼저 OCR 서비스와 이미지 번역 서비스를 켭니다.",
          "**다른 업체 API에서 OpenAI OCR 오류.** 해당 API가 OpenAI OCR 형식과 호환되는지 확인합니다.",
          "**실수로 클라우드 모델 사용.** `:cloud`로 끝나는 기본 항목은 Ollama 서버에서 실행됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**글의 목적지는 플러그인에 달려 있습니다.** 온라인 서비스는 보낸 글이나 이미지를 해당 서비스 약관에 따라 받습니다.",
          "로컬로 쓰려면 MTranServer 플러그인은 `localhost:8989`를 가리키며 서버를 따로 실행해야 합니다. [Ollama 플러그인](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama)은 `localhost:11434`를 가리키며 모델을 받은 Ollama가 필요합니다. 포함된 OpenAI 호환 플러그인은 주소를 바꾸기 전까지 OpenAI를 가리킵니다."
        ],
        callouts: [
          {
            type: "note",
            text: "소스 코드에서 자동 업데이트 확인은 기본으로 켜져 있습니다."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "알아 둘 제한",
        items: [
          "**Windows 전용.** macOS나 Linux 빌드는 나와 있지 않습니다.",
          "**WeChat OCR의 오프라인 작동**은 프로젝트의 설명입니다.",
          "**하드웨어.** 메모리나 GPU 요구 사항은 공개되지 않았으며 로컬 모델마다 다릅니다.",
          "**안정성.** 사용자의 미해결 제보에 멈춤과 가상 머신의 빈 창이 있습니다. [이슈 목록](https://github.com/STranslate/STranslate/issues)을 확인하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "실행 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "실행 환경": "브라우저, iOS, Android",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "브라우저에서 웹페이지, PDF, 자막 번역"
          },
          {
            "앱": "[Argos Translate](/ko/power-local-llm/argos-translate-review)",
            "실행 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "언어 패키지를 받아 쓰는 오프라인 번역 라이브러리"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "실행 환경": "직접 운영 서버",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "Argos Translate 기반 웹 화면과 API"
          }
        ],
        note: "지원 환경과 가격은 각 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "STranslate는 무료입니까?",
            a: "네. 코드는 MIT 라이선스이며 유료 요금제는 안내되어 있지 않습니다. 온라인 서비스는 API 키에 요금을 받을 수 있습니다."
          },
          {
            q: "Mac에서 실행됩니까?",
            a: "Mac 빌드는 안내되어 있지 않습니다. 웹사이트는 Windows용 도구로 설명합니다."
          },
          {
            q: "기본 지원하는 로컬 서버는 무엇입니까?",
            a: "MTranServer입니다. 플러그인은 본체 저장소에 있고 서버는 직접 실행하는 별도 프로그램입니다."
          },
          {
            q: "문제는 어떻게 신고합니까?",
            a: "[GitHub 이슈](https://github.com/STranslate/STranslate/issues)로 접수합니다. 문서는 스크린샷과 로그의 API 키를 가려 달라고 요청합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "STranslate는 단축키로 글과 스크린샷을 번역하고 서비스를 직접 설정할 수 있는 Windows 사용자에게 적합합니다. MTranServer나 클라우드가 아닌 Ollama 모델을 쓰면 로컬로 유지할 수 있지만 이는 사용자가 선택해야 합니다. macOS나 Linux에서는 다른 도구가 필요합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[STranslate 웹사이트](https://stranslate.zggsong.com) — 기능, 문서, 플러그인 마켓. 2026년 12월 25일 확인.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — 라이선스, 소스, 개인정보 처리방침. 2026년 12월 25일 확인.",
          "[2.0.12 릴리스](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — 파일과 변경 내용. 2026년 11월 21일 공개.",
          "[Ollama 플러그인](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — 설정과 기본값. 2026년 12월 25일 확인.",
          "[Ollama Cloud 문서](https://docs.ollama.com/cloud) — 클라우드 모델 실행 위치. 2026년 12월 25일 확인.",
          "[빠른 시작](https://stranslate.zggsong.com/docs/getting-started/), [FAQ](https://stranslate.zggsong.com/docs/faq/) — 설정과 해결법."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[로컬 번역 앱 비교](/ko/power-local-llm/local-ai-translation-apps-compared) — 번역 도구를 나란히 비교합니다.",
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review) — 브라우저 대역 번역.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — 오프라인 번역 라이브러리.",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 직접 운영하는 번역 서버.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
