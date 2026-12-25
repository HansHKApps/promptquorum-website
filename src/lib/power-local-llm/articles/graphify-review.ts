// Graphify Review: code knowledge graph for coding assistants (Graphify Labs)
// Slug: graphify-review. Companion to: repomix-review, cognee-review
// Sources (read 2026-12-25, no hands-on testing): GitHub README + SECURITY.md, graphify.com (pricing, privacy, terms, about), release v0.9.133 (2026-12-23). Vendor bills in USD. No founder badge.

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
    "originalSource": "https://graphify.com",
    "nugget": {
      "angle": "docs may go to a cloud model",
      "fact": "graphify extract picks a backend by which API key is set, with Ollama last in the order, so documents, PDFs and images can go to a cloud model unless --backend ollama or GRAPHIFY_BACKEND is set.",
      "sourceUrl": "https://github.com/Graphify-Labs/graphify#privacy",
      "readDate": "2026-12-25"
    },
    "title": "Graphify Review: Your Docs May Go to a Cloud Model",
    "seoTitle": "Graphify Review: Your Docs May Go to a Cloud Model",
    "intro": "Graphify from Graphify Labs turns a code base into a knowledge graph that coding assistants can query. The open-source command line tool is Apache-2.0 and parses code on your machine.",
    "metaDescription": "Graphify review: code is parsed locally into a knowledge graph, but documents and images can go to a cloud model. Check the backend setting first.",
    "twitterDescription": "Graphify review: code is parsed locally into a knowledge graph, but documents and images can go to a cloud model. Check the backend setting first.",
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
    "leadAnswerBlock": "**According to the README, Graphify builds a queryable map of your code without sending the code to a language model.** **Documents, PDFs and images are different: they are read by a model, and that can be a cloud one.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Graphify run fully locally?",
        "answer": "Yes for code, and yes for other files if you choose Ollama as the backend, according to the README. A setting also disables model backends and keeps a code-only graph.",
        "bullets": [
          "Version 0.9.133, released 23 December 2026.",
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
        "label": "Features Confirmed by the Sources",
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
            "text": "Graphify maps files and their relations into a graph that you or an assistant can query instead of searching text."
          },
          {
            "type": "plain-terms",
            "text": "You run it in a project folder, it draws the connections between functions, files and notes, and your assistant asks that map questions."
          }
        ],
        "items": [
          "Maintenance: version 0.9.133 was released on GitHub on 23 December 2026, so no stale-project warning applies.",
          "Output: an interactive HTML page, a report and a JSON graph.",
          "Each link is marked as read from the source or inferred.",
          "Maker: Graphify Labs; the terms are governed by Delaware law."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the repository and the maker’s pages, read on 25 December 2026. PromptQuorum has not installed or tested Graphify and did not reproduce its benchmarks."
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
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These come from the README and the security notes; none was run here.**"
        ],
        "items": [
          "**Assistants.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot and others.",
          "**Beyond code.** Documents, PDFs, images, video and audio through a model-based pass.",
          "**Exclusions.** It follows `.gitignore` and its own ignore file.",
          "**Telemetry.** The README states there is none in the tool.",
          "**Safety notes.** The security file says it does not execute code from your source files."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The command line tool keeps code on your machine, per the README.** What happens to other files depends on the backend; one listed option, Kimi, sends them to servers in China.",
          "The hosted service is different: the [privacy policy](https://graphify.com/privacy) says code and content go to OpenAI and Anthropic to produce results and are not used for training."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maker’s statements; PromptQuorum has not inspected network traffic."
          }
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
        ],
        "note": "Neither tool was tested against Graphify."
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — version 0.9.133"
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
      "headline": "Graphify Review: Your Docs May Go to a Cloud Model",
      "description": "Graphify review: code is parsed locally into a knowledge graph, but documents and images can go to a cloud model. Check the backend setting first.",
      "url": "https://www.promptquorum.com/power-local-llm/graphify-review",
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
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify im Test: Dokumente können in die Cloud gehen",
    "seoTitle": "Graphify im Test: Dokumente können in die Cloud gehen",
    "intro": "Graphify von Graphify Labs verwandelt eine Codebasis in einen Wissensgraphen, den Coding-Assistenten abfragen können. Das quelloffene Kommandozeilenwerkzeug steht unter Apache-2.0 und parst Code auf Ihrem Rechner.",
    "metaDescription": "Graphify geprüft: Code wird lokal zu einem Wissensgraphen, doch Dokumente und Bilder können an ein Cloud-Modell gehen. Prüfen Sie zuerst das Backend.",
    "twitterDescription": "Graphify geprüft: Code wird lokal zu einem Wissensgraphen, doch Dokumente und Bilder können an ein Cloud-Modell gehen. Prüfen Sie zuerst das Backend.",
    "audience": "Entwickler mit Coding-Assistenten, die Kontext zur Codebasis wollen und wissen müssen, welche Dateien den Rechner verlassen.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "graphify test",
    "targetKeywords": [
      "graphify test",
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
    "leadAnswerBlock": "**Laut README baut Graphify eine abfragbare Karte Ihres Codes, ohne den Code an ein Sprachmodell zu senden.** **Bei Dokumenten, PDFs und Bildern ist das anders: Sie werden von einem Modell gelesen, auch von einem in der Cloud.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Graphify vollständig lokal?",
        "answer": "Laut README für Code ja, für andere Dateien ebenfalls, wenn Sie Ollama als Backend wählen. Eine Einstellung schaltet Modell-Backends ab und behält einen reinen Code-Graphen.",
        "bullets": [
          "Version 0.9.133, veröffentlicht am 23. Dezember 2026.",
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
        "label": "Durch die Quellen belegte Funktionen",
        "anchor": "key-features"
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
          "Pflege: Version 0.9.133 erschien am 23. Dezember 2026 auf GitHub, daher keine Warnung vor einem verwaisten Projekt.",
          "Ausgabe: interaktive HTML-Seite, Bericht und JSON-Graph.",
          "Jede Verbindung ist als aus der Quelle gelesen oder als erschlossen markiert.",
          "Hersteller: Graphify Labs; die Bedingungen unterliegen dem Recht von Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Test beruht auf Repository und Herstellerseiten, gelesen am 25. Dezember 2026. PromptQuorum hat Graphify weder installiert noch getestet und die Benchmarks nicht nachvollzogen."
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
      "features": {
        "id": "key-features",
        "title": "Durch die Quellen belegte Funktionen",
        "content": [
          "**Diese Angaben stammen aus README und Sicherheitshinweisen; nichts davon wurde hier ausgeführt.**"
        ],
        "items": [
          "**Assistenten.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot und weitere.",
          "**Mehr als Code.** Dokumente, PDFs, Bilder, Video und Audio über einen modellgestützten Durchlauf.",
          "**Ausschlüsse.** Es beachtet `.gitignore` und eine eigene Ignore-Datei.",
          "**Telemetrie.** Laut README enthält das Tool keine.",
          "**Sicherheit.** Laut Sicherheitsdatei führt es keinen Code aus Ihren Quelldateien aus."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut README behält das Kommandozeilenwerkzeug den Code auf Ihrem Rechner.** Was mit anderen Dateien geschieht, hängt vom Backend ab; die Option Kimi sendet sie an Server in China.",
          "Der gehostete Dienst ist anders: Laut [Datenschutzerklärung](https://graphify.com/privacy) gehen Code und Inhalte an OpenAI und Anthropic, um Ergebnisse zu erzeugen, und werden nicht zum Training genutzt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herstellers; PromptQuorum hat keinen Netzwerkverkehr untersucht."
          }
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
        ],
        "note": "Keines der Tools wurde gegen Graphify getestet."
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — Version 0.9.133"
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify : vos documents peuvent partir dans le cloud",
    "seoTitle": "Graphify : vos documents peuvent partir dans le cloud",
    "intro": "Graphify, de Graphify Labs, transforme une base de code en graphe de connaissances que les assistants de code peuvent interroger. L’outil en ligne de commande est sous Apache-2.0 et analyse le code sur votre machine.",
    "metaDescription": "Avis Graphify : le code devient un graphe en local, mais documents et images peuvent partir vers un modèle cloud. Vérifiez d’abord le backend.",
    "twitterDescription": "Avis Graphify : le code devient un graphe en local, mais documents et images peuvent partir vers un modèle cloud. Vérifiez d’abord le backend.",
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
    "leadAnswerBlock": "**Selon le README, Graphify construit une carte interrogeable de votre code sans envoyer ce code à un modèle de langage.** **Pour les documents, PDF et images, c’est différent : un modèle les lit, et il peut être dans le cloud.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Graphify peut-il fonctionner entièrement en local ?",
        "answer": "Oui pour le code, et pour les autres fichiers si vous choisissez Ollama comme backend, selon le README. Un réglage désactive aussi les modèles et conserve un graphe de code seul.",
        "bullets": [
          "Version 0.9.133, publiée le 23 décembre 2026.",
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
        "label": "Fonctions confirmées par les sources",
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
            "text": "Graphify relie fichiers et dépendances dans un graphe que vous ou un assistant interrogez au lieu de chercher dans le texte."
          },
          {
            "type": "plain-terms",
            "text": "Vous le lancez dans un dossier, il trace les liens entre fonctions, fichiers et notes, et votre assistant questionne cette carte."
          }
        ],
        "items": [
          "Entretien : la version 0.9.133 est parue sur GitHub le 23 décembre 2026, aucun avertissement de projet délaissé ne s’applique.",
          "Sortie : page HTML interactive, rapport et graphe JSON.",
          "Chaque lien est marqué comme lu dans la source ou déduit.",
          "Éditeur : Graphify Labs ; les conditions relèvent du droit du Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le dépôt et les pages de l’éditeur, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Graphify et n’a pas reproduit ses benchmarks."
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
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README et des notes de sécurité ; rien n’a été exécuté ici.**"
        ],
        "items": [
          "**Assistants.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot et d’autres.",
          "**Au-delà du code.** Documents, PDF, images, vidéo et audio via une passe avec modèle.",
          "**Exclusions.** Il respecte `.gitignore` et son propre fichier d’exclusion.",
          "**Télémétrie.** Le README indique qu’il n’y en a aucune dans l’outil.",
          "**Sécurité.** Selon le fichier de sécurité, il n’exécute pas le code de vos fichiers."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le README, l’outil en ligne de commande garde le code sur votre machine.** Le sort des autres fichiers dépend du backend ; l’option Kimi les envoie vers des serveurs en Chine.",
          "Le service hébergé diffère : la [politique de confidentialité](https://graphify.com/privacy) indique que code et contenus vont à OpenAI et Anthropic pour produire les résultats, sans entraînement."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations de l’éditeur ; PromptQuorum n’a pas analysé le trafic réseau."
          }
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
        ],
        "note": "Aucun de ces outils n’a été testé face à Graphify."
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — version 0.9.133"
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify: tus documentos pueden acabar en la nube",
    "seoTitle": "Graphify: tus documentos pueden acabar en la nube",
    "intro": "Graphify, de Graphify Labs, convierte un proyecto de código en un grafo de conocimiento que los asistentes pueden consultar. La herramienta de línea de comandos es Apache-2.0 y analiza el código en tu equipo.",
    "metaDescription": "Análisis de Graphify: el código se convierte en un grafo en local, pero documentos e imágenes pueden ir a un modelo en la nube. Revisa el backend.",
    "twitterDescription": "Análisis de Graphify: el código se convierte en un grafo en local, pero documentos e imágenes pueden ir a un modelo en la nube. Revisa el backend.",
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
    "leadAnswerBlock": "**Según el README, Graphify crea un mapa consultable de tu código sin enviarlo a un modelo de lenguaje.** **Con documentos, PDF e imágenes es distinto: los lee un modelo, que puede estar en la nube.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Graphify funcionar totalmente en local?",
        "answer": "Sí para el código y también para otros archivos si eliges Ollama como backend, según el README. Un ajuste desactiva los modelos y mantiene un grafo solo de código.",
        "bullets": [
          "Versión 0.9.133, publicada el 23 de diciembre de 2026.",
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
        "label": "Funciones confirmadas por las fuentes",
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
            "text": "Graphify relaciona archivos en un grafo que tú o un asistente consultáis en vez de buscar texto."
          },
          {
            "type": "plain-terms",
            "text": "Lo ejecutas en la carpeta del proyecto, dibuja las conexiones entre funciones, archivos y notas, y tu asistente pregunta a ese mapa."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.9.133 salió en GitHub el 23 de diciembre de 2026, así que no procede aviso de abandono.",
          "Salida: página HTML interactiva, informe y grafo JSON.",
          "Cada enlace se marca como leído en la fuente o inferido.",
          "Fabricante: Graphify Labs; sus condiciones se rigen por la ley de Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en el repositorio y las páginas del fabricante, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Graphify ni ha reproducido sus pruebas."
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
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Proceden del README y las notas de seguridad; aquí no se ejecutó nada.**"
        ],
        "items": [
          "**Asistentes.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot y otros.",
          "**Más que código.** Documentos, PDF, imágenes, vídeo y audio con una pasada basada en modelo.",
          "**Exclusiones.** Respeta `.gitignore` y su propio archivo de exclusión.",
          "**Telemetría.** El README afirma que la herramienta no tiene.",
          "**Seguridad.** El archivo de seguridad dice que no ejecuta código de tus archivos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el README, la herramienta de línea de comandos mantiene el código en tu equipo.** Lo que pasa con otros archivos depende del backend; la opción Kimi los envía a servidores en China.",
          "El servicio alojado es distinto: la [política de privacidad](https://graphify.com/privacy) dice que código y contenido van a OpenAI y Anthropic para producir resultados y no se usan para entrenar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del fabricante; PromptQuorum no ha inspeccionado el tráfico de red."
          }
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
        ],
        "note": "Ninguna de estas herramientas se probó frente a Graphify."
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — versión 0.9.133"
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify: seus documentos podem ir parar na nuvem",
    "seoTitle": "Graphify: seus documentos podem ir parar na nuvem",
    "intro": "O Graphify, da Graphify Labs, transforma uma base de código em um grafo de conhecimento que assistentes podem consultar. A ferramenta de linha de comando é Apache-2.0 e analisa o código no seu computador.",
    "metaDescription": "Análise do Graphify: o código vira um grafo localmente, mas documentos e imagens podem ir para um modelo na nuvem. Confira o backend primeiro.",
    "twitterDescription": "Análise do Graphify: o código vira um grafo localmente, mas documentos e imagens podem ir para um modelo na nuvem. Confira o backend primeiro.",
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
    "leadAnswerBlock": "**Segundo o README, o Graphify monta um mapa consultável do seu código sem enviá-lo a um modelo de linguagem.** **Com documentos, PDFs e imagens é diferente: um modelo os lê, e ele pode estar na nuvem.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Graphify pode rodar totalmente local?",
        "answer": "Sim para o código e também para outros arquivos se você escolher o Ollama como backend, segundo o README. Um ajuste desliga os modelos e mantém um grafo só de código.",
        "bullets": [
          "Versão 0.9.133, lançada em 23 de dezembro de 2026.",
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
        "label": "Recursos confirmados pelas fontes",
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
          "Manutenção: a versão 0.9.133 saiu no GitHub em 23 de dezembro de 2026, portanto não há aviso de projeto parado.",
          "Saída: página HTML interativa, relatório e grafo JSON.",
          "Cada ligação é marcada como lida na fonte ou inferida.",
          "Fabricante: Graphify Labs; os termos seguem a lei de Delaware."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no repositório e nas páginas do fabricante, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Graphify nem reproduziu os benchmarks."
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
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Vêm do README e das notas de segurança; nada foi executado aqui.**"
        ],
        "items": [
          "**Assistentes.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot e outros.",
          "**Além do código.** Documentos, PDFs, imagens, vídeo e áudio por uma passagem com modelo.",
          "**Exclusões.** Respeita o `.gitignore` e um arquivo próprio.",
          "**Telemetria.** O README afirma que a ferramenta não tem.",
          "**Segurança.** O arquivo de segurança diz que ele não executa o código dos seus arquivos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o README, a ferramenta de linha de comando mantém o código no seu computador.** O destino dos outros arquivos depende do backend; a opção Kimi os envia a servidores na China.",
          "O serviço hospedado é diferente: a [política de privacidade](https://graphify.com/privacy) diz que código e conteúdo vão à OpenAI e à Anthropic para gerar resultados, sem treinamento."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do fabricante; a PromptQuorum não inspecionou o tráfego de rede."
          }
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
        ],
        "note": "Nenhuma dessas ferramentas foi testada contra o Graphify."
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — versão 0.9.133"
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphifyレビュー：文書はクラウドへ送られる場合あり",
    "seoTitle": "Graphifyレビュー：文書はクラウドへ送られる場合あり",
    "intro": "GraphifyはGraphify Labsのツールで、コードベースをコーディングアシスタントが検索できる知識グラフに変換します。コマンドライン版はApache-2.0で、コードの解析は手元の端末で行います。",
    "metaDescription": "Graphifyレビュー。コードは端末内で知識グラフになりますが、文書や画像はクラウドのモデルへ送られる場合があります。最初にバックエンドの設定を確認してください。",
    "twitterDescription": "Graphifyレビュー。コードは端末内で知識グラフになりますが、文書や画像はクラウドのモデルへ送られる場合があります。最初にバックエンドの設定を確認してください。",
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
    "leadAnswerBlock": "**READMEによると、Graphifyはコードを言語モデルに送らずに検索可能なコードの地図を作ります。** **ただし文書、PDF、画像はモデルが読み取り、そのモデルはクラウドの場合があります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Graphifyは完全にローカルで動きますか？",
        "answer": "READMEによれば、コードは可能で、他のファイルもバックエンドにOllamaを選べば可能です。モデル利用を無効にしてコードだけのグラフにする設定もあります。",
        "bullets": [
          "バージョン0.9.133（2026年12月23日公開）。",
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
        "label": "情報源で確認できた機能",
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
          "保守状況：バージョン0.9.133が2026年12月23日にGitHubで公開されており、放置警告は該当しません。",
          "出力：対話型HTMLページ、レポート、JSONグラフ。",
          "各つながりは、ソースから読んだものか推定かが区別されます。",
          "開発元：Graphify Labs。規約の準拠法はデラウェア州法です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューはリポジトリと開発元のページ（2026年12月25日閲覧）に基づきます。PromptQuorumはGraphifyを導入・テストしておらず、ベンチマークも再現していません。"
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
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はREADMEとセキュリティ文書に基づくもので、当サイトでは実行していません。**"
        ],
        "items": [
          "**対応アシスタント。** Claude Code、Cursor、Codex、Gemini CLI、GitHub Copilotなど。",
          "**コード以外。** 文書、PDF、画像、動画、音声はモデルを使う処理で取り込みます。",
          "**除外設定。** `.gitignore`と専用の除外ファイルに従います。",
          "**テレメトリ。** READMEはツールに含まれないとしています。",
          "**安全性。** セキュリティ文書は、ソースファイルのコードを実行しないとしています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**READMEによると、コマンドライン版はコードを端末内に保ちます。** 他のファイルの扱いはバックエンド次第で、Kimiを選ぶと中国のサーバーへ送られます。",
          "ホスト型は異なり、[プライバシーポリシー](https://graphify.com/privacy)は、結果の生成のためコードと内容をOpenAIとAnthropicに送り、学習には使わないとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元の説明であり、PromptQuorumは通信内容を検査していません。"
          }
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
        ],
        "note": "いずれもGraphifyと比較テストはしていません。"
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases)：バージョン0.9.133"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify 评测：你的文档可能被发送到云端模型",
    "seoTitle": "Graphify 评测：你的文档可能被发送到云端模型",
    "intro": "Graphify 出自 Graphify Labs，可把代码库变成编程助手能查询的知识图谱。开源命令行工具采用 Apache-2.0 许可，在你的设备上解析代码。",
    "metaDescription": "Graphify 评测：代码在本地解析成知识图谱，但文档和图片可能被发送到云端模型。提取含私密资料的文件夹之前，请先检查后端设置，确认文件不会离开本机。",
    "twitterDescription": "Graphify 评测：代码在本地解析成知识图谱，但文档和图片可能被发送到云端模型。提取含私密资料的文件夹之前，请先检查后端设置，确认文件不会离开本机。",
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
    "leadAnswerBlock": "**README 称，Graphify 为代码生成可查询的地图，且不把代码发送给语言模型。** **文档、PDF 和图片则不同：它们由模型读取，而这个模型可能在云端。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Graphify 能完全在本地运行吗？",
        "answer": "README 称代码可以；如果后端选 Ollama，其他文件也可以。另有设置可禁用模型后端，只保留代码图谱。",
        "bullets": [
          "版本 0.9.133，发布于 2026年12月23日。",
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
        "label": "来源可证实的功能",
        "anchor": "key-features"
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
          "维护情况：0.9.133 版于 2026年12月23日在 GitHub 发布，无需给出停滞警告。",
          "输出：可交互的 HTML 页面、报告和 JSON 图谱。",
          "每条关系都标明是从源码读出还是推断所得。",
          "开发方：Graphify Labs，条款适用特拉华州法律。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据代码仓库和开发方页面（2026年12月25日查阅）。PromptQuorum 未安装或测试 Graphify，也未复现其基准测试。"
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
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自 README 和安全说明，本站未运行验证。**"
        ],
        "items": [
          "**支持的助手。** Claude Code、Cursor、Codex、Gemini CLI、GitHub Copilot 等。",
          "**不止代码。** 文档、PDF、图片、视频和音频通过基于模型的步骤处理。",
          "**排除规则。** 遵循 `.gitignore` 和专用忽略文件。",
          "**遥测。** README 称工具中没有。",
          "**安全。** 安全文件称不会执行你源文件中的代码。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**README 称命令行工具把代码留在本机。** 其他文件的去向取决于后端；若选 Kimi，会发送到中国境内服务器。",
          "托管服务则不同：[隐私政策](https://graphify.com/privacy)称代码和内容会交给 OpenAI 和 Anthropic 生成结果，不用于训练。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方的说明，PromptQuorum 未检查网络流量。"
          }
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
        ],
        "note": "两款工具均未与 Graphify 做对比测试。"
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases)：0.9.133 版本"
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Graphify: قد تُرسل مستنداتك إلى نموذج سحابي",
    "seoTitle": "مراجعة Graphify: قد تُرسل مستنداتك إلى نموذج سحابي",
    "intro": "يحوّل Graphify من Graphify Labs مشروع الشيفرة إلى رسم معرفي يستطيع مساعدو البرمجة الاستعلام منه. أداة سطر الأوامر مفتوحة بترخيص Apache-2.0 وتحلل الشيفرة على جهازك.",
    "metaDescription": "مراجعة Graphify: تُحلَّل الشيفرة محليًا إلى رسم معرفي، لكن المستندات والصور قد تذهب إلى نموذج سحابي. تحقق من إعداد الخلفية أولًا.",
    "twitterDescription": "مراجعة Graphify: تُحلَّل الشيفرة محليًا إلى رسم معرفي، لكن المستندات والصور قد تذهب إلى نموذج سحابي. تحقق من إعداد الخلفية أولًا.",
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
    "leadAnswerBlock": "**وفق README يبني Graphify خريطة قابلة للاستعلام لشيفرتك دون إرسالها إلى نموذج لغوي.** **أما المستندات وملفات PDF والصور فيقرؤها نموذج، وقد يكون سحابيًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Graphify محليًا بالكامل؟",
        "answer": "نعم للشيفرة، وللملفات الأخرى أيضًا إن اخترت Ollama خلفية، وفق README. ويوجد إعداد يعطّل النماذج ويبقي رسمًا للشيفرة فقط.",
        "bullets": [
          "الإصدار 0.9.133 صدر في 23 ديسمبر 2026.",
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
        "label": "ميزات تؤكدها المصادر",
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
          "الصيانة: صدر الإصدار 0.9.133 على GitHub في 23 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.",
          "المخرجات: صفحة HTML تفاعلية وتقرير ورسم JSON.",
          "تُعلَّم كل صلة بأنها مقروءة من المصدر أو مستنتجة.",
          "الشركة: Graphify Labs، وتخضع الشروط لقانون ديلاوير."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى المستودع وصفحات الشركة كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة Graphify ولم تختبرها ولم تعد إنتاج قياساتها."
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
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**مستمدة من README وملاحظات الأمان، ولم يُشغَّل شيء منها هنا.**"
        ],
        "items": [
          "**المساعدون.** Claude Code وCursor وCodex وGemini CLI وGitHub Copilot وغيرها.",
          "**أبعد من الشيفرة.** المستندات وPDF والصور والفيديو والصوت عبر مرحلة تعتمد على نموذج.",
          "**الاستثناءات.** يلتزم بملف `.gitignore` وملف تجاهل خاص.",
          "**القياس عن بعد.** يقول README إنه غير موجود في الأداة.",
          "**الأمان.** يذكر ملف الأمان أنها لا تنفذ الشيفرة من ملفاتك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وفق README تُبقي أداة سطر الأوامر الشيفرة على جهازك.** ومصير الملفات الأخرى يتوقف على الخلفية، وخيار Kimi يرسلها إلى خوادم في الصين.",
          "أما الخدمة المستضافة فمختلفة: تقول [سياسة الخصوصية](https://graphify.com/privacy) إن الشيفرة والمحتوى يذهبان إلى OpenAI وAnthropic لإنتاج النتائج دون استخدامهما للتدريب."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الشركة، ولم تفحص PromptQuorum حركة الشبكة."
          }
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
        ],
        "note": "لم تُختبر أي من الأداتين مقابل Graphify."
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — الإصدار 0.9.133"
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Graphify 리뷰: 문서는 클라우드로 전송될 수 있음",
    "seoTitle": "Graphify 리뷰: 문서는 클라우드로 전송될 수 있음",
    "intro": "Graphify는 Graphify Labs의 도구로, 코드베이스를 코딩 어시스턴트가 조회할 수 있는 지식 그래프로 바꿉니다. 명령줄 도구는 Apache-2.0이며 코드는 내 컴퓨터에서 분석합니다.",
    "metaDescription": "Graphify 리뷰. 코드는 로컬에서 지식 그래프가 되지만 문서와 이미지는 클라우드 모델로 전송될 수 있습니다. 먼저 백엔드 설정을 확인하십시오.",
    "twitterDescription": "Graphify 리뷰. 코드는 로컬에서 지식 그래프가 되지만 문서와 이미지는 클라우드 모델로 전송될 수 있습니다. 먼저 백엔드 설정을 확인하십시오.",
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
    "leadAnswerBlock": "**README에 따르면 Graphify는 코드를 언어 모델에 보내지 않고 조회 가능한 코드 지도를 만듭니다.** **문서, PDF, 이미지는 다릅니다. 모델이 읽으며 그 모델은 클라우드일 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Graphify는 완전히 로컬에서 실행됩니까?",
        "answer": "README에 따르면 코드는 가능하고, 백엔드로 Ollama를 고르면 다른 파일도 가능합니다. 모델 백엔드를 끄고 코드 그래프만 남기는 설정도 있습니다.",
        "bullets": [
          "버전 0.9.133, 2026년 12월 23일 공개.",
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
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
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
          "유지 관리: 버전 0.9.133이 2026년 12월 23일 GitHub에 공개되어 방치 경고 대상이 아닙니다.",
          "출력: 대화형 HTML 페이지, 보고서, JSON 그래프.",
          "각 연결은 소스에서 읽은 것인지 추론인지 표시됩니다.",
          "개발사: Graphify Labs이며 약관에는 델라웨어주 법이 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 확인한 저장소와 개발사 페이지를 바탕으로 합니다. PromptQuorum은 Graphify를 설치하거나 시험하지 않았고 벤치마크도 재현하지 않았습니다."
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
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**README와 보안 안내에서 확인한 내용이며 직접 실행해 보지는 않았습니다.**"
        ],
        "items": [
          "**어시스턴트.** Claude Code, Cursor, Codex, Gemini CLI, GitHub Copilot 등.",
          "**코드 외 자료.** 문서, PDF, 이미지, 영상, 음성은 모델 기반 처리로 다룹니다.",
          "**제외 규칙.** `.gitignore`와 전용 무시 파일을 따릅니다.",
          "**텔레메트리.** README는 도구에 없다고 밝힙니다.",
          "**보안.** 보안 문서는 소스 파일의 코드를 실행하지 않는다고 설명합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**README에 따르면 명령줄 도구는 코드를 내 컴퓨터에 둡니다.** 다른 파일은 백엔드에 따라 다르며 Kimi를 고르면 중국 내 서버로 전송됩니다.",
          "호스팅 서비스는 다릅니다. [개인정보 처리방침](https://graphify.com/privacy)은 결과 생성을 위해 코드와 내용을 OpenAI와 Anthropic에 보내며 학습에는 쓰지 않는다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사의 설명이며 PromptQuorum은 네트워크 통신을 점검하지 않았습니다."
          }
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
        ],
        "note": "두 도구 모두 Graphify와 비교 시험하지는 않았습니다."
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
          "[Releases](https://github.com/Graphify-Labs/graphify/releases) — 버전 0.9.133"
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
  },
}
