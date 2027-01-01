// QMD Review (tobi/qmd, Tobias Lütke)
// Slug: qmd-review
// Sources read 2026-12-25, no hands-on testing: github.com/tobi/qmd (README, CHANGELOG, LICENSE, release v2.9.0, issues 735/897/952/1121, commits),
// npm registry @tobilu/qmd 2.9.0, GitHub profile. No separate website (repo homepage field empty). Free, MIT: no prices to localise. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://github.com/tobi/qmd",
    "nugget": {
      "angle": "hybrid search with re-ranking on your own machine, usable by agents over MCP",
      "fact": "The README says QMD combines keyword search, vector search and LLM re-ranking, all local through node-llama-cpp with GGUF models, and exposes an MCP server.",
      "sourceUrl": "https://github.com/tobi/qmd#readme",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "QMD Review: Local Hybrid Search for Notes and AI Agents",
    "seoTitle": "QMD Review: Local Hybrid Search for Notes and Agents",
    "intro": "QMD is an open-source command-line search engine for your Markdown notes, transcripts and documentation, published by Tobias Lütke as [tobi/qmd](https://github.com/tobi/qmd). Version 2.9.0 is the latest release, and the repository was last updated on December 19, 2026.",
    "metaDescription": "QMD searches your Markdown notes with keyword, vector and re-ranking models on your own computer and serves AI agents over MCP. Setup and models.",
    "twitterDescription": "Search your notes with keywords, vectors and re-ranking on your own machine, and let your AI agent query them over MCP.",
    "audience": "People who want to search their own notes and documents on their computer, or give a coding agent that search, and need to know the download size and the open problems first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qmd review",
    "targetKeywords": [
      "qmd review",
      "qmd search",
      "tobi qmd",
      "qmd local search",
      "qmd mcp server",
      "qmd markdown search",
      "qmd install"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QMD searches your notes with keyword, vector and re-ranking models that run on your own computer, and your AI agent can query it over MCP.** It is a free terminal tool installed with npm or Bun; the three default models, about 2 GB together, download on first use.",
    "quickAnswerTop": {
      "en": {
        "question": "Can QMD search my notes without sending them to a cloud service?",
        "answer": "By default, yes: the [README](https://github.com/tobi/qmd#readme) says keyword search, vector search and re-ranking run on your machine. Remote model endpoints exist only if you configure them.",
        "bullets": [
          "Keyword search (`qmd search`) is separate from the model-based hybrid search.",
          "Needs Node.js 22 or newer, or Bun 1.0 or newer.",
          "Offers an MCP server so AI agents can query your index.",
          "MIT licence."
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
        "label": "Before You Install QMD",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is QMD?",
        "anchor": "what-is-qmd"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up QMD",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Models Used",
        "anchor": "local-models"
      },
      {
        "label": "Documented Features",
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "QMD is a free, open-source search tool that finds passages in your own text files from the command line."
          },
          {
            "type": "plain-terms",
            "text": "You tell it which folders to index, it builds a search database on your disk, and you or an AI agent ask it questions."
          }
        ],
        "items": [
          "Three search modes: keyword (BM25), meaning-based (vector) and a hybrid with a re-ranking model.",
          "Output formats such as JSON and file lists are meant for scripts and agents.",
          "The index is a SQLite file in your user cache folder.",
          "Also usable as a library from Node.js or Bun programs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the README, changelog, release page and issue tracker read on December 25, 2026. No testing by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install QMD",
        "content": "**Plan for the model downloads and the terminal setup before you try QMD.**",
        "items": [
          "What the quick start does not show first: the three default models are about 300 MB, 640 MB and 1.1 GB and are fetched from Hugging Face on first use, per the [README](https://github.com/tobi/qmd#readme).",
          "Known problems: the [changelog](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) lists as unreleased a fix so that embeddings cover the whole text of a chunk; after it ships, run `qmd embed --force`. Users also report a [freeze on Apple M5 Max](https://github.com/tobi/qmd/issues/735) and [slow vector search on large collections](https://github.com/tobi/qmd/issues/952).",
          "Be careful: the optional HTTP server has no authentication. It listens on localhost by default; the README says to add your own before exposing it.",
          "Alternatives: [Smart Connections](/power-local-llm/smart-connections-review) if your notes live in Obsidian, [Khoj](/power-local-llm/khoj-ai-second-brain-review) if you want a chat assistant over your files.",
          "What this page adds: download size, open reports, the remote options and three alternatives in one place."
        ],
        "note": "Read on December 25, 2026; issue entries are user reports."
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "What Is QMD?",
        "content": [
          "**QMD (Query Markup Documents) is a search engine that runs on your own computer and indexes folders of notes, meeting transcripts and documentation.** It combines full-text search, vector search and re-ranking, using GGUF models through node-llama-cpp.",
          "You can attach short context descriptions to folders, which are returned with matching results so that a language model can choose better. For code files in TypeScript, JavaScript, Python, Go and Rust, it can split text along the code structure."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**QMD is installed from the npm registry; the project page is on GitHub and no separate website was found.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Install",
            "How to get it": "`npm install -g @tobilu/qmd` or `bun install -g @tobilu/qmd`"
          },
          {
            "Option": "Try without installing",
            "How to get it": "`npx @tobilu/qmd` or `bunx @tobilu/qmd`"
          },
          {
            "Option": "Claude Code",
            "How to get it": "`claude plugin marketplace add tobi/qmd`, then `claude plugin install qmd@qmd`"
          },
          {
            "Option": "Project page",
            "How to get it": "[github.com/tobi/qmd](https://github.com/tobi/qmd) (no separate website found)"
          },
          {
            "Option": "Latest release",
            "How to get it": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0), published November 18, 2026"
          },
          {
            "Option": "Price",
            "How to get it": "Free, MIT licence"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found; it is a command-line tool from a repository"
          }
        ],
        "note": "A terminal is required on every platform; there is no desktop installer."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up QMD",
        "content": [
          "**The order follows the [README quick start](https://github.com/tobi/qmd#quick-start).**"
        ],
        "numberedItems": [
          "Install with `npm install -g @tobilu/qmd` or `bun install -g @tobilu/qmd`; on a Mac, run `brew install sqlite` first.",
          "Add a folder: `qmd collection add ~/notes --name notes`.",
          "Describe it so results carry context: `qmd context add qmd://notes \"Personal notes and ideas\"`.",
          "Build the vectors with `qmd embed`.",
          "Search with `qmd query \"quarterly planning process\"`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**QMD needs a JavaScript runtime, disk space for the default models and, on a Mac, Homebrew SQLite.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Runtime",
            "What the sources say": "Node.js 22 or newer, or Bun 1.0 or newer"
          },
          {
            "Item": "macOS",
            "What the sources say": "`brew install sqlite` for extension support"
          },
          {
            "Item": "Models",
            "What the sources say": "About 2 GB in total for the three defaults"
          },
          {
            "Item": "Index location",
            "What the sources say": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "Item": "RAM or GPU minimum",
            "What the sources say": "Not stated"
          }
        ],
        "note": "The default embedding model is optimised for English. For Chinese, Japanese or Korean notes the README suggests a Qwen3 embedding model and re-indexing."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Models Used",
        "items": [
          "`embeddinggemma-300M-Q8_0` (about 300 MB): vector embeddings, optimised for English.",
          "`qwen3-reranker-0.6b-q8_0` (about 640 MB): re-ranking.",
          "`qmd-query-expansion-1.7B-q4_k_m` (about 1.1 GB): query expansion.",
          "They are downloaded from Hugging Face and cached in `~/.cache/qmd/models/`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Documented Features",
        "content": [
          "**These features come from the README.**"
        ],
        "items": [
          "**Collections.** Index several folders under names and search one or all of them.",
          "**MCP server.** Tools to query, fetch documents and check index status, over stdio or HTTP.",
          "**Metadata filters.** Narrow results by fields from your documents.",
          "**Document processors.** New in 2.9.0: turn other source files into Markdown index documents.",
          "**Explain mode.** Shows how each result was scored."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Keyword search.** `qmd search \"project timeline\"` is the fast path.",
          "**Meaning search.** `qmd vsearch \"how to deploy\"`.",
          "**Hybrid with re-ranking.** `qmd query \"quarterly planning process\"`.",
          "**For agents.** `qmd search \"authentication\" --json -n 10` returns structured results.",
          "**Fetch a file.** `qmd get \"meetings/2024-01-15.md\"`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With the default settings, indexing and search run on your computer; the network is used to download the models.** The index, including document text, is stored in your cache folder.",
          "Two options change that. You can point embeddings at an OpenAI-compatible server, which then receives the text to embed, and you can switch re-ranking to TypeSafe’s hosted service. A `.qmd` configuration file that arrives with a cloned project is not trusted until you approve it with `qmd trust`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who use coding agents** and want them to look things up in local notes instead of reading whole folders.",
          "**People with large Markdown collections** who are comfortable in a terminal.",
          "**Not for** anyone who wants a graphical app with a search box; choose a desktop tool instead."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Skipping `qmd embed`.** Semantic search needs the embeddings generated first.",
          "**Missing SQLite on macOS.** The README asks for Homebrew SQLite.",
          "**Slow re-ranking on CPU.** `--no-rerank` skips it.",
          "**Unsure about the setup.** `qmd doctor` checks runtime, sqlite-vec, embeddings and GPU."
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
            "App": "[Smart Connections](/power-local-llm/smart-connections-review)",
            "Platforms": "Mac, Windows, Linux (Obsidian)",
            "Price / license": "Free / source-available",
            "Key difference": "Works inside Obsidian rather than from a terminal"
          },
          {
            "App": "[Khoj](/power-local-llm/khoj-ai-second-brain-review)",
            "Platforms": "Mac, Windows, Linux, web",
            "Price / license": "Free / AGPL 3.0",
            "Key difference": "A chat assistant over your documents, local or cloud models"
          },
          {
            "App": "[Onyx](/power-local-llm/onyx-review)",
            "Platforms": "Web, Linux",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Server for team search and chat"
          }
        ],
        "note": "Check current terms on each project’s own page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does QMD read PDF or Word files?",
            "a": "It is built around text and Markdown. Version 2.9.0 adds processors that can turn other source files into Markdown, which you have to set up yourself."
          },
          {
            "q": "Is QMD made by a company?",
            "a": "The repository belongs to Tobias Lütke’s personal GitHub account; no company is named as its provider."
          },
          {
            "q": "Can several AI tools share one QMD server?",
            "a": "Yes, the README describes `qmd mcp --http` as a long-lived server that avoids loading the models again for each client."
          },
          {
            "q": "Does it run on Windows?",
            "a": "The documentation mentions Windows settings, and some open issue reports concern Windows installs and the background server, so expect to troubleshoot."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "QMD is a focused choice for searching your own text files locally and for giving agents that ability. Weigh the model downloads, the terminal-only setup and the open reports above; if you want a finished desktop app, look elsewhere."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[QMD README](https://github.com/tobi/qmd#readme) — features, requirements, models and server options.",
          "[Changelog](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) — release 2.9.0 and unreleased fixes.",
          "[Release 2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0) — release date.",
          "[Issue 735](https://github.com/tobi/qmd/issues/735) and [issue 952](https://github.com/tobi/qmd/issues/952) — user reports.",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE) — MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Smart Connections Review](/power-local-llm/smart-connections-review) — semantic search inside Obsidian.",
          "[Khoj Review](/power-local-llm/khoj-ai-second-brain-review) — a personal assistant over your documents.",
          "[Onyx Review](/power-local-llm/onyx-review) — self-hosted search and chat for teams.",
          "[Local AI Software Directory](/directory) — more tools for local AI."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "QMD Review: Local Hybrid Search for Notes and AI Agents",
      "description": "QMD searches your Markdown notes with keyword, vector and re-ranking models on your own computer and serves AI agents over MCP. Setup and models.",
      "url": "https://www.promptquorum.com/power-local-llm/qmd-review",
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
      "about": [
        {
          "@type": "Thing",
          "name": "QMD"
        },
        {
          "@type": "Thing",
          "name": "Local search"
        },
        {
          "@type": "Thing",
          "name": "MCP server"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/qmd-review"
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
          "name": "QMD Review",
          "item": "https://www.promptquorum.com/power-local-llm/qmd-review"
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
    "theme": "RAG & Document Chat",
    "title": "QMD Review: Lokale Hybridsuche für Notizen und KI-Agenten",
    "seoTitle": "QMD Review: Lokale Hybridsuche für Notizen und Agenten",
    "intro": "QMD ist eine quelloffene Suchmaschine für die Kommandozeile, die Ihre Markdown-Notizen, Protokolle und Dokumentationen durchsucht; Tobias Lütke veröffentlicht sie als [tobi/qmd](https://github.com/tobi/qmd). Aktuell ist Version 2.9.0, das Repository wurde zuletzt am 19. Dezember 2026 aktualisiert.",
    "metaDescription": "QMD durchsucht Markdown-Notizen mit Stichwort-, Vektor- und Re-Ranking-Modellen auf Ihrem Rechner und dient KI-Agenten per MCP. Einrichtung und Modelle.",
    "twitterDescription": "Notizen per Stichwort, Vektor und Re-Ranking auf dem eigenen Rechner durchsuchen und Ihren KI-Agenten per MCP anfragen lassen.",
    "audience": "Für alle, die eigene Notizen und Dokumente am Rechner durchsuchen oder einem Coding-Agenten diese Suche geben wollen und vorher Downloadgröße und offene Probleme kennen möchten.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qmd review",
    "targetKeywords": [
      "qmd review",
      "qmd suche",
      "tobi qmd",
      "qmd lokale suche",
      "qmd mcp server",
      "qmd markdown suche",
      "qmd installieren"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QMD durchsucht Ihre Notizen mit Stichwort-, Vektor- und Re-Ranking-Modellen auf Ihrem eigenen Rechner, und Ihr KI-Agent kann es per MCP abfragen.** Das kostenlose Terminal-Werkzeug wird mit npm oder Bun installiert; die drei Standardmodelle, zusammen rund 2 GB, werden beim ersten Gebrauch geladen.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann QMD meine Notizen durchsuchen, ohne sie an einen Cloud-Dienst zu senden?",
        "answer": "In der Standardeinstellung ja: Laut [README](https://github.com/tobi/qmd#readme) laufen Stichwortsuche, Vektorsuche und Neusortierung auf Ihrem Rechner. Entfernte Modell-Server gibt es nur, wenn Sie sie konfigurieren.",
        "bullets": [
          "Die Stichwortsuche (`qmd search`) ist getrennt von der modellgestützten Hybridsuche.",
          "Benötigt Node.js 22 oder neuer oder Bun 1.0 oder neuer.",
          "Bringt einen MCP-Server mit, über den KI-Agenten Ihren Index abfragen.",
          "MIT-Lizenz."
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
        "label": "Bevor Sie QMD installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist QMD?",
        "anchor": "what-is-qmd"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "QMD einrichten",
        "anchor": "setup"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Genutzte lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Dokumentierte Funktionen",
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
        "label": "Für wen es geeignet ist",
        "anchor": "who-should-use"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "QMD ist ein kostenloses, quelloffenes Suchwerkzeug, das auf der Kommandozeile Textstellen in Ihren eigenen Dateien findet."
          },
          {
            "type": "plain-terms",
            "text": "Sie nennen die Ordner, QMD legt eine Suchdatenbank auf Ihrer Festplatte an, und Sie oder ein KI-Agent stellen Fragen."
          }
        ],
        "items": [
          "Drei Sucharten: Stichwort (BM25), Bedeutung (Vektor) und eine Hybridsuche mit Neusortierungsmodell.",
          "Ausgabeformate wie JSON und Dateilisten sind für Skripte und Agenten gedacht.",
          "Der Index ist eine SQLite-Datei im Cache-Ordner Ihres Benutzers.",
          "Auch als Bibliothek in Node.js- oder Bun-Programmen nutzbar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind README, Änderungsprotokoll, Release-Seite und Issue-Tracker, gelesen am 25. Dezember 2026. Keine eigenen Tests von PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie QMD installieren",
        "content": "**Planen Sie die Modell-Downloads und die Einrichtung im Terminal ein, bevor Sie QMD ausprobieren.**",
        "items": [
          "Was der Schnellstart nicht zuerst zeigt: Die drei Standardmodelle sind laut [README](https://github.com/tobi/qmd#readme) etwa 300 MB, 640 MB und 1,1 GB groß und werden beim ersten Einsatz von Hugging Face geladen.",
          "Bekannte Probleme: Das [Änderungsprotokoll](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) führt als noch unveröffentlicht eine Korrektur, damit Embeddings den ganzen Text eines Abschnitts erfassen; nach deren Erscheinen ist `qmd embed --force` nötig. Nutzer berichten außerdem von einem [Hänger auf dem Apple M5 Max](https://github.com/tobi/qmd/issues/735) und [langsamer Vektorsuche bei großen Sammlungen](https://github.com/tobi/qmd/issues/952).",
          "Vorsicht: Der optionale HTTP-Server hat keine Anmeldung. Er lauscht standardmäßig auf localhost; laut README sollten Sie vor einer Freigabe selbst eine davorsetzen.",
          "Alternativen: [Smart Connections](/de/power-local-llm/smart-connections-review), wenn Ihre Notizen in Obsidian liegen, [Khoj](/de/power-local-llm/khoj-ai-second-brain-review), wenn Sie einen Chat-Assistenten über Ihren Dateien möchten.",
          "Was diese Seite ergänzt: Downloadgröße, offene Berichte, die entfernten Optionen und drei Alternativen an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; die Issue-Einträge sind Nutzerberichte."
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "Was ist QMD?",
        "content": [
          "**QMD (Query Markup Documents) ist eine Suchmaschine auf Ihrem eigenen Rechner, die Ordner mit Notizen, Besprechungsprotokollen und Dokumentation indexiert.** Sie verbindet Volltextsuche, Vektorsuche und Neusortierung und nutzt dafür GGUF-Modelle über node-llama-cpp.",
          "Sie können Ordnern kurze Kontextbeschreibungen geben, die mit den Treffern zurückkommen, damit ein Sprachmodell besser auswählt. Code-Dateien in TypeScript, JavaScript, Python, Go und Rust kann QMD entlang der Code-Struktur aufteilen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**QMD wird aus der npm-Registry installiert; die Projektseite liegt auf GitHub, eine eigene Website wurde nicht gefunden.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Installation",
            "So erhalten Sie es": "`npm install -g @tobilu/qmd` oder `bun install -g @tobilu/qmd`"
          },
          {
            "Option": "Ohne Installation testen",
            "So erhalten Sie es": "`npx @tobilu/qmd` oder `bunx @tobilu/qmd`"
          },
          {
            "Option": "Claude Code",
            "So erhalten Sie es": "`claude plugin marketplace add tobi/qmd`, danach `claude plugin install qmd@qmd`"
          },
          {
            "Option": "Projektseite",
            "So erhalten Sie es": "[github.com/tobi/qmd](https://github.com/tobi/qmd) (keine eigene Website gefunden)"
          },
          {
            "Option": "Neueste Version",
            "So erhalten Sie es": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0), veröffentlicht am 18. November 2026"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos, MIT-Lizenz"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "Keine gefunden; es ist ein Kommandozeilenwerkzeug aus einem Repository"
          }
        ],
        "note": "Auf jeder Plattform ist ein Terminal nötig; einen Desktop-Installer gibt es nicht."
      },
      "setup": {
        "id": "setup",
        "title": "QMD einrichten",
        "content": [
          "**Die Reihenfolge folgt dem [Schnellstart im README](https://github.com/tobi/qmd#quick-start).**"
        ],
        "numberedItems": [
          "Mit `npm install -g @tobilu/qmd` oder `bun install -g @tobilu/qmd` installieren; auf dem Mac vorher `brew install sqlite`.",
          "Ordner hinzufügen: `qmd collection add ~/notes --name notes`.",
          "Beschreiben, damit Treffer Kontext mitbringen: `qmd context add qmd://notes \"Personal notes and ideas\"`.",
          "Vektoren mit `qmd embed` erzeugen.",
          "Suchen mit `qmd query \"quarterly planning process\"`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "itemHeadings": true,
        "content": [
          "**QMD braucht eine JavaScript-Laufzeit, Speicherplatz für die Standardmodelle und auf dem Mac SQLite aus Homebrew.**"
        ],
        "columns": [
          "Punkt",
          "Laut den Quellen"
        ],
        "rows": [
          {
            "Punkt": "Laufzeit",
            "Laut den Quellen": "Node.js 22 oder neuer oder Bun 1.0 oder neuer"
          },
          {
            "Punkt": "macOS",
            "Laut den Quellen": "`brew install sqlite` für die Erweiterungen"
          },
          {
            "Punkt": "Modelle",
            "Laut den Quellen": "Zusammen rund 2 GB für die drei Standardmodelle"
          },
          {
            "Punkt": "Speicherort des Index",
            "Laut den Quellen": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "Punkt": "Mindest-RAM oder GPU",
            "Laut den Quellen": "Nicht angegeben"
          }
        ],
        "note": "Das Standard-Embedding-Modell ist auf Englisch optimiert. Für chinesische, japanische oder koreanische Notizen schlägt die README ein Qwen3-Embedding-Modell und eine neue Indexierung vor."
      },
      "localModels": {
        "id": "local-models",
        "title": "Genutzte lokale Modelle",
        "items": [
          "`embeddinggemma-300M-Q8_0` (rund 300 MB): Vektor-Embeddings, auf Englisch optimiert.",
          "`qwen3-reranker-0.6b-q8_0` (rund 640 MB): Re-Ranking.",
          "`qmd-query-expansion-1.7B-q4_k_m` (rund 1,1 GB): Anfrageerweiterung.",
          "Sie werden von Hugging Face geladen und in `~/.cache/qmd/models/` gespeichert."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Dokumentierte Funktionen",
        "content": [
          "**Diese Funktionen stammen aus der README.**"
        ],
        "items": [
          "**Sammlungen.** Mehrere Ordner unter Namen indexieren und einzeln oder gemeinsam durchsuchen.",
          "**MCP-Server.** Werkzeuge zum Suchen, Abrufen von Dokumenten und Prüfen des Index, über stdio oder HTTP.",
          "**Metadatenfilter.** Treffer nach Feldern aus Ihren Dokumenten eingrenzen.",
          "**Dokumentprozessoren.** Neu in 2.9.0: andere Quelldateien in Markdown-Indexdokumente umwandeln.",
          "**Explain-Modus.** Zeigt, wie jeder Treffer bewertet wurde."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Stichwortsuche.** `qmd search \"project timeline\"` ist der schnelle Weg.",
          "**Bedeutungssuche.** `qmd vsearch \"how to deploy\"`.",
          "**Hybrid mit Re-Ranking.** `qmd query \"quarterly planning process\"`.",
          "**Für Agenten.** `qmd search \"authentication\" --json -n 10` liefert strukturierte Treffer.",
          "**Datei holen.** `qmd get \"meetings/2024-01-15.md\"`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**In der Standardeinstellung laufen Indexierung und Suche auf Ihrem Rechner; das Netzwerk dient dem Download der Modelle.** Der Index samt Dokumenttext liegt im Cache-Ordner.",
          "Zwei Optionen ändern das. Sie können Embeddings von einem OpenAI-kompatiblen Server berechnen lassen, der dann die Texte erhält, und die Neusortierung auf den gehosteten Dienst von TypeSafe umstellen. Eine `.qmd`-Konfiguration, die mit einem geklonten Projekt kommt, gilt erst nach Ihrer Freigabe mit `qmd trust`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es geeignet ist",
        "items": [
          "**Entwickler mit Coding-Agenten**, die wollen, dass diese in lokalen Notizen nachschlagen, statt ganze Ordner zu lesen.",
          "**Menschen mit großen Markdown-Sammlungen**, die sich im Terminal zurechtfinden.",
          "**Nicht geeignet** für alle, die eine grafische App mit Suchfeld möchten; dann besser ein Desktop-Werkzeug."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**`qmd embed` ausgelassen.** Die semantische Suche braucht zuerst Embeddings.",
          "**SQLite fehlt unter macOS.** Das README verlangt SQLite aus Homebrew.",
          "**Langsames Re-Ranking auf der CPU.** `--no-rerank` überspringt es.",
          "**Unklare Einrichtung.** `qmd doctor` prüft Laufzeit, sqlite-vec, Embeddings und GPU."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Smart Connections](/de/power-local-llm/smart-connections-review)",
            "Plattformen": "Mac, Windows, Linux (Obsidian)",
            "Preis / Lizenz": "Kostenlos / Source-available",
            "Wichtigster Unterschied": "Arbeitet in Obsidian statt im Terminal"
          },
          {
            "App": "[Khoj](/de/power-local-llm/khoj-ai-second-brain-review)",
            "Plattformen": "Mac, Windows, Linux, Web",
            "Preis / Lizenz": "Kostenlos / AGPL 3.0",
            "Wichtigster Unterschied": "Chat-Assistent über Ihren Dokumenten, lokale oder Cloud-Modelle"
          },
          {
            "App": "[Onyx](/de/power-local-llm/onyx-review)",
            "Plattformen": "Web, Linux",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Server für Suche und Chat im Team"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen auf den Projektseiten."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Liest QMD PDF- oder Word-Dateien?",
            "a": "Es ist auf Text und Markdown ausgelegt. Version 2.9.0 ergänzt Prozessoren, die andere Quelldateien in Markdown umwandeln können; diese richten Sie selbst ein."
          },
          {
            "q": "Steht ein Unternehmen hinter QMD?",
            "a": "Das Repository gehört zum persönlichen GitHub-Konto von Tobias Lütke; ein Unternehmen wird nicht als Anbieter genannt."
          },
          {
            "q": "Können sich mehrere KI-Werkzeuge einen QMD-Server teilen?",
            "a": "Ja, die README beschreibt `qmd mcp --http` als dauerhaft laufenden Server, der die Modelle nicht für jeden Client neu lädt."
          },
          {
            "q": "Läuft es unter Windows?",
            "a": "Die Dokumentation erwähnt Windows-Einstellungen, und einige offene Issues betreffen Installation und Hintergrundserver unter Windows; rechnen Sie mit Fehlersuche."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "QMD ist eine gezielte Wahl, um eigene Textdateien lokal zu durchsuchen und Agenten diese Fähigkeit zu geben. Wägen Sie die Modell-Downloads, die reine Terminal-Einrichtung und die offenen Berichte ab; wer eine fertige Desktop-App will, sucht besser woanders."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README von QMD](https://github.com/tobi/qmd#readme) — Funktionen, Voraussetzungen, Modelle und Serveroptionen.",
          "[Änderungsprotokoll](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) — Version 2.9.0 und unveröffentlichte Korrekturen.",
          "[Release 2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0) — Veröffentlichungsdatum.",
          "[Issue 735](https://github.com/tobi/qmd/issues/735) und [Issue 952](https://github.com/tobi/qmd/issues/952) — Nutzerberichte.",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE) — MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Smart Connections Review](/de/power-local-llm/smart-connections-review) — semantische Suche in Obsidian.",
          "[Khoj Review](/de/power-local-llm/khoj-ai-second-brain-review) — persönlicher Assistent über Ihren Dokumenten.",
          "[Onyx Review](/de/power-local-llm/onyx-review) — selbst gehostete Suche und Chat für Teams.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "theme": "RAG & Document Chat",
    "title": "Reseña de QMD: búsqueda híbrida local para notas y agentes",
    "seoTitle": "Reseña QMD: búsqueda híbrida local para notas y agentes",
    "intro": "QMD es un buscador de código abierto para la línea de comandos que indexa tus notas en Markdown, transcripciones y documentación; lo publica Tobias Lütke como [tobi/qmd](https://github.com/tobi/qmd). La última versión es la 2.9.0 y el repositorio se actualizó por última vez el 19 de diciembre de 2026.",
    "metaDescription": "QMD busca en tus notas Markdown con palabras clave, vectores y reordenación en tu equipo, y sirve a agentes de IA por MCP. Instalación y modelos.",
    "twitterDescription": "Busca en tus notas por palabras clave, vectores y reordenación en tu equipo y deja que tu agente de IA las consulte por MCP.",
    "audience": "Para quien quiere buscar en sus propias notas y documentos, o dar esa búsqueda a un agente de programación, y necesita saber antes el tamaño de la descarga y los problemas abiertos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qmd review",
    "targetKeywords": [
      "qmd review",
      "buscador qmd",
      "tobi qmd",
      "qmd búsqueda local",
      "qmd servidor mcp",
      "qmd markdown",
      "instalar qmd"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QMD busca en tus notas con modelos de palabras clave, vectores y reordenación que se ejecutan en tu equipo, y tu agente de IA puede consultarlo por MCP.** Es una herramienta gratuita de terminal que se instala con npm o Bun; los tres modelos por defecto, unos 2 GB en total, se descargan al primer uso.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede QMD buscar en mis notas sin enviarlas a un servicio en la nube?",
        "answer": "Con los ajustes predeterminados, sí: según el [README](https://github.com/tobi/qmd#readme), la búsqueda por palabras, la vectorial y la reordenación se ejecutan en tu equipo. Los servidores de modelos remotos solo existen si los configuras.",
        "bullets": [
          "La búsqueda por palabras (`qmd search`) es independiente de la búsqueda híbrida con modelos.",
          "Requiere Node.js 22 o posterior, o Bun 1.0 o posterior.",
          "Incluye un servidor MCP para que los agentes de IA consulten tu índice.",
          "Licencia MIT."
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
        "label": "Antes de instalar QMD",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es QMD?",
        "anchor": "what-is-qmd"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar QMD",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locales que usa",
        "anchor": "local-models"
      },
      {
        "label": "Funciones documentadas",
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
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "QMD es una herramienta de búsqueda gratuita y de código abierto que encuentra fragmentos en tus propios archivos de texto desde la línea de comandos."
          },
          {
            "type": "plain-terms",
            "text": "Le indicas qué carpetas indexar, crea una base de búsqueda en tu disco y tú o un agente de IA le hacéis preguntas."
          }
        ],
        "items": [
          "Tres modos: por palabras (BM25), por significado (vectorial) e híbrido con un modelo de reordenación.",
          "Formatos de salida como JSON y listas de archivos pensados para scripts y agentes.",
          "El índice es un archivo SQLite en la carpeta de caché del usuario.",
          "También se puede usar como biblioteca desde programas en Node.js o Bun."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el README, el registro de cambios, la página de la versión y las incidencias, leídos el 25 de diciembre de 2026. Sin pruebas propias de PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar QMD",
        "content": "**Cuenta con las descargas de modelos y la configuración en terminal antes de probar QMD.**",
        "items": [
          "Lo que la guía rápida no muestra primero: los tres modelos predeterminados pesan unos 300 MB, 640 MB y 1.1 GB y se descargan de Hugging Face al usarlos por primera vez, según el [README](https://github.com/tobi/qmd#readme).",
          "Problemas conocidos: el [registro de cambios](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) lista como no publicada una corrección para que los embeddings cubran todo el texto de cada fragmento; cuando salga, hay que ejecutar `qmd embed --force`. Usuarios informan además de un [bloqueo en Apple M5 Max](https://github.com/tobi/qmd/issues/735) y de [búsqueda vectorial lenta en colecciones grandes](https://github.com/tobi/qmd/issues/952).",
          "Precaución: el servidor HTTP opcional no tiene autenticación. Por defecto escucha en localhost; el README pide añadir la tuya antes de exponerlo.",
          "Alternativas: [Smart Connections](/es/power-local-llm/smart-connections-review) si tus notas viven en Obsidian, [Khoj](/es/power-local-llm/khoj-ai-second-brain-review) si quieres un asistente de chat sobre tus archivos.",
          "Lo que aporta esta página: tamaño de la descarga, informes abiertos, las opciones remotas y tres alternativas en un solo lugar."
        ],
        "note": "Leído el 25 de diciembre de 2026; las incidencias son informes de usuarios."
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "¿Qué es QMD?",
        "content": [
          "**QMD (Query Markup Documents) es un buscador que se ejecuta en tu propio equipo e indexa carpetas de notas, transcripciones de reuniones y documentación.** Combina búsqueda de texto completo, vectorial y reordenación con modelos GGUF a través de node-llama-cpp.",
          "Puedes añadir a las carpetas descripciones de contexto que se devuelven con los resultados para que un modelo de lenguaje elija mejor. En código TypeScript, JavaScript, Python, Go y Rust puede dividir el texto según la estructura del código."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**QMD se instala desde el registro npm; la página del proyecto está en GitHub y no se encontró un sitio web aparte.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Instalación",
            "Cómo obtenerlo": "`npm install -g @tobilu/qmd` o `bun install -g @tobilu/qmd`"
          },
          {
            "Opción": "Probar sin instalar",
            "Cómo obtenerlo": "`npx @tobilu/qmd` o `bunx @tobilu/qmd`"
          },
          {
            "Opción": "Claude Code",
            "Cómo obtenerlo": "`claude plugin marketplace add tobi/qmd` y después `claude plugin install qmd@qmd`"
          },
          {
            "Opción": "Página del proyecto",
            "Cómo obtenerlo": "[github.com/tobi/qmd](https://github.com/tobi/qmd) (no se encontró un sitio aparte)"
          },
          {
            "Opción": "Última versión",
            "Cómo obtenerlo": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0), publicada el 18 de noviembre de 2026"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis, licencia MIT"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No se encontró ninguna; es una herramienta de terminal de un repositorio"
          }
        ],
        "note": "En todas las plataformas hace falta un terminal; no hay instalador de escritorio."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar QMD",
        "content": [
          "**El orden sigue el [inicio rápido del README](https://github.com/tobi/qmd#quick-start).**"
        ],
        "numberedItems": [
          "Instala con `npm install -g @tobilu/qmd` o `bun install -g @tobilu/qmd`; en Mac, ejecuta antes `brew install sqlite`.",
          "Añade una carpeta: `qmd collection add ~/notes --name notes`.",
          "Descríbela para dar contexto a los resultados: `qmd context add qmd://notes \"Personal notes and ideas\"`.",
          "Genera los vectores con `qmd embed`.",
          "Busca con `qmd query \"quarterly planning process\"`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**QMD necesita un entorno de JavaScript, espacio en disco para los modelos predeterminados y, en Mac, SQLite de Homebrew.**"
        ],
        "columns": [
          "Aspecto",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Entorno",
            "Lo que dicen las fuentes": "Node.js 22 o posterior, o Bun 1.0 o posterior"
          },
          {
            "Aspecto": "macOS",
            "Lo que dicen las fuentes": "`brew install sqlite` para las extensiones"
          },
          {
            "Aspecto": "Modelos",
            "Lo que dicen las fuentes": "Unos 2 GB en total para los tres predeterminados"
          },
          {
            "Aspecto": "Ubicación del índice",
            "Lo que dicen las fuentes": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "Aspecto": "RAM o GPU mínimas",
            "Lo que dicen las fuentes": "No se indican"
          }
        ],
        "note": "El modelo de embeddings predeterminado está optimizado para inglés. Para notas en chino, japonés o coreano, el README sugiere un modelo de embeddings Qwen3 y volver a indexar."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales que usa",
        "items": [
          "`embeddinggemma-300M-Q8_0` (unos 300 MB): embeddings, optimizados para inglés.",
          "`qwen3-reranker-0.6b-q8_0` (unos 640 MB): reordenación.",
          "`qmd-query-expansion-1.7B-q4_k_m` (unos 1,1 GB): expansión de consultas.",
          "Se descargan de Hugging Face y se guardan en `~/.cache/qmd/models/`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones documentadas",
        "content": [
          "**Estas funciones proceden del README.**"
        ],
        "items": [
          "**Colecciones.** Indexa varias carpetas con nombre y busca en una o en todas.",
          "**Servidor MCP.** Herramientas para consultar, obtener documentos y revisar el índice, por stdio o HTTP.",
          "**Filtros de metadatos.** Acota los resultados por campos de tus documentos.",
          "**Procesadores de documentos.** Novedad de 2.9.0: convierten otros archivos en documentos Markdown del índice.",
          "**Modo explicación.** Muestra cómo se puntuó cada resultado."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Palabras clave.** `qmd search \"project timeline\"` es la vía rápida.",
          "**Búsqueda semántica.** `qmd vsearch \"how to deploy\"`.",
          "**Híbrida con reordenación.** `qmd query \"quarterly planning process\"`.",
          "**Para agentes.** `qmd search \"authentication\" --json -n 10` devuelve resultados estructurados.",
          "**Abrir un archivo.** `qmd get \"meetings/2024-01-15.md\"`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con los ajustes predeterminados, la indexación y la búsqueda se ejecutan en tu equipo; la red se usa para descargar los modelos.** El índice, con el texto de los documentos, queda en la carpeta de caché.",
          "Dos opciones lo cambian. Puedes dirigir los embeddings a un servidor compatible con OpenAI, que recibirá el texto, y pasar la reordenación al servicio alojado de TypeSafe. Una configuración `.qmd` que llega con un proyecto clonado no se acepta hasta que la apruebas con `qmd trust`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que usan agentes de programación** y quieren que consulten notas locales en lugar de leer carpetas enteras.",
          "**Personas con grandes colecciones en Markdown** que se manejan en el terminal.",
          "**No es para ti** si buscas una aplicación gráfica con un cuadro de búsqueda; elige una herramienta de escritorio."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Omitir `qmd embed`.** La búsqueda semántica necesita antes los embeddings.",
          "**Falta SQLite en macOS.** El README pide SQLite de Homebrew.",
          "**Reordenación lenta en CPU.** `--no-rerank` la omite.",
          "**Dudas de instalación.** `qmd doctor` comprueba entorno, sqlite-vec, embeddings y GPU."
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
            "Aplicación": "[Smart Connections](/es/power-local-llm/smart-connections-review)",
            "Plataformas": "Mac, Windows, Linux (Obsidian)",
            "Precio / licencia": "Gratis / código disponible",
            "Diferencia principal": "Funciona dentro de Obsidian, no en el terminal"
          },
          {
            "Aplicación": "[Khoj](/es/power-local-llm/khoj-ai-second-brain-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Precio / licencia": "Gratis / AGPL 3.0",
            "Diferencia principal": "Asistente de chat sobre tus documentos, con modelos locales o en la nube"
          },
          {
            "Aplicación": "[Onyx](/es/power-local-llm/onyx-review)",
            "Plataformas": "Web, Linux",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Servidor de búsqueda y chat para equipos"
          }
        ],
        "note": "Consulta las condiciones actuales en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿QMD lee archivos PDF o Word?",
            "a": "Está pensado para texto y Markdown. La versión 2.9.0 añade procesadores que pueden convertir otros archivos a Markdown, y debes configurarlos tú."
          },
          {
            "q": "¿Hay una empresa detrás de QMD?",
            "a": "El repositorio pertenece a la cuenta personal de GitHub de Tobias Lütke; no se nombra ninguna empresa como proveedora."
          },
          {
            "q": "¿Pueden varias herramientas de IA compartir un servidor QMD?",
            "a": "Sí, el README describe `qmd mcp --http` como un servidor permanente que evita volver a cargar los modelos para cada cliente."
          },
          {
            "q": "¿Funciona en Windows?",
            "a": "La documentación menciona ajustes para Windows y hay incidencias abiertas sobre la instalación y el servidor en segundo plano, así que cuenta con resolver problemas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "QMD es una opción concreta para buscar en tus propios archivos de texto en local y dar esa capacidad a los agentes. Ten en cuenta las descargas de modelos, la configuración solo en terminal y los informes abiertos; si quieres una aplicación de escritorio terminada, busca otra."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de QMD](https://github.com/tobi/qmd#readme) — funciones, requisitos, modelos y opciones del servidor.",
          "[Registro de cambios](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) — versión 2.9.0 y correcciones no publicadas.",
          "[Versión 2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0) — fecha de publicación.",
          "[Incidencia 735](https://github.com/tobi/qmd/issues/735) e [incidencia 952](https://github.com/tobi/qmd/issues/952) — informes de usuarios.",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE) — MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Smart Connections](/es/power-local-llm/smart-connections-review) — búsqueda semántica en Obsidian.",
          "[Reseña de Khoj](/es/power-local-llm/khoj-ai-second-brain-review) — asistente personal sobre tus documentos.",
          "[Reseña de Onyx](/es/power-local-llm/onyx-review) — búsqueda y chat autoalojados para equipos.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "RAG & Document Chat",
    "title": "Avis QMD : recherche hybride locale pour notes et agents",
    "seoTitle": "Avis QMD : recherche hybride locale pour notes et agents",
    "intro": "QMD est un moteur de recherche open source en ligne de commande pour vos notes Markdown, transcriptions et documentations, publié par Tobias Lütke sous le nom [tobi/qmd](https://github.com/tobi/qmd). La dernière version est la 2.9.0 et le dépôt a été mis à jour pour la dernière fois le 19 décembre 2026.",
    "metaDescription": "QMD fouille vos notes Markdown par mots-clés, vecteurs et reclassement sur votre ordinateur, et sert les agents IA via MCP. Installation et modèles.",
    "twitterDescription": "Cherchez dans vos notes par mots-clés, vecteurs et reclassement sur votre machine, et laissez votre agent IA l’interroger via MCP.",
    "audience": "Pour qui veut chercher dans ses notes et documents, ou offrir cette recherche à un agent de code, et connaître d’abord la taille du téléchargement et les problèmes ouverts.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qmd avis",
    "targetKeywords": [
      "qmd avis",
      "qmd recherche",
      "tobi qmd",
      "qmd recherche locale",
      "qmd serveur mcp",
      "qmd markdown",
      "installer qmd"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QMD cherche dans vos notes avec des modèles de mots-clés, de vecteurs et de reclassement exécutés sur votre ordinateur, et votre agent IA peut l’interroger via MCP.** Cet outil gratuit en terminal s’installe avec npm ou Bun ; les trois modèles par défaut, environ 2 Go au total, se téléchargent à la première utilisation.",
    "quickAnswerTop": {
      "fr": {
        "question": "QMD peut-il chercher dans mes notes sans les envoyer à un service cloud ?",
        "answer": "Avec les réglages par défaut, oui : selon le [README](https://github.com/tobi/qmd#readme), la recherche par mots, la recherche vectorielle et le reclassement s’exécutent sur votre machine. Les serveurs de modèles distants n’existent que si vous les configurez.",
        "bullets": [
          "La recherche par mots (`qmd search`) est distincte de la recherche hybride avec modèles.",
          "Node.js 22 ou plus récent, ou Bun 1.0 ou plus récent.",
          "Fournit un serveur MCP pour que les agents d’IA interrogent votre index.",
          "Licence MIT."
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
        "label": "Avant d’installer QMD",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que QMD ?",
        "anchor": "what-is-qmd"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer QMD",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Modèles locaux utilisés",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions documentées",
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
        "label": "Pour qui",
        "anchor": "who-should-use"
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
            "text": "QMD est un outil de recherche gratuit et open source qui retrouve des passages dans vos propres fichiers texte en ligne de commande."
          },
          {
            "type": "plain-terms",
            "text": "Vous indiquez les dossiers à indexer, il crée une base de recherche sur votre disque, puis vous ou un agent d’IA posez des questions."
          }
        ],
        "items": [
          "Trois modes : par mots (BM25), par le sens (vectoriel) et hybride avec un modèle de reclassement.",
          "Des formats de sortie comme JSON et listes de fichiers sont prévus pour les scripts et les agents.",
          "L’index est un fichier SQLite dans le dossier de cache de l’utilisateur.",
          "Utilisable aussi comme bibliothèque depuis des programmes Node.js ou Bun."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le README, le journal des modifications, la page de version et les tickets, lus le 25 décembre 2026. Aucun test par PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer QMD",
        "content": "**Prévoyez les téléchargements de modèles et l’installation en terminal avant d’essayer QMD.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas d’abord : les trois modèles par défaut pèsent environ 300 Mo, 640 Mo et 1.1 Go et sont téléchargés depuis Hugging Face à la première utilisation, selon le [README](https://github.com/tobi/qmd#readme).",
          "Problèmes connus : le [journal des modifications](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) classe comme non publié un correctif pour que les embeddings couvrent tout le texte d’un extrait ; après sa sortie, lancez `qmd embed --force`. Des utilisateurs signalent aussi un [blocage sur Apple M5 Max](https://github.com/tobi/qmd/issues/735) et une [recherche vectorielle lente sur les grandes collections](https://github.com/tobi/qmd/issues/952).",
          "Prudence : le serveur HTTP facultatif n’a pas d’authentification. Il écoute par défaut sur localhost ; le README demande d’en ajouter une avant de l’exposer.",
          "Alternatives : [Smart Connections](/fr/power-local-llm/smart-connections-review) si vos notes sont dans Obsidian, [Khoj](/fr/power-local-llm/khoj-ai-second-brain-review) si vous voulez un assistant de discussion sur vos fichiers.",
          "Ce que cette page apporte : taille du téléchargement, signalements ouverts, options distantes et trois alternatives au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; les tickets sont des signalements d’utilisateurs."
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "Qu’est-ce que QMD ?",
        "content": [
          "**QMD (Query Markup Documents) est un moteur de recherche qui tourne sur votre ordinateur et indexe des dossiers de notes, de comptes rendus et de documentation.** Il associe recherche plein texte, recherche vectorielle et reclassement avec des modèles GGUF via node-llama-cpp.",
          "Vous pouvez ajouter aux dossiers de courtes descriptions de contexte, renvoyées avec les résultats pour aider un modèle de langage à choisir. Pour le code en TypeScript, JavaScript, Python, Go et Rust, il peut découper le texte selon la structure du code."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**QMD s’installe depuis le registre npm ; la page du projet est sur GitHub et aucun site web distinct n’a été trouvé.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Installation",
            "Comment l’obtenir": "`npm install -g @tobilu/qmd` ou `bun install -g @tobilu/qmd`"
          },
          {
            "Option": "Essai sans installation",
            "Comment l’obtenir": "`npx @tobilu/qmd` ou `bunx @tobilu/qmd`"
          },
          {
            "Option": "Claude Code",
            "Comment l’obtenir": "`claude plugin marketplace add tobi/qmd`, puis `claude plugin install qmd@qmd`"
          },
          {
            "Option": "Page du projet",
            "Comment l’obtenir": "[github.com/tobi/qmd](https://github.com/tobi/qmd) (aucun site distinct trouvé)"
          },
          {
            "Option": "Dernière version",
            "Comment l’obtenir": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0), publiée le 18 novembre 2026"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit, licence MIT"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Aucune trouvée ; c’est un outil de terminal issu d’un dépôt"
          }
        ],
        "note": "Un terminal est nécessaire sur toutes les plateformes ; il n’existe pas d’installateur de bureau."
      },
      "setup": {
        "id": "setup",
        "title": "Installer QMD",
        "content": [
          "**L’ordre suit le [démarrage rapide du README](https://github.com/tobi/qmd#quick-start).**"
        ],
        "numberedItems": [
          "Installez avec `npm install -g @tobilu/qmd` ou `bun install -g @tobilu/qmd` ; sur Mac, lancez d’abord `brew install sqlite`.",
          "Ajoutez un dossier : `qmd collection add ~/notes --name notes`.",
          "Décrivez-le pour contextualiser les résultats : `qmd context add qmd://notes \"Personal notes and ideas\"`.",
          "Créez les vecteurs avec `qmd embed`.",
          "Cherchez avec `qmd query \"quarterly planning process\"`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "itemHeadings": true,
        "content": [
          "**QMD a besoin d’un environnement JavaScript, d’espace disque pour les modèles par défaut et, sur Mac, du SQLite de Homebrew.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Environnement",
            "Ce que disent les sources": "Node.js 22 ou plus récent, ou Bun 1.0 ou plus récent"
          },
          {
            "Élément": "macOS",
            "Ce que disent les sources": "`brew install sqlite` pour les extensions"
          },
          {
            "Élément": "Modèles",
            "Ce que disent les sources": "Environ 2 Go au total pour les trois modèles par défaut"
          },
          {
            "Élément": "Emplacement de l’index",
            "Ce que disent les sources": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "Élément": "RAM ou GPU minimum",
            "Ce que disent les sources": "Non indiqué"
          }
        ],
        "note": "Le modèle d’embeddings par défaut est optimisé pour l’anglais. Pour des notes en chinois, japonais ou coréen, le README propose un modèle d’embeddings Qwen3 et une réindexation."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux utilisés",
        "items": [
          "`embeddinggemma-300M-Q8_0` (environ 300 Mo) : embeddings, optimisés pour l’anglais.",
          "`qwen3-reranker-0.6b-q8_0` (environ 640 Mo) : reclassement.",
          "`qmd-query-expansion-1.7B-q4_k_m` (environ 1,1 Go) : expansion de requête.",
          "Téléchargés depuis Hugging Face et mis en cache dans `~/.cache/qmd/models/`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions documentées",
        "content": [
          "**Ces fonctions viennent du README.**"
        ],
        "items": [
          "**Collections.** Indexer plusieurs dossiers nommés et chercher dans un seul ou dans tous.",
          "**Serveur MCP.** Outils pour interroger, récupérer des documents et vérifier l’index, via stdio ou HTTP.",
          "**Filtres de métadonnées.** Restreindre les résultats selon des champs de vos documents.",
          "**Processeurs de documents.** Nouveauté de la 2.9.0 : convertir d’autres fichiers en documents Markdown indexés.",
          "**Mode explication.** Montre comment chaque résultat a été noté."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Mots-clés.** `qmd search \"project timeline\"` est la voie rapide.",
          "**Recherche sémantique.** `qmd vsearch \"how to deploy\"`.",
          "**Hybride avec reclassement.** `qmd query \"quarterly planning process\"`.",
          "**Pour les agents.** `qmd search \"authentication\" --json -n 10` renvoie des résultats structurés.",
          "**Ouvrir un fichier.** `qmd get \"meetings/2024-01-15.md\"`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec les réglages par défaut, l’indexation et la recherche s’exécutent sur votre ordinateur ; le réseau sert à télécharger les modèles.** L’index, texte des documents compris, reste dans le dossier de cache.",
          "Deux options changent cela. Vous pouvez confier les embeddings à un serveur compatible OpenAI, qui reçoit alors le texte, et passer le reclassement au service hébergé de TypeSafe. Une configuration `.qmd` arrivée avec un projet cloné n’est pas acceptée tant que vous ne l’approuvez pas avec `qmd trust`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs qui utilisent des agents de code** et veulent qu’ils consultent des notes locales au lieu de lire des dossiers entiers.",
          "**Les personnes avec de grandes collections Markdown** à l’aise dans un terminal.",
          "**À éviter** si vous voulez une application graphique avec un champ de recherche ; choisissez un outil de bureau."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Oublier `qmd embed`.** La recherche sémantique exige d’abord les embeddings.",
          "**SQLite absent sur macOS.** Le README demande SQLite via Homebrew.",
          "**Reclassement lent sur CPU.** `--no-rerank` le saute.",
          "**Installation douteuse.** `qmd doctor` vérifie l’environnement, sqlite-vec, embeddings et GPU."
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
            "Application": "[Smart Connections](/fr/power-local-llm/smart-connections-review)",
            "Plateformes": "Mac, Windows, Linux (Obsidian)",
            "Prix / licence": "Gratuit / code source consultable",
            "Différence principale": "Fonctionne dans Obsidian et non dans un terminal"
          },
          {
            "Application": "[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review)",
            "Plateformes": "Mac, Windows, Linux, web",
            "Prix / licence": "Gratuit / AGPL 3.0",
            "Différence principale": "Assistant de discussion sur vos documents, modèles locaux ou cloud"
          },
          {
            "Application": "[Onyx](/fr/power-local-llm/onyx-review)",
            "Plateformes": "Web, Linux",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Serveur de recherche et de discussion pour les équipes"
          }
        ],
        "note": "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "QMD lit-il les fichiers PDF ou Word ?",
            "a": "Il est conçu pour le texte et le Markdown. La version 2.9.0 ajoute des processeurs capables de convertir d’autres fichiers en Markdown, à configurer vous-même."
          },
          {
            "q": "Une entreprise est-elle derrière QMD ?",
            "a": "Le dépôt appartient au compte GitHub personnel de Tobias Lütke ; aucune entreprise n’est nommée comme fournisseur."
          },
          {
            "q": "Plusieurs outils d’IA peuvent-ils partager un serveur QMD ?",
            "a": "Oui, le README décrit `qmd mcp --http` comme un serveur permanent qui évite de recharger les modèles pour chaque client."
          },
          {
            "q": "Fonctionne-t-il sous Windows ?",
            "a": "La documentation mentionne des réglages Windows et des tickets ouverts concernent l’installation et le serveur en arrière-plan : prévoyez un peu de dépannage."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "QMD est un choix ciblé pour chercher localement dans vos fichiers texte et donner cette capacité à des agents. Pesez les téléchargements de modèles, l’installation en terminal et les signalements ouverts ; si vous voulez une application de bureau aboutie, cherchez ailleurs."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README de QMD](https://github.com/tobi/qmd#readme) — fonctions, prérequis, modèles et options du serveur.",
          "[Journal des modifications](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) — version 2.9.0 et correctifs non publiés.",
          "[Version 2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0) — date de publication.",
          "[Ticket 735](https://github.com/tobi/qmd/issues/735) et [ticket 952](https://github.com/tobi/qmd/issues/952) — signalements d’utilisateurs.",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE) — MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Smart Connections](/fr/power-local-llm/smart-connections-review) — recherche sémantique dans Obsidian.",
          "[Avis sur Khoj](/fr/power-local-llm/khoj-ai-second-brain-review) — assistant personnel sur vos documents.",
          "[Avis sur Onyx](/fr/power-local-llm/onyx-review) — recherche et discussion auto-hébergées pour les équipes.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "RAG & Document Chat",
    "title": "QMDレビュー：メモをローカルでハイブリッド検索",
    "seoTitle": "QMDレビュー：手元でメモをハイブリッド検索",
    "intro": "QMDは、Markdownのメモや議事録、ドキュメントを検索するオープンソースのコマンドライン検索エンジンで、Tobias Lütke氏が[tobi/qmd](https://github.com/tobi/qmd)として公開しています。最新版は2.9.0、リポジトリの最終更新は2026年12月19日です。",
    "metaDescription": "QMDはキーワード、ベクトル、再順位付けでメモを手元で検索し、MCPでAIエージェントにも対応します。導入とモデル。",
    "twitterDescription": "手元のパソコンでキーワード・ベクトル・再順位付け検索。AIエージェントもMCPで利用できます。",
    "audience": "自分のメモや文書を手元で検索したい人、コーディングエージェントに検索させたい人で、ダウンロード量と未解決の問題を先に知りたい人向け。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "QMD レビュー",
    "targetKeywords": [
      "QMD レビュー",
      "qmd 検索",
      "tobi qmd",
      "qmd ローカル検索",
      "qmd MCP",
      "qmd markdown",
      "qmd インストール"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QMDは、キーワード検索、ベクトル検索、再順位付けのモデルを手元で動かしてメモを検索し、AIエージェントもMCPで問い合わせできます。** npmかBunで入れる無料のターミナルツールで、合計約2GBの既定モデル3つは初回利用時にダウンロードされます。",
    "quickAnswerTop": {
      "ja": {
        "question": "QMDはメモをクラウドに送らずに検索できますか？",
        "answer": "初期設定ではできます。[README](https://github.com/tobi/qmd#readme)によると、キーワード検索、ベクトル検索、再ランキングは手元のマシンで動きます。外部のモデルサーバーは設定した場合のみ使われます。",
        "bullets": [
          "キーワード検索（`qmd search`）は、モデルを使うハイブリッド検索とは別です。",
          "Node.js 22以降かBun 1.0以降が必要です。",
          "MCPサーバーがあり、AIエージェントが索引を検索できます。",
          "MITライセンスです。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "QMDを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "QMDとは",
        "anchor": "what-is-qmd"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "QMDの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要環境",
        "anchor": "requirements"
      },
      {
        "label": "使用するローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "公式資料にある機能",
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
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "よくある間違い",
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
            "text": "QMDは、自分のテキストファイルから該当箇所をコマンドラインで探す、無料のオープンソース検索ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "索引にするフォルダを指定すると手元に検索データベースができ、自分やAIエージェントが質問できます。"
          }
        ],
        "items": [
          "検索は3種類：キーワード（BM25）、意味（ベクトル）、再ランキングモデルを使うハイブリッド。",
          "JSONやファイル一覧などの出力は、スクリプトやエージェント向けです。",
          "索引はユーザーのキャッシュフォルダにあるSQLiteファイルです。",
          "Node.jsやBunのプログラムからライブラリとしても使えます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認したREADME、変更履歴、リリースページ、Issueに基づきます。PromptQuorumによる検証はありません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "QMDを入れる前に",
        "content": "**試す前に、モデルのダウンロードとターミナルでの設定を見込んでください。**",
        "items": [
          "クイックスタートの冒頭にはない点：[README](https://github.com/tobi/qmd#readme)によると、既定の3モデルは約300MB、640MB、1.1GBで、初回利用時にHugging Faceから取得します。",
          "既知の問題：[変更履歴](https://github.com/tobi/qmd/blob/main/CHANGELOG.md)には、チャンク全体を埋め込みに反映する修正が未リリースとして記載されています。公開後は`qmd embed --force`を実行します。利用者からは[Apple M5 Maxでの停止](https://github.com/tobi/qmd/issues/735)と[大きなコレクションでベクトル検索が遅い](https://github.com/tobi/qmd/issues/952)という報告もあります。",
          "注意：任意のHTTPサーバーには認証がありません。既定ではlocalhostで待ち受けます。READMEは、外部に公開する前に独自の認証を置くよう求めています。",
          "代替：メモがObsidianにあるなら[Smart Connections](/ja/power-local-llm/smart-connections-review)、ファイルに質問するチャット型なら[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)。",
          "このページの追加情報：ダウンロード量、未解決の報告、外部サービスの選択肢、代替3つをまとめています。"
        ],
        "note": "2026年12月25日時点の内容です。Issueは利用者の報告です。"
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "QMDとは",
        "content": [
          "**QMD（Query Markup Documents）は、手元のコンピューターでメモ、議事録、ドキュメントのフォルダを索引化する検索エンジンです。** 全文検索、ベクトル検索、再ランキングを組み合わせ、node-llama-cpp経由でGGUFモデルを使います。",
          "フォルダに短い説明文を付けると検索結果と一緒に返され、言語モデルが選びやすくなります。TypeScript、JavaScript、Python、Go、Rustのコードは構造に沿って分割できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**QMDはnpmレジストリから導入します。プロジェクトページはGitHubにあり、別の公式サイトは見つかりません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "インストール",
            "入手方法": "`npm install -g @tobilu/qmd`または`bun install -g @tobilu/qmd`"
          },
          {
            "項目": "導入せずに試す",
            "入手方法": "`npx @tobilu/qmd`または`bunx @tobilu/qmd`"
          },
          {
            "項目": "Claude Code",
            "入手方法": "`claude plugin marketplace add tobi/qmd`の後に`claude plugin install qmd@qmd`"
          },
          {
            "項目": "プロジェクトページ",
            "入手方法": "[github.com/tobi/qmd](https://github.com/tobi/qmd)（別の公式サイトは見つかりません）"
          },
          {
            "項目": "最新版",
            "入手方法": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0)（2026年11月18日公開）"
          },
          {
            "項目": "価格",
            "入手方法": "無料、MITライセンス"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "見つかりません。リポジトリ配布のコマンドラインツールです"
          }
        ],
        "note": "どのOSでもターミナルが必要で、デスクトップ用インストーラーはありません。"
      },
      "setup": {
        "id": "setup",
        "title": "QMDの設定手順",
        "content": [
          "**順序は[READMEのクイックスタート](https://github.com/tobi/qmd#quick-start)に沿っています。**"
        ],
        "numberedItems": [
          "`npm install -g @tobilu/qmd`か`bun install -g @tobilu/qmd`で入れます。Macは先に`brew install sqlite`を実行します。",
          "フォルダーを追加します：`qmd collection add ~/notes --name notes`。",
          "結果に文脈が付くよう説明を登録します：`qmd context add qmd://notes \"Personal notes and ideas\"`。",
          "`qmd embed`でベクトルを作ります。",
          "`qmd query \"quarterly planning process\"`で検索します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要環境",
        "itemHeadings": true,
        "content": [
          "**QMDにはJavaScriptの実行環境、既定モデル用の空き容量、MacではHomebrewのSQLiteが必要です。**"
        ],
        "columns": [
          "項目",
          "公式資料の記載"
        ],
        "rows": [
          {
            "項目": "実行環境",
            "公式資料の記載": "Node.js 22以降かBun 1.0以降"
          },
          {
            "項目": "macOS",
            "公式資料の記載": "拡張機能のため`brew install sqlite`"
          },
          {
            "項目": "モデル",
            "公式資料の記載": "既定の3モデルで合計約2GB"
          },
          {
            "項目": "索引の場所",
            "公式資料の記載": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "項目": "最低RAM・GPU",
            "公式資料の記載": "記載なし"
          }
        ],
        "note": "既定の埋め込みモデルは英語向けに最適化されています。日本語や中国語、韓国語のメモには、Qwen3の埋め込みモデルへの切り替えと再索引化がREADMEで勧められています。"
      },
      "localModels": {
        "id": "local-models",
        "title": "使用するローカルモデル",
        "items": [
          "`embeddinggemma-300M-Q8_0`（約300MB）：埋め込み用。英語向けに最適化。",
          "`qwen3-reranker-0.6b-q8_0`（約640MB）：再順位付け用。",
          "`qmd-query-expansion-1.7B-q4_k_m`（約1.1GB）：クエリ拡張用。",
          "Hugging Faceから取得し`~/.cache/qmd/models/`に保存します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "公式資料にある機能",
        "content": [
          "**以下はREADMEの記載です。**"
        ],
        "items": [
          "**コレクション。** 複数のフォルダに名前を付けて索引化し、個別にも一括でも検索できます。",
          "**MCPサーバー。** 検索、文書の取得、索引の状態確認をstdioかHTTPで提供します。",
          "**メタデータ絞り込み。** 文書の項目で結果を絞れます。",
          "**ドキュメントプロセッサー。** 2.9.0の新機能で、他の形式のファイルをMarkdownの索引文書に変換します。",
          "**説明モード。** 各結果の採点方法を表示します。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**キーワード検索。**`qmd search \"project timeline\"`が高速です。",
          "**意味検索。**`qmd vsearch \"how to deploy\"`。",
          "**ハイブリッド検索。**`qmd query \"quarterly planning process\"`。",
          "**エージェント向け。**`qmd search \"authentication\" --json -n 10`で構造化結果を返します。",
          "**文書の取得。**`qmd get \"meetings/2024-01-15.md\"`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**初期設定では索引化と検索は手元で動き、ネットワークはモデルのダウンロードに使われます。** 文書の本文を含む索引はキャッシュフォルダに保存されます。",
          "これを変える選択肢が2つあります。埋め込みをOpenAI互換サーバーに向けると本文がそのサーバーに送られ、再ランキングはTypeSafeのホスト型サービスに切り替えられます。クローンしたプロジェクトに含まれる`.qmd`設定は、`qmd trust`で承認するまで信頼されません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**コーディングエージェントを使う開発者**で、フォルダ全体を読ませずにメモを参照させたい人。",
          "**大量のMarkdownを持ち**、ターミナル操作に慣れた人。",
          "**向かない人**：検索ボックスのある画面アプリが欲しい場合は、デスクトップ向けツールを選びましょう。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**`qmd embed`を忘れる。**意味検索には先に埋め込みが必要です。",
          "**macOSでSQLiteがない。**READMEはHomebrewのSQLiteを求めています。",
          "**CPUで再順位付けが遅い。**`--no-rerank`で省けます。",
          "**環境が不安。**`qmd doctor`が実行環境、sqlite-vec、埋め込み、GPUを確認します。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Smart Connections](/ja/power-local-llm/smart-connections-review)",
            "対応OS": "Mac、Windows、Linux（Obsidian）",
            "価格／ライセンス": "無料／ソース公開型",
            "主な違い": "ターミナルではなくObsidian内で動作"
          },
          {
            "アプリ": "[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)",
            "対応OS": "Mac、Windows、Linux、Web",
            "価格／ライセンス": "無料／AGPL 3.0",
            "主な違い": "文書に質問するチャット型、ローカルまたはクラウドのモデル"
          },
          {
            "アプリ": "[Onyx](/ja/power-local-llm/onyx-review)",
            "対応OS": "Web、Linux",
            "価格／ライセンス": "フリーミアム／中核はMIT",
            "主な違い": "チーム向けの検索・チャットサーバー"
          }
        ],
        "note": "最新の条件は各公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "PDFやWordは読めますか？",
            "a": "テキストとMarkdownが中心です。2.9.0のプロセッサーで他の形式をMarkdownに変換できますが、自分で設定する必要があります。"
          },
          {
            "q": "企業が提供していますか？",
            "a": "リポジトリはTobias Lütke氏の個人GitHubアカウントにあり、提供元の企業は示されていません。"
          },
          {
            "q": "複数のAIツールで1つのサーバーを共有できますか？",
            "a": "はい。READMEは`qmd mcp --http`を常駐サーバーとして説明しており、クライアントごとにモデルを読み直さずに済みます。"
          },
          {
            "q": "Windowsで動きますか？",
            "a": "文書にWindows向け設定があり、導入や常駐サーバーに関する未解決のIssueもあるため、調整が必要になる可能性があります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "QMDは、自分のテキストを手元で検索し、エージェントにも使わせたい場合の的を絞った選択肢です。モデルのダウンロード、ターミナル前提の導入、未解決の報告を考慮してください。完成したデスクトップアプリが欲しいなら他を探しましょう。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[QMDのREADME](https://github.com/tobi/qmd#readme) — 機能、要件、モデル、サーバー設定。",
          "[変更履歴](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) — 2.9.0と未リリースの修正。",
          "[リリース2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0) — 公開日。",
          "[Issue 735](https://github.com/tobi/qmd/issues/735)と[Issue 952](https://github.com/tobi/qmd/issues/952) — 利用者の報告。",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE) — MIT。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Smart Connectionsレビュー](/ja/power-local-llm/smart-connections-review) — Obsidian内の意味検索。",
          "[Khojレビュー](/ja/power-local-llm/khoj-ai-second-brain-review) — 文書に答える個人アシスタント。",
          "[Onyxレビュー](/ja/power-local-llm/onyx-review) — チーム向けのセルフホスト検索。",
          "[ローカルAIソフト一覧](/ja/directory) — その他のローカルAIツール。"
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
    "theme": "RAG & Document Chat",
    "title": "Análise do QMD: busca híbrida local para notas e agentes",
    "seoTitle": "Análise QMD: busca híbrida local para notas e agentes",
    "intro": "O QMD é um buscador de código aberto para a linha de comando que indexa suas notas em Markdown, transcrições e documentação; Tobias Lütke o publica como [tobi/qmd](https://github.com/tobi/qmd). A versão mais recente é a 2.9.0 e o repositório foi atualizado pela última vez em 19 de dezembro de 2026. A",
    "metaDescription": "O QMD busca em suas notas Markdown com palavras-chave, vetores e reordenação no seu computador e atende agentes de IA via MCP. Instalação e modelos.",
    "twitterDescription": "Busque suas notas por palavras-chave, vetores e reordenação na sua máquina e deixe seu agente de IA consultá-las via MCP.",
    "audience": "Para quem quer buscar nas próprias notas e documentos, ou dar essa busca a um agente de programação, e precisa saber antes o tamanho do download e os problemas em aberto.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "qmd review",
    "targetKeywords": [
      "qmd review",
      "qmd busca",
      "tobi qmd",
      "qmd busca local",
      "qmd servidor mcp",
      "qmd markdown",
      "instalar qmd"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O QMD busca em suas notas com modelos de palavras-chave, vetores e reordenação que rodam no seu computador, e seu agente de IA pode consultá-lo via MCP.** É uma ferramenta gratuita de terminal instalada com npm ou Bun; os três modelos padrão, cerca de 2 GB no total, são baixados no primeiro uso.",
    "quickAnswerTop": {
      "pt": {
        "question": "O QMD consegue buscar nas minhas notas sem enviá-las a um serviço na nuvem?",
        "answer": "Na configuração padrão, sim: segundo o [README](https://github.com/tobi/qmd#readme), a busca por palavras, a vetorial e a reordenação rodam na sua máquina. Servidores de modelos remotos só existem se você os configurar.",
        "bullets": [
          "A busca por palavras (`qmd search`) é separada da busca híbrida com modelos.",
          "Exige Node.js 22 ou superior, ou Bun 1.0 ou superior.",
          "Traz um servidor MCP para agentes de IA consultarem seu índice.",
          "Licença MIT."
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
        "label": "Antes de instalar o QMD",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o QMD?",
        "anchor": "what-is-qmd"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o QMD",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Modelos locais usados",
        "anchor": "local-models"
      },
      {
        "label": "Recursos documentados",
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
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O QMD é uma ferramenta de busca gratuita e de código aberto que encontra trechos nos seus próprios arquivos de texto pela linha de comando."
          },
          {
            "type": "plain-terms",
            "text": "Você indica as pastas, ele cria um banco de busca no seu disco e você ou um agente de IA faz perguntas."
          }
        ],
        "items": [
          "Três modos: por palavras (BM25), por significado (vetorial) e híbrido com um modelo de reordenação.",
          "Formatos de saída como JSON e listas de arquivos servem a scripts e agentes.",
          "O índice é um arquivo SQLite na pasta de cache do usuário.",
          "Também pode ser usado como biblioteca em programas Node.js ou Bun."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no README, registro de mudanças, página da versão e issues, lidos em 25 de dezembro de 2026. Sem testes da PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o QMD",
        "content": "**Considere os downloads de modelos e a configuração no terminal antes de testar o QMD.**",
        "items": [
          "O que o início rápido não mostra primeiro: os três modelos padrão têm cerca de 300 MB, 640 MB e 1.1 GB e são baixados do Hugging Face no primeiro uso, segundo o [README](https://github.com/tobi/qmd#readme).",
          "Problemas conhecidos: o [registro de mudanças](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) lista como não publicada uma correção para que os embeddings cubram todo o texto de cada trecho; quando sair, rode `qmd embed --force`. Usuários também relatam um [travamento no Apple M5 Max](https://github.com/tobi/qmd/issues/735) e [busca vetorial lenta em coleções grandes](https://github.com/tobi/qmd/issues/952).",
          "Cuidado: o servidor HTTP opcional não tem autenticação. Por padrão escuta em localhost; o README pede que você adicione a sua antes de expô-lo.",
          "Alternativas: [Smart Connections](/pt/power-local-llm/smart-connections-review) se suas notas ficam no Obsidian, [Khoj](/pt/power-local-llm/khoj-ai-second-brain-review) se quiser um assistente de conversa sobre seus arquivos.",
          "O que esta página acrescenta: tamanho do download, relatos em aberto, opções remotas e três alternativas em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; as issues são relatos de usuários."
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "O que é o QMD?",
        "content": [
          "**O QMD (Query Markup Documents) é um buscador que roda no seu próprio computador e indexa pastas de notas, transcrições de reuniões e documentação.** Combina busca de texto completo, vetorial e reordenação com modelos GGUF via node-llama-cpp.",
          "Você pode dar às pastas descrições de contexto que voltam junto com os resultados, para um modelo de linguagem escolher melhor. Em código TypeScript, JavaScript, Python, Go e Rust, ele pode dividir o texto pela estrutura do código."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O QMD é instalado pelo registro npm; a página do projeto fica no GitHub e nenhum site separado foi encontrado.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Instalação",
            "Como obter": "`npm install -g @tobilu/qmd` ou `bun install -g @tobilu/qmd`"
          },
          {
            "Opção": "Testar sem instalar",
            "Como obter": "`npx @tobilu/qmd` ou `bunx @tobilu/qmd`"
          },
          {
            "Opção": "Claude Code",
            "Como obter": "`claude plugin marketplace add tobi/qmd` e depois `claude plugin install qmd@qmd`"
          },
          {
            "Opção": "Página do projeto",
            "Como obter": "[github.com/tobi/qmd](https://github.com/tobi/qmd) (nenhum site separado encontrado)"
          },
          {
            "Opção": "Versão mais recente",
            "Como obter": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0), publicada em 18 de novembro de 2026"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis, licença MIT"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma encontrada; é uma ferramenta de terminal de um repositório"
          }
        ],
        "note": "Em todas as plataformas é preciso usar o terminal; não há instalador para desktop."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o QMD",
        "content": [
          "**A ordem segue o [início rápido do README](https://github.com/tobi/qmd#quick-start).**"
        ],
        "numberedItems": [
          "Instale com `npm install -g @tobilu/qmd` ou `bun install -g @tobilu/qmd`; no Mac, rode antes `brew install sqlite`.",
          "Adicione uma pasta: `qmd collection add ~/notes --name notes`.",
          "Descreva-a para dar contexto aos resultados: `qmd context add qmd://notes \"Personal notes and ideas\"`.",
          "Gere os vetores com `qmd embed`.",
          "Busque com `qmd query \"quarterly planning process\"`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**O QMD precisa de um ambiente JavaScript, espaço em disco para os modelos padrão e, no Mac, do SQLite do Homebrew.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Ambiente",
            "O que dizem as fontes": "Node.js 22 ou superior, ou Bun 1.0 ou superior"
          },
          {
            "Item": "macOS",
            "O que dizem as fontes": "`brew install sqlite` para as extensões"
          },
          {
            "Item": "Modelos",
            "O que dizem as fontes": "Cerca de 2 GB no total para os três padrões"
          },
          {
            "Item": "Local do índice",
            "O que dizem as fontes": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "Item": "RAM ou GPU mínimas",
            "O que dizem as fontes": "Não informado"
          }
        ],
        "note": "O modelo de embeddings padrão é otimizado para inglês. Para notas em chinês, japonês ou coreano, o README sugere um modelo de embeddings Qwen3 e reindexar."
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais usados",
        "items": [
          "`embeddinggemma-300M-Q8_0` (cerca de 300 MB): embeddings, otimizados para inglês.",
          "`qwen3-reranker-0.6b-q8_0` (cerca de 640 MB): reordenação.",
          "`qmd-query-expansion-1.7B-q4_k_m` (cerca de 1,1 GB): expansão de consultas.",
          "São baixados do Hugging Face e ficam em `~/.cache/qmd/models/`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos documentados",
        "content": [
          "**Estes recursos vêm do README.**"
        ],
        "items": [
          "**Coleções.** Indexe várias pastas com nome e busque em uma ou em todas.",
          "**Servidor MCP.** Ferramentas para consultar, obter documentos e verificar o índice, por stdio ou HTTP.",
          "**Filtros de metadados.** Restrinja resultados por campos dos documentos.",
          "**Processadores de documentos.** Novidade da 2.9.0: transformam outros arquivos em documentos Markdown do índice.",
          "**Modo explicação.** Mostra como cada resultado foi pontuado."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Palavras-chave.** `qmd search \"project timeline\"` é o caminho rápido.",
          "**Busca semântica.** `qmd vsearch \"how to deploy\"`.",
          "**Híbrida com reordenação.** `qmd query \"quarterly planning process\"`.",
          "**Para agentes.** `qmd search \"authentication\" --json -n 10` retorna resultados estruturados.",
          "**Abrir um arquivo.** `qmd get \"meetings/2024-01-15.md\"`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Na configuração padrão, indexação e busca rodam no seu computador; a rede serve para baixar os modelos.** O índice, com o texto dos documentos, fica na pasta de cache.",
          "Duas opções mudam isso. Você pode direcionar os embeddings a um servidor compatível com OpenAI, que passa a receber o texto, e mudar a reordenação para o serviço hospedado da TypeSafe. Uma configuração `.qmd` que chega com um projeto clonado só é aceita depois de aprovada com `qmd trust`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores que usam agentes de programação** e querem que consultem notas locais em vez de ler pastas inteiras.",
          "**Pessoas com grandes coleções em Markdown** que se viram bem no terminal.",
          "**Não é indicado** para quem quer um aplicativo gráfico com campo de busca; prefira uma ferramenta de desktop."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Pular `qmd embed`.** A busca semântica precisa dos embeddings antes.",
          "**Falta de SQLite no macOS.** O README pede o SQLite do Homebrew.",
          "**Reordenação lenta na CPU.** `--no-rerank` a dispensa.",
          "**Dúvida na instalação.** `qmd doctor` verifica ambiente, sqlite-vec, embeddings e GPU."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Smart Connections](/pt/power-local-llm/smart-connections-review)",
            "Plataformas": "Mac, Windows, Linux (Obsidian)",
            "Preço / licença": "Grátis / código disponível",
            "Principal diferença": "Funciona dentro do Obsidian, não no terminal"
          },
          {
            "Aplicativo": "[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Preço / licença": "Grátis / AGPL 3.0",
            "Principal diferença": "Assistente de conversa sobre seus documentos, modelos locais ou em nuvem"
          },
          {
            "Aplicativo": "[Onyx](/pt/power-local-llm/onyx-review)",
            "Plataformas": "Web, Linux",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Servidor de busca e chat para equipes"
          }
        ],
        "note": "Confira os termos atuais na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O QMD lê arquivos PDF ou Word?",
            "a": "Ele é voltado a texto e Markdown. A versão 2.9.0 traz processadores que podem converter outros arquivos em Markdown, mas a configuração é sua."
          },
          {
            "q": "Há uma empresa por trás do QMD?",
            "a": "O repositório pertence à conta pessoal de Tobias Lütke no GitHub; nenhuma empresa é citada como fornecedora."
          },
          {
            "q": "Várias ferramentas de IA podem compartilhar um servidor QMD?",
            "a": "Sim, o README descreve `qmd mcp --http` como um servidor permanente que evita recarregar os modelos para cada cliente."
          },
          {
            "q": "Ele roda no Windows?",
            "a": "A documentação cita ajustes para Windows e há issues abertas sobre instalação e servidor em segundo plano, então prepare-se para resolver problemas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O QMD é uma escolha focada para buscar localmente nos seus arquivos de texto e dar essa capacidade a agentes. Pese os downloads de modelos, a configuração só pelo terminal e os relatos em aberto; se quer um aplicativo de desktop pronto, procure outro."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do QMD](https://github.com/tobi/qmd#readme) — recursos, requisitos, modelos e opções do servidor.",
          "[Registro de mudanças](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) — versão 2.9.0 e correções não publicadas.",
          "[Versão 2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0) — data de publicação.",
          "[Issue 735](https://github.com/tobi/qmd/issues/735) e [issue 952](https://github.com/tobi/qmd/issues/952) — relatos de usuários.",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE) — MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Smart Connections](/pt/power-local-llm/smart-connections-review) — busca semântica no Obsidian.",
          "[Análise do Khoj](/pt/power-local-llm/khoj-ai-second-brain-review) — assistente pessoal sobre seus documentos.",
          "[Análise do Onyx](/pt/power-local-llm/onyx-review) — busca e chat auto-hospedados para equipes.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "RAG & Document Chat",
    "title": "مراجعة QMD: بحث هجين محلي للملاحظات والوكلاء",
    "seoTitle": "مراجعة QMD: بحث هجين محلي في ملاحظاتك",
    "intro": "QMD محرك بحث مفتوح المصدر يعمل من سطر الأوامر على ملاحظاتك بصيغة Markdown ومحاضر الاجتماعات والوثائق، وينشره Tobias Lütke باسم [tobi/qmd](https://github.com/tobi/qmd). أحدث إصدار هو 2.9.0، وكان آخر تحديث للمستودع في 19 ديسمبر 2026. لم تثبّت",
    "metaDescription": "يبحث QMD في ملاحظات Markdown بالكلمات والمتجهات وإعادة الترتيب على جهازك، ويخدم وكلاء الذكاء الاصطناعي عبر MCP.",
    "twitterDescription": "ابحث في ملاحظاتك بالكلمات والمتجهات وإعادة الترتيب على جهازك، ودع وكيلك يستعلم عبر MCP.",
    "audience": "لمن يريد البحث في ملاحظاته ووثائقه على جهازه أو منح وكيل برمجة هذه القدرة، ويحتاج إلى معرفة حجم التنزيل والمشكلات المفتوحة أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة QMD",
    "targetKeywords": [
      "مراجعة QMD",
      "بحث qmd",
      "tobi qmd",
      "بحث محلي qmd",
      "خادم qmd mcp",
      "qmd markdown",
      "تثبيت qmd"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يبحث QMD في ملاحظاتك بنماذج الكلمات المفتاحية والمتجهات وإعادة الترتيب على جهازك، ويستطيع وكيلك الاستعلام منه عبر MCP.** وهو أداة طرفية مجانية تُثبَّت عبر npm أو Bun، وتُنزَّل نماذجه الثلاثة الافتراضية، نحو 2 غيغابايت معاً، عند أول استخدام.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع QMD البحث في ملاحظاتي دون إرسالها إلى خدمة سحابية؟",
        "answer": "في الإعدادات الافتراضية نعم: بحسب [ملف README](https://github.com/tobi/qmd#readme) يعمل البحث بالكلمات والبحث المتجهي وإعادة الترتيب على جهازك. ولا توجد خوادم نماذج بعيدة إلا إذا أعددتها بنفسك.",
        "bullets": [
          "البحث بالكلمات (`qmd search`) منفصل عن البحث الهجين القائم على النماذج.",
          "يتطلب Node.js 22 أو أحدث، أو Bun 1.0 أو أحدث.",
          "يوفر خادم MCP ليستعلم وكلاء الذكاء الاصطناعي من فهرسك.",
          "رخصة MIT."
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
        "label": "قبل تثبيت QMD",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو QMD؟",
        "anchor": "what-is-qmd"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد QMD",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "النماذج المحلية المستخدمة",
        "anchor": "local-models"
      },
      {
        "label": "الميزات الموثَّقة",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "QMD أداة بحث مجانية ومفتوحة المصدر تعثر من سطر الأوامر على المقاطع داخل ملفاتك النصية."
          },
          {
            "type": "plain-terms",
            "text": "تحدد المجلدات، فيبني قاعدة بحث على قرصك، ثم تسأله أنت أو وكيل ذكاء اصطناعي."
          }
        ],
        "items": [
          "ثلاثة أنماط: بالكلمات (BM25) وبالمعنى (متجهي) وهجين مع نموذج لإعادة الترتيب.",
          "صيغ إخراج مثل JSON وقوائم الملفات مخصصة للبرامج النصية والوكلاء.",
          "الفهرس ملف SQLite داخل مجلد التخزين المؤقت للمستخدم.",
          "يمكن استخدامه أيضًا كمكتبة من برامج Node.js أو Bun."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى README وسجل التغييرات وصفحة الإصدار وسجل المشكلات، المقروءة في 25 ديسمبر 2026. لا اختبار من PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت QMD",
        "content": "**احسب حساب تنزيل النماذج والإعداد من الطرفية قبل تجربة QMD.**",
        "items": [
          "ما لا يظهر أولًا في البدء السريع: النماذج الافتراضية الثلاثة حجمها نحو 300 MB و640 MB و1.1 GB وتُنزَّل من Hugging Face عند أول استخدام، بحسب [README](https://github.com/tobi/qmd#readme).",
          "مشكلات معروفة: يذكر [سجل التغييرات](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) ضمن غير المنشور إصلاحًا يجعل التضمينات تغطي نص المقطع كاملًا، وبعد صدوره شغّل `qmd embed --force`. ويبلّغ مستخدمون أيضًا عن [تجمّد على Apple M5 Max](https://github.com/tobi/qmd/issues/735) و[بطء البحث المتجهي في المجموعات الكبيرة](https://github.com/tobi/qmd/issues/952).",
          "انتبه: خادم HTTP الاختياري بلا مصادقة. يستمع افتراضيًا على localhost، ويطلب README إضافة مصادقتك قبل إتاحته للشبكة.",
          "البدائل: [Smart Connections](/ar/power-local-llm/smart-connections-review) إذا كانت ملاحظاتك في Obsidian، و[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review) إذا أردت مساعد محادثة فوق ملفاتك.",
          "ما تضيفه هذه الصفحة: حجم التنزيل والبلاغات المفتوحة والخيارات البعيدة وثلاثة بدائل في مكان واحد."
        ],
        "note": "تمت القراءة في 25 ديسمبر 2026؛ البلاغات من مستخدمين."
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "ما هو QMD؟",
        "content": [
          "**QMD (Query Markup Documents) محرك بحث يعمل على جهازك ويفهرس مجلدات الملاحظات ومحاضر الاجتماعات والوثائق.** يجمع بين البحث النصي الكامل والبحث المتجهي وإعادة الترتيب باستخدام نماذج GGUF عبر node-llama-cpp.",
          "يمكنك إرفاق أوصاف سياق قصيرة بالمجلدات تعود مع النتائج ليختار النموذج اللغوي بصورة أفضل. وفي ملفات TypeScript وJavaScript وPython وGo وRust يمكنه تقسيم النص وفق بنية الشيفرة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت QMD من سجل npm، وصفحة المشروع على GitHub ولم يُعثر على موقع مستقل.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "التثبيت",
            "طريقة الحصول": "`npm install -g @tobilu/qmd` أو `bun install -g @tobilu/qmd`"
          },
          {
            "الخيار": "التجربة دون تثبيت",
            "طريقة الحصول": "`npx @tobilu/qmd` أو `bunx @tobilu/qmd`"
          },
          {
            "الخيار": "Claude Code",
            "طريقة الحصول": "`claude plugin marketplace add tobi/qmd` ثم `claude plugin install qmd@qmd`"
          },
          {
            "الخيار": "صفحة المشروع",
            "طريقة الحصول": "[github.com/tobi/qmd](https://github.com/tobi/qmd) (لم يُعثر على موقع مستقل)"
          },
          {
            "الخيار": "أحدث إصدار",
            "طريقة الحصول": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0)، نُشر في 18 نوفمبر 2026"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، رخصة MIT"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "لم يُعثر على واحدة؛ إنها أداة سطر أوامر من مستودع"
          }
        ],
        "note": "الطرفية مطلوبة على كل المنصات، ولا يوجد مثبّت لسطح المكتب."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد QMD",
        "content": [
          "**الترتيب حسب [البدء السريع في README](https://github.com/tobi/qmd#quick-start).**"
        ],
        "numberedItems": [
          "ثبّت عبر `npm install -g @tobilu/qmd` أو `bun install -g @tobilu/qmd`، وعلى Mac نفّذ أولاً `brew install sqlite`.",
          "أضف مجلداً: `qmd collection add ~/notes --name notes`.",
          "صِفه لتحمل النتائج سياقاً: `qmd context add qmd://notes \"Personal notes and ideas\"`.",
          "أنشئ المتجهات بالأمر `qmd embed`.",
          "ابحث بالأمر `qmd query \"quarterly planning process\"`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**يحتاج QMD إلى بيئة JavaScript ومساحة على القرص للنماذج الافتراضية، وعلى Mac إلى SQLite من Homebrew.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "بيئة التشغيل",
            "ما تقوله المصادر": "Node.js 22 أو أحدث، أو Bun 1.0 أو أحدث"
          },
          {
            "البند": "macOS",
            "ما تقوله المصادر": "`brew install sqlite` لدعم الامتدادات"
          },
          {
            "البند": "النماذج",
            "ما تقوله المصادر": "نحو 2 GB إجمالًا للنماذج الثلاثة"
          },
          {
            "البند": "موقع الفهرس",
            "ما تقوله المصادر": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "البند": "الحد الأدنى للذاكرة أو GPU",
            "ما تقوله المصادر": "غير مذكور"
          }
        ],
        "note": "نموذج التضمين الافتراضي محسَّن للإنجليزية. وللملاحظات بالصينية أو اليابانية أو الكورية يقترح README نموذج تضمين Qwen3 وإعادة الفهرسة."
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية المستخدمة",
        "items": [
          "`embeddinggemma-300M-Q8_0` (نحو 300 ميغابايت): التضمين، محسّن للإنجليزية.",
          "`qwen3-reranker-0.6b-q8_0` (نحو 640 ميغابايت): إعادة الترتيب.",
          "`qmd-query-expansion-1.7B-q4_k_m` (نحو 1.1 غيغابايت): توسيع الاستعلام.",
          "تُنزَّل من Hugging Face وتُخزَّن في `~/.cache/qmd/models/`."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات الموثَّقة",
        "content": [
          "**هذه الميزات مأخوذة من README.**"
        ],
        "items": [
          "**المجموعات.** فهرسة عدة مجلدات بأسماء والبحث في واحدة أو كلها.",
          "**خادم MCP.** أدوات للاستعلام وجلب المستندات وفحص الفهرس عبر stdio أو HTTP.",
          "**مرشحات البيانات الوصفية.** تضييق النتائج بحقول من مستنداتك.",
          "**معالجات المستندات.** جديدة في 2.9.0: تحوّل ملفات أخرى إلى مستندات Markdown للفهرس.",
          "**وضع الشرح.** يبيّن كيف قُيّمت كل نتيجة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**الكلمات المفتاحية.** `qmd search \"project timeline\"` هو الأسرع.",
          "**البحث الدلالي.** `qmd vsearch \"how to deploy\"`.",
          "**هجين مع إعادة ترتيب.** `qmd query \"quarterly planning process\"`.",
          "**للوكلاء.** يعيد `qmd search \"authentication\" --json -n 10` نتائج منظمة.",
          "**جلب ملف.** `qmd get \"meetings/2024-01-15.md\"`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**في الإعدادات الافتراضية تعمل الفهرسة والبحث على جهازك، وتُستخدم الشبكة لتنزيل النماذج.** ويُحفظ الفهرس مع نص المستندات في مجلد التخزين المؤقت.",
          "خياران يغيّران ذلك. يمكنك توجيه التضمينات إلى خادم متوافق مع OpenAI فيتلقى النص، وتحويل إعادة الترتيب إلى خدمة TypeSafe المستضافة. أما إعداد `.qmd` الذي يأتي مع مشروع مستنسخ فلا يُوثق به حتى توافق عليه بالأمر `qmd trust`."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطورون الذين يستخدمون وكلاء البرمجة** ويريدون أن تبحث في الملاحظات المحلية بدل قراءة مجلدات كاملة.",
          "**أصحاب مجموعات Markdown الكبيرة** المعتادون على الطرفية.",
          "**لا يناسب** من يريد تطبيقًا رسوميًا بمربع بحث؛ اختر أداة لسطح المكتب."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**إغفال `qmd embed`.** البحث الدلالي يحتاج التضمين أولاً.",
          "**غياب SQLite على macOS.** يطلب README تثبيت SQLite من Homebrew.",
          "**بطء إعادة الترتيب على المعالج.** يتجاوزها `--no-rerank`.",
          "**الشك في الإعداد.** يفحص `qmd doctor` البيئة وsqlite-vec والتضمين وGPU."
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
            "التطبيق": "[Smart Connections](/ar/power-local-llm/smart-connections-review)",
            "المنصات": "Mac وWindows وLinux (Obsidian)",
            "السعر / الترخيص": "مجاني / الشيفرة متاحة",
            "الفرق الرئيسي": "يعمل داخل Obsidian لا من الطرفية"
          },
          {
            "التطبيق": "[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review)",
            "المنصات": "Mac وWindows وLinux والويب",
            "السعر / الترخيص": "مجاني / AGPL 3.0",
            "الفرق الرئيسي": "مساعد محادثة فوق مستنداتك بنماذج محلية أو سحابية"
          },
          {
            "التطبيق": "[Onyx](/ar/power-local-llm/onyx-review)",
            "المنصات": "الويب وLinux",
            "السعر / الترخيص": "مجاني جزئيًا / النواة MIT",
            "الفرق الرئيسي": "خادم بحث ومحادثة للفرق"
          }
        ],
        "note": "راجع الشروط الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يقرأ QMD ملفات PDF أو Word؟",
            "a": "هو مبني حول النص وMarkdown. يضيف الإصدار 2.9.0 معالجات تحوّل ملفات أخرى إلى Markdown، وعليك إعدادها بنفسك."
          },
          {
            "q": "هل تقف شركة خلف QMD؟",
            "a": "المستودع تابع لحساب Tobias Lütke الشخصي على GitHub، ولم تُذكر أي شركة بوصفها مزوّدة له."
          },
          {
            "q": "هل يمكن لعدة أدوات ذكاء اصطناعي مشاركة خادم QMD واحد؟",
            "a": "نعم، يصف README الأمر `qmd mcp --http` بأنه خادم دائم يغني عن إعادة تحميل النماذج لكل عميل."
          },
          {
            "q": "هل يعمل على Windows؟",
            "a": "تذكر الوثائق إعدادات لـ Windows، وتوجد مشكلات مفتوحة حول التثبيت والخادم الخلفي، فتوقع بعض استكشاف الأخطاء."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "QMD خيار مركّز للبحث في ملفاتك النصية محليًا ومنح الوكلاء هذه القدرة. وازن بين تنزيل النماذج والإعداد من الطرفية فقط والبلاغات المفتوحة؛ ومن يريد تطبيق سطح مكتب جاهزًا فليبحث عن غيره."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README لـ QMD](https://github.com/tobi/qmd#readme) — الميزات والمتطلبات والنماذج وخيارات الخادم.",
          "[سجل التغييرات](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) — الإصدار 2.9.0 والإصلاحات غير المنشورة.",
          "[الإصدار 2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0) — تاريخ النشر.",
          "[المشكلة 735](https://github.com/tobi/qmd/issues/735) و[المشكلة 952](https://github.com/tobi/qmd/issues/952) — بلاغات مستخدمين.",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE) — MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Smart Connections](/ar/power-local-llm/smart-connections-review) — بحث دلالي داخل Obsidian.",
          "[مراجعة Khoj](/ar/power-local-llm/khoj-ai-second-brain-review) — مساعد شخصي فوق مستنداتك.",
          "[مراجعة Onyx](/ar/power-local-llm/onyx-review) — بحث ومحادثة للفرق على خادمك.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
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
    "theme": "RAG & Document Chat",
    "title": "QMD 评测：本地混合搜索笔记，可供 AI 智能体调用",
    "seoTitle": "QMD 评测：本机混合搜索笔记与智能体接入",
    "intro": "QMD 是一款开源的命令行搜索引擎，用于检索你的 Markdown 笔记、会议记录和文档，由 Tobias Lütke 以 [tobi/qmd](https://github.com/tobi/qmd) 发布。最新版本为 2.9.0，仓库最后更新于 2026年12月19日。",
    "metaDescription": "QMD 在本机用关键词、向量和重排模型搜索 Markdown 笔记，并通过 MCP 供 AI 智能体使用。安装与模型。",
    "twitterDescription": "在自己电脑上用关键词、向量和重排搜索笔记，并让 AI 智能体通过 MCP 查询。",
    "audience": "想在本机检索自己的笔记和文档，或让编程代理具备检索能力，并希望先了解下载体积和未解决问题的读者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "QMD 评测",
    "targetKeywords": [
      "QMD 评测",
      "qmd 搜索",
      "tobi qmd",
      "qmd 本地搜索",
      "qmd MCP",
      "qmd markdown",
      "qmd 安装"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QMD 用在本机运行的关键词、向量和重排模型搜索你的笔记，AI 智能体也能通过 MCP 查询。** 它是用 npm 或 Bun 安装的免费终端工具；三个默认模型合计约 2 GB，首次使用时下载。",
    "quickAnswerTop": {
      "zh": {
        "question": "QMD 能在不把笔记发送到云服务的情况下搜索吗？",
        "answer": "默认设置下可以：据 [README](https://github.com/tobi/qmd#readme)，关键词搜索、向量搜索和重排序都在你的电脑上运行。只有自行配置时才会使用远程模型服务器。",
        "bullets": [
          "关键词搜索（`qmd search`）与依赖模型的混合搜索是分开的。",
          "需要 Node.js 22 或更高版本，或 Bun 1.0 或更高版本。",
          "提供 MCP 服务器，AI 代理可查询你的索引。",
          "采用 MIT 许可证。"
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
        "label": "安装 QMD 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "QMD 是什么？",
        "anchor": "what-is-qmd"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "QMD 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "使用的本地模型",
        "anchor": "local-models"
      },
      {
        "label": "文档列出的功能",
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
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "同类产品与替代方案",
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
            "text": "QMD 是免费开源的搜索工具，可在命令行里从你自己的文本文件中找到相关段落。"
          },
          {
            "type": "plain-terms",
            "text": "告诉它要索引哪些文件夹，它会在磁盘上建立搜索数据库，你或 AI 代理即可提问。"
          }
        ],
        "items": [
          "三种方式：关键词（BM25）、语义（向量）以及带重排序模型的混合搜索。",
          "JSON、文件列表等输出格式面向脚本和代理。",
          "索引是用户缓存目录中的一个 SQLite 文件。",
          "也可作为库在 Node.js 或 Bun 程序中使用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日读取的 README、更新日志、发布页和问题追踪。PromptQuorum 未做测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 QMD 之前",
        "content": "**试用 QMD 之前，请预留模型下载和终端配置的时间。**",
        "items": [
          "快速上手部分没有先说明的是：据 [README](https://github.com/tobi/qmd#readme)，三个默认模型约为 300 MB、640 MB 和 1.1 GB，首次使用时从 Hugging Face 下载。",
          "已知问题：[更新日志](https://github.com/tobi/qmd/blob/main/CHANGELOG.md)把“让嵌入覆盖整段文本”的修复列为尚未发布，发布后需运行 `qmd embed --force`。也有用户报告 [在 Apple M5 Max 上卡死](https://github.com/tobi/qmd/issues/735) 和 [大型集合中向量搜索缓慢](https://github.com/tobi/qmd/issues/952)。",
          "注意：可选的 HTTP 服务器没有身份验证。默认只监听 localhost；README 要求对外开放前自行加上认证。",
          "替代方案：笔记在 Obsidian 中可看 [Smart Connections](/zh/power-local-llm/smart-connections-review)；想要针对文件的聊天助手可看 [Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)。",
          "本页补充：下载体积、未解决的报告、远程选项和三个替代工具集中呈现。"
        ],
        "note": "内容读取于 2026年12月25日；问题条目为用户报告。"
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "QMD 是什么？",
        "content": [
          "**QMD（Query Markup Documents）是运行在你自己电脑上的搜索引擎，可索引笔记、会议记录和文档文件夹。** 它结合全文搜索、向量搜索和重排序，通过 node-llama-cpp 使用 GGUF 模型。",
          "可以给文件夹添加简短的背景说明，随结果一起返回，帮助语言模型做出选择。对 TypeScript、JavaScript、Python、Go 和 Rust 代码，可按代码结构切分。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**QMD 从 npm 仓库安装；项目页面在 GitHub，未找到单独的官网。**"
        ],
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "安装",
            "获取方法": "`npm install -g @tobilu/qmd` 或 `bun install -g @tobilu/qmd`"
          },
          {
            "项目": "免安装试用",
            "获取方法": "`npx @tobilu/qmd` 或 `bunx @tobilu/qmd`"
          },
          {
            "项目": "Claude Code",
            "获取方法": "先运行 `claude plugin marketplace add tobi/qmd`，再运行 `claude plugin install qmd@qmd`"
          },
          {
            "项目": "项目页面",
            "获取方法": "[github.com/tobi/qmd](https://github.com/tobi/qmd)（未找到单独官网）"
          },
          {
            "项目": "最新版本",
            "获取方法": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0)，发布于 2026年11月18日"
          },
          {
            "项目": "价格",
            "获取方法": "免费，MIT 许可证"
          },
          {
            "项目": "隐私政策",
            "获取方法": "未找到；这是来自代码仓库的命令行工具"
          }
        ],
        "note": "所有平台都需要使用终端，没有桌面安装程序。"
      },
      "setup": {
        "id": "setup",
        "title": "QMD 设置步骤",
        "content": [
          "**步骤顺序依据 [README 快速开始](https://github.com/tobi/qmd#quick-start)。**"
        ],
        "numberedItems": [
          "用 `npm install -g @tobilu/qmd` 或 `bun install -g @tobilu/qmd` 安装；Mac 上先运行 `brew install sqlite`。",
          "添加文件夹：`qmd collection add ~/notes --name notes`。",
          "添加说明，让结果带上下文：`qmd context add qmd://notes \"Personal notes and ideas\"`。",
          "用 `qmd embed` 生成向量。",
          "用 `qmd query \"quarterly planning process\"` 搜索。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "itemHeadings": true,
        "content": [
          "**QMD 需要 JavaScript 运行环境、存放默认模型的磁盘空间，Mac 上还需 Homebrew 版 SQLite。**"
        ],
        "columns": [
          "项目",
          "资料说明"
        ],
        "rows": [
          {
            "项目": "运行环境",
            "资料说明": "Node.js 22 或更高，或 Bun 1.0 或更高"
          },
          {
            "项目": "macOS",
            "资料说明": "为支持扩展需执行 `brew install sqlite`"
          },
          {
            "项目": "模型",
            "资料说明": "三个默认模型合计约 2 GB"
          },
          {
            "项目": "索引位置",
            "资料说明": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "项目": "最低内存或显卡",
            "资料说明": "未说明"
          }
        ],
        "note": "默认嵌入模型针对英语优化。中文、日文或韩文笔记，README 建议改用 Qwen3 嵌入模型并重新建立索引。"
      },
      "localModels": {
        "id": "local-models",
        "title": "使用的本地模型",
        "items": [
          "`embeddinggemma-300M-Q8_0`（约 300 MB）：向量嵌入，针对英语优化。",
          "`qwen3-reranker-0.6b-q8_0`（约 640 MB）：重排。",
          "`qmd-query-expansion-1.7B-q4_k_m`（约 1.1 GB）：查询扩展。",
          "从 Hugging Face 下载并缓存在 `~/.cache/qmd/models/`。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "文档列出的功能",
        "content": [
          "**以下功能来自 README。**"
        ],
        "items": [
          "**集合。** 为多个文件夹命名并建立索引，可单独或整体搜索。",
          "**MCP 服务器。** 通过 stdio 或 HTTP 提供查询、获取文档和检查索引状态。",
          "**元数据过滤。** 按文档中的字段缩小结果范围。",
          "**文档处理器。** 2.9.0 新增：把其他源文件转成 Markdown 索引文档。",
          "**解释模式。** 显示每条结果的评分过程。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**关键词搜索。**`qmd search \"project timeline\"` 速度快。",
          "**语义搜索。**`qmd vsearch \"how to deploy\"`。",
          "**混合加重排。**`qmd query \"quarterly planning process\"`。",
          "**供智能体使用。**`qmd search \"authentication\" --json -n 10` 返回结构化结果。",
          "**读取文件。**`qmd get \"meetings/2024-01-15.md\"`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**默认设置下，索引和搜索在本机完成，网络用于下载模型。** 索引（包括文档正文）保存在缓存目录中。",
          "有两个选项会改变这一点：可以把嵌入指向兼容 OpenAI 的服务器，此时该服务器会收到文本；重排序也可切换到 TypeSafe 的托管服务。随克隆项目附带的 `.qmd` 配置，需用 `qmd trust` 批准后才会被信任。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**使用编程代理的开发者**，希望代理查阅本地笔记而不是读取整个文件夹。",
          "**拥有大量 Markdown 文件**且熟悉终端的人。",
          "**不适合**想要带搜索框的图形界面应用的人，建议改用桌面工具。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**跳过 `qmd embed`。**语义搜索需先生成嵌入。",
          "**macOS 缺少 SQLite。**README 要求用 Homebrew 安装 SQLite。",
          "**CPU 上重排很慢。**可用 `--no-rerank` 跳过。",
          "**环境有疑问。**`qmd doctor` 会检查运行时、sqlite-vec、嵌入和 GPU。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类产品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Smart Connections](/zh/power-local-llm/smart-connections-review)",
            "平台": "Mac、Windows、Linux（Obsidian）",
            "价格／许可证": "免费／源码可见",
            "主要区别": "在 Obsidian 内使用，而非终端"
          },
          {
            "应用": "[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)",
            "平台": "Mac、Windows、Linux、网页",
            "价格／许可证": "免费／AGPL 3.0",
            "主要区别": "针对文档的聊天助手，支持本地或云端模型"
          },
          {
            "应用": "[Onyx](/zh/power-local-llm/onyx-review)",
            "平台": "网页、Linux",
            "价格／许可证": "免费增值／核心为 MIT",
            "主要区别": "面向团队的搜索与聊天服务器"
          }
        ],
        "note": "现行条款请查看各项目页面。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "QMD 能读取 PDF 或 Word 吗？",
            "a": "它以文本和 Markdown 为主。2.9.0 增加了处理器，可把其他文件转为 Markdown，但需要自行配置。"
          },
          {
            "q": "背后是公司吗？",
            "a": "仓库属于 Tobias Lütke 的个人 GitHub 账号，未指明任何公司为提供方。"
          },
          {
            "q": "多个 AI 工具能共用一个 QMD 服务器吗？",
            "a": "可以，README 将 `qmd mcp --http` 描述为常驻服务器，避免每个客户端重新加载模型。"
          },
          {
            "q": "能在 Windows 上运行吗？",
            "a": "文档提到了 Windows 设置，也有关于安装和后台服务的未解决问题，可能需要自行排查。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果想在本机搜索自己的文本文件并让代理使用这一能力，QMD 是个专注的选择。请权衡模型下载、纯终端配置和尚未解决的报告；想要成品桌面应用应另作选择。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[QMD README](https://github.com/tobi/qmd#readme)：功能、要求、模型与服务器选项。",
          "[更新日志](https://github.com/tobi/qmd/blob/main/CHANGELOG.md)：2.9.0 版与未发布的修复。",
          "[2.9.0 发布页](https://github.com/tobi/qmd/releases/tag/v2.9.0)：发布日期。",
          "[问题 735](https://github.com/tobi/qmd/issues/735) 与 [问题 952](https://github.com/tobi/qmd/issues/952)：用户报告。",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE)：MIT。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Smart Connections 评测](/zh/power-local-llm/smart-connections-review)：Obsidian 中的语义搜索。",
          "[Khoj 评测](/zh/power-local-llm/khoj-ai-second-brain-review)：基于文档的个人助手。",
          "[Onyx 评测](/zh/power-local-llm/onyx-review)：团队自托管搜索与聊天。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    "theme": "RAG & Document Chat",
    "title": "QMD 리뷰: 노트를 로컬에서 하이브리드 검색",
    "seoTitle": "QMD 리뷰: 로컬 하이브리드 노트 검색 도구",
    "intro": "QMD는 Markdown 노트, 회의록, 문서를 검색하는 오픈소스 명령줄 검색 엔진으로, Tobias Lütke가 [tobi/qmd](https://github.com/tobi/qmd)로 공개합니다. 최신 버전은 2.9.0이며 저장소는 2026년 12월 19일에 마지막으로 업데이트되었습니다.",
    "metaDescription": "QMD는 키워드, 벡터, 재순위화로 노트를 내 컴퓨터에서 검색하고 MCP로 AI 에이전트에 제공합니다. 설치와 모델.",
    "twitterDescription": "내 컴퓨터에서 키워드·벡터·재순위화로 노트를 검색하고 AI 에이전트가 MCP로 조회합니다.",
    "audience": "자신의 노트와 문서를 내 컴퓨터에서 검색하거나 코딩 에이전트에 검색 기능을 주려 하며, 내려받기 용량과 미해결 문제를 먼저 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "QMD 리뷰",
    "targetKeywords": [
      "QMD 리뷰",
      "qmd 검색",
      "tobi qmd",
      "qmd 로컬 검색",
      "qmd MCP",
      "qmd markdown",
      "qmd 설치"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QMD는 키워드, 벡터, 재순위화 모델을 내 컴퓨터에서 실행해 노트를 검색하며, AI 에이전트도 MCP로 조회할 수 있습니다.** npm이나 Bun으로 설치하는 무료 터미널 도구이며, 합계 약 2GB인 기본 모델 3개는 처음 사용할 때 내려받습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "QMD는 노트를 클라우드로 보내지 않고 검색할 수 있습니까?",
        "answer": "기본 설정에서는 가능합니다. [README](https://github.com/tobi/qmd#readme)에 따르면 키워드 검색, 벡터 검색, 재순위화가 내 컴퓨터에서 실행됩니다. 원격 모델 서버는 직접 설정할 때만 사용됩니다.",
        "bullets": [
          "키워드 검색(`qmd search`)은 모델 기반 하이브리드 검색과 별개입니다.",
          "Node.js 22 이상 또는 Bun 1.0 이상이 필요합니다.",
          "AI 에이전트가 색인을 조회할 수 있는 MCP 서버를 제공합니다.",
          "MIT 라이선스입니다."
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
        "label": "QMD 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "QMD란 무엇인가",
        "anchor": "what-is-qmd"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "QMD 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "사용하는 로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "문서에 있는 기능",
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
        "label": "누구에게 맞는가",
        "anchor": "who-should-use"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "QMD는 자신의 텍스트 파일에서 해당 부분을 명령줄로 찾아 주는 무료 오픈소스 검색 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "색인할 폴더를 알려 주면 디스크에 검색 데이터베이스를 만들고, 사용자나 AI 에이전트가 질문합니다."
          }
        ],
        "items": [
          "검색 방식 세 가지: 키워드(BM25), 의미(벡터), 재순위화 모델을 쓰는 하이브리드.",
          "JSON, 파일 목록 같은 출력 형식은 스크립트와 에이전트용입니다.",
          "색인은 사용자 캐시 폴더의 SQLite 파일입니다.",
          "Node.js나 Bun 프로그램에서 라이브러리로도 사용할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 README, 변경 기록, 릴리스 페이지, 이슈를 바탕으로 합니다. PromptQuorum의 시험은 없습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "QMD 설치 전에",
        "content": "**QMD를 써 보기 전에 모델 내려받기와 터미널 설정을 고려하십시오.**",
        "items": [
          "빠른 시작에 먼저 나오지 않는 점: [README](https://github.com/tobi/qmd#readme)에 따르면 기본 모델 세 개는 약 300MB, 640MB, 1.1GB이며 처음 사용할 때 Hugging Face에서 내려받습니다.",
          "알려진 문제: [변경 기록](https://github.com/tobi/qmd/blob/main/CHANGELOG.md)은 임베딩이 조각의 전체 텍스트를 반영하도록 하는 수정을 미출시로 표시합니다. 출시 후에는 `qmd embed --force`를 실행해야 합니다. 사용자들은 [Apple M5 Max에서의 멈춤](https://github.com/tobi/qmd/issues/735)과 [큰 컬렉션의 느린 벡터 검색](https://github.com/tobi/qmd/issues/952)도 보고합니다.",
          "주의: 선택 사항인 HTTP 서버에는 인증이 없습니다. 기본적으로 localhost에서만 대기하며, README는 외부에 노출하기 전에 자체 인증을 두라고 합니다.",
          "대안: 노트가 Obsidian에 있다면 [Smart Connections](/ko/power-local-llm/smart-connections-review), 파일에 질문하는 채팅 도우미를 원한다면 [Khoj](/ko/power-local-llm/khoj-ai-second-brain-review).",
          "이 페이지가 더하는 내용: 내려받기 용량, 미해결 보고, 원격 옵션, 대안 세 가지를 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 읽은 내용입니다. 이슈 항목은 사용자 보고입니다."
      },
      "overview": {
        "id": "what-is-qmd",
        "title": "QMD란 무엇인가",
        "content": [
          "**QMD(Query Markup Documents)는 내 컴퓨터에서 실행되며 노트, 회의록, 문서 폴더를 색인하는 검색 엔진입니다.** 전문 검색, 벡터 검색, 재순위화를 결합하며 node-llama-cpp로 GGUF 모델을 사용합니다.",
          "폴더에 짧은 배경 설명을 붙이면 검색 결과와 함께 반환되어 언어 모델의 선택을 돕습니다. TypeScript, JavaScript, Python, Go, Rust 코드는 코드 구조에 따라 나눌 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**QMD는 npm 레지스트리에서 설치합니다. 프로젝트 페이지는 GitHub에 있으며 별도 웹사이트는 찾지 못했습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "설치",
            "받는 방법": "`npm install -g @tobilu/qmd` 또는 `bun install -g @tobilu/qmd`"
          },
          {
            "항목": "설치 없이 시험",
            "받는 방법": "`npx @tobilu/qmd` 또는 `bunx @tobilu/qmd`"
          },
          {
            "항목": "Claude Code",
            "받는 방법": "`claude plugin marketplace add tobi/qmd` 후 `claude plugin install qmd@qmd`"
          },
          {
            "항목": "프로젝트 페이지",
            "받는 방법": "[github.com/tobi/qmd](https://github.com/tobi/qmd) (별도 웹사이트를 찾지 못함)"
          },
          {
            "항목": "최신 버전",
            "받는 방법": "[2.9.0](https://github.com/tobi/qmd/releases/tag/v2.9.0), 2026년 11월 18일 공개"
          },
          {
            "항목": "가격",
            "받는 방법": "무료, MIT 라이선스"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "찾지 못함. 저장소에서 배포하는 명령줄 도구입니다"
          }
        ],
        "note": "모든 플랫폼에서 터미널이 필요하며 데스크톱 설치 프로그램은 없습니다."
      },
      "setup": {
        "id": "setup",
        "title": "QMD 설정 방법",
        "content": [
          "**순서는 [README 빠른 시작](https://github.com/tobi/qmd#quick-start)을 따릅니다.**"
        ],
        "numberedItems": [
          "`npm install -g @tobilu/qmd` 또는 `bun install -g @tobilu/qmd`로 설치합니다. Mac은 먼저 `brew install sqlite`를 실행합니다.",
          "폴더를 추가합니다: `qmd collection add ~/notes --name notes`.",
          "결과에 맥락이 붙도록 설명을 추가합니다: `qmd context add qmd://notes \"Personal notes and ideas\"`.",
          "`qmd embed`로 벡터를 만듭니다.",
          "`qmd query \"quarterly planning process\"`로 검색합니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**QMD에는 JavaScript 실행 환경, 기본 모델용 디스크 공간, Mac에서는 Homebrew SQLite가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "실행 환경",
            "출처의 설명": "Node.js 22 이상 또는 Bun 1.0 이상"
          },
          {
            "항목": "macOS",
            "출처의 설명": "확장 지원을 위해 `brew install sqlite`"
          },
          {
            "항목": "모델",
            "출처의 설명": "기본 모델 세 개 합계 약 2GB"
          },
          {
            "항목": "색인 위치",
            "출처의 설명": "`~/.cache/qmd/index.sqlite`"
          },
          {
            "항목": "최소 RAM 또는 GPU",
            "출처의 설명": "명시되지 않음"
          }
        ],
        "note": "기본 임베딩 모델은 영어에 최적화되어 있습니다. 한국어, 중국어, 일본어 노트에는 README가 Qwen3 임베딩 모델로 바꾸고 다시 색인할 것을 제안합니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "사용하는 로컬 모델",
        "items": [
          "`embeddinggemma-300M-Q8_0` (약 300MB): 임베딩, 영어에 최적화.",
          "`qwen3-reranker-0.6b-q8_0` (약 640MB): 재순위화.",
          "`qmd-query-expansion-1.7B-q4_k_m` (약 1.1GB): 질의 확장.",
          "Hugging Face에서 내려받아 `~/.cache/qmd/models/`에 저장합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "문서에 있는 기능",
        "content": [
          "**아래 기능은 README에 있는 내용입니다.**"
        ],
        "items": [
          "**컬렉션.** 여러 폴더에 이름을 붙여 색인하고 하나 또는 전체를 검색합니다.",
          "**MCP 서버.** stdio나 HTTP로 질의, 문서 가져오기, 색인 상태 확인을 제공합니다.",
          "**메타데이터 필터.** 문서의 항목으로 결과를 좁힙니다.",
          "**문서 프로세서.** 2.9.0의 새 기능으로 다른 원본 파일을 Markdown 색인 문서로 바꿉니다.",
          "**설명 모드.** 각 결과의 점수 산정 방식을 보여 줍니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**키워드 검색.** `qmd search \"project timeline\"`이 빠릅니다.",
          "**의미 검색.** `qmd vsearch \"how to deploy\"`.",
          "**하이브리드와 재순위화.** `qmd query \"quarterly planning process\"`.",
          "**에이전트용.** `qmd search \"authentication\" --json -n 10`은 구조화된 결과를 돌려줍니다.",
          "**문서 가져오기.** `qmd get \"meetings/2024-01-15.md\"`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**기본 설정에서는 색인과 검색이 내 컴퓨터에서 실행되며 네트워크는 모델을 내려받는 데 쓰입니다.** 문서 본문이 포함된 색인은 캐시 폴더에 저장됩니다.",
          "이를 바꾸는 옵션이 두 가지 있습니다. 임베딩을 OpenAI 호환 서버로 보내면 그 서버가 텍스트를 받고, 재순위화는 TypeSafe의 호스팅 서비스로 바꿀 수 있습니다. 복제한 프로젝트에 포함된 `.qmd` 설정은 `qmd trust`로 승인하기 전에는 신뢰되지 않습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 맞는가",
        "items": [
          "**코딩 에이전트를 쓰는 개발자**로, 폴더 전체를 읽히지 않고 로컬 노트를 조회하게 하려는 분.",
          "**Markdown 자료가 많고** 터미널에 익숙한 분.",
          "**검색창이 있는 그래픽 앱**을 원한다면 맞지 않습니다. 데스크톱 도구를 고르십시오."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**`qmd embed` 생략.** 의미 검색에는 임베딩이 먼저 필요합니다.",
          "**macOS에 SQLite 없음.** README는 Homebrew SQLite를 요구합니다.",
          "**CPU에서 느린 재순위화.** `--no-rerank`로 건너뜁니다.",
          "**설치가 의심될 때.** `qmd doctor`가 런타임, sqlite-vec, 임베딩, GPU를 점검합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Smart Connections](/ko/power-local-llm/smart-connections-review)",
            "플랫폼": "Mac, Windows, Linux (Obsidian)",
            "가격 / 라이선스": "무료 / 소스 공개형",
            "핵심 차이": "터미널이 아닌 Obsidian 안에서 동작"
          },
          {
            "앱": "[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review)",
            "플랫폼": "Mac, Windows, Linux, 웹",
            "가격 / 라이선스": "무료 / AGPL 3.0",
            "핵심 차이": "문서에 질문하는 채팅 도우미, 로컬 또는 클라우드 모델"
          },
          {
            "앱": "[Onyx](/ko/power-local-llm/onyx-review)",
            "플랫폼": "웹, Linux",
            "가격 / 라이선스": "부분 유료 / 핵심은 MIT",
            "핵심 차이": "팀용 검색 및 채팅 서버"
          }
        ],
        "note": "최신 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "QMD는 PDF나 Word 파일을 읽습니까?",
            "a": "텍스트와 Markdown 중심입니다. 2.9.0에 추가된 프로세서로 다른 파일을 Markdown으로 바꿀 수 있으나 직접 설정해야 합니다."
          },
          {
            "q": "회사에서 만드는 제품입니까?",
            "a": "저장소는 Tobias Lütke의 개인 GitHub 계정에 있으며, 제공 회사는 명시되어 있지 않습니다."
          },
          {
            "q": "여러 AI 도구가 QMD 서버 하나를 공유할 수 있습니까?",
            "a": "가능합니다. README는 `qmd mcp --http`를 상시 실행 서버로 설명하며, 클라이언트마다 모델을 다시 불러오지 않아도 됩니다."
          },
          {
            "q": "Windows에서 실행됩니까?",
            "a": "문서에 Windows 설정이 언급되고 설치와 백그라운드 서버 관련 미해결 이슈도 있으므로 문제 해결이 필요할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "QMD는 자신의 텍스트 파일을 로컬에서 검색하고 에이전트에도 그 기능을 주려는 경우에 알맞은 선택입니다. 모델 내려받기, 터미널 전용 설정, 미해결 보고를 따져 보십시오. 완성된 데스크톱 앱을 원한다면 다른 도구를 찾는 편이 낫습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[QMD README](https://github.com/tobi/qmd#readme) — 기능, 요구 사항, 모델, 서버 옵션.",
          "[변경 기록](https://github.com/tobi/qmd/blob/main/CHANGELOG.md) — 2.9.0 버전과 미출시 수정.",
          "[2.9.0 릴리스](https://github.com/tobi/qmd/releases/tag/v2.9.0) — 공개일.",
          "[이슈 735](https://github.com/tobi/qmd/issues/735)와 [이슈 952](https://github.com/tobi/qmd/issues/952) — 사용자 보고.",
          "[LICENSE](https://github.com/tobi/qmd/blob/main/LICENSE) — MIT."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Smart Connections 리뷰](/ko/power-local-llm/smart-connections-review) — Obsidian 안의 의미 검색.",
          "[Khoj 리뷰](/ko/power-local-llm/khoj-ai-second-brain-review) — 문서 기반 개인 도우미.",
          "[Onyx 리뷰](/ko/power-local-llm/onyx-review) — 팀용 자체 호스팅 검색과 채팅.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
