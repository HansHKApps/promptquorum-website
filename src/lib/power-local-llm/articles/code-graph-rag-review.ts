// Code-Graph-RAG Review: Chat Mode Removed on Main Branch
// Slug: code-graph-rag-review
// Sources (read 2026-12-25, no hands-on testing): github.com/vitali87/code-graph-rag (README, release v0.7.294, PR 4274, docs at the release tag, issue 3313). code-graph-rag.com was not read: its robots.txt bars Anthropic agents. No prices.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://code-graph-rag.com",
    nugget: {
      angle: "local SQLite code graph with refactoring for MCP clients",
      fact: "Code-Graph-RAG stores a code graph in an embedded SQLite file and exposes graph queries, semantic search and AST-safe refactoring over the CLI, Python SDK and MCP.",
      sourceUrl: "https://github.com/vitali87/code-graph-rag",
      readDate: "2027-01-01"
    },
    title: "Code-Graph-RAG Review: Local Code Graph for MCP Clients",
    seoTitle: "Code-Graph-RAG Review: Local Code Graph for MCP Clients",
    intro: "[Code-Graph-RAG](https://code-graph-rag.com) is an MIT-licensed tool that parses a codebase into a knowledge graph you can query from the command line, Python or an MCP client. The latest release is 0.11.0 of 28 December 2026.",
    metaDescription: "Code-Graph-RAG review: turn a repository into a local SQLite code graph for scripts and MCP clients, with refactoring tools. Setup and what changed.",
    twitterDescription: "Code-Graph-RAG review: turn a repository into a local SQLite code graph for scripts and MCP clients, with refactoring tools. Setup and what changed.",
    audience: "Developers who want an AI coding assistant or their own scripts to query callers, imports and definitions in a large codebase.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Code-Graph-RAG Review",
    targetKeywords: [
      "code-graph-rag review",
      "code knowledge graph",
      "mcp code search",
      "local codebase rag"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Code-Graph-RAG turns your repository into a code graph in a local SQLite file, so scripts and MCP clients can query and refactor code by its structure, with no database server required.** **Since release 0.9.1 there is no built-in chat assistant: you connect your own MCP client.**",
    quickAnswerTop: {
      en: {
        question: "Does Code-Graph-RAG send my code to the cloud?",
        answer: "Indexing and graph queries run on your machine. Code can leave it if you set a remote embedding endpoint, or if a cloud-based MCP client reads the results.",
        bullets: [
          "Needs Python 3.12 or newer and ripgrep.",
          "The graph is stored in an embedded SQLite file by default.",
          "MIT licence; Memgraph and Neo4j are optional back ends."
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
        label: "What Is Code-Graph-RAG?",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Setup Steps",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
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
        label: "Data Flow and Care Points",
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
            text: "Code-Graph-RAG reads a repository, records functions, classes and their links in a graph, and answers questions about them for people and tools."
          },
          {
            type: "plain-terms",
            text: "It makes a map of your code. You or your coding assistant can then ask who calls a function or where something is defined instead of reading every file."
          }
        ],
        items: [
          "Latest release: 0.11.0 of 28 December 2026, with commits on 31 December 2026.",
          "Full language support: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia and Lean 4.",
          "Access: the `cgr` command line, a Python SDK and an MCP server."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the GitHub repository, releases and documentation, read on 1 January 2027. PromptQuorum has not installed or tested Code-Graph-RAG."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Older guides show a chat mode.** Release 0.9.1 removed `cgr optimize`, the interactive chat and `--ask-agent`. Pin `code-graph-rag==0.7.294` if you need them.",
          "**Treat call links as hints.** The graph comes mainly from static analysis, which can link a call to the wrong function.",
          "**It can change files.** Rename, delete and write tools edit your code, so work in version control and review the diff.",
          "**Be careful with `--clean`.** It deletes every project in the shared graph, not only the current one, and asks first when other projects would be lost.",
          "**Update older installs.** Since 0.10.0, a `.env` file in the analysed repository can no longer choose programs to run or send your code to another machine."
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "What Is Code-Graph-RAG?",
        content: [
          "**Code-Graph-RAG is a code indexer with query and editing tools.** It parses source files with Tree-sitter and stores functions, classes, modules and relationships as a graph in `~/.cgr/graph.sqlite`.",
          "With the graph you can look up callers and importers, find unused code and run structural searches. The `semantic` extra adds search by meaning with a local UniXcoder model."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "uv",
            "How to get it": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            Option: "pipx",
            "How to get it": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            Option: "Main branch",
            "How to get it": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            Option: "Binaries",
            "How to get it": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            Option: "Website",
            "How to get it": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            Option: "Source code",
            "How to get it": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        note: "Code-Graph-RAG is free under the MIT licence. The latest release is [0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0). Its native extension ships for Linux (x86_64, aarch64), macOS and Windows x64."
      },
      setup: {
        id: "setup",
        title: "Setup Steps",
        content: "**From install to your first MCP query takes five steps.**",
        numberedItems: [
          "Install ripgrep (macOS: `brew install ripgrep`; Ubuntu: `sudo apt-get install ripgrep`).",
          "With Python 3.12 or newer, run `uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`.",
          "Index your repository: `cgr start --repo-path /path/to/repo --update-graph`.",
          "Check a query: `cgr graph resolve main --repo-path /path/to/repo`.",
          "Connect Claude Code: `claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**No database server is needed with the default store.**",
        items: [
          "Python 3.12 or newer and ripgrep.",
          "Linux (x86_64 or aarch64), macOS or Windows x64.",
          "The graph is a SQLite file in `~/.cgr`.",
          "Docker is only needed for the optional Memgraph backend."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**Graph queries need no language model.**",
        items: [
          "Semantic search (the `semantic` extra) uses UniXcoder embeddings and stores the vectors in `~/.cgr/vectors.sqlite`.",
          "`CGR_EMBEDDING_PROVIDER=openai` switches to an OpenAI-compatible endpoint, which receives code snippets.",
          "For chat, use whatever model your MCP client runs."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        items: [
          "**Graph queries.** Callers, callees, implementations and tests that reach a symbol.",
          "**Refactoring.** Rename, change signature, move, extract and inline, with undo for edits.",
          "**MCP server.** Lets clients such as Claude Code query and edit the codebase.",
          "**Runtime tracing.** Calls seen during a test run can be merged into the graph.",
          "**Dead code and duplicates.** Both are found from the graph."
        ],
        content: "**The graph answers structural questions without a language model.**"
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical commands.**",
        items: [
          "Who calls this: `cgr graph callers User.rename --repo-path /path/to/repo`.",
          "Context for a symbol: `cgr context User.rename --repo-path /path/to/repo`.",
          "Refactor across files with `cgr rename`, `cgr move` or `cgr extract`.",
          "Add calls seen in a test run with `cgr trace`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Points from the guides and release notes.**",
        items: [
          "Running bare `cgr start`: since 0.9.1 it exits; add `--update-graph`.",
          "An older system Python (Debian Bookworm ships 3.11): add `--python 3.12` to `uv tool install`.",
          "Naming a remote server in the repository’s `.env`: export it in your shell instead.",
          "Upgrading to 0.11.0 without a check: it now reads nested `.gitignore` files, so newly ignored files leave the graph.",
          "When something fails, run `cgr doctor` first."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Care Points",
        content: [
          "**Indexing and graph queries are local.** The default store is a file on your disk. An optional OpenAI-compatible embedding endpoint would receive code snippets.",
          "An MCP client that runs a cloud model receives what the tools return.",
          "If you pin 0.7.294, its chat assistant can use Ollama (the default), OpenAI or Google; a cloud model receives your questions and code context."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers with large repositories** who want a coding assistant to look up structure instead of reading whole files.",
          "**Script and tool builders** who want a queryable code graph in Python.",
          "**Not for those** who want a built-in chat window."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Graphify](/power-local-llm/graphify-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "Codebase knowledge graph for coding assistants; documents need a model that may be in the cloud"
          },
          {
            App: "[code-review-graph](/power-local-llm/code-review-graph-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Local code graph that shows which files a change can reach"
          },
          {
            App: "[Repomix](/power-local-llm/repomix-review)",
            Platforms: "Mac, Windows, Linux, web",
            "Price / license": "Free / MIT",
            "Key difference": "Packs a repository into one AI-readable file"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Code-Graph-RAG have a chat assistant?",
            a: "Not a built-in one since release 0.9.1. You connect an MCP client such as Claude Code, or pin 0.7.294 to keep the old chat mode."
          },
          {
            q: "Do I need Docker or a database server?",
            a: "No. The graph is an embedded SQLite file by default. Memgraph and Neo4j are opt-in."
          },
          {
            q: "Which languages are fully supported?",
            a: "The README lists Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia and Lean 4."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Code-Graph-RAG suits developers who want a local, queryable map of their code for scripts or an MCP client. The project releases often, so pin a version and read the breaking changes before you upgrade."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Code-Graph-RAG repository and README](https://github.com/vitali87/code-graph-rag)",
          "[Release 0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[Release 0.9.1: built-in chat removed](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[Configuration guide at 0.11.0](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[Issue 3313: wrong call link](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Graphify Review](/power-local-llm/graphify-review): Codebase knowledge graph for coding assistants; documents need a model that may be in the cloud",
          "[code-review-graph Review](/power-local-llm/code-review-graph-review): Local code graph that shows which files a change can reach",
          "[Repomix Review](/power-local-llm/repomix-review): Packs a repository into one AI-readable file",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Code-Graph-RAG Review: Local Code Graph for MCP Clients",
      description: "Code-Graph-RAG review: turn a repository into a local SQLite code graph for scripts and MCP clients, with refactoring tools. Setup and what changed.",
      url: "https://www.promptquorum.com/power-local-llm/code-graph-rag-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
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
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Code-Graph-RAG"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/code-graph-rag-review"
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
          name: "Code-Graph-RAG Review",
          item: "https://www.promptquorum.com/power-local-llm/code-graph-rag-review"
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
    theme: "Local AI Agents & Tool Use",
    title: "Code-Graph-RAG Review: Lokaler Code-Graph für MCP",
    seoTitle: "Code-Graph-RAG Review: Lokaler Code-Graph für MCP",
    intro: "[Code-Graph-RAG](https://code-graph-rag.com) ist ein Werkzeug unter MIT-Lizenz, das eine Codebasis in einen Wissensgraphen zerlegt, den Sie über Kommandozeile, Python oder einen MCP-Client abfragen. Die neueste Version ist 0.11.0 vom 28. Dezember 2026.",
    metaDescription: "Code-Graph-RAG Review: Aus einem Repository wird ein lokaler SQLite-Code-Graph für Skripte und MCP-Clients, mit Refactoring. Einrichtung und Änderungen.",
    twitterDescription: "Code-Graph-RAG Review: Aus einem Repository wird ein lokaler SQLite-Code-Graph für Skripte und MCP-Clients, mit Refactoring. Einrichtung und Änderungen.",
    audience: "Entwickler, deren Coding-Assistent oder eigene Skripte in großen Codebasen nach Aufrufern, Importen und Definitionen fragen sollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Code-Graph-RAG-Rezension",
    targetKeywords: [
      "code-graph-rag rezension",
      "code wissensgraph",
      "mcp codesuche",
      "lokales rag für code"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Code-Graph-RAG macht aus Ihrem Repository einen Code-Graphen in einer lokalen SQLite-Datei, sodass Skripte und MCP-Clients Code nach seiner Struktur abfragen und umbauen können, ganz ohne Datenbankserver.** **Seit Release 0.9.1 gibt es keinen eingebauten Chat-Assistenten mehr: Sie verbinden Ihren eigenen MCP-Client.**",
    quickAnswerTop: {
      de: {
        question: "Sendet Code-Graph-RAG meinen Code in die Cloud?",
        answer: "Indexierung und Graph-Abfragen laufen auf Ihrem Rechner. Code kann ihn verlassen, wenn Sie einen entfernten Embedding-Endpunkt einstellen oder ein Cloud-gestützter MCP-Client die Ergebnisse liest.",
        bullets: [
          "Benötigt Python 3.12 oder neuer und ripgrep.",
          "Der Graph liegt standardmäßig in einer eingebetteten SQLite-Datei.",
          "MIT-Lizenz; Memgraph und Neo4j sind optionale Backends."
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
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Code-Graph-RAG?",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Einrichtung in Schritten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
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
        label: "Datenfluss und Vorsichtspunkte",
        anchor: "privacy"
      },
      {
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Konkurrenten und Alternativen",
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
            text: "Code-Graph-RAG liest ein Repository, hält Funktionen, Klassen und ihre Verbindungen in einem Graphen fest und beantwortet Fragen dazu für Menschen und Werkzeuge."
          },
          {
            type: "plain-terms",
            text: "Es zeichnet eine Karte Ihres Codes. Sie oder Ihr Coding-Assistent fragen dann, wer eine Funktion aufruft, statt jede Datei zu lesen."
          }
        ],
        items: [
          "Neueste Version: 0.11.0 vom 28. Dezember 2026, mit Commits am 31. Dezember 2026.",
          "Volle Sprachunterstützung: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia und Lean 4.",
          "Zugriff: Kommandozeile `cgr`, Python-SDK und MCP-Server."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind GitHub-Repository, Releases und Dokumentation, gelesen am 1. Januar 2027. PromptQuorum hat Code-Graph-RAG weder installiert noch getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Ältere Anleitungen zeigen einen Chat-Modus.** Release 0.9.1 hat `cgr optimize`, den interaktiven Chat und `--ask-agent` entfernt. Wer sie braucht, legt `code-graph-rag==0.7.294` fest.",
          "**Aufrufbeziehungen als Hinweis lesen.** Der Graph stammt vor allem aus statischer Analyse, die einen Aufruf der falschen Funktion zuordnen kann.",
          "**Es kann Dateien ändern.** Umbenennen, Löschen und Schreiben bearbeiten Ihren Code; arbeiten Sie mit Versionskontrolle und prüfen Sie das Diff.",
          "**Vorsicht mit `--clean`.** Es löscht alle Projekte im gemeinsamen Graphen, nicht nur das aktuelle, und fragt nach, wenn andere verloren gingen.",
          "**Alte Installationen aktualisieren.** Seit 0.10.0 kann eine `.env`-Datei im untersuchten Repository keine Programme mehr wählen und keinen Code an andere Rechner schicken."
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "Was ist Code-Graph-RAG?",
        content: [
          "**Code-Graph-RAG ist ein Code-Indexer mit Abfrage- und Bearbeitungswerkzeugen.** Es parst Quelldateien mit Tree-sitter und speichert Funktionen, Klassen, Module und Beziehungen als Graph in `~/.cgr/graph.sqlite`.",
          "Mit dem Graphen finden Sie Aufrufer und Importe, ungenutzten Code und suchen nach Strukturen. Das Extra `semantic` ergänzt die Suche nach Bedeutung mit einem lokalen UniXcoder-Modell."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "uv",
            "So bekommen Sie es": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            Option: "pipx",
            "So bekommen Sie es": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            Option: "Main-Zweig",
            "So bekommen Sie es": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            Option: "Binärdateien",
            "So bekommen Sie es": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        note: "Code-Graph-RAG ist unter der MIT-Lizenz kostenlos. Neueste Version ist [0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0). Die native Erweiterung gibt es für Linux (x86_64, aarch64), macOS und Windows x64."
      },
      setup: {
        id: "setup",
        title: "Einrichtung in Schritten",
        content: "**Von der Installation zur ersten MCP-Abfrage sind es fünf Schritte.**",
        numberedItems: [
          "ripgrep installieren (macOS: `brew install ripgrep`; Ubuntu: `sudo apt-get install ripgrep`).",
          "Mit Python 3.12 oder neuer `uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"` ausführen.",
          "Repository indexieren: `cgr start --repo-path /path/to/repo --update-graph`.",
          "Eine Abfrage prüfen: `cgr graph resolve main --repo-path /path/to/repo`.",
          "Claude Code verbinden: `claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        content: "**Mit dem Standardspeicher braucht es keinen Datenbankserver.**",
        items: [
          "Python 3.12 oder neuer und ripgrep.",
          "Linux (x86_64 oder aarch64), macOS oder Windows x64.",
          "Der Graph ist eine SQLite-Datei in `~/.cgr`.",
          "Docker ist nur für das optionale Memgraph-Backend nötig."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Graph-Abfragen brauchen kein Sprachmodell.**",
        items: [
          "Die semantische Suche (Extra `semantic`) nutzt UniXcoder-Embeddings und speichert die Vektoren in `~/.cgr/vectors.sqlite`.",
          "`CGR_EMBEDDING_PROVIDER=openai` wechselt zu einem OpenAI-kompatiblen Endpunkt, der Codeausschnitte erhält.",
          "Für Chat nutzen Sie das Modell Ihres MCP-Clients."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        items: [
          "**Graph-Abfragen.** Aufrufer, Aufgerufene, Implementierungen und Tests, die ein Symbol erreichen.",
          "**Refactoring.** Umbenennen, Signatur ändern, Verschieben, Extrahieren und Inlinen, mit Rückgängig.",
          "**MCP-Server.** Clients wie Claude Code können die Codebasis abfragen und bearbeiten.",
          "**Laufzeit-Tracing.** Aufrufe aus einem Testlauf lassen sich in den Graphen einfügen.",
          "**Toter Code und Duplikate.** Beides wird aus dem Graphen ermittelt."
        ],
        content: "**Der Graph beantwortet Strukturfragen ohne Sprachmodell.**"
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Befehle.**",
        items: [
          "Wer ruft das auf: `cgr graph callers User.rename --repo-path /path/to/repo`.",
          "Kontext zu einem Symbol: `cgr context User.rename --repo-path /path/to/repo`.",
          "Über Dateien hinweg umbauen mit `cgr rename`, `cgr move` oder `cgr extract`.",
          "Aufrufe aus einem Testlauf mit `cgr trace` ergänzen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Hinweise aus Anleitungen und Release Notes.**",
        items: [
          "`cgr start` ohne Zusatz ausführen: Seit 0.9.1 bricht es ab; `--update-graph` ergänzen.",
          "Älteres System-Python (Debian Bookworm liefert 3.11): bei `uv tool install` `--python 3.12` angeben.",
          "Einen entfernten Server in der `.env` des Repositorys eintragen: stattdessen in der Shell exportieren.",
          "Ungeprüft auf 0.11.0 wechseln: Verschachtelte `.gitignore`-Dateien zählen jetzt, neu ignorierte Dateien verschwinden aus dem Graphen.",
          "Wenn etwas scheitert, zuerst `cgr doctor` ausführen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Vorsichtspunkte",
        content: [
          "**Indexierung und Graph-Abfragen sind lokal.** Standardspeicher ist eine Datei auf Ihrer Festplatte. Ein optionaler OpenAI-kompatibler Embedding-Endpunkt bekäme Codeausschnitte.",
          "Ein MCP-Client mit Cloud-Modell erhält, was die Werkzeuge zurückgeben.",
          "Wenn Sie 0.7.294 festlegen, kann der Chat-Assistent Ollama (Voreinstellung), OpenAI oder Google nutzen; ein Cloud-Modell erhält Ihre Fragen und Codekontext."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Entwickler mit großen Repositorys**, deren Assistent Strukturen nachschlagen soll, statt ganze Dateien zu lesen.",
          "**Skript- und Tool-Bauer**, die einen abfragbaren Code-Graphen in Python wollen.",
          "**Nicht für alle,** die ein eingebautes Chatfenster wollen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Konkurrenten und Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Graphify](/de/power-local-llm/graphify-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            "Wichtigster Unterschied": "Wissensgraph der Codebasis für Coding-Assistenten; Dokumente brauchen ein Modell, das in der Cloud liegen kann"
          },
          {
            App: "[code-review-graph](/de/power-local-llm/code-review-graph-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Lokaler Code-Graph, der zeigt, welche Dateien eine Änderung erreicht"
          },
          {
            App: "[Repomix](/de/power-local-llm/repomix-review)",
            Plattformen: "Mac, Windows, Linux, web",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Packt ein Repository in eine KI-lesbare Datei"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Hat Code-Graph-RAG einen Chat-Assistenten?",
            a: "Seit Release 0.9.1 keinen eingebauten. Sie verbinden einen MCP-Client wie Claude Code oder legen 0.7.294 fest, um den alten Chat zu behalten."
          },
          {
            q: "Brauche ich Docker oder einen Datenbankserver?",
            a: "Nein. Der Graph ist standardmäßig eine eingebettete SQLite-Datei. Memgraph und Neo4j sind optional."
          },
          {
            q: "Welche Sprachen werden voll unterstützt?",
            a: "Die README nennt Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia und Lean 4."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Code-Graph-RAG passt zu Entwicklern, die eine lokale, abfragbare Karte ihres Codes für Skripte oder einen MCP-Client wollen. Das Projekt veröffentlicht oft: Version festlegen und vor dem Update die Breaking Changes lesen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Code-Graph-RAG-Repository mit README](https://github.com/vitali87/code-graph-rag)",
          "[Release 0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[Release 0.9.1: eingebauter Chat entfernt](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[Konfigurationsleitfaden zu 0.11.0](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[Meldung 3313: falsche Aufrufbeziehung](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Graphify-Rezension](/de/power-local-llm/graphify-review): Wissensgraph der Codebasis für Coding-Assistenten; Dokumente brauchen ein Modell, das in der Cloud liegen kann",
          "[code-review-graph-Rezension](/de/power-local-llm/code-review-graph-review): Lokaler Code-Graph, der zeigt, welche Dateien eine Änderung erreicht",
          "[Repomix-Rezension](/de/power-local-llm/repomix-review): Packt ein Repository in eine KI-lesbare Datei",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    theme: "Local AI Agents & Tool Use",
    title: "Code-Graph-RAG Reseña: grafo de código local para MCP",
    seoTitle: "Code-Graph-RAG Reseña: grafo de código local para MCP",
    intro: "[Code-Graph-RAG](https://code-graph-rag.com) es una herramienta con licencia MIT que convierte una base de código en un grafo de conocimiento que consultas por línea de comandos, Python o un cliente MCP. La versión más reciente es la 0.11.0, del 28 de diciembre de 2026.",
    metaDescription: "Reseña de Code-Graph-RAG: tu repositorio pasa a ser un grafo de código local en SQLite para scripts y clientes MCP, con refactorización. Cómo instalarlo.",
    twitterDescription: "Reseña de Code-Graph-RAG: tu repositorio pasa a ser un grafo de código local en SQLite para scripts y clientes MCP, con refactorización. Cómo instalarlo.",
    audience: "Desarrolladores que quieren que su asistente de código o sus scripts consulten llamadas, importaciones y definiciones en una base de código grande.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Análisis de Code-Graph-RAG",
    targetKeywords: [
      "análisis code-graph-rag",
      "grafo de conocimiento de código",
      "búsqueda de código mcp",
      "rag local para código"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Code-Graph-RAG convierte tu repositorio en un grafo de código en un archivo SQLite local, para que scripts y clientes MCP consulten y refactoricen el código por su estructura, sin servidor de base de datos.** **Desde la versión 0.9.1 no hay asistente de chat integrado: conectas tu propio cliente MCP.**",
    quickAnswerTop: {
      es: {
        question: "¿Code-Graph-RAG envía mi código a la nube?",
        answer: "La indexación y las consultas del grafo se ejecutan en tu equipo. El código puede salir si configuras un servicio de embeddings remoto o si un cliente MCP en la nube lee los resultados.",
        bullets: [
          "Requiere Python 3.12 o posterior y ripgrep.",
          "El grafo se guarda por defecto en un archivo SQLite incrustado.",
          "Licencia MIT; Memgraph y Neo4j son motores opcionales."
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
        label: "¿Qué es Code-Graph-RAG?",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalación paso a paso",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Modelos locales",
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
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y precauciones",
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
            text: "Code-Graph-RAG lee un repositorio, registra funciones, clases y sus vínculos en un grafo y responde preguntas de personas y herramientas."
          },
          {
            type: "plain-terms",
            text: "Dibuja un mapa de tu código. Tú o tu asistente preguntáis quién llama a una función en lugar de leer cada archivo."
          }
        ],
        items: [
          "Última versión: 0.11.0, del 28 de diciembre de 2026, con commits el 31 de diciembre de 2026.",
          "Lenguajes con soporte completo: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia y Lean 4.",
          "Acceso: el comando `cgr`, un SDK de Python y un servidor MCP."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio de GitHub, las versiones y la documentación leídos el 1 de enero de 2027. PromptQuorum no ha instalado ni probado Code-Graph-RAG."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Guías antiguas muestran un modo chat.** La 0.9.1 retiró `cgr optimize`, el chat interactivo y `--ask-agent`. Fija `code-graph-rag==0.7.294` si los necesitas.",
          "**Toma las relaciones de llamada como pistas.** El grafo sale sobre todo del análisis estático, que puede enlazar una llamada con la función equivocada.",
          "**Puede cambiar archivos.** Renombrar, borrar y escribir editan tu código: usa control de versiones y revisa el diff.",
          "**Cuidado con `--clean`.** Borra todos los proyectos del grafo compartido, no solo el actual, y pregunta antes si se perderían otros.",
          "**Actualiza instalaciones antiguas.** Desde la 0.10.0, un `.env` del repositorio analizado ya no puede elegir programas ni enviar tu código a otra máquina."
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "¿Qué es Code-Graph-RAG?",
        content: [
          "**Code-Graph-RAG es un indexador de código con herramientas de consulta y edición.** Analiza las fuentes con Tree-sitter y guarda funciones, clases, módulos y relaciones en `~/.cgr/graph.sqlite`.",
          "Con el grafo se buscan llamadas e importaciones, código sin uso y patrones estructurales. El extra `semantic` añade búsqueda por significado con un modelo UniXcoder local."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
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
        note: "Code-Graph-RAG es gratis con licencia MIT. La versión más reciente es la [0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0). La extensión nativa existe para Linux (x86_64, aarch64), macOS y Windows x64."
      },
      setup: {
        id: "setup",
        title: "Instalación paso a paso",
        content: "**De la instalación a la primera consulta MCP hay cinco pasos.**",
        numberedItems: [
          "Instala ripgrep (macOS: `brew install ripgrep`; Ubuntu: `sudo apt-get install ripgrep`).",
          "Con Python 3.12 o posterior, ejecuta `uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`.",
          "Indexa tu repositorio: `cgr start --repo-path /path/to/repo --update-graph`.",
          "Comprueba una consulta: `cgr graph resolve main --repo-path /path/to/repo`.",
          "Conecta Claude Code: `claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**Con el almacén por defecto no hace falta servidor de base de datos.**",
        items: [
          "Python 3.12 o posterior y ripgrep.",
          "Linux (x86_64 o aarch64), macOS o Windows x64.",
          "El grafo es un archivo SQLite en `~/.cgr`.",
          "Docker solo hace falta para el backend opcional Memgraph."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: "**Las consultas del grafo no necesitan modelo.**",
        items: [
          "La búsqueda semántica (extra `semantic`) usa embeddings UniXcoder y guarda los vectores en `~/.cgr/vectors.sqlite`.",
          "`CGR_EMBEDDING_PROVIDER=openai` cambia a un servicio compatible con OpenAI, que recibe fragmentos de código.",
          "Para chatear, usa el modelo de tu cliente MCP."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        items: [
          "**Consultas del grafo.** Quién llama, a quién llama, implementaciones y pruebas que alcanzan un símbolo.",
          "**Refactorización.** Renombrar, cambiar firmas, mover, extraer e integrar, con deshacer.",
          "**Servidor MCP.** Clientes como Claude Code consultan y editan el código.",
          "**Trazado en ejecución.** Las llamadas vistas en pruebas se pueden sumar al grafo.",
          "**Código muerto y duplicados.** Ambos se detectan desde el grafo."
        ],
        content: "**El grafo responde preguntas de estructura sin modelo de lenguaje.**"
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Comandos habituales.**",
        items: [
          "Quién llama a esto: `cgr graph callers User.rename --repo-path /path/to/repo`.",
          "Contexto de un símbolo: `cgr context User.rename --repo-path /path/to/repo`.",
          "Refactoriza varios archivos con `cgr rename`, `cgr move` o `cgr extract`.",
          "Añade las llamadas de una ejecución de pruebas con `cgr trace`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Avisos de las guías y las notas de versión.**",
        items: [
          "Ejecutar `cgr start` sin más: desde la 0.9.1 se detiene; añade `--update-graph`.",
          "Un Python del sistema antiguo (Debian Bookworm trae 3.11): añade `--python 3.12` a `uv tool install`.",
          "Poner un servidor remoto en el `.env` del repositorio: expórtalo en la shell.",
          "Pasar a la 0.11.0 sin revisar: ahora cuentan los `.gitignore` anidados y los archivos ignorados salen del grafo.",
          "Si algo falla, ejecuta primero `cgr doctor`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y precauciones",
        content: [
          "**La indexación y las consultas son locales.** El almacén por defecto es un archivo en tu disco. Un servicio opcional de embeddings compatible con OpenAI recibiría fragmentos de código.",
          "Un cliente MCP con un modelo en la nube recibe lo que devuelven las herramientas.",
          "Si fijas la versión 0.7.294, su asistente de chat puede usar Ollama (por defecto), OpenAI o Google; un modelo en la nube recibe tus preguntas y el contexto de código."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores con repositorios grandes** que quieren que el asistente consulte la estructura en vez de leer archivos enteros.",
          "**Creadores de scripts y herramientas** que quieren un grafo de código consultable desde Python.",
          "**No es para** quien quiere una ventana de chat integrada."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Graphify](/es/power-local-llm/graphify-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / Apache-2.0",
            "Diferencia principal": "Grafo de conocimiento del código para asistentes; los documentos necesitan un modelo que puede estar en la nube"
          },
          {
            App: "[code-review-graph](/es/power-local-llm/code-review-graph-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Grafo de código local que muestra a qué archivos afecta un cambio"
          },
          {
            App: "[Repomix](/es/power-local-llm/repomix-review)",
            Plataformas: "Mac, Windows, Linux, web",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Empaqueta un repositorio en un archivo legible por IA"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Tiene Code-Graph-RAG un asistente de chat?",
            a: "Desde la 0.9.1 no trae uno integrado. Conecta un cliente MCP como Claude Code o fija la 0.7.294 para conservar el chat antiguo."
          },
          {
            q: "¿Necesito Docker o un servidor de base de datos?",
            a: "No. El grafo es por defecto un archivo SQLite incrustado. Memgraph y Neo4j son opcionales."
          },
          {
            q: "¿Qué lenguajes tienen soporte completo?",
            a: "El README cita Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia y Lean 4."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Code-Graph-RAG encaja con quien quiere un mapa local y consultable de su código para scripts o un cliente MCP. El proyecto publica a menudo: fija una versión y lee los cambios incompatibles antes de actualizar."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README de Code-Graph-RAG](https://github.com/vitali87/code-graph-rag)",
          "[Versión 0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[Versión 0.9.1: chat integrado retirado](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[Guía de configuración 0.11.0](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[Informe 3313: relación de llamada errónea](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Graphify](/es/power-local-llm/graphify-review): Grafo de conocimiento del código para asistentes; los documentos necesitan un modelo que puede estar en la nube",
          "[Análisis de code-review-graph](/es/power-local-llm/code-review-graph-review): Grafo de código local que muestra a qué archivos afecta un cambio",
          "[Análisis de Repomix](/es/power-local-llm/repomix-review): Empaqueta un repositorio en un archivo legible por IA",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "Code-Graph-RAG Avis : un graphe de code local pour MCP",
    seoTitle: "Code-Graph-RAG Avis : un graphe de code local pour MCP",
    intro: "[Code-Graph-RAG](https://code-graph-rag.com) est un outil sous licence MIT qui analyse une base de code en graphe de connaissances, interrogeable en ligne de commande, en Python ou via un client MCP. La dernière version est la 0.11.0 du 28 décembre 2026.",
    metaDescription: "Avis Code-Graph-RAG : votre dépôt devient un graphe de code local en SQLite pour scripts et clients MCP, avec refactorisation. Installation et nouveautés.",
    twitterDescription: "Avis Code-Graph-RAG : votre dépôt devient un graphe de code local en SQLite pour scripts et clients MCP, avec refactorisation. Installation et nouveautés.",
    audience: "Développeurs qui veulent que leur assistant de code ou leurs scripts interrogent appelants, imports et définitions d’une grande base de code.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Test de Code-Graph-RAG",
    targetKeywords: [
      "test code-graph-rag",
      "graphe de connaissances du code",
      "recherche de code mcp",
      "rag local pour le code"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Code-Graph-RAG transforme votre dépôt en graphe de code dans un fichier SQLite local : scripts et clients MCP interrogent et remanient le code selon sa structure, sans serveur de base de données.** **Depuis la version 0.9.1, plus d’assistant de discussion intégré : vous branchez votre propre client MCP.**",
    quickAnswerTop: {
      fr: {
        question: "Code-Graph-RAG envoie-t-il mon code dans le cloud ?",
        answer: "L’indexation et les requêtes sur le graphe tournent sur votre machine. Du code peut en sortir si vous réglez un service d’embeddings distant ou si un client MCP dans le cloud lit les résultats.",
        bullets: [
          "Nécessite Python 3.12 ou plus récent et ripgrep.",
          "Le graphe est stocké par défaut dans un fichier SQLite embarqué.",
          "Licence MIT ; Memgraph et Neo4j sont des moteurs facultatifs."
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
        label: "Qu’est-ce que Code-Graph-RAG ?",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "Où le trouver",
        anchor: "get-it"
      },
      {
        label: "Installation pas à pas",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux",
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
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et points de vigilance",
        anchor: "privacy"
      },
      {
        label: "Pour qui",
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
            text: "Code-Graph-RAG lit un dépôt, note fonctions, classes et leurs liens dans un graphe, et répond aux questions des personnes et des outils."
          },
          {
            type: "plain-terms",
            text: "Il dresse une carte de votre code. Vous ou votre assistant demandez alors qui appelle une fonction au lieu de lire chaque fichier."
          }
        ],
        items: [
          "Dernière version : 0.11.0, du 28 décembre 2026, avec des commits le 31 décembre 2026.",
          "Langages pleinement pris en charge : Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia et Lean 4.",
          "Accès : la commande `cgr`, un SDK Python et un serveur MCP."
        ],
        callouts: [
          {
            type: "note",
            text: "D’après le dépôt GitHub, les versions et la documentation lus le 1 janvier 2027. PromptQuorum n’a ni installé ni testé Code-Graph-RAG."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        items: [
          "**D’anciens guides montrent un mode discussion.** La 0.9.1 a retiré `cgr optimize`, le chat interactif et `--ask-agent`. Épinglez `code-graph-rag==0.7.294` si vous en avez besoin.",
          "**Traitez les liens d’appel comme des indices.** Le graphe vient surtout de l’analyse statique, qui peut relier un appel à la mauvaise fonction.",
          "**Il peut modifier des fichiers.** Renommage, suppression et écriture touchent votre code : utilisez un gestionnaire de versions et relisez le diff.",
          "**Prudence avec `--clean`.** Il efface tous les projets du graphe partagé, pas seulement le courant, et demande confirmation si d’autres seraient perdus.",
          "**Mettez à jour les anciennes installations.** Depuis la 0.10.0, un `.env` du dépôt analysé ne peut plus choisir des programmes ni envoyer votre code ailleurs."
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "Qu’est-ce que Code-Graph-RAG ?",
        content: [
          "**Code-Graph-RAG est un indexeur de code avec des outils de requête et d’édition.** Il analyse les sources avec Tree-sitter et enregistre fonctions, classes, modules et relations dans `~/.cgr/graph.sqlite`.",
          "Le graphe permet de trouver appelants et importateurs, de repérer le code inutilisé et de chercher des structures. L’extra `semantic` ajoute une recherche par le sens avec un modèle UniXcoder local."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où le trouver",
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "uv",
            "Comment l’obtenir": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            Option: "pipx",
            "Comment l’obtenir": "`pipx install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`"
          },
          {
            Option: "Branche main",
            "Comment l’obtenir": "`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic] @ git+https://github.com/vitali87/code-graph-rag@main\"`"
          },
          {
            Option: "Binaires",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/vitali87/code-graph-rag/releases)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[code-graph-rag.com](https://code-graph-rag.com)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[vitali87/code-graph-rag](https://github.com/vitali87/code-graph-rag), MIT"
          }
        ],
        note: "Code-Graph-RAG est gratuit sous licence MIT. La dernière version est la [0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0). L’extension native existe pour Linux (x86_64, aarch64), macOS et Windows x64."
      },
      setup: {
        id: "setup",
        title: "Installation pas à pas",
        content: "**De l’installation à la première requête MCP, cinq étapes.**",
        numberedItems: [
          "Installez ripgrep (macOS : `brew install ripgrep` ; Ubuntu : `sudo apt-get install ripgrep`).",
          "Avec Python 3.12 ou plus, lancez `uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`.",
          "Indexez votre dépôt : `cgr start --repo-path /path/to/repo --update-graph`.",
          "Vérifiez une requête : `cgr graph resolve main --repo-path /path/to/repo`.",
          "Reliez Claude Code : `claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        content: "**Aucun serveur de base de données avec le stockage par défaut.**",
        items: [
          "Python 3.12 ou plus et ripgrep.",
          "Linux (x86_64 ou aarch64), macOS ou Windows x64.",
          "Le graphe est un fichier SQLite dans `~/.cgr`.",
          "Docker n’est utile que pour le backend facultatif Memgraph."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: "**Les requêtes sur le graphe ne demandent aucun modèle.**",
        items: [
          "La recherche sémantique (extra `semantic`) utilise les embeddings UniXcoder et range les vecteurs dans `~/.cgr/vectors.sqlite`.",
          "`CGR_EMBEDDING_PROVIDER=openai` bascule vers un service compatible OpenAI, qui reçoit des extraits de code.",
          "Pour discuter, utilisez le modèle de votre client MCP."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        items: [
          "**Requêtes sur le graphe.** Appelants, appelés, implémentations et tests qui atteignent un symbole.",
          "**Refactorisation.** Renommer, changer une signature, déplacer, extraire et intégrer, avec annulation.",
          "**Serveur MCP.** Des clients comme Claude Code interrogent et modifient la base de code.",
          "**Traçage à l’exécution.** Les appels vus pendant des tests peuvent rejoindre le graphe.",
          "**Code mort et doublons.** Les deux sont repérés à partir du graphe."
        ],
        content: "**Le graphe répond aux questions de structure sans modèle de langage.**"
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: "**Commandes courantes.**",
        items: [
          "Qui appelle ceci : `cgr graph callers User.rename --repo-path /path/to/repo`.",
          "Contexte d’un symbole : `cgr context User.rename --repo-path /path/to/repo`.",
          "Remaniez plusieurs fichiers avec `cgr rename`, `cgr move` ou `cgr extract`.",
          "Ajoutez les appels d’une exécution de tests avec `cgr trace`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Points tirés des guides et des notes de version.**",
        items: [
          "Lancer `cgr start` seul : depuis la 0.9.1 il s’arrête ; ajoutez `--update-graph`.",
          "Un Python système ancien (Debian Bookworm livre 3.11) : ajoutez `--python 3.12` à `uv tool install`.",
          "Nommer un serveur distant dans le `.env` du dépôt : exportez-le plutôt dans le shell.",
          "Passer à la 0.11.0 sans vérifier : les `.gitignore` imbriqués comptent désormais et les fichiers ignorés quittent le graphe.",
          "En cas d’échec, lancez d’abord `cgr doctor`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et points de vigilance",
        content: [
          "**L’indexation et les requêtes sont locales.** Le stockage par défaut est un fichier sur votre disque. Un service d’embeddings compatible OpenAI, facultatif, recevrait des extraits de code.",
          "Un client MCP utilisant un modèle cloud reçoit ce que renvoient les outils.",
          "Si vous figez la version 0.7.294, son assistant de discussion peut utiliser Ollama (par défaut), OpenAI ou Google ; un modèle cloud reçoit vos questions et le contexte de code."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les développeurs avec de grands dépôts** qui veulent que l’assistant consulte la structure plutôt que des fichiers entiers.",
          "**Les auteurs de scripts et d’outils** qui veulent un graphe de code interrogeable en Python.",
          "**Pas pour** ceux qui veulent une fenêtre de discussion intégrée."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Principale différence"
        ],
        rows: [
          {
            Application: "[Graphify](/fr/power-local-llm/graphify-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / Apache-2.0",
            "Principale différence": "Graphe de connaissances pour assistants de code ; les documents demandent un modèle parfois en ligne"
          },
          {
            Application: "[code-review-graph](/fr/power-local-llm/code-review-graph-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Principale différence": "Graphe de code local indiquant les fichiers touchés par un changement"
          },
          {
            Application: "[Repomix](/fr/power-local-llm/repomix-review)",
            Plateformes: "Mac, Windows, Linux, web",
            "Prix / licence": "Gratuit / MIT",
            "Principale différence": "Regroupe un dépôt en un fichier lisible par une IA"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Code-Graph-RAG a-t-il un assistant de discussion ?",
            a: "Plus d’assistant intégré depuis la 0.9.1. Branchez un client MCP comme Claude Code, ou épinglez la 0.7.294 pour garder l’ancien chat."
          },
          {
            q: "Faut-il Docker ou un serveur de base de données ?",
            a: "Non. Le graphe est par défaut un fichier SQLite embarqué. Memgraph et Neo4j sont facultatifs."
          },
          {
            q: "Quels langages sont pleinement pris en charge ?",
            a: "Le README cite Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia et Lean 4."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Code-Graph-RAG convient aux développeurs qui veulent une carte locale et interrogeable de leur code pour des scripts ou un client MCP. Le projet publie souvent : épinglez une version et lisez les ruptures avant de mettre à jour."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README de Code-Graph-RAG](https://github.com/vitali87/code-graph-rag)",
          "[Version 0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[Version 0.9.1 : chat intégré retiré](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[Guide de configuration 0.11.0](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[Signalement 3313 : lien d’appel erroné](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Pour aller plus loin",
        items: [
          "[Avis Graphify](/fr/power-local-llm/graphify-review): Graphe de connaissances pour assistants de code ; les documents demandent un modèle parfois en ligne",
          "[Avis code-review-graph](/fr/power-local-llm/code-review-graph-review): Graphe de code local indiquant les fichiers touchés par un changement",
          "[Avis Repomix](/fr/power-local-llm/repomix-review): Regroupe un dépôt en un fichier lisible par une IA",
          "[Annuaire des applications d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    theme: "Local AI Agents & Tool Use",
    title: "Code-Graph-RAGレビュー：ローカルのコード地図",
    seoTitle: "Code-Graph-RAGレビュー：ローカルのコード地図",
    intro: "[Code-Graph-RAG](https://code-graph-rag.com)は、コードベースを知識グラフに解析し、コマンドライン、Python、MCPクライアントから検索できるMITライセンスのツールです。最新版は2026年12月28日の0.11.0です。",
    metaDescription: "Code-Graph-RAGレビュー。リポジトリをローカルのSQLiteコードグラフに変換し、スクリプトやMCPクライアントから検索とリファクタリングができます。導入手順と変更点を解説。",
    twitterDescription: "Code-Graph-RAGレビュー。リポジトリをローカルのSQLiteコードグラフに変換し、スクリプトやMCPクライアントから検索とリファクタリングができます。導入手順と変更点を解説。",
    audience: "大きなコードベースで、呼び出し元、インポート、定義をコーディングアシスタントや自作スクリプトから調べたい開発者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Code-Graph-RAGレビュー",
    targetKeywords: [
      "Code-Graph-RAG レビュー",
      "コード 知識グラフ",
      "MCP コード検索",
      "ローカル コードRAG"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Code-Graph-RAGはリポジトリをローカルのSQLiteファイル上のコードグラフに変え、データベースサーバーなしで、スクリプトやMCPクライアントが構造に沿って検索・改修できます。** **リリース0.9.1以降、内蔵のチャット機能はなく、自分のMCPクライアントを接続します。**",
    quickAnswerTop: {
      ja: {
        question: "Code-Graph-RAGはコードをクラウドに送りますか。",
        answer: "索引作成とグラフ検索は手元のマシンで実行されます。リモートの埋め込みエンドポイントを設定した場合や、クラウド型のMCPクライアントが結果を読む場合は、コードが外に出ます。",
        bullets: [
          "Python 3.12以降とripgrepが必要です。",
          "グラフは既定で組み込みのSQLiteファイルに保存されます。",
          "MITライセンス。MemgraphとNeo4jは任意の選択肢です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "Code-Graph-RAGとは",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ手順",
        anchor: "setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware"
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
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れと注意点",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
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
            text: "Code-Graph-RAGはリポジトリを読み、関数、クラス、その関係をグラフに記録して、人やツールの質問に答えます。"
          },
          {
            type: "plain-terms",
            text: "コードの地図を作るツールです。ファイルを一つずつ読まずに、ある関数を誰が呼ぶかを自分やアシスタントが調べられます。"
          }
        ],
        items: [
          "最新版は0.11.0（2026年12月28日）で、2026年12月31日にもコミットがあります。",
          "完全対応の言語：Python、TypeScript、JavaScript、Rust、Go、Java、C、C++、C#、PHP、Lua、Dart、Julia、Lean 4。",
          "利用方法：`cgr`コマンド、Python SDK、MCPサーバー。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に確認したGitHubリポジトリ、リリース、ドキュメントに基づきます。PromptQuorumはCode-Graph-RAGをインストールもテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        items: [
          "**古い解説にはチャット機能が載っています。** 0.9.1で`cgr optimize`、対話チャット、`--ask-agent`が削除されました。必要なら`code-graph-rag==0.7.294`に固定してください。",
          "**呼び出し関係は手がかりとして扱ってください。** グラフは主に静的解析で作られ、呼び出しが別の関数に結びつくことがあります。",
          "**ファイルを変更できます。** 名前変更、削除、書き込みはコードを編集します。バージョン管理を使い差分を確認してください。",
          "**`--clean`に注意。** 現在のプロジェクトだけでなく共有グラフの全プロジェクトを削除します。他が失われる場合は確認が出ます。",
          "**古い環境は更新してください。** 0.10.0以降、解析対象の`.env`が実行プログラムを選んだり、コードを別のマシンへ送らせたりできなくなりました。"
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "Code-Graph-RAGとは",
        content: [
          "**Code-Graph-RAGは検索と編集の道具を備えたコード索引ツールです。** Tree-sitterでソースを解析し、関数、クラス、モジュールと関係を`~/.cgr/graph.sqlite`にグラフとして保存します。",
          "グラフを使って呼び出し元やインポート元の確認、未使用コードの発見、構造検索ができます。`semantic`追加機能を入れると、ローカルのUniXcoderモデルで意味による検索ができます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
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
        note: "Code-Graph-RAGはMITライセンスで無料です。最新版は[0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)です。ネイティブ拡張はLinux（x86_64、aarch64）、macOS、Windows x64向けです。"
      },
      setup: {
        id: "setup",
        title: "セットアップ手順",
        content: "**導入から最初のMCP検索まで5手順です。**",
        numberedItems: [
          "ripgrepを入れます（macOS：`brew install ripgrep`、Ubuntu：`sudo apt-get install ripgrep`）。",
          "Python 3.12以降で`uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`を実行します。",
          "リポジトリを索引化します：`cgr start --repo-path /path/to/repo --update-graph`。",
          "検索を確認します：`cgr graph resolve main --repo-path /path/to/repo`。",
          "Claude Codeを接続します：`claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ハードウェア要件",
        content: "**既定の保存方式ではデータベースサーバーは不要です。**",
        items: [
          "Python 3.12以降とripgrep。",
          "Linux（x86_64かaarch64）、macOS、Windows x64。",
          "グラフは`~/.cgr`内のSQLiteファイルです。",
          "Dockerが必要なのは任意のMemgraphバックエンドだけです。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**グラフ検索に言語モデルは要りません。**",
        items: [
          "意味検索（`semantic`エクストラ）はUniXcoderの埋め込みを使い、ベクトルを`~/.cgr/vectors.sqlite`に保存します。",
          "`CGR_EMBEDDING_PROVIDER=openai`でOpenAI互換エンドポイントに切り替わり、コード断片が送られます。",
          "チャットにはMCPクライアントのモデルを使います。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**グラフ検索。** 呼び出し元と呼び出し先、実装、シンボルに届くテストを調べます。",
          "**リファクタリング。** 名前変更、シグネチャ変更、移動、抽出、インライン化ができ、元に戻せます。",
          "**MCPサーバー。** Claude Codeなどがコードベースを検索・編集できます。",
          "**実行時トレース。** テスト実行で観測した呼び出しをグラフに追加できます。",
          "**未使用コードと重複。** どちらもグラフから見つけます。"
        ],
        content: "**構造に関する質問は言語モデルなしで答えます。**"
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**よく使うコマンドです。**",
        items: [
          "呼び出し元を調べる：`cgr graph callers User.rename --repo-path /path/to/repo`。",
          "シンボルの文脈を得る：`cgr context User.rename --repo-path /path/to/repo`。",
          "`cgr rename`、`cgr move`、`cgr extract`で複数ファイルを改修します。",
          "`cgr trace`でテスト実行の呼び出しを追加します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**ガイドとリリースノートが示す注意点です。**",
        items: [
          "引数なしの`cgr start`：0.9.1以降は終了します。`--update-graph`を付けます。",
          "古いシステムPython（Debian Bookwormは3.11）：`uv tool install`に`--python 3.12`を付けます。",
          "リポジトリの`.env`にリモートサーバーを書く：シェルでexportします。",
          "確認せず0.11.0へ更新する：入れ子の`.gitignore`が反映され、除外ファイルはグラフから消えます。",
          "うまくいかない時はまず`cgr doctor`を実行します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れと注意点",
        content: [
          "**索引作成とグラフ検索はローカルです。** 既定の保存先はディスク上のファイルです。任意のOpenAI互換埋め込みエンドポイントを使うと、コード断片が送られます。",
          "クラウドモデルを使うMCPクライアントには、ツールの結果が渡ります。",
          "0.7.294に固定する場合、そのチャットアシスタントはOllama（既定）、OpenAI、Googleを利用できます。クラウドモデルには質問とコードの文脈が送られます。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**大きなリポジトリを持つ開発者**で、アシスタントにファイル全体ではなく構造を参照させたい人。",
          "**スクリプトやツールの作者**で、Pythonから検索できるコードグラフが欲しい人。",
          "**向かない人：** 内蔵のチャット画面が欲しい人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替ツール",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Code-Graph-RAGにチャット機能はありますか？",
            a: "0.9.1以降、内蔵機能はありません。Claude CodeなどのMCPクライアントを接続するか、旧チャットが必要なら0.7.294に固定します。"
          },
          {
            q: "Dockerやデータベースサーバーは必要ですか。",
            a: "不要です。グラフは既定で組み込みのSQLiteファイルです。MemgraphとNeo4jは任意です。"
          },
          {
            q: "完全対応の言語はどれですか。",
            a: "READMEはPython、TypeScript、TSX、JavaScript、Rust、Go、Java、C、C++、C#、PHP、Lua、Dart、Julia、Lean 4を挙げています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Code-Graph-RAGは、スクリプトやMCPクライアント向けに、手元で検索できるコードの地図が欲しい開発者に向きます。リリースが頻繁なため、版を固定し、更新前に互換性のない変更を読んでください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Code-Graph-RAGのリポジトリとREADME](https://github.com/vitali87/code-graph-rag)",
          "[リリース0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[リリース0.9.1：内蔵チャットを削除](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[0.11.0の設定ガイド](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[報告3313：誤った呼び出し関係](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Graphifyレビュー](/ja/power-local-llm/graphify-review): コーディングアシスタント向けのコード知識グラフ。文書の処理にはクラウドのモデルが必要な場合があります",
          "[code-review-graphレビュー](/ja/power-local-llm/code-review-graph-review): 変更がどのファイルに及ぶかを示すローカルのコードグラフ",
          "[Repomixレビュー](/ja/power-local-llm/repomix-review): リポジトリをAIが読める1ファイルにまとめます",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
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
    theme: "Local AI Agents & Tool Use",
    title: "Code-Graph-RAG Análise: grafo de código local para MCP",
    seoTitle: "Code-Graph-RAG Análise: grafo de código local para MCP",
    intro: "O [Code-Graph-RAG](https://code-graph-rag.com) é uma ferramenta sob licença MIT que converte uma base de código em um grafo de conhecimento consultável por linha de comando, Python ou cliente MCP. A versão mais recente é a 0.11.0, de 28 de dezembro de 2026.",
    metaDescription: "Análise do Code-Graph-RAG: seu repositório vira um grafo de código local em SQLite para scripts e clientes MCP, com refatoração. Instalação e mudanças.",
    twitterDescription: "Análise do Code-Graph-RAG: seu repositório vira um grafo de código local em SQLite para scripts e clientes MCP, com refatoração. Instalação e mudanças.",
    audience: "Desenvolvedores que querem que o assistente de código ou seus scripts consultem chamadas, importações e definições em uma base de código grande.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Análise do Code-Graph-RAG",
    targetKeywords: [
      "análise code-graph-rag",
      "grafo de conhecimento de código",
      "busca de código mcp",
      "rag local para código"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Code-Graph-RAG transforma seu repositório em um grafo de código num arquivo SQLite local, para que scripts e clientes MCP consultem e refatorem o código pela estrutura, sem servidor de banco de dados.** **Desde a versão 0.9.1 não há assistente de chat embutido: você conecta seu próprio cliente MCP.**",
    quickAnswerTop: {
      pt: {
        question: "O Code-Graph-RAG envia meu código para a nuvem?",
        answer: "A indexação e as consultas no grafo rodam na sua máquina. O código pode sair se você configurar um serviço de embeddings remoto ou se um cliente MCP na nuvem ler os resultados.",
        bullets: [
          "Requer Python 3.12 ou mais recente e ripgrep.",
          "O grafo fica por padrão em um arquivo SQLite embutido.",
          "Licença MIT; Memgraph e Neo4j são opções de armazenamento."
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
        label: "O que é Code-Graph-RAG?",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Configuração passo a passo",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Modelos locais",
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
        label: "Fluxo de dados e cuidados",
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
            text: "O Code-Graph-RAG lê um repositório, registra funções, classes e suas ligações em um grafo e responde perguntas de pessoas e ferramentas."
          },
          {
            type: "plain-terms",
            text: "Ele desenha um mapa do seu código. Você ou seu assistente perguntam quem chama uma função em vez de ler cada arquivo."
          }
        ],
        items: [
          "Versão mais recente: 0.11.0, de 28 de dezembro de 2026, com commits em 31 de dezembro de 2026.",
          "Linguagens com suporte completo: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia e Lean 4.",
          "Acesso: o comando `cgr`, um SDK Python e um servidor MCP."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no repositório do GitHub, nas versões e na documentação lidos em 1 de janeiro de 2027. A PromptQuorum não instalou nem testou o Code-Graph-RAG."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Guias antigos mostram um modo chat.** A 0.9.1 removeu `cgr optimize`, o chat interativo e `--ask-agent`. Fixe `code-graph-rag==0.7.294` se precisar deles.",
          "**Trate os vínculos de chamada como pistas.** O grafo vem sobretudo de análise estática, que pode ligar uma chamada à função errada.",
          "**Ele pode alterar arquivos.** Renomear, excluir e gravar editam seu código: use controle de versão e revise o diff.",
          "**Cuidado com `--clean`.** Apaga todos os projetos do grafo compartilhado, não só o atual, e pergunta antes se outros seriam perdidos.",
          "**Atualize instalações antigas.** Desde a 0.10.0, um `.env` do repositório analisado não pode mais escolher programas nem enviar seu código a outra máquina."
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "O que é Code-Graph-RAG?",
        content: [
          "**O Code-Graph-RAG é um indexador de código com ferramentas de consulta e edição.** Ele analisa os fontes com Tree-sitter e grava funções, classes, módulos e relações em `~/.cgr/graph.sqlite`.",
          "Com o grafo dá para achar chamadas e importações, código sem uso e padrões estruturais. O extra `semantic` acrescenta busca por significado com um modelo UniXcoder local."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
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
        note: "O Code-Graph-RAG é gratuito sob a licença MIT. A versão mais recente é a [0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0). A extensão nativa existe para Linux (x86_64, aarch64), macOS e Windows x64."
      },
      setup: {
        id: "setup",
        title: "Configuração passo a passo",
        content: "**Da instalação à primeira consulta MCP são cinco passos.**",
        numberedItems: [
          "Instale o ripgrep (macOS: `brew install ripgrep`; Ubuntu: `sudo apt-get install ripgrep`).",
          "Com Python 3.12 ou mais recente, rode `uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`.",
          "Indexe seu repositório: `cgr start --repo-path /path/to/repo --update-graph`.",
          "Confira uma consulta: `cgr graph resolve main --repo-path /path/to/repo`.",
          "Conecte o Claude Code: `claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**Com o armazenamento padrão não é preciso servidor de banco de dados.**",
        items: [
          "Python 3.12 ou mais recente e ripgrep.",
          "Linux (x86_64 ou aarch64), macOS ou Windows x64.",
          "O grafo é um arquivo SQLite em `~/.cgr`.",
          "Docker só é necessário para o backend opcional Memgraph."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: "**Consultas no grafo não exigem modelo.**",
        items: [
          "A busca semântica (extra `semantic`) usa embeddings UniXcoder e guarda os vetores em `~/.cgr/vectors.sqlite`.",
          "`CGR_EMBEDDING_PROVIDER=openai` muda para um serviço compatível com OpenAI, que recebe trechos de código.",
          "Para conversar, use o modelo do seu cliente MCP."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        items: [
          "**Consultas no grafo.** Quem chama, quem é chamado, implementações e testes que alcançam um símbolo.",
          "**Refatoração.** Renomear, mudar assinatura, mover, extrair e incorporar, com desfazer.",
          "**Servidor MCP.** Clientes como o Claude Code consultam e editam o código.",
          "**Rastreio em execução.** Chamadas vistas em testes podem entrar no grafo.",
          "**Código morto e duplicatas.** Ambos são achados pelo grafo."
        ],
        content: "**O grafo responde perguntas de estrutura sem modelo de linguagem.**"
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Comandos comuns.**",
        items: [
          "Quem chama isto: `cgr graph callers User.rename --repo-path /path/to/repo`.",
          "Contexto de um símbolo: `cgr context User.rename --repo-path /path/to/repo`.",
          "Refatore vários arquivos com `cgr rename`, `cgr move` ou `cgr extract`.",
          "Some as chamadas de uma execução de testes com `cgr trace`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Alertas dos guias e das notas de versão.**",
        items: [
          "Rodar `cgr start` sozinho: desde a 0.9.1 ele encerra; acrescente `--update-graph`.",
          "Python de sistema antigo (o Debian Bookworm traz 3.11): acrescente `--python 3.12` ao `uv tool install`.",
          "Colocar um servidor remoto no `.env` do repositório: exporte no shell.",
          "Ir para a 0.11.0 sem conferir: agora valem os `.gitignore` aninhados e arquivos ignorados saem do grafo.",
          "Se algo falhar, rode primeiro `cgr doctor`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e cuidados",
        content: [
          "**A indexação e as consultas são locais.** O armazenamento padrão é um arquivo no seu disco. Um serviço opcional de embeddings compatível com OpenAI receberia trechos de código.",
          "Um cliente MCP com modelo na nuvem recebe o que as ferramentas retornam.",
          "Se você fixar a versão 0.7.294, o assistente de chat pode usar Ollama (padrão), OpenAI ou Google; um modelo na nuvem recebe suas perguntas e o contexto de código."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Desenvolvedores com repositórios grandes** que querem o assistente consultando a estrutura em vez de ler arquivos inteiros.",
          "**Quem cria scripts e ferramentas** e quer um grafo de código consultável em Python.",
          "**Não é para** quem quer uma janela de chat embutida."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Graphify](/pt/power-local-llm/graphify-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / Apache-2.0",
            "Principal diferença": "Grafo de conhecimento do código para assistentes; documentos exigem um modelo que pode estar na nuvem"
          },
          {
            App: "[code-review-graph](/pt/power-local-llm/code-review-graph-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Grafo de código local que mostra quais arquivos uma mudança alcança"
          },
          {
            App: "[Repomix](/pt/power-local-llm/repomix-review)",
            Plataformas: "Mac, Windows, Linux, web",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Empacota um repositório em um arquivo legível por IA"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Code-Graph-RAG tem assistente de chat?",
            a: "Desde a 0.9.1 não há um embutido. Conecte um cliente MCP como o Claude Code ou fixe a 0.7.294 para manter o chat antigo."
          },
          {
            q: "Preciso de Docker ou de um servidor de banco de dados?",
            a: "Não. O grafo é por padrão um arquivo SQLite embutido. Memgraph e Neo4j são opcionais."
          },
          {
            q: "Quais linguagens têm suporte completo?",
            a: "O README cita Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia e Lean 4."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Code-Graph-RAG serve a quem quer um mapa local e consultável do código para scripts ou um cliente MCP. O projeto publica com frequência: fixe uma versão e leia as mudanças incompatíveis antes de atualizar."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README do Code-Graph-RAG](https://github.com/vitali87/code-graph-rag)",
          "[Versão 0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[Versão 0.9.1: chat embutido removido](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[Guia de configuração 0.11.0](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[Relato 3313: ligação de chamada errada](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Graphify](/pt/power-local-llm/graphify-review): Grafo de conhecimento do código para assistentes; documentos exigem um modelo que pode estar na nuvem",
          "[Análise do code-review-graph](/pt/power-local-llm/code-review-graph-review): Grafo de código local que mostra quais arquivos uma mudança alcança",
          "[Análise do Repomix](/pt/power-local-llm/repomix-review): Empacota um repositório em um arquivo legível por IA",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة Code-Graph-RAG: خريطة محلية لشيفرتك",
    seoTitle: "مراجعة Code-Graph-RAG: خريطة محلية لشيفرتك",
    intro: "[Code-Graph-RAG](https://code-graph-rag.com) أداة برخصة MIT تحلل قاعدة الشيفرة إلى رسم معرفي تستعلم عنه من سطر الأوامر أو Python أو عميل MCP. أحدث إصدار هو 0.11.0 بتاريخ 28 ديسمبر 2026.",
    metaDescription: "مراجعة Code-Graph-RAG: يتحول مستودعك إلى رسم شيفرة محلي في SQLite تستعلم عنه السكربتات وعملاء MCP مع أدوات إعادة الهيكلة. خطوات الإعداد والتغييرات.",
    twitterDescription: "مراجعة Code-Graph-RAG: يتحول مستودعك إلى رسم شيفرة محلي في SQLite تستعلم عنه السكربتات وعملاء MCP مع أدوات إعادة الهيكلة. خطوات الإعداد والتغييرات.",
    audience: "المطورون الذين يريدون أن يستعلم مساعد البرمجة أو سكربتاتهم عن المستدعين والاستيرادات والتعريفات في قاعدة شيفرة كبيرة.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Code-Graph-RAG",
    targetKeywords: [
      "مراجعة code-graph-rag",
      "رسم معرفي للشيفرة",
      "البحث في الشيفرة mcp",
      "rag محلي للشيفرة"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يحوّل Code-Graph-RAG مستودعك إلى رسم معرفي للشيفرة في ملف SQLite محلي، فتستعلم السكربتات وعملاء MCP عن الشيفرة وتعيد هيكلتها بحسب بنيتها دون خادم قاعدة بيانات.** **منذ الإصدار 0.9.1 لا يوجد مساعد محادثة مدمج، بل تربط عميل MCP الخاص بك.**",
    quickAnswerTop: {
      ar: {
        question: "هل يرسل Code-Graph-RAG شيفرتي إلى السحابة؟",
        answer: "تجري الفهرسة واستعلامات الرسم على جهازك. وقد تغادره الشيفرة إذا ضبطت خدمة تضمين بعيدة أو قرأ النتائج عميل MCP سحابي.",
        bullets: [
          "يتطلب Python 3.12 أو أحدث وأداة ripgrep.",
          "يُحفظ الرسم افتراضياً في ملف SQLite مدمج.",
          "رخصة MIT؛ وMemgraph وNeo4j خياران إضافيان."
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
        label: "ما هو Code-Graph-RAG؟",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "خطوات الإعداد",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "الميزات الرئيسية",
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
        label: "تدفق البيانات ونقاط الحذر",
        anchor: "privacy"
      },
      {
        label: "لمن يصلح",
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
            text: "يقرأ Code-Graph-RAG المستودع ويسجل الدوال والأصناف وروابطها في رسم بياني ويجيب عن أسئلة الأشخاص والأدوات."
          },
          {
            type: "plain-terms",
            text: "يرسم خريطة لشيفرتك، فتسأل أنت أو مساعدك عمّن يستدعي دالة دون قراءة كل ملف."
          }
        ],
        items: [
          "أحدث إصدار 0.11.0 بتاريخ 28 ديسمبر 2026، مع تعديلات في 31 ديسمبر 2026.",
          "اللغات المدعومة بالكامل: Python وTypeScript وJavaScript وRust وGo وJava وC وC++ وC# وPHP وLua وDart وJulia وLean 4.",
          "طرق الوصول: الأمر `cgr` وحزمة Python وخادم MCP."
        ],
        callouts: [
          {
            type: "note",
            text: "استنادًا إلى مستودع GitHub والإصدارات والتوثيق المقروءة في 1 يناير 2027. لم تثبّت PromptQuorum أداة Code-Graph-RAG ولم تختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**الأدلة القديمة تعرض وضع محادثة.** حذف الإصدار 0.9.1 الأمر `cgr optimize` والمحادثة التفاعلية و`--ask-agent`. ثبّت `code-graph-rag==0.7.294` إن احتجت إليها.",
          "**تعامل مع روابط الاستدعاء كقرائن.** يأتي الرسم أساسًا من تحليل ساكن قد يربط استدعاءً بالدالة الخطأ.",
          "**يمكنه تغيير الملفات.** أدوات إعادة التسمية والحذف والكتابة تعدّل شيفرتك، فاستخدم نظام إصدارات وراجع الفروق.",
          "**احذر من `--clean`.** يحذف كل المشاريع في الرسم المشترك لا الحالي فقط، ويسأل أولًا إن كانت مشاريع أخرى ستضيع.",
          "**حدّث النسخ القديمة.** منذ 0.10.0 لم يعد ملف `.env` في المستودع المحلَّل يستطيع اختيار برامج للتشغيل أو إرسال شيفرتك إلى جهاز آخر."
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "ما هو Code-Graph-RAG؟",
        content: [
          "**Code-Graph-RAG مفهرس شيفرة مع أدوات استعلام وتحرير.** يحلل الملفات بواسطة Tree-sitter ويحفظ الدوال والأصناف والوحدات والعلاقات في `~/.cgr/graph.sqlite`.",
          "بالرسم تعثر على المستدعين والمستوردين والشيفرة غير المستخدمة وتبحث بالبنية. وتضيف الإضافة `semantic` البحث بالمعنى بنموذج UniXcoder محلي."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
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
        note: "Code-Graph-RAG مجاني برخصة MIT. أحدث إصدار هو [0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0). وتتوفر الإضافة الأصلية لأنظمة Linux (x86_64 وaarch64) وmacOS وWindows x64."
      },
      setup: {
        id: "setup",
        title: "خطوات الإعداد",
        content: "**من التثبيت إلى أول استعلام MCP خمس خطوات.**",
        numberedItems: [
          "ثبّت ripgrep (على macOS: `brew install ripgrep`، وعلى Ubuntu: `sudo apt-get install ripgrep`).",
          "مع Python 3.12 أو أحدث شغّل `uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`.",
          "افهرس مستودعك: `cgr start --repo-path /path/to/repo --update-graph`.",
          "تحقق من استعلام: `cgr graph resolve main --repo-path /path/to/repo`.",
          "اربط Claude Code: `claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**لا حاجة إلى خادم قاعدة بيانات مع التخزين الافتراضي.**",
        items: [
          "Python 3.12 أو أحدث مع ripgrep.",
          "Linux (x86_64 أو aarch64) أو macOS أو Windows x64.",
          "الرسم ملف SQLite في `~/.cgr`.",
          "لا يلزم Docker إلا لخلفية Memgraph الاختيارية."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**استعلامات الرسم لا تحتاج إلى نموذج.**",
        items: [
          "البحث الدلالي (الإضافة `semantic`) يستخدم تضمينات UniXcoder ويحفظ المتجهات في `~/.cgr/vectors.sqlite`.",
          "الإعداد `CGR_EMBEDDING_PROVIDER=openai` ينقل العمل إلى خدمة متوافقة مع OpenAI تتلقى مقاطع من الشيفرة.",
          "للمحادثة استخدم نموذج عميل MCP."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        items: [
          "**استعلامات الرسم.** المستدعون والمستدعَون والتطبيقات والاختبارات التي تصل إلى رمز.",
          "**إعادة الهيكلة.** إعادة التسمية وتغيير التوقيع والنقل والاستخراج والدمج، مع التراجع.",
          "**خادم MCP.** يتيح لعملاء مثل Claude Code الاستعلام وتعديل الشيفرة.",
          "**التتبع أثناء التشغيل.** يمكن دمج الاستدعاءات المرصودة في الاختبارات ضمن الرسم.",
          "**الشيفرة الميتة والتكرار.** يُكشف كلاهما من الرسم."
        ],
        content: "**يجيب الرسم عن أسئلة البنية دون نموذج لغوي.**"
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**أوامر شائعة.**",
        items: [
          "من يستدعي هذا: `cgr graph callers User.rename --repo-path /path/to/repo`.",
          "سياق رمز: `cgr context User.rename --repo-path /path/to/repo`.",
          "أعد هيكلة عدة ملفات بـ `cgr rename` أو `cgr move` أو `cgr extract`.",
          "أضف استدعاءات تشغيل الاختبارات بـ `cgr trace`."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**تنبيهات من الأدلة وملاحظات الإصدار.**",
        items: [
          "تشغيل `cgr start` دون خيارات: منذ 0.9.1 يتوقف، فأضف `--update-graph`.",
          "نسخة Python قديمة في النظام (Debian Bookworm يأتي بـ3.11): أضف `--python 3.12` إلى `uv tool install`.",
          "كتابة خادم بعيد في `.env` المستودع: صدّره في الصدفة بدلًا من ذلك.",
          "الترقية إلى 0.11.0 دون تحقق: صارت ملفات `.gitignore` المتداخلة محسوبة، فتخرج الملفات المتجاهلة من الرسم.",
          "عند الفشل شغّل `cgr doctor` أولًا."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات ونقاط الحذر",
        content: [
          "**الفهرسة واستعلامات الرسم محلية.** التخزين الافتراضي ملف على قرصك. وخدمة تضمين اختيارية متوافقة مع OpenAI ستتلقى مقاطع من الشيفرة.",
          "عميل MCP الذي يشغّل نموذجًا سحابيًا يتلقى ما تعيده الأدوات.",
          "إذا ثبّتَّ الإصدار 0.7.294 فيمكن لمساعد المحادثة فيه استخدام Ollama (الافتراضي) أو OpenAI أو Google؛ ويتلقى النموذج السحابي أسئلتك وسياق الشيفرة."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يصلح",
        items: [
          "**مطورو المستودعات الكبيرة** الذين يريدون أن يستشير المساعد البنية بدلاً من قراءة ملفات كاملة.",
          "**مطورو السكربتات والأدوات** الذين يريدون رسماً للشيفرة يُستعلم عنه من Python.",
          "**لا يناسب** من يريد نافذة محادثة مدمجة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل في Code-Graph-RAG مساعد محادثة؟",
            a: "ليس مدمجًا منذ الإصدار 0.9.1. اربط عميل MCP مثل Claude Code، أو ثبّت 0.7.294 للاحتفاظ بالمحادثة القديمة."
          },
          {
            q: "هل أحتاج إلى Docker أو خادم قاعدة بيانات؟",
            a: "لا. الرسم افتراضياً ملف SQLite مدمج. وMemgraph وNeo4j اختياريان."
          },
          {
            q: "ما اللغات المدعومة بالكامل؟",
            a: "يذكر ملف README لغات Python وTypeScript وTSX وJavaScript وRust وGo وJava وC وC++ وC# وPHP وLua وDart وJulia وLean 4."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Code-Graph-RAG المطورين الذين يريدون خريطة محلية قابلة للاستعلام لشيفرتهم من أجل السكربتات أو عميل MCP. المشروع كثير الإصدارات، فثبّت إصدارًا واقرأ التغييرات الكاسرة قبل الترقية."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع Code-Graph-RAG وملف README](https://github.com/vitali87/code-graph-rag)",
          "[الإصدار 0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[الإصدار 0.9.1: حذف المحادثة المدمجة](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[دليل الإعداد للإصدار 0.11.0](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[البلاغ 3313: علاقة استدعاء خاطئة](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Graphify](/ar/power-local-llm/graphify-review): رسم معرفي للشيفرة لمساعدي البرمجة؛ وتحتاج المستندات إلى نموذج قد يكون سحابياً",
          "[مراجعة code-review-graph](/ar/power-local-llm/code-review-graph-review): رسم محلي للشيفرة يبين الملفات التي يطالها التغيير",
          "[مراجعة Repomix](/ar/power-local-llm/repomix-review): يجمع المستودع في ملف واحد يقرؤه الذكاء الاصطناعي",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Local AI Agents & Tool Use",
    title: "Code-Graph-RAG 评测：本地代码知识图谱",
    seoTitle: "Code-Graph-RAG 评测：本地代码知识图谱",
    intro: "[Code-Graph-RAG](https://code-graph-rag.com) 是一款 MIT 许可的工具，把代码库解析成知识图谱，可通过命令行、Python 或 MCP 客户端查询。最新版本是 2026 年 12 月 28 日的 0.11.0。",
    metaDescription: "Code-Graph-RAG 评测：把代码仓库变成本地 SQLite 代码图谱，供脚本和 MCP 客户端查询与重构，无需数据库服务器。介绍安装步骤、常见错误和版本变化。",
    twitterDescription: "Code-Graph-RAG 评测：把代码仓库变成本地 SQLite 代码图谱，供脚本和 MCP 客户端查询与重构，无需数据库服务器。介绍安装步骤、常见错误和版本变化。",
    audience: "希望让编程助手或自己的脚本在大型代码库中查询调用者、导入关系和定义的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Code-Graph-RAG 评测",
    targetKeywords: [
      "Code-Graph-RAG 评测",
      "代码知识图谱",
      "MCP 代码检索",
      "本地代码 RAG"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Code-Graph-RAG 把你的代码仓库变成本地 SQLite 文件里的代码图谱，脚本和 MCP 客户端可按代码结构查询和重构，无需数据库服务器。** **从 0.9.1 版起不再内置聊天助手，需要接入你自己的 MCP 客户端。**",
    quickAnswerTop: {
      zh: {
        question: "Code-Graph-RAG 会把我的代码发到云端吗？",
        answer: "索引和图谱查询在你的电脑上运行。如果设置了远程嵌入接口，或由云端 MCP 客户端读取结果，代码可能离开本机。",
        bullets: [
          "需要 Python 3.12 或更高版本以及 ripgrep。",
          "图谱默认存放在嵌入式 SQLite 文件中。",
          "MIT 许可；Memgraph 和 Neo4j 为可选后端。"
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
        label: "Code-Graph-RAG 是什么？",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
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
        label: "数据流向与注意事项",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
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
            text: "Code-Graph-RAG 读取代码仓库，把函数、类及其关系记录成图谱，回答人和工具的提问。"
          },
          {
            type: "plain-terms",
            text: "它给代码画一张地图。您或编程助手无需逐个读文件，就能查到谁调用了某个函数。"
          }
        ],
        items: [
          "最新版本为 2026 年 12 月 28 日的 0.11.0，2026 年 12 月 31 日仍有提交。",
          "完全支持的语言：Python、TypeScript、JavaScript、Rust、Go、Java、C、C++、C#、PHP、Lua、Dart、Julia 和 Lean 4。",
          "使用方式：`cgr` 命令、Python SDK 和 MCP 服务器。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据 2027年1月1日读取的 GitHub 仓库、发布说明和文档。PromptQuorum 未安装也未测试 Code-Graph-RAG。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**旧教程仍展示聊天模式。** 0.9.1 移除了 `cgr optimize`、交互聊天和 `--ask-agent`。如需保留，请固定为 `code-graph-rag==0.7.294`。",
          "**调用关系仅作参考。** 图谱主要来自静态分析，可能把调用连到错误的函数上。",
          "**它能修改文件。** 重命名、删除和写入工具会改动代码，请使用版本控制并检查差异。",
          "**慎用 `--clean`。** 它删除共享图谱中的全部项目而不只是当前项目；会丢失其他项目时先询问确认。",
          "**请升级旧版本。** 从 0.10.0 起，被分析仓库里的 `.env` 不能再指定要运行的程序，也不能把代码发到别的机器。"
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "Code-Graph-RAG 是什么？",
        content: [
          "**Code-Graph-RAG 是带查询和编辑工具的代码索引器。** 它用 Tree-sitter 解析源文件，把函数、类、模块及关系以图谱形式存入 `~/.cgr/graph.sqlite`。",
          "借助图谱可以查找调用者和导入方、发现无用代码并做结构化搜索。`semantic` 扩展用本地 UniXcoder 模型提供按语义搜索。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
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
        note: "Code-Graph-RAG 采用 MIT 许可，免费使用。最新版本是 [0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)。原生扩展支持 Linux（x86_64、aarch64）、macOS 和 Windows x64。"
      },
      setup: {
        id: "setup",
        title: "安装步骤",
        content: "**从安装到第一次 MCP 查询共五步。**",
        numberedItems: [
          "安装 ripgrep（macOS：`brew install ripgrep`；Ubuntu：`sudo apt-get install ripgrep`）。",
          "用 Python 3.12 及以上执行 `uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`。",
          "索引仓库：`cgr start --repo-path /path/to/repo --update-graph`。",
          "验证一次查询：`cgr graph resolve main --repo-path /path/to/repo`。",
          "接入 Claude Code：`claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**默认存储无需数据库服务器。**",
        items: [
          "Python 3.12 及以上和 ripgrep。",
          "Linux（x86_64 或 aarch64）、macOS 或 Windows x64。",
          "图谱是 `~/.cgr` 中的 SQLite 文件。",
          "只有可选的 Memgraph 后端需要 Docker。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**图谱查询不需要语言模型。**",
        items: [
          "语义搜索（`semantic` 扩展）使用 UniXcoder 嵌入，向量存在 `~/.cgr/vectors.sqlite`。",
          "设置 `CGR_EMBEDDING_PROVIDER=openai` 会改用 OpenAI 兼容接口，代码片段会发送过去。",
          "聊天使用 MCP 客户端自带的模型。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**图谱查询。** 查看调用者、被调用者、实现以及能到达某符号的测试。",
          "**重构。** 重命名、改签名、移动、提取和内联，支持撤销。",
          "**MCP 服务器。** Claude Code 等客户端可查询和编辑代码库。",
          "**运行时追踪。** 测试运行中观察到的调用可并入图谱。",
          "**死代码与重复代码。** 都能从图谱中找出。"
        ],
        content: "**结构类问题无需语言模型即可回答。**"
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**常用命令。**",
        items: [
          "查谁在调用：`cgr graph callers User.rename --repo-path /path/to/repo`。",
          "查看符号上下文：`cgr context User.rename --repo-path /path/to/repo`。",
          "用 `cgr rename`、`cgr move` 或 `cgr extract` 跨文件重构。",
          "用 `cgr trace` 加入测试运行中的调用。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**指南和发布说明提示的问题。**",
        items: [
          "直接运行 `cgr start`：0.9.1 起会退出，需加 `--update-graph`。",
          "系统 Python 过旧（Debian Bookworm 为 3.11）：给 `uv tool install` 加 `--python 3.12`。",
          "在仓库的 `.env` 里写远程服务器：应在 shell 中 export。",
          "未检查就升级到 0.11.0：嵌套的 `.gitignore` 现在生效，被忽略的文件会从图谱消失。",
          "出错时先运行 `cgr doctor`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与注意事项",
        content: [
          "**索引和图谱查询在本地完成。** 默认存储是磁盘上的一个文件。可选的 OpenAI 兼容嵌入接口会收到代码片段。",
          "使用云端模型的 MCP 客户端会收到工具返回的内容。",
          "如果固定使用 0.7.294，其聊天助手可使用 Ollama（默认）、OpenAI 或 Google；云端模型会收到你的问题和代码上下文。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**维护大型仓库的开发者**，希望助手查询结构而不是整篇读文件。",
          "**编写脚本和工具的人**，需要能在 Python 中查询的代码图谱。",
          "**不适合**想要内置聊天窗口的人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Code-Graph-RAG 有聊天助手吗？",
            a: "从 0.9.1 起没有内置的。可接入 Claude Code 等 MCP 客户端，或固定 0.7.294 版保留旧聊天模式。"
          },
          {
            q: "需要 Docker 或数据库服务器吗？",
            a: "不需要。图谱默认是嵌入式 SQLite 文件。Memgraph 和 Neo4j 为可选项。"
          },
          {
            q: "哪些语言得到完全支持？",
            a: "README 列出 Python、TypeScript、TSX、JavaScript、Rust、Go、Java、C、C++、C#、PHP、Lua、Dart、Julia 和 Lean 4。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Code-Graph-RAG 适合想为脚本或 MCP 客户端准备一份本地可查询代码地图的开发者。项目发布频繁，请固定版本，升级前阅读不兼容变更。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Code-Graph-RAG 仓库与 README](https://github.com/vitali87/code-graph-rag)",
          "[0.11.0 版](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[0.9.1 版：移除内置聊天](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[0.11.0 配置指南](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[问题 3313：调用关系错误](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Graphify 评测](/zh/power-local-llm/graphify-review): 面向编程助手的代码知识图谱；处理文档需要可能位于云端的模型",
          "[code-review-graph 评测](/zh/power-local-llm/code-review-graph-review): 显示改动会波及哪些文件的本地代码图谱",
          "[Repomix 评测](/zh/power-local-llm/repomix-review): 把仓库打包成一个便于 AI 阅读的文件",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具的完整清单。"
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
    theme: "Local AI Agents & Tool Use",
    title: "Code-Graph-RAG 리뷰: 로컬 코드 지식 그래프",
    seoTitle: "Code-Graph-RAG 리뷰: 로컬 코드 지식 그래프",
    intro: "[Code-Graph-RAG](https://code-graph-rag.com)는 코드베이스를 지식 그래프로 분석해 명령줄, Python, MCP 클라이언트에서 질의하는 MIT 라이선스 도구입니다. 최신 버전은 2026년 12월 28일의 0.11.0입니다.",
    metaDescription: "Code-Graph-RAG 리뷰: 저장소를 로컬 SQLite 코드 그래프로 바꿔 스크립트와 MCP 클라이언트가 검색하고 리팩터링합니다. 설치 단계, 자주 하는 실수, 버전 변화를 정리했습니다.",
    twitterDescription: "Code-Graph-RAG 리뷰: 저장소를 로컬 SQLite 코드 그래프로 바꿔 스크립트와 MCP 클라이언트가 검색하고 리팩터링합니다. 설치 단계, 자주 하는 실수, 버전 변화를 정리했습니다.",
    audience: "큰 코드베이스에서 호출자, 임포트, 정의를 코딩 도우미나 직접 만든 스크립트로 조회하려는 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Code-Graph-RAG 리뷰",
    targetKeywords: [
      "Code-Graph-RAG 리뷰",
      "코드 지식 그래프",
      "MCP 코드 검색",
      "로컬 코드 RAG"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Code-Graph-RAG는 저장소를 로컬 SQLite 파일의 코드 그래프로 바꿔, 데이터베이스 서버 없이 스크립트와 MCP 클라이언트가 코드 구조를 따라 검색하고 리팩터링하게 해 줍니다.** **0.9.1 버전부터 내장 채팅 도우미가 없으므로 직접 MCP 클라이언트를 연결합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Code-Graph-RAG는 내 코드를 클라우드로 보내나요?",
        answer: "색인 작성과 그래프 질의는 내 컴퓨터에서 실행됩니다. 원격 임베딩 엔드포인트를 설정했거나 클라우드 기반 MCP 클라이언트가 결과를 읽으면 코드가 밖으로 나갈 수 있습니다.",
        bullets: [
          "Python 3.12 이상과 ripgrep이 필요합니다.",
          "그래프는 기본적으로 내장 SQLite 파일에 저장됩니다.",
          "MIT 라이선스이며 Memgraph와 Neo4j는 선택 사항입니다."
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
        label: "설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "Code-Graph-RAG란?",
        anchor: "what-is-code-graph-rag"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "설정 단계",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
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
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 주의점",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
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
            text: "Code-Graph-RAG는 저장소를 읽어 함수, 클래스와 그 관계를 그래프로 기록하고 사람과 도구의 질문에 답합니다."
          },
          {
            type: "plain-terms",
            text: "코드의 지도를 만드는 도구입니다. 모든 파일을 읽지 않고도 누가 어떤 함수를 호출하는지 물어볼 수 있습니다."
          }
        ],
        items: [
          "최신 버전은 2026년 12월 28일의 0.11.0이며, 2026년 12월 31일에도 커밋이 있습니다.",
          "완전 지원 언어: Python, TypeScript, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia, Lean 4.",
          "사용 방법: `cgr` 명령, Python SDK, MCP 서버."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 GitHub 저장소, 릴리스, 문서를 바탕으로 합니다. PromptQuorum은 Code-Graph-RAG를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전에 확인할 것",
        items: [
          "**예전 안내에는 채팅 모드가 나옵니다.** 0.9.1에서 `cgr optimize`, 대화형 채팅, `--ask-agent`가 삭제되었습니다. 필요하면 `code-graph-rag==0.7.294`로 고정하십시오.",
          "**호출 관계는 단서로 보십시오.** 그래프는 주로 정적 분석으로 만들어져 호출이 다른 함수에 연결될 수 있습니다.",
          "**파일을 바꿀 수 있습니다.** 이름 변경, 삭제, 쓰기 도구가 코드를 수정하므로 버전 관리를 쓰고 변경 내용을 확인하십시오.",
          "**`--clean`에 주의하십시오.** 현재 프로젝트만이 아니라 공유 그래프의 모든 프로젝트를 지우며, 다른 프로젝트가 사라질 때는 먼저 묻습니다.",
          "**오래된 설치본은 업데이트하십시오.** 0.10.0부터 분석 대상 저장소의 `.env`는 실행할 프로그램을 고르거나 코드를 다른 컴퓨터로 보낼 수 없습니다."
        ]
      },
      overview: {
        id: "what-is-code-graph-rag",
        title: "Code-Graph-RAG란?",
        content: [
          "**Code-Graph-RAG는 조회·편집 도구를 갖춘 코드 색인기입니다.** Tree-sitter로 소스를 분석해 함수, 클래스, 모듈과 관계를 `~/.cgr/graph.sqlite`에 그래프로 저장합니다.",
          "그래프로 호출자와 임포트하는 곳을 찾고, 쓰지 않는 코드를 발견하고, 구조 검색을 할 수 있습니다. `semantic` 확장은 로컬 UniXcoder 모델로 의미 검색을 더합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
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
        note: "Code-Graph-RAG는 MIT 라이선스로 무료입니다. 최신 버전은 [0.11.0](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)입니다. 네이티브 확장은 Linux(x86_64, aarch64), macOS, Windows x64용으로 제공됩니다."
      },
      setup: {
        id: "setup",
        title: "설정 단계",
        content: "**설치부터 첫 MCP 질의까지 다섯 단계입니다.**",
        numberedItems: [
          "ripgrep을 설치합니다(macOS: `brew install ripgrep`, Ubuntu: `sudo apt-get install ripgrep`).",
          "Python 3.12 이상에서 `uv tool install \"code-graph-rag[treesitter-full,ast-grep,semantic]\"`를 실행합니다.",
          "저장소를 색인합니다: `cgr start --repo-path /path/to/repo --update-graph`.",
          "질의를 확인합니다: `cgr graph resolve main --repo-path /path/to/repo`.",
          "Claude Code를 연결합니다: `claude mcp add --transport stdio code-graph-rag --env TARGET_REPO_PATH=/path/to/repo -- code-graph-rag mcp-server`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**기본 저장 방식에는 데이터베이스 서버가 필요 없습니다.**",
        items: [
          "Python 3.12 이상과 ripgrep.",
          "Linux(x86_64 또는 aarch64), macOS, Windows x64.",
          "그래프는 `~/.cgr`의 SQLite 파일입니다.",
          "Docker는 선택 사항인 Memgraph 백엔드에만 필요합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**그래프 질의에는 언어 모델이 필요 없습니다.**",
        items: [
          "의미 검색(`semantic` 추가 기능)은 UniXcoder 임베딩을 쓰며 벡터를 `~/.cgr/vectors.sqlite`에 저장합니다.",
          "`CGR_EMBEDDING_PROVIDER=openai`를 설정하면 OpenAI 호환 엔드포인트를 쓰며 코드 조각이 전송됩니다.",
          "채팅은 MCP 클라이언트의 모델을 사용합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**그래프 질의.** 호출자, 피호출자, 구현, 심볼에 닿는 테스트를 찾습니다.",
          "**리팩터링.** 이름 변경, 시그니처 변경, 이동, 추출, 인라인을 지원하고 되돌릴 수 있습니다.",
          "**MCP 서버.** Claude Code 같은 클라이언트가 코드베이스를 질의하고 수정합니다.",
          "**런타임 추적.** 테스트 실행에서 관찰한 호출을 그래프에 합칠 수 있습니다.",
          "**죽은 코드와 중복.** 둘 다 그래프에서 찾습니다."
        ],
        content: "**구조 관련 질문은 언어 모델 없이 답합니다.**"
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**자주 쓰는 명령입니다.**",
        items: [
          "누가 호출하는지: `cgr graph callers User.rename --repo-path /path/to/repo`.",
          "심볼의 문맥: `cgr context User.rename --repo-path /path/to/repo`.",
          "`cgr rename`, `cgr move`, `cgr extract`로 여러 파일을 리팩터링합니다.",
          "`cgr trace`로 테스트 실행의 호출을 추가합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**안내 문서와 릴리스 노트가 알려 주는 점입니다.**",
        items: [
          "옵션 없이 `cgr start` 실행: 0.9.1부터 종료됩니다. `--update-graph`를 붙이십시오.",
          "오래된 시스템 Python(Debian Bookworm은 3.11): `uv tool install`에 `--python 3.12`를 추가합니다.",
          "저장소의 `.env`에 원격 서버를 적는 것: 셸에서 export하십시오.",
          "확인 없이 0.11.0으로 올리는 것: 중첩 `.gitignore`가 적용되어 제외 파일이 그래프에서 빠집니다.",
          "문제가 생기면 먼저 `cgr doctor`를 실행합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 주의점",
        content: [
          "**색인 작성과 그래프 질의는 로컬에서 이뤄집니다.** 기본 저장소는 디스크의 파일입니다. 선택 사항인 OpenAI 호환 임베딩 엔드포인트를 쓰면 코드 조각이 전송됩니다.",
          "클라우드 모델을 쓰는 MCP 클라이언트는 도구가 돌려주는 내용을 받습니다.",
          "0.7.294를 고정해 쓰면 채팅 도우미가 Ollama(기본값), OpenAI, Google을 사용할 수 있으며, 클라우드 모델은 질문과 코드 맥락을 받습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**큰 저장소를 가진 개발자** 중 도우미가 파일 전체 대신 구조를 조회하길 원하는 사람.",
          "**스크립트와 도구를 만드는 사람** 중 Python으로 조회할 코드 그래프가 필요한 사람.",
          "**적합하지 않은 경우:** 내장 채팅 창을 원하는 사용자."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Code-Graph-RAG에 채팅 도우미가 있습니까?",
            a: "0.9.1부터 내장 도우미는 없습니다. Claude Code 같은 MCP 클라이언트를 연결하거나, 옛 채팅이 필요하면 0.7.294로 고정하십시오."
          },
          {
            q: "Docker나 데이터베이스 서버가 필요한가요?",
            a: "아니요. 그래프는 기본적으로 내장 SQLite 파일입니다. Memgraph와 Neo4j는 선택 사항입니다."
          },
          {
            q: "어떤 언어를 완전히 지원하나요?",
            a: "README는 Python, TypeScript, TSX, JavaScript, Rust, Go, Java, C, C++, C#, PHP, Lua, Dart, Julia, Lean 4를 나열합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Code-Graph-RAG는 스크립트나 MCP 클라이언트를 위해 로컬에서 질의할 수 있는 코드 지도가 필요한 개발자에게 맞습니다. 릴리스가 잦으므로 버전을 고정하고 업데이트 전에 호환성 변경을 읽으십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Code-Graph-RAG 저장소와 README](https://github.com/vitali87/code-graph-rag)",
          "[0.11.0 릴리스](https://github.com/vitali87/code-graph-rag/releases/tag/v0.11.0)",
          "[0.9.1 릴리스: 내장 채팅 삭제](https://github.com/vitali87/code-graph-rag/releases/tag/v0.9.1)",
          "[0.11.0 설정 안내서](https://github.com/vitali87/code-graph-rag/blob/v0.11.0/docs/getting-started/configuration.md)",
          "[보고 3313: 잘못된 호출 관계](https://github.com/vitali87/code-graph-rag/issues/3313)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Graphify 리뷰](/ko/power-local-llm/graphify-review): 코딩 도우미용 코드 지식 그래프. 문서 처리에는 클라우드일 수 있는 모델이 필요합니다",
          "[code-review-graph 리뷰](/ko/power-local-llm/code-review-graph-review): 변경이 어떤 파일에 미치는지 보여주는 로컬 코드 그래프",
          "[Repomix 리뷰](/ko/power-local-llm/repomix-review): 저장소를 AI가 읽기 쉬운 파일 하나로 묶습니다",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
