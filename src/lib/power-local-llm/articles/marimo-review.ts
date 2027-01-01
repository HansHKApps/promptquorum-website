// marimo Review: reactive Python notebook with local-model AI
// Slug: marimo-review
// Sources (read 2026-12-25, no hands-on testing): marimo.io (+ about, CoreWeave post, terms), repository docs
// (ai_completion, llm_providers, installation, security, mcp), LICENSE, GitHub releases and commits.
// Release 0.26.1 (2026-12-03), last substantive commit 2026-12-30 (re-checked 2027-01-01). No prices stated anywhere on the page.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "originalSource": "https://marimo.io",
    "nugget": {
      "angle": "reactive notebooks saved as plain .py files",
      "fact": "The README says marimo notebooks are stored as pure Python, run as scripts, deploy as web apps and rerun dependent cells automatically.",
      "sourceUrl": "https://github.com/marimo-team/marimo#readme",
      "readDate": "2027-01-01"
    },
    "title": "marimo Review: Reactive Python Notebooks Saved as .py Files",
    "seoTitle": "marimo Review: Reactive Notebooks Saved as .py Files",
    "intro": "marimo is an open-source reactive notebook for Python. Its editor has AI chat and code completion that can talk to local models through Ollama or LM Studio. This review covers installation, setup, hardware, local models, common mistakes and alternatives.",
    "metaDescription": "marimo runs Python notebook cells reactively, saves them as .py files and can use Ollama or LM Studio. Setup, hardware, usage, limits and alternatives.",
    "twitterDescription": "marimo runs Python notebook cells reactively, saves them as .py files and can use Ollama or LM Studio. Setup, hardware, usage, limits and alternatives.",
    "audience": "Python and data users who want to know how marimo works with local AI models, what its AI chat is allowed to do and who is behind it.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "marimo review",
    "targetKeywords": [
      "marimo review",
      "marimo notebook ollama",
      "marimo local llm",
      "marimo ai assistant",
      "marimo vs jupyter",
      "reactive python notebook"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**marimo is a free, Apache-2.0 Python notebook that reruns dependent cells for you and saves each notebook as a plain .py file that works with Git.** The same file runs as a script or a web app, and the editor's AI features can use a local model through Ollama or LM Studio.",
    "quickAnswerTop": {
      "en": {
        "question": "Can marimo use a local AI model?",
        "answer": "Yes. The documentation describes Ollama and LM Studio setups: you point marimo at the local server and name a model for chat, editing and autocomplete.",
        "bullets": [
          "Install with one command: pip install marimo.",
          "AI features are optional and can be switched off in the configuration.",
          "The notebook also exports to WebAssembly pages and runs as a script or web app."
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
        "label": "What Is marimo?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Setup Step by Step",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Running It With Local AI",
        "anchor": "local-ai-setup"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "marimo is a reactive Python notebook with optional AI assistance that can run on a local model."
          },
          {
            "type": "plain-terms",
            "text": "You write Python in cells; when you change one, the cells that depend on it update. An assistant can help write the code, using a model on your own computer if you set it up."
          }
        ],
        "items": [
          "Version 0.26.1 was released on 3 December 2026; the latest code commits we checked are from 30 December 2026.",
          "Local AI: Ollama and LM Studio are documented; hosted providers work too.",
          "One .py file works as a notebook, a script or a web app.",
          "Maker: Marimo Inc., which announced in October 2025 that it was joining CoreWeave."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum did not test marimo hands-on; statements come from the maker's website, documentation and GitHub."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Full access.** The chat panel offers Read only, Suggest edits and Full access. The docs warn that Full access can execute arbitrary Python and change cells and runtime state without review, and that such changes can be destructive.",
          "**Trusting projects.** Running cells runs code. The security docs also say project files can change configuration and install code, so open only projects you trust.",
          "**Serving apps.** With marimo run, a notebook becomes a web app; token authentication has to be set with flags or middleware.",
          "**Privacy policy.** The [terms](https://marimo.io/pages/legal/terms) of Marimo Inc. link to [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)'s privacy policy, not a separate marimo one."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is marimo?",
        "content": [
          "**marimo is a notebook where running or changing one cell updates the cells that depend on it, so code and outputs stay consistent.** It is written in Python, has built-in SQL cells and saves notebooks as ordinary .py files that work with Git.",
          "The maker is Marimo Inc. The current release is [version 0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) of 3 December 2026, and the latest code commits we checked are dated 30 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**marimo is free and open source; you install it from a terminal into a Python environment (Python 3.11 or newer).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Install",
            "How to get it": "pip install marimo (also uv, Pixi or conda)"
          },
          {
            "Option": "AI extras",
            "How to get it": "pip install \"marimo[recommended]\""
          },
          {
            "Option": "Editor plugins",
            "How to get it": "Extensions for VS Code and PyCharm"
          },
          {
            "Option": "Website",
            "How to get it": "[marimo.io](https://marimo.io)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "Linked from the terms: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)"
          }
        ],
        "note": "No desktop installer is attached to the release; a terminal is needed."
      },
      "setup": {
        "id": "setup",
        "title": "Setup Step by Step",
        "content": [
          "**Install marimo into a Python environment, then open the editor.**"
        ],
        "numberedItems": [
          "Use Python 3.11 or newer, ideally in a virtual environment.",
          "Run `pip install marimo`, or `pip install \"marimo[recommended]\"` to include the recommended extras.",
          "Run `marimo tutorial intro` to open a first notebook.",
          "Create your own with `marimo edit notebook.py`.",
          "For local AI, start Ollama or LM Studio and enter the provider and model in the notebook settings."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**marimo runs in Python, so your data and any local model set the hardware need.**"
        ],
        "items": [
          "**Software:** Python 3.11 or newer.",
          "**Systems:** Windows, macOS and Linux.",
          "**Local models:** memory and GPU needs come from the model you serve in Ollama or LM Studio; the marimo pages listed under Sources give no minimum for marimo itself."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Running It With Local AI",
        "content": [
          "**Connect a provider in the notebook settings or in marimo.toml.** Models are written as provider/model, with separate settings for chat, cell editing and autocomplete.",
          "For Ollama, install the openai package, pull a model, and set the base URL to http://127.0.0.1:11434/v1; the docs warn that leaving out /v1 causes 404 errors. For LM Studio, the documented base URL is http://127.0.0.1:1234/v1."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Explore data.** Load a table and change a filter slider; dependent cells update.",
          "**Query with SQL.** Write a SQL cell against a dataframe or database.",
          "**Ship an app.** Run `marimo run notebook.py` to serve the notebook as a web app.",
          "**Batch run.** Execute the same file with `python notebook.py`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Defining a name twice.** Each global variable may be defined by only one cell ([reactivity guide](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Mutating across cells.** marimo does not track mutations, so change a dataframe or list in the cell that defines it ([guide](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Leaving out /v1.** The Ollama base URL is `http://127.0.0.1:11434/v1`; without /v1 the docs report 404 errors.",
          "**Leaving Full access on.** The [docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) warn it can run code and change cells without review."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Data and research users** who want reproducible notebooks in plain Python files.",
          "**Teams using Git** that are tired of merge conflicts in JSON notebooks.",
          "**Local AI users** who are willing to configure a model server and to keep the AI on Read only or Suggest edits for anything important."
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
            "App": "[Zed](/power-local-llm/zed-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "GPL-3.0 / Apache-2.0",
            "Key difference": "A general code editor with native Ollama and LM Studio support, not a notebook"
          },
          {
            "App": "[dux](/power-local-llm/dux-review)",
            "Platforms": "Mac, Windows",
            "License": "MIT",
            "Key difference": "Ask questions about CSV, Parquet or Excel files with a local model"
          },
          {
            "App": "[Chat2DB](/power-local-llm/chat2db-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "Source-available",
            "Key difference": "A database client and SQL workspace with an AI assistant"
          }
        ],
        "note": "Check each app's own page for current platforms and license."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is marimo free?",
            "a": "Yes, the notebook is Apache-2.0 open source. The maker also runs a hosted service called molab, which this review does not cover."
          },
          {
            "q": "Can I turn the AI features off?",
            "a": "Yes. The documentation shows setting enabled = false under [ai] and copilot = false under [completion]."
          },
          {
            "q": "Does marimo support MCP?",
            "a": "The docs describe MCP server and client support and mark it experimental."
          },
          {
            "q": "Can I use GitHub Copilot?",
            "a": "Yes, it is supported natively and needs Node.js, but that sends code to a hosted service rather than a local model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "marimo suits people who want a notebook that behaves like real Python code and can get AI help from a model on their own machine. The local setup takes a few manual steps, and the Full access mode deserves care: use it only where running unreviewed code is acceptable."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[marimo.io](https://marimo.io) — product description, read 25 December 2026.",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — chat modes and the Full access warning.",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — Ollama and LM Studio configuration.",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — trust model and authentication.",
          "[marimo terms](https://marimo.io/pages/legal/terms) — operator name, governing law and privacy link.",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — version and date.",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme) — notebook format and features.",
          "[reactivity guide](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md) — cell rules."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Zed Review](/power-local-llm/zed-review) — a code editor that works with local models.",
          "[dux Review](/power-local-llm/dux-review) — local AI answers about your data files.",
          "[Chat2DB Review](/power-local-llm/chat2db-review) — a database client with AI help.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "marimo Review: Reactive Python Notebooks Saved as .py Files",
      "description": "marimo runs Python notebook cells reactively, saves them as .py files and can use Ollama or LM Studio. Setup, hardware, usage, limits and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/marimo-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Python and data users who want to know how marimo works with local AI models, what its AI chat is allowed to do and who is behind it."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/marimo-review"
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
          "name": "marimo Review: Reactive Python Notebook With Local AI",
          "item": "https://www.promptquorum.com/power-local-llm/marimo-review"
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
    "theme": "Coding Assistants",
    "title": "marimo Rezension: reaktive Python-Notebooks als .py-Dateien",
    "seoTitle": "marimo Rezension: reaktive Notebooks als .py-Dateien",
    "intro": "marimo ist ein quelloffenes, reaktives Notebook für Python. Sein Editor bietet KI-Chat und Code-Vervollständigung, die lokale Modelle über Ollama oder LM Studio ansprechen können. Diese Rezension behandelt Installation, Einrichtung, Hardware, lokale Modelle, typische Fehler und Alternativen.",
    "metaDescription": "marimo führt Python-Notebookzellen reaktiv aus, speichert sie als .py-Dateien und kann Ollama oder LM Studio nutzen. Einrichtung, Hardware, Alternativen.",
    "twitterDescription": "marimo führt Python-Notebookzellen reaktiv aus, speichert sie als .py-Dateien und kann Ollama oder LM Studio nutzen. Einrichtung, Hardware, Alternativen.",
    "audience": "Python- und Datenanwender, die wissen möchten, wie marimo mit lokaler KI arbeitet, was der KI-Chat darf und wer dahintersteht.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "marimo test",
    "targetKeywords": [
      "marimo test",
      "marimo notebook ollama",
      "marimo lokale llm",
      "marimo ki assistent",
      "marimo vs jupyter",
      "reaktives python notebook"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**marimo ist ein kostenloses Python-Notebook unter Apache-2.0, das abhängige Zellen selbst neu ausführt und jedes Notebook als normale, Git-taugliche .py-Datei speichert.** Dieselbe Datei läuft als Skript oder Web-App, und die KI-Funktionen des Editors können ein lokales Modell über Ollama oder LM Studio nutzen.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann marimo ein lokales KI-Modell nutzen?",
        "answer": "Ja. Die Dokumentation beschreibt die Einrichtung mit Ollama und LM Studio: Sie verweisen marimo auf den lokalen Server und nennen je ein Modell für Chat, Bearbeitung und Vervollständigung.",
        "bullets": [
          "Installation mit einem Befehl: pip install marimo.",
          "Die KI-Funktionen sind optional und lassen sich in der Konfiguration abschalten.",
          "Das Notebook lässt sich auch als WebAssembly-Seite exportieren sowie als Skript oder Web-App ausführen."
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
        "label": "Was ist marimo?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung Schritt für Schritt",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Betrieb mit lokaler KI",
        "anchor": "local-ai-setup"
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
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "marimo ist ein reaktives Python-Notebook mit optionaler KI-Hilfe, die auf einem lokalen Modell laufen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben Python in Zellen; ändern Sie eine, aktualisieren sich die abhängigen Zellen. Ein Assistent kann beim Schreiben helfen, auf Wunsch mit einem Modell auf Ihrem eigenen Rechner."
          }
        ],
        "items": [
          "Version 0.26.1 erschien am 3. Dezember 2026; die jüngsten geprüften Commits stammen vom 30. Dezember 2026.",
          "Lokale KI: Ollama und LM Studio sind dokumentiert; gehostete Anbieter funktionieren ebenfalls.",
          "Eine .py-Datei dient als Notebook, Skript oder Web-App.",
          "Anbieter: Marimo Inc., die im Oktober 2025 den Wechsel zu CoreWeave angekündigt hat."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat marimo nicht selbst getestet; die Angaben stammen von Website, Dokumentation und GitHub des Anbieters."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Full access.** Das Chat-Panel bietet Read only, Suggest edits und Full access. Die Dokumentation warnt, dass Full access beliebiges Python ausführen und Zellen sowie Laufzeitzustand ohne Prüfung ändern kann, mit möglicherweise zerstörerischen Folgen.",
          "**Vertrauen in Projekte.** Zellen auszuführen heißt Code auszuführen. Laut Sicherheitsdokumentation können Projektdateien zudem Einstellungen ändern und Code installieren; öffnen Sie nur vertrauenswürdige Projekte.",
          "**Apps bereitstellen.** Mit marimo run wird ein Notebook zur Web-App; eine Token-Anmeldung muss per Option oder Middleware eingerichtet werden.",
          "**Datenschutzerklärung.** Die [Nutzungsbedingungen](https://marimo.io/pages/legal/terms) der Marimo Inc. verweisen auf die Datenschutzerklärung von [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy), nicht auf eine eigene."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist marimo?",
        "content": [
          "**marimo ist ein Notebook, in dem beim Ausführen oder Ändern einer Zelle die abhängigen Zellen mitaktualisiert werden, sodass Code und Ausgaben zusammenpassen.** Es ist in Python geschrieben, hat eingebaute SQL-Zellen und speichert Notebooks als gewöhnliche, Git-taugliche .py-Dateien.",
          "Anbieter ist die Marimo Inc. Aktuell ist [Version 0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) vom 3. Dezember 2026; die jüngsten geprüften Commits datieren vom 30. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**marimo ist kostenlos und quelloffen; Sie installieren es im Terminal in eine Python-Umgebung (Python 3.11 oder neuer).**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Installation",
            "So erhalten Sie es": "pip install marimo (auch uv, Pixi oder conda)"
          },
          {
            "Option": "KI-Extras",
            "So erhalten Sie es": "pip install \"marimo[recommended]\""
          },
          {
            "Option": "Editor-Plugins",
            "So erhalten Sie es": "Erweiterungen für VS Code und PyCharm"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[marimo.io](https://marimo.io)"
          },
          {
            "Option": "Datenschutz",
            "So erhalten Sie es": "In den Bedingungen verlinkt: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)"
          }
        ],
        "note": "Dem Release liegt kein Desktop-Installationsprogramm bei; ein Terminal ist nötig."
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung Schritt für Schritt",
        "content": [
          "**marimo in eine Python-Umgebung installieren und den Editor öffnen.**"
        ],
        "numberedItems": [
          "Python 3.11 oder neuer verwenden, am besten in einer virtuellen Umgebung.",
          "`pip install marimo` ausführen oder `pip install \"marimo[recommended]\"` für die empfohlenen Extras.",
          "`marimo tutorial intro` öffnet ein erstes Notebook.",
          "Ein eigenes Notebook mit `marimo edit notebook.py` anlegen.",
          "Für lokale KI Ollama oder LM Studio starten und Anbieter und Modell in den Notebook-Einstellungen eintragen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**marimo läuft in Python; Daten und lokales Modell bestimmen den Hardwarebedarf.**"
        ],
        "items": [
          "**Software:** Python 3.11 oder neuer.",
          "**Systeme:** Windows, macOS und Linux.",
          "**Lokale Modelle:** Speicher- und GPU-Bedarf ergeben sich aus dem Modell in Ollama oder LM Studio; die unter Quellen genannten marimo-Seiten nennen für marimo selbst kein Minimum."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Betrieb mit lokaler KI",
        "content": [
          "**Einen Anbieter verbinden Sie in den Notebook-Einstellungen oder in marimo.toml.** Modelle werden als anbieter/modell angegeben, mit getrennten Einstellungen für Chat, Zellbearbeitung und Vervollständigung.",
          "Für Ollama installieren Sie das Paket openai, laden ein Modell und setzen die Basis-URL auf http://127.0.0.1:11434/v1; laut Dokumentation führt ein fehlendes /v1 zu 404-Fehlern. Für LM Studio ist http://127.0.0.1:1234/v1 dokumentiert."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Daten erkunden.** Eine Tabelle laden und einen Filter-Regler ändern; abhängige Zellen aktualisieren sich.",
          "**Mit SQL abfragen.** Eine SQL-Zelle über einem Dataframe oder einer Datenbank schreiben.",
          "**Als App bereitstellen.** `marimo run notebook.py` liefert das Notebook als Web-App aus.",
          "**Als Skript ausführen.** Dieselbe Datei mit `python notebook.py` starten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Namen doppelt definiert.** Jede globale Variable darf nur in einer Zelle definiert sein ([Reaktivitäts-Leitfaden](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Über Zellen hinweg verändert.** marimo verfolgt keine Mutationen; Dataframes oder Listen in der definierenden Zelle ändern ([Leitfaden](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**/v1 vergessen.** Die Ollama-Basis-URL lautet `http://127.0.0.1:11434/v1`; ohne /v1 meldet die Dokumentation 404-Fehler.",
          "**Full access dauerhaft an.** Laut [Dokumentation](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) kann er ohne Prüfung Code ausführen und Zellen ändern."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Daten- und Forschungsanwender**, die reproduzierbare Notebooks als reine Python-Dateien wollen.",
          "**Teams mit Git**, die genug von Merge-Konflikten in JSON-Notebooks haben.",
          "**Nutzer lokaler KI**, die einen Modellserver einrichten und die KI bei Wichtigem auf Read only oder Suggest edits lassen."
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
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Zed](/de/power-local-llm/zed-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "GPL-3.0 / Apache-2.0",
            "Wichtigster Unterschied": "Allgemeiner Code-Editor mit Ollama- und LM-Studio-Anbindung, kein Notebook"
          },
          {
            "App": "[dux](/de/power-local-llm/dux-review)",
            "Plattformen": "Mac, Windows",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Fragen zu CSV-, Parquet- oder Excel-Dateien mit lokalem Modell"
          },
          {
            "App": "[Chat2DB](/de/power-local-llm/chat2db-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "Source-available",
            "Wichtigster Unterschied": "Datenbank-Client und SQL-Arbeitsplatz mit KI-Assistent"
          }
        ],
        "note": "Prüfen Sie Plattformen und Lizenz auf der jeweiligen Seite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist marimo kostenlos?",
            "a": "Ja, das Notebook ist quelloffen unter Apache-2.0. Der Anbieter betreibt außerdem den gehosteten Dienst molab, den diese Rezension nicht behandelt."
          },
          {
            "q": "Kann ich die KI-Funktionen abschalten?",
            "a": "Ja. Die Dokumentation zeigt enabled = false unter [ai] und copilot = false unter [completion]."
          },
          {
            "q": "Unterstützt marimo MCP?",
            "a": "Die Dokumentation beschreibt MCP-Server und -Client und kennzeichnet beides als experimentell."
          },
          {
            "q": "Kann ich GitHub Copilot verwenden?",
            "a": "Ja, er wird nativ unterstützt und braucht Node.js; dabei geht der Code aber an einen gehosteten Dienst statt an ein lokales Modell."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "marimo passt zu allen, die ein Notebook wollen, das sich wie echter Python-Code verhält und KI-Hilfe vom eigenen Rechner beziehen kann. Die lokale Einrichtung erfordert einige Handgriffe, und der Vollzugriff verlangt Vorsicht: Nutzen Sie ihn nur, wo ungeprüfter Code vertretbar ist."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[marimo.io](https://marimo.io) — Produktbeschreibung, gelesen am 25. Dezember 2026.",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — Chat-Modi und Warnung zum Vollzugriff.",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — Konfiguration von Ollama und LM Studio.",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — Vertrauensmodell und Anmeldung.",
          "[marimo terms](https://marimo.io/pages/legal/terms) — Betreiber, anwendbares Recht und Datenschutzlink.",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — Version und Datum.",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme) — Notebook-Format und Funktionen.",
          "[Reaktivitäts-Leitfaden](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md) — Zellregeln."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Zed-Rezension](/de/power-local-llm/zed-review) — Code-Editor, der mit lokalen Modellen arbeitet.",
          "[dux-Rezension](/de/power-local-llm/dux-review) — Antworten lokaler KI zu Ihren Datendateien.",
          "[Chat2DB-Rezension](/de/power-local-llm/chat2db-review) — Datenbank-Client mit KI-Hilfe.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "marimo Rezension: reaktive Python-Notebooks als .py-Dateien",
      "description": "marimo führt Python-Notebookzellen reaktiv aus, speichert sie als .py-Dateien und kann Ollama oder LM Studio nutzen. Einrichtung, Hardware, Alternativen.",
      "url": "https://www.promptquorum.com/de/power-local-llm/marimo-review",
      "inLanguage": "de",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Python- und Datenanwender, die wissen möchten, wie marimo mit lokaler KI arbeitet, was der KI-Chat darf und wer dahintersteht."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/marimo-review"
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
          "name": "marimo im Check: Reaktives Python-Notebook mit lokaler KI",
          "item": "https://www.promptquorum.com/de/power-local-llm/marimo-review"
        }
      ]
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "marimo : avis sur les notebooks Python réactifs en fichiers .py",
    "seoTitle": "Avis marimo : notebooks réactifs en fichiers .py",
    "intro": "marimo est un notebook Python réactif et open source. Son éditeur propose un chat IA et une complétion de code capables d’interroger des modèles locaux via Ollama ou LM Studio. Cet avis couvre l’installation, la mise en route, le matériel, les modèles locaux, les erreurs courantes et les alternatives.",
    "metaDescription": "marimo exécute les cellules Python de façon réactive, les enregistre en .py et peut utiliser Ollama ou LM Studio. Installation, matériel, alternatives.",
    "twitterDescription": "marimo exécute les cellules Python de façon réactive, les enregistre en .py et peut utiliser Ollama ou LM Studio. Installation, matériel, alternatives.",
    "audience": "Utilisateurs de Python et de données qui veulent savoir comment marimo fonctionne avec une IA locale, ce que son chat IA a le droit de faire et qui est derrière.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis marimo",
    "targetKeywords": [
      "avis marimo",
      "marimo notebook ollama",
      "marimo llm local",
      "marimo assistant ia",
      "marimo vs jupyter",
      "notebook python réactif"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**marimo est un notebook Python gratuit sous licence Apache-2.0 qui relance lui-même les cellules dépendantes et enregistre chaque notebook en fichier .py ordinaire, adapté à Git.** Le même fichier s’exécute en script ou en application web, et l’IA de l’éditeur peut utiliser un modèle local via Ollama ou LM Studio.",
    "quickAnswerTop": {
      "fr": {
        "question": "marimo peut-il utiliser un modèle d’IA local ?",
        "answer": "Oui. La documentation décrit les configurations Ollama et LM Studio : vous indiquez à marimo le serveur local et un modèle pour le chat, l’édition et la complétion.",
        "bullets": [
          "Installation en une commande : pip install marimo.",
          "Les fonctions IA sont facultatives et désactivables dans la configuration.",
          "Le notebook peut aussi être exporté en pages WebAssembly et s’exécuter comme script ou application web."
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
        "label": "Qu’est-ce que marimo ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installation pas à pas",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Utilisation avec une IA locale",
        "anchor": "local-ai-setup"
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
        "label": "À qui cela convient",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "marimo est un notebook Python réactif avec une assistance IA facultative pouvant tourner sur un modèle local."
          },
          {
            "type": "plain-terms",
            "text": "Vous écrivez du Python dans des cellules ; quand l’une change, celles qui en dépendent se mettent à jour. Un assistant peut aider, avec un modèle sur votre ordinateur si vous le configurez."
          }
        ],
        "items": [
          "La version 0.26.1 est sortie le 3 décembre 2026 ; les derniers commits vérifiés datent du 30 décembre 2026.",
          "IA locale : Ollama et LM Studio sont documentés ; des fournisseurs hébergés fonctionnent aussi.",
          "Un fichier .py sert de notebook, de script ou d’application web.",
          "Éditeur : Marimo Inc., qui a annoncé en octobre 2025 rejoindre CoreWeave."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé marimo en pratique ; les informations viennent du site, de la documentation et du dépôt GitHub de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Full access.** Le panneau de chat propose Read only, Suggest edits et Full access. La documentation prévient que Full access peut exécuter du Python arbitraire et modifier cellules et état d’exécution sans relecture, avec des effets potentiellement destructeurs.",
          "**Confiance dans les projets.** Exécuter des cellules, c’est exécuter du code. La documentation de sécurité précise que les fichiers de projet peuvent changer la configuration et installer du code : n’ouvrez que des projets fiables.",
          "**Publication d’applications.** Avec marimo run, un notebook devient une application web ; l’authentification par jeton se configure avec des options ou un middleware.",
          "**Confidentialité.** Les [conditions](https://marimo.io/pages/legal/terms) de Marimo Inc. renvoient à la politique de confidentialité de [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy), et non à une politique propre."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que marimo ?",
        "content": [
          "**marimo est un notebook dans lequel exécuter ou modifier une cellule met à jour celles qui en dépendent, pour que code et résultats restent cohérents.** Écrit en Python, il intègre des cellules SQL et enregistre les notebooks en fichiers .py ordinaires, adaptés à Git.",
          "L’éditeur est Marimo Inc. La version actuelle est la [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) du 3 décembre 2026 ; les derniers commits vérifiés datent du 30 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**marimo est gratuit et open source ; il s’installe depuis un terminal dans un environnement Python (3.11 ou plus récent).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installation",
            "Comment l’obtenir": "pip install marimo (ou uv, Pixi, conda)"
          },
          {
            "Option": "Options IA",
            "Comment l’obtenir": "pip install \"marimo[recommended]\""
          },
          {
            "Option": "Extensions",
            "Comment l’obtenir": "Extensions pour VS Code et PyCharm"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[marimo.io](https://marimo.io)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "Liée dans les conditions : [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)"
          }
        ],
        "note": "Aucun installateur de bureau n’accompagne la version ; un terminal est nécessaire."
      },
      "setup": {
        "id": "setup",
        "title": "Installation pas à pas",
        "content": [
          "**Installez marimo dans un environnement Python, puis ouvrez l’éditeur.**"
        ],
        "numberedItems": [
          "Utiliser Python 3.11 ou plus récent, de préférence dans un environnement virtuel.",
          "Exécuter `pip install marimo`, ou `pip install \"marimo[recommended]\"` pour les extras recommandés.",
          "Lancer `marimo tutorial intro` pour un premier notebook.",
          "Créer le vôtre avec `marimo edit notebook.py`.",
          "Pour l’IA locale, démarrer Ollama ou LM Studio et saisir le fournisseur et le modèle dans les réglages du notebook."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**marimo tourne dans Python ; les données et le modèle local déterminent le matériel.**"
        ],
        "items": [
          "**Logiciel :** Python 3.11 ou plus récent.",
          "**Systèmes :** Windows, macOS et Linux.",
          "**Modèles locaux :** mémoire et GPU dépendent du modèle servi par Ollama ou LM Studio ; les pages marimo citées dans les sources n’indiquent aucun minimum pour marimo lui-même."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Utilisation avec une IA locale",
        "content": [
          "**Le fournisseur se configure dans les réglages du notebook ou dans marimo.toml.** Les modèles s’écrivent fournisseur/modèle, avec des réglages distincts pour le chat, l’édition de cellules et la complétion.",
          "Pour Ollama, installez le paquet openai, téléchargez un modèle et réglez l’URL de base sur http://127.0.0.1:11434/v1 ; selon la documentation, l’oubli de /v1 provoque des erreurs 404. Pour LM Studio, l’URL documentée est http://127.0.0.1:1234/v1."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Explorer des données.** Charger un tableau et bouger un curseur de filtre ; les cellules dépendantes se mettent à jour.",
          "**Interroger en SQL.** Écrire une cellule SQL sur un dataframe ou une base.",
          "**Publier une application.** `marimo run notebook.py` sert le notebook comme application web.",
          "**Exécuter en script.** Lancer le même fichier avec `python notebook.py`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Définir un nom deux fois.** Chaque variable globale ne peut être définie que par une cellule ([guide de réactivité](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Modifier d’une cellule à l’autre.** marimo ne suit pas les mutations : modifiez un dataframe ou une liste dans la cellule qui les définit ([guide](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Oublier /v1.** L’URL de base Ollama est `http://127.0.0.1:11434/v1` ; sans /v1 la documentation signale des erreurs 404.",
          "**Laisser Full access actif.** La [documentation](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) prévient qu’il peut exécuter du code et modifier des cellules sans relecture."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Utilisateurs en données et recherche** qui veulent des notebooks reproductibles en fichiers Python.",
          "**Équipes sous Git** lassées des conflits dans les notebooks JSON.",
          "**Adeptes de l’IA locale** prêts à configurer un serveur de modèles et à laisser l’IA en Read only ou Suggest edits pour tout ce qui compte."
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
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Zed](/fr/power-local-llm/zed-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "GPL-3.0 / Apache-2.0",
            "Différence principale": "Éditeur de code généraliste avec Ollama et LM Studio, pas un notebook"
          },
          {
            "Application": "[dux](/fr/power-local-llm/dux-review)",
            "Plateformes": "Mac, Windows",
            "Licence": "MIT",
            "Différence principale": "Questions sur des fichiers CSV, Parquet ou Excel avec un modèle local"
          },
          {
            "Application": "[Chat2DB](/fr/power-local-llm/chat2db-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "Source-available",
            "Différence principale": "Client de base de données et espace SQL avec assistant IA"
          }
        ],
        "note": "Vérifiez plateformes et licence sur la page de chaque outil."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "marimo est-il gratuit ?",
            "a": "Oui, le notebook est open source sous Apache-2.0. L’éditeur propose aussi le service hébergé molab, que cet avis ne couvre pas."
          },
          {
            "q": "Peut-on désactiver les fonctions IA ?",
            "a": "Oui. La documentation montre enabled = false sous [ai] et copilot = false sous [completion]."
          },
          {
            "q": "marimo prend-il en charge MCP ?",
            "a": "La documentation décrit un serveur et un client MCP, signalés comme expérimentaux."
          },
          {
            "q": "Puis-je utiliser GitHub Copilot ?",
            "a": "Oui, la prise en charge est native et requiert Node.js, mais le code part alors vers un service hébergé et non vers un modèle local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "marimo convient à ceux qui veulent un notebook qui se comporte comme du vrai code Python et une aide IA issue d’un modèle sur leur machine. La configuration locale demande quelques étapes et le mode Full access appelle à la prudence : réservez-le aux cas où du code non relu est acceptable."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[marimo.io](https://marimo.io) — description du produit, consultée le 25 décembre 2026.",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — modes du chat et avertissement Full access.",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — configuration d’Ollama et de LM Studio.",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — modèle de confiance et authentification.",
          "[marimo terms](https://marimo.io/pages/legal/terms) — exploitant, droit applicable et lien de confidentialité.",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — version et date.",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme) — format des notebooks et fonctions.",
          "[Guide de réactivité](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md) — règles des cellules."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Zed](/fr/power-local-llm/zed-review) — un éditeur de code compatible avec les modèles locaux.",
          "[Avis dux](/fr/power-local-llm/dux-review) — des réponses d’IA locale sur vos fichiers de données.",
          "[Avis Chat2DB](/fr/power-local-llm/chat2db-review) — un client de base de données avec aide IA.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "marimo : avis sur les notebooks Python réactifs en fichiers .py",
      "description": "marimo exécute les cellules Python de façon réactive, les enregistre en .py et peut utiliser Ollama ou LM Studio. Installation, matériel, alternatives.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/marimo-review",
      "inLanguage": "fr",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Utilisateurs de Python et de données qui veulent savoir comment marimo fonctionne avec une IA locale, ce que son chat IA a le droit de faire et qui est derrière."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/marimo-review"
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
          "name": "marimo : notebook Python réactif avec IA locale",
          "item": "https://www.promptquorum.com/fr/power-local-llm/marimo-review"
        }
      ]
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "marimo: reseña de cuadernos reactivos guardados como .py",
    "seoTitle": "Reseña de marimo: cuadernos reactivos en archivos .py",
    "intro": "marimo es un cuaderno reactivo de código abierto para Python. Su editor incluye chat con IA y autocompletado que pueden usar modelos locales a través de Ollama o LM Studio. Esta reseña cubre la instalación, la configuración, el hardware, los modelos locales, los errores frecuentes y las alternativas.",
    "metaDescription": "marimo ejecuta las celdas de Python de forma reactiva, las guarda como .py y puede usar Ollama o LM Studio. Instalación, hardware y alternativas.",
    "twitterDescription": "marimo ejecuta las celdas de Python de forma reactiva, las guarda como .py y puede usar Ollama o LM Studio. Instalación, hardware y alternativas.",
    "audience": "Usuarios de Python y datos que quieren saber cómo funciona marimo con IA local, qué se le permite hacer a su chat y quién está detrás.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña marimo",
    "targetKeywords": [
      "reseña marimo",
      "marimo notebook ollama",
      "marimo llm local",
      "marimo asistente ia",
      "marimo vs jupyter",
      "cuaderno reactivo python"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**marimo es un cuaderno de Python gratuito con licencia Apache-2.0 que vuelve a ejecutar las celdas dependientes y guarda cada cuaderno como un archivo .py normal, apto para Git.** El mismo archivo funciona como script o aplicación web, y la IA del editor puede usar un modelo local con Ollama o LM Studio.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede marimo usar un modelo de IA local?",
        "answer": "Sí. La documentación describe la configuración con Ollama y LM Studio: indicas a marimo el servidor local y un modelo para el chat, la edición y el autocompletado.",
        "bullets": [
          "Se instala con un comando: pip install marimo.",
          "Las funciones de IA son opcionales y pueden desactivarse en la configuración.",
          "El cuaderno también se exporta como página WebAssembly y se ejecuta como script o aplicación web."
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
        "label": "¿Qué es marimo?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Instalación paso a paso",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Uso con IA local",
        "anchor": "local-ai-setup"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "marimo es un cuaderno reactivo de Python con ayuda de IA opcional que puede funcionar con un modelo local."
          },
          {
            "type": "plain-terms",
            "text": "Escribes Python en celdas; cuando cambias una, se actualizan las que dependen de ella. Un asistente puede ayudarte, con un modelo en tu propio equipo si lo configuras."
          }
        ],
        "items": [
          "La versión 0.26.1 salió el 3 de diciembre de 2026; los últimos commits revisados son del 30 de diciembre de 2026.",
          "IA local: Ollama y LM Studio están documentados; los proveedores alojados también funcionan.",
          "Un archivo .py sirve como cuaderno, script o aplicación web.",
          "Editor: Marimo Inc., que anunció en octubre de 2025 que se unía a CoreWeave."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado marimo en la práctica; los datos proceden del sitio, la documentación y GitHub del fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Full access.** El panel de chat ofrece Read only, Suggest edits y Full access. La documentación advierte que Full access puede ejecutar Python arbitrario y cambiar celdas y el estado de ejecución sin revisión, con efectos que pueden ser destructivos.",
          "**Confianza en los proyectos.** Ejecutar celdas es ejecutar código. La documentación de seguridad indica que los archivos del proyecto pueden cambiar la configuración e instalar código: abre solo proyectos de confianza.",
          "**Publicar apps.** Con marimo run el cuaderno se convierte en aplicación web; la autenticación por token se configura con opciones o middleware.",
          "**Privacidad.** Los [términos](https://marimo.io/pages/legal/terms) de Marimo Inc. enlazan a la política de privacidad de [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy), no a una propia."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es marimo?",
        "content": [
          "**marimo es un cuaderno en el que ejecutar o cambiar una celda actualiza las que dependen de ella, de modo que código y resultados coinciden.** Está escrito en Python, incluye celdas SQL y guarda los cuadernos como archivos .py normales, aptos para Git.",
          "El fabricante es Marimo Inc. La versión actual es la [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) del 3 de diciembre de 2026 y los últimos commits revisados son del 30 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**marimo es gratuito y de código abierto; se instala desde una terminal en un entorno de Python (3.11 o superior).**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Instalación",
            "Cómo obtenerlo": "pip install marimo (también uv, Pixi o conda)"
          },
          {
            "Opción": "Extras de IA",
            "Cómo obtenerlo": "pip install \"marimo[recommended]\""
          },
          {
            "Opción": "Complementos",
            "Cómo obtenerlo": "Extensiones para VS Code y PyCharm"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[marimo.io](https://marimo.io)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "Enlazada en los términos: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)"
          }
        ],
        "note": "La versión no incluye instalador de escritorio; se necesita una terminal."
      },
      "setup": {
        "id": "setup",
        "title": "Instalación paso a paso",
        "content": [
          "**Instala marimo en un entorno de Python y abre el editor.**"
        ],
        "numberedItems": [
          "Usa Python 3.11 o posterior, mejor en un entorno virtual.",
          "Ejecuta `pip install marimo`, o `pip install \"marimo[recommended]\"` con los extras recomendados.",
          "Ejecuta `marimo tutorial intro` para un primer cuaderno.",
          "Crea el tuyo con `marimo edit notebook.py`.",
          "Para IA local, arranca Ollama o LM Studio e indica proveedor y modelo en los ajustes del cuaderno."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**marimo funciona en Python; los datos y el modelo local determinan el hardware.**"
        ],
        "items": [
          "**Software:** Python 3.11 o posterior.",
          "**Sistemas:** Windows, macOS y Linux.",
          "**Modelos locales:** la memoria y la GPU dependen del modelo servido por Ollama o LM Studio; las páginas de marimo citadas en las fuentes no fijan un mínimo para marimo."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Uso con IA local",
        "content": [
          "**El proveedor se conecta en los ajustes del cuaderno o en marimo.toml.** Los modelos se escriben como proveedor/modelo, con ajustes separados para chat, edición de celdas y autocompletado.",
          "Para Ollama, instala el paquete openai, descarga un modelo y fija la URL base en http://127.0.0.1:11434/v1; la documentación advierte que omitir /v1 causa errores 404. Para LM Studio la URL documentada es http://127.0.0.1:1234/v1."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Explorar datos.** Carga una tabla y mueve un control de filtro; las celdas dependientes se actualizan.",
          "**Consultar con SQL.** Escribe una celda SQL sobre un dataframe o una base de datos.",
          "**Publicar una app.** `marimo run notebook.py` sirve el cuaderno como aplicación web.",
          "**Ejecutar como script.** Lanza el mismo archivo con `python notebook.py`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Definir un nombre dos veces.** Cada variable global solo puede definirse en una celda ([guía de reactividad](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Mutar entre celdas.** marimo no rastrea mutaciones: cambia un dataframe o una lista en la celda que lo define ([guía](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Olvidar /v1.** La URL base de Ollama es `http://127.0.0.1:11434/v1`; sin /v1 la documentación indica errores 404.",
          "**Dejar Full access activado.** La [documentación](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) avisa de que puede ejecutar código y cambiar celdas sin revisión."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de datos e investigación** que quieren cuadernos reproducibles en archivos Python.",
          "**Equipos que usan Git** y están hartos de conflictos en cuadernos JSON.",
          "**Usuarios de IA local** dispuestos a configurar un servidor de modelos y a dejar la IA en Read only o Suggest edits para lo importante."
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Zed](/es/power-local-llm/zed-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "GPL-3.0 / Apache-2.0",
            "Diferencia clave": "Editor de código general con Ollama y LM Studio, no un cuaderno"
          },
          {
            "App": "[dux](/es/power-local-llm/dux-review)",
            "Plataformas": "Mac, Windows",
            "Licencia": "MIT",
            "Diferencia clave": "Preguntas sobre archivos CSV, Parquet o Excel con un modelo local"
          },
          {
            "App": "[Chat2DB](/es/power-local-llm/chat2db-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "Source-available",
            "Diferencia clave": "Cliente de bases de datos y SQL con asistente de IA"
          }
        ],
        "note": "Consulta plataformas y licencia en la página de cada herramienta."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿marimo es gratis?",
            "a": "Sí, el cuaderno es de código abierto con licencia Apache-2.0. El fabricante ofrece además el servicio alojado molab, que esta reseña no cubre."
          },
          {
            "q": "¿Puedo desactivar las funciones de IA?",
            "a": "Sí. La documentación muestra enabled = false en [ai] y copilot = false en [completion]."
          },
          {
            "q": "¿marimo admite MCP?",
            "a": "La documentación describe servidor y cliente MCP y los marca como experimentales."
          },
          {
            "q": "¿Puedo usar GitHub Copilot?",
            "a": "Sí, tiene soporte nativo y necesita Node.js, pero entonces el código va a un servicio alojado y no a un modelo local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "marimo encaja con quien quiere un cuaderno que se comporte como código Python real y ayuda de IA desde un modelo en su equipo. La configuración local requiere algunos pasos y el modo Full access pide cuidado: úsalo solo donde sea aceptable ejecutar código sin revisar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[marimo.io](https://marimo.io) — descripción del producto, leída el 25 de diciembre de 2026.",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — modos del chat y advertencia de Full access.",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — configuración de Ollama y LM Studio.",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — modelo de confianza y autenticación.",
          "[marimo terms](https://marimo.io/pages/legal/terms) — operador, ley aplicable y enlace de privacidad.",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — versión y fecha.",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme) — formato del cuaderno y funciones.",
          "[Guía de reactividad](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md) — reglas de las celdas."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Zed](/es/power-local-llm/zed-review) — un editor de código que funciona con modelos locales.",
          "[Reseña de dux](/es/power-local-llm/dux-review) — respuestas de IA local sobre tus archivos de datos.",
          "[Reseña de Chat2DB](/es/power-local-llm/chat2db-review) — un cliente de bases de datos con ayuda de IA.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "marimo: reseña de cuadernos reactivos guardados como .py",
      "description": "marimo ejecuta las celdas de Python de forma reactiva, las guarda como .py y puede usar Ollama o LM Studio. Instalación, hardware y alternativas.",
      "url": "https://www.promptquorum.com/es/power-local-llm/marimo-review",
      "inLanguage": "es",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Usuarios de Python y datos que quieren saber cómo funciona marimo con IA local, qué se le permite hacer a su chat y quién está detrás."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/marimo-review"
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
          "name": "marimo: cuaderno Python reactivo con IA local",
          "item": "https://www.promptquorum.com/es/power-local-llm/marimo-review"
        }
      ]
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "marimo: avaliação dos notebooks reativos salvos como .py",
    "seoTitle": "Avaliação do marimo: notebooks reativos em arquivos .py",
    "intro": "marimo é um notebook reativo de código aberto para Python. O editor traz chat com IA e autocompletar capazes de usar modelos locais via Ollama ou LM Studio. Esta avaliação aborda instalação, configuração, hardware, modelos locais, erros comuns e alternativas.",
    "metaDescription": "O marimo roda células Python de forma reativa, salva como .py e pode usar Ollama ou LM Studio. Instalação, hardware, uso e alternativas.",
    "twitterDescription": "O marimo roda células Python de forma reativa, salva como .py e pode usar Ollama ou LM Studio. Instalação, hardware, uso e alternativas.",
    "audience": "Quem trabalha com Python e dados e quer saber como o marimo funciona com IA local, o que o chat pode fazer e quem está por trás.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "marimo análise",
    "targetKeywords": [
      "marimo análise",
      "marimo notebook ollama",
      "marimo llm local",
      "marimo assistente de ia",
      "marimo vs jupyter",
      "notebook reativo python"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O marimo é um notebook Python gratuito sob Apache-2.0 que reexecuta as células dependentes e salva cada notebook como um arquivo .py comum, compatível com Git.** O mesmo arquivo roda como script ou aplicativo web, e a IA do editor pode usar um modelo local via Ollama ou LM Studio.",
    "quickAnswerTop": {
      "pt": {
        "question": "O marimo consegue usar um modelo de IA local?",
        "answer": "Sim. A documentação descreve a configuração com Ollama e LM Studio: você aponta o marimo para o servidor local e indica um modelo para chat, edição e autocompletar.",
        "bullets": [
          "Instalação em um comando: pip install marimo.",
          "Os recursos de IA são opcionais e podem ser desligados na configuração.",
          "O notebook também exporta páginas WebAssembly e roda como script ou aplicação web."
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
        "label": "O que é o marimo?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Instalação passo a passo",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Uso com IA local",
        "anchor": "local-ai-setup"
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "marimo é um notebook Python reativo com ajuda de IA opcional que pode rodar em um modelo local."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve Python em células; ao mudar uma, as que dependem dela se atualizam. Um assistente pode ajudar, com um modelo no seu computador se você configurar."
          }
        ],
        "items": [
          "A versão 0.26.1 saiu em 3 de dezembro de 2026; os últimos commits conferidos são de 30 de dezembro de 2026.",
          "IA local: Ollama e LM Studio estão documentados; provedores hospedados também funcionam.",
          "Um arquivo .py serve como notebook, script ou aplicativo web.",
          "Empresa: Marimo Inc., que anunciou em outubro de 2025 a ida para a CoreWeave."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o marimo na prática; as informações vêm do site, da documentação e do GitHub do fabricante."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Full access.** O painel de chat oferece Read only, Suggest edits e Full access. A documentação alerta que o Full access pode executar Python arbitrário e alterar células e o estado de execução sem revisão, com efeitos possivelmente destrutivos.",
          "**Confiança em projetos.** Executar células é executar código. A documentação de segurança diz que arquivos do projeto podem mudar configurações e instalar código: abra só projetos confiáveis.",
          "**Publicar apps.** Com marimo run o notebook vira aplicação web; a autenticação por token precisa ser configurada por opções ou middleware.",
          "**Privacidade.** Os [termos](https://marimo.io/pages/legal/terms) da Marimo Inc. apontam para a política de privacidade da [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy), não para uma própria."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o marimo?",
        "content": [
          "**marimo é um notebook em que executar ou alterar uma célula atualiza as dependentes, para que código e resultados continuem consistentes.** É escrito em Python, tem células SQL e salva os notebooks como arquivos .py comuns, bons para Git.",
          "O fabricante é a Marimo Inc. A versão atual é a [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1), de 3 de dezembro de 2026, e os últimos commits conferidos são de 30 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**marimo é gratuito e de código aberto; a instalação é feita no terminal, em um ambiente Python (3.11 ou mais novo).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalação",
            "Como obter": "pip install marimo (ou uv, Pixi, conda)"
          },
          {
            "Opção": "Extras de IA",
            "Como obter": "pip install \"marimo[recommended]\""
          },
          {
            "Opção": "Extensões",
            "Como obter": "Extensões para VS Code e PyCharm"
          },
          {
            "Opção": "Site",
            "Como obter": "[marimo.io](https://marimo.io)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "Ligada nos termos: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)"
          }
        ],
        "note": "A versão não traz instalador para desktop; é preciso usar o terminal."
      },
      "setup": {
        "id": "setup",
        "title": "Instalação passo a passo",
        "content": [
          "**Instale o marimo num ambiente Python e abra o editor.**"
        ],
        "numberedItems": [
          "Use Python 3.11 ou mais novo, de preferência num ambiente virtual.",
          "Execute `pip install marimo`, ou `pip install \"marimo[recommended]\"` para incluir os extras recomendados.",
          "Execute `marimo tutorial intro` para um primeiro notebook.",
          "Crie o seu com `marimo edit notebook.py`.",
          "Para IA local, inicie o Ollama ou o LM Studio e informe provedor e modelo nas configurações do notebook."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O marimo roda em Python; os dados e o modelo local determinam o hardware.**"
        ],
        "items": [
          "**Software:** Python 3.11 ou mais novo.",
          "**Sistemas:** Windows, macOS e Linux.",
          "**Modelos locais:** memória e GPU dependem do modelo servido pelo Ollama ou LM Studio; as páginas do marimo listadas nas fontes não indicam mínimo para o próprio marimo."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Uso com IA local",
        "content": [
          "**O provedor é conectado nas configurações do notebook ou no marimo.toml.** Os modelos são escritos como provedor/modelo, com ajustes separados para chat, edição de células e autocompletar.",
          "Para o Ollama, instale o pacote openai, baixe um modelo e defina a URL base como http://127.0.0.1:11434/v1; a documentação avisa que omitir /v1 causa erros 404. Para o LM Studio, a URL documentada é http://127.0.0.1:1234/v1."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Explorar dados.** Carregue uma tabela e mova um controle de filtro; as células dependentes se atualizam.",
          "**Consultar com SQL.** Escreva uma célula SQL sobre um dataframe ou banco de dados.",
          "**Publicar um app.** `marimo run notebook.py` serve o notebook como aplicativo web.",
          "**Rodar como script.** Execute o mesmo arquivo com `python notebook.py`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Definir um nome duas vezes.** Cada variável global só pode ser definida por uma célula ([guia de reatividade](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Mutar entre células.** O marimo não rastreia mutações: altere um dataframe ou lista na célula que o define ([guia](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**Esquecer o /v1.** A URL base do Ollama é `http://127.0.0.1:11434/v1`; sem /v1 a documentação relata erros 404.",
          "**Deixar o Full access ligado.** A [documentação](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) avisa que ele pode executar código e alterar células sem revisão."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem trabalha com dados e pesquisa** e quer notebooks reproduzíveis em arquivos Python.",
          "**Equipes que usam Git** e estão cansadas de conflitos em notebooks JSON.",
          "**Usuários de IA local** dispostos a configurar um servidor de modelos e a deixar a IA em Read only ou Suggest edits no que for importante."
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Zed](/pt/power-local-llm/zed-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "GPL-3.0 / Apache-2.0",
            "Principal diferença": "Editor de código geral com Ollama e LM Studio, não um notebook"
          },
          {
            "App": "[dux](/pt/power-local-llm/dux-review)",
            "Plataformas": "Mac, Windows",
            "Licença": "MIT",
            "Principal diferença": "Perguntas sobre arquivos CSV, Parquet ou Excel com modelo local"
          },
          {
            "App": "[Chat2DB](/pt/power-local-llm/chat2db-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "Source-available",
            "Principal diferença": "Cliente de banco de dados e SQL com assistente de IA"
          }
        ],
        "note": "Confira plataformas e licença na página de cada ferramenta."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O marimo é gratuito?",
            "a": "Sim, o notebook é de código aberto sob Apache-2.0. O fabricante também oferece o serviço hospedado molab, que esta análise não cobre."
          },
          {
            "q": "Posso desligar os recursos de IA?",
            "a": "Sim. A documentação mostra enabled = false em [ai] e copilot = false em [completion]."
          },
          {
            "q": "O marimo suporta MCP?",
            "a": "A documentação descreve servidor e cliente MCP e os marca como experimentais."
          },
          {
            "q": "Posso usar o GitHub Copilot?",
            "a": "Sim, há suporte nativo e é preciso ter Node.js, mas então o código vai para um serviço hospedado, não para um modelo local."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O marimo serve a quem quer um notebook que se comporte como código Python de verdade e ajuda de IA a partir de um modelo no próprio computador. A configuração local exige alguns passos, e o modo Full access pede cuidado: use-o apenas onde for aceitável executar código sem revisão."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[marimo.io](https://marimo.io) — descrição do produto, lida em 25 de dezembro de 2026.",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — modos do chat e aviso do Full access.",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — configuração de Ollama e LM Studio.",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — modelo de confiança e autenticação.",
          "[marimo terms](https://marimo.io/pages/legal/terms) — operadora, lei aplicável e link de privacidade.",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — versão e data.",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme) — formato do notebook e recursos.",
          "[Guia de reatividade](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md) — regras das células."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise: Zed](/pt/power-local-llm/zed-review) — um editor de código que funciona com modelos locais.",
          "[Análise: dux](/pt/power-local-llm/dux-review) — respostas de IA local sobre seus arquivos de dados.",
          "[Análise: Chat2DB](/pt/power-local-llm/chat2db-review) — um cliente de banco de dados com ajuda de IA.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "marimo: avaliação dos notebooks reativos salvos como .py",
      "description": "O marimo roda células Python de forma reativa, salva como .py e pode usar Ollama ou LM Studio. Instalação, hardware, uso e alternativas.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/marimo-review",
      "inLanguage": "pt-BR",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Quem trabalha com Python e dados e quer saber como o marimo funciona com IA local, o que o chat pode fazer e quem está por trás."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/marimo-review"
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
          "name": "marimo: notebook Python reativo com IA local",
          "item": "https://www.promptquorum.com/pt/power-local-llm/marimo-review"
        }
      ]
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "marimoレビュー：.pyで保存するリアクティブなPythonノート",
    "seoTitle": "marimoレビュー：.pyで保存するリアクティブなノート",
    "intro": "marimoはオープンソースのリアクティブなPythonノートブックです。エディターのAIチャットとコード補完は、OllamaやLM Studio経由でローカルモデルを利用できます。このレビューでは導入、設定、ハードウェア、ローカルモデル、よくある失敗、代替を取り上げます。",
    "metaDescription": "marimoはPythonのセルをリアクティブに実行し、.pyで保存し、OllamaやLM Studioも使えます。導入手順、ハードウェア、使い方、代替を紹介。",
    "twitterDescription": "marimoはPythonのセルをリアクティブに実行し、.pyで保存し、OllamaやLM Studioも使えます。導入手順、ハードウェア、使い方、代替を紹介。",
    "audience": "marimoでローカルAIをどう使うか、AIチャットに何が許されるか、開発元はどこかを知りたいPython・データ分析の利用者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "marimo レビュー",
    "targetKeywords": [
      "marimo レビュー",
      "marimo ollama",
      "marimo ローカルLLM",
      "marimo AIアシスタント",
      "marimo jupyter 違い",
      "リアクティブ ノートブック"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**marimoは依存するセルを自動で再実行し、各ノートブックをGitで扱える通常の.pyファイルに保存する、Apache-2.0の無料Pythonノートブックです。** 同じファイルをスクリプトやWebアプリとして実行でき、エディターのAI機能はOllamaやLM Studio経由のローカルモデルを使えます。",
    "quickAnswerTop": {
      "ja": {
        "question": "marimoはローカルのAIモデルを使えますか。",
        "answer": "使えます。文書にはOllamaとLM Studioの設定が載っており、ローカルサーバーを指定してチャット・編集・補完それぞれのモデル名を設定します。",
        "bullets": [
          "導入はpip install marimoの1コマンドです。",
          "AI機能は任意で、設定から無効にできます。",
          "WebAssemblyページへの書き出しや、スクリプト・Webアプリとしての実行もできます。"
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
        "label": "インストール前に確認すること",
        "anchor": "before-you-install"
      },
      {
        "label": "marimoとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "セットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルAIで使う",
        "anchor": "local-ai-setup"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "marimoは、ローカルモデルでも動かせるAI支援を備えたリアクティブなPythonノートブックです。"
          },
          {
            "type": "plain-terms",
            "text": "セルにPythonを書き、あるセルを変えると依存するセルも更新されます。設定すれば、手元のパソコンのモデルがコード作成を手伝います。"
          }
        ],
        "items": [
          "バージョン0.26.1は2026年12月3日に公開され、確認した最新のコミットは2026年12月30日です。",
          "ローカルAI：OllamaとLM Studioの手順が文書化されています。ホスト型サービスも使えます。",
          "1つの.pyファイルがノートブック、スクリプト、Webアプリになります。",
          "開発元はMarimo Inc.で、2025年10月にCoreWeaveへの合流を発表しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはmarimoを実機テストしていません。内容は開発元のWebサイト、ドキュメント、GitHubに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に確認すること",
        "items": [
          "**Full access。** チャット欄にはRead only、Suggest edits、Full accessがあります。文書は、Full accessでは任意のPythonを実行し、セルや実行状態を確認なしで変更でき、破壊的な結果になり得ると警告しています。",
          "**プロジェクトの信頼性。** セルの実行はコードの実行です。セキュリティ文書は、プロジェクト内のファイルが設定を変えたりコードを導入したりできるとしています。信頼できるものだけを開いてください。",
          "**アプリ公開。** marimo runではノートブックがWebアプリになります。トークン認証はオプションやミドルウェアで設定します。",
          "**プライバシー。** Marimo Inc.の[利用規約](https://marimo.io/pages/legal/terms)は、独自ではなく[CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)のプライバシーポリシーを参照しています。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "marimoとは",
        "content": [
          "**marimoは、セルを実行または変更すると依存するセルも更新され、コードと出力が食い違わないノートブックです。** Pythonで書かれ、SQLセルを内蔵し、Gitで扱いやすい通常の.pyファイルとして保存します。",
          "開発元はMarimo Inc.です。現行版は2026年12月3日の[0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1)で、確認した最新のコミットは2026年12月30日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**marimoは無料のオープンソースで、ターミナルからPython環境（3.11以降）に導入します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "導入",
            "入手方法": "pip install marimo（uv、Pixi、condaも可）"
          },
          {
            "項目": "AI用の追加",
            "入手方法": "pip install \"marimo[recommended]\""
          },
          {
            "項目": "エディタ拡張",
            "入手方法": "VS CodeとPyCharm向け拡張"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[marimo.io](https://marimo.io)"
          },
          {
            "項目": "プライバシー",
            "入手方法": "規約内のリンク：[CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo)（Apache-2.0）"
          }
        ],
        "note": "リリースにデスクトップ用インストーラーはなく、ターミナル操作が必要です。"
      },
      "setup": {
        "id": "setup",
        "title": "セットアップ手順",
        "content": [
          "**Python環境にmarimoを入れて、エディターを開きます。**"
        ],
        "numberedItems": [
          "Python 3.11以上を用意し、できれば仮想環境を使います。",
          "`pip install marimo`を実行します。推奨の追加機能も入れるなら`pip install \"marimo[recommended]\"`です。",
          "`marimo tutorial intro` で最初のノートを開きます。",
          "`marimo edit notebook.py` で自分のノートを作ります。",
          "ローカルAIはOllamaかLM Studioを起動し、ノートの設定でプロバイダーとモデルを指定します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "content": [
          "**marimoはPythonで動くため、必要な性能はデータとローカルモデルで決まります。**"
        ],
        "items": [
          "**ソフトウェア：**Python 3.11以上。",
          "**対応OS：**Windows、macOS、Linux。",
          "**ローカルモデル：**メモリとGPUはOllamaやLM Studioで動かすモデル次第です。出典に挙げたmarimoのページにmarimo自体の最低要件はありません。"
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "ローカルAIで使う",
        "content": [
          "**プロバイダーはノートブックの設定かmarimo.tomlで指定します。** モデルは provider/model の形で書き、チャット、セル編集、補完を別々に設定できます。",
          "Ollamaの場合はopenaiパッケージを入れ、モデルを取得し、ベースURLをhttp://127.0.0.1:11434/v1にします。/v1を省くと404になると文書にあります。LM StudioのベースURLはhttp://127.0.0.1:1234/v1です。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**データ探索。**表を読み込み、フィルターのスライダーを動かすと依存セルが更新されます。",
          "**SQLで問い合わせる。**データフレームやデータベースに対するSQLセルを書きます。",
          "**アプリとして公開。**`marimo run notebook.py` でWebアプリとして配信します。",
          "**スクリプト実行。**同じファイルを `python notebook.py` で実行します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**同じ名前を2回定義する。**グローバル変数は1つのセルでしか定義できません（[リアクティビティの解説](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)）。",
          "**セルをまたいで変更する。**marimoは変更を追跡しないため、データフレームやリストは定義したセル内で変更します（[解説](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)）。",
          "**/v1を忘れる。**OllamaのベースURLは `http://127.0.0.1:11434/v1` です。/v1がないと404になると文書にあります。",
          "**Full accessを有効のままにする。**[文書](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md)は、確認なしにコードを実行しセルを変更できると警告しています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**データ分析や研究で**、素のPythonファイルとして再現可能なノートブックが欲しい人。",
          "**Gitを使うチームで**、JSON形式のノートブックの競合に困っている人。",
          "**ローカルAIの利用者で**、モデルサーバーを設定し、重要な作業ではRead onlyかSuggest editsにとどめられる人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Zed](/ja/power-local-llm/zed-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "GPL-3.0 / Apache-2.0",
            "主な違い": "ノートブックではなく、OllamaやLM Studioに対応する汎用コードエディタ"
          },
          {
            "アプリ": "[dux](/ja/power-local-llm/dux-review)",
            "対応OS": "Mac, Windows",
            "ライセンス": "MIT",
            "主な違い": "CSV・Parquet・Excelについてローカルモデルに質問できる"
          },
          {
            "アプリ": "[Chat2DB](/ja/power-local-llm/chat2db-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "Source-available",
            "主な違い": "AIアシスタント付きのデータベースクライアント兼SQL環境"
          }
        ],
        "note": "対応環境とライセンスは各ツールのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "marimoは無料ですか。",
            "a": "はい。ノートブックはApache-2.0のオープンソースです。開発元はホスト型のmolabも提供していますが、本記事の対象外です。"
          },
          {
            "q": "AI機能は無効にできますか。",
            "a": "できます。文書では[ai]の下に enabled = false、[completion]の下に copilot = false を設定する例が示されています。"
          },
          {
            "q": "MCPに対応していますか。",
            "a": "文書にはMCPサーバーとクライアントの対応が記され、実験的とされています。"
          },
          {
            "q": "GitHub Copilotは使えますか。",
            "a": "標準で対応しておりNode.jsが必要です。ただしコードはローカルモデルではなくホスト型サービスに送られます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "marimoは、本物のPythonコードのように振る舞うノートブックと、自分のPCのモデルによるAI支援がほしい人に向いています。ローカル設定には数ステップ必要で、Full accessは注意が必要です。確認していないコードを実行してもよい場面だけで使ってください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[marimo.io](https://marimo.io) — 製品説明（2026年12月25日確認）。",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — チャットのモードとFull accessの注意。",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — OllamaとLM Studioの設定。",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — 信頼モデルと認証。",
          "[marimo terms](https://marimo.io/pages/legal/terms) — 運営者、準拠法、プライバシーへのリンク。",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — バージョンと日付。",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme)：ノートの形式と機能。",
          "[リアクティビティの解説](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)：セルのルール。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Zedレビュー](/ja/power-local-llm/zed-review) — ローカルモデルに対応するコードエディタ。",
          "[duxレビュー](/ja/power-local-llm/dux-review) — データファイルにローカルAIで質問できるアプリ。",
          "[Chat2DBレビュー](/ja/power-local-llm/chat2db-review) — AI支援付きのデータベースクライアント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "marimoレビュー：.pyで保存するリアクティブなPythonノート",
      "description": "marimoはPythonのセルをリアクティブに実行し、.pyで保存し、OllamaやLM Studioも使えます。導入手順、ハードウェア、使い方、代替を紹介。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/marimo-review",
      "inLanguage": "ja",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "marimoでローカルAIをどう使うか、AIチャットに何が許されるか、開発元はどこかを知りたいPython・データ分析の利用者。"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/marimo-review"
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
          "name": "marimo：ローカルAI対応のリアクティブノートブック",
          "item": "https://www.promptquorum.com/ja/power-local-llm/marimo-review"
        }
      ]
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "marimo 评测：以 .py 文件保存的响应式 Python 笔记本",
    "seoTitle": "marimo 评测：以 .py 文件保存的响应式笔记本",
    "intro": "marimo 是一款开源的响应式 Python 笔记本。编辑器的 AI 对话和代码补全可通过 Ollama 或 LM Studio 使用本地模型。本评测介绍安装、配置、硬件、本地模型、常见错误和替代方案。",
    "metaDescription": "marimo 以响应式方式运行 Python 单元格，保存为 .py 文件，并可使用 Ollama 或 LM Studio。本文介绍安装、硬件、用法和替代方案。",
    "twitterDescription": "marimo 以响应式方式运行 Python 单元格，保存为 .py 文件，并可使用 Ollama 或 LM Studio。本文介绍安装、硬件、用法和替代方案。",
    "audience": "想了解 marimo 如何搭配本地 AI、AI 对话有哪些权限以及开发方是谁的 Python 与数据用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "marimo 评测",
    "targetKeywords": [
      "marimo 评测",
      "marimo ollama",
      "marimo 本地模型",
      "marimo AI助手",
      "marimo 与 jupyter",
      "响应式笔记本"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**marimo 是采用 Apache-2.0 许可的免费 Python 笔记本，会自动重新运行依赖的单元格，并把每个笔记本保存为适合 Git 的普通 .py 文件。** 同一文件可作为脚本或 Web 应用运行，编辑器的 AI 功能可通过 Ollama 或 LM Studio 使用本地模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "marimo 能用本地 AI 模型吗？",
        "answer": "可以。文档给出了 Ollama 和 LM Studio 的配置方法：把 marimo 指向本地服务器，并为对话、编辑和补全分别指定模型。",
        "bullets": [
          "一条命令即可安装：pip install marimo。",
          "AI 功能是可选的，可在配置中关闭。",
          "笔记本还能导出为 WebAssembly 页面，或作为脚本和 Web 应用运行。"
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
        "label": "marimo 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "搭配本地 AI 使用",
        "anchor": "local-ai-setup"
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
        "label": "适合谁",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "marimo 是一款响应式 Python 笔记本，可选用本地模型提供 AI 辅助。"
          },
          {
            "type": "plain-terms",
            "text": "你在单元格里写 Python，改动一个单元格后，依赖它的单元格会自动更新。配置后，可让你电脑上的模型帮忙写代码。"
          }
        ],
        "items": [
          "版本 0.26.1 于 2026 年 12 月 3 日发布；所查阅的最新提交日期为 2026 年 12 月 30 日。",
          "本地 AI：文档支持 Ollama 和 LM Studio，也可使用云端服务商。",
          "一个 .py 文件既是笔记本，也可作为脚本或 Web 应用。",
          "开发方为 Marimo Inc.，该公司于2025年10月宣布加入 CoreWeave。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 marimo 做实际测试；内容来自开发方的官网、文档和 GitHub。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**完全访问。** 对话面板提供 Read only、Suggest edits 和 Full access。文档警告，Full access 可执行任意 Python，并不经审核地修改单元格和运行状态，后果可能具有破坏性。",
          "**项目信任。** 运行单元格就是运行代码。安全文档指出项目文件还可能改变配置、安装代码，请只打开可信的项目。",
          "**发布应用。** 用 marimo run 时笔记本变成 Web 应用，令牌认证需通过参数或中间件配置。",
          "**隐私政策。** Marimo Inc. 的[服务条款](https://marimo.io/pages/legal/terms)指向 [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy) 的隐私政策，而非单独的 marimo 政策。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "marimo 是什么？",
        "content": [
          "**marimo 是一种笔记本：运行或修改某个单元格时，依赖它的单元格会一起更新，代码与输出始终一致。** 它用 Python 编写，内置 SQL 单元格，笔记本保存为适合 Git 管理的普通 .py 文件。",
          "开发方为 Marimo Inc.。当前版本是 2026 年 12 月 3 日的 [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1)，所查阅的最新提交日期为 2026 年 12 月 30 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**marimo 免费且开源，需在终端中安装到 Python 环境（3.11 或更高版本）。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "安装",
            "获取方式": "pip install marimo（也支持 uv、Pixi、conda）"
          },
          {
            "项目": "AI 扩展",
            "获取方式": "pip install \"marimo[recommended]\""
          },
          {
            "项目": "编辑器插件",
            "获取方式": "提供 VS Code 和 PyCharm 扩展"
          },
          {
            "项目": "官网",
            "获取方式": "[marimo.io](https://marimo.io)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "条款中链接到 [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo)（Apache-2.0）"
          }
        ],
        "note": "发布页没有桌面安装包，需要使用终端。"
      },
      "setup": {
        "id": "setup",
        "title": "安装步骤",
        "content": [
          "**把 marimo 装进 Python 环境，然后打开编辑器。**"
        ],
        "numberedItems": [
          "使用 Python 3.11 或更高版本，建议放在虚拟环境中。",
          "运行 `pip install marimo`；如需推荐的附加功能，运行 `pip install \"marimo[recommended]\"`。",
          "运行 `marimo tutorial intro` 打开第一个笔记本。",
          "用 `marimo edit notebook.py` 新建自己的笔记本。",
          "使用本地 AI 时，启动 Ollama 或 LM Studio，在笔记本设置中填写提供方和模型。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**marimo 在 Python 中运行，硬件需求取决于数据和本地模型。**"
        ],
        "items": [
          "**软件：**Python 3.11 或更高版本。",
          "**系统：**Windows、macOS 和 Linux。",
          "**本地模型：**内存和 GPU 需求取决于 Ollama 或 LM Studio 中运行的模型；来源中列出的 marimo 页面未给出 marimo 本身的最低要求。"
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "搭配本地 AI 使用",
        "content": [
          "**在笔记本设置或 marimo.toml 中连接服务商。** 模型写作 provider/model 形式，对话、单元格编辑和补全可分别设置。",
          "使用 Ollama 时，安装 openai 包、拉取模型，并将基础 URL 设为 http://127.0.0.1:11434/v1；文档提醒省略 /v1 会导致 404 错误。LM Studio 文档给出的基础 URL 是 http://127.0.0.1:1234/v1。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**探索数据。**载入表格并拖动筛选滑块，依赖单元格随之更新。",
          "**用 SQL 查询。**对数据框或数据库编写 SQL 单元格。",
          "**发布为应用。**`marimo run notebook.py` 将笔记本作为 Web 应用提供。",
          "**作为脚本运行。**用 `python notebook.py` 执行同一文件。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**同一名称定义两次。**每个全局变量只能由一个单元格定义（[响应式指南](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)）。",
          "**跨单元格修改对象。**marimo 不追踪原地修改，请在定义数据框或列表的单元格内修改（[指南](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)）。",
          "**漏写 /v1。**Ollama 的基础 URL 是 `http://127.0.0.1:11434/v1`；文档称缺少 /v1 会返回 404。",
          "**一直开着 Full access。**[文档](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md)提醒它可在不经审查的情况下运行代码并修改单元格。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**数据与研究人员**，希望笔记本是可复现的纯 Python 文件。",
          "**使用 Git 的团队**，受够了 JSON 笔记本的合并冲突。",
          "**本地 AI 用户**，愿意配置模型服务器，重要工作上只用 Read only 或 Suggest edits。"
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
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Zed](/zh/power-local-llm/zed-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "GPL-3.0 / Apache-2.0",
            "主要区别": "支持 Ollama 和 LM Studio 的通用代码编辑器，不是笔记本"
          },
          {
            "应用": "[dux](/zh/power-local-llm/dux-review)",
            "平台": "Mac, Windows",
            "许可证": "MIT",
            "主要区别": "用本地模型询问 CSV、Parquet 或 Excel 文件"
          },
          {
            "应用": "[Chat2DB](/zh/power-local-llm/chat2db-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "Source-available",
            "主要区别": "带 AI 助手的数据库客户端和 SQL 工作台"
          }
        ],
        "note": "请在各工具页面查看当前支持的平台和许可证。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "marimo 免费吗？",
            "a": "免费，笔记本以 Apache-2.0 开源。开发方还提供托管服务 molab，本文不涉及。"
          },
          {
            "q": "可以关闭 AI 功能吗？",
            "a": "可以。文档示例是在 [ai] 下设 enabled = false，在 [completion] 下设 copilot = false。"
          },
          {
            "q": "支持 MCP 吗？",
            "a": "文档介绍了 MCP 服务器和客户端支持，并标注为实验性功能。"
          },
          {
            "q": "能用 GitHub Copilot 吗？",
            "a": "原生支持，需要 Node.js，但代码会发送到云端服务而不是本地模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "marimo 适合想要像真正 Python 代码那样运行、又能由本机模型提供 AI 帮助的笔记本的人。本地配置需要几个步骤，Full access 模式需谨慎：只在可以接受运行未经审查代码的场合使用。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[marimo.io](https://marimo.io) — 产品介绍，2026年12月25日查阅。",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — 对话模式与 Full access 警告。",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — Ollama 和 LM Studio 配置。",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — 信任模型与认证。",
          "[marimo terms](https://marimo.io/pages/legal/terms) — 运营方、适用法律和隐私链接。",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — 版本与日期。",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme)：笔记本格式与功能。",
          "[响应式指南](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)：单元格规则。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Zed 评测](/zh/power-local-llm/zed-review) — 支持本地模型的代码编辑器。",
          "[dux 评测](/zh/power-local-llm/dux-review) — 用本地 AI 查询数据文件。",
          "[Chat2DB 评测](/zh/power-local-llm/chat2db-review) — 带 AI 辅助的数据库客户端。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "marimo 评测：以 .py 文件保存的响应式 Python 笔记本",
      "description": "marimo 以响应式方式运行 Python 单元格，保存为 .py 文件，并可使用 Ollama 或 LM Studio。本文介绍安装、硬件、用法和替代方案。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/marimo-review",
      "inLanguage": "zh",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "想了解 marimo 如何搭配本地 AI、AI 对话有哪些权限以及开发方是谁的 Python 与数据用户。"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/marimo-review"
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
          "name": "marimo：支持本地 AI 的响应式 Python 笔记本",
          "item": "https://www.promptquorum.com/zh/power-local-llm/marimo-review"
        }
      ]
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "مراجعة marimo: دفاتر Python تفاعلية محفوظة كملفات .py",
    "seoTitle": "مراجعة marimo: دفاتر تفاعلية محفوظة كملفات .py",
    "intro": "marimo دفتر Python تفاعلي مفتوح المصدر. يمكن لمحادثة الذكاء الاصطناعي وإكمال الشيفرة في محرره استخدام نماذج محلية عبر Ollama أو LM Studio. تغطي هذه المراجعة التثبيت والإعداد والعتاد والنماذج المحلية والأخطاء الشائعة والبدائل.",
    "metaDescription": "يشغّل marimo خلايا Python تفاعلياً ويحفظها كملفات .py ويمكنه استخدام Ollama أو LM Studio. التثبيت والعتاد والاستخدام والبدائل.",
    "twitterDescription": "يشغّل marimo خلايا Python تفاعلياً ويحفظها كملفات .py ويمكنه استخدام Ollama أو LM Studio. التثبيت والعتاد والاستخدام والبدائل.",
    "audience": "مستخدمو Python والبيانات الراغبون في معرفة كيف يعمل marimo مع الذكاء الاصطناعي المحلي وما المسموح لمحادثته ومن يقف وراءه.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة marimo",
    "targetKeywords": [
      "مراجعة marimo",
      "marimo و Ollama",
      "marimo نموذج محلي",
      "مساعد الذكاء الاصطناعي marimo",
      "marimo مقابل jupyter",
      "دفتر Python تفاعلي"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**marimo دفتر Python مجاني برخصة Apache-2.0 يعيد تشغيل الخلايا المعتمِدة تلقائياً ويحفظ كل دفتر كملف .py عادي يناسب Git.** ويعمل الملف نفسه كبرنامج نصي أو تطبيق ويب، ويمكن لميزات الذكاء الاصطناعي في المحرر استخدام نموذج محلي عبر Ollama أو LM Studio.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع marimo استخدام نموذج ذكاء اصطناعي محلي؟",
        "answer": "نعم. تشرح الوثائق إعداد Ollama وLM Studio: توجّه marimo إلى الخادم المحلي وتحدد نموذجًا للمحادثة والتحرير والإكمال.",
        "bullets": [
          "التثبيت بأمر واحد: pip install marimo.",
          "ميزات الذكاء الاصطناعي اختيارية ويمكن إيقافها من الإعدادات.",
          "يمكن أيضًا تصدير الدفتر إلى صفحات WebAssembly أو تشغيله كسكربت أو تطبيق ويب."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو marimo؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول",
        "anchor": "get-it"
      },
      {
        "label": "الإعداد خطوة بخطوة",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "التشغيل مع الذكاء الاصطناعي المحلي",
        "anchor": "local-ai-setup"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "marimo دفتر Python تفاعلي مع مساعدة ذكاء اصطناعي اختيارية يمكنها العمل على نموذج محلي."
          },
          {
            "type": "plain-terms",
            "text": "تكتب Python في خلايا، وعند تغيير إحداها تتحدث الخلايا المعتمدة عليها. ويمكن لمساعد أن يعينك بنموذج على جهازك إن أعددته."
          }
        ],
        "items": [
          "صدر الإصدار 0.26.1 في 3 ديسمبر 2026، وأحدث الإيداعات التي تحققنا منها بتاريخ 30 ديسمبر 2026.",
          "الذكاء الاصطناعي المحلي: Ollama وLM Studio موثقان، والمزوّدون المستضافون يعملون أيضًا.",
          "ملف .py واحد يعمل دفتراً أو برنامجاً نصياً أو تطبيق ويب.",
          "الجهة المطوّرة Marimo Inc. التي أعلنت في أكتوبر 2025 انضمامها إلى CoreWeave."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة marimo عملياً؛ المعلومات مأخوذة من موقع المطوّر ووثائقه وGitHub."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**الوصول الكامل.** توفر لوحة المحادثة Read only وSuggest edits وFull access. وتحذر الوثائق من أن Full access قد ينفّذ أي شيفرة Python ويغيّر الخلايا وحالة التشغيل دون مراجعة، وقد تكون النتائج مدمّرة.",
          "**الثقة بالمشاريع.** تشغيل الخلايا يعني تشغيل الشيفرة، وتشير وثائق الأمان إلى أن ملفات المشروع قد تغيّر الإعدادات وتثبّت شيفرة، فلا تفتح إلا المشاريع الموثوقة.",
          "**نشر التطبيقات.** مع marimo run يصبح الدفتر تطبيق ويب، ويجب ضبط المصادقة بالرمز عبر خيارات أو middleware.",
          "**الخصوصية.** تحيل [شروط](https://marimo.io/pages/legal/terms) شركة Marimo Inc. إلى سياسة خصوصية [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy) لا إلى سياسة خاصة بـ marimo."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو marimo؟",
        "content": [
          "**marimo دفتر يؤدي فيه تشغيل خلية أو تغييرها إلى تحديث الخلايا المعتمدة عليها، فتبقى الشيفرة والمخرجات متسقة.** وهو مكتوب بلغة Python، ويتضمن خلايا SQL، ويحفظ الدفاتر كملفات ‎.py عادية مناسبة لـ Git.",
          "المطوّر هو Marimo Inc. والإصدار الحالي هو [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1) بتاريخ 3 ديسمبر 2026، وأحدث الإيداعات التي تحققنا منها بتاريخ 30 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول",
        "content": [
          "**marimo مجاني ومفتوح المصدر، ويُثبَّت من الطرفية داخل بيئة Python (الإصدار 3.11 أو أحدث).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "التثبيت",
            "طريقة الحصول": "pip install marimo (أو uv أو Pixi أو conda)"
          },
          {
            "الخيار": "إضافات الذكاء",
            "طريقة الحصول": "pip install \"marimo[recommended]\""
          },
          {
            "الخيار": "إضافات المحرر",
            "طريقة الحصول": "إضافتان لـ VS Code وPyCharm"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[marimo.io](https://marimo.io)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "رابط ضمن الشروط: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)"
          }
        ],
        "note": "لا يوجد مثبّت لسطح المكتب مع الإصدار، وتحتاج إلى الطرفية."
      },
      "setup": {
        "id": "setup",
        "title": "الإعداد خطوة بخطوة",
        "content": [
          "**ثبّت marimo في بيئة Python ثم افتح المحرر.**"
        ],
        "numberedItems": [
          "استخدم Python 3.11 أو أحدث، ويفضّل في بيئة افتراضية.",
          "نفّذ `pip install marimo`، أو `pip install \"marimo[recommended]\"` لإضافة المكوّنات الموصى بها.",
          "نفّذ `marimo tutorial intro` لفتح أول دفتر.",
          "أنشئ دفترك بالأمر `marimo edit notebook.py`.",
          "للذكاء الاصطناعي المحلي شغّل Ollama أو LM Studio وأدخل المزوّد والنموذج في إعدادات الدفتر."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**يعمل marimo داخل Python، والبيانات والنموذج المحلي هي التي تحدد العتاد.**"
        ],
        "items": [
          "**البرمجيات:** Python 3.11 أو أحدث.",
          "**الأنظمة:** Windows وmacOS وLinux.",
          "**النماذج المحلية:** تحدد ذاكرة ومعالج رسومات النموذج المشغَّل في Ollama أو LM Studio؛ ولا تذكر صفحات marimo المدرجة في المصادر حداً أدنى لـ marimo نفسه."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "التشغيل مع الذكاء الاصطناعي المحلي",
        "content": [
          "**يُربط المزوّد من إعدادات الدفتر أو ملف marimo.toml.** تُكتب النماذج بصيغة provider/model، مع إعدادات منفصلة للمحادثة وتحرير الخلايا والإكمال.",
          "مع Ollama ثبّت حزمة openai ونزّل نموذجاً واضبط العنوان الأساسي على http://127.0.0.1:11434/v1؛ وتحذّر الوثائق من أن إغفال ‎/v1 يسبب أخطاء 404. ومع LM Studio العنوان الموثَّق هو http://127.0.0.1:1234/v1."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**استكشاف البيانات.** حمّل جدولاً وحرّك شريط التصفية فتتحدث الخلايا المعتمِدة.",
          "**استعلام بـ SQL.** اكتب خلية SQL على إطار بيانات أو قاعدة بيانات.",
          "**نشر تطبيق.** يقدّم `marimo run notebook.py` الدفتر كتطبيق ويب.",
          "**تشغيل كبرنامج نصي.** نفّذ الملف نفسه بالأمر `python notebook.py`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تعريف الاسم مرتين.** لا يجوز تعريف المتغير العام إلا في خلية واحدة ([دليل التفاعلية](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**التعديل عبر الخلايا.** لا يتتبع marimo التعديلات، فعدّل إطار البيانات أو القائمة في الخلية التي تعرّفه ([الدليل](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**نسيان ‎/v1.** العنوان الأساسي لـ Ollama هو `http://127.0.0.1:11434/v1`، وبدونه تذكر الوثائق أخطاء 404.",
          "**ترك Full access مفعّلاً.** تحذّر [الوثائق](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) من أنه يشغّل الشيفرة ويغيّر الخلايا دون مراجعة."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو البيانات والبحث** الذين يريدون دفاتر قابلة لإعادة الإنتاج في ملفات Python.",
          "**الفرق التي تستخدم Git** وتعبت من تعارضات دفاتر JSON.",
          "**مستخدمو الذكاء الاصطناعي المحلي** المستعدون لإعداد خادم نماذج وإبقاء المساعد على Read only أو Suggest edits في الأمور المهمة."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Zed](/ar/power-local-llm/zed-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "GPL-3.0 / Apache-2.0",
            "الفرق الأساسي": "محرر شيفرة عام يدعم Ollama وLM Studio وليس دفترًا"
          },
          {
            "التطبيق": "[dux](/ar/power-local-llm/dux-review)",
            "المنصات": "Mac, Windows",
            "الترخيص": "MIT",
            "الفرق الأساسي": "أسئلة عن ملفات CSV وParquet وExcel بنموذج محلي"
          },
          {
            "التطبيق": "[Chat2DB](/ar/power-local-llm/chat2db-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "Source-available",
            "الفرق الأساسي": "عميل قواعد بيانات ومساحة SQL بمساعد ذكاء اصطناعي"
          }
        ],
        "note": "راجع صفحة كل أداة لمعرفة المنصات والرخصة الحالية."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل marimo مجاني؟",
            "a": "نعم، الدفتر مفتوح المصدر برخصة Apache-2.0. وتقدم الشركة أيضًا خدمة molab المستضافة ولا تغطيها هذه المراجعة."
          },
          {
            "q": "هل يمكن إيقاف ميزات الذكاء الاصطناعي؟",
            "a": "نعم. تعرض الوثائق ضبط enabled = false تحت [ai] وcopilot = false تحت [completion]."
          },
          {
            "q": "هل يدعم MCP؟",
            "a": "تصف الوثائق خادم MCP وعميله وتعدّ ذلك تجريبيًا."
          },
          {
            "q": "هل أستطيع استخدام GitHub Copilot؟",
            "a": "نعم، فهو مدعوم أصلًا ويحتاج إلى Node.js، لكن الشيفرة تُرسل حينها إلى خدمة مستضافة لا إلى نموذج محلي."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب marimo من يريد دفتراً يتصرف كشيفرة Python حقيقية ويحصل على مساعدة الذكاء الاصطناعي من نموذج على جهازه. يحتاج الإعداد المحلي إلى بضع خطوات، ووضع Full access يستدعي الحذر: استخدمه فقط حيث يكون تشغيل شيفرة غير مراجَعة مقبولاً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[marimo.io](https://marimo.io) — وصف المنتج، قُرئ في 25 ديسمبر 2026.",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — أوضاع المحادثة وتحذير Full access.",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — إعداد Ollama وLM Studio.",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — نموذج الثقة والمصادقة.",
          "[marimo terms](https://marimo.io/pages/legal/terms) — الجهة المشغّلة والقانون الواجب ورابط الخصوصية.",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — الإصدار وتاريخه.",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme): تنسيق الدفتر والميزات.",
          "[دليل التفاعلية](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md): قواعد الخلايا."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Zed](/ar/power-local-llm/zed-review) — محرر شيفرة يعمل مع النماذج المحلية.",
          "[مراجعة dux](/ar/power-local-llm/dux-review) — إجابات بالذكاء الاصطناعي المحلي عن ملفات بياناتك.",
          "[مراجعة Chat2DB](/ar/power-local-llm/chat2db-review) — عميل قواعد بيانات بمساعدة ذكية.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "مراجعة marimo: دفاتر Python تفاعلية محفوظة كملفات .py",
      "description": "يشغّل marimo خلايا Python تفاعلياً ويحفظها كملفات .py ويمكنه استخدام Ollama أو LM Studio. التثبيت والعتاد والاستخدام والبدائل.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/marimo-review",
      "inLanguage": "ar",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "مستخدمو Python والبيانات الراغبون في معرفة كيف يعمل marimo مع الذكاء الاصطناعي المحلي وما المسموح لمحادثته ومن يقف وراءه."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/marimo-review"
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
          "name": "marimo: دفتر Python تفاعلي مع ذكاء اصطناعي محلي",
          "item": "https://www.promptquorum.com/ar/power-local-llm/marimo-review"
        }
      ]
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Coding Assistants",
    "title": "marimo 리뷰: .py 파일로 저장하는 반응형 Python 노트북",
    "seoTitle": "marimo 리뷰: .py로 저장하는 반응형 노트북",
    "intro": "marimo는 오픈소스 반응형 Python 노트북입니다. 편집기의 AI 채팅과 코드 완성은 Ollama나 LM Studio를 통해 로컬 모델을 사용할 수 있습니다. 이 리뷰는 설치, 설정, 하드웨어, 로컬 모델, 흔한 실수, 대안을 다룹니다.",
    "metaDescription": "marimo는 Python 셀을 반응형으로 실행해 .py 파일로 저장하며 Ollama나 LM Studio도 쓸 수 있습니다. 설치, 하드웨어, 사용법, 대안을 정리했습니다.",
    "twitterDescription": "marimo는 Python 셀을 반응형으로 실행해 .py 파일로 저장하며 Ollama나 LM Studio도 쓸 수 있습니다. 설치, 하드웨어, 사용법, 대안을 정리했습니다.",
    "audience": "marimo가 로컬 AI와 어떻게 작동하는지, AI 채팅에 무엇이 허용되는지, 누가 만드는지 알고 싶은 Python·데이터 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "marimo 리뷰",
    "targetKeywords": [
      "marimo 리뷰",
      "marimo ollama",
      "marimo 로컬 LLM",
      "marimo AI 도우미",
      "marimo jupyter 비교",
      "반응형 노트북"
    ],
    "current_models_mentioned": [
      "CodeLlama",
      "Llama 3.1",
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**marimo는 의존하는 셀을 자동으로 다시 실행하고 각 노트북을 Git에 알맞은 일반 .py 파일로 저장하는 Apache-2.0 무료 Python 노트북입니다.** 같은 파일을 스크립트나 웹 앱으로 실행할 수 있고, 편집기의 AI 기능은 Ollama나 LM Studio를 통해 로컬 모델을 쓸 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "marimo에서 로컬 AI 모델을 쓸 수 있나요?",
        "answer": "가능합니다. 문서에 Ollama와 LM Studio 설정이 있으며, 로컬 서버를 지정하고 채팅·편집·완성용 모델을 각각 정합니다.",
        "bullets": [
          "pip install marimo 한 줄로 설치합니다.",
          "AI 기능은 선택 사항이며 설정에서 끌 수 있습니다.",
          "WebAssembly 페이지로 내보내거나 스크립트·웹 앱으로도 실행합니다."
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
        "label": "설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "marimo란 무엇인가요?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "단계별 설정",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 AI로 사용하기",
        "anchor": "local-ai-setup"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "marimo는 로컬 모델로도 동작하는 AI 지원을 갖춘 반응형 Python 노트북입니다."
          },
          {
            "type": "plain-terms",
            "text": "셀에 Python을 쓰면, 한 셀을 바꿀 때 의존하는 셀도 갱신됩니다. 설정하면 내 컴퓨터의 모델이 코드 작성을 돕습니다."
          }
        ],
        "items": [
          "버전 0.26.1은 2026년 12월 3일에 출시되었고, 확인한 최신 커밋은 2026년 12월 30일입니다.",
          "로컬 AI: Ollama와 LM Studio가 문서화되어 있고 호스팅 서비스도 사용할 수 있습니다.",
          "하나의 .py 파일이 노트북, 스크립트, 웹 앱이 됩니다.",
          "개발사는 Marimo Inc.이며 2025년 10월 CoreWeave 합류를 발표했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 marimo를 직접 테스트하지 않았으며, 내용은 개발사의 웹사이트, 문서, GitHub에 근거합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치하기 전에",
        "items": [
          "**Full access.** 채팅 패널에는 Read only, Suggest edits, Full access가 있습니다. 문서는 Full access가 임의의 Python을 실행하고 확인 없이 셀과 실행 상태를 바꿀 수 있으며 결과가 파괴적일 수 있다고 경고합니다.",
          "**프로젝트 신뢰.** 셀 실행은 곧 코드 실행입니다. 보안 문서에 따르면 프로젝트 파일이 설정을 바꾸고 코드를 설치할 수도 있으므로 믿을 수 있는 것만 여세요.",
          "**앱 배포.** marimo run을 쓰면 노트북이 웹 앱이 되며, 토큰 인증은 옵션이나 미들웨어로 설정해야 합니다.",
          "**개인정보.** Marimo Inc.의 [이용약관](https://marimo.io/pages/legal/terms)은 자체 방침이 아니라 [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)의 개인정보 처리방침을 안내합니다."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "marimo란 무엇인가요?",
        "content": [
          "**marimo는 셀을 실행하거나 바꾸면 의존하는 셀도 함께 갱신되어 코드와 출력이 어긋나지 않는 노트북입니다.** Python으로 작성되었고 SQL 셀을 내장하며, Git에 적합한 일반 .py 파일로 저장합니다.",
          "개발사는 Marimo Inc.입니다. 현재 버전은 2026년 12월 3일의 [0.26.1](https://github.com/marimo-team/marimo/releases/tag/0.26.1)이며, 확인한 최신 커밋은 2026년 12월 30일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**marimo는 무료 오픈소스이며 터미널에서 Python 환경(3.11 이상)에 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "설치",
            "받는 방법": "pip install marimo (uv, Pixi, conda 가능)"
          },
          {
            "항목": "AI 추가 기능",
            "받는 방법": "pip install \"marimo[recommended]\""
          },
          {
            "항목": "편집기 확장",
            "받는 방법": "VS Code와 PyCharm 확장"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[marimo.io](https://marimo.io)"
          },
          {
            "항목": "개인정보",
            "받는 방법": "약관 내 링크: [CoreWeave](https://docs.coreweave.com/policies/terms-of-service/privacy-policy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/marimo-team/marimo](https://github.com/marimo-team/marimo) (Apache-2.0)"
          }
        ],
        "note": "릴리스에 데스크톱 설치 파일이 없으므로 터미널이 필요합니다."
      },
      "setup": {
        "id": "setup",
        "title": "단계별 설정",
        "content": [
          "**Python 환경에 marimo를 설치한 뒤 편집기를 엽니다.**"
        ],
        "numberedItems": [
          "Python 3.11 이상을 쓰며 가상 환경을 권합니다.",
          "`pip install marimo`를 실행합니다. 권장 추가 기능까지는 `pip install \"marimo[recommended]\"`입니다.",
          "`marimo tutorial intro`로 첫 노트북을 엽니다.",
          "`marimo edit notebook.py`로 자신의 노트북을 만듭니다.",
          "로컬 AI는 Ollama나 LM Studio를 실행하고 노트북 설정에 제공업체와 모델을 입력합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**marimo는 Python에서 동작하므로 데이터와 로컬 모델이 필요 사양을 정합니다.**"
        ],
        "items": [
          "**소프트웨어:** Python 3.11 이상.",
          "**운영체제:** Windows, macOS, Linux.",
          "**로컬 모델:** 메모리와 GPU는 Ollama나 LM Studio에서 돌리는 모델에 달렸으며, 출처에 적은 marimo 페이지에는 marimo 자체의 최소 사양이 없습니다."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "로컬 AI로 사용하기",
        "content": [
          "**제공자는 노트북 설정이나 marimo.toml에서 연결합니다.** 모델은 provider/model 형식으로 쓰며 채팅, 셀 편집, 자동 완성을 따로 설정합니다.",
          "Ollama는 openai 패키지를 설치하고 모델을 받은 뒤 기본 URL을 http://127.0.0.1:11434/v1로 설정합니다. /v1을 빠뜨리면 404 오류가 난다고 문서에 나옵니다. LM Studio의 문서상 기본 URL은 http://127.0.0.1:1234/v1입니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**데이터 탐색.** 표를 불러와 필터 슬라이더를 움직이면 의존 셀이 갱신됩니다.",
          "**SQL 조회.** 데이터프레임이나 데이터베이스에 SQL 셀을 작성합니다.",
          "**앱 배포.** `marimo run notebook.py`가 노트북을 웹 앱으로 제공합니다.",
          "**스크립트 실행.** 같은 파일을 `python notebook.py`로 실행합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**같은 이름을 두 번 정의.** 전역 변수는 한 셀에서만 정의할 수 있습니다([반응성 안내](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**셀을 넘어 객체 변경.** marimo는 변경을 추적하지 않으므로 데이터프레임이나 리스트는 정의한 셀에서 바꿉니다([안내](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md)).",
          "**/v1 누락.** Ollama 기본 URL은 `http://127.0.0.1:11434/v1`이며, 빠지면 404가 난다고 문서에 나옵니다.",
          "**Full access를 켜 둔 채 사용.** [문서](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md)는 검토 없이 코드를 실행하고 셀을 바꿀 수 있다고 경고합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**데이터·연구 사용자**로, 재현 가능한 노트북을 순수 Python 파일로 원하는 분.",
          "**Git을 쓰는 팀**으로, JSON 노트북의 병합 충돌에 지친 분.",
          "**로컬 AI 사용자**로, 모델 서버를 설정하고 중요한 작업에는 Read only나 Suggest edits만 쓸 분."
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
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Zed](/ko/power-local-llm/zed-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "GPL-3.0 / Apache-2.0",
            "핵심 차이": "노트북이 아닌, Ollama·LM Studio를 지원하는 범용 코드 편집기"
          },
          {
            "앱": "[dux](/ko/power-local-llm/dux-review)",
            "플랫폼": "Mac, Windows",
            "라이선스": "MIT",
            "핵심 차이": "CSV·Parquet·Excel 파일을 로컬 모델에게 질문"
          },
          {
            "앱": "[Chat2DB](/ko/power-local-llm/chat2db-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "Source-available",
            "핵심 차이": "AI 도우미가 있는 데이터베이스 클라이언트·SQL 작업 공간"
          }
        ],
        "note": "현재 지원 플랫폼과 라이선스는 각 도구의 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "marimo는 무료인가요?",
            "a": "네, 노트북은 Apache-2.0 오픈소스입니다. 개발사는 호스팅 서비스 molab도 운영하지만 이 리뷰에서는 다루지 않습니다."
          },
          {
            "q": "AI 기능을 끌 수 있나요?",
            "a": "가능합니다. 문서는 [ai]에 enabled = false, [completion]에 copilot = false를 설정하는 예를 보여 줍니다."
          },
          {
            "q": "MCP를 지원하나요?",
            "a": "문서에 MCP 서버와 클라이언트 지원이 실험적 기능으로 설명되어 있습니다."
          },
          {
            "q": "GitHub Copilot을 쓸 수 있나요?",
            "a": "기본 지원하며 Node.js가 필요합니다. 다만 코드는 로컬 모델이 아닌 호스팅 서비스로 전송됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "marimo는 실제 Python 코드처럼 동작하는 노트북과 내 컴퓨터 모델의 AI 도움을 원하는 사람에게 맞습니다. 로컬 설정에는 몇 단계가 필요하고 Full access 모드는 주의해야 합니다. 검토하지 않은 코드를 실행해도 되는 경우에만 쓰십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[marimo.io](https://marimo.io) — 제품 설명, 2026년 12월 25일 확인.",
          "[marimo AI assistance docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/editor_features/ai_completion.md) — 채팅 모드와 Full access 경고.",
          "[marimo LLM providers docs](https://github.com/marimo-team/marimo/blob/main/docs/guides/configuration/llm_providers.md) — Ollama와 LM Studio 설정.",
          "[marimo security docs](https://github.com/marimo-team/marimo/blob/main/docs/security.md) — 신뢰 모델과 인증.",
          "[marimo terms](https://marimo.io/pages/legal/terms) — 운영사, 준거법, 개인정보 링크.",
          "[marimo 0.26.1 release](https://github.com/marimo-team/marimo/releases/tag/0.26.1) — 버전과 날짜.",
          "[Marimo is Joining CoreWeave](https://marimo.io/blog/joining-coreweave) — 2025-10-30.",
          "[README](https://github.com/marimo-team/marimo#readme): 노트북 형식과 기능.",
          "[반응성 안내](https://github.com/marimo-team/marimo/blob/main/docs/guides/reactivity.md): 셀 규칙."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Zed 리뷰](/ko/power-local-llm/zed-review) — 로컬 모델을 지원하는 코드 편집기.",
          "[dux 리뷰](/ko/power-local-llm/dux-review) — 데이터 파일을 로컬 AI로 질문하는 앱.",
          "[Chat2DB 리뷰](/ko/power-local-llm/chat2db-review) — AI를 지원하는 데이터베이스 클라이언트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "marimo 리뷰: .py 파일로 저장하는 반응형 Python 노트북",
      "description": "marimo는 Python 셀을 반응형으로 실행해 .py 파일로 저장하며 Ollama나 LM Studio도 쓸 수 있습니다. 설치, 하드웨어, 사용법, 대안을 정리했습니다.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/marimo-review",
      "inLanguage": "ko",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "marimo가 로컬 AI와 어떻게 작동하는지, AI 채팅에 무엇이 허용되는지, 누가 만드는지 알고 싶은 Python·데이터 사용자."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "marimo"
        },
        {
          "@type": "Thing",
          "name": "Python notebook"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "local AI"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/marimo-review"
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
          "name": "marimo: 로컬 AI를 쓰는 반응형 Python 노트북",
          "item": "https://www.promptquorum.com/ko/power-local-llm/marimo-review"
        }
      ]
    }
  }
}
