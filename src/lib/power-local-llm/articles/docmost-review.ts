// Docmost Review: self-hosted team wiki with AGPL-3.0 community edition and paid AI features
// Slug: docmost-review
// Facts read 2026-12-22 from docmost.com (home, pricing, privacy, terms), docmost.com/docs (installation, editions, AI setup, user guide AI), github.com/docmost/docmost (README, releases v0.98.2, commits, GitHub API). Not hands-on tested, no network capture. Website compliance claims (ISO, SOC 2, ITAR, FedRAMP, GDPR) were NOT repeated and not verified.
// Stale-project warning is OFF (newest commit 2026-12-21, release v0.98.2 on 2026-12-19). HQ flag US from the governing-law clause of the Terms (Delaware) and Docmost, Inc. as data controller.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-en.webp",
    "title": "Docmost Review: Self-Hosted Team Wiki with Paid AI Features and an MCP Server",
    "seoTitle": "Docmost Review: Self-Hosted Wiki, AI in Paid Editions",
    "intro": "Docmost is an open-source collaborative wiki that you run on your own servers with Docker. The free community edition is AGPL-3.0; the paid Business and Enterprise editions add AI chat, AI search and an MCP server that can use Ollama or cloud models. This review covers editions, setup, the AI options, privacy and limits.",
    "metaDescription": "Docmost is a self-hosted team wiki: AGPL-3.0 community edition, paid Business and Enterprise editions with AI chat, semantic search and MCP using Ollama, OpenAI or Gemini. Editions, setup and privacy checked.",
    "twitterDescription": "Docmost review: self-hosted wiki with a free AGPL-3.0 edition and paid AI features (chat, semantic search, MCP) that can run on Ollama or cloud models. Sources checked, not hands-on tested.",
    "audience": "Teams that want a self-hosted wiki as an alternative to hosted tools, who need to know which features are free, what the AI features require and where AI requests go.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "docmost review",
      "docmost self hosted wiki",
      "docmost ai ollama",
      "docmost mcp server",
      "docmost community vs business"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docmost is an open-source collaborative wiki that runs on your own servers, with a free AGPL-3.0 community edition and paid Business and Enterprise editions.** The AI features (Ask AI in the editor, AI Answers in search, AI Chat and an MCP server) belong to the paid editions and use a provider the admin configures: OpenAI or compatible endpoints, Google Gemini or local models through Ollama. This review rests on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Docmost run its AI on local models?",
        "answer": "It can. According to the documentation, self-hosted instances on the Business or Enterprise edition can use OpenAI, OpenAI-compatible providers, Google Gemini or local models through Ollama, so AI requests stay on your own network only if you choose a local provider. The free community edition does not include the AI features.",
        "bullets": [
          "Community edition free under AGPL-3.0; Business and Enterprise need a licence key.",
          "AI search needs PostgreSQL with the pgvector extension.",
          "Latest release read: 0.98.2, published on 19 December 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Docmost",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-docmost"
      },
      {
        "label": "Editions and AI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docmost is an open-source, self-hosted team wiki with real-time collaboration; its paid editions add AI chat, semantic search and an MCP server that can run on local or cloud models."
          },
          {
            "type": "plain-terms",
            "text": "You install Docmost on your own server and your team writes and organises pages in the browser. If you buy a paid edition and switch AI on, an admin chooses which model provider answers, including a local one."
          }
        ],
        "items": [
          "Editions: Open Source (free, AGPL-3.0), Business and Enterprise (commercial licences activated with a licence key).",
          "Self-hosted with Docker; the pricing FAQ says data never leaves your servers, which does not cover AI requests sent to a cloud provider.",
          "AI features (Ask AI, AI Answers, AI Chat) and the MCP server are listed for the Business and Enterprise editions.",
          "Supported AI providers include OpenAI and compatible endpoints, Google Gemini and Ollama; AI search needs PostgreSQL with pgvector.",
          "Latest release read: 0.98.2, published on 19 December 2026; the pricing page lists Business at $6 per seat per month billed annually with a 10-seat minimum."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Docmost",
        "content": [
          "**Install Docmost with Docker on your own server; Docker is the recommended mode.** The installation page has you download a docker-compose.yml file, edit its settings and start it; a paid licence key, which you can request as a trial, activates Business or Enterprise features."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[docmost.com](https://docmost.com)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Desktop download](https://docmost.com/docs/installation)"
          },
          {
            "Item": "Price and licences",
            "Link": "[Price and licences](https://docmost.com/pricing)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://docmost.com/docs)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/docmost/docmost)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "The pricing page shows the Business edition at $6 per seat per month billed annually with a minimum of 10 seats, and Enterprise at custom pricing. Prices are in USD. Prices in your country may vary."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Docmost"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Docmost": "0.98.2"
          },
          {
            "Attribute": "Released",
            "Docmost": "19 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Docmost": "Last commit 21 December 2026"
          },
          {
            "Attribute": "Licence",
            "Docmost": "AGPL-3.0 (Open Source edition); Business and Enterprise commercially licensed"
          },
          {
            "Attribute": "Platform",
            "Docmost": "Self-hosted (Docker), used in the browser"
          },
          {
            "Attribute": "Price",
            "Docmost": "Free community edition; Business $6 per seat per month, billed annually"
          },
          {
            "Attribute": "Maker",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "What Docmost Does",
        "content": [
          "**Docmost is a wiki and documentation tool for teams.** The repository lists real-time collaboration, spaces, groups and permissions, nested pages, diagrams with Draw.io, Excalidraw and Mermaid, page history, public sharing, search and import and export in Markdown, HTML and ZIP.",
          "The README separates what is paid: Bases with table, kanban, calendar and timeline views, integrations, SSO, LDAP, SCIM, AI, a REST API, full-text search in PDF and DOCX attachments and page verification are listed as paid editions features.",
          "The user guide describes three AI features that admins can switch on independently: Ask AI in the editor, AI Answers in search and AI Chat, which can find pages, answer questions and create or edit pages where the user has permission."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Editions, AI Providers and Requirements",
        "content": [
          "**The free community edition has no AI; the AI features need a Business or Enterprise licence key.** The documentation names OpenAI, OpenAI-compatible endpoints, Google Gemini and Ollama as providers.",
          "PromptQuorum did not install Docmost or test any AI provider."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Community edition",
            "What the project says": "Free, AGPL-3.0, core collaboration and search"
          },
          {
            "Item": "Business edition",
            "What the project says": "$6 per seat per month billed annually, 10-seat minimum"
          },
          {
            "Item": "AI providers",
            "What the project says": "OpenAI and compatible, Google Gemini, Ollama (local)"
          },
          {
            "Item": "AI search requirement",
            "What the project says": "PostgreSQL with the pgvector extension"
          },
          {
            "Item": "AI features",
            "What the project says": "Ask AI, AI Answers, AI Chat and an MCP server"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Docmost is self-hosted, but AI requests go wherever the configured provider is.** The pricing FAQ says data never leaves your servers; with OpenAI or Gemini, the text sent to the model does leave them, and with Ollama on your own hardware it does not."
        ],
        "items": [
          "The privacy policy names Docmost, Inc. as owner and data controller of the website and services; for a self-hosted instance, you run the server and store the data.",
          "AI Chat and AI Answers use your workspace content as context, so a cloud provider receives the relevant page text; the documentation lists Ollama as the local option.",
          "Business and Enterprise features need a licence key; PromptQuorum did not check whether licence activation contacts a server.",
          "The website makes compliance statements for on-premises deployments; PromptQuorum did not verify them, and compliance depends on how you run and configure it.",
          "The terms are governed by the laws of Delaware, U.S.A., and PromptQuorum did not inspect network traffic."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmost vs. Alternatives",
        "content": [
          "These workspace and note tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Docmost",
            "Pick it when": "You want a self-hosted team wiki with a free community edition and paid AI features",
            "Price": "Free community edition; paid editions; AGPL-3.0"
          },
          {
            "Tool": "[AppFlowy](/power-local-llm/appflowy-review)",
            "Pick it when": "You want a Notion-style workspace with an AI option that can run on local models",
            "Price": "Freemium; AGPL-3.0"
          },
          {
            "Tool": "[Blinko](/power-local-llm/blinko-review)",
            "Pick it when": "You want a self-hosted personal notes tool with AI you configure yourself",
            "Price": "Free; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Docmost free?",
            "a": "The Open Source edition is free under AGPL-3.0. Business and Enterprise are commercially licensed, and the pricing page lists Business at $6 per seat per month billed annually with a 10-seat minimum. Prices are in USD. Prices in your country may vary."
          },
          {
            "q": "Which AI features does Docmost have?",
            "a": "The documentation lists Ask AI in the editor, AI Answers in search and AI Chat, plus an MCP server, all for the Business and Enterprise editions."
          },
          {
            "q": "Can Docmost use local models?",
            "a": "Yes, according to the documentation: Ollama is a supported provider, alongside OpenAI, OpenAI-compatible providers and Google Gemini. AI search also needs PostgreSQL with pgvector. PromptQuorum did not test it."
          },
          {
            "q": "How do I install Docmost?",
            "a": "The documentation recommends Docker: download the docker-compose.yml file, edit its settings and start it. Business or Enterprise features are activated with a licence key."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Docmost suits teams that want a self-hosted wiki, can run Docker and PostgreSQL, and either use the free community edition or buy the paid editions for AI features, with the option to keep AI on a local provider.",
          "The reservations: the AI features are not in the free edition, AI search needs pgvector, cloud providers receive page text, the website makes compliance claims PromptQuorum did not verify, and it was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project website](https://docmost.com) — features and positioning.",
          "[Pricing page](https://docmost.com/pricing) — editions and prices.",
          "[Privacy policy](https://docmost.com/privacy) — data controller and processing.",
          "[Terms](https://docmost.com/terms) — governing law.",
          "[Installation docs](https://docmost.com/docs/installation) — Docker setup.",
          "[Editions docs](https://docmost.com/docs/editions) — Open Source, Business and Enterprise.",
          "[AI user guide](https://docmost.com/docs/user-guide/ai) — Ask AI, AI Answers and AI Chat.",
          "[GitHub repository](https://github.com/docmost/docmost) — README, licence and releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Obsidian and Logseq AI Plugins](/power-local-llm/obsidian-logseq-ai-plugins) — AI in note and knowledge tools.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-de.webp",
    "title": "Docmost im Test: Selbst gehostetes Team-Wiki mit KI-Funktionen in Bezahl-Editionen und MCP-Server",
    "seoTitle": "Docmost im Test: Selbst gehostetes Wiki, KI in Bezahl-Editionen",
    "intro": "Docmost ist ein quelloffenes, kollaboratives Wiki, das Sie mit Docker auf eigenen Servern betreiben. Die kostenlose Community-Edition steht unter AGPL-3.0; die kostenpflichtigen Editionen Business und Enterprise ergänzen KI-Chat, KI-Suche und einen MCP-Server, die Ollama oder Cloud-Modelle nutzen können. Der Test behandelt Editionen, Einrichtung, KI-Optionen, Datenschutz und Grenzen.",
    "metaDescription": "Docmost ist ein selbst gehostetes Team-Wiki: Community-Edition unter AGPL-3.0, kostenpflichtige Editionen Business und Enterprise mit KI-Chat, semantischer Suche und MCP über Ollama, OpenAI oder Gemini. Editionen, Einrichtung und Datenschutz geprüft.",
    "twitterDescription": "Docmost im Test: selbst gehostetes Wiki mit kostenloser AGPL-3.0-Edition und kostenpflichtigen KI-Funktionen (Chat, semantische Suche, MCP), die mit Ollama oder Cloud-Modellen laufen können. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Teams, die ein selbst gehostetes Wiki als Alternative zu gehosteten Tools suchen und wissen müssen, welche Funktionen kostenlos sind, was die KI-Funktionen voraussetzen und wohin KI-Anfragen gehen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "docmost test",
      "docmost selbst gehostetes wiki",
      "docmost ki ollama",
      "docmost mcp server",
      "docmost community business unterschied"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docmost ist ein quelloffenes, kollaboratives Wiki, das auf Ihren eigenen Servern läuft, mit einer kostenlosen Community-Edition unter AGPL-3.0 und den kostenpflichtigen Editionen Business und Enterprise.** Die KI-Funktionen (Ask AI im Editor, AI Answers in der Suche, AI Chat und ein MCP-Server) gehören zu den Bezahl-Editionen und nutzen einen vom Admin konfigurierten Anbieter: OpenAI oder kompatible Endpunkte, Google Gemini oder lokale Modelle über Ollama. Der Test beruht auf Website, Dokumentation und Repository, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Docmost seine KI mit lokalen Modellen aus?",
        "answer": "Das ist möglich. Laut Dokumentation können selbst gehostete Instanzen der Edition Business oder Enterprise OpenAI, OpenAI-kompatible Anbieter, Google Gemini oder lokale Modelle über Ollama nutzen; KI-Anfragen bleiben also nur dann im eigenen Netz, wenn Sie einen lokalen Anbieter wählen. Die kostenlose Community-Edition enthält die KI-Funktionen nicht.",
        "bullets": [
          "Community-Edition kostenlos unter AGPL-3.0; Business und Enterprise brauchen einen Lizenzschlüssel.",
          "Die KI-Suche braucht PostgreSQL mit der Erweiterung pgvector.",
          "Zuletzt gelesenes Release: 0.98.2 vom 19. Dezember 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Docmost holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-docmost"
      },
      {
        "label": "Editionen und KI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docmost ist ein quelloffenes, selbst gehostetes Team-Wiki mit Echtzeit-Zusammenarbeit; die kostenpflichtigen Editionen ergänzen KI-Chat, semantische Suche und einen MCP-Server, die mit lokalen oder Cloud-Modellen laufen können."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren Docmost auf einem eigenen Server, und Ihr Team schreibt und ordnet Seiten im Browser. Kaufen Sie eine Bezahl-Edition und schalten KI ein, wählt ein Admin, welcher Modellanbieter antwortet, auch ein lokaler."
          }
        ],
        "items": [
          "Editionen: Open Source (kostenlos, AGPL-3.0), Business und Enterprise (kommerzielle Lizenzen, per Lizenzschlüssel aktiviert).",
          "Selbst gehostet mit Docker; laut Preis-FAQ verlassen die Daten Ihre Server nicht, was an einen Cloud-Anbieter gesendete KI-Anfragen nicht abdeckt.",
          "KI-Funktionen (Ask AI, AI Answers, AI Chat) und der MCP-Server sind für die Editionen Business und Enterprise aufgeführt.",
          "Unterstützte KI-Anbieter sind unter anderem OpenAI und kompatible Endpunkte, Google Gemini und Ollama; die KI-Suche braucht PostgreSQL mit pgvector.",
          "Zuletzt gelesenes Release: 0.98.2 vom 19. Dezember 2026; die Preisseite nennt Business mit 6 $ pro Platz und Monat bei jährlicher Abrechnung und mindestens 10 Plätzen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docmost bekommen",
        "content": [
          "**Installieren Sie Docmost mit Docker auf einem eigenen Server; Docker ist der empfohlene Weg.** Die Installationsseite lässt Sie eine docker-compose.yml herunterladen, deren Einstellungen anpassen und starten; ein kostenpflichtiger Lizenzschlüssel, den Sie als Test anfordern können, schaltet Business- oder Enterprise-Funktionen frei."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[docmost.com](https://docmost.com)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Desktop-Download](https://docmost.com/docs/installation)"
          },
          {
            "Angebot": "Preis und Lizenzen",
            "Link": "[Preis und Lizenzen](https://docmost.com/pricing)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://docmost.com/docs)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/docmost/docmost)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "Die Preisseite nennt die Edition Business mit 6 $ pro Platz und Monat bei jährlicher Abrechnung und mindestens 10 Plätzen sowie Enterprise mit individuellem Preis. Die Preise gelten in USD. Preise in Deutschland können abweichen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Docmost"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Docmost": "0.98.2"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Docmost": "19. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Docmost": "Letzter Commit am 21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Docmost": "AGPL-3.0 (Open-Source-Edition); Business und Enterprise kommerziell lizenziert"
          },
          {
            "Merkmal": "Plattform",
            "Docmost": "Selbst gehostet (Docker), Nutzung im Browser"
          },
          {
            "Merkmal": "Preis",
            "Docmost": "Kostenlose Community-Edition; Business 6 $ pro Platz und Monat, jährlich abgerechnet"
          },
          {
            "Merkmal": "Entwickler",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "Was Docmost kann",
        "content": [
          "**Docmost ist ein Wiki- und Dokumentationswerkzeug für Teams.** Das Repository nennt Echtzeit-Zusammenarbeit, Spaces, Gruppen und Berechtigungen, verschachtelte Seiten, Diagramme mit Draw.io, Excalidraw und Mermaid, Seitenverlauf, öffentliches Teilen, Suche sowie Import und Export in Markdown, HTML und ZIP.",
          "Das README trennt, was kostenpflichtig ist: Bases mit Tabellen-, Kanban-, Kalender- und Zeitleistenansicht, Integrationen, SSO, LDAP, SCIM, KI, eine REST-API, Volltextsuche in PDF- und DOCX-Anhängen und Seitenprüfung sind als Funktionen der Bezahl-Editionen aufgeführt.",
          "Das Benutzerhandbuch beschreibt drei KI-Funktionen, die Admins einzeln einschalten können: Ask AI im Editor, AI Answers in der Suche und AI Chat, der Seiten finden, Fragen beantworten und Seiten erstellen oder bearbeiten kann, sofern der Nutzer die Berechtigung hat."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Editionen, KI-Anbieter und Voraussetzungen",
        "content": [
          "**Die kostenlose Community-Edition enthält keine KI; die KI-Funktionen brauchen einen Lizenzschlüssel für Business oder Enterprise.** Die Dokumentation nennt OpenAI, OpenAI-kompatible Endpunkte, Google Gemini und Ollama als Anbieter.",
          "PromptQuorum hat Docmost nicht installiert und keinen KI-Anbieter getestet."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Community-Edition",
            "Laut Projekt": "Kostenlos, AGPL-3.0, Kern-Zusammenarbeit und Suche"
          },
          {
            "Punkt": "Business-Edition",
            "Laut Projekt": "6 $ pro Platz und Monat, jährlich abgerechnet, mindestens 10 Plätze"
          },
          {
            "Punkt": "KI-Anbieter",
            "Laut Projekt": "OpenAI und kompatible, Google Gemini, Ollama (lokal)"
          },
          {
            "Punkt": "Voraussetzung KI-Suche",
            "Laut Projekt": "PostgreSQL mit der Erweiterung pgvector"
          },
          {
            "Punkt": "KI-Funktionen",
            "Laut Projekt": "Ask AI, AI Answers, AI Chat und ein MCP-Server"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Docmost wird selbst gehostet, doch KI-Anfragen gehen dorthin, wo der konfigurierte Anbieter sitzt.** Laut Preis-FAQ verlassen die Daten Ihre Server nicht; bei OpenAI oder Gemini verlässt der an das Modell gesendete Text sie aber, bei Ollama auf eigener Hardware nicht."
        ],
        "items": [
          "Die Datenschutzerklärung nennt Docmost, Inc. als Eigentümer und Verantwortlichen für Website und Dienste; bei einer selbst gehosteten Instanz betreiben Sie den Server und speichern die Daten.",
          "AI Chat und AI Answers nutzen Ihre Workspace-Inhalte als Kontext, sodass ein Cloud-Anbieter den betreffenden Seitentext erhält; die Dokumentation nennt Ollama als lokale Option.",
          "Business- und Enterprise-Funktionen brauchen einen Lizenzschlüssel; PromptQuorum hat nicht geprüft, ob die Lizenzaktivierung einen Server kontaktiert.",
          "Die Website macht Compliance-Aussagen für On-Premises-Betrieb; PromptQuorum hat sie nicht geprüft, und die Compliance hängt davon ab, wie Sie es betreiben und konfigurieren.",
          "Die Bedingungen unterliegen dem Recht von Delaware, USA, und PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmost im Vergleich",
        "content": [
          "Diese Workspace- und Notiz-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Docmost",
            "Wählen, wenn": "Sie ein selbst gehostetes Team-Wiki mit kostenloser Community-Edition und kostenpflichtigen KI-Funktionen wollen",
            "Preis": "Kostenlose Community-Edition; Bezahl-Editionen; AGPL-3.0"
          },
          {
            "Tool": "[AppFlowy](/de/power-local-llm/appflowy-review)",
            "Wählen, wenn": "Sie einen Workspace im Notion-Stil mit KI-Option für lokale Modelle wollen",
            "Preis": "Freemium; AGPL-3.0"
          },
          {
            "Tool": "[Blinko](/de/power-local-llm/blinko-review)",
            "Wählen, wenn": "Sie ein selbst gehostetes persönliches Notiz-Tool mit selbst konfigurierter KI wollen",
            "Preis": "Kostenlos; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Docmost kostenlos?",
            "a": "Die Open-Source-Edition ist unter AGPL-3.0 kostenlos. Business und Enterprise sind kommerziell lizenziert, und die Preisseite nennt Business mit 6 $ pro Platz und Monat bei jährlicher Abrechnung und mindestens 10 Plätzen. Die Preise gelten in USD. Preise in Deutschland können abweichen."
          },
          {
            "q": "Welche KI-Funktionen hat Docmost?",
            "a": "Die Dokumentation nennt Ask AI im Editor, AI Answers in der Suche und AI Chat sowie einen MCP-Server, jeweils für die Editionen Business und Enterprise."
          },
          {
            "q": "Kann Docmost lokale Modelle nutzen?",
            "a": "Ja, laut Dokumentation: Ollama ist ein unterstützter Anbieter, neben OpenAI, OpenAI-kompatiblen Anbietern und Google Gemini. Die KI-Suche braucht außerdem PostgreSQL mit pgvector. PromptQuorum hat es nicht getestet."
          },
          {
            "q": "Wie installiere ich Docmost?",
            "a": "Die Dokumentation empfiehlt Docker: die Datei docker-compose.yml herunterladen, Einstellungen anpassen und starten. Business- oder Enterprise-Funktionen werden mit einem Lizenzschlüssel aktiviert."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Docmost eignet sich für Teams, die ein selbst gehostetes Wiki wollen, Docker und PostgreSQL betreiben können und entweder die kostenlose Community-Edition nutzen oder für die KI-Funktionen die Bezahl-Editionen kaufen, mit der Möglichkeit, KI bei einem lokalen Anbieter zu halten.",
          "Die Vorbehalte: Die KI-Funktionen sind nicht in der kostenlosen Edition, die KI-Suche braucht pgvector, Cloud-Anbieter erhalten Seitentext, die Website macht Compliance-Aussagen, die PromptQuorum nicht geprüft hat, und es wurde nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Projektwebsite](https://docmost.com) — Funktionen und Positionierung.",
          "[Preisseite](https://docmost.com/pricing) — Editionen und Preise.",
          "[Datenschutzerklärung](https://docmost.com/privacy) — Verantwortlicher und Verarbeitung.",
          "[Bedingungen](https://docmost.com/terms) — anwendbares Recht.",
          "[Installationsdokumentation](https://docmost.com/docs/installation) — Docker-Einrichtung.",
          "[Dokumentation zu den Editionen](https://docmost.com/docs/editions) — Open Source, Business und Enterprise.",
          "[KI-Benutzerhandbuch](https://docmost.com/docs/user-guide/ai) — Ask AI, AI Answers und AI Chat.",
          "[GitHub-Repository](https://github.com/docmost/docmost) — README, Lizenz und Releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[KI-Plugins für Obsidian und Logseq](/de/power-local-llm/obsidian-logseq-ai-plugins) — KI in Notiz- und Wissenstools.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-es.webp",
    "title": "Reseña de Docmost: wiki de equipo autoalojada con IA en las ediciones de pago y servidor MCP",
    "seoTitle": "Reseña de Docmost: wiki autoalojada, IA en ediciones de pago",
    "intro": "Docmost es una wiki colaborativa de código abierto que ejecutas en tus propios servidores con Docker. La edición comunitaria gratuita es AGPL-3.0; las ediciones de pago Business y Enterprise añaden chat de IA, búsqueda con IA y un servidor MCP que pueden usar Ollama o modelos en la nube. Esta reseña cubre ediciones, instalación, opciones de IA, privacidad y límites.",
    "metaDescription": "Docmost es una wiki de equipo autoalojada: edición comunitaria AGPL-3.0, ediciones de pago Business y Enterprise con chat de IA, búsqueda semántica y MCP con Ollama, OpenAI o Gemini. Ediciones, instalación y privacidad revisadas.",
    "twitterDescription": "Reseña de Docmost: wiki autoalojada con edición gratuita AGPL-3.0 y funciones de IA de pago (chat, búsqueda semántica, MCP) que pueden usar Ollama o modelos en la nube. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Equipos que quieren una wiki autoalojada como alternativa a herramientas alojadas y necesitan saber qué funciones son gratuitas, qué requieren las funciones de IA y adónde van las peticiones de IA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "reseña docmost",
      "docmost wiki autoalojada",
      "docmost ia ollama",
      "docmost servidor mcp",
      "docmost community vs business"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docmost es una wiki colaborativa de código abierto que se ejecuta en tus propios servidores, con una edición comunitaria gratuita AGPL-3.0 y las ediciones de pago Business y Enterprise.** Las funciones de IA (Ask AI en el editor, AI Answers en la búsqueda, AI Chat y un servidor MCP) pertenecen a las ediciones de pago y usan un proveedor que configura el administrador: OpenAI o endpoints compatibles, Google Gemini o modelos locales mediante Ollama. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Docmost ejecuta su IA con modelos locales?",
        "answer": "Puede hacerlo. Según la documentación, las instancias autoalojadas de la edición Business o Enterprise pueden usar OpenAI, proveedores compatibles con OpenAI, Google Gemini o modelos locales mediante Ollama, así que las peticiones de IA solo se quedan en tu red si eliges un proveedor local. La edición comunitaria gratuita no incluye las funciones de IA.",
        "bullets": [
          "Edición comunitaria gratis con AGPL-3.0; Business y Enterprise necesitan una clave de licencia.",
          "La búsqueda con IA necesita PostgreSQL con la extensión pgvector.",
          "Última versión leída: 0.98.2, publicada el 19 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Docmost",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-docmost"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docmost es una wiki de equipo autoalojada y de código abierto con colaboración en tiempo real; sus ediciones de pago añaden chat de IA, búsqueda semántica y un servidor MCP que pueden usar modelos locales o en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Instalas Docmost en tu propio servidor y tu equipo escribe y organiza páginas en el navegador. Si compras una edición de pago y activas la IA, un administrador elige qué proveedor de modelos responde, incluido uno local."
          }
        ],
        "items": [
          "Ediciones: Open Source (gratis, AGPL-3.0), Business y Enterprise (licencias comerciales activadas con una clave).",
          "Autoalojada con Docker; la FAQ de precios dice que los datos nunca salen de tus servidores, lo que no cubre las peticiones de IA enviadas a un proveedor en la nube.",
          "Las funciones de IA (Ask AI, AI Answers, AI Chat) y el servidor MCP figuran en las ediciones Business y Enterprise.",
          "Los proveedores de IA admitidos incluyen OpenAI y endpoints compatibles, Google Gemini y Ollama; la búsqueda con IA necesita PostgreSQL con pgvector.",
          "Última versión leída: 0.98.2, publicada el 19 de diciembre de 2026; la página de precios indica Business a 6 USD por puesto al mes facturado anualmente, con un mínimo de 10 puestos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Docmost",
        "content": [
          "**Instala Docmost con Docker en tu propio servidor; Docker es el modo recomendado.** La página de instalación indica descargar un archivo docker-compose.yml, editar sus ajustes y arrancarlo; una clave de licencia de pago, que puedes pedir como prueba, activa las funciones Business o Enterprise."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[docmost.com](https://docmost.com)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Descarga de escritorio](https://docmost.com/docs/installation)"
          },
          {
            "Elemento": "Precio y licencias",
            "Enlace": "[Precio y licencias](https://docmost.com/pricing)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://docmost.com/docs)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/docmost/docmost)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "La página de precios muestra la edición Business a 6 USD por puesto al mes facturado anualmente con un mínimo de 10 puestos, y Enterprise a precio personalizado. Los precios están en USD. Los precios en tu país pueden variar."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Docmost"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Docmost": "0.98.2"
          },
          {
            "Atributo": "Publicada",
            "Docmost": "19 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Docmost": "Último commit el 21 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Docmost": "AGPL-3.0 (edición Open Source); Business y Enterprise con licencia comercial"
          },
          {
            "Atributo": "Plataforma",
            "Docmost": "Autoalojada (Docker), uso en el navegador"
          },
          {
            "Atributo": "Precio",
            "Docmost": "Edición comunitaria gratis; Business 6 USD por puesto al mes, facturado anualmente"
          },
          {
            "Atributo": "Autor",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "Qué hace Docmost",
        "content": [
          "**Docmost es una herramienta de wiki y documentación para equipos.** El repositorio enumera colaboración en tiempo real, espacios, grupos y permisos, páginas anidadas, diagramas con Draw.io, Excalidraw y Mermaid, historial de páginas, compartición pública, búsqueda e importación y exportación en Markdown, HTML y ZIP.",
          "El README separa lo que es de pago: Bases con vistas de tabla, kanban, calendario y línea de tiempo, integraciones, SSO, LDAP, SCIM, IA, una API REST, búsqueda de texto completo en adjuntos PDF y DOCX y verificación de páginas figuran como funciones de las ediciones de pago.",
          "La guía de usuario describe tres funciones de IA que los administradores pueden activar por separado: Ask AI en el editor, AI Answers en la búsqueda y AI Chat, que puede encontrar páginas, responder preguntas y crear o editar páginas donde el usuario tiene permiso."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Ediciones, proveedores de IA y requisitos",
        "content": [
          "**La edición comunitaria gratuita no incluye IA; las funciones de IA necesitan una clave de licencia Business o Enterprise.** La documentación nombra OpenAI, endpoints compatibles con OpenAI, Google Gemini y Ollama como proveedores.",
          "PromptQuorum no instaló Docmost ni probó ningún proveedor de IA."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Edición comunitaria",
            "Qué dice el proyecto": "Gratis, AGPL-3.0, colaboración básica y búsqueda"
          },
          {
            "Elemento": "Edición Business",
            "Qué dice el proyecto": "6 USD por puesto al mes facturado anualmente, mínimo de 10 puestos"
          },
          {
            "Elemento": "Proveedores de IA",
            "Qué dice el proyecto": "OpenAI y compatibles, Google Gemini, Ollama (local)"
          },
          {
            "Elemento": "Requisito de la búsqueda con IA",
            "Qué dice el proyecto": "PostgreSQL con la extensión pgvector"
          },
          {
            "Elemento": "Funciones de IA",
            "Qué dice el proyecto": "Ask AI, AI Answers, AI Chat y un servidor MCP"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Docmost se autoaloja, pero las peticiones de IA van adonde esté el proveedor configurado.** La FAQ de precios dice que los datos nunca salen de tus servidores; con OpenAI o Gemini, el texto enviado al modelo sí sale, y con Ollama en tu propio hardware no."
        ],
        "items": [
          "La política de privacidad nombra a Docmost, Inc. como propietaria y responsable del tratamiento del sitio web y los servicios; en una instancia autoalojada, tú ejecutas el servidor y guardas los datos.",
          "AI Chat y AI Answers usan el contenido de tu espacio de trabajo como contexto, así que un proveedor en la nube recibe el texto de las páginas pertinentes; la documentación cita Ollama como opción local.",
          "Las funciones Business y Enterprise necesitan una clave de licencia; PromptQuorum no comprobó si la activación de la licencia contacta con un servidor.",
          "El sitio web hace afirmaciones de cumplimiento para despliegues locales; PromptQuorum no las verificó, y el cumplimiento depende de cómo lo ejecutes y configures.",
          "Las condiciones se rigen por las leyes de Delaware, EE. UU., y PromptQuorum no inspeccionó el tráfico de red."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmost frente a alternativas",
        "content": [
          "Estas herramientas de espacio de trabajo y notas también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Docmost",
            "Elígela cuando": "Quieres una wiki de equipo autoalojada con edición comunitaria gratuita y funciones de IA de pago",
            "Precio": "Edición comunitaria gratis; ediciones de pago; AGPL-3.0"
          },
          {
            "Herramienta": "[AppFlowy](/es/power-local-llm/appflowy-review)",
            "Elígela cuando": "Quieres un espacio de trabajo al estilo Notion con una opción de IA que puede usar modelos locales",
            "Precio": "Freemium; AGPL-3.0"
          },
          {
            "Herramienta": "[Blinko](/es/power-local-llm/blinko-review)",
            "Elígela cuando": "Quieres una herramienta de notas personal autoalojada con IA que configuras tú",
            "Precio": "Gratis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Docmost es gratis?",
            "a": "La edición Open Source es gratuita con AGPL-3.0. Business y Enterprise tienen licencia comercial, y la página de precios indica Business a 6 USD por puesto al mes facturado anualmente con un mínimo de 10 puestos. Los precios están en USD. Los precios en tu país pueden variar."
          },
          {
            "q": "¿Qué funciones de IA tiene Docmost?",
            "a": "La documentación enumera Ask AI en el editor, AI Answers en la búsqueda y AI Chat, además de un servidor MCP, todo para las ediciones Business y Enterprise."
          },
          {
            "q": "¿Docmost puede usar modelos locales?",
            "a": "Sí, según la documentación: Ollama es un proveedor admitido, junto con OpenAI, proveedores compatibles con OpenAI y Google Gemini. La búsqueda con IA también necesita PostgreSQL con pgvector. PromptQuorum no lo probó."
          },
          {
            "q": "¿Cómo instalo Docmost?",
            "a": "La documentación recomienda Docker: descargar el archivo docker-compose.yml, editar sus ajustes y arrancarlo. Las funciones Business o Enterprise se activan con una clave de licencia."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Docmost encaja con equipos que quieren una wiki autoalojada, pueden ejecutar Docker y PostgreSQL y usan la edición comunitaria gratuita o compran las ediciones de pago para las funciones de IA, con la opción de mantener la IA en un proveedor local.",
          "Las reservas: las funciones de IA no están en la edición gratuita, la búsqueda con IA necesita pgvector, los proveedores en la nube reciben el texto de las páginas, el sitio web hace afirmaciones de cumplimiento que PromptQuorum no verificó y no se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio del proyecto](https://docmost.com) — funciones y posicionamiento.",
          "[Página de precios](https://docmost.com/pricing) — ediciones y precios.",
          "[Política de privacidad](https://docmost.com/privacy) — responsable y tratamiento.",
          "[Condiciones](https://docmost.com/terms) — ley aplicable.",
          "[Documentación de instalación](https://docmost.com/docs/installation) — configuración con Docker.",
          "[Documentación de ediciones](https://docmost.com/docs/editions) — Open Source, Business y Enterprise.",
          "[Guía de usuario de IA](https://docmost.com/docs/user-guide/ai) — Ask AI, AI Answers y AI Chat.",
          "[Repositorio de GitHub](https://github.com/docmost/docmost) — README, licencia y versiones."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Plugins de IA para Obsidian y Logseq](/es/power-local-llm/obsidian-logseq-ai-plugins) — IA en herramientas de notas y conocimiento.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-fr.webp",
    "title": "Test de Docmost : wiki d’équipe auto-hébergé avec IA dans les éditions payantes et serveur MCP",
    "seoTitle": "Test de Docmost : wiki auto-hébergé, IA dans les éditions payantes",
    "intro": "Docmost est un wiki collaboratif open source que vous exécutez sur vos propres serveurs avec Docker. L’édition communautaire gratuite est sous AGPL-3.0 ; les éditions payantes Business et Enterprise ajoutent chat IA, recherche IA et serveur MCP, utilisables avec Ollama ou des modèles cloud. Ce test couvre les éditions, l’installation, les options d’IA, la confidentialité et les limites.",
    "metaDescription": "Docmost est un wiki d’équipe auto-hébergé : édition communautaire AGPL-3.0, éditions payantes Business et Enterprise avec chat IA, recherche sémantique et MCP via Ollama, OpenAI ou Gemini. Éditions, installation et confidentialité vérifiées.",
    "twitterDescription": "Test de Docmost : wiki auto-hébergé avec édition gratuite AGPL-3.0 et fonctions d’IA payantes (chat, recherche sémantique, MCP) utilisables avec Ollama ou des modèles cloud. Sources vérifiées, pas de test pratique.",
    "audience": "Équipes qui veulent un wiki auto-hébergé comme alternative aux outils hébergés et doivent savoir quelles fonctions sont gratuites, ce que demandent les fonctions d’IA et où partent les requêtes d’IA.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "test docmost",
      "docmost wiki auto-hébergé",
      "docmost ia ollama",
      "docmost serveur mcp",
      "docmost community business différence"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docmost est un wiki collaboratif open source qui tourne sur vos propres serveurs, avec une édition communautaire gratuite sous AGPL-3.0 et des éditions payantes Business et Enterprise.** Les fonctions d’IA (Ask AI dans l’éditeur, AI Answers dans la recherche, AI Chat et un serveur MCP) relèvent des éditions payantes et utilisent un fournisseur configuré par l’administrateur : OpenAI ou endpoints compatibles, Google Gemini ou modèles locaux via Ollama. Ce test s’appuie sur le site web, la documentation et le dépôt, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Docmost exécute-t-il son IA avec des modèles locaux ?",
        "answer": "C’est possible. Selon la documentation, les instances auto-hébergées de l’édition Business ou Enterprise peuvent utiliser OpenAI, des fournisseurs compatibles OpenAI, Google Gemini ou des modèles locaux via Ollama : les requêtes d’IA ne restent donc sur votre réseau que si vous choisissez un fournisseur local. L’édition communautaire gratuite n’inclut pas les fonctions d’IA.",
        "bullets": [
          "Édition communautaire gratuite sous AGPL-3.0 ; Business et Enterprise demandent une clé de licence.",
          "La recherche IA nécessite PostgreSQL avec l’extension pgvector.",
          "Dernière version lue : 0.98.2, publiée le 19 décembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Docmost",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-docmost"
      },
      {
        "label": "Éditions et IA",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docmost est un wiki d’équipe open source et auto-hébergé avec collaboration en temps réel ; ses éditions payantes ajoutent chat IA, recherche sémantique et serveur MCP, utilisables avec des modèles locaux ou cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez Docmost sur votre propre serveur et votre équipe rédige et organise des pages dans le navigateur. Si vous achetez une édition payante et activez l’IA, un administrateur choisit quel fournisseur de modèles répond, y compris un fournisseur local."
          }
        ],
        "items": [
          "Éditions : Open Source (gratuite, AGPL-3.0), Business et Enterprise (licences commerciales activées par une clé).",
          "Auto-hébergé avec Docker ; la FAQ des prix indique que les données ne quittent jamais vos serveurs, ce qui ne couvre pas les requêtes d’IA envoyées à un fournisseur cloud.",
          "Les fonctions d’IA (Ask AI, AI Answers, AI Chat) et le serveur MCP sont indiqués pour les éditions Business et Enterprise.",
          "Les fournisseurs d’IA pris en charge incluent OpenAI et les endpoints compatibles, Google Gemini et Ollama ; la recherche IA nécessite PostgreSQL avec pgvector.",
          "Dernière version lue : 0.98.2, publiée le 19 décembre 2026 ; la page des prix indique Business à 6 $ par poste et par mois facturé annuellement, avec un minimum de 10 postes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Docmost",
        "content": [
          "**Installez Docmost avec Docker sur votre propre serveur ; Docker est le mode recommandé.** La page d’installation vous fait télécharger un fichier docker-compose.yml, modifier ses réglages et le démarrer ; une clé de licence payante, que vous pouvez demander en essai, active les fonctions Business ou Enterprise."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[docmost.com](https://docmost.com)"
          },
          {
            "Élément": "Téléchargement de bureau",
            "Lien": "[Téléchargement de bureau](https://docmost.com/docs/installation)"
          },
          {
            "Élément": "Prix et licences",
            "Lien": "[Prix et licences](https://docmost.com/pricing)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://docmost.com/docs)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/docmost/docmost)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "La page des prix indique l’édition Business à 6 $ par poste et par mois facturé annuellement avec un minimum de 10 postes, et Enterprise sur devis. Les prix sont en USD. Les prix en France peuvent varier."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Docmost"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Docmost": "0.98.2"
          },
          {
            "Critère": "Publiée le",
            "Docmost": "19 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "Docmost": "Dernier commit le 21 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Docmost": "AGPL-3.0 (édition Open Source) ; Business et Enterprise sous licence commerciale"
          },
          {
            "Critère": "Plateforme",
            "Docmost": "Auto-hébergé (Docker), utilisé dans le navigateur"
          },
          {
            "Critère": "Prix",
            "Docmost": "Édition communautaire gratuite ; Business 6 $ par poste et par mois, facturé annuellement"
          },
          {
            "Critère": "Auteur",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "Ce que fait Docmost",
        "content": [
          "**Docmost est un outil de wiki et de documentation pour les équipes.** Le dépôt liste la collaboration en temps réel, les espaces, les groupes et permissions, les pages imbriquées, les diagrammes Draw.io, Excalidraw et Mermaid, l’historique des pages, le partage public, la recherche et l’import-export en Markdown, HTML et ZIP.",
          "Le README sépare ce qui est payant : Bases avec vues tableau, kanban, calendrier et chronologie, intégrations, SSO, LDAP, SCIM, IA, API REST, recherche plein texte dans les pièces jointes PDF et DOCX et vérification des pages sont listés comme fonctions des éditions payantes.",
          "Le guide utilisateur décrit trois fonctions d’IA que les administrateurs peuvent activer séparément : Ask AI dans l’éditeur, AI Answers dans la recherche et AI Chat, qui peut trouver des pages, répondre à des questions et créer ou modifier des pages là où l’utilisateur a les droits."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Éditions, fournisseurs d’IA et prérequis",
        "content": [
          "**L’édition communautaire gratuite n’inclut pas l’IA ; les fonctions d’IA demandent une clé de licence Business ou Enterprise.** La documentation cite OpenAI, les endpoints compatibles OpenAI, Google Gemini et Ollama comme fournisseurs.",
          "PromptQuorum n’a pas installé Docmost ni testé de fournisseur d’IA."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Édition communautaire",
            "Selon le projet": "Gratuite, AGPL-3.0, collaboration de base et recherche"
          },
          {
            "Élément": "Édition Business",
            "Selon le projet": "6 $ par poste et par mois facturé annuellement, minimum 10 postes"
          },
          {
            "Élément": "Fournisseurs d’IA",
            "Selon le projet": "OpenAI et compatibles, Google Gemini, Ollama (local)"
          },
          {
            "Élément": "Prérequis de la recherche IA",
            "Selon le projet": "PostgreSQL avec l’extension pgvector"
          },
          {
            "Élément": "Fonctions d’IA",
            "Selon le projet": "Ask AI, AI Answers, AI Chat et un serveur MCP"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Docmost est auto-hébergé, mais les requêtes d’IA partent là où se trouve le fournisseur configuré.** La FAQ des prix dit que les données ne quittent jamais vos serveurs ; avec OpenAI ou Gemini, le texte envoyé au modèle les quitte, avec Ollama sur votre propre matériel non."
        ],
        "items": [
          "La politique de confidentialité nomme Docmost, Inc. comme propriétaire et responsable du traitement du site web et des services ; pour une instance auto-hébergée, vous exploitez le serveur et stockez les données.",
          "AI Chat et AI Answers utilisent le contenu de votre espace de travail comme contexte : un fournisseur cloud reçoit donc le texte des pages concernées ; la documentation cite Ollama comme option locale.",
          "Les fonctions Business et Enterprise demandent une clé de licence ; PromptQuorum n’a pas vérifié si l’activation de la licence contacte un serveur.",
          "Le site web formule des déclarations de conformité pour les déploiements sur site ; PromptQuorum ne les a pas vérifiées, et la conformité dépend de la façon dont vous l’exploitez et le configurez.",
          "Les conditions sont régies par le droit du Delaware, États-Unis, et PromptQuorum n’a pas inspecté le trafic réseau."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmost face aux alternatives",
        "content": [
          "Ces outils d’espace de travail et de notes figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Docmost",
            "À choisir si": "Vous voulez un wiki d’équipe auto-hébergé avec édition communautaire gratuite et fonctions d’IA payantes",
            "Prix": "Édition communautaire gratuite ; éditions payantes ; AGPL-3.0"
          },
          {
            "Outil": "[AppFlowy](/fr/power-local-llm/appflowy-review)",
            "À choisir si": "Vous voulez un espace de travail de type Notion avec une option d’IA utilisable avec des modèles locaux",
            "Prix": "Freemium ; AGPL-3.0"
          },
          {
            "Outil": "[Blinko](/fr/power-local-llm/blinko-review)",
            "À choisir si": "Vous voulez un outil de notes personnel auto-hébergé avec une IA que vous configurez vous-même",
            "Prix": "Gratuit ; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Docmost est-il gratuit ?",
            "a": "L’édition Open Source est gratuite sous AGPL-3.0. Business et Enterprise sont sous licence commerciale, et la page des prix indique Business à 6 $ par poste et par mois facturé annuellement avec un minimum de 10 postes. Les prix sont en USD. Les prix en France peuvent varier."
          },
          {
            "q": "Quelles fonctions d’IA propose Docmost ?",
            "a": "La documentation liste Ask AI dans l’éditeur, AI Answers dans la recherche et AI Chat, ainsi qu’un serveur MCP, le tout pour les éditions Business et Enterprise."
          },
          {
            "q": "Docmost peut-il utiliser des modèles locaux ?",
            "a": "Oui, selon la documentation : Ollama est un fournisseur pris en charge, avec OpenAI, les fournisseurs compatibles OpenAI et Google Gemini. La recherche IA nécessite aussi PostgreSQL avec pgvector. PromptQuorum ne l’a pas testé."
          },
          {
            "q": "Comment installer Docmost ?",
            "a": "La documentation recommande Docker : télécharger le fichier docker-compose.yml, modifier ses réglages et le démarrer. Les fonctions Business ou Enterprise s’activent avec une clé de licence."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Docmost convient aux équipes qui veulent un wiki auto-hébergé, savent exploiter Docker et PostgreSQL et utilisent l’édition communautaire gratuite ou achètent les éditions payantes pour les fonctions d’IA, avec la possibilité de garder l’IA chez un fournisseur local.",
          "Les réserves : les fonctions d’IA ne sont pas dans l’édition gratuite, la recherche IA demande pgvector, les fournisseurs cloud reçoivent le texte des pages, le site web formule des déclarations de conformité que PromptQuorum n’a pas vérifiées, et l’outil n’a pas été testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du projet](https://docmost.com) — fonctions et positionnement.",
          "[Page des prix](https://docmost.com/pricing) — éditions et prix.",
          "[Politique de confidentialité](https://docmost.com/privacy) — responsable et traitement.",
          "[Conditions](https://docmost.com/terms) — droit applicable.",
          "[Documentation d’installation](https://docmost.com/docs/installation) — installation avec Docker.",
          "[Documentation des éditions](https://docmost.com/docs/editions) — Open Source, Business et Enterprise.",
          "[Guide utilisateur de l’IA](https://docmost.com/docs/user-guide/ai) — Ask AI, AI Answers et AI Chat.",
          "[Dépôt GitHub](https://github.com/docmost/docmost) — README, licence et versions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Plugins d’IA pour Obsidian et Logseq](/fr/power-local-llm/obsidian-logseq-ai-plugins) — IA dans les outils de notes et de connaissances.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-ja.webp",
    "title": "Docmostレビュー：AI機能は有料版、MCPサーバーも備えたセルフホスト型チームWiki",
    "seoTitle": "Docmostレビュー：セルフホストWiki、AIは有料版",
    "intro": "Docmostは、Dockerで自分のサーバーに設置して使うオープンソースの共同編集Wikiです。無料のコミュニティ版はAGPL-3.0で、有料のBusinessとEnterpriseにはAIチャット、AI検索、MCPサーバーが加わり、Ollamaまたはクラウドモデルを使えます。このレビューでは、エディション、セットアップ、AIの選択肢、プライバシー、制約を確認します。",
    "metaDescription": "Docmostはセルフホスト型のチームWiki。コミュニティ版はAGPL-3.0、有料のBusinessとEnterpriseにはAIチャット、セマンティック検索、MCPがあり、Ollama・OpenAI・Geminiを利用可能。エディション、設置、プライバシーを確認。",
    "twitterDescription": "Docmostのレビュー：無料のAGPL-3.0版と、Ollamaやクラウドモデルで動かせる有料のAI機能（チャット、セマンティック検索、MCP）を備えたセルフホスト型Wiki。出典確認済み、実機検証なし。",
    "audience": "ホスト型ツールの代わりにセルフホストのWikiを探すチームで、どの機能が無料か、AI機能に何が必要か、AIのリクエストがどこへ送られるかを知りたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "docmost レビュー",
      "docmost セルフホスト wiki",
      "docmost AI ollama",
      "docmost mcp サーバー",
      "docmost community business 違い"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docmostは、自分のサーバーで動くオープンソースの共同編集Wikiで、無料のAGPL-3.0コミュニティ版と、有料のBusiness・Enterpriseがあります。** AI機能（エディターのAsk AI、検索のAI Answers、AI Chat、MCPサーバー）は有料版に含まれ、管理者が設定するプロバイダー（OpenAIまたは互換エンドポイント、Google Gemini、Ollama経由のローカルモデル）を使います。このレビューはWebサイト、ドキュメント、リポジトリに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "DocmostはAIをローカルモデルで動かせますか？",
        "answer": "動かせます。ドキュメントによれば、BusinessまたはEnterpriseのセルフホスト環境では、OpenAI、OpenAI互換プロバイダー、Google Gemini、Ollama経由のローカルモデルを使えます。AIのリクエストが自分のネットワーク内にとどまるのは、ローカルのプロバイダーを選んだ場合だけです。無料のコミュニティ版にはAI機能が含まれません。",
        "bullets": [
          "コミュニティ版は無料でAGPL-3.0。BusinessとEnterpriseにはライセンスキーが必要。",
          "AI検索にはpgvector拡張付きのPostgreSQLが必要。",
          "確認した最新リリース：2026年12月19日公開の0.98.2。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Docmostの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-docmost"
      },
      {
        "label": "エディションとAI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docmostは、リアルタイム共同編集を備えたオープンソースのセルフホスト型チームWikiで、有料版にはAIチャット、セマンティック検索、MCPサーバーが加わり、ローカルまたはクラウドのモデルで動かせます。"
          },
          {
            "type": "plain-terms",
            "text": "Docmostを自分のサーバーに設置すると、チームはブラウザーでページを書いて整理できます。有料版を購入してAIをオンにすると、管理者がどのモデルプロバイダーが答えるかを選びます。ローカルのものも選べます。"
          }
        ],
        "items": [
          "エディションはOpen Source（無料、AGPL-3.0）、Business、Enterprise（商用ライセンスで、ライセンスキーで有効化）。",
          "Dockerでセルフホストします。料金FAQはデータがサーバーの外に出ないとしていますが、クラウドプロバイダーへ送るAIのリクエストは対象外です。",
          "AI機能（Ask AI、AI Answers、AI Chat）とMCPサーバーは、BusinessとEnterpriseの機能として記載されています。",
          "対応するAIプロバイダーには、OpenAIと互換エンドポイント、Google Gemini、Ollamaがあり、AI検索にはpgvector付きのPostgreSQLが必要です。",
          "確認した最新リリースは2026年12月19日公開の0.98.2。料金ページはBusinessを年払いで1席あたり月6ドル、最低10席としています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docmostを入手する",
        "content": [
          "**Docmostは、自分のサーバーにDockerで設置します。Dockerが推奨の方法です。** インストールページでは、docker-compose.ymlをダウンロードして設定を編集し、起動します。試用として申請できる有料のライセンスキーで、BusinessまたはEnterpriseの機能が有効になります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[docmost.com](https://docmost.com)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://docmost.com/docs/installation)"
          },
          {
            "項目": "価格とライセンス",
            "リンク": "[価格とライセンス](https://docmost.com/pricing)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docmost.com/docs)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/docmost/docmost)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "料金ページは、Businessを年払いで1席あたり月6ドル、最低10席、Enterpriseを個別見積もりとしています。価格はUSD表記です。価格は地域により異なります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Docmost"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Docmost": "0.98.2"
          },
          {
            "項目": "公開日",
            "Docmost": "2026年12月19日"
          },
          {
            "項目": "最終更新",
            "Docmost": "最終コミット 2026年12月21日"
          },
          {
            "項目": "ライセンス",
            "Docmost": "AGPL-3.0（Open Source版）。BusinessとEnterpriseは商用ライセンス"
          },
          {
            "項目": "プラットフォーム",
            "Docmost": "セルフホスト（Docker）、ブラウザーで利用"
          },
          {
            "項目": "価格",
            "Docmost": "コミュニティ版は無料。Businessは年払いで1席あたり月6ドル"
          },
          {
            "項目": "作者",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "Docmostでできること",
        "content": [
          "**Docmostは、チーム向けのWikiとドキュメント管理ツールです。** リポジトリには、リアルタイム共同編集、スペース、グループと権限、階層ページ、Draw.io・Excalidraw・Mermaidの図表、ページ履歴、公開共有、検索、Markdown・HTML・ZIPでのインポートとエクスポートが挙げられています。",
          "READMEは有料の範囲を分けています。テーブル・カンバン・カレンダー・タイムラインの各ビューを持つBases、連携機能、SSO、LDAP、SCIM、AI、REST API、PDFとDOCX添付の全文検索、ページ検証が有料版の機能として記載されています。",
          "ユーザーガイドは、管理者が個別にオンにできる3つのAI機能を説明しています。エディターのAsk AI、検索のAI Answers、そしてページの検索、質問への回答、権限のあるページの作成や編集ができるAI Chatです。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "エディション、AIプロバイダー、前提条件",
        "content": [
          "**無料のコミュニティ版にAIは含まれず、AI機能にはBusinessまたはEnterpriseのライセンスキーが必要です。** ドキュメントはプロバイダーとして、OpenAI、OpenAI互換エンドポイント、Google Gemini、Ollamaを挙げています。",
          "PromptQuorumはDocmostをインストールしておらず、どのAIプロバイダーも試していません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "コミュニティ版",
            "プロジェクトの説明": "無料、AGPL-3.0、基本の共同編集と検索"
          },
          {
            "項目": "Business版",
            "プロジェクトの説明": "年払いで1席あたり月6ドル、最低10席"
          },
          {
            "項目": "AIプロバイダー",
            "プロジェクトの説明": "OpenAIと互換、Google Gemini、Ollama（ローカル）"
          },
          {
            "項目": "AI検索の前提",
            "プロジェクトの説明": "pgvector拡張付きのPostgreSQL"
          },
          {
            "項目": "AI機能",
            "プロジェクトの説明": "Ask AI、AI Answers、AI Chat、MCPサーバー"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**Docmostはセルフホストですが、AIのリクエストは設定したプロバイダーのある場所へ送られます。** 料金FAQはデータがサーバーの外に出ないとしています。OpenAIやGeminiを使うとモデルに送ったテキストは外に出ますが、自分のハードウェア上のOllamaなら出ません。"
        ],
        "items": [
          "プライバシーポリシーは、Docmost, Inc.をWebサイトとサービスの所有者かつデータ管理者としています。セルフホスト環境では、サーバーを運用しデータを保管するのは自分です。",
          "AI ChatとAI Answersはワークスペースの内容をコンテキストに使うため、クラウドプロバイダーは該当するページのテキストを受け取ります。ドキュメントはローカルの選択肢としてOllamaを挙げています。",
          "BusinessとEnterpriseの機能にはライセンスキーが必要です。ライセンスの有効化がサーバーに接続するかどうかは、PromptQuorumでは確認していません。",
          "Webサイトはオンプレミス運用についてコンプライアンスに関する記述をしていますが、PromptQuorumは確認しておらず、コンプライアンスは運用と設定の方法に左右されます。",
          "利用規約は米国デラウェア州法に準拠するとしており、PromptQuorumはネットワーク通信の確認を行っていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmostと他のツールの比較",
        "content": [
          "ディレクトリには次のワークスペース・ノートツールもあります。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Docmost",
            "こんなときに": "無料のコミュニティ版と有料のAI機能を備えたセルフホスト型チームWikiがほしいとき",
            "価格": "コミュニティ版は無料、有料版あり、AGPL-3.0"
          },
          {
            "ツール": "[AppFlowy](/ja/power-local-llm/appflowy-review)",
            "こんなときに": "ローカルモデルでも動かせるAIの選択肢を備えた、Notion風のワークスペースがほしいとき",
            "価格": "フリーミアム、AGPL-3.0"
          },
          {
            "ツール": "[Blinko](/ja/power-local-llm/blinko-review)",
            "こんなときに": "自分で設定するAIを使える、セルフホスト型の個人ノートツールがほしいとき",
            "価格": "無料、GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Docmostは無料ですか？",
            "a": "Open Source版はAGPL-3.0で無料です。BusinessとEnterpriseは商用ライセンスで、料金ページはBusinessを年払いで1席あたり月6ドル、最低10席としています。価格はUSD表記です。価格は地域により異なります。"
          },
          {
            "q": "DocmostにはどんなAI機能がありますか？",
            "a": "ドキュメントには、エディターのAsk AI、検索のAI Answers、AI Chatと、MCPサーバーが挙げられており、いずれもBusinessとEnterprise向けです。"
          },
          {
            "q": "Docmostはローカルモデルを使えますか？",
            "a": "ドキュメントによれば使えます。OpenAI、OpenAI互換プロバイダー、Google Geminiに加えて、Ollamaが対応プロバイダーです。AI検索にはpgvector付きのPostgreSQLも必要です。PromptQuorumは試していません。"
          },
          {
            "q": "Docmostはどうやってインストールしますか？",
            "a": "ドキュメントはDockerを推奨しています。docker-compose.ymlをダウンロードし、設定を編集して起動します。BusinessやEnterpriseの機能はライセンスキーで有効にします。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Docmostは、セルフホストのWikiがほしく、DockerとPostgreSQLを運用でき、無料のコミュニティ版を使うか、AI機能のために有料版を購入し、必要ならAIをローカルのプロバイダーにとどめたいチームに向いています。",
          "留保点：AI機能は無料版に含まれないこと、AI検索にpgvectorが必要なこと、クラウドプロバイダーがページのテキストを受け取ること、PromptQuorumが確認していないコンプライアンスの記述がWebサイトにあること、実機での検証を行っていないこと。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[プロジェクトのWebサイト](https://docmost.com) — 機能と位置づけ。",
          "[料金ページ](https://docmost.com/pricing) — エディションと価格。",
          "[プライバシーポリシー](https://docmost.com/privacy) — データ管理者と処理。",
          "[利用規約](https://docmost.com/terms) — 準拠法。",
          "[インストールのドキュメント](https://docmost.com/docs/installation) — Dockerでの設置。",
          "[エディションのドキュメント](https://docmost.com/docs/editions) — Open Source、Business、Enterprise。",
          "[AIのユーザーガイド](https://docmost.com/docs/user-guide/ai) — Ask AI、AI Answers、AI Chat。",
          "[GitHubリポジトリ](https://github.com/docmost/docmost) — README、ライセンス、リリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ObsidianとLogseqのAIプラグイン](/ja/power-local-llm/obsidian-logseq-ai-plugins) — ノート・ナレッジツールでのAI。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-zh.webp",
    "title": "Docmost 评测：AI 功能在付费版、带 MCP 服务器的可自托管团队维基",
    "seoTitle": "Docmost 评测：自托管维基，AI 在付费版",
    "intro": "Docmost 是一款开源的协作维基，用 Docker 部署在你自己的服务器上。免费的社区版采用 AGPL-3.0；付费的 Business 和 Enterprise 版增加 AI 聊天、AI 搜索和 MCP 服务器，可使用 Ollama 或云端模型。本评测涵盖版本、安装、AI 选项、隐私和限制。",
    "metaDescription": "Docmost 是可自托管的团队维基：社区版 AGPL-3.0，付费的 Business 和 Enterprise 版提供 AI 聊天、语义搜索和 MCP，可用 Ollama、OpenAI 或 Gemini。已核查版本、安装与隐私。",
    "twitterDescription": "Docmost 评测：可自托管的维基，免费 AGPL-3.0 版加付费 AI 功能（聊天、语义搜索、MCP），可用 Ollama 或云端模型。已核查来源，未实机测试。",
    "audience": "想用自托管维基替代托管工具的团队，需要了解哪些功能免费、AI 功能需要什么、AI 请求会发往哪里。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "docmost 评测",
      "docmost 自托管维基",
      "docmost AI ollama",
      "docmost mcp 服务器",
      "docmost 社区版 商业版 区别"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docmost 是一款运行在你自己服务器上的开源协作维基，提供免费的 AGPL-3.0 社区版，以及付费的 Business 和 Enterprise 版。** AI 功能（编辑器中的 Ask AI、搜索中的 AI Answers、AI Chat 和 MCP 服务器）属于付费版，使用管理员配置的提供商：OpenAI 或兼容端点、Google Gemini，或通过 Ollama 运行的本地模型。本评测依据网站、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Docmost 的 AI 能用本地模型运行吗？",
        "answer": "可以。据文档，Business 或 Enterprise 版的自托管实例可使用 OpenAI、兼容 OpenAI 的提供商、Google Gemini，或通过 Ollama 运行的本地模型，因此只有选择本地提供商时，AI 请求才会留在你自己的网络内。免费社区版不含 AI 功能。",
        "bullets": [
          "社区版免费，采用 AGPL-3.0；Business 和 Enterprise 需要许可证密钥。",
          "AI 搜索需要带 pgvector 扩展的 PostgreSQL。",
          "已查看的最新版本：0.98.2，发布于 2026 年 12 月 19 日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Docmost",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-docmost"
      },
      {
        "label": "版本与 AI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docmost 是一款开源、可自托管的团队维基，支持实时协作；付费版增加 AI 聊天、语义搜索和 MCP 服务器，可使用本地或云端模型。"
          },
          {
            "type": "plain-terms",
            "text": "你把 Docmost 装在自己的服务器上，团队在浏览器里编写和整理页面。购买付费版并开启 AI 后，由管理员选择由哪个模型提供商来回答，也可以选本地的。"
          }
        ],
        "items": [
          "版本：Open Source（免费，AGPL-3.0）、Business 和 Enterprise（商业许可，用许可证密钥激活）。",
          "用 Docker 自托管；定价 FAQ 称数据不会离开你的服务器，但这不涵盖发往云提供商的 AI 请求。",
          "AI 功能（Ask AI、AI Answers、AI Chat）和 MCP 服务器列在 Business 和 Enterprise 版中。",
          "支持的 AI 提供商包括 OpenAI 及兼容端点、Google Gemini 和 Ollama；AI 搜索需要带 pgvector 的 PostgreSQL。",
          "已查看的最新版本为 2026 年 12 月 19 日发布的 0.98.2；定价页列出 Business 为每席位每月 6 美元（按年计费），最少 10 个席位。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Docmost",
        "content": [
          "**用 Docker 把 Docmost 部署到你自己的服务器上；Docker 是推荐方式。** 安装页面要求下载 docker-compose.yml，修改其设置并启动；可申请试用的付费许可证密钥会激活 Business 或 Enterprise 功能。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[docmost.com](https://docmost.com)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://docmost.com/docs/installation)"
          },
          {
            "项目": "价格与许可证",
            "链接": "[价格与许可证](https://docmost.com/pricing)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docmost.com/docs)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/docmost/docmost)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "定价页显示 Business 版为每席位每月 6 美元（按年计费），最少 10 个席位，Enterprise 为定制价格。价格以美元计。你所在地区的价格可能不同。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Docmost"
        ],
        "rows": [
          {
            "项目": "版本",
            "Docmost": "0.98.2"
          },
          {
            "项目": "发布日期",
            "Docmost": "2026 年 12 月 19 日"
          },
          {
            "项目": "最近更新",
            "Docmost": "最后一次提交：2026 年 12 月 21 日"
          },
          {
            "项目": "许可证",
            "Docmost": "AGPL-3.0（Open Source 版）；Business 和 Enterprise 为商业许可"
          },
          {
            "项目": "平台",
            "Docmost": "自托管（Docker），在浏览器中使用"
          },
          {
            "项目": "价格",
            "Docmost": "社区版免费；Business 每席位每月 6 美元，按年计费"
          },
          {
            "项目": "作者",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "Docmost 能做什么",
        "content": [
          "**Docmost 是面向团队的维基和文档工具。** 代码仓库列出了实时协作、空间、分组与权限、嵌套页面、Draw.io、Excalidraw 和 Mermaid 图表、页面历史、公开分享、搜索，以及 Markdown、HTML 和 ZIP 的导入导出。",
          "README 区分了付费内容：带表格、看板、日历和时间线视图的 Bases、集成、SSO、LDAP、SCIM、AI、REST API、PDF 和 DOCX 附件全文搜索，以及页面验证，都列为付费版功能。",
          "用户指南介绍了管理员可分别开启的三项 AI 功能：编辑器中的 Ask AI、搜索中的 AI Answers，以及 AI Chat；AI Chat 可以查找页面、回答问题，并在用户有权限的地方创建或编辑页面。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "版本、AI 提供商与要求",
        "content": [
          "**免费社区版不含 AI；AI 功能需要 Business 或 Enterprise 许可证密钥。** 文档列出的提供商有 OpenAI、兼容 OpenAI 的端点、Google Gemini 和 Ollama。",
          "PromptQuorum 没有安装 Docmost，也没有测试任何 AI 提供商。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "社区版",
            "项目的说法": "免费，AGPL-3.0，核心协作和搜索"
          },
          {
            "项目": "Business 版",
            "项目的说法": "每席位每月 6 美元，按年计费，最少 10 席位"
          },
          {
            "项目": "AI 提供商",
            "项目的说法": "OpenAI 及兼容、Google Gemini、Ollama（本地）"
          },
          {
            "项目": "AI 搜索要求",
            "项目的说法": "带 pgvector 扩展的 PostgreSQL"
          },
          {
            "项目": "AI 功能",
            "项目的说法": "Ask AI、AI Answers、AI Chat 和 MCP 服务器"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**Docmost 是自托管的，但 AI 请求会发往所配置提供商所在之处。** 定价 FAQ 称数据不会离开你的服务器；使用 OpenAI 或 Gemini 时，发给模型的文本会离开，而在自己硬件上用 Ollama 则不会。"
        ],
        "items": [
          "隐私政策将 Docmost, Inc. 列为网站和服务的所有者和数据控制者；对于自托管实例，服务器由你运行，数据由你存储。",
          "AI Chat 和 AI Answers 以你工作区的内容为上下文，因此云提供商会收到相关页面的文本；文档把 Ollama 列为本地选项。",
          "Business 和 Enterprise 功能需要许可证密钥；PromptQuorum 未检查许可证激活是否会联系服务器。",
          "网站对本地部署作出了合规方面的表述；PromptQuorum 未予核实，合规与否取决于你如何运行和配置。",
          "条款受美国特拉华州法律管辖，PromptQuorum 也未检查网络流量。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmost 与其他工具对比",
        "content": [
          "目录中还有下面这些工作区和笔记工具。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Docmost",
            "适合选它的情况": "想要带免费社区版和付费 AI 功能的自托管团队维基",
            "价格": "社区版免费；付费版；AGPL-3.0"
          },
          {
            "工具": "[AppFlowy](/zh/power-local-llm/appflowy-review)",
            "适合选它的情况": "想要带可使用本地模型的 AI 选项的 Notion 风格工作区",
            "价格": "免费增值；AGPL-3.0"
          },
          {
            "工具": "[Blinko](/zh/power-local-llm/blinko-review)",
            "适合选它的情况": "想要可自行配置 AI 的自托管个人笔记工具",
            "价格": "免费；GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Docmost 免费吗？",
            "a": "Open Source 版在 AGPL-3.0 下免费。Business 和 Enterprise 为商业许可，定价页列出 Business 为每席位每月 6 美元（按年计费），最少 10 个席位。价格以美元计。你所在地区的价格可能不同。"
          },
          {
            "q": "Docmost 有哪些 AI 功能？",
            "a": "文档列出了编辑器中的 Ask AI、搜索中的 AI Answers 和 AI Chat，以及 MCP 服务器，均属于 Business 和 Enterprise 版。"
          },
          {
            "q": "Docmost 能使用本地模型吗？",
            "a": "据文档可以：除 OpenAI、兼容 OpenAI 的提供商和 Google Gemini 外，Ollama 也是受支持的提供商。AI 搜索还需要带 pgvector 的 PostgreSQL。PromptQuorum 未测试。"
          },
          {
            "q": "如何安装 Docmost？",
            "a": "文档推荐使用 Docker：下载 docker-compose.yml，修改设置并启动。Business 或 Enterprise 功能用许可证密钥激活。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Docmost 适合想要自托管维基、能运行 Docker 和 PostgreSQL 的团队，可以使用免费社区版，或为 AI 功能购买付费版，并可选择把 AI 留在本地提供商。",
          "需要保留的地方：AI 功能不在免费版中，AI 搜索需要 pgvector，云提供商会收到页面文本，网站有 PromptQuorum 未核实的合规表述，也未做实机测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[项目网站](https://docmost.com) — 功能与定位。",
          "[定价页](https://docmost.com/pricing) — 版本与价格。",
          "[隐私政策](https://docmost.com/privacy) — 数据控制者与处理。",
          "[条款](https://docmost.com/terms) — 适用法律。",
          "[安装文档](https://docmost.com/docs/installation) — Docker 部署。",
          "[版本文档](https://docmost.com/docs/editions) — Open Source、Business 和 Enterprise。",
          "[AI 用户指南](https://docmost.com/docs/user-guide/ai) — Ask AI、AI Answers 和 AI Chat。",
          "[GitHub 仓库](https://github.com/docmost/docmost) — README、许可证和发行版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Obsidian 与 Logseq 的 AI 插件](/zh/power-local-llm/obsidian-logseq-ai-plugins) — 笔记与知识工具中的 AI。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-pt.webp",
    "title": "Análise do Docmost: wiki de equipe auto-hospedada com IA nas edições pagas e servidor MCP",
    "seoTitle": "Análise do Docmost: wiki auto-hospedada, IA em edições pagas",
    "intro": "O Docmost é uma wiki colaborativa de código aberto que você executa nos seus próprios servidores com Docker. A edição comunitária gratuita é AGPL-3.0; as edições pagas Business e Enterprise acrescentam chat de IA, busca com IA e um servidor MCP que podem usar Ollama ou modelos na nuvem. Esta análise cobre edições, instalação, opções de IA, privacidade e limites.",
    "metaDescription": "O Docmost é uma wiki de equipe auto-hospedada: edição comunitária AGPL-3.0, edições pagas Business e Enterprise com chat de IA, busca semântica e MCP via Ollama, OpenAI ou Gemini. Edições, instalação e privacidade verificadas.",
    "twitterDescription": "Análise do Docmost: wiki auto-hospedada com edição gratuita AGPL-3.0 e recursos de IA pagos (chat, busca semântica, MCP) que podem usar Ollama ou modelos na nuvem. Fontes verificadas, sem testes práticos.",
    "audience": "Equipes que querem uma wiki auto-hospedada como alternativa a ferramentas hospedadas e precisam saber quais recursos são gratuitos, o que os recursos de IA exigem e para onde vão as solicitações de IA.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "análise docmost",
      "docmost wiki auto-hospedada",
      "docmost ia ollama",
      "docmost servidor mcp",
      "docmost community vs business"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Docmost é uma wiki colaborativa de código aberto que roda nos seus próprios servidores, com uma edição comunitária gratuita AGPL-3.0 e as edições pagas Business e Enterprise.** Os recursos de IA (Ask AI no editor, AI Answers na busca, AI Chat e um servidor MCP) pertencem às edições pagas e usam um provedor configurado pelo administrador: OpenAI ou endpoints compatíveis, Google Gemini ou modelos locais via Ollama. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Docmost executa sua IA com modelos locais?",
        "answer": "Pode executar. Segundo a documentação, instâncias auto-hospedadas da edição Business ou Enterprise podem usar OpenAI, provedores compatíveis com OpenAI, Google Gemini ou modelos locais via Ollama; assim, as solicitações de IA só ficam na sua rede se você escolher um provedor local. A edição comunitária gratuita não inclui os recursos de IA.",
        "bullets": [
          "Edição comunitária grátis sob AGPL-3.0; Business e Enterprise exigem uma chave de licença.",
          "A busca com IA exige PostgreSQL com a extensão pgvector.",
          "Última versão lida: 0.98.2, publicada em 19 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Docmost",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-docmost"
      },
      {
        "label": "Edições e IA",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Docmost é uma wiki de equipe auto-hospedada e de código aberto com colaboração em tempo real; suas edições pagas acrescentam chat de IA, busca semântica e um servidor MCP que podem usar modelos locais ou na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o Docmost no seu próprio servidor e a equipe escreve e organiza páginas no navegador. Se comprar uma edição paga e ligar a IA, um administrador escolhe qual provedor de modelos responde, inclusive um local."
          }
        ],
        "items": [
          "Edições: Open Source (grátis, AGPL-3.0), Business e Enterprise (licenças comerciais ativadas por uma chave).",
          "Auto-hospedada com Docker; o FAQ de preços diz que os dados nunca saem dos seus servidores, o que não cobre solicitações de IA enviadas a um provedor na nuvem.",
          "Os recursos de IA (Ask AI, AI Answers, AI Chat) e o servidor MCP constam das edições Business e Enterprise.",
          "Os provedores de IA aceitos incluem OpenAI e endpoints compatíveis, Google Gemini e Ollama; a busca com IA exige PostgreSQL com pgvector.",
          "Última versão lida: 0.98.2, publicada em 19 de dezembro de 2026; a página de preços lista o Business a US$ 6 por assento por mês cobrado anualmente, com mínimo de 10 assentos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Docmost",
        "content": [
          "**Instale o Docmost com Docker no seu próprio servidor; Docker é o modo recomendado.** A página de instalação manda baixar um arquivo docker-compose.yml, editar suas configurações e iniciá-lo; uma chave de licença paga, que você pode pedir como teste, ativa os recursos Business ou Enterprise."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[docmost.com](https://docmost.com)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Download para desktop](https://docmost.com/docs/installation)"
          },
          {
            "Item": "Preço e licenças",
            "Link": "[Preço e licenças](https://docmost.com/pricing)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://docmost.com/docs)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/docmost/docmost)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "A página de preços mostra a edição Business a US$ 6 por assento por mês cobrado anualmente com mínimo de 10 assentos, e a Enterprise com preço sob consulta. Os preços estão em USD. Os preços no Brasil podem variar."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Docmost"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Docmost": "0.98.2"
          },
          {
            "Atributo": "Publicada em",
            "Docmost": "19 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Docmost": "Último commit em 21 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Docmost": "AGPL-3.0 (edição Open Source); Business e Enterprise com licença comercial"
          },
          {
            "Atributo": "Plataforma",
            "Docmost": "Auto-hospedada (Docker), uso no navegador"
          },
          {
            "Atributo": "Preço",
            "Docmost": "Edição comunitária grátis; Business US$ 6 por assento por mês, cobrado anualmente"
          },
          {
            "Atributo": "Autor",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "O que o Docmost faz",
        "content": [
          "**O Docmost é uma ferramenta de wiki e documentação para equipes.** O repositório lista colaboração em tempo real, espaços, grupos e permissões, páginas aninhadas, diagramas com Draw.io, Excalidraw e Mermaid, histórico de páginas, compartilhamento público, busca e importação e exportação em Markdown, HTML e ZIP.",
          "O README separa o que é pago: Bases com visualizações de tabela, kanban, calendário e linha do tempo, integrações, SSO, LDAP, SCIM, IA, uma API REST, busca de texto completo em anexos PDF e DOCX e verificação de páginas constam como recursos das edições pagas.",
          "O guia do usuário descreve três recursos de IA que os administradores podem ligar separadamente: Ask AI no editor, AI Answers na busca e AI Chat, que pode encontrar páginas, responder perguntas e criar ou editar páginas onde o usuário tem permissão."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Edições, provedores de IA e requisitos",
        "content": [
          "**A edição comunitária gratuita não inclui IA; os recursos de IA exigem uma chave de licença Business ou Enterprise.** A documentação cita OpenAI, endpoints compatíveis com OpenAI, Google Gemini e Ollama como provedores.",
          "A PromptQuorum não instalou o Docmost nem testou nenhum provedor de IA."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Edição comunitária",
            "O que o projeto diz": "Grátis, AGPL-3.0, colaboração básica e busca"
          },
          {
            "Item": "Edição Business",
            "O que o projeto diz": "US$ 6 por assento por mês cobrado anualmente, mínimo de 10 assentos"
          },
          {
            "Item": "Provedores de IA",
            "O que o projeto diz": "OpenAI e compatíveis, Google Gemini, Ollama (local)"
          },
          {
            "Item": "Requisito da busca com IA",
            "O que o projeto diz": "PostgreSQL com a extensão pgvector"
          },
          {
            "Item": "Recursos de IA",
            "O que o projeto diz": "Ask AI, AI Answers, AI Chat e um servidor MCP"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O Docmost é auto-hospedado, mas as solicitações de IA vão para onde estiver o provedor configurado.** O FAQ de preços diz que os dados nunca saem dos seus servidores; com OpenAI ou Gemini, o texto enviado ao modelo sai, e com Ollama no seu próprio hardware não."
        ],
        "items": [
          "A política de privacidade nomeia a Docmost, Inc. como proprietária e controladora de dados do site e dos serviços; numa instância auto-hospedada, você executa o servidor e guarda os dados.",
          "AI Chat e AI Answers usam o conteúdo do seu workspace como contexto, então um provedor na nuvem recebe o texto das páginas relevantes; a documentação cita o Ollama como opção local.",
          "Os recursos Business e Enterprise exigem uma chave de licença; a PromptQuorum não verificou se a ativação da licença contata um servidor.",
          "O site faz declarações de conformidade para implantações locais; a PromptQuorum não as verificou, e a conformidade depende de como você executa e configura.",
          "Os termos são regidos pelas leis de Delaware, EUA, e a PromptQuorum não inspecionou o tráfego de rede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmost x alternativas",
        "content": [
          "Estas ferramentas de workspace e notas também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Docmost",
            "Escolha quando": "Você quer uma wiki de equipe auto-hospedada com edição comunitária gratuita e recursos de IA pagos",
            "Preço": "Edição comunitária grátis; edições pagas; AGPL-3.0"
          },
          {
            "Ferramenta": "[AppFlowy](/pt/power-local-llm/appflowy-review)",
            "Escolha quando": "Você quer um workspace ao estilo Notion com uma opção de IA que pode usar modelos locais",
            "Preço": "Freemium; AGPL-3.0"
          },
          {
            "Ferramenta": "[Blinko](/pt/power-local-llm/blinko-review)",
            "Escolha quando": "Você quer uma ferramenta de notas pessoal auto-hospedada com IA que você mesmo configura",
            "Preço": "Grátis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Docmost é gratuito?",
            "a": "A edição Open Source é gratuita sob AGPL-3.0. Business e Enterprise têm licença comercial, e a página de preços lista o Business a US$ 6 por assento por mês cobrado anualmente com mínimo de 10 assentos. Os preços estão em USD. Os preços no Brasil podem variar."
          },
          {
            "q": "Que recursos de IA o Docmost tem?",
            "a": "A documentação lista Ask AI no editor, AI Answers na busca e AI Chat, além de um servidor MCP, tudo para as edições Business e Enterprise."
          },
          {
            "q": "O Docmost pode usar modelos locais?",
            "a": "Sim, segundo a documentação: o Ollama é um provedor aceito, ao lado de OpenAI, provedores compatíveis com OpenAI e Google Gemini. A busca com IA também exige PostgreSQL com pgvector. A PromptQuorum não testou."
          },
          {
            "q": "Como instalo o Docmost?",
            "a": "A documentação recomenda Docker: baixar o arquivo docker-compose.yml, editar suas configurações e iniciá-lo. Os recursos Business ou Enterprise são ativados com uma chave de licença."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Docmost serve a equipes que querem uma wiki auto-hospedada, sabem operar Docker e PostgreSQL e usam a edição comunitária gratuita ou compram as edições pagas pelos recursos de IA, com a opção de manter a IA num provedor local.",
          "As ressalvas: os recursos de IA não estão na edição gratuita, a busca com IA exige pgvector, provedores na nuvem recebem o texto das páginas, o site faz declarações de conformidade que a PromptQuorum não verificou e não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do projeto](https://docmost.com) — recursos e posicionamento.",
          "[Página de preços](https://docmost.com/pricing) — edições e preços.",
          "[Política de privacidade](https://docmost.com/privacy) — controlador e tratamento.",
          "[Termos](https://docmost.com/terms) — lei aplicável.",
          "[Documentação de instalação](https://docmost.com/docs/installation) — configuração com Docker.",
          "[Documentação das edições](https://docmost.com/docs/editions) — Open Source, Business e Enterprise.",
          "[Guia do usuário de IA](https://docmost.com/docs/user-guide/ai) — Ask AI, AI Answers e AI Chat.",
          "[Repositório no GitHub](https://github.com/docmost/docmost) — README, licença e versões."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Plugins de IA para Obsidian e Logseq](/pt/power-local-llm/obsidian-logseq-ai-plugins) — IA em ferramentas de notas e conhecimento.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-ar.webp",
    "title": "مراجعة Docmost: ويكي فِرَق ذاتي الاستضافة بذكاء اصطناعي في الإصدارات المدفوعة وخادم MCP",
    "seoTitle": "مراجعة Docmost: ويكي ذاتي الاستضافة وذكاء في المدفوعة",
    "intro": "Docmost ويكي تعاوني مفتوح المصدر تشغّله على خوادمك أنت بواسطة Docker. إصدار المجتمع المجاني برخصة AGPL-3.0؛ أما الإصداران المدفوعان Business وEnterprise فيضيفان محادثة ذكاء اصطناعي وبحثًا بالذكاء الاصطناعي وخادم MCP يمكن تشغيلها عبر Ollama أو نماذج سحابية. تغطي المراجعة الإصدارات والإعداد وخيارات الذكاء الاصطناعي والخصوصية والحدود.",
    "metaDescription": "Docmost ويكي فِرَق ذاتي الاستضافة: إصدار مجتمع AGPL-3.0 وإصدارا Business وEnterprise المدفوعان بمحادثة ذكاء اصطناعي وبحث دلالي وMCP عبر Ollama أو OpenAI أو Gemini. راجعنا الإصدارات والإعداد والخصوصية.",
    "twitterDescription": "مراجعة Docmost: ويكي ذاتي الاستضافة بإصدار مجاني AGPL-3.0 وميزات ذكاء اصطناعي مدفوعة (محادثة وبحث دلالي وMCP) تعمل عبر Ollama أو نماذج سحابية. المصادر مراجعة ولم يُجرَّب عمليًا.",
    "audience": "الفرق التي تريد ويكي ذاتي الاستضافة بديلًا عن الأدوات المستضافة، وتحتاج إلى معرفة الميزات المجانية وما تتطلبه ميزات الذكاء الاصطناعي وإلى أين تذهب طلباته.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "مراجعة docmost",
      "docmost ويكي ذاتي الاستضافة",
      "docmost ذكاء اصطناعي ollama",
      "docmost خادم mcp",
      "docmost الفرق بين community وbusiness"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docmost ويكي تعاوني مفتوح المصدر يعمل على خوادمك أنت، بإصدار مجتمع مجاني برخصة AGPL-3.0 وإصدارين مدفوعين هما Business وEnterprise.** وميزات الذكاء الاصطناعي (Ask AI في المحرر وAI Answers في البحث وAI Chat وخادم MCP) تابعة للإصدارات المدفوعة وتستخدم مزوّدًا يضبطه المسؤول: OpenAI أو نقاط نهاية متوافقة، أو Google Gemini، أو نماذج محلية عبر Ollama. تستند المراجعة إلى الموقع والوثائق والمستودع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Docmost ذكاءه الاصطناعي بنماذج محلية؟",
        "answer": "يمكنه ذلك. بحسب الوثائق يمكن للنسخ ذاتية الاستضافة من إصدار Business أو Enterprise استخدام OpenAI أو مزوّدين متوافقين مع OpenAI أو Google Gemini أو نماذج محلية عبر Ollama، فلا تبقى طلبات الذكاء الاصطناعي داخل شبكتك إلا إذا اخترت مزوّدًا محليًا. ولا يتضمن إصدار المجتمع المجاني ميزات الذكاء الاصطناعي.",
        "bullets": [
          "إصدار المجتمع مجاني برخصة AGPL-3.0؛ وBusiness وEnterprise يحتاجان إلى مفتاح ترخيص.",
          "يحتاج البحث بالذكاء الاصطناعي إلى PostgreSQL مع امتداد pgvector.",
          "آخر إصدار قُرئ: 0.98.2 المنشور في 19 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Docmost",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-docmost"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "ai-and-limits"
      },
      {
        "label": "الخصوصية والحدود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docmost ويكي فِرَق مفتوح المصدر وذاتي الاستضافة بتعاون لحظي؛ وتضيف إصداراته المدفوعة محادثة ذكاء اصطناعي وبحثًا دلاليًا وخادم MCP يمكن تشغيلها بنماذج محلية أو سحابية."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت Docmost على خادمك الخاص فيكتب فريقك الصفحات وينظّمها في المتصفح. وإذا اشتريت إصدارًا مدفوعًا وشغّلت الذكاء الاصطناعي اختار المسؤول أي مزوّد نماذج يجيب، بما في ذلك مزوّد محلي."
          }
        ],
        "items": [
          "الإصدارات: Open Source (مجاني، AGPL-3.0) وBusiness وEnterprise (رخص تجارية تُفعَّل بمفتاح).",
          "ذاتي الاستضافة بواسطة Docker؛ وتقول الأسئلة الشائعة عن الأسعار إن البيانات لا تغادر خوادمك أبدًا، وهذا لا يشمل طلبات الذكاء الاصطناعي المرسلة إلى مزوّد سحابي.",
          "ميزات الذكاء الاصطناعي (Ask AI وAI Answers وAI Chat) وخادم MCP مدرجة في إصداري Business وEnterprise.",
          "تشمل مزوّدات الذكاء الاصطناعي المدعومة OpenAI ونقاط النهاية المتوافقة وGoogle Gemini وOllama؛ ويحتاج بحث الذكاء الاصطناعي إلى PostgreSQL مع pgvector.",
          "آخر إصدار قُرئ هو 0.98.2 المنشور في 19 ديسمبر 2026؛ وتدرج صفحة الأسعار Business بسعر 6 دولارات للمقعد شهريًا بفوترة سنوية وبحد أدنى 10 مقاعد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Docmost",
        "content": [
          "**ثبّت Docmost بواسطة Docker على خادمك الخاص؛ وDocker هو الأسلوب الموصى به.** تطلب صفحة التثبيت تنزيل ملف docker-compose.yml وتعديل إعداداته وتشغيله؛ ومفتاح ترخيص مدفوع، يمكن طلبه للتجربة، يفعّل ميزات Business أو Enterprise."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[docmost.com](https://docmost.com)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://docmost.com/docs/installation)"
          },
          {
            "البند": "السعر والتراخيص",
            "الرابط": "[السعر والتراخيص](https://docmost.com/pricing)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://docmost.com/docs)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/docmost/docmost)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "تعرض صفحة الأسعار إصدار Business بسعر 6 دولارات للمقعد شهريًا بفوترة سنوية وبحد أدنى 10 مقاعد، وEnterprise بسعر مخصص. الأسعار بالدولار الأمريكي. وقد تختلف الأسعار في بلدك."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Docmost"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Docmost": "0.98.2"
          },
          {
            "البند": "تاريخ النشر",
            "Docmost": "19 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "Docmost": "آخر commit في 21 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Docmost": "AGPL-3.0 (إصدار Open Source)؛ وBusiness وEnterprise برخصة تجارية"
          },
          {
            "البند": "المنصة",
            "Docmost": "ذاتي الاستضافة (Docker) ويُستخدم في المتصفح"
          },
          {
            "البند": "السعر",
            "Docmost": "إصدار المجتمع مجاني؛ Business بسعر 6 دولارات للمقعد شهريًا بفوترة سنوية"
          },
          {
            "البند": "المطوّر",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "ما الذي يفعله Docmost",
        "content": [
          "**Docmost أداة ويكي وتوثيق للفرق.** يعرض المستودع التعاون اللحظي والمساحات والمجموعات والصلاحيات والصفحات المتداخلة ومخططات Draw.io وExcalidraw وMermaid وسجل الصفحات والمشاركة العامة والبحث والاستيراد والتصدير بصيغ Markdown وHTML وZIP.",
          "يفصل README ما هو مدفوع: Bases بعروض الجدول واللوحة والتقويم والخط الزمني، والتكاملات، وSSO وLDAP وSCIM، والذكاء الاصطناعي، وواجهة REST API، والبحث النصي الكامل في مرفقات PDF وDOCX، والتحقق من الصفحات، مدرجة بوصفها ميزات الإصدارات المدفوعة.",
          "يصف دليل المستخدم ثلاث ميزات ذكاء اصطناعي يمكن للمسؤولين تشغيلها كلًّا على حدة: Ask AI في المحرر وAI Answers في البحث وAI Chat الذي يستطيع العثور على الصفحات والإجابة عن الأسئلة وإنشاء الصفحات أو تعديلها حيث يملك المستخدم الصلاحية."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الإصدارات ومزوّدو الذكاء الاصطناعي والمتطلبات",
        "content": [
          "**لا يتضمن إصدار المجتمع المجاني الذكاء الاصطناعي؛ وتحتاج ميزاته إلى مفتاح ترخيص Business أو Enterprise.** تذكر الوثائق OpenAI ونقاط النهاية المتوافقة مع OpenAI وGoogle Gemini وOllama مزوّدين.",
          "لم تثبّت PromptQuorum برنامج Docmost ولم تجرّب أي مزوّد ذكاء اصطناعي."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "إصدار المجتمع",
            "ما يقوله المشروع": "مجاني، AGPL-3.0، التعاون الأساسي والبحث"
          },
          {
            "البند": "إصدار Business",
            "ما يقوله المشروع": "6 دولارات للمقعد شهريًا بفوترة سنوية، بحد أدنى 10 مقاعد"
          },
          {
            "البند": "مزوّدو الذكاء الاصطناعي",
            "ما يقوله المشروع": "OpenAI والمتوافقون وGoogle Gemini وOllama (محلي)"
          },
          {
            "البند": "متطلب البحث بالذكاء الاصطناعي",
            "ما يقوله المشروع": "PostgreSQL مع امتداد pgvector"
          },
          {
            "البند": "ميزات الذكاء الاصطناعي",
            "ما يقوله المشروع": "Ask AI وAI Answers وAI Chat وخادم MCP"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**Docmost ذاتي الاستضافة، لكن طلبات الذكاء الاصطناعي تذهب إلى حيث يوجد المزوّد المضبوط.** تقول الأسئلة الشائعة عن الأسعار إن البيانات لا تغادر خوادمك؛ ومع OpenAI أو Gemini يغادرها النص المرسل إلى النموذج، أما مع Ollama على عتادك فلا."
        ],
        "items": [
          "تسمّي سياسة الخصوصية Docmost, Inc. مالكًا ومتحكمًا بالبيانات للموقع والخدمات؛ وفي النسخة ذاتية الاستضافة أنت من يشغّل الخادم ويخزّن البيانات.",
          "يستخدم AI Chat وAI Answers محتوى مساحة عملك سياقًا، فيتلقى المزوّد السحابي نص الصفحات ذات الصلة؛ وتذكر الوثائق Ollama خيارًا محليًا.",
          "تحتاج ميزات Business وEnterprise إلى مفتاح ترخيص؛ ولم تتحقق PromptQuorum مما إذا كان تفعيل الترخيص يتصل بخادم.",
          "يورد الموقع عبارات امتثال للنشر داخل المنشأة؛ ولم تتحقق PromptQuorum منها، ويتوقف الامتثال على كيفية تشغيلك وضبطك.",
          "تخضع الشروط لقوانين ولاية ديلاوير في الولايات المتحدة، ولم تفحص PromptQuorum حركة الشبكة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmost مقابل البدائل",
        "content": [
          "توجد في الدليل أيضًا أدوات مساحات العمل والملاحظات التالية."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Docmost",
            "اختَرها عندما": "تريد ويكي فِرَق ذاتي الاستضافة بإصدار مجتمع مجاني وميزات ذكاء اصطناعي مدفوعة",
            "السعر": "إصدار المجتمع مجاني؛ إصدارات مدفوعة؛ AGPL-3.0"
          },
          {
            "الأداة": "[AppFlowy](/ar/power-local-llm/appflowy-review)",
            "اختَرها عندما": "تريد مساحة عمل على طراز Notion بخيار ذكاء اصطناعي يمكن تشغيله بنماذج محلية",
            "السعر": "فريميوم؛ AGPL-3.0"
          },
          {
            "الأداة": "[Blinko](/ar/power-local-llm/blinko-review)",
            "اختَرها عندما": "تريد أداة ملاحظات شخصية ذاتية الاستضافة بذكاء اصطناعي تضبطه بنفسك",
            "السعر": "مجاني؛ GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Docmost مجاني؟",
            "a": "إصدار Open Source مجاني برخصة AGPL-3.0. أما Business وEnterprise فبرخصة تجارية، وتدرج صفحة الأسعار Business بسعر 6 دولارات للمقعد شهريًا بفوترة سنوية وبحد أدنى 10 مقاعد. الأسعار بالدولار الأمريكي. وقد تختلف الأسعار في بلدك."
          },
          {
            "q": "ما ميزات الذكاء الاصطناعي في Docmost؟",
            "a": "تذكر الوثائق Ask AI في المحرر وAI Answers في البحث وAI Chat، إضافة إلى خادم MCP، وكلها لإصداري Business وEnterprise."
          },
          {
            "q": "هل يستطيع Docmost استخدام نماذج محلية؟",
            "a": "نعم بحسب الوثائق: Ollama مزوّد مدعوم، إلى جانب OpenAI والمزوّدين المتوافقين مع OpenAI وGoogle Gemini. ويحتاج البحث بالذكاء الاصطناعي أيضًا إلى PostgreSQL مع pgvector. ولم تجرّبه PromptQuorum."
          },
          {
            "q": "كيف أثبّت Docmost؟",
            "a": "توصي الوثائق بـ Docker: نزّل ملف docker-compose.yml وعدّل إعداداته وشغّله. وتُفعَّل ميزات Business أو Enterprise بمفتاح ترخيص."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Docmost الفرق التي تريد ويكي ذاتي الاستضافة وتستطيع تشغيل Docker وPostgreSQL، وتستخدم إصدار المجتمع المجاني أو تشتري الإصدارات المدفوعة لميزات الذكاء الاصطناعي، مع إمكان إبقاء الذكاء الاصطناعي عند مزوّد محلي.",
          "التحفظات: ميزات الذكاء الاصطناعي ليست في الإصدار المجاني، والبحث بالذكاء الاصطناعي يحتاج إلى pgvector، والمزوّدون السحابيون يتلقون نص الصفحات، ويورد الموقع عبارات امتثال لم تتحقق منها PromptQuorum، ولم يُجرَّب عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع المشروع](https://docmost.com) — الميزات والتموضع.",
          "[صفحة الأسعار](https://docmost.com/pricing) — الإصدارات والأسعار.",
          "[سياسة الخصوصية](https://docmost.com/privacy) — المتحكم والمعالجة.",
          "[الشروط](https://docmost.com/terms) — القانون المطبق.",
          "[وثائق التثبيت](https://docmost.com/docs/installation) — الإعداد بواسطة Docker.",
          "[وثائق الإصدارات](https://docmost.com/docs/editions) — Open Source وBusiness وEnterprise.",
          "[دليل الذكاء الاصطناعي للمستخدم](https://docmost.com/docs/user-guide/ai) — Ask AI وAI Answers وAI Chat.",
          "[مستودع GitHub](https://github.com/docmost/docmost) — README والرخصة والإصدارات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[إضافات الذكاء الاصطناعي لـ Obsidian وLogseq](/ar/power-local-llm/obsidian-logseq-ai-plugins) — الذكاء الاصطناعي في أدوات الملاحظات والمعرفة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-ko.webp",
    "title": "Docmost 리뷰: AI는 유료 에디션에 포함, MCP 서버를 갖춘 자체 호스팅 팀 위키",
    "seoTitle": "Docmost 리뷰: 자체 호스팅 위키, AI는 유료 에디션",
    "intro": "Docmost는 Docker로 내 서버에서 운영하는 오픈소스 협업 위키입니다. 무료 커뮤니티 에디션은 AGPL-3.0이며, 유료 Business와 Enterprise에는 AI 채팅, AI 검색, MCP 서버가 추가되고 Ollama나 클라우드 모델을 쓸 수 있습니다. 이 리뷰는 에디션, 설치, AI 옵션, 개인정보, 한계를 다룹니다.",
    "metaDescription": "Docmost는 자체 호스팅 팀 위키로, 커뮤니티 에디션은 AGPL-3.0, 유료 Business와 Enterprise는 AI 채팅·시맨틱 검색·MCP를 제공하며 Ollama, OpenAI, Gemini를 쓸 수 있습니다. 에디션, 설치, 개인정보를 확인했습니다.",
    "twitterDescription": "Docmost 리뷰: 무료 AGPL-3.0 에디션과 Ollama나 클라우드 모델로 쓰는 유료 AI 기능(채팅, 시맨틱 검색, MCP)을 갖춘 자체 호스팅 위키. 출처 확인, 직접 테스트하지 않았습니다.",
    "audience": "호스팅 도구의 대안으로 자체 호스팅 위키를 찾는 팀으로, 어떤 기능이 무료인지, AI 기능에 무엇이 필요한지, AI 요청이 어디로 가는지 알고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docmost review",
    "targetKeywords": [
      "docmost 리뷰",
      "docmost 자체 호스팅 위키",
      "docmost AI ollama",
      "docmost mcp 서버",
      "docmost 커뮤니티 비즈니스 차이"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docmost는 내 서버에서 실행되는 오픈소스 협업 위키로, 무료 AGPL-3.0 커뮤니티 에디션과 유료 Business·Enterprise 에디션이 있습니다.** AI 기능(편집기의 Ask AI, 검색의 AI Answers, AI Chat, MCP 서버)은 유료 에디션에 속하며 관리자가 설정한 제공업체를 씁니다. OpenAI 또는 호환 엔드포인트, Google Gemini, Ollama를 통한 로컬 모델이 그 대상입니다. 이 리뷰는 웹사이트, 문서, 저장소를 근거로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Docmost는 AI를 로컬 모델로 실행합니까?",
        "answer": "가능합니다. 문서에 따르면 Business 또는 Enterprise 에디션의 자체 호스팅 인스턴스는 OpenAI, OpenAI 호환 제공업체, Google Gemini, Ollama를 통한 로컬 모델을 쓸 수 있으므로, 로컬 제공업체를 고를 때만 AI 요청이 내 네트워크에 머뭅니다. 무료 커뮤니티 에디션에는 AI 기능이 없습니다.",
        "bullets": [
          "커뮤니티 에디션은 무료이며 AGPL-3.0, Business와 Enterprise는 라이선스 키가 필요합니다.",
          "AI 검색에는 pgvector 확장이 있는 PostgreSQL이 필요합니다.",
          "확인한 최신 릴리스: 2026년 12월 19일 공개된 0.98.2."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Docmost 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-docmost"
      },
      {
        "label": "에디션과 AI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docmost는 실시간 협업을 갖춘 오픈소스 자체 호스팅 팀 위키이며, 유료 에디션은 로컬 또는 클라우드 모델로 쓸 수 있는 AI 채팅, 시맨틱 검색, MCP 서버를 추가합니다."
          },
          {
            "type": "plain-terms",
            "text": "Docmost를 내 서버에 설치하면 팀이 브라우저에서 페이지를 쓰고 정리합니다. 유료 에디션을 사서 AI를 켜면 어떤 모델 제공업체가 답할지 관리자가 고르며, 로컬 제공업체도 선택할 수 있습니다."
          }
        ],
        "items": [
          "에디션: Open Source(무료, AGPL-3.0), Business와 Enterprise(상용 라이선스, 라이선스 키로 활성화).",
          "Docker로 자체 호스팅하며, 가격 FAQ는 데이터가 서버를 떠나지 않는다고 하지만 클라우드 제공업체로 보내는 AI 요청은 여기에 해당하지 않습니다.",
          "AI 기능(Ask AI, AI Answers, AI Chat)과 MCP 서버는 Business와 Enterprise 에디션에 포함된 것으로 나와 있습니다.",
          "지원하는 AI 제공업체에는 OpenAI와 호환 엔드포인트, Google Gemini, Ollama가 있으며, AI 검색에는 pgvector가 있는 PostgreSQL이 필요합니다.",
          "확인한 최신 릴리스는 2026년 12월 19일 공개된 0.98.2이며, 가격 페이지는 Business를 연간 결제 시 좌석당 월 6달러, 최소 10좌석으로 표시합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docmost 받기",
        "content": [
          "**Docmost는 내 서버에 Docker로 설치하며, Docker가 권장 방식입니다.** 설치 페이지는 docker-compose.yml을 내려받아 설정을 편집한 뒤 시작하라고 안내하며, 체험용으로 요청할 수 있는 유료 라이선스 키가 Business 또는 Enterprise 기능을 활성화합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[docmost.com](https://docmost.com)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://docmost.com/docs/installation)"
          },
          {
            "항목": "가격과 라이선스",
            "링크": "[가격과 라이선스](https://docmost.com/pricing)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docmost.com/docs)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/docmost/docmost)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/docmost/docmost/releases)"
          }
        ],
        "note": "가격 페이지는 Business를 연간 결제 시 좌석당 월 6달러, 최소 10좌석으로, Enterprise는 맞춤 가격으로 표시합니다. 가격은 USD 기준입니다. 한국에서의 가격은 다를 수 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Docmost"
        ],
        "rows": [
          {
            "항목": "버전",
            "Docmost": "0.98.2"
          },
          {
            "항목": "공개일",
            "Docmost": "2026년 12월 19일"
          },
          {
            "항목": "최근 업데이트",
            "Docmost": "마지막 커밋 2026년 12월 21일"
          },
          {
            "항목": "라이선스",
            "Docmost": "AGPL-3.0(Open Source 에디션), Business와 Enterprise는 상용 라이선스"
          },
          {
            "항목": "플랫폼",
            "Docmost": "자체 호스팅(Docker), 브라우저에서 사용"
          },
          {
            "항목": "가격",
            "Docmost": "커뮤니티 에디션 무료, Business는 연간 결제 시 좌석당 월 6달러"
          },
          {
            "항목": "개발자",
            "Docmost": "Docmost, Inc."
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docmost",
        "title": "Docmost가 하는 일",
        "content": [
          "**Docmost는 팀을 위한 위키 및 문서화 도구입니다.** 저장소에는 실시간 협업, 스페이스, 그룹과 권한, 중첩 페이지, Draw.io·Excalidraw·Mermaid 다이어그램, 페이지 기록, 공개 공유, 검색, Markdown·HTML·ZIP 가져오기와 내보내기가 나열되어 있습니다.",
          "README는 유료 범위를 구분합니다. 표·칸반·캘린더·타임라인 보기를 가진 Bases, 연동, SSO, LDAP, SCIM, AI, REST API, PDF·DOCX 첨부 파일 전체 텍스트 검색, 페이지 검증이 유료 에디션 기능으로 나열됩니다.",
          "사용자 가이드는 관리자가 따로 켤 수 있는 세 가지 AI 기능을 설명합니다. 편집기의 Ask AI, 검색의 AI Answers, 그리고 페이지를 찾고 질문에 답하며 권한이 있는 곳에서 페이지를 만들거나 수정하는 AI Chat입니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "에디션, AI 제공업체, 요구 사항",
        "content": [
          "**무료 커뮤니티 에디션에는 AI가 없으며, AI 기능에는 Business 또는 Enterprise 라이선스 키가 필요합니다.** 문서는 제공업체로 OpenAI, OpenAI 호환 엔드포인트, Google Gemini, Ollama를 꼽습니다.",
          "PromptQuorum은 Docmost를 설치하지 않았고 어떤 AI 제공업체도 테스트하지 않았습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "커뮤니티 에디션",
            "프로젝트의 설명": "무료, AGPL-3.0, 핵심 협업과 검색"
          },
          {
            "항목": "Business 에디션",
            "프로젝트의 설명": "연간 결제 시 좌석당 월 6달러, 최소 10좌석"
          },
          {
            "항목": "AI 제공업체",
            "프로젝트의 설명": "OpenAI와 호환, Google Gemini, Ollama(로컬)"
          },
          {
            "항목": "AI 검색 요구 사항",
            "프로젝트의 설명": "pgvector 확장이 있는 PostgreSQL"
          },
          {
            "항목": "AI 기능",
            "프로젝트의 설명": "Ask AI, AI Answers, AI Chat, MCP 서버"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**Docmost는 자체 호스팅이지만, AI 요청은 설정한 제공업체가 있는 곳으로 갑니다.** 가격 FAQ는 데이터가 서버를 떠나지 않는다고 하지만, OpenAI나 Gemini를 쓰면 모델로 보낸 텍스트는 서버를 떠나고, 내 하드웨어의 Ollama를 쓰면 떠나지 않습니다."
        ],
        "items": [
          "개인정보 처리방침은 Docmost, Inc.를 웹사이트와 서비스의 소유자이자 데이터 관리자로 명시합니다. 자체 호스팅 인스턴스에서는 내가 서버를 운영하고 데이터를 저장합니다.",
          "AI Chat과 AI Answers는 워크스페이스 내용을 컨텍스트로 쓰므로 클라우드 제공업체는 해당 페이지 텍스트를 받습니다. 문서는 로컬 옵션으로 Ollama를 꼽습니다.",
          "Business와 Enterprise 기능에는 라이선스 키가 필요하며, 라이선스 활성화가 서버에 접속하는지는 PromptQuorum이 확인하지 않았습니다.",
          "웹사이트는 온프레미스 배포에 대한 규정 준수 관련 설명을 하지만 PromptQuorum은 이를 검증하지 않았으며, 규정 준수는 운영과 설정 방식에 달려 있습니다.",
          "약관은 미국 델라웨어주 법을 준거법으로 하며, PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docmost와 대안 비교",
        "content": [
          "디렉터리에는 다음 워크스페이스·노트 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Docmost",
            "이럴 때 선택": "무료 커뮤니티 에디션과 유료 AI 기능을 갖춘 자체 호스팅 팀 위키가 필요할 때",
            "가격": "커뮤니티 에디션 무료, 유료 에디션 있음, AGPL-3.0"
          },
          {
            "도구": "[AppFlowy](/ko/power-local-llm/appflowy-review)",
            "이럴 때 선택": "로컬 모델도 쓸 수 있는 AI 옵션을 갖춘 Notion 스타일 워크스페이스가 필요할 때",
            "가격": "프리미엄, AGPL-3.0"
          },
          {
            "도구": "[Blinko](/ko/power-local-llm/blinko-review)",
            "이럴 때 선택": "직접 설정하는 AI를 쓰는 자체 호스팅 개인 노트 도구가 필요할 때",
            "가격": "무료, GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Docmost는 무료입니까?",
            "a": "Open Source 에디션은 AGPL-3.0으로 무료입니다. Business와 Enterprise는 상용 라이선스이며, 가격 페이지는 Business를 연간 결제 시 좌석당 월 6달러, 최소 10좌석으로 표시합니다. 가격은 USD 기준입니다. 한국에서의 가격은 다를 수 있습니다."
          },
          {
            "q": "Docmost에는 어떤 AI 기능이 있습니까?",
            "a": "문서에는 편집기의 Ask AI, 검색의 AI Answers, AI Chat과 MCP 서버가 나열되어 있으며, 모두 Business와 Enterprise 에디션용입니다."
          },
          {
            "q": "Docmost는 로컬 모델을 쓸 수 있습니까?",
            "a": "문서에 따르면 가능합니다. OpenAI, OpenAI 호환 제공업체, Google Gemini와 함께 Ollama가 지원 제공업체입니다. AI 검색에는 pgvector가 있는 PostgreSQL도 필요합니다. PromptQuorum은 테스트하지 않았습니다."
          },
          {
            "q": "Docmost는 어떻게 설치합니까?",
            "a": "문서는 Docker를 권장합니다. docker-compose.yml을 내려받아 설정을 편집하고 시작합니다. Business나 Enterprise 기능은 라이선스 키로 활성화합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Docmost는 자체 호스팅 위키를 원하고 Docker와 PostgreSQL을 운영할 수 있으며, 무료 커뮤니티 에디션을 쓰거나 AI 기능을 위해 유료 에디션을 구매하면서 필요하면 AI를 로컬 제공업체에 두려는 팀에 맞습니다.",
          "유의할 점: AI 기능이 무료 에디션에 없고, AI 검색에 pgvector가 필요하며, 클라우드 제공업체가 페이지 텍스트를 받고, 웹사이트에 PromptQuorum이 검증하지 않은 규정 준수 설명이 있으며, 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[프로젝트 웹사이트](https://docmost.com) — 기능과 포지셔닝.",
          "[가격 페이지](https://docmost.com/pricing) — 에디션과 가격.",
          "[개인정보 처리방침](https://docmost.com/privacy) — 데이터 관리자와 처리.",
          "[약관](https://docmost.com/terms) — 준거법.",
          "[설치 문서](https://docmost.com/docs/installation) — Docker 설치.",
          "[에디션 문서](https://docmost.com/docs/editions) — Open Source, Business, Enterprise.",
          "[AI 사용자 가이드](https://docmost.com/docs/user-guide/ai) — Ask AI, AI Answers, AI Chat.",
          "[GitHub 저장소](https://github.com/docmost/docmost) — README, 라이선스, 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Obsidian·Logseq AI 플러그인](/ko/power-local-llm/obsidian-logseq-ai-plugins) — 노트·지식 도구에서의 AI.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
