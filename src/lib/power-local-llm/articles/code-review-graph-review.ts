// Code Review Graph Review: local code knowledge graph for AI coding tools (tirth8205/code-review-graph)
// Slug: code-review-graph-review. Companion to: pr-agent-review, repomix-review, openqodex-review
// Sources (read 2026-12-25, no hands-on testing): code-review-graph.com (home, benchmarks, privacy), README at tag v2.4.0.1,
// docs/FAQ.md, LEGAL.md, REPRODUCING.md, USAGE.md, releases, commits, open issues, PyPI. Free; no storefront prices. No founder badge.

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
    theme: "Coding Assistants",
    originalSource: "https://code-review-graph.com",
    nugget: {
      angle: "local code map for reviews",
      fact: "Code Review Graph builds a local code graph and gives the AI coding tool the callers, dependents and tests a change can reach.",
      sourceUrl: "https://github.com/tirth8205/code-review-graph",
      readDate: "2027-01-01"
    },
    title: "Code Review Graph Review: Local Code Map for AI Reviews",
    seoTitle: "Code Review Graph Review: Local Code Map for AI Reviews",
    intro: "Code Review Graph is a free, MIT-licensed command line tool and MCP server by Tirth Kanani. It builds a graph of your code base on your machine so that an AI coding tool reads fewer files when it reviews a change.",
    metaDescription: "Code Review Graph review: a free local code graph that shows your AI tool the callers, dependents and tests a change can reach. Setup and numbers.",
    twitterDescription: "Code Review Graph review: a free local code graph that shows your AI tool the callers, dependents and tests a change can reach. Setup and numbers.",
    audience: "Developers who use AI coding tools on larger repositories and want to know what the token savings are measured against.",
    readTime: "4 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "code-review-graph review",
      "code knowledge graph mcp",
      "reduce claude code tokens",
      "local code review context"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Code Review Graph gives your AI coding tool a map of your code on your own machine: the callers, dependents and tests that a change can reach, so it can review those instead of the whole repository.** **The headline figure of about 63x fewer tokens is measured against reading every file; the project puts the median against a grep-and-read agent at 6.65x.**",
    quickAnswerTop: {
      en: {
        question: "How much does Code Review Graph really save?",
        answer: "A median of 6.65x fewer tokens against an agent that searches and reads the top three files, and about 63x against reading the whole code base, both reported by the maintainer. For tiny edits the graph answer can cost more than reading the file.",
        bullets: [
          "Version 2.4.0.1, released 15 December 2026.",
          "Needs Python 3.10 or newer and a terminal.",
          "MIT licence, no telemetry according to the project."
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
        label: "Before You Install Code Review Graph",
        anchor: "before-you-install"
      },
      {
        label: "What Is Code Review Graph?",
        anchor: "what-is-code-review-graph"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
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
            text: "Code Review Graph is a local, free tool that gives AI coding assistants a map of your code instead of whole files."
          },
          {
            type: "plain-terms",
            text: "You build a map of the project once, and your assistant asks the map what a change touches."
          }
        ],
        items: [
          "Version 2.4.0.1 was released on 15 December 2026, and the default branch had commits on 30 December 2026.",
          "It does not write a review itself; your assistant or the GitHub Action uses the graph.",
          "Best fit: repositories with a few hundred files or more, according to the FAQ.",
          "Maker: Tirth Kanani."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the website, repository and documentation, read on 25 December 2026 (commit dates on 1 January 2027). PromptQuorum has not installed or tested Code Review Graph, and all figures are the maintainer’s."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Code Review Graph",
        content: "**Check what the install step changes and which number applies to you.**",
        items: [
          "Setup: `code-review-graph install` writes MCP entries for the AI tools it finds and, where supported, hooks, skills and a note in their rules file. Run `install --dry-run` first to see every change.",
          "Savings: the [benchmark page](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) says the ~63x figure compares against reading all source files, which no agent does, and gives 6.65x against grep-and-read, from an earlier capture that it says would differ if rerun today.",
          "Accuracy: the website reports 100% recall for impact analysis; the README says this figure is circular because the ground truth comes from the same graph, and warns of false positives.",
          "Cloud embeddings: they are opt-in and send names, signatures, docstring summaries and file paths to the provider you set.",
          "Alternative: [Repomix](/power-local-llm/repomix-review) if you simply want to pack a repository into one file."
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "What Is Code Review Graph?",
        content: [
          "**Code Review Graph is a context provider for AI coding tools, not a reviewer of its own.** Tree-sitter parses functions, classes, imports, calls and tests into one graph stored in `.code-review-graph/graph.db`.",
          "When files change, it re-parses only those and finds what depends on them. It offers this over MCP, a command line, a VS Code extension and a GitHub Action that comments on pull requests."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Get It",
        content: [
          "**Install the Python package, then run the setup and build commands in your project.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Install",
            Details: "`uv tool install code-review-graph`, or `pipx` / `pip install code-review-graph`"
          },
          {
            Option: "First run",
            Details: "`code-review-graph install` / `code-review-graph build`"
          },
          {
            Option: "Price",
            Details: "Free, MIT licence"
          },
          {
            Option: "Website",
            Details: "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            Option: "Privacy",
            Details: "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            Option: "Source",
            Details: "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "A terminal is required. Version 2.4.0.1 needs Python 3.10 or newer; the development branch has already raised this to 3.11. Run `install` again after upgrading."
      },
      setup: {
        id: "setup",
        title: "Setup Steps",
        content: "**Five steps take you from install to the first review.**",
        numberedItems: [
          "Install the package with `uv tool install code-review-graph`, `pipx` or `pip`.",
          "Run `code-review-graph install --dry-run` to see every change it would make.",
          "Run `code-review-graph install` to set up the AI tools it finds.",
          "Run `code-review-graph build` in your project.",
          "Restart the editor or tool, open the project and ask: \"Review my changes\"."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**Release 2.4.0.1 needs Python 3.10 or newer and a terminal; the development branch asks for 3.11.**",
        items: [
          "The graph is one SQLite file in `.code-review-graph/`.",
          "Parse workers follow the number of CPUs, at most 8 by default.",
          "Local embeddings are an optional extra install."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**You keep the model you already use: the graph is served over MCP to your coding tool.**",
        items: [
          "Local embeddings: `pip install \"code-review-graph[embeddings]\"`, then `code-review-graph embed`.",
          "A local OpenAI-compatible embeddings server works too: set `CRG_OPENAI_BASE_URL`, `CRG_OPENAI_API_KEY` and `CRG_OPENAI_MODEL`.",
          "Without embeddings, search falls back to keyword search."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        items: [
          "**Change impact.** Callers, dependents and tests a change can reach, with a risk score.",
          "**Incremental updates.** Git hooks, editor hooks and watch mode re-parse changed files only.",
          "**Many languages.** Python, JavaScript, TypeScript, Go, Rust, Java, C and C++, C#, Ruby, PHP and more, plus notebooks.",
          "**Many clients.** Setup for Claude Code, Codex, Cursor, Windsurf, Zed, Continue, OpenCode, Gemini CLI, GitHub Copilot and others.",
          "**CI check.** The GitHub Action builds the graph on your runner and can fail a pull request on high risk."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Most daily work is a handful of commands.**",
        items: [
          "`code-review-graph status`: graph size and health.",
          "`code-review-graph update`: parse only what changed.",
          "`code-review-graph watch`: update on every save.",
          "`code-review-graph detect-changes --brief --base main`: check a branch.",
          "`code-review-graph visualize`: interactive HTML graph."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The [legal page](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) states there is no telemetry and that build, review, search and the MCP server run on your machine.** The graph is a local SQLite file.",
          "Your AI assistant still sends what it reads to its own model service unless that model is local. The optional HTTP transport binds to 127.0.0.1; opened to a network with `--allow-remote`, it has no login."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maintainer’s statements."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[Repomix](/power-local-llm/repomix-review)",
            Platforms: "macOS, Windows, Linux",
            License: "MIT",
            "Key difference": "Packs a whole repository into one file with token counts"
          },
          {
            Tool: "[PR-Agent](/power-local-llm/pr-agent-review)",
            Platforms: "Linux, self-hosted",
            License: "MIT",
            "Key difference": "Writes pull request reviews itself with the model you choose"
          },
          {
            Tool: "[OpenQodex](/power-local-llm/openqodex-review)",
            Platforms: "macOS, Linux",
            License: "Apache-2.0",
            "Key difference": "Runs scanners and a separate AI reviewer on your change before a push"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does it work with a local model?",
            a: "It works with any MCP client, so the model is whatever that client uses. Optional embeddings can also run locally."
          },
          {
            q: "When is it not worth it?",
            a: "The FAQ names repositories under a few hundred files, trivial one-file changes and one-off questions."
          },
          {
            q: "How do I remove it?",
            a: "`code-review-graph uninstall` undoes the setup, and `code-review-graph doctor` checks it without changing anything."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Code Review Graph makes sense for people who review changes in medium or large repositories with an AI assistant. Plan on a saving closer to the grep-and-read figure than to the headline, measure it on your own code, and look at the dry run before letting it edit your tool settings."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Website](https://code-review-graph.com) — project site and benchmarks",
          "[README](https://github.com/tirth8205/code-review-graph) — install, features, limitations",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — baselines and how they were measured",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — when not to use it, network activity",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — licence and privacy",
          "[Privacy page](https://code-review-graph.com/privacy) — what the site says about data",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — version 2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Repomix](/power-local-llm/repomix-review) — pack a repository for a model.",
          "[PR-Agent](/power-local-llm/pr-agent-review) — AI review on pull requests.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Code Review Graph Review: Local Code Map for AI Reviews",
      description: "Code Review Graph review: a free local code graph that shows your AI tool the callers, dependents and tests a change can reach. Setup and numbers.",
      url: "https://www.promptquorum.com/power-local-llm/code-review-graph-review",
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
      proficiencyLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "Code Review Graph"
        },
        {
          "@type": "Thing",
          name: "Model Context Protocol"
        },
        {
          "@type": "Thing",
          name: "Code knowledge graph"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/code-review-graph-review"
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
          name: "Code Review Graph Review",
          item: "https://www.promptquorum.com/power-local-llm/code-review-graph-review"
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
    theme: "Coding Assistants",
    title: "Code Review Graph Review: Lokale Codekarte für KI-Prüfung",
    seoTitle: "Code Review Graph Review: Lokale Codekarte für KI-Prüfung",
    intro: "Code Review Graph ist ein kostenloses Kommandozeilenwerkzeug und ein MCP-Server von Tirth Kanani unter MIT-Lizenz. Es baut auf Ihrem Rechner einen Graphen Ihrer Codebasis, damit ein KI-Coding-Tool beim Prüfen einer Änderung weniger Dateien liest.",
    metaDescription: "Code Review Graph Review: ein kostenloser lokaler Codegraph, der Ihrem KI-Tool Aufrufer, Abhängige und Tests einer Änderung zeigt. Einrichtung, Zahlen.",
    twitterDescription: "Code Review Graph Review: ein kostenloser lokaler Codegraph, der Ihrem KI-Tool Aufrufer, Abhängige und Tests einer Änderung zeigt. Einrichtung, Zahlen.",
    audience: "Entwickler mit KI-Coding-Tools in größeren Repositories, die wissen wollen, womit die Token-Ersparnis verglichen wird.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "code-review-graph test",
      "code wissensgraph mcp",
      "claude code tokens sparen",
      "lokaler code review kontext"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Code Review Graph gibt Ihrem KI-Coding-Tool auf Ihrem Rechner eine Karte Ihres Codes: Aufrufer, abhängige Stellen und Tests, die eine Änderung erreichen kann, damit es diese prüft statt des ganzen Repositorys.** **Die Schlagzahl von etwa 63x weniger Tokens ist gegen das Lesen aller Dateien gemessen; gegenüber einem Agenten, der mit grep sucht und liest, nennt das Projekt im Median 6,65x.**",
    quickAnswerTop: {
      de: {
        question: "Wie viel spart Code Review Graph wirklich?",
        answer: "Laut Maintainer im Median 6,65x weniger Tokens gegenüber einem Agenten, der sucht und die drei besten Dateien liest, und rund 63x gegenüber dem Lesen der ganzen Codebasis. Bei winzigen Änderungen kann die Graph-Antwort teurer sein als die Datei selbst.",
        bullets: [
          "Version 2.4.0.1, veröffentlicht am 15. Dezember 2026.",
          "Benötigt Python 3.10 oder neuer und ein Terminal.",
          "MIT-Lizenz, laut Projekt ohne Telemetrie."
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
        label: "Vor der Installation von Code Review Graph",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Code Review Graph?",
        anchor: "what-is-code-review-graph"
      },
      {
        label: "Bezugsquelle",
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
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
            text: "Code Review Graph ist ein kostenloses lokales Werkzeug, das KI-Assistenten eine Karte Ihres Codes statt ganzer Dateien gibt."
          },
          {
            type: "plain-terms",
            text: "Sie bauen einmal eine Karte des Projekts, und Ihr Assistent fragt sie, was eine Änderung berührt."
          }
        ],
        items: [
          "Version 2.4.0.1 erschien am 15. Dezember 2026, und der Standardzweig erhielt am 30. Dezember 2026 Commits.",
          "Das Tool schreibt selbst kein Review; Ihr Assistent oder die GitHub Action nutzt den Graphen.",
          "Laut FAQ lohnt es sich vor allem ab einigen Hundert Dateien.",
          "Entwickler: Tirth Kanani."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf Website, Repository und Dokumentation, gelesen am 25. Dezember 2026 (Commit-Daten am 1. Januar 2027). PromptQuorum hat Code Review Graph weder installiert noch getestet; alle Zahlen stammen vom Maintainer."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Code Review Graph",
        content: "**Prüfen Sie, was die Einrichtung ändert und welche Zahl für Sie gilt.**",
        items: [
          "Einrichtung: `code-review-graph install` schreibt MCP-Einträge für gefundene KI-Tools und, wo möglich, Hooks, Skills und einen Hinweis in deren Regeldatei. Mit `install --dry-run` sehen Sie vorher jede Änderung.",
          "Ersparnis: Laut [Benchmark-Seite](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) misst die Zahl von rund 63x gegen das Lesen aller Quelldateien, was kein Agent tut; gegenüber Grep-und-Lesen nennt sie 6,65x, aus einer älteren Messung, die laut Seite heute anders ausfiele.",
          "Genauigkeit: Die Website meldet 100 % Recall bei der Wirkungsanalyse; das README nennt diesen Wert zirkulär, weil die Vergleichsdaten aus demselben Graphen stammen, und warnt vor Fehlalarmen.",
          "Cloud-Embeddings: Sie sind optional und senden Namen, Signaturen, Docstring-Zusammenfassungen und Dateipfade an den gewählten Anbieter.",
          "Alternative: [Repomix](/de/power-local-llm/repomix-review), wenn Sie ein Repository nur in eine Datei packen wollen."
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "Was ist Code Review Graph?",
        content: [
          "**Code Review Graph liefert KI-Coding-Tools Kontext und prüft nicht selbst.** Tree-sitter zerlegt Funktionen, Klassen, Importe, Aufrufe und Tests in einen Graphen in `.code-review-graph/graph.db`.",
          "Bei Änderungen werden nur betroffene Dateien neu eingelesen und Abhängiges gesucht. Zugriff gibt es über MCP, Kommandozeile, eine VS-Code-Erweiterung und eine GitHub Action, die Pull Requests kommentiert."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Bezugsquelle",
        content: [
          "**Installieren Sie das Python-Paket und führen Sie im Projekt Einrichtung und Aufbau aus.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Installation",
            Details: "`uv tool install code-review-graph` oder `pipx` / `pip install code-review-graph`"
          },
          {
            Option: "Erster Lauf",
            Details: "`code-review-graph install` / `code-review-graph build`"
          },
          {
            Option: "Preis",
            Details: "Kostenlos, MIT-Lizenz"
          },
          {
            Option: "Website",
            Details: "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            Option: "Datenschutz",
            Details: "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            Option: "Quellcode",
            Details: "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "Ein Terminal ist nötig. Version 2.4.0.1 braucht Python 3.10 oder neuer; der Entwicklungszweig verlangt bereits 3.11. Führen Sie `install` nach einem Update erneut aus."
      },
      setup: {
        id: "setup",
        title: "Einrichtung in Schritten",
        content: "**Fünf Schritte führen von der Installation zur ersten Prüfung.**",
        numberedItems: [
          "Installieren Sie das Paket mit `uv tool install code-review-graph`, `pipx` oder `pip`.",
          "Mit `code-review-graph install --dry-run` sehen Sie jede geplante Änderung.",
          "`code-review-graph install` richtet die gefundenen KI-Tools ein.",
          "`code-review-graph build` im Projekt ausführen.",
          "Editor oder Tool neu starten, Projekt öffnen und fragen: „Review my changes“."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        content: "**Version 2.4.0.1 braucht Python 3.10 oder neuer und ein Terminal; der Entwicklungszweig verlangt 3.11.**",
        items: [
          "Der Graph ist eine SQLite-Datei in `.code-review-graph/`.",
          "Die Zahl der Parser-Prozesse folgt der CPU-Anzahl, standardmäßig höchstens 8.",
          "Lokale Embeddings sind eine optionale Zusatzinstallation."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Sie behalten Ihr Modell: Der Graph wird über MCP an Ihr Coding-Tool geliefert.**",
        items: [
          "Lokale Embeddings: `pip install \"code-review-graph[embeddings]\"`, dann `code-review-graph embed`.",
          "Auch ein lokaler, OpenAI-kompatibler Embedding-Server funktioniert: `CRG_OPENAI_BASE_URL`, `CRG_OPENAI_API_KEY` und `CRG_OPENAI_MODEL` setzen.",
          "Ohne Embeddings fällt die Suche auf Stichwortsuche zurück."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        items: [
          "**Auswirkung einer Änderung.** Erreichbare Aufrufer, Abhängigkeiten und Tests mit Risikowert.",
          "**Inkrementelle Updates.** Git-Hooks, Editor-Hooks und Watch-Modus lesen nur geänderte Dateien neu ein.",
          "**Viele Sprachen.** Python, JavaScript, TypeScript, Go, Rust, Java, C und C++, C#, Ruby, PHP und weitere sowie Notebooks.",
          "**Viele Clients.** Einrichtung für Claude Code, Codex, Cursor, Windsurf, Zed, Continue, OpenCode, Gemini CLI, GitHub Copilot und andere.",
          "**Prüfung in der CI.** Die GitHub Action baut den Graphen auf Ihrem Runner und kann einen Pull Request bei hohem Risiko scheitern lassen."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Im Alltag reichen wenige Befehle.**",
        items: [
          "`code-review-graph status`: Größe und Zustand des Graphen.",
          "`code-review-graph update`: nur Geändertes neu parsen.",
          "`code-review-graph watch`: bei jedem Speichern aktualisieren.",
          "`code-review-graph detect-changes --brief --base main`: einen Branch prüfen.",
          "`code-review-graph visualize`: interaktiver HTML-Graph."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Die [Rechtsseite](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) erklärt, dass es keine Telemetrie gibt und Aufbau, Review, Suche und MCP-Server auf Ihrem Rechner laufen.** Der Graph ist eine lokale SQLite-Datei.",
          "Ihr KI-Assistent sendet das Gelesene weiterhin an seinen Modelldienst, sofern das Modell nicht lokal ist. Der optionale HTTP-Transport bindet an 127.0.0.1; mit `--allow-remote` im Netz geöffnet hat er keine Anmeldung."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Maintainers."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[Repomix](/de/power-local-llm/repomix-review)",
            Plattformen: "macOS, Windows, Linux",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Packt ein ganzes Repository mit Token-Zählung in eine Datei"
          },
          {
            Tool: "[PR-Agent](/de/power-local-llm/pr-agent-review)",
            Plattformen: "Linux, self-hosted",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Schreibt selbst Pull-Request-Reviews mit dem gewählten Modell"
          },
          {
            Tool: "[OpenQodex](/de/power-local-llm/openqodex-review)",
            Plattformen: "macOS, Linux",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Lässt vor dem Push Scanner und einen separaten KI-Prüfer über die Änderung laufen"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert es mit einem lokalen Modell?",
            a: "Es arbeitet mit jedem MCP-Client; das Modell bestimmt also der Client. Optionale Embeddings können auch lokal laufen."
          },
          {
            q: "Wann lohnt es sich nicht?",
            a: "Die FAQ nennt Repositories mit weniger als einigen Hundert Dateien, triviale Ein-Datei-Änderungen und einmalige Fragen."
          },
          {
            q: "Wie entferne ich es?",
            a: "`code-review-graph uninstall` macht die Einrichtung rückgängig, `code-review-graph doctor` prüft sie ohne Änderungen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Code Review Graph lohnt sich für alle, die Änderungen in mittleren oder großen Repositories mit einem KI-Assistenten prüfen. Rechnen Sie eher mit dem Grep-Wert als mit der beworbenen Zahl, messen Sie am eigenen Code und sehen Sie sich den Testlauf an, bevor das Tool Ihre Einstellungen ändert."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Website](https://code-review-graph.com) — Projektseite und Benchmarks",
          "[README](https://github.com/tirth8205/code-review-graph) — Installation, Funktionen, Grenzen",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — Vergleichsbasen und Messweise",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — Ungeeignete Fälle, Netzzugriffe",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — Lizenz und Datenschutz",
          "[Privacy page](https://code-review-graph.com/privacy) — Aussagen der Website zu Daten",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — Version 2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Repomix](/de/power-local-llm/repomix-review) — Repository für ein Modell packen.",
          "[PR-Agent](/de/power-local-llm/pr-agent-review) — KI-Review für Pull Requests.",
          "[Verzeichnis für lokale-KI-Software](/de/directory) — weitere Tools für lokale KI."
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
    theme: "Coding Assistants",
    title: "Code Review Graph Avis : carte locale du code pour l’IA",
    seoTitle: "Code Review Graph Avis : carte locale du code pour l’IA",
    intro: "Code Review Graph est un outil en ligne de commande et un serveur MCP gratuit de Tirth Kanani, sous licence MIT. Il construit sur votre machine un graphe de votre code pour qu’un assistant de programmation lise moins de fichiers lors de la relecture d’un changement.",
    metaDescription: "Code Review Graph, notre avis : un graphe de code local et gratuit qui montre à votre IA les appelants, dépendances et tests touchés par un changement.",
    twitterDescription: "Code Review Graph, notre avis : un graphe de code local et gratuit qui montre à votre IA les appelants, dépendances et tests touchés par un changement.",
    audience: "Développeurs qui utilisent des assistants de code IA sur de grands dépôts et veulent savoir à quoi se rapportent les économies de tokens.",
    readTime: "4 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "code-review-graph avis",
      "graphe de code mcp",
      "réduire les tokens claude code",
      "contexte de revue de code local"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Code Review Graph donne à votre assistant de programmation une carte de votre code, sur votre machine : les appelants, dépendances et tests qu’un changement peut toucher, pour relire ceux-là au lieu de tout le dépôt.** **Le chiffre d’environ 63x moins de tokens est mesuré face à la lecture de tous les fichiers ; face à un agent qui cherche avec grep et lit, le projet indique une médiane de 6,65x.**",
    quickAnswerTop: {
      fr: {
        question: "Combien Code Review Graph économise-t-il vraiment ?",
        answer: "Selon le mainteneur, une médiane de 6,65x moins de tokens face à un agent qui cherche puis lit les trois meilleurs fichiers, et environ 63x face à la lecture de tout le code. Pour de très petites modifications, la réponse du graphe peut coûter plus que le fichier.",
        bullets: [
          "Version 2.4.0.1, publiée le 15 décembre 2026.",
          "Exige Python 3.10 ou plus récent et un terminal.",
          "Licence MIT, sans télémétrie selon le projet."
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
        label: "Avant d’installer Code Review Graph",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Code Review Graph ?",
        anchor: "what-is-code-review-graph"
      },
      {
        label: "Obtenir",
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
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
            text: "Code Review Graph est un outil local gratuit qui donne aux assistants de code une carte de votre code plutôt que des fichiers entiers."
          },
          {
            type: "plain-terms",
            text: "Vous construisez une fois la carte du projet, puis l’assistant lui demande ce qu’un changement touche."
          }
        ],
        items: [
          "La version 2.4.0.1 est sortie le 15 décembre 2026 et la branche par défaut a reçu des commits le 30 décembre 2026.",
          "L’outil ne rédige pas lui-même la revue : l’assistant ou la GitHub Action utilise le graphe.",
          "Selon la FAQ, il convient surtout aux dépôts de quelques centaines de fichiers et plus.",
          "Auteur : Tirth Kanani."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur le site, le dépôt et la documentation lus le 25 décembre 2026 (dates des commits le 1er janvier 2027). PromptQuorum n’a ni installé ni testé Code Review Graph ; tous les chiffres viennent du mainteneur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Code Review Graph",
        content: "**Vérifiez ce que l’installation modifie et quel chiffre vous concerne.**",
        items: [
          "Configuration : `code-review-graph install` écrit des entrées MCP pour les outils IA détectés et, selon les cas, des hooks, des skills et une note dans leur fichier de règles. Lancez d’abord `install --dry-run` pour voir chaque changement.",
          "Économies : d’après la [page des benchmarks](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md), le chiffre d’environ 63x se compare à la lecture de tous les fichiers, ce qu’aucun agent ne fait ; face à la recherche puis lecture, elle donne 6,65x, d’après une mesure antérieure qui, selon elle, différerait aujourd’hui.",
          "Précision : le site annonce 100 % de rappel pour l’analyse d’impact ; le README juge ce chiffre circulaire, car la référence provient du même graphe, et signale des faux positifs.",
          "Embeddings cloud : facultatifs, ils envoient noms, signatures, résumés de docstrings et chemins de fichiers au fournisseur choisi.",
          "Alternative : [Repomix](/fr/power-local-llm/repomix-review) si vous voulez seulement regrouper un dépôt dans un fichier."
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "Qu’est-ce que Code Review Graph ?",
        content: [
          "**Code Review Graph fournit du contexte aux assistants de code, il n’est pas un relecteur.** Tree-sitter découpe fonctions, classes, imports, appels et tests en un graphe stocké dans `.code-review-graph/graph.db`.",
          "Quand des fichiers changent, il ne relit que ceux-là et cherche ce qui en dépend. Il s’utilise par MCP, en ligne de commande, via une extension VS Code et une GitHub Action qui commente les pull requests."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Obtenir",
        content: [
          "**Installez le paquet Python, puis lancez la configuration et la construction dans votre projet.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Installation",
            "Détails": "`uv tool install code-review-graph`, ou `pipx` / `pip install code-review-graph`"
          },
          {
            Option: "Premier lancement",
            "Détails": "`code-review-graph install` / `code-review-graph build`"
          },
          {
            Option: "Prix",
            "Détails": "Gratuit, licence MIT"
          },
          {
            Option: "Site web",
            "Détails": "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            Option: "Confidentialité",
            "Détails": "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            Option: "Code source",
            "Détails": "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "Un terminal est nécessaire. La version 2.4.0.1 demande Python 3.10 ou plus récent ; la branche de développement exige déjà 3.11. Relancez `install` après une mise à jour."
      },
      setup: {
        id: "setup",
        title: "Installation pas à pas",
        content: "**Cinq étapes mènent de l’installation à la première relecture.**",
        numberedItems: [
          "Installez le paquet avec `uv tool install code-review-graph`, `pipx` ou `pip`.",
          "Lancez `code-review-graph install --dry-run` pour voir chaque changement prévu.",
          "Lancez `code-review-graph install` pour configurer les outils IA détectés.",
          "Lancez `code-review-graph build` dans votre projet.",
          "Redémarrez l’éditeur ou l’outil, ouvrez le projet et demandez : « Review my changes »."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        content: "**La version 2.4.0.1 demande Python 3.10 ou plus récent et un terminal ; la branche de développement exige 3.11.**",
        items: [
          "Le graphe est un fichier SQLite dans `.code-review-graph/`.",
          "Le nombre de processus d’analyse suit celui des CPU, 8 au plus par défaut.",
          "Les embeddings locaux sont une installation en option."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: "**Vous gardez votre modèle : le graphe est fourni à votre outil de code par MCP.**",
        items: [
          "Embeddings locaux : `pip install \"code-review-graph[embeddings]\"`, puis `code-review-graph embed`.",
          "Un serveur d’embeddings local compatible OpenAI convient aussi : définissez `CRG_OPENAI_BASE_URL`, `CRG_OPENAI_API_KEY` et `CRG_OPENAI_MODEL`.",
          "Sans embeddings, la recherche se fait par mots-clés."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        items: [
          "**Impact d’un changement.** Appelants, dépendances et tests atteignables, avec un score de risque.",
          "**Mises à jour incrémentales.** Hooks Git, hooks d’éditeur et mode surveillance ne relisent que les fichiers modifiés.",
          "**Nombreux langages.** Python, JavaScript, TypeScript, Go, Rust, Java, C et C++, C#, Ruby, PHP et d’autres, plus les notebooks.",
          "**Nombreux clients.** Configuration pour Claude Code, Codex, Cursor, Windsurf, Zed, Continue, OpenCode, Gemini CLI, GitHub Copilot, entre autres.",
          "**Contrôle en CI.** La GitHub Action construit le graphe sur votre runner et peut faire échouer une pull request risquée."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: "**Au quotidien, quelques commandes suffisent.**",
        items: [
          "`code-review-graph status` : taille et état du graphe.",
          "`code-review-graph update` : n’analyse que ce qui a changé.",
          "`code-review-graph watch` : mise à jour à chaque enregistrement.",
          "`code-review-graph detect-changes --brief --base main` : vérifier une branche.",
          "`code-review-graph visualize` : graphe HTML interactif."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La [page juridique](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) indique qu’il n’y a pas de télémétrie et que construction, revue, recherche et serveur MCP tournent sur votre machine.** Le graphe est un fichier SQLite local.",
          "Votre assistant envoie toujours ce qu’il lit à son service de modèle, sauf si ce modèle est local. Le transport HTTP optionnel écoute sur 127.0.0.1 ; ouvert au réseau avec `--allow-remote`, il n’a pas d’authentification."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations du mainteneur."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[Repomix](/fr/power-local-llm/repomix-review)",
            Plateformes: "macOS, Windows, Linux",
            Licence: "MIT",
            "Différence principale": "Regroupe un dépôt entier dans un fichier avec le compte de tokens"
          },
          {
            Outil: "[PR-Agent](/fr/power-local-llm/pr-agent-review)",
            Plateformes: "Linux, self-hosted",
            Licence: "MIT",
            "Différence principale": "Rédige lui-même les revues de pull requests avec le modèle choisi"
          },
          {
            Outil: "[OpenQodex](/fr/power-local-llm/openqodex-review)",
            Plateformes: "macOS, Linux",
            Licence: "Apache-2.0",
            "Différence principale": "Lance avant le push des scanners et un relecteur IA distinct"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Fonctionne-t-il avec un modèle local ?",
            a: "Il fonctionne avec tout client MCP ; le modèle est donc celui du client. Les embeddings facultatifs peuvent aussi tourner en local."
          },
          {
            q: "Quand est-il inutile ?",
            a: "La FAQ cite les dépôts de moins de quelques centaines de fichiers, les changements d’un seul petit fichier et les questions ponctuelles."
          },
          {
            q: "Comment le retirer ?",
            a: "`code-review-graph uninstall` annule la configuration, `code-review-graph doctor` la vérifie sans rien changer."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Code Review Graph convient à qui relit des changements dans des dépôts moyens ou grands avec un assistant IA. Attendez-vous à un gain plus proche de la référence recherche puis lecture que du chiffre affiché, mesurez sur votre code et regardez l’essai à blanc avant de le laisser modifier vos réglages."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Website](https://code-review-graph.com) — site du projet et benchmarks",
          "[README](https://github.com/tirth8205/code-review-graph) — installation, fonctions, limites",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — références et méthode de mesure",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — cas inadaptés, accès réseau",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — licence et confidentialité",
          "[Privacy page](https://code-review-graph.com/privacy) — propos du site sur les données",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — version 2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Repomix](/fr/power-local-llm/repomix-review) — regrouper un dépôt pour un modèle.",
          "[PR-Agent](/fr/power-local-llm/pr-agent-review) — revue IA des pull requests.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    theme: "Coding Assistants",
    title: "Code Review Graph Reseña: mapa local del código para IA",
    seoTitle: "Code Review Graph Reseña: mapa local del código para IA",
    intro: "Code Review Graph es una herramienta de línea de comandos y servidor MCP gratuito de Tirth Kanani con licencia MIT. Crea en tu equipo un grafo del código para que un asistente de programación lea menos archivos al revisar un cambio.",
    metaDescription: "Reseña de Code Review Graph: grafo de código local y gratuito que muestra a tu IA quién llama, qué depende y qué pruebas toca un cambio. Instalación.",
    twitterDescription: "Reseña de Code Review Graph: grafo de código local y gratuito que muestra a tu IA quién llama, qué depende y qué pruebas toca un cambio. Instalación.",
    audience: "Desarrolladores que usan asistentes de código con IA en repositorios grandes y quieren saber contra qué se mide el ahorro de tokens.",
    readTime: "4 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "code-review-graph análisis",
      "grafo de código mcp",
      "ahorrar tokens claude code",
      "contexto de revisión de código local"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Code Review Graph da a tu asistente de programación un mapa de tu código en tu propio equipo: las llamadas, dependencias y pruebas que un cambio puede alcanzar, para revisar esas partes en lugar de todo el repositorio.** **La cifra de unas 63x menos tokens se mide frente a leer todos los archivos; frente a un agente que busca con grep y lee, el proyecto sitúa la mediana en 6,65x.**",
    quickAnswerTop: {
      es: {
        question: "¿Cuánto ahorra de verdad Code Review Graph?",
        answer: "Según el mantenedor, una mediana de 6,65x menos tokens frente a un agente que busca y lee los tres archivos principales, y unas 63x frente a leer todo el código. En cambios diminutos la respuesta del grafo puede costar más que leer el archivo.",
        bullets: [
          "Versión 2.4.0.1, publicada el 15 de diciembre de 2026.",
          "Necesita Python 3.10 o posterior y una terminal.",
          "Licencia MIT, sin telemetría según el proyecto."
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
        label: "Antes de instalar Code Review Graph",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Code Review Graph?",
        anchor: "what-is-code-review-graph"
      },
      {
        label: "Cómo obtenerlo",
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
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
            text: "Code Review Graph es una herramienta local y gratuita que da a los asistentes de código un mapa de tu código en lugar de archivos enteros."
          },
          {
            type: "plain-terms",
            text: "Construyes una vez el mapa del proyecto y tu asistente le pregunta qué toca un cambio."
          }
        ],
        items: [
          "La versión 2.4.0.1 salió el 15 de diciembre de 2026 y la rama principal tuvo commits el 30 de diciembre de 2026.",
          "No escribe la revisión por sí mismo; la usa tu asistente o la GitHub Action.",
          "Según la FAQ, encaja sobre todo en repositorios de varios cientos de archivos o más.",
          "Autor: Tirth Kanani."
        ],
        callouts: [
          {
            type: "note",
            text: "Este análisis se basa en la web, el repositorio y la documentación, leídos el 25 de diciembre de 2026 (fechas de commits el 1 de enero de 2027). PromptQuorum no ha instalado ni probado Code Review Graph; todas las cifras son del mantenedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Code Review Graph",
        content: "**Revisa qué cambia la instalación y qué cifra se aplica a tu caso.**",
        items: [
          "Configuración: `code-review-graph install` escribe entradas MCP para las herramientas de IA que encuentra y, si se admite, hooks, skills y una nota en su archivo de reglas. Usa antes `install --dry-run` para ver cada cambio.",
          "Ahorro: según la [página de benchmarks](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md), la cifra de unas 63x se mide contra leer todos los archivos, algo que ningún agente hace; frente a buscar y leer da 6,65x, de una medición anterior que según la página hoy daría otro valor.",
          "Precisión: la web indica un 100 % de recall en el análisis de impacto; el README dice que ese dato es circular, porque la referencia sale del mismo grafo, y avisa de falsos positivos.",
          "Embeddings en la nube: son opcionales y envían nombres, firmas, resúmenes de docstrings y rutas de archivo al proveedor que elijas.",
          "Alternativa: [Repomix](/es/power-local-llm/repomix-review) si solo quieres empaquetar un repositorio en un archivo."
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "¿Qué es Code Review Graph?",
        content: [
          "**Code Review Graph aporta contexto a los asistentes de código; no es un revisor propio.** Tree-sitter convierte funciones, clases, importaciones, llamadas y pruebas en un grafo guardado en `.code-review-graph/graph.db`.",
          "Cuando cambian archivos, solo relee esos y busca qué depende de ellos. Se usa por MCP, línea de comandos, una extensión de VS Code y una GitHub Action que comenta las pull requests."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Cómo obtenerlo",
        content: [
          "**Instala el paquete de Python y ejecuta la configuración y la construcción en tu proyecto.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Instalación",
            Detalles: "`uv tool install code-review-graph`, o `pipx` / `pip install code-review-graph`"
          },
          {
            "Opción": "Primer uso",
            Detalles: "`code-review-graph install` / `code-review-graph build`"
          },
          {
            "Opción": "Precio",
            Detalles: "Gratis, licencia MIT"
          },
          {
            "Opción": "Sitio web",
            Detalles: "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            Detalles: "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "Hace falta una terminal. La versión 2.4.0.1 pide Python 3.10 o posterior; la rama de desarrollo ya exige 3.11. Ejecuta `install` de nuevo tras actualizar."
      },
      setup: {
        id: "setup",
        title: "Instalación paso a paso",
        content: "**Cinco pasos llevan de la instalación a la primera revisión.**",
        numberedItems: [
          "Instala el paquete con `uv tool install code-review-graph`, `pipx` o `pip`.",
          "Ejecuta `code-review-graph install --dry-run` para ver cada cambio previsto.",
          "Ejecuta `code-review-graph install` para configurar las herramientas de IA detectadas.",
          "Ejecuta `code-review-graph build` en tu proyecto.",
          "Reinicia el editor o la herramienta, abre el proyecto y pide: \"Review my changes\"."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**La versión 2.4.0.1 necesita Python 3.10 o posterior y un terminal; la rama de desarrollo pide 3.11.**",
        items: [
          "El grafo es un archivo SQLite en `.code-review-graph/`.",
          "Los procesos de análisis siguen el número de CPU, como máximo 8 por defecto.",
          "Los embeddings locales son una instalación opcional."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: "**Conservas tu modelo: el grafo llega a tu herramienta de código por MCP.**",
        items: [
          "Embeddings locales: `pip install \"code-review-graph[embeddings]\"` y después `code-review-graph embed`.",
          "También sirve un servidor local de embeddings compatible con OpenAI: define `CRG_OPENAI_BASE_URL`, `CRG_OPENAI_API_KEY` y `CRG_OPENAI_MODEL`.",
          "Sin embeddings, la búsqueda usa palabras clave."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        items: [
          "**Impacto del cambio.** Llamadores, dependencias y pruebas alcanzables, con puntuación de riesgo.",
          "**Actualización incremental.** Hooks de Git, del editor y el modo de vigilancia releen solo lo modificado.",
          "**Muchos lenguajes.** Python, JavaScript, TypeScript, Go, Rust, Java, C y C++, C#, Ruby, PHP y más, además de notebooks.",
          "**Muchos clientes.** Configuración para Claude Code, Codex, Cursor, Windsurf, Zed, Continue, OpenCode, Gemini CLI, GitHub Copilot y otros.",
          "**Control en CI.** La GitHub Action crea el grafo en tu runner y puede fallar una pull request de alto riesgo."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**El trabajo diario son unos pocos comandos.**",
        items: [
          "`code-review-graph status`: tamaño y estado del grafo.",
          "`code-review-graph update`: analiza solo lo cambiado.",
          "`code-review-graph watch`: actualiza al guardar.",
          "`code-review-graph detect-changes --brief --base main`: revisar una rama.",
          "`code-review-graph visualize`: grafo HTML interactivo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La [página legal](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) afirma que no hay telemetría y que la construcción, la revisión, la búsqueda y el servidor MCP se ejecutan en tu equipo.** El grafo es un archivo SQLite local.",
          "Tu asistente sigue enviando lo que lee a su servicio de modelo, salvo que el modelo sea local. El transporte HTTP opcional escucha en 127.0.0.1; abierto a la red con `--allow-remote`, no tiene inicio de sesión."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del mantenedor."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[Repomix](/es/power-local-llm/repomix-review)",
            Plataformas: "macOS, Windows, Linux",
            Licencia: "MIT",
            "Diferencia principal": "Empaqueta un repositorio entero en un archivo con recuento de tokens"
          },
          {
            Herramienta: "[PR-Agent](/es/power-local-llm/pr-agent-review)",
            Plataformas: "Linux, self-hosted",
            Licencia: "MIT",
            "Diferencia principal": "Escribe él mismo revisiones de pull requests con el modelo que elijas"
          },
          {
            Herramienta: "[OpenQodex](/es/power-local-llm/openqodex-review)",
            Plataformas: "macOS, Linux",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Lanza antes del push escáneres y un revisor de IA aparte"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona con un modelo local?",
            a: "Funciona con cualquier cliente MCP, así que el modelo es el de ese cliente. Los embeddings opcionales también pueden ser locales."
          },
          {
            q: "¿Cuándo no compensa?",
            a: "La FAQ cita repositorios de menos de unos cientos de archivos, cambios triviales de un solo archivo y preguntas puntuales."
          },
          {
            q: "¿Cómo se quita?",
            a: "`code-review-graph uninstall` deshace la configuración y `code-review-graph doctor` la comprueba sin cambiar nada."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Code Review Graph tiene sentido para quien revisa cambios en repositorios medianos o grandes con un asistente de IA. Cuenta con un ahorro más cercano a la cifra de buscar y leer que a la destacada, mídelo en tu código y mira la simulación antes de dejar que edite tus ajustes."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Website](https://code-review-graph.com) — web del proyecto y benchmarks",
          "[README](https://github.com/tirth8205/code-review-graph) — instalación, funciones, límites",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — referencias y método de medición",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — cuándo no usarlo, uso de red",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — licencia y privacidad",
          "[Privacy page](https://code-review-graph.com/privacy) — lo que dice la web sobre los datos",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — versión 2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Repomix](/es/power-local-llm/repomix-review) — empaquetar un repositorio para un modelo.",
          "[PR-Agent](/es/power-local-llm/pr-agent-review) — revisión con IA de pull requests.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    theme: "Coding Assistants",
    title: "Code Review Graph Análise: mapa local do código para IA",
    seoTitle: "Code Review Graph Análise: mapa local do código para IA",
    intro: "O Code Review Graph é uma ferramenta de linha de comando e servidor MCP gratuito, de Tirth Kanani, sob licença MIT. Ele monta no seu computador um grafo do código para que um assistente de programação leia menos arquivos ao revisar uma mudança.",
    metaDescription: "Análise do Code Review Graph: grafo de código local e grátis que mostra à sua IA chamadas, dependentes e testes que uma mudança alcança. Configuração.",
    twitterDescription: "Análise do Code Review Graph: grafo de código local e grátis que mostra à sua IA chamadas, dependentes e testes que uma mudança alcança. Configuração.",
    audience: "Desenvolvedores que usam assistentes de código com IA em repositórios grandes e querem saber contra o que a economia de tokens é medida.",
    readTime: "4 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "code-review-graph análise",
      "grafo de código mcp",
      "economizar tokens claude code",
      "contexto de revisão de código local"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**O Code Review Graph dá ao seu assistente de programação um mapa do código no seu computador: chamadas, dependentes e testes que uma mudança pode alcançar, para revisar essas partes em vez do repositório inteiro.** **O número de cerca de 63x menos tokens é medido contra ler todos os arquivos; contra um agente que busca com grep e lê, o projeto aponta mediana de 6,65x.**",
    quickAnswerTop: {
      pt: {
        question: "Quanto o Code Review Graph economiza de verdade?",
        answer: "Segundo o mantenedor, uma mediana de 6,65x menos tokens contra um agente que busca e lê os três principais arquivos, e cerca de 63x contra ler o código inteiro. Em mudanças muito pequenas, a resposta do grafo pode custar mais que o próprio arquivo.",
        bullets: [
          "Versão 2.4.0.1, lançada em 15 de dezembro de 2026.",
          "Exige Python 3.10 ou mais novo e um terminal.",
          "Licença MIT, sem telemetria segundo o projeto."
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
        label: "Antes de instalar o Code Review Graph",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Code Review Graph?",
        anchor: "what-is-code-review-graph"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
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
            text: "O Code Review Graph é uma ferramenta local e gratuita que dá aos assistentes de código um mapa do seu código em vez de arquivos inteiros."
          },
          {
            type: "plain-terms",
            text: "Você monta o mapa do projeto uma vez e o assistente pergunta a ele o que uma mudança afeta."
          }
        ],
        items: [
          "A versão 2.4.0.1 saiu em 15 de dezembro de 2026 e o ramo padrão recebeu commits em 30 de dezembro de 2026.",
          "Ele não escreve a revisão sozinho; o assistente ou a GitHub Action usa o grafo.",
          "Segundo a FAQ, serve melhor a repositórios com algumas centenas de arquivos ou mais.",
          "Autor: Tirth Kanani."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia no site, no repositório e na documentação, lidos em 25 de dezembro de 2026 (datas dos commits em 1º de janeiro de 2027). A PromptQuorum não instalou nem testou o Code Review Graph; todos os números são do mantenedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Code Review Graph",
        content: "**Veja o que a instalação altera e qual número vale para você.**",
        items: [
          "Configuração: `code-review-graph install` grava entradas MCP para as ferramentas de IA encontradas e, quando possível, hooks, skills e uma nota no arquivo de regras delas. Rode antes `install --dry-run` para ver cada mudança.",
          "Economia: segundo a [página de benchmarks](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md), o número de cerca de 63x compara com ler todos os arquivos, o que nenhum agente faz; contra buscar e ler, ela informa 6,65x, de uma medição anterior que, segundo a página, hoje daria outro valor.",
          "Precisão: o site informa 100% de recall na análise de impacto; o README diz que esse dado é circular, pois a referência vem do mesmo grafo, e alerta para falsos positivos.",
          "Embeddings na nuvem: são opcionais e enviam nomes, assinaturas, resumos de docstrings e caminhos de arquivos ao provedor escolhido.",
          "Alternativa: [Repomix](/pt/power-local-llm/repomix-review) se você só quer empacotar um repositório em um arquivo."
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "O que é o Code Review Graph?",
        content: [
          "**O Code Review Graph fornece contexto a assistentes de código; não é um revisor próprio.** O Tree-sitter converte funções, classes, importações, chamadas e testes em um grafo salvo em `.code-review-graph/graph.db`.",
          "Quando arquivos mudam, ele relê só esses e procura o que depende deles. É usado por MCP, linha de comando, uma extensão do VS Code e uma GitHub Action que comenta pull requests."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Como obter",
        content: [
          "**Instale o pacote Python e rode a configuração e a construção no seu projeto.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Instalação",
            Detalhes: "`uv tool install code-review-graph`, ou `pipx` / `pip install code-review-graph`"
          },
          {
            "Opção": "Primeiro uso",
            Detalhes: "`code-review-graph install` / `code-review-graph build`"
          },
          {
            "Opção": "Preço",
            Detalhes: "Grátis, licença MIT"
          },
          {
            "Opção": "Site",
            Detalhes: "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            Detalhes: "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "É preciso um terminal. A versão 2.4.0.1 pede Python 3.10 ou mais novo; o ramo de desenvolvimento já exige 3.11. Rode `install` de novo após atualizar."
      },
      setup: {
        id: "setup",
        title: "Configuração passo a passo",
        content: "**Cinco passos levam da instalação à primeira revisão.**",
        numberedItems: [
          "Instale o pacote com `uv tool install code-review-graph`, `pipx` ou `pip`.",
          "Rode `code-review-graph install --dry-run` para ver cada mudança prevista.",
          "Rode `code-review-graph install` para configurar as ferramentas de IA encontradas.",
          "Rode `code-review-graph build` no seu projeto.",
          "Reinicie o editor ou a ferramenta, abra o projeto e peça: \"Review my changes\"."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**A versão 2.4.0.1 precisa de Python 3.10 ou mais recente e de um terminal; o ramo de desenvolvimento exige 3.11.**",
        items: [
          "O grafo é um arquivo SQLite em `.code-review-graph/`.",
          "Os processos de análise seguem o número de CPUs, no máximo 8 por padrão.",
          "Os embeddings locais são uma instalação opcional."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: "**Você mantém o seu modelo: o grafo chega à ferramenta de código por MCP.**",
        items: [
          "Embeddings locais: `pip install \"code-review-graph[embeddings]\"` e depois `code-review-graph embed`.",
          "Um servidor local de embeddings compatível com a OpenAI também serve: defina `CRG_OPENAI_BASE_URL`, `CRG_OPENAI_API_KEY` e `CRG_OPENAI_MODEL`.",
          "Sem embeddings, a busca usa palavras-chave."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        items: [
          "**Impacto da mudança.** Chamadores, dependências e testes alcançáveis, com nota de risco.",
          "**Atualização incremental.** Hooks do Git, do editor e o modo de observação releem só o que mudou.",
          "**Muitas linguagens.** Python, JavaScript, TypeScript, Go, Rust, Java, C e C++, C#, Ruby, PHP e outras, além de notebooks.",
          "**Muitos clientes.** Configuração para Claude Code, Codex, Cursor, Windsurf, Zed, Continue, OpenCode, Gemini CLI, GitHub Copilot e outros.",
          "**Verificação na CI.** A GitHub Action monta o grafo no seu runner e pode reprovar um pull request de alto risco."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**O dia a dia se resolve com poucos comandos.**",
        items: [
          "`code-review-graph status`: tamanho e estado do grafo.",
          "`code-review-graph update`: analisa só o que mudou.",
          "`code-review-graph watch`: atualiza a cada salvamento.",
          "`code-review-graph detect-changes --brief --base main`: revisar um ramo.",
          "`code-review-graph visualize`: grafo HTML interativo."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A [página legal](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) afirma que não há telemetria e que construção, revisão, busca e servidor MCP rodam na sua máquina.** O grafo é um arquivo SQLite local.",
          "Seu assistente continua enviando o que lê ao serviço de modelo dele, a menos que o modelo seja local. O transporte HTTP opcional escuta em 127.0.0.1; aberto à rede com `--allow-remote`, não tem login."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do mantenedor."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[Repomix](/pt/power-local-llm/repomix-review)",
            Plataformas: "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Empacota um repositório inteiro em um arquivo com contagem de tokens"
          },
          {
            Ferramenta: "[PR-Agent](/pt/power-local-llm/pr-agent-review)",
            Plataformas: "Linux, self-hosted",
            "Licença": "MIT",
            "Principal diferença": "Escreve ele mesmo revisões de pull requests com o modelo escolhido"
          },
          {
            Ferramenta: "[OpenQodex](/pt/power-local-llm/openqodex-review)",
            Plataformas: "macOS, Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Roda scanners e um revisor de IA separado antes do push"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Funciona com um modelo local?",
            a: "Funciona com qualquer cliente MCP, então o modelo é o desse cliente. Os embeddings opcionais também podem ser locais."
          },
          {
            q: "Quando não compensa?",
            a: "A FAQ cita repositórios com menos de algumas centenas de arquivos, mudanças triviais de um arquivo e perguntas avulsas."
          },
          {
            q: "Como remover?",
            a: "`code-review-graph uninstall` desfaz a configuração e `code-review-graph doctor` a verifica sem alterar nada."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Code Review Graph faz sentido para quem revisa mudanças em repositórios médios ou grandes com um assistente de IA. Conte com uma economia mais próxima do número contra buscar e ler do que do destaque, meça no seu código e veja a simulação antes de deixar que ele edite suas configurações."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Website](https://code-review-graph.com) — site do projeto e benchmarks",
          "[README](https://github.com/tirth8205/code-review-graph) — instalação, recursos, limites",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — referências e método de medição",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — quando não usar, acesso à rede",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — licença e privacidade",
          "[Privacy page](https://code-review-graph.com/privacy) — o que o site diz sobre dados",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — versão 2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Repomix](/pt/power-local-llm/repomix-review) — empacotar um repositório para um modelo.",
          "[PR-Agent](/pt/power-local-llm/pr-agent-review) — revisão por IA em pull requests.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    theme: "Coding Assistants",
    title: "Code Review Graphレビュー：手元で作るコード地図",
    seoTitle: "Code Review Graphレビュー：手元で作るコード地図",
    intro: "Code Review Graphは、Tirth Kanani氏が開発するMITライセンスの無料コマンドラインツール兼MCPサーバーです。手元のマシンにコードのグラフを作り、AIコーディングツールが変更を確認するときに読むファイルを減らします。",
    metaDescription: "Code Review Graphレビュー。変更が影響する呼び出し元、依存先、テストをAIに示す無料のローカルコードグラフです。導入手順と削減率の見方を解説します。",
    twitterDescription: "Code Review Graphレビュー。変更が影響する呼び出し元、依存先、テストをAIに示す無料のローカルコードグラフです。導入手順と削減率の見方を解説します。",
    audience: "大きめのリポジトリでAIコーディングツールを使い、トークン削減が何との比較なのかを知りたい開発者。",
    readTime: "4分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "code-review-graph レビュー",
      "コードグラフ mcp",
      "claude code トークン削減",
      "ローカル コードレビュー コンテキスト"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Code Review Graphは手元のマシンにコードの地図を作り、変更が影響しうる呼び出し元、依存先、テストをAIコーディングツールに示します。リポジトリ全体ではなく、その部分を確認できます。** **約63倍のトークン削減という数字は全ファイルを読む場合との比較です。grepで検索して読むエージェントに対する中央値は6.65倍とプロジェクトは示しています。**",
    quickAnswerTop: {
      ja: {
        question: "Code Review Graphは実際どれだけ節約できますか？",
        answer: "開発者によると、検索して上位3ファイルを読むエージェントと比べてトークン数は中央値で6.65倍少なく、全コードを読む場合と比べると約63倍少なくなります。ごく小さな変更では、グラフの応答がファイルを読むより高くつくこともあります。",
        bullets: [
          "バージョン2.4.0.1、2026年12月15日公開。",
          "Python 3.10以降とターミナルが必要。",
          "MITライセンス。プロジェクトによればテレメトリなし。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "Code Review Graphをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Code Review Graphとは",
        anchor: "what-is-code-review-graph"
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
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "競合・代替ツール",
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
            text: "Code Review Graphは、ファイル全体ではなくコードの地図をAIアシスタントに渡す無料のローカルツールです。"
          },
          {
            type: "plain-terms",
            text: "プロジェクトの地図を一度作れば、アシスタントは変更の影響範囲を地図に尋ねます。"
          }
        ],
        items: [
          "2.4.0.1は2026年12月15日に公開され、デフォルトブランチには2026年12月30日にもコミットがあります。",
          "ツール自体はレビューを書きません。アシスタントかGitHub Actionがグラフを使います。",
          "FAQによると、数百ファイル以上のリポジトリに向きます。",
          "開発者：Tirth Kanani。"
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは2026年12月25日（コミット日は2027年1月1日）に読んだ公式サイト、リポジトリ、ドキュメントに基づきます。PromptQuorumはCode Review Graphをインストールも検証もしておらず、数値はすべて開発者のものです。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Code Review Graphをインストールする前に",
        content: "**導入で何が変わるか、どの数値が自分に当てはまるかを確認してください。**",
        items: [
          "セットアップ：`code-review-graph install`は、見つけたAIツールにMCP設定を書き込み、対応していればフック、スキル、ルールファイルへの注記も追加します。先に`install --dry-run`で変更内容を確認できます。",
          "削減量：[ベンチマーク資料](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md)によると、約63倍は全ソースを読む場合との比較で、そうするエージェントはありません。検索して読む方式との比較は6.65倍ですが、これは以前の測定で、今実行すれば異なると同資料は述べています。",
          "精度：公式サイトは影響分析の再現率100%を示していますが、READMEは正解データが同じグラフに由来するため循環的だとし、誤検出にも触れています。",
          "クラウド埋め込み：任意機能で、名前、シグネチャ、docstringの要約、ファイルパスを選んだ事業者へ送ります。",
          "代替案：リポジトリを1ファイルにまとめたいだけなら[Repomix](/ja/power-local-llm/repomix-review)。"
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "Code Review Graphとは",
        content: [
          "**Code Review GraphはAIコーディングツールに文脈を渡す仕組みで、それ自体がレビューするわけではありません。** Tree-sitterが関数、クラス、インポート、呼び出し、テストを解析し、`.code-review-graph/graph.db`のグラフにします。",
          "ファイルが変わると該当分だけを再解析して依存先を調べます。MCP、コマンドライン、VS Code拡張、プルリクエストにコメントするGitHub Actionから使えます。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "入手方法",
        content: [
          "**Pythonパッケージを入れ、プロジェクトでセットアップと構築のコマンドを実行します。**"
        ],
        columns: [
          "項目",
          "詳細"
        ],
        rows: [
          {
            "項目": "インストール",
            "詳細": "`uv tool install code-review-graph`、または`pipx` / `pip install code-review-graph`"
          },
          {
            "項目": "初回実行",
            "詳細": "`code-review-graph install` / `code-review-graph build`"
          },
          {
            "項目": "価格",
            "詳細": "無料、MITライセンス"
          },
          {
            "項目": "公式サイト",
            "詳細": "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            "項目": "プライバシー",
            "詳細": "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "詳細": "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "ターミナルが必要です。2.4.0.1はPython 3.10以降が必要で、開発ブランチはすでに3.11を要求しています。更新後は`install`を再実行してください。[日本語版README](https://github.com/tirth8205/code-review-graph/blob/main/README.ja-JP.md)も公開されています。"
      },
      setup: {
        id: "setup",
        title: "セットアップ手順",
        content: "**導入から最初のレビューまでは5手順です。**",
        numberedItems: [
          "`uv tool install code-review-graph`、`pipx`、または`pip`でパッケージを入れます。",
          "`code-review-graph install --dry-run`で、行われる変更をすべて確認します。",
          "`code-review-graph install`で、見つかったAIツールを設定します。",
          "プロジェクトで`code-review-graph build`を実行します。",
          "エディタやツールを再起動し、プロジェクトを開いて「Review my changes」と頼みます。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ハードウェア要件",
        content: "**2.4.0.1にはPython 3.10以降とターミナルが必要です。開発ブランチは3.11を求めています。**",
        items: [
          "グラフは`.code-review-graph/`内のSQLiteファイル1つです。",
          "解析の並列数はCPU数に従い、既定では最大8です。",
          "ローカル埋め込みは任意の追加インストールです。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**使っているモデルはそのままで、グラフはMCPでコーディングツールに渡されます。**",
        items: [
          "ローカル埋め込み：`pip install \"code-review-graph[embeddings]\"`の後に`code-review-graph embed`を実行します。",
          "OpenAI互換のローカル埋め込みサーバーも使えます。`CRG_OPENAI_BASE_URL`、`CRG_OPENAI_API_KEY`、`CRG_OPENAI_MODEL`を設定します。",
          "埋め込みがない場合はキーワード検索になります。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**変更の影響。** 及びうる呼び出し元、依存先、テストをリスクスコア付きで示します。",
          "**差分更新。** Gitフック、エディタフック、監視モードで変更ファイルだけを再解析します。",
          "**多言語。** Python、JavaScript、TypeScript、Go、Rust、Java、C/C++、C#、Ruby、PHPなどとノートブック。",
          "**多くのクライアント。** Claude Code、Codex、Cursor、Windsurf、Zed、Continue、OpenCode、Gemini CLI、GitHub Copilotなどを設定します。",
          "**CIでの確認。** GitHub Actionがランナー上でグラフを作り、高リスクのプルリクエストを失敗させられます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**日常の作業は数個のコマンドで足ります。**",
        items: [
          "`code-review-graph status`：グラフの規模と状態。",
          "`code-review-graph update`：変更分だけを解析。",
          "`code-review-graph watch`：保存のたびに更新。",
          "`code-review-graph detect-changes --brief --base main`：ブランチを確認。",
          "`code-review-graph visualize`：対話型のHTMLグラフ。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[法的情報のページ](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md)は、テレメトリはなく、構築、レビュー、検索、MCPサーバーは手元で動くとしています。** グラフはローカルのSQLiteファイルです。",
          "モデルがローカルでない限り、AIアシスタントは読んだ内容を自身のモデルサービスへ送ります。任意のHTTP接続は127.0.0.1で待ち受けますが、`--allow-remote`でネットワークに開くと認証はありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは開発者の説明です。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合・代替ツール",
        columns: [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[Repomix](/ja/power-local-llm/repomix-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "リポジトリ全体をトークン数付きの1ファイルにまとめる"
          },
          {
            "ツール": "[PR-Agent](/ja/power-local-llm/pr-agent-review)",
            "対応環境": "Linux, self-hosted",
            "ライセンス": "MIT",
            "主な違い": "選んだモデルでプルリクエストのレビューを自ら書く"
          },
          {
            "ツール": "[OpenQodex](/ja/power-local-llm/openqodex-review)",
            "対応環境": "macOS, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "プッシュ前にスキャナと別のAIレビュー役を走らせる"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "ローカルモデルで使えますか？",
            a: "どのMCPクライアントでも使えるため、モデルはクライアント次第です。任意の埋め込みはローカルでも実行できます。"
          },
          {
            q: "向かないのはどんな場合ですか？",
            a: "FAQは数百ファイル未満のリポジトリ、1ファイルの小さな変更、一度きりの質問を挙げています。"
          },
          {
            q: "削除するには？",
            a: "`code-review-graph uninstall`で設定を戻せます。`code-review-graph doctor`は何も変えずに確認します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Code Review Graphは、中規模以上のリポジトリでAIアシスタントと変更を確認する人に向いています。目玉の数字より検索して読む方式との比較値に近い削減を想定し、自分のコードで測り、設定を書き換える前にドライランを確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Website](https://code-review-graph.com) — 公式サイトとベンチマーク",
          "[README](https://github.com/tirth8205/code-review-graph) — 導入、機能、制限",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — 比較基準と測定方法",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — 向かない場合と通信",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — ライセンスとプライバシー",
          "[Privacy page](https://code-review-graph.com/privacy) — データに関するサイトの記述",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — バージョン2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Repomix](/ja/power-local-llm/repomix-review) — モデル向けにリポジトリをまとめる。",
          "[PR-Agent](/ja/power-local-llm/pr-agent-review) — プルリクエストのAIレビュー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。"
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
    theme: "Coding Assistants",
    title: "Code Review Graph 评测：本地生成代码地图",
    seoTitle: "Code Review Graph 评测：本地生成代码地图",
    intro: "Code Review Graph 是 Tirth Kanani 开发的免费命令行工具兼 MCP 服务器，采用 MIT 许可证。它在你的机器上为代码库建立图谱，让 AI 编程工具在审查改动时少读一些文件。",
    metaDescription: "Code Review Graph 评测：免费的本地代码图谱，向 AI 工具指出一次改动会影响的调用方、依赖项和测试。介绍安装步骤、常用命令、本地嵌入以及如何理解节省比例。",
    twitterDescription: "Code Review Graph 评测：免费的本地代码图谱，向 AI 工具指出一次改动会影响的调用方、依赖项和测试。介绍安装步骤、常用命令、本地嵌入以及如何理解节省比例。",
    audience: "在较大仓库中使用 AI 编程工具、想弄清节省令牌是与什么对比的开发者。",
    readTime: "阅读约4分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "code-review-graph 评测",
      "代码知识图谱 mcp",
      "claude code 节省 token",
      "本地代码审查上下文"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Code Review Graph 在你的电脑上为代码建立地图，向 AI 编程工具指出改动可能影响的调用方、依赖项和测试，让它审查这些部分，而不是整个仓库。** **约 63 倍的 token 节省是与读取全部文件相比；项目给出的、相对用 grep 搜索再读取的智能体的中位数为 6.65 倍。**",
    quickAnswerTop: {
      zh: {
        question: "Code Review Graph 实际能节省多少？",
        answer: "据维护者称，相对检索后读前三个文件的代理，token 用量中位数少 6.65 倍；相对读完整个代码库约少 63 倍。对极小的改动，图谱返回的内容可能比直接读文件更费。",
        bullets: [
          "版本 2.4.0.1，发布于 2026 年 12 月 15 日。",
          "需要 Python 3.10 或更高版本和终端。",
          "MIT 许可证；项目称没有遥测。"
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
        label: "安装 Code Review Graph 之前",
        anchor: "before-you-install"
      },
      {
        label: "Code Review Graph 是什么？",
        anchor: "what-is-code-review-graph"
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
        label: "数据流向与隐私",
        anchor: "privacy"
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
            text: "Code Review Graph 是一款免费的本地工具，让 AI 助手拿到代码地图，而不是整个文件。"
          },
          {
            type: "plain-terms",
            text: "先为项目建一次地图，之后助手向地图查询某个改动会影响什么。"
          }
        ],
        items: [
          "2.4.0.1 于 2026 年 12 月 15 日发布，默认分支在 2026 年 12 月 30 日仍有提交。",
          "工具本身不撰写审查意见，由助手或 GitHub Action 使用图谱。",
          "FAQ 称最适合数百个文件以上的仓库。",
          "作者：Tirth Kanani。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据 2026 年 12 月 25 日（提交日期于 2027 年 1 月 1 日核对）读取的官网、代码仓库和文档。PromptQuorum 没有安装或测试过 Code Review Graph，所有数字均来自维护者。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Code Review Graph 之前",
        content: "**先确认安装会改动什么，以及哪个数字适用于你。**",
        items: [
          "设置：`code-review-graph install` 会为发现的 AI 工具写入 MCP 配置，支持时还会添加钩子、技能和规则文件中的说明。可先运行 `install --dry-run` 查看每一处改动。",
          "节省幅度：[基准测试说明](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md)指出约 63 倍是与读完全部源文件对比，而没有代理会这样做；相对检索后阅读为 6.65 倍；该页说明这是较早的测量，现在重跑结果会不同。",
          "准确性：官网称影响分析召回率 100%；README 说明该数字是循环论证（基准来自同一图谱），并提示存在误报。",
          "云端向量嵌入：为可选功能，会把名称、签名、文档字符串摘要和文件路径发送给所选服务商。",
          "替代选择：如果只想把仓库打包成一个文件，可用 [Repomix](/zh/power-local-llm/repomix-review)。"
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "Code Review Graph 是什么？",
        content: [
          "**Code Review Graph 是给 AI 编程工具提供上下文的组件，本身并不做审查。** Tree-sitter 将函数、类、导入、调用和测试解析成图谱，保存在 `.code-review-graph/graph.db`。",
          "文件改动后只重新解析这些文件并查找依赖方。可通过 MCP、命令行、VS Code 扩展以及在拉取请求上发评论的 GitHub Action 使用。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "获取方式",
        content: [
          "**安装 Python 包，然后在项目中运行设置和构建命令。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "安装",
            "说明": "`uv tool install code-review-graph`，或 `pipx` / `pip install code-review-graph`"
          },
          {
            "项目": "首次运行",
            "说明": "`code-review-graph install` / `code-review-graph build`"
          },
          {
            "项目": "价格",
            "说明": "免费，MIT 许可证"
          },
          {
            "项目": "官网",
            "说明": "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            "项目": "隐私",
            "说明": "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "需要终端。2.4.0.1 需要 Python 3.10 或更高版本，开发分支已要求 3.11。升级后请再次运行 `install`。另有[中文版 README](https://github.com/tirth8205/code-review-graph/blob/main/README.zh-CN.md)。"
      },
      setup: {
        id: "setup",
        title: "安装步骤",
        content: "**从安装到第一次审查共五步。**",
        numberedItems: [
          "用 `uv tool install code-review-graph`、`pipx` 或 `pip` 安装软件包。",
          "运行 `code-review-graph install --dry-run` 查看将做的每一处改动。",
          "运行 `code-review-graph install` 配置检测到的 AI 工具。",
          "在项目中运行 `code-review-graph build`。",
          "重启编辑器或工具，打开项目并提问：\"Review my changes\"。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**2.4.0.1 需要 Python 3.10 或更高版本和终端；开发分支要求 3.11。**",
        items: [
          "图谱是 `.code-review-graph/` 中的一个 SQLite 文件。",
          "解析进程数随 CPU 数量，默认最多 8 个。",
          "本地嵌入是可选的额外安装。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**模型沿用你现有的：图谱通过 MCP 提供给编程工具。**",
        items: [
          "本地嵌入：`pip install \"code-review-graph[embeddings]\"`，然后运行 `code-review-graph embed`。",
          "兼容 OpenAI 的本地嵌入服务器也可以：设置 `CRG_OPENAI_BASE_URL`、`CRG_OPENAI_API_KEY` 和 `CRG_OPENAI_MODEL`。",
          "没有嵌入时，搜索退回到关键词搜索。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**改动影响。** 列出可能波及的调用方、依赖和测试，并给出风险分。",
          "**增量更新。** Git 钩子、编辑器钩子和监听模式只重新解析改动过的文件。",
          "**多语言。** Python、JavaScript、TypeScript、Go、Rust、Java、C/C++、C#、Ruby、PHP 等及笔记本文件。",
          "**多客户端。** 可为 Claude Code、Codex、Cursor、Windsurf、Zed、Continue、OpenCode、Gemini CLI、GitHub Copilot 等配置。",
          "**CI 检查。** GitHub Action 在你的运行器上构建图谱，可在高风险时让拉取请求失败。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**日常工作只需几条命令。**",
        items: [
          "`code-review-graph status`：图谱规模和状态。",
          "`code-review-graph update`：只解析改动部分。",
          "`code-review-graph watch`：每次保存时更新。",
          "`code-review-graph detect-changes --brief --base main`：检查一个分支。",
          "`code-review-graph visualize`：交互式 HTML 图谱。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**[法律与隐私页面](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md)称没有遥测，构建、审查、搜索和 MCP 服务器都在本机运行。** 图谱是本地 SQLite 文件。",
          "除非模型在本地，否则 AI 助手仍会把读到的内容发送给其模型服务。可选的 HTTP 传输绑定在 127.0.0.1；用 `--allow-remote` 开放到网络后没有登录验证。"
        ],
        callouts: [
          {
            type: "note",
            text: "这些是维护者的说法。"
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[Repomix](/zh/power-local-llm/repomix-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "把整个仓库打包成带令牌计数的单个文件"
          },
          {
            "工具": "[PR-Agent](/zh/power-local-llm/pr-agent-review)",
            "平台": "Linux, self-hosted",
            "许可证": "MIT",
            "主要区别": "用所选模型自己撰写拉取请求审查"
          },
          {
            "工具": "[OpenQodex](/zh/power-local-llm/openqodex-review)",
            "平台": "macOS, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "推送前运行扫描器和独立的 AI 审查进程"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "能配合本地模型使用吗？",
            a: "它可配合任何 MCP 客户端，因此模型取决于客户端。可选的向量嵌入也可在本地运行。"
          },
          {
            q: "什么情况不划算？",
            a: "FAQ 列出：少于数百个文件的仓库、单个小文件的改动，以及一次性的问题。"
          },
          {
            q: "如何卸载？",
            a: "`code-review-graph uninstall` 撤销设置，`code-review-graph doctor` 只检查不改动。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Code Review Graph 适合用 AI 助手审查中大型仓库改动的人。预期节省应更接近与“检索后阅读”相比的数字，而不是宣传数字；请在自己的代码上测量，并在允许它修改工具设置前先看试运行结果。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Website](https://code-review-graph.com) — 项目官网与基准",
          "[README](https://github.com/tirth8205/code-review-graph) — 安装、功能、限制",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — 对比基线与测量方法",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — 不适用场景与联网",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — 许可证与隐私",
          "[Privacy page](https://code-review-graph.com/privacy) — 官网对数据的说法",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — 版本 2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Repomix](/zh/power-local-llm/repomix-review) — 把仓库打包给模型。",
          "[PR-Agent](/zh/power-local-llm/pr-agent-review) — 拉取请求的 AI 审查。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    theme: "Coding Assistants",
    title: "مراجعة Code Review Graph: خريطة شيفرة محلية",
    seoTitle: "مراجعة Code Review Graph: خريطة شيفرة محلية",
    intro: "Code Review Graph أداة سطر أوامر وخادم MCP مجانية من Tirth Kanani بترخيص MIT. تبني على جهازك رسمًا بيانيًا لشيفرتك كي تقرأ أداة البرمجة بالذكاء الاصطناعي ملفات أقل عند مراجعة تغيير.",
    metaDescription: "مراجعة Code Review Graph: رسم بياني محلي مجاني للشيفرة يُظهر لأداة الذكاء الاصطناعي المستدعين والتوابع والاختبارات التي يمسّها التغيير. خطوات الإعداد.",
    twitterDescription: "مراجعة Code Review Graph: رسم بياني محلي مجاني للشيفرة يُظهر لأداة الذكاء الاصطناعي المستدعين والتوابع والاختبارات التي يمسّها التغيير. خطوات الإعداد.",
    audience: "المطورون الذين يستخدمون أدوات البرمجة بالذكاء الاصطناعي على مستودعات كبيرة ويريدون معرفة ما يُقاس عليه توفير الرموز.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "مراجعة code-review-graph",
      "رسم بياني للشيفرة mcp",
      "تقليل رموز claude code",
      "سياق مراجعة الشيفرة محليًا"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**تمنح Code Review Graph أداة البرمجة بالذكاء الاصطناعي خريطة لشيفرتك على جهازك: المستدعين والتوابع والاختبارات التي قد يمسّها تغيير ما، لتراجع تلك الأجزاء بدل المستودع كله.** **رقم التوفير البالغ نحو 63 ضعفًا من الرموز مقيس مقابل قراءة كل الملفات؛ أما مقابل وكيل يبحث بـ grep ثم يقرأ فيذكر المشروع وسيطًا قدره 6.65 أضعاف.**",
    quickAnswerTop: {
      ar: {
        question: "كم يوفّر Code Review Graph فعلًا؟",
        answer: "وفق القائم على المشروع: رموز أقل بوسيط 6.65 أضعاف مقارنة بوكيل يبحث ثم يقرأ أهم ثلاثة ملفات، وبنحو 63 ضعفًا مقارنة بقراءة الشيفرة كلها. وفي التعديلات الصغيرة جدًا قد يكلف رد الرسم البياني أكثر من قراءة الملف.",
        bullets: [
          "الإصدار 2.4.0.1، صدر في 15 ديسمبر 2026.",
          "يتطلب Python 3.10 أو أحدث وطرفية.",
          "ترخيص MIT، ودون قياس عن بعد بحسب المشروع."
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
        label: "قبل تثبيت Code Review Graph",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Code Review Graph؟",
        anchor: "what-is-code-review-graph"
      },
      {
        label: "الحصول عليه",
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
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
            text: "Code Review Graph أداة محلية مجانية تعطي مساعدي البرمجة خريطة لشيفرتك بدلًا من ملفات كاملة."
          },
          {
            type: "plain-terms",
            text: "تبني خريطة المشروع مرة، ثم يسألها المساعد عمّا يمسه التغيير."
          }
        ],
        items: [
          "صدر الإصدار 2.4.0.1 في 15 ديسمبر 2026، وشهد الفرع الافتراضي تعديلات في 30 ديسمبر 2026.",
          "لا تكتب الأداة المراجعة بنفسها؛ يستخدم المساعد أو إجراء GitHub الرسم البياني.",
          "بحسب الأسئلة الشائعة، تناسب المستودعات التي تضم مئات الملفات فأكثر.",
          "المطوّر: Tirth Kanani."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى الموقع والمستودع والتوثيق التي قرئت في 25 ديسمبر 2026 (تواريخ الإيداعات في 1 يناير 2027). لم تثبّت PromptQuorum الأداة ولم تختبرها، وكل الأرقام من القائم على المشروع."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Code Review Graph",
        content: "**تحقق مما يغيّره التثبيت وأي رقم ينطبق عليك.**",
        items: [
          "الإعداد: يكتب الأمر `code-review-graph install` إدخالات MCP لأدوات الذكاء الاصطناعي التي يجدها، ويضيف عند الإمكان خطافات ومهارات وملاحظة في ملف قواعدها. شغّل `install --dry-run` أولًا لرؤية كل تغيير.",
          "التوفير: بحسب [صفحة القياسات](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) يقارن رقم 63 ضعفًا تقريبًا بقراءة كل ملفات المصدر، وهو ما لا يفعله أي وكيل؛ ومقارنة بالبحث ثم القراءة تذكر 6.65 أضعاف، من قياس سابق تقول الصفحة إن نتيجته ستختلف لو أعيد اليوم.",
          "الدقة: يذكر الموقع استرجاعًا بنسبة 100% في تحليل الأثر؛ ويقول README إن هذا الرقم دائري لأن المرجع مأخوذ من الرسم البياني نفسه، وينبّه إلى نتائج إيجابية خاطئة.",
          "التضمينات السحابية: اختيارية وترسل الأسماء والتواقيع وملخصات التوثيق ومسارات الملفات إلى المزود الذي تحدده.",
          "بديل: [Repomix](/ar/power-local-llm/repomix-review) إذا أردت فقط جمع المستودع في ملف واحد."
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "ما هو Code Review Graph؟",
        content: [
          "**Code Review Graph يزوّد أدوات البرمجة بالسياق ولا يراجع بنفسه.** يحلل Tree-sitter الدوال والأصناف والاستيرادات والاستدعاءات والاختبارات في رسم بياني يُحفظ في `.code-review-graph/graph.db`.",
          "عند تغيّر الملفات يعيد تحليلها وحدها ويبحث عمّا يعتمد عليها. يُستخدم عبر MCP وسطر الأوامر وإضافة VS Code وإجراء GitHub يعلّق على طلبات الدمج."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "الحصول عليه",
        content: [
          "**ثبّت حزمة Python ثم شغّل أمري الإعداد والبناء داخل مشروعك.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "التثبيت",
            "التفاصيل": "`uv tool install code-review-graph` أو `pipx` / `pip install code-review-graph`"
          },
          {
            "الخيار": "أول تشغيل",
            "التفاصيل": "`code-review-graph install` / `code-review-graph build`"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "مجاني بترخيص MIT"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "تلزم طرفية. يتطلب الإصدار 2.4.0.1 إصدار Python 3.10 أو أحدث، وفرع التطوير يشترط 3.11 فعلًا. أعد تشغيل `install` بعد الترقية."
      },
      setup: {
        id: "setup",
        title: "خطوات الإعداد",
        content: "**خمس خطوات تنقلك من التثبيت إلى أول مراجعة.**",
        numberedItems: [
          "ثبّت الحزمة عبر `uv tool install code-review-graph` أو `pipx` أو `pip`.",
          "شغّل `code-review-graph install --dry-run` لترى كل تغيير سيجريه.",
          "شغّل `code-review-graph install` لإعداد أدوات الذكاء الاصطناعي التي يجدها.",
          "شغّل `code-review-graph build` داخل مشروعك.",
          "أعد تشغيل المحرر أو الأداة، وافتح المشروع واطلب: \"Review my changes\"."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**يحتاج الإصدار 2.4.0.1 إلى Python 3.10 أو أحدث وإلى طرفية؛ أما فرع التطوير فيشترط 3.11.**",
        items: [
          "الرسم البياني ملف SQLite واحد داخل `.code-review-graph/`.",
          "عدد عمليات التحليل يتبع عدد المعالجات، بحد أقصى 8 افتراضيًا.",
          "التضمين المحلي تثبيت إضافي اختياري."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**تبقى على نموذجك الحالي: يصل الرسم البياني إلى أداة البرمجة عبر MCP.**",
        items: [
          "تضمين محلي: `pip install \"code-review-graph[embeddings]\"` ثم `code-review-graph embed`.",
          "يعمل أيضًا خادم تضمين محلي متوافق مع OpenAI: اضبط `CRG_OPENAI_BASE_URL` و`CRG_OPENAI_API_KEY` و`CRG_OPENAI_MODEL`.",
          "من دون تضمين يعود البحث إلى الكلمات المفتاحية."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        items: [
          "**أثر التغيير.** المستدعون والتبعيات والاختبارات الممكن بلوغها مع درجة خطورة.",
          "**تحديث تزايدي.** خطافات Git والمحرر ووضع المراقبة تعيد تحليل الملفات المتغيرة فقط.",
          "**لغات كثيرة.** Python وJavaScript وTypeScript وGo وRust وJava وC/C++ وC#‎ وRuby وPHP وغيرها، إضافة إلى الدفاتر.",
          "**عملاء كثيرون.** إعداد لـ Claude Code وCodex وCursor وWindsurf وZed وContinue وOpenCode وGemini CLI وGitHub Copilot وغيرها.",
          "**فحص في CI.** يبني إجراء GitHub الرسم البياني على مشغّلك ويمكنه إفشال طلب دمج عالي الخطورة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**يكفي للعمل اليومي بضعة أوامر.**",
        items: [
          "`code-review-graph status`: حجم الرسم البياني وحالته.",
          "`code-review-graph update`: تحليل ما تغيّر فقط.",
          "`code-review-graph watch`: تحديث عند كل حفظ.",
          "`code-review-graph detect-changes --brief --base main`: فحص فرع.",
          "`code-review-graph visualize`: رسم HTML تفاعلي."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تذكر [الصفحة القانونية](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) أنه لا يوجد قياس عن بعد وأن البناء والمراجعة والبحث وخادم MCP تعمل على جهازك.** الرسم البياني ملف SQLite محلي.",
          "يظل مساعدك يرسل ما يقرؤه إلى خدمة نموذجه ما لم يكن النموذج محليًا. يستمع النقل الاختياري عبر HTTP على 127.0.0.1؛ وإذا فُتح للشبكة بالخيار `--allow-remote` فلا يوجد تسجيل دخول."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال القائم على المشروع."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "الأداة": "[Repomix](/ar/power-local-llm/repomix-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "يجمع المستودع كله في ملف واحد مع عدّ الرموز"
          },
          {
            "الأداة": "[PR-Agent](/ar/power-local-llm/pr-agent-review)",
            "المنصات": "Linux, self-hosted",
            "الترخيص": "MIT",
            "الفرق الأساسي": "يكتب مراجعات طلبات الدمج بنفسه بالنموذج الذي تختاره"
          },
          {
            "الأداة": "[OpenQodex](/ar/power-local-llm/openqodex-review)",
            "المنصات": "macOS, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الأساسي": "يشغّل ماسحات ومراجعًا منفصلًا بالذكاء الاصطناعي قبل الدفع"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل مع نموذج محلي؟",
            a: "يعمل مع أي عميل MCP، فالنموذج هو ما يستخدمه العميل. ويمكن تشغيل التضمينات الاختيارية محليًا أيضًا."
          },
          {
            q: "متى لا يستحق الأمر؟",
            a: "تذكر الأسئلة الشائعة المستودعات الأقل من بضع مئات من الملفات، وتغييرات الملف الواحد البسيطة، والأسئلة لمرة واحدة."
          },
          {
            q: "كيف أزيله؟",
            a: "يلغي الأمر `code-review-graph uninstall` الإعداد، ويتحقق `code-review-graph doctor` منه دون تغيير."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يفيد Code Review Graph من يراجع تغييرات في مستودعات متوسطة أو كبيرة بمساعد ذكاء اصطناعي. توقّع توفيرًا أقرب إلى رقم المقارنة بالبحث ثم القراءة لا الرقم المعلن، وقِس على شيفرتك، واطّلع على التشغيل التجريبي قبل أن تدعه يعدّل إعدادات أدواتك."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Website](https://code-review-graph.com) — موقع المشروع والقياسات",
          "[README](https://github.com/tirth8205/code-review-graph) — التثبيت والميزات والقيود",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — خطوط المقارنة وطريقة القياس",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — متى لا يُستخدم ونشاط الشبكة",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — الترخيص والخصوصية",
          "[Privacy page](https://code-review-graph.com/privacy) — ما يقوله الموقع عن البيانات",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — الإصدار 2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Repomix](/ar/power-local-llm/repomix-review) — جمع المستودع في ملف للنموذج.",
          "[PR-Agent](/ar/power-local-llm/pr-agent-review) — مراجعة طلبات الدمج بالذكاء الاصطناعي.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    theme: "Coding Assistants",
    title: "Code Review Graph 리뷰: 내 컴퓨터의 코드 지도",
    seoTitle: "Code Review Graph 리뷰: 내 컴퓨터의 코드 지도",
    intro: "Code Review Graph는 Tirth Kanani가 만든 MIT 라이선스의 무료 명령줄 도구이자 MCP 서버입니다. 내 컴퓨터에 코드 그래프를 만들어 AI 코딩 도구가 변경을 검토할 때 읽는 파일을 줄입니다.",
    metaDescription: "Code Review Graph 리뷰: 변경이 닿는 호출부, 의존 코드, 테스트를 AI 도구에 알려 주는 무료 로컬 코드 그래프입니다. 설치 단계, 명령어, 절감 수치를 정리했습니다.",
    twitterDescription: "Code Review Graph 리뷰: 변경이 닿는 호출부, 의존 코드, 테스트를 AI 도구에 알려 주는 무료 로컬 코드 그래프입니다. 설치 단계, 명령어, 절감 수치를 정리했습니다.",
    audience: "큰 저장소에서 AI 코딩 도구를 쓰며 토큰 절감이 무엇과 비교한 것인지 알고 싶은 개발자입니다.",
    readTime: "4분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "code review graph",
    targetKeywords: [
      "code review graph",
      "code-review-graph 리뷰",
      "코드 그래프 mcp",
      "claude code 토큰 절약",
      "로컬 코드 리뷰 컨텍스트"
    ],
    current_models_mentioned: [
      "all-MiniLM-L6-v2"
    ],
    current_hardware_mentioned: [
      "macOS",
      "Windows",
      "Linux"
    ],
    leadAnswerBlock: "**Code Review Graph는 내 컴퓨터에 코드 지도를 만들어, 변경이 닿을 수 있는 호출부, 의존 코드, 테스트를 AI 코딩 도구에 알려 줍니다. 저장소 전체 대신 그 부분을 검토하게 됩니다.** **약 63배의 토큰 절감 수치는 모든 파일을 읽는 경우와 비교한 것이며, grep으로 찾아 읽는 에이전트 대비 중앙값은 6.65배라고 프로젝트는 밝힙니다.**",
    quickAnswerTop: {
      ko: {
        question: "Code Review Graph는 실제로 얼마나 절약합니까?",
        answer: "관리자에 따르면 검색해 상위 세 파일을 읽는 에이전트보다 토큰이 중앙값 6.65배 적고, 전체 코드를 읽는 것보다는 약 63배 적습니다. 아주 작은 수정에서는 그래프 응답이 파일을 읽는 것보다 비쌀 수 있습니다.",
        bullets: [
          "버전 2.4.0.1, 2026년 12월 15일 공개.",
          "Python 3.10 이상과 터미널이 필요합니다.",
          "MIT 라이선스이며 프로젝트에 따르면 원격 측정이 없습니다."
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
        label: "Code Review Graph 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Code Review Graph란?",
        anchor: "what-is-code-review-graph"
      },
      {
        label: "다운로드 및 설치",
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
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
            text: "Code Review Graph는 AI 도우미에게 파일 전체 대신 코드 지도를 주는 무료 로컬 도구입니다."
          },
          {
            type: "plain-terms",
            text: "프로젝트 지도를 한 번 만들면 도우미가 변경의 영향을 지도에 묻습니다."
          }
        ],
        items: [
          "2.4.0.1은 2026년 12월 15일 공개되었고, 기본 브랜치에는 2026년 12월 30일에도 커밋이 있습니다.",
          "도구가 직접 리뷰를 쓰지는 않으며 도우미나 GitHub Action이 그래프를 사용합니다.",
          "FAQ에 따르면 파일이 수백 개 이상인 저장소에 적합합니다.",
          "개발자: Tirth Kanani."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 2026년 12월 25일(커밋 날짜는 2027년 1월 1일)에 읽은 웹사이트, 저장소, 문서를 바탕으로 합니다. PromptQuorum은 Code Review Graph를 설치하거나 시험하지 않았으며 모든 수치는 관리자의 것입니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Code Review Graph 설치 전에",
        content: "**설치가 무엇을 바꾸는지, 어떤 수치가 나에게 해당하는지 확인하십시오.**",
        items: [
          "설정: `code-review-graph install`은 찾은 AI 도구에 MCP 항목을 쓰고, 지원하면 훅, 스킬, 규칙 파일의 안내문도 추가합니다. 먼저 `install --dry-run`으로 모든 변경을 확인하십시오.",
          "절감: [벤치마크 문서](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md)에 따르면 약 63배는 어떤 에이전트도 하지 않는 전체 소스 읽기와의 비교이며, 검색 후 읽기 대비는 6.65배입니다. 다만 이전 측정값이며 지금 다시 실행하면 달라진다고 문서는 밝힙니다.",
          "정확도: 웹사이트는 영향 분석 재현율 100%를 제시하지만, README는 정답이 같은 그래프에서 나와 순환적이라고 밝히며 오탐도 경고합니다.",
          "클라우드 임베딩: 선택 기능이며 이름, 시그니처, docstring 요약, 파일 경로를 선택한 제공업체로 보냅니다.",
          "대안: 저장소를 파일 하나로 묶기만 하면 된다면 [Repomix](/ko/power-local-llm/repomix-review)."
        ]
      },
      overview: {
        id: "what-is-code-review-graph",
        title: "Code Review Graph란?",
        content: [
          "**Code Review Graph는 AI 코딩 도구에 맥락을 제공하는 도구이며 스스로 리뷰하지 않습니다.** Tree-sitter가 함수, 클래스, 임포트, 호출, 테스트를 분석해 `.code-review-graph/graph.db`의 그래프에 저장합니다.",
          "파일이 바뀌면 해당 파일만 다시 분석해 의존 대상을 찾습니다. MCP, 명령줄, VS Code 확장, 풀 리퀘스트에 댓글을 다는 GitHub Action으로 사용합니다."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "다운로드 및 설치",
        content: [
          "**Python 패키지를 설치한 뒤 프로젝트에서 설정과 빌드 명령을 실행합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "설치",
            "내용": "`uv tool install code-review-graph` 또는 `pipx` / `pip install code-review-graph`"
          },
          {
            "항목": "첫 실행",
            "내용": "`code-review-graph install` / `code-review-graph build`"
          },
          {
            "항목": "가격",
            "내용": "무료, MIT 라이선스"
          },
          {
            "항목": "웹사이트",
            "내용": "[code-review-graph.com](https://code-review-graph.com)"
          },
          {
            "항목": "개인정보",
            "내용": "[code-review-graph.com/privacy](https://code-review-graph.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/tirth8205/code-review-graph)"
          }
        ],
        note: "터미널이 필요합니다. 2.4.0.1은 Python 3.10 이상이 필요하며 개발 브랜치는 이미 3.11을 요구합니다. 업그레이드 후 `install`을 다시 실행하십시오. [한국어 README](https://github.com/tirth8205/code-review-graph/blob/main/README.ko-KR.md)도 있습니다."
      },
      setup: {
        id: "setup",
        title: "설정 단계",
        content: "**설치부터 첫 검토까지 다섯 단계입니다.**",
        numberedItems: [
          "`uv tool install code-review-graph`, `pipx` 또는 `pip`로 패키지를 설치합니다.",
          "`code-review-graph install --dry-run`으로 변경 예정 사항을 모두 확인합니다.",
          "`code-review-graph install`로 감지된 AI 도구를 설정합니다.",
          "프로젝트에서 `code-review-graph build`를 실행합니다.",
          "편집기나 도구를 다시 시작하고 프로젝트를 연 뒤 \"Review my changes\"라고 요청합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**2.4.0.1에는 Python 3.10 이상과 터미널이 필요하며, 개발 브랜치는 3.11을 요구합니다.**",
        items: [
          "그래프는 `.code-review-graph/` 안의 SQLite 파일 하나입니다.",
          "분석 작업자 수는 CPU 수를 따르며 기본 최대 8개입니다.",
          "로컬 임베딩은 선택 설치 항목입니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**쓰던 모델을 그대로 쓰며, 그래프는 MCP로 코딩 도구에 전달됩니다.**",
        items: [
          "로컬 임베딩: `pip install \"code-review-graph[embeddings]\"` 후 `code-review-graph embed`를 실행합니다.",
          "OpenAI 호환 로컬 임베딩 서버도 됩니다. `CRG_OPENAI_BASE_URL`, `CRG_OPENAI_API_KEY`, `CRG_OPENAI_MODEL`을 설정합니다.",
          "임베딩이 없으면 키워드 검색을 사용합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**변경 영향.** 닿을 수 있는 호출자, 의존 대상, 테스트를 위험 점수와 함께 보여 줍니다.",
          "**증분 업데이트.** Git 훅, 편집기 훅, 감시 모드가 바뀐 파일만 다시 분석합니다.",
          "**다양한 언어.** Python, JavaScript, TypeScript, Go, Rust, Java, C/C++, C#, Ruby, PHP 등과 노트북.",
          "**다양한 클라이언트.** Claude Code, Codex, Cursor, Windsurf, Zed, Continue, OpenCode, Gemini CLI, GitHub Copilot 등을 설정합니다.",
          "**CI 점검.** GitHub Action이 러너에서 그래프를 만들고 위험이 높은 풀 리퀘스트를 실패 처리할 수 있습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**일상 작업은 몇 개의 명령이면 됩니다.**",
        items: [
          "`code-review-graph status`: 그래프 크기와 상태.",
          "`code-review-graph update`: 바뀐 부분만 분석.",
          "`code-review-graph watch`: 저장할 때마다 갱신.",
          "`code-review-graph detect-changes --brief --base main`: 브랜치 점검.",
          "`code-review-graph visualize`: 대화형 HTML 그래프."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[법률·개인정보 문서](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md)는 원격 측정이 없고 빌드, 리뷰, 검색, MCP 서버가 내 컴퓨터에서 실행된다고 밝힙니다.** 그래프는 로컬 SQLite 파일입니다.",
          "모델이 로컬이 아니라면 AI 도우미는 읽은 내용을 자체 모델 서비스로 보냅니다. 선택형 HTTP 전송은 127.0.0.1에 바인딩되며, `--allow-remote`로 네트워크에 열면 로그인이 없습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 관리자의 설명입니다."
          }
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[Repomix](/ko/power-local-llm/repomix-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "저장소 전체를 토큰 수와 함께 파일 하나로 묶음"
          },
          {
            "도구": "[PR-Agent](/ko/power-local-llm/pr-agent-review)",
            "플랫폼": "Linux, self-hosted",
            "라이선스": "MIT",
            "주요 차이": "선택한 모델로 풀 리퀘스트 리뷰를 직접 작성"
          },
          {
            "도구": "[OpenQodex](/ko/power-local-llm/openqodex-review)",
            "플랫폼": "macOS, Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "푸시 전에 스캐너와 별도의 AI 검토 프로세스를 실행"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "로컬 모델과 함께 쓸 수 있습니까?",
            a: "모든 MCP 클라이언트에서 동작하므로 모델은 클라이언트에 따라 정해집니다. 선택형 임베딩은 로컬에서도 실행됩니다."
          },
          {
            q: "언제는 쓸 가치가 없습니까?",
            a: "FAQ는 파일이 수백 개 미만인 저장소, 사소한 단일 파일 변경, 일회성 질문을 꼽습니다."
          },
          {
            q: "어떻게 제거합니까?",
            a: "`code-review-graph uninstall`로 설정을 되돌리고 `code-review-graph doctor`로 변경 없이 점검합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Code Review Graph는 중대형 저장소의 변경을 AI 도우미와 검토하는 사람에게 적합합니다. 내세운 수치보다 검색 후 읽기 대비 수치에 가까운 절감을 예상하고, 자신의 코드에서 측정하며, 도구 설정을 바꾸게 하기 전에 드라이 런을 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Website](https://code-review-graph.com) — 프로젝트 사이트와 벤치마크",
          "[README](https://github.com/tirth8205/code-review-graph) — 설치, 기능, 한계",
          "[Benchmark method](https://github.com/tirth8205/code-review-graph/blob/main/docs/REPRODUCING.md) — 비교 기준과 측정 방법",
          "[FAQ](https://github.com/tirth8205/code-review-graph/blob/main/docs/FAQ.md) — 부적합한 경우와 네트워크",
          "[Legal and privacy](https://github.com/tirth8205/code-review-graph/blob/main/docs/LEGAL.md) — 라이선스와 개인정보",
          "[Privacy page](https://code-review-graph.com/privacy) — 데이터에 관한 사이트 설명",
          "[Releases](https://github.com/tirth8205/code-review-graph/releases) — 버전 2.4.0.1"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Repomix](/ko/power-local-llm/repomix-review) — 모델용으로 저장소 묶기.",
          "[PR-Agent](/ko/power-local-llm/pr-agent-review) — 풀 리퀘스트 AI 리뷰.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
