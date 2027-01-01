// Graphify Review: code knowledge graph for coding assistants (Graphify Labs)
// Slug: graphify-review. Companion to: repomix-review, cognee-review
// Sources (read 2026-12-25, no hands-on testing): GitHub README + SECURITY.md, graphify.com (pricing, privacy, terms, about), release v0.9.139 (2026-12-30, checked 2027-01-01). Vendor bills in USD. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://graphify.com",
    "nugget": {
      "angle": "code parsed locally into a queryable graph",
      "fact": "According to the README, code is parsed on the user machine with tree-sitter (no LLM, nothing leaves the machine) into a graph a coding assistant can query, across about 40 languages.",
      "sourceUrl": "https://github.com/Graphify-Labs/graphify",
      "readDate": "2027-01-01"
    },
    "title": "Graphify Review: Local Code Graph for Your AI Assistant",
    "seoTitle": "Graphify Review: Local Code Graph for Your AI Assistant",
    "intro": "Graphify from Graphify Labs turns a code base into a knowledge graph that coding assistants can query. The open-source command line tool is Apache-2.0 and parses code on your machine.",
    "metaDescription": "Graphify review: turn a code base into a graph your AI assistant can query, with code parsed on your own machine. Setup, backends and common mistakes.",
    "twitterDescription": "Graphify review: a queryable code graph for Claude Code, Codex and other assistants, parsed on your machine. Install steps and Ollama backend.",
    "audience": "Developers using coding assistants who want codebase context and need to know which files leave their machine.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify review",
    "targetKeywords": [
      "graphify review",
      "graphify ollama",
      "graphify privacy",
      "code knowledge graph",
      "graphifyy install"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Graphify turns a code base into a graph your AI assistant can query, and according to its README it parses the code on your own machine with tree-sitter, across about 40 languages, without sending it to a language model.** Documents, PDFs and images are read by a model; `graphify extract --backend ollama` keeps them local, while the `/graphify` skill inside an assistant sends them to that assistant’s model.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Graphify run fully locally?",
        "answer": "Yes for code: according to the README, Graphify parses it on your own machine into a graph your assistant can query. Other files stay local too with `graphify extract` and Ollama as the backend (the `/graphify` skill uses your assistant’s model), and a setting disables model backends altogether.",
        "bullets": [
          "Version 0.9.139, released 30 December 2026.",
          "Install the package graphifyy, spelled with two y.",
          "A separate hosted service has free and paid plans."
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
        "label": "Before You Install Graphify",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Graphify?",
        "anchor": "what-is-graphify"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "How to Set Up Graphify",
        "anchor": "setup"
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
            "text": "Graphify maps files and their relations into a graph that you or an assistant can query instead of searching text."
          },
          {
            "type": "plain-terms",
            "text": "You run it in a project folder, it draws the connections between functions, files and notes, and your assistant asks that map questions."
          }
        ],
        "items": [
          "Maintenance: version 0.9.139 was released on GitHub on 30 December 2026.",
          "Output: an interactive HTML page, a report and a JSON graph.",
          "Each link is marked as read from the source or inferred.",
          "Maker: Graphify Labs; the terms are governed by Delaware law."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project’s documentation and code; not hands-on tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Graphify",
        "content": "**Set the backend before you extract a folder that holds private documents.**",
        "items": [
          "Backend: when you run `graphify extract`, the tool picks by the API key it finds, and Ollama comes last in that order, the [README](https://github.com/Graphify-Labs/graphify) says. Use `--backend ollama` to stay local.",
          "Skill use: with `/graphify` inside an assistant, documents go to the model that assistant runs.",
          "Query log: questions are written to a log file in your cache folder; `GRAPHIFY_QUERY_LOG_DISABLE=1` turns it off.",
          "Package name: the official one is `graphifyy`; the README says other `graphify*` packages are not affiliated.",
          "Alternative: [Repomix](/power-local-llm/repomix-review) if you only want the code packed into one file."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "What Is Graphify?",
        "content": [
          "**Graphify reads code with tree-sitter parsers and connects calls, imports and inheritance across about 40 languages.** It uses no embeddings or vector store.",
          "You can then ask a question, trace the path between two things or explain one concept. A local MCP server offers the same graph to other tools."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**The free command line tool needs Python and a tool installer such as uv or pipx.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Command line tool",
            "Details": "`uv tool install graphifyy` + `graphify install` (Python 3.11.5 to 3.14)"
          },
          {
            "Option": "Local MCP server",
            "Details": "`uv tool install \"graphifyy[mcp]\"`, then `graphify-mcp`"
          },
          {
            "Option": "Price of the CLI",
            "Details": "Free under Apache-2.0"
          },
          {
            "Option": "Hosted service",
            "Details": "Free for one developer with 3 repositories; Pro $15 per month or $120 per year ([pricing](https://graphify.com/pricing))"
          },
          {
            "Option": "Website",
            "Details": "[graphify.com](https://graphify.com)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "Option": "Source",
            "Details": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "A terminal is required."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**The README names software requirements, not a minimum amount of memory.**"
        ],
        "items": [
          "**Python:** 3.11.5 to 3.14.",
          "**Installer:** uv or pipx, used from a terminal.",
          "**Local models:** an Ollama backend needs memory for the model you choose, on top of the tool."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Graphify",
        "content": [
          "**The steps follow the README quickstart.**"
        ],
        "numberedItems": [
          "Check that you have Python 3.11.5 to 3.14 and uv or pipx.",
          "Install with `uv tool install graphifyy` or `pipx install graphifyy`.",
          "Register the assistant skill with `graphify install`; for Codex add `--platform codex`.",
          "In your assistant, type `/graphify .` to build the graph of the project folder.",
          "Open the report and the HTML graph, then ask your first question."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Code needs no model; other files can go to Ollama on your machine.**"
        ],
        "items": [
          "**Ollama:** pass `--backend ollama` or set `GRAPHIFY_BACKEND=ollama`.",
          "**Code only:** `--code-only` skips documents and images.",
          "**Other backends:** the README also lists hosted providers such as Gemini, Claude and OpenAI."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These come from the README and the security notes.**"
        ],
        "items": [
          "**Assistants.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot and others.",
          "**Beyond code.** Documents, PDFs, images, video and audio through a model-based pass.",
          "**Exclusions.** It follows `.gitignore` and its own ignore file.",
          "**Telemetry.** The README states there is none in the tool.",
          "**Safety notes.** The security file says it does not execute code from your source files."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Explain one concept:** `graphify explain \"APIRouter\"`.",
          "**Trace a connection:** `graphify path \"FastAPI\" \"ModelField\"`.",
          "**Ask a question:** `graphify query \"<question>\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Wrong package name:** the official package is `graphifyy`, with two y.",
          "**Command not found:** the README suggests `uv tool update-shell` and a new terminal.",
          "**Automatic backend:** with a provider API key set, `graphify extract` can pick that provider before Ollama.",
          "**Codex syntax:** call the skill with `$graphify`, not `/graphify`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The command line tool keeps code on your machine, per the README.** What happens to other files depends on the backend; one listed option, Kimi, sends them to servers in China.",
          "The hosted service is different: the [privacy policy](https://graphify.com/privacy) says code and content go to OpenAI and Anthropic to produce results and are not used for training."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Repomix](/power-local-llm/repomix-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "Packs a repository into one file; no graph"
          },
          {
            "Tool": "[Cognee](/power-local-llm/cognee-review)",
            "Platforms": "Docker",
            "License": "Apache-2.0",
            "Key difference": "Memory engine that builds knowledge graphs for agents"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an API key for code only?",
            "a": "No. The README says a code-only folder runs offline, and `--code-only` skips the other files in a mixed one."
          },
          {
            "q": "Is the website the hosted product or the tool?",
            "a": "Both: the site sells the hosted service and points to the open-source repository."
          },
          {
            "q": "Is the hosted service certified?",
            "a": "The maker says its SOC 2 Type II audit is still in progress."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Graphify suits developers who want an assistant to understand how a code base connects. Code parsing is local; decide on a backend before adding documents, and skip the hosted plans if your code must not reach a third party. Benchmark figures on the project pages are the maker’s own."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify) — install, backends, privacy",
          "[graphify.com](https://graphify.com) — product overview",
          "[Pricing](https://graphify.com/pricing) — plans",
          "[Privacy](https://graphify.com/privacy) — hosted data handling",
          "[Terms](https://graphify.com/terms) — governing law",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md) — local security model",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — version 0.9.139"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Repomix](/power-local-llm/repomix-review) — pack code for a model.",
          "[Cognee](/power-local-llm/cognee-review) — graph-based memory for agents.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Graphify Review: Local Code Graph for Your AI Assistant",
      "description": "Graphify review: turn a code base into a graph your AI assistant can query, with code parsed on your own machine. Setup, backends and common mistakes.",
      "url": "https://www.promptquorum.com/power-local-llm/graphify-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
          "name": "Graphify"
        },
        {
          "@type": "Thing",
          "name": "Code knowledge graph"
        },
        {
          "@type": "Thing",
          "name": "Coding assistants"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/graphify-review"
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
          "name": "Graphify Review",
          "item": "https://www.promptquorum.com/power-local-llm/graphify-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify Review: Lokaler Code-Graph für KI-Assistenten",
    "seoTitle": "Graphify Review: Lokaler Code-Graph für KI-Assistenten",
    "intro": "Graphify von Graphify Labs verwandelt eine Codebasis in einen Wissensgraphen, den Coding-Assistenten abfragen können. Das quelloffene Kommandozeilenwerkzeug steht unter Apache-2.0 und parst Code auf Ihrem Rechner.",
    "metaDescription": "Graphify Review: Code als Wissensgraph, den Ihr KI-Assistent abfragen kann, geparst auf dem eigenen Rechner. Einrichtung, Backends und typische Fehler.",
    "twitterDescription": "Graphify Review: abfragbarer Code-Graph für Claude Code, Codex und andere, lokal geparst. Installation und Ollama-Backend.",
    "audience": "Entwickler mit Coding-Assistenten, die Kontext zur Codebasis wollen und wissen müssen, welche Dateien den Rechner verlassen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify review",
    "targetKeywords": [
      "graphify review",
      "graphify ollama",
      "graphify datenschutz",
      "code wissensgraph",
      "graphifyy installieren"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Graphify macht aus einer Codebasis einen Graphen, den Ihr KI-Assistent abfragen kann, und parst den Code laut README mit tree-sitter auf Ihrem Rechner, in rund 40 Sprachen und ohne ihn an ein Sprachmodell zu senden.** Dokumente, PDFs und Bilder liest ein Modell; mit `graphify extract --backend ollama` bleiben sie lokal, der Skill `/graphify` in einem Assistenten schickt sie dagegen an dessen Modell.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Graphify vollständig lokal?",
        "answer": "Für Code ja: Laut README parst Graphify ihn auf Ihrem Rechner zu einem Graphen, den Ihr Assistent abfragen kann. Andere Dateien bleiben mit `graphify extract` und Ollama als Backend ebenfalls lokal (der Skill `/graphify` nutzt das Modell Ihres Assistenten), und eine Einstellung schaltet Modell-Backends ganz ab.",
        "bullets": [
          "Version 0.9.139, veröffentlicht am 30. Dezember 2026.",
          "Das Paket heißt graphifyy, mit zwei y.",
          "Daneben gibt es einen gehosteten Dienst mit freiem und bezahlten Tarifen."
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
        "label": "Vor der Installation von Graphify",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Graphify?",
        "anchor": "what-is-graphify"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Graphify einrichten",
        "anchor": "setup"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Durch die Quellen belegte Funktionen",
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
        "label": "Datenfluss und Datenschutz",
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
            "text": "Graphify bildet Dateien und ihre Beziehungen in einem Graphen ab, den Sie oder ein Assistent abfragen, statt Text zu durchsuchen."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten es im Projektordner, es zeichnet die Verbindungen zwischen Funktionen, Dateien und Notizen, und Ihr Assistent befragt diese Karte."
          }
        ],
        "items": [
          "Pflege: Version 0.9.139 erschien am 30. Dezember 2026 auf GitHub.",
          "Ausgabe: interaktive HTML-Seite, Bericht und JSON-Graph.",
          "Jede Verbindung ist als aus der Quelle gelesen oder als erschlossen markiert.",
          "Hersteller: Graphify Labs; die Bedingungen unterliegen dem Recht von Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Dokumentation und Quellcode des Projekts; nicht praktisch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Graphify",
        "content": "**Legen Sie das Backend fest, bevor Sie einen Ordner mit privaten Dokumenten auswerten.**",
        "items": [
          "Backend: Bei `graphify extract` wählt das Tool laut [README](https://github.com/Graphify-Labs/graphify) nach dem gefundenen API-Key, und Ollama steht in dieser Reihenfolge zuletzt. Mit `--backend ollama` bleiben Sie lokal.",
          "Als Skill: Mit `/graphify` im Assistenten gehen Dokumente an das Modell, das dieser Assistent nutzt.",
          "Abfrageprotokoll: Fragen landen in einer Logdatei im Cache-Ordner; `GRAPHIFY_QUERY_LOG_DISABLE=1` schaltet es ab.",
          "Paketname: Offiziell ist `graphifyy`; andere `graphify*`-Pakete sind laut README nicht verbunden.",
          "Alternative: [Repomix](/de/power-local-llm/repomix-review), wenn Sie den Code nur in eine Datei packen wollen."
        ],
        "note": "Alle Angaben oben stammen von den unter Quellen genannten Seiten."
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "Was ist Graphify?",
        "content": [
          "**Graphify liest Code mit tree-sitter-Parsern und verknüpft Aufrufe, Importe und Vererbung in rund 40 Sprachen.** Es nutzt weder Embeddings noch eine Vektordatenbank.",
          "Danach stellen Sie Fragen, verfolgen den Weg zwischen zwei Elementen oder lassen ein Konzept erklären. Ein lokaler MCP-Server stellt den Graphen anderen Tools bereit."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Das kostenlose Kommandozeilenwerkzeug braucht Python und einen Installer wie uv oder pipx.**"
        ],
        "columns": [
          "Option",
          "Angaben"
        ],
        "rows": [
          {
            "Option": "Kommandozeile",
            "Angaben": "`uv tool install graphifyy` + `graphify install` (Python 3.11.5 bis 3.14)"
          },
          {
            "Option": "Lokaler MCP-Server",
            "Angaben": "`uv tool install \"graphifyy[mcp]\"`, dann `graphify-mcp`"
          },
          {
            "Option": "Preis des CLI",
            "Angaben": "Kostenlos unter Apache-2.0"
          },
          {
            "Option": "Gehosteter Dienst",
            "Angaben": "Kostenlos für eine Person mit 3 Repositories; Pro $15 pro Monat oder $120 pro Jahr ([Preise](https://graphify.com/pricing))"
          },
          {
            "Option": "Website",
            "Angaben": "[graphify.com](https://graphify.com)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Angaben": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "Option": "Quellcode",
            "Angaben": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "Ein Terminal ist erforderlich. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "content": [
          "**Das README nennt Softwarevoraussetzungen, keinen Mindestspeicher.**"
        ],
        "items": [
          "**Python:** 3.11.5 bis 3.14.",
          "**Installation:** uv oder pipx, im Terminal.",
          "**Lokale Modelle:** Ein Ollama-Backend braucht zusätzlich Speicher für das gewählte Modell."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Graphify einrichten",
        "content": [
          "**Die Schritte folgen dem Schnellstart im README.**"
        ],
        "numberedItems": [
          "Python 3.11.5 bis 3.14 sowie uv oder pipx prüfen.",
          "Mit `uv tool install graphifyy` oder `pipx install graphifyy` installieren.",
          "Den Skill mit `graphify install` registrieren; für Codex `--platform codex` ergänzen.",
          "Im Assistenten `/graphify .` eingeben, um den Graphen des Projektordners zu bauen.",
          "Bericht und HTML-Graph öffnen und die erste Frage stellen."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Code braucht kein Modell; andere Dateien können an Ollama auf Ihrem Rechner gehen.**"
        ],
        "items": [
          "**Ollama:** `--backend ollama` angeben oder `GRAPHIFY_BACKEND=ollama` setzen.",
          "**Nur Code:** `--code-only` überspringt Dokumente und Bilder.",
          "**Andere Backends:** Das README nennt auch gehostete Anbieter wie Gemini, Claude und OpenAI."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Durch die Quellen belegte Funktionen",
        "content": [
          "**Diese Angaben stammen aus README und Sicherheitshinweisen.**"
        ],
        "items": [
          "**Assistenten.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot und weitere.",
          "**Mehr als Code.** Dokumente, PDFs, Bilder, Video und Audio über einen modellgestützten Durchlauf.",
          "**Ausschlüsse.** Es beachtet `.gitignore` und eine eigene Ignore-Datei.",
          "**Telemetrie.** Laut README enthält das Tool keine.",
          "**Sicherheit.** Laut Sicherheitsdatei führt es keinen Code aus Ihren Quelldateien aus."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ein Konzept erklären:** `graphify explain \"APIRouter\"`.",
          "**Eine Verbindung verfolgen:** `graphify path \"FastAPI\" \"ModelField\"`.",
          "**Eine Frage stellen:** `graphify query \"<Frage>\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Falscher Paketname:** Das offizielle Paket heißt `graphifyy`, mit zwei y.",
          "**Befehl nicht gefunden:** Das README rät zu `uv tool update-shell` und einem neuen Terminal.",
          "**Automatisches Backend:** Ist ein API-Key eines Anbieters gesetzt, kann `graphify extract` diesen vor Ollama wählen.",
          "**Codex-Syntax:** Den Skill mit `$graphify` aufrufen, nicht mit `/graphify`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut README behält das Kommandozeilenwerkzeug den Code auf Ihrem Rechner.** Was mit anderen Dateien geschieht, hängt vom Backend ab; die Option Kimi sendet sie an Server in China.",
          "Der gehostete Dienst ist anders: Laut [Datenschutzerklärung](https://graphify.com/privacy) gehen Code und Inhalte an OpenAI und Anthropic, um Ergebnisse zu erzeugen, und werden nicht zum Training genutzt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[Repomix](/de/power-local-llm/repomix-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Packt ein Repository in eine Datei; kein Graph"
          },
          {
            "Tool": "[Cognee](/de/power-local-llm/cognee-review)",
            "Plattformen": "Docker",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Gedächtnis-Engine, die Wissensgraphen für Agenten baut"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Brauche ich für reinen Code einen API-Key?",
            "a": "Nein. Laut README läuft ein reiner Code-Ordner offline, und `--code-only` überspringt in gemischten Ordnern die übrigen Dateien."
          },
          {
            "q": "Ist die Website für den Dienst oder das Tool?",
            "a": "Für beides: Sie vermarktet den gehosteten Dienst und verweist auf das quelloffene Repository."
          },
          {
            "q": "Ist der gehostete Dienst zertifiziert?",
            "a": "Laut Hersteller läuft das SOC-2-Typ-II-Audit noch."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Graphify passt zu Entwicklern, deren Assistent verstehen soll, wie eine Codebasis zusammenhängt. Das Parsen ist lokal; legen Sie vor dem Hinzufügen von Dokumenten das Backend fest und meiden Sie die gehosteten Tarife, wenn Code keinen Dritten erreichen darf. Die Benchmarkwerte auf den Projektseiten stammen vom Hersteller."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify) — Installation, Backends, Datenschutz",
          "[graphify.com](https://graphify.com) — Produktüberblick",
          "[Pricing](https://graphify.com/pricing) — Tarife",
          "[Privacy](https://graphify.com/privacy) — Datenverarbeitung im Dienst",
          "[Terms](https://graphify.com/terms) — geltendes Recht",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md) — lokales Sicherheitsmodell",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — Version 0.9.139"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Repomix](/de/power-local-llm/repomix-review) — Code für ein Modell packen.",
          "[Cognee](/de/power-local-llm/cognee-review) — graphbasiertes Gedächtnis für Agenten.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Tools für lokale KI."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify Review : graphe de code local pour votre IA",
    "seoTitle": "Graphify Review : graphe de code local pour votre IA",
    "intro": "Graphify, de Graphify Labs, transforme une base de code en graphe de connaissances que les assistants de code peuvent interroger. L’outil en ligne de commande est sous Apache-2.0 et analyse le code sur votre machine.",
    "metaDescription": "Graphify Review : un projet devient un graphe que votre assistant IA peut interroger, code analysé sur votre machine. Installation, backends, erreurs.",
    "twitterDescription": "Graphify Review : un graphe de code interrogeable pour Claude Code, Codex et d’autres, analysé en local. Installation et backend Ollama.",
    "audience": "Développeurs avec assistants de code qui veulent du contexte sur leur projet et doivent savoir quels fichiers quittent la machine.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify avis",
    "targetKeywords": [
      "graphify avis",
      "graphify ollama",
      "graphify confidentialité",
      "graphe de connaissances code",
      "installer graphifyy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Graphify transforme une base de code en graphe que votre assistant IA peut interroger et, selon son README, analyse le code sur votre machine avec tree-sitter, dans environ 40 langages, sans l’envoyer à un modèle de langage.** Documents, PDF et images sont lus par un modèle ; `graphify extract --backend ollama` les garde en local, alors que le skill `/graphify` dans un assistant les envoie au modèle de celui-ci.",
    "quickAnswerTop": {
      "fr": {
        "question": "Graphify peut-il fonctionner entièrement en local ?",
        "answer": "Oui pour le code : selon le README, Graphify l’analyse sur votre machine pour en faire un graphe que l’assistant interroge. Les autres fichiers restent aussi en local avec `graphify extract` et Ollama comme backend (le skill `/graphify` utilise le modèle de l’assistant), et un réglage désactive tout modèle.",
        "bullets": [
          "Version 0.9.139, publiée le 30 décembre 2026.",
          "Le paquet s’appelle graphifyy, avec deux y.",
          "Un service hébergé distinct propose une offre gratuite et des offres payantes."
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
        "label": "Avant d’installer Graphify",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Graphify ?",
        "anchor": "what-is-graphify"
      },
      {
        "label": "Obtenir l’outil",
        "anchor": "get-it"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Installer Graphify",
        "anchor": "setup"
      },
      {
        "label": "Modèles locaux",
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
            "text": "Graphify relie fichiers et dépendances dans un graphe que vous ou un assistant interrogez au lieu de chercher dans le texte."
          },
          {
            "type": "plain-terms",
            "text": "Vous le lancez dans un dossier, il trace les liens entre fonctions, fichiers et notes, et votre assistant questionne cette carte."
          }
        ],
        "items": [
          "Entretien : la version 0.9.139 est parue sur GitHub le 30 décembre 2026.",
          "Sortie : page HTML interactive, rapport et graphe JSON.",
          "Chaque lien est marqué comme lu dans la source ou déduit.",
          "Éditeur : Graphify Labs ; les conditions relèvent du droit du Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après la documentation et le code du projet ; non testé en pratique."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Graphify",
        "content": "**Choisissez le backend avant d’analyser un dossier contenant des documents privés.**",
        "items": [
          "Backend : avec `graphify extract`, l’outil choisit selon la clé API trouvée et Ollama vient en dernier, selon le [README](https://github.com/Graphify-Labs/graphify). `--backend ollama` reste local.",
          "En tant que skill : avec `/graphify` dans un assistant, les documents vont au modèle de cet assistant.",
          "Journal : les questions sont écrites dans un fichier du dossier cache ; `GRAPHIFY_QUERY_LOG_DISABLE=1` le désactive.",
          "Nom du paquet : l’officiel est `graphifyy` ; les autres paquets `graphify*` ne sont pas affiliés, dit le README.",
          "Alternative : [Repomix](/fr/power-local-llm/repomix-review) pour simplement regrouper le code en un fichier."
        ],
        "note": "Toutes les indications ci-dessus proviennent des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "Qu’est-ce que Graphify ?",
        "content": [
          "**Graphify lit le code avec des analyseurs tree-sitter et relie appels, imports et héritages dans une quarantaine de langages.** Il n’utilise ni embeddings ni base vectorielle.",
          "Vous pouvez ensuite poser une question, suivre le chemin entre deux éléments ou faire expliquer un concept. Un serveur MCP local ouvre ce graphe à d’autres outils."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Obtenir l’outil",
        "content": [
          "**L’outil gratuit en ligne de commande demande Python et un installateur comme uv ou pipx.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Ligne de commande",
            "Détails": "`uv tool install graphifyy` + `graphify install` (Python 3.11.5 à 3.14)"
          },
          {
            "Option": "Serveur MCP local",
            "Détails": "`uv tool install \"graphifyy[mcp]\"`, puis `graphify-mcp`"
          },
          {
            "Option": "Prix du CLI",
            "Détails": "Gratuit sous Apache-2.0"
          },
          {
            "Option": "Service hébergé",
            "Détails": "Gratuit pour une personne avec 3 dépôts ; Pro $15 par mois ou $120 par an ([tarifs](https://graphify.com/pricing))"
          },
          {
            "Option": "Site web",
            "Détails": "[graphify.com](https://graphify.com)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "Option": "Code source",
            "Détails": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "Un terminal est nécessaire. Prix en dollars US ; les prix en France peuvent varier."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Le README indique des prérequis logiciels, pas de mémoire minimale.**"
        ],
        "items": [
          "**Python :** 3.11.5 à 3.14.",
          "**Installation :** uv ou pipx, depuis un terminal.",
          "**Modèles locaux :** un backend Ollama demande en plus la mémoire du modèle choisi."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Graphify",
        "content": [
          "**Les étapes suivent le démarrage rapide du README.**"
        ],
        "numberedItems": [
          "Vérifiez Python 3.11.5 à 3.14 et uv ou pipx.",
          "Installez avec `uv tool install graphifyy` ou `pipx install graphifyy`.",
          "Enregistrez la compétence avec `graphify install` ; pour Codex ajoutez `--platform codex`.",
          "Dans l’assistant, tapez `/graphify .` pour construire le graphe du dossier.",
          "Ouvrez le rapport et le graphe HTML, puis posez une première question."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Le code ne demande aucun modèle ; les autres fichiers peuvent passer par Ollama chez vous.**"
        ],
        "items": [
          "**Ollama :** passez `--backend ollama` ou définissez `GRAPHIFY_BACKEND=ollama`.",
          "**Code seul :** `--code-only` ignore documents et images.",
          "**Autres backends :** le README cite aussi des fournisseurs hébergés comme Gemini, Claude et OpenAI."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README et des notes de sécurité.**"
        ],
        "items": [
          "**Assistants.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot et d’autres.",
          "**Au-delà du code.** Documents, PDF, images, vidéo et audio via une passe avec modèle.",
          "**Exclusions.** Il respecte `.gitignore` et son propre fichier d’exclusion.",
          "**Télémétrie.** Le README indique qu’il n’y en a aucune dans l’outil.",
          "**Sécurité.** Selon le fichier de sécurité, il n’exécute pas le code de vos fichiers."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Expliquer un concept :** `graphify explain \"APIRouter\"`.",
          "**Suivre un lien :** `graphify path \"FastAPI\" \"ModelField\"`.",
          "**Poser une question :** `graphify query \"<question>\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mauvais nom de paquet :** le paquet officiel est `graphifyy`, avec deux y.",
          "**Commande introuvable :** le README conseille `uv tool update-shell` puis un nouveau terminal.",
          "**Backend automatique :** avec une clé API de fournisseur, `graphify extract` peut le choisir avant Ollama.",
          "**Syntaxe Codex :** appelez la compétence avec `$graphify`, pas `/graphify`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le README, l’outil en ligne de commande garde le code sur votre machine.** Le sort des autres fichiers dépend du backend ; l’option Kimi les envoie vers des serveurs en Chine.",
          "Le service hébergé diffère : la [politique de confidentialité](https://graphify.com/privacy) indique que code et contenus vont à OpenAI et Anthropic pour produire les résultats, sans entraînement."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[Repomix](/fr/power-local-llm/repomix-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Regroupe un dépôt en un fichier ; pas de graphe"
          },
          {
            "Outil": "[Cognee](/fr/power-local-llm/cognee-review)",
            "Plateformes": "Docker",
            "Licence": "Apache-2.0",
            "Différence principale": "Moteur de mémoire qui construit des graphes pour les agents"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une clé API pour du code seul ?",
            "a": "Non. Selon le README, un dossier de code tourne hors ligne et `--code-only` ignore les autres fichiers d’un dossier mixte."
          },
          {
            "q": "Le site concerne-t-il le service ou l’outil ?",
            "a": "Les deux : il vend le service hébergé et renvoie au dépôt open source."
          },
          {
            "q": "Le service hébergé est-il certifié ?",
            "a": "L’éditeur indique que son audit SOC 2 Type II est en cours."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Graphify convient aux développeurs qui veulent qu’un assistant comprenne les liens d’un projet. L’analyse du code est locale ; choisissez un backend avant d’ajouter des documents et évitez les offres hébergées si le code ne doit atteindre aucun tiers. Les benchmarks des pages du projet sont ceux de l’éditeur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify) — installation, backends, confidentialité",
          "[graphify.com](https://graphify.com) — présentation du produit",
          "[Pricing](https://graphify.com/pricing) — offres",
          "[Privacy](https://graphify.com/privacy) — traitement des données du service",
          "[Terms](https://graphify.com/terms) — droit applicable",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md) — modèle de sécurité local",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — version 0.9.139"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Repomix](/fr/power-local-llm/repomix-review) — préparer du code pour un modèle.",
          "[Cognee](/fr/power-local-llm/cognee-review) — mémoire en graphe pour agents.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify Review: grafo local de código para tu IA",
    "seoTitle": "Graphify Review: grafo local de código para tu IA",
    "intro": "Graphify, de Graphify Labs, convierte un proyecto de código en un grafo de conocimiento que los asistentes pueden consultar. La herramienta de línea de comandos es Apache-2.0 y analiza el código en tu equipo.",
    "metaDescription": "Graphify Review: convierte un proyecto en un grafo que tu asistente de IA consulta, con el código analizado en tu equipo. Instalación, backends y errores.",
    "twitterDescription": "Graphify Review: grafo de código consultable para Claude Code, Codex y otros, analizado en local. Instalación y backend Ollama.",
    "audience": "Desarrolladores con asistentes de código que quieren contexto del proyecto y necesitan saber qué archivos salen del equipo.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify opiniones",
    "targetKeywords": [
      "graphify opiniones",
      "graphify ollama",
      "graphify privacidad",
      "grafo de conocimiento código",
      "instalar graphifyy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Graphify convierte un proyecto de código en un grafo que tu asistente de IA puede consultar y, según su README, analiza el código en tu equipo con tree-sitter, en unos 40 lenguajes, sin enviarlo a un modelo de lenguaje.** Documentos, PDF e imágenes los lee un modelo; con `graphify extract --backend ollama` se quedan en local, mientras que el skill `/graphify` dentro de un asistente los envía al modelo de ese asistente.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Graphify funcionar totalmente en local?",
        "answer": "Sí para el código: según el README, Graphify lo analiza en tu equipo y crea un grafo que el asistente consulta. Los demás archivos también se quedan en local con `graphify extract` y Ollama como backend (el skill `/graphify` usa el modelo de tu asistente), y un ajuste desactiva todos los modelos.",
        "bullets": [
          "Versión 0.9.139, publicada el 30 de diciembre de 2026.",
          "El paquete se llama graphifyy, con dos y.",
          "Un servicio alojado aparte ofrece planes gratuitos y de pago."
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
        "label": "Antes de instalar Graphify",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Graphify?",
        "anchor": "what-is-graphify"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Cómo instalar Graphify",
        "anchor": "setup"
      },
      {
        "label": "Modelos locales",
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
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "Graphify relaciona archivos en un grafo que tú o un asistente consultáis en vez de buscar texto."
          },
          {
            "type": "plain-terms",
            "text": "Lo ejecutas en la carpeta del proyecto, dibuja las conexiones entre funciones, archivos y notas, y tu asistente pregunta a ese mapa."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.9.139 salió en GitHub el 30 de diciembre de 2026.",
          "Salida: página HTML interactiva, informe y grafo JSON.",
          "Cada enlace se marca como leído en la fuente o inferido.",
          "Fabricante: Graphify Labs; sus condiciones se rigen por la ley de Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la documentación y el código del proyecto; no probado en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Graphify",
        "content": "**Elige el backend antes de analizar una carpeta con documentos privados.**",
        "items": [
          "Backend: con `graphify extract` la herramienta elige según la clave de API que encuentra, y Ollama queda al final, según el [README](https://github.com/Graphify-Labs/graphify). Usa `--backend ollama` para quedarte en local.",
          "Como skill: con `/graphify` dentro de un asistente, los documentos van al modelo de ese asistente.",
          "Registro: las preguntas se guardan en un archivo de la carpeta caché; `GRAPHIFY_QUERY_LOG_DISABLE=1` lo desactiva.",
          "Nombre del paquete: el oficial es `graphifyy`; según el README, otros paquetes `graphify*` no están afiliados.",
          "Alternativa: [Repomix](/es/power-local-llm/repomix-review) si solo quieres empaquetar el código en un archivo."
        ],
        "note": "Todo lo anterior procede de las páginas citadas en Fuentes."
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "¿Qué es Graphify?",
        "content": [
          "**Graphify lee el código con analizadores tree-sitter y conecta llamadas, importaciones y herencia en unos 40 lenguajes.** No usa embeddings ni base vectorial.",
          "Después puedes preguntar, seguir el camino entre dos elementos o pedir que explique un concepto. Un servidor MCP local ofrece el grafo a otras herramientas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo conseguirlo",
        "content": [
          "**La herramienta gratuita de línea de comandos necesita Python y un instalador como uv o pipx.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Línea de comandos",
            "Detalles": "`uv tool install graphifyy` + `graphify install` (Python 3.11.5 a 3.14)"
          },
          {
            "Opción": "Servidor MCP local",
            "Detalles": "`uv tool install \"graphifyy[mcp]\"` y luego `graphify-mcp`"
          },
          {
            "Opción": "Precio del CLI",
            "Detalles": "Gratis bajo Apache-2.0"
          },
          {
            "Opción": "Servicio alojado",
            "Detalles": "Gratis para una persona con 3 repositorios; Pro $15 al mes o $120 al año ([precios](https://graphify.com/pricing))"
          },
          {
            "Opción": "Sitio web",
            "Detalles": "[graphify.com](https://graphify.com)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "Hace falta una terminal. Los precios en tu país pueden variar según impuestos locales."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**El README indica requisitos de software, no una memoria mínima.**"
        ],
        "items": [
          "**Python:** de 3.11.5 a 3.14.",
          "**Instalador:** uv o pipx, desde un terminal.",
          "**Modelos locales:** un backend Ollama necesita además memoria para el modelo elegido."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Graphify",
        "content": [
          "**Los pasos siguen el inicio rápido del README.**"
        ],
        "numberedItems": [
          "Comprueba Python 3.11.5 a 3.14 y uv o pipx.",
          "Instala con `uv tool install graphifyy` o `pipx install graphifyy`.",
          "Registra la habilidad con `graphify install`; para Codex añade `--platform codex`.",
          "En tu asistente escribe `/graphify .` para crear el grafo de la carpeta.",
          "Abre el informe y el grafo HTML y haz tu primera pregunta."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**El código no necesita modelo; los demás archivos pueden ir a Ollama en tu equipo.**"
        ],
        "items": [
          "**Ollama:** usa `--backend ollama` o define `GRAPHIFY_BACKEND=ollama`.",
          "**Solo código:** `--code-only` omite documentos e imágenes.",
          "**Otros backends:** el README también cita proveedores alojados como Gemini, Claude y OpenAI."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Proceden del README y las notas de seguridad.**"
        ],
        "items": [
          "**Asistentes.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot y otros.",
          "**Más que código.** Documentos, PDF, imágenes, vídeo y audio con una pasada basada en modelo.",
          "**Exclusiones.** Respeta `.gitignore` y su propio archivo de exclusión.",
          "**Telemetría.** El README afirma que la herramienta no tiene.",
          "**Seguridad.** El archivo de seguridad dice que no ejecuta código de tus archivos."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Explicar un concepto:** `graphify explain \"APIRouter\"`.",
          "**Seguir una conexión:** `graphify path \"FastAPI\" \"ModelField\"`.",
          "**Hacer una pregunta:** `graphify query \"<pregunta>\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Nombre de paquete erróneo:** el oficial es `graphifyy`, con dos y.",
          "**Comando no encontrado:** el README sugiere `uv tool update-shell` y un terminal nuevo.",
          "**Backend automático:** con una clave de API de un proveedor, `graphify extract` puede elegirlo antes que Ollama.",
          "**Sintaxis en Codex:** llama a la habilidad con `$graphify`, no con `/graphify`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el README, la herramienta de línea de comandos mantiene el código en tu equipo.** Lo que pasa con otros archivos depende del backend; la opción Kimi los envía a servidores en China.",
          "El servicio alojado es distinto: la [política de privacidad](https://graphify.com/privacy) dice que código y contenido van a OpenAI y Anthropic para producir resultados y no se usan para entrenar."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Herramienta": "[Repomix](/es/power-local-llm/repomix-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia clave": "Empaqueta un repositorio en un archivo; sin grafo"
          },
          {
            "Herramienta": "[Cognee](/es/power-local-llm/cognee-review)",
            "Plataformas": "Docker",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Motor de memoria que construye grafos para agentes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una clave de API solo para código?",
            "a": "No. Según el README, una carpeta solo con código funciona sin conexión y `--code-only` omite los demás archivos en una mixta."
          },
          {
            "q": "¿La web es del servicio o de la herramienta?",
            "a": "De ambos: vende el servicio alojado y enlaza el repositorio abierto."
          },
          {
            "q": "¿Está certificado el servicio alojado?",
            "a": "El fabricante dice que su auditoría SOC 2 Type II sigue en curso."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Graphify encaja con quien quiere que un asistente entienda cómo se conecta un proyecto. El análisis del código es local; elige backend antes de añadir documentos y evita los planes alojados si el código no debe llegar a terceros. Las cifras de rendimiento de sus páginas son del fabricante."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify) — instalación, backends, privacidad",
          "[graphify.com](https://graphify.com) — descripción del producto",
          "[Pricing](https://graphify.com/pricing) — planes",
          "[Privacy](https://graphify.com/privacy) — datos en el servicio",
          "[Terms](https://graphify.com/terms) — ley aplicable",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md) — modelo de seguridad local",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — versión 0.9.139"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Repomix](/es/power-local-llm/repomix-review) — empaquetar código para un modelo.",
          "[Cognee](/es/power-local-llm/cognee-review) — memoria en grafo para agentes.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify Review: grafo local de código para sua IA",
    "seoTitle": "Graphify Review: grafo local de código para sua IA",
    "intro": "O Graphify, da Graphify Labs, transforma uma base de código em um grafo de conhecimento que assistentes podem consultar. A ferramenta de linha de comando é Apache-2.0 e analisa o código no seu computador.",
    "metaDescription": "Graphify Review: transforme um projeto em um grafo que seu assistente de IA consulta, com o código analisado no seu computador. Instalação e backends.",
    "twitterDescription": "Graphify Review: grafo de código consultável para Claude Code, Codex e outros, analisado localmente. Instalação e backend Ollama.",
    "audience": "Desenvolvedores com assistentes de código que querem contexto do projeto e precisam saber quais arquivos saem do computador.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify análise",
    "targetKeywords": [
      "graphify análise",
      "graphify ollama",
      "graphify privacidade",
      "grafo de conhecimento de código",
      "instalar graphifyy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O Graphify transforma uma base de código em um grafo que seu assistente de IA consulta e, segundo o README, analisa o código no seu computador com tree-sitter, em cerca de 40 linguagens, sem enviá-lo a um modelo de linguagem.** Documentos, PDFs e imagens são lidos por um modelo; com `graphify extract --backend ollama` eles ficam locais, enquanto o skill `/graphify` dentro de um assistente os envia ao modelo desse assistente.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Graphify pode rodar totalmente local?",
        "answer": "Sim para o código: segundo o README, o Graphify o analisa no seu computador e cria um grafo que o assistente consulta. Os outros arquivos também ficam locais com `graphify extract` e o Ollama como backend (o skill `/graphify` usa o modelo do seu assistente), e um ajuste desliga todos os modelos.",
        "bullets": [
          "Versão 0.9.139, lançada em 30 de dezembro de 2026.",
          "O pacote se chama graphifyy, com dois y.",
          "Um serviço hospedado à parte tem plano gratuito e pagos."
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
        "label": "Antes de instalar o Graphify",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Graphify?",
        "anchor": "what-is-graphify"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Como instalar o Graphify",
        "anchor": "setup"
      },
      {
        "label": "Modelos locais",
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
            "text": "O Graphify liga arquivos e relações em um grafo que você ou um assistente consultam em vez de procurar texto."
          },
          {
            "type": "plain-terms",
            "text": "Você o executa na pasta do projeto, ele desenha as ligações entre funções, arquivos e notas, e seu assistente pergunta a esse mapa."
          }
        ],
        "items": [
          "Manutenção: a versão 0.9.139 saiu no GitHub em 30 de dezembro de 2026.",
          "Saída: página HTML interativa, relatório e grafo JSON.",
          "Cada ligação é marcada como lida na fonte ou inferida.",
          "Fabricante: Graphify Labs; os termos seguem a lei de Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado na documentação e no código do projeto; não testado na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Graphify",
        "content": "**Defina o backend antes de processar uma pasta com documentos privados.**",
        "items": [
          "Backend: no `graphify extract`, a ferramenta escolhe pela chave de API encontrada, e o Ollama fica por último, segundo o [README](https://github.com/Graphify-Labs/graphify). Use `--backend ollama` para ficar local.",
          "Como skill: com `/graphify` dentro de um assistente, os documentos vão para o modelo desse assistente.",
          "Registro: as perguntas são gravadas em um arquivo na pasta de cache; `GRAPHIFY_QUERY_LOG_DISABLE=1` desliga.",
          "Nome do pacote: o oficial é `graphifyy`; segundo o README, outros pacotes `graphify*` não são afiliados.",
          "Alternativa: [Repomix](/pt/power-local-llm/repomix-review) se você só quer juntar o código em um arquivo."
        ],
        "note": "Tudo o que está acima vem das páginas listadas em Fontes."
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "O que é o Graphify?",
        "content": [
          "**O Graphify lê o código com analisadores tree-sitter e conecta chamadas, importações e herança em cerca de 40 linguagens.** Não usa embeddings nem banco vetorial.",
          "Depois você pergunta, rastreia o caminho entre dois elementos ou pede a explicação de um conceito. Um servidor MCP local oferece o grafo a outras ferramentas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**A ferramenta gratuita de linha de comando precisa de Python e de um instalador como uv ou pipx.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Linha de comando",
            "Detalhes": "`uv tool install graphifyy` + `graphify install` (Python 3.11.5 a 3.14)"
          },
          {
            "Opção": "Servidor MCP local",
            "Detalhes": "`uv tool install \"graphifyy[mcp]\"` e depois `graphify-mcp`"
          },
          {
            "Opção": "Preço do CLI",
            "Detalhes": "Grátis sob Apache-2.0"
          },
          {
            "Opção": "Serviço hospedado",
            "Detalhes": "Grátis para uma pessoa com 3 repositórios; Pro $15 por mês ou $120 por ano ([preços](https://graphify.com/pricing))"
          },
          {
            "Opção": "Site",
            "Detalhes": "[graphify.com](https://graphify.com)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "É preciso usar o terminal. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O README informa requisitos de software, não uma memória mínima.**"
        ],
        "items": [
          "**Python:** 3.11.5 a 3.14.",
          "**Instalador:** uv ou pipx, pelo terminal.",
          "**Modelos locais:** um backend Ollama exige também memória para o modelo escolhido."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Graphify",
        "content": [
          "**Os passos seguem o início rápido do README.**"
        ],
        "numberedItems": [
          "Confira Python 3.11.5 a 3.14 e uv ou pipx.",
          "Instale com `uv tool install graphifyy` ou `pipx install graphifyy`.",
          "Registre a habilidade com `graphify install`; para o Codex, acrescente `--platform codex`.",
          "No assistente, digite `/graphify .` para montar o grafo da pasta.",
          "Abra o relatório e o grafo HTML e faça a primeira pergunta."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**O código não precisa de modelo; outros arquivos podem ir para o Ollama no seu computador.**"
        ],
        "items": [
          "**Ollama:** use `--backend ollama` ou defina `GRAPHIFY_BACKEND=ollama`.",
          "**Só código:** `--code-only` ignora documentos e imagens.",
          "**Outros backends:** o README também cita provedores hospedados como Gemini, Claude e OpenAI."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Vêm do README e das notas de segurança.**"
        ],
        "items": [
          "**Assistentes.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot e outros.",
          "**Além do código.** Documentos, PDFs, imagens, vídeo e áudio por uma passagem com modelo.",
          "**Exclusões.** Respeita o `.gitignore` e um arquivo próprio.",
          "**Telemetria.** O README afirma que a ferramenta não tem.",
          "**Segurança.** O arquivo de segurança diz que ele não executa o código dos seus arquivos."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Explicar um conceito:** `graphify explain \"APIRouter\"`.",
          "**Seguir uma ligação:** `graphify path \"FastAPI\" \"ModelField\"`.",
          "**Fazer uma pergunta:** `graphify query \"<pergunta>\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Nome de pacote errado:** o oficial é `graphifyy`, com dois y.",
          "**Comando não encontrado:** o README sugere `uv tool update-shell` e um novo terminal.",
          "**Backend automático:** com uma chave de API de um provedor, `graphify extract` pode escolhê-lo antes do Ollama.",
          "**Sintaxe no Codex:** chame a habilidade com `$graphify`, não `/graphify`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o README, a ferramenta de linha de comando mantém o código no seu computador.** O destino dos outros arquivos depende do backend; a opção Kimi os envia a servidores na China.",
          "O serviço hospedado é diferente: a [política de privacidade](https://graphify.com/privacy) diz que código e conteúdo vão à OpenAI e à Anthropic para gerar resultados, sem treinamento."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[Repomix](/pt/power-local-llm/repomix-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Junta um repositório em um arquivo; sem grafo"
          },
          {
            "Ferramenta": "[Cognee](/pt/power-local-llm/cognee-review)",
            "Plataformas": "Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Motor de memória que monta grafos para agentes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de chave de API só para código?",
            "a": "Não. Segundo o README, uma pasta só de código roda offline e `--code-only` ignora os outros arquivos em uma pasta mista."
          },
          {
            "q": "O site é do serviço ou da ferramenta?",
            "a": "Dos dois: ele vende o serviço hospedado e aponta para o repositório aberto."
          },
          {
            "q": "O serviço hospedado é certificado?",
            "a": "O fabricante diz que a auditoria SOC 2 Type II ainda está em andamento."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Graphify serve a quem quer que um assistente entenda as ligações de um projeto. A análise do código é local; escolha o backend antes de adicionar documentos e evite os planos hospedados se o código não puder chegar a terceiros. Os números de benchmark das páginas são do fabricante."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify) — instalação, backends, privacidade",
          "[graphify.com](https://graphify.com) — visão do produto",
          "[Pricing](https://graphify.com/pricing) — planos",
          "[Privacy](https://graphify.com/privacy) — dados no serviço",
          "[Terms](https://graphify.com/terms) — lei aplicável",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md) — modelo de segurança local",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — versão 0.9.139"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Repomix](/pt/power-local-llm/repomix-review) — empacotar código para um modelo.",
          "[Cognee](/pt/power-local-llm/cognee-review) — memória em grafo para agentes.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphifyレビュー：AI向けローカルコードグラフ",
    "seoTitle": "Graphifyレビュー：AI向けローカルコードグラフ",
    "intro": "GraphifyはGraphify Labsのツールで、コードベースをコーディングアシスタントが検索できる知識グラフに変換します。コマンドライン版はApache-2.0で、コードの解析は手元の端末で行います。",
    "metaDescription": "Graphifyレビュー。コードを手元の端末で解析し、AIアシスタントが検索できる知識グラフにします。導入手順、バックエンド、よくある間違いを解説します。",
    "twitterDescription": "Graphifyレビュー。Claude CodeやCodexが検索できるコードグラフを端末内で作成。導入手順とOllama設定。",
    "audience": "コーディングアシスタントにプロジェクトの文脈を与えたい一方で、どのファイルが外に出るかを把握したい開発者。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify レビュー",
    "targetKeywords": [
      "graphify レビュー",
      "graphify ollama",
      "graphify プライバシー",
      "コード 知識グラフ",
      "graphifyy インストール"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Graphifyはコードベースを、AIアシスタントが検索できるグラフに変換します。READMEによると、コードはtree-sitterで手元の端末上で解析され（約40言語）、言語モデルには送られません。** 文書、PDF、画像はモデルが読み取るため、端末内に留めるには`graphify extract --backend ollama`を使います。アシスタント内の`/graphify`スキルでは、そのアシスタントのモデルに送られます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Graphifyは完全にローカルで動きますか？",
        "answer": "コードは可能です。READMEによれば、Graphifyは端末内で解析して、アシスタントが検索できるグラフを作ります。他のファイルも`graphify extract`でバックエンドをOllamaにすれば端末内に留まり（`/graphify`スキルはアシスタントのモデルを使います）、モデル利用を無効にする設定もあります。",
        "bullets": [
          "バージョン0.9.139（2026年12月30日公開）。",
          "パッケージ名はyが2つのgraphifyyです。",
          "別に無料と有料のホスト型サービスがあります。"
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
        "label": "Graphifyを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Graphifyとは",
        "anchor": "what-is-graphify"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Graphifyの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "Graphifyはファイルと関係をグラフにし、文字列検索の代わりに人やアシスタントが問い合わせます。"
          },
          {
            "type": "plain-terms",
            "text": "プロジェクトのフォルダーで実行すると、関数、ファイル、メモのつながりを描き、アシスタントがその地図に質問します。"
          }
        ],
        "items": [
          "保守状況：バージョン0.9.139が2026年12月30日にGitHubで公開されました。",
          "出力：対話型HTMLページ、レポート、JSONグラフ。",
          "各つながりは、ソースから読んだものか推定かが区別されます。",
          "開発元：Graphify Labs。規約の準拠法はデラウェア州法です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクトの文書とコードに基づきます。実機テストはしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Graphifyを入れる前に",
        "content": "**非公開文書を含むフォルダーを処理する前に、バックエンドを指定してください。**",
        "items": [
          "バックエンド：[README](https://github.com/Graphify-Labs/graphify)によると`graphify extract`は見つかったAPIキーで選び、Ollamaは優先順の最後です。`--backend ollama`で端末内に留まります。",
          "スキル利用：アシスタント内の`/graphify`では、文書はそのアシスタントのモデルに渡ります。",
          "問い合わせ記録：質問はキャッシュフォルダーのログに残ります。`GRAPHIFY_QUERY_LOG_DISABLE=1`で停止します。",
          "パッケージ名：公式は`graphifyy`で、READMEは他の`graphify*`は無関係としています。",
          "代替：コードを1ファイルにまとめるだけなら[Repomix](/ja/power-local-llm/repomix-review)。"
        ],
        "note": "上記の内容はすべて「情報源」に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "Graphifyとは",
        "content": [
          "**Graphifyはtree-sitterでコードを解析し、約40言語の呼び出し、インポート、継承を結びます。** 埋め込みやベクトルDBは使いません。",
          "質問する、2つの要素を結ぶ経路をたどる、概念を説明させる、といった使い方ができます。ローカルのMCPサーバーで他のツールにも提供できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**無料のコマンドライン版にはPythonと、uvやpipxなどのインストーラーが必要です。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "コマンドライン",
            "内容": "`uv tool install graphifyy` + `graphify install`（Python 3.11.5〜3.14）"
          },
          {
            "項目": "ローカルMCPサーバー",
            "内容": "`uv tool install \"graphifyy[mcp]\"`後に`graphify-mcp`"
          },
          {
            "項目": "CLIの価格",
            "内容": "Apache-2.0で無料"
          },
          {
            "項目": "ホスト型サービス",
            "内容": "1人・3リポジトリまで無料。Proは月$15または年$120（[料金](https://graphify.com/pricing)）"
          },
          {
            "項目": "公式サイト",
            "内容": "[graphify.com](https://graphify.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "端末の操作が必要です。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "content": [
          "**READMEが示すのはソフトウェア要件で、最小メモリの記載はありません。**"
        ],
        "items": [
          "**Python：** 3.11.5から3.14。",
          "**インストーラー：** uvまたはpipxをターミナルで使用。",
          "**ローカルモデル：** Ollamaを使う場合は、選ぶモデル分のメモリが別に必要です。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Graphifyの導入手順",
        "content": [
          "**手順はREADMEのクイックスタートに沿っています。**"
        ],
        "numberedItems": [
          "Python 3.11.5〜3.14と、uvまたはpipxを確認します。",
          "`uv tool install graphifyy`または`pipx install graphifyy`でインストールします。",
          "`graphify install`でスキルを登録します。Codexは`--platform codex`を付けます。",
          "アシスタントで`/graphify .`と入力し、プロジェクトのグラフを作ります。",
          "レポートとHTMLグラフを開き、最初の質問をします。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**コードにモデルは不要です。他のファイルは端末内のOllamaで処理できます。**"
        ],
        "items": [
          "**Ollama：** `--backend ollama`を付けるか`GRAPHIFY_BACKEND=ollama`を設定。",
          "**コードのみ：** `--code-only`で文書と画像を除外。",
          "**その他：** READMEにはGemini、Claude、OpenAIなどのクラウド事業者も挙げられています。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はREADMEとセキュリティ文書に基づきます。**"
        ],
        "items": [
          "**対応アシスタント。** Claude Code、Cursor、Codex、Gemini CLI、GitHub Copilotなど。",
          "**コード以外。** 文書、PDF、画像、動画、音声はモデルを使う処理で取り込みます。",
          "**除外設定。** `.gitignore`と専用の除外ファイルに従います。",
          "**テレメトリ。** READMEはツールに含まれないとしています。",
          "**安全性。** セキュリティ文書は、ソースファイルのコードを実行しないとしています。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**概念を説明：** `graphify explain \"APIRouter\"`。",
          "**つながりを追う：** `graphify path \"FastAPI\" \"ModelField\"`。",
          "**質問する：** `graphify query \"<質問>\"`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**パッケージ名：** 公式はyが2つの`graphifyy`です。",
          "**コマンドが見つからない：** READMEは`uv tool update-shell`と新しいターミナルを案内しています。",
          "**自動バックエンド：** 事業者のAPIキーがあると、`graphify extract`がOllamaより先にそれを選ぶ場合があります。",
          "**Codexの書式：** `/graphify`ではなく`$graphify`で呼び出します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**READMEによると、コマンドライン版はコードを端末内に保ちます。** 他のファイルの扱いはバックエンド次第で、Kimiを選ぶと中国のサーバーへ送られます。",
          "ホスト型は異なり、[プライバシーポリシー](https://graphify.com/privacy)は、結果の生成のためコードと内容をOpenAIとAnthropicに送り、学習には使わないとしています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Repomix](/ja/power-local-llm/repomix-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "リポジトリを1ファイルにまとめる（グラフなし）"
          },
          {
            "ツール": "[Cognee](/ja/power-local-llm/cognee-review)",
            "対応環境": "Docker",
            "ライセンス": "Apache-2.0",
            "主な違い": "エージェント向けに知識グラフを作る記憶エンジン"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "コードだけならAPIキーは必要ですか？",
            "a": "不要です。READMEによるとコードだけのフォルダーはオフラインで動き、混在フォルダーでは`--code-only`で他のファイルを省けます。"
          },
          {
            "q": "公式サイトはサービスとツールのどちらですか？",
            "a": "両方です。ホスト型サービスを販売し、オープンソースのリポジトリも案内しています。"
          },
          {
            "q": "ホスト型サービスは認証を取得していますか？",
            "a": "開発元はSOC 2 Type IIの監査が進行中としています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Graphifyは、アシスタントにコード全体のつながりを理解させたい開発者に向きます。コード解析はローカルですが、文書を加える前にバックエンドを決め、コードを第三者に渡せない場合はホスト型を避けてください。公式ページのベンチマークは開発元の数値です。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify)：導入、バックエンド、プライバシー",
          "[graphify.com](https://graphify.com)：製品概要",
          "[Pricing](https://graphify.com/pricing)：料金プラン",
          "[Privacy](https://graphify.com/privacy)：サービスでのデータ処理",
          "[Terms](https://graphify.com/terms)：準拠法",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md)：ローカルの安全設計",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases)：バージョン0.9.139"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Repomix](/ja/power-local-llm/repomix-review)：モデル向けにコードをまとめる。",
          "[Cognee](/ja/power-local-llm/cognee-review)：グラフ型のエージェント記憶。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — その他のローカルAIツール。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify 评测：给 AI 助手用的本地代码图谱",
    "seoTitle": "Graphify 评测：给 AI 助手用的本地代码图谱",
    "intro": "Graphify 出自 Graphify Labs，可把代码库变成编程助手能查询的知识图谱。开源命令行工具采用 Apache-2.0 许可，在你的设备上解析代码。",
    "metaDescription": "Graphify 评测：把代码库变成 AI 编程助手可以查询的知识图谱，代码在你自己的设备上解析。本文介绍安装步骤、硬件与环境要求、后端选择与常见错误。",
    "twitterDescription": "Graphify 评测：为 Claude Code、Codex 等助手生成可查询的代码图谱，本地解析。含安装与 Ollama 设置。",
    "audience": "使用编程助手、希望提供代码库上下文、同时想知道哪些文件会离开本机的开发者。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify 评测",
    "targetKeywords": [
      "graphify 评测",
      "graphify ollama",
      "graphify 隐私",
      "代码知识图谱",
      "graphifyy 安装"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Graphify 把代码库变成 AI 助手可以查询的图谱；README 称，代码由 tree-sitter 在你自己的设备上解析（约 40 种语言），不会发送给语言模型。** 文档、PDF 和图片由模型读取；使用 `graphify extract --backend ollama` 可让它们留在本地；在助手中使用 `/graphify` 技能时，它们会发给该助手的模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "Graphify 能完全在本地运行吗？",
        "answer": "代码可以：README 称 Graphify 在本机解析代码，生成助手可查询的图谱。用 `graphify extract` 并选 Ollama 后端时其他文件也留在本地（`/graphify` 技能使用助手的模型），另有设置可完全禁用模型后端。",
        "bullets": [
          "版本 0.9.139，发布于 2026年12月30日。",
          "安装包名为 graphifyy，末尾两个 y。",
          "另有包含免费和付费方案的托管服务。"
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
        "label": "安装 Graphify 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Graphify 是什么",
        "anchor": "what-is-graphify"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "如何安装 Graphify",
        "anchor": "setup"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "来源可证实的功能",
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
        "label": "数据流向与隐私",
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
            "text": "Graphify 把文件及其关系建成图谱，让你或助手直接查询，而不是搜索文本。"
          },
          {
            "type": "plain-terms",
            "text": "在项目文件夹中运行，它画出函数、文件和笔记之间的联系，你的助手向这张地图提问。"
          }
        ],
        "items": [
          "维护情况：0.9.139 版于 2026年12月30日在 GitHub 发布。",
          "输出：可交互的 HTML 页面、报告和 JSON 图谱。",
          "每条关系都标明是从源码读出还是推断所得。",
          "开发方：Graphify Labs，条款适用特拉华州法律。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据项目文档和代码撰写，未经上手测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Graphify 之前",
        "content": "**处理含私密文档的文件夹之前，先指定后端。**",
        "items": [
          "后端：[README](https://github.com/Graphify-Labs/graphify) 称运行 `graphify extract` 时按检测到的 API 密钥选择，Ollama 排在最后；用 `--backend ollama` 可留在本地。",
          "作为技能使用：在助手里运行 `/graphify` 时，文档会交给该助手所用的模型。",
          "查询日志：提问会写入缓存目录中的日志文件，`GRAPHIFY_QUERY_LOG_DISABLE=1` 可关闭。",
          "包名：官方包是 `graphifyy`，README 称其他 `graphify*` 包与项目无关。",
          "替代方案：只想把代码打包成一个文件，可看 [Repomix](/zh/power-local-llm/repomix-review)。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "Graphify 是什么",
        "content": [
          "**Graphify 用 tree-sitter 解析代码，连接约 40 种语言中的调用、导入和继承关系。** 它不使用嵌入向量或向量数据库。",
          "之后可以提问、追踪两个对象之间的路径，或让它解释某个概念。本地 MCP 服务器可把图谱提供给其他工具。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**免费的命令行工具需要 Python，以及 uv 或 pipx 等安装器。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "命令行工具",
            "说明": "`uv tool install graphifyy` + `graphify install`（Python 3.11.5 至 3.14）"
          },
          {
            "项目": "本地 MCP 服务器",
            "说明": "`uv tool install \"graphifyy[mcp]\"` 后运行 `graphify-mcp`"
          },
          {
            "项目": "命令行价格",
            "说明": "依 Apache-2.0 免费"
          },
          {
            "项目": "托管服务",
            "说明": "单人 3 个仓库免费；Pro 每月 $15 或每年 $120（[价格](https://graphify.com/pricing)）"
          },
          {
            "项目": "官网",
            "说明": "[graphify.com](https://graphify.com)"
          },
          {
            "项目": "隐私政策",
            "说明": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "需要使用终端。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**README 给出的是软件要求，没有写最低内存。**"
        ],
        "items": [
          "**Python：** 3.11.5 至 3.14。",
          "**安装工具：** 在终端中使用 uv 或 pipx。",
          "**本地模型：** 使用 Ollama 后端时，还需为所选模型预留内存。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Graphify",
        "content": [
          "**步骤依照 README 的快速开始。**"
        ],
        "numberedItems": [
          "确认 Python 3.11.5 至 3.14，以及 uv 或 pipx。",
          "用 `uv tool install graphifyy` 或 `pipx install graphifyy` 安装。",
          "用 `graphify install` 注册技能；Codex 加上 `--platform codex`。",
          "在助手中输入 `/graphify .`，为项目文件夹生成图谱。",
          "打开报告和 HTML 图谱，提出第一个问题。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**代码不需要模型；其他文件可以交给本机的 Ollama。**"
        ],
        "items": [
          "**Ollama：** 传入 `--backend ollama` 或设置 `GRAPHIFY_BACKEND=ollama`。",
          "**仅代码：** `--code-only` 跳过文档和图片。",
          "**其他后端：** README 还列出 Gemini、Claude、OpenAI 等云端服务。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自 README 和安全说明。**"
        ],
        "items": [
          "**支持的助手。** Claude Code、Cursor、Codex、Gemini CLI、GitHub Copilot 等。",
          "**不止代码。** 文档、PDF、图片、视频和音频通过基于模型的步骤处理。",
          "**排除规则。** 遵循 `.gitignore` 和专用忽略文件。",
          "**遥测。** README 称工具中没有。",
          "**安全。** 安全文件称不会执行你源文件中的代码。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**解释一个概念：** `graphify explain \"APIRouter\"`。",
          "**追踪一条关系：** `graphify path \"FastAPI\" \"ModelField\"`。",
          "**提问：** `graphify query \"<问题>\"`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**包名写错：** 官方包名是 `graphifyy`，两个 y。",
          "**找不到命令：** README 建议运行 `uv tool update-shell` 并新开终端。",
          "**自动选后端：** 设置了某家服务商的 API 密钥时，`graphify extract` 可能先于 Ollama 选它。",
          "**Codex 写法：** 用 `$graphify` 调用，而不是 `/graphify`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**README 称命令行工具把代码留在本机。** 其他文件的去向取决于后端；若选 Kimi，会发送到中国境内服务器。",
          "托管服务则不同：[隐私政策](https://graphify.com/privacy)称代码和内容会交给 OpenAI 和 Anthropic 生成结果，不用于训练。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Repomix](/zh/power-local-llm/repomix-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "把仓库打包成一个文件，不建图谱"
          },
          {
            "工具": "[Cognee](/zh/power-local-llm/cognee-review)",
            "平台": "Docker",
            "许可证": "Apache-2.0",
            "主要区别": "为智能体构建知识图谱的记忆引擎"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "只处理代码需要 API 密钥吗？",
            "a": "不需要。README 称纯代码文件夹可离线运行，混合文件夹可用 `--code-only` 跳过其他文件。"
          },
          {
            "q": "官网是服务还是工具？",
            "a": "两者都是：网站销售托管服务，同时指向开源仓库。"
          },
          {
            "q": "托管服务通过认证了吗？",
            "a": "开发方称 SOC 2 Type II 审计仍在进行中。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Graphify 适合想让助手理解代码库内部联系的开发者。代码解析在本地完成；添加文档前请先选定后端，若代码不能交给第三方，就不要使用托管方案。项目页面上的基准数据由开发方自行给出。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify)：安装、后端、隐私",
          "[graphify.com](https://graphify.com)：产品概览",
          "[Pricing](https://graphify.com/pricing)：价格方案",
          "[Privacy](https://graphify.com/privacy)：托管服务的数据处理",
          "[Terms](https://graphify.com/terms)：适用法律",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md)：本地安全模型",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases)：0.9.139 版本"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Repomix](/zh/power-local-llm/repomix-review)：为模型打包代码。",
          "[Cognee](/zh/power-local-llm/cognee-review)：面向智能体的图谱记忆。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Graphify: رسم محلي للشيفرة لمساعد ذكي",
    "seoTitle": "مراجعة Graphify: رسم محلي للشيفرة لمساعد ذكي",
    "intro": "يحوّل Graphify من Graphify Labs مشروع الشيفرة إلى رسم معرفي يستطيع مساعدو البرمجة الاستعلام منه. أداة سطر الأوامر مفتوحة بترخيص Apache-2.0 وتحلل الشيفرة على جهازك.",
    "metaDescription": "مراجعة Graphify: حوّل مشروع الشيفرة إلى رسم معرفي يستعلم منه مساعدك الذكي، مع تحليل الشيفرة على جهازك. التثبيت والخلفيات والأخطاء الشائعة.",
    "twitterDescription": "مراجعة Graphify: رسم للشيفرة يستعلم منه Claude Code وCodex وغيرهما، يُحلَّل محليًا. التثبيت وخلفية Ollama.",
    "audience": "المطورون الذين يستخدمون مساعدي البرمجة ويريدون سياق المشروع ومعرفة الملفات التي تغادر أجهزتهم.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة graphify",
    "targetKeywords": [
      "مراجعة graphify",
      "graphify ollama",
      "خصوصية graphify",
      "رسم معرفي للشيفرة",
      "تثبيت graphifyy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**يحوّل Graphify مشروع الشيفرة إلى رسم يستطيع مساعدك الذكي الاستعلام منه، ووفق README يحلّل الشيفرة على جهازك بأداة tree-sitter، بنحو 40 لغة، دون إرسالها إلى نموذج لغوي.** أما المستندات وملفات PDF والصور فيقرؤها نموذج؛ يُبقيها الأمر `graphify extract --backend ollama` محلية، أما مهارة `/graphify` داخل مساعد فترسلها إلى نموذج ذلك المساعد.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Graphify محليًا بالكامل؟",
        "answer": "نعم للشيفرة: وفق README يحلّلها Graphify على جهازك إلى رسم يستعلم منه المساعد. وتبقى الملفات الأخرى محلية أيضًا مع `graphify extract` واختيار Ollama خلفية (أما مهارة `/graphify` فتستخدم نموذج مساعدك)، ويوجد إعداد يعطّل النماذج كليًا.",
        "bullets": [
          "الإصدار 0.9.139 صدر في 30 ديسمبر 2026.",
          "اسم الحزمة graphifyy بحرفي y.",
          "توجد خدمة مستضافة منفصلة بخطط مجانية ومدفوعة."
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
        "label": "قبل تثبيت Graphify",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Graphify؟",
        "anchor": "what-is-graphify"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "كيفية تثبيت Graphify",
        "anchor": "setup"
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
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "يربط Graphify الملفات وعلاقاتها في رسم تستعلم منه أنت أو المساعد بدل البحث في النص."
          },
          {
            "type": "plain-terms",
            "text": "تشغله في مجلد المشروع فيرسم الروابط بين الدوال والملفات والملاحظات، ويسأل مساعدك هذه الخريطة."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.9.139 على GitHub في 30 ديسمبر 2026.",
          "المخرجات: صفحة HTML تفاعلية وتقرير ورسم JSON.",
          "تُعلَّم كل صلة بأنها مقروءة من المصدر أو مستنتجة.",
          "الشركة: Graphify Labs، وتخضع الشروط لقانون ديلاوير."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "المعلومات مستمدة من وثائق المشروع وشيفرته، ولم تُختبر الأداة عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Graphify",
        "content": "**حدد الخلفية قبل معالجة مجلد يحوي مستندات خاصة.**",
        "items": [
          "الخلفية: عند تشغيل `graphify extract` تختار الأداة حسب مفتاح API الموجود، وOllama آخر الترتيب وفق [README](https://github.com/Graphify-Labs/graphify). استخدم `--backend ollama` للبقاء محليًا.",
          "كمهارة: عند استخدام `/graphify` داخل مساعد تذهب المستندات إلى نموذج ذلك المساعد.",
          "سجل الاستعلامات: تُكتب الأسئلة في ملف داخل مجلد الذاكرة المؤقتة، ويوقفه `GRAPHIFY_QUERY_LOG_DISABLE=1`.",
          "اسم الحزمة: الرسمية `graphifyy`، ويقول README إن حزم `graphify*` الأخرى غير تابعة للمشروع.",
          "البديل: [Repomix](/ar/power-local-llm/repomix-review) إن أردت فقط جمع الشيفرة في ملف واحد."
        ],
        "note": "كل ما ورد أعلاه مأخوذ من الصفحات المذكورة في المصادر."
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "ما هو Graphify؟",
        "content": [
          "**يقرأ Graphify الشيفرة بمحللات tree-sitter ويربط الاستدعاءات والاستيراد والوراثة في نحو 40 لغة.** ولا يستخدم تضمينات أو قاعدة متجهات.",
          "يمكنك بعدها طرح سؤال أو تتبع المسار بين عنصرين أو شرح مفهوم. ويتيح خادم MCP محلي الرسم لأدوات أخرى."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "طريقة الحصول عليه",
        "content": [
          "**تحتاج أداة سطر الأوامر المجانية إلى Python ومثبّت مثل uv أو pipx.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "سطر الأوامر",
            "التفاصيل": "`uv tool install graphifyy` + `graphify install` (Python من 3.11.5 إلى 3.14)"
          },
          {
            "الخيار": "خادم MCP محلي",
            "التفاصيل": "`uv tool install \"graphifyy[mcp]\"` ثم `graphify-mcp`"
          },
          {
            "الخيار": "سعر الأداة",
            "التفاصيل": "مجانية بترخيص Apache-2.0"
          },
          {
            "الخيار": "الخدمة المستضافة",
            "التفاصيل": "مجانية لمطور واحد و3 مستودعات، وPro بسعر $15 شهريًا أو $120 سنويًا ([الأسعار](https://graphify.com/pricing))"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[graphify.com](https://graphify.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "يلزم استخدام الطرفية."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**يذكر README متطلبات برمجية، لا حدًا أدنى للذاكرة.**"
        ],
        "items": [
          "**Python:** من 3.11.5 إلى 3.14.",
          "**أداة التثبيت:** uv أو pipx من الطرفية.",
          "**النماذج المحلية:** خلفية Ollama تحتاج أيضًا ذاكرة للنموذج الذي تختاره."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت Graphify",
        "content": [
          "**تتبع الخطوات البدء السريع في README.**"
        ],
        "numberedItems": [
          "تأكد من Python 3.11.5 إلى 3.14 ومن uv أو pipx.",
          "ثبّت بالأمر `uv tool install graphifyy` أو `pipx install graphifyy`.",
          "سجّل المهارة بالأمر `graphify install`، ولـ Codex أضف `--platform codex`.",
          "في المساعد اكتب `/graphify .` لبناء رسم مجلد المشروع.",
          "افتح التقرير والرسم بصيغة HTML ثم اطرح سؤالك الأول."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**الشيفرة لا تحتاج نموذجًا، ويمكن إرسال الملفات الأخرى إلى Ollama على جهازك.**"
        ],
        "items": [
          "**Ollama:** مرّر `--backend ollama` أو اضبط `GRAPHIFY_BACKEND=ollama`.",
          "**الشيفرة فقط:** الخيار `--code-only` يتجاوز المستندات والصور.",
          "**خلفيات أخرى:** يذكر README أيضًا مزودين مستضافين مثل Gemini وClaude وOpenAI."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**مستمدة من README وملاحظات الأمان.**"
        ],
        "items": [
          "**المساعدون.** Claude Code وCursor وCodex وGemini CLI وGitHub Copilot وغيرها.",
          "**أبعد من الشيفرة.** المستندات وPDF والصور والفيديو والصوت عبر مرحلة تعتمد على نموذج.",
          "**الاستثناءات.** يلتزم بملف `.gitignore` وملف تجاهل خاص.",
          "**القياس عن بعد.** يقول README إنه غير موجود في الأداة.",
          "**الأمان.** يذكر ملف الأمان أنها لا تنفذ الشيفرة من ملفاتك."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**شرح مفهوم:** `graphify explain \"APIRouter\"`.",
          "**تتبع صلة:** `graphify path \"FastAPI\" \"ModelField\"`.",
          "**طرح سؤال:** `graphify query \"<السؤال>\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**اسم حزمة خاطئ:** الحزمة الرسمية `graphifyy` بحرفي y.",
          "**الأمر غير موجود:** يقترح README الأمر `uv tool update-shell` ثم طرفية جديدة.",
          "**الخلفية التلقائية:** عند وجود مفتاح API لمزود ما قد يختاره `graphify extract` قبل Ollama.",
          "**صيغة Codex:** استدعِ المهارة بـ `$graphify` لا `/graphify`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وفق README تُبقي أداة سطر الأوامر الشيفرة على جهازك.** ومصير الملفات الأخرى يتوقف على الخلفية، وخيار Kimi يرسلها إلى خوادم في الصين.",
          "أما الخدمة المستضافة فمختلفة: تقول [سياسة الخصوصية](https://graphify.com/privacy) إن الشيفرة والمحتوى يذهبان إلى OpenAI وAnthropic لإنتاج النتائج دون استخدامهما للتدريب."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[Repomix](/ar/power-local-llm/repomix-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "يجمع المستودع في ملف واحد دون رسم"
          },
          {
            "الأداة": "[Cognee](/ar/power-local-llm/cognee-review)",
            "المنصات": "Docker",
            "الترخيص": "Apache-2.0",
            "الفرق الأساسي": "محرك ذاكرة يبني رسومًا معرفية للوكلاء"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج مفتاح API للشيفرة وحدها؟",
            "a": "لا. وفق README يعمل مجلد الشيفرة دون اتصال، ويتجاوز `--code-only` الملفات الأخرى في المجلد المختلط."
          },
          {
            "q": "هل الموقع للخدمة أم للأداة؟",
            "a": "لكليهما: يبيع الخدمة المستضافة ويشير إلى المستودع المفتوح."
          },
          {
            "q": "هل الخدمة المستضافة معتمدة؟",
            "a": "تقول الشركة إن تدقيق SOC 2 Type II ما زال جاريًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Graphify من يريد أن يفهم مساعده كيف تترابط أجزاء المشروع. تحليل الشيفرة محلي، لكن حدد الخلفية قبل إضافة المستندات وتجنب الخطط المستضافة إن كان ممنوعًا أن تصل الشيفرة إلى طرف ثالث. وأرقام القياس في صفحات المشروع من الشركة نفسها."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify) — التثبيت والخلفيات والخصوصية",
          "[graphify.com](https://graphify.com) — نظرة على المنتج",
          "[Pricing](https://graphify.com/pricing) — الخطط",
          "[Privacy](https://graphify.com/privacy) — معالجة البيانات في الخدمة",
          "[Terms](https://graphify.com/terms) — القانون الحاكم",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md) — نموذج الأمان المحلي",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — الإصدار 0.9.139"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Repomix](/ar/power-local-llm/repomix-review) — تجهيز الشيفرة للنموذج.",
          "[Cognee](/ar/power-local-llm/cognee-review) — ذاكرة رسومية للوكلاء.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify 리뷰: AI 도우미용 로컬 코드 그래프",
    "seoTitle": "Graphify 리뷰: AI 도우미용 로컬 코드 그래프",
    "intro": "Graphify는 Graphify Labs의 도구로, 코드베이스를 코딩 어시스턴트가 조회할 수 있는 지식 그래프로 바꿉니다. 명령줄 도구는 Apache-2.0이며 코드는 내 컴퓨터에서 분석합니다.",
    "metaDescription": "Graphify 리뷰: 코드베이스를 AI 코딩 어시스턴트가 조회하는 지식 그래프로 바꾸며, 코드는 내 컴퓨터에서 분석합니다. 설치, 백엔드, 흔한 실수를 정리했습니다.",
    "twitterDescription": "Graphify 리뷰: Claude Code, Codex 등이 조회하는 코드 그래프를 로컬에서 생성합니다. 설치 방법과 Ollama 설정.",
    "audience": "코딩 어시스턴트에 프로젝트 맥락을 주면서 어떤 파일이 컴퓨터를 벗어나는지 알고 싶은 개발자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify 리뷰",
    "targetKeywords": [
      "graphify 리뷰",
      "graphify ollama",
      "graphify 개인정보",
      "코드 지식 그래프",
      "graphifyy 설치"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Graphify는 코드베이스를 AI 어시스턴트가 조회할 수 있는 그래프로 바꾸며, README에 따르면 코드는 약 40개 언어를 tree-sitter로 내 컴퓨터에서 분석하고 언어 모델에 보내지 않습니다.** 문서, PDF, 이미지는 모델이 읽으므로 로컬에 두려면 `graphify extract --backend ollama`를 사용하십시오. 어시스턴트 안의 `/graphify` 스킬은 해당 어시스턴트의 모델로 보냅니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Graphify는 완전히 로컬에서 실행됩니까?",
        "answer": "코드는 가능합니다. README에 따르면 Graphify가 내 컴퓨터에서 분석해 어시스턴트가 조회하는 그래프를 만듭니다. `graphify extract`에서 백엔드를 Ollama로 하면 다른 파일도 로컬에 남고(`/graphify` 스킬은 어시스턴트의 모델을 사용), 모델 백엔드를 아예 끄는 설정도 있습니다.",
        "bullets": [
          "버전 0.9.139, 2026년 12월 30일 공개.",
          "패키지 이름은 y가 두 개인 graphifyy입니다.",
          "무료와 유료 요금제가 있는 호스팅 서비스가 따로 있습니다."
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
        "label": "Graphify 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Graphify이란",
        "anchor": "what-is-graphify"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Graphify 설치 방법",
        "anchor": "setup"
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
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "Graphify는 파일과 관계를 그래프로 만들어 글자 검색 대신 사람이나 어시스턴트가 질의합니다."
          },
          {
            "type": "plain-terms",
            "text": "프로젝트 폴더에서 실행하면 함수, 파일, 메모의 연결을 그리고 어시스턴트가 그 지도에 묻습니다."
          }
        ],
        "items": [
          "유지 관리: 버전 0.9.139가 2026년 12월 30일 GitHub에 공개되었습니다.",
          "출력: 대화형 HTML 페이지, 보고서, JSON 그래프.",
          "각 연결은 소스에서 읽은 것인지 추론인지 표시됩니다.",
          "개발사: Graphify Labs이며 약관에는 델라웨어주 법이 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 문서와 코드를 바탕으로 했으며, 직접 사용해 시험하지는 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Graphify 설치 전에 확인할 것",
        "content": "**비공개 문서가 있는 폴더를 처리하기 전에 백엔드를 지정하십시오.**",
        "items": [
          "백엔드: [README](https://github.com/Graphify-Labs/graphify)에 따르면 `graphify extract`는 발견한 API 키로 선택하며 Ollama가 마지막 순서입니다. `--backend ollama`를 쓰면 로컬에 머뭅니다.",
          "스킬 사용: 어시스턴트 안의 `/graphify`에서는 문서가 그 어시스턴트의 모델로 전달됩니다.",
          "질의 기록: 질문은 캐시 폴더의 로그에 남으며 `GRAPHIFY_QUERY_LOG_DISABLE=1`로 끕니다.",
          "패키지 이름: 공식은 `graphifyy`이며 README는 다른 `graphify*` 패키지는 무관하다고 밝힙니다.",
          "대안: 코드를 한 파일로 묶기만 하려면 [Repomix](/ko/power-local-llm/repomix-review)."
        ],
        "note": "위 내용은 모두 ‘출처’에 적은 페이지를 근거로 합니다."
      },
      "overview": {
        "id": "what-is-graphify",
        "title": "Graphify이란",
        "content": [
          "**Graphify는 tree-sitter로 코드를 분석해 약 40개 언어의 호출, 임포트, 상속을 연결합니다.** 임베딩이나 벡터 저장소는 쓰지 않습니다.",
          "이후 질문하거나 두 대상 사이의 경로를 따라가거나 개념 설명을 요청할 수 있습니다. 로컬 MCP 서버로 다른 도구에도 제공합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "받는 방법",
        "content": [
          "**무료 명령줄 도구에는 Python과 uv 또는 pipx 같은 설치 도구가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "명령줄 도구",
            "내용": "`uv tool install graphifyy` + `graphify install` (Python 3.11.5~3.14)"
          },
          {
            "항목": "로컬 MCP 서버",
            "내용": "`uv tool install \"graphifyy[mcp]\"` 후 `graphify-mcp`"
          },
          {
            "항목": "CLI 가격",
            "내용": "Apache-2.0으로 무료"
          },
          {
            "항목": "호스팅 서비스",
            "내용": "1명, 저장소 3개까지 무료. Pro는 월 $15 또는 연 $120 ([요금](https://graphify.com/pricing))"
          },
          {
            "항목": "웹사이트",
            "내용": "[graphify.com](https://graphify.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[graphify.com/privacy](https://graphify.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/Graphify-Labs/graphify)"
          }
        ],
        "note": "터미널 사용이 필요합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**README는 소프트웨어 요건만 제시하며 최소 메모리는 밝히지 않습니다.**"
        ],
        "items": [
          "**Python:** 3.11.5에서 3.14까지.",
          "**설치 도구:** 터미널에서 uv 또는 pipx.",
          "**로컬 모델:** Ollama 백엔드는 선택한 모델만큼의 메모리가 추가로 필요합니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Graphify 설치 방법",
        "content": [
          "**README의 빠른 시작을 따른 순서입니다.**"
        ],
        "numberedItems": [
          "Python 3.11.5~3.14와 uv 또는 pipx를 확인합니다.",
          "`uv tool install graphifyy` 또는 `pipx install graphifyy`로 설치합니다.",
          "`graphify install`로 스킬을 등록합니다. Codex는 `--platform codex`를 추가합니다.",
          "어시스턴트에서 `/graphify .`를 입력해 프로젝트 그래프를 만듭니다.",
          "보고서와 HTML 그래프를 열고 첫 질문을 합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**코드에는 모델이 필요 없고, 다른 파일은 내 컴퓨터의 Ollama로 처리할 수 있습니다.**"
        ],
        "items": [
          "**Ollama:** `--backend ollama`를 붙이거나 `GRAPHIFY_BACKEND=ollama`를 설정합니다.",
          "**코드만:** `--code-only`는 문서와 이미지를 건너뜁니다.",
          "**기타 백엔드:** README에는 Gemini, Claude, OpenAI 같은 클라우드 제공사도 있습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**README와 보안 안내에서 확인한 내용입니다.**"
        ],
        "items": [
          "**어시스턴트.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot 등.",
          "**코드 외 자료.** 문서, PDF, 이미지, 영상, 음성은 모델 기반 처리로 다룹니다.",
          "**제외 규칙.** `.gitignore`와 전용 무시 파일을 따릅니다.",
          "**텔레메트리.** README는 도구에 없다고 밝힙니다.",
          "**보안.** 보안 문서는 소스 파일의 코드를 실행하지 않는다고 설명합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**개념 설명:** `graphify explain \"APIRouter\"`.",
          "**연결 추적:** `graphify path \"FastAPI\" \"ModelField\"`.",
          "**질문하기:** `graphify query \"<질문>\"`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**패키지 이름 오류:** 공식 패키지는 y가 두 개인 `graphifyy`입니다.",
          "**명령을 찾을 수 없음:** README는 `uv tool update-shell` 후 새 터미널을 안내합니다.",
          "**자동 백엔드:** 제공사 API 키가 있으면 `graphify extract`가 Ollama보다 먼저 고를 수 있습니다.",
          "**Codex 문법:** `/graphify`가 아니라 `$graphify`로 호출합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**README에 따르면 명령줄 도구는 코드를 내 컴퓨터에 둡니다.** 다른 파일은 백엔드에 따라 다르며 Kimi를 고르면 중국 내 서버로 전송됩니다.",
          "호스팅 서비스는 다릅니다. [개인정보 처리방침](https://graphify.com/privacy)은 결과 생성을 위해 코드와 내용을 OpenAI와 Anthropic에 보내며 학습에는 쓰지 않는다고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Repomix](/ko/power-local-llm/repomix-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "저장소를 한 파일로 묶음. 그래프 없음"
          },
          {
            "도구": "[Cognee](/ko/power-local-llm/cognee-review)",
            "플랫폼": "Docker",
            "라이선스": "Apache-2.0",
            "주요 차이": "에이전트용 지식 그래프를 만드는 기억 엔진"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "코드만 다루면 API 키가 필요합니까?",
            "a": "아닙니다. README에 따르면 코드만 있는 폴더는 오프라인으로 동작하고, 섞인 폴더에서는 `--code-only`로 나머지를 건너뜁니다."
          },
          {
            "q": "웹사이트는 서비스용입니까, 도구용입니까?",
            "a": "둘 다입니다. 호스팅 서비스를 판매하면서 오픈소스 저장소도 안내합니다."
          },
          {
            "q": "호스팅 서비스는 인증을 받았습니까?",
            "a": "개발사는 SOC 2 Type II 감사가 진행 중이라고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Graphify는 어시스턴트가 코드베이스의 연결 관계를 이해하길 바라는 개발자에게 맞습니다. 코드 분석은 로컬이지만 문서를 넣기 전에 백엔드를 정하고, 코드가 제3자에게 가면 안 된다면 호스팅 요금제는 피하십시오. 프로젝트 페이지의 벤치마크 수치는 개발사의 것입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/Graphify-Labs/graphify) — 설치, 백엔드, 개인정보",
          "[graphify.com](https://graphify.com) — 제품 소개",
          "[Pricing](https://graphify.com/pricing) — 요금제",
          "[Privacy](https://graphify.com/privacy) — 서비스의 데이터 처리",
          "[Terms](https://graphify.com/terms) — 준거법",
          "[SECURITY.md](https://github.com/Graphify-Labs/graphify/blob/v8/SECURITY.md) — 로컬 보안 모델",
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — 버전 0.9.139"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Repomix](/ko/power-local-llm/repomix-review) — 모델용 코드 묶기.",
          "[Cognee](/ko/power-local-llm/cognee-review) — 그래프 기반 에이전트 기억.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
