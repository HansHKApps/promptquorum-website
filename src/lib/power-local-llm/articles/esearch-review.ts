// eSearch review, added 2026-12-25. Facts and sources: docs/name-search-facts/esearch.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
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
    originalSource: "https://esearch-app.netlify.app",
    nugget: {
      angle: "offline OCR that works out of the box",
      fact: "eSearch ships with offline OCR based on PaddleOCR: select an area and press Enter.",
      sourceUrl: "https://github.com/xushengfeng/eSearch#readme",
      readDate: "2027-01-01"
    },
    title: "eSearch Review: Free Screenshot Tool With Offline OCR",
    seoTitle: "eSearch Review: Free Screenshot Tool With Offline OCR",
    intro: "eSearch is a GPL-3.0 screenshot tool for Windows, macOS and Linux that reads text with offline OCR and can translate, pin, record and search. This review rests on the official website, the GitHub repository, its documentation, source code and issue tracker, read on 25 December 2026.",
    metaDescription: "eSearch is a free GPL-3.0 screenshot tool for Windows, macOS and Linux with offline OCR, translation, screen recording and scrolling capture.",
    twitterDescription: "eSearch is a free GPL-3.0 screenshot tool for Windows, macOS and Linux with offline OCR, translation, screen recording and scrolling capture.",
    audience: "Windows, macOS and Linux users who want screenshot OCR and translation and need to know which defaults go online.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "esearch review",
    targetKeywords: [
      "esearch review",
      "esearch screenshot ocr",
      "esearch privacy",
      "offline screenshot ocr",
      "esearch download"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**eSearch is a free screenshot tool that reads text with OCR on your own computer and adds translation, screen recording and scrolling capture.** **With the default settings in version 15.8.0, a single recognised line can be sent to a web search or web translator, so check that setting before you capture private text.**",
    quickAnswerTop: {
      en: {
        question: "Is eSearch offline by default?",
        answer: "Its text recognition is offline: the OCR runs on your computer. According to the source code, a single recognised line is then opened in a web search or translator unless you change the setting.",
        bullets: [
          "Text with about 20% or more Chinese characters goes to a search, Bing by default.",
          "Other single lines go to a web translator, DeepL by default.",
          "The app also checks for updates at start."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is eSearch?",
        anchor: "what-is-esearch"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up eSearch",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-model-support"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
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
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "eSearch is a screenshot app that recognises text offline and adds translation, screen recording, scrolling capture and image tools."
          },
          {
            type: "plain-terms",
            text: "Press Alt+C, select an area, and the app turns the picture into text you can copy or translate."
          }
        ],
        items: [
          "Maintenance: version 15.8.0 was released on 11 November 2026, and the latest commit is dated 25 December 2026.",
          "Licence and platforms: GPL-3.0; Windows, macOS and Linux.",
          "OCR: offline, based on PaddleOCR; optional online OCR services.",
          "Privacy: check the automatic search setting before you capture anything sensitive."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the website, repository, source code at version 15.8.0 and public issues; PromptQuorum has not hands-on tested eSearch."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Automatic search.** The default settings at 15.8.0 use automatic search with the “auto” mode, so one recognised line can open a search engine or translator page. Change it in the settings before capturing private text.",
          "**Other connections.** The app checks for updates at start and uses a third-party GitHub mirror by default. Reverse image search uploads the screenshot when you choose it.",
          "**Feature request.** [Issue #541](https://github.com/xushengfeng/eSearch/issues/541), opened by a user, asks for an offline mode and lists these defaults.",
          "**Reported issue.** An open user report says 15.8.0 on Apple silicon Macs fails with a code signature error or “damaged” message; not checked here."
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "What Is eSearch?",
        content: [
          "**eSearch combines screenshot capture, OCR, translation, pinning images, screen recording, scrolling screenshots and QR reading in one Electron app.** Most documentation is in Chinese; there is an English README.",
          "Translation can use online engines such as Google or DeepL with API keys, Firefox offline translation models, or a local language model through an OpenAI-compatible address such as Ollama. Online OCR from Baidu or Youdao is optional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download the build for your system from GitHub Releases.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Windows",
            "How to get it": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            Option: "macOS",
            "How to get it": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            Option: "Linux",
            "How to get it": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            Option: "Price",
            "How to get it": "Free and open source"
          },
          {
            Option: "Website",
            "How to get it": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "Builds are offered for x64 and arm64. The Mac notes in the README say macOS may report the file as damaged."
      },
      setup: {
        id: "setup",
        title: "How to Set Up eSearch",
        content: [
          "**The steps follow the README.**"
        ],
        numberedItems: [
          "Download the build for your system from [GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), or run `winget install esearch` on Windows.",
          "Start eSearch from your launcher; it appears in the system tray.",
          "In the settings, turn off automatic search if captured text should stay on your computer.",
          "Press Alt+C, select an area and press Enter to recognise the text.",
          "Optional: download extra OCR language models or Firefox offline translation models in the settings."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        items: [
          "**Systems.** Builds are offered for Windows, macOS and Linux on x64 and arm64; Windows 7 and 8 are not supported.",
          "**Memory and GPU.** The README states no minimum.",
          "**Disk space.** The package includes an AI runtime and offline models, so it is larger than a plain screenshot tool."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Local Model Support",
        items: [
          "**OCR.** The built-in offline engine is based on PaddleOCR; a v5 model for rare characters and more languages are downloaded in the settings.",
          "**Translation.** Firefox offline translation works without a network once the language model is downloaded.",
          "**Local LLM.** Any OpenAI-compatible server can be added; for Ollama the documented address is `http://localhost:11434/v1`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Copy text from a picture.** Press Alt+C, select the text and press Enter.",
          "**Keep a reference on screen.** Pin a screenshot above your other windows.",
          "**Capture a long page.** Use scrolling capture, vertically or horizontally.",
          "**Record a how-to.** Record the screen with microphone and system audio."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Leaving automatic search on for private text.** Change the setting first.",
          "**Missing characters.** Rare characters need the v5 model, and some scripts need an extra download.",
          "**No tray icon on GNOME.** Install the AppIndicator extension.",
          "**Skipping the Windows library prompt.** The screen capture library may need a download from Microsoft and a restart."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The offline OCR does not need a server, but the default follow-up action can send the recognised line out.** The source code at 15.8.0 opens a single line in Bing when at least 20% of its characters are Chinese, and in DeepL otherwise.",
          "To stay local, turn off automatic search, avoid online OCR and translation engines, and do not use reverse image search on private screenshots. These steps may not cover every connection."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Users on Windows, macOS or Linux** who want one tool for screenshots, OCR and translation.",
          "**Privacy-minded users** willing to change the defaults first.",
          "**Not for sensitive screens with the default settings.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Text Grab](/power-local-llm/text-grab-review)",
            Platforms: "Windows",
            "Price / license": "Freemium / MIT",
            "Key difference": "Windows-only OCR utility with a separate edit window and transcription"
          },
          {
            App: "[Stirling-PDF](/power-local-llm/stirling-pdf-review)",
            Platforms: "Windows, macOS, Linux, Docker",
            "Price / license": "Freemium / open core",
            "Key difference": "PDF toolkit with OCR rather than a screen-capture tool"
          }
        ],
        note: "Platforms and licences differ."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Which OCR engine does it use?",
            a: "An offline engine based on PaddleOCR; the documentation and website name different model generations."
          },
          {
            q: "Can it translate with a local model?",
            a: "Yes, an OpenAI-compatible local server such as Ollama can be set up, or Firefox offline models."
          },
          {
            q: "Does it cost anything?",
            a: "No, it is free and open source; online services you connect may charge."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "eSearch is a capable all-in-one screenshot tool for three desktop systems. Treat it as offline only after you have checked the settings: the defaults can send a recognised line to a website. Users who want a simpler Windows-only utility can look at Text Grab."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Official site](https://esearch-app.netlify.app)",
          "[GitHub repository](https://github.com/xushengfeng/eSearch)",
          "[Release 15.8.0](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Text Grab Review](/power-local-llm/text-grab-review)",
          "[Stirling-PDF Review](/power-local-llm/stirling-pdf-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "eSearch Review: Free Screenshot Tool With Offline OCR",
      description: "eSearch is a free GPL-3.0 screenshot tool for Windows, macOS and Linux with offline OCR, translation, screen recording and scrolling capture.",
      url: "https://www.promptquorum.com/power-local-llm/esearch-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      about: [
        {
          "@type": "Thing",
          name: "eSearch"
        },
        {
          "@type": "Thing",
          name: "Screenshot OCR and translation software"
        }
      ],
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/esearch-review"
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
          name: "eSearch Review",
          item: "https://www.promptquorum.com/power-local-llm/esearch-review"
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
    title: "eSearch Rezension: Screenshot-Tool mit Offline-OCR",
    seoTitle: "eSearch Rezension: Screenshot-Tool mit Offline-OCR",
    intro: "eSearch ist ein Screenshot-Werkzeug unter GPL-3.0 für Windows, macOS und Linux, das Text per Offline-OCR liest und übersetzen, anheften, aufzeichnen und suchen kann. Diese Rezension stützt sich auf die offizielle Website, das GitHub-Repository, Dokumentation, Quellcode und Issue-Tracker, gelesen am 25. Dezember 2026.",
    metaDescription: "eSearch ist ein kostenloses Screenshot-Tool (GPL-3.0) für Windows, macOS und Linux mit Offline-OCR, Übersetzung, Aufnahme und Scroll-Screenshot.",
    twitterDescription: "eSearch ist ein kostenloses Screenshot-Tool (GPL-3.0) für Windows, macOS und Linux mit Offline-OCR, Übersetzung, Aufnahme und Scroll-Screenshot.",
    audience: "Nutzer von Windows, macOS und Linux, die Screenshot-OCR und Übersetzung wollen und wissen müssen, welche Voreinstellungen online gehen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "esearch rezension",
    targetKeywords: [
      "esearch rezension",
      "esearch screenshot ocr",
      "esearch datenschutz",
      "offline screenshot ocr",
      "esearch download"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**eSearch ist ein kostenloses Screenshot-Werkzeug, das Text per OCR auf Ihrem eigenen Rechner liest und Übersetzung, Bildschirmaufnahme und Scroll-Screenshots mitbringt.** **Mit den Voreinstellungen von Version 15.8.0 kann eine einzelne erkannte Zeile an eine Websuche oder einen Web-Übersetzer gehen; prüfen Sie diese Einstellung daher vor privaten Aufnahmen.**",
    quickAnswerTop: {
      de: {
        question: "Arbeitet eSearch standardmäßig offline?",
        answer: "Die Texterkennung ja: Die OCR läuft auf Ihrem Rechner. Laut Quellcode öffnet eine einzelne erkannte Zeile danach eine Websuche oder einen Übersetzer, sofern Sie die Einstellung nicht ändern.",
        bullets: [
          "Text mit mindestens rund 20 % chinesischen Zeichen geht an die Suche, standardmäßig Bing.",
          "Andere Einzelzeilen gehen an einen Web-Übersetzer, standardmäßig DeepL.",
          "Beim Start prüft die App auch auf Updates."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist eSearch?",
        anchor: "what-is-esearch"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "eSearch einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-model-support"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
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
        label: "Für wen sich die App eignet",
        anchor: "who-should-use"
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
            text: "eSearch ist eine Screenshot-App mit Offline-Texterkennung sowie Übersetzung, Bildschirmaufnahme, Scroll-Aufnahme und Bildwerkzeugen."
          },
          {
            type: "plain-terms",
            text: "Alt+C drücken, Bereich wählen: Aus dem Bild wird kopierbarer oder übersetzbarer Text."
          }
        ],
        items: [
          "Pflege: Version 15.8.0 erschien am 11. November 2026, der neueste Commit stammt vom 25. Dezember 2026.",
          "Lizenz und Plattformen: GPL-3.0; Windows, macOS und Linux.",
          "OCR: offline auf PaddleOCR-Basis; Online-OCR optional.",
          "Datenschutz: vor sensiblen Aufnahmen die automatische Suche prüfen."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Website, Repository, Quellcode der Version 15.8.0 und öffentliche Issues; PromptQuorum hat eSearch nicht selbst ausprobiert."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Automatische Suche.** Die Voreinstellungen von 15.8.0 nutzen die automatische Suche im Modus „auto“, sodass eine erkannte Zeile eine Suchmaschine oder Übersetzerseite öffnen kann. Vor privaten Aufnahmen in den Einstellungen ändern.",
          "**Weitere Verbindungen.** Die App prüft beim Start auf Updates und nutzt standardmäßig einen GitHub-Spiegel eines Dritten. Die Bildersuche lädt den Screenshot hoch, wenn Sie sie wählen.",
          "**Funktionswunsch.** [Issue #541](https://github.com/xushengfeng/eSearch/issues/541) eines Nutzers bittet um einen Offline-Modus und nennt diese Voreinstellungen.",
          "**Gemeldetes Problem.** Laut einer offenen Nutzermeldung scheitert 15.8.0 auf Macs mit Apple Silicon mit Signaturfehler oder „beschädigt“-Meldung; hier nicht geprüft."
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "Was ist eSearch?",
        content: [
          "**eSearch vereint Screenshot, OCR, Übersetzung, angeheftete Bilder, Bildschirmaufnahme, Scroll-Screenshots und QR-Lesen in einer Electron-App.** Die Dokumentation ist überwiegend chinesisch; es gibt ein englisches README.",
          "Übersetzt wird mit Online-Diensten wie Google oder DeepL mit API-Schlüssel, mit Offline-Modellen von Firefox oder mit einem lokalen Sprachmodell über eine OpenAI-kompatible Adresse wie Ollama. Online-OCR von Baidu oder Youdao ist optional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Laden Sie den Build für Ihr System von GitHub Releases.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Windows",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            Option: "macOS",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            Option: "Linux",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            Option: "Preis",
            "So erhalten Sie es": "Kostenlos und quelloffen"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "Builds gibt es für x64 und arm64. Laut README kann macOS die Datei als beschädigt melden."
      },
      setup: {
        id: "setup",
        title: "eSearch einrichten",
        content: [
          "**Die Schritte folgen der README.**"
        ],
        numberedItems: [
          "Den Build für Ihr System von [GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest) laden oder unter Windows `winget install esearch` ausführen.",
          "eSearch über den Launcher starten; es erscheint im Infobereich.",
          "In den Einstellungen die automatische Suche abschalten, wenn erkannter Text auf dem Rechner bleiben soll.",
          "Alt+C drücken, Bereich wählen und mit Enter den Text erkennen.",
          "Optional: weitere OCR-Sprachmodelle oder Firefox-Offline-Übersetzungsmodelle in den Einstellungen laden."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        items: [
          "**Systeme.** Builds gibt es für Windows, macOS und Linux auf x64 und arm64; Windows 7 und 8 werden nicht unterstützt.",
          "**Arbeitsspeicher und GPU.** Die README nennt kein Minimum.",
          "**Speicherplatz.** Das Paket enthält eine KI-Laufzeit und Offline-Modelle und ist daher größer als ein reines Screenshot-Tool."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Lokale Modelle",
        items: [
          "**OCR.** Die eingebaute Offline-Engine basiert auf PaddleOCR; ein v5-Modell für seltene Zeichen und weitere Sprachen lädt man in den Einstellungen.",
          "**Übersetzung.** Die Firefox-Offline-Übersetzung arbeitet ohne Netz, sobald das Sprachmodell geladen ist.",
          "**Lokales LLM.** Jeder OpenAI-kompatible Server lässt sich einbinden; für Ollama ist die Adresse `http://localhost:11434/v1` dokumentiert."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Text aus einem Bild kopieren.** Alt+C drücken, Text markieren und Enter.",
          "**Vorlage im Blick behalten.** Einen Screenshot über anderen Fenstern anheften.",
          "**Lange Seite erfassen.** Scroll-Screenshot nutzen, senkrecht oder waagerecht.",
          "**Anleitung aufnehmen.** Bildschirm mit Mikrofon und Systemton aufzeichnen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Automatische Suche bei privatem Text eingeschaltet lassen.** Zuerst die Einstellung ändern.",
          "**Fehlende Zeichen.** Seltene Zeichen brauchen das v5-Modell, manche Schriften einen zusätzlichen Download.",
          "**Kein Symbol unter GNOME.** Die AppIndicator-Erweiterung installieren.",
          "**Windows-Bibliothek übergehen.** Für die Aufnahmebibliothek kann ein Download von Microsoft und ein Neustart nötig sein."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Die Offline-OCR braucht keinen Server, doch die voreingestellte Folgeaktion kann die erkannte Zeile versenden.** Der Quellcode von 15.8.0 öffnet eine Einzelzeile ab 20 % chinesischen Zeichen in Bing, sonst in DeepL.",
          "Für lokales Arbeiten automatische Suche abschalten, Online-OCR und Online-Übersetzer meiden und private Screenshots nicht per Bildersuche hochladen. Damit sind womöglich nicht alle Verbindungen abgedeckt."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Nutzer von Windows, macOS oder Linux**, die ein Werkzeug für Screenshot, OCR und Übersetzung wollen.",
          "**Datenschutzbewusste**, die zuerst die Voreinstellungen ändern.",
          "**Nicht für sensible Bildschirme mit den Voreinstellungen.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Text Grab](/de/power-local-llm/text-grab-review)",
            Plattformen: "Windows",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "OCR-Werkzeug nur für Windows mit eigenem Bearbeitungsfenster und Transkription"
          },
          {
            App: "[Stirling-PDF](/de/power-local-llm/stirling-pdf-review)",
            Plattformen: "Windows, macOS, Linux, Docker",
            "Preis / Lizenz": "Freemium / open core",
            "Wichtigster Unterschied": "PDF-Werkzeugkasten mit OCR statt Bildschirmerfassung"
          }
        ],
        note: "Plattformen und Lizenzen unterscheiden sich."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Welche OCR-Engine wird genutzt?",
            a: "Eine Offline-Engine auf PaddleOCR-Basis; Dokumentation und Website nennen unterschiedliche Modellgenerationen."
          },
          {
            q: "Geht Übersetzung mit lokalem Modell?",
            a: "Ja, ein OpenAI-kompatibler lokaler Server wie Ollama oder die Offline-Modelle von Firefox lassen sich einrichten."
          },
          {
            q: "Kostet es etwas?",
            a: "Nein, es ist kostenlos und quelloffen; angebundene Online-Dienste können Geld kosten."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "eSearch ist ein leistungsfähiges Screenshot-Komplettwerkzeug für drei Desktop-Systeme. Als offline sollte man es erst nach Prüfung der Einstellungen betrachten: Die Voreinstellungen können eine erkannte Zeile an eine Website geben. Wer unter Windows etwas Schlankeres sucht, schaut sich Text Grab an."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Offizielle Seite](https://esearch-app.netlify.app)",
          "[GitHub-Repository](https://github.com/xushengfeng/eSearch)",
          "[Release 15.8.0](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Text Grab-Rezension](/de/power-local-llm/text-grab-review)",
          "[Stirling-PDF-Rezension](/de/power-local-llm/stirling-pdf-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Avis eSearch : captures d’écran avec OCR hors ligne",
    seoTitle: "Avis eSearch : captures d’écran avec OCR hors ligne",
    intro: "eSearch est un outil de capture d’écran sous GPL-3.0 pour Windows, macOS et Linux, qui lit le texte par OCR hors ligne et peut traduire, épingler, enregistrer et rechercher. Cette fiche s’appuie sur le site officiel, le dépôt GitHub, la documentation, le code source et le suivi des tickets, consultés le 25 décembre 2026.",
    metaDescription: "eSearch est un outil de capture gratuit (GPL-3.0) pour Windows, macOS et Linux : OCR hors ligne, traduction, enregistrement et capture défilante.",
    twitterDescription: "eSearch est un outil de capture gratuit (GPL-3.0) pour Windows, macOS et Linux : OCR hors ligne, traduction, enregistrement et capture défilante.",
    audience: "Utilisateurs de Windows, macOS et Linux qui veulent l’OCR de captures et la traduction, et savoir quels réglages par défaut se connectent.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "esearch avis",
    targetKeywords: [
      "esearch avis",
      "esearch ocr capture",
      "esearch confidentialité",
      "ocr de capture hors ligne",
      "esearch téléchargement"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**eSearch est un outil de capture gratuit qui lit le texte par OCR sur votre propre ordinateur et ajoute traduction, enregistrement d’écran et capture défilante.** **Avec les réglages par défaut de la version 15.8.0, une ligne reconnue isolée peut partir vers une recherche ou un traducteur en ligne : vérifiez ce réglage avant de capturer du texte privé.**",
    quickAnswerTop: {
      fr: {
        question: "eSearch est-il hors ligne par défaut ?",
        answer: "Sa reconnaissance de texte l’est : l’OCR s’exécute sur votre ordinateur. Selon le code source, une ligne reconnue isolée ouvre ensuite une recherche ou un traducteur web, sauf si vous changez le réglage.",
        bullets: [
          "Un texte contenant environ 20 % ou plus de caractères chinois part vers une recherche, Bing par défaut.",
          "Les autres lignes vont vers un traducteur web, DeepL par défaut.",
          "L’application vérifie aussi les mises à jour au démarrage."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que eSearch ?",
        anchor: "what-is-esearch"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer eSearch",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Modèles locaux",
        anchor: "local-model-support"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui s’adresse l’application",
        anchor: "who-should-use"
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
        label: "Pour aller plus loin",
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
            text: "eSearch est une application de capture avec reconnaissance de texte hors ligne, traduction, enregistrement d’écran, capture défilante et outils d’image."
          },
          {
            type: "plain-terms",
            text: "Alt+C, sélection d’une zone, et l’image devient du texte à copier ou traduire."
          }
        ],
        items: [
          "Suivi : version 15.8.0 publiée le 11 novembre 2026 ; le dernier commit date du 25 décembre 2026.",
          "Licence et plateformes : GPL-3.0 ; Windows, macOS et Linux.",
          "OCR : hors ligne, basé sur PaddleOCR ; services en ligne facultatifs.",
          "Confidentialité : vérifiez la recherche automatique avant de capturer du sensible."
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur le site, le dépôt, le code source de la version 15.8.0 et les tickets publics ; PromptQuorum n’a pas essayé eSearch."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        items: [
          "**Recherche automatique.** Les réglages par défaut de la 15.8.0 activent la recherche automatique en mode « auto » : une ligne reconnue peut ouvrir un moteur ou un traducteur. Changez-le avant de capturer du contenu privé.",
          "**Autres connexions.** L’application vérifie les mises à jour au démarrage et utilise par défaut un miroir GitHub tiers. La recherche d’image envoie la capture quand vous la lancez.",
          "**Demande d’évolution.** Le [ticket #541](https://github.com/xushengfeng/eSearch/issues/541), ouvert par un utilisateur, réclame un mode hors ligne et cite ces réglages.",
          "**Problème signalé.** Un ticket ouvert indique que la 15.8.0 échoue sur Mac Apple silicon avec une erreur de signature ou « endommagé » ; non vérifié ici."
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "Qu’est-ce que eSearch ?",
        content: [
          "**eSearch réunit capture, OCR, traduction, images épinglées, enregistrement d’écran, capture défilante et lecture de QR dans une application Electron.** La documentation est surtout en chinois ; un README anglais existe.",
          "La traduction passe par des moteurs en ligne comme Google ou DeepL avec clé d’API, par les modèles hors ligne de Firefox ou par un modèle local via une adresse compatible OpenAI, comme Ollama. L’OCR en ligne de Baidu ou Youdao est facultatif."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Téléchargez la version de votre système depuis GitHub Releases.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Windows",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            Option: "macOS",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit et open source"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "Des versions x64 et arm64 existent. Le README indique que macOS peut déclarer le fichier endommagé."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer eSearch",
        content: [
          "**Les étapes suivent le README.**"
        ],
        numberedItems: [
          "Téléchargez la version de votre système sur [GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest) ou lancez `winget install esearch` sous Windows.",
          "Démarrez eSearch depuis votre lanceur ; il apparaît dans la zone de notification.",
          "Dans les réglages, désactivez la recherche automatique si le texte reconnu doit rester sur l’ordinateur.",
          "Appuyez sur Alt+C, sélectionnez une zone puis Entrée pour reconnaître le texte.",
          "Facultatif : téléchargez d’autres modèles de langue OCR ou les modèles de traduction hors ligne de Firefox."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        items: [
          "**Systèmes.** Versions pour Windows, macOS et Linux en x64 et arm64 ; Windows 7 et 8 ne sont pas pris en charge.",
          "**Mémoire et GPU.** Le README n’indique aucun minimum.",
          "**Espace disque.** Le paquet inclut un moteur d’IA et des modèles hors ligne, il est donc plus volumineux qu’un simple outil de capture."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Modèles locaux",
        items: [
          "**OCR.** Le moteur hors ligne intégré repose sur PaddleOCR ; le modèle v5 pour les caractères rares et d’autres langues se téléchargent dans les réglages.",
          "**Traduction.** La traduction hors ligne de Firefox fonctionne sans réseau une fois le modèle téléchargé.",
          "**LLM local.** Tout serveur compatible OpenAI peut être ajouté ; pour Ollama, l’adresse documentée est `http://localhost:11434/v1`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Copier le texte d’une image.** Alt+C, sélectionnez le texte puis Entrée.",
          "**Garder une référence à l’écran.** Épinglez une capture au-dessus des fenêtres.",
          "**Capturer une longue page.** Utilisez la capture défilante, verticale ou horizontale.",
          "**Enregistrer un tutoriel.** Filmez l’écran avec micro et son système."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Laisser la recherche automatique active pour du texte privé.** Changez d’abord le réglage.",
          "**Caractères manquants.** Les caractères rares demandent le modèle v5 et certaines écritures un téléchargement en plus.",
          "**Pas d’icône sous GNOME.** Installez l’extension AppIndicator.",
          "**Ignorer la demande de bibliothèque sous Windows.** La bibliothèque de capture peut nécessiter un téléchargement chez Microsoft et un redémarrage."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**L’OCR hors ligne n’a pas besoin de serveur, mais l’action par défaut qui suit peut envoyer la ligne reconnue.** Le code de la 15.8.0 ouvre une ligne isolée dans Bing à partir de 20 % de caractères chinois, sinon dans DeepL.",
          "Pour rester en local, désactivez la recherche automatique, évitez les moteurs en ligne et n’utilisez pas la recherche d’image sur des captures privées. Ces mesures ne couvrent peut-être pas toutes les connexions."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s’adresse l’application",
        items: [
          "**Les utilisateurs de Windows, macOS ou Linux** qui veulent un seul outil pour capture, OCR et traduction.",
          "**Les soucieux de leur vie privée** prêts à modifier d’abord les réglages.",
          "**Pas pour des écrans sensibles avec les réglages d’origine.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Text Grab](/fr/power-local-llm/text-grab-review)",
            Plateformes: "Windows",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Utilitaire OCR réservé à Windows, avec fenêtre d’édition et transcription"
          },
          {
            Application: "[Stirling-PDF](/fr/power-local-llm/stirling-pdf-review)",
            Plateformes: "Windows, macOS, Linux, Docker",
            "Prix / licence": "Freemium / open core",
            "Différence principale": "Boîte à outils PDF avec OCR plutôt qu’outil de capture"
          }
        ],
        note: "Les plateformes et les licences diffèrent."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Quel moteur OCR utilise-t-il ?",
            a: "Un moteur hors ligne basé sur PaddleOCR ; documentation et site citent des générations de modèles différentes."
          },
          {
            q: "Peut-il traduire avec un modèle local ?",
            a: "Oui, avec un serveur local compatible OpenAI comme Ollama, ou les modèles hors ligne de Firefox."
          },
          {
            q: "Est-il payant ?",
            a: "Non, il est gratuit et libre ; les services en ligne connectés peuvent être payants."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "eSearch est un outil de capture complet pour trois systèmes de bureau. Ne le considérez comme hors ligne qu’après vérification des réglages : ceux d’origine peuvent envoyer une ligne reconnue vers un site. Sous Windows, Text Grab est une option plus simple."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site officiel](https://esearch-app.netlify.app)",
          "[Dépôt GitHub](https://github.com/xushengfeng/eSearch)",
          "[Version 15.8.0](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Pour aller plus loin",
        items: [
          "[Fiche Text Grab](/fr/power-local-llm/text-grab-review)",
          "[Fiche Stirling-PDF](/fr/power-local-llm/stirling-pdf-review)",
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
    title: "Reseña de eSearch: capturas con OCR sin conexión",
    seoTitle: "Reseña de eSearch: capturas con OCR sin conexión",
    intro: "eSearch es una herramienta de capturas con licencia GPL-3.0 para Windows, macOS y Linux que lee texto con OCR sin conexión y puede traducir, fijar, grabar y buscar. Esta reseña se basa en el sitio oficial, el repositorio de GitHub, la documentación, el código fuente y las incidencias, leídos el 25 de diciembre de 2026.",
    metaDescription: "eSearch es una herramienta gratuita (GPL-3.0) de capturas para Windows, macOS y Linux con OCR sin conexión, traducción, grabación y captura larga.",
    twitterDescription: "eSearch es una herramienta gratuita (GPL-3.0) de capturas para Windows, macOS y Linux con OCR sin conexión, traducción, grabación y captura larga.",
    audience: "Usuarios de Windows, macOS y Linux que quieren OCR de capturas y traducción y saber qué ajustes por defecto se conectan.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "esearch reseña",
    targetKeywords: [
      "esearch reseña",
      "esearch ocr de capturas",
      "esearch privacidad",
      "ocr de capturas sin conexión",
      "esearch descargar"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**eSearch es una herramienta de capturas gratuita que lee el texto con OCR en tu propio equipo y suma traducción, grabación de pantalla y captura con desplazamiento.** **Con los ajustes por defecto de la versión 15.8.0, una sola línea reconocida puede enviarse a un buscador o traductor web, así que revisa ese ajuste antes de capturar texto privado.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona eSearch sin conexión por defecto?",
        answer: "Su reconocimiento de texto sí: el OCR se ejecuta en tu equipo. Según el código fuente, una sola línea reconocida abre después un buscador o traductor web salvo que cambies el ajuste.",
        bullets: [
          "El texto con un 20 % o más de caracteres chinos va a un buscador, Bing por defecto.",
          "Las demás líneas van a un traductor web, DeepL por defecto.",
          "La app además busca actualizaciones al arrancar."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es eSearch?",
        anchor: "what-is-esearch"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar eSearch",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locales",
        anchor: "local-model-support"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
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
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "eSearch es una app de capturas con reconocimiento de texto sin conexión, traducción, grabación de pantalla, captura con desplazamiento y herramientas de imagen."
          },
          {
            type: "plain-terms",
            text: "Pulsas Alt+C, seleccionas una zona y la imagen pasa a ser texto para copiar o traducir."
          }
        ],
        items: [
          "Mantenimiento: la versión 15.8.0 salió el 11 de noviembre de 2026 y el último commit es del 25 de diciembre de 2026.",
          "Licencia y plataformas: GPL-3.0; Windows, macOS y Linux.",
          "OCR: sin conexión, basado en PaddleOCR; servicios en línea opcionales.",
          "Privacidad: revisa la búsqueda automática antes de capturar algo sensible."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el sitio, el repositorio, el código de la versión 15.8.0 e incidencias públicas; PromptQuorum no ha usado eSearch."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Búsqueda automática.** Los ajustes por defecto de la 15.8.0 usan búsqueda automática en modo “auto”, así que una línea reconocida puede abrir un buscador o un traductor. Cámbialo antes de capturar texto privado.",
          "**Otras conexiones.** La app busca actualizaciones al arrancar y usa por defecto un espejo de GitHub de terceros. La búsqueda por imagen sube la captura cuando la eliges.",
          "**Petición de función.** La [incidencia #541](https://github.com/xushengfeng/eSearch/issues/541), de un usuario, pide un modo sin conexión y enumera estos ajustes.",
          "**Problema notificado.** Una incidencia abierta dice que la 15.8.0 falla en Mac con Apple silicon con error de firma o aviso de “dañado”; no comprobado aquí."
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "¿Qué es eSearch?",
        content: [
          "**eSearch reúne capturas, OCR, traducción, imágenes fijadas, grabación de pantalla, capturas con desplazamiento y lectura de QR en una app Electron.** La documentación está sobre todo en chino; hay un README en inglés.",
          "La traducción puede usar motores en línea como Google o DeepL con clave de API, los modelos sin conexión de Firefox o un modelo local mediante una dirección compatible con OpenAI, como Ollama. El OCR en línea de Baidu o Youdao es opcional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Descarga la versión para tu sistema desde GitHub Releases.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis y de código abierto"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "Hay versiones x64 y arm64. El README avisa de que macOS puede indicar que el archivo está dañado."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar eSearch",
        content: [
          "**Los pasos siguen el README.**"
        ],
        numberedItems: [
          "Descarga la versión de tu sistema desde [GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest) o ejecuta `winget install esearch` en Windows.",
          "Abre eSearch desde tu lanzador; aparece en la bandeja del sistema.",
          "En los ajustes, desactiva la búsqueda automática si el texto reconocido debe quedarse en el equipo.",
          "Pulsa Alt+C, selecciona una zona y pulsa Intro para reconocer el texto.",
          "Opcional: descarga más modelos de idioma para OCR o los modelos de traducción sin conexión de Firefox."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Sistemas.** Hay versiones para Windows, macOS y Linux en x64 y arm64; Windows 7 y 8 no son compatibles.",
          "**Memoria y GPU.** El README no indica mínimos.",
          "**Espacio en disco.** El paquete incluye un motor de IA y modelos sin conexión, así que ocupa más que una simple herramienta de capturas."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Modelos locales",
        items: [
          "**OCR.** El motor sin conexión integrado se basa en PaddleOCR; el modelo v5 para caracteres raros y otros idiomas se descargan en los ajustes.",
          "**Traducción.** La traducción sin conexión de Firefox funciona sin red una vez descargado el modelo.",
          "**LLM local.** Se puede añadir cualquier servidor compatible con OpenAI; para Ollama la dirección documentada es `http://localhost:11434/v1`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Copiar texto de una imagen.** Pulsa Alt+C, selecciona el texto y pulsa Intro.",
          "**Tener una referencia a la vista.** Fija una captura sobre las demás ventanas.",
          "**Capturar una página larga.** Usa la captura con desplazamiento, vertical u horizontal.",
          "**Grabar un tutorial.** Graba la pantalla con micrófono y audio del sistema."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Dejar la búsqueda automática activa con texto privado.** Cambia antes el ajuste.",
          "**Caracteres que faltan.** Los caracteres raros necesitan el modelo v5 y algunas escrituras una descarga adicional.",
          "**Sin icono en GNOME.** Instala la extensión AppIndicator.",
          "**Omitir el aviso de biblioteca en Windows.** La biblioteca de captura puede requerir una descarga de Microsoft y reiniciar."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El OCR sin conexión no necesita servidor, pero la acción posterior por defecto puede enviar la línea reconocida.** El código de la 15.8.0 abre una línea suelta en Bing si al menos el 20 % de sus caracteres son chinos, y en DeepL en otro caso.",
          "Para quedarte en local, desactiva la búsqueda automática, evita motores en línea y no uses la búsqueda por imagen con capturas privadas. Puede que estos pasos no cubran todas las conexiones."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de Windows, macOS o Linux** que quieren una sola herramienta para capturas, OCR y traducción.",
          "**Personas cuidadosas con la privacidad** dispuestas a cambiar antes los ajustes.",
          "**No es para pantallas sensibles con los ajustes de fábrica.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Text Grab](/es/power-local-llm/text-grab-review)",
            Plataformas: "Windows",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia clave": "Utilidad de OCR solo para Windows, con ventana de edición y transcripción"
          },
          {
            App: "[Stirling-PDF](/es/power-local-llm/stirling-pdf-review)",
            Plataformas: "Windows, macOS, Linux, Docker",
            "Precio / licencia": "Freemium / open core",
            "Diferencia clave": "Conjunto de herramientas PDF con OCR, no de captura de pantalla"
          }
        ],
        note: "Las plataformas y las licencias difieren."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Qué motor OCR usa?",
            a: "Un motor sin conexión basado en PaddleOCR; la documentación y la web citan generaciones de modelo distintas."
          },
          {
            q: "¿Puede traducir con un modelo local?",
            a: "Sí, con un servidor local compatible con OpenAI como Ollama o con los modelos sin conexión de Firefox."
          },
          {
            q: "¿Cuesta algo?",
            a: "No, es gratis y de código abierto; los servicios en línea que conectes pueden cobrar."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "eSearch es una herramienta de capturas muy completa para tres sistemas de escritorio. Considérala sin conexión solo después de revisar los ajustes: los de fábrica pueden enviar una línea reconocida a un sitio web. En Windows, Text Grab es una alternativa más sencilla."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio oficial](https://esearch-app.netlify.app)",
          "[Repositorio de GitHub](https://github.com/xushengfeng/eSearch)",
          "[Versión 15.8.0](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Text Grab](/es/power-local-llm/text-grab-review)",
          "[Reseña de Stirling-PDF](/es/power-local-llm/stirling-pdf-review)",
          "[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    title: "Análise do eSearch: capturas de tela com OCR offline",
    seoTitle: "Análise do eSearch: capturas de tela com OCR offline",
    intro: "O eSearch é uma ferramenta de captura de tela com licença GPL-3.0 para Windows, macOS e Linux que lê texto com OCR offline e pode traduzir, fixar, gravar e pesquisar. Esta análise se baseia no site oficial, no repositório do GitHub, na documentação, no código-fonte e nos chamados, lidos em 25 de dezembro de 2026.",
    metaDescription: "O eSearch é uma ferramenta gratuita (GPL-3.0) de captura para Windows, macOS e Linux com OCR offline, tradução, gravação e captura com rolagem.",
    twitterDescription: "O eSearch é uma ferramenta gratuita (GPL-3.0) de captura para Windows, macOS e Linux com OCR offline, tradução, gravação e captura com rolagem.",
    audience: "Usuários de Windows, macOS e Linux que querem OCR de capturas e tradução e saber quais padrões se conectam à internet.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "esearch análise",
    targetKeywords: [
      "esearch análise",
      "esearch ocr de captura",
      "esearch privacidade",
      "ocr de captura offline",
      "esearch download"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O eSearch é uma ferramenta de captura gratuita que lê texto com OCR no seu próprio computador e inclui tradução, gravação de tela e captura com rolagem.** **Com as configurações padrão da versão 15.8.0, uma única linha reconhecida pode ir para um buscador ou tradutor da web; confira essa opção antes de capturar texto privado.**",
    quickAnswerTop: {
      pt: {
        question: "O eSearch é offline por padrão?",
        answer: "O reconhecimento de texto é: o OCR roda no seu computador. Segundo o código-fonte, uma única linha reconhecida abre depois um buscador ou tradutor, a menos que você mude a configuração.",
        bullets: [
          "Texto com cerca de 20% ou mais de caracteres chineses vai para um buscador, o Bing por padrão.",
          "As demais linhas vão para um tradutor web, o DeepL por padrão.",
          "O app também verifica atualizações ao iniciar."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o eSearch?",
        anchor: "what-is-esearch"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o eSearch",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locais",
        anchor: "local-model-support"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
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
        label: "Para quem é",
        anchor: "who-should-use"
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
            text: "O eSearch é um app de captura com reconhecimento de texto offline, tradução, gravação de tela, captura com rolagem e ferramentas de imagem."
          },
          {
            type: "plain-terms",
            text: "Aperte Alt+C, selecione uma área e a imagem vira texto para copiar ou traduzir."
          }
        ],
        items: [
          "Manutenção: a versão 15.8.0 saiu em 11 de novembro de 2026 e o commit mais recente é de 25 de dezembro de 2026.",
          "Licença e plataformas: GPL-3.0; Windows, macOS e Linux.",
          "OCR: offline, baseado no PaddleOCR; serviços online opcionais.",
          "Privacidade: confira a busca automática antes de capturar algo sensível."
        ],
        callouts: [
          {
            type: "note",
            text: "Baseado no site, no repositório, no código da versão 15.8.0 e em chamados públicos; a PromptQuorum não usou o eSearch."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Busca automática.** Os padrões da 15.8.0 usam a busca automática no modo “auto”, então uma linha reconhecida pode abrir um buscador ou tradutor. Mude isso antes de capturar texto privado.",
          "**Outras conexões.** O app verifica atualizações ao iniciar e usa por padrão um espelho do GitHub de terceiros. A busca por imagem envia a captura quando você a escolhe.",
          "**Pedido de recurso.** O [chamado #541](https://github.com/xushengfeng/eSearch/issues/541), aberto por um usuário, pede um modo offline e lista esses padrões.",
          "**Problema relatado.** Um chamado aberto diz que a 15.8.0 falha em Macs com Apple silicon com erro de assinatura ou aviso de “danificado”; não verificado aqui."
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "O que é o eSearch?",
        content: [
          "**O eSearch reúne captura, OCR, tradução, imagens fixadas, gravação de tela, captura com rolagem e leitura de QR em um app Electron.** A documentação é principalmente em chinês; há um README em inglês.",
          "A tradução pode usar motores online como Google ou DeepL com chave de API, os modelos offline do Firefox ou um modelo local por um endereço compatível com OpenAI, como o Ollama. O OCR online do Baidu ou Youdao é opcional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Baixe a versão do seu sistema no GitHub Releases.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Windows",
            "Como obter": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            "Opção": "macOS",
            "Como obter": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            "Opção": "Linux",
            "Como obter": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis e de código aberto"
          },
          {
            "Opção": "Site",
            "Como obter": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "Há versões x64 e arm64. O README avisa que o macOS pode dizer que o arquivo está danificado."
      },
      setup: {
        id: "setup",
        title: "Como configurar o eSearch",
        content: [
          "**Os passos seguem o README.**"
        ],
        numberedItems: [
          "Baixe a versão do seu sistema em [GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest) ou execute `winget install esearch` no Windows.",
          "Abra o eSearch pelo inicializador; ele aparece na bandeja do sistema.",
          "Nas configurações, desligue a busca automática se o texto reconhecido deve ficar no computador.",
          "Pressione Alt+C, selecione uma área e tecle Enter para reconhecer o texto.",
          "Opcional: baixe mais modelos de idioma para OCR ou os modelos de tradução offline do Firefox."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        items: [
          "**Sistemas.** Há versões para Windows, macOS e Linux em x64 e arm64; Windows 7 e 8 não são compatíveis.",
          "**Memória e GPU.** O README não informa mínimos.",
          "**Espaço em disco.** O pacote traz um motor de IA e modelos offline, por isso é maior que uma ferramenta simples de captura."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Modelos locais",
        items: [
          "**OCR.** O motor offline integrado se baseia no PaddleOCR; o modelo v5 para caracteres raros e outros idiomas são baixados nas configurações.",
          "**Tradução.** A tradução offline do Firefox funciona sem rede depois que o modelo é baixado.",
          "**LLM local.** Qualquer servidor compatível com a OpenAI pode ser adicionado; para o Ollama o endereço documentado é `http://localhost:11434/v1`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Copiar texto de uma imagem.** Pressione Alt+C, selecione o texto e tecle Enter.",
          "**Manter uma referência à vista.** Fixe uma captura sobre as outras janelas.",
          "**Capturar uma página longa.** Use a captura com rolagem, vertical ou horizontal.",
          "**Gravar um tutorial.** Grave a tela com microfone e áudio do sistema."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Deixar a busca automática ligada com texto privado.** Mude a opção antes.",
          "**Caracteres faltando.** Caracteres raros exigem o modelo v5 e algumas escritas um download extra.",
          "**Sem ícone no GNOME.** Instale a extensão AppIndicator.",
          "**Ignorar o aviso de biblioteca no Windows.** A biblioteca de captura pode exigir um download da Microsoft e reinicialização."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O OCR offline não precisa de servidor, mas a ação seguinte padrão pode enviar a linha reconhecida.** O código da 15.8.0 abre uma linha isolada no Bing quando ao menos 20% dos caracteres são chineses e no DeepL nos outros casos.",
          "Para ficar local, desligue a busca automática, evite motores online e não use a busca por imagem em capturas privadas. Essas medidas talvez não cubram todas as conexões."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Usuários de Windows, macOS ou Linux** que querem uma só ferramenta para captura, OCR e tradução.",
          "**Quem se preocupa com privacidade** e aceita mudar os padrões antes.",
          "**Não serve para telas sensíveis com os padrões de fábrica.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Text Grab](/pt/power-local-llm/text-grab-review)",
            Plataformas: "Windows",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Utilitário de OCR só para Windows, com janela de edição e transcrição"
          },
          {
            App: "[Stirling-PDF](/pt/power-local-llm/stirling-pdf-review)",
            Plataformas: "Windows, macOS, Linux, Docker",
            "Preço / licença": "Freemium / open core",
            "Principal diferença": "Conjunto de ferramentas PDF com OCR, não de captura de tela"
          }
        ],
        note: "As plataformas e as licenças diferem."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Qual motor de OCR ele usa?",
            a: "Um motor offline baseado no PaddleOCR; a documentação e o site citam gerações de modelo diferentes."
          },
          {
            q: "Dá para traduzir com modelo local?",
            a: "Sim, com um servidor local compatível com OpenAI como o Ollama ou com os modelos offline do Firefox."
          },
          {
            q: "Custa algo?",
            a: "Não, é grátis e de código aberto; serviços online conectados podem cobrar."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O eSearch é uma ferramenta de captura completa para três sistemas de desktop. Trate-o como offline só depois de conferir as configurações: os padrões podem enviar uma linha reconhecida a um site. No Windows, o Text Grab é uma opção mais simples."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site oficial](https://esearch-app.netlify.app)",
          "[Repositório no GitHub](https://github.com/xushengfeng/eSearch)",
          "[Versão 15.8.0](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Text Grab](/pt/power-local-llm/text-grab-review)",
          "[Análise do Stirling-PDF](/pt/power-local-llm/stirling-pdf-review)",
          "[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    title: "eSearchレビュー：オフラインOCR搭載の無料スクショツール",
    seoTitle: "eSearchレビュー：オフラインOCR搭載の無料スクショツール",
    intro: "eSearchは、オフラインOCRで文字を読み取り、翻訳、画像の固定表示、録画、検索もできる、Windows・macOS・Linux向けのGPL-3.0スクリーンショットツールです。本レビューは公式サイト、GitHubリポジトリ、ドキュメント、ソースコード、Issueを2026年12月25日に閲覧した内容に基づきます。",
    metaDescription: "eSearchはWindows・macOS・Linux向けの無料スクリーンショットツール（GPL-3.0）。オフラインOCR、翻訳、画面録画、スクロール撮影を備えます。",
    twitterDescription: "eSearchはWindows・macOS・Linux向けの無料スクリーンショットツール（GPL-3.0）。オフラインOCR、翻訳、画面録画、スクロール撮影を備えます。",
    audience: "スクリーンショットのOCRと翻訳を使いたく、初期設定のどこで通信が起きるかを知りたいWindows、macOS、Linuxユーザー向けです。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "eSearch レビュー",
    targetKeywords: [
      "eSearch レビュー",
      "eSearch スクリーンショット OCR",
      "eSearch プライバシー",
      "オフライン スクリーンショット OCR",
      "eSearch ダウンロード"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**eSearchは、自分のPC内で動くOCRで文字を読み取り、翻訳、画面録画、スクロール撮影も備えた無料のスクリーンショットツールです。** **バージョン15.8.0の初期設定では、認識した1行がWeb検索やWeb翻訳に送られることがあるため、機密の文字を撮る前に設定を確認してください。**",
    quickAnswerTop: {
      ja: {
        question: "eSearchは初期状態でオフラインですか？",
        answer: "文字認識はオフラインで、OCRはPC内で動きます。ただしソースコードによると、設定を変えない限り、認識した1行はその後Web検索か翻訳ページで開かれます。",
        bullets: [
          "中国語の文字が約20%以上の場合は検索へ（初期はBing）。",
          "それ以外の1行はWeb翻訳へ（初期はDeepL）。",
          "起動時には更新確認も行います。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "eSearchとは",
        anchor: "what-is-esearch"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "eSearchの設定手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-model-support"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替アプリ",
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
        label: "出典",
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
            text: "eSearchは、オフライン文字認識に加え、翻訳、画面録画、スクロール撮影、画像ツールを備えたスクリーンショットアプリです。"
          },
          {
            type: "plain-terms",
            text: "Alt+Cを押して範囲を選ぶと、画像がコピーや翻訳できる文字になります。"
          }
        ],
        items: [
          "更新状況：バージョン15.8.0は2026年11月11日公開、最新のコミットは2026年12月25日です。",
          "ライセンスと対応OS：GPL-3.0、Windows・macOS・Linux。",
          "OCR：PaddleOCRベースのオフライン認識。オンラインOCRは任意。",
          "プライバシー：機密の画面を撮る前に自動検索の設定を確認してください。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式サイト、リポジトリ、15.8.0のソースコード、公開Issueに基づきます。PromptQuorumはeSearchを実機で試していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        items: [
          "**自動検索。** 15.8.0の初期設定は「auto」モードの自動検索で、認識した1行が検索エンジンや翻訳ページを開くことがあります。非公開の文字を撮る前に設定を変えてください。",
          "**その他の通信。** 起動時の更新確認と、初期設定で有効な第三者のGitHubミラーがあります。画像検索は、選んだときに画像をアップロードします。",
          "**機能要望。** 利用者が立てた[Issue #541](https://github.com/xushengfeng/eSearch/issues/541)はオフラインモードを求め、これらの初期設定を挙げています。",
          "**報告されている不具合。** Apple siliconのMacで15.8.0が署名エラーや「壊れている」表示になるという未解決の利用者報告があります（未確認）。"
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "eSearchとは",
        content: [
          "**eSearchは、撮影、OCR、翻訳、画像の固定表示、画面録画、スクロール撮影、QR読み取りをまとめたElectronアプリです。** ドキュメントは主に中国語で、英語のREADMEがあります。",
          "翻訳には、APIキーを使うGoogleやDeepLなどのオンラインサービス、Firefoxのオフライン翻訳モデル、OllamaのようなOpenAI互換アドレス経由のローカルモデルを使えます。BaiduやYoudaoのオンラインOCRは任意です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**お使いのOS向けのビルドをGitHub Releasesから入手します。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Windows",
            "入手方法": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            "項目": "macOS",
            "入手方法": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            "項目": "Linux",
            "入手方法": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            "項目": "価格",
            "入手方法": "無料・オープンソース"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "x64とarm64のビルドがあります。READMEは、macOSがファイルを壊れていると表示する場合があると記しています。"
      },
      setup: {
        id: "setup",
        title: "eSearchの設定手順",
        content: [
          "**手順はREADMEに沿っています。**"
        ],
        numberedItems: [
          "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest)から自分のOS向けをダウンロードするか、Windowsでは `winget install esearch` を実行します。",
          "ランチャーから起動すると、システムトレイに表示されます。",
          "認識した文字をPC内に留めたい場合は、設定で自動検索をオフにします。",
          "Alt+Cを押して範囲を選び、Enterで文字を認識します。",
          "任意：追加のOCR言語モデルやFirefoxのオフライン翻訳モデルを設定からダウンロードします。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        items: [
          "**対応OS。** Windows・macOS・Linux向けにx64版とarm64版があります。Windows 7と8は非対応です。",
          "**メモリとGPU。** READMEに最低要件の記載はありません。",
          "**容量。** AI実行環境とオフラインモデルを含むため、単純な撮影ツールより大きくなります。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "ローカルモデル対応",
        items: [
          "**OCR。** 内蔵のオフラインエンジンはPaddleOCRベースです。珍しい文字向けのv5モデルや他言語は設定からダウンロードします。",
          "**翻訳。** Firefoxのオフライン翻訳は、言語モデルを入れればネットなしで使えます。",
          "**ローカルLLM。** OpenAI互換サーバーを追加できます。Ollamaの場合の記載アドレスは `http://localhost:11434/v1` です。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**画像の文字をコピー。** Alt+Cで文字部分を選び、Enterを押します。",
          "**資料を画面に固定。** 撮影した画像を他のウィンドウの上に貼り付けます。",
          "**長いページを撮影。** 縦横のスクロール撮影を使います。",
          "**手順を録画。** マイク音声とシステム音声を含めて画面を録画します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**機密の文字で自動検索をオンのままにする。** 先に設定を変えてください。",
          "**文字が認識されない。** 珍しい文字はv5モデル、一部の文字体系は追加ダウンロードが必要です。",
          "**GNOMEでアイコンが出ない。** AppIndicator拡張を入れてください。",
          "**Windowsのライブラリ案内を飛ばす。** 撮影用ライブラリはMicrosoftからの入手と再起動が必要な場合があります。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**オフラインOCRはサーバー不要ですが、初期設定の後続動作が認識した行を送ることがあります。** 15.8.0のソースコードでは、中国語の文字が20%以上の1行はBing、それ以外はDeepLで開きます。",
          "ローカルに留めるには、自動検索を切り、オンラインのOCRや翻訳を避け、非公開の画像で画像検索をしないでください。これで全通信を防げるとは限りません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**撮影、OCR、翻訳を1つにまとめたい**Windows、macOS、Linuxのユーザー。",
          "**先に初期設定を変えられる**プライバシー重視の人。",
          "**初期設定のまま機密画面を扱うのには向きません。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替アプリ",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Text Grab](/ja/power-local-llm/text-grab-review)",
            "対応OS": "Windows",
            "価格／ライセンス": "Freemium / MIT",
            "主な違い": "Windows専用のOCRツールで、編集ウィンドウと文字起こしを備えます"
          },
          {
            "アプリ": "[Stirling-PDF](/ja/power-local-llm/stirling-pdf-review)",
            "対応OS": "Windows, macOS, Linux, Docker",
            "価格／ライセンス": "Freemium / open core",
            "主な違い": "画面キャプチャではなくOCR付きのPDFツール群"
          }
        ],
        note: "対応OSとライセンスは異なります。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "どのOCRエンジンを使いますか？",
            a: "PaddleOCRベースのオフラインエンジンです。ドキュメントと公式サイトではモデルの世代表記が異なります。"
          },
          {
            q: "ローカルモデルで翻訳できますか？",
            a: "はい。OllamaのようなOpenAI互換のローカルサーバーやFirefoxのオフラインモデルを設定できます。"
          },
          {
            q: "料金はかかりますか？",
            a: "いいえ。無料のオープンソースです。接続するオンラインサービスは有料の場合があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "eSearchは、3つのデスクトップOSで使える多機能なスクリーンショットツールです。設定を確認してから初めてオフラインと考えてください。初期設定では認識した1行がWebサイトに送られることがあります。Windowsでより簡素なものを探すならText Grabも候補です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[公式サイト](https://esearch-app.netlify.app)",
          "[GitHubリポジトリ](https://github.com/xushengfeng/eSearch)",
          "[リリース 15.8.0](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Text Grabレビュー](/ja/power-local-llm/text-grab-review)",
          "[Stirling-PDFレビュー](/ja/power-local-llm/stirling-pdf-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "eSearch评测：带离线OCR的免费截图工具",
    seoTitle: "eSearch评测：带离线OCR的免费截图工具",
    intro: "eSearch 是一款 GPL-3.0 截图工具，支持 Windows、macOS 和 Linux，用离线 OCR 识别文字，还能翻译、贴图、录屏和搜索。本评测依据官网、GitHub 仓库、文档、源代码和问题追踪（2026年12月25日阅读）。",
    metaDescription: "eSearch 是适用于 Windows、macOS 和 Linux 的免费截图工具（GPL-3.0），提供离线 OCR、翻译、录屏和滚动截屏。",
    twitterDescription: "eSearch 是适用于 Windows、macOS 和 Linux 的免费截图工具（GPL-3.0），提供离线 OCR、翻译、录屏和滚动截屏。",
    audience: "想用截图 OCR 和翻译、并需要知道哪些默认设置会联网的 Windows、macOS 和 Linux 用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "eSearch 评测",
    targetKeywords: [
      "eSearch 评测",
      "eSearch 截图 OCR",
      "eSearch 隐私",
      "离线截图 OCR",
      "eSearch 下载"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**eSearch 是一款免费截图工具，用在本机运行的 OCR 识别文字，并提供翻译、录屏和滚动截屏。** **在 15.8.0 版的默认设置下，单独一行识别结果可能被发送到网页搜索或在线翻译，截取私密文字前请先检查该设置。**",
    quickAnswerTop: {
      zh: {
        question: "eSearch 默认是离线的吗？",
        answer: "文字识别是离线的：OCR 在本机运行。但按源代码，除非修改设置，单行识别结果随后会打开网页搜索或翻译页面。",
        bullets: [
          "汉字占比约 20% 及以上的文字送去搜索，默认必应。",
          "其他单行送去在线翻译，默认 DeepL。",
          "启动时还会检查更新。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "eSearch 是什么？",
        anchor: "what-is-esearch"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "eSearch 设置步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-model-support"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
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
        label: "适合哪些人",
        anchor: "who-should-use"
      },
      {
        label: "同类应用与替代方案",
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
            text: "eSearch 是一款截图应用，支持离线文字识别，还有翻译、录屏、滚动截图和图片工具。"
          },
          {
            type: "plain-terms",
            text: "按 Alt+C 框选区域，图片就变成可复制、可翻译的文字。"
          }
        ],
        items: [
          "维护情况：15.8.0 版发布于2026年11月11日，最新提交日期为2026年12月25日。",
          "许可与平台：GPL-3.0；Windows、macOS 和 Linux。",
          "OCR：基于 PaddleOCR 的离线识别，在线服务可选。",
          "隐私：截取敏感内容前先检查自动搜索设置。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据官网、仓库、15.8.0 版源代码和公开问题；PromptQuorum 未实际试用 eSearch。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**自动搜索。** 15.8.0 默认开启“auto”模式的自动搜索，单行识别结果可能打开搜索引擎或翻译页面。截取私密文字前请先修改。",
          "**其他连接。** 应用启动时检查更新，并默认使用第三方 GitHub 镜像。选择以图搜图时会上传截图。",
          "**功能请求。** 一位用户提交的 [Issue #541](https://github.com/xushengfeng/eSearch/issues/541) 要求提供离线模式，并列出了这些默认项。",
          "**已报告的问题。** 一条未解决的用户报告称，15.8.0 在 Apple 芯片 Mac 上出现签名错误或“已损坏”提示；本文未核实。"
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "eSearch 是什么？",
        content: [
          "**eSearch 把截图、OCR、翻译、贴图、录屏、滚动截图和二维码识别集成在一个 Electron 应用里。** 文档主要为中文，另有英文 README。",
          "翻译可用带 API 密钥的谷歌、DeepL 等在线服务，也可用 Firefox 离线翻译模型，或通过 Ollama 这类 OpenAI 兼容地址调用本地模型。百度或有道在线 OCR 为可选项。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**从 GitHub Releases 下载适合你系统的版本。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "Windows",
            "获取方式": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            "项目": "macOS",
            "获取方式": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            "项目": "Linux",
            "获取方式": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            "项目": "价格",
            "获取方式": "免费开源"
          },
          {
            "项目": "官网",
            "获取方式": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "提供 x64 和 arm64 版本。README 提示 macOS 可能显示文件已损坏。"
      },
      setup: {
        id: "setup",
        title: "eSearch 设置步骤",
        content: [
          "**步骤依据 README。**"
        ],
        numberedItems: [
          "从 [GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest) 下载对应系统的安装包，Windows 也可运行 `winget install esearch`。",
          "从启动器打开 eSearch，它会出现在系统托盘。",
          "如需让识别文字留在本机，请在设置中关闭自动搜索。",
          "按 Alt+C 框选区域，再按回车识别文字。",
          "可选：在设置中下载更多 OCR 语言模型或 Firefox 离线翻译模型。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        items: [
          "**系统。** 提供 Windows、macOS 和 Linux 的 x64 与 arm64 版本；不支持 Windows 7 和 8。",
          "**内存与显卡。** README 未给出最低要求。",
          "**磁盘空间。** 安装包含 AI 运行库和离线模型，比单纯的截图工具大。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "本地模型支持",
        items: [
          "**OCR。** 内置离线引擎基于 PaddleOCR；生僻字用的 v5 模型和更多语言在设置中下载。",
          "**翻译。** Firefox 离线翻译在下载语言模型后可断网使用。",
          "**本地大模型。** 可添加任何兼容 OpenAI 的服务；Ollama 的文档地址为 `http://localhost:11434/v1`。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**从图片中复制文字。** 按 Alt+C 框选文字，再按回车。",
          "**把参考内容钉在屏幕上。** 将截图贴在其他窗口之上。",
          "**截取长页面。** 使用纵向或横向滚动截屏。",
          "**录制操作教程。** 录屏时可同时录麦克风和系统声音。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**处理私密文字时仍开着自动搜索。** 请先修改设置。",
          "**缺字。** 生僻字需要 v5 模型，部分文字系统需另行下载。",
          "**GNOME 下没有图标。** 安装 AppIndicator 扩展。",
          "**忽略 Windows 的依赖库提示。** 截屏库可能需要从微软下载并重启。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**离线 OCR 不需要服务器，但默认的后续动作可能把识别出的文字发出去。** 15.8.0 源代码对汉字占比达 20% 的单行用必应打开，其他用 DeepL。",
          "想保持本地，请关闭自动搜索、避免在线 OCR 和翻译引擎，不要对私密截图使用以图搜图。这些做法未必涵盖所有连接。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**想用一个工具完成截图、OCR 和翻译的** Windows、macOS 或 Linux 用户。",
          "**重视隐私**、愿意先改默认设置的人。",
          "**不适合在默认设置下处理敏感画面。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类应用与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Text Grab](/zh/power-local-llm/text-grab-review)",
            "平台": "Windows",
            "价格／许可证": "Freemium / MIT",
            "主要区别": "仅限 Windows 的 OCR 工具，带编辑窗口和转写功能"
          },
          {
            "应用": "[Stirling-PDF](/zh/power-local-llm/stirling-pdf-review)",
            "平台": "Windows, macOS, Linux, Docker",
            "价格／许可证": "Freemium / open core",
            "主要区别": "带 OCR 的 PDF 工具箱，而非屏幕取字工具"
          }
        ],
        note: "各工具的平台与许可证不同。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "用什么 OCR 引擎？",
            a: "基于 PaddleOCR 的离线引擎；文档与官网标注的模型代际不一致。"
          },
          {
            q: "能用本地模型翻译吗？",
            a: "能，可配置 Ollama 这类 OpenAI 兼容的本地服务器，或 Firefox 离线模型。"
          },
          {
            q: "收费吗？",
            a: "不收费，免费开源；接入的在线服务可能收费。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "eSearch 是一款覆盖三大桌面系统的全能截图工具。请在检查设置之后再把它当作离线工具：默认设置可能把识别出的一行文字发给网站。只用 Windows、想要更简单工具的人可以看看 Text Grab。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[官方网站](https://esearch-app.netlify.app)",
          "[GitHub 仓库](https://github.com/xushengfeng/eSearch)",
          "[15.8.0 版本发布](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Text Grab 评测](/zh/power-local-llm/text-grab-review)",
          "[Stirling-PDF 评测](/zh/power-local-llm/stirling-pdf-review)",
          "[本地 LLM 软件目录](/zh/directory)——本地 AI 工具完整清单。"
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
    title: "مراجعة eSearch: أداة لقطات مجانية مع OCR دون اتصال",
    seoTitle: "مراجعة eSearch: أداة لقطات مجانية مع OCR دون اتصال",
    intro: "eSearch أداة لقطات شاشة بترخيص GPL-3.0 لأنظمة Windows وmacOS وLinux تقرأ النص بتقنية OCR دون اتصال، ويمكنها الترجمة وتثبيت الصور والتسجيل والبحث. تستند هذه المراجعة إلى الموقع الرسمي ومستودع GitHub والتوثيق والشفرة المصدرية وسجل البلاغات، المقروءة في 25 ديسمبر 2026.",
    metaDescription: "eSearch أداة لقطات شاشة مجانية (GPL-3.0) لأنظمة Windows وmacOS وLinux مع OCR دون اتصال وترجمة وتسجيل للشاشة والتقاط بالتمرير.",
    twitterDescription: "eSearch أداة لقطات شاشة مجانية (GPL-3.0) لأنظمة Windows وmacOS وLinux مع OCR دون اتصال وترجمة وتسجيل للشاشة والتقاط بالتمرير.",
    audience: "مستخدمو Windows وmacOS وLinux الذين يريدون OCR للقطات مع الترجمة ومعرفة الإعدادات الافتراضية التي تتصل بالشبكة.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة esearch",
    targetKeywords: [
      "مراجعة esearch",
      "esearch OCR للقطات",
      "خصوصية esearch",
      "OCR للقطات دون اتصال",
      "تنزيل esearch"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**eSearch أداة لقطات مجانية تقرأ النص بتقنية OCR على حاسوبك وتضيف الترجمة وتسجيل الشاشة والتقاط الصفحات بالتمرير.** **ومع الإعدادات الافتراضية في الإصدار 15.8.0 قد يُرسل سطر معترف به إلى بحث أو مترجم عبر الويب، فراجع هذا الإعداد قبل التقاط نص خاص.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل eSearch دون اتصال افتراضيًا؟",
        answer: "التعرف على النص نعم: تعمل تقنية OCR على حاسوبك. ووفق الشفرة المصدرية يُفتح بعدها السطر الواحد المعترف به في بحث أو مترجم ويب ما لم تغيّر الإعداد.",
        bullets: [
          "النص الذي تبلغ نسبة الحروف الصينية فيه نحو 20% أو أكثر يذهب إلى البحث، Bing افتراضيًا.",
          "الأسطر الأخرى تذهب إلى مترجم ويب، DeepL افتراضيًا.",
          "ويتحقق التطبيق من التحديثات عند التشغيل."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو eSearch؟",
        anchor: "what-is-esearch"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد eSearch",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-model-support"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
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
        label: "لمن يناسب",
        anchor: "who-should-use"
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
            text: "eSearch تطبيق لقطات مع تعرّف على النص دون اتصال وترجمة وتسجيل للشاشة ولقطات بالتمرير وأدوات للصور."
          },
          {
            type: "plain-terms",
            text: "تضغط Alt+C وتحدد منطقة فتتحول الصورة إلى نص يمكن نسخه أو ترجمته."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 15.8.0 في 11 نوفمبر 2026، وآخر تعديل على الشفرة في 25 ديسمبر 2026.",
          "الترخيص والمنصات: GPL-3.0؛ Windows وmacOS وLinux.",
          "OCR: دون اتصال على أساس PaddleOCR، مع خدمات اختيارية عبر الإنترنت.",
          "الخصوصية: راجع إعداد البحث التلقائي قبل التقاط أي محتوى حساس."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى الموقع والمستودع وشفرة الإصدار 15.8.0 والبلاغات العامة؛ لم تجرّب PromptQuorum تطبيق eSearch عمليًا."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**البحث التلقائي.** تستخدم الإعدادات الافتراضية في 15.8.0 البحث التلقائي بوضع \"auto\"، فقد يفتح سطر معترف به محرك بحث أو صفحة ترجمة. غيّر ذلك قبل التقاط نص خاص.",
          "**اتصالات أخرى.** يتحقق التطبيق من التحديثات عند التشغيل ويستخدم افتراضيًا مرآة GitHub لطرف ثالث. والبحث بالصورة يرفع اللقطة عند اختيارك له.",
          "**طلب ميزة.** يطلب [البلاغ #541](https://github.com/xushengfeng/eSearch/issues/541) من أحد المستخدمين وضعًا دون اتصال ويعدد هذه الإعدادات.",
          "**مشكلة مُبلَّغ عنها.** يفيد بلاغ مفتوح بأن 15.8.0 يتعطل على أجهزة Mac بمعالج Apple silicon بخطأ توقيع أو رسالة \"تالف\"؛ لم نتحقق من ذلك."
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "ما هو eSearch؟",
        content: [
          "**يجمع eSearch اللقطات وOCR والترجمة وتثبيت الصور وتسجيل الشاشة ولقطات التمرير وقراءة رموز QR في تطبيق Electron.** التوثيق بالصينية في معظمه، ويوجد ملف README بالإنجليزية.",
          "يمكن الترجمة بمحركات عبر الإنترنت مثل Google أو DeepL بمفتاح API، أو بنماذج Firefox دون اتصال، أو بنموذج محلي عبر عنوان متوافق مع OpenAI مثل Ollama. أما OCR عبر Baidu أو Youdao فاختياري."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**نزّل النسخة المناسبة لنظامك من GitHub Releases.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني ومفتوح المصدر"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "تتوفر نسخ x64 وarm64. ويذكر ملف README أن macOS قد يبلّغ بأن الملف تالف."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد eSearch",
        content: [
          "**تتبع الخطوات ملف README.**"
        ],
        numberedItems: [
          "نزّل النسخة المناسبة لنظامك من [GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest)، أو نفّذ `winget install esearch` على Windows.",
          "شغّل eSearch من قائمة التطبيقات؛ يظهر في علبة النظام.",
          "عطّل البحث التلقائي من الإعدادات إذا أردت بقاء النص المعترف به على حاسوبك.",
          "اضغط Alt+C وحدد منطقة ثم اضغط Enter للتعرف على النص.",
          "اختياري: نزّل من الإعدادات نماذج لغات إضافية لـ OCR أو نماذج ترجمة Firefox دون اتصال."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        items: [
          "**الأنظمة.** تتوفر نسخ لـ Windows وmacOS وLinux بمعماريتي x64 وarm64، ولا يُدعم Windows 7 و8.",
          "**الذاكرة ومعالج الرسوميات.** لا يذكر ملف README حدًا أدنى.",
          "**مساحة القرص.** تتضمن الحزمة بيئة تشغيل للذكاء الاصطناعي ونماذج دون اتصال، فهي أكبر من أداة لقطات بسيطة."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "دعم النماذج المحلية",
        items: [
          "**OCR.** يعتمد المحرك المدمج دون اتصال على PaddleOCR، ويُنزَّل من الإعدادات نموذج v5 للمحارف النادرة ولغات أخرى.",
          "**الترجمة.** تعمل ترجمة Firefox دون اتصال بالشبكة بعد تنزيل نموذج اللغة.",
          "**نموذج لغوي محلي.** يمكن إضافة أي خادم متوافق مع OpenAI، والعنوان الموثق لـ Ollama هو `http://localhost:11434/v1`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**نسخ نص من صورة.** اضغط Alt+C وحدد النص ثم Enter.",
          "**إبقاء مرجع أمامك.** ثبّت لقطة فوق النوافذ الأخرى.",
          "**التقاط صفحة طويلة.** استخدم الالتقاط بالتمرير عموديًا أو أفقيًا.",
          "**تسجيل شرح.** سجّل الشاشة مع الميكروفون وصوت النظام."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**ترك البحث التلقائي مفعّلًا مع نص خاص.** غيّر الإعداد أولًا.",
          "**محارف ناقصة.** تحتاج المحارف النادرة إلى نموذج v5، وبعض الكتابات إلى تنزيل إضافي.",
          "**لا أيقونة على GNOME.** ثبّت إضافة AppIndicator.",
          "**تجاهل تنبيه مكتبة Windows.** قد تحتاج مكتبة الالتقاط إلى تنزيل من Microsoft وإعادة تشغيل."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**لا يحتاج OCR دون اتصال إلى خادم، لكن الإجراء التالي الافتراضي قد يرسل السطر المعترف به.** تفتح شفرة 15.8.0 السطر المفرد في Bing إن بلغت الحروف الصينية فيه 20% على الأقل، وإلا في DeepL.",
          "للبقاء محليًا عطّل البحث التلقائي وتجنب المحركات عبر الإنترنت ولا تستخدم البحث بالصورة على لقطات خاصة. وقد لا تشمل هذه الخطوات كل الاتصالات."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو Windows أو macOS أو Linux** الذين يريدون أداة واحدة للقطات وOCR والترجمة.",
          "**المهتمون بالخصوصية** المستعدون لتغيير الإعدادات أولًا.",
          "**لا يناسب الشاشات الحساسة بالإعدادات الافتراضية.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Text Grab](/ar/power-local-llm/text-grab-review)",
            "المنصات": "Windows",
            "السعر / الترخيص": "Freemium / MIT",
            "الفرق الأساسي": "أداة OCR لنظام Windows فقط مع نافذة تحرير وتفريغ صوتي"
          },
          {
            "التطبيق": "[Stirling-PDF](/ar/power-local-llm/stirling-pdf-review)",
            "المنصات": "Windows, macOS, Linux, Docker",
            "السعر / الترخيص": "Freemium / open core",
            "الفرق الأساسي": "مجموعة أدوات PDF مع OCR وليست أداة التقاط للشاشة"
          }
        ],
        note: "تختلف المنصات والتراخيص."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما محرك OCR المستخدم؟",
            a: "محرك دون اتصال مبني على PaddleOCR؛ ويذكر التوثيق والموقع أجيال نماذج مختلفة."
          },
          {
            q: "هل يترجم بنموذج محلي؟",
            a: "نعم، يمكن إعداد خادم محلي متوافق مع OpenAI مثل Ollama أو نماذج Firefox دون اتصال."
          },
          {
            q: "هل له تكلفة؟",
            a: "لا، فهو مجاني ومفتوح المصدر؛ وقد تتقاضى الخدمات المتصلة رسومًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "eSearch أداة لقطات شاملة وقادرة لثلاثة أنظمة مكتبية. لا تعدّه دون اتصال إلا بعد فحص الإعدادات: فالإعدادات الافتراضية قد ترسل سطرًا معترفًا به إلى موقع. ومن يريد أداة أبسط على Windows يمكنه النظر في Text Grab."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الموقع الرسمي](https://esearch-app.netlify.app)",
          "[مستودع GitHub](https://github.com/xushengfeng/eSearch)",
          "[الإصدار 15.8.0](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Text Grab](/ar/power-local-llm/text-grab-review)",
          "[مراجعة Stirling-PDF](/ar/power-local-llm/stirling-pdf-review)",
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
    title: "eSearch 리뷰: 오프라인 OCR을 갖춘 무료 캡처 도구",
    seoTitle: "eSearch 리뷰: 오프라인 OCR을 갖춘 무료 캡처 도구",
    intro: "eSearch는 오프라인 OCR로 글자를 읽고 번역, 이미지 고정, 녹화, 검색까지 하는 Windows·macOS·Linux용 GPL-3.0 스크린샷 도구입니다. 이 리뷰는 공식 웹사이트, GitHub 저장소, 문서, 소스 코드, 이슈를 2026년 12월 25일에 확인한 내용을 근거로 합니다.",
    metaDescription: "eSearch는 Windows·macOS·Linux용 무료 스크린샷 도구(GPL-3.0)로 오프라인 OCR, 번역, 화면 녹화, 스크롤 캡처를 제공합니다.",
    twitterDescription: "eSearch는 Windows·macOS·Linux용 무료 스크린샷 도구(GPL-3.0)로 오프라인 OCR, 번역, 화면 녹화, 스크롤 캡처를 제공합니다.",
    audience: "스크린샷 OCR과 번역을 원하고 어떤 기본 설정이 인터넷에 연결되는지 알아야 하는 Windows, macOS, Linux 사용자에게 맞습니다.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "eSearch 리뷰",
    targetKeywords: [
      "eSearch 리뷰",
      "eSearch 스크린샷 OCR",
      "eSearch 개인정보",
      "오프라인 스크린샷 OCR",
      "eSearch 다운로드"
    ],
    current_models_mentioned: [
      "PaddleOCR"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**eSearch는 내 컴퓨터에서 실행되는 OCR로 글자를 읽고 번역, 화면 녹화, 스크롤 캡처까지 제공하는 무료 스크린샷 도구입니다.** **15.8.0 버전의 기본 설정에서는 인식한 한 줄이 웹 검색이나 웹 번역기로 전송될 수 있으므로 비공개 글자를 캡처하기 전에 설정을 확인하십시오.**",
    quickAnswerTop: {
      ko: {
        question: "eSearch는 기본적으로 오프라인입니까?",
        answer: "글자 인식은 오프라인입니다. OCR은 내 컴퓨터에서 실행됩니다. 다만 소스 코드에 따르면 설정을 바꾸지 않으면 인식한 한 줄이 이후 웹 검색이나 번역 페이지로 열립니다.",
        bullets: [
          "중국어 글자가 약 20% 이상이면 검색으로 가며 기본은 Bing입니다.",
          "그 밖의 한 줄은 웹 번역기로 가며 기본은 DeepL입니다.",
          "실행할 때 업데이트도 확인합니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "eSearch란?",
        anchor: "what-is-esearch"
      },
      {
        label: "다운로드 방법",
        anchor: "get-it"
      },
      {
        label: "eSearch 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-model-support"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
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
        label: "추천 대상",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 앱과 대안",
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
            text: "eSearch는 오프라인 글자 인식에 번역, 화면 녹화, 스크롤 캡처, 이미지 도구를 더한 스크린샷 앱입니다."
          },
          {
            type: "plain-terms",
            text: "Alt+C를 누르고 영역을 선택하면 이미지가 복사하거나 번역할 수 있는 글자가 됩니다."
          }
        ],
        items: [
          "유지 관리: 15.8.0 버전은 2026년 11월 11일에 나왔고 최신 커밋은 2026년 12월 25일입니다.",
          "라이선스와 플랫폼: GPL-3.0, Windows·macOS·Linux.",
          "OCR: PaddleOCR 기반 오프라인 인식, 온라인 서비스는 선택 사항.",
          "개인정보: 민감한 화면을 캡처하기 전에 자동 검색 설정을 확인하십시오."
        ],
        callouts: [
          {
            type: "note",
            text: "웹사이트, 저장소, 15.8.0 소스 코드, 공개 이슈를 근거로 했으며 PromptQuorum은 eSearch를 직접 써 보지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**자동 검색.** 15.8.0 기본 설정은 \"auto\" 모드의 자동 검색을 사용해 인식한 한 줄이 검색 엔진이나 번역 페이지를 열 수 있습니다. 개인 글자를 캡처하기 전에 바꾸십시오.",
          "**다른 연결.** 실행 시 업데이트를 확인하고 기본으로 제3자 GitHub 미러를 씁니다. 이미지 검색은 선택할 때 스크린샷을 업로드합니다.",
          "**기능 요청.** 사용자가 올린 [이슈 #541](https://github.com/xushengfeng/eSearch/issues/541)은 오프라인 모드를 요청하며 이 기본값들을 나열합니다.",
          "**보고된 문제.** Apple silicon Mac에서 15.8.0이 코드 서명 오류나 \"손상됨\" 메시지를 낸다는 미해결 보고가 있으며 여기서는 확인하지 않았습니다."
        ]
      },
      overview: {
        id: "what-is-esearch",
        title: "eSearch란?",
        content: [
          "**eSearch는 캡처, OCR, 번역, 이미지 고정, 화면 녹화, 스크롤 캡처, QR 인식을 한 Electron 앱에 담았습니다.** 문서는 대부분 중국어이며 영어 README가 있습니다.",
          "번역에는 API 키를 쓰는 Google, DeepL 같은 온라인 서비스, Firefox 오프라인 번역 모델, Ollama 같은 OpenAI 호환 주소의 로컬 모델을 사용할 수 있습니다. Baidu나 Youdao 온라인 OCR은 선택 사항입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드 방법",
        content: [
          "**GitHub Releases에서 운영체제에 맞는 버전을 받습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Windows",
            "받는 방법": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), `winget install esearch`"
          },
          {
            "항목": "macOS",
            "받는 방법": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .dmg"
          },
          {
            "항목": "Linux",
            "받는 방법": "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest), .AppImage / .deb / .rpm; AUR `e-search`"
          },
          {
            "항목": "가격",
            "받는 방법": "무료 오픈소스"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[esearch-app.netlify.app](https://esearch-app.netlify.app)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/xushengfeng/eSearch](https://github.com/xushengfeng/eSearch)"
          }
        ],
        note: "x64와 arm64 버전이 있습니다. README는 macOS가 파일이 손상되었다고 표시할 수 있다고 안내합니다."
      },
      setup: {
        id: "setup",
        title: "eSearch 설정 방법",
        content: [
          "**단계는 README를 따릅니다.**"
        ],
        numberedItems: [
          "[GitHub Releases](https://github.com/xushengfeng/eSearch/releases/latest)에서 운영체제에 맞는 빌드를 받거나 Windows에서 `winget install esearch`를 실행합니다.",
          "런처에서 eSearch를 실행하면 시스템 트레이에 나타납니다.",
          "인식한 글자를 컴퓨터에만 두려면 설정에서 자동 검색을 끕니다.",
          "Alt+C를 누르고 영역을 선택한 뒤 Enter로 글자를 인식합니다.",
          "선택 사항: 설정에서 OCR 언어 모델이나 Firefox 오프라인 번역 모델을 추가로 내려받습니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        items: [
          "**운영체제.** Windows·macOS·Linux용 x64와 arm64 빌드가 있으며 Windows 7과 8은 지원하지 않습니다.",
          "**메모리와 GPU.** README에는 최소 사양이 없습니다.",
          "**디스크 공간.** AI 런타임과 오프라인 모델이 포함되어 단순 캡처 도구보다 큽니다."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "로컬 모델 지원",
        items: [
          "**OCR.** 내장 오프라인 엔진은 PaddleOCR 기반이며, 드문 글자용 v5 모델과 다른 언어는 설정에서 내려받습니다.",
          "**번역.** Firefox 오프라인 번역은 언어 모델을 받으면 네트워크 없이 작동합니다.",
          "**로컬 LLM.** OpenAI 호환 서버를 추가할 수 있으며, 문서에 나온 Ollama 주소는 `http://localhost:11434/v1`입니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**이미지의 글자 복사.** Alt+C로 글자를 선택하고 Enter를 누릅니다.",
          "**참고 자료 고정.** 캡처 이미지를 다른 창 위에 붙여 둡니다.",
          "**긴 페이지 캡처.** 세로 또는 가로 스크롤 캡처를 씁니다.",
          "**설명 영상 녹화.** 마이크와 시스템 소리를 함께 화면을 녹화합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**비공개 글자에 자동 검색을 켜 둠.** 먼저 설정을 바꾸십시오.",
          "**글자 누락.** 드문 글자는 v5 모델이, 일부 문자 체계는 추가 다운로드가 필요합니다.",
          "**GNOME에서 아이콘이 없음.** AppIndicator 확장을 설치하십시오.",
          "**Windows 라이브러리 안내 무시.** 캡처 라이브러리는 Microsoft에서 내려받고 재시작해야 할 수 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**오프라인 OCR은 서버가 필요 없지만 기본 후속 동작이 인식한 줄을 보낼 수 있습니다.** 15.8.0 소스 코드는 중국어 글자가 20% 이상인 한 줄은 Bing, 그 밖에는 DeepL로 엽니다.",
          "로컬에만 두려면 자동 검색을 끄고 온라인 OCR·번역을 피하며 개인 스크린샷에는 이미지 검색을 쓰지 마십시오. 이 조치가 모든 연결을 막지는 못할 수 있습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**캡처, OCR, 번역을 한 도구로 원하는** Windows, macOS, Linux 사용자.",
          "**먼저 기본값을 바꿀 수 있는** 개인정보를 중시하는 사람.",
          "**기본 설정 그대로 민감한 화면을 다루기에는 맞지 않습니다.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 앱과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Text Grab](/ko/power-local-llm/text-grab-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "Freemium / MIT",
            "주요 차이": "편집 창과 받아쓰기를 갖춘 Windows 전용 OCR 도구"
          },
          {
            "앱": "[Stirling-PDF](/ko/power-local-llm/stirling-pdf-review)",
            "플랫폼": "Windows, macOS, Linux, Docker",
            "가격 / 라이선스": "Freemium / open core",
            "주요 차이": "화면 캡처가 아닌 OCR이 있는 PDF 도구 모음"
          }
        ],
        note: "플랫폼과 라이선스가 서로 다릅니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "어떤 OCR 엔진을 씁니까?",
            a: "PaddleOCR 기반 오프라인 엔진이며 문서와 웹사이트가 표기한 모델 세대는 서로 다릅니다."
          },
          {
            q: "로컬 모델로 번역할 수 있습니까?",
            a: "예, Ollama 같은 OpenAI 호환 로컬 서버나 Firefox 오프라인 모델을 설정할 수 있습니다."
          },
          {
            q: "비용이 듭니까?",
            a: "아니요, 무료 오픈소스이며 연결한 온라인 서비스는 요금을 받을 수 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "eSearch는 세 가지 데스크톱 운영체제용의 유능한 올인원 캡처 도구입니다. 설정을 확인한 뒤에야 오프라인이라고 보십시오. 기본값은 인식한 한 줄을 웹사이트로 보낼 수 있습니다. Windows에서 더 단순한 도구를 원하면 Text Grab을 살펴보십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[공식 사이트](https://esearch-app.netlify.app)",
          "[GitHub 저장소](https://github.com/xushengfeng/eSearch)",
          "[15.8.0 릴리스](https://github.com/xushengfeng/eSearch/releases/tag/15.8.0)",
          "[defaultSetting.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/main/defaultSetting.ts)",
          "[editor.ts (15.8.0)](https://github.com/xushengfeng/eSearch/blob/15.8.0/src/renderer/editor/editor.ts)",
          "[GitHub issue #541](https://github.com/xushengfeng/eSearch/issues/541)",
          "[GitHub issue #535](https://github.com/xushengfeng/eSearch/issues/535)",
          "[AI setup](https://github.com/xushengfeng/eSearch/blob/master/docs/use/ai.md)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Text Grab 리뷰](/ko/power-local-llm/text-grab-review)",
          "[Stirling-PDF 리뷰](/ko/power-local-llm/stirling-pdf-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
