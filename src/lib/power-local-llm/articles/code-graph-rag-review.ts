// Code-Graph-RAG Review: Chat Mode Removed on Main Branch
// Slug: code-graph-rag-review
// Sources (read 2026-12-25, no hands-on testing): github.com/vitali87/code-graph-rag (README, release v0.7.294, PR 4274, docs at the release tag, issue 3313). code-graph-rag.com was not read: its robots.txt bars Anthropic agents. No prices.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://code-graph-rag.com",
    "nugget": {
      "angle": "chat mode removed on main",
      "fact": "Pull request 4274, merged on 25 December 2026, removes the interactive agent and LLM stack from the main branch; the latest release, 0.7.294, predates it.",
      "sourceUrl": "https://github.com/vitali87/code-graph-rag/pull/4274",
      "readDate": "2026-12-25"
    },
    "title": "Code-Graph-RAG Review: Chat Mode Removed on Main Branch",
    "seoTitle": "Code-Graph-RAG Review: Chat Mode Removed on Main Branch",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com) is an MIT-licensed tool that parses a codebase into a knowledge graph you can query from the command line, Python or an MCP client. This review rests on the GitHub repository, the 0.7.294 release, its documentation and one merged pull request, read on 25 December 2026. PromptQuorum has not installed or tested it.",
    "metaDescription": "Code-Graph-RAG turns a repository into a local knowledge graph for tools and MCP clients. Its main branch dropped the chat assistant. What to install.",
    "twitterDescription": "Code-Graph-RAG review: a local code knowledge graph with CLI and MCP server. The main branch has removed its built-in chat assistant.",
    "audience": "Developers who want an AI coding assistant or their own scripts to query callers, imports and definitions in a large codebase.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Code-Graph-RAG Review",
    "targetKeywords": [
      "code-graph-rag review",
      "code knowledge graph",
      "mcp code search",
      "local codebase rag"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Code-Graph-RAG builds a graph of your code in a local SQLite file, with no database server required.** **Check which version you get: the main branch has removed the built-in chat assistant that release 0.7.294 still has.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Code-Graph-RAG send my code to the cloud?",
        "answer": "Indexing and graph queries run on your machine. Code can leave it if you set a remote embedding or chat model, or if a cloud-based MCP client reads the results.",
        "bullets": [
          "Needs Python 3.12 or newer and ripgrep.",
          "The graph is stored in an embedded SQLite file by default.",
          "MIT licence; Memgraph and Neo4j are optional back ends."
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
        "label": "What Is Code-Graph-RAG?",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Care Points",
        "anchor": "privacy"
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
            "text": "Code-Graph-RAG reads a repository, records functions, classes and their links in a graph, and answers questions about them for people and tools."
          },
          {
            "type": "plain-terms",
            "text": "It makes a map of your code. You or your coding assistant can then ask who calls a function or where something is defined instead of reading every file."
          }
        ],
        "items": [
          "Maintenance: the latest release is 0.7.294 of 15 December 2026, with commits on 25 December 2026.",
          "Chat mode: present in 0.7.294, removed from the main branch on 25 December 2026.",
          "Full language support: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia and Lean 4.",
          "Access: the `cgr` command line, a Python SDK and an MCP server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project’s GitHub repository and documentation, read on 25 December 2026. PromptQuorum indexed no code, so accuracy and speed are not assessed. The project website was not read."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Decide which line you want.** The package on PyPI is release 0.7.294. Installing from the main branch gives newer code without the interactive assistant.",
          "**Treat call links as hints.** The graph comes from static analysis. An open issue reports a Python method call tied to the wrong function by a heuristic.",
          "**It can change files.** Rename, delete and write tools edit your code, so work in version control and review the diff.",
          "**Be careful with `--clean`.** It deletes every project in the shared graph, not only the current one, after asking for confirmation."
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "What Is Code-Graph-RAG?",
        "content": [
          "**Code-Graph-RAG is a code indexer with query and editing tools.** It parses source files with Tree-sitter and stores functions, classes, modules and relationships as a graph in `~/.cgr/graph.sqlite`.",
          "With the graph you can look up callers and importers, find unused code and run structural searches. The `semantic` extra adds search by meaning with a local UniXcoder model."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "uv",
            "How to get it": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Option": "pipx",
            "How to get it": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Option": "Main branch",
            "How to get it": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "Option": "Binaries",
            "How to get it": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "Option": "Website",
            "How to get it": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "Code-Graph-RAG is free under the MIT licence. The native extension ships for Linux (x86_64, aarch64), macOS and Windows x64."
      },
      "features": {
        "id": "key-features",
        "title": "What the Sources Confirm",
        "items": [
          "**Graph queries.** Callers, callees, implementations and tests that reach a symbol, without a language model.",
          "**Refactoring.** Rename, change signature, move, extract and inline, with undo for edits.",
          "**MCP server.** Lets clients such as Claude Code query and edit the codebase.",
          "**Runtime tracing.** Calls seen during a test run can be merged into the graph."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Care Points",
        "content": [
          "**Indexing and graph queries are local.** The default store is a file on your disk. An optional OpenAI-compatible embedding endpoint would receive code snippets.",
          "In release 0.7.294 the chat assistant can use Ollama, OpenAI or Google; by default it uses a local Ollama model. An MCP client that runs a cloud model receives what the tools return."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum did not inspect network traffic or audit the code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers with large repositories** who want a coding assistant to look up structure instead of reading whole files.",
          "**Script and tool builders** who want a queryable code graph in Python.",
          "**Not for those** who want a ready chat window from future versions."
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
            "App": "[Graphify](/power-local-llm/graphify-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "Codebase knowledge graph for coding assistants; documents need a model that may be in the cloud"
          },
          {
            "App": "[code-review-graph](/power-local-llm/code-review-graph-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Local code graph that shows which files a change can reach"
          },
          {
            "App": "[Repomix](/power-local-llm/repomix-review)",
            "Platforms": "Mac, Windows, Linux, web",
            "Price / license": "Free / MIT",
            "Key difference": "Packs a repository into one AI-readable file"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Code-Graph-RAG still have a chat assistant?",
            "a": "Release 0.7.294 has one. The main branch removed it on 25 December 2026, so later releases built from that code will not include it."
          },
          {
            "q": "Do I need Docker or a database server?",
            "a": "No. The graph is an embedded SQLite file by default. Memgraph and Neo4j are opt-in."
          },
          {
            "q": "Which languages are fully supported?",
            "a": "The README lists Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia and Lean 4."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Code-Graph-RAG suits developers who want a local, queryable map of their code for scripts or an MCP client. The project changes quickly, and the removal of the chat mode is a large change, so pin a version and read the release notes. If you only need to hand code to a model, a packing tool is simpler."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Code-Graph-RAG repository and README](https://github.com/vitali87/code-graph-rag)",
          "[Release 0.7.294](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[Pull request 4274: agent and LLM stack removed](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[Configuration guide at 0.7.294](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[Issue 3313: wrong call link](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Graphify Review](/power-local-llm/graphify-review): Codebase knowledge graph for coding assistants; documents need a model that may be in the cloud",
          "[code-review-graph Review](/power-local-llm/code-review-graph-review): Local code graph that shows which files a change can reach",
          "[Repomix Review](/power-local-llm/repomix-review): Packs a repository into one AI-readable file",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Code-Graph-RAG Review: Chat Mode Removed on Main Branch",
      "description": "Code-Graph-RAG turns a repository into a local knowledge graph for tools and MCP clients. Its main branch dropped the chat assistant. What to install.",
      "url": "https://www.promptquorum.com/power-local-llm/code-graph-rag-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Code-Graph-RAG"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/code-graph-rag-review"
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
          "name": "Code-Graph-RAG Review",
          "item": "https://www.promptquorum.com/power-local-llm/code-graph-rag-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Code-Graph-RAG-Rezension: Chat im Main-Zweig entfernt",
    "seoTitle": "Code-Graph-RAG-Rezension: Chat im Main-Zweig entfernt",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com) ist ein Werkzeug unter MIT-Lizenz, das eine Codebasis in einen Wissensgraphen zerlegt, abfragbar per Kommandozeile, Python oder MCP-Client. Grundlage sind das GitHub-Repository, das Release 0.7.294, dessen Dokumentation und ein gemergter Pull Request, gelesen am 25. Dezember 2026. PromptQuorum hat es weder installiert noch getestet.",
    "metaDescription": "Code-Graph-RAG macht aus einem Repository einen lokalen Wissensgraphen für Tools und MCP-Clients. Der Main-Zweig hat den Chat entfernt. Was installieren?",
    "twitterDescription": "Code-Graph-RAG-Rezension: lokaler Code-Wissensgraph mit CLI und MCP-Server. Im Main-Zweig wurde der eingebaute Chat-Assistent entfernt.",
    "audience": "Entwickler, deren Coding-Assistent oder eigene Skripte in großen Codebasen nach Aufrufern, Importen und Definitionen fragen sollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Code-Graph-RAG-Rezension",
    "targetKeywords": [
      "code-graph-rag rezension",
      "code wissensgraph",
      "mcp codesuche",
      "lokales rag für code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Code-Graph-RAG baut einen Graphen Ihres Codes in einer lokalen SQLite-Datei, ein Datenbankserver ist nicht nötig.** **Prüfen Sie die Version: Im Main-Zweig fehlt der eingebaute Chat-Assistent, den Release 0.7.294 noch hat.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Code-Graph-RAG meinen Code in die Cloud?",
        "answer": "Indexierung und Graphabfragen laufen auf Ihrem Rechner. Code kann ihn verlassen, wenn Sie ein externes Embedding- oder Chatmodell einstellen oder ein Cloud-gestützter MCP-Client die Ergebnisse liest.",
        "bullets": [
          "Benötigt Python 3.12 oder neuer und ripgrep.",
          "Der Graph liegt standardmäßig in einer eingebetteten SQLite-Datei.",
          "MIT-Lizenz; Memgraph und Neo4j sind optionale Backends."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Code-Graph-RAG?",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Was die Quellen belegen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Vorsichtspunkte",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "Code-Graph-RAG liest ein Repository, hält Funktionen, Klassen und ihre Verbindungen in einem Graphen fest und beantwortet Fragen dazu für Menschen und Werkzeuge."
          },
          {
            "type": "plain-terms",
            "text": "Es zeichnet eine Karte Ihres Codes. Sie oder Ihr Coding-Assistent fragen dann, wer eine Funktion aufruft, statt jede Datei zu lesen."
          }
        ],
        "items": [
          "Pflege: Das neueste Release ist 0.7.294 vom 15. Dezember 2026, mit Commits am 25. Dezember 2026.",
          "Chat: in 0.7.294 enthalten, am 25. Dezember 2026 aus dem Main-Zweig entfernt.",
          "Volle Sprachunterstützung: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia und Lean 4.",
          "Zugriff: Kommandozeile `cgr`, Python-SDK und MCP-Server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind GitHub-Repository und Dokumentation des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat keinen Code indexiert; Genauigkeit und Tempo sind nicht bewertet. Die Projektwebsite wurde nicht gelesen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Wählen Sie die Linie.** Das Paket auf PyPI ist Release 0.7.294. Die Installation aus dem Main-Zweig liefert neueren Code ohne den interaktiven Assistenten.",
          "**Sehen Sie Aufrufbeziehungen als Hinweise.** Der Graph stammt aus statischer Analyse. Eine offene Meldung berichtet von einem Python-Methodenaufruf, den eine Heuristik der falschen Funktion zuordnet.",
          "**Es kann Dateien ändern.** Werkzeuge zum Umbenennen, Löschen und Schreiben bearbeiten Ihren Code; arbeiten Sie mit Versionsverwaltung und prüfen Sie den Diff.",
          "**Vorsicht mit `--clean`.** Es löscht nach Rückfrage alle Projekte im gemeinsamen Graphen, nicht nur das aktuelle."
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "Was ist Code-Graph-RAG?",
        "content": [
          "**Code-Graph-RAG ist ein Code-Indexer mit Abfrage- und Bearbeitungswerkzeugen.** Es parst Quelldateien mit Tree-sitter und speichert Funktionen, Klassen, Module und Beziehungen als Graph in `~/.cgr/graph.sqlite`.",
          "Mit dem Graphen finden Sie Aufrufer und Importe, ungenutzten Code und suchen nach Strukturen. Das Extra `semantic` ergänzt die Suche nach Bedeutung mit einem lokalen UniXcoder-Modell."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "uv",
            "So bekommen Sie es": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Option": "pipx",
            "So bekommen Sie es": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Option": "Main-Zweig",
            "So bekommen Sie es": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "Option": "Binärdateien",
            "So bekommen Sie es": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "Code-Graph-RAG ist unter MIT-Lizenz kostenlos. Die native Erweiterung gibt es für Linux (x86_64, aarch64), macOS und Windows x64."
      },
      "features": {
        "id": "key-features",
        "title": "Was die Quellen belegen",
        "items": [
          "**Graphabfragen.** Aufrufer, Aufgerufene, Implementierungen und Tests, die ein Symbol erreichen, ohne Sprachmodell.",
          "**Refactoring.** Umbenennen, Signatur ändern, Verschieben, Extrahieren und Inlinen, mit Rückgängig-Funktion.",
          "**MCP-Server.** Clients wie Claude Code können die Codebasis abfragen und bearbeiten.",
          "**Laufzeit-Tracing.** Im Testlauf beobachtete Aufrufe lassen sich in den Graphen übernehmen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Vorsichtspunkte",
        "content": [
          "**Indexierung und Graphabfragen sind lokal.** Der Standardspeicher ist eine Datei auf Ihrer Platte. Ein optionaler OpenAI-kompatibler Embedding-Endpunkt erhielte Codeausschnitte.",
          "In Release 0.7.294 kann der Chat-Assistent Ollama, OpenAI oder Google nutzen; voreingestellt ist ein lokales Ollama-Modell. Ein MCP-Client mit Cloud-Modell erhält, was die Werkzeuge zurückgeben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Entwickler mit großen Repositorys**, deren Assistent Strukturen nachschlagen soll, statt ganze Dateien zu lesen.",
          "**Skript- und Tool-Bauer**, die einen abfragbaren Code-Graphen in Python wollen.",
          "**Nichts für alle**, die in künftigen Versionen ein fertiges Chatfenster erwarten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Graphify](/de/power-local-llm/graphify-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            "Wichtigster Unterschied": "Wissensgraph der Codebasis für Coding-Assistenten; Dokumente brauchen ein Modell, das in der Cloud liegen kann"
          },
          {
            "App": "[code-review-graph](/de/power-local-llm/code-review-graph-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Lokaler Code-Graph, der zeigt, welche Dateien eine Änderung erreicht"
          },
          {
            "App": "[Repomix](/de/power-local-llm/repomix-review)",
            "Plattformen": "Mac, Windows, Linux, web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Packt ein Repository in eine KI-lesbare Datei"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Hat Code-Graph-RAG noch einen Chat-Assistenten?",
            "a": "Release 0.7.294 hat einen. Der Main-Zweig hat ihn am 25. Dezember 2026 entfernt, spätere Releases aus diesem Code enthalten ihn also nicht."
          },
          {
            "q": "Brauche ich Docker oder einen Datenbankserver?",
            "a": "Nein. Der Graph ist standardmäßig eine eingebettete SQLite-Datei. Memgraph und Neo4j sind optional."
          },
          {
            "q": "Welche Sprachen werden voll unterstützt?",
            "a": "Die README nennt Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia und Lean 4."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Code-Graph-RAG passt zu Entwicklern, die eine lokale, abfragbare Karte ihres Codes für Skripte oder einen MCP-Client wollen. Das Projekt ändert sich schnell, und der Wegfall des Chats ist ein großer Einschnitt; legen Sie also eine Version fest und lesen Sie die Release-Notes. Wer Code nur an ein Modell übergeben will, fährt mit einem Packwerkzeug einfacher."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Code-Graph-RAG-Repository mit README](https://github.com/vitali87/code-graph-rag)",
          "[Release 0.7.294](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[Pull Request 4274: Agent und LLM-Stack entfernt](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[Konfigurationsleitfaden zu 0.7.294](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[Meldung 3313: falsche Aufrufbeziehung](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Graphify-Rezension](/de/power-local-llm/graphify-review): Wissensgraph der Codebasis für Coding-Assistenten; Dokumente brauchen ein Modell, das in der Cloud liegen kann",
          "[code-review-graph-Rezension](/de/power-local-llm/code-review-graph-review): Lokaler Code-Graph, der zeigt, welche Dateien eine Änderung erreicht",
          "[Repomix-Rezension](/de/power-local-llm/repomix-review): Packt ein Repository in eine KI-lesbare Datei",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Análisis de Code-Graph-RAG: adiós al chat en la rama main",
    "seoTitle": "Análisis de Code-Graph-RAG: adiós al chat en la rama main",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com) es una herramienta con licencia MIT que convierte una base de código en un grafo de conocimiento consultable por línea de comandos, Python o un cliente MCP. Este análisis se basa en el repositorio de GitHub, la versión 0.7.294, su documentación y una solicitud de cambios fusionada, leídos el 25 de diciembre de 2026. PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Code-Graph-RAG convierte un repositorio en un grafo de conocimiento local para herramientas y clientes MCP. La rama main ya no tiene chat. Qué instalar.",
    "twitterDescription": "Análisis de Code-Graph-RAG: grafo de código local con CLI y servidor MCP. La rama main ha retirado su asistente de chat integrado.",
    "audience": "Desarrolladores que quieren que su asistente de código o sus scripts consulten llamadas, importaciones y definiciones en una base de código grande.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de Code-Graph-RAG",
    "targetKeywords": [
      "análisis code-graph-rag",
      "grafo de conocimiento de código",
      "búsqueda de código mcp",
      "rag local para código"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Code-Graph-RAG construye un grafo de tu código en un archivo SQLite local, sin servidor de base de datos.** **Comprueba qué versión obtienes: la rama main ha retirado el asistente de chat que la versión 0.7.294 todavía incluye.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Code-Graph-RAG envía mi código a la nube?",
        "answer": "La indexación y las consultas al grafo se ejecutan en tu máquina. El código puede salir si configuras un modelo remoto o si un cliente MCP en la nube lee los resultados.",
        "bullets": [
          "Requiere Python 3.12 o posterior y ripgrep.",
          "El grafo se guarda por defecto en un archivo SQLite incrustado.",
          "Licencia MIT; Memgraph y Neo4j son motores opcionales."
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
        "label": "¿Qué es Code-Graph-RAG?",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y precauciones",
        "anchor": "privacy"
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
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Code-Graph-RAG lee un repositorio, registra funciones, clases y sus vínculos en un grafo y responde preguntas de personas y herramientas."
          },
          {
            "type": "plain-terms",
            "text": "Dibuja un mapa de tu código. Tú o tu asistente preguntáis quién llama a una función en lugar de leer cada archivo."
          }
        ],
        "items": [
          "Mantenimiento: la última versión publicada es la 0.7.294, del 15 de diciembre de 2026, con commits el 25 de diciembre de 2026.",
          "Chat: presente en la 0.7.294 y retirado de la rama main el 25 de diciembre de 2026.",
          "Lenguajes con soporte completo: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia y Lean 4.",
          "Acceso: el comando `cgr`, un SDK de Python y un servidor MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio de GitHub y la documentación del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no indexó código; la precisión y la velocidad no están evaluadas. No se leyó la web del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Elige la línea.** El paquete de PyPI es la versión 0.7.294. Instalar desde la rama main da código más nuevo sin el asistente interactivo.",
          "**Toma las relaciones de llamada como pistas.** El grafo sale de un análisis estático. Un informe abierto describe una llamada a un método de Python asignada por heurística a la función equivocada.",
          "**Puede cambiar archivos.** Las herramientas de renombrar, borrar y escribir editan el código; trabaja con control de versiones y revisa las diferencias.",
          "**Cuidado con `--clean`.** Tras pedir confirmación, borra todos los proyectos del grafo compartido, no solo el actual."
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "¿Qué es Code-Graph-RAG?",
        "content": [
          "**Code-Graph-RAG es un indexador de código con herramientas de consulta y edición.** Analiza las fuentes con Tree-sitter y guarda funciones, clases, módulos y relaciones en `~/.cgr/graph.sqlite`.",
          "Con el grafo se buscan llamadas e importaciones, código sin uso y patrones estructurales. El extra `semantic` añade búsqueda por significado con un modelo UniXcoder local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "uv",
            "Cómo obtenerlo": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Opción": "pipx",
            "Cómo obtenerlo": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Opción": "Rama main",
            "Cómo obtenerlo": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "Opción": "Binarios",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "Code-Graph-RAG es gratuito con licencia MIT. La extensión nativa se distribuye para Linux (x86_64, aarch64), macOS y Windows x64."
      },
      "features": {
        "id": "key-features",
        "title": "Lo que confirman las fuentes",
        "items": [
          "**Consultas de grafo.** Quién llama, a quién llama, implementaciones y pruebas que alcanzan un símbolo, sin modelo de lenguaje.",
          "**Refactorización.** Renombrar, cambiar firmas, mover, extraer e integrar, con opción de deshacer.",
          "**Servidor MCP.** Clientes como Claude Code pueden consultar y editar el código.",
          "**Trazas de ejecución.** Las llamadas observadas en las pruebas pueden sumarse al grafo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y precauciones",
        "content": [
          "**La indexación y las consultas son locales.** El almacén por defecto es un archivo en tu disco. Un punto de embeddings compatible con OpenAI, opcional, recibiría fragmentos de código.",
          "En la versión 0.7.294 el asistente puede usar Ollama, OpenAI o Google; por defecto, un modelo local de Ollama. Un cliente MCP con modelo en la nube recibe lo que devuelven las herramientas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no inspeccionó el tráfico de red ni auditó el código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores con repositorios grandes** que quieren que el asistente consulte la estructura en vez de leer archivos enteros.",
          "**Creadores de scripts y herramientas** que quieren un grafo de código consultable desde Python.",
          "**No es para quien** espere una ventana de chat en las próximas versiones."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Graphify](/es/power-local-llm/graphify-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / Apache-2.0",
            "Diferencia principal": "Grafo de conocimiento del código para asistentes; los documentos necesitan un modelo que puede estar en la nube"
          },
          {
            "App": "[code-review-graph](/es/power-local-llm/code-review-graph-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Grafo de código local que muestra a qué archivos afecta un cambio"
          },
          {
            "App": "[Repomix](/es/power-local-llm/repomix-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Empaqueta un repositorio en un archivo legible por IA"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Code-Graph-RAG sigue teniendo asistente de chat?",
            "a": "La versión 0.7.294 lo tiene. La rama main lo retiró el 25 de diciembre de 2026, así que las versiones creadas con ese código no lo incluirán."
          },
          {
            "q": "¿Necesito Docker o un servidor de base de datos?",
            "a": "No. El grafo es por defecto un archivo SQLite incrustado. Memgraph y Neo4j son opcionales."
          },
          {
            "q": "¿Qué lenguajes tienen soporte completo?",
            "a": "El README cita Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia y Lean 4."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Code-Graph-RAG encaja con desarrolladores que quieren un mapa local y consultable de su código para scripts o un cliente MCP. El proyecto cambia deprisa y quitar el chat es un cambio grande: fija una versión y lee las notas. Si solo necesitas pasar código a un modelo, una herramienta de empaquetado es más sencilla."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README de Code-Graph-RAG](https://github.com/vitali87/code-graph-rag)",
          "[Versión 0.7.294](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[Solicitud 4274: agente y pila LLM eliminados](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[Guía de configuración de la 0.7.294](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[Informe 3313: relación de llamada errónea](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Graphify](/es/power-local-llm/graphify-review): Grafo de conocimiento del código para asistentes; los documentos necesitan un modelo que puede estar en la nube",
          "[Análisis de code-review-graph](/es/power-local-llm/code-review-graph-review): Grafo de código local que muestra a qué archivos afecta un cambio",
          "[Análisis de Repomix](/es/power-local-llm/repomix-review): Empaqueta un repositorio en un archivo legible por IA",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Test de Code-Graph-RAG : le chat retiré de la branche main",
    "seoTitle": "Test de Code-Graph-RAG : le chat retiré de la branche main",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com) est un outil sous licence MIT qui analyse une base de code en un graphe de connaissances interrogeable en ligne de commande, en Python ou par un client MCP. Ce test s’appuie sur le dépôt GitHub, la version 0.7.294, sa documentation et une demande de fusion intégrée, lus le 25 décembre 2026. PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Code-Graph-RAG transforme un dépôt en graphe de connaissances local pour outils et clients MCP. La branche main n’a plus de chat. Quoi installer ?",
    "twitterDescription": "Test de Code-Graph-RAG : un graphe de code local avec CLI et serveur MCP. La branche main a retiré l’assistant de discussion intégré.",
    "audience": "Développeurs qui veulent que leur assistant de code ou leurs scripts interrogent appelants, imports et définitions d’une grande base de code.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Test de Code-Graph-RAG",
    "targetKeywords": [
      "test code-graph-rag",
      "graphe de connaissances du code",
      "recherche de code mcp",
      "rag local pour le code"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Code-Graph-RAG construit un graphe de votre code dans un fichier SQLite local, sans serveur de base de données.** **Vérifiez la version obtenue : la branche main a retiré l’assistant de discussion que la version 0.7.294 contient encore.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Code-Graph-RAG envoie-t-il mon code dans le cloud ?",
        "answer": "L’indexation et les requêtes sur le graphe s’exécutent sur votre machine. Le code peut en sortir si vous réglez un modèle distant ou si un client MCP en ligne lit les résultats.",
        "bullets": [
          "Nécessite Python 3.12 ou plus récent et ripgrep.",
          "Le graphe est stocké par défaut dans un fichier SQLite embarqué.",
          "Licence MIT ; Memgraph et Neo4j sont des moteurs facultatifs."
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
        "label": "Qu’est-ce que Code-Graph-RAG ?",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Ce que confirment les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et points de vigilance",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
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
        "label": "Pour aller plus loin",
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
            "text": "Code-Graph-RAG lit un dépôt, note fonctions, classes et leurs liens dans un graphe, et répond aux questions des personnes et des outils."
          },
          {
            "type": "plain-terms",
            "text": "Il dresse une carte de votre code. Vous ou votre assistant demandez alors qui appelle une fonction au lieu de lire chaque fichier."
          }
        ],
        "items": [
          "Maintenance : la dernière version publiée est la 0.7.294 du 15 décembre 2026, avec des commits le 25 décembre 2026.",
          "Chat : présent dans la 0.7.294, retiré de la branche main le 25 décembre 2026.",
          "Langages pleinement pris en charge : Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia et Lean 4.",
          "Accès : la commande `cgr`, un SDK Python et un serveur MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le dépôt GitHub et la documentation du projet, lus le 25 décembre 2026. PromptQuorum n’a indexé aucun code ; précision et vitesse ne sont pas évaluées. Le site du projet n’a pas été lu."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Choisissez votre ligne.** Le paquet PyPI correspond à la version 0.7.294. L’installation depuis la branche main donne un code plus récent, sans l’assistant interactif.",
          "**Prenez les liens d’appel comme des indices.** Le graphe vient d’une analyse statique. Un signalement ouvert cite un appel de méthode Python rattaché à la mauvaise fonction par une heuristique.",
          "**Il peut modifier vos fichiers.** Les outils de renommage, suppression et écriture changent le code ; travaillez sous gestion de versions et relisez les différences.",
          "**Attention à `--clean`.** Après confirmation, il supprime tous les projets du graphe partagé, pas seulement celui en cours."
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "Qu’est-ce que Code-Graph-RAG ?",
        "content": [
          "**Code-Graph-RAG est un indexeur de code avec des outils de requête et d’édition.** Il analyse les sources avec Tree-sitter et enregistre fonctions, classes, modules et relations dans `~/.cgr/graph.sqlite`.",
          "Le graphe permet de trouver appelants et importateurs, de repérer le code inutilisé et de chercher des structures. L’extra `semantic` ajoute une recherche par le sens avec un modèle UniXcoder local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "uv",
            "Comment l’obtenir": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Option": "pipx",
            "Comment l’obtenir": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Option": "Branche main",
            "Comment l’obtenir": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "Option": "Binaires",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "Code-Graph-RAG est gratuit sous licence MIT. L’extension native est fournie pour Linux (x86_64, aarch64), macOS et Windows x64."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que confirment les sources",
        "items": [
          "**Requêtes de graphe.** Appelants, appelés, implémentations et tests atteignant un symbole, sans modèle de langage.",
          "**Refactorisation.** Renommer, changer une signature, déplacer, extraire et intégrer, avec annulation.",
          "**Serveur MCP.** Des clients comme Claude Code peuvent interroger et modifier la base de code.",
          "**Traçage à l’exécution.** Les appels observés pendant les tests peuvent être ajoutés au graphe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et points de vigilance",
        "content": [
          "**L’indexation et les requêtes sont locales.** Le stockage par défaut est un fichier sur votre disque. Un point d’accès d’embeddings compatible OpenAI, facultatif, recevrait des extraits de code.",
          "Dans la version 0.7.294, l’assistant peut utiliser Ollama, OpenAI ou Google ; par défaut, un modèle Ollama local. Un client MCP reposant sur un modèle en ligne reçoit ce que les outils renvoient."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs avec de grands dépôts** qui veulent que l’assistant consulte la structure plutôt que des fichiers entiers.",
          "**Les auteurs de scripts et d’outils** qui veulent un graphe de code interrogeable en Python.",
          "**Pas pour ceux** qui attendent une fenêtre de discussion dans les prochaines versions."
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
          "Principale différence"
        ],
        "rows": [
          {
            "Application": "[Graphify](/fr/power-local-llm/graphify-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / Apache-2.0",
            "Principale différence": "Graphe de connaissances pour assistants de code ; les documents demandent un modèle parfois en ligne"
          },
          {
            "Application": "[code-review-graph](/fr/power-local-llm/code-review-graph-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Principale différence": "Graphe de code local indiquant les fichiers touchés par un changement"
          },
          {
            "Application": "[Repomix](/fr/power-local-llm/repomix-review)",
            "Plateformes": "Mac, Windows, Linux, web",
            "Prix / licence": "Gratuit / MIT",
            "Principale différence": "Regroupe un dépôt en un fichier lisible par une IA"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Code-Graph-RAG a-t-il encore un assistant de discussion ?",
            "a": "La version 0.7.294 en a un. La branche main l’a retiré le 25 décembre 2026 ; les versions issues de ce code ne l’incluront donc pas."
          },
          {
            "q": "Faut-il Docker ou un serveur de base de données ?",
            "a": "Non. Le graphe est par défaut un fichier SQLite embarqué. Memgraph et Neo4j sont facultatifs."
          },
          {
            "q": "Quels langages sont pleinement pris en charge ?",
            "a": "Le README cite Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia et Lean 4."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Code-Graph-RAG convient aux développeurs qui veulent une carte locale et interrogeable de leur code pour des scripts ou un client MCP. Le projet évolue vite et le retrait du chat est un changement important : figez une version et lisez les notes. Pour simplement transmettre du code à un modèle, un outil d’empaquetage est plus simple."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README de Code-Graph-RAG](https://github.com/vitali87/code-graph-rag)",
          "[Version 0.7.294](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[Demande de fusion 4274 : agent et pile LLM retirés](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[Guide de configuration de la 0.7.294](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[Signalement 3313 : lien d’appel erroné](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Test de Graphify](/fr/power-local-llm/graphify-review): Graphe de connaissances pour assistants de code ; les documents demandent un modèle parfois en ligne",
          "[Test de code-review-graph](/fr/power-local-llm/code-review-graph-review): Graphe de code local indiquant les fichiers touchés par un changement",
          "[Test de Repomix](/fr/power-local-llm/repomix-review): Regroupe un dépôt en un fichier lisible par une IA",
          "[Annuaire des applications d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Code-Graph-RAGレビュー：mainでチャット削除",
    "seoTitle": "Code-Graph-RAGレビュー：mainでチャット削除",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com)は、コードベースを解析して知識グラフにし、コマンドライン、Python、MCPクライアントから検索できるMITライセンスのツールです。本レビューは2026年12月25日に確認したGitHubリポジトリ、リリース0.7.294とそのドキュメント、マージ済みのプルリクエストに基づきます。PromptQuorumはインストールも検証もしていません。",
    "metaDescription": "Code-Graph-RAGはリポジトリをローカルの知識グラフに変え、ツールやMCPクライアントから検索できます。mainブランチはチャット機能を削除しました。導入前の注意点を解説。",
    "twitterDescription": "Code-Graph-RAGレビュー：CLIとMCPサーバーを備えたローカルのコード知識グラフ。mainブランチは内蔵チャットを削除しました。",
    "audience": "大きなコードベースで、呼び出し元、インポート、定義をコーディングアシスタントや自作スクリプトから調べたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Code-Graph-RAGレビュー",
    "targetKeywords": [
      "Code-Graph-RAG レビュー",
      "コード 知識グラフ",
      "MCP コード検索",
      "ローカル コードRAG"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Code-Graph-RAGはコードのグラフをローカルのSQLiteファイルに作ります。データベースサーバーは不要です。** **入手する版に注意してください。リリース0.7.294にある内蔵チャットアシスタントは、mainブランチでは削除されています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Code-Graph-RAGはコードをクラウドに送りますか。",
        "answer": "索引作成とグラフ検索は自分のマシンで実行されます。外部の埋め込みモデルやチャットモデルを設定した場合や、クラウド型のMCPクライアントが結果を読む場合は、コードが外に出ることがあります。",
        "bullets": [
          "Python 3.12以降とripgrepが必要です。",
          "グラフは既定で組み込みのSQLiteファイルに保存されます。",
          "MITライセンス。MemgraphとNeo4jは任意の選択肢です。"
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
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Code-Graph-RAGとは",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "資料で確認できること",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと注意点",
        "anchor": "privacy"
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
            "text": "Code-Graph-RAGはリポジトリを読み、関数、クラス、その関係をグラフに記録して、人やツールの質問に答えます。"
          },
          {
            "type": "plain-terms",
            "text": "コードの地図を作るツールです。ファイルを一つずつ読まずに、ある関数を誰が呼ぶかを自分やアシスタントが調べられます。"
          }
        ],
        "items": [
          "保守状況：最新リリースは2026年12月15日の0.7.294で、2026年12月25日にもコミットがあります。",
          "チャット：0.7.294には含まれ、2026年12月25日にmainブランチから削除されました。",
          "完全対応の言語：Python、TypeScript、JavaScript、Rust、Go、Java、C、C++、C#、PHP、Lua、Dart、Julia、Lean 4。",
          "利用方法：`cgr`コマンド、Python SDK、MCPサーバー。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認したGitHubリポジトリとドキュメントに基づきます。PromptQuorumはコードを索引化しておらず、精度と速度は評価していません。公式サイトは確認していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**どの系列を使うか決めてください。** PyPIのパッケージはリリース0.7.294です。mainブランチからインストールすると新しいコードになりますが、対話型アシスタントはありません。",
          "**呼び出し関係は手がかりと考えてください。** グラフは静的解析によるものです。Pythonのメソッド呼び出しがヒューリスティックで別の関数に結び付くという未解決の報告があります。",
          "**ファイルを書き換えることがあります。** 改名、削除、書き込みのツールはコードを編集します。バージョン管理下で使い、差分を確認してください。",
          "**`--clean`に注意してください。** 確認の後、現在のものだけでなく共有グラフ内のすべてのプロジェクトを削除します。"
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "Code-Graph-RAGとは",
        "content": [
          "**Code-Graph-RAGは検索と編集の道具を備えたコード索引ツールです。** Tree-sitterでソースを解析し、関数、クラス、モジュールと関係を`~/.cgr/graph.sqlite`にグラフとして保存します。",
          "グラフを使って呼び出し元やインポート元の確認、未使用コードの発見、構造検索ができます。`semantic`追加機能を入れると、ローカルのUniXcoderモデルで意味による検索ができます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "uv",
            "入手方法": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "項目": "pipx",
            "入手方法": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "項目": "mainブランチ",
            "入手方法": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "項目": "バイナリ",
            "入手方法": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "Code-Graph-RAGはMITライセンスで無料です。ネイティブ拡張はLinux（x86_64、aarch64）、macOS、Windows x64向けに提供されます。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できること",
        "items": [
          "**グラフ検索。** 呼び出し元、呼び出し先、実装、シンボルに到達するテストを言語モデルなしで調べます。",
          "**リファクタリング。** 改名、シグネチャ変更、移動、抽出、インライン化。編集は取り消せます。",
          "**MCPサーバー。** Claude Codeなどのクライアントがコードを検索、編集できます。",
          "**実行時トレース。** テスト実行で観測した呼び出しをグラフに取り込めます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと注意点",
        "content": [
          "**索引作成とグラフ検索はローカルです。** 既定の保存先はディスク上のファイルです。任意で設定するOpenAI互換の埋め込みエンドポイントにはコード片が送られます。",
          "リリース0.7.294のチャットアシスタントはOllama、OpenAI、Googleを利用でき、既定はローカルのOllamaモデルです。クラウドのモデルを使うMCPクライアントは、ツールの返す内容を受け取ります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容もコードも監査していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**大きなリポジトリを持つ開発者**で、アシスタントにファイル全体ではなく構造を参照させたい人。",
          "**スクリプトやツールの作者**で、Pythonから検索できるコードグラフが欲しい人。",
          "**今後の版で完成したチャット画面を期待する人には向きません。**"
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
            "アプリ": "[Graphify](/ja/power-local-llm/graphify-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "フリーミアム／Apache-2.0",
            "主な違い": "コーディングアシスタント向けのコード知識グラフ。文書の処理にはクラウドのモデルが必要な場合があります"
          },
          {
            "アプリ": "[code-review-graph](/ja/power-local-llm/code-review-graph-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "変更がどのファイルに及ぶかを示すローカルのコードグラフ"
          },
          {
            "アプリ": "[Repomix](/ja/power-local-llm/repomix-review)",
            "対応環境": "Mac, Windows, Linux, web",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "リポジトリをAIが読める1ファイルにまとめます"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Code-Graph-RAGにチャットアシスタントはまだありますか。",
            "a": "リリース0.7.294にはあります。mainブランチは2026年12月25日に削除したため、そのコードから作る今後のリリースには含まれません。"
          },
          {
            "q": "Dockerやデータベースサーバーは必要ですか。",
            "a": "不要です。グラフは既定で組み込みのSQLiteファイルです。MemgraphとNeo4jは任意です。"
          },
          {
            "q": "完全対応の言語はどれですか。",
            "a": "READMEはPython、TypeScript、TSX、JavaScript、Rust、Go、Java、C、C++、C#、PHP、Lua、Dart、Julia、Lean 4を挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Code-Graph-RAGは、スクリプトやMCPクライアント向けに、ローカルで検索できるコードの地図が欲しい開発者に向いています。変化が速く、チャット機能の削除は大きな変更なので、版を固定してリリースノートを読んでください。コードをモデルに渡すだけなら、まとめ用ツールのほうが簡単です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Code-Graph-RAGのリポジトリとREADME](https://github.com/vitali87/code-graph-rag)",
          "[リリース0.7.294](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[プルリクエスト4274：エージェントとLLM機能の削除](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[0.7.294の設定ガイド](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[報告3313：誤った呼び出し関係](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Graphifyレビュー](/ja/power-local-llm/graphify-review): コーディングアシスタント向けのコード知識グラフ。文書の処理にはクラウドのモデルが必要な場合があります",
          "[code-review-graphレビュー](/ja/power-local-llm/code-review-graph-review): 変更がどのファイルに及ぶかを示すローカルのコードグラフ",
          "[Repomixレビュー](/ja/power-local-llm/repomix-review): リポジトリをAIが読める1ファイルにまとめます",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Análise do Code-Graph-RAG: chat removido do ramo main",
    "seoTitle": "Análise do Code-Graph-RAG: chat removido do ramo main",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com) é uma ferramenta sob licença MIT que converte uma base de código em um grafo de conhecimento consultável por linha de comando, Python ou um cliente MCP. Esta análise se baseia no repositório do GitHub, na versão 0.7.294, na sua documentação e em um pull request integrado, lidos em 25 de dezembro de 2026. A PromptQuorum não a instalou nem testou.",
    "metaDescription": "O Code-Graph-RAG transforma um repositório em grafo de conhecimento local para ferramentas e clientes MCP. O ramo main tirou o chat. O que instalar.",
    "twitterDescription": "Análise do Code-Graph-RAG: grafo de código local com CLI e servidor MCP. O ramo main removeu o assistente de chat embutido.",
    "audience": "Desenvolvedores que querem que o assistente de código ou seus scripts consultem chamadas, importações e definições em uma base de código grande.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Code-Graph-RAG",
    "targetKeywords": [
      "análise code-graph-rag",
      "grafo de conhecimento de código",
      "busca de código mcp",
      "rag local para código"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Code-Graph-RAG monta um grafo do seu código em um arquivo SQLite local, sem servidor de banco de dados.** **Confira qual versão você obtém: o ramo main removeu o assistente de chat que a versão 0.7.294 ainda tem.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Code-Graph-RAG envia meu código para a nuvem?",
        "answer": "A indexação e as consultas ao grafo rodam na sua máquina. O código pode sair dela se você configurar um modelo remoto ou se um cliente MCP na nuvem ler os resultados.",
        "bullets": [
          "Requer Python 3.12 ou mais recente e ripgrep.",
          "O grafo fica por padrão em um arquivo SQLite embutido.",
          "Licença MIT; Memgraph e Neo4j são opções de armazenamento."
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
        "label": "O que é Code-Graph-RAG?",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e cuidados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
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
            "text": "O Code-Graph-RAG lê um repositório, registra funções, classes e suas ligações em um grafo e responde perguntas de pessoas e ferramentas."
          },
          {
            "type": "plain-terms",
            "text": "Ele desenha um mapa do seu código. Você ou seu assistente perguntam quem chama uma função em vez de ler cada arquivo."
          }
        ],
        "items": [
          "Manutenção: a versão publicada mais recente é a 0.7.294, de 15 de dezembro de 2026, com commits em 25 de dezembro de 2026.",
          "Chat: presente na 0.7.294 e removido do ramo main em 25 de dezembro de 2026.",
          "Linguagens com suporte completo: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia e Lean 4.",
          "Acesso: o comando `cgr`, um SDK Python e um servidor MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório do GitHub e na documentação do projeto, lidos em 25 de dezembro de 2026. A PromptQuorum não indexou código; precisão e velocidade não foram avaliadas. O site do projeto não foi lido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Escolha a linha.** O pacote no PyPI é a versão 0.7.294. Instalar do ramo main traz código mais novo sem o assistente interativo.",
          "**Trate as ligações de chamada como pistas.** O grafo vem de análise estática. Um relato em aberto descreve uma chamada de método Python ligada por heurística à função errada.",
          "**Ele pode alterar arquivos.** As ferramentas de renomear, apagar e escrever editam o código; use controle de versão e revise o diff.",
          "**Cuidado com `--clean`.** Depois de pedir confirmação, ele apaga todos os projetos do grafo compartilhado, não só o atual."
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "O que é Code-Graph-RAG?",
        "content": [
          "**O Code-Graph-RAG é um indexador de código com ferramentas de consulta e edição.** Ele analisa os fontes com Tree-sitter e grava funções, classes, módulos e relações em `~/.cgr/graph.sqlite`.",
          "Com o grafo dá para achar chamadas e importações, código sem uso e padrões estruturais. O extra `semantic` acrescenta busca por significado com um modelo UniXcoder local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "uv",
            "Como obter": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Opção": "pipx",
            "Como obter": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "Opção": "Ramo main",
            "Como obter": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "Opção": "Binários",
            "Como obter": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "Opção": "Site",
            "Como obter": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "O Code-Graph-RAG é gratuito sob licença MIT. A extensão nativa é distribuída para Linux (x86_64, aarch64), macOS e Windows x64."
      },
      "features": {
        "id": "key-features",
        "title": "O que as fontes confirmam",
        "items": [
          "**Consultas ao grafo.** Quem chama, quem é chamado, implementações e testes que alcançam um símbolo, sem modelo de linguagem.",
          "**Refatoração.** Renomear, mudar assinaturas, mover, extrair e incorporar, com opção de desfazer.",
          "**Servidor MCP.** Clientes como o Claude Code podem consultar e editar o código.",
          "**Rastreamento em execução.** Chamadas observadas nos testes podem ser somadas ao grafo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e cuidados",
        "content": [
          "**Indexação e consultas são locais.** O armazenamento padrão é um arquivo no seu disco. Um endpoint de embeddings compatível com OpenAI, opcional, receberia trechos de código.",
          "Na versão 0.7.294 o assistente pode usar Ollama, OpenAI ou Google; por padrão, um modelo local do Ollama. Um cliente MCP com modelo na nuvem recebe o que as ferramentas retornam."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores com repositórios grandes** que querem o assistente consultando a estrutura em vez de ler arquivos inteiros.",
          "**Quem cria scripts e ferramentas** e quer um grafo de código consultável em Python.",
          "**Não serve para quem** espera uma janela de chat nas próximas versões."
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
            "App": "[Graphify](/pt/power-local-llm/graphify-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / Apache-2.0",
            "Principal diferença": "Grafo de conhecimento do código para assistentes; documentos exigem um modelo que pode estar na nuvem"
          },
          {
            "App": "[code-review-graph](/pt/power-local-llm/code-review-graph-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Grafo de código local que mostra quais arquivos uma mudança alcança"
          },
          {
            "App": "[Repomix](/pt/power-local-llm/repomix-review)",
            "Plataformas": "Mac, Windows, Linux, web",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Empacota um repositório em um arquivo legível por IA"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Code-Graph-RAG ainda tem assistente de chat?",
            "a": "A versão 0.7.294 tem. O ramo main o removeu em 25 de dezembro de 2026, então versões geradas a partir desse código não o terão."
          },
          {
            "q": "Preciso de Docker ou de um servidor de banco de dados?",
            "a": "Não. O grafo é por padrão um arquivo SQLite embutido. Memgraph e Neo4j são opcionais."
          },
          {
            "q": "Quais linguagens têm suporte completo?",
            "a": "O README cita Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia e Lean 4."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Code-Graph-RAG serve a desenvolvedores que querem um mapa local e consultável do código para scripts ou um cliente MCP. O projeto muda rápido e a retirada do chat é uma mudança grande: fixe uma versão e leia as notas. Se a ideia é só passar código a um modelo, uma ferramenta de empacotamento é mais simples."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README do Code-Graph-RAG](https://github.com/vitali87/code-graph-rag)",
          "[Versão 0.7.294](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[Pull request 4274: agente e pilha LLM removidos](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[Guia de configuração da 0.7.294](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[Relato 3313: ligação de chamada errada](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Graphify](/pt/power-local-llm/graphify-review): Grafo de conhecimento do código para assistentes; documentos exigem um modelo que pode estar na nuvem",
          "[Análise do code-review-graph](/pt/power-local-llm/code-review-graph-review): Grafo de código local que mostra quais arquivos uma mudança alcança",
          "[Análise do Repomix](/pt/power-local-llm/repomix-review): Empacota um repositório em um arquivo legível por IA",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Code-Graph-RAG: حذف مساعد المحادثة من فرع main",
    "seoTitle": "مراجعة Code-Graph-RAG: حذف مساعد المحادثة من فرع main",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com) أداة برخصة MIT تحلل قاعدة الشيفرة إلى رسم معرفي يمكن الاستعلام عنه من سطر الأوامر أو Python أو عميل MCP. تستند هذه المراجعة إلى مستودع GitHub والإصدار 0.7.294 ووثائقه وطلب سحب مدمج، كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "metaDescription": "يحوّل Code-Graph-RAG المستودع إلى رسم معرفي محلي للأدوات وعملاء MCP. وقد حُذف مساعد المحادثة من فرع main. ما الذي يجب تثبيته وما ينبغي الانتباه له؟",
    "twitterDescription": "مراجعة Code-Graph-RAG: رسم معرفي محلي للشيفرة مع واجهة أوامر وخادم MCP. وقد حُذف مساعد المحادثة المدمج من فرع main.",
    "audience": "المطورون الذين يريدون أن يستعلم مساعد البرمجة أو سكربتاتهم عن المستدعين والاستيرادات والتعريفات في قاعدة شيفرة كبيرة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Code-Graph-RAG",
    "targetKeywords": [
      "مراجعة code-graph-rag",
      "رسم معرفي للشيفرة",
      "البحث في الشيفرة mcp",
      "rag محلي للشيفرة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يبني Code-Graph-RAG رسماً لشيفرتك في ملف SQLite محلي دون خادم قاعدة بيانات.** **تحقق من النسخة التي تحصل عليها: حُذف من فرع main مساعد المحادثة المدمج الذي لا يزال في الإصدار 0.7.294.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Code-Graph-RAG شيفرتي إلى السحابة؟",
        "answer": "تجري الفهرسة واستعلامات الرسم على جهازك. وقد تغادره الشيفرة إذا ضبطت نموذج تضمين أو محادثة بعيداً، أو قرأ النتائج عميل MCP سحابي.",
        "bullets": [
          "يتطلب Python 3.12 أو أحدث وأداة ripgrep.",
          "يُحفظ الرسم افتراضياً في ملف SQLite مدمج.",
          "رخصة MIT؛ وMemgraph وNeo4j خياران إضافيان."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Code-Graph-RAG؟",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات ونقاط الحذر",
        "anchor": "privacy"
      },
      {
        "label": "لمن يصلح",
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
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يقرأ Code-Graph-RAG المستودع ويسجل الدوال والأصناف وروابطها في رسم بياني ويجيب عن أسئلة الأشخاص والأدوات."
          },
          {
            "type": "plain-terms",
            "text": "يرسم خريطة لشيفرتك، فتسأل أنت أو مساعدك عمّن يستدعي دالة دون قراءة كل ملف."
          }
        ],
        "items": [
          "الصيانة: أحدث إصدار منشور هو 0.7.294 بتاريخ 15 ديسمبر 2026، مع تعديلات في 25 ديسمبر 2026.",
          "المحادثة: موجودة في 0.7.294، وحُذفت من فرع main في 25 ديسمبر 2026.",
          "اللغات المدعومة بالكامل: Python وTypeScript وJavaScript وRust وGo وJava وC وC++ وC# وPHP وLua وDart وJulia وLean 4.",
          "طرق الوصول: الأمر `cgr` وحزمة Python وخادم MCP."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند النص إلى مستودع المشروع على GitHub ووثائقه كما قُرئت في 25 ديسمبر 2026. لم تفهرس PromptQuorum أي شيفرة، ولم تُقيَّم الدقة أو السرعة. ولم يُقرأ موقع المشروع."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**حدد الخط الذي تريده.** حزمة PyPI هي الإصدار 0.7.294. التثبيت من فرع main يعطي شيفرة أحدث دون المساعد التفاعلي.",
          "**عدّ علاقات الاستدعاء مؤشرات.** الرسم ناتج عن تحليل ساكن. يفيد بلاغ مفتوح بأن استدعاء تابع في Python رُبط بتخمين إلى دالة خاطئة.",
          "**قد تغيّر الأداة الملفات.** أدوات إعادة التسمية والحذف والكتابة تعدّل الشيفرة؛ اعمل مع نظام إدارة إصدارات وراجع الفروقات.",
          "**احذر من `--clean`.** بعد طلب التأكيد يحذف كل المشاريع في الرسم المشترك لا المشروع الحالي وحده."
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "ما هو Code-Graph-RAG؟",
        "content": [
          "**Code-Graph-RAG مفهرس شيفرة مع أدوات استعلام وتحرير.** يحلل الملفات بواسطة Tree-sitter ويحفظ الدوال والأصناف والوحدات والعلاقات في `~/.cgr/graph.sqlite`.",
          "بالرسم تعثر على المستدعين والمستوردين والشيفرة غير المستخدمة وتبحث بالبنية. وتضيف الإضافة `semantic` البحث بالمعنى بنموذج UniXcoder محلي."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "uv",
            "طريقة الحصول عليه": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "الخيار": "pipx",
            "طريقة الحصول عليه": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "الخيار": "فرع main",
            "طريقة الحصول عليه": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "الخيار": "الملفات التنفيذية",
            "طريقة الحصول عليه": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "Code-Graph-RAG مجاني برخصة MIT. وتتوفر الإضافة الأصلية لأنظمة Linux ‏(x86_64 وaarch64) وmacOS وWindows x64."
      },
      "features": {
        "id": "key-features",
        "title": "ما تؤكده المصادر",
        "items": [
          "**استعلامات الرسم.** المستدعون والمستدعَون والتطبيقات والاختبارات التي تصل إلى رمز، دون نموذج لغوي.",
          "**إعادة الهيكلة.** إعادة التسمية وتغيير التوقيع والنقل والاستخراج والدمج، مع إمكانية التراجع.",
          "**خادم MCP.** يتيح لعملاء مثل Claude Code الاستعلام عن الشيفرة وتعديلها.",
          "**تتبع التشغيل.** يمكن دمج الاستدعاءات المرصودة أثناء الاختبارات في الرسم."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات ونقاط الحذر",
        "content": [
          "**الفهرسة واستعلامات الرسم محلية.** المخزن الافتراضي ملف على قرصك. أما نقطة تضمين اختيارية متوافقة مع OpenAI فستتلقى مقاطع من الشيفرة.",
          "في الإصدار 0.7.294 يستطيع المساعد استخدام Ollama أو OpenAI أو Google، والافتراضي نموذج Ollama محلي. وعميل MCP الذي يعمل بنموذج سحابي يتلقى ما تعيده الأدوات."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يصلح",
        "items": [
          "**مطورو المستودعات الكبيرة** الذين يريدون أن يستشير المساعد البنية بدلاً من قراءة ملفات كاملة.",
          "**مطورو السكربتات والأدوات** الذين يريدون رسماً للشيفرة يُستعلم عنه من Python.",
          "**لا يناسب** من ينتظر نافذة محادثة جاهزة في الإصدارات القادمة."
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
            "التطبيق": "[Graphify](/ar/power-local-llm/graphify-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "فريميوم / Apache-2.0",
            "الفرق الرئيسي": "رسم معرفي للشيفرة لمساعدي البرمجة؛ وتحتاج المستندات إلى نموذج قد يكون سحابياً"
          },
          {
            "التطبيق": "[code-review-graph](/ar/power-local-llm/code-review-graph-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "رسم محلي للشيفرة يبين الملفات التي يطالها التغيير"
          },
          {
            "التطبيق": "[Repomix](/ar/power-local-llm/repomix-review)",
            "المنصات": "Mac, Windows, Linux, web",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "يجمع المستودع في ملف واحد يقرؤه الذكاء الاصطناعي"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ما زال لدى Code-Graph-RAG مساعد محادثة؟",
            "a": "نعم في الإصدار 0.7.294. وقد حذفه فرع main في 25 ديسمبر 2026، فلن تتضمنه الإصدارات المبنية من تلك الشيفرة."
          },
          {
            "q": "هل أحتاج إلى Docker أو خادم قاعدة بيانات؟",
            "a": "لا. الرسم افتراضياً ملف SQLite مدمج. وMemgraph وNeo4j اختياريان."
          },
          {
            "q": "ما اللغات المدعومة بالكامل؟",
            "a": "يذكر ملف README لغات Python وTypeScript وTSX وJavaScript وRust وGo وJava وC وC++ وC# وPHP وLua وDart وJulia وLean 4."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Code-Graph-RAG المطورين الذين يريدون خريطة محلية قابلة للاستعلام لشيفرتهم من أجل السكربتات أو عميل MCP. المشروع سريع التغير وحذف المحادثة تغيير كبير، فثبّت إصداراً واقرأ ملاحظاته. وإن كان المطلوب تمرير الشيفرة إلى نموذج فقط فأداة التجميع أبسط."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع Code-Graph-RAG وملف README](https://github.com/vitali87/code-graph-rag)",
          "[الإصدار 0.7.294](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[طلب السحب 4274: حذف الوكيل ومكوّنات LLM](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[دليل الإعداد للإصدار 0.7.294](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[البلاغ 3313: علاقة استدعاء خاطئة](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Graphify](/ar/power-local-llm/graphify-review): رسم معرفي للشيفرة لمساعدي البرمجة؛ وتحتاج المستندات إلى نموذج قد يكون سحابياً",
          "[مراجعة code-review-graph](/ar/power-local-llm/code-review-graph-review): رسم محلي للشيفرة يبين الملفات التي يطالها التغيير",
          "[مراجعة Repomix](/ar/power-local-llm/repomix-review): يجمع المستودع في ملف واحد يقرؤه الذكاء الاصطناعي",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Code-Graph-RAG 评测：main 分支已删除聊天功能",
    "seoTitle": "Code-Graph-RAG 评测：main 分支已删除聊天功能",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com) 是一款 MIT 许可的工具，把代码库解析成知识图谱，可通过命令行、Python 或 MCP 客户端查询。本评测依据 2026 年 12 月 25 日读取的 GitHub 仓库、0.7.294 版本及其文档，以及一个已合并的拉取请求。PromptQuorum 未安装也未测试它。",
    "metaDescription": "Code-Graph-RAG 把代码仓库变成本地知识图谱，供命令行工具和 MCP 客户端查询。其 main 分支已删除内置聊天助手。本文说明该安装哪个版本以及注意事项。",
    "twitterDescription": "Code-Graph-RAG 评测：带命令行和 MCP 服务器的本地代码知识图谱。main 分支已移除内置聊天助手。",
    "audience": "希望让编程助手或自己的脚本在大型代码库中查询调用者、导入关系和定义的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Code-Graph-RAG 评测",
    "targetKeywords": [
      "Code-Graph-RAG 评测",
      "代码知识图谱",
      "MCP 代码检索",
      "本地代码 RAG"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Code-Graph-RAG 在本地 SQLite 文件中构建代码图谱，不需要数据库服务器。** **请确认拿到的版本：0.7.294 版仍带有内置聊天助手，而 main 分支已经将其删除。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Code-Graph-RAG 会把我的代码发到云端吗？",
        "answer": "建立索引和图谱查询在本机运行。如果您设置了远程嵌入或对话模型，或由云端 MCP 客户端读取结果，代码内容可能离开本机。",
        "bullets": [
          "需要 Python 3.12 或更高版本以及 ripgrep。",
          "图谱默认存放在嵌入式 SQLite 文件中。",
          "MIT 许可；Memgraph 和 Neo4j 为可选后端。"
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
        "label": "Code-Graph-RAG 是什么？",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料可确认的内容",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与注意事项",
        "anchor": "privacy"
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
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Code-Graph-RAG 读取代码仓库，把函数、类及其关系记录成图谱，回答人和工具的提问。"
          },
          {
            "type": "plain-terms",
            "text": "它给代码画一张地图。您或编程助手无需逐个读文件，就能查到谁调用了某个函数。"
          }
        ],
        "items": [
          "维护情况：最新发布版是 2026 年 12 月 15 日的 0.7.294，2026 年 12 月 25 日仍有提交。",
          "聊天功能：0.7.294 版包含，2026 年 12 月 25 日从 main 分支删除。",
          "完全支持的语言：Python、TypeScript、JavaScript、Rust、Go、Java、C、C++、C#、PHP、Lua、Dart、Julia 和 Lean 4。",
          "使用方式：`cgr` 命令、Python SDK 和 MCP 服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据项目的 GitHub 仓库和文档，读取于 2026 年 12 月 25 日。PromptQuorum 未对任何代码建立索引，未评估准确率和速度。未读取项目官网。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**先选定版本线。** PyPI 上的软件包是 0.7.294 版。从 main 分支安装可得到更新的代码，但没有交互式助手。",
          "**把调用关系当作线索。** 图谱来自静态分析。有一条未关闭的报告称，某个 Python 方法调用被启发式规则关联到了错误的函数。",
          "**它可能改动文件。** 重命名、删除和写入工具会编辑代码，请在版本控制下使用并检查差异。",
          "**慎用 `--clean`。** 经确认后，它会删除共享图谱中的所有项目，而不仅是当前项目。"
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "Code-Graph-RAG 是什么？",
        "content": [
          "**Code-Graph-RAG 是带查询和编辑工具的代码索引器。** 它用 Tree-sitter 解析源文件，把函数、类、模块及关系以图谱形式存入 `~/.cgr/graph.sqlite`。",
          "借助图谱可以查找调用者和导入方、发现无用代码并做结构化搜索。`semantic` 扩展用本地 UniXcoder 模型提供按语义搜索。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "uv",
            "获取方法": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "项目": "pipx",
            "获取方法": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "项目": "main 分支",
            "获取方法": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "项目": "二进制文件",
            "获取方法": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "项目": "官网",
            "获取方法": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "项目": "源代码",
            "获取方法": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "Code-Graph-RAG 依据 MIT 许可免费使用。原生扩展提供 Linux（x86_64、aarch64）、macOS 和 Windows x64 版本。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的内容",
        "items": [
          "**图谱查询。** 无需语言模型即可查调用者、被调用者、实现以及覆盖某符号的测试。",
          "**重构。** 重命名、修改签名、移动、提取和内联，编辑可撤销。",
          "**MCP 服务器。** Claude Code 等客户端可查询和编辑代码库。",
          "**运行时追踪。** 测试运行中观察到的调用可并入图谱。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与注意事项",
        "content": [
          "**索引和图谱查询在本地进行。** 默认存储是磁盘上的一个文件。可选的 OpenAI 兼容嵌入端点会收到代码片段。",
          "0.7.294 版的聊天助手可使用 Ollama、OpenAI 或 Google，默认是本地 Ollama 模型。使用云端模型的 MCP 客户端会收到工具返回的内容。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**维护大型仓库的开发者**，希望助手查询结构而不是整篇读文件。",
          "**编写脚本和工具的人**，需要能在 Python 中查询的代码图谱。",
          "**不适合**期待后续版本自带聊天窗口的人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Graphify](/zh/power-local-llm/graphify-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "免费增值 / Apache-2.0",
            "主要区别": "面向编程助手的代码知识图谱；处理文档需要可能位于云端的模型"
          },
          {
            "应用": "[code-review-graph](/zh/power-local-llm/code-review-graph-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "显示改动会波及哪些文件的本地代码图谱"
          },
          {
            "应用": "[Repomix](/zh/power-local-llm/repomix-review)",
            "平台": "Mac, Windows, Linux, web",
            "价格 / 许可": "免费 / MIT",
            "主要区别": "把仓库打包成一个便于 AI 阅读的文件"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Code-Graph-RAG 还有聊天助手吗？",
            "a": "0.7.294 版有。main 分支已于 2026 年 12 月 25 日删除，因此基于该代码的后续版本将不包含它。"
          },
          {
            "q": "需要 Docker 或数据库服务器吗？",
            "a": "不需要。图谱默认是嵌入式 SQLite 文件。Memgraph 和 Neo4j 为可选项。"
          },
          {
            "q": "哪些语言得到完全支持？",
            "a": "README 列出 Python、TypeScript、TSX、JavaScript、Rust、Go、Java、C、C++、C#、PHP、Lua、Dart、Julia 和 Lean 4。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Code-Graph-RAG 适合想为脚本或 MCP 客户端准备一张本地可查询代码地图的开发者。项目变化很快，删除聊天功能是一次大改动，请固定版本并阅读发布说明。如果只是把代码交给模型，打包工具更简单。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Code-Graph-RAG 仓库与 README](https://github.com/vitali87/code-graph-rag)",
          "[0.7.294 版本](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[拉取请求 4274：删除智能体与 LLM 组件](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[0.7.294 配置指南](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[问题 3313：调用关系错误](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Graphify 评测](/zh/power-local-llm/graphify-review): 面向编程助手的代码知识图谱；处理文档需要可能位于云端的模型",
          "[code-review-graph 评测](/zh/power-local-llm/code-review-graph-review): 显示改动会波及哪些文件的本地代码图谱",
          "[Repomix 评测](/zh/power-local-llm/repomix-review): 把仓库打包成一个便于 AI 阅读的文件",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具的完整清单。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Code-Graph-RAG 리뷰: main에서 채팅 기능 삭제",
    "seoTitle": "Code-Graph-RAG 리뷰: main에서 채팅 기능 삭제",
    "intro": "[Code-Graph-RAG](https://code-graph-rag.com)는 코드베이스를 지식 그래프로 분석해 명령줄, Python, MCP 클라이언트로 조회하게 해 주는 MIT 라이선스 도구입니다. 이 리뷰는 2026년 12월 25일에 확인한 GitHub 저장소, 0.7.294 릴리스와 문서, 병합된 풀 리퀘스트를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Code-Graph-RAG는 저장소를 로컬 지식 그래프로 바꿔 도구와 MCP 클라이언트가 조회하게 합니다. main 브랜치는 채팅 도우미를 삭제했습니다. 설치 전 주의점을 정리했습니다.",
    "twitterDescription": "Code-Graph-RAG 리뷰: CLI와 MCP 서버를 갖춘 로컬 코드 지식 그래프. main 브랜치는 내장 채팅 도우미를 제거했습니다.",
    "audience": "큰 코드베이스에서 호출자, 임포트, 정의를 코딩 도우미나 직접 만든 스크립트로 조회하려는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Code-Graph-RAG 리뷰",
    "targetKeywords": [
      "Code-Graph-RAG 리뷰",
      "코드 지식 그래프",
      "MCP 코드 검색",
      "로컬 코드 RAG"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Code-Graph-RAG는 코드 그래프를 로컬 SQLite 파일에 만들며 데이터베이스 서버가 필요 없습니다.** **받는 버전을 확인하세요. 0.7.294 릴리스에 있는 내장 채팅 도우미가 main 브랜치에서는 삭제되었습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Code-Graph-RAG는 내 코드를 클라우드로 보내나요?",
        "answer": "색인 생성과 그래프 조회는 내 컴퓨터에서 실행됩니다. 원격 임베딩이나 채팅 모델을 설정하거나 클라우드 MCP 클라이언트가 결과를 읽으면 코드가 밖으로 나갈 수 있습니다.",
        "bullets": [
          "Python 3.12 이상과 ripgrep이 필요합니다.",
          "그래프는 기본적으로 내장 SQLite 파일에 저장됩니다.",
          "MIT 라이선스이며 Memgraph와 Neo4j는 선택 사항입니다."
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
        "label": "설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Code-Graph-RAG란?",
        "anchor": "what-is-code-graph-rag"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인되는 내용",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 주의점",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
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
            "text": "Code-Graph-RAG는 저장소를 읽어 함수, 클래스와 그 관계를 그래프로 기록하고 사람과 도구의 질문에 답합니다."
          },
          {
            "type": "plain-terms",
            "text": "코드의 지도를 만드는 도구입니다. 모든 파일을 읽지 않고도 누가 어떤 함수를 호출하는지 물어볼 수 있습니다."
          }
        ],
        "items": [
          "유지보수: 최신 릴리스는 2026년 12월 15일의 0.7.294이며 2026년 12월 25일에도 커밋이 있습니다.",
          "채팅: 0.7.294에는 있고 2026년 12월 25일 main 브랜치에서 삭제되었습니다.",
          "완전 지원 언어: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia, Lean 4.",
          "사용 방법: `cgr` 명령, Python SDK, MCP 서버."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 프로젝트의 GitHub 저장소와 문서를 바탕으로 합니다. PromptQuorum은 코드를 색인하지 않았으며 정확도와 속도는 평가하지 않았습니다. 프로젝트 웹사이트는 읽지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전에 확인할 것",
        "items": [
          "**어느 계열을 쓸지 정하세요.** PyPI 패키지는 0.7.294 릴리스입니다. main 브랜치에서 설치하면 더 새로운 코드지만 대화형 도우미가 없습니다.",
          "**호출 관계는 단서로 보세요.** 그래프는 정적 분석 결과입니다. Python 메서드 호출이 휴리스틱 때문에 잘못된 함수에 연결된다는 미해결 보고가 있습니다.",
          "**파일을 바꿀 수 있습니다.** 이름 변경, 삭제, 쓰기 도구가 코드를 수정하므로 버전 관리 아래에서 쓰고 변경 내용을 확인하세요.",
          "**`--clean`에 주의하세요.** 확인 후 현재 프로젝트뿐 아니라 공유 그래프의 모든 프로젝트를 삭제합니다."
        ]
      },
      "overview": {
        "id": "what-is-code-graph-rag",
        "title": "Code-Graph-RAG란?",
        "content": [
          "**Code-Graph-RAG는 조회·편집 도구를 갖춘 코드 색인기입니다.** Tree-sitter로 소스를 분석해 함수, 클래스, 모듈과 관계를 `~/.cgr/graph.sqlite`에 그래프로 저장합니다.",
          "그래프로 호출자와 임포트하는 곳을 찾고, 쓰지 않는 코드를 발견하고, 구조 검색을 할 수 있습니다. `semantic` 확장은 로컬 UniXcoder 모델로 의미 검색을 더합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "uv",
            "받는 방법": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "항목": "pipx",
            "받는 방법": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            "항목": "main 브랜치",
            "받는 방법": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            "항목": "바이너리",
            "받는 방법": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        "note": "Code-Graph-RAG는 MIT 라이선스로 무료입니다. 네이티브 확장은 Linux(x86_64, aarch64), macOS, Windows x64용으로 제공됩니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 내용",
        "items": [
          "**그래프 조회.** 호출자, 피호출자, 구현, 심볼에 도달하는 테스트를 언어 모델 없이 확인합니다.",
          "**리팩터링.** 이름 변경, 시그니처 변경, 이동, 추출, 인라인. 편집은 되돌릴 수 있습니다.",
          "**MCP 서버.** Claude Code 같은 클라이언트가 코드를 조회하고 편집합니다.",
          "**런타임 추적.** 테스트 실행에서 관찰한 호출을 그래프에 합칠 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 주의점",
        "content": [
          "**색인 생성과 그래프 조회는 로컬입니다.** 기본 저장소는 디스크의 파일입니다. 선택 사항인 OpenAI 호환 임베딩 엔드포인트를 쓰면 코드 조각이 전송됩니다.",
          "0.7.294의 채팅 도우미는 Ollama, OpenAI, Google을 쓸 수 있으며 기본값은 로컬 Ollama 모델입니다. 클라우드 모델을 쓰는 MCP 클라이언트는 도구가 반환한 내용을 받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**큰 저장소를 가진 개발자** 중 도우미가 파일 전체 대신 구조를 조회하길 원하는 사람.",
          "**스크립트와 도구를 만드는 사람** 중 Python으로 조회할 코드 그래프가 필요한 사람.",
          "**이후 버전에서 완성된 채팅 창을 기대하는 사람에게는 맞지 않습니다.**"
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
            "앱": "[Graphify](/ko/power-local-llm/graphify-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "프리미엄(부분 유료) / Apache-2.0",
            "주요 차이": "코딩 도우미용 코드 지식 그래프. 문서 처리에는 클라우드일 수 있는 모델이 필요합니다"
          },
          {
            "앱": "[code-review-graph](/ko/power-local-llm/code-review-graph-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "변경이 어떤 파일에 미치는지 보여주는 로컬 코드 그래프"
          },
          {
            "앱": "[Repomix](/ko/power-local-llm/repomix-review)",
            "플랫폼": "Mac, Windows, Linux, web",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "저장소를 AI가 읽기 쉬운 파일 하나로 묶습니다"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Code-Graph-RAG에 채팅 도우미가 아직 있나요?",
            "a": "0.7.294 릴리스에는 있습니다. main 브랜치는 2026년 12월 25일에 삭제했으므로 그 코드로 만드는 이후 릴리스에는 포함되지 않습니다."
          },
          {
            "q": "Docker나 데이터베이스 서버가 필요한가요?",
            "a": "아니요. 그래프는 기본적으로 내장 SQLite 파일입니다. Memgraph와 Neo4j는 선택 사항입니다."
          },
          {
            "q": "어떤 언어를 완전히 지원하나요?",
            "a": "README는 Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia, Lean 4를 나열합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Code-Graph-RAG는 스크립트나 MCP 클라이언트를 위해 로컬에서 조회할 수 있는 코드 지도가 필요한 개발자에게 맞습니다. 변화가 빠르고 채팅 삭제는 큰 변경이므로 버전을 고정하고 릴리스 노트를 읽으세요. 코드를 모델에 넘기기만 한다면 묶기 도구가 더 간단합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Code-Graph-RAG 저장소와 README](https://github.com/vitali87/code-graph-rag)",
          "[0.7.294 릴리스](https://github.com/vitali87/code-graph-rag/releases/tag/v0.7.294)",
          "[풀 리퀘스트 4274: 에이전트와 LLM 구성 삭제](https://github.com/vitali87/code-graph-rag/pull/4274)",
          "[0.7.294 설정 가이드](https://github.com/vitali87/code-graph-rag/blob/v0.7.294/docs/getting-started/configuration.md)",
          "[보고 3313: 잘못된 호출 관계](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Graphify 리뷰](/ko/power-local-llm/graphify-review): 코딩 도우미용 코드 지식 그래프. 문서 처리에는 클라우드일 수 있는 모델이 필요합니다",
          "[code-review-graph 리뷰](/ko/power-local-llm/code-review-graph-review): 변경이 어떤 파일에 미치는지 보여주는 로컬 코드 그래프",
          "[Repomix 리뷰](/ko/power-local-llm/repomix-review): 저장소를 AI가 읽기 쉬운 파일 하나로 묶습니다",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
