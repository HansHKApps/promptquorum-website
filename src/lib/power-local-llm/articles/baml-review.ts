// BAML Review (BoundaryML/baml)
// Slug: baml-review.
// Sources (read 2027-01-02, no hands-on testing): README, TELEMETRY.md, Ollama client source, releases, boundaryml.com (home, pricing, quickstart, privacy policy). See docs/name-search-facts/baml.md.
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-en.webp",
    "title": "BAML Review: Typed AI Functions That Work With Local Models",
    "seoTitle": "BAML Review: Typed AI Functions for Local Models",
    "intro": "BAML is an Apache-2.0 programming language and toolchain from Boundary for writing AI agents and prompts. The latest non-nightly release is [0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0) from 8 December 2026, and the code was last changed on 1 January 2027. This review rests on the [repository](https://github.com/BoundaryML/baml) and the [official site](https://boundaryml.com), read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "BAML is an open-source language for AI agents: prompts become typed functions your TypeScript or Python code can call, with local Ollama models too.",
    "twitterDescription": "BAML: prompts as typed functions, with local model support. Apache-2.0.",
    "audience": "Developers who build AI features or agents.",
    "readTime": "5 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "BAML Review",
    "targetKeywords": [
      "BAML Review",
      "baml language",
      "boundaryml",
      "baml ollama",
      "typed llm functions",
      "structured output llm",
      "baml vs dspy",
      "baml telemetry"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BAML turns a prompt into a function with a declared return type.** **Code in TypeScript, Python, Go and other languages can call that function.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does BAML work with local models?",
        "answer": "Yes: it ships an Ollama client, `openai.OllamaClient`, that points at your own machine and needs no key.",
        "bullets": [
          "Runs locally without an account, according to its site.",
          "Toolchain for macOS, Windows and Linux.",
          "Editor extension for VS Code and Cursor."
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
        "label": "Before You Install BAML",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is BAML?",
        "anchor": "what-is-baml"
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
            "text": "BAML is a language for writing LLM calls as typed functions."
          },
          {
            "type": "plain-terms",
            "text": "You describe the answer you want as a data type, and your app gets a value of that type back."
          }
        ],
        "items": [
          "Kind: a developer language, not a chat app.",
          "Tooling: tests, traces and evals are built into the toolchain.",
          "Cost: the language is free; the hosted Boundary Cloud has a free tier and other options."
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
        "title": "Before You Install BAML",
        "content": "**Know what the installed tools record before you use private data.**",
        "items": [
          "Usage analytics: the command-line tools collect anonymous statistics; `baml telemetry disable` or `DO_NOT_TRACK` switches them off, as the [telemetry document](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md) describes.",
          "Runtime recording: the same document says release builds of the wrapper also record program runs through an embedded credential, and that those two switches cover the analytics, not this recording.",
          "Where recordings go: the site says they are sent to Boundary Cloud, or stored in a local SQLite file if you do not use the cloud.",
          "Versions: the `baml-py` package on PyPI has its own 0.22x numbering, so match your project to the right documentation."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-baml",
        "title": "What Is BAML?",
        "content": [
          "**BAML is a language whose syntax resembles TypeScript.** It has a strict type system and a built-in way to describe model calls, tools and tests.",
          "You can run BAML alone or add single functions to an existing app through a generated SDK."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Install the toolchain with one command.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "macOS / Linux",
            "Details": "`brew install baml`"
          },
          {
            "Item": "Windows",
            "Details": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "Item": "Editor",
            "Details": "`baml ide install --code` for VS Code, `--cursor` for Cursor"
          },
          {
            "Item": "Website",
            "Details": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "Item": "Source code",
            "Details": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "Then run `baml init` inside your project, as the quickstart describes."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**From the maker’s material; not tested here.**",
        "items": [
          "**Typed results:** model answers are parsed into the types you declare.",
          "**Many providers:** hosted APIs and local servers use the same function.",
          "**Tests and evals:** written next to the code and run with `baml test`.",
          "**Agent guidance:** `baml skill add` installs instructions for coding agents."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With a local Ollama client, the model call stays on your machine.** A hosted provider receives the prompt you send it.",
          "Boundary’s [privacy policy](https://boundaryml.com/privacy-policy), dated 23 January 2024, names Gloo Chat, Inc. as the company and lists usage and log data it collects on its services."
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
            "App": "[DSPy](/power-local-llm/dspy-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "Python framework that optimises prompts and programs"
          },
          {
            "App": "[Genkit](/power-local-llm/genkit-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "SDK from Google for AI features in apps"
          },
          {
            "App": "[CrewAI](/power-local-llm/crewai-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "Framework for teams of role-based agents"
          }
        ],
        "note": "Pick by the job you need done. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I have to learn a new language?",
            "a": "Yes for the BAML files, but the rest of your app stays in its current language."
          },
          {
            "q": "Is Boundary Cloud required?",
            "a": "No, tests and local traces work without an account, according to the pricing page."
          },
          {
            "q": "How large is the free cloud tier?",
            "a": "The pricing page states 1 GB of captured data per month."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "BAML suits developers who want predictable, typed answers from models and can adopt a new language for that part. Check the recording behaviour first if your prompts are sensitive."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[DSPy](/power-local-llm/dspy-review): Python framework that optimises prompts and programs",
          "[Genkit](/power-local-llm/genkit-review): SDK from Google for AI features in apps",
          "[CrewAI](/power-local-llm/crewai-review): Framework for teams of role-based agents",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "BAML Review: Typed AI Functions That Work With Local Models",
      "description": "BAML is an open-source language for AI agents: prompts become typed functions your TypeScript or Python code can call, with local Ollama models too.",
      "url": "https://www.promptquorum.com/power-local-llm/baml-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who build AI features or agents."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "BAML"
        },
        {
          "@type": "Thing",
          "name": "Programming languages"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        },
        {
          "@type": "Thing",
          "name": "LLM function calling"
        },
        {
          "@type": "Thing",
          "name": "Developer tools"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/baml-review"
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
          "name": "BAML Review",
          "item": "https://www.promptquorum.com/power-local-llm/baml-review"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-de.webp",
    "title": "BAML im Überblick: typisierte KI-Funktionen mit lokalen Modellen",
    "seoTitle": "BAML: typisierte KI-Funktionen für lokale Modelle",
    "intro": "BAML ist eine Programmiersprache samt Toolchain von Boundary unter Apache-2.0, um KI-Agenten und Prompts zu schreiben. Die neueste Version außer den Nightlies ist [0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0) vom 8. Dezember 2026, der Code wurde zuletzt am 1. Januar 2027 geändert. Grundlage: das [Repository](https://github.com/BoundaryML/baml) und die [offizielle Website](https://boundaryml.com), gelesen am 2. Januar 2027; PromptQuorum hat nichts installiert oder getestet.",
    "metaDescription": "BAML ist eine Open-Source-Sprache für KI-Agenten: Prompts werden zu typisierten Funktionen für TypeScript oder Python, auch mit lokalem Ollama.",
    "twitterDescription": "BAML: Prompts als typisierte Funktionen, auch mit lokalen Modellen. Apache-2.0.",
    "audience": "Entwickler, die KI-Funktionen oder Agenten bauen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "BAML im Überblick",
    "targetKeywords": [
      "BAML im Überblick",
      "baml sprache",
      "boundaryml",
      "baml ollama",
      "typisierte llm funktionen",
      "strukturierte ausgabe llm",
      "baml vs dspy",
      "baml telemetrie"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BAML macht aus einem Prompt eine Funktion mit festgelegtem Rückgabetyp.** **Code in TypeScript, Python, Go und weiteren Sprachen kann sie aufrufen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Arbeitet BAML mit lokalen Modellen?",
        "answer": "Ja: Es bringt mit `openai.OllamaClient` einen Ollama-Client mit, der auf Ihren Rechner zeigt und keinen Schlüssel braucht.",
        "bullets": [
          "Läuft laut Website lokal ohne Konto.",
          "Toolchain für macOS, Windows und Linux.",
          "Editor-Erweiterung für VS Code und Cursor."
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
        "label": "Vor der Installation von BAML",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist BAML?",
        "anchor": "what-is-baml"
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
            "text": "BAML ist eine Sprache, um LLM-Aufrufe als typisierte Funktionen zu schreiben."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben die gewünschte Antwort als Datentyp, und Ihre App bekommt einen Wert dieses Typs zurück."
          }
        ],
        "items": [
          "Art: eine Entwicklersprache, keine Chat-App.",
          "Werkzeuge: Tests, Traces und Evals sind in die Toolchain eingebaut.",
          "Kosten: Die Sprache ist kostenlos; die gehostete Boundary Cloud hat eine Gratisstufe und weitere Optionen."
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
        "title": "Vor der Installation von BAML",
        "content": "**Klären Sie, was die Werkzeuge aufzeichnen, bevor Sie private Daten nutzen.**",
        "items": [
          "Nutzungsstatistik: Die Kommandozeilenwerkzeuge erfassen anonyme Statistiken; laut [Telemetrie-Dokument](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md) schalten `baml telemetry disable` oder `DO_NOT_TRACK` sie ab.",
          "Laufzeitaufzeichnung: Laut demselben Dokument zeichnen Release-Builds des Wrappers zusätzlich Programmläufe über eingebaute Zugangsdaten auf; die beiden Schalter betreffen die Statistik, nicht diese Aufzeichnung.",
          "Ziel der Aufzeichnungen: Laut Website gehen sie an die Boundary Cloud oder, ohne Cloud, in eine lokale SQLite-Datei.",
          "Versionen: Das Paket `baml-py` auf PyPI zählt eigene 0.22x-Nummern; prüfen Sie, welche Dokumentation zu Ihrem Projekt passt."
        ],
        "note": "Stand: 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-baml",
        "title": "Was ist BAML?",
        "content": [
          "**BAML ist eine Sprache mit TypeScript-ähnlicher Syntax.** Sie hat ein strenges Typsystem und eingebaute Mittel für Modellaufrufe, Werkzeuge und Tests.",
          "Sie läuft eigenständig, oder Sie binden einzelne Funktionen über ein erzeugtes SDK in eine bestehende App ein."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": "**Die Toolchain installiert ein einziger Befehl.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "macOS / Linux",
            "Details": "`brew install baml`"
          },
          {
            "Punkt": "Windows",
            "Details": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "Punkt": "Editor",
            "Details": "`baml ide install --code` für VS Code, `--cursor` für Cursor"
          },
          {
            "Punkt": "Website",
            "Details": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "Danach laut Quickstart `baml init` im Projekt ausführen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Angaben des Anbieters; hier nicht getestet.**",
        "items": [
          "**Typisierte Ergebnisse:** Modellantworten werden in Ihre Typen übersetzt.",
          "**Viele Anbieter:** Gehostete APIs und lokale Server nutzen dieselbe Funktion.",
          "**Tests und Evals:** stehen neben dem Code und laufen mit `baml test`.",
          "**Agenten-Anleitung:** `baml skill add` installiert Hinweise für Coding-Agenten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit einem lokalen Ollama-Client bleibt der Modellaufruf auf Ihrem Rechner.** Ein gehosteter Anbieter erhält den gesendeten Prompt.",
          "Die [Datenschutzerklärung](https://boundaryml.com/privacy-policy) vom 23. Januar 2024 nennt Gloo Chat, Inc. als Unternehmen und führt Nutzungs- und Protokolldaten auf, die in dessen Diensten erfasst werden."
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
            "App": "[DSPy](/de/power-local-llm/dspy-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Unterschied": "Python-Framework, das Prompts und Programme optimiert"
          },
          {
            "App": "[Genkit](/de/power-local-llm/genkit-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Unterschied": "SDK von Google für KI-Funktionen in Apps"
          },
          {
            "App": "[CrewAI](/de/power-local-llm/crewai-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Unterschied": "Framework für Teams aus Agenten mit Rollen"
          }
        ],
        "note": "Wählen Sie nach Ihrer Aufgabe. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Muss ich eine neue Sprache lernen?",
            "a": "Für die BAML-Dateien ja; der Rest Ihrer App bleibt in seiner Sprache."
          },
          {
            "q": "Ist die Boundary Cloud Pflicht?",
            "a": "Nein, Tests und lokale Traces gehen laut Preisseite ohne Konto."
          },
          {
            "q": "Wie groß ist die kostenlose Cloud-Stufe?",
            "a": "Die Preisseite nennt 1 GB erfasste Daten pro Monat."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "BAML passt zu Entwicklern, die vorhersehbare, typisierte Modellantworten wollen und dafür eine neue Sprache annehmen. Prüfen Sie bei sensiblen Prompts zuerst das Aufzeichnungsverhalten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[DSPy](/de/power-local-llm/dspy-review): Python-Framework, das Prompts und Programme optimiert",
          "[Genkit](/de/power-local-llm/genkit-review): SDK von Google für KI-Funktionen in Apps",
          "[CrewAI](/de/power-local-llm/crewai-review): Framework für Teams aus Agenten mit Rollen",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-fr.webp",
    "title": "Avis BAML : des fonctions IA typées avec des modèles locaux",
    "seoTitle": "Avis BAML : fonctions IA typées pour modèles locaux",
    "intro": "BAML est un langage de programmation et sa chaîne d’outils, publiés par Boundary sous Apache-2.0 pour écrire agents et prompts. La dernière version hors nightly est [0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0) du 8 décembre 2026, et le code a été modifié le 1er janvier 2027. Cet avis repose sur le [dépôt](https://github.com/BoundaryML/baml) et le [site officiel](https://boundaryml.com), lus le 2 janvier 2027 ; PromptQuorum n’a rien installé ni testé.",
    "metaDescription": "BAML est un langage open source pour agents IA : les prompts deviennent des fonctions typées appelables en TypeScript ou Python, Ollama compris.",
    "twitterDescription": "BAML : des prompts en fonctions typées, avec modèles locaux. Apache-2.0.",
    "audience": "Développeurs de fonctions ou d’agents IA.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis BAML",
    "targetKeywords": [
      "Avis BAML",
      "langage baml",
      "boundaryml",
      "baml ollama",
      "fonctions llm typées",
      "sortie structurée llm",
      "baml vs dspy",
      "baml télémétrie"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BAML transforme un prompt en fonction au type de retour déclaré.** **Du code TypeScript, Python, Go ou autre peut l’appeler.**",
    "quickAnswerTop": {
      "fr": {
        "question": "BAML fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui : il inclut un client Ollama, `openai.OllamaClient`, qui vise votre machine et ne demande pas de clé.",
        "bullets": [
          "S’exécute en local sans compte, selon son site.",
          "Outils pour macOS, Windows et Linux.",
          "Extension d’éditeur pour VS Code et Cursor."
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
        "label": "Avant d’installer BAML",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que BAML ?",
        "anchor": "what-is-baml"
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
            "text": "BAML est un langage pour écrire des appels LLM sous forme de fonctions typées."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez la réponse voulue par un type de données, et votre application reçoit une valeur de ce type."
          }
        ],
        "items": [
          "Nature : un langage pour développeurs, pas une application de chat.",
          "Outils : tests, traces et évaluations sont intégrés.",
          "Coût : langage gratuit ; le service hébergé Boundary Cloud a un palier gratuit et d’autres formules."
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
        "title": "Avant d’installer BAML",
        "content": "**Sachez ce que les outils enregistrent avant d’y mettre des données privées.**",
        "items": [
          "Statistiques d’usage : les outils en ligne de commande collectent des données anonymes ; `baml telemetry disable` ou `DO_NOT_TRACK` les désactivent, d’après le [document de télémétrie](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md).",
          "Enregistrement d’exécution : selon ce document, les versions publiées du wrapper enregistrent aussi les exécutions via un identifiant intégré, et ces deux réglages concernent les statistiques, pas cet enregistrement.",
          "Destination : selon le site, les enregistrements vont vers Boundary Cloud ou, sans cloud, dans un fichier SQLite local.",
          "Versions : le paquet `baml-py` de PyPI suit sa propre numérotation 0.22x ; vérifiez quelle documentation correspond à votre projet."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-baml",
        "title": "Qu’est-ce que BAML ?",
        "content": [
          "**BAML est un langage à la syntaxe proche de TypeScript.** Il a un typage strict et des éléments intégrés pour les appels de modèle, les outils et les tests.",
          "Il s’utilise seul ou par fonctions ajoutées à une application via un SDK généré."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": "**Une seule commande installe les outils.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "macOS / Linux",
            "Détails": "`brew install baml`"
          },
          {
            "Élément": "Windows",
            "Détails": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "Élément": "Éditeur",
            "Détails": "`baml ide install --code` pour VS Code, `--cursor` pour Cursor"
          },
          {
            "Élément": "Site web",
            "Détails": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "Élément": "Code source",
            "Détails": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "Lancez ensuite `baml init` dans le projet, comme l’indique le guide de démarrage."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**D’après l’éditeur ; non testé ici.**",
        "items": [
          "**Résultats typés :** les réponses du modèle sont converties dans vos types.",
          "**Plusieurs fournisseurs :** API hébergées et serveurs locaux utilisent la même fonction.",
          "**Tests et évaluations :** écrits près du code et lancés avec `baml test`.",
          "**Aide aux agents :** `baml skill add` installe des consignes pour agents de code."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec un client Ollama local, l’appel au modèle reste sur votre machine.** Un fournisseur hébergé reçoit le prompt envoyé.",
          "La [politique de confidentialité](https://boundaryml.com/privacy-policy) du 23 janvier 2024 désigne Gloo Chat, Inc. comme société et liste les données d’usage et de journaux collectées sur ses services."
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
            "Application": "[DSPy](/fr/power-local-llm/dspy-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence clé": "Framework Python qui optimise prompts et programmes"
          },
          {
            "Application": "[Genkit](/fr/power-local-llm/genkit-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence clé": "SDK de Google pour des fonctions IA dans les applications"
          },
          {
            "Application": "[CrewAI](/fr/power-local-llm/crewai-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence clé": "Framework pour des équipes d’agents à rôles"
          }
        ],
        "note": "Choisissez selon votre besoin. Ces outils n’ont pas été testés entre eux."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il apprendre un nouveau langage ?",
            "a": "Oui pour les fichiers BAML ; le reste de l’application garde son langage."
          },
          {
            "q": "Boundary Cloud est-il obligatoire ?",
            "a": "Non, tests et traces locales fonctionnent sans compte, selon la page des tarifs."
          },
          {
            "q": "Que couvre le palier cloud gratuit ?",
            "a": "La page des tarifs indique 1 Go de données capturées par mois."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "BAML convient aux développeurs qui veulent des réponses typées et prévisibles et acceptent un nouveau langage pour cela. Avec des prompts sensibles, vérifiez d’abord ce qui est enregistré."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[DSPy](/fr/power-local-llm/dspy-review): Framework Python qui optimise prompts et programmes",
          "[Genkit](/fr/power-local-llm/genkit-review): SDK de Google pour des fonctions IA dans les applications",
          "[CrewAI](/fr/power-local-llm/crewai-review): Framework pour des équipes d’agents à rôles",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-es.webp",
    "title": "Reseña de BAML: funciones de IA tipadas con modelos locales",
    "seoTitle": "Reseña de BAML: funciones IA tipadas y modelos locales",
    "intro": "BAML es un lenguaje de programación con sus herramientas, publicado por Boundary con licencia Apache-2.0 para escribir agentes y prompts. La última versión que no es nightly es la [0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0), del 8 de diciembre de 2026, y el código cambió por última vez el 1 de enero de 2027. Esta reseña se basa en el [repositorio](https://github.com/BoundaryML/baml) y el [sitio oficial](https://boundaryml.com), leídos el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "BAML es un lenguaje de código abierto para agentes de IA: los prompts pasan a ser funciones tipadas para TypeScript o Python, también con Ollama.",
    "twitterDescription": "BAML: prompts como funciones tipadas, con modelos locales. Apache-2.0.",
    "audience": "Desarrolladores de funciones o agentes de IA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de BAML",
    "targetKeywords": [
      "Reseña de BAML",
      "lenguaje baml",
      "boundaryml",
      "baml ollama",
      "funciones llm tipadas",
      "salida estructurada llm",
      "baml vs dspy",
      "baml telemetría"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BAML convierte un prompt en una función con un tipo de retorno declarado.** **Código en TypeScript, Python, Go y otros lenguajes puede llamarla.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿BAML funciona con modelos locales?",
        "answer": "Sí: incluye un cliente de Ollama, `openai.OllamaClient`, que apunta a tu equipo y no necesita clave.",
        "bullets": [
          "Se ejecuta en local sin cuenta, según su sitio.",
          "Herramientas para macOS, Windows y Linux.",
          "Extensión de editor para VS Code y Cursor."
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
        "label": "Antes de instalar BAML",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es BAML?",
        "anchor": "what-is-baml"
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
            "text": "BAML es un lenguaje para escribir llamadas a LLM como funciones tipadas."
          },
          {
            "type": "plain-terms",
            "text": "Describes la respuesta que quieres como un tipo de datos y tu app recibe un valor de ese tipo."
          }
        ],
        "items": [
          "Qué es: un lenguaje para desarrolladores, no una app de chat.",
          "Herramientas: pruebas, trazas y evaluaciones vienen integradas.",
          "Coste: el lenguaje es gratis; la Boundary Cloud alojada tiene un nivel gratuito y otras opciones."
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
        "title": "Antes de instalar BAML",
        "content": "**Averigua qué registran las herramientas antes de usar datos privados.**",
        "items": [
          "Estadísticas de uso: las herramientas de línea de comandos recogen datos anónimos; según el [documento de telemetría](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md), `baml telemetry disable` o `DO_NOT_TRACK` los desactivan.",
          "Grabación de ejecución: el mismo documento indica que las versiones publicadas del wrapper también graban las ejecuciones con una credencial integrada, y que esos dos ajustes afectan a las estadísticas, no a esa grabación.",
          "Destino: el sitio dice que las grabaciones van a Boundary Cloud o, sin la nube, a un archivo SQLite local.",
          "Versiones: el paquete `baml-py` de PyPI usa su propia numeración 0.22x; comprueba qué documentación corresponde a tu proyecto."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-baml",
        "title": "¿Qué es BAML?",
        "content": [
          "**BAML es un lenguaje con sintaxis parecida a TypeScript.** Tiene tipado estricto y piezas integradas para llamadas a modelos, herramientas y pruebas.",
          "Puede usarse solo o añadiendo funciones sueltas a una app mediante un SDK generado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Las herramientas se instalan con un solo comando.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "macOS / Linux",
            "Detalles": "`brew install baml`"
          },
          {
            "Elemento": "Windows",
            "Detalles": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "Elemento": "Editor",
            "Detalles": "`baml ide install --code` para VS Code, `--cursor` para Cursor"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "Después ejecuta `baml init` en tu proyecto, como indica la guía de inicio."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Según el desarrollador; no probado aquí.**",
        "items": [
          "**Resultados tipados:** las respuestas del modelo se convierten a tus tipos.",
          "**Varios proveedores:** APIs alojadas y servidores locales usan la misma función.",
          "**Pruebas y evaluaciones:** se escriben junto al código y se ejecutan con `baml test`.",
          "**Guía para agentes:** `baml skill add` instala instrucciones para agentes de código."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con un cliente Ollama local, la llamada al modelo se queda en tu equipo.** Un proveedor alojado recibe el prompt que envías.",
          "La [política de privacidad](https://boundaryml.com/privacy-policy), del 23 de enero de 2024, nombra a Gloo Chat, Inc. como empresa y enumera los datos de uso y registro que recoge en sus servicios."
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
            "App": "[DSPy](/es/power-local-llm/dspy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Framework de Python que optimiza prompts y programas"
          },
          {
            "App": "[Genkit](/es/power-local-llm/genkit-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia clave": "SDK de Google para funciones de IA en apps"
          },
          {
            "App": "[CrewAI](/es/power-local-llm/crewai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Framework para equipos de agentes con roles"
          }
        ],
        "note": "Elige según la tarea. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hay que aprender un lenguaje nuevo?",
            "a": "Sí para los archivos BAML; el resto de la app sigue en su lenguaje."
          },
          {
            "q": "¿Es obligatoria Boundary Cloud?",
            "a": "No, las pruebas y trazas locales funcionan sin cuenta, según la página de precios."
          },
          {
            "q": "¿Qué incluye el nivel gratuito en la nube?",
            "a": "La página de precios indica 1 GB de datos capturados al mes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "BAML encaja con quien quiere respuestas tipadas y predecibles y acepta un lenguaje nuevo para esa parte. Si tus prompts son sensibles, revisa antes qué se graba."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[DSPy](/es/power-local-llm/dspy-review): Framework de Python que optimiza prompts y programas",
          "[Genkit](/es/power-local-llm/genkit-review): SDK de Google para funciones de IA en apps",
          "[CrewAI](/es/power-local-llm/crewai-review): Framework para equipos de agentes con roles",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-pt.webp",
    "title": "Análise do BAML: funções de IA tipadas com modelos locais",
    "seoTitle": "Análise do BAML: funções de IA tipadas e modelos locais",
    "intro": "O BAML é uma linguagem de programação com ferramentas próprias, publicado pela Boundary sob Apache-2.0 para escrever agentes e prompts. A versão mais recente que não é nightly é a [0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0), de 8 de dezembro de 2026, e o código mudou pela última vez em 1º de janeiro de 2027. Esta análise se baseia em o [repositório](https://github.com/BoundaryML/baml) e o [site oficial](https://boundaryml.com), lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou.",
    "metaDescription": "O BAML é uma linguagem de código aberto para agentes de IA: prompts viram funções tipadas chamadas em TypeScript ou Python, também com Ollama.",
    "twitterDescription": "BAML: prompts como funções tipadas, com modelos locais. Apache-2.0.",
    "audience": "Desenvolvedores de recursos ou agentes de IA.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do BAML",
    "targetKeywords": [
      "Análise do BAML",
      "linguagem baml",
      "boundaryml",
      "baml ollama",
      "funções llm tipadas",
      "saída estruturada llm",
      "baml vs dspy",
      "baml telemetria"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O BAML transforma um prompt em uma função com tipo de retorno declarado.** **Código em TypeScript, Python, Go e outras linguagens pode chamá-la.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O BAML funciona com modelos locais?",
        "answer": "Sim: ele traz um cliente do Ollama, `openai.OllamaClient`, que aponta para o seu computador e não exige chave.",
        "bullets": [
          "Roda localmente sem conta, segundo o site.",
          "Ferramentas para macOS, Windows e Linux.",
          "Extensão de editor para VS Code e Cursor."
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
        "label": "Antes de instalar o BAML",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o BAML?",
        "anchor": "what-is-baml"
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
            "text": "O BAML é uma linguagem para escrever chamadas a LLMs como funções tipadas."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve a resposta desejada como um tipo de dados, e seu app recebe um valor desse tipo."
          }
        ],
        "items": [
          "O que é: uma linguagem para desenvolvedores, não um app de chat.",
          "Ferramentas: testes, traces e avaliações já vêm incluídos.",
          "Custo: a linguagem é grátis; a Boundary Cloud hospedada tem faixa gratuita e outras opções."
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
        "title": "Antes de instalar o BAML",
        "content": "**Saiba o que as ferramentas registram antes de usar dados privados.**",
        "items": [
          "Estatísticas de uso: as ferramentas de linha de comando coletam dados anônimos; segundo o [documento de telemetria](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md), `baml telemetry disable` ou `DO_NOT_TRACK` os desativam.",
          "Gravação de execução: o mesmo documento diz que as versões publicadas do wrapper também gravam as execuções com uma credencial embutida, e que essas duas opções afetam as estatísticas, não essa gravação.",
          "Destino: o site informa que as gravações vão para a Boundary Cloud ou, sem a nuvem, para um arquivo SQLite local.",
          "Versões: o pacote `baml-py` no PyPI tem numeração própria 0.22x; confira qual documentação vale para o seu projeto."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-baml",
        "title": "O que é o BAML?",
        "content": [
          "**O BAML é uma linguagem com sintaxe parecida com TypeScript.** Tem tipagem rigorosa e elementos próprios para chamadas de modelo, ferramentas e testes.",
          "Pode rodar sozinho ou entrar em um app existente, função por função, por um SDK gerado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Um único comando instala as ferramentas.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "macOS / Linux",
            "Detalhes": "`brew install baml`"
          },
          {
            "Item": "Windows",
            "Detalhes": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "Item": "Editor",
            "Detalhes": "`baml ide install --code` para VS Code, `--cursor` para Cursor"
          },
          {
            "Item": "Site",
            "Detalhes": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "Depois rode `baml init` no projeto, como indica o guia inicial."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Segundo o desenvolvedor; não testado aqui.**",
        "items": [
          "**Resultados tipados:** as respostas do modelo são convertidas para os seus tipos.",
          "**Vários provedores:** APIs hospedadas e servidores locais usam a mesma função.",
          "**Testes e avaliações:** escritos junto ao código e executados com `baml test`.",
          "**Guia para agentes:** `baml skill add` instala instruções para agentes de código."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com um cliente Ollama local, a chamada ao modelo fica no seu computador.** Um provedor hospedado recebe o prompt enviado.",
          "A [política de privacidade](https://boundaryml.com/privacy-policy), de 23 de janeiro de 2024, indica a Gloo Chat, Inc. como empresa e lista os dados de uso e de logs coletados nos serviços."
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
            "App": "[DSPy](/pt/power-local-llm/dspy-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Diferença principal": "Framework Python que otimiza prompts e programas"
          },
          {
            "App": "[Genkit](/pt/power-local-llm/genkit-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, Apache-2.0",
            "Diferença principal": "SDK do Google para recursos de IA em apps"
          },
          {
            "App": "[CrewAI](/pt/power-local-llm/crewai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Diferença principal": "Framework para times de agentes com papéis"
          }
        ],
        "note": "Escolha pela tarefa. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso aprender uma linguagem nova?",
            "a": "Sim para os arquivos BAML; o resto do app continua na linguagem atual."
          },
          {
            "q": "A Boundary Cloud é obrigatória?",
            "a": "Não, testes e traces locais funcionam sem conta, segundo a página de preços."
          },
          {
            "q": "Qual é a faixa gratuita na nuvem?",
            "a": "A página de preços informa 1 GB de dados capturados por mês."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O BAML serve para quem quer respostas tipadas e previsíveis e aceita uma linguagem nova para isso. Se seus prompts são sensíveis, verifique antes o que é gravado."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[DSPy](/pt/power-local-llm/dspy-review): Framework Python que otimiza prompts e programas",
          "[Genkit](/pt/power-local-llm/genkit-review): SDK do Google para recursos de IA em apps",
          "[CrewAI](/pt/power-local-llm/crewai-review): Framework para times de agentes com papéis",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-ja.webp",
    "title": "BAMLレビュー：ローカルモデルにも使える型付きAI関数",
    "seoTitle": "BAMLレビュー：型付きAI関数とローカルLLM",
    "intro": "BAMLは、AIエージェントとプロンプトを書くためにBoundaryがApache-2.0で公開する言語とツール群です。nightlyを除く最新版は2026年12月8日の[0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)で、コードの最終変更は2027年1月1日です。本記事は[リポジトリ](https://github.com/BoundaryML/baml)と[公式サイト](https://boundaryml.com)（2027年1月2日確認）に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "BAMLはAIエージェント向けのオープンソース言語。プロンプトを型付き関数にしてTypeScriptやPythonから呼び出せ、Ollamaにも対応します。",
    "twitterDescription": "BAML：プロンプトを型付き関数に。ローカルモデル対応、Apache-2.0。",
    "audience": "AI機能やエージェントを作る開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "BAMLレビュー",
    "targetKeywords": [
      "BAMLレビュー",
      "BAML 言語",
      "boundaryml",
      "BAML Ollama",
      "型付き LLM 関数",
      "構造化出力 LLM",
      "BAML DSPy 比較",
      "BAML テレメトリ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BAMLは、プロンプトを戻り値の型が決まった関数にします。****その関数はTypeScript、Python、Goなどから呼び出せます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ローカルモデルに対応していますか。",
        "answer": "対応しています。自分のPCを指すOllama用クライアント`openai.OllamaClient`があり、キーは不要です。",
        "bullets": [
          "サイトによると、アカウントなしで手元で動きます。",
          "macOS、Windows、Linux向けです。",
          "VS CodeとCursorの拡張機能があります。"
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
        "label": "BAMLを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "BAMLとは",
        "anchor": "what-is-baml"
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
            "text": "BAMLは、LLMの呼び出しを型付き関数として書く言語です。"
          },
          {
            "type": "plain-terms",
            "text": "欲しい答えをデータ型で定義すると、アプリはその型の値を受け取ります。"
          }
        ],
        "items": [
          "種類：チャットアプリではなく開発者向けの言語です。",
          "機能：テスト、トレース、評価がツールに組み込まれています。",
          "費用：言語は無料で、ホスト型のBoundary Cloudには無料枠などがあります。"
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
        "title": "BAMLを入れる前に",
        "content": "**非公開データを扱う前に、ツールが何を記録するか確認してください。**",
        "items": [
          "利用統計：コマンドラインツールは匿名の統計を集めます。[テレメトリ文書](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)によると、`baml telemetry disable`か`DO_NOT_TRACK`で停止できます。",
          "実行記録：同じ文書は、公開版のラッパーが内蔵の認証情報で実行内容も記録し、上の二つの設定は統計向けでこの記録は対象外だと説明しています。",
          "記録の送り先：サイトによるとBoundary Cloud、クラウドを使わない場合は手元のSQLiteファイルです。",
          "版：PyPIの`baml-py`は0.22x系の別の番号です。使うドキュメントを確認してください。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-baml",
        "title": "BAMLとは",
        "content": [
          "**BAMLはTypeScriptに似た書き方の言語です。**厳密な型と、モデル呼び出し、ツール、テストを記述する仕組みを持ちます。",
          "単独で動かすことも、生成されたSDKで既存アプリに関数を足すこともできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**ツールは一つのコマンドで入ります。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "macOS / Linux",
            "内容": "`brew install baml`"
          },
          {
            "項目": "Windows",
            "内容": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "項目": "エディタ",
            "内容": "`baml ide install --code`（VS Code用。Cursorは`--cursor`）"
          },
          {
            "項目": "公式サイト",
            "内容": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "項目": "ソースコード",
            "内容": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "その後、クイックスタートの手順でプロジェクト内で`baml init`を実行します。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**開発元の説明です。当サイトでは試していません。**",
        "items": [
          "**型付きの結果：**モデルの答えを定義した型に変換します。",
          "**複数の提供元：**ホストAPIもローカルサーバーも同じ関数で使えます。",
          "**テストと評価：**コードと並べて書き、`baml test`で実行します。",
          "**エージェント向け：**`baml skill add`でコーディングエージェント用の指示を導入します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルのOllamaクライアントなら、モデル呼び出しは手元にとどまります。**ホスト型の提供元には送ったプロンプトが届きます。",
          "2024年1月23日付の[プライバシーポリシー](https://boundaryml.com/privacy-policy)は運営会社をGloo Chat, Inc.とし、サービスで収集する利用データとログを挙げています。"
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
            "アプリ": "[DSPy](/ja/power-local-llm/dspy-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "プロンプトとプログラムを最適化するPythonフレームワーク"
          },
          {
            "アプリ": "[Genkit](/ja/power-local-llm/genkit-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料、Apache-2.0",
            "主な違い": "アプリにAI機能を組み込むGoogleのSDK"
          },
          {
            "アプリ": "[CrewAI](/ja/power-local-llm/crewai-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格 / ライセンス": "無料、MIT",
            "主な違い": "役割を持つエージェントチームのフレームワーク"
          }
        ],
        "note": "用途に合わせて選んでください。これらを比較テストしたわけではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "新しい言語を学ぶ必要はありますか。",
            "a": "BAMLファイルの分は必要です。アプリの他の部分は今の言語のままです。"
          },
          {
            "q": "Boundary Cloudは必須ですか。",
            "a": "必須ではありません。料金ページによると、テストと手元のトレースはアカウントなしで使えます。"
          },
          {
            "q": "クラウドの無料枠はどのくらいですか。",
            "a": "料金ページでは、取得データが月1GBとされています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "BAMLは、型の決まった安定した答えが欲しく、そのために新しい言語を取り入れられる開発者に向いています。機密性の高いプロンプトを扱う場合は、先に記録の挙動を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[DSPy](/ja/power-local-llm/dspy-review)：プロンプトとプログラムを最適化するPythonフレームワーク",
          "[Genkit](/ja/power-local-llm/genkit-review)：アプリにAI機能を組み込むGoogleのSDK",
          "[CrewAI](/ja/power-local-llm/crewai-review)：役割を持つエージェントチームのフレームワーク",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-zh.webp",
    "title": "BAML 解读：支持本地模型的类型化 AI 函数",
    "seoTitle": "BAML 解读：类型化 AI 函数与本地大模型支持",
    "intro": "BAML 是 Boundary 以 Apache-2.0 发布的编程语言与工具链，用于编写 AI 智能体和提示词。除每日构建外的最新版本是 2026年12月8日的 [0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)，代码最近改动于 2027年1月1日。本文依据[代码仓库](https://github.com/BoundaryML/baml)与[官网](https://boundaryml.com)（2027年1月2日查阅）；PromptQuorum 未安装或测试过。",
    "metaDescription": "BAML 是面向 AI 智能体的开源语言：提示词写成带类型的函数，可从 TypeScript 或 Python 调用，也支持本地 Ollama 模型。",
    "twitterDescription": "BAML：把提示词写成类型化函数，支持本地模型。Apache-2.0。",
    "audience": "开发 AI 功能或智能体的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "BAML 评测解读",
    "targetKeywords": [
      "BAML 评测解读",
      "BAML 语言",
      "boundaryml",
      "BAML Ollama",
      "类型化 LLM 函数",
      "LLM 结构化输出",
      "BAML 与 DSPy",
      "BAML 遥测"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BAML 把提示词变成声明了返回类型的函数。****TypeScript、Python、Go 等语言的代码都能调用它。**",
    "quickAnswerTop": {
      "zh": {
        "question": "BAML 支持本地模型吗？",
        "answer": "支持。它自带指向本机的 Ollama 客户端 `openai.OllamaClient`，不需要密钥。",
        "bullets": [
          "官网称无需账号即可本地运行。",
          "工具链支持 macOS、Windows 和 Linux。",
          "提供 VS Code 和 Cursor 编辑器扩展。"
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
        "label": "安装 BAML 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "BAML 是什么？",
        "anchor": "what-is-baml"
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
            "text": "BAML 是把大模型调用写成类型化函数的语言。"
          },
          {
            "type": "plain-terms",
            "text": "你用数据类型描述想要的答案，应用拿到的就是该类型的值。"
          }
        ],
        "items": [
          "定位：面向开发者的语言，不是聊天应用。",
          "工具：测试、追踪和评测内置于工具链。",
          "费用：语言免费；托管的 Boundary Cloud 有免费额度及其他方案。"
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
        "title": "安装 BAML 之前",
        "content": "**处理私密数据前，先弄清工具会记录什么。**",
        "items": [
          "使用统计：命令行工具会收集匿名统计；据[遥测说明](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)，`baml telemetry disable` 或 `DO_NOT_TRACK` 可关闭。",
          "运行记录：同一文档称，正式版 wrapper 还会用内置凭据记录程序运行，上述两个开关针对统计，不涵盖这项记录。",
          "记录去向：官网称发送到 Boundary Cloud；不用云服务时存入本地 SQLite 文件。",
          "版本：PyPI 上的 `baml-py` 采用独立的 0.22x 版本号，请确认项目对应哪套文档。"
        ],
        "note": "查阅于 2027年1月2日。"
      },
      "overview": {
        "id": "what-is-baml",
        "title": "BAML 是什么？",
        "content": [
          "**BAML 是语法接近 TypeScript 的语言。**它有严格的类型系统，内置描述模型调用、工具和测试的方式。",
          "可以单独运行，也可以通过生成的 SDK 把个别函数接入现有应用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**一条命令即可安装工具链。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "macOS / Linux",
            "详情": "`brew install baml`"
          },
          {
            "项目": "Windows",
            "详情": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "项目": "编辑器",
            "详情": "`baml ide install --code`（VS Code；Cursor 用 `--cursor`）"
          },
          {
            "项目": "官网",
            "详情": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "项目": "源代码",
            "详情": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "然后按快速入门在项目中运行 `baml init`。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**来自开发方资料，本站未测试。**",
        "items": [
          "**类型化结果：**模型回答会解析成你声明的类型。",
          "**多种服务商：**云端 API 和本地服务器用同一个函数。",
          "**测试与评测：**和代码写在一起，用 `baml test` 运行。",
          "**智能体指引：**`baml skill add` 为编程智能体安装说明。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**使用本地 Ollama 客户端时，模型调用留在本机。**云端服务商会收到你发送的提示词。",
          "日期为 2024年1月23日的[隐私政策](https://boundaryml.com/privacy-policy)写明运营公司为 Gloo Chat, Inc.，并列出其服务收集的使用与日志数据。"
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
            "应用": "[DSPy](/zh/power-local-llm/dspy-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费、MIT",
            "主要区别": "优化提示词与程序的 Python 框架"
          },
          {
            "应用": "[Genkit](/zh/power-local-llm/genkit-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费、Apache-2.0",
            "主要区别": "Google 为应用加入 AI 功能的 SDK"
          },
          {
            "应用": "[CrewAI](/zh/power-local-llm/crewai-review)",
            "平台": "macOS, Windows, Linux",
            "价格 / 许可证": "免费、MIT",
            "主要区别": "角色型智能体团队框架"
          }
        ],
        "note": "请按实际任务选择。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要学一门新语言吗？",
            "a": "BAML 文件部分需要；应用其余代码仍用原语言。"
          },
          {
            "q": "必须使用 Boundary Cloud 吗？",
            "a": "不必。价格页称测试和本地追踪无需账号。"
          },
          {
            "q": "云端免费额度是多少？",
            "a": "价格页写明每月 1 GB 采集数据。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "BAML 适合想从模型得到可预期的类型化结果、且愿意为此引入一门新语言的开发者。提示词敏感时，请先确认记录行为。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[DSPy](/zh/power-local-llm/dspy-review)：优化提示词与程序的 Python 框架",
          "[Genkit](/zh/power-local-llm/genkit-review)：Google 为应用加入 AI 功能的 SDK",
          "[CrewAI](/zh/power-local-llm/crewai-review)：角色型智能体团队框架",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-ar.webp",
    "title": "مراجعة BAML: دوال ذكاء اصطناعي محددة الأنواع محليًا",
    "seoTitle": "مراجعة BAML: دوال ذكية محددة الأنواع ونماذج محلية",
    "intro": "BAML لغة برمجة مع أدواتها، تنشرها Boundary برخصة Apache-2.0 لكتابة الوكلاء والموجّهات. أحدث إصدار غير ليلي هو [0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0) بتاريخ 8 ديسمبر 2026، وآخر تغيير للشيفرة في 1 يناير 2027. يستند هذا العرض إلى [المستودع](https://github.com/BoundaryML/baml) و[الموقع الرسمي](https://boundaryml.com)، وقد قُرئت في 2 يناير 2027؛ ولم تثبّته PromptQuorum أو تختبره.",
    "metaDescription": "BAML لغة مفتوحة المصدر لوكلاء الذكاء الاصطناعي، تحوّل الموجّهات إلى دوال محددة الأنواع يستدعيها TypeScript أو Python، وتدعم Ollama المحلي.",
    "twitterDescription": "BAML: الموجّهات دوال محددة الأنواع، مع دعم النماذج المحلية. Apache-2.0.",
    "audience": "المطورون الذين يبنون ميزات أو وكلاء ذكاء اصطناعي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة BAML",
    "targetKeywords": [
      "مراجعة BAML",
      "لغة BAML",
      "boundaryml",
      "BAML Ollama",
      "دوال LLM محددة الأنواع",
      "المخرجات المنظمة",
      "BAML مقابل DSPy",
      "قياسات BAML"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**تحوّل BAML الموجّه إلى دالة ذات نوع إرجاع معلن.** **ويمكن استدعاؤها من TypeScript وPython وGo وغيرها.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تعمل BAML مع النماذج المحلية؟",
        "answer": "نعم، ففيها عميل Ollama باسم `openai.OllamaClient` يشير إلى جهازك ولا يحتاج مفتاحًا.",
        "bullets": [
          "تعمل محليًا دون حساب وفق موقعها.",
          "أدوات لأنظمة macOS وWindows وLinux.",
          "إضافة لمحرري VS Code وCursor."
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
        "label": "قبل تثبيت BAML",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو BAML؟",
        "anchor": "what-is-baml"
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
            "text": "BAML لغة لكتابة استدعاءات LLM على هيئة دوال محددة الأنواع."
          },
          {
            "type": "plain-terms",
            "text": "تصف الإجابة المطلوبة كنوع بيانات فيستلم تطبيقك قيمة من هذا النوع."
          }
        ],
        "items": [
          "طبيعتها: لغة للمطورين وليست تطبيق محادثة.",
          "الأدوات: الاختبارات والتتبع والتقييم مدمجة.",
          "التكلفة: اللغة مجانية، وللخدمة المستضافة Boundary Cloud حصة مجانية وخيارات أخرى."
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
        "title": "قبل تثبيت BAML",
        "content": "**اعرف ما تسجله الأدوات قبل استخدام بيانات خاصة.**",
        "items": [
          "إحصاءات الاستخدام: تجمع أدوات سطر الأوامر بيانات مجهولة، ويوقفها `baml telemetry disable` أو `DO_NOT_TRACK` وفق [وثيقة القياسات](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md).",
          "تسجيل التشغيل: تذكر الوثيقة نفسها أن إصدارات wrapper المنشورة تسجل تشغيل البرامج باعتماد مدمج، وأن هذين الخيارين يخصان الإحصاءات لا هذا التسجيل.",
          "وجهة التسجيلات: يقول الموقع إنها تُرسل إلى Boundary Cloud، أو تُحفظ في ملف SQLite محلي دون السحابة.",
          "الإصدارات: لحزمة `baml-py` على PyPI ترقيم خاص 0.22x، فتأكد من التوثيق المناسب لمشروعك."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-baml",
        "title": "ما هو BAML؟",
        "content": [
          "**BAML لغة بصياغة تشبه TypeScript.** لها نظام أنواع صارم وأدوات مدمجة لوصف استدعاءات النماذج والأدوات والاختبارات.",
          "تعمل وحدها، أو تضيف دوال منفردة إلى تطبيق قائم عبر SDK مولَّد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**أمر واحد يثبّت الأدوات.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "macOS / Linux",
            "التفاصيل": "`brew install baml`"
          },
          {
            "البند": "Windows",
            "التفاصيل": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "البند": "المحرر",
            "التفاصيل": "`baml ide install --code` لمحرر VS Code، و`--cursor` لمحرر Cursor"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "ثم شغّل `baml init` داخل مشروعك كما يوضح دليل البدء."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**من مواد الجهة المطوِّرة، ولم نختبرها.**",
        "items": [
          "**نتائج محددة الأنواع:** تُحوَّل إجابات النموذج إلى أنواعك.",
          "**مزوّدون متعددون:** تستخدم الواجهات المستضافة والخوادم المحلية الدالة نفسها.",
          "**الاختبارات والتقييم:** تُكتب بجوار الشيفرة وتُشغَّل بـ `baml test`.",
          "**إرشاد الوكلاء:** يثبّت `baml skill add` تعليمات لوكلاء البرمجة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**مع عميل Ollama المحلي يبقى استدعاء النموذج على جهازك.** أما المزوّد المستضاف فيستلم الموجّه الذي ترسله.",
          "تسمّي [سياسة الخصوصية](https://boundaryml.com/privacy-policy) المؤرخة 23 يناير 2024 شركة Gloo Chat, Inc.، وتسرد بيانات الاستخدام والسجلات التي تُجمع في خدماتها."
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
            "التطبيق": "[DSPy](/ar/power-local-llm/dspy-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني, MIT",
            "الفرق الأساسي": "إطار Python يحسّن الموجّهات والبرامج"
          },
          {
            "التطبيق": "[Genkit](/ar/power-local-llm/genkit-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني, Apache-2.0",
            "الفرق الأساسي": "SDK من Google لميزات الذكاء الاصطناعي في التطبيقات"
          },
          {
            "التطبيق": "[CrewAI](/ar/power-local-llm/crewai-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني, MIT",
            "الفرق الأساسي": "إطار لفرق وكلاء قائمين على الأدوار"
          }
        ],
        "note": "اختر حسب المهمة المطلوبة. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يجب تعلم لغة جديدة؟",
            "a": "نعم لملفات BAML، ويبقى باقي تطبيقك بلغته الحالية."
          },
          {
            "q": "هل Boundary Cloud إلزامية؟",
            "a": "لا، تعمل الاختبارات والتتبع المحلي دون حساب وفق صفحة الأسعار."
          },
          {
            "q": "ما حجم الحصة السحابية المجانية؟",
            "a": "تذكر صفحة الأسعار 1 GB من البيانات الملتقطة شهريًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب BAML المطورين الذين يريدون إجابات متوقعة محددة الأنواع ويقبلون لغة جديدة لأجلها. إن كانت موجّهاتك حساسة فتحقق أولًا من سلوك التسجيل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[DSPy](/ar/power-local-llm/dspy-review): إطار Python يحسّن الموجّهات والبرامج",
          "[Genkit](/ar/power-local-llm/genkit-review): SDK من Google لميزات الذكاء الاصطناعي في التطبيقات",
          "[CrewAI](/ar/power-local-llm/crewai-review): إطار لفرق وكلاء قائمين على الأدوار",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://boundaryml.com",
    "nugget": {
      "angle": "prompts written as typed functions that other languages can call",
      "fact": "BAML is a programming language in which LLM calls are typed functions, with generated SDKs for TypeScript, Python and other languages, and an Ollama client that needs no credential.",
      "sourceUrl": "https://github.com/BoundaryML/baml",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/baml-review-hero-ko.webp",
    "title": "BAML 리뷰: 로컬 모델로도 쓰는 타입 지정 AI 함수",
    "seoTitle": "BAML 리뷰: 타입 지정 AI 함수와 로컬 모델",
    "intro": "BAML은 AI 에이전트와 프롬프트를 작성하기 위해 Boundary가 Apache-2.0으로 공개한 프로그래밍 언어와 도구 모음입니다. nightly를 제외한 최신 버전은 2026년 12월 8일의 [0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)이며, 코드는 2027년 1월 1일에 마지막으로 바뀌었습니다. 이 글은 [저장소](https://github.com/BoundaryML/baml)와 [공식 사이트](https://boundaryml.com)(2027년 1월 2일 확인)을 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "BAML은 AI 에이전트용 오픈소스 언어입니다. 프롬프트를 타입이 정해진 함수로 만들어 TypeScript나 Python에서 호출하며 Ollama도 지원합니다.",
    "twitterDescription": "BAML: 프롬프트를 타입 지정 함수로. 로컬 모델 지원, Apache-2.0.",
    "audience": "AI 기능이나 에이전트를 만드는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "BAML 리뷰",
    "targetKeywords": [
      "BAML 리뷰",
      "BAML 언어",
      "boundaryml",
      "BAML Ollama",
      "타입 지정 LLM 함수",
      "LLM 구조화 출력",
      "BAML DSPy 비교",
      "BAML 텔레메트리"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**BAML은 프롬프트를 반환 타입이 선언된 함수로 만듭니다.** **TypeScript, Python, Go 등의 코드에서 이 함수를 호출합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "BAML은 로컬 모델을 지원합니까?",
        "answer": "지원합니다. 내 컴퓨터를 가리키는 Ollama 클라이언트 `openai.OllamaClient`가 있으며 키가 필요 없습니다.",
        "bullets": [
          "사이트에 따르면 계정 없이 로컬에서 실행됩니다.",
          "macOS, Windows, Linux용 도구를 제공합니다.",
          "VS Code와 Cursor용 확장이 있습니다."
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
        "label": "BAML 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "BAML란?",
        "anchor": "what-is-baml"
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
            "text": "BAML은 LLM 호출을 타입 지정 함수로 작성하는 언어입니다."
          },
          {
            "type": "plain-terms",
            "text": "원하는 답을 데이터 타입으로 정의하면 앱은 그 타입의 값을 돌려받습니다."
          }
        ],
        "items": [
          "성격: 채팅 앱이 아니라 개발자용 언어입니다.",
          "도구: 테스트, 트레이스, 평가가 내장되어 있습니다.",
          "비용: 언어는 무료이며, 호스팅 서비스 Boundary Cloud에는 무료 구간 등이 있습니다."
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
        "title": "BAML 설치 전에",
        "content": "**비공개 데이터를 쓰기 전에 도구가 무엇을 기록하는지 확인하십시오.**",
        "items": [
          "사용 통계: 명령줄 도구는 익명 통계를 수집하며, [텔레메트리 문서](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)에 따르면 `baml telemetry disable` 또는 `DO_NOT_TRACK`으로 끌 수 있습니다.",
          "실행 기록: 같은 문서는 정식 배포 wrapper가 내장 자격 증명으로 프로그램 실행도 기록하며, 위 두 설정은 통계에 적용되고 이 기록에는 적용되지 않는다고 설명합니다.",
          "기록 저장 위치: 사이트에 따르면 Boundary Cloud로 보내지고, 클라우드를 쓰지 않으면 로컬 SQLite 파일에 저장됩니다.",
          "버전: PyPI의 `baml-py`는 0.22x의 별도 번호를 쓰므로 프로젝트에 맞는 문서를 확인하십시오."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-baml",
        "title": "BAML란?",
        "content": [
          "**BAML은 TypeScript와 비슷한 문법의 언어입니다.** 엄격한 타입 체계와 모델 호출, 도구, 테스트를 기술하는 기능이 있습니다.",
          "단독으로 실행하거나 생성된 SDK로 기존 앱에 함수를 하나씩 붙일 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드와 설치",
        "content": "**명령 하나로 도구를 설치합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "macOS / Linux",
            "내용": "`brew install baml`"
          },
          {
            "항목": "Windows",
            "내용": "PowerShell: `irm https://pkg.boundaryml.com/install.ps1 | iex`"
          },
          {
            "항목": "편집기",
            "내용": "`baml ide install --code` (VS Code용, Cursor는 `--cursor`)"
          },
          {
            "항목": "웹사이트",
            "내용": "[boundaryml.com](https://boundaryml.com)"
          },
          {
            "항목": "소스 코드",
            "내용": "[BoundaryML/baml](https://github.com/BoundaryML/baml), Apache-2.0"
          }
        ],
        "note": "그다음 빠른 시작 안내대로 프로젝트에서 `baml init`을 실행합니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**개발사 자료의 내용이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**타입 지정 결과:** 모델 답변을 선언한 타입으로 변환합니다.",
          "**여러 제공자:** 호스팅 API와 로컬 서버가 같은 함수를 씁니다.",
          "**테스트와 평가:** 코드 옆에 작성하고 `baml test`로 실행합니다.",
          "**에이전트 안내:** `baml skill add`가 코딩 에이전트용 지침을 설치합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 Ollama 클라이언트를 쓰면 모델 호출은 내 컴퓨터에 머뭅니다.** 호스팅 제공자는 보낸 프롬프트를 받습니다.",
          "2024년 1월 23일자 [개인정보 처리방침](https://boundaryml.com/privacy-policy)은 회사를 Gloo Chat, Inc.로 밝히고 서비스에서 수집하는 사용·로그 데이터를 나열합니다."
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
            "앱": "[DSPy](/ko/power-local-llm/dspy-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "핵심 차이": "프롬프트와 프로그램을 최적화하는 Python 프레임워크"
          },
          {
            "앱": "[Genkit](/ko/power-local-llm/genkit-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, Apache-2.0",
            "핵심 차이": "앱에 AI 기능을 넣는 Google의 SDK"
          },
          {
            "앱": "[CrewAI](/ko/power-local-llm/crewai-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "핵심 차이": "역할 기반 에이전트 팀 프레임워크"
          }
        ],
        "note": "필요한 작업에 맞춰 고르십시오. 이 도구들은 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "새 언어를 배워야 합니까?",
            "a": "BAML 파일에는 필요합니다. 나머지 앱은 지금 언어 그대로입니다."
          },
          {
            "q": "Boundary Cloud가 필수입니까?",
            "a": "아닙니다. 가격 페이지에 따르면 테스트와 로컬 트레이스는 계정 없이 됩니다."
          },
          {
            "q": "클라우드 무료 구간은 얼마입니까?",
            "a": "가격 페이지는 월 1GB의 수집 데이터를 명시합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "BAML은 타입이 정해진 예측 가능한 답이 필요하고 이를 위해 새 언어를 받아들일 수 있는 개발자에게 맞습니다. 민감한 프롬프트를 쓴다면 기록 동작부터 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/BoundaryML/baml)",
          "[Release 0.28.0](https://github.com/BoundaryML/baml/releases/tag/baml-language-0.28.0)",
          "[TELEMETRY.md](https://github.com/BoundaryML/baml/blob/main/TELEMETRY.md)",
          "[Quickstart](https://boundaryml.com/quickstart)",
          "[Pricing](https://boundaryml.com/pricing)",
          "[Privacy policy](https://boundaryml.com/privacy-policy)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[DSPy](/ko/power-local-llm/dspy-review): 프롬프트와 프로그램을 최적화하는 Python 프레임워크",
          "[Genkit](/ko/power-local-llm/genkit-review): 앱에 AI 기능을 넣는 Google의 SDK",
          "[CrewAI](/ko/power-local-llm/crewai-review): 역할 기반 에이전트 팀 프레임워크",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
