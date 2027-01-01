// LearnHarness Review. Slug: learnharness-review
// Sources (all read 2026-12-25, no hands-on testing): learnharness.ai (home, robots), github.com/amosblomqvist/learnharness
// (README, LICENSE, docs/getting-started.md, docs/custom-providers.md, releases). The website has no privacy, terms or imprint page (404).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://learnharness.ai",
    "nugget": {
      "angle": "finds where your understanding ends and teaches from there",
      "fact": "The README and getting-started guide describe an AI tutor that probes what you understand, teaches from there and keeps a knowledge graph across sessions.",
      "sourceUrl": "https://github.com/amosblomqvist/learnharness#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "LearnHarness Review: Free AI Tutor With a Knowledge Graph",
    "seoTitle": "LearnHarness Review: Free AI Tutor With a Knowledge Graph",
    "intro": "[LearnHarness](https://learnharness.ai) is a free, AGPL-3.0 desktop app in which AI agents check what you already understand, teach from there and keep a knowledge graph. The latest release is version 0.9.3 of 21 December 2026, and the repository had commits on 31 December 2026.",
    "metaDescription": "LearnHarness is a free desktop AI tutor that finds what you already know, teaches from there and keeps a knowledge graph. Setup, models and privacy.",
    "twitterDescription": "LearnHarness review: a free desktop AI tutor that starts from what you already understand and keeps a knowledge graph across sessions.",
    "audience": "Learners who want an AI tutor on their own computer and need to know what it can read and where data goes.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "learnharness review",
    "targetKeywords": [
      "learnharness review",
      "learnharness ai tutor",
      "learnharness download",
      "learnharness ollama",
      "learnharness privacy",
      "ai tutor desktop app",
      "knowledge graph learning app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**[LearnHarness](https://github.com/amosblomqvist/learnharness) is a free AI tutor that first finds where your understanding ends, teaches from there and keeps what you learn in a knowledge graph for later sessions.** It stores its data on your machine, and the models you configure can receive what you type and what its agents read.",
    "quickAnswerTop": {
      "en": {
        "question": "Does local storage mean LearnHarness works without sending data out?",
        "answer": "No. The [guide](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) states that local storage does not mean local-only processing: configured models, subscription services, web research and dictation can receive content.",
        "bullets": [
          "The app is free and licensed under AGPL-3.0.",
          "You must connect a model; none is selected by default.",
          "Installers exist for macOS, Windows and Linux."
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
        "label": "Before You Install LearnHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is LearnHarness?",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up LearnHarness",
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
        "label": "Features",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "LearnHarness is a desktop learning app where AI agents probe your current knowledge, plan lessons and record concepts in a graph."
          },
          {
            "type": "plain-terms",
            "text": "You name a topic, the tutor asks questions to find your level, teaches step by step and remembers the concepts for later sessions."
          }
        ],
        "items": [
          "Version 0.9.3 of 21 December 2026 and recent commits mean no stale-project warning.",
          "Free under AGPL-3.0; you pay your own model provider if you use one.",
          "A local OpenAI-compatible server can be connected as a custom endpoint."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested LearnHarness. This review rests on the website, the repository and its documentation."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install LearnHarness",
        "content": "**Check what the app can read and where it sends it.**",
        "items": [
          "**File access:** the [guide](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) says file tools are read-only but broad; a guard blocks known credential locations, not all sensitive content.",
          "**API keys:** they are stored as plain-text files with restrictive permissions, not in an encrypted vault.",
          "**Plugins:** community plugins are trusted local code and are not sandboxed.",
          "**Windows:** the [README](https://github.com/amosblomqvist/learnharness#readme) says the installer is unsigned, so SmartScreen may warn."
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "What Is LearnHarness?",
        "content": [
          "**Lessons run as a loop of measuring, teaching and practice.** The tutor asks questions, you write your reasoning, and the next step follows from your answers.",
          "Concepts and their links are saved in a knowledge graph that later sessions can reuse. You can import text files and PDFs into it."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the installer for your system from GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "Option": "macOS",
            "How to get it": "Signed and notarized DMG for Apple Silicon, [releases](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Windows",
            "How to get it": "x64 installer, unsigned, [releases](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Linux",
            "How to get it": "x64 AppImage or .deb, [releases](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found on the website"
          }
        ],
        "note": "Intel Macs are not listed. The maker says the app is free and that any future charge would be for hosted conveniences."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up LearnHarness",
        "content": [
          "**The order follows the getting-started guide.**"
        ],
        "numberedItems": [
          "Download the installer from learnharness.ai or GitHub Releases and install it.",
          "Open Set up your providers, or Settings, then Providers.",
          "Add a model: an API key, a supported subscription sign-in, Claude Code, or a custom OpenAI-compatible endpoint.",
          "Choose the Strong, Cheap and Vision models and save; none is preselected.",
          "Choose Teach and describe what you want to understand."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Installers:** macOS on Apple Silicon, Windows x64, Linux x64 (AppImage or .deb).",
          "**Models:** the app does not download language models; hardware needs depend on the server or service you connect.",
          "**On-device dictation:** the Parakeet speech model is about 670 MB."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**One custom endpoint** with several models, which can be a local server such as `http://localhost:11434/v1` ([docs](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)).",
          "**Enter the full base URL**; LearnHarness does not add `/v1`.",
          "**Context size:** if the server reports none, the app assumes 8,192 tokens.",
          "**Images:** for lessons with pictures or PDF pages, pick a model that understands images."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**Each point below is the project’s own description.**"
        ],
        "items": [
          "**Teach and Practice modes.** Lessons adapt to your answers; Practice gives problems and reveals the solution afterwards.",
          "**Model choice.** API keys, ChatGPT, GitHub Copilot or Grok sign-in, a separate Claude Code CLI, or one custom OpenAI-compatible endpoint.",
          "**Local server.** A [custom endpoint](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) can point at a server on your computer; LearnHarness does not download models.",
          "**Dictation.** Parakeet runs on the device (about 670 MB, 25 European languages); cloud engines are optional.",
          "**PDF import.** Converted locally without OCR, up to 25 MiB per file; extraction then uses a model."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Learn a topic.** Choose Teach; the tutor probes your level, plans and checks as you go.",
          "**Practise.** Choose Practice for problems drawn from your knowledge graph.",
          "**Study your slides.** Attach a PDF to a session and ask about it.",
          "**Build the graph.** Use Extract files for Markdown, text or PDF notes (up to 25 MiB each)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Data is stored locally, according to the project.** A local model keeps the lesson requests on your machine only if other enabled services, such as web search or cloud dictation, are not used.",
          "Text an agent reads from your files may be sent to the configured provider."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Do not point the app at a machine or profile holding sensitive documents without reading the file-access notes. Not legal advice."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**No model selected.** There are no factory defaults; save Strong, Cheap and Vision first.",
          "**Leaving out `/v1` in the endpoint URL.** The app does not append it.",
          "**Extracting scanned PDFs.** PDF conversion has no OCR, so image-only pages are skipped.",
          "**Flickering window on Linux.** The guide suggests trying `--disable-gpu`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[DeepTutor](/power-local-llm/deeptutor-review)",
            "Platforms": "Mac, Windows, Linux, self-hosted",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "AI tutoring workspace with local or cloud models"
          },
          {
            "App": "[Open Notebook](/power-local-llm/open-notebook-review)",
            "Platforms": "Mac, Windows, Linux (Docker)",
            "Price / license": "Free / MIT",
            "Key difference": "Source-based research notebook run with Docker"
          }
        ],
        "note": "Check current price, licence and platforms on each project’s own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use LearnHarness with Ollama?",
            "a": "The documentation allows one custom OpenAI-compatible endpoint, which can be a local server. If the server does not report a context size, the app falls back to 8,192 tokens."
          },
          {
            "q": "Is LearnHarness free?",
            "a": "The README says the app is free and open source. Model providers you connect may charge you separately."
          },
          {
            "q": "Is LearnHarness good?",
            "a": "It is a good fit if you want a tutor that starts from what you already know and builds on earlier sessions, and you are comfortable connecting a model. Lesson quality depends on the model you choose."
          },
          {
            "q": "Is LearnHarness safe?",
            "a": "The code is open under AGPL-3.0 and data is stored on your machine. Per the [guide](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md), file tools are read-only but not limited to one folder, so keep sensitive files off the profile it runs under."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LearnHarness suits a learner who wants an AI tutor that builds on earlier sessions and is comfortable choosing a model. Keep sensitive files off the profile it runs under, and do not treat local storage as local processing."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[LearnHarness README](https://github.com/amosblomqvist/learnharness#readme) — features, installers, price, read 1 January 2027",
          "[Getting started](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) — models, file access, keys, dictation",
          "[Custom providers](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) — local endpoints",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE) — AGPL-3.0",
          "[Releases](https://github.com/amosblomqvist/learnharness/releases) — version 0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[DeepTutor](/power-local-llm/deeptutor-review) — another AI tutoring workspace.",
          "[Open Notebook](/power-local-llm/open-notebook-review) — research notebook for your sources.",
          "[Local AI software directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "LearnHarness Review: Free AI Tutor With a Knowledge Graph",
      "description": "LearnHarness is a free desktop AI tutor that finds what you already know, teaches from there and keeps a knowledge graph. Setup, models and privacy.",
      "url": "https://www.promptquorum.com/power-local-llm/learnharness-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "LearnHarness"
        },
        {
          "@type": "Thing",
          "name": "AI tutor"
        },
        {
          "@type": "Thing",
          "name": "Knowledge graph"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/learnharness-review"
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
          "name": "LearnHarness Review",
          "item": "https://www.promptquorum.com/power-local-llm/learnharness-review"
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
    "theme": "Overview & Reference",
    "title": "LearnHarness Review: KI-Tutor mit Wissensgraph, gratis",
    "seoTitle": "LearnHarness Review: KI-Tutor mit Wissensgraph, gratis",
    "intro": "[LearnHarness](https://learnharness.ai) ist eine kostenlose Desktop-App unter AGPL-3.0, in der KI-Agenten prüfen, was Sie schon verstehen, von dort aus unterrichten und einen Wissensgraphen führen. Die neueste Version ist 0.9.3 vom 21. Dezember 2026; das Repository hatte Commits am 31. Dezember 2026.",
    "metaDescription": "LearnHarness ist ein kostenloser KI-Tutor für den Desktop, der beim Vorwissen ansetzt und einen Wissensgraphen führt. Einrichtung, Modelle, Datenschutz.",
    "twitterDescription": "LearnHarness Review: kostenloser Desktop-KI-Tutor, der beim Vorwissen ansetzt und über Sitzungen hinweg einen Wissensgraphen führt.",
    "audience": "Lernende, die einen KI-Tutor auf dem eigenen Rechner wollen und wissen müssen, was er liest und wohin Daten gehen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "learnharness review",
    "targetKeywords": [
      "learnharness review",
      "learnharness ki tutor",
      "learnharness download",
      "learnharness ollama",
      "learnharness datenschutz",
      "ki tutor desktop app",
      "wissensgraph lernen app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**[LearnHarness](https://github.com/amosblomqvist/learnharness) ist ein kostenloser KI-Tutor, der zuerst ermittelt, wo Ihr Verständnis endet, dort weiterunterrichtet und das Gelernte in einem Wissensgraphen für spätere Sitzungen festhält.** Die Daten liegen auf Ihrem Rechner, und die eingerichteten Modelle können erhalten, was Sie tippen und was die Agenten lesen.",
    "quickAnswerTop": {
      "de": {
        "question": "Heißt lokale Speicherung, dass LearnHarness keine Daten sendet?",
        "answer": "Nein. Die [Anleitung](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) sagt, lokale Speicherung bedeute nicht rein lokale Verarbeitung: eingerichtete Modelle, Abo-Dienste, Webrecherche und Diktat können Inhalte erhalten.",
        "bullets": [
          "Die App ist kostenlos und steht unter AGPL-3.0.",
          "Sie müssen ein Modell verbinden; voreingestellt ist keines.",
          "Installer gibt es für macOS, Windows und Linux."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von LearnHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist LearnHarness?",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "Download und Bezug",
        "anchor": "get-it"
      },
      {
        "label": "LearnHarness einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativen und Konkurrenten",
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
            "text": "LearnHarness ist eine Lern-App, in der KI-Agenten Ihren Wissensstand erfragen, Lektionen planen und Begriffe in einem Graphen festhalten."
          },
          {
            "type": "plain-terms",
            "text": "Sie nennen ein Thema, der Tutor fragt Ihren Stand ab, unterrichtet Schritt für Schritt und merkt sich die Begriffe für später."
          }
        ],
        "items": [
          "Version 0.9.3 vom 21. Dezember 2026 und aktuelle Commits: kein Hinweis auf ein ruhendes Projekt.",
          "Kostenlos unter AGPL-3.0; einen Modellanbieter bezahlen Sie selbst.",
          "Ein lokaler OpenAI-kompatibler Server lässt sich als eigener Endpunkt verbinden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat LearnHarness nicht selbst getestet. Diese Rezension stützt sich auf Website, Repository und Dokumentation."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von LearnHarness",
        "content": "**Prüfen Sie, was die App lesen kann und wohin sie es sendet.**",
        "items": [
          "**Dateizugriff:** Laut [Anleitung](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) sind die Dateiwerkzeuge nur lesend, aber weitreichend; eine Sperre schützt bekannte Zugangsdaten-Orte, nicht alle sensiblen Inhalte.",
          "**API-Schlüssel:** Sie liegen als Klartextdateien mit eingeschränkten Rechten vor, nicht in einem verschlüsselten Tresor.",
          "**Plugins:** Community-Plugins sind vertrauter lokaler Code ohne Sandbox.",
          "**Windows:** Laut [README](https://github.com/amosblomqvist/learnharness#readme) ist der Installer unsigniert; SmartScreen kann warnen."
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "Was ist LearnHarness?",
        "content": [
          "**Lektionen wechseln zwischen Messen, Lehren und Üben.** Der Tutor fragt, Sie schreiben Ihre Überlegung auf, und der nächste Schritt folgt aus Ihren Antworten.",
          "Begriffe und Zusammenhänge landen in einem Wissensgraphen, den spätere Sitzungen nutzen. Textdateien und PDFs lassen sich importieren."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Bezug",
        "content": [
          "**Laden Sie den Installer für Ihr System von GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "Bezugsweg"
        ],
        "rows": [
          {
            "Option": "Website",
            "Bezugsweg": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "Option": "macOS",
            "Bezugsweg": "Signiertes und notarisiertes DMG für Apple Silicon, [Releases](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Windows",
            "Bezugsweg": "x64-Installer, unsigniert, [Releases](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Linux",
            "Bezugsweg": "x64-AppImage oder .deb, [Releases](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Quellcode",
            "Bezugsweg": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "Option": "Datenschutz",
            "Bezugsweg": "Auf der Website nicht gefunden"
          }
        ],
        "note": "Intel-Macs sind nicht aufgeführt. Laut Anbieter ist die App kostenlos; eine künftige Gebühr beträfe gehostete Komfortdienste."
      },
      "setup": {
        "id": "setup",
        "title": "LearnHarness einrichten",
        "content": [
          "**Die Reihenfolge folgt der Einstiegsanleitung.**"
        ],
        "numberedItems": [
          "Installer von learnharness.ai oder GitHub Releases laden und installieren.",
          "„Set up your providers“ oder Settings, Providers öffnen.",
          "Ein Modell hinzufügen: API-Schlüssel, unterstützte Abo-Anmeldung, Claude Code oder eigener OpenAI-kompatibler Endpunkt.",
          "Die Modelle Strong, Cheap und Vision wählen und speichern; nichts ist voreingestellt.",
          "„Teach“ wählen und beschreiben, was Sie verstehen möchten."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Installer:** macOS mit Apple Silicon, Windows x64, Linux x64 (AppImage oder .deb).",
          "**Modelle:** Die App lädt keine Sprachmodelle; der Bedarf hängt vom angebundenen Server oder Dienst ab.",
          "**Diktat auf dem Gerät:** Das Parakeet-Sprachmodell ist rund 670 MB groß."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "**Ein eigener Endpunkt** mit mehreren Modellen, auch ein lokaler Server wie `http://localhost:11434/v1` ([Doku](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)).",
          "**Die vollständige Basis-URL eingeben**; `/v1` wird nicht ergänzt.",
          "**Kontextgröße:** Meldet der Server keine, rechnet die App mit 8.192 Token.",
          "**Bilder:** Für Lektionen mit Bildern oder PDF-Seiten ein Modell wählen, das Bilder versteht."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Jeder Punkt unten ist die Beschreibung des Projekts.**"
        ],
        "items": [
          "**Lehr- und Übungsmodus.** Lektionen passen sich den Antworten an; im Üben wird die Lösung erst danach gezeigt.",
          "**Modellwahl.** API-Schlüssel, Anmeldung mit ChatGPT, GitHub Copilot oder Grok, eine separate Claude-Code-CLI oder ein eigener OpenAI-kompatibler Endpunkt.",
          "**Lokaler Server.** Ein [eigener Endpunkt](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) kann auf einen Server auf Ihrem Rechner zeigen; LearnHarness lädt keine Modelle herunter.",
          "**Diktat.** Parakeet läuft auf dem Gerät (rund 670 MB, 25 europäische Sprachen); Cloud-Dienste sind optional.",
          "**PDF-Import.** Lokal ohne OCR umgewandelt, bis 25 MiB je Datei; die Auswertung nutzt danach ein Modell."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ein Thema lernen.** „Teach“ wählen; der Tutor ermittelt den Stand, plant und prüft unterwegs.",
          "**Üben.** „Practice“ stellt Aufgaben aus dem Wissensgraphen.",
          "**Folien durcharbeiten.** Ein PDF an die Sitzung anhängen und Fragen stellen.",
          "**Graph aufbauen.** Mit „Extract files“ Markdown-, Text- oder PDF-Notizen einlesen (je bis 25 MiB)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Projekt werden die Daten lokal gespeichert.** Mit lokalem Modell bleiben Unterrichtsanfragen nur dann auf dem Rechner, wenn keine anderen Dienste wie Websuche oder Cloud-Diktat aktiv sind.",
          "Text, den ein Agent aus Ihren Dateien liest, kann an den eingerichteten Anbieter gehen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Richten Sie die App nicht auf einen Rechner oder ein Profil mit sensiblen Dokumenten, ohne die Hinweise zum Dateizugriff zu lesen. Keine Rechtsberatung."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Kein Modell gewählt.** Es gibt keine Werksvorgaben; zuerst Strong, Cheap und Vision speichern.",
          "**`/v1` in der Endpunkt-URL vergessen.** Die App ergänzt es nicht.",
          "**Gescannte PDFs einlesen.** Die Umwandlung macht kein OCR; reine Bildseiten werden übersprungen.",
          "**Flackerndes Fenster unter Linux.** Die Anleitung schlägt `--disable-gpu` vor."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen und Konkurrenten",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[DeepTutor](/de/power-local-llm/deeptutor-review)",
            "Plattformen": "Mac, Windows, Linux, self-hosted",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "KI-Tutor-Arbeitsplatz mit lokalen oder Cloud-Modellen"
          },
          {
            "App": "[Open Notebook](/de/power-local-llm/open-notebook-review)",
            "Plattformen": "Mac, Windows, Linux (Docker)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Quellenbasiertes Notizbuch für Recherche, per Docker"
          }
        ],
        "note": "Aktuellen Preis, Lizenz und Plattformen auf der jeweiligen Projektseite prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich LearnHarness mit Ollama nutzen?",
            "a": "Die Doku erlaubt einen eigenen OpenAI-kompatiblen Endpunkt, der ein lokaler Server sein kann. Meldet der Server keine Kontextgröße, nimmt die App 8.192 Token an."
          },
          {
            "q": "Ist LearnHarness kostenlos?",
            "a": "Laut README ist die App kostenlos und quelloffen. Verbundene Modellanbieter können gesondert abrechnen."
          },
          {
            "q": "Ist LearnHarness gut?",
            "a": "Es passt, wenn Sie einen Tutor wollen, der beim Vorwissen ansetzt und auf früheren Sitzungen aufbaut, und selbst ein Modell anbinden möchten. Die Qualität der Lektionen hängt vom gewählten Modell ab."
          },
          {
            "q": "Ist LearnHarness sicher?",
            "a": "Der Code ist unter AGPL-3.0 offen, die Daten liegen auf Ihrem Rechner. Laut [Anleitung](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) lesen die Dateiwerkzeuge nur, sind aber nicht auf einen Ordner beschränkt; halten Sie sensible Dateien aus dem genutzten Profil fern."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "LearnHarness passt zu Lernenden, die einen Tutor mit Gedächtnis über Sitzungen wollen und selbst ein Modell wählen. Halten Sie sensible Dateien aus dem genutzten Profil fern und setzen Sie lokale Speicherung nicht mit lokaler Verarbeitung gleich."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[LearnHarness-README](https://github.com/amosblomqvist/learnharness#readme) — Funktionen, Installer, Preis, gelesen am 1. Januar 2027",
          "[Einstiegsanleitung](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) — Modelle, Dateizugriff, Schlüssel, Diktat",
          "[Eigene Anbieter](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) — lokale Endpunkte",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE) — AGPL-3.0",
          "[Releases](https://github.com/amosblomqvist/learnharness/releases) — Version 0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[DeepTutor](/de/power-local-llm/deeptutor-review) — ein weiterer KI-Tutor-Arbeitsplatz.",
          "[Open Notebook](/de/power-local-llm/open-notebook-review) — Recherche-Notizbuch für eigene Quellen.",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    "theme": "Overview & Reference",
    "title": "LearnHarness Review : tuteur IA gratuit, graphe de savoirs",
    "seoTitle": "LearnHarness Review : tuteur IA gratuit, graphe de savoirs",
    "intro": "[LearnHarness](https://learnharness.ai) est une application de bureau gratuite sous AGPL-3.0 dans laquelle des agents IA vérifient ce que vous comprenez déjà, enseignent à partir de là et tiennent un graphe de connaissances. La dernière version est la 0.9.3 du 21 décembre 2026, et le dépôt a reçu des commits le 31 décembre 2026.",
    "metaDescription": "LearnHarness est un tuteur IA de bureau gratuit qui part de vos acquis et construit un graphe de connaissances. Installation, modèles et données.",
    "twitterDescription": "LearnHarness Review : un tuteur IA gratuit qui part de ce que vous comprenez déjà et garde un graphe de connaissances d’une séance à l’autre.",
    "audience": "Les apprenants qui veulent un tuteur d’IA sur leur ordinateur et doivent savoir ce qu’il lit et où vont les données.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "learnharness avis",
    "targetKeywords": [
      "learnharness avis",
      "learnharness tuteur ia",
      "télécharger learnharness",
      "learnharness ollama",
      "learnharness confidentialité",
      "tuteur ia application bureau",
      "graphe de connaissances apprendre"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**[LearnHarness](https://github.com/amosblomqvist/learnharness) est un tuteur IA gratuit qui repère d’abord où s’arrête votre compréhension, enseigne à partir de là et conserve ce que vous apprenez dans un graphe de connaissances pour les séances suivantes.** Les données restent sur votre machine, et les modèles configurés peuvent recevoir ce que vous tapez et ce que les agents lisent.",
    "quickAnswerTop": {
      "fr": {
        "question": "Stockage local signifie-t-il aucun envoi de données ?",
        "answer": "Non. Le [guide](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) précise que le stockage local ne veut pas dire traitement uniquement local : modèles configurés, abonnements, recherche web et dictée peuvent recevoir du contenu.",
        "bullets": [
          "L’application est gratuite sous AGPL-3.0.",
          "Il faut connecter un modèle ; aucun n’est choisi par défaut.",
          "Des installateurs existent pour macOS, Windows et Linux."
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
        "label": "Avant d’installer LearnHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que LearnHarness ?",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "Se procurer l’application",
        "anchor": "get-it"
      },
      {
        "label": "Installer LearnHarness",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "LearnHarness est une application d’apprentissage où des agents d’IA sondent vos connaissances, planifient des leçons et notent les notions dans un graphe."
          },
          {
            "type": "plain-terms",
            "text": "Vous indiquez un sujet, le tuteur évalue votre niveau, enseigne pas à pas et garde les notions pour les séances suivantes."
          }
        ],
        "items": [
          "La version 0.9.3 du 21 décembre 2026 et des commits récents : aucun avertissement d’abandon.",
          "Gratuit sous AGPL-3.0 ; un fournisseur de modèles se paie à part.",
          "Un serveur local compatible OpenAI peut servir de point d’accès personnalisé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé LearnHarness en pratique. Cet article s’appuie sur le site, le dépôt et sa documentation."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer LearnHarness",
        "content": "**Vérifiez ce que l’application peut lire et où elle l’envoie.**",
        "items": [
          "**Accès aux fichiers :** selon le [guide](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md), les outils sont en lecture seule mais étendus ; un garde-fou bloque les emplacements connus d’identifiants, pas tout contenu sensible.",
          "**Clés d’API :** elles sont stockées en texte clair avec des droits restreints, pas dans un coffre chiffré.",
          "**Extensions :** les extensions communautaires sont du code local de confiance, sans bac à sable.",
          "**Windows :** selon le [README](https://github.com/amosblomqvist/learnharness#readme), l’installateur n’est pas signé ; SmartScreen peut alerter."
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "Qu’est-ce que LearnHarness ?",
        "content": [
          "**Les leçons alternent mesure, enseignement et pratique.** Le tuteur interroge, vous écrivez votre raisonnement et l’étape suivante en découle.",
          "Les notions et leurs liens sont enregistrés dans un graphe réutilisé ensuite. Textes et PDF peuvent y être importés."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se procurer l’application",
        "content": [
          "**Téléchargez l’installateur de votre système depuis GitHub Releases.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "DMG signé et notarié pour Apple Silicon, [versions](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "installateur x64 non signé, [versions](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage ou .deb x64, [versions](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "Aucune page trouvée sur le site"
          }
        ],
        "note": "Les Mac Intel ne sont pas cités. Selon l’auteur, l’application est gratuite et une éventuelle facturation porterait sur des services hébergés."
      },
      "setup": {
        "id": "setup",
        "title": "Installer LearnHarness",
        "content": [
          "**L’ordre suit le guide de démarrage.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur sur learnharness.ai ou GitHub Releases et installez-le.",
          "Ouvrez « Set up your providers » ou Settings, Providers.",
          "Ajoutez un modèle : clé d’API, connexion par abonnement prise en charge, Claude Code ou point d’accès compatible OpenAI.",
          "Choisissez les modèles Strong, Cheap et Vision et enregistrez ; rien n’est présélectionné.",
          "Choisissez « Teach » et décrivez ce que vous voulez comprendre."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Installateurs :** macOS Apple Silicon, Windows x64, Linux x64 (AppImage ou .deb).",
          "**Modèles :** l’application ne télécharge pas de modèles de langage ; les besoins dépendent du serveur ou service branché.",
          "**Dictée sur l’appareil :** le modèle vocal Parakeet pèse environ 670 Mo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "items": [
          "**Un point d’accès personnalisé** avec plusieurs modèles, y compris un serveur local tel que `http://localhost:11434/v1` ([doc](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)).",
          "**Saisissez l’URL de base complète** ; `/v1` n’est pas ajouté.",
          "**Contexte :** si le serveur n’en indique pas, l’application suppose 8 192 jetons.",
          "**Images :** pour des leçons avec images ou pages PDF, choisissez un modèle qui les comprend."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Chaque point ci-dessous est la description du projet.**"
        ],
        "items": [
          "**Modes leçon et entraînement.** Les leçons s’adaptent à vos réponses ; l’entraînement révèle la solution ensuite.",
          "**Choix du modèle.** Clés d’API, connexion ChatGPT, GitHub Copilot ou Grok, une CLI Claude Code séparée ou un point d’accès compatible OpenAI.",
          "**Serveur local.** Un [point d’accès personnalisé](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) peut viser un serveur sur votre ordinateur ; LearnHarness ne télécharge pas de modèles.",
          "**Dictée.** Parakeet tourne sur l’appareil (environ 670 Mo, 25 langues européennes) ; les services cloud sont facultatifs.",
          "**Import PDF.** Conversion locale sans OCR, 25 Mio par fichier ; l’extraction passe ensuite par un modèle."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Apprendre un sujet.** Choisissez « Teach » : le tuteur situe votre niveau, planifie et vérifie au fil de l’eau.",
          "**S’exercer.** « Practice » propose des problèmes tirés de votre graphe.",
          "**Réviser des diapos.** Joignez un PDF à la séance et posez vos questions.",
          "**Alimenter le graphe.** « Extract files » lit des notes Markdown, texte ou PDF (25 Mio chacune au plus)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, les données sont stockées localement.** Avec un modèle local, les requêtes restent sur la machine seulement si d’autres services, comme la recherche web ou la dictée cloud, ne sont pas utilisés.",
          "Le texte lu dans vos fichiers peut être envoyé au fournisseur configuré."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ne lancez pas l’application sur une machine ou un profil contenant des documents sensibles sans lire les notes sur l’accès aux fichiers. Ceci n’est pas un conseil juridique."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Aucun modèle choisi.** Il n’y a pas de réglage d’usine : enregistrez d’abord Strong, Cheap et Vision.",
          "**Oublier `/v1` dans l’URL.** L’application ne l’ajoute pas.",
          "**Importer des PDF scannés.** La conversion ne fait pas d’OCR ; les pages purement image sont ignorées.",
          "**Fenêtre qui scintille sous Linux.** Le guide suggère `--disable-gpu`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[DeepTutor](/fr/power-local-llm/deeptutor-review)",
            "Plateformes": "Mac, Windows, Linux, self-hosted",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Espace de tutorat à modèles locaux ou cloud"
          },
          {
            "Application": "[Open Notebook](/fr/power-local-llm/open-notebook-review)",
            "Plateformes": "Mac, Windows, Linux (Docker)",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Carnet de recherche sur vos sources, via Docker"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser LearnHarness avec Ollama ?",
            "a": "La documentation permet un point d’accès compatible OpenAI, qui peut être un serveur local. Sans taille de contexte annoncée, l’application retient 8 192 jetons."
          },
          {
            "q": "LearnHarness est-il gratuit ?",
            "a": "Le README le dit gratuit et open source. Les fournisseurs de modèles connectés peuvent facturer à part."
          },
          {
            "q": "LearnHarness est-il bon ?",
            "a": "Il convient si vous voulez un tuteur qui part de vos acquis et s’appuie sur les séances précédentes, et que vous acceptez de brancher un modèle. La qualité des leçons dépend du modèle choisi."
          },
          {
            "q": "LearnHarness est-il sûr ?",
            "a": "Le code est ouvert sous AGPL-3.0 et les données restent sur votre machine. Selon le [guide](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md), les outils de fichiers sont en lecture seule mais non limités à un dossier : gardez les fichiers sensibles hors du profil utilisé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "LearnHarness convient à qui veut un tuteur qui se souvient des séances précédentes et choisit son modèle. Gardez les fichiers sensibles hors du profil utilisé et ne confondez pas stockage local et traitement local."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README de LearnHarness](https://github.com/amosblomqvist/learnharness#readme) — fonctions, installateurs, prix, consulté le 1er janvier 2027",
          "[Guide de démarrage](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) — modèles, fichiers, clés, dictée",
          "[Fournisseurs personnalisés](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) — points d’accès locaux",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE) — AGPL-3.0",
          "[Versions](https://github.com/amosblomqvist/learnharness/releases) — version 0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[DeepTutor](/fr/power-local-llm/deeptutor-review) — un autre espace de tutorat.",
          "[Open Notebook](/fr/power-local-llm/open-notebook-review) — carnet de recherche sur vos sources.",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    "theme": "Overview & Reference",
    "title": "LearnHarness Review: tutor de IA gratis con grafo de conocimiento",
    "seoTitle": "LearnHarness Review: tutor de IA gratis con grafo de conocimiento",
    "intro": "[LearnHarness](https://learnharness.ai) es una app de escritorio gratuita bajo AGPL-3.0 en la que agentes de IA comprueban lo que ya entiendes, enseñan a partir de ahí y mantienen un grafo de conocimiento. La última versión es la 0.9.3 del 21 de diciembre de 2026, y el repositorio tuvo commits el 31 de diciembre de 2026.",
    "metaDescription": "LearnHarness es un tutor de IA de escritorio gratuito que parte de lo que ya sabes y crea un grafo de conocimiento. Instalación, modelos y datos.",
    "twitterDescription": "LearnHarness Review: un tutor de IA gratuito que parte de lo que ya entiendes y mantiene un grafo de conocimiento entre sesiones.",
    "audience": "Quien quiere un tutor de IA en su ordenador y necesita saber qué lee y a dónde van los datos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "learnharness análisis",
    "targetKeywords": [
      "learnharness análisis",
      "learnharness tutor ia",
      "descargar learnharness",
      "learnharness ollama",
      "learnharness privacidad",
      "tutor ia app escritorio",
      "grafo de conocimiento aprender"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**[LearnHarness](https://github.com/amosblomqvist/learnharness) es un tutor de IA gratuito que primero averigua dónde termina tu comprensión, enseña a partir de ahí y guarda lo aprendido en un grafo de conocimiento para sesiones futuras.** Los datos se guardan en tu equipo, y los modelos que configures pueden recibir lo que escribes y lo que leen sus agentes.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Almacenamiento local significa que no se envían datos?",
        "answer": "No. La [guía](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) indica que guardar en local no significa procesar solo en local: los modelos configurados, las suscripciones, la búsqueda web y el dictado pueden recibir contenido.",
        "bullets": [
          "La app es gratuita con licencia AGPL-3.0.",
          "Hay que conectar un modelo; no hay ninguno preseleccionado.",
          "Hay instaladores para macOS, Windows y Linux."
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
        "label": "Antes de instalar LearnHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es LearnHarness?",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar LearnHarness",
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
        "label": "Funciones",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "LearnHarness es una app de aprendizaje en la que agentes de IA sondean lo que sabes, planifican lecciones y registran conceptos en un grafo."
          },
          {
            "type": "plain-terms",
            "text": "Indicas un tema, el tutor averigua tu nivel, enseña paso a paso y recuerda los conceptos para sesiones posteriores."
          }
        ],
        "items": [
          "La versión 0.9.3 del 21 de diciembre de 2026 y commits recientes: sin aviso de abandono.",
          "Gratis con AGPL-3.0; si usas un proveedor de modelos, lo pagas tú.",
          "Un servidor local compatible con OpenAI puede conectarse como endpoint propio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado LearnHarness en la práctica. Este análisis se basa en el sitio, el repositorio y su documentación."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar LearnHarness",
        "content": "**Comprueba qué puede leer la app y a dónde lo envía.**",
        "items": [
          "**Acceso a archivos:** según la [guía](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md), las herramientas son de solo lectura pero amplias; un filtro bloquea ubicaciones conocidas de credenciales, no todo contenido sensible.",
          "**Claves de API:** se guardan en archivos de texto plano con permisos restringidos, no en un almacén cifrado.",
          "**Plugins:** los plugins de la comunidad son código local de confianza y sin aislamiento.",
          "**Windows:** según el [README](https://github.com/amosblomqvist/learnharness#readme), el instalador no está firmado; SmartScreen puede avisar."
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "¿Qué es LearnHarness?",
        "content": [
          "**Las lecciones alternan medir, enseñar y practicar.** El tutor pregunta, escribes tu razonamiento y el siguiente paso depende de tus respuestas.",
          "Los conceptos y sus relaciones se guardan en un grafo que se reutiliza. Puedes importar textos y PDF."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el instalador de tu sistema desde GitHub Releases.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "DMG firmado y notarizado para Apple Silicon, [versiones](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "instalador x64 sin firmar, [versiones](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage o .deb x64, [versiones](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "No se encontró en la web"
          }
        ],
        "note": "No figuran los Mac con Intel. Según el autor, la app es gratuita y un posible cobro futuro sería por servicios alojados."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar LearnHarness",
        "content": [
          "**El orden sigue la guía de inicio.**"
        ],
        "numberedItems": [
          "Descarga el instalador desde learnharness.ai o GitHub Releases e instálalo.",
          "Abre «Set up your providers» o Settings, Providers.",
          "Añade un modelo: clave de API, inicio de sesión de una suscripción compatible, Claude Code o un endpoint compatible con OpenAI.",
          "Elige los modelos Strong, Cheap y Vision y guarda; no hay ninguno preseleccionado.",
          "Elige «Teach» y describe lo que quieres entender."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Instaladores:** macOS con Apple Silicon, Windows x64, Linux x64 (AppImage o .deb).",
          "**Modelos:** la app no descarga modelos de lenguaje; los requisitos dependen del servidor o servicio que conectes.",
          "**Dictado en el equipo:** el modelo de voz Parakeet ocupa unos 670 MB."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "items": [
          "**Un endpoint personalizado** con varios modelos, que puede ser un servidor local como `http://localhost:11434/v1` ([docs](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)).",
          "**Escribe la URL base completa**; no se añade `/v1`.",
          "**Contexto:** si el servidor no lo indica, la app supone 8.192 tokens.",
          "**Imágenes:** para lecciones con imágenes o páginas PDF, elige un modelo que las entienda."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Cada punto siguiente es la descripción del propio proyecto.**"
        ],
        "items": [
          "**Modos de lección y práctica.** Las lecciones se adaptan a tus respuestas; la práctica muestra la solución después.",
          "**Elección de modelo.** Claves de API, inicio con ChatGPT, GitHub Copilot o Grok, una CLI de Claude Code aparte o un endpoint compatible con OpenAI.",
          "**Servidor local.** Un [endpoint propio](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) puede apuntar a un servidor de tu equipo; LearnHarness no descarga modelos.",
          "**Dictado.** Parakeet funciona en el dispositivo (unos 670 MB, 25 idiomas europeos); los servicios en la nube son opcionales.",
          "**Importar PDF.** Conversión local sin OCR, hasta 25 MiB por archivo; la extracción usa luego un modelo."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Aprender un tema.** Elige «Teach»: el tutor mide tu nivel, planifica y comprueba sobre la marcha.",
          "**Practicar.** «Practice» plantea problemas a partir de tu grafo.",
          "**Estudiar diapositivas.** Adjunta un PDF a la sesión y pregunta.",
          "**Alimentar el grafo.** «Extract files» lee notas en Markdown, texto o PDF (hasta 25 MiB cada una)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, los datos se guardan en local.** Con un modelo local, las peticiones solo se quedan en el equipo si no usas otros servicios como la búsqueda web o el dictado en la nube.",
          "El texto que un agente lea de tus archivos puede enviarse al proveedor configurado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No apuntes la app a un equipo o perfil con documentos sensibles sin leer las notas sobre acceso a archivos. No es asesoramiento legal."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**No elegir modelo.** No hay valores de fábrica: guarda primero Strong, Cheap y Vision.",
          "**Olvidar `/v1` en la URL.** La app no lo añade.",
          "**Importar PDF escaneados.** La conversión no hace OCR; las páginas que solo son imagen se omiten.",
          "**Ventana que parpadea en Linux.** La guía sugiere `--disable-gpu`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[DeepTutor](/es/power-local-llm/deeptutor-review)",
            "Plataformas": "Mac, Windows, Linux, self-hosted",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Espacio de tutoría con modelos locales o en la nube"
          },
          {
            "Aplicación": "[Open Notebook](/es/power-local-llm/open-notebook-review)",
            "Plataformas": "Mac, Windows, Linux (Docker)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Cuaderno de investigación sobre tus fuentes, con Docker"
          }
        ],
        "note": "Comprueba precio, licencia y plataformas en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar LearnHarness con Ollama?",
            "a": "La documentación permite un endpoint compatible con OpenAI, que puede ser un servidor local. Si no informa el tamaño de contexto, la app usa 8.192 tokens."
          },
          {
            "q": "¿LearnHarness es gratis?",
            "a": "El README dice que es gratis y de código abierto. Los proveedores de modelos que conectes pueden cobrar aparte."
          },
          {
            "q": "¿Es bueno LearnHarness?",
            "a": "Encaja si quieres un tutor que parta de lo que ya sabes y aproveche sesiones anteriores, y te sientes cómodo conectando un modelo. La calidad de las lecciones depende del modelo elegido."
          },
          {
            "q": "¿Es seguro LearnHarness?",
            "a": "El código es abierto bajo AGPL-3.0 y los datos se guardan en tu equipo. Según la [guía](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md), las herramientas de archivos son de solo lectura pero no se limitan a una carpeta, así que mantén los archivos sensibles fuera del perfil que uses."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "LearnHarness encaja para quien quiere un tutor que recuerde sesiones anteriores y sabe elegir un modelo. Mantén los archivos sensibles fuera del perfil y no confundas almacenamiento local con procesamiento local."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de LearnHarness](https://github.com/amosblomqvist/learnharness#readme) — funciones, instaladores, precio, consultado el 1 de enero de 2027",
          "[Guía de inicio](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) — modelos, archivos, claves, dictado",
          "[Proveedores propios](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) — endpoints locales",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE) — AGPL-3.0",
          "[Versiones](https://github.com/amosblomqvist/learnharness/releases) — versión 0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[DeepTutor](/es/power-local-llm/deeptutor-review) — otro espacio de tutoría con IA.",
          "[Open Notebook](/es/power-local-llm/open-notebook-review) — cuaderno de investigación para tus fuentes.",
          "[Directorio de software de IA local](/es/directory)"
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
    "theme": "Overview & Reference",
    "title": "LearnHarness Review: tutor de IA grátis com grafo de conhecimento",
    "seoTitle": "LearnHarness Review: tutor de IA grátis com grafo de conhecimento",
    "intro": "O [LearnHarness](https://learnharness.ai) é um app de desktop gratuito sob AGPL-3.0 em que agentes de IA verificam o que você já entende, ensinam a partir daí e mantêm um grafo de conhecimento. A versão mais recente é a 0.9.3, de 21 de dezembro de 2026, e o repositório teve commits em 31 de dezembro de 2026.",
    "metaDescription": "O LearnHarness é um tutor de IA gratuito para desktop que parte do que você já sabe e monta um grafo de conhecimento. Instalação, modelos e dados.",
    "twitterDescription": "LearnHarness Review: um tutor de IA gratuito que parte do que você já entende e mantém um grafo de conhecimento entre sessões.",
    "audience": "Quem quer um tutor de IA no próprio computador e precisa saber o que ele lê e para onde vão os dados.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "learnharness análise",
    "targetKeywords": [
      "learnharness análise",
      "learnharness tutor ia",
      "baixar learnharness",
      "learnharness ollama",
      "learnharness privacidade",
      "tutor de ia app desktop",
      "grafo de conhecimento estudar"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O [LearnHarness](https://github.com/amosblomqvist/learnharness) é um tutor de IA gratuito que primeiro descobre onde termina a sua compreensão, ensina a partir daí e guarda o que você aprende em um grafo de conhecimento para as próximas sessões.** Os dados ficam na sua máquina, e os modelos configurados podem receber o que você digita e o que os agentes leem.",
    "quickAnswerTop": {
      "pt": {
        "question": "Armazenamento local significa que nenhum dado é enviado?",
        "answer": "Não. O [guia](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) afirma que guardar localmente não é processar só localmente: modelos configurados, assinaturas, busca na web e ditado podem receber conteúdo.",
        "bullets": [
          "O app é gratuito sob AGPL-3.0.",
          "É preciso conectar um modelo; nenhum vem selecionado.",
          "Há instaladores para macOS, Windows e Linux."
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
        "label": "Antes de instalar o LearnHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o LearnHarness?",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o LearnHarness",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O LearnHarness é um app de estudo em que agentes de IA sondam o que você sabe, planejam lições e registram conceitos em um grafo."
          },
          {
            "type": "plain-terms",
            "text": "Você informa um tema, o tutor descobre seu nível, ensina passo a passo e lembra os conceitos para sessões futuras."
          }
        ],
        "items": [
          "A versão 0.9.3 de 21 de dezembro de 2026 e commits recentes: sem aviso de abandono.",
          "Grátis sob AGPL-3.0; um provedor de modelos é pago por você.",
          "Um servidor local compatível com a OpenAI pode ser ligado como endpoint próprio."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o LearnHarness na prática. Esta análise se baseia no site, no repositório e na documentação."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o LearnHarness",
        "content": "**Veja o que o app pode ler e para onde envia.**",
        "items": [
          "**Acesso a arquivos:** segundo o [guia](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md), as ferramentas só leem, mas com amplo alcance; um bloqueio protege locais conhecidos de credenciais, não todo conteúdo sensível.",
          "**Chaves de API:** ficam em arquivos de texto puro com permissões restritas, não em cofre criptografado.",
          "**Plugins:** plugins da comunidade são código local confiável e sem sandbox.",
          "**Windows:** segundo o [README](https://github.com/amosblomqvist/learnharness#readme), o instalador não é assinado; o SmartScreen pode alertar."
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "O que é o LearnHarness?",
        "content": [
          "**As lições alternam medir, ensinar e praticar.** O tutor pergunta, você escreve seu raciocínio e o próximo passo vem das respostas.",
          "Conceitos e ligações ficam em um grafo reutilizado depois. Dá para importar textos e PDFs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o instalador do seu sistema no GitHub Releases.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "Opção": "macOS",
            "Como obter": "DMG assinado e notarizado para Apple Silicon, [versões](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Opção": "Windows",
            "Como obter": "instalador x64 sem assinatura, [versões](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage ou .deb x64, [versões](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "Não encontrada no site"
          }
        ],
        "note": "Macs com Intel não são listados. Segundo o autor, o app é gratuito e uma eventual cobrança seria por serviços hospedados."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o LearnHarness",
        "content": [
          "**A ordem segue o guia de introdução.**"
        ],
        "numberedItems": [
          "Baixe o instalador em learnharness.ai ou no GitHub Releases e instale.",
          "Abra \"Set up your providers\" ou Settings, Providers.",
          "Adicione um modelo: chave de API, login de assinatura compatível, Claude Code ou endpoint compatível com OpenAI.",
          "Escolha os modelos Strong, Cheap e Vision e salve; nada vem pré-selecionado.",
          "Escolha \"Teach\" e descreva o que quer entender."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Instaladores:** macOS com Apple Silicon, Windows x64, Linux x64 (AppImage ou .deb).",
          "**Modelos:** o app não baixa modelos de linguagem; os requisitos dependem do servidor ou serviço conectado.",
          "**Ditado no aparelho:** o modelo de voz Parakeet tem cerca de 670 MB."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Um endpoint personalizado** com vários modelos, que pode ser um servidor local como `http://localhost:11434/v1` ([docs](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)).",
          "**Informe a URL base completa**; `/v1` não é acrescentado.",
          "**Contexto:** se o servidor não informar, o app assume 8.192 tokens.",
          "**Imagens:** para lições com imagens ou páginas de PDF, escolha um modelo que as entenda."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Cada ponto abaixo é a descrição do próprio projeto.**"
        ],
        "items": [
          "**Modos de aula e prática.** As lições se adaptam às respostas; a prática mostra a solução depois.",
          "**Escolha do modelo.** Chaves de API, login com ChatGPT, GitHub Copilot ou Grok, uma CLI do Claude Code à parte ou um endpoint compatível com a OpenAI.",
          "**Servidor local.** Um [endpoint próprio](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) pode apontar para um servidor no seu computador; o LearnHarness não baixa modelos.",
          "**Ditado.** O Parakeet roda no aparelho (cerca de 670 MB, 25 línguas europeias); serviços na nuvem são opcionais.",
          "**Importar PDF.** Conversão local sem OCR, até 25 MiB por arquivo; a extração usa um modelo."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Aprender um tema.** Escolha \"Teach\": o tutor mede seu nível, planeja e confere no caminho.",
          "**Praticar.** \"Practice\" propõe problemas a partir do seu grafo.",
          "**Estudar slides.** Anexe um PDF à sessão e pergunte.",
          "**Alimentar o grafo.** \"Extract files\" lê notas em Markdown, texto ou PDF (até 25 MiB cada)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, os dados são guardados localmente.** Com um modelo local, as requisições só ficam na máquina se outros serviços, como busca na web ou ditado na nuvem, não forem usados.",
          "O texto que um agente ler nos seus arquivos pode ser enviado ao provedor configurado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não aponte o app para uma máquina ou perfil com documentos sensíveis sem ler as notas sobre acesso a arquivos. Não é aconselhamento jurídico."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Não escolher modelo.** Não há padrão de fábrica: salve antes Strong, Cheap e Vision.",
          "**Esquecer o `/v1` na URL.** O app não acrescenta.",
          "**Importar PDFs digitalizados.** A conversão não faz OCR; páginas só com imagem são ignoradas.",
          "**Janela piscando no Linux.** O guia sugere `--disable-gpu`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[DeepTutor](/pt/power-local-llm/deeptutor-review)",
            "Plataformas": "Mac, Windows, Linux, self-hosted",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Ambiente de tutoria com modelos locais ou na nuvem"
          },
          {
            "App": "[Open Notebook](/pt/power-local-llm/open-notebook-review)",
            "Plataformas": "Mac, Windows, Linux (Docker)",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Caderno de pesquisa sobre suas fontes, com Docker"
          }
        ],
        "note": "Confira preço, licença e plataformas na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o LearnHarness com Ollama?",
            "a": "A documentação permite um endpoint compatível com a OpenAI, que pode ser um servidor local. Sem tamanho de contexto informado, o app usa 8.192 tokens."
          },
          {
            "q": "O LearnHarness é grátis?",
            "a": "O README diz que é grátis e de código aberto. Provedores de modelos conectados podem cobrar à parte."
          },
          {
            "q": "O LearnHarness é bom?",
            "a": "Ele combina com quem quer um tutor que parta do que já sabe e aproveite sessões anteriores, e não se importa em conectar um modelo. A qualidade das lições depende do modelo escolhido."
          },
          {
            "q": "O LearnHarness é seguro?",
            "a": "O código é aberto sob AGPL-3.0 e os dados ficam na sua máquina. Segundo o [guia](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md), as ferramentas de arquivo só leem, mas não se limitam a uma pasta, então mantenha arquivos sensíveis fora do perfil usado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O LearnHarness serve a quem quer um tutor que lembra sessões anteriores e sabe escolher um modelo. Deixe arquivos sensíveis fora do perfil e não confunda armazenamento local com processamento local."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do LearnHarness](https://github.com/amosblomqvist/learnharness#readme) — recursos, instaladores, preço, lido em 1º de janeiro de 2027",
          "[Guia inicial](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) — modelos, arquivos, chaves, ditado",
          "[Provedores próprios](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) — endpoints locais",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE) — AGPL-3.0",
          "[Versões](https://github.com/amosblomqvist/learnharness/releases) — versão 0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[DeepTutor](/pt/power-local-llm/deeptutor-review) — outro ambiente de tutoria com IA.",
          "[Open Notebook](/pt/power-local-llm/open-notebook-review) — caderno de pesquisa para suas fontes.",
          "[Diretório de software de IA local](/pt/directory)"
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
    "theme": "Overview & Reference",
    "title": "LearnHarnessレビュー：知識グラフ付き無料AIチューター",
    "seoTitle": "LearnHarnessレビュー：知識グラフ付き無料AIチューター",
    "intro": "[LearnHarness](https://learnharness.ai)はAGPL-3.0の無料デスクトップアプリで、AIエージェントがすでに理解していることを確認し、そこから教えて知識グラフを作ります。最新版は2026年12月21日の0.9.3で、リポジトリには2026年12月31日のコミットがあります。",
    "metaDescription": "LearnHarnessは、理解度を確かめてから教え、知識グラフに蓄える無料のデスクトップAI家庭教師です。導入手順、モデル設定、データの扱いを紹介。",
    "twitterDescription": "LearnHarnessレビュー：今の理解度から教え始め、知識グラフを蓄える無料のデスクトップAI家庭教師。",
    "audience": "自分のPCでAI家庭教師を使いたく、何が読まれデータがどこへ行くかを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "learnharness レビュー",
    "targetKeywords": [
      "learnharness レビュー",
      "learnharness AI家庭教師",
      "learnharness ダウンロード",
      "learnharness ollama",
      "learnharness プライバシー",
      "AI学習 デスクトップアプリ",
      "知識グラフ 学習"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**[LearnHarness](https://github.com/amosblomqvist/learnharness)は、まず理解がどこで止まっているかを確かめ、そこから教え、学んだ内容を知識グラフに残して次の学習に生かす無料のAI家庭教師です。** データは手元に保存され、設定したモデルには入力内容やエージェントが読んだ内容が送られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカル保存ならデータは外に出ませんか。",
        "answer": "いいえ。[ガイド](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)は、ローカル保存はローカルだけでの処理を意味しないと明記しています。設定したモデル、定額プランの接続、ウェブ調査、音声入力に内容が送られることがあります。",
        "bullets": [
          "アプリはAGPL-3.0で無料です。",
          "モデルの接続が必要で、初期選択はありません。",
          "macOS、Windows、Linux向けのインストーラーがあります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "LearnHarnessをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "LearnHarnessとは",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "LearnHarnessの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "対応するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "LearnHarnessは、AIエージェントが理解度を尋ね、授業を組み立て、概念をグラフに残す学習アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "テーマを伝えると、家庭教師役がレベルを確かめて段階的に教え、概念を次回以降のために覚えます。"
          }
        ],
        "items": [
          "2026年12月21日の0.9.3と最近のコミットがあり、停滞の警告はありません。",
          "AGPL-3.0で無料です。モデル事業者を使う場合の料金は自己負担です。",
          "OpenAI互換のローカルサーバーを独自の接続先にできます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはLearnHarnessの実機テストを行っていません。このレビューは公式サイト、リポジトリ、ドキュメントに基づいています。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LearnHarnessをインストールする前に",
        "content": "**アプリが何を読み、どこへ送るかを確認してください。**",
        "items": [
          "**ファイルアクセス：** [ガイド](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)によれば、機能は読み取り専用ですが範囲は広く、遮断されるのは認証情報の既知の場所で、機密内容すべてではありません。",
          "**APIキー：** 暗号化された保管庫ではなく、権限を絞ったプレーンテキストファイルに保存されます。",
          "**プラグイン：** コミュニティ製プラグインは信頼されたローカルコードで、サンドボックスはありません。",
          "**Windows：** [README](https://github.com/amosblomqvist/learnharness#readme)によればインストーラーは未署名で、SmartScreenが警告することがあります。"
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "LearnHarnessとは",
        "content": [
          "**授業は測定、指導、練習の繰り返しです。** 家庭教師役が質問し、考えを書くと、回答に応じて次の段階が決まります。",
          "概念とつながりは知識グラフに保存され、後の授業で使われます。テキストやPDFも取り込めます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**GitHub ReleasesからOSに合うインストーラーを入手します。**"
        ],
        "columns": [
          "項目",
          "入手先・内容"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手先・内容": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "項目": "macOS",
            "入手先・内容": "Apple Silicon向けの署名・公証済みDMG、[リリース](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "項目": "Windows",
            "入手先・内容": "x64インストーラー（未署名）、[リリース](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "項目": "Linux",
            "入手先・内容": "x64のAppImageか.deb、[リリース](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "項目": "ソースコード",
            "入手先・内容": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "項目": "プライバシー",
            "入手先・内容": "サイト上に見当たりません"
          }
        ],
        "note": "Intel Macは記載がありません。作者はアプリは無料で、将来の課金があってもホスト型の便利機能が対象としています。"
      },
      "setup": {
        "id": "setup",
        "title": "LearnHarnessの導入手順",
        "content": [
          "**順序は公式の導入ガイドに沿っています。**"
        ],
        "numberedItems": [
          "learnharness.aiかGitHub Releasesからインストーラーを取得して導入します。",
          "「Set up your providers」か、SettingsのProvidersを開きます。",
          "モデルを追加します。APIキー、対応するサブスクリプションのログイン、Claude Code、OpenAI互換の独自エンドポイントが使えます。",
          "Strong、Cheap、Visionの各モデルを選んで保存します。初期選択はありません。",
          "「Teach」を選び、理解したいことを入力します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "items": [
          "**インストーラー：** Apple Silicon搭載Mac、Windows x64、Linux x64（AppImageか.deb）。",
          "**モデル：** アプリは言語モデルをダウンロードしません。必要な性能は接続するサーバーやサービスによります。",
          "**端末内の音声入力：** Parakeet音声モデルは約670MBです。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応するローカルモデル",
        "items": [
          "**独自エンドポイント1つ**に複数モデルを登録でき、`http://localhost:11434/v1`のようなローカルサーバーも使えます（[ドキュメント](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)）。",
          "**ベースURLは完全な形で入力します。** `/v1`は自動で付きません。",
          "**コンテキスト長：** サーバーが報告しない場合は8,192トークンとみなします。",
          "**画像：** 画像やPDFページを使う授業には、画像を理解できるモデルを選びます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下の項目はすべてプロジェクトの説明です。**"
        ],
        "items": [
          "**授業モードと練習モード。** 授業は回答に合わせて変わり、練習では後から解答が示されます。",
          "**モデル選択。** APIキー、ChatGPT・GitHub Copilot・Grokのサインイン、別途導入のClaude Code CLI、OpenAI互換の独自接続先が使えます。",
          "**ローカルサーバー。** [独自の接続先](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)をPC上のサーバーに向けられます。LearnHarnessはモデルをダウンロードしません。",
          "**音声入力。** Parakeetは端末内で動きます（約670MB）。対応は欧州25言語で日本語は含まれないため、日本語には独自サーバーやクラウド型の設定が必要です。",
          "**PDF取り込み。** OCRなしで端末内変換（1ファイル25MiBまで）し、抽出はモデルが行います。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**テーマを学ぶ。** 「Teach」を選ぶと、理解度を確かめ、計画を立て、確認しながら進みます。",
          "**日本語で質問する。** 日本語の対応は選んだモデルによります。音声入力の端末内モデルは欧州25言語向けなので、日本語は別のエンジンを使います。",
          "**演習する。** 「Practice」で知識グラフをもとに問題を解きます。",
          "**講義資料で学ぶ。** PDFをセッションに添付して質問します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトによれば、データはローカルに保存されます。** ローカルモデルを使っても、ウェブ検索やクラウド音声入力などを併用すれば内容は外部へ送られます。",
          "エージェントがファイルから読んだ文章は、設定した事業者へ送られ得ます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "機密文書のあるパソコンやプロファイルで使う前に、ファイルアクセスの注意書きを読んでください。法的助言ではありません。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**モデル未選択。** 初期設定はないので、先にStrong、Cheap、Visionを保存します。",
          "**URLの`/v1`忘れ。** アプリは追加しません。",
          "**スキャンPDFの取り込み。** 変換にOCRはなく、画像だけのページは飛ばされます。",
          "**Linuxで画面がちらつく。** ガイドは`--disable-gpu`を試すよう勧めています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[DeepTutor](/ja/power-local-llm/deeptutor-review)",
            "対応環境": "Mac, Windows, Linux, self-hosted",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "ローカル・クラウド対応のAI個別指導環境"
          },
          {
            "アプリ": "[Open Notebook](/ja/power-local-llm/open-notebook-review)",
            "対応環境": "Mac, Windows, Linux (Docker)",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "自分の資料を調べる研究ノート（Docker）"
          }
        ],
        "note": "最新の価格、ライセンス、対応環境は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "LearnHarnessはOllamaで使えますか。",
            "a": "ドキュメントはOpenAI互換の独自接続先を一つ認めており、ローカルサーバーも指定できます。サーバーが文脈長を返さない場合は8,192トークンになります。"
          },
          {
            "q": "LearnHarnessは無料ですか。",
            "a": "READMEは無料のオープンソースと説明しています。接続するモデル事業者は別途課金する場合があります。"
          },
          {
            "q": "LearnHarnessは良いアプリですか？",
            "a": "今の理解度から教え、過去の学習を積み重ねる家庭教師が欲しく、モデルの接続に抵抗がない人に向きます。授業の質は選ぶモデルで変わります。"
          },
          {
            "q": "LearnHarnessは安全ですか？",
            "a": "コードはAGPL-3.0で公開され、データは手元に保存されます。[ガイド](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)によると、ファイル機能は読み取り専用ですが1つのフォルダーに限定されないため、使用するプロファイルに機密ファイルを置かないでください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "過去の学習を踏まえて教えるAI家庭教師が欲しく、モデルを自分で選べる人に向きます。機密ファイルはそのプロファイルに置かず、ローカル保存をローカル処理と混同しないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[LearnHarnessのREADME](https://github.com/amosblomqvist/learnharness#readme)：機能、導入、料金（2027年1月1日確認）",
          "[利用ガイド](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)：モデル、ファイル、キー、音声入力",
          "[独自プロバイダー](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)：ローカル接続先",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE)：AGPL-3.0",
          "[リリース](https://github.com/amosblomqvist/learnharness/releases)：バージョン0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[DeepTutor](/ja/power-local-llm/deeptutor-review)：別のAI個別指導環境。",
          "[Open Notebook](/ja/power-local-llm/open-notebook-review)：自分の資料向けの研究ノート。",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    "theme": "Overview & Reference",
    "title": "LearnHarness 评测：带知识图谱的免费 AI 导师",
    "seoTitle": "LearnHarness 评测：带知识图谱的免费 AI 导师",
    "intro": "[LearnHarness](https://learnharness.ai) 是 AGPL-3.0 许可的免费桌面应用，AI 代理先检查你已经理解什么，再从这里开始讲解，并维护一张知识图谱。最新版本是 2026年12月21日发布的 0.9.3，仓库在 2026年12月31日仍有提交。",
    "metaDescription": "LearnHarness 是免费的桌面 AI 导师，先摸清你已掌握的内容再讲解，并记录成知识图谱。本文介绍安装步骤、模型设置和数据处理方式。",
    "twitterDescription": "LearnHarness 评测：从你已理解的内容讲起、跨会话积累知识图谱的免费桌面 AI 导师。",
    "audience": "想在自己电脑上使用 AI 导师，并需要了解它读取什么、数据发往何处的学习者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "learnharness 介绍",
    "targetKeywords": [
      "learnharness 介绍",
      "learnharness ai 导师",
      "learnharness 下载",
      "learnharness ollama",
      "learnharness 隐私",
      "ai 导师 桌面应用",
      "知识图谱 学习"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**[LearnHarness](https://github.com/amosblomqvist/learnharness) 是免费的 AI 导师：先找出你的理解停在哪里，从那里开始教，并把学到的内容存入知识图谱供以后使用。** 数据保存在你的电脑上，你配置的模型可能收到你输入的内容和代理读取的内容。",
    "quickAnswerTop": {
      "zh": {
        "question": "本地存储是否意味着数据不会外发？",
        "answer": "不是。[指南](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)写明，本地存储不等于仅本地处理：所配置的模型、订阅服务、网络检索和语音输入都可能收到内容。",
        "bullets": [
          "应用采用 AGPL-3.0，免费。",
          "需要自行连接模型，没有默认选择。",
          "提供 macOS、Windows 和 Linux 安装包。"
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
        "label": "安装 LearnHarness 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 LearnHarness？",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 LearnHarness",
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
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "LearnHarness 是一款学习应用，AI 智能体摸清你的现有知识、规划课程，并把概念记入图谱。"
          },
          {
            "type": "plain-terms",
            "text": "你说出主题，导师先了解你的水平，逐步讲解，并记住概念供以后的学习使用。"
          }
        ],
        "items": [
          "2026 年 12 月 21 日的 0.9.3 及近期提交表明无需停更提示。",
          "AGPL-3.0 免费；如使用模型服务商，费用由你承担。",
          "可将兼容 OpenAI 的本地服务器设为自定义端点。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实测过 LearnHarness。本文依据官网、代码仓库和文档。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 LearnHarness 之前",
        "content": "**先确认应用能读什么、会发到哪里。**",
        "items": [
          "**文件访问：** 据[指南](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)，文件工具只读但范围很广；防护只拦截已知的凭据位置，并非所有敏感内容。",
          "**API 密钥：** 以权限受限的明文文件保存，不是加密保险库。",
          "**插件：** 社区插件作为受信任的本地代码运行，没有沙箱。",
          "**Windows：** 据 [README](https://github.com/amosblomqvist/learnharness#readme)，安装程序未签名，SmartScreen 可能提示。"
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "什么是 LearnHarness？",
        "content": [
          "**课程在测评、讲授、练习之间循环。** 导师提问，你写出思路，下一步由你的回答决定。",
          "概念及其关联保存在知识图谱中，供后续会话复用。可导入文本文件和 PDF。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 GitHub Releases 下载适合你系统的安装包。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "项目": "macOS",
            "获取方式": "适用于 Apple Silicon 的已签名并公证 DMG，[版本发布](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "项目": "Windows",
            "获取方式": "x64 安装程序（未签名），[版本发布](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "项目": "Linux",
            "获取方式": "x64 的 AppImage 或 .deb，[版本发布](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "项目": "隐私",
            "获取方式": "官网上未找到"
          }
        ],
        "note": "未列出 Intel 版 Mac。作者称应用免费，将来如收费也只针对托管类便利服务。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 LearnHarness",
        "content": [
          "**顺序依照官方入门指南。**"
        ],
        "numberedItems": [
          "从 learnharness.ai 或 GitHub Releases 下载并安装。",
          "打开“Set up your providers”，或 Settings 中的 Providers。",
          "添加模型：API 密钥、受支持的订阅登录、Claude Code，或自定义的 OpenAI 兼容端点。",
          "选择 Strong、Cheap 和 Vision 模型并保存；默认不预选任何模型。",
          "选择“Teach”，描述你想弄懂的内容。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**安装包：** Apple Silicon Mac、Windows x64、Linux x64（AppImage 或 .deb）。",
          "**模型：** 应用不下载语言模型，硬件需求取决于你接入的服务器或服务。",
          "**本机语音输入：** Parakeet 语音模型约 670 MB。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**一个自定义端点**可挂多个模型，也可以是 `http://localhost:11434/v1` 这样的本地服务器（[文档](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)）。",
          "**请填写完整的基础地址**，应用不会自动加 `/v1`。",
          "**上下文长度：** 服务器未报告时按 8,192 个 token 处理。",
          "**图片：** 需要图片或 PDF 页面的课程，请选能理解图像的模型。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下各项均为项目自身的描述。**"
        ],
        "items": [
          "**授课与练习模式。** 课程随回答调整；练习模式事后给出解答。",
          "**模型选择。** API 密钥，ChatGPT、GitHub Copilot 或 Grok 登录，单独安装的 Claude Code CLI，或一个兼容 OpenAI 的自定义端点。",
          "**本地服务器。** [自定义端点](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)可指向本机服务器；LearnHarness 不下载模型。",
          "**语音输入。** Parakeet 在本机运行（约 670 MB），支持 25 种欧洲语言，不含中文，中文需另设自定义服务器或云端引擎。",
          "**PDF 导入。** 本地转换、无 OCR，每个文件不超过 25 MiB；之后由模型提取。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**学习一个主题。** 选择“Teach”，导师先摸底、再规划，边讲边检查。",
          "**用中文学习。** 中文效果取决于所选模型；本机语音模型面向 25 种欧洲语言，中文语音输入需用其他引擎。",
          "**做练习。** “Practice”根据知识图谱出题。",
          "**啃讲义。** 把 PDF 附加到会话中提问。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称数据保存在本地。** 即使用本地模型，只要启用网络检索或云端语音输入等服务，内容仍会外发。",
          "智能体从你的文件中读到的文本可能发送给所配置的服务商。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "在存有敏感文件的电脑或用户账户上使用前，请先阅读关于文件访问的说明。本文不构成法律建议。"
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**没有选模型。** 没有出厂默认值，请先保存 Strong、Cheap 和 Vision。",
          "**端点地址漏了 `/v1`。** 应用不会补上。",
          "**导入扫描版 PDF。** 转换不做 OCR，纯图片页面会被跳过。",
          "**Linux 上窗口闪烁。** 指南建议尝试 `--disable-gpu`。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[DeepTutor](/zh/power-local-llm/deeptutor-review)",
            "平台": "Mac, Windows, Linux, self-hosted",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "支持本地或云端模型的 AI 辅导工作区"
          },
          {
            "应用": "[Open Notebook](/zh/power-local-llm/open-notebook-review)",
            "平台": "Mac, Windows, Linux (Docker)",
            "价格／许可证": "免费／MIT",
            "主要区别": "围绕自有资料的研究笔记本（Docker）"
          }
        ],
        "note": "请在各项目自己的页面查看当前价格、许可和支持平台。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "LearnHarness 能配合 Ollama 吗？",
            "a": "文档允许设置一个兼容 OpenAI 的自定义端点，可以是本地服务器。若服务器不报告上下文长度，应用按 8,192 token 处理。"
          },
          {
            "q": "LearnHarness 免费吗？",
            "a": "README 称它免费且开源。所连接的模型服务商可能另行收费。"
          },
          {
            "q": "LearnHarness 好用吗？",
            "a": "如果你想要一位从已有知识讲起、能延续以往学习的导师，并且不介意自己接入模型，它很合适。课程质量取决于所选模型。"
          },
          {
            "q": "LearnHarness 安全吗？",
            "a": "代码以 AGPL-3.0 公开，数据保存在本机。[指南](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)称文件工具只读，但并不限于某个文件夹，因此请不要把敏感文件放在运行它的账户中。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "想要一位能延续以往学习内容、并愿意自己挑选模型的 AI 导师，可以考虑 LearnHarness。敏感文件不要放在其运行账户下，也不要把本地存储当成本地处理。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[LearnHarness README](https://github.com/amosblomqvist/learnharness#readme)：功能、安装、价格，2027 年 1 月 1 日读取",
          "[入门指南](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)：模型、文件、密钥、语音输入",
          "[自定义服务商](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)：本地端点",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE)：AGPL-3.0",
          "[版本发布](https://github.com/amosblomqvist/learnharness/releases)：版本 0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[DeepTutor](/zh/power-local-llm/deeptutor-review)：另一个 AI 辅导工作区。",
          "[Open Notebook](/zh/power-local-llm/open-notebook-review)：面向自有资料的研究笔记本。",
          "[本地 AI 软件目录](/zh/directory)"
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
    "theme": "Overview & Reference",
    "title": "مراجعة LearnHarness: مدرّس ذكاء اصطناعي مجاني بخريطة معرفة",
    "seoTitle": "مراجعة LearnHarness: مدرّس ذكاء اصطناعي مجاني بخريطة معرفة",
    "intro": "[LearnHarness](https://learnharness.ai) تطبيق مكتبي مجاني برخصة AGPL-3.0 تتحقق فيه وكلاء ذكاء اصطناعي مما تفهمه، وتشرح انطلاقًا منه، وتحتفظ بخريطة معرفة. أحدث إصدار هو 0.9.3 بتاريخ 21 ديسمبر 2026، وسُجّلت في المستودع تغييرات بتاريخ 31 ديسمبر 2026.",
    "metaDescription": "LearnHarness مدرّس ذكاء اصطناعي مجاني لسطح المكتب يبدأ مما تعرفه ويبني خريطة معرفة. خطوات التثبيت وإعداد النماذج وكيفية التعامل مع البيانات.",
    "twitterDescription": "مراجعة LearnHarness: مدرّس ذكاء اصطناعي مجاني يبدأ مما تفهمه بالفعل ويبني خريطة معرفة تتراكم عبر الجلسات.",
    "audience": "المتعلمون الذين يريدون معلّمًا بالذكاء الاصطناعي على حاسوبهم ويحتاجون إلى معرفة ما يقرؤه وأين تذهب البيانات.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة learnharness",
    "targetKeywords": [
      "مراجعة learnharness",
      "معلم learnharness",
      "تنزيل learnharness",
      "learnharness ollama",
      "خصوصية learnharness",
      "معلم ذكاء اصطناعي للحاسوب",
      "رسم معرفي للتعلم"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**[LearnHarness](https://github.com/amosblomqvist/learnharness) مدرّس ذكاء اصطناعي مجاني يحدد أولًا أين يتوقف فهمك، ويشرح من هناك، ويحفظ ما تتعلمه في خريطة معرفة للجلسات التالية.** تُخزَّن البيانات على جهازك، وقد تتلقى النماذج التي تضبطها ما تكتبه وما يقرؤه الوكلاء.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعني التخزين المحلي أن البيانات لا تُرسل؟",
        "answer": "لا. ينص [الدليل](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) على أن التخزين المحلي لا يعني المعالجة المحلية فقط: النماذج المضبوطة وخدمات الاشتراك والبحث في الويب والإملاء قد تتلقى المحتوى.",
        "bullets": [
          "التطبيق مجاني برخصة AGPL-3.0.",
          "يلزم ربط نموذج، فلا نموذج محدد مسبقًا.",
          "تتوفر ملفات تثبيت لأنظمة macOS وWindows وLinux."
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
        "label": "قبل تثبيت LearnHarness",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو LearnHarness؟",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية تثبيت LearnHarness",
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
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "LearnHarness تطبيق تعلّم يستكشف فيه وكلاء الذكاء الاصطناعي ما تعرفه ويخططون الدروس ويسجلون المفاهيم في رسم معرفي."
          },
          {
            "type": "plain-terms",
            "text": "تذكر موضوعًا فيتعرف المعلّم على مستواك ويشرح خطوة بخطوة ويتذكر المفاهيم للجلسات اللاحقة."
          }
        ],
        "items": [
          "الإصدار 0.9.3 بتاريخ 21 ديسمبر 2026 والتحديثات الحديثة تعني عدم الحاجة إلى تحذير من التوقف.",
          "مجاني برخصة AGPL-3.0، وتدفع بنفسك لمزود النماذج إن استخدمته.",
          "يمكن ربط خادم محلي متوافق مع OpenAI كنقطة اتصال مخصصة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق LearnHarness عمليًا. تستند هذه المراجعة إلى الموقع والمستودع والوثائق."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت LearnHarness",
        "content": "**تحقق مما يستطيع التطبيق قراءته وأين يرسله.**",
        "items": [
          "**الوصول إلى الملفات:** بحسب [الدليل](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) الأدوات للقراءة فقط لكنها واسعة النطاق، وتحجب مواضع بيانات الدخول المعروفة لا كل محتوى حساس.",
          "**مفاتيح API:** تُحفظ في ملفات نصية عادية بصلاحيات مقيدة، لا في خزنة مشفرة.",
          "**الإضافات:** إضافات المجتمع شيفرة محلية موثوقة دون بيئة معزولة.",
          "**Windows:** بحسب [ملف README](https://github.com/amosblomqvist/learnharness#readme) المثبّت غير موقّع وقد يظهر تحذير SmartScreen."
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "ما هو LearnHarness؟",
        "content": [
          "**تتناوب الدروس بين القياس والشرح والتمرين.** يطرح المعلّم أسئلة وتكتب تفكيرك، فتتحدد الخطوة التالية من إجاباتك.",
          "تُحفظ المفاهيم وروابطها في رسم معرفي تستفيد منه الجلسات اللاحقة، ويمكن استيراد ملفات نصية وPDF."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**نزّل ملف التثبيت المناسب لنظامك من GitHub Releases.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "ملف DMG موقّع وموثّق لمعالجات Apple Silicon، [الإصدارات](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت x64 غير موقّع، [الإصدارات](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "AppImage أو .deb لمعالجات x64، [الإصدارات](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "لم نجدها في الموقع"
          }
        ],
        "note": "لا تُذكر أجهزة Mac بمعالجات Intel. يقول المطوّر إن التطبيق مجاني، وإن أي رسوم مستقبلية ستكون لخدمات مستضافة."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت LearnHarness",
        "content": [
          "**يتبع الترتيب دليل البدء.**"
        ],
        "numberedItems": [
          "نزّل المثبّت من learnharness.ai أو GitHub Releases وثبّته.",
          "افتح «Set up your providers» أو Settings ثم Providers.",
          "أضف نموذجًا: مفتاح API، أو تسجيل دخول باشتراك مدعوم، أو Claude Code، أو نقطة وصول متوافقة مع OpenAI.",
          "اختر نماذج Strong وCheap وVision واحفظ، فلا شيء محدد مسبقًا.",
          "اختر «Teach» وصف ما تريد فهمه."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**المثبّتات:** macOS بمعالج Apple Silicon، وWindows x64، وLinux x64 (AppImage أو .deb).",
          "**النماذج:** لا ينزّل التطبيق نماذج لغوية، وتعتمد المتطلبات على الخادم أو الخدمة التي تربطها.",
          "**الإملاء على الجهاز:** حجم نموذج Parakeet الصوتي نحو 670 ميغابايت."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**نقطة وصول مخصصة واحدة** بعدة نماذج، ويمكن أن تكون خادمًا محليًا مثل `http://localhost:11434/v1` ([الوثائق](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)).",
          "**أدخل العنوان الأساسي كاملًا**، فلا يُضاف `/v1` تلقائيًا.",
          "**السياق:** إن لم يُبلغ الخادم عنه يفترض التطبيق 8,192 رمزًا.",
          "**الصور:** للدروس التي تتضمن صورًا أو صفحات PDF اختر نموذجًا يفهم الصور."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**كل بند أدناه هو وصف المشروع نفسه.**"
        ],
        "items": [
          "**وضعا الدرس والتمرين.** تتكيف الدروس مع إجاباتك، ويكشف التمرين الحل بعد المحاولة.",
          "**اختيار النموذج.** مفاتيح API أو تسجيل الدخول عبر ChatGPT أو GitHub Copilot أو Grok أو أداة Claude Code منفصلة أو نقطة مخصصة متوافقة مع OpenAI.",
          "**خادم محلي.** يمكن توجيه [نقطة مخصصة](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md) إلى خادم على حاسوبك، ولا ينزّل LearnHarness النماذج.",
          "**الإملاء.** يعمل Parakeet على الجهاز (نحو 670 ميغابايت) لـ25 لغة أوروبية لا تشمل العربية، فيلزم خادم مخصص أو خدمة سحابية.",
          "**استيراد PDF.** تحويل محلي دون OCR حتى 25 MiB للملف، ثم يستخرج نموذج المحتوى."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**تعلّم موضوع.** اختر «Teach» فيقيس المدرّس مستواك ويخطط ويتحقق أثناء الشرح.",
          "**التدرّب.** يقدّم «Practice» مسائل من خريطة معرفتك.",
          "**دراسة الشرائح.** أرفق ملف PDF بالجلسة واسأل.",
          "**تغذية الخريطة.** يقرأ «Extract files» ملاحظات Markdown أو نصية أو PDF (حتى 25 MiB للملف)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**بحسب المشروع تُخزَّن البيانات محليًا.** ومع نموذج محلي تبقى الطلبات على الجهاز فقط إذا لم تُستخدم خدمات أخرى كالبحث في الويب أو الإملاء السحابي.",
          "قد يُرسل ما يقرؤه الوكيل من ملفاتك إلى المزود المضبوط."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لا توجّه التطبيق إلى جهاز أو ملف مستخدم فيه مستندات حساسة قبل قراءة ملاحظات الوصول إلى الملفات. هذا ليس استشارة قانونية."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**عدم اختيار نموذج.** لا توجد قيم افتراضية، فاحفظ Strong وCheap وVision أولًا.",
          "**نسيان `/v1` في العنوان.** التطبيق لا يضيفه.",
          "**استيراد ملفات PDF ممسوحة ضوئيًا.** التحويل بلا OCR فتُتخطى الصفحات المصورة.",
          "**وميض النافذة في Linux.** يقترح الدليل تجربة `--disable-gpu`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[DeepTutor](/ar/power-local-llm/deeptutor-review)",
            "المنصات": "Mac, Windows, Linux, self-hosted",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "بيئة تدريس بالذكاء الاصطناعي بنماذج محلية أو سحابية"
          },
          {
            "التطبيق": "[Open Notebook](/ar/power-local-llm/open-notebook-review)",
            "المنصات": "Mac, Windows, Linux (Docker)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "دفتر بحث حول مصادرك يعمل عبر Docker"
          }
        ],
        "note": "تحقّق من السعر والرخصة والمنصات الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أستطيع استخدام LearnHarness مع Ollama؟",
            "a": "تسمح الوثائق بنقطة مخصصة متوافقة مع OpenAI قد تكون خادمًا محليًا. وإن لم يذكر الخادم حجم السياق يعتمد التطبيق 8192 رمزًا."
          },
          {
            "q": "هل LearnHarness مجاني؟",
            "a": "يقول README إنه مجاني ومفتوح المصدر، وقد يتقاضى مزودو النماذج المربوطون رسومًا منفصلة."
          },
          {
            "q": "هل LearnHarness جيد؟",
            "a": "يناسبك إن أردت مدرّسًا يبدأ مما تعرفه ويبني على الجلسات السابقة، ولا تمانع ربط نموذج بنفسك. وتعتمد جودة الدروس على النموذج المختار."
          },
          {
            "q": "هل LearnHarness آمن؟",
            "a": "الشيفرة مفتوحة برخصة AGPL-3.0 والبيانات على جهازك. وبحسب [الدليل](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md) أدوات الملفات للقراءة فقط لكنها غير محصورة في مجلد واحد، فأبعد الملفات الحساسة عن ملف المستخدم الذي يعمل تحته."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب LearnHarness من يريد معلّمًا يبني على الجلسات السابقة ويحسن اختيار النموذج. أبقِ الملفات الحساسة خارج الحساب المستخدم، ولا تخلط بين التخزين المحلي والمعالجة المحلية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README لـ LearnHarness](https://github.com/amosblomqvist/learnharness#readme): الميزات والتثبيت والسعر، اطُّلع عليه في 1 يناير 2027",
          "[دليل البدء](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md): النماذج والملفات والمفاتيح والإملاء",
          "[المزودون المخصصون](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md): النقاط المحلية",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE): AGPL-3.0",
          "[الإصدارات](https://github.com/amosblomqvist/learnharness/releases): الإصدار 0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[DeepTutor](/ar/power-local-llm/deeptutor-review): بيئة تدريس أخرى بالذكاء الاصطناعي.",
          "[Open Notebook](/ar/power-local-llm/open-notebook-review): دفتر بحث لمصادرك.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "theme": "Overview & Reference",
    "title": "LearnHarness 리뷰: 지식 그래프 AI 튜터 (무료)",
    "seoTitle": "LearnHarness 리뷰: 지식 그래프를 쌓는 무료 AI 튜터",
    "intro": "[LearnHarness](https://learnharness.ai)는 AGPL-3.0 무료 데스크톱 앱으로, AI 에이전트가 이미 이해한 내용을 확인하고 거기서부터 가르치며 지식 그래프를 관리합니다. 최신 버전은 2026년 12월 21일의 0.9.3이며, 저장소에는 2026년 12월 31일 커밋이 있습니다.",
    "metaDescription": "LearnHarness는 이미 아는 내용을 확인한 뒤 가르치고 지식 그래프에 쌓는 무료 데스크톱 AI 튜터입니다. 설치 방법, 모델 설정, 데이터 처리를 정리했습니다.",
    "twitterDescription": "LearnHarness 리뷰: 지금 이해한 지점부터 가르치고 지식 그래프를 쌓는 무료 데스크톱 AI 튜터.",
    "audience": "내 컴퓨터에서 AI 튜터를 쓰고 싶고 무엇이 읽히며 데이터가 어디로 가는지 알아야 하는 학습자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "learnharness 리뷰",
    "targetKeywords": [
      "learnharness 리뷰",
      "learnharness AI 튜터",
      "learnharness 다운로드",
      "learnharness ollama",
      "learnharness 개인정보",
      "AI 튜터 데스크톱 앱",
      "지식 그래프 학습"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**[LearnHarness](https://github.com/amosblomqvist/learnharness)는 이해가 어디에서 멈추는지 먼저 파악해 거기서부터 가르치고, 배운 내용을 지식 그래프에 남겨 다음 학습에 쓰는 무료 AI 튜터입니다.** 데이터는 내 컴퓨터에 저장되며, 설정한 모델은 입력한 내용과 에이전트가 읽은 내용을 받을 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "로컬 저장이면 데이터가 밖으로 나가지 않습니까?",
        "answer": "아닙니다. [안내서](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)는 로컬 저장이 로컬 처리만을 뜻하지 않는다고 명시합니다. 설정한 모델, 구독 서비스, 웹 조사, 받아쓰기가 내용을 받을 수 있습니다.",
        "bullets": [
          "앱은 AGPL-3.0이며 무료입니다.",
          "모델을 직접 연결해야 하며 기본 선택은 없습니다.",
          "macOS, Windows, Linux 설치 파일이 있습니다."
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
        "label": "LearnHarness 설치 전에 알아둘 점",
        "anchor": "before-you-install"
      },
      {
        "label": "LearnHarness란?",
        "anchor": "what-is-learnharness"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "LearnHarness 설치 방법",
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
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "경쟁 도구와 대안",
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
            "text": "LearnHarness는 AI 에이전트가 현재 지식을 묻고 수업을 계획하며 개념을 그래프에 기록하는 학습 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "주제를 말하면 튜터가 수준을 확인한 뒤 단계별로 가르치고, 다음 학습을 위해 개념을 기억합니다."
          }
        ],
        "items": [
          "2026년 12월 21일의 0.9.3과 최근 커밋이 있어 방치 경고는 해당하지 않습니다.",
          "AGPL-3.0 무료이며 모델 제공업체를 쓰면 비용은 본인 부담입니다.",
          "OpenAI 호환 로컬 서버를 사용자 엔드포인트로 연결할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 LearnHarness를 직접 테스트하지 않았습니다. 이 리뷰는 웹사이트, 저장소, 문서를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "LearnHarness 설치 전에 알아둘 점",
        "content": "**앱이 무엇을 읽고 어디로 보내는지 확인하십시오.**",
        "items": [
          "**파일 접근:** [안내서](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)에 따르면 도구는 읽기 전용이지만 범위가 넓으며, 알려진 자격 증명 위치는 막지만 모든 민감한 내용을 막지는 않습니다.",
          "**API 키:** 암호화 저장소가 아니라 권한을 제한한 평문 파일에 저장됩니다.",
          "**플러그인:** 커뮤니티 플러그인은 신뢰된 로컬 코드이며 샌드박스가 없습니다.",
          "**Windows:** [README](https://github.com/amosblomqvist/learnharness#readme)에 따르면 설치 파일은 서명이 없어 SmartScreen 경고가 뜰 수 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-learnharness",
        "title": "LearnHarness란?",
        "content": [
          "**수업은 진단, 설명, 연습을 반복합니다.** 튜터가 묻고 생각을 적으면 답변에 따라 다음 단계가 정해집니다.",
          "개념과 연결 관계는 지식 그래프에 저장되어 이후 학습에 쓰입니다. 텍스트 파일과 PDF를 가져올 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**GitHub Releases에서 운영체제에 맞는 설치 파일을 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 곳·내용"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 곳·내용": "[learnharness.ai](https://learnharness.ai)"
          },
          {
            "항목": "macOS",
            "받는 곳·내용": "Apple Silicon용 서명·공증 DMG, [릴리스](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "항목": "Windows",
            "받는 곳·내용": "x64 설치 파일(서명 없음), [릴리스](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "항목": "Linux",
            "받는 곳·내용": "x64 AppImage 또는 .deb, [릴리스](https://github.com/amosblomqvist/learnharness/releases)"
          },
          {
            "항목": "소스 코드",
            "받는 곳·내용": "[GitHub](https://github.com/amosblomqvist/learnharness), AGPL-3.0"
          },
          {
            "항목": "개인정보",
            "받는 곳·내용": "웹사이트에서 찾지 못함"
          }
        ],
        "note": "Intel Mac은 안내되어 있지 않습니다. 제작자는 앱이 무료이며 향후 요금이 생겨도 호스팅 편의 기능이 대상이라고 말합니다."
      },
      "setup": {
        "id": "setup",
        "title": "LearnHarness 설치 방법",
        "content": [
          "**순서는 공식 시작 가이드를 따릅니다.**"
        ],
        "numberedItems": [
          "learnharness.ai나 GitHub Releases에서 설치 파일을 받아 설치합니다.",
          "\"Set up your providers\" 또는 Settings의 Providers를 엽니다.",
          "모델을 추가합니다. API 키, 지원되는 구독 로그인, Claude Code, OpenAI 호환 맞춤 엔드포인트를 쓸 수 있습니다.",
          "Strong, Cheap, Vision 모델을 골라 저장합니다. 기본 선택은 없습니다.",
          "\"Teach\"를 고르고 이해하고 싶은 내용을 설명합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**설치 파일:** Apple Silicon Mac, Windows x64, Linux x64(AppImage 또는 .deb).",
          "**모델:** 앱은 언어 모델을 내려받지 않으며, 요구 사양은 연결한 서버나 서비스에 따라 다릅니다.",
          "**기기 내 받아쓰기:** Parakeet 음성 모델은 약 670 MB입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**맞춤 엔드포인트 하나**에 여러 모델을 둘 수 있고 `http://localhost:11434/v1` 같은 로컬 서버도 됩니다([문서](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)).",
          "**기본 URL 전체를 입력하세요.** `/v1`은 자동으로 붙지 않습니다.",
          "**컨텍스트:** 서버가 알려주지 않으면 8,192 토큰으로 간주합니다.",
          "**이미지:** 그림이나 PDF 페이지를 쓰는 수업에는 이미지를 이해하는 모델을 고르세요."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**아래 항목은 모두 프로젝트의 설명입니다.**"
        ],
        "items": [
          "**수업·연습 모드.** 수업은 답변에 맞춰 바뀌고, 연습에서는 풀이 뒤에 정답을 보여 줍니다.",
          "**모델 선택.** API 키, ChatGPT·GitHub Copilot·Grok 로그인, 별도 설치한 Claude Code CLI, OpenAI 호환 사용자 엔드포인트를 지원합니다.",
          "**로컬 서버.** [사용자 엔드포인트](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md)를 내 컴퓨터의 서버로 지정할 수 있으며 LearnHarness는 모델을 내려받지 않습니다.",
          "**받아쓰기.** Parakeet은 기기에서 동작하지만(약 670MB) 유럽 25개 언어만 지원해 한국어에는 사용자 서버나 클라우드 엔진이 필요합니다.",
          "**PDF 가져오기.** OCR 없이 로컬에서 변환(파일당 25MiB)하며 추출에는 모델을 씁니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**주제 배우기.** \"Teach\"를 고르면 수준을 확인하고 계획을 세운 뒤 확인하며 진행합니다.",
          "**한국어로 배우기.** 한국어 품질은 고른 모델에 달려 있습니다. 기기 내 음성 모델은 유럽 25개 언어용이므로 한국어 받아쓰기는 다른 엔진을 쓰세요.",
          "**연습.** \"Practice\"는 지식 그래프에서 문제를 냅니다.",
          "**강의 자료 공부.** PDF를 세션에 첨부해 질문합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 데이터는 로컬에 저장됩니다.** 로컬 모델을 써도 웹 검색이나 클라우드 받아쓰기를 사용하면 내용이 외부로 전송됩니다.",
          "에이전트가 파일에서 읽은 글은 설정한 제공업체로 전송될 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "민감한 문서가 있는 컴퓨터나 계정에서 쓰기 전에 파일 접근 안내를 읽으세요. 법률 자문이 아닙니다."
          }
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**모델 미선택.** 기본값이 없으니 Strong, Cheap, Vision을 먼저 저장하세요.",
          "**URL에 `/v1` 누락.** 앱이 붙여 주지 않습니다.",
          "**스캔한 PDF 가져오기.** 변환에 OCR이 없어 이미지뿐인 페이지는 건너뜁니다.",
          "**Linux에서 창 깜빡임.** 가이드는 `--disable-gpu`를 권합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[DeepTutor](/ko/power-local-llm/deeptutor-review)",
            "플랫폼": "Mac, Windows, Linux, self-hosted",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "로컬·클라우드 모델용 AI 튜터링 작업 공간"
          },
          {
            "앱": "[Open Notebook](/ko/power-local-llm/open-notebook-review)",
            "플랫폼": "Mac, Windows, Linux (Docker)",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "내 자료를 위한 연구 노트(Docker)"
          }
        ],
        "note": "현재 가격, 라이선스, 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "LearnHarness를 Ollama와 함께 쓸 수 있습니까?",
            "a": "문서는 OpenAI 호환 사용자 엔드포인트 하나를 허용하며 로컬 서버도 가능합니다. 서버가 컨텍스트 크기를 알려 주지 않으면 8,192토큰으로 처리합니다."
          },
          {
            "q": "LearnHarness는 무료입니까?",
            "a": "README는 무료 오픈소스라고 설명합니다. 연결한 모델 제공업체는 따로 요금을 받을 수 있습니다."
          },
          {
            "q": "LearnHarness는 쓸 만한가요?",
            "a": "아는 내용에서 시작해 이전 학습을 이어 가는 튜터를 원하고 모델을 직접 연결할 수 있다면 잘 맞습니다. 수업의 질은 고른 모델에 달려 있습니다."
          },
          {
            "q": "LearnHarness는 안전한가요?",
            "a": "코드는 AGPL-3.0으로 공개되어 있고 데이터는 내 컴퓨터에 저장됩니다. [가이드](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md)에 따르면 파일 도구는 읽기 전용이지만 한 폴더로 제한되지 않으므로, 실행 계정에 민감한 파일을 두지 마세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "이전 학습을 이어 가는 AI 튜터를 원하고 모델을 직접 고를 수 있다면 LearnHarness가 맞습니다. 민감한 파일은 해당 계정에 두지 말고, 로컬 저장을 로컬 처리로 여기지 마십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[LearnHarness README](https://github.com/amosblomqvist/learnharness#readme): 기능, 설치, 가격(2027년 1월 1일 확인)",
          "[시작 안내서](https://github.com/amosblomqvist/learnharness/blob/main/docs/getting-started.md): 모델, 파일, 키, 받아쓰기",
          "[사용자 제공자](https://github.com/amosblomqvist/learnharness/blob/main/docs/custom-providers.md): 로컬 엔드포인트",
          "[LICENSE](https://github.com/amosblomqvist/learnharness/blob/main/LICENSE): AGPL-3.0",
          "[릴리스](https://github.com/amosblomqvist/learnharness/releases): 버전 0.9.3"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[DeepTutor](/ko/power-local-llm/deeptutor-review): 또 다른 AI 튜터링 작업 공간.",
          "[Open Notebook](/ko/power-local-llm/open-notebook-review): 내 자료용 연구 노트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
