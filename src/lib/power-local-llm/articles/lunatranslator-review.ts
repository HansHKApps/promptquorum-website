// LunaTranslator Review: the help page's antivirus advice
// Slug: lunatranslator-review
// Companion to: gamestringer-review, immersive-translate-review, libretranslate-review
// Sources (all read 2026-12-25, no hands-on testing): lunatranslator.org / docs.lunatranslator.org (download, basic use, models, OCR, network
// service), the HIllya51/LunaTranslator README, default configuration, updater.py, tcpservice.py, translate.py and release v12.1.4.12.
// Website ownership: repository homepage field and README links point to lunatranslator.org / docs.lunatranslator.org.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://lunatranslator.org",
    nugget: {"angle": "help page suggests switching off real-time protection", "fact": "The official download page says that if the download is flagged as a virus, open Windows Security, turn off real-time protection and download again; it also describes adding a folder exclusion.", "sourceUrl": "https://docs.lunatranslator.org/en/README.html", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: "Productivity & Knowledge Tools",
    title: "LunaTranslator Review: Its Help Suggests Pausing Defender",
    seoTitle: "LunaTranslator Help Says to Pause Antivirus Protection",
    intro: "LunaTranslator is a free, GPL-3.0 visual novel translator for Windows. This review reflects its website and documentation, default configuration, source files and release 12.1.4.12, as checked on 25 December 2026.",
    metaDescription: "LunaTranslator's download page suggests turning off Defender if the file is flagged. What to do instead, how offline translation works and alternatives.",
    twitterDescription: "LunaTranslator's download page suggests turning off Defender if the file is flagged. What to do instead, how offline translation works and alternatives.",
    audience: "Players of Japanese visual novels and other text-heavy games who want a translation overlay on Windows and need to know the trade-offs.",
    readTime: "5 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "LunaTranslator review",
    targetKeywords: [
      "lunatranslator review",
      "lunatranslator offline translation",
      "lunatranslator local llm",
      "lunatranslator virus",
      "visual novel translator",
      "galgame translator local ai"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LunaTranslator (version 12.1.4.12, released 25 December 2026) is a free, open-source Windows tool that pulls text out of visual novels and translates it.** **Its official download page says that if the download is flagged as a virus, you can switch off Windows real-time protection and download again.**",
    quickAnswerTop: {
      "en": {
        "question": "Can LunaTranslator translate offline with a local model?",
        "answer": "Yes. The documentation lists dedicated offline translation models, and the settings code includes a llama.cpp panel that downloads llama.cpp builds and GGUF model files and runs them on your computer. The download itself needs a connection.",
        "bullets": [
          "Windows only, with a separate build for Windows 7 and XP.",
          "Text comes from game hooks or from OCR.",
          "An OCR model is included.",
          "Online translation services can be added if you want them."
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
        "label": "Before You Install LunaTranslator",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LunaTranslator?",
        "anchor": "what-is-lunatranslator"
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
            "text": "LunaTranslator is an open-source Windows translator that reads text from visual novels through hooks or OCR and passes it to the engine you choose."
          },
          {
            "type": "plain-terms",
            "text": "It grabs the words a game shows, hands them to a translator on your PC or online, and shows the result in a window over the game."
          }
        ],
        "items": [
          "Maintenance: release 12.1.4.12 and the latest commits are dated 25 December 2026, so no stale-project warning applies.",
          "Licence: GPL-3.0; the maker asks for voluntary support.",
          "Platform: Windows.",
          "The default configuration file switches on no online translation engine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed or tested LunaTranslator. Statements about behaviour come from its documentation and source files."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LunaTranslator",
        "content": "**Decide how you will handle an antivirus warning before you download.**",
        "items": [
          "Not on the start page: the [download page](https://docs.lunatranslator.org/en/README.html) says that when the download is flagged, you can turn off real-time protection. It explains that hooking injects DLL files, which scanners often flag. We suggest keeping protection on and, only if you trust the file, excluding its folder.",
          "Updates install automatically by default, and the [updater](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py) sends your processor architecture and Windows build target to the project server.",
          "Network service: off unless you switch it on. When on, the [server code](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) listens on all network interfaces, and we found no password check in it.",
          "Embedded translation: the [documentation](https://docs.lunatranslator.org/en/embedtranslate.html) warns that not all games support it and that it may crash a game.",
          "Alternatives: [GameStringer](/power-local-llm/gamestringer-review), [Immersive Translate](/power-local-llm/immersive-translate-review) or [LibreTranslate](/power-local-llm/libretranslate-review); the table below says when each fits."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "What Is LunaTranslator?",
        "content": [
          "**LunaTranslator is a desktop program that extracts game text and shows a translation next to it or, for some games, inside the game.** It reads text by hooking the running game, including several console emulators, or by optical character recognition.",
          "It also offers Japanese word segmentation with readings, dictionary lookup, Anki and Yomitan connections, speech output and Windows speech recognition."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the zip file, extract it and run the program.** The documentation says not to put it in protected folders such as Program Files."
        ],
        "columns": [
          "Option",
          "Where"
        ],
        "rows": [
          {
            "Option": "Download page",
            "Where": "[docs.lunatranslator.org](https://docs.lunatranslator.org/en/README.html)"
          },
          {
            "Option": "Release files",
            "Where": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "Option": "Website",
            "Where": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "Option": "Privacy policy",
            "Where": "No privacy policy found."
          },
          {
            "Option": "Source code",
            "Where": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "Builds for Windows 7 and XP are described as slower, less stable and missing some features."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The items below are the project’s descriptions and were not tested here.**"
        ],
        "items": [
          "**Hooks and OCR.** Text extraction for running games and emulators, plus [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) with a bundled model and other online or offline engines.",
          "**Offline models.** The [model page](https://docs.lunatranslator.org/en/guochandamoxing.html) lists Hy-MT3, Index-Translate and SakuraLLM / GalTransl; the Sakura models translate Japanese into Chinese.",
          "**Built-in runner.** The [settings code](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) downloads llama.cpp builds and GGUF files from Hugging Face or a mirror and starts the server on 127.0.0.1 by default.",
          "**Online engines.** Many translation and large-model services can be configured with your own keys.",
          "**Network service.** Optional web pages and an [HTTP API](https://docs.lunatranslator.org/en/apiservice.html) for translation, OCR and speech."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "What Leaves Your Device",
        "content": [
          "**With an offline model and the bundled OCR, game text can be processed on your PC.** If you enable an online translator, the extracted text goes to that provider.",
          "The [default configuration](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json) enables several online dictionaries, so words you look up are sent to them; update checks also contact the project server."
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
            "App": "[GameStringer](/power-local-llm/gamestringer-review)",
            "Platforms": "Windows, macOS, Linux",
            "Licence": "Source-available",
            "When it fits better": "You want to patch a translation into game files"
          },
          {
            "App": "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Platforms": "Browsers, mobile apps",
            "Licence": "Closed source",
            "When it fits better": "You mainly read web pages, PDFs and subtitles"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Platforms": "Self-hosted server",
            "Licence": "AGPL-3.0",
            "When it fits better": "You need an offline translation API for other software"
          }
        ],
        "note": "Based on the PromptQuorum directory entries for each app; none was tested against LunaTranslator."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does LunaTranslator run on macOS or Linux?",
            "a": "The download page lists Windows versions only."
          },
          {
            "q": "Is LunaTranslator free?",
            "a": "Yes, it is GPL-3.0 software. The maker accepts voluntary support, and online translation services may charge for their own use."
          },
          {
            "q": "Why does my antivirus react to it?",
            "a": "The project says hooking injects DLL files into the game, which makes the files likely to be flagged. We did not scan or verify the files."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LunaTranslator suits Windows players who want text hooking, OCR and a choice of offline or online translation in one place. The main reservation is the security trade-off: hooking tools often trigger scanners, and we would not switch real-time protection off to get one. Download only from the official links and keep the network service off unless you need it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LunaTranslator website](https://lunatranslator.org) — official site, checked 25 December 2026.",
          "[Download page](https://docs.lunatranslator.org/en/README.html) and [release 12.1.4.12](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12).",
          "[Models](https://docs.lunatranslator.org/en/guochandamoxing.html), [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) and [network service](https://docs.lunatranslator.org/en/apiservice.html) documentation.",
          "[Default configuration](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [server code](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) and [updater](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[GameStringer Review](/power-local-llm/gamestringer-review) — translating game files with local or cloud models.",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a self-hosted translation API.",
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review) — bilingual reading in the browser.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "LunaTranslator Review: Its Help Suggests Pausing Defender",
      "description": "LunaTranslator's download page suggests turning off Defender if the file is flagged. What to do instead, how offline translation works and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/lunatranslator-review",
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
          "name": "LunaTranslator",
          "operatingSystem": "Windows",
          "softwareVersion": "12.1.4.12",
          "url": "https://lunatranslator.org"
        },
        {
          "@type": "Thing",
          "name": "Visual novel translator"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lunatranslator-review"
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
          "name": "LunaTranslator Review",
          "item": "https://www.promptquorum.com/power-local-llm/lunatranslator-review"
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
    title: "LunaTranslator Rezension: Hilfe rät, Defender zu pausieren",
    seoTitle: "LunaTranslator: Hilfe rät, den Virenschutz abzuschalten",
    intro: "LunaTranslator ist ein kostenloser Übersetzer für Visual Novels unter GPL-3.0 für Windows. Diese Rezension stützt sich auf Website und Dokumentation, Standardkonfiguration, Quelldateien und Version 12.1.4.12, geprüft am 25. Dezember 2026.",
    metaDescription: "Die Download-Seite von LunaTranslator rät bei Virenmeldung, den Echtzeitschutz abzuschalten. Besserer Weg, Offline-Übersetzung und Alternativen im Blick.",
    twitterDescription: "Die Download-Seite von LunaTranslator rät bei Virenmeldung, den Echtzeitschutz abzuschalten. Besserer Weg, Offline-Übersetzung und Alternativen im Blick.",
    audience: "Für alle, die japanische Visual Novels oder textlastige Spiele unter Windows mit Übersetzungsfenster spielen wollen und die Kompromisse kennen müssen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "LunaTranslator Rezension",
    targetKeywords: [
      "lunatranslator rezension",
      "lunatranslator offline übersetzen",
      "lunatranslator lokales llm",
      "lunatranslator virus",
      "visual novel übersetzer",
      "galgame übersetzer lokale ki"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LunaTranslator (Version 12.1.4.12 vom 25. Dezember 2026) ist ein kostenloses Open-Source-Werkzeug für Windows, das Text aus Visual Novels ausliest und übersetzt.** **Die offizielle Download-Seite sagt: Wird der Download als Virus gemeldet, kann man den Windows-Echtzeitschutz abschalten und erneut laden.**",
    quickAnswerTop: {
      "de": {
        "question": "Kann LunaTranslator offline mit einem lokalen Modell übersetzen?",
        "answer": "Ja. Die Dokumentation nennt spezielle Offline-Übersetzungsmodelle, und der Einstellungscode enthält ein llama.cpp-Feld, das llama.cpp und GGUF-Modelle herunterlädt und auf Ihrem Rechner ausführt. Für den Download ist eine Verbindung nötig.",
        "bullets": [
          "Nur Windows, mit eigener Version für Windows 7 und XP.",
          "Text kommt aus Spiel-Hooks oder per Texterkennung.",
          "Ein OCR-Modell ist enthalten.",
          "Online-Übersetzer lassen sich bei Bedarf hinzufügen."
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
        "label": "Vor der Installation von LunaTranslator",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LunaTranslator?",
        "anchor": "what-is-lunatranslator"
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
            "text": "LunaTranslator ist ein Open-Source-Übersetzer für Windows, der Text aus Visual Novels per Hook oder Texterkennung liest und an die gewählte Engine übergibt."
          },
          {
            "type": "plain-terms",
            "text": "Er greift die Wörter ab, die ein Spiel anzeigt, gibt sie an einen Übersetzer auf dem PC oder im Netz und zeigt das Ergebnis über dem Spiel."
          }
        ],
        "items": [
          "Pflege: Version 12.1.4.12 und die neuesten Commits sind vom 25. Dezember 2026, ein Warnhinweis entfällt daher.",
          "Lizenz: GPL-3.0; der Entwickler bittet um freiwillige Unterstützung.",
          "Plattform: Windows.",
          "Die Standardkonfiguration schaltet keinen Online-Übersetzer ein."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat LunaTranslator weder installiert noch getestet. Angaben zum Verhalten stammen aus Dokumentation und Quelldateien."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von LunaTranslator",
        "content": "**Entscheiden Sie vor dem Download, wie Sie mit einer Virenwarnung umgehen.**",
        "items": [
          "Nicht auf der Startseite: Laut [Download-Seite](https://docs.lunatranslator.org/en/README.html) kann man den Echtzeitschutz abschalten, wenn der Download gemeldet wird. Sie erklärt, dass beim Hooking DLL-Dateien eingeschleust werden, die Scanner oft melden. Wir raten, den Schutz eingeschaltet zu lassen und nur bei Vertrauen den Ordner auszunehmen.",
          "Updates werden standardmäßig automatisch installiert; der [Updater](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py) sendet Prozessorarchitektur und Windows-Zielversion an den Projektserver.",
          "Netzwerkdienst: aus, solange Sie ihn nicht einschalten. Dann lauscht der [Servercode](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) auf allen Netzwerkschnittstellen, und wir fanden darin keine Passwortprüfung.",
          "Eingebettete Übersetzung: Die [Dokumentation](https://docs.lunatranslator.org/en/embedtranslate.html) warnt, dass nicht alle Spiele sie unterstützen und ein Spiel abstürzen kann.",
          "Alternativen: [GameStringer](/de/power-local-llm/gamestringer-review), [Immersive Translate](/de/power-local-llm/immersive-translate-review) oder [LibreTranslate](/de/power-local-llm/libretranslate-review); die Tabelle unten nennt, wann welche passt."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "Was ist LunaTranslator?",
        "content": [
          "**LunaTranslator ist ein Desktop-Programm, das Spieltext ausliest und die Übersetzung daneben oder bei manchen Spielen im Spiel zeigt.** Den Text holt es per Hook aus dem laufenden Spiel, auch aus einigen Konsolen-Emulatoren, oder per Texterkennung.",
          "Dazu kommen japanische Wortzerlegung mit Lesungen, Wörterbuchsuche, Anbindungen an Anki und Yomitan, Sprachausgabe und die Windows-Spracherkennung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Zip-Datei laden, entpacken und das Programm starten.** Laut Dokumentation gehört es nicht in geschützte Ordner wie Program Files."
        ],
        "columns": [
          "Variante",
          "Wo"
        ],
        "rows": [
          {
            "Variante": "Download-Seite",
            "Wo": "[docs.lunatranslator.org](https://docs.lunatranslator.org/en/README.html)"
          },
          {
            "Variante": "Release-Dateien",
            "Wo": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "Variante": "Website",
            "Wo": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "Wo": "Keine Datenschutzerklärung gefunden."
          },
          {
            "Variante": "Quellcode",
            "Wo": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "Die Versionen für Windows 7 und XP gelten als langsamer, weniger stabil und unvollständig."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Die folgenden Punkte sind Angaben des Projekts und wurden hier nicht getestet.**"
        ],
        "items": [
          "**Hooks und OCR.** Textauslese für laufende Spiele und Emulatoren sowie [Texterkennung](https://docs.lunatranslator.org/en/useapis/ocrapi.html) mit mitgeliefertem Modell und weiteren Online- oder Offline-Engines.",
          "**Offline-Modelle.** Die [Modellseite](https://docs.lunatranslator.org/en/guochandamoxing.html) nennt Hy-MT3, Index-Translate und SakuraLLM / GalTransl; die Sakura-Modelle übersetzen Japanisch ins Chinesische.",
          "**Eingebauter Starter.** Der [Einstellungscode](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) lädt llama.cpp und GGUF-Dateien von Hugging Face oder einem Spiegel und startet den Server standardmäßig auf 127.0.0.1.",
          "**Online-Engines.** Viele Übersetzungs- und Sprachmodell-Dienste lassen sich mit eigenen Schlüsseln einrichten.",
          "**Netzwerkdienst.** Optionale Webseiten und eine [HTTP-API](https://docs.lunatranslator.org/en/apiservice.html) für Übersetzung, OCR und Sprache."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Was Ihr Gerät verlässt",
        "content": [
          "**Mit Offline-Modell und mitgelieferter OCR kann der Spieltext auf Ihrem PC verarbeitet werden.** Aktivieren Sie einen Online-Übersetzer, geht der ausgelesene Text an diesen Anbieter.",
          "Die [Standardkonfiguration](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json) schaltet mehrere Online-Wörterbücher ein, nachgeschlagene Wörter werden also dorthin gesendet; auch die Updateprüfung kontaktiert den Projektserver."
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
            "App": "[GameStringer](/de/power-local-llm/gamestringer-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Lizenz": "Source-available",
            "Passt besser, wenn": "Sie Übersetzungen in Spieldateien einbauen wollen"
          },
          {
            "App": "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Plattformen": "Browser, Mobil-Apps",
            "Lizenz": "Closed Source",
            "Passt besser, wenn": "Sie vor allem Webseiten, PDFs und Untertitel lesen"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Plattformen": "Selbst gehosteter Server",
            "Lizenz": "AGPL-3.0",
            "Passt besser, wenn": "Sie eine Offline-API für andere Software brauchen"
          }
        ],
        "note": "Grundlage sind die Einträge im PromptQuorum-Verzeichnis; keine App wurde gegen LunaTranslator getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft LunaTranslator unter macOS oder Linux?",
            "a": "Die Download-Seite führt nur Windows-Versionen auf."
          },
          {
            "q": "Ist LunaTranslator kostenlos?",
            "a": "Ja, es ist GPL-3.0-Software. Der Entwickler nimmt freiwillige Unterstützung an; Online-Übersetzer können eigene Gebühren verlangen."
          },
          {
            "q": "Warum schlägt mein Virenscanner an?",
            "a": "Laut Projekt werden beim Hooking DLL-Dateien in das Spiel eingeschleust, weshalb die Dateien oft gemeldet werden. Wir haben sie nicht geprüft."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LunaTranslator passt zu Windows-Spielern, die Text-Hooking, Texterkennung und die Wahl zwischen Offline- und Online-Übersetzung an einem Ort wollen. Der wichtigste Vorbehalt ist der Sicherheitskompromiss: Hooking-Werkzeuge lösen oft Scanner aus, und wir würden dafür den Echtzeitschutz nicht abschalten. Laden Sie nur über die offiziellen Links und lassen Sie den Netzwerkdienst aus, solange Sie ihn nicht brauchen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LunaTranslator-Website](https://lunatranslator.org) — offizielle Seite, geprüft am 25. Dezember 2026.",
          "[Download-Seite](https://docs.lunatranslator.org/en/README.html) und [Version 12.1.4.12](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12).",
          "Dokumentation zu [Modellen](https://docs.lunatranslator.org/en/guochandamoxing.html), [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) und [Netzwerkdienst](https://docs.lunatranslator.org/en/apiservice.html).",
          "[Standardkonfiguration](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [Servercode](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) und [Updater](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[GameStringer im Überblick](/de/power-local-llm/gamestringer-review) — Spieldateien mit lokalen oder Cloud-Modellen übersetzen.",
          "[LibreTranslate im Überblick](/de/power-local-llm/libretranslate-review) — eine selbst gehostete Übersetzungs-API.",
          "[Immersive Translate im Überblick](/de/power-local-llm/immersive-translate-review) — zweisprachiges Lesen im Browser.",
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
    title: "Avis LunaTranslator : son aide conseille de couper Defender",
    seoTitle: "LunaTranslator : son aide propose de couper l’antivirus",
    intro: "LunaTranslator est un traducteur gratuit de visual novels pour Windows, sous licence GPL-3.0. Cet avis s’appuie sur son site et sa documentation, sa configuration par défaut, ses fichiers source et la version 12.1.4.12, consultés le 25 décembre 2026.",
    metaDescription: "La page de téléchargement de LunaTranslator propose de couper la protection en cas d’alerte. Que faire à la place, traduire hors ligne et comparer.",
    twitterDescription: "La page de téléchargement de LunaTranslator propose de couper la protection en cas d’alerte. Que faire à la place, traduire hors ligne et comparer.",
    audience: "Pour qui joue à des visual novels japonais ou à des jeux très textuels sous Windows avec une fenêtre de traduction et veut connaître les compromis.",
    readTime: "5 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "avis LunaTranslator",
    targetKeywords: [
      "avis lunatranslator",
      "lunatranslator traduction hors ligne",
      "lunatranslator llm local",
      "lunatranslator virus",
      "traducteur visual novel",
      "traducteur galgame ia locale"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LunaTranslator (version 12.1.4.12 du 25 décembre 2026) est un outil Windows gratuit et open source qui extrait le texte des visual novels et le traduit.** **Sa page de téléchargement officielle indique qu’en cas d’alerte virus, on peut désactiver la protection en temps réel de Windows et télécharger à nouveau.**",
    quickAnswerTop: {
      "fr": {
        "question": "LunaTranslator peut-il traduire hors ligne avec un modèle local ?",
        "answer": "Oui. La documentation cite des modèles de traduction hors ligne, et le code des réglages contient un panneau llama.cpp qui télécharge llama.cpp et des modèles GGUF puis les exécute sur votre ordinateur. Le téléchargement demande une connexion.",
        "bullets": [
          "Windows uniquement, avec une version distincte pour Windows 7 et XP.",
          "Le texte vient de crochets dans le jeu ou de l’OCR.",
          "Un modèle d’OCR est inclus.",
          "Des services de traduction en ligne peuvent être ajoutés."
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
        "label": "Avant d’installer LunaTranslator",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LunaTranslator ?",
        "anchor": "what-is-lunatranslator"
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
            "text": "LunaTranslator est un traducteur Windows open source qui lit le texte des visual novels par crochet ou OCR et le transmet au moteur de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Il récupère les mots affichés par le jeu, les confie à un traducteur sur le PC ou en ligne et affiche le résultat par-dessus le jeu."
          }
        ],
        "items": [
          "Maintenance : la version 12.1.4.12 et les derniers commits datent du 25 décembre 2026, aucun avertissement de projet délaissé ne s’applique.",
          "Licence : GPL-3.0 ; l’auteur sollicite un soutien volontaire.",
          "Plateforme : Windows.",
          "La configuration par défaut n’active aucun traducteur en ligne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé ni testé LunaTranslator. Les descriptions de comportement viennent de la documentation et des fichiers source."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LunaTranslator",
        "content": "**Décidez avant de télécharger comment réagir à une alerte antivirus.**",
        "items": [
          "Absent de la page d’accueil : selon la [page de téléchargement](https://docs.lunatranslator.org/en/README.html), on peut couper la protection en temps réel si le fichier est signalé. Elle explique que les crochets injectent des DLL, souvent signalées. Nous conseillons de garder la protection active et, seulement si vous faites confiance au fichier, d’exclure son dossier.",
          "Les mises à jour s’installent automatiquement par défaut ; le [module de mise à jour](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py) envoie l’architecture du processeur et la version Windows visée au serveur du projet.",
          "Service réseau : désactivé tant que vous ne l’activez pas. Activé, le [code serveur](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) écoute sur toutes les interfaces réseau, et nous n’y avons trouvé aucune vérification de mot de passe.",
          "Traduction intégrée au jeu : la [documentation](https://docs.lunatranslator.org/en/embedtranslate.html) prévient que tous les jeux ne la gèrent pas et qu’elle peut faire planter un jeu.",
          "Alternatives : [GameStringer](/fr/power-local-llm/gamestringer-review), [Immersive Translate](/fr/power-local-llm/immersive-translate-review) ou [LibreTranslate](/fr/power-local-llm/libretranslate-review) ; le tableau ci-dessous indique quand choisir chacune."
        ],
        "note": "Consulté le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "Qu’est-ce que LunaTranslator ?",
        "content": [
          "**LunaTranslator est un programme de bureau qui extrait le texte d’un jeu et affiche la traduction à côté ou, pour certains jeux, à l’intérieur.** Il lit le texte en s’accrochant au jeu en cours, y compris plusieurs émulateurs de consoles, ou par reconnaissance optique.",
          "Il propose aussi le découpage des mots japonais avec leur lecture, la recherche dans des dictionnaires, des liens avec Anki et Yomitan, la synthèse vocale et la reconnaissance vocale de Windows."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez l’archive zip, extrayez-la et lancez le programme.** La documentation déconseille les dossiers protégés comme Program Files."
        ],
        "columns": [
          "Option",
          "Où"
        ],
        "rows": [
          {
            "Option": "Page de téléchargement",
            "Où": "[docs.lunatranslator.org](https://docs.lunatranslator.org/en/README.html)"
          },
          {
            "Option": "Fichiers de version",
            "Où": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "Option": "Site web",
            "Où": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "Option": "Confidentialité",
            "Où": "Aucune politique trouvée."
          },
          {
            "Option": "Code source",
            "Où": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "Les versions pour Windows 7 et XP sont décrites comme plus lentes, moins stables et incomplètes."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Les éléments suivants sont les descriptions du projet, non testées ici.**"
        ],
        "items": [
          "**Crochets et OCR.** Extraction du texte des jeux et émulateurs, et [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) avec un modèle fourni et d’autres moteurs en ligne ou hors ligne.",
          "**Modèles hors ligne.** La [page des modèles](https://docs.lunatranslator.org/en/guochandamoxing.html) cite Hy-MT3, Index-Translate et SakuraLLM / GalTransl ; les modèles Sakura traduisent du japonais vers le chinois.",
          "**Lanceur intégré.** Le [code des réglages](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) télécharge llama.cpp et des fichiers GGUF depuis Hugging Face ou un miroir et démarre le serveur sur 127.0.0.1 par défaut.",
          "**Moteurs en ligne.** De nombreux services de traduction et de grands modèles se configurent avec vos propres clés.",
          "**Service réseau.** Pages web et [API HTTP](https://docs.lunatranslator.org/en/apiservice.html) facultatives pour la traduction, l’OCR et la voix."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Ce qui quitte votre appareil",
        "content": [
          "**Avec un modèle hors ligne et l’OCR fournie, le texte du jeu peut être traité sur votre PC.** Si vous activez un traducteur en ligne, le texte extrait part chez ce fournisseur.",
          "La [configuration par défaut](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json) active plusieurs dictionnaires en ligne : les mots consultés leur sont envoyés ; la vérification des mises à jour contacte aussi le serveur du projet."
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
            "Application": "[GameStringer](/fr/power-local-llm/gamestringer-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Licence": "Source disponible",
            "Préférable si": "Vous voulez intégrer la traduction aux fichiers du jeu"
          },
          {
            "Application": "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "Plateformes": "Navigateurs, mobiles",
            "Licence": "Code fermé",
            "Préférable si": "Vous lisez surtout pages web, PDF et sous-titres"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Serveur auto-hébergé",
            "Licence": "AGPL-3.0",
            "Préférable si": "Il vous faut une API hors ligne pour d’autres logiciels"
          }
        ],
        "note": "D’après les fiches de l’annuaire PromptQuorum ; aucune n’a été testée face à LunaTranslator."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LunaTranslator fonctionne-t-il sous macOS ou Linux ?",
            "a": "La page de téléchargement ne propose que des versions Windows."
          },
          {
            "q": "LunaTranslator est-il gratuit ?",
            "a": "Oui, c’est un logiciel GPL-3.0. L’auteur accepte un soutien volontaire et les services en ligne peuvent facturer leur propre usage."
          },
          {
            "q": "Pourquoi mon antivirus réagit-il ?",
            "a": "Selon le projet, les crochets injectent des DLL dans le jeu, ce qui fait souvent signaler les fichiers. Nous ne les avons pas analysés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LunaTranslator convient aux joueurs Windows qui veulent au même endroit l’extraction de texte, l’OCR et le choix entre traduction hors ligne et en ligne. La principale réserve est le compromis de sécurité : ces outils déclenchent souvent les antivirus, et nous ne couperions pas la protection en temps réel pour autant. Téléchargez uniquement depuis les liens officiels et laissez le service réseau désactivé sans besoin."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de LunaTranslator](https://lunatranslator.org) — site officiel, consulté le 25 décembre 2026.",
          "[Page de téléchargement](https://docs.lunatranslator.org/en/README.html) et [version 12.1.4.12](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12).",
          "Documentation : [modèles](https://docs.lunatranslator.org/en/guochandamoxing.html), [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) et [service réseau](https://docs.lunatranslator.org/en/apiservice.html).",
          "[Configuration par défaut](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [code serveur](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) et [mise à jour](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur GameStringer](/fr/power-local-llm/gamestringer-review) — traduire les fichiers de jeux avec des modèles locaux ou cloud.",
          "[Avis sur LibreTranslate](/fr/power-local-llm/libretranslate-review) — une API de traduction auto-hébergée.",
          "[Avis sur Immersive Translate](/fr/power-local-llm/immersive-translate-review) — la lecture bilingue dans le navigateur.",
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
    title: "LunaTranslator: su ayuda sugiere pausar Windows Defender",
    seoTitle: "LunaTranslator: su ayuda propone apagar el antivirus",
    intro: "LunaTranslator es un traductor gratuito de novelas visuales para Windows con licencia GPL-3.0. Esta reseña se basa en su web y documentación, la configuración por defecto, archivos fuente y la versión 12.1.4.12, revisados el 25 de diciembre de 2026.",
    metaDescription: "La página de descarga de LunaTranslator sugiere apagar la protección si salta el antivirus. Qué hacer, traducción sin conexión y alternativas.",
    twitterDescription: "La página de descarga de LunaTranslator sugiere apagar la protección si salta el antivirus. Qué hacer, traducción sin conexión y alternativas.",
    audience: "Para quien juega novelas visuales japonesas o juegos con mucho texto en Windows con una ventana de traducción y quiere conocer las contrapartidas.",
    readTime: "5 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de LunaTranslator",
    targetKeywords: [
      "lunatranslator reseña",
      "lunatranslator traducir sin conexión",
      "lunatranslator llm local",
      "lunatranslator virus",
      "traductor de novelas visuales",
      "traductor galgame ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LunaTranslator (versión 12.1.4.12, del 25 de diciembre de 2026) es una herramienta gratuita de código abierto para Windows que extrae el texto de novelas visuales y lo traduce.** **Su página oficial de descarga dice que, si el archivo se marca como virus, se puede desactivar la protección en tiempo real de Windows y descargar de nuevo.**",
    quickAnswerTop: {
      "es": {
        "question": "¿Puede LunaTranslator traducir sin conexión con un modelo local?",
        "answer": "Sí. La documentación cita modelos de traducción sin conexión y el código de ajustes incluye un panel de llama.cpp que descarga llama.cpp y modelos GGUF y los ejecuta en tu equipo. La descarga necesita conexión.",
        "bullets": [
          "Solo Windows, con versión aparte para Windows 7 y XP.",
          "El texto llega por ganchos en el juego o por OCR.",
          "Incluye un modelo de OCR.",
          "Se pueden añadir servicios de traducción en línea."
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
        "label": "Antes de instalar LunaTranslator",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LunaTranslator?",
        "anchor": "what-is-lunatranslator"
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
            "text": "LunaTranslator es un traductor de código abierto para Windows que lee el texto de novelas visuales con ganchos u OCR y lo envía al motor que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Recoge las palabras que muestra el juego, las pasa a un traductor en el PC o en internet y enseña el resultado sobre el juego."
          }
        ],
        "items": [
          "Mantenimiento: la versión 12.1.4.12 y los últimos commits son del 25 de diciembre de 2026, así que no se aplica aviso de abandono.",
          "Licencia: GPL-3.0; el autor pide apoyo voluntario.",
          "Plataforma: Windows.",
          "La configuración por defecto no activa ningún traductor en línea."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado ni probado LunaTranslator. Lo que se dice sobre su funcionamiento procede de la documentación y los archivos fuente."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LunaTranslator",
        "content": "**Decide antes de descargar cómo actuarás ante un aviso del antivirus.**",
        "items": [
          "No está en la portada: según la [página de descarga](https://docs.lunatranslator.org/en/README.html), se puede apagar la protección en tiempo real si el archivo se marca. Explica que los ganchos inyectan archivos DLL, que los antivirus marcan a menudo. Aconsejamos mantener la protección y, solo si confías en el archivo, excluir su carpeta.",
          "Las actualizaciones se instalan solas por defecto; el [actualizador](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py) envía la arquitectura del procesador y la versión de Windows al servidor del proyecto.",
          "Servicio de red: apagado hasta que lo actives. Al activarlo, el [código del servidor](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) escucha en todas las interfaces de red y no encontramos en él comprobación de contraseña.",
          "Traducción incrustada: la [documentación](https://docs.lunatranslator.org/en/embedtranslate.html) avisa de que no todos los juegos la admiten y puede hacer que un juego se cierre.",
          "Alternativas: [GameStringer](/es/power-local-llm/gamestringer-review), [Immersive Translate](/es/power-local-llm/immersive-translate-review) o [LibreTranslate](/es/power-local-llm/libretranslate-review); la tabla de abajo indica cuándo encaja cada una."
        ],
        "note": "Consultado el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "¿Qué es LunaTranslator?",
        "content": [
          "**LunaTranslator es un programa de escritorio que extrae el texto de un juego y muestra la traducción al lado o, en algunos juegos, dentro.** Lee el texto enganchándose al juego en marcha, también a varios emuladores de consolas, o mediante reconocimiento óptico.",
          "Además ofrece segmentación de palabras japonesas con lecturas, búsqueda en diccionarios, conexión con Anki y Yomitan, síntesis de voz y el reconocimiento de voz de Windows."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el zip, descomprímelo y ejecuta el programa.** La documentación pide no ponerlo en carpetas protegidas como Program Files."
        ],
        "columns": [
          "Opción",
          "Dónde"
        ],
        "rows": [
          {
            "Opción": "Página de descarga",
            "Dónde": "[docs.lunatranslator.org](https://docs.lunatranslator.org/en/README.html)"
          },
          {
            "Opción": "Archivos de la versión",
            "Dónde": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "Opción": "Sitio web",
            "Dónde": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "Opción": "Privacidad",
            "Dónde": "No se encontró política de privacidad."
          },
          {
            "Opción": "Código fuente",
            "Dónde": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "Las versiones para Windows 7 y XP se describen como más lentas, menos estables e incompletas."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Los puntos siguientes son descripciones del proyecto y no se han probado aquí.**"
        ],
        "items": [
          "**Ganchos y OCR.** Extracción de texto de juegos y emuladores, y [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) con un modelo incluido y otros motores en línea o sin conexión.",
          "**Modelos sin conexión.** La [página de modelos](https://docs.lunatranslator.org/en/guochandamoxing.html) cita Hy-MT3, Index-Translate y SakuraLLM / GalTransl; los modelos Sakura traducen del japonés al chino.",
          "**Lanzador integrado.** El [código de ajustes](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) descarga llama.cpp y archivos GGUF de Hugging Face o un espejo y arranca el servidor en 127.0.0.1 por defecto.",
          "**Motores en línea.** Muchos servicios de traducción y grandes modelos se configuran con tus propias claves.",
          "**Servicio de red.** Páginas web y [API HTTP](https://docs.lunatranslator.org/en/apiservice.html) opcionales para traducción, OCR y voz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Qué sale de tu dispositivo",
        "content": [
          "**Con un modelo sin conexión y el OCR incluido, el texto del juego puede procesarse en tu PC.** Si activas un traductor en línea, el texto extraído va a ese proveedor.",
          "La [configuración por defecto](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json) activa varios diccionarios en línea, así que las palabras que consultas se les envían; la búsqueda de actualizaciones también contacta con el servidor del proyecto."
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
            "App": "[GameStringer](/es/power-local-llm/gamestringer-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licencia": "Código disponible",
            "Encaja mejor si": "Quieres integrar la traducción en los archivos del juego"
          },
          {
            "App": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Plataformas": "Navegadores, móviles",
            "Licencia": "Código cerrado",
            "Encaja mejor si": "Lees sobre todo webs, PDF y subtítulos"
          },
          {
            "App": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Plataformas": "Servidor autoalojado",
            "Licencia": "AGPL-3.0",
            "Encaja mejor si": "Necesitas una API sin conexión para otro software"
          }
        ],
        "note": "Según las fichas del directorio de PromptQuorum; ninguna se ha probado frente a LunaTranslator."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿LunaTranslator funciona en macOS o Linux?",
            "a": "La página de descarga solo ofrece versiones para Windows."
          },
          {
            "q": "¿LunaTranslator es gratis?",
            "a": "Sí, es software GPL-3.0. El autor acepta apoyo voluntario y los servicios en línea pueden cobrar por su propio uso."
          },
          {
            "q": "¿Por qué reacciona mi antivirus?",
            "a": "Según el proyecto, los ganchos inyectan archivos DLL en el juego y por eso suelen marcarse. No hemos analizado los archivos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LunaTranslator encaja con jugadores de Windows que quieren en un solo sitio extracción de texto, OCR y elegir entre traducción sin conexión o en línea. La principal reserva es la contrapartida de seguridad: estas herramientas suelen activar los antivirus y nosotros no apagaríamos la protección en tiempo real por ello. Descarga solo desde los enlaces oficiales y deja el servicio de red apagado si no lo necesitas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de LunaTranslator](https://lunatranslator.org) — sitio oficial, consultado el 25 de diciembre de 2026.",
          "[Página de descarga](https://docs.lunatranslator.org/en/README.html) y [versión 12.1.4.12](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12).",
          "Documentación de [modelos](https://docs.lunatranslator.org/en/guochandamoxing.html), [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) y [servicio de red](https://docs.lunatranslator.org/en/apiservice.html).",
          "[Configuración por defecto](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [código del servidor](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) y [actualizador](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de GameStringer](/es/power-local-llm/gamestringer-review) — traducir archivos de juegos con modelos locales o en la nube.",
          "[Reseña de LibreTranslate](/es/power-local-llm/libretranslate-review) — una API de traducción autoalojada.",
          "[Reseña de Immersive Translate](/es/power-local-llm/immersive-translate-review) — lectura bilingüe en el navegador.",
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
    title: "LunaTranslator: a ajuda sugere desativar o Defender",
    seoTitle: "LunaTranslator: a ajuda propõe desligar o antivírus",
    intro: "O LunaTranslator é um tradutor gratuito de visual novels para Windows com licença GPL-3.0. Esta análise se baseia no site e na documentação, na configuração padrão, nos arquivos-fonte e na versão 12.1.4.12, verificados em 25 de dezembro de 2026.",
    metaDescription: "A página de download do LunaTranslator sugere desligar a proteção se houver alerta. O que fazer, tradução offline e alternativas para comparar.",
    twitterDescription: "A página de download do LunaTranslator sugere desligar a proteção se houver alerta. O que fazer, tradução offline e alternativas para comparar.",
    audience: "Para quem joga visual novels japonesas ou jogos com muito texto no Windows com uma janela de tradução e quer conhecer as contrapartidas.",
    readTime: "5 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do LunaTranslator",
    targetKeywords: [
      "lunatranslator análise",
      "lunatranslator tradução offline",
      "lunatranslator llm local",
      "lunatranslator vírus",
      "tradutor de visual novel",
      "tradutor galgame ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O LunaTranslator (versão 12.1.4.12, de 25 de dezembro de 2026) é uma ferramenta gratuita e de código aberto para Windows que extrai o texto de visual novels e o traduz.** **A página oficial de download diz que, se o arquivo for marcado como vírus, dá para desligar a proteção em tempo real do Windows e baixar de novo.**",
    quickAnswerTop: {
      "pt": {
        "question": "O LunaTranslator traduz offline com um modelo local?",
        "answer": "Sim. A documentação cita modelos de tradução offline, e o código das configurações traz um painel do llama.cpp que baixa o llama.cpp e modelos GGUF e os executa no seu computador. O download exige conexão.",
        "bullets": [
          "Somente Windows, com versão separada para Windows 7 e XP.",
          "O texto vem de ganchos no jogo ou de OCR.",
          "Há um modelo de OCR incluído.",
          "Serviços de tradução online podem ser adicionados."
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
        "label": "Antes de instalar o LunaTranslator",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o LunaTranslator?",
        "anchor": "what-is-lunatranslator"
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
            "text": "O LunaTranslator é um tradutor de código aberto para Windows que lê o texto de visual novels por ganchos ou OCR e o envia ao motor que você escolher."
          },
          {
            "type": "plain-terms",
            "text": "Ele pega as palavras que o jogo mostra, entrega a um tradutor no PC ou na internet e exibe o resultado sobre o jogo."
          }
        ],
        "items": [
          "Manutenção: a versão 12.1.4.12 e os últimos commits são de 25 de dezembro de 2026, então não há aviso de projeto parado.",
          "Licença: GPL-3.0; o autor pede apoio voluntário.",
          "Plataforma: Windows.",
          "A configuração padrão não ativa nenhum tradutor online."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não instalou nem testou o LunaTranslator. As afirmações sobre o comportamento vêm da documentação e dos arquivos-fonte."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LunaTranslator",
        "content": "**Decida antes de baixar como vai lidar com um alerta do antivírus.**",
        "items": [
          "Não está na página inicial: segundo a [página de download](https://docs.lunatranslator.org/en/README.html), dá para desligar a proteção em tempo real se o arquivo for marcado. Ela explica que os ganchos injetam arquivos DLL, muitas vezes marcados. Sugerimos manter a proteção e, só se você confiar no arquivo, excluir a pasta.",
          "As atualizações são instaladas automaticamente por padrão; o [atualizador](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py) envia a arquitetura do processador e a versão do Windows ao servidor do projeto.",
          "Serviço de rede: desligado até você ativar. Ativado, o [código do servidor](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) escuta em todas as interfaces de rede, e não encontramos nele verificação de senha.",
          "Tradução embutida: a [documentação](https://docs.lunatranslator.org/en/embedtranslate.html) avisa que nem todo jogo aceita e que ela pode travar o jogo.",
          "Alternativas: [GameStringer](/pt/power-local-llm/gamestringer-review), [Immersive Translate](/pt/power-local-llm/immersive-translate-review) ou [LibreTranslate](/pt/power-local-llm/libretranslate-review); a tabela abaixo mostra quando cada uma serve."
        ],
        "note": "Consultado em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "O que é o LunaTranslator?",
        "content": [
          "**O LunaTranslator é um programa de desktop que extrai o texto de um jogo e mostra a tradução ao lado ou, em alguns jogos, dentro dele.** Ele lê o texto se prendendo ao jogo em execução, inclusive a vários emuladores de console, ou por reconhecimento óptico.",
          "Também oferece segmentação de palavras japonesas com leituras, consulta a dicionários, ligação com Anki e Yomitan, síntese de voz e o reconhecimento de fala do Windows."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o zip, extraia e execute o programa.** A documentação pede para não colocá-lo em pastas protegidas como Program Files."
        ],
        "columns": [
          "Opção",
          "Onde"
        ],
        "rows": [
          {
            "Opção": "Página de download",
            "Onde": "[docs.lunatranslator.org](https://docs.lunatranslator.org/en/README.html)"
          },
          {
            "Opção": "Arquivos da versão",
            "Onde": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "Opção": "Site",
            "Onde": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "Opção": "Privacidade",
            "Onde": "Nenhuma política de privacidade encontrada."
          },
          {
            "Opção": "Código-fonte",
            "Onde": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "As versões para Windows 7 e XP são descritas como mais lentas, menos estáveis e incompletas."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens abaixo são descrições do projeto e não foram testados aqui.**"
        ],
        "items": [
          "**Ganchos e OCR.** Extração de texto de jogos e emuladores, além de [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) com um modelo incluído e outros motores online ou offline.",
          "**Modelos offline.** A [página de modelos](https://docs.lunatranslator.org/en/guochandamoxing.html) cita Hy-MT3, Index-Translate e SakuraLLM / GalTransl; os modelos Sakura traduzem do japonês para o chinês.",
          "**Inicializador embutido.** O [código das configurações](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) baixa o llama.cpp e arquivos GGUF do Hugging Face ou de um espelho e inicia o servidor em 127.0.0.1 por padrão.",
          "**Motores online.** Muitos serviços de tradução e de grandes modelos podem ser configurados com suas chaves.",
          "**Serviço de rede.** Páginas web e [API HTTP](https://docs.lunatranslator.org/en/apiservice.html) opcionais para tradução, OCR e voz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "O que sai do seu aparelho",
        "content": [
          "**Com um modelo offline e o OCR incluído, o texto do jogo pode ser processado no seu PC.** Se você ativar um tradutor online, o texto extraído vai para esse provedor.",
          "A [configuração padrão](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json) ativa vários dicionários online, então as palavras consultadas são enviadas a eles; a verificação de atualizações também contata o servidor do projeto."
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
            "App": "[GameStringer](/pt/power-local-llm/gamestringer-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licença": "Código disponível",
            "Serve melhor se": "Você quer inserir a tradução nos arquivos do jogo"
          },
          {
            "App": "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Plataformas": "Navegadores, celulares",
            "Licença": "Código fechado",
            "Serve melhor se": "Você lê principalmente sites, PDFs e legendas"
          },
          {
            "App": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Plataformas": "Servidor auto-hospedado",
            "Licença": "AGPL-3.0",
            "Serve melhor se": "Você precisa de uma API offline para outros programas"
          }
        ],
        "note": "Com base nas fichas do diretório do PromptQuorum; nenhuma foi testada contra o LunaTranslator."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LunaTranslator roda no macOS ou Linux?",
            "a": "A página de download lista apenas versões para Windows."
          },
          {
            "q": "O LunaTranslator é gratuito?",
            "a": "Sim, é software GPL-3.0. O autor aceita apoio voluntário, e serviços online podem cobrar pelo próprio uso."
          },
          {
            "q": "Por que meu antivírus reage?",
            "a": "Segundo o projeto, os ganchos injetam arquivos DLL no jogo, por isso eles costumam ser marcados. Não analisamos os arquivos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LunaTranslator serve a quem joga no Windows e quer num só lugar extração de texto, OCR e a escolha entre tradução offline ou online. A principal ressalva é a contrapartida de segurança: ferramentas desse tipo costumam acionar antivírus, e nós não desligaríamos a proteção em tempo real por isso. Baixe apenas pelos links oficiais e deixe o serviço de rede desligado se não precisar dele."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do LunaTranslator](https://lunatranslator.org) — site oficial, consultado em 25 de dezembro de 2026.",
          "[Página de download](https://docs.lunatranslator.org/en/README.html) e [versão 12.1.4.12](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12).",
          "Documentação de [modelos](https://docs.lunatranslator.org/en/guochandamoxing.html), [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) e [serviço de rede](https://docs.lunatranslator.org/en/apiservice.html).",
          "[Configuração padrão](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [código do servidor](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) e [atualizador](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do GameStringer](/pt/power-local-llm/gamestringer-review) — traduzir arquivos de jogos com modelos locais ou na nuvem.",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — uma API de tradução auto-hospedada.",
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review) — leitura bilíngue no navegador.",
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
    title: "LunaTranslatorのヘルプはDefender停止を案内",
    seoTitle: "LunaTranslatorのヘルプが保護の停止を案内する件",
    intro: "LunaTranslatorはWindows向けの無料ビジュアルノベル翻訳ツールで、ライセンスはGPL-3.0です。このレビューは、2026年12月25日に確認した公式サイトとドキュメント、初期設定、ソース、バージョン12.1.4.12に基づきます。",
    metaDescription: "LunaTranslatorのダウンロード案内は、ウイルス検出時にリアルタイム保護を切る方法を示します。代わりの対処、オフライン翻訳、代替候補を解説します。",
    twitterDescription: "LunaTranslatorのダウンロード案内は、ウイルス検出時にリアルタイム保護を切る方法を示します。代わりの対処、オフライン翻訳、代替候補を解説します。",
    audience: "Windowsで日本語のビジュアルノベルや文章の多いゲームを翻訳表示で遊びたく、注意点も知っておきたい人向けです。",
    readTime: "5分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "LunaTranslator レビュー",
    targetKeywords: [
      "lunatranslator レビュー",
      "lunatranslator オフライン翻訳",
      "lunatranslator ローカルllm",
      "lunatranslator ウイルス",
      "ビジュアルノベル 翻訳ツール",
      "ギャルゲー 翻訳 ローカルAI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LunaTranslator（2026年12月25日公開のバージョン12.1.4.12）は、ビジュアルノベルから文章を取り出して翻訳する、Windows向けの無料オープンソースツールです。** **公式のダウンロードページは、ウイルスと判定された場合はWindowsのリアルタイム保護を切って再ダウンロードできると案内しています。**",
    quickAnswerTop: {
      "ja": {
        "question": "LunaTranslatorはローカルモデルでオフライン翻訳できますか？",
        "answer": "できます。ドキュメントはオフライン翻訳専用モデルを挙げ、設定画面のコードにはllama.cppとGGUFモデルをダウンロードしてPC上で動かす項目があります。ダウンロードには通信が必要です。",
        "bullets": [
          "Windows専用で、Windows 7とXP向けは別ビルドです。",
          "文章はゲームへのフックかOCRで取得します。",
          "OCRモデルが同梱されています。",
          "必要ならオンライン翻訳も追加できます。"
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
        "label": "LunaTranslatorを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "LunaTranslatorとは",
        "anchor": "what-is-lunatranslator"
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
            "text": "LunaTranslatorは、フックやOCRでビジュアルノベルの文章を読み取り、選んだ翻訳エンジンに渡すWindows向けのオープンソースツールです。"
          },
          {
            "type": "plain-terms",
            "text": "ゲームに表示される言葉を取り出し、PC内かオンラインの翻訳に渡して、ゲームの上に結果を表示します。"
          }
        ],
        "items": [
          "メンテナンス：バージョン12.1.4.12と最新コミットは2026年12月25日付で、更新停止の警告は該当しません。",
          "ライセンス：GPL-3.0。作者は任意の支援を募っています。",
          "対応環境：Windows。",
          "初期設定ファイルではオンライン翻訳は有効になっていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLunaTranslatorをインストールも検証もしていません。動作の記述はドキュメントとソースに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LunaTranslatorを導入する前に",
        "content": "**ウイルス警告が出たときの対応を、ダウンロードの前に決めておきましょう。**",
        "items": [
          "トップページには書かれていない点：[ダウンロードページ](https://docs.lunatranslator.org/ja/README.html)は、検出された場合にリアルタイム保護を切る手順を示します。フックはDLLを注入するため検出されやすいという説明です。当サイトは保護を有効のままにし、ファイルを信頼できる場合だけフォルダーを除外することを勧めます。",
          "更新は初期設定で自動適用されます。[更新処理](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)はCPUの種類とWindowsの対象版をプロジェクトのサーバーに送ります。",
          "ネットワークサービスは有効にしない限り停止しています。有効にすると[サーバーのコード](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py)は全ネットワークインターフェースで待ち受け、パスワード確認は見当たりませんでした。",
          "ゲーム内への埋め込み翻訳：[ドキュメント](https://docs.lunatranslator.org/ja/embedtranslate.html)は、非対応のゲームがあり、ゲームが落ちる場合があると注意しています。",
          "代替：[GameStringer](/ja/power-local-llm/gamestringer-review)、[Immersive Translate](/ja/power-local-llm/immersive-translate-review)、[LibreTranslate](/ja/power-local-llm/libretranslate-review)。下の表でそれぞれが合う場面を示します。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "LunaTranslatorとは",
        "content": [
          "**LunaTranslatorはゲームの文章を取り出し、訳を横に、一部のゲームではゲーム内に表示するデスクトップソフトです。** 起動中のゲーム（一部の家庭用ゲーム機エミュレーターを含む）へのフックか、OCRで文章を読み取ります。",
          "日本語の単語分割と読み表示、辞書引き、AnkiやYomitanとの連携、音声読み上げ、Windowsの音声認識も備えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**zipをダウンロードして展開し、実行します。** ドキュメントはProgram Filesなどの保護されたフォルダーに置かないよう求めています。"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "ダウンロードページ",
            "入手先": "[docs.lunatranslator.org](https://docs.lunatranslator.org/ja/README.html)"
          },
          {
            "方法": "リリースファイル",
            "入手先": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "方法": "公式サイト",
            "入手先": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "方法": "プライバシー",
            "入手先": "プライバシーポリシーは見つかりませんでした。"
          },
          {
            "方法": "ソースコード",
            "入手先": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "Windows 7とXP向けは、低速で安定性が低く一部の機能がないと説明されています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はプロジェクト側の説明で、当サイトでは検証していません。**"
        ],
        "items": [
          "**フックとOCR。** ゲームやエミュレーターからの文章取得と、同梱モデルなどを使う[OCR](https://docs.lunatranslator.org/ja/useapis/ocrapi.html)に対応します。",
          "**オフラインモデル。** [モデルのページ](https://docs.lunatranslator.org/ja/guochandamoxing.html)はHy-MT3、Index-Translate、SakuraLLM／GalTranslを挙げています。Sakura系は日本語から中国語への翻訳用です。",
          "**内蔵の起動機能。** [設定画面のコード](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)はllama.cppとGGUFファイルをHugging Faceかミラーから取得し、初期設定では127.0.0.1でサーバーを起動します。",
          "**オンラインエンジン。** 多くの翻訳サービスや大規模モデルを自分のキーで設定できます。",
          "**ネットワークサービス。** 任意で翻訳・OCR・音声のWebページと[HTTP API](https://docs.lunatranslator.org/ja/apiservice.html)を提供します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "機器の外に出るもの",
        "content": [
          "**オフラインモデルと同梱OCRを使えば、ゲームの文章はPC内で処理できます。** オンライン翻訳を有効にすると、取り出した文章はその事業者に送られます。",
          "[初期設定](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json)ではオンライン辞書がいくつか有効なため、調べた単語は各サービスに送られます。更新確認でもプロジェクトのサーバーに接続します。"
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
            "アプリ": "[GameStringer](/ja/power-local-llm/gamestringer-review)",
            "対応環境": "Windows、macOS、Linux",
            "ライセンス": "ソース公開型",
            "向いている場面": "訳をゲームのファイルに組み込みたい"
          },
          {
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応環境": "ブラウザ、モバイル",
            "ライセンス": "非公開",
            "向いている場面": "主にWebやPDF、字幕を読む"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応環境": "セルフホストのサーバー",
            "ライセンス": "AGPL-3.0",
            "向いている場面": "他のソフト向けのオフラインAPIが必要"
          }
        ],
        "note": "PromptQuorumの一覧の掲載内容に基づくもので、LunaTranslatorとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "macOSやLinuxで動きますか？",
            "a": "ダウンロードページに掲載されているのはWindows版のみです。"
          },
          {
            "q": "LunaTranslatorは無料ですか？",
            "a": "はい。GPL-3.0のソフトです。作者は任意の支援を受け付けており、オンライン翻訳サービスは別途料金がかかる場合があります。"
          },
          {
            "q": "なぜウイルス対策ソフトが反応するのですか？",
            "a": "プロジェクトによると、フックはDLLをゲームに注入するため検出されやすいとのことです。当サイトはファイルを検査していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "LunaTranslatorは、文章の抽出、OCR、オフラインとオンラインの翻訳を一つにまとめたいWindowsのプレイヤーに向きます。最大の注意点は安全面との兼ね合いです。この種のツールは検出されやすいものの、当サイトはそのためにリアルタイム保護を切ることは勧めません。公式のリンクからのみ入手し、必要がなければネットワークサービスは無効のままにしてください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[LunaTranslator公式サイト](https://lunatranslator.org) — 2026年12月25日確認。",
          "[ダウンロードページ](https://docs.lunatranslator.org/ja/README.html)と[バージョン12.1.4.12](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)。",
          "[モデル](https://docs.lunatranslator.org/ja/guochandamoxing.html)、[OCR](https://docs.lunatranslator.org/ja/useapis/ocrapi.html)、[ネットワークサービス](https://docs.lunatranslator.org/ja/apiservice.html)のドキュメント。",
          "[初期設定](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json)、[サーバーのコード](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py)、[更新処理](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[GameStringerレビュー](/ja/power-local-llm/gamestringer-review) — ローカルやクラウドのモデルでゲームファイルを翻訳。",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — セルフホストの翻訳API。",
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review) — ブラウザでの対訳表示。",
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
    title: "LunaTranslator：官方帮助建议关闭实时防护",
    seoTitle: "LunaTranslator 报毒时的官方建议与应对",
    intro: "LunaTranslator 是面向 Windows 的免费视觉小说翻译器，采用 GPL-3.0 许可证。本评测依据 2026年12月25日查阅的官网与文档、默认配置、源文件和 12.1.4.12 版本。",
    metaDescription: "LunaTranslator 下载页说明：若被报毒，可关闭 Windows 实时防护后重新下载。本页给出更稳妥的做法、本地离线翻译方式和几款同类工具。",
    twitterDescription: "LunaTranslator 下载页说明：若被报毒，可关闭 Windows 实时防护后重新下载。本页给出更稳妥的做法、本地离线翻译方式和几款同类工具。",
    audience: "想在 Windows 上边玩日文视觉小说或文字量大的游戏边看译文，并需要了解取舍的玩家。",
    readTime: "阅读约5分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "LunaTranslator 评测",
    targetKeywords: [
      "lunatranslator 评测",
      "lunatranslator 离线翻译",
      "lunatranslator 本地大模型",
      "lunatranslator 报毒",
      "视觉小说翻译器",
      "galgame翻译 本地AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LunaTranslator（2026年12月25日发布的 12.1.4.12 版）是免费开源的 Windows 工具，从视觉小说中提取文字并翻译。** **官方下载页写明：如果下载时被报毒，可以关闭 Windows 实时保护后重新下载。**",
    quickAnswerTop: {
      "zh": {
        "question": "LunaTranslator 能用本地模型离线翻译吗？",
        "answer": "可以。文档列出了专门的离线翻译模型，设置界面的代码里还有 llama.cpp 面板，可下载 llama.cpp 和 GGUF 模型并在本机运行。下载本身需要联网。",
        "bullets": [
          "仅支持 Windows，Windows 7 与 XP 另有版本。",
          "文字来自游戏 HOOK 或 OCR。",
          "内置一个 OCR 模型。",
          "需要时可添加在线翻译服务。"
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
        "label": "安装 LunaTranslator 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "LunaTranslator 是什么？",
        "anchor": "what-is-lunatranslator"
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
            "text": "LunaTranslator 是开源的 Windows 翻译器，通过 HOOK 或 OCR 读取视觉小说文字，再交给你选择的翻译引擎。"
          },
          {
            "type": "plain-terms",
            "text": "它抓取游戏显示的文字，交给电脑上或网上的翻译器，然后把译文显示在游戏上方。"
          }
        ],
        "items": [
          "维护情况：12.1.4.12 版与最新提交日期均为 2026年12月25日，不适用停更提醒。",
          "许可证：GPL-3.0，作者接受自愿赞助。",
          "平台：Windows。",
          "默认配置文件没有启用任何在线翻译引擎。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装或测试过 LunaTranslator。关于其行为的描述来自文档和源文件。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LunaTranslator 之前",
        "content": "**下载前先想好遇到杀毒软件报警时怎么处理。**",
        "items": [
          "首页没有写明的一点：[下载页](https://docs.lunatranslator.org/zh/README.html)说明文件被报毒时可以关闭实时保护，并解释 HOOK 需要向游戏注入 DLL，因而容易被查杀。我们建议保持防护开启，仅在信任该文件时为其文件夹添加排除项。",
          "默认自动安装更新；[更新程序](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)会把处理器架构和 Windows 目标版本发送给项目服务器。",
          "网络服务默认关闭。开启后，[服务端代码](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py)监听所有网络接口，我们在其中未发现密码校验。",
          "内嵌翻译：[文档](https://docs.lunatranslator.org/zh/embedtranslate.html)提醒并非所有游戏都支持，而且可能导致游戏崩溃。",
          "替代方案：[GameStringer](/zh/power-local-llm/gamestringer-review)、[Immersive Translate](/zh/power-local-llm/immersive-translate-review) 或 [LibreTranslate](/zh/power-local-llm/libretranslate-review)，下表说明各自适合的场景。"
        ],
        "note": "2026年12月25日查阅。"
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "LunaTranslator 是什么？",
        "content": [
          "**LunaTranslator 是桌面程序，提取游戏文字并在旁边显示译文，部分游戏还能直接嵌入游戏内。** 它通过对运行中的游戏（包括若干主机模拟器）做 HOOK，或用 OCR 读取文字。",
          "此外还提供日语分词与假名注音、辞书查询、Anki 与 Yomitan 连接、语音合成和 Windows 语音识别。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**下载压缩包，解压后运行。** 文档要求不要放在 Program Files 等受保护目录。"
        ],
        "columns": [
          "方式",
          "地址"
        ],
        "rows": [
          {
            "方式": "下载页",
            "地址": "[docs.lunatranslator.org](https://docs.lunatranslator.org/zh/README.html)"
          },
          {
            "方式": "发布文件",
            "地址": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "方式": "官网",
            "地址": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "方式": "隐私政策",
            "地址": "未找到隐私政策。"
          },
          {
            "方式": "源代码",
            "地址": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "文档称 Windows 7 与 XP 版本性能较差、稳定性较低且缺少部分功能。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下为项目方的描述，本站未做测试。**"
        ],
        "items": [
          "**HOOK 与 OCR。** 从游戏和模拟器提取文字，并支持内置模型及其他在线或离线的 [OCR](https://docs.lunatranslator.org/zh/useapis/ocrapi.html)。",
          "**离线模型。** [模型页面](https://docs.lunatranslator.org/zh/guochandamoxing.html)列出 Hy-MT3、Index-Translate 和 SakuraLLM / GalTransl；Sakura 系列用于日译中。",
          "**内置启动器。** [设置代码](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)从 Hugging Face 或镜像站下载 llama.cpp 与 GGUF 文件，默认在 127.0.0.1 启动服务。",
          "**在线引擎。** 可用自己的密钥配置多种翻译服务和大模型服务。",
          "**网络服务。** 可选的网页和 [HTTP API](https://docs.lunatranslator.org/zh/apiservice.html)，提供翻译、OCR 和语音。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "哪些内容会离开设备",
        "content": [
          "**使用离线模型和内置 OCR 时，游戏文字可以在本机处理。** 启用在线翻译后，提取的文字会发给相应服务商。",
          "[默认配置](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json)启用了多个在线辞书，查询的单词会发给它们；检查更新时也会连接项目服务器。"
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
            "应用": "[GameStringer](/zh/power-local-llm/gamestringer-review)",
            "平台": "Windows、macOS、Linux",
            "许可证": "源码可见",
            "更适合的情况": "想把译文写进游戏文件"
          },
          {
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "平台": "浏览器、手机应用",
            "许可证": "闭源",
            "更适合的情况": "主要阅读网页、PDF 和字幕"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "平台": "自托管服务器",
            "许可证": "AGPL-3.0",
            "更适合的情况": "需要给其他软件用的离线接口"
          }
        ],
        "note": "依据 PromptQuorum 目录中各应用的条目，未与 LunaTranslator 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LunaTranslator 能在 macOS 或 Linux 上运行吗？",
            "a": "下载页只提供 Windows 版本。"
          },
          {
            "q": "LunaTranslator 免费吗？",
            "a": "免费，采用 GPL-3.0。作者接受自愿赞助；在线翻译服务可能按自己的规则收费。"
          },
          {
            "q": "为什么杀毒软件会报警？",
            "a": "项目方称 HOOK 需向游戏注入 DLL，因此相关文件容易被查杀。本站没有扫描或核验这些文件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "LunaTranslator 适合想把文字提取、OCR、离线与在线翻译集于一处的 Windows 玩家。主要顾虑是安全上的取舍：这类工具容易触发杀毒软件，但我们不建议为此关闭实时保护。请只从官方链接下载，不需要时保持网络服务关闭。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[LunaTranslator 官网](https://lunatranslator.org) — 2026年12月25日查阅。",
          "[下载页](https://docs.lunatranslator.org/zh/README.html)与 [12.1.4.12 版本](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)。",
          "[模型](https://docs.lunatranslator.org/zh/guochandamoxing.html)、[OCR](https://docs.lunatranslator.org/zh/useapis/ocrapi.html)和[网络服务](https://docs.lunatranslator.org/zh/apiservice.html)文档。",
          "[默认配置](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json)、[服务端代码](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py)和[更新程序](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[GameStringer 评测](/zh/power-local-llm/gamestringer-review) — 用本地或云端模型翻译游戏文件。",
          "[LibreTranslate 评测](/zh/power-local-llm/libretranslate-review) — 自托管翻译接口。",
          "[Immersive Translate 评测](/zh/power-local-llm/immersive-translate-review) — 浏览器里的双语阅读。",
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
    title: "LunaTranslator: دليله يقترح إيقاف حماية Defender",
    seoTitle: "LunaTranslator: دليله يقترح تعطيل الحماية الفورية",
    intro: "LunaTranslator مترجم مجاني للروايات المرئية على Windows برخصة GPL-3.0. تستند هذه المراجعة إلى موقعه ووثائقه وإعداداته الافتراضية وملفاته المصدرية والإصدار 12.1.4.12، كما فُحصت في 25 ديسمبر 2026.",
    metaDescription: "صفحة تنزيل LunaTranslator تقترح إيقاف الحماية الفورية عند الإنذار. تعرّف على البديل الأسلم والترجمة دون اتصال وأدوات أخرى للمقارنة.",
    twitterDescription: "صفحة تنزيل LunaTranslator تقترح إيقاف الحماية الفورية عند الإنذار. تعرّف على البديل الأسلم والترجمة دون اتصال وأدوات أخرى للمقارنة.",
    audience: "لمن يلعب الروايات المرئية اليابانية أو الألعاب كثيرة النصوص على Windows مع نافذة ترجمة ويريد معرفة المقابل.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة LunaTranslator",
    targetKeywords: [
      "مراجعة lunatranslator",
      "lunatranslator ترجمة دون اتصال",
      "lunatranslator نموذج محلي",
      "lunatranslator فيروس",
      "مترجم الروايات المرئية",
      "ترجمة ألعاب بالذكاء الاصطناعي المحلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LunaTranslator (الإصدار 12.1.4.12 الصادر في 25 ديسمبر 2026) أداة مجانية مفتوحة المصدر لنظام Windows تستخرج نص الروايات المرئية وتترجمه.** **تقول صفحة التنزيل الرسمية إنه إذا صُنّف الملف فيروسًا يمكن إيقاف الحماية الفورية في Windows وإعادة التنزيل.**",
    quickAnswerTop: {
      "ar": {
        "question": "هل يترجم LunaTranslator دون اتصال بنموذج محلي؟",
        "answer": "نعم. تذكر الوثائق نماذج ترجمة تعمل دون اتصال، وتتضمن شيفرة الإعدادات لوحة llama.cpp تنزّل llama.cpp ونماذج GGUF وتشغّلها على حاسوبك. التنزيل نفسه يحتاج إلى اتصال.",
        "bullets": [
          "يعمل على Windows فقط، مع نسخة منفصلة لـ Windows 7 وXP.",
          "يأتي النص من الربط باللعبة أو من التعرف الضوئي.",
          "يتضمن نموذجًا للتعرف الضوئي.",
          "يمكن إضافة خدمات ترجمة عبر الإنترنت."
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
        "label": "قبل تثبيت LunaTranslator",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LunaTranslator؟",
        "anchor": "what-is-lunatranslator"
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
            "text": "LunaTranslator مترجم مفتوح المصدر لنظام Windows يقرأ نص الروايات المرئية بالربط أو التعرف الضوئي ويمرره إلى المحرك الذي تختاره."
          },
          {
            "type": "plain-terms",
            "text": "يلتقط الكلمات التي تعرضها اللعبة ويسلمها إلى مترجم على حاسوبك أو على الإنترنت ثم يعرض النتيجة فوق اللعبة."
          }
        ],
        "items": [
          "الصيانة: الإصدار 12.1.4.12 وأحدث التعديلات بتاريخ 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.",
          "الترخيص: GPL-3.0، ويطلب المطوّر دعمًا تطوعيًا.",
          "المنصة: Windows.",
          "لا يفعّل ملف الإعدادات الافتراضي أي مترجم عبر الإنترنت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يثبّت PromptQuorum أداة LunaTranslator ولم يختبرها. ما يرد عن سلوكها مأخوذ من وثائقها وملفاتها المصدرية."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LunaTranslator",
        "content": "**قرّر قبل التنزيل كيف ستتعامل مع إنذار برنامج الحماية.**",
        "items": [
          "ما لا تذكره الصفحة الأولى: تقول [صفحة التنزيل](https://docs.lunatranslator.org/en/README.html) إنه يمكن إيقاف الحماية الفورية إذا أُبلغ عن الملف، وتوضح أن الربط يحقن ملفات DLL فتثير برامج الفحص كثيرًا. ننصح بإبقاء الحماية مفعّلة، واستثناء المجلد فقط إن كنت تثق بالملف.",
          "تُثبَّت التحديثات تلقائيًا افتراضيًا، ويرسل [برنامج التحديث](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py) معمارية المعالج وإصدار Windows المستهدف إلى خادم المشروع.",
          "خدمة الشبكة متوقفة ما لم تشغّلها. عند تشغيلها تستمع [شيفرة الخادم](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) على جميع واجهات الشبكة، ولم نجد فيها تحققًا من كلمة مرور.",
          "الترجمة المدمجة في اللعبة: تحذّر [الوثائق](https://docs.lunatranslator.org/en/embedtranslate.html) من أن بعض الألعاب لا تدعمها وأنها قد تُعطّل اللعبة.",
          "البدائل: [GameStringer](/ar/power-local-llm/gamestringer-review) أو [Immersive Translate](/ar/power-local-llm/immersive-translate-review) أو [LibreTranslate](/ar/power-local-llm/libretranslate-review)، ويبيّن الجدول أدناه متى يناسب كل منها."
        ],
        "note": "قُرئت في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "ما هو LunaTranslator؟",
        "content": [
          "**LunaTranslator برنامج لسطح المكتب يستخرج نص اللعبة ويعرض الترجمة بجانبه، أو داخل اللعبة في بعض الألعاب.** يقرأ النص بالربط باللعبة الجارية، ومنها عدة محاكيات لأجهزة الألعاب، أو بالتعرف الضوئي.",
          "ويقدم أيضًا تقطيع الكلمات اليابانية مع قراءاتها، والبحث في القواميس، والربط مع Anki وYomitan، وتوليد الصوت، والتعرف على الكلام في Windows."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**نزّل ملف zip وفك ضغطه ثم شغّل البرنامج.** تطلب الوثائق ألا يوضع في مجلدات محمية مثل Program Files."
        ],
        "columns": [
          "الخيار",
          "المكان"
        ],
        "rows": [
          {
            "الخيار": "صفحة التنزيل",
            "المكان": "[docs.lunatranslator.org](https://docs.lunatranslator.org/en/README.html)"
          },
          {
            "الخيار": "ملفات الإصدار",
            "المكان": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "الخيار": "الموقع",
            "المكان": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "المكان": "لم نجد سياسة خصوصية."
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "المكان": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "توصف نسختا Windows 7 وXP بأنهما أبطأ وأقل استقرارًا وتنقصهما بعض الميزات."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**البنود التالية وصف المشروع نفسه ولم نختبرها.**"
        ],
        "items": [
          "**الربط والتعرف الضوئي.** استخراج النص من الألعاب والمحاكيات، و[تعرف ضوئي](https://docs.lunatranslator.org/en/useapis/ocrapi.html) بنموذج مرفق ومحركات أخرى متصلة أو غير متصلة.",
          "**نماذج دون اتصال.** تذكر [صفحة النماذج](https://docs.lunatranslator.org/en/guochandamoxing.html) Hy-MT3 وIndex-Translate وSakuraLLM / GalTransl، ونماذج Sakura تترجم من اليابانية إلى الصينية.",
          "**مشغّل مدمج.** تنزّل [شيفرة الإعدادات](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) ‏llama.cpp وملفات GGUF من Hugging Face أو موقع مرآة وتشغّل الخادم على 127.0.0.1 افتراضيًا.",
          "**محركات عبر الإنترنت.** يمكن إعداد خدمات ترجمة ونماذج لغوية كثيرة بمفاتيحك.",
          "**خدمة الشبكة.** صفحات ويب و[واجهة HTTP](https://docs.lunatranslator.org/en/apiservice.html) اختيارية للترجمة والتعرف الضوئي والصوت."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "ما الذي يغادر جهازك",
        "content": [
          "**مع نموذج دون اتصال والتعرف الضوئي المرفق يمكن معالجة نص اللعبة على حاسوبك.** وإذا فعّلت مترجمًا عبر الإنترنت ذهب النص المستخرج إلى مزوّده.",
          "تفعّل [الإعدادات الافتراضية](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json) عدة قواميس عبر الإنترنت، فتُرسل إليها الكلمات التي تبحث عنها، كما يتصل فحص التحديثات بخادم المشروع."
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
            "التطبيق": "[GameStringer](/ar/power-local-llm/gamestringer-review)",
            "المنصات": "Windows وmacOS وLinux",
            "الترخيص": "مصدر متاح",
            "أنسب عندما": "تريد دمج الترجمة في ملفات اللعبة"
          },
          {
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "المنصات": "المتصفحات والهواتف",
            "الترخيص": "مغلق المصدر",
            "أنسب عندما": "تقرأ غالبًا صفحات الويب وPDF والترجمات"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "المنصات": "خادم ذاتي الاستضافة",
            "الترخيص": "AGPL-3.0",
            "أنسب عندما": "تحتاج واجهة دون اتصال لبرامج أخرى"
          }
        ],
        "note": "استنادًا إلى مداخل دليل PromptQuorum؛ لم يُختبر أي منها مقابل LunaTranslator."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل LunaTranslator على macOS أو Linux؟",
            "a": "لا تعرض صفحة التنزيل إلا نسخ Windows."
          },
          {
            "q": "هل LunaTranslator مجاني؟",
            "a": "نعم، فهو برنامج برخصة GPL-3.0. يقبل المطوّر الدعم التطوعي، وقد تفرض خدمات الترجمة عبر الإنترنت رسومها."
          },
          {
            "q": "لماذا يتفاعل برنامج الحماية معه؟",
            "a": "يقول المشروع إن الربط يحقن ملفات DLL في اللعبة فتُبلَّغ كثيرًا. لم نفحص هذه الملفات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب LunaTranslator لاعبي Windows الذين يريدون استخراج النص والتعرف الضوئي والاختيار بين الترجمة دون اتصال أو عبره في مكان واحد. وأبرز تحفظ هو المقابل الأمني: هذه الأدوات تثير برامج الحماية كثيرًا، ولا ننصح بإيقاف الحماية الفورية لأجلها. نزّل من الروابط الرسمية فقط، وأبقِ خدمة الشبكة متوقفة ما لم تحتجها."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع LunaTranslator](https://lunatranslator.org) — الموقع الرسمي، فُحص في 25 ديسمبر 2026.",
          "[صفحة التنزيل](https://docs.lunatranslator.org/en/README.html) و[الإصدار 12.1.4.12](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12).",
          "وثائق [النماذج](https://docs.lunatranslator.org/en/guochandamoxing.html) و[التعرف الضوئي](https://docs.lunatranslator.org/en/useapis/ocrapi.html) و[خدمة الشبكة](https://docs.lunatranslator.org/en/apiservice.html).",
          "[الإعدادات الافتراضية](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json) و[شيفرة الخادم](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) و[برنامج التحديث](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة GameStringer](/ar/power-local-llm/gamestringer-review) — ترجمة ملفات الألعاب بنماذج محلية أو سحابية.",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — واجهة ترجمة ذاتية الاستضافة.",
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review) — قراءة ثنائية اللغة في المتصفح.",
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
    title: "LunaTranslator 도움말은 Defender 중지를 안내합니다",
    seoTitle: "LunaTranslator 도움말의 백신 해제 안내와 대처",
    intro: "LunaTranslator는 Windows용 무료 비주얼 노벨 번역기이며 GPL-3.0 라이선스입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트와 문서, 기본 설정, 소스 파일, 12.1.4.12 버전을 바탕으로 합니다.",
    metaDescription: "LunaTranslator 다운로드 페이지는 바이러스로 감지되면 실시간 보호를 끄라고 안내합니다. 더 안전한 대처, 오프라인 번역, 대안을 정리했습니다.",
    twitterDescription: "LunaTranslator 다운로드 페이지는 바이러스로 감지되면 실시간 보호를 끄라고 안내합니다. 더 안전한 대처, 오프라인 번역, 대안을 정리했습니다.",
    audience: "Windows에서 일본어 비주얼 노벨이나 글이 많은 게임을 번역 창과 함께 즐기려 하며 감수할 점을 알고 싶은 분을 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "LunaTranslator 리뷰",
    targetKeywords: [
      "lunatranslator 리뷰",
      "lunatranslator 오프라인 번역",
      "lunatranslator 로컬 llm",
      "lunatranslator 바이러스",
      "비주얼 노벨 번역기",
      "게임 번역 로컬 AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LunaTranslator(2026년 12월 25일 출시된 12.1.4.12 버전)는 비주얼 노벨의 글을 뽑아 번역하는 Windows용 무료 오픈소스 도구입니다.** **공식 다운로드 페이지는 파일이 바이러스로 감지되면 Windows 실시간 보호를 끄고 다시 받을 수 있다고 안내합니다.**",
    quickAnswerTop: {
      "ko": {
        "question": "LunaTranslator는 로컬 모델로 오프라인 번역을 할 수 있습니까?",
        "answer": "할 수 있습니다. 문서는 오프라인 번역 전용 모델을 소개하고, 설정 코드에는 llama.cpp와 GGUF 모델을 내려받아 PC에서 실행하는 항목이 있습니다. 내려받을 때는 연결이 필요합니다.",
        "bullets": [
          "Windows 전용이며 Windows 7·XP용은 별도 빌드입니다.",
          "글은 게임 후킹이나 OCR로 가져옵니다.",
          "OCR 모델이 포함되어 있습니다.",
          "원하면 온라인 번역 서비스를 추가할 수 있습니다."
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
        "label": "LunaTranslator 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "LunaTranslator는 무엇입니까?",
        "anchor": "what-is-lunatranslator"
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
            "text": "LunaTranslator는 후킹이나 OCR로 비주얼 노벨의 글을 읽어 선택한 번역 엔진에 넘기는 Windows용 오픈소스 번역기입니다."
          },
          {
            "type": "plain-terms",
            "text": "게임에 표시되는 글자를 가져와 PC나 온라인 번역기에 넘기고, 결과를 게임 위에 보여 줍니다."
          }
        ],
        "items": [
          "유지 관리: 12.1.4.12 버전과 최신 커밋이 2026년 12월 25일자여서 방치 경고 대상이 아닙니다.",
          "라이선스: GPL-3.0이며 개발자는 자발적 후원을 받습니다.",
          "플랫폼: Windows.",
          "기본 설정 파일은 온라인 번역 엔진을 켜지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 LunaTranslator를 설치하거나 시험하지 않았습니다. 동작 설명은 문서와 소스 파일에 근거합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LunaTranslator 설치 전 확인",
        "content": "**백신 경고가 떴을 때 어떻게 할지 내려받기 전에 정하십시오.**",
        "items": [
          "첫 화면에 없는 점: [다운로드 페이지](https://docs.lunatranslator.org/ko/README.html)는 파일이 감지되면 실시간 보호를 끌 수 있다고 안내하며, 후킹이 DLL을 주입해 백신에 자주 걸린다고 설명합니다. 보호는 켜 두고, 파일을 신뢰할 때만 폴더를 예외로 두기를 권합니다.",
          "업데이트는 기본으로 자동 설치되며, [업데이트 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)는 CPU 구조와 Windows 대상 버전을 프로젝트 서버로 보냅니다.",
          "네트워크 서비스는 켜기 전까지 꺼져 있습니다. 켜면 [서버 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py)가 모든 네트워크 인터페이스에서 대기하며, 비밀번호 확인은 찾지 못했습니다.",
          "게임 내 삽입 번역: [문서](https://docs.lunatranslator.org/ko/embedtranslate.html)는 지원하지 않는 게임이 있고 게임이 종료될 수 있다고 경고합니다.",
          "대안: [GameStringer](/ko/power-local-llm/gamestringer-review), [Immersive Translate](/ko/power-local-llm/immersive-translate-review), [LibreTranslate](/ko/power-local-llm/libretranslate-review)이며, 아래 표에 각각 어울리는 상황이 있습니다."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-lunatranslator",
        "title": "LunaTranslator는 무엇입니까?",
        "content": [
          "**LunaTranslator는 게임의 글을 뽑아 옆에, 일부 게임에서는 게임 안에 번역을 표시하는 데스크톱 프로그램입니다.** 실행 중인 게임(일부 콘솔 에뮬레이터 포함)을 후킹하거나 OCR로 글을 읽습니다.",
          "일본어 단어 분리와 읽기 표시, 사전 검색, Anki·Yomitan 연동, 음성 합성, Windows 음성 인식도 제공합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**zip 파일을 내려받아 압축을 풀고 실행합니다.** 문서는 Program Files 같은 보호 폴더에 두지 말라고 안내합니다."
        ],
        "columns": [
          "방식",
          "위치"
        ],
        "rows": [
          {
            "방식": "다운로드 페이지",
            "위치": "[docs.lunatranslator.org](https://docs.lunatranslator.org/ko/README.html)"
          },
          {
            "방식": "릴리스 파일",
            "위치": "[GitHub Releases](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12)"
          },
          {
            "방식": "웹사이트",
            "위치": "[lunatranslator.org](https://lunatranslator.org)"
          },
          {
            "방식": "개인정보 처리",
            "위치": "개인정보처리방침을 찾지 못했습니다."
          },
          {
            "방식": "소스 코드",
            "위치": "[github.com/HIllya51/LunaTranslator](https://github.com/HIllya51/LunaTranslator)"
          }
        ],
        "note": "Windows 7·XP용 빌드는 더 느리고 덜 안정적이며 일부 기능이 없다고 설명합니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 항목은 프로젝트의 설명이며 여기서 시험하지 않았습니다.**"
        ],
        "items": [
          "**후킹과 OCR.** 게임과 에뮬레이터에서 글을 추출하고, 내장 모델 및 다른 온라인·오프라인 [OCR](https://docs.lunatranslator.org/ko/useapis/ocrapi.html)을 지원합니다.",
          "**오프라인 모델.** [모델 페이지](https://docs.lunatranslator.org/ko/guochandamoxing.html)는 Hy-MT3, Index-Translate, SakuraLLM / GalTransl을 소개하며, Sakura 모델은 일본어를 중국어로 번역합니다.",
          "**내장 실행기.** [설정 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)는 llama.cpp와 GGUF 파일을 Hugging Face나 미러에서 내려받고 기본으로 127.0.0.1에서 서버를 시작합니다.",
          "**온라인 엔진.** 여러 번역 서비스와 대형 모델 서비스를 직접 발급한 키로 설정할 수 있습니다.",
          "**네트워크 서비스.** 번역·OCR·음성용 웹 페이지와 [HTTP API](https://docs.lunatranslator.org/ko/apiservice.html)를 선택적으로 제공합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "기기 밖으로 나가는 것",
        "content": [
          "**오프라인 모델과 내장 OCR을 쓰면 게임 글을 PC 안에서 처리할 수 있습니다.** 온라인 번역기를 켜면 추출한 글이 해당 업체로 전송됩니다.",
          "[기본 설정](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json)은 여러 온라인 사전을 켜 두므로 검색한 단어가 그쪽으로 전송되며, 업데이트 확인도 프로젝트 서버에 접속합니다."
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
            "앱": "[GameStringer](/ko/power-local-llm/gamestringer-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "소스 공개형",
            "더 어울리는 경우": "번역을 게임 파일에 넣고 싶을 때"
          },
          {
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "플랫폼": "브라우저, 모바일",
            "라이선스": "비공개",
            "더 어울리는 경우": "주로 웹, PDF, 자막을 읽을 때"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "플랫폼": "셀프호스팅 서버",
            "라이선스": "AGPL-3.0",
            "더 어울리는 경우": "다른 소프트웨어용 오프라인 API가 필요할 때"
          }
        ],
        "note": "PromptQuorum 디렉터리 항목을 바탕으로 했으며 LunaTranslator와의 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LunaTranslator는 macOS나 Linux에서 실행됩니까?",
            "a": "다운로드 페이지에는 Windows 버전만 있습니다."
          },
          {
            "q": "LunaTranslator는 무료입니까?",
            "a": "네, GPL-3.0 소프트웨어입니다. 개발자는 자발적 후원을 받으며, 온라인 번역 서비스는 자체 요금이 있을 수 있습니다."
          },
          {
            "q": "백신이 반응하는 이유는 무엇입니까?",
            "a": "프로젝트에 따르면 후킹이 게임에 DLL을 주입해 파일이 자주 감지됩니다. 저희는 파일을 검사하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "LunaTranslator는 텍스트 추출, OCR, 오프라인·온라인 번역 선택을 한곳에서 원하는 Windows 사용자에게 맞습니다. 가장 큰 주의점은 보안상의 절충입니다. 이런 도구는 백신에 자주 걸리지만, 그렇다고 실시간 보호를 끄는 것은 권하지 않습니다. 공식 링크에서만 내려받고, 필요 없으면 네트워크 서비스는 꺼 두십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LunaTranslator 공식 사이트](https://lunatranslator.org) — 2026년 12월 25일 확인.",
          "[다운로드 페이지](https://docs.lunatranslator.org/ko/README.html)와 [12.1.4.12 버전](https://github.com/HIllya51/LunaTranslator/releases/tag/v12.1.4.12).",
          "[모델](https://docs.lunatranslator.org/ko/guochandamoxing.html), [OCR](https://docs.lunatranslator.org/ko/useapis/ocrapi.html), [네트워크 서비스](https://docs.lunatranslator.org/ko/apiservice.html) 문서.",
          "[기본 설정](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [서버 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py), [업데이트 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[GameStringer 리뷰](/ko/power-local-llm/gamestringer-review) — 로컬·클라우드 모델로 게임 파일 번역.",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 셀프호스팅 번역 API.",
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review) — 브라우저에서 대역 읽기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    },
  },
}
