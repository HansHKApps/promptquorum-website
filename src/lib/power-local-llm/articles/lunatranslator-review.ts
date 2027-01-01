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
  "en": {
    "originalSource": "https://lunatranslator.org",
    "nugget": {
      "angle": "offline visual novel translation with a built-in llama.cpp panel",
      "fact": "The settings code has a llama.cpp panel that downloads llama.cpp builds and GGUF model files and runs them on the user’s computer.",
      "sourceUrl": "https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "LunaTranslator Review: Offline Visual Novel Translation",
    "seoTitle": "LunaTranslator Review: Offline Visual Novel Translation",
    "intro": "LunaTranslator is a free, GPL-3.0 visual novel translator for Windows. This review reflects its website and documentation, default configuration, source files and release 12.1.4.12, as checked on 25 December 2026.",
    "metaDescription": "LunaTranslator review: a free open-source visual novel translator that can run a local model offline. Downloads, setup, antivirus notes, options.",
    "twitterDescription": "LunaTranslator review: a free open-source visual novel translator that can run a local model offline. Downloads, setup, antivirus notes, options.",
    "audience": "Players of Japanese visual novels and other text-heavy games who want a translation overlay on Windows and need to know the trade-offs.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LunaTranslator review",
    "targetKeywords": [
      "lunatranslator review",
      "lunatranslator offline translation",
      "lunatranslator local llm",
      "lunatranslator virus",
      "visual novel translator",
      "galgame translator local ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LunaTranslator can translate visual novels offline on your own PC: its settings include a llama.cpp panel that downloads llama.cpp and a GGUF model and runs them locally.** It is a free, GPL-3.0 Windows tool that reads game text with hooks or OCR (version 12.1.4.12, released 25 December 2026).",
    "quickAnswerTop": {
      "en": {
        "question": "Can LunaTranslator translate offline with a local model?",
        "answer": "Yes, and that is its strongest point: a built-in llama.cpp panel downloads llama.cpp builds and GGUF model files and runs them on your computer. The downloads themselves need a connection.",
        "bullets": [
          "Windows only, with a separate build for Windows 7 and XP.",
          "Text comes from game hooks or from OCR.",
          "An OCR model is included.",
          "Online translation services can be added if you want them."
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
        "label": "How to Set Up LunaTranslator",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "Offline option: a built-in llama.cpp panel runs local GGUF models.",
          "Maintenance: release 12.1.4.12 and the latest commits are dated 25 December 2026, so no stale-project warning applies.",
          "Licence: GPL-3.0; the maker asks for voluntary support.",
          "Platform: Windows.",
          "The default configuration file switches on no online translation engine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested LunaTranslator. Statements about behaviour come from its documentation and source files."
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
      "setup": {
        "id": "setup",
        "title": "How to Set Up LunaTranslator",
        "content": [
          "**These steps follow the [download page](https://docs.lunatranslator.org/en/README.html) and the [basic usage guide](https://docs.lunatranslator.org/en/basicuse.html).**"
        ],
        "numberedItems": [
          "Download the build that matches your Windows version and extract it to an ordinary folder, not Program Files.",
          "Start LunaTranslator.exe; use LunaTranslator_admin.exe only if a game needs administrator rights for hooking.",
          "Start your game, open the game process window and choose the game.",
          "Let the game show some text, then pick the line that matches the dialogue.",
          "Choose a translator: an online service, or a GGUF model through the llama.cpp settings for offline use."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Main build:** Windows 11, or Windows 10 version 1803 or later, 64-bit.",
          "**Legacy builds:** Windows 7 or later (64-bit) or XP or later (32-bit); the project says they are slower, less stable and miss some features.",
          "**Local models:** needs depend on the model you load; the [settings code](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) offers a GPU layers value."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Model family",
          "Direction in the docs"
        ],
        "rows": [
          {
            "Model family": "Hy-MT3 (Tencent)",
            "Direction in the docs": "General"
          },
          {
            "Model family": "Index-Translate (IndexTeam)",
            "Direction in the docs": "General"
          },
          {
            "Model family": "SakuraLLM and GalTransl",
            "Direction in the docs": "Japanese to Chinese"
          }
        ],
        "note": "Source: [model page](https://docs.lunatranslator.org/en/guochandamoxing.html), which says most offline models can also be called through the general large language model API."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The items below are the project’s descriptions.**"
        ],
        "items": [
          "**Hooks and OCR.** Text extraction for running games and emulators, plus [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) with a bundled model and other online or offline engines.",
          "**Offline models.** The [model page](https://docs.lunatranslator.org/en/guochandamoxing.html) lists Hy-MT3, Index-Translate and SakuraLLM / GalTransl; the Sakura models translate Japanese into Chinese.",
          "**Built-in runner.** The [settings code](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) downloads llama.cpp builds and GGUF files from Hugging Face or a mirror and starts the server on 127.0.0.1 by default.",
          "**Online engines.** Many translation and large-model services can be configured with your own keys.",
          "**Network service.** Optional web pages and an [HTTP API](https://docs.lunatranslator.org/en/apiservice.html) for translation, OCR and speech."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**A game that is already running.** Pick its process, then select the text line to translate.",
          "**Quick launch.** Drag the game file into the window; it starts with locale emulation and is hooked automatically.",
          "**Text inside images.** Switch to OCR mode and mark the screen area to read."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Extracting into Program Files.** The download page says settings may fail to save or the program may not run.",
          "**Missing component or embedded Python errors.** The page says antivirus software removing files usually causes them; download and extract again.",
          "**Deleting the userconfig folder when reinstalling.** Your settings are stored there."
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
        "note": "Based on the PromptQuorum directory entries for each app."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is LunaTranslator safe?",
            "a": "The source code is public under GPL-3.0, and the [project README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) says it has free code signing from SignPath. The project also says its hooking files are often flagged. Keep real-time protection on, download only from the official links, and exclude the folder only if you trust the file."
          },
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
            "a": "The project says hooking injects DLL files into the game, which makes the files likely to be flagged."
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
          "[Default configuration](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [server code](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) and [updater](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py).",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [basic usage](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "LunaTranslator Review: Offline Visual Novel Translation",
      "description": "LunaTranslator review: a free open-source visual novel translator that can run a local model offline. Downloads, setup, antivirus notes, options.",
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
          "name": "LunaTranslator Review",
          "item": "https://www.promptquorum.com/power-local-llm/lunatranslator-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "LunaTranslator Rezension: Visual Novels offline übersetzen",
    "seoTitle": "LunaTranslator Rezension: Visual Novels offline übersetzen",
    "intro": "LunaTranslator ist ein kostenloser Übersetzer für Visual Novels unter GPL-3.0 für Windows. Diese Rezension stützt sich auf Website und Dokumentation, Standardkonfiguration, Quelldateien und Version 12.1.4.12, geprüft am 25. Dezember 2026.",
    "metaDescription": "LunaTranslator Rezension: kostenloser Open-Source-Übersetzer für Visual Novels mit lokalem Modell offline. Download, Einrichtung und Alternativen.",
    "twitterDescription": "LunaTranslator Rezension: kostenloser Open-Source-Übersetzer für Visual Novels mit lokalem Modell offline. Download, Einrichtung und Alternativen.",
    "audience": "Für alle, die japanische Visual Novels oder textlastige Spiele unter Windows mit Übersetzungsfenster spielen wollen und die Kompromisse kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LunaTranslator Rezension",
    "targetKeywords": [
      "lunatranslator rezension",
      "lunatranslator offline übersetzen",
      "lunatranslator lokales llm",
      "lunatranslator virus",
      "visual novel übersetzer",
      "galgame übersetzer lokale ki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LunaTranslator kann Visual Novels offline auf dem eigenen PC übersetzen: In den Einstellungen gibt es ein llama.cpp-Feld, das llama.cpp und ein GGUF-Modell herunterlädt und lokal ausführt.** Das kostenlose Windows-Werkzeug unter GPL-3.0 liest Spieltext per Hook oder OCR (Version 12.1.4.12 vom 25. Dezember 2026).",
    "quickAnswerTop": {
      "de": {
        "question": "Kann LunaTranslator offline mit einem lokalen Modell übersetzen?",
        "answer": "Ja, und das ist die größte Stärke: Ein eingebautes llama.cpp-Feld lädt llama.cpp und GGUF-Modelldateien herunter und führt sie auf Ihrem Rechner aus. Für die Downloads selbst ist eine Verbindung nötig.",
        "bullets": [
          "Nur Windows, mit eigener Version für Windows 7 und XP.",
          "Text kommt aus Spiel-Hooks oder per Texterkennung.",
          "Ein OCR-Modell ist enthalten.",
          "Online-Übersetzer lassen sich bei Bedarf hinzufügen."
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
        "label": "LunaTranslator einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützte lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Von den Quellen bestätigte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "Offline-Option: Ein eingebautes llama.cpp-Feld führt lokale GGUF-Modelle aus.",
          "Pflege: Version 12.1.4.12 und die neuesten Commits sind vom 25. Dezember 2026, ein Warnhinweis entfällt daher.",
          "Lizenz: GPL-3.0; der Entwickler bittet um freiwillige Unterstützung.",
          "Plattform: Windows.",
          "Die Standardkonfiguration schaltet keinen Online-Übersetzer ein."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat LunaTranslator nicht selbst getestet. Angaben zum Verhalten stammen aus Dokumentation und Quelldateien."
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
      "setup": {
        "id": "setup",
        "title": "LunaTranslator einrichten",
        "content": [
          "**Die Schritte folgen der [Download-Seite](https://docs.lunatranslator.org/en/README.html) und der [Anleitung zur Grundbedienung](https://docs.lunatranslator.org/en/basicuse.html).**"
        ],
        "numberedItems": [
          "Laden Sie die zu Ihrer Windows-Version passende Variante und entpacken Sie sie in einen normalen Ordner, nicht in „Programme“.",
          "Starten Sie LunaTranslator.exe; LunaTranslator_admin.exe nur, wenn ein Spiel fürs Hooking Administratorrechte braucht.",
          "Starten Sie das Spiel, öffnen Sie die Prozessauswahl und wählen Sie das Spiel.",
          "Lassen Sie Text erscheinen und wählen Sie die Zeile, die zum Dialog passt.",
          "Wählen Sie einen Übersetzer: einen Online-Dienst oder für Offline-Betrieb ein GGUF-Modell über die llama.cpp-Einstellungen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Hauptversion:** Windows 11 oder Windows 10 ab Version 1803, 64-Bit.",
          "**Ältere Varianten:** ab Windows 7 (64-Bit) oder ab XP (32-Bit); laut Projekt langsamer, weniger stabil und mit fehlenden Funktionen.",
          "**Lokale Modelle:** Der Bedarf hängt vom geladenen Modell ab; der [Einstellungscode](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) bietet einen Wert für GPU-Layer."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützte lokale Modelle",
        "columns": [
          "Modellfamilie",
          "Richtung laut Doku"
        ],
        "rows": [
          {
            "Modellfamilie": "Hy-MT3 (Tencent)",
            "Richtung laut Doku": "Allgemein"
          },
          {
            "Modellfamilie": "Index-Translate (IndexTeam)",
            "Richtung laut Doku": "Allgemein"
          },
          {
            "Modellfamilie": "SakuraLLM und GalTransl",
            "Richtung laut Doku": "Japanisch nach Chinesisch"
          }
        ],
        "note": "Quelle: [Modellseite](https://docs.lunatranslator.org/en/guochandamoxing.html); laut ihr lassen sich die meisten Offline-Modelle auch über die allgemeine LLM-Schnittstelle ansprechen."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen bestätigte Funktionen",
        "content": [
          "**Die folgenden Punkte sind Angaben des Projekts.**"
        ],
        "items": [
          "**Hooks und OCR.** Textauslese für laufende Spiele und Emulatoren sowie [Texterkennung](https://docs.lunatranslator.org/en/useapis/ocrapi.html) mit mitgeliefertem Modell und weiteren Online- oder Offline-Engines.",
          "**Offline-Modelle.** Die [Modellseite](https://docs.lunatranslator.org/en/guochandamoxing.html) nennt Hy-MT3, Index-Translate und SakuraLLM / GalTransl; die Sakura-Modelle übersetzen Japanisch ins Chinesische.",
          "**Eingebauter Starter.** Der [Einstellungscode](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) lädt llama.cpp und GGUF-Dateien von Hugging Face oder einem Spiegel und startet den Server standardmäßig auf 127.0.0.1.",
          "**Online-Engines.** Viele Übersetzungs- und Sprachmodell-Dienste lassen sich mit eigenen Schlüsseln einrichten.",
          "**Netzwerkdienst.** Optionale Webseiten und eine [HTTP-API](https://docs.lunatranslator.org/en/apiservice.html) für Übersetzung, OCR und Sprache."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ein laufendes Spiel.** Prozess auswählen und dann die zu übersetzende Textzeile markieren.",
          "**Schnellstart.** Die Spieldatei ins Fenster ziehen; sie startet mit Locale-Emulation und wird automatisch gehookt.",
          "**Text in Bildern.** In den OCR-Modus wechseln und den Bildschirmbereich markieren."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Nach „Programme“ entpacken.** Laut Download-Seite werden Einstellungen dann womöglich nicht gespeichert oder das Programm startet nicht.",
          "**Fehlende Komponenten oder Fehler im eingebetteten Python.** Laut Seite entstehen sie meist, weil der Virenscanner Dateien entfernt; neu herunterladen und entpacken.",
          "**Den Ordner userconfig beim Neuinstallieren löschen.** Dort liegen Ihre Einstellungen."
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
        "note": "Grundlage sind die Einträge im PromptQuorum-Verzeichnis."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist LunaTranslator sicher?",
            "a": "Der Quellcode ist unter GPL-3.0 öffentlich, und laut [README des Projekts](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) gibt es kostenlose Code-Signierung von SignPath. Das Projekt sagt auch, dass seine Hooking-Dateien oft gemeldet werden. Lassen Sie den Echtzeitschutz an, laden Sie nur über die offiziellen Links und schließen Sie den Ordner nur aus, wenn Sie der Datei vertrauen."
          },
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
            "a": "Laut Projekt werden beim Hooking DLL-Dateien in das Spiel eingeschleust, weshalb die Dateien oft gemeldet werden."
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
          "[Standardkonfiguration](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [Servercode](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) und [Updater](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py).",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [docs.lunatranslator.org](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "LunaTranslator : avis sur la traduction hors ligne",
    "seoTitle": "LunaTranslator : avis sur la traduction hors ligne",
    "intro": "LunaTranslator est un traducteur gratuit de visual novels pour Windows, sous licence GPL-3.0. Cet avis s’appuie sur son site et sa documentation, sa configuration par défaut, ses fichiers source et la version 12.1.4.12, consultés le 25 décembre 2026.",
    "metaDescription": "LunaTranslator, avis : traducteur open source et gratuit de visual novels, avec modèle local hors ligne. Téléchargement, installation, alternatives.",
    "twitterDescription": "LunaTranslator, avis : traducteur open source et gratuit de visual novels, avec modèle local hors ligne. Téléchargement, installation, alternatives.",
    "audience": "Pour qui joue à des visual novels japonais ou à des jeux très textuels sous Windows avec une fenêtre de traduction et veut connaître les compromis.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis LunaTranslator",
    "targetKeywords": [
      "avis lunatranslator",
      "lunatranslator traduction hors ligne",
      "lunatranslator llm local",
      "lunatranslator virus",
      "traducteur visual novel",
      "traducteur galgame ia locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LunaTranslator peut traduire des visual novels hors ligne sur votre PC : ses réglages comprennent un panneau llama.cpp qui télécharge llama.cpp et un modèle GGUF puis les exécute en local.** Cet outil Windows gratuit sous GPL-3.0 lit le texte du jeu par crochets ou OCR (version 12.1.4.12 du 25 décembre 2026).",
    "quickAnswerTop": {
      "fr": {
        "question": "LunaTranslator peut-il traduire hors ligne avec un modèle local ?",
        "answer": "Oui, et c’est son principal atout : un panneau llama.cpp intégré télécharge llama.cpp et des fichiers de modèles GGUF et les exécute sur votre ordinateur. Les téléchargements eux-mêmes demandent une connexion.",
        "bullets": [
          "Windows uniquement, avec une version distincte pour Windows 7 et XP.",
          "Le texte vient de crochets dans le jeu ou de l’OCR.",
          "Un modèle d’OCR est inclus.",
          "Des services de traduction en ligne peuvent être ajoutés."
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
        "label": "Installer et configurer LunaTranslator",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "Option hors ligne : un panneau llama.cpp intégré exécute des modèles GGUF locaux.",
          "Maintenance : la version 12.1.4.12 et les derniers commits datent du 25 décembre 2026, aucun avertissement de projet délaissé ne s’applique.",
          "Licence : GPL-3.0 ; l’auteur sollicite un soutien volontaire.",
          "Plateforme : Windows.",
          "La configuration par défaut n’active aucun traducteur en ligne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé LunaTranslator en conditions réelles. Les descriptions de comportement viennent de la documentation et des fichiers source."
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
      "setup": {
        "id": "setup",
        "title": "Installer et configurer LunaTranslator",
        "content": [
          "**Ces étapes suivent la [page de téléchargement](https://docs.lunatranslator.org/en/README.html) et le [guide d’utilisation de base](https://docs.lunatranslator.org/en/basicuse.html).**"
        ],
        "numberedItems": [
          "Téléchargez la version adaptée à votre Windows et extrayez-la dans un dossier ordinaire, pas dans Program Files.",
          "Lancez LunaTranslator.exe ; LunaTranslator_admin.exe seulement si un jeu exige les droits administrateur pour les crochets.",
          "Lancez le jeu, ouvrez la fenêtre des processus et choisissez le jeu.",
          "Laissez le jeu afficher du texte, puis choisissez la ligne correspondant au dialogue.",
          "Choisissez un traducteur : un service en ligne, ou un modèle GGUF via les réglages llama.cpp pour le hors ligne."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration requise",
        "items": [
          "**Version principale :** Windows 11, ou Windows 10 version 1803 ou ultérieure, 64 bits.",
          "**Versions anciennes :** Windows 7 ou ultérieur (64 bits) ou XP ou ultérieur (32 bits) ; selon le projet plus lentes, moins stables et incomplètes.",
          "**Modèles locaux :** les besoins dépendent du modèle chargé ; le [code des réglages](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) propose une valeur de couches GPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Famille de modèles",
          "Sens selon la doc"
        ],
        "rows": [
          {
            "Famille de modèles": "Hy-MT3 (Tencent)",
            "Sens selon la doc": "Général"
          },
          {
            "Famille de modèles": "Index-Translate (IndexTeam)",
            "Sens selon la doc": "Général"
          },
          {
            "Famille de modèles": "SakuraLLM et GalTransl",
            "Sens selon la doc": "Japonais vers chinois"
          }
        ],
        "note": "Source : [page des modèles](https://docs.lunatranslator.org/en/guochandamoxing.html), selon laquelle la plupart des modèles hors ligne peuvent aussi passer par l’API générale de grand modèle de langage."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Les éléments suivants sont les descriptions du projet.**"
        ],
        "items": [
          "**Crochets et OCR.** Extraction du texte des jeux et émulateurs, et [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) avec un modèle fourni et d’autres moteurs en ligne ou hors ligne.",
          "**Modèles hors ligne.** La [page des modèles](https://docs.lunatranslator.org/en/guochandamoxing.html) cite Hy-MT3, Index-Translate et SakuraLLM / GalTransl ; les modèles Sakura traduisent du japonais vers le chinois.",
          "**Lanceur intégré.** Le [code des réglages](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) télécharge llama.cpp et des fichiers GGUF depuis Hugging Face ou un miroir et démarre le serveur sur 127.0.0.1 par défaut.",
          "**Moteurs en ligne.** De nombreux services de traduction et de grands modèles se configurent avec vos propres clés.",
          "**Service réseau.** Pages web et [API HTTP](https://docs.lunatranslator.org/en/apiservice.html) facultatives pour la traduction, l’OCR et la voix."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Un jeu déjà lancé.** Choisissez son processus, puis la ligne de texte à traduire.",
          "**Lancement rapide.** Glissez le fichier du jeu dans la fenêtre ; il démarre avec émulation de locale et est accroché automatiquement.",
          "**Texte dans des images.** Passez en mode OCR et délimitez la zone à lire."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Extraire dans Program Files.** D’après la page de téléchargement, les réglages risquent de ne pas s’enregistrer ou le programme de ne pas démarrer.",
          "**Composant manquant ou erreur du Python embarqué.** Selon la page, c’est souvent l’antivirus qui a supprimé des fichiers ; retéléchargez et extrayez à nouveau.",
          "**Supprimer le dossier userconfig en réinstallant.** Vos réglages s’y trouvent."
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
        "note": "D’après les fiches de l’annuaire PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "LunaTranslator est-il sûr ?",
            "a": "Le code source est public sous GPL-3.0, et le [README du projet](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) indique une signature de code gratuite par SignPath. Le projet précise aussi que ses fichiers de crochets sont souvent signalés. Gardez la protection en temps réel active, téléchargez uniquement depuis les liens officiels et n’excluez le dossier que si vous faites confiance au fichier."
          },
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
            "a": "Selon le projet, les crochets injectent des DLL dans le jeu, ce qui fait souvent signaler les fichiers."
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
          "[Configuration par défaut](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [code serveur](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) et [mise à jour](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py).",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [docs.lunatranslator.org](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "LunaTranslator reseña: traduce novelas sin conexión",
    "seoTitle": "LunaTranslator reseña: traduce novelas sin conexión",
    "intro": "LunaTranslator es un traductor gratuito de novelas visuales para Windows con licencia GPL-3.0. Esta reseña se basa en su web y documentación, la configuración por defecto, archivos fuente y la versión 12.1.4.12, revisados el 25 de diciembre de 2026.",
    "metaDescription": "LunaTranslator, reseña: traductor de novelas visuales gratuito y de código abierto con modelo local sin conexión. Descarga, ajustes y alternativas.",
    "twitterDescription": "LunaTranslator, reseña: traductor de novelas visuales gratuito y de código abierto con modelo local sin conexión. Descarga, ajustes y alternativas.",
    "audience": "Para quien juega novelas visuales japonesas o juegos con mucho texto en Windows con una ventana de traducción y quiere conocer las contrapartidas.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de LunaTranslator",
    "targetKeywords": [
      "lunatranslator reseña",
      "lunatranslator traducir sin conexión",
      "lunatranslator llm local",
      "lunatranslator virus",
      "traductor de novelas visuales",
      "traductor galgame ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LunaTranslator puede traducir novelas visuales sin conexión en tu propio PC: sus ajustes incluyen un panel de llama.cpp que descarga llama.cpp y un modelo GGUF y los ejecuta en local.** Es una herramienta gratuita para Windows con licencia GPL-3.0 que lee el texto del juego mediante ganchos u OCR (versión 12.1.4.12, del 25 de diciembre de 2026).",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede LunaTranslator traducir sin conexión con un modelo local?",
        "answer": "Sí, y es su punto más fuerte: un panel integrado de llama.cpp descarga llama.cpp y archivos de modelos GGUF y los ejecuta en tu equipo. Las descargas en sí necesitan conexión.",
        "bullets": [
          "Solo Windows, con versión aparte para Windows 7 y XP.",
          "El texto llega por ganchos en el juego o por OCR.",
          "Incluye un modelo de OCR.",
          "Se pueden añadir servicios de traducción en línea."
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
        "label": "Cómo configurar LunaTranslator",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales compatibles",
        "anchor": "local-models"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "Opción sin conexión: un panel integrado de llama.cpp ejecuta modelos GGUF locales.",
          "Mantenimiento: la versión 12.1.4.12 y los últimos commits son del 25 de diciembre de 2026, así que no se aplica aviso de abandono.",
          "Licencia: GPL-3.0; el autor pide apoyo voluntario.",
          "Plataforma: Windows.",
          "La configuración por defecto no activa ningún traductor en línea."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado LunaTranslator de primera mano. Lo que se dice sobre su funcionamiento procede de la documentación y los archivos fuente."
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
      "setup": {
        "id": "setup",
        "title": "Cómo configurar LunaTranslator",
        "content": [
          "**Estos pasos siguen la [página de descarga](https://docs.lunatranslator.org/en/README.html) y la [guía de uso básico](https://docs.lunatranslator.org/en/basicuse.html).**"
        ],
        "numberedItems": [
          "Descarga la versión que corresponda a tu Windows y extráela en una carpeta normal, no en Archivos de programa.",
          "Ejecuta LunaTranslator.exe; usa LunaTranslator_admin.exe solo si un juego exige permisos de administrador para los ganchos.",
          "Abre el juego, la ventana de selección de procesos y elige el juego.",
          "Deja que aparezca texto y elige la línea que coincida con el diálogo.",
          "Elige un traductor: un servicio en línea o, sin conexión, un modelo GGUF en los ajustes de llama.cpp."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Versión principal:** Windows 11, o Windows 10 versión 1803 o posterior, de 64 bits.",
          "**Versiones antiguas:** Windows 7 o posterior (64 bits) o XP o posterior (32 bits); según el proyecto son más lentas, menos estables y les faltan funciones.",
          "**Modelos locales:** las necesidades dependen del modelo cargado; el [código de ajustes](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) ofrece un valor de capas en GPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "columns": [
          "Familia de modelos",
          "Dirección según la doc"
        ],
        "rows": [
          {
            "Familia de modelos": "Hy-MT3 (Tencent)",
            "Dirección según la doc": "General"
          },
          {
            "Familia de modelos": "Index-Translate (IndexTeam)",
            "Dirección según la doc": "General"
          },
          {
            "Familia de modelos": "SakuraLLM y GalTransl",
            "Dirección según la doc": "Japonés a chino"
          }
        ],
        "note": "Fuente: [página de modelos](https://docs.lunatranslator.org/en/guochandamoxing.html), que indica que la mayoría de modelos sin conexión también pueden usarse con la API general de modelos de lenguaje."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Los puntos siguientes son descripciones del proyecto.**"
        ],
        "items": [
          "**Ganchos y OCR.** Extracción de texto de juegos y emuladores, y [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) con un modelo incluido y otros motores en línea o sin conexión.",
          "**Modelos sin conexión.** La [página de modelos](https://docs.lunatranslator.org/en/guochandamoxing.html) cita Hy-MT3, Index-Translate y SakuraLLM / GalTransl; los modelos Sakura traducen del japonés al chino.",
          "**Lanzador integrado.** El [código de ajustes](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) descarga llama.cpp y archivos GGUF de Hugging Face o un espejo y arranca el servidor en 127.0.0.1 por defecto.",
          "**Motores en línea.** Muchos servicios de traducción y grandes modelos se configuran con tus propias claves.",
          "**Servicio de red.** Páginas web y [API HTTP](https://docs.lunatranslator.org/en/apiservice.html) opcionales para traducción, OCR y voz."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Un juego ya abierto.** Elige su proceso y después la línea de texto que quieres traducir.",
          "**Inicio rápido.** Arrastra el archivo del juego a la ventana; se abre con emulación de configuración regional y se engancha solo.",
          "**Texto dentro de imágenes.** Cambia al modo OCR y marca la zona de la pantalla."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Extraer en Archivos de programa.** Según la página de descarga, los ajustes pueden no guardarse o el programa no arrancar.",
          "**Componentes ausentes o errores del Python incorporado.** Según la página suelen deberse a que el antivirus borra archivos; vuelve a descargar y extraer.",
          "**Borrar la carpeta userconfig al reinstalar.** Ahí están tus ajustes."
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
        "note": "Según las fichas del directorio de PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro LunaTranslator?",
            "a": "El código fuente es público bajo GPL-3.0 y el [README del proyecto](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) indica firma de código gratuita de SignPath. El proyecto también dice que sus archivos de ganchos suelen marcarse. Mantén la protección en tiempo real, descarga solo desde los enlaces oficiales y excluye la carpeta únicamente si confías en el archivo."
          },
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
            "a": "Según el proyecto, los ganchos inyectan archivos DLL en el juego y por eso suelen marcarse."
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
          "[Configuración por defecto](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [código del servidor](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) y [actualizador](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py).",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [docs.lunatranslator.org](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "LunaTranslator: análise da tradução offline no PC",
    "seoTitle": "LunaTranslator: análise da tradução offline no PC",
    "intro": "O LunaTranslator é um tradutor gratuito de visual novels para Windows com licença GPL-3.0. Esta análise se baseia no site e na documentação, na configuração padrão, nos arquivos-fonte e na versão 12.1.4.12, verificados em 25 de dezembro de 2026.",
    "metaDescription": "LunaTranslator, análise: tradutor de visual novels gratuito e de código aberto com modelo local offline. Download, configuração e alternativas.",
    "twitterDescription": "LunaTranslator, análise: tradutor de visual novels gratuito e de código aberto com modelo local offline. Download, configuração e alternativas.",
    "audience": "Para quem joga visual novels japonesas ou jogos com muito texto no Windows com uma janela de tradução e quer conhecer as contrapartidas.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do LunaTranslator",
    "targetKeywords": [
      "lunatranslator análise",
      "lunatranslator tradução offline",
      "lunatranslator llm local",
      "lunatranslator vírus",
      "tradutor de visual novel",
      "tradutor galgame ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O LunaTranslator pode traduzir visual novels offline no seu próprio PC: as configurações têm um painel do llama.cpp que baixa o llama.cpp e um modelo GGUF e os executa localmente.** É uma ferramenta gratuita para Windows sob GPL-3.0 que lê o texto do jogo por ganchos ou OCR (versão 12.1.4.12, de 25 de dezembro de 2026).",
    "quickAnswerTop": {
      "pt": {
        "question": "O LunaTranslator traduz offline com um modelo local?",
        "answer": "Sim, e esse é seu ponto mais forte: um painel integrado do llama.cpp baixa o llama.cpp e arquivos de modelo GGUF e os executa no seu computador. Os downloads em si precisam de conexão.",
        "bullets": [
          "Somente Windows, com versão separada para Windows 7 e XP.",
          "O texto vem de ganchos no jogo ou de OCR.",
          "Há um modelo de OCR incluído.",
          "Serviços de tradução online podem ser adicionados."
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
        "label": "Como configurar o LunaTranslator",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais compatíveis",
        "anchor": "local-models"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "Opção offline: um painel integrado do llama.cpp executa modelos GGUF locais.",
          "Manutenção: a versão 12.1.4.12 e os últimos commits são de 25 de dezembro de 2026, então não há aviso de projeto parado.",
          "Licença: GPL-3.0; o autor pede apoio voluntário.",
          "Plataforma: Windows.",
          "A configuração padrão não ativa nenhum tradutor online."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o LunaTranslator na prática. As afirmações sobre o comportamento vêm da documentação e dos arquivos-fonte."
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
      "setup": {
        "id": "setup",
        "title": "Como configurar o LunaTranslator",
        "content": [
          "**Estes passos seguem a [página de download](https://docs.lunatranslator.org/en/README.html) e o [guia de uso básico](https://docs.lunatranslator.org/en/basicuse.html).**"
        ],
        "numberedItems": [
          "Baixe a versão que corresponde ao seu Windows e extraia em uma pasta comum, não em Arquivos de Programas.",
          "Abra o LunaTranslator.exe; use o LunaTranslator_admin.exe só se um jogo exigir permissão de administrador para os ganchos.",
          "Abra o jogo, a janela de seleção de processos e escolha o jogo.",
          "Deixe o jogo mostrar texto e escolha a linha que corresponde ao diálogo.",
          "Escolha um tradutor: um serviço online ou, para uso offline, um modelo GGUF nas configurações do llama.cpp."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Versão principal:** Windows 11, ou Windows 10 versão 1803 ou posterior, 64 bits.",
          "**Versões antigas:** Windows 7 ou posterior (64 bits) ou XP ou posterior (32 bits); segundo o projeto, são mais lentas, menos estáveis e têm recursos a menos.",
          "**Modelos locais:** a exigência depende do modelo carregado; o [código de configurações](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) oferece um valor de camadas na GPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais compatíveis",
        "columns": [
          "Família de modelos",
          "Direção na doc"
        ],
        "rows": [
          {
            "Família de modelos": "Hy-MT3 (Tencent)",
            "Direção na doc": "Geral"
          },
          {
            "Família de modelos": "Index-Translate (IndexTeam)",
            "Direção na doc": "Geral"
          },
          {
            "Família de modelos": "SakuraLLM e GalTransl",
            "Direção na doc": "Japonês para chinês"
          }
        ],
        "note": "Fonte: [página de modelos](https://docs.lunatranslator.org/en/guochandamoxing.html), segundo a qual a maioria dos modelos offline também pode ser usada pela API geral de modelos de linguagem."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Os itens abaixo são descrições do projeto.**"
        ],
        "items": [
          "**Ganchos e OCR.** Extração de texto de jogos e emuladores, além de [OCR](https://docs.lunatranslator.org/en/useapis/ocrapi.html) com um modelo incluído e outros motores online ou offline.",
          "**Modelos offline.** A [página de modelos](https://docs.lunatranslator.org/en/guochandamoxing.html) cita Hy-MT3, Index-Translate e SakuraLLM / GalTransl; os modelos Sakura traduzem do japonês para o chinês.",
          "**Inicializador embutido.** O [código das configurações](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) baixa o llama.cpp e arquivos GGUF do Hugging Face ou de um espelho e inicia o servidor em 127.0.0.1 por padrão.",
          "**Motores online.** Muitos serviços de tradução e de grandes modelos podem ser configurados com suas chaves.",
          "**Serviço de rede.** Páginas web e [API HTTP](https://docs.lunatranslator.org/en/apiservice.html) opcionais para tradução, OCR e voz."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Um jogo já aberto.** Escolha o processo e depois a linha de texto a traduzir.",
          "**Início rápido.** Arraste o arquivo do jogo para a janela; ele abre com emulação de localidade e é conectado automaticamente.",
          "**Texto em imagens.** Mude para o modo OCR e marque a área da tela."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Extrair em Arquivos de Programas.** Segundo a página de download, as configurações podem não ser salvas ou o programa pode não abrir.",
          "**Componente ausente ou erro do Python embutido.** Segundo a página, geralmente o antivírus removeu arquivos; baixe e extraia de novo.",
          "**Apagar a pasta userconfig ao reinstalar.** Suas configurações ficam nela."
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
        "note": "Com base nas fichas do diretório do PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O LunaTranslator é seguro?",
            "a": "O código-fonte é público sob GPL-3.0, e o [README do projeto](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) informa assinatura de código gratuita da SignPath. O projeto também diz que seus arquivos de ganchos costumam ser marcados. Mantenha a proteção em tempo real, baixe só pelos links oficiais e exclua a pasta apenas se confiar no arquivo."
          },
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
            "a": "Segundo o projeto, os ganchos injetam arquivos DLL no jogo, por isso eles costumam ser marcados."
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
          "[Configuração padrão](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [código do servidor](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) e [atualizador](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py).",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [docs.lunatranslator.org](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "LunaTranslatorレビュー：ノベルをオフライン翻訳",
    "seoTitle": "LunaTranslatorレビュー：ノベルをオフライン翻訳",
    "intro": "LunaTranslatorはWindows向けの無料ビジュアルノベル翻訳ツールで、ライセンスはGPL-3.0です。このレビューは、2026年12月25日に確認した公式サイトとドキュメント、初期設定、ソース、バージョン12.1.4.12に基づきます。",
    "metaDescription": "LunaTranslatorのレビュー。ローカルモデルでオフライン翻訳もできる無料のオープンソース製ノベルゲーム翻訳ツール。入手方法、設定、ウイルス検出時の注意、代替候補を紹介します。",
    "twitterDescription": "LunaTranslatorのレビュー。ローカルモデルでオフライン翻訳もできる無料のオープンソース製ノベルゲーム翻訳ツール。入手方法、設定、ウイルス検出時の注意、代替候補を紹介します。",
    "audience": "Windowsで日本語のビジュアルノベルや文章の多いゲームを翻訳表示で遊びたく、注意点も知っておきたい人向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LunaTranslator レビュー",
    "targetKeywords": [
      "lunatranslator レビュー",
      "lunatranslator オフライン翻訳",
      "lunatranslator ローカルllm",
      "lunatranslator ウイルス",
      "ビジュアルノベル 翻訳ツール",
      "ギャルゲー 翻訳 ローカルAI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LunaTranslatorは、ビジュアルノベルを自分のPC上でオフライン翻訳できます。設定内のllama.cpp項目が、llama.cppとGGUFモデルをダウンロードしてローカルで実行します。** フックかOCRでゲーム内の文章を読み取る、GPL-3.0の無料Windowsツールです（2026年12月25日公開のバージョン12.1.4.12）。",
    "quickAnswerTop": {
      "ja": {
        "question": "LunaTranslatorはローカルモデルでオフライン翻訳できますか？",
        "answer": "はい、そこが最大の強みです。内蔵のllama.cpp項目がllama.cppとGGUFモデルファイルをダウンロードし、PC上で実行します。ダウンロード自体には接続が必要です。",
        "bullets": [
          "Windows専用で、Windows 7とXP向けは別ビルドです。",
          "文章はゲームへのフックかOCRで取得します。",
          "OCRモデルが同梱されています。",
          "必要ならオンライン翻訳も追加できます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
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
        "label": "LunaTranslatorの設定手順",
        "anchor": "setup"
      },
      {
        "label": "動作環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "オフラインの選択肢：内蔵のllama.cpp項目でローカルのGGUFモデルを実行できます。",
          "メンテナンス：バージョン12.1.4.12と最新コミットは2026年12月25日付で、更新停止の警告は該当しません。",
          "ライセンス：GPL-3.0。作者は任意の支援を募っています。",
          "対応環境：Windows。",
          "初期設定ファイルではオンライン翻訳は有効になっていません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLunaTranslatorを実機で検証していません。動作の記述はドキュメントとソースに基づきます。"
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
      "setup": {
        "id": "setup",
        "title": "LunaTranslatorの設定手順",
        "content": [
          "**手順は[ダウンロードページ](https://docs.lunatranslator.org/en/README.html)と[基本操作ガイド](https://docs.lunatranslator.org/en/basicuse.html)に沿っています。**"
        ],
        "numberedItems": [
          "お使いのWindowsに合う版をダウンロードし、Program Filesではない通常のフォルダーに展開します。",
          "LunaTranslator.exeを起動します。フックに管理者権限が必要なゲームのみLunaTranslator_admin.exeを使います。",
          "ゲームを起動し、プロセス選択画面で対象のゲームを選びます。",
          "ゲームに文章を表示させ、セリフと一致する行を選びます。",
          "翻訳エンジンを選びます。オンラインサービス、またはオフラインならllama.cpp設定でGGUFモデルを指定します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作環境",
        "items": [
          "**通常版：** Windows 11、またはWindows 10 バージョン1803以降（64ビット）。",
          "**旧版：** Windows 7以降（64ビット）またはXP以降（32ビット）。プロジェクトによると低速で安定性が低く、一部機能がありません。",
          "**ローカルモデル：** 必要な性能は読み込むモデル次第です。[設定コード](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)にはGPUレイヤー数の項目があります。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "columns": [
          "モデル系統",
          "資料上の翻訳方向"
        ],
        "rows": [
          {
            "モデル系統": "Hy-MT3（Tencent）",
            "資料上の翻訳方向": "汎用"
          },
          {
            "モデル系統": "Index-Translate（IndexTeam）",
            "資料上の翻訳方向": "汎用"
          },
          {
            "モデル系統": "SakuraLLM・GalTransl",
            "資料上の翻訳方向": "日本語から中国語"
          }
        ],
        "note": "出典：[モデルのページ](https://docs.lunatranslator.org/en/guochandamoxing.html)。多くのオフラインモデルは汎用の大規模言語モデルAPIからも呼び出せるとされています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はプロジェクト側の説明です。**"
        ],
        "items": [
          "**フックとOCR。** ゲームやエミュレーターからの文章取得と、同梱モデルなどを使う[OCR](https://docs.lunatranslator.org/ja/useapis/ocrapi.html)に対応します。",
          "**オフラインモデル。** [モデルのページ](https://docs.lunatranslator.org/ja/guochandamoxing.html)はHy-MT3、Index-Translate、SakuraLLM／GalTranslを挙げています。Sakura系は日本語から中国語への翻訳用です。",
          "**内蔵の起動機能。** [設定画面のコード](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)はllama.cppとGGUFファイルをHugging Faceかミラーから取得し、初期設定では127.0.0.1でサーバーを起動します。",
          "**オンラインエンジン。** 多くの翻訳サービスや大規模モデルを自分のキーで設定できます。",
          "**ネットワークサービス。** 任意で翻訳・OCR・音声のWebページと[HTTP API](https://docs.lunatranslator.org/ja/apiservice.html)を提供します。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**起動中のゲーム。** プロセスを選び、翻訳したい文章の行を指定します。",
          "**クイック起動。** ゲームの実行ファイルをウィンドウにドラッグすると、ロケールエミュレーションで起動して自動でフックします。",
          "**画像内の文字。** OCRモードに切り替えて読み取る範囲を指定します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Program Filesに展開する。** ダウンロードページによると、設定が保存されなかったり起動しなかったりする場合があります。",
          "**部品不足や内蔵Pythonのエラー。** 同ページによると、多くはウイルス対策ソフトがファイルを削除したためです。再ダウンロードして展開し直します。",
          "**再インストール時にuserconfigフォルダーを削除する。** 設定はそこに保存されています。"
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
        "note": "PromptQuorumディレクトリの各アプリ情報に基づきます。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LunaTranslatorは安全ですか？",
            "a": "ソースコードはGPL-3.0で公開されており、[プロジェクトのREADME](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md)にはSignPathによる無料のコード署名の記載があります。一方でプロジェクトは、フック用ファイルがよく検出されるとも述べています。リアルタイム保護は切らず、公式リンクからのみ入手し、ファイルを信頼する場合に限ってフォルダーを除外してください。"
          },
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
            "a": "プロジェクトによると、フックはDLLをゲームに注入するため検出されやすいとのことです。"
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
          "[初期設定](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json)、[サーバーのコード](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py)、[更新処理](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)。",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [docs.lunatranslator.org](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "LunaTranslator 评测：视觉小说离线翻译，本地运行",
    "seoTitle": "LunaTranslator 评测：视觉小说离线翻译，本地运行",
    "intro": "LunaTranslator 是面向 Windows 的免费视觉小说翻译器，采用 GPL-3.0 许可证。本评测依据 2026年12月25日查阅的官网与文档、默认配置、源文件和 12.1.4.12 版本。",
    "metaDescription": "LunaTranslator 评测：免费开源的视觉小说翻译器，可用本地模型离线翻译。介绍下载、安装设置、杀毒软件报警时的注意事项，以及可替代的同类工具，帮你判断是否适合自己。",
    "twitterDescription": "LunaTranslator 评测：免费开源的视觉小说翻译器，可用本地模型离线翻译。介绍下载、安装设置、杀毒软件报警时的注意事项，以及可替代的同类工具，帮你判断是否适合自己。",
    "audience": "想在 Windows 上边玩日文视觉小说或文字量大的游戏边看译文，并需要了解取舍的玩家。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LunaTranslator 评测",
    "targetKeywords": [
      "lunatranslator 评测",
      "lunatranslator 离线翻译",
      "lunatranslator 本地大模型",
      "lunatranslator 报毒",
      "视觉小说翻译器",
      "galgame翻译 本地AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LunaTranslator 可以在你自己的电脑上离线翻译视觉小说：设置里的 llama.cpp 面板会下载 llama.cpp 和 GGUF 模型并在本地运行。** 这是一款 GPL-3.0 许可的免费 Windows 工具，用 HOOK 或 OCR 读取游戏文本（版本 12.1.4.12，发布于2026年12月25日）。",
    "quickAnswerTop": {
      "zh": {
        "question": "LunaTranslator 能用本地模型离线翻译吗？",
        "answer": "可以，而且这是它最突出的优点：内置的 llama.cpp 面板会下载 llama.cpp 和 GGUF 模型文件并在你的电脑上运行。下载过程本身需要联网。",
        "bullets": [
          "仅支持 Windows，Windows 7 与 XP 另有版本。",
          "文字来自游戏 HOOK 或 OCR。",
          "内置一个 OCR 模型。",
          "需要时可添加在线翻译服务。"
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
        "label": "如何设置 LunaTranslator",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "来源可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "离线选项：内置 llama.cpp 面板可运行本地 GGUF 模型。",
          "维护情况：12.1.4.12 版与最新提交日期均为 2026年12月25日，不适用停更提醒。",
          "许可证：GPL-3.0，作者接受自愿赞助。",
          "平台：Windows。",
          "默认配置文件没有启用任何在线翻译引擎。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际上手测试过 LunaTranslator。关于其行为的描述来自文档和源文件。"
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
      "setup": {
        "id": "setup",
        "title": "如何设置 LunaTranslator",
        "content": [
          "**步骤依据[下载页面](https://docs.lunatranslator.org/en/README.html)和[基本使用说明](https://docs.lunatranslator.org/en/basicuse.html)。**"
        ],
        "numberedItems": [
          "下载与你的 Windows 版本对应的安装包，解压到普通文件夹，不要放在 Program Files。",
          "运行 LunaTranslator.exe；只有当游戏需要管理员权限才能 HOOK 时才用 LunaTranslator_admin.exe。",
          "启动游戏，打开进程选择窗口并选中游戏。",
          "让游戏显示一些文字，选择与对话一致的那一行。",
          "选择翻译接口：在线服务，或在 llama.cpp 设置中指定 GGUF 模型以离线使用。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**主版本：** Windows 11，或 Windows 10 1803 及更高版本，64 位。",
          "**旧版本：** Windows 7 及以上（64 位）或 XP 及以上（32 位）；项目方称其速度较慢、稳定性较差且缺少部分功能。",
          "**本地模型：** 需求取决于所加载的模型；[设置代码](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)提供 GPU 层数选项。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "模型系列",
          "文档所列方向"
        ],
        "rows": [
          {
            "模型系列": "Hy-MT3（腾讯）",
            "文档所列方向": "通用"
          },
          {
            "模型系列": "Index-Translate（IndexTeam）",
            "文档所列方向": "通用"
          },
          {
            "模型系列": "SakuraLLM 与 GalTransl",
            "文档所列方向": "日译中"
          }
        ],
        "note": "来源：[模型页面](https://docs.lunatranslator.org/en/guochandamoxing.html)，其中称多数离线模型也可通过通用大模型接口调用。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下为项目方的描述。**"
        ],
        "items": [
          "**HOOK 与 OCR。** 从游戏和模拟器提取文字，并支持内置模型及其他在线或离线的 [OCR](https://docs.lunatranslator.org/zh/useapis/ocrapi.html)。",
          "**离线模型。** [模型页面](https://docs.lunatranslator.org/zh/guochandamoxing.html)列出 Hy-MT3、Index-Translate 和 SakuraLLM / GalTransl；Sakura 系列用于日译中。",
          "**内置启动器。** [设置代码](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)从 Hugging Face 或镜像站下载 llama.cpp 与 GGUF 文件，默认在 127.0.0.1 启动服务。",
          "**在线引擎。** 可用自己的密钥配置多种翻译服务和大模型服务。",
          "**网络服务。** 可选的网页和 [HTTP API](https://docs.lunatranslator.org/zh/apiservice.html)，提供翻译、OCR 和语音。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**已在运行的游戏。** 选择其进程，再选定要翻译的文本行。",
          "**快速启动。** 把游戏程序拖进窗口，软件会以区域模拟方式启动并自动 HOOK。",
          "**图片中的文字。** 切换到 OCR 模式并框选识别区域。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**解压到 Program Files。** 下载页面称这样可能无法保存设置，或程序无法运行。",
          "**缺少组件或内置 Python 报错。** 页面称多半是杀毒软件删除了文件，需要重新下载并解压。",
          "**重装时删除 userconfig 文件夹。** 你的设置保存在其中。"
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
        "note": "依据 PromptQuorum 目录中各应用的条目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LunaTranslator 安全吗？",
            "a": "源代码以 GPL-3.0 公开，[项目 README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) 称使用 SignPath 提供的免费代码签名。项目方也表示其 HOOK 文件常被报毒。请保持实时保护开启，只从官方链接下载，仅在信任该文件时才把文件夹加入排除项。"
          },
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
            "a": "项目方称 HOOK 需向游戏注入 DLL，因此相关文件容易被查杀。"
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
          "[默认配置](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json)、[服务端代码](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py)和[更新程序](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py)。",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [docs.lunatranslator.org](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة LunaTranslator: ترجمة دون اتصال على جهازك",
    "seoTitle": "مراجعة LunaTranslator: ترجمة دون اتصال على جهازك",
    "intro": "LunaTranslator مترجم مجاني للروايات المرئية على Windows برخصة GPL-3.0. تستند هذه المراجعة إلى موقعه ووثائقه وإعداداته الافتراضية وملفاته المصدرية والإصدار 12.1.4.12، كما فُحصت في 25 ديسمبر 2026.",
    "metaDescription": "مراجعة LunaTranslator: مترجم مجاني مفتوح المصدر للروايات المرئية يشغّل نموذجًا محليًا دون اتصال. التنزيل والإعداد وملاحظات مضاد الفيروسات والبدائل.",
    "twitterDescription": "مراجعة LunaTranslator: مترجم مجاني مفتوح المصدر للروايات المرئية يشغّل نموذجًا محليًا دون اتصال. التنزيل والإعداد وملاحظات مضاد الفيروسات والبدائل.",
    "audience": "لمن يلعب الروايات المرئية اليابانية أو الألعاب كثيرة النصوص على Windows مع نافذة ترجمة ويريد معرفة المقابل.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة LunaTranslator",
    "targetKeywords": [
      "مراجعة lunatranslator",
      "lunatranslator ترجمة دون اتصال",
      "lunatranslator نموذج محلي",
      "lunatranslator فيروس",
      "مترجم الروايات المرئية",
      "ترجمة ألعاب بالذكاء الاصطناعي المحلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يستطيع LunaTranslator ترجمة الروايات المرئية دون اتصال على جهازك: تتضمن إعداداته لوحة llama.cpp تنزّل llama.cpp ونموذج GGUF وتشغّلهما محليًا.** وهو أداة مجانية لنظام Windows برخصة GPL-3.0 تقرأ نص اللعبة بالربط أو التعرف الضوئي (الإصدار 12.1.4.12 الصادر في 25 ديسمبر 2026).",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يترجم LunaTranslator دون اتصال بنموذج محلي؟",
        "answer": "نعم، وهذه أقوى ميزاته: لوحة llama.cpp مدمجة تنزّل llama.cpp وملفات نماذج GGUF وتشغّلها على حاسوبك. وعمليات التنزيل نفسها تحتاج إلى اتصال.",
        "bullets": [
          "يعمل على Windows فقط، مع نسخة منفصلة لـ Windows 7 وXP.",
          "يأتي النص من الربط باللعبة أو من التعرف الضوئي.",
          "يتضمن نموذجًا للتعرف الضوئي.",
          "يمكن إضافة خدمات ترجمة عبر الإنترنت."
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
        "label": "خطوات إعداد LunaTranslator",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "خيار دون اتصال: لوحة llama.cpp مدمجة تشغّل نماذج GGUF محلية.",
          "الصيانة: الإصدار 12.1.4.12 وأحدث التعديلات بتاريخ 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.",
          "الترخيص: GPL-3.0، ويطلب المطوّر دعمًا تطوعيًا.",
          "المنصة: Windows.",
          "لا يفعّل ملف الإعدادات الافتراضي أي مترجم عبر الإنترنت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum أداة LunaTranslator عمليًا. ما يرد عن سلوكها مأخوذ من وثائقها وملفاتها المصدرية."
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
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد LunaTranslator",
        "content": [
          "**تتبع هذه الخطوات [صفحة التنزيل](https://docs.lunatranslator.org/en/README.html) و[دليل الاستخدام الأساسي](https://docs.lunatranslator.org/en/basicuse.html).**"
        ],
        "numberedItems": [
          "نزّل النسخة المناسبة لإصدار Windows لديك وفك ضغطها في مجلد عادي، وليس في Program Files.",
          "شغّل LunaTranslator.exe، واستخدم LunaTranslator_admin.exe فقط إذا احتاجت اللعبة صلاحيات المدير للربط.",
          "شغّل اللعبة وافتح نافذة اختيار العمليات واختر اللعبة.",
          "دع اللعبة تعرض نصًا ثم اختر السطر المطابق للحوار.",
          "اختر المترجم: خدمة عبر الإنترنت، أو نموذج GGUF من إعدادات llama.cpp للعمل دون اتصال."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**النسخة الرئيسية:** Windows 11 أو Windows 10 الإصدار 1803 أو أحدث، 64 بت.",
          "**النسخ القديمة:** Windows 7 أو أحدث (64 بت) أو XP أو أحدث (32 بت)، ويقول المشروع إنها أبطأ وأقل استقرارًا وتنقصها بعض الميزات.",
          "**النماذج المحلية:** تتوقف المتطلبات على النموذج المحمَّل، ويوفر [كود الإعدادات](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) قيمة لطبقات GPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "عائلة النموذج",
          "الاتجاه في الوثائق"
        ],
        "rows": [
          {
            "عائلة النموذج": "Hy-MT3 (Tencent)",
            "الاتجاه في الوثائق": "عام"
          },
          {
            "عائلة النموذج": "Index-Translate (IndexTeam)",
            "الاتجاه في الوثائق": "عام"
          },
          {
            "عائلة النموذج": "SakuraLLM وGalTransl",
            "الاتجاه في الوثائق": "من اليابانية إلى الصينية"
          }
        ],
        "note": "المصدر: [صفحة النماذج](https://docs.lunatranslator.org/en/guochandamoxing.html)، وتقول إن معظم النماذج غير المتصلة يمكن استدعاؤها أيضًا عبر واجهة النماذج اللغوية العامة."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**البنود التالية وصف المشروع نفسه.**"
        ],
        "items": [
          "**الربط والتعرف الضوئي.** استخراج النص من الألعاب والمحاكيات، و[تعرف ضوئي](https://docs.lunatranslator.org/en/useapis/ocrapi.html) بنموذج مرفق ومحركات أخرى متصلة أو غير متصلة.",
          "**نماذج دون اتصال.** تذكر [صفحة النماذج](https://docs.lunatranslator.org/en/guochandamoxing.html) Hy-MT3 وIndex-Translate وSakuraLLM / GalTransl، ونماذج Sakura تترجم من اليابانية إلى الصينية.",
          "**مشغّل مدمج.** تنزّل [شيفرة الإعدادات](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py) ‏llama.cpp وملفات GGUF من Hugging Face أو موقع مرآة وتشغّل الخادم على 127.0.0.1 افتراضيًا.",
          "**محركات عبر الإنترنت.** يمكن إعداد خدمات ترجمة ونماذج لغوية كثيرة بمفاتيحك.",
          "**خدمة الشبكة.** صفحات ويب و[واجهة HTTP](https://docs.lunatranslator.org/en/apiservice.html) اختيارية للترجمة والتعرف الضوئي والصوت."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**لعبة تعمل بالفعل.** اختر عمليتها ثم سطر النص المراد ترجمته.",
          "**التشغيل السريع.** اسحب ملف اللعبة إلى النافذة فتبدأ بمحاكاة اللغة المحلية ويتم ربطها تلقائيًا.",
          "**نص داخل الصور.** انتقل إلى وضع التعرف الضوئي وحدد منطقة الشاشة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**فك الضغط داخل Program Files.** وفق صفحة التنزيل قد لا تُحفظ الإعدادات أو لا يعمل البرنامج.",
          "**مكوّن مفقود أو خطأ في Python المدمج.** تقول الصفحة إن السبب غالبًا حذف مضاد الفيروسات للملفات، فأعد التنزيل وفك الضغط.",
          "**حذف مجلد userconfig عند إعادة التثبيت.** إعداداتك محفوظة فيه."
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
        "note": "استنادًا إلى مداخل دليل PromptQuorum."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل LunaTranslator آمن؟",
            "a": "الشيفرة المصدرية علنية برخصة GPL-3.0، ويذكر [ملف README للمشروع](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) توقيعًا مجانيًا للشيفرة من SignPath. ويقول المشروع أيضًا إن ملفات الربط تُبلَّغ كثيرًا. أبقِ الحماية الفورية مفعّلة، ونزّل من الروابط الرسمية فقط، ولا تستثنِ المجلد إلا إذا كنت تثق بالملف."
          },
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
            "a": "يقول المشروع إن الربط يحقن ملفات DLL في اللعبة فتُبلَّغ كثيرًا."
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
          "[الإعدادات الافتراضية](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json) و[شيفرة الخادم](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py) و[برنامج التحديث](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py).",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [docs.lunatranslator.org](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "LunaTranslator 리뷰: 비주얼 노벨 오프라인 번역",
    "seoTitle": "LunaTranslator 리뷰: 비주얼 노벨 오프라인 번역",
    "intro": "LunaTranslator는 Windows용 무료 비주얼 노벨 번역기이며 GPL-3.0 라이선스입니다. 이 리뷰는 2026년 12월 25일에 확인한 공식 사이트와 문서, 기본 설정, 소스 파일, 12.1.4.12 버전을 바탕으로 합니다.",
    "metaDescription": "LunaTranslator 리뷰: 로컬 모델로 오프라인 번역도 하는 무료 오픈소스 비주얼 노벨 번역기. 다운로드, 설정 방법, 백신 경고 시 주의점과 대안 도구를 정리했습니다.",
    "twitterDescription": "LunaTranslator 리뷰: 로컬 모델로 오프라인 번역도 하는 무료 오픈소스 비주얼 노벨 번역기. 다운로드, 설정 방법, 백신 경고 시 주의점과 대안 도구를 정리했습니다.",
    "audience": "Windows에서 일본어 비주얼 노벨이나 글이 많은 게임을 번역 창과 함께 즐기려 하며 감수할 점을 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "LunaTranslator 리뷰",
    "targetKeywords": [
      "lunatranslator 리뷰",
      "lunatranslator 오프라인 번역",
      "lunatranslator 로컬 llm",
      "lunatranslator 바이러스",
      "비주얼 노벨 번역기",
      "게임 번역 로컬 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**LunaTranslator는 비주얼 노벨을 내 PC에서 오프라인으로 번역할 수 있습니다. 설정의 llama.cpp 항목이 llama.cpp와 GGUF 모델을 내려받아 로컬에서 실행합니다.** 후킹이나 OCR로 게임 글을 읽는 GPL-3.0 무료 Windows 도구입니다(2026년 12월 25일 공개된 버전 12.1.4.12).",
    "quickAnswerTop": {
      "ko": {
        "question": "LunaTranslator는 로컬 모델로 오프라인 번역을 할 수 있습니까?",
        "answer": "네, 그 점이 가장 큰 장점입니다. 내장 llama.cpp 항목이 llama.cpp와 GGUF 모델 파일을 내려받아 컴퓨터에서 실행합니다. 다운로드 자체에는 연결이 필요합니다.",
        "bullets": [
          "Windows 전용이며 Windows 7·XP용은 별도 빌드입니다.",
          "글은 게임 후킹이나 OCR로 가져옵니다.",
          "OCR 모델이 포함되어 있습니다.",
          "원하면 온라인 번역 서비스를 추가할 수 있습니다."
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
        "label": "LunaTranslator 설정 순서",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
    "sections": {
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
          "오프라인 선택지: 내장 llama.cpp 항목으로 로컬 GGUF 모델을 실행합니다.",
          "유지 관리: 12.1.4.12 버전과 최신 커밋이 2026년 12월 25일자여서 방치 경고 대상이 아닙니다.",
          "라이선스: GPL-3.0이며 개발자는 자발적 후원을 받습니다.",
          "플랫폼: Windows.",
          "기본 설정 파일은 온라인 번역 엔진을 켜지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 LunaTranslator를 직접 사용해 시험하지 않았습니다. 동작 설명은 문서와 소스 파일에 근거합니다."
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
      "setup": {
        "id": "setup",
        "title": "LunaTranslator 설정 순서",
        "content": [
          "**이 순서는 [다운로드 페이지](https://docs.lunatranslator.org/en/README.html)와 [기본 사용 안내](https://docs.lunatranslator.org/en/basicuse.html)를 따릅니다.**"
        ],
        "numberedItems": [
          "Windows 버전에 맞는 파일을 내려받아 Program Files가 아닌 일반 폴더에 압축을 풉니다.",
          "LunaTranslator.exe를 실행합니다. 후킹에 관리자 권한이 필요한 게임에만 LunaTranslator_admin.exe를 씁니다.",
          "게임을 켜고 프로세스 선택 창에서 해당 게임을 고릅니다.",
          "게임에 글이 표시되면 대사와 일치하는 줄을 선택합니다.",
          "번역기를 고릅니다. 온라인 서비스를 쓰거나, 오프라인이라면 llama.cpp 설정에서 GGUF 모델을 지정합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**기본 버전:** Windows 11 또는 Windows 10 버전 1803 이상, 64비트.",
          "**구형 버전:** Windows 7 이상(64비트) 또는 XP 이상(32비트). 프로젝트에 따르면 더 느리고 덜 안정적이며 일부 기능이 없습니다.",
          "**로컬 모델:** 필요한 사양은 불러오는 모델에 따라 다르며, [설정 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)에는 GPU 레이어 값이 있습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "모델 계열",
          "문서상 번역 방향"
        ],
        "rows": [
          {
            "모델 계열": "Hy-MT3 (Tencent)",
            "문서상 번역 방향": "범용"
          },
          {
            "모델 계열": "Index-Translate (IndexTeam)",
            "문서상 번역 방향": "범용"
          },
          {
            "모델 계열": "SakuraLLM 및 GalTransl",
            "문서상 번역 방향": "일본어→중국어"
          }
        ],
        "note": "출처: [모델 페이지](https://docs.lunatranslator.org/en/guochandamoxing.html). 대부분의 오프라인 모델은 범용 대형 언어 모델 API로도 호출할 수 있다고 안내합니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 항목은 프로젝트의 설명입니다.**"
        ],
        "items": [
          "**후킹과 OCR.** 게임과 에뮬레이터에서 글을 추출하고, 내장 모델 및 다른 온라인·오프라인 [OCR](https://docs.lunatranslator.org/ko/useapis/ocrapi.html)을 지원합니다.",
          "**오프라인 모델.** [모델 페이지](https://docs.lunatranslator.org/ko/guochandamoxing.html)는 Hy-MT3, Index-Translate, SakuraLLM / GalTransl을 소개하며, Sakura 모델은 일본어를 중국어로 번역합니다.",
          "**내장 실행기.** [설정 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/gui/setting/translate.py)는 llama.cpp와 GGUF 파일을 Hugging Face나 미러에서 내려받고 기본으로 127.0.0.1에서 서버를 시작합니다.",
          "**온라인 엔진.** 여러 번역 서비스와 대형 모델 서비스를 직접 발급한 키로 설정할 수 있습니다.",
          "**네트워크 서비스.** 번역·OCR·음성용 웹 페이지와 [HTTP API](https://docs.lunatranslator.org/ko/apiservice.html)를 선택적으로 제공합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**이미 실행 중인 게임.** 프로세스를 고른 뒤 번역할 글 줄을 선택합니다.",
          "**빠른 실행.** 게임 파일을 창에 끌어다 놓으면 로케일 에뮬레이션으로 실행되고 자동으로 후킹됩니다.",
          "**이미지 속 글자.** OCR 모드로 바꾸고 읽을 화면 영역을 지정합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Program Files에 압축 풀기.** 다운로드 페이지에 따르면 설정이 저장되지 않거나 실행되지 않을 수 있습니다.",
          "**구성 요소 누락이나 내장 Python 오류.** 같은 페이지는 대개 백신이 파일을 삭제한 탓이라고 합니다. 다시 내려받아 압축을 풉니다.",
          "**재설치할 때 userconfig 폴더 삭제.** 설정이 그 안에 있습니다."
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
        "note": "PromptQuorum 디렉터리의 각 앱 항목을 바탕으로 했습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LunaTranslator는 안전한가요?",
            "a": "소스 코드는 GPL-3.0으로 공개되어 있고, [프로젝트 README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md)에는 SignPath의 무료 코드 서명이 표기되어 있습니다. 프로젝트는 후킹 파일이 자주 감지된다고도 밝힙니다. 실시간 보호는 끄지 말고, 공식 링크에서만 내려받으며, 파일을 신뢰할 때만 폴더를 예외로 지정하십시오."
          },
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
            "a": "프로젝트에 따르면 후킹이 게임에 DLL을 주입해 파일이 자주 감지됩니다."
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
          "[기본 설정](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/defaultconfig/config.json), [서버 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/network/server/tcpservice.py), [업데이트 코드](https://github.com/HIllya51/LunaTranslator/blob/main/src/LunaTranslator/myutils/updater.py).",
          "[README](https://github.com/HIllya51/LunaTranslator/blob/main/docs/README.md) · [docs.lunatranslator.org](https://docs.lunatranslator.org/en/basicuse.html) · 2027-01-01"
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
    }
  }
}
