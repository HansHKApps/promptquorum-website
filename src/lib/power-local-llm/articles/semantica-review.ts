// Semantica Review: context graphs, knowledge graphs and decision records for AI agents
// Slug: semantica-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/semantica-agi/semantica (README, incl. the v0.8.0 notes; MIT),
// pypi.org/project/semantica (0.8.0, 2026-12-08), getsemantica.ai (home, /pricing, /privacy, /terms, /about).
// Pilot, cloud and enterprise offers have custom pricing only, so no amounts are stated.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "originalSource": "https://getsemantica.ai/",
    "nugget": {
      "angle": "traces decisions, not model thinking",
      "fact": "The README says Semantica does not expose what happens inside the language model; it explains the context, the decision, its provenance and the policies applied.",
      "sourceUrl": "https://github.com/semantica-agi/semantica",
      "readDate": "2026-12-25"
    },
    "title": "Semantica Review: Traces AI Decisions, Not Model Thinking",
    "seoTitle": "Semantica Review: Traces AI Decisions, Not Model Thinking",
    "intro": "Semantica is an MIT-licensed Python library from the [Semantica project](https://getsemantica.ai/) that builds context graphs and knowledge graphs and records the decisions an AI agent makes. It sits beneath your language model, vector store and agent framework rather than replacing them.",
    "metaDescription": "Semantica keeps a queryable record of agent decisions and their sources. See what it cannot explain, what it needs and which offers are still unbuilt.",
    "twitterDescription": "Semantica review: an audit trail for AI agents as a Python library, and what it does not explain.",
    "audience": "Developers who need to show why an agent did something and want to know what Semantica runs locally, what it requires and where its explanations stop.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Semantica review",
    "targetKeywords": [
      "Semantica review",
      "semantica knowledge graph",
      "context graph for AI agents",
      "AI decision audit trail",
      "semantica mcp server",
      "pip install semantica",
      "self-hosted knowledge graph"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Semantica is a free, open-source library for teams that must trace what an AI agent decided and which data it rested on.** **It documents everything around the model, not the model’s own reasoning.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Semantica need a cloud AI service?",
        "answer": "No. The README says graph construction, reasoning and provenance work without any language model. If you add one, it can be a cloud provider or a local one through Ollama.",
        "bullets": [
          "Installed with `pip install semantica`; no desktop app.",
          "Includes an MCP server, a command line, a REST API and a browser graph view.",
          "Version 0.8.0 was published on December 8, 2026.",
          "The managed cloud offer is marked as in development."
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
        "label": "What Is Semantica?",
        "anchor": "what-is-semantica"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Features Stated by the Project",
        "anchor": "key-features"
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
        "label": "Limits and What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "Semantica is a Python library that turns data and agent decisions into a queryable graph with source records."
          },
          {
            "type": "plain-terms",
            "text": "When someone asks why your AI system did something, you can look up the recorded facts, sources and rules behind it."
          }
        ],
        "items": [
          "Maintenance: version 0.8.0 is dated December 8, 2026, with code changes after it, so no stale-project warning applies.",
          "Licence: MIT for the library.",
          "Explanations: system-level only, according to the README.",
          "Models: optional; local use through Ollama is listed."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review rests on the project’s README, PyPI listing and website, read on December 25, 2026. PromptQuorum has not installed or run Semantica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Know where the explanations stop, which Python version you need and what leaves your machine when you add a model.**",
        "items": [
          "**Not model insight:** the README says the model’s internal reasoning stays opaque.",
          "**Python:** versions 3.11.5 to 3.13. On 3.10, pip installs an older 0.7.x release that gets no further updates.",
          "**Model providers:** text sent to a cloud provider for extraction leaves your computer; choose Ollama to keep it local.",
          "**Server use:** for production the project says to set `SEMANTICA_API_KEY` and use Docker or Kubernetes.",
          "**Paid offers:** the [pricing page](https://getsemantica.ai/pricing) lists a paid pilot; managed cloud and self-hosted enterprise are marked as in development."
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "What Is Semantica?",
        "content": [
          "**Semantica ingests files, web pages and databases, extracts entities and relations, and stores them in a graph your agent can query.** Each agent decision can be recorded as its own object with category, scenario, reasoning and outcome, then searched later for similar cases.",
          "Facts carry provenance in the W3C PROV-O format, conflicting values are flagged, and rule engines (forward chaining, Datalog, SPARQL) produce traceable conclusions. The project names regulated fields such as finance and healthcare as its audience."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install the core library with `pip install semantica` and add only the extras you need.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Core library",
            "How to get it": "`pip install semantica` ([PyPI](https://pypi.org/project/semantica/))"
          },
          {
            "Option": "Website",
            "How to get it": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "Option": "Documentation",
            "How to get it": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "Option": "Price",
            "How to get it": "Library free; pilot and enterprise priced on request"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "This is a developer library: a terminal and Python are required."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**A current Python is the main requirement; the README states no minimum RAM or GPU.**"
        ],
        "columns": [
          "Item",
          "What the project states"
        ],
        "rows": [
          {
            "Item": "Python",
            "What the project states": "3.11.5 to 3.13"
          },
          {
            "Item": "Systems",
            "What the project states": "Install checks on Ubuntu, macOS, Windows"
          },
          {
            "Item": "Language model",
            "What the project states": "Optional"
          },
          {
            "Item": "Explorer view",
            "What the project states": "`semantica[explorer]` extra"
          },
          {
            "Item": "Local embeddings",
            "What the project states": "`semantica[embeddings-local]` extra"
          },
          {
            "Item": "Production",
            "What the project states": "Docker or Kubernetes advised"
          }
        ],
        "note": "Version 0.8.0 is described as a security release with breaking changes, so read the notes before upgrading."
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Project",
        "content": [
          "**These points come from the README; none has been tested here.**"
        ],
        "items": [
          "**Decision records.** Store, search and chain decisions by cause.",
          "**Temporal graphs.** View the graph as it stood on a past date.",
          "**Conflict and duplicate handling.** Contradicting values are flagged and duplicates can be merged.",
          "**MCP server.** Tools such as entity extraction, decision search and graph queries for MCP clients.",
          "**Explorer.** A browser workbench that opens at 127.0.0.1 port 8000.",
          "**Connectors.** Databases and platforms such as Databricks, Snowflake and SAP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The [Privacy Policy](https://getsemantica.ai/privacy) says the library sends no data to the project’s servers and collects no telemetry unless you configure an integration that does.** The policy separately covers website analytics.",
          "What you connect still matters. A cloud model provider, a hosted vector store or a remote database receives what you send it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project’s own statements, not audit results. PromptQuorum has not inspected network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Agent developers** who need a record of decisions, not only similarity search.",
          "**Data teams** who want a knowledge graph on infrastructure they control.",
          "**Risk and audit functions** working with developers on traceability."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Not a chat app.** There is no ready assistant for end users.",
          "**Not a compliance certificate.** A decision trail does not by itself satisfy any law or regulator.",
          "**Quality of extraction.** Accuracy depends on the models and extras you choose; we did not measure it.",
          "**Company claims.** Customer names on the website were not checked."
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
            "Tool": "[Cognee](/power-local-llm/cognee-review)",
            "Platforms": "Self-hosted (Docker)",
            "License": "Apache 2.0",
            "Key difference": "Memory engine for agents built on a knowledge graph"
          },
          {
            "Tool": "[Graphify](/power-local-llm/graphify-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Apache 2.0",
            "Key difference": "Turns a codebase into a graph for coding assistants"
          },
          {
            "Tool": "[Letta](/power-local-llm/letta-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Apache 2.0",
            "Key difference": "Agents with long-term memory"
          }
        ],
        "note": "Platforms and licences follow each project’s review on this site; none was tested against Semantica."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I try it without writing Python?",
            "a": "Partly. The command line and the Explorer view work from a terminal, but building a graph still assumes developer skills."
          },
          {
            "q": "How does it connect to Claude Desktop or an editor?",
            "a": "Run `semantica-mcp` and add the server to the client’s MCP configuration, as the README shows."
          },
          {
            "q": "Does deleting a node erase it?",
            "a": "The README describes the MCP `delete_node` tool as a soft delete that archives the node. Plan for this if you handle personal data."
          },
          {
            "q": "Who runs the project?",
            "a": "The website names Kaif Ahmad as founder. No company country is stated on the pages read."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Semantica suits developers who have to reconstruct why an agent acted and are willing to build around a library. If you only want memory for an assistant, a narrower memory tool is simpler."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Semantica repository](https://github.com/semantica-agi/semantica): README, release notes and licence, read December 25, 2026.",
          "[semantica on PyPI](https://pypi.org/project/semantica/): version 0.8.0 and date.",
          "[Website](https://getsemantica.ai/) and [pricing page](https://getsemantica.ai/pricing).",
          "[Privacy Policy](https://getsemantica.ai/privacy)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Cognee Review](/power-local-llm/cognee-review): graph-based memory for agents.",
          "[Graphify Review](/power-local-llm/graphify-review): knowledge graphs for code.",
          "[Letta Review](/power-local-llm/letta-review): agents with long-term memory.",
          "[Local AI Software Directory](/directory): more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Semantica Review: Traces AI Decisions, Not Model Thinking",
      "description": "Semantica keeps a queryable record of agent decisions and their sources. See what it cannot explain, what it needs and which offers are still unbuilt.",
      "url": "https://www.promptquorum.com/power-local-llm/semantica-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers building auditable AI agents"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Semantica"
        },
        {
          "@type": "Thing",
          "name": "Knowledge graph"
        },
        {
          "@type": "Thing",
          "name": "Context graph"
        },
        {
          "@type": "Thing",
          "name": "AI agent audit trail"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/semantica-review"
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
          "name": "Semantica Review",
          "item": "https://www.promptquorum.com/power-local-llm/semantica-review"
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
    "theme": "RAG & Document Chat",
    "title": "Semantica im Test: Entscheidungen statt Modell-Einblick",
    "seoTitle": "Semantica im Test: Entscheidungen statt Modell-Einblick",
    "intro": "Semantica ist eine Python-Bibliothek unter MIT-Lizenz vom [Semantica-Projekt](https://getsemantica.ai/). Sie baut Kontext- und Wissensgraphen auf und protokolliert die Entscheidungen eines KI-Agenten. Sie liegt unter Ihrem Sprachmodell, Vektorspeicher und Agenten-Framework, ohne diese zu ersetzen.",
    "metaDescription": "Semantica protokolliert Agenten-Entscheidungen samt Quellen abfragbar. Was es nicht erklärt, was es braucht und welche Angebote noch nicht fertig sind.",
    "twitterDescription": "Semantica im Test: ein Prüfpfad für KI-Agenten als Python-Bibliothek und was er nicht erklärt.",
    "audience": "Entwickler, die nachweisen müssen, warum ein Agent gehandelt hat, und wissen wollen, was Semantica lokal ausführt, was es voraussetzt und wo die Erklärungen enden.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Semantica Test",
    "targetKeywords": [
      "Semantica Test",
      "semantica wissensgraph",
      "kontextgraph für ki agenten",
      "ki entscheidungen nachvollziehen",
      "semantica mcp server",
      "pip install semantica",
      "wissensgraph selbst hosten"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Semantica ist eine kostenlose Open-Source-Bibliothek für Teams, die nachvollziehen müssen, was ein KI-Agent entschieden hat und auf welchen Daten das beruhte.** **Sie dokumentiert alles rund um das Modell, nicht dessen eigene Überlegungen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Braucht Semantica einen Cloud-KI-Dienst?",
        "answer": "Nein. Laut README funktionieren Graphaufbau, Schlussfolgern und Herkunftsnachweis ganz ohne Sprachmodell. Wenn Sie eines einsetzen, kann es ein Cloud-Anbieter oder über Ollama ein lokales sein.",
        "bullets": [
          "Installation mit `pip install semantica`; keine Desktop-App.",
          "Mit MCP-Server, Kommandozeile, REST-API und Graph-Ansicht im Browser.",
          "Version 0.8.0 wurde am 8. Dezember 2026 veröffentlicht.",
          "Das verwaltete Cloud-Angebot ist als in Entwicklung gekennzeichnet."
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
        "label": "Was ist Semantica?",
        "anchor": "what-is-semantica"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Vom Projekt genannte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "who-should-not-use"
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
            "text": "Semantica ist eine Python-Bibliothek, die Daten und Agenten-Entscheidungen in einen abfragbaren Graphen mit Quellenangaben überführt."
          },
          {
            "type": "plain-terms",
            "text": "Fragt jemand, warum Ihr KI-System etwas getan hat, können Sie die gespeicherten Fakten, Quellen und Regeln nachschlagen."
          }
        ],
        "items": [
          "Pflege: Version 0.8.0 ist vom 8. Dezember 2026, danach folgten Codeänderungen; ein Warnhinweis für veraltete Projekte entfällt.",
          "Lizenz: MIT für die Bibliothek.",
          "Erklärungen: laut README nur auf Systemebene.",
          "Modelle: optional; lokale Nutzung über Ollama ist aufgeführt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Einschätzung beruht auf README, PyPI-Eintrag und Website des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat Semantica weder installiert noch ausgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Klären Sie, wo die Erklärungen enden, welche Python-Version nötig ist und was Ihren Rechner verlässt, sobald ein Modell dazukommt.**",
        "items": [
          "**Kein Blick ins Modell:** Laut README bleiben die internen Überlegungen des Modells undurchsichtig.",
          "**Python:** Versionen 3.11.5 bis 3.13. Unter 3.10 installiert pip ein älteres 0.7.x ohne weitere Updates.",
          "**Modellanbieter:** Text, den Sie zur Extraktion an einen Cloud-Anbieter senden, verlässt Ihren Rechner; mit Ollama bleibt er lokal.",
          "**Serverbetrieb:** Für die Produktion rät das Projekt, `SEMANTICA_API_KEY` zu setzen und Docker oder Kubernetes zu nutzen.",
          "**Bezahlangebote:** Die [Preisseite](https://getsemantica.ai/pricing) nennt ein kostenpflichtiges Pilotprojekt; verwaltete Cloud und selbst gehostete Enterprise-Variante sind als in Entwicklung markiert."
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "Was ist Semantica?",
        "content": [
          "**Semantica liest Dateien, Webseiten und Datenbanken ein, extrahiert Entitäten und Beziehungen und speichert sie in einem Graphen, den Ihr Agent abfragt.** Jede Agenten-Entscheidung lässt sich als eigenes Objekt mit Kategorie, Ausgangslage, Begründung und Ergebnis festhalten und später nach ähnlichen Fällen durchsuchen.",
          "Fakten tragen Herkunftsangaben im W3C-Format PROV-O, widersprüchliche Werte werden markiert, und Regelwerke (Forward Chaining, Datalog, SPARQL) liefern nachvollziehbare Schlüsse. Als Zielgruppe nennt das Projekt regulierte Bereiche wie Finanzen und Gesundheit."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Kernbibliothek installieren Sie mit `pip install semantica`; Zusatzpakete nur nach Bedarf.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Kernbibliothek",
            "Bezug": "`pip install semantica` ([PyPI](https://pypi.org/project/semantica/))"
          },
          {
            "Option": "Website",
            "Bezug": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "Option": "Dokumentation",
            "Bezug": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "Option": "Preis",
            "Bezug": "Bibliothek kostenlos; Pilot und Enterprise auf Anfrage"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "Es handelt sich um eine Entwicklerbibliothek: Terminal und Python sind erforderlich."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Anforderungen",
        "content": [
          "**Vor allem ein aktuelles Python ist nötig; Mindestwerte für RAM oder GPU nennt das README nicht.**"
        ],
        "columns": [
          "Punkt",
          "Angaben des Projekts"
        ],
        "rows": [
          {
            "Punkt": "Python",
            "Angaben des Projekts": "3.11.5 bis 3.13"
          },
          {
            "Punkt": "Systeme",
            "Angaben des Projekts": "Installationstests unter Ubuntu, macOS, Windows"
          },
          {
            "Punkt": "Sprachmodell",
            "Angaben des Projekts": "Optional"
          },
          {
            "Punkt": "Explorer-Ansicht",
            "Angaben des Projekts": "Zusatz `semantica[explorer]`"
          },
          {
            "Punkt": "Lokale Embeddings",
            "Angaben des Projekts": "Zusatz `semantica[embeddings-local]`"
          },
          {
            "Punkt": "Produktion",
            "Angaben des Projekts": "Docker oder Kubernetes empfohlen"
          }
        ],
        "note": "Version 0.8.0 wird als Sicherheitsrelease mit inkompatiblen Änderungen beschrieben; lesen Sie vor dem Update die Hinweise."
      },
      "features": {
        "id": "key-features",
        "title": "Vom Projekt genannte Funktionen",
        "content": [
          "**Diese Punkte stammen aus dem README; getestet haben wir keinen davon.**"
        ],
        "items": [
          "**Entscheidungsprotokolle.** Entscheidungen speichern, suchen und ursächlich verketten.",
          "**Zeitliche Graphen.** Den Graphen so ansehen, wie er an einem früheren Datum war.",
          "**Konflikte und Dubletten.** Widersprüche werden markiert, Dubletten lassen sich zusammenführen.",
          "**MCP-Server.** Werkzeuge wie Entitätsextraktion, Entscheidungssuche und Graphabfragen für MCP-Clients.",
          "**Explorer.** Eine Arbeitsfläche im Browser unter 127.0.0.1, Port 8000.",
          "**Anbindungen.** Datenbanken und Plattformen wie Databricks, Snowflake und SAP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut [Datenschutzerklärung](https://getsemantica.ai/privacy) sendet die Bibliothek keine Daten an die Server des Projekts und erhebt keine Telemetrie, sofern Sie keine Integration einrichten, die das tut.** Die Website-Analyse ist dort getrennt geregelt.",
          "Entscheidend bleibt, was Sie anbinden. Ein Cloud-Modellanbieter, ein gehosteter Vektorspeicher oder eine entfernte Datenbank erhält, was Sie dorthin senden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Agenten-Entwickler**, die Entscheidungen belegen und nicht nur Ähnliches finden müssen.",
          "**Datenteams**, die einen Wissensgraphen auf eigener Infrastruktur wollen.",
          "**Risiko- und Revisionsstellen**, die mit Entwicklern an der Nachvollziehbarkeit arbeiten."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Keine Chat-App.** Einen fertigen Assistenten für Endnutzer gibt es nicht.",
          "**Kein Konformitätsnachweis.** Ein Prüfpfad allein erfüllt weder Gesetze noch Aufsichtsvorgaben.",
          "**Qualität der Extraktion.** Sie hängt von Modellen und Zusatzpaketen ab; wir haben sie nicht gemessen.",
          "**Angaben zu Kunden.** Die auf der Website genannten Kunden haben wir nicht geprüft."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Werkzeug",
          "Plattformen",
          "Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[Cognee](/de/power-local-llm/cognee-review)",
            "Plattformen": "Selbst gehostet (Docker)",
            "Lizenz": "Apache 2.0",
            "Wesentlicher Unterschied": "Speicher-Engine für Agenten auf Basis eines Wissensgraphen"
          },
          {
            "Werkzeug": "[Graphify](/de/power-local-llm/graphify-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Apache 2.0",
            "Wesentlicher Unterschied": "Macht aus einer Codebasis einen Graphen für Coding-Assistenten"
          },
          {
            "Werkzeug": "[Letta](/de/power-local-llm/letta-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Apache 2.0",
            "Wesentlicher Unterschied": "Agenten mit Langzeitgedächtnis"
          }
        ],
        "note": "Plattformen und Lizenzen folgen den Beiträgen auf dieser Website; keines wurde gegen Semantica getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Kann ich es ohne eigenes Python-Programm ausprobieren?",
            "a": "Teilweise. Kommandozeile und Explorer laufen aus dem Terminal, der Aufbau eines Graphen setzt aber Entwicklerkenntnisse voraus."
          },
          {
            "q": "Wie verbinde ich es mit Claude Desktop oder einem Editor?",
            "a": "Starten Sie `semantica-mcp` und tragen Sie den Server in die MCP-Konfiguration des Clients ein, wie im README gezeigt."
          },
          {
            "q": "Wird ein gelöschter Knoten wirklich entfernt?",
            "a": "Das README beschreibt das MCP-Werkzeug `delete_node` als Soft Delete, der den Knoten archiviert. Berücksichtigen Sie das bei personenbezogenen Daten."
          },
          {
            "q": "Wer steht hinter dem Projekt?",
            "a": "Die Website nennt Kaif Ahmad als Gründer. Ein Unternehmensland steht auf den gelesenen Seiten nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Semantica passt zu Entwicklern, die rekonstruieren müssen, warum ein Agent gehandelt hat, und bereit sind, um eine Bibliothek herum zu bauen. Wer nur ein Gedächtnis für einen Assistenten will, fährt mit einem schmaleren Speicherwerkzeug einfacher."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Semantica-Repository](https://github.com/semantica-agi/semantica): README, Release-Hinweise und Lizenz, gelesen am 25. Dezember 2026.",
          "[semantica auf PyPI](https://pypi.org/project/semantica/): Version 0.8.0 und Datum.",
          "[Website](https://getsemantica.ai/) und [Preisseite](https://getsemantica.ai/pricing).",
          "[Datenschutzerklärung](https://getsemantica.ai/privacy)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Cognee im Test](/de/power-local-llm/cognee-review): graphbasiertes Gedächtnis für Agenten.",
          "[Graphify im Test](/de/power-local-llm/graphify-review): Wissensgraphen für Code.",
          "[Letta im Test](/de/power-local-llm/letta-review): Agenten mit Langzeitgedächtnis.",
          "[Verzeichnis lokaler KI-Software](/de/directory): weitere Werkzeuge für lokale KI."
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
    "theme": "RAG & Document Chat",
    "title": "Test de Semantica : tracer les décisions, pas le modèle",
    "seoTitle": "Test de Semantica : tracer les décisions, pas le modèle",
    "intro": "Semantica est une bibliothèque Python sous licence MIT du [projet Semantica](https://getsemantica.ai/). Elle construit des graphes de contexte et de connaissances et consigne les décisions d’un agent IA. Elle se place sous votre modèle de langage, votre base vectorielle et votre framework d’agents sans les remplacer.",
    "metaDescription": "Semantica conserve les décisions d’agents et leurs sources. Ce qu’il n’explique pas, ce qu’il exige et les offres qui ne sont pas encore prêtes.",
    "twitterDescription": "Semantica : une piste d’audit pour agents IA sous forme de bibliothèque Python, et ce qu’elle n’explique pas.",
    "audience": "Développeurs qui doivent montrer pourquoi un agent a agi et veulent savoir ce que Semantica exécute en local, ce qu’il exige et où s’arrêtent ses explications.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Semantica",
    "targetKeywords": [
      "test Semantica",
      "semantica graphe de connaissances",
      "graphe de contexte agents ia",
      "piste d’audit décisions ia",
      "serveur mcp semantica",
      "pip install semantica",
      "graphe de connaissances auto-hébergé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Semantica est une bibliothèque open source gratuite pour les équipes qui doivent retracer ce qu’un agent IA a décidé et sur quelles données.** **Elle documente tout ce qui entoure le modèle, pas son raisonnement interne.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Semantica a-t-il besoin d’un service d’IA dans le cloud ?",
        "answer": "Non. Selon le README, la construction du graphe, le raisonnement et la provenance fonctionnent sans modèle de langage. Si vous en ajoutez un, il peut être dans le cloud ou local via Ollama.",
        "bullets": [
          "Installation avec `pip install semantica` ; pas d’application de bureau.",
          "Serveur MCP, ligne de commande, API REST et vue du graphe dans le navigateur.",
          "La version 0.8.0 date du 8 décembre 2026.",
          "L’offre cloud gérée est indiquée comme en développement."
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
        "label": "Qu’est-ce que Semantica ?",
        "anchor": "what-is-semantica"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Fonctions annoncées par le projet",
        "anchor": "key-features"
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
        "label": "Limites et points non vérifiés",
        "anchor": "who-should-not-use"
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
            "text": "Semantica est une bibliothèque Python qui transforme données et décisions d’agents en un graphe interrogeable avec ses sources."
          },
          {
            "type": "plain-terms",
            "text": "Quand on demande pourquoi votre système d’IA a agi ainsi, vous retrouvez les faits, les sources et les règles enregistrés."
          }
        ],
        "items": [
          "Maintenance : la version 0.8.0 date du 8 décembre 2026 et du code a suivi, aucun avertissement d’abandon ne s’applique.",
          "Licence : MIT pour la bibliothèque.",
          "Explications : au niveau du système seulement, selon le README.",
          "Modèles : facultatifs ; l’usage local via Ollama est mentionné."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le README, la fiche PyPI et le site du projet, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni exécuté Semantica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "content": "**Sachez où s’arrêtent les explications, quelle version de Python il faut et ce qui quitte votre machine quand vous ajoutez un modèle.**",
        "items": [
          "**Pas de vue interne :** selon le README, le raisonnement du modèle reste opaque.",
          "**Python :** versions 3.11.5 à 3.13. Sous 3.10, pip installe une ancienne 0.7.x qui ne reçoit plus de mises à jour.",
          "**Fournisseurs de modèles :** un texte envoyé à un service cloud pour l’extraction quitte votre ordinateur ; avec Ollama, il reste en local.",
          "**Usage serveur :** en production, le projet conseille de définir `SEMANTICA_API_KEY` et d’utiliser Docker ou Kubernetes.",
          "**Offres payantes :** la [page des tarifs](https://getsemantica.ai/pricing) propose un pilote payant ; le cloud géré et l’offre entreprise auto-hébergée sont indiqués comme en développement."
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "Qu’est-ce que Semantica ?",
        "content": [
          "**Semantica ingère fichiers, pages web et bases de données, extrait entités et relations et les range dans un graphe que votre agent interroge.** Chaque décision d’agent peut être enregistrée comme un objet avec catégorie, scénario, justification et résultat, puis recherchée plus tard parmi les cas proches.",
          "Les faits portent leur provenance au format W3C PROV-O, les valeurs contradictoires sont signalées et des moteurs de règles (chaînage avant, Datalog, SPARQL) produisent des conclusions traçables. Le projet vise des domaines réglementés comme la finance et la santé."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**La bibliothèque de base s’installe avec `pip install semantica` ; ajoutez seulement les extras utiles.**"
        ],
        "columns": [
          "Option",
          "Accès"
        ],
        "rows": [
          {
            "Option": "Bibliothèque de base",
            "Accès": "`pip install semantica` ([PyPI](https://pypi.org/project/semantica/))"
          },
          {
            "Option": "Site web",
            "Accès": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "Option": "Documentation",
            "Accès": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "Option": "Code source",
            "Accès": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "Option": "Prix",
            "Accès": "Bibliothèque gratuite ; pilote et entreprise sur devis"
          },
          {
            "Option": "Politique de confidentialité",
            "Accès": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "C’est une bibliothèque pour développeurs : un terminal et Python sont nécessaires."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**Il faut surtout un Python récent ; le README n’indique ni RAM ni GPU minimum.**"
        ],
        "columns": [
          "Élément",
          "Ce qu’indique le projet"
        ],
        "rows": [
          {
            "Élément": "Python",
            "Ce qu’indique le projet": "3.11.5 à 3.13"
          },
          {
            "Élément": "Systèmes",
            "Ce qu’indique le projet": "Installation vérifiée sur Ubuntu, macOS, Windows"
          },
          {
            "Élément": "Modèle de langage",
            "Ce qu’indique le projet": "Facultatif"
          },
          {
            "Élément": "Vue Explorer",
            "Ce qu’indique le projet": "Extra `semantica[explorer]`"
          },
          {
            "Élément": "Embeddings locaux",
            "Ce qu’indique le projet": "Extra `semantica[embeddings-local]`"
          },
          {
            "Élément": "Production",
            "Ce qu’indique le projet": "Docker ou Kubernetes conseillés"
          }
        ],
        "note": "La version 0.8.0 est présentée comme une version de sécurité avec des changements incompatibles : lisez les notes avant de mettre à jour."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par le projet",
        "content": [
          "**Ces points viennent du README ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Journal des décisions.** Enregistrer, rechercher et relier les décisions par causalité.",
          "**Graphes temporels.** Consulter le graphe tel qu’il était à une date passée.",
          "**Conflits et doublons.** Les contradictions sont signalées et les doublons peuvent être fusionnés.",
          "**Serveur MCP.** Outils d’extraction d’entités, de recherche de décisions et de requêtes sur le graphe.",
          "**Explorer.** Un espace de travail dans le navigateur sur 127.0.0.1, port 8000.",
          "**Connecteurs.** Bases de données et plateformes comme Databricks, Snowflake et SAP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon la [politique de confidentialité](https://getsemantica.ai/privacy), la bibliothèque n’envoie aucune donnée aux serveurs du projet et ne collecte aucune télémétrie sauf si vous configurez une intégration qui le fait.** Les statistiques du site web y sont traitées à part.",
          "Ce que vous connectez compte. Un fournisseur de modèle cloud, une base vectorielle hébergée ou une base distante reçoit ce que vous lui envoyez."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet, pas un audit. PromptQuorum n’a pas inspecté le trafic réseau."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Développeurs d’agents** qui doivent justifier des décisions et pas seulement retrouver du contenu proche.",
          "**Équipes data** qui veulent un graphe de connaissances sur leur propre infrastructure.",
          "**Fonctions risque et audit** travaillant avec les développeurs sur la traçabilité."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Pas une application de chat.** Aucun assistant prêt à l’emploi pour les utilisateurs finaux.",
          "**Pas un certificat de conformité.** Une piste de décision ne suffit pas à elle seule face à une loi ou un régulateur.",
          "**Qualité d’extraction.** Elle dépend des modèles et des extras choisis ; nous ne l’avons pas mesurée.",
          "**Références clients.** Les clients cités sur le site n’ont pas été vérifiés."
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
            "Outil": "[Cognee](/fr/power-local-llm/cognee-review)",
            "Plateformes": "Auto-hébergé (Docker)",
            "Licence": "Apache 2.0",
            "Différence principale": "Moteur de mémoire pour agents fondé sur un graphe"
          },
          {
            "Outil": "[Graphify](/fr/power-local-llm/graphify-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Apache 2.0",
            "Différence principale": "Transforme un code source en graphe pour assistants de code"
          },
          {
            "Outil": "[Letta](/fr/power-local-llm/letta-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Apache 2.0",
            "Différence principale": "Agents à mémoire longue"
          }
        ],
        "note": "Plateformes et licences reprennent les articles de ce site ; aucun n’a été comparé à Semantica par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on l’essayer sans écrire de Python ?",
            "a": "En partie. La ligne de commande et Explorer se lancent depuis un terminal, mais bâtir un graphe suppose des compétences de développeur."
          },
          {
            "q": "Comment le relier à Claude Desktop ou à un éditeur ?",
            "a": "Lancez `semantica-mcp` et ajoutez le serveur à la configuration MCP du client, comme le montre le README."
          },
          {
            "q": "Supprimer un nœud l’efface-t-il ?",
            "a": "Le README décrit l’outil MCP `delete_node` comme une suppression douce qui archive le nœud. Tenez-en compte avec des données personnelles."
          },
          {
            "q": "Qui porte le projet ?",
            "a": "Le site désigne Kaif Ahmad comme fondateur. Les pages lues n’indiquent aucun pays d’entreprise."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Semantica convient aux développeurs qui doivent reconstituer pourquoi un agent a agi et acceptent de construire autour d’une bibliothèque. Pour une simple mémoire d’assistant, un outil plus restreint est plus facile."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt Semantica](https://github.com/semantica-agi/semantica) : README, notes de version et licence, lus le 25 décembre 2026.",
          "[semantica sur PyPI](https://pypi.org/project/semantica/) : version 0.8.0 et date.",
          "[Site](https://getsemantica.ai/) et [tarifs](https://getsemantica.ai/pricing).",
          "[Politique de confidentialité](https://getsemantica.ai/privacy)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Cognee](/fr/power-local-llm/cognee-review) : mémoire d’agents fondée sur un graphe.",
          "[Test de Graphify](/fr/power-local-llm/graphify-review) : graphes de connaissances pour le code.",
          "[Test de Letta](/fr/power-local-llm/letta-review) : agents à mémoire longue.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : d’autres outils d’IA locale."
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
    "theme": "RAG & Document Chat",
    "title": "Análisis de Semantica: rastrea decisiones, no el modelo",
    "seoTitle": "Análisis de Semantica: rastrea decisiones, no el modelo",
    "intro": "Semantica es una biblioteca de Python con licencia MIT del [proyecto Semantica](https://getsemantica.ai/). Construye grafos de contexto y de conocimiento y registra las decisiones de un agente de IA. Se sitúa por debajo de tu modelo de lenguaje, tu base vectorial y tu framework de agentes sin sustituirlos.",
    "metaDescription": "Semantica guarda las decisiones de agentes y sus fuentes. Mira qué no explica, qué necesita y qué ofertas de pago todavía están en desarrollo.",
    "twitterDescription": "Semantica: un registro de auditoría para agentes de IA como biblioteca de Python, y lo que no explica.",
    "audience": "Desarrolladores que deben mostrar por qué actuó un agente y quieren saber qué ejecuta Semantica en local, qué exige y dónde terminan sus explicaciones.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Semantica",
    "targetKeywords": [
      "análisis de Semantica",
      "semantica grafo de conocimiento",
      "grafo de contexto para agentes",
      "auditoría de decisiones de ia",
      "servidor mcp semantica",
      "pip install semantica",
      "grafo de conocimiento autoalojado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Semantica es una biblioteca gratuita de código abierto para equipos que deben rastrear qué decidió un agente de IA y en qué datos se basó.** **Documenta todo lo que rodea al modelo, no su razonamiento interno.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Necesita Semantica un servicio de IA en la nube?",
        "answer": "No. Según el README, la construcción del grafo, el razonamiento y la procedencia funcionan sin ningún modelo de lenguaje. Si añades uno, puede ser en la nube o local mediante Ollama.",
        "bullets": [
          "Se instala con `pip install semantica`; no hay app de escritorio.",
          "Incluye servidor MCP, línea de comandos, API REST y vista del grafo en el navegador.",
          "La versión 0.8.0 se publicó el 8 de diciembre de 2026.",
          "La oferta de nube gestionada figura como en desarrollo."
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
        "label": "¿Qué es Semantica?",
        "anchor": "what-is-semantica"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones que declara el proyecto",
        "anchor": "key-features"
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
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "Semantica es una biblioteca de Python que convierte datos y decisiones de agentes en un grafo consultable con sus fuentes."
          },
          {
            "type": "plain-terms",
            "text": "Cuando alguien pregunte por qué tu sistema de IA hizo algo, puedes consultar los hechos, fuentes y reglas registrados."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.8.0 es del 8 de diciembre de 2026 y hubo cambios de código después; no hay aviso de proyecto abandonado.",
          "Licencia: MIT para la biblioteca.",
          "Explicaciones: solo a nivel de sistema, según el README.",
          "Modelos: opcionales; se menciona el uso local con Ollama."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en el README, la ficha de PyPI y la web del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni ejecutado Semantica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Conviene saber dónde terminan las explicaciones, qué Python necesitas y qué sale de tu equipo al añadir un modelo.**",
        "items": [
          "**Sin ver dentro del modelo:** según el README, su razonamiento interno sigue siendo opaco.",
          "**Python:** versiones 3.11.5 a 3.13. Con 3.10, pip instala una 0.7.x antigua que ya no recibe actualizaciones.",
          "**Proveedores de modelos:** el texto que envíes a un servicio en la nube para extraer datos sale de tu equipo; con Ollama se queda en local.",
          "**Uso como servidor:** en producción el proyecto pide definir `SEMANTICA_API_KEY` y usar Docker o Kubernetes.",
          "**Ofertas de pago:** la [página de precios](https://getsemantica.ai/pricing) ofrece un piloto de pago; la nube gestionada y la versión empresarial autoalojada figuran como en desarrollo."
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "¿Qué es Semantica?",
        "content": [
          "**Semantica ingiere archivos, páginas web y bases de datos, extrae entidades y relaciones y las guarda en un grafo que tu agente consulta.** Cada decisión de un agente puede registrarse como un objeto con categoría, escenario, razonamiento y resultado, y buscarse después entre casos parecidos.",
          "Los hechos llevan procedencia en formato W3C PROV-O, los valores contradictorios se marcan y los motores de reglas (encadenamiento hacia delante, Datalog, SPARQL) dan conclusiones rastreables. El proyecto apunta a sectores regulados como finanzas y sanidad."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La biblioteca base se instala con `pip install semantica`; añade solo los extras que necesites.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Biblioteca base",
            "Cómo conseguirlo": "`pip install semantica` ([PyPI](https://pypi.org/project/semantica/))"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "Opción": "Documentación",
            "Cómo conseguirlo": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Biblioteca gratuita; piloto y empresa a consultar"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "Es una biblioteca para desarrolladores: hacen falta una terminal y Python."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**Lo principal es un Python actual; el README no indica RAM ni GPU mínimas.**"
        ],
        "columns": [
          "Elemento",
          "Lo que indica el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Python",
            "Lo que indica el proyecto": "3.11.5 a 3.13"
          },
          {
            "Elemento": "Sistemas",
            "Lo que indica el proyecto": "Instalación comprobada en Ubuntu, macOS, Windows"
          },
          {
            "Elemento": "Modelo de lenguaje",
            "Lo que indica el proyecto": "Opcional"
          },
          {
            "Elemento": "Vista Explorer",
            "Lo que indica el proyecto": "Extra `semantica[explorer]`"
          },
          {
            "Elemento": "Embeddings locales",
            "Lo que indica el proyecto": "Extra `semantica[embeddings-local]`"
          },
          {
            "Elemento": "Producción",
            "Lo que indica el proyecto": "Se aconseja Docker o Kubernetes"
          }
        ],
        "note": "La versión 0.8.0 se presenta como versión de seguridad con cambios incompatibles: lee las notas antes de actualizar."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que declara el proyecto",
        "content": [
          "**Estos puntos salen del README; no hemos probado ninguno.**"
        ],
        "items": [
          "**Registro de decisiones.** Guardar, buscar y encadenar decisiones por causa.",
          "**Grafos temporales.** Ver el grafo tal como estaba en una fecha pasada.",
          "**Conflictos y duplicados.** Las contradicciones se marcan y los duplicados se pueden fusionar.",
          "**Servidor MCP.** Herramientas de extracción de entidades, búsqueda de decisiones y consultas al grafo.",
          "**Explorer.** Un entorno en el navegador en 127.0.0.1, puerto 8000.",
          "**Conectores.** Bases de datos y plataformas como Databricks, Snowflake y SAP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según la [política de privacidad](https://getsemantica.ai/privacy), la biblioteca no envía datos a los servidores del proyecto ni recoge telemetría salvo que configures una integración que lo haga.** La analítica de la web se trata aparte.",
          "Lo que conectes importa. Un proveedor de modelos en la nube, una base vectorial alojada o una base remota recibe lo que le envíes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto, no resultados de una auditoría. PromptQuorum no ha examinado el tráfico de red."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores de agentes** que deben justificar decisiones y no solo encontrar texto parecido.",
          "**Equipos de datos** que quieren un grafo de conocimiento en su propia infraestructura.",
          "**Áreas de riesgo y auditoría** que trabajan con desarrollo en la trazabilidad."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**No es una app de chat.** No hay un asistente listo para el usuario final.",
          "**No es un certificado de cumplimiento.** Un rastro de decisiones no basta por sí solo ante una ley o un regulador.",
          "**Calidad de extracción.** Depende de los modelos y extras que elijas; no la hemos medido.",
          "**Clientes citados.** No hemos comprobado los clientes que nombra la web."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[Cognee](/es/power-local-llm/cognee-review)",
            "Plataformas": "Autoalojado (Docker)",
            "Licencia": "Apache 2.0",
            "Diferencia principal": "Motor de memoria para agentes basado en un grafo"
          },
          {
            "Herramienta": "[Graphify](/es/power-local-llm/graphify-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Apache 2.0",
            "Diferencia principal": "Convierte un código fuente en grafo para asistentes de programación"
          },
          {
            "Herramienta": "[Letta](/es/power-local-llm/letta-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Apache 2.0",
            "Diferencia principal": "Agentes con memoria a largo plazo"
          }
        ],
        "note": "Plataformas y licencias según los artículos de este sitio; no se ha probado ninguno frente a Semantica."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo probarlo sin escribir Python?",
            "a": "En parte. La línea de comandos y Explorer se lanzan desde la terminal, pero montar un grafo requiere conocimientos de desarrollo."
          },
          {
            "q": "¿Cómo lo conecto con Claude Desktop o un editor?",
            "a": "Ejecuta `semantica-mcp` y añade el servidor a la configuración MCP del cliente, como muestra el README."
          },
          {
            "q": "¿Borrar un nodo lo elimina?",
            "a": "El README describe la herramienta MCP `delete_node` como un borrado lógico que archiva el nodo. Tenlo en cuenta con datos personales."
          },
          {
            "q": "¿Quién lleva el proyecto?",
            "a": "La web nombra a Kaif Ahmad como fundador. Las páginas leídas no indican el país de ninguna empresa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Semantica encaja con desarrolladores que deben reconstruir por qué actuó un agente y están dispuestos a construir sobre una biblioteca. Si solo buscas memoria para un asistente, una herramienta más acotada es más sencilla."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de Semantica](https://github.com/semantica-agi/semantica): README, notas de versión y licencia, leídos el 25 de diciembre de 2026.",
          "[semantica en PyPI](https://pypi.org/project/semantica/): versión 0.8.0 y fecha.",
          "[Sitio web](https://getsemantica.ai/) y [precios](https://getsemantica.ai/pricing).",
          "[Política de privacidad](https://getsemantica.ai/privacy)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Cognee](/es/power-local-llm/cognee-review): memoria para agentes basada en grafos.",
          "[Análisis de Graphify](/es/power-local-llm/graphify-review): grafos de conocimiento para código.",
          "[Análisis de Letta](/es/power-local-llm/letta-review): agentes con memoria a largo plazo.",
          "[Directorio de software de IA local](/es/directory): más herramientas de IA local."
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
    "theme": "RAG & Document Chat",
    "title": "Análise do Semantica: rastreia decisões, não o modelo",
    "seoTitle": "Análise do Semantica: rastreia decisões, não o modelo",
    "intro": "O Semantica é uma biblioteca Python sob licença MIT do [projeto Semantica](https://getsemantica.ai/). Ele monta grafos de contexto e de conhecimento e registra as decisões de um agente de IA. Fica por baixo do seu modelo de linguagem, banco vetorial e framework de agentes, sem substituí-los.",
    "metaDescription": "O Semantica guarda decisões de agentes e suas fontes. Veja o que ele não explica, o que exige e quais ofertas pagas ainda estão em desenvolvimento.",
    "twitterDescription": "Semantica: trilha de auditoria para agentes de IA em forma de biblioteca Python, e o que ela não explica.",
    "audience": "Desenvolvedores que precisam mostrar por que um agente agiu e querem saber o que o Semantica roda localmente, o que exige e onde as explicações terminam.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Semantica",
    "targetKeywords": [
      "análise do Semantica",
      "semantica grafo de conhecimento",
      "grafo de contexto para agentes",
      "auditoria de decisões de ia",
      "servidor mcp semantica",
      "pip install semantica",
      "grafo de conhecimento auto-hospedado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Semantica é uma biblioteca gratuita de código aberto para equipes que precisam rastrear o que um agente de IA decidiu e em quais dados se baseou.** **Ele documenta tudo ao redor do modelo, não o raciocínio interno dele.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Semantica precisa de um serviço de IA na nuvem?",
        "answer": "Não. Segundo o README, a construção do grafo, o raciocínio e a proveniência funcionam sem nenhum modelo de linguagem. Se você adicionar um, ele pode ser na nuvem ou local pelo Ollama.",
        "bullets": [
          "Instalado com `pip install semantica`; não há app de desktop.",
          "Traz servidor MCP, linha de comando, API REST e visão do grafo no navegador.",
          "A versão 0.8.0 saiu em 8 de dezembro de 2026.",
          "A oferta de nuvem gerenciada aparece como em desenvolvimento."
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
        "label": "O que é o Semantica?",
        "anchor": "what-is-semantica"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Recursos declarados pelo projeto",
        "anchor": "key-features"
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
        "label": "Limites e o que não verificamos",
        "anchor": "who-should-not-use"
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
            "text": "O Semantica é uma biblioteca Python que transforma dados e decisões de agentes em um grafo consultável com as fontes."
          },
          {
            "type": "plain-terms",
            "text": "Quando perguntarem por que seu sistema de IA fez algo, você consulta os fatos, as fontes e as regras registrados."
          }
        ],
        "items": [
          "Manutenção: a versão 0.8.0 é de 8 de dezembro de 2026 e houve mudanças de código depois; não há aviso de projeto parado.",
          "Licença: MIT para a biblioteca.",
          "Explicações: apenas no nível do sistema, segundo o README.",
          "Modelos: opcionais; o uso local com o Ollama está listado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no README, na página do PyPI e no site do projeto, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem rodou o Semantica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Saiba onde as explicações terminam, qual Python é necessário e o que sai do seu computador ao adicionar um modelo.**",
        "items": [
          "**Sem visão interna:** segundo o README, o raciocínio do modelo continua opaco.",
          "**Python:** versões 3.11.5 a 3.13. No 3.10, o pip instala uma 0.7.x antiga sem novas atualizações.",
          "**Provedores de modelo:** texto enviado a um serviço na nuvem para extração sai do computador; com o Ollama fica local.",
          "**Uso como servidor:** em produção o projeto orienta definir `SEMANTICA_API_KEY` e usar Docker ou Kubernetes.",
          "**Ofertas pagas:** a [página de preços](https://getsemantica.ai/pricing) lista um piloto pago; a nuvem gerenciada e a versão empresarial auto-hospedada aparecem como em desenvolvimento."
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "O que é o Semantica?",
        "content": [
          "**O Semantica ingere arquivos, páginas web e bancos de dados, extrai entidades e relações e as guarda em um grafo que o seu agente consulta.** Cada decisão do agente pode ser registrada como um objeto com categoria, cenário, justificativa e resultado, e depois buscada entre casos parecidos.",
          "Os fatos levam proveniência no formato W3C PROV-O, valores contraditórios são sinalizados e motores de regras (encadeamento para frente, Datalog, SPARQL) geram conclusões rastreáveis. O projeto mira áreas reguladas como finanças e saúde."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A biblioteca base é instalada com `pip install semantica`; adicione só os extras necessários.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Biblioteca base",
            "Como obter": "`pip install semantica` ([PyPI](https://pypi.org/project/semantica/))"
          },
          {
            "Opção": "Site",
            "Como obter": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Biblioteca gratuita; piloto e empresa sob consulta"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "É uma biblioteca para desenvolvedores: são necessários um terminal e Python."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**O principal é um Python atual; o README não informa RAM nem GPU mínimas.**"
        ],
        "columns": [
          "Item",
          "O que o projeto informa"
        ],
        "rows": [
          {
            "Item": "Python",
            "O que o projeto informa": "3.11.5 a 3.13"
          },
          {
            "Item": "Sistemas",
            "O que o projeto informa": "Instalação verificada em Ubuntu, macOS, Windows"
          },
          {
            "Item": "Modelo de linguagem",
            "O que o projeto informa": "Opcional"
          },
          {
            "Item": "Visão Explorer",
            "O que o projeto informa": "Extra `semantica[explorer]`"
          },
          {
            "Item": "Embeddings locais",
            "O que o projeto informa": "Extra `semantica[embeddings-local]`"
          },
          {
            "Item": "Produção",
            "O que o projeto informa": "Docker ou Kubernetes recomendados"
          }
        ],
        "note": "A versão 0.8.0 é descrita como versão de segurança com mudanças incompatíveis: leia as notas antes de atualizar."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos declarados pelo projeto",
        "content": [
          "**Estes pontos vêm do README; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Registro de decisões.** Guardar, buscar e encadear decisões por causa.",
          "**Grafos temporais.** Ver o grafo como estava em uma data passada.",
          "**Conflitos e duplicatas.** Contradições são sinalizadas e duplicatas podem ser mescladas.",
          "**Servidor MCP.** Ferramentas de extração de entidades, busca de decisões e consultas ao grafo.",
          "**Explorer.** Um ambiente no navegador em 127.0.0.1, porta 8000.",
          "**Conectores.** Bancos de dados e plataformas como Databricks, Snowflake e SAP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo a [política de privacidade](https://getsemantica.ai/privacy), a biblioteca não envia dados aos servidores do projeto nem coleta telemetria, a menos que você configure uma integração que o faça.** A análise de acessos do site é tratada à parte.",
          "O que você conecta importa. Um provedor de modelo na nuvem, um banco vetorial hospedado ou um banco remoto recebe o que você enviar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto, não resultados de auditoria. O PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores de agentes** que precisam justificar decisões e não só achar textos parecidos.",
          "**Equipes de dados** que querem um grafo de conhecimento na própria infraestrutura.",
          "**Áreas de risco e auditoria** que trabalham com o desenvolvimento na rastreabilidade."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Não é um app de chat.** Não há assistente pronto para o usuário final.",
          "**Não é um certificado de conformidade.** Uma trilha de decisões não atende sozinha a uma lei ou a um regulador.",
          "**Qualidade da extração.** Depende dos modelos e extras escolhidos; não a medimos.",
          "**Clientes citados.** Não conferimos os clientes nomeados no site."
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
            "Ferramenta": "[Cognee](/pt/power-local-llm/cognee-review)",
            "Plataformas": "Auto-hospedado (Docker)",
            "Licença": "Apache 2.0",
            "Principal diferença": "Motor de memória para agentes baseado em grafo"
          },
          {
            "Ferramenta": "[Graphify](/pt/power-local-llm/graphify-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Apache 2.0",
            "Principal diferença": "Transforma um código-fonte em grafo para assistentes de código"
          },
          {
            "Ferramenta": "[Letta](/pt/power-local-llm/letta-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Apache 2.0",
            "Principal diferença": "Agentes com memória de longo prazo"
          }
        ],
        "note": "Plataformas e licenças seguem os artigos deste site; nenhum foi testado contra o Semantica."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Dá para testar sem programar em Python?",
            "a": "Em parte. A linha de comando e o Explorer rodam pelo terminal, mas montar um grafo exige conhecimento de desenvolvimento."
          },
          {
            "q": "Como conectar ao Claude Desktop ou a um editor?",
            "a": "Execute `semantica-mcp` e adicione o servidor à configuração MCP do cliente, como mostra o README."
          },
          {
            "q": "Excluir um nó apaga de vez?",
            "a": "O README descreve a ferramenta MCP `delete_node` como exclusão lógica que arquiva o nó. Considere isso com dados pessoais."
          },
          {
            "q": "Quem mantém o projeto?",
            "a": "O site cita Kaif Ahmad como fundador. As páginas lidas não informam o país de nenhuma empresa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Semantica serve a desenvolvedores que precisam reconstruir por que um agente agiu e aceitam construir em torno de uma biblioteca. Para só dar memória a um assistente, uma ferramenta mais enxuta é mais simples."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do Semantica](https://github.com/semantica-agi/semantica): README, notas de versão e licença, lidos em 25 de dezembro de 2026.",
          "[semantica no PyPI](https://pypi.org/project/semantica/): versão 0.8.0 e data.",
          "[Site](https://getsemantica.ai/) e [preços](https://getsemantica.ai/pricing).",
          "[Política de privacidade](https://getsemantica.ai/privacy)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Cognee](/pt/power-local-llm/cognee-review): memória de agentes baseada em grafo.",
          "[Análise do Graphify](/pt/power-local-llm/graphify-review): grafos de conhecimento para código.",
          "[Análise do Letta](/pt/power-local-llm/letta-review): agentes com memória de longo prazo.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local."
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
    "theme": "RAG & Document Chat",
    "title": "Semanticaレビュー：判断の記録とその限界",
    "seoTitle": "Semanticaレビュー：AIの判断記録とその限界",
    "intro": "Semanticaは[Semanticaプロジェクト](https://getsemantica.ai/)が公開するMITライセンスのPythonライブラリです。コンテキストグラフと知識グラフを構築し、AIエージェントの判断を記録します。言語モデル、ベクトルストア、エージェント基盤を置き換えず、その下の層で動きます。",
    "metaDescription": "SemanticaはAIエージェントの判断と根拠を検索できる形で残すローカルAI向けライブラリです。説明できない範囲、必要環境、開発中の有料サービスを導入前に確認しましょう。",
    "twitterDescription": "Semanticaレビュー：AIエージェントの監査記録を作るPythonライブラリと、その説明の限界。",
    "audience": "エージェントがなぜそう動いたかを示す必要があり、Semanticaがローカルで何を実行し、何が必要で、どこまで説明できるのかを知りたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Semantica レビュー",
    "targetKeywords": [
      "Semantica レビュー",
      "semantica 知識グラフ",
      "AIエージェント コンテキストグラフ",
      "AI 判断 監査ログ",
      "semantica mcp サーバー",
      "pip install semantica",
      "知識グラフ 自社運用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Semanticaは、AIエージェントが何を判断し、どのデータに基づいたかを追跡する必要があるチーム向けの無料オープンソースライブラリです。** **記録するのはモデルの周りの出来事で、モデル内部の思考ではありません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Semanticaにはクラウドのサービスが必要ですか？",
        "answer": "いいえ。READMEによると、グラフの構築、推論、来歴の記録は言語モデルなしで動きます。使う場合はクラウドの事業者か、Ollama経由のローカルモデルを選べます。",
        "bullets": [
          "`pip install semantica`で導入します。デスクトップアプリはありません。",
          "MCPサーバー、コマンドライン、REST API、ブラウザのグラフ画面を備えます。",
          "バージョン0.8.0は2026年12月8日公開です。",
          "マネージドクラウドは開発中と表示されています。"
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
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Semanticaとは",
        "anchor": "what-is-semantica"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "プロジェクトが説明する機能",
        "anchor": "key-features"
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
        "label": "制限と確認できなかった点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合・代替ツール",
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
            "text": "Semanticaは、データとエージェントの判断を出典付きの検索可能なグラフにするPythonライブラリです。"
          },
          {
            "type": "plain-terms",
            "text": "AIがなぜそうしたのかと聞かれたとき、記録した事実、出典、規則を調べて答えられます。"
          }
        ],
        "items": [
          "保守状況：0.8.0は2026年12月8日付で、その後もコードが更新されており、停止の警告は不要です。",
          "ライセンス：ライブラリはMITです。",
          "説明の範囲：READMEによるとシステム単位のみです。",
          "モデル：任意で、Ollamaによるローカル利用も挙げられています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは2026年12月25日に読んだREADME、PyPIの掲載情報、公式サイトに基づきます。PromptQuorumはSemanticaを導入も実行もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**説明がどこまでか、必要なPythonのバージョン、モデルを足すと何が外に出るかを確認してください。**",
        "items": [
          "**モデル内部は対象外：** READMEは、モデル内部の推論は不透明なままだとしています。",
          "**Python：** 3.11.5から3.13です。3.10ではpipが更新されない旧0.7.x系を入れます。",
          "**モデル事業者：** 抽出のためにクラウドへ送った文章は端末の外に出ます。Ollamaなら手元に残ります。",
          "**サーバー運用：** 本番では`SEMANTICA_API_KEY`を設定し、DockerかKubernetesを使うよう案内されています。",
          "**有料サービス：** [料金ページ](https://getsemantica.ai/pricing)には有料の試験導入があり、マネージドクラウドと自社運用の企業版は開発中とされています。"
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "Semanticaとは",
        "content": [
          "**Semanticaはファイル、ウェブページ、データベースを取り込み、固有表現と関係を抽出して、エージェントが参照するグラフに保存します。** 判断は分類、状況、理由、結果を持つ独立した記録にでき、後から似た事例を検索できます。",
          "事実にはW3C PROV-O形式の来歴が付き、矛盾する値は検出され、規則エンジン（前向き推論、Datalog、SPARQL）が追跡できる結論を出します。金融や医療などの規制分野を想定しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**基本ライブラリは`pip install semantica`で導入し、必要な追加機能だけを足します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "基本ライブラリ",
            "入手方法": "`pip install semantica`（[PyPI](https://pypi.org/project/semantica/)）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "項目": "ドキュメント",
            "入手方法": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "項目": "価格",
            "入手方法": "ライブラリは無料。試験導入と企業版は要問い合わせ"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "開発者向けライブラリのため、ターミナルとPythonが必要です。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**主な条件は新しめのPythonです。READMEはRAMやGPUの最低値を示していません。**"
        ],
        "columns": [
          "項目",
          "プロジェクトの記載"
        ],
        "rows": [
          {
            "項目": "Python",
            "プロジェクトの記載": "3.11.5～3.13"
          },
          {
            "項目": "OS",
            "プロジェクトの記載": "Ubuntu、macOS、Windowsで導入確認"
          },
          {
            "項目": "言語モデル",
            "プロジェクトの記載": "任意"
          },
          {
            "項目": "Explorer画面",
            "プロジェクトの記載": "追加機能`semantica[explorer]`"
          },
          {
            "項目": "ローカル埋め込み",
            "プロジェクトの記載": "追加機能`semantica[embeddings-local]`"
          },
          {
            "項目": "本番運用",
            "プロジェクトの記載": "DockerかKubernetesを推奨"
          }
        ],
        "note": "0.8.0は互換性のない変更を含むセキュリティ版とされています。更新前にリリースノートを読んでください。"
      },
      "features": {
        "id": "key-features",
        "title": "プロジェクトが説明する機能",
        "content": [
          "**以下はREADMEの記載で、当サイトでは試していません。**"
        ],
        "items": [
          "**判断の記録。** 保存、検索、因果関係の連結ができます。",
          "**時点グラフ。** 過去の日付時点のグラフを参照できます。",
          "**矛盾と重複の処理。** 食い違いを検出し、重複を統合できます。",
          "**MCPサーバー。** 固有表現抽出、判断検索、グラフ照会のツールを提供します。",
          "**Explorer。** 127.0.0.1の8000番で開くブラウザ画面です。",
          "**接続先。** DatabricksやSnowflake、SAPなどのデータ基盤に対応します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**[プライバシーポリシー](https://getsemantica.ai/privacy)は、ライブラリが同プロジェクトのサーバーにデータを送らず、送信する連携を自分で設定しない限りテレメトリも集めないとしています。** サイトの解析は別に扱われています。",
          "接続先には注意が必要です。クラウドのモデル事業者、外部のベクトルストア、遠隔のデータベースには、送った内容が届きます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "いずれも同プロジェクトの説明で、監査結果ではありません。PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**エージェント開発者**で、類似検索だけでなく判断の根拠を示したい人。",
          "**データ担当チーム**で、自社基盤に知識グラフを持ちたい場合。",
          "**リスク・監査部門**で、開発者と追跡可能性に取り組む場合。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と確認できなかった点",
        "items": [
          "**チャットアプリではありません。** 利用者向けの完成したアシスタントはありません。",
          "**適合の証明ではありません。** 判断記録だけで法令や監督当局の要件を満たすわけではありません。",
          "**抽出精度。** 選ぶモデルと追加機能に左右され、当サイトは測定していません。",
          "**顧客事例。** サイトに挙がる顧客は確認していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Cognee](/ja/power-local-llm/cognee-review)",
            "対応環境": "自社運用（Docker）",
            "ライセンス": "Apache 2.0",
            "主な違い": "知識グラフを使うエージェント向け記憶エンジン"
          },
          {
            "ツール": "[Graphify](/ja/power-local-llm/graphify-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "Apache 2.0",
            "主な違い": "コードをコーディング支援向けのグラフにする"
          },
          {
            "ツール": "[Letta](/ja/power-local-llm/letta-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "Apache 2.0",
            "主な違い": "長期記憶を持つエージェント"
          }
        ],
        "note": "対応環境とライセンスは当サイト各記事に基づきます。Semanticaとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Pythonを書かずに試せますか？",
            "a": "一部は可能です。コマンドラインとExplorerはターミナルから起動できますが、グラフの構築には開発の知識が必要です。"
          },
          {
            "q": "Claude Desktopやエディタにはどう接続しますか？",
            "a": "READMEの例のとおり、`semantica-mcp`をクライアントのMCP設定に追加します。"
          },
          {
            "q": "ノードを削除すると完全に消えますか？",
            "a": "READMEはMCPツール`delete_node`を、ノードを保管扱いにする論理削除と説明しています。個人情報を扱う場合は考慮してください。"
          },
          {
            "q": "誰が運営していますか？",
            "a": "サイトは創設者としてKaif Ahmad氏を挙げています。確認したページに所在国の記載はありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "エージェントの行動理由を後から再現する必要があり、ライブラリを組み込む手間をかけられる開発者に向いています。アシスタントに記憶を持たせたいだけなら、機能を絞ったツールの方が簡単です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Semanticaのリポジトリ](https://github.com/semantica-agi/semantica)：README、リリースノート、ライセンス（2026年12月25日確認）。",
          "[PyPIのsemantica](https://pypi.org/project/semantica/)：バージョン0.8.0と公開日。",
          "[公式サイト](https://getsemantica.ai/)と[料金ページ](https://getsemantica.ai/pricing)。",
          "[プライバシーポリシー](https://getsemantica.ai/privacy)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Cogneeレビュー](/ja/power-local-llm/cognee-review)：グラフ型のエージェント記憶。",
          "[Graphifyレビュー](/ja/power-local-llm/graphify-review)：コード向けの知識グラフ。",
          "[Lettaレビュー](/ja/power-local-llm/letta-review)：長期記憶を持つエージェント。",
          "[ローカルAIソフト一覧](/ja/directory)：その他のローカルAIツール。"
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
    "theme": "RAG & Document Chat",
    "title": "Semantica 评测：可追溯决策，看不到模型思路",
    "seoTitle": "Semantica 评测：可追溯决策，看不到模型思路",
    "intro": "Semantica 是 [Semantica 项目](https://getsemantica.ai/)发布的 MIT 许可 Python 库，用于构建上下文图谱和知识图谱，并记录 AI 智能体做出的决策。它位于语言模型、向量库和智能体框架之下，不替代它们。",
    "metaDescription": "Semantica 把智能体决策及其依据保存为可查询的记录，是面向本地 AI 开发的开源库。上手前请了解它解释不了什么、需要哪些环境，以及哪些付费服务仍在开发中。",
    "twitterDescription": "Semantica 评测：为 AI 智能体提供审计记录的 Python 库，以及它解释不到的地方。",
    "audience": "需要说明智能体为何这样做，并想了解 Semantica 在本地运行什么、有何要求、解释边界在哪里的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Semantica 评测",
    "targetKeywords": [
      "Semantica 评测",
      "semantica 知识图谱",
      "AI 智能体 上下文图谱",
      "AI 决策 审计记录",
      "semantica mcp 服务器",
      "pip install semantica",
      "自托管知识图谱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Semantica 是免费开源库，适合需要追溯 AI 智能体做了什么决定、依据哪些数据的团队。** **它记录模型周围发生的一切，而不是模型内部的推理。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Semantica 需要云端 AI 服务吗？",
        "answer": "不需要。README 称图谱构建、推理和来源追踪无需任何语言模型即可运行。如果要接入模型，可以用云端服务商，也可以通过 Ollama 用本地模型。",
        "bullets": [
          "用 `pip install semantica` 安装，没有桌面应用。",
          "带有 MCP 服务器、命令行、REST API 和浏览器图谱界面。",
          "0.8.0 版本发布于 2026 年 12 月 8 日。",
          "托管云服务标注为开发中。"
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
        "label": "Semantica 是什么？",
        "anchor": "what-is-semantica"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "项目声明的功能",
        "anchor": "key-features"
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
        "label": "限制与未能核实之处",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类与替代工具",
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
            "text": "Semantica 是一个 Python 库，把数据和智能体决策变成带来源、可查询的图谱。"
          },
          {
            "type": "plain-terms",
            "text": "当有人问你的 AI 系统为什么这样做时，你可以查到记录下来的事实、来源和规则。"
          }
        ],
        "items": [
          "维护情况：0.8.0 发布于 2026 年 12 月 8 日，之后仍有代码更新，无需过期项目警告。",
          "许可：库采用 MIT 许可。",
          "解释范围：README 称仅限系统层面。",
          "模型：可选，列出了通过 Ollama 本地使用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据项目的 README、PyPI 页面和官网，阅读时间为 2026 年 12 月 25 日。PromptQuorum 未安装或运行过 Semantica。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**请先了解解释的边界、所需 Python 版本，以及接入模型后哪些内容会离开本机。**",
        "items": [
          "**看不到模型内部：** README 称模型内部推理仍不透明。",
          "**Python：** 需要 3.11.5 至 3.13。在 3.10 上，pip 会装上不再更新的旧版 0.7.x。",
          "**模型服务商：** 为抽取信息发给云端的文本会离开本机；用 Ollama 则留在本地。",
          "**服务器部署：** 项目建议生产环境设置 `SEMANTICA_API_KEY`，并使用 Docker 或 Kubernetes。",
          "**付费方案：** [价格页面](https://getsemantica.ai/pricing)列有付费试点；托管云和自托管企业版标注为开发中。"
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "Semantica 是什么？",
        "content": [
          "**Semantica 导入文件、网页和数据库，抽取实体与关系，存入供智能体查询的图谱。** 每个决策都可以作为独立对象记录类别、场景、理由和结果，之后检索相似案例。",
          "事实带有 W3C PROV-O 格式的来源信息，矛盾值会被标记，规则引擎（前向链接、Datalog、SPARQL）给出可追溯的结论。项目面向金融、医疗等受监管领域。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**用 `pip install semantica` 安装核心库，按需添加扩展。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "核心库",
            "获取方式": "`pip install semantica`（[PyPI](https://pypi.org/project/semantica/)）"
          },
          {
            "项目": "官网",
            "获取方式": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "项目": "文档",
            "获取方式": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "项目": "价格",
            "获取方式": "库免费；试点和企业版需询价"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "这是开发者库，需要终端和 Python。"
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**主要要求是较新的 Python；README 未给出最低内存或显卡要求。**"
        ],
        "columns": [
          "项目",
          "官方说明"
        ],
        "rows": [
          {
            "项目": "Python",
            "官方说明": "3.11.5 至 3.13"
          },
          {
            "项目": "系统",
            "官方说明": "在 Ubuntu、macOS、Windows 上做安装检查"
          },
          {
            "项目": "语言模型",
            "官方说明": "可选"
          },
          {
            "项目": "Explorer 界面",
            "官方说明": "扩展 `semantica[explorer]`"
          },
          {
            "项目": "本地向量化",
            "官方说明": "扩展 `semantica[embeddings-local]`"
          },
          {
            "项目": "生产部署",
            "官方说明": "建议用 Docker 或 Kubernetes"
          }
        ],
        "note": "0.8.0 被描述为包含不兼容改动的安全版本，升级前请阅读说明。"
      },
      "features": {
        "id": "key-features",
        "title": "项目声明的功能",
        "content": [
          "**以下内容来自 README，本站均未测试。**"
        ],
        "items": [
          "**决策记录。** 保存、检索，并按因果关系串联决策。",
          "**时间图谱。** 查看某一过去日期的图谱状态。",
          "**冲突与去重。** 标记矛盾值，可合并重复项。",
          "**MCP 服务器。** 向 MCP 客户端提供实体抽取、决策检索和图谱查询等工具。",
          "**Explorer。** 在 127.0.0.1 的 8000 端口打开的浏览器工作台。",
          "**连接器。** 支持 Databricks、Snowflake、SAP 等数据平台。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**[隐私政策](https://getsemantica.ai/privacy)称，该库不向项目服务器发送数据，除非你配置了会发送数据的集成，否则也不收集遥测。** 网站访问分析另行说明。",
          "你接入的服务同样重要。云端模型服务商、托管向量库或远程数据库会收到你发送的内容。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是项目自己的说明，并非审计结果。PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**智能体开发者**，需要说明决策依据，而不只是做相似检索。",
          "**数据团队**，希望在自己的基础设施上建知识图谱。",
          "**风控与审计部门**，与开发者一起做可追溯性。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限制与未能核实之处",
        "items": [
          "**不是聊天应用。** 没有面向最终用户的现成助手。",
          "**不是合规证明。** 仅有决策记录并不能满足法律或监管要求。",
          "**抽取质量。** 取决于所选模型和扩展，本站未测量。",
          "**客户案例。** 官网列出的客户未经本站核实。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "工具",
          "平台",
          "许可",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Cognee](/zh/power-local-llm/cognee-review)",
            "平台": "自托管（Docker）",
            "许可": "Apache 2.0",
            "主要区别": "基于知识图谱的智能体记忆引擎"
          },
          {
            "工具": "[Graphify](/zh/power-local-llm/graphify-review)",
            "平台": "macOS, Windows, Linux",
            "许可": "Apache 2.0",
            "主要区别": "把代码库变成供编程助手使用的图谱"
          },
          {
            "工具": "[Letta](/zh/power-local-llm/letta-review)",
            "平台": "macOS, Windows, Linux",
            "许可": "Apache 2.0",
            "主要区别": "带长期记忆的智能体"
          }
        ],
        "note": "平台与许可取自本站各篇文章，未与 Semantica 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不写 Python 能试用吗？",
            "a": "可以试一部分。命令行和 Explorer 从终端启动，但构建图谱仍需要开发能力。"
          },
          {
            "q": "怎样接入 Claude Desktop 或编辑器？",
            "a": "按 README 示例，把 `semantica-mcp` 加到客户端的 MCP 配置中。"
          },
          {
            "q": "删除节点会彻底清除吗？",
            "a": "README 称 MCP 工具 `delete_node` 是归档节点的软删除。处理个人信息时要考虑到这一点。"
          },
          {
            "q": "项目由谁负责？",
            "a": "官网写明创始人为 Kaif Ahmad。所读页面未注明公司所在国家。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "需要事后还原智能体行动原因、并愿意围绕一个库做开发的团队适合用 Semantica。如果只想给助手加记忆，功能更单一的工具更省事。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Semantica 仓库](https://github.com/semantica-agi/semantica)：README、版本说明与许可证，2026 年 12 月 25 日查阅。",
          "[PyPI 上的 semantica](https://pypi.org/project/semantica/)：0.8.0 版本及日期。",
          "[官网](https://getsemantica.ai/)与[价格页面](https://getsemantica.ai/pricing)。",
          "[隐私政策](https://getsemantica.ai/privacy)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Cognee 评测](/zh/power-local-llm/cognee-review)：基于图谱的智能体记忆。",
          "[Graphify 评测](/zh/power-local-llm/graphify-review)：面向代码的知识图谱。",
          "[Letta 评测](/zh/power-local-llm/letta-review)：带长期记忆的智能体。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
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
    "theme": "RAG & Document Chat",
    "title": "مراجعة Semantica: تتبع قرارات الوكيل لا تفكير النموذج",
    "seoTitle": "مراجعة Semantica: تتبع قرارات الوكيل لا تفكير النموذج",
    "intro": "Semantica مكتبة Python برخصة MIT من [مشروع Semantica](https://getsemantica.ai/). تبني رسومًا بيانية للسياق والمعرفة وتسجل القرارات التي يتخذها وكيل الذكاء الاصطناعي. وتعمل تحت النموذج اللغوي ومخزن المتجهات وإطار الوكلاء دون أن تحل محلها.",
    "metaDescription": "تحفظ Semantica قرارات الوكلاء ومصادرها في سجل قابل للاستعلام. اعرف ما لا تفسره وما تحتاج إليه وأي العروض المدفوعة لا تزال قيد التطوير.",
    "twitterDescription": "مراجعة Semantica: سجل تدقيق لوكلاء الذكاء الاصطناعي في مكتبة Python، وما لا يفسره.",
    "audience": "مطورون يحتاجون إلى بيان سبب تصرف الوكيل ويريدون معرفة ما تشغّله Semantica محليًا وما تتطلبه وأين تنتهي تفسيراتها.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Semantica",
    "targetKeywords": [
      "مراجعة Semantica",
      "semantica رسم المعرفة",
      "رسم السياق لوكلاء الذكاء الاصطناعي",
      "سجل تدقيق قرارات",
      "خادم mcp semantica",
      "pip install semantica",
      "رسم معرفة مستضاف ذاتيًا"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Semantica مكتبة مجانية مفتوحة المصدر للفرق التي يجب أن تتتبع ما قرره وكيل الذكاء الاصطناعي والبيانات التي استند إليها.** **وهي توثق كل ما يحيط بالنموذج، لا تفكيره الداخلي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تحتاج Semantica إلى خدمة ذكاء اصطناعي سحابية؟",
        "answer": "لا. وفق README يعمل بناء الرسم والاستنتاج وتتبع المصدر دون أي نموذج لغوي. وإن أضفت نموذجًا فيمكن أن يكون سحابيًا أو محليًا عبر Ollama.",
        "bullets": [
          "تُثبَّت بالأمر `pip install semantica`، ولا يوجد تطبيق سطح مكتب.",
          "تتضمن خادم MCP وسطر أوامر وREST API وعرضًا للرسم في المتصفح.",
          "صدر الإصدار 0.8.0 في 8 ديسمبر 2026.",
          "العرض السحابي المُدار موصوف بأنه قيد التطوير."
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
        "label": "ما هو Semantica؟",
        "anchor": "what-is-semantica"
      },
      {
        "label": "كيف تحصل عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات التي يعلنها المشروع",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يصلح",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "Semantica مكتبة Python تحوّل البيانات وقرارات الوكلاء إلى رسم قابل للاستعلام مع مصادره."
          },
          {
            "type": "plain-terms",
            "text": "حين يُسأل لماذا فعل نظامك الذكي أمرًا ما، يمكنك الرجوع إلى الحقائق والمصادر والقواعد المسجلة."
          }
        ],
        "items": [
          "الصيانة: الإصدار 0.8.0 مؤرخ في 8 ديسمبر 2026 وتلته تغييرات في الشيفرة، فلا ينطبق تحذير المشروع المتوقف.",
          "الرخصة: MIT للمكتبة.",
          "التفسير: على مستوى النظام فقط وفق README.",
          "النماذج: اختيارية، ويُذكر الاستخدام المحلي عبر Ollama."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى ملف README وصفحة PyPI وموقع المشروع، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum مكتبة Semantica ولم يشغّلها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**اعرف أين تنتهي التفسيرات، وأي إصدار من Python تحتاج، وما الذي يغادر جهازك عند إضافة نموذج.**",
        "items": [
          "**لا رؤية داخل النموذج:** يقول README إن استنتاجه الداخلي يبقى غير شفاف.",
          "**Python:** الإصدارات من 3.11.5 إلى 3.13. على 3.10 يثبّت pip إصدارًا قديمًا 0.7.x بلا تحديثات جديدة.",
          "**مزودو النماذج:** النص المرسل إلى خدمة سحابية للاستخراج يغادر جهازك؛ ومع Ollama يبقى محليًا.",
          "**التشغيل كخادم:** ينصح المشروع في الإنتاج بضبط `SEMANTICA_API_KEY` واستخدام Docker أو Kubernetes.",
          "**العروض المدفوعة:** تعرض [صفحة الأسعار](https://getsemantica.ai/pricing) تجربة مدفوعة، أما السحابة المُدارة ونسخة المؤسسات ذاتية الاستضافة فموصوفتان بأنهما قيد التطوير."
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "ما هو Semantica؟",
        "content": [
          "**تستورد Semantica الملفات وصفحات الويب وقواعد البيانات، وتستخرج الكيانات والعلاقات، وتحفظها في رسم يستعلم منه وكيلك.** ويمكن تسجيل كل قرار ككائن مستقل بفئته وسياقه ومبرره ونتيجته، ثم البحث لاحقًا عن حالات مشابهة.",
          "تحمل الحقائق بيانات مصدر بصيغة W3C PROV-O، وتُعلَّم القيم المتعارضة، وتنتج محركات القواعد (الاستدلال الأمامي وDatalog وSPARQL) نتائج قابلة للتتبع. ويستهدف المشروع قطاعات منظمة كالمال والصحة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل عليه",
        "content": [
          "**تُثبَّت المكتبة الأساسية بالأمر `pip install semantica`، وتُضاف الحزم الإضافية عند الحاجة.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "المكتبة الأساسية",
            "طريقة الحصول": "`pip install semantica` ([PyPI](https://pypi.org/project/semantica/))"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "الخيار": "التوثيق",
            "طريقة الحصول": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "المكتبة مجانية؛ التجربة والمؤسسات حسب الطلب"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "هي مكتبة للمطورين: تحتاج إلى طرفية وPython."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**المتطلب الأساسي إصدار حديث من Python، ولا يذكر README حدًا أدنى للذاكرة أو المعالج الرسومي.**"
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع"
        ],
        "rows": [
          {
            "البند": "Python",
            "ما يذكره المشروع": "3.11.5 إلى 3.13"
          },
          {
            "البند": "الأنظمة",
            "ما يذكره المشروع": "فحص التثبيت على Ubuntu وmacOS وWindows"
          },
          {
            "البند": "النموذج اللغوي",
            "ما يذكره المشروع": "اختياري"
          },
          {
            "البند": "واجهة Explorer",
            "ما يذكره المشروع": "الإضافة `semantica[explorer]`"
          },
          {
            "البند": "التضمين المحلي",
            "ما يذكره المشروع": "الإضافة `semantica[embeddings-local]`"
          },
          {
            "البند": "الإنتاج",
            "ما يذكره المشروع": "يُنصح بـ Docker أو Kubernetes"
          }
        ],
        "note": "يوصف الإصدار 0.8.0 بأنه إصدار أمني بتغييرات غير متوافقة مع ما قبله، فاقرأ الملاحظات قبل الترقية."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي يعلنها المشروع",
        "content": [
          "**هذه النقاط من README، ولم نختبر أيًا منها.**"
        ],
        "items": [
          "**سجل القرارات.** حفظ القرارات والبحث فيها وربطها سببيًا.",
          "**رسوم زمنية.** عرض الرسم كما كان في تاريخ سابق.",
          "**التعارض والتكرار.** تُعلَّم التناقضات ويمكن دمج المكرر.",
          "**خادم MCP.** أدوات لاستخراج الكيانات والبحث في القرارات والاستعلام من الرسم.",
          "**Explorer.** مساحة عمل في المتصفح على 127.0.0.1 بالمنفذ 8000.",
          "**الموصلات.** قواعد بيانات ومنصات مثل Databricks وSnowflake وSAP."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول [سياسة الخصوصية](https://getsemantica.ai/privacy) إن المكتبة لا ترسل بيانات إلى خوادم المشروع ولا تجمع قياسًا ما لم تضبط تكاملًا يفعل ذلك.** وتتناول السياسة تحليلات الموقع على حدة.",
          "يبقى ما تربطه بها مهمًا: يتلقى مزود النموذج السحابي أو مخزن المتجهات المستضاف أو قاعدة البيانات البعيدة ما ترسله إليه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع وليست نتائج تدقيق. لم يفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يصلح",
        "items": [
          "**مطورو الوكلاء** الذين يحتاجون إلى تبرير القرارات لا مجرد البحث عن المتشابه.",
          "**فرق البيانات** التي تريد رسم معرفة على بنيتها الخاصة.",
          "**إدارات المخاطر والتدقيق** العاملة مع المطورين على قابلية التتبع."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "الحدود وما لم نتمكن من التحقق منه",
        "items": [
          "**ليست تطبيق دردشة.** لا يوجد مساعد جاهز للمستخدم النهائي.",
          "**ليست شهادة امتثال.** سجل القرارات وحده لا يستوفي قانونًا أو جهة رقابية.",
          "**جودة الاستخراج.** تعتمد على النماذج والإضافات المختارة، ولم نقسها.",
          "**العملاء المذكورون.** لم نتحقق من العملاء الواردين في الموقع."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[Cognee](/ar/power-local-llm/cognee-review)",
            "المنصات": "استضافة ذاتية (Docker)",
            "الرخصة": "Apache 2.0",
            "الفرق الرئيسي": "محرك ذاكرة للوكلاء قائم على رسم المعرفة"
          },
          {
            "الأداة": "[Graphify](/ar/power-local-llm/graphify-review)",
            "المنصات": "macOS, Windows, Linux",
            "الرخصة": "Apache 2.0",
            "الفرق الرئيسي": "يحوّل الشيفرة إلى رسم لمساعدي البرمجة"
          },
          {
            "الأداة": "[Letta](/ar/power-local-llm/letta-review)",
            "المنصات": "macOS, Windows, Linux",
            "الرخصة": "Apache 2.0",
            "الفرق الرئيسي": "وكلاء بذاكرة طويلة الأمد"
          }
        ],
        "note": "المنصات والرخص وفق مقالات هذا الموقع، ولم يُختبر أي منها مقابل Semantica."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن تجربتها دون كتابة Python؟",
            "a": "جزئيًا. يعمل سطر الأوامر وExplorer من الطرفية، لكن بناء الرسم يتطلب خبرة تطوير."
          },
          {
            "q": "كيف أربطها بـ Claude Desktop أو محرر؟",
            "a": "أضف `semantica-mcp` إلى إعدادات MCP في العميل كما يبين README."
          },
          {
            "q": "هل يمحو حذف العقدة بياناتها؟",
            "a": "يصف README أداة `delete_node` في MCP بأنها حذف منطقي يؤرشف العقدة. انتبه لذلك مع البيانات الشخصية."
          },
          {
            "q": "من يدير المشروع؟",
            "a": "يذكر الموقع Kaif Ahmad مؤسسًا. ولا تذكر الصفحات المقروءة بلد أي شركة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب Semantica المطورين الذين يحتاجون إلى إعادة بناء سبب تصرف الوكيل ويقبلون البناء حول مكتبة. وإن كان المطلوب ذاكرة لمساعد فقط، فأداة أضيق نطاقًا أسهل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع Semantica](https://github.com/semantica-agi/semantica): ملف README وملاحظات الإصدار والرخصة، قُرئت في 25 ديسمبر 2026.",
          "[semantica على PyPI](https://pypi.org/project/semantica/): الإصدار 0.8.0 وتاريخه.",
          "[الموقع](https://getsemantica.ai/) و[صفحة الأسعار](https://getsemantica.ai/pricing).",
          "[سياسة الخصوصية](https://getsemantica.ai/privacy)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Cognee](/ar/power-local-llm/cognee-review): ذاكرة وكلاء قائمة على الرسم البياني.",
          "[مراجعة Graphify](/ar/power-local-llm/graphify-review): رسوم معرفة للشيفرة.",
          "[مراجعة Letta](/ar/power-local-llm/letta-review): وكلاء بذاكرة طويلة.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى."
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
    "theme": "RAG & Document Chat",
    "title": "Semantica 리뷰: 결정은 추적해도 모델 속은 못 봅니다",
    "seoTitle": "Semantica 리뷰: 결정은 추적해도 모델 속은 못 봅니다",
    "intro": "Semantica는 [Semantica 프로젝트](https://getsemantica.ai/)가 공개한 MIT 라이선스 Python 라이브러리입니다. 컨텍스트 그래프와 지식 그래프를 만들고 AI 에이전트의 결정을 기록합니다. 언어 모델, 벡터 저장소, 에이전트 프레임워크를 대체하지 않고 그 아래에서 동작합니다.",
    "metaDescription": "Semantica는 에이전트의 결정과 근거를 조회 가능한 기록으로 남기는 로컬 AI용 라이브러리입니다. 설명하지 못하는 범위와 요구 환경, 개발 중인 유료 서비스를 확인하십시오.",
    "twitterDescription": "Semantica 리뷰: AI 에이전트의 감사 기록을 만드는 Python 라이브러리와 설명의 한계입니다.",
    "audience": "에이전트가 왜 그렇게 행동했는지 보여야 하며, Semantica가 로컬에서 무엇을 실행하고 무엇이 필요하며 설명이 어디까지인지 알고 싶은 개발자입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Semantica 리뷰",
    "targetKeywords": [
      "Semantica 리뷰",
      "semantica 지식 그래프",
      "AI 에이전트 컨텍스트 그래프",
      "AI 결정 감사 기록",
      "semantica mcp 서버",
      "pip install semantica",
      "자체 호스팅 지식 그래프"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Semantica는 AI 에이전트가 무엇을 결정했고 어떤 데이터에 근거했는지 추적해야 하는 팀을 위한 무료 오픈소스 라이브러리입니다.** **모델 주변의 일을 기록하며 모델 내부의 추론은 다루지 않습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Semantica에는 클라우드 AI 서비스가 필요합니까?",
        "answer": "아닙니다. README에 따르면 그래프 구축, 추론, 출처 추적은 언어 모델 없이 동작합니다. 모델을 추가한다면 클라우드 업체나 Ollama를 통한 로컬 모델을 쓸 수 있습니다.",
        "bullets": [
          "`pip install semantica`로 설치하며 데스크톱 앱은 없습니다.",
          "MCP 서버, 명령줄, REST API, 브라우저 그래프 화면이 있습니다.",
          "버전 0.8.0은 2026년 12월 8일에 공개되었습니다.",
          "관리형 클라우드는 개발 중으로 표시되어 있습니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Semantica란?",
        "anchor": "what-is-semantica"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "프로젝트가 밝힌 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 점",
        "anchor": "who-should-not-use"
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
            "text": "Semantica는 데이터와 에이전트 결정을 출처가 붙은 조회 가능한 그래프로 바꾸는 Python 라이브러리입니다."
          },
          {
            "type": "plain-terms",
            "text": "AI 시스템이 왜 그랬는지 묻는 사람이 있으면 기록해 둔 사실, 출처, 규칙을 찾아볼 수 있습니다."
          }
        ],
        "items": [
          "유지 보수: 0.8.0은 2026년 12월 8일 자이며 이후에도 코드가 바뀌었으므로 방치 경고는 해당하지 않습니다.",
          "라이선스: 라이브러리는 MIT입니다.",
          "설명 범위: README에 따르면 시스템 수준에 한정됩니다.",
          "모델: 선택 사항이며 Ollama를 통한 로컬 사용이 언급됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 README, PyPI 정보, 공식 사이트를 바탕으로 합니다. PromptQuorum은 Semantica를 설치하거나 실행하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**설명이 어디까지인지, 어떤 Python 버전이 필요한지, 모델을 붙이면 무엇이 외부로 나가는지 확인하십시오.**",
        "items": [
          "**모델 내부는 제외:** README는 모델의 내부 추론은 불투명하게 남는다고 밝힙니다.",
          "**Python:** 3.11.5부터 3.13까지입니다. 3.10에서는 pip가 더 이상 갱신되지 않는 이전 0.7.x를 설치합니다.",
          "**모델 업체:** 추출을 위해 클라우드에 보낸 글은 컴퓨터를 벗어납니다. Ollama를 쓰면 로컬에 남습니다.",
          "**서버 운영:** 운영 환경에서는 `SEMANTICA_API_KEY`를 설정하고 Docker나 Kubernetes를 쓰라고 안내합니다.",
          "**유료 서비스:** [가격 페이지](https://getsemantica.ai/pricing)에는 유료 시범 도입이 있고, 관리형 클라우드와 자체 호스팅 기업판은 개발 중으로 표시되어 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-semantica",
        "title": "Semantica란?",
        "content": [
          "**Semantica는 파일, 웹페이지, 데이터베이스를 읽어 개체와 관계를 추출하고 에이전트가 조회하는 그래프에 저장합니다.** 각 결정은 분류, 상황, 이유, 결과를 담은 별도 객체로 기록해 나중에 비슷한 사례를 찾을 수 있습니다.",
          "사실에는 W3C PROV-O 형식의 출처가 붙고, 모순되는 값은 표시되며, 규칙 엔진(전방 연쇄, Datalog, SPARQL)이 추적 가능한 결론을 냅니다. 금융과 의료 같은 규제 분야를 겨냥합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**`pip install semantica`로 기본 라이브러리를 설치하고 필요한 확장만 추가합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "기본 라이브러리",
            "받는 방법": "`pip install semantica` ([PyPI](https://pypi.org/project/semantica/))"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[getsemantica.ai](https://getsemantica.ai/)"
          },
          {
            "항목": "문서",
            "받는 방법": "[docs.getsemantica.ai](https://docs.getsemantica.ai/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/semantica-agi/semantica](https://github.com/semantica-agi/semantica)"
          },
          {
            "항목": "가격",
            "받는 방법": "라이브러리 무료, 시범·기업판은 문의"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[getsemantica.ai/privacy](https://getsemantica.ai/privacy)"
          }
        ],
        "note": "개발자용 라이브러리이므로 터미널과 Python이 필요합니다."
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**핵심 요구 사항은 최신 Python이며 README는 최소 RAM이나 GPU를 제시하지 않습니다.**"
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "Python",
            "프로젝트 설명": "3.11.5~3.13"
          },
          {
            "항목": "운영체제",
            "프로젝트 설명": "Ubuntu, macOS, Windows에서 설치 점검"
          },
          {
            "항목": "언어 모델",
            "프로젝트 설명": "선택 사항"
          },
          {
            "항목": "Explorer 화면",
            "프로젝트 설명": "확장 `semantica[explorer]`"
          },
          {
            "항목": "로컬 임베딩",
            "프로젝트 설명": "확장 `semantica[embeddings-local]`"
          },
          {
            "항목": "운영 환경",
            "프로젝트 설명": "Docker 또는 Kubernetes 권장"
          }
        ],
        "note": "0.8.0은 호환되지 않는 변경이 포함된 보안 릴리스로 소개되므로 업그레이드 전에 안내를 읽으십시오."
      },
      "features": {
        "id": "key-features",
        "title": "프로젝트가 밝힌 기능",
        "content": [
          "**다음 내용은 README에서 가져왔으며 직접 시험하지 않았습니다.**"
        ],
        "items": [
          "**결정 기록.** 결정을 저장하고 검색하며 인과 관계로 잇습니다.",
          "**시점 그래프.** 과거 특정 날짜의 그래프를 볼 수 있습니다.",
          "**충돌과 중복 처리.** 모순을 표시하고 중복을 합칠 수 있습니다.",
          "**MCP 서버.** 개체 추출, 결정 검색, 그래프 조회 도구를 제공합니다.",
          "**Explorer.** 127.0.0.1의 8000번 포트에서 열리는 브라우저 작업 화면입니다.",
          "**커넥터.** Databricks, Snowflake, SAP 같은 데이터 플랫폼을 지원합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**[개인정보 처리방침](https://getsemantica.ai/privacy)은 라이브러리가 프로젝트 서버로 데이터를 보내지 않으며, 데이터를 보내는 연동을 직접 설정하지 않는 한 원격 측정도 하지 않는다고 밝힙니다.** 웹사이트 분석은 따로 다룹니다.",
          "연결하는 대상이 중요합니다. 클라우드 모델 업체, 호스팅 벡터 저장소, 원격 데이터베이스는 보낸 내용을 받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 통신을 검사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**에이전트 개발자** 가운데 유사 검색을 넘어 결정 근거를 보여야 하는 사람입니다.",
          "**데이터 팀**으로, 자체 인프라에 지식 그래프를 두려는 경우입니다.",
          "**위험·감사 부서**가 개발자와 추적 가능성을 다루는 경우입니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 확인하지 못한 점",
        "items": [
          "**채팅 앱이 아닙니다.** 최종 사용자용 완성 비서는 없습니다.",
          "**규정 준수 증명이 아닙니다.** 결정 기록만으로 법이나 감독 요건이 충족되지는 않습니다.",
          "**추출 품질.** 선택한 모델과 확장에 달려 있으며 측정하지 않았습니다.",
          "**고객 사례.** 웹사이트에 나온 고객은 확인하지 않았습니다."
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
            "도구": "[Cognee](/ko/power-local-llm/cognee-review)",
            "플랫폼": "자체 호스팅(Docker)",
            "라이선스": "Apache 2.0",
            "주요 차이": "지식 그래프 기반 에이전트 메모리 엔진"
          },
          {
            "도구": "[Graphify](/ko/power-local-llm/graphify-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "Apache 2.0",
            "주요 차이": "코드베이스를 코딩 도우미용 그래프로 변환"
          },
          {
            "도구": "[Letta](/ko/power-local-llm/letta-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "Apache 2.0",
            "주요 차이": "장기 기억을 가진 에이전트"
          }
        ],
        "note": "플랫폼과 라이선스는 이 사이트의 각 글을 따랐으며 Semantica와 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Python 코드를 쓰지 않고 시험할 수 있습니까?",
            "a": "일부는 가능합니다. 명령줄과 Explorer는 터미널에서 실행되지만 그래프 구축에는 개발 지식이 필요합니다."
          },
          {
            "q": "Claude Desktop이나 편집기에는 어떻게 연결합니까?",
            "a": "README 예시처럼 클라이언트의 MCP 설정에 `semantica-mcp`를 추가합니다."
          },
          {
            "q": "노드를 삭제하면 완전히 지워집니까?",
            "a": "README는 MCP 도구 `delete_node`를 노드를 보관 처리하는 소프트 삭제로 설명합니다. 개인정보를 다룬다면 고려하십시오."
          },
          {
            "q": "누가 운영합니까?",
            "a": "웹사이트는 창업자로 Kaif Ahmad를 밝힙니다. 읽은 페이지에는 회사 국가가 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "에이전트가 그렇게 행동한 이유를 되짚어야 하고 라이브러리를 중심으로 개발할 수 있는 팀에 적합합니다. 비서에 기억만 더하려면 범위가 좁은 도구가 더 간단합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Semantica 저장소](https://github.com/semantica-agi/semantica): README, 릴리스 안내, 라이선스(2026년 12월 25일 확인).",
          "[PyPI의 semantica](https://pypi.org/project/semantica/): 버전 0.8.0과 날짜.",
          "[웹사이트](https://getsemantica.ai/)와 [가격 페이지](https://getsemantica.ai/pricing).",
          "[개인정보 처리방침](https://getsemantica.ai/privacy)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Cognee 리뷰](/ko/power-local-llm/cognee-review): 그래프 기반 에이전트 메모리입니다.",
          "[Graphify 리뷰](/ko/power-local-llm/graphify-review): 코드용 지식 그래프입니다.",
          "[Letta 리뷰](/ko/power-local-llm/letta-review): 장기 기억 에이전트입니다.",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 다른 로컬 AI 도구입니다."
        ]
      }
    }
  },
}
