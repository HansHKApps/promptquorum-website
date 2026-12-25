// FalkorDB Review: The Quick-Start Command Runs Without a Password
// Slug: falkordb-review
// Companion to: cognee-review, graphify-review, qdrant-review
// Sources (all read 2026-12-25, no hands-on testing): falkordb.com (home, plans, privacy policy), docs.falkordb.com (getting
// started, Docker, persistence, license), the FalkorDB/FalkorDB README, v6.4.0 release and assets, the GraphRAG-SDK README.
// Cloud plan prices are vendor-billed and not quoted, so non-EN blocks carry no currency figures.
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://www.falkordb.com/",
    "nugget": {
      "angle": "quick start runs without a password",
      "fact": "The getting-started guide says its Docker command starts FalkorDB with no authentication.",
      "sourceUrl": "https://docs.falkordb.com/getting-started",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "FalkorDB Review: The Quick-Start Command Runs Without a Password",
    "seoTitle": "FalkorDB: The Quick Start Runs Without a Password",
    "intro": "FalkorDB is a graph database that runs as a module on Valkey or Redis and is aimed at GraphRAG and agent memory. The current release is v6.4.0, published on 15 December 2026. This review is based on the [FalkorDB website](https://www.falkordb.com), its [documentation](https://docs.falkordb.com) and the [GitHub repository](https://github.com/FalkorDB/FalkorDB), read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "FalkorDB is a self-hosted graph database for GraphRAG. The getting-started Docker command sets no password and no data volume. License and alternatives.",
    "twitterDescription": "FalkorDB is a self-hosted graph database for GraphRAG. The getting-started Docker command sets no password and no data volume. License and alternatives.",
    "audience": "Developers building GraphRAG or agent memory who want to run the graph store on their own machine.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FalkorDB review",
    "targetKeywords": [
      "falkordb review",
      "falkordb docker",
      "falkordb license",
      "self-hosted graph database",
      "graphrag graph database",
      "falkordb password"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**FalkorDB is a self-hosted graph database with openCypher queries, offered under SSPLv1 or AGPLv3.** **Its [getting-started guide](https://docs.falkordb.com/getting-started) says the one-line Docker command starts with no authentication, so set a password before others can reach the machine.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is the FalkorDB quick start safe to leave running?",
        "answer": "Not as written on a shared network. It has no authentication and publishes the database port and the browser port.",
        "bullets": [
          "Add a password with the REDIS_ARGS setting.",
          "Mount a data volume, or the graph goes away with a removed container.",
          "The browser interface is on port 3000, the server on port 6379.",
          "The license is SSPLv1 or AGPLv3, at your choice."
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
        "label": "Before You Install FalkorDB",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is FalkorDB?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Key Features",
        "anchor": "key-features"
      },
      {
        "label": "Data, Privacy and License",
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
            "text": "FalkorDB is a graph database that stores entities and their relationships and is queried with openCypher."
          },
          {
            "type": "plain-terms",
            "text": "Instead of only finding similar text, an application can follow connections, such as which claims belong to a changed policy."
          }
        ],
        "items": [
          "Release: v6.4.0 on 15 December 2026, so no stale-project warning applies.",
          "Runs as a module on Valkey or Redis 8.0.0 or later; Redis 7.x is not supported.",
          "Indexes: range, full-text and vector.",
          "No language model is included; the database stores the graph.",
          "Maker: FalkorDB Inc., Delaware, United States."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install FalkorDB",
        "content": "**Before keeping it running, add a password and make sure your command mounts a data volume.**",
        "items": [
          "What a quick install does not show: per the [getting-started guide](https://docs.falkordb.com/getting-started), the Docker command starts FalkorDB with no authentication; the [Docker guide](https://docs.falkordb.com/operations/docker) shows how to set `-e REDIS_ARGS=\"--requirepass yourpassword\"`.",
          "Known limit: that command uses --rm and mounts no volume, while the [README quick start](https://github.com/FalkorDB/FalkorDB) mounts one; see the [persistence guide](https://docs.falkordb.com/operations/durability/persistence).",
          "Be careful: if you offer the database to others as a service, read the [license notes](https://docs.falkordb.com/references/license), because SSPLv1 and AGPLv3 attach source-code duties.",
          "Alternatives: [cognee](/power-local-llm/cognee-review), [Graphify](/power-local-llm/graphify-review) or [Qdrant](/power-local-llm/qdrant-review).",
          "What this page adds: the authentication gap, the persistence step and the license choice in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested FalkorDB."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is FalkorDB?",
        "content": [
          "**FalkorDB stores a property graph and represents its connections as sparse matrices, using GraphBLAS for queries.** It speaks openCypher with its own extensions, over the RESP and Bolt protocols.",
          "The project also publishes a [GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) under Apache-2.0 that builds a knowledge graph from documents. Its README examples use OpenAI models with an API key, so a running database alone does not make the whole pipeline local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The quickest start is `docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb`, then open localhost:3000.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "Option": "Docker, with browser",
            "How to get it": "[falkordb/falkordb image](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Option": "Docker, server only",
            "How to get it": "[falkordb/falkordb-server image](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Option": "Module files",
            "How to get it": "[Linux x64 and arm64, macOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "Option": "Python client",
            "How to get it": "`pip install falkordb`"
          },
          {
            "Option": "Managed cloud",
            "How to get it": "[Plans](https://www.falkordb.com/plans/) with free and paid tiers"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "The v6.4.0 release lists no Windows module file; on Windows, Docker is the obvious route."
      },
      "features": {
        "id": "key-features",
        "title": "Key Features",
        "content": [
          "**These points come from FalkorDB’s documentation and release notes; none was tested here.**"
        ],
        "items": [
          "**Query language.** openCypher plus proprietary extensions.",
          "**Indexes.** Range, full-text and vector search in one engine.",
          "**Many graphs.** The website describes multi-graph, multi-tenant use.",
          "**New in 6.4.0.** A rebuilt range index; the maker reports it uses 5 to 18 times less memory. See the [release notes](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0).",
          "**Clients.** Official libraries for Python, Node.js, Java, Rust, Go and C#."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data, Privacy and License",
        "content": [
          "**Self-hosted, the graph stays on the machine that runs the database.** An application that sends graph content to a cloud model moves it off that machine, and FalkorDB Cloud is a hosted service.",
          "The [license page](https://docs.falkordb.com/references/license) offers SSPLv1 or AGPLv3, at your option, and says both permit internal and commercial use. Earlier releases may carry different terms. The [privacy policy](https://www.falkordb.com/privacy-policy/) covers the website and names FalkorDB Inc. in Delaware."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License / price",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[cognee](/power-local-llm/cognee-review)",
            "Platforms": "Self-hosted",
            "License / price": "Apache-2.0 / free",
            "Key difference": "Memory engine that builds a knowledge graph for agents"
          },
          {
            "App": "[Graphify](/power-local-llm/graphify-review)",
            "Platforms": "Mac, Windows, Linux",
            "License / price": "Apache-2.0 / freemium",
            "Key difference": "Turns a codebase into a graph for coding assistants"
          },
          {
            "App": "[Qdrant](/power-local-llm/qdrant-review)",
            "Platforms": "Self-hosted",
            "License / price": "Apache-2.0 / free",
            "Key difference": "Vector database without a graph query model"
          }
        ],
        "note": "Descriptions come from the directory records; none was benchmarked against FalkorDB."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does FalkorDB include a language model?",
            "a": "No. It stores and queries the graph; the model that extracts entities or writes answers is separate."
          },
          {
            "q": "Do I need Redis?",
            "a": "You need a server to host the module. The default Docker image runs Valkey, and a latest-redis tag runs Redis."
          },
          {
            "q": "Can I move data from a Redis-based image?",
            "a": "The README points to a Redis-to-Valkey migration guide and says to follow it before reusing an existing data folder."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "FalkorDB suits developers who want a graph store for GraphRAG or agent memory on their own hardware and are comfortable with Docker. Secure it first: set a password, mount a volume and check which license obligations apply. It is not a chat app and brings no model of its own."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[FalkorDB website](https://www.falkordb.com) and [plans](https://www.falkordb.com/plans/) — product and cloud tiers.",
          "[Getting started](https://docs.falkordb.com/getting-started), [Docker](https://docs.falkordb.com/operations/docker) and [persistence](https://docs.falkordb.com/operations/durability/persistence) guides — setup facts.",
          "[License page](https://docs.falkordb.com/references/license) — SSPLv1 and AGPLv3.",
          "[GitHub repository](https://github.com/FalkorDB/FalkorDB) and [v6.4.0 release](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — README, files and date.",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — README examples."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[cognee Review](/power-local-llm/cognee-review) — agent memory with a knowledge graph.",
          "[Graphify Review](/power-local-llm/graphify-review) — a graph of your codebase.",
          "[Qdrant Review](/power-local-llm/qdrant-review) — a vector database for retrieval.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "FalkorDB: The Quick Start Runs Without a Password",
      "description": "FalkorDB is a self-hosted graph database for GraphRAG. The getting-started Docker command sets no password and no data volume. License and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/falkordb-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "url": "https://www.promptquorum.com/author/hans-kuepper"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "FalkorDB"
        },
        {
          "@type": "Thing",
          "name": "Graph database"
        },
        {
          "@type": "Thing",
          "name": "GraphRAG"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/falkordb-review"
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
          "name": "FalkorDB Review",
          "item": "https://www.promptquorum.com/power-local-llm/falkordb-review"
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
    "title": "FalkorDB im Überblick: Der Schnellstart läuft ohne Passwort",
    "seoTitle": "FalkorDB: Der Docker-Schnellstart läuft ohne Passwort",
    "intro": "FalkorDB ist eine Graphdatenbank, die als Modul auf Valkey oder Redis läuft und auf GraphRAG und Agentengedächtnis zielt. Die aktuelle Version ist v6.4.0 vom 15. Dezember 2026. Diese Übersicht stützt sich auf die [FalkorDB-Website](https://www.falkordb.com), die [Dokumentation](https://docs.falkordb.com) und das [GitHub-Repository](https://github.com/FalkorDB/FalkorDB), gelesen am 25. Dezember 2026; PromptQuorum hat FalkorDB weder installiert noch getestet.",
    "metaDescription": "FalkorDB ist eine selbst gehostete Graphdatenbank für GraphRAG. Der Docker-Befehl der Anleitung setzt weder Passwort noch Datenvolume. Lizenz, Optionen.",
    "twitterDescription": "FalkorDB ist eine selbst gehostete Graphdatenbank für GraphRAG. Der Docker-Befehl der Anleitung setzt weder Passwort noch Datenvolume. Lizenz, Optionen.",
    "audience": "Entwickler von GraphRAG oder Agentengedächtnis, die den Graphspeicher auf dem eigenen Rechner betreiben wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FalkorDB Erfahrungen",
    "targetKeywords": [
      "falkordb deutsch",
      "falkordb docker",
      "falkordb lizenz",
      "selbst gehostete graphdatenbank",
      "graphrag graphdatenbank",
      "falkordb passwort"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**FalkorDB ist eine selbst gehostete Graphdatenbank mit openCypher-Abfragen, wahlweise unter SSPLv1 oder AGPLv3.** **Laut [Einstiegsanleitung](https://docs.falkordb.com/getting-started) startet der Docker-Einzeiler ohne Authentifizierung; setzen Sie ein Passwort, bevor andere den Rechner erreichen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann der FalkorDB-Schnellstart einfach weiterlaufen?",
        "answer": "So wie angegeben nicht in einem geteilten Netz. Er hat keine Authentifizierung und veröffentlicht den Datenbank- und den Browser-Port.",
        "bullets": [
          "Passwort über die Einstellung REDIS_ARGS setzen.",
          "Datenvolume einbinden, sonst ist der Graph mit dem entfernten Container weg.",
          "Die Browser-Oberfläche liegt auf Port 3000, der Server auf Port 6379.",
          "Lizenz: SSPLv1 oder AGPLv3 nach Wahl."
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
        "label": "Bevor Sie FalkorDB installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist FalkorDB?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Wichtige Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Daten, Datenschutz und Lizenz",
        "anchor": "privacy"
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
            "text": "FalkorDB ist eine Graphdatenbank, die Objekte und ihre Beziehungen speichert und mit openCypher abgefragt wird."
          },
          {
            "type": "plain-terms",
            "text": "Statt nur ähnliche Texte zu finden, kann eine Anwendung Verbindungen folgen, etwa welche Schadensfälle zu einer geänderten Police gehören."
          }
        ],
        "items": [
          "Version: v6.4.0 vom 15. Dezember 2026, daher kein Hinweis auf ein verwaistes Projekt.",
          "Läuft als Modul auf Valkey oder Redis ab 8.0.0; Redis 7.x wird nicht unterstützt.",
          "Indizes: Bereichs-, Volltext- und Vektorindex.",
          "Ein Sprachmodell ist nicht enthalten; die Datenbank speichert den Graphen.",
          "Anbieter: FalkorDB Inc., Delaware, USA."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie FalkorDB installieren",
        "content": "**Ergänzen Sie vor dem Dauerbetrieb ein Passwort und prüfen Sie, ob Ihr Befehl ein Datenvolume einbindet.**",
        "items": [
          "Was die schnelle Installation nicht zeigt: Laut [Einstiegsanleitung](https://docs.falkordb.com/getting-started) startet der Docker-Befehl FalkorDB ohne Authentifizierung; die [Docker-Anleitung](https://docs.falkordb.com/operations/docker) zeigt, wie man `-e REDIS_ARGS=\"--requirepass yourpassword\"` setzt.",
          "Bekannte Grenze: Dieser Befehl nutzt --rm und bindet kein Volume ein, der [Schnellstart im README](https://github.com/FalkorDB/FalkorDB) dagegen schon; siehe [Anleitung zur Persistenz](https://docs.falkordb.com/operations/durability/persistence).",
          "Vorsicht: Wenn Sie die Datenbank anderen als Dienst anbieten, lesen Sie die [Lizenzhinweise](https://docs.falkordb.com/references/license), denn SSPLv1 und AGPLv3 verbinden damit Pflichten zum Quellcode.",
          "Alternativen: [cognee](/de/power-local-llm/cognee-review), [Graphify](/de/power-local-llm/graphify-review) oder [Qdrant](/de/power-local-llm/qdrant-review).",
          "Was diese Seite ergänzt: die fehlende Authentifizierung, den Persistenzschritt und die Lizenzwahl an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat FalkorDB nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist FalkorDB?",
        "content": [
          "**FalkorDB speichert einen Property-Graphen und bildet die Verbindungen als dünn besetzte Matrizen ab, abgefragt über GraphBLAS.** Es spricht openCypher mit eigenen Erweiterungen über die Protokolle RESP und Bolt.",
          "Dazu gibt es ein [GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) unter Apache-2.0, das aus Dokumenten einen Wissensgraphen baut. Die README-Beispiele nutzen OpenAI-Modelle mit API-Schlüssel; eine laufende Datenbank macht also nicht die ganze Kette lokal."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Am schnellsten geht es mit `docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb`, danach localhost:3000 öffnen.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So erhalten Sie es": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "Option": "Docker mit Browser",
            "So erhalten Sie es": "[Image falkordb/falkordb](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Option": "Docker nur Server",
            "So erhalten Sie es": "[Image falkordb/falkordb-server](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Option": "Moduldateien",
            "So erhalten Sie es": "[Linux x64 und arm64, macOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "Option": "Python-Client",
            "So erhalten Sie es": "`pip install falkordb`"
          },
          {
            "Option": "Verwaltete Cloud",
            "So erhalten Sie es": "[Tarife](https://www.falkordb.com/plans/), kostenlos und kostenpflichtig"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "Das Release v6.4.0 führt keine Moduldatei für Windows auf; unter Windows ist Docker der naheliegende Weg."
      },
      "features": {
        "id": "key-features",
        "title": "Wichtige Funktionen",
        "content": [
          "**Diese Punkte stammen aus Dokumentation und Release Notes von FalkorDB; keiner wurde hier getestet.**"
        ],
        "items": [
          "**Abfragesprache.** openCypher mit eigenen Erweiterungen.",
          "**Indizes.** Bereichs-, Volltext- und Vektorsuche in einer Engine.",
          "**Viele Graphen.** Die Website beschreibt Multi-Graph- und Mandantenbetrieb.",
          "**Neu in 6.4.0.** Ein neu gebauter Bereichsindex; laut Hersteller braucht er 5- bis 18-mal weniger Speicher, siehe [Release Notes](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0).",
          "**Clients.** Offizielle Bibliotheken für Python, Node.js, Java, Rust, Go und C#."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Daten, Datenschutz und Lizenz",
        "content": [
          "**Selbst gehostet bleibt der Graph auf dem Rechner, auf dem die Datenbank läuft.** Sendet eine Anwendung Inhalte an ein Cloud-Modell, verlassen sie diesen Rechner; FalkorDB Cloud ist ein gehosteter Dienst.",
          "Die [Lizenzseite](https://docs.falkordb.com/references/license) bietet SSPLv1 oder AGPLv3 nach Wahl und nennt interne und gewerbliche Nutzung als erlaubt. Ältere Versionen können andere Bedingungen haben. Die [Datenschutzerklärung](https://www.falkordb.com/privacy-policy/) betrifft die Website und nennt FalkorDB Inc. in Delaware."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz / Preis",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[cognee](/de/power-local-llm/cognee-review)",
            "Plattformen": "Selbst gehostet",
            "Lizenz / Preis": "Apache-2.0 / kostenlos",
            "Wichtigster Unterschied": "Gedächtnis-Engine, die für Agenten einen Wissensgraphen baut"
          },
          {
            "App": "[Graphify](/de/power-local-llm/graphify-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz / Preis": "Apache-2.0 / freemium",
            "Wichtigster Unterschied": "Macht aus einer Codebasis einen Graphen für Coding-Assistenten"
          },
          {
            "App": "[Qdrant](/de/power-local-llm/qdrant-review)",
            "Plattformen": "Selbst gehostet",
            "Lizenz / Preis": "Apache-2.0 / kostenlos",
            "Wichtigster Unterschied": "Vektordatenbank ohne Graph-Abfragemodell"
          }
        ],
        "note": "Die Beschreibungen stammen aus den Verzeichniseinträgen; nichts wurde gegen FalkorDB gemessen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Enthält FalkorDB ein Sprachmodell?",
            "a": "Nein. Es speichert und durchsucht den Graphen; das Modell, das Entitäten extrahiert oder antwortet, ist separat."
          },
          {
            "q": "Brauche ich Redis?",
            "a": "Sie brauchen einen Server für das Modul. Das Standard-Docker-Image nutzt Valkey, das Tag latest-redis nutzt Redis."
          },
          {
            "q": "Kann ich Daten aus einem Redis-basierten Image übernehmen?",
            "a": "Das README verweist auf eine Anleitung zum Umstieg von Redis auf Valkey, die vor der Wiederverwendung eines Datenordners befolgt werden soll."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "FalkorDB passt zu Entwicklern, die einen Graphspeicher für GraphRAG oder Agentengedächtnis auf eigener Hardware wollen und mit Docker zurechtkommen. Sichern Sie ihn zuerst ab: Passwort setzen, Volume einbinden, Lizenzpflichten prüfen. Es ist keine Chat-App und bringt kein eigenes Modell mit."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[FalkorDB-Website](https://www.falkordb.com) und [Tarife](https://www.falkordb.com/plans/) — Produkt und Cloud-Stufen.",
          "Anleitungen zu [Einstieg](https://docs.falkordb.com/getting-started), [Docker](https://docs.falkordb.com/operations/docker) und [Persistenz](https://docs.falkordb.com/operations/durability/persistence) — Einrichtung.",
          "[Lizenzseite](https://docs.falkordb.com/references/license) — SSPLv1 und AGPLv3.",
          "[GitHub-Repository](https://github.com/FalkorDB/FalkorDB) und [Release v6.4.0](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — README, Dateien, Datum.",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — Beispiele im README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[cognee im Überblick](/de/power-local-llm/cognee-review) — Agentengedächtnis mit Wissensgraph.",
          "[Graphify im Überblick](/de/power-local-llm/graphify-review) — ein Graph Ihrer Codebasis.",
          "[Qdrant im Überblick](/de/power-local-llm/qdrant-review) — eine Vektordatenbank für die Suche.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "FalkorDB : le démarrage rapide tourne sans mot de passe",
    "seoTitle": "FalkorDB : le démarrage rapide sans mot de passe",
    "intro": "FalkorDB est une base de données de graphes qui fonctionne comme module de Valkey ou Redis et vise le GraphRAG et la mémoire d’agents. La version actuelle est la v6.4.0, publiée le 15 décembre 2026. Cet article s’appuie sur le [site de FalkorDB](https://www.falkordb.com), sa [documentation](https://docs.falkordb.com) et le [dépôt GitHub](https://github.com/FalkorDB/FalkorDB), consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "FalkorDB est une base de graphes auto-hébergée pour GraphRAG. La commande Docker du guide de démarrage ne définit ni mot de passe ni volume. Licence.",
    "twitterDescription": "FalkorDB est une base de graphes auto-hébergée pour GraphRAG. La commande Docker du guide de démarrage ne définit ni mot de passe ni volume. Licence.",
    "audience": "Les développeurs de GraphRAG ou de mémoire d’agents qui veulent héberger eux-mêmes le stockage en graphe.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FalkorDB avis",
    "targetKeywords": [
      "falkordb avis",
      "falkordb docker",
      "falkordb licence",
      "base de graphes auto-hébergée",
      "graphrag base de graphes",
      "falkordb mot de passe"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**FalkorDB est une base de graphes auto-hébergée, interrogée en openCypher, sous licence SSPLv1 ou AGPLv3 au choix.** **Son [guide de démarrage](https://docs.falkordb.com/getting-started) indique que la commande Docker en une ligne démarre sans authentification : définissez un mot de passe avant que d’autres puissent atteindre la machine.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on laisser tourner le démarrage rapide de FalkorDB ?",
        "answer": "Pas tel quel sur un réseau partagé. Il n’a pas d’authentification et publie le port de la base et celui du navigateur.",
        "bullets": [
          "Ajoutez un mot de passe via REDIS_ARGS.",
          "Montez un volume, sinon le graphe disparaît avec le conteneur supprimé.",
          "L’interface web est sur le port 3000, le serveur sur le 6379.",
          "Licence : SSPLv1 ou AGPLv3, à votre choix."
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
        "label": "Avant d’installer FalkorDB",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que FalkorDB ?",
        "anchor": "what-is"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions principales",
        "anchor": "key-features"
      },
      {
        "label": "Données, confidentialité et licence",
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
            "text": "FalkorDB est une base de graphes qui stocke des entités et leurs relations et s’interroge en openCypher."
          },
          {
            "type": "plain-terms",
            "text": "Au lieu de seulement trouver des textes proches, une application peut suivre des liens, par exemple les sinistres liés à un contrat modifié."
          }
        ],
        "items": [
          "Version : v6.4.0 du 15 décembre 2026, donc pas d’alerte de projet délaissé.",
          "Module pour Valkey ou Redis 8.0.0 ou plus ; Redis 7.x n’est pas pris en charge.",
          "Index : par plage, plein texte et vectoriel.",
          "Aucun modèle de langage n’est inclus ; la base stocke le graphe.",
          "Éditeur : FalkorDB Inc., Delaware, États-Unis."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer FalkorDB",
        "content": "**Avant de la laisser tourner, ajoutez un mot de passe et vérifiez que votre commande monte un volume de données.**",
        "items": [
          "Ce que l’installation rapide ne montre pas : selon le [guide de démarrage](https://docs.falkordb.com/getting-started), la commande Docker lance FalkorDB sans authentification ; le [guide Docker](https://docs.falkordb.com/operations/docker) montre comment définir `-e REDIS_ARGS=\"--requirepass yourpassword\"`.",
          "Limite connue : cette commande utilise --rm sans monter de volume, alors que le [démarrage rapide du README](https://github.com/FalkorDB/FalkorDB) en monte un ; voir le [guide de persistance](https://docs.falkordb.com/operations/durability/persistence).",
          "Prudence : si vous proposez la base à des tiers comme service, lisez la [page sur la licence](https://docs.falkordb.com/references/license), car SSPLv1 et AGPLv3 imposent des obligations sur le code source.",
          "Alternatives : [cognee](/fr/power-local-llm/cognee-review), [Graphify](/fr/power-local-llm/graphify-review) ou [Qdrant](/fr/power-local-llm/qdrant-review).",
          "Ce que cette page apporte : l’absence d’authentification, l’étape de persistance et le choix de licence au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé FalkorDB."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que FalkorDB ?",
        "content": [
          "**FalkorDB stocke un graphe à propriétés et représente les liens par des matrices creuses, interrogées avec GraphBLAS.** Elle parle openCypher avec ses propres extensions, via les protocoles RESP et Bolt.",
          "Le projet publie aussi un [GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) sous Apache-2.0 qui construit un graphe de connaissances à partir de documents. Ses exemples utilisent des modèles OpenAI avec clé API : une base qui tourne ne rend pas toute la chaîne locale."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Le plus rapide est `docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb`, puis ouvrez localhost:3000.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment l’obtenir": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "Option": "Docker avec navigateur",
            "Comment l’obtenir": "[Image falkordb/falkordb](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Option": "Docker serveur seul",
            "Comment l’obtenir": "[Image falkordb/falkordb-server](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Option": "Fichiers du module",
            "Comment l’obtenir": "[Linux x64 et arm64, macOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "Option": "Client Python",
            "Comment l’obtenir": "`pip install falkordb`"
          },
          {
            "Option": "Cloud géré",
            "Comment l’obtenir": "[Offres](https://www.falkordb.com/plans/) gratuite et payantes"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "La version v6.4.0 ne liste aucun module pour Windows ; sous Windows, Docker est la voie évidente."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions principales",
        "content": [
          "**Ces points viennent de la documentation et des notes de version ; aucun n’a été testé ici.**"
        ],
        "items": [
          "**Langage de requête.** openCypher avec des extensions propres.",
          "**Index.** Recherche par plage, plein texte et vectorielle dans un seul moteur.",
          "**Nombreux graphes.** Le site décrit un usage multi-graphe et multi-locataire.",
          "**Nouveau en 6.4.0.** Un index de plage reconstruit ; l’éditeur annonce 5 à 18 fois moins de mémoire, voir les [notes de version](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0).",
          "**Clients.** Bibliothèques officielles pour Python, Node.js, Java, Rust, Go et C#."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Données, confidentialité et licence",
        "content": [
          "**En auto-hébergement, le graphe reste sur la machine qui exécute la base.** Une application qui envoie son contenu à un modèle cloud le fait sortir de cette machine, et FalkorDB Cloud est un service hébergé.",
          "La [page de licence](https://docs.falkordb.com/references/license) propose SSPLv1 ou AGPLv3 au choix et indique que les deux autorisent l’usage interne et commercial. D’anciennes versions peuvent avoir d’autres conditions. La [politique de confidentialité](https://www.falkordb.com/privacy-policy/) concerne le site et désigne FalkorDB Inc. dans le Delaware."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence / prix",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[cognee](/fr/power-local-llm/cognee-review)",
            "Plateformes": "Auto-hébergé",
            "Licence / prix": "Apache-2.0 / gratuit",
            "Différence principale": "Moteur de mémoire qui construit un graphe de connaissances pour agents"
          },
          {
            "Application": "[Graphify](/fr/power-local-llm/graphify-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence / prix": "Apache-2.0 / freemium",
            "Différence principale": "Transforme une base de code en graphe pour assistants de code"
          },
          {
            "Application": "[Qdrant](/fr/power-local-llm/qdrant-review)",
            "Plateformes": "Auto-hébergé",
            "Licence / prix": "Apache-2.0 / gratuit",
            "Différence principale": "Base vectorielle sans modèle de requête en graphe"
          }
        ],
        "note": "Les descriptions viennent des fiches de l’annuaire ; aucune mesure face à FalkorDB."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "FalkorDB contient-elle un modèle de langage ?",
            "a": "Non. Elle stocke et interroge le graphe ; le modèle qui extrait les entités ou rédige les réponses est distinct."
          },
          {
            "q": "Faut-il Redis ?",
            "a": "Il faut un serveur pour héberger le module. L’image Docker par défaut utilise Valkey, et le tag latest-redis utilise Redis."
          },
          {
            "q": "Peut-on reprendre les données d’une image Redis ?",
            "a": "Le README renvoie à un guide de migration de Redis vers Valkey, à suivre avant de réutiliser un dossier de données."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "FalkorDB convient aux développeurs qui veulent un stockage en graphe pour GraphRAG ou mémoire d’agents sur leur matériel et maîtrisent Docker. Sécurisez-la d’abord : mot de passe, volume, obligations de licence. Ce n’est pas une application de chat et elle n’apporte aucun modèle."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de FalkorDB](https://www.falkordb.com) et [offres](https://www.falkordb.com/plans/) — produit et niveaux cloud.",
          "Guides de [démarrage](https://docs.falkordb.com/getting-started), [Docker](https://docs.falkordb.com/operations/docker) et [persistance](https://docs.falkordb.com/operations/durability/persistence) — installation.",
          "[Page de licence](https://docs.falkordb.com/references/license) — SSPLv1 et AGPLv3.",
          "[Dépôt GitHub](https://github.com/FalkorDB/FalkorDB) et [version v6.4.0](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — README, fichiers, date.",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — exemples du README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de cognee](/fr/power-local-llm/cognee-review) — mémoire d’agents avec graphe de connaissances.",
          "[Présentation de Graphify](/fr/power-local-llm/graphify-review) — un graphe de votre code.",
          "[Présentation de Qdrant](/fr/power-local-llm/qdrant-review) — une base vectorielle pour la recherche.",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "FalkorDB: el inicio rápido funciona sin contraseña",
    "seoTitle": "FalkorDB: su inicio rápido arranca sin contraseña",
    "intro": "FalkorDB es una base de datos de grafos que funciona como módulo de Valkey o Redis y se orienta a GraphRAG y memoria de agentes. La versión actual es la v6.4.0, publicada el 15 de diciembre de 2026. Este artículo se basa en la [web de FalkorDB](https://www.falkordb.com), su [documentación](https://docs.falkordb.com) y el [repositorio de GitHub](https://github.com/FalkorDB/FalkorDB), consultados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "FalkorDB es una base de datos de grafos autoalojada para GraphRAG. El comando Docker de su guía de inicio no pone contraseña ni volumen. Licencia.",
    "twitterDescription": "FalkorDB es una base de datos de grafos autoalojada para GraphRAG. El comando Docker de su guía de inicio no pone contraseña ni volumen. Licencia.",
    "audience": "Desarrolladores de GraphRAG o memoria de agentes que quieren alojar ellos mismos el grafo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FalkorDB opiniones",
    "targetKeywords": [
      "falkordb español",
      "falkordb docker",
      "falkordb licencia",
      "base de datos de grafos autoalojada",
      "graphrag base de grafos",
      "falkordb contraseña"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**FalkorDB es una base de datos de grafos autoalojada, con consultas openCypher, bajo SSPLv1 o AGPLv3 a tu elección.** **Su [guía de inicio](https://docs.falkordb.com/getting-started) indica que el comando Docker de una línea arranca sin autenticación: pon contraseña antes de que otros puedan llegar a la máquina.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se puede dejar funcionando el inicio rápido de FalkorDB?",
        "answer": "Tal cual, no en una red compartida. No tiene autenticación y publica el puerto de la base y el del navegador.",
        "bullets": [
          "Añade una contraseña con REDIS_ARGS.",
          "Monta un volumen o el grafo desaparece con el contenedor eliminado.",
          "La interfaz web está en el puerto 3000 y el servidor en el 6379.",
          "Licencia: SSPLv1 o AGPLv3, a elegir."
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
        "label": "Antes de instalar FalkorDB",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es FalkorDB?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones principales",
        "anchor": "key-features"
      },
      {
        "label": "Datos, privacidad y licencia",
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
            "text": "FalkorDB es una base de datos de grafos que guarda entidades y sus relaciones y se consulta con openCypher."
          },
          {
            "type": "plain-terms",
            "text": "En lugar de buscar solo textos parecidos, una aplicación puede seguir conexiones, por ejemplo qué siniestros pertenecen a una póliza modificada."
          }
        ],
        "items": [
          "Versión: v6.4.0 del 15 de diciembre de 2026, así que no corresponde aviso de proyecto abandonado.",
          "Funciona como módulo de Valkey o Redis 8.0.0 o posterior; Redis 7.x no es compatible.",
          "Índices: de rango, de texto completo y vectorial.",
          "No incluye modelo de lenguaje; la base guarda el grafo.",
          "Fabricante: FalkorDB Inc., Delaware, Estados Unidos."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar FalkorDB",
        "content": "**Antes de dejarlo funcionando, añade una contraseña y comprueba que tu comando monta un volumen de datos.**",
        "items": [
          "Lo que no muestra la instalación rápida: según la [guía de inicio](https://docs.falkordb.com/getting-started), el comando Docker arranca FalkorDB sin autenticación; la [guía de Docker](https://docs.falkordb.com/operations/docker) explica cómo definir `-e REDIS_ARGS=\"--requirepass yourpassword\"`.",
          "Límite conocido: ese comando usa --rm y no monta volumen, mientras que el [inicio rápido del README](https://github.com/FalkorDB/FalkorDB) sí monta uno; ver la [guía de persistencia](https://docs.falkordb.com/operations/durability/persistence).",
          "Cuidado: si ofreces la base a terceros como servicio, lee las [notas de licencia](https://docs.falkordb.com/references/license), porque SSPLv1 y AGPLv3 añaden obligaciones sobre el código fuente.",
          "Alternativas: [cognee](/es/power-local-llm/cognee-review), [Graphify](/es/power-local-llm/graphify-review) o [Qdrant](/es/power-local-llm/qdrant-review).",
          "Lo que añade esta página: la falta de autenticación, el paso de persistencia y la elección de licencia en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado FalkorDB."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es FalkorDB?",
        "content": [
          "**FalkorDB guarda un grafo de propiedades y representa las conexiones como matrices dispersas, consultadas con GraphBLAS.** Habla openCypher con extensiones propias mediante los protocolos RESP y Bolt.",
          "El proyecto publica además un [GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) con licencia Apache-2.0 que construye un grafo de conocimiento a partir de documentos. Sus ejemplos usan modelos de OpenAI con clave de API: tener la base en marcha no hace local toda la cadena."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Lo más rápido es `docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb` y abrir localhost:3000.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "Opción": "Docker con navegador",
            "Cómo conseguirlo": "[Imagen falkordb/falkordb](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Opción": "Docker solo servidor",
            "Cómo conseguirlo": "[Imagen falkordb/falkordb-server](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Opción": "Archivos del módulo",
            "Cómo conseguirlo": "[Linux x64 y arm64, macOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "Opción": "Cliente Python",
            "Cómo conseguirlo": "`pip install falkordb`"
          },
          {
            "Opción": "Nube gestionada",
            "Cómo conseguirlo": "[Planes](https://www.falkordb.com/plans/) gratuito y de pago"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "La versión v6.4.0 no incluye módulo para Windows; en Windows, Docker es la vía evidente."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones principales",
        "content": [
          "**Estos puntos proceden de la documentación y las notas de versión; ninguno se ha probado aquí.**"
        ],
        "items": [
          "**Lenguaje de consulta.** openCypher con extensiones propias.",
          "**Índices.** Búsqueda por rango, texto completo y vectorial en un solo motor.",
          "**Muchos grafos.** La web describe el uso multigrafo y multiinquilino.",
          "**Novedad en 6.4.0.** Un índice de rango rehecho; según el fabricante usa de 5 a 18 veces menos memoria, ver las [notas de versión](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0).",
          "**Clientes.** Bibliotecas oficiales para Python, Node.js, Java, Rust, Go y C#."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datos, privacidad y licencia",
        "content": [
          "**En autoalojamiento, el grafo se queda en la máquina que ejecuta la base.** Si una aplicación envía contenido a un modelo en la nube, sale de esa máquina, y FalkorDB Cloud es un servicio alojado.",
          "La [página de licencia](https://docs.falkordb.com/references/license) ofrece SSPLv1 o AGPLv3 a elegir y dice que ambas permiten el uso interno y comercial. Las versiones antiguas pueden tener otras condiciones. La [política de privacidad](https://www.falkordb.com/privacy-policy/) cubre la web y nombra a FalkorDB Inc. en Delaware."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia / precio",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[cognee](/es/power-local-llm/cognee-review)",
            "Plataformas": "Autoalojado",
            "Licencia / precio": "Apache-2.0 / gratis",
            "Diferencia principal": "Motor de memoria que crea un grafo de conocimiento para agentes"
          },
          {
            "Aplicación": "[Graphify](/es/power-local-llm/graphify-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia / precio": "Apache-2.0 / freemium",
            "Diferencia principal": "Convierte una base de código en un grafo para asistentes de programación"
          },
          {
            "Aplicación": "[Qdrant](/es/power-local-llm/qdrant-review)",
            "Plataformas": "Autoalojado",
            "Licencia / precio": "Apache-2.0 / gratis",
            "Diferencia principal": "Base vectorial sin modelo de consulta en grafo"
          }
        ],
        "note": "Las descripciones vienen de las fichas del directorio; no se ha medido ninguno frente a FalkorDB."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Incluye FalkorDB un modelo de lenguaje?",
            "a": "No. Guarda y consulta el grafo; el modelo que extrae entidades o redacta respuestas es aparte."
          },
          {
            "q": "¿Necesito Redis?",
            "a": "Necesitas un servidor que aloje el módulo. La imagen Docker por defecto usa Valkey y la etiqueta latest-redis usa Redis."
          },
          {
            "q": "¿Puedo pasar datos desde una imagen basada en Redis?",
            "a": "El README remite a una guía de migración de Redis a Valkey que conviene seguir antes de reutilizar una carpeta de datos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "FalkorDB encaja con desarrolladores que quieren un almacén de grafos para GraphRAG o memoria de agentes en su propio hardware y se manejan con Docker. Protégelo primero: contraseña, volumen y obligaciones de licencia. No es una app de chat ni trae modelo propio."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de FalkorDB](https://www.falkordb.com) y [planes](https://www.falkordb.com/plans/) — producto y niveles en la nube.",
          "Guías de [inicio](https://docs.falkordb.com/getting-started), [Docker](https://docs.falkordb.com/operations/docker) y [persistencia](https://docs.falkordb.com/operations/durability/persistence) — instalación.",
          "[Página de licencia](https://docs.falkordb.com/references/license) — SSPLv1 y AGPLv3.",
          "[Repositorio de GitHub](https://github.com/FalkorDB/FalkorDB) y [versión v6.4.0](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — README, archivos y fecha.",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — ejemplos del README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de cognee](/es/power-local-llm/cognee-review) — memoria de agentes con grafo de conocimiento.",
          "[Análisis de Graphify](/es/power-local-llm/graphify-review) — un grafo de tu código.",
          "[Análisis de Qdrant](/es/power-local-llm/qdrant-review) — una base vectorial para recuperación.",
          "[Directorio de aplicaciones de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "FalkorDB: o início rápido roda sem senha nenhuma",
    "seoTitle": "FalkorDB: o início rápido sobe sem senha nenhuma",
    "intro": "O FalkorDB é um banco de dados de grafos que roda como módulo do Valkey ou do Redis e mira GraphRAG e memória de agentes. A versão atual é a v6.4.0, publicada em 15 de dezembro de 2026. Este texto se baseia no [site do FalkorDB](https://www.falkordb.com), na [documentação](https://docs.falkordb.com) e no [repositório no GitHub](https://github.com/FalkorDB/FalkorDB), consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o banco.",
    "metaDescription": "FalkorDB é um banco de grafos auto-hospedado para GraphRAG. O comando Docker do guia inicial não define senha nem volume de dados. Veja a licença.",
    "twitterDescription": "FalkorDB é um banco de grafos auto-hospedado para GraphRAG. O comando Docker do guia inicial não define senha nem volume de dados. Veja a licença.",
    "audience": "Desenvolvedores de GraphRAG ou memória de agentes que querem hospedar o grafo na própria máquina.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FalkorDB análise",
    "targetKeywords": [
      "falkordb português",
      "falkordb docker",
      "falkordb licença",
      "banco de grafos auto-hospedado",
      "graphrag banco de grafos",
      "falkordb senha"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**O FalkorDB é um banco de grafos auto-hospedado, com consultas openCypher, sob SSPLv1 ou AGPLv3 à sua escolha.** **O [guia inicial](https://docs.falkordb.com/getting-started) diz que o comando Docker de uma linha sobe sem autenticação: defina uma senha antes que outras pessoas alcancem a máquina.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso deixar o início rápido do FalkorDB rodando?",
        "answer": "Do jeito que está, não em rede compartilhada. Ele não tem autenticação e publica a porta do banco e a do navegador.",
        "bullets": [
          "Adicione senha com REDIS_ARGS.",
          "Monte um volume, ou o grafo some junto com o contêiner removido.",
          "A interface web fica na porta 3000 e o servidor na 6379.",
          "Licença: SSPLv1 ou AGPLv3, à escolha."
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
        "label": "Antes de instalar o FalkorDB",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é FalkorDB?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Principais recursos",
        "anchor": "key-features"
      },
      {
        "label": "Dados, privacidade e licença",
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
            "text": "O FalkorDB é um banco de grafos que guarda entidades e suas relações e é consultado com openCypher."
          },
          {
            "type": "plain-terms",
            "text": "Em vez de só achar textos parecidos, um aplicativo pode seguir ligações, como quais sinistros pertencem a uma apólice alterada."
          }
        ],
        "items": [
          "Versão: v6.4.0 de 15 de dezembro de 2026, portanto sem aviso de projeto parado.",
          "Roda como módulo do Valkey ou do Redis 8.0.0 ou mais novo; Redis 7.x não é suportado.",
          "Índices: de intervalo, de texto completo e vetorial.",
          "Não vem com modelo de linguagem; o banco guarda o grafo.",
          "Fabricante: FalkorDB Inc., Delaware, Estados Unidos."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o FalkorDB",
        "content": "**Antes de deixar rodando, acrescente uma senha e confira se o seu comando monta um volume de dados.**",
        "items": [
          "O que a instalação rápida não mostra: segundo o [guia inicial](https://docs.falkordb.com/getting-started), o comando Docker sobe o FalkorDB sem autenticação; o [guia do Docker](https://docs.falkordb.com/operations/docker) mostra como definir `-e REDIS_ARGS=\"--requirepass yourpassword\"`.",
          "Limite conhecido: esse comando usa --rm e não monta volume, já o [início rápido do README](https://github.com/FalkorDB/FalkorDB) monta um; veja o [guia de persistência](https://docs.falkordb.com/operations/durability/persistence).",
          "Cuidado: se você oferecer o banco a terceiros como serviço, leia as [notas de licença](https://docs.falkordb.com/references/license), pois SSPLv1 e AGPLv3 trazem obrigações sobre o código-fonte.",
          "Alternativas: [cognee](/pt/power-local-llm/cognee-review), [Graphify](/pt/power-local-llm/graphify-review) ou [Qdrant](/pt/power-local-llm/qdrant-review).",
          "O que esta página acrescenta: a falta de autenticação, o passo da persistência e a escolha de licença em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o FalkorDB."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é FalkorDB?",
        "content": [
          "**O FalkorDB guarda um grafo de propriedades e representa as ligações como matrizes esparsas, consultadas com GraphBLAS.** Ele fala openCypher com extensões próprias pelos protocolos RESP e Bolt.",
          "O projeto também publica um [GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) sob Apache-2.0 que monta um grafo de conhecimento a partir de documentos. Os exemplos usam modelos da OpenAI com chave de API: ter o banco rodando não torna local todo o fluxo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O mais rápido é `docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb` e abrir localhost:3000.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "Opção": "Docker com navegador",
            "Como obter": "[Imagem falkordb/falkordb](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Opção": "Docker só servidor",
            "Como obter": "[Imagem falkordb/falkordb-server](https://docs.falkordb.com/operations/docker)"
          },
          {
            "Opção": "Arquivos do módulo",
            "Como obter": "[Linux x64 e arm64, macOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "Opção": "Cliente Python",
            "Como obter": "`pip install falkordb`"
          },
          {
            "Opção": "Nuvem gerenciada",
            "Como obter": "[Planos](https://www.falkordb.com/plans/) gratuito e pagos"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "A versão v6.4.0 não traz módulo para Windows; no Windows, o Docker é o caminho óbvio."
      },
      "features": {
        "id": "key-features",
        "title": "Principais recursos",
        "content": [
          "**Estes pontos vêm da documentação e das notas de versão; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Linguagem de consulta.** openCypher com extensões próprias.",
          "**Índices.** Busca por intervalo, texto completo e vetorial em um só motor.",
          "**Muitos grafos.** O site descreve uso multigrafo e multilocatário.",
          "**Novidade na 6.4.0.** Um índice de intervalo refeito; segundo o fabricante, usa de 5 a 18 vezes menos memória, veja as [notas de versão](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0).",
          "**Clientes.** Bibliotecas oficiais para Python, Node.js, Java, Rust, Go e C#."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Dados, privacidade e licença",
        "content": [
          "**Auto-hospedado, o grafo fica na máquina que roda o banco.** Se um aplicativo envia conteúdo a um modelo na nuvem, ele sai dessa máquina, e o FalkorDB Cloud é um serviço hospedado.",
          "A [página de licença](https://docs.falkordb.com/references/license) oferece SSPLv1 ou AGPLv3 à escolha e diz que ambas permitem uso interno e comercial. Versões antigas podem ter outros termos. A [política de privacidade](https://www.falkordb.com/privacy-policy/) cobre o site e cita a FalkorDB Inc. em Delaware."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença / preço",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[cognee](/pt/power-local-llm/cognee-review)",
            "Plataformas": "Auto-hospedado",
            "Licença / preço": "Apache-2.0 / grátis",
            "Principal diferença": "Motor de memória que monta um grafo de conhecimento para agentes"
          },
          {
            "Aplicativo": "[Graphify](/pt/power-local-llm/graphify-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença / preço": "Apache-2.0 / freemium",
            "Principal diferença": "Transforma uma base de código em grafo para assistentes de programação"
          },
          {
            "Aplicativo": "[Qdrant](/pt/power-local-llm/qdrant-review)",
            "Plataformas": "Auto-hospedado",
            "Licença / preço": "Apache-2.0 / grátis",
            "Principal diferença": "Banco vetorial sem modelo de consulta em grafo"
          }
        ],
        "note": "As descrições vêm das fichas do diretório; nada foi medido contra o FalkorDB."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O FalkorDB inclui um modelo de linguagem?",
            "a": "Não. Ele guarda e consulta o grafo; o modelo que extrai entidades ou escreve respostas é separado."
          },
          {
            "q": "Preciso do Redis?",
            "a": "Você precisa de um servidor para o módulo. A imagem Docker padrão usa Valkey, e a tag latest-redis usa Redis."
          },
          {
            "q": "Posso trazer dados de uma imagem baseada em Redis?",
            "a": "O README indica um guia de migração do Redis para o Valkey, que deve ser seguido antes de reutilizar uma pasta de dados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O FalkorDB serve a desenvolvedores que querem um armazenamento em grafo para GraphRAG ou memória de agentes no próprio hardware e lidam bem com Docker. Proteja-o primeiro: senha, volume e obrigações de licença. Não é um app de chat e não traz modelo próprio."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do FalkorDB](https://www.falkordb.com) e [planos](https://www.falkordb.com/plans/) — produto e níveis na nuvem.",
          "Guias [inicial](https://docs.falkordb.com/getting-started), de [Docker](https://docs.falkordb.com/operations/docker) e de [persistência](https://docs.falkordb.com/operations/durability/persistence) — instalação.",
          "[Página de licença](https://docs.falkordb.com/references/license) — SSPLv1 e AGPLv3.",
          "[Repositório no GitHub](https://github.com/FalkorDB/FalkorDB) e [versão v6.4.0](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — README, arquivos e data.",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — exemplos do README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do cognee](/pt/power-local-llm/cognee-review) — memória de agentes com grafo de conhecimento.",
          "[Análise do Graphify](/pt/power-local-llm/graphify-review) — um grafo do seu código.",
          "[Análise do Qdrant](/pt/power-local-llm/qdrant-review) — um banco vetorial para recuperação.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "FalkorDB：クイックスタートはパスワードなしで起動する",
    "seoTitle": "FalkorDB：クイックスタートはパスワードなしで起動",
    "intro": "FalkorDBはValkeyやRedisのモジュールとして動くグラフデータベースで、GraphRAGやエージェントの記憶を主な用途とします。現在のバージョンはv6.4.0で、2026年12月15日に公開されました。この記事は[FalkorDB公式サイト](https://www.falkordb.com)、[ドキュメント](https://docs.falkordb.com)、[GitHubリポジトリ](https://github.com/FalkorDB/FalkorDB)を2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "FalkorDBはGraphRAG向けのセルフホスト型グラフDBです。入門ガイドのDockerコマンドはパスワードもデータ保存先も設定しません。ライセンスと代替候補も解説します。",
    "twitterDescription": "FalkorDBはGraphRAG向けのセルフホスト型グラフDBです。入門ガイドのDockerコマンドはパスワードもデータ保存先も設定しません。ライセンスと代替候補も解説します。",
    "audience": "GraphRAGやエージェントの記憶を開発し、グラフを自分の環境で保存したい開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FalkorDB レビュー",
    "targetKeywords": [
      "falkordb 使い方",
      "falkordb docker",
      "falkordb ライセンス",
      "セルフホスト グラフデータベース",
      "graphrag グラフdb",
      "falkordb パスワード"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**FalkorDBはopenCypherで検索するセルフホスト型グラフDBで、SSPLv1かAGPLv3を選んで利用します。** **[入門ガイド](https://docs.falkordb.com/getting-started)によると1行のDockerコマンドは認証なしで起動するため、他の人が接続できる環境ではパスワードを設定してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "クイックスタートのまま動かし続けても大丈夫ですか。",
        "answer": "共有ネットワークではそのままにしないでください。認証がなく、DBのポートとブラウザ画面のポートを公開します。",
        "bullets": [
          "REDIS_ARGSでパスワードを追加します。",
          "データボリュームを指定しないと、削除されるコンテナと一緒にグラフも消えます。",
          "ブラウザ画面はポート3000、サーバーは6379です。",
          "ライセンスはSSPLv1かAGPLv3の選択制です。"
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
        "label": "FalkorDBをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "FalkorDBとは",
        "anchor": "what-is"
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
        "label": "データ・プライバシー・ライセンス",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替候補",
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
            "text": "FalkorDBは対象とその関係を保存し、openCypherで検索するグラフデータベースです。"
          },
          {
            "type": "plain-terms",
            "text": "似た文章を探すだけでなく、変更された保険契約に関わる請求のように、つながりをたどれます。"
          }
        ],
        "items": [
          "バージョン：2026年12月15日公開のv6.4.0のため、更新停止の警告は不要です。",
          "Valkeyまたは8.0.0以降のRedisのモジュールとして動き、Redis 7.xは非対応です。",
          "索引：範囲、全文、ベクトル。",
          "言語モデルは含まれず、DBはグラフの保存を担います。",
          "開発元：FalkorDB Inc.（米国デラウェア州）。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "FalkorDBをインストールする前に",
        "content": "**常時稼働させる前にパスワードを追加し、コマンドがデータボリュームを指定しているか確認してください。**",
        "items": [
          "かんたん導入では分からないこと：[入門ガイド](https://docs.falkordb.com/getting-started)によるとDockerコマンドは認証なしで起動します。[Dockerガイド](https://docs.falkordb.com/operations/docker)に`-e REDIS_ARGS=\"--requirepass yourpassword\"`の指定方法があります。",
          "既知の制限：そのコマンドは--rmを使い、ボリュームを指定していません。[READMEのクイックスタート](https://github.com/FalkorDB/FalkorDB)は指定しています。[永続化ガイド](https://docs.falkordb.com/operations/durability/persistence)を参照してください。",
          "注意点：他者にサービスとして提供する場合は[ライセンスの説明](https://docs.falkordb.com/references/license)を確認してください。SSPLv1とAGPLv3にはソースコードに関する義務があります。",
          "代替候補：[cognee](/ja/power-local-llm/cognee-review)、[Graphify](/ja/power-local-llm/graphify-review)、[Qdrant](/ja/power-local-llm/qdrant-review)。",
          "このページで分かること：認証がない点、永続化の手順、ライセンスの選択をまとめています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはFalkorDBをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is",
        "title": "FalkorDBとは",
        "content": [
          "**FalkorDBはプロパティグラフを保存し、つながりを疎行列で表してGraphBLASで検索します。** 独自拡張を含むopenCypherに対応し、RESPとBoltで接続します。",
          "文書から知識グラフを作る[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK)（Apache-2.0）も公開されています。READMEの例はOpenAIのモデルとAPIキーを使うため、DBを手元で動かすだけでは処理全体がローカルになりません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**最短は`docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb`を実行し、localhost:3000を開く方法です。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手方法": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "項目": "Docker（画面付き）",
            "入手方法": "[falkordb/falkordbイメージ](https://docs.falkordb.com/operations/docker)"
          },
          {
            "項目": "Docker（サーバーのみ）",
            "入手方法": "[falkordb/falkordb-serverイメージ](https://docs.falkordb.com/operations/docker)"
          },
          {
            "項目": "モジュールファイル",
            "入手方法": "[Linux x64・arm64、macOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "項目": "Pythonクライアント",
            "入手方法": "`pip install falkordb`"
          },
          {
            "項目": "マネージドクラウド",
            "入手方法": "[料金プラン](https://www.falkordb.com/plans/)（無料枠と有料）"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "v6.4.0のリリースにWindows用モジュールはありません。WindowsではDockerを使うのが自然です。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**以下はドキュメントとリリースノートに基づくもので、ここではテストしていません。**"
        ],
        "items": [
          "**クエリ言語。** 独自拡張を含むopenCypher。",
          "**索引。** 範囲、全文、ベクトル検索を1つのエンジンで扱います。",
          "**複数グラフ。** 公式サイトはマルチグラフ、マルチテナント利用を説明しています。",
          "**6.4.0の新機能。** 作り直した範囲索引で、開発元はメモリ使用量が5〜18分の1になったとしています。[リリースノート](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)を参照してください。",
          "**クライアント。** Python、Node.js、Java、Rust、Go、C#の公式ライブラリがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データ・プライバシー・ライセンス",
        "content": [
          "**セルフホストなら、グラフはDBを動かす機器に残ります。** アプリが内容をクラウドのモデルに送る場合は外部に出ます。FalkorDB Cloudはホスト型サービスです。",
          "[ライセンスのページ](https://docs.falkordb.com/references/license)はSSPLv1とAGPLv3の選択制で、どちらも社内利用と商用利用を認めるとしています。過去の版は条件が異なる場合があります。[プライバシーポリシー](https://www.falkordb.com/privacy-policy/)はサイトを対象とし、デラウェア州のFalkorDB Inc.を記載しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替候補",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス／価格",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[cognee](/ja/power-local-llm/cognee-review)",
            "対応環境": "セルフホスト",
            "ライセンス／価格": "Apache-2.0 / 無料",
            "主な違い": "エージェント向けに知識グラフを作る記憶エンジン"
          },
          {
            "アプリ": "[Graphify](/ja/power-local-llm/graphify-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス／価格": "Apache-2.0 / freemium",
            "主な違い": "コードベースをコーディング支援向けのグラフに変換"
          },
          {
            "アプリ": "[Qdrant](/ja/power-local-llm/qdrant-review)",
            "対応環境": "セルフホスト",
            "ライセンス／価格": "Apache-2.0 / 無料",
            "主な違い": "グラフ検索を持たないベクトルデータベース"
          }
        ],
        "note": "説明はディレクトリの登録情報に基づきます。性能の比較測定はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "言語モデルは含まれますか。",
            "a": "含まれません。グラフの保存と検索を担い、抽出や回答を行うモデルは別に用意します。"
          },
          {
            "q": "Redisは必要ですか。",
            "a": "モジュールを動かすサーバーが必要です。標準のDockerイメージはValkeyで、latest-redisタグはRedisを使います。"
          },
          {
            "q": "Redisベースのイメージのデータは移せますか。",
            "a": "READMEはRedisからValkeyへの移行ガイドを案内し、既存のデータフォルダーを再利用する前に従うよう述べています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "FalkorDBは、GraphRAGやエージェントの記憶用のグラフを自分の機器で持ちたい、Dockerに慣れた開発者に向いています。まずパスワード設定、ボリューム指定、ライセンス義務の確認をしてください。チャットアプリではなく、モデルも付属しません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[FalkorDB公式サイト](https://www.falkordb.com)と[料金プラン](https://www.falkordb.com/plans/) — 製品とクラウドの区分。",
          "[入門](https://docs.falkordb.com/getting-started)、[Docker](https://docs.falkordb.com/operations/docker)、[永続化](https://docs.falkordb.com/operations/durability/persistence)の各ガイド — 導入手順。",
          "[ライセンスのページ](https://docs.falkordb.com/references/license) — SSPLv1とAGPLv3。",
          "[GitHubリポジトリ](https://github.com/FalkorDB/FalkorDB)と[v6.4.0リリース](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — README、ファイル、日付。",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — READMEの例。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[cogneeの解説](/ja/power-local-llm/cognee-review) — 知識グラフを使うエージェントの記憶。",
          "[Graphifyの解説](/ja/power-local-llm/graphify-review) — コードベースのグラフ化。",
          "[Qdrantの解説](/ja/power-local-llm/qdrant-review) — 検索用ベクトルDB。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "FalkorDB：快速启动命令默认不设密码",
    "seoTitle": "FalkorDB：Docker 快速启动命令默认不设密码",
    "intro": "FalkorDB 是以 Valkey 或 Redis 模块形式运行的图数据库，主要面向 GraphRAG 和智能体记忆。当前版本为 v6.4.0，发布于 2026年12月15日。本文依据 [FalkorDB 官网](https://www.falkordb.com)、[官方文档](https://docs.falkordb.com)和 [GitHub 仓库](https://github.com/FalkorDB/FalkorDB)，查阅日期为 2026年12月25日；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "FalkorDB 是面向 GraphRAG 的自托管图数据库。其入门指南中的 Docker 命令既不设密码，也不挂载数据卷。本文整理许可证、部署步骤和替代方案。",
    "twitterDescription": "FalkorDB 是面向 GraphRAG 的自托管图数据库。其入门指南中的 Docker 命令既不设密码，也不挂载数据卷。本文整理许可证、部署步骤和替代方案。",
    "audience": "开发 GraphRAG 或智能体记忆、希望在自己机器上存储图数据的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FalkorDB 评测",
    "targetKeywords": [
      "falkordb 使用",
      "falkordb docker",
      "falkordb 许可证",
      "自托管图数据库",
      "graphrag 图数据库",
      "falkordb 密码"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**FalkorDB 是用 openCypher 查询的自托管图数据库，可在 SSPLv1 与 AGPLv3 之间任选其一。** **其[入门指南](https://docs.falkordb.com/getting-started)指出一行 Docker 命令启动时没有任何认证，在他人能访问这台机器之前请先设置密码。**",
    "quickAnswerTop": {
      "zh": {
        "question": "快速启动的实例可以一直开着吗？",
        "answer": "在共享网络上不建议照原样运行。它没有认证，并对外发布数据库端口和浏览器界面端口。",
        "bullets": [
          "用 REDIS_ARGS 参数添加密码。",
          "挂载数据卷，否则容器删除后图数据随之丢失。",
          "浏览器界面在 3000 端口，服务器在 6379 端口。",
          "许可证为 SSPLv1 或 AGPLv3，由你选择。"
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
        "label": "安装 FalkorDB 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 FalkorDB？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据、隐私与许可证",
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
            "text": "FalkorDB 是存储实体及其关系、用 openCypher 查询的图数据库。"
          },
          {
            "type": "plain-terms",
            "text": "应用不只是查找相似文本，还能沿关系追踪，例如找出某份变更保单涉及的理赔。"
          }
        ],
        "items": [
          "版本：2026年12月15日发布的 v6.4.0，无需停更警告。",
          "作为 Valkey 或 Redis 8.0.0 及以上版本的模块运行，不支持 Redis 7.x。",
          "索引：范围、全文和向量。",
          "不包含语言模型，数据库只负责存储图。",
          "开发方：FalkorDB Inc.（美国特拉华州）。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 FalkorDB 之前",
        "content": "**长期运行前请添加密码，并确认你的命令挂载了数据卷。**",
        "items": [
          "快速安装时看不到的内容：据[入门指南](https://docs.falkordb.com/getting-started)，该 Docker 命令启动的 FalkorDB 没有认证；[Docker 指南](https://docs.falkordb.com/operations/docker)说明了如何设置 `-e REDIS_ARGS=\"--requirepass yourpassword\"`。",
          "已知限制：该命令带 --rm 且未挂载数据卷，而 [README 的快速开始](https://github.com/FalkorDB/FalkorDB)挂载了数据卷；参见[持久化指南](https://docs.falkordb.com/operations/durability/persistence)。",
          "注意：如果要把数据库作为服务提供给他人，请阅读[许可证说明](https://docs.falkordb.com/references/license)，SSPLv1 和 AGPLv3 都带有源代码方面的义务。",
          "替代方案：[cognee](/zh/power-local-llm/cognee-review)、[Graphify](/zh/power-local-llm/graphify-review) 或 [Qdrant](/zh/power-local-llm/qdrant-review)。",
          "本页的补充：把认证缺失、持久化步骤和许可证选择汇总在一处。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 FalkorDB。"
      },
      "overview": {
        "id": "what-is",
        "title": "什么是 FalkorDB？",
        "content": [
          "**FalkorDB 存储属性图，用稀疏矩阵表示连接关系，并借助 GraphBLAS 查询。** 它支持带自有扩展的 openCypher，通过 RESP 和 Bolt 协议连接。",
          "项目还发布了 Apache-2.0 许可的 [GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK)，可从文档构建知识图谱。其 README 示例使用需要 API 密钥的 OpenAI 模型，所以仅在本地运行数据库并不代表整条流程都在本地。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**最快的方式是运行 `docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb`，然后打开 localhost:3000。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "官网",
            "获取方式": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "项目": "Docker（含浏览器界面）",
            "获取方式": "[falkordb/falkordb 镜像](https://docs.falkordb.com/operations/docker)"
          },
          {
            "项目": "Docker（仅服务器）",
            "获取方式": "[falkordb/falkordb-server 镜像](https://docs.falkordb.com/operations/docker)"
          },
          {
            "项目": "模块文件",
            "获取方式": "[Linux x64 与 arm64、macOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "项目": "Python 客户端",
            "获取方式": "`pip install falkordb`"
          },
          {
            "项目": "托管云服务",
            "获取方式": "[套餐](https://www.falkordb.com/plans/)，含免费与付费档"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "v6.4.0 发布文件中没有 Windows 模块；在 Windows 上用 Docker 是直接的办法。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下内容来自官方文档和发布说明，本文未做测试。**"
        ],
        "items": [
          "**查询语言。** 带自有扩展的 openCypher。",
          "**索引。** 在同一引擎中提供范围、全文和向量检索。",
          "**多图。** 官网介绍了多图与多租户用法。",
          "**6.4.0 新内容。** 重建的范围索引，开发方称内存占用减少到原来的 5 至 18 分之一，见[发布说明](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)。",
          "**客户端。** 提供 Python、Node.js、Java、Rust、Go 和 C# 官方库。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据、隐私与许可证",
        "content": [
          "**自托管时，图数据保存在运行数据库的机器上。** 应用若把内容发给云端模型，数据就会离开这台机器；FalkorDB Cloud 则是托管服务。",
          "[许可证页面](https://docs.falkordb.com/references/license)允许在 SSPLv1 与 AGPLv3 中任选，并称两者都允许内部和商业使用。早期版本的条款可能不同。[隐私政策](https://www.falkordb.com/privacy-policy/)适用于网站，写明主体为特拉华州的 FalkorDB Inc.。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证 / 价格",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[cognee](/zh/power-local-llm/cognee-review)",
            "平台": "自托管",
            "许可证 / 价格": "Apache-2.0 / 免费",
            "主要区别": "为智能体构建知识图谱的记忆引擎"
          },
          {
            "应用": "[Graphify](/zh/power-local-llm/graphify-review)",
            "平台": "Mac, Windows, Linux",
            "许可证 / 价格": "Apache-2.0 / freemium",
            "主要区别": "把代码库变成供编程助手使用的图"
          },
          {
            "应用": "[Qdrant](/zh/power-local-llm/qdrant-review)",
            "平台": "自托管",
            "许可证 / 价格": "Apache-2.0 / 免费",
            "主要区别": "没有图查询模型的向量数据库"
          }
        ],
        "note": "说明取自目录记录；未做性能对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "FalkorDB 自带语言模型吗？",
            "a": "不带。它负责存储和查询图，抽取实体或生成回答的模型需要另外提供。"
          },
          {
            "q": "需要 Redis 吗？",
            "a": "需要一个承载该模块的服务器。默认 Docker 镜像运行 Valkey，latest-redis 标签运行 Redis。"
          },
          {
            "q": "能从基于 Redis 的镜像迁移数据吗？",
            "a": "README 指向一份从 Redis 迁移到 Valkey 的指南，要求在复用原数据目录之前按其操作。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "FalkorDB 适合想在自有硬件上为 GraphRAG 或智能体记忆保存图数据、且熟悉 Docker 的开发者。先做好防护：设置密码、挂载数据卷、核对许可证义务。它不是聊天应用，也不自带模型。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[FalkorDB 官网](https://www.falkordb.com)与[套餐](https://www.falkordb.com/plans/) — 产品与云服务档位。",
          "[入门](https://docs.falkordb.com/getting-started)、[Docker](https://docs.falkordb.com/operations/docker)与[持久化](https://docs.falkordb.com/operations/durability/persistence)指南 — 部署事实。",
          "[许可证页面](https://docs.falkordb.com/references/license) — SSPLv1 与 AGPLv3。",
          "[GitHub 仓库](https://github.com/FalkorDB/FalkorDB)与 [v6.4.0 版本](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — README、文件与日期。",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — README 示例。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[cognee 介绍](/zh/power-local-llm/cognee-review) — 带知识图谱的智能体记忆。",
          "[Graphify 介绍](/zh/power-local-llm/graphify-review) — 代码库图谱。",
          "[Qdrant 介绍](/zh/power-local-llm/qdrant-review) — 用于检索的向量数据库。",
          "[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具清单。"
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
    "title": "FalkorDB: أمر البدء السريع يعمل دون كلمة مرور",
    "seoTitle": "FalkorDB: أمر البدء السريع في Docker دون كلمة مرور",
    "intro": "FalkorDB قاعدة بيانات رسومية تعمل وحدةً إضافية فوق Valkey أو Redis وتستهدف GraphRAG وذاكرة الوكلاء. الإصدار الحالي v6.4.0 المنشور في 15 ديسمبر 2026. يستند هذا المقال إلى [موقع FalkorDB](https://www.falkordb.com) و[وثائقه](https://docs.falkordb.com) و[المستودع على GitHub](https://github.com/FalkorDB/FalkorDB) كما اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.",
    "metaDescription": "FalkorDB قاعدة بيانات رسومية ذاتية الاستضافة لـ GraphRAG. أمر Docker في دليل البدء لا يضبط كلمة مرور ولا وحدة تخزين. الترخيص والإعداد والبدائل.",
    "twitterDescription": "FalkorDB قاعدة بيانات رسومية ذاتية الاستضافة لـ GraphRAG. أمر Docker في دليل البدء لا يضبط كلمة مرور ولا وحدة تخزين. الترخيص والإعداد والبدائل.",
    "audience": "مطورو GraphRAG أو ذاكرة الوكلاء الذين يريدون استضافة مخزن الرسم البياني على أجهزتهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة FalkorDB",
    "targetKeywords": [
      "falkordb بالعربية",
      "falkordb docker",
      "ترخيص falkordb",
      "قاعدة بيانات رسومية ذاتية الاستضافة",
      "graphrag قاعدة رسومية",
      "كلمة مرور falkordb"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**FalkorDB قاعدة بيانات رسومية ذاتية الاستضافة تُستعلم بلغة openCypher، برخصة SSPLv1 أو AGPLv3 حسب اختيارك.** **يذكر [دليل البدء](https://docs.falkordb.com/getting-started) أن أمر Docker المختصر يعمل دون أي مصادقة، فاضبط كلمة مرور قبل أن يتمكن غيرك من الوصول إلى الجهاز.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن ترك تشغيل البدء السريع كما هو؟",
        "answer": "ليس بصيغته على شبكة مشتركة، فهو دون مصادقة وينشر منفذ قاعدة البيانات ومنفذ المتصفح.",
        "bullets": [
          "أضف كلمة مرور عبر الإعداد REDIS_ARGS.",
          "اربط وحدة تخزين، وإلا اختفى الرسم البياني مع الحاوية المحذوفة.",
          "واجهة المتصفح على المنفذ 3000 والخادم على 6379.",
          "الترخيص: SSPLv1 أو AGPLv3 حسب اختيارك."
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
        "label": "قبل تثبيت FalkorDB",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو FalkorDB؟",
        "anchor": "what-is"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "أبرز الميزات",
        "anchor": "key-features"
      },
      {
        "label": "البيانات والخصوصية والترخيص",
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
            "text": "FalkorDB قاعدة بيانات رسومية تخزّن الكيانات وعلاقاتها وتُستعلم بلغة openCypher."
          },
          {
            "type": "plain-terms",
            "text": "بدل البحث عن نصوص متشابهة فقط، يستطيع التطبيق تتبع الروابط، مثل المطالبات المرتبطة بوثيقة تأمين تغيّرت."
          }
        ],
        "items": [
          "الإصدار: v6.4.0 بتاريخ 15 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المتوقف.",
          "يعمل وحدةً فوق Valkey أو Redis 8.0.0 فأحدث، ولا يدعم Redis 7.x.",
          "الفهارس: المدى والنص الكامل والمتجهات.",
          "لا يتضمن نموذجًا لغويًا، فالقاعدة تخزّن الرسم البياني.",
          "المطوّر: FalkorDB Inc. في ولاية ديلاوير الأمريكية."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت FalkorDB",
        "content": "**قبل إبقائه قيد التشغيل أضف كلمة مرور وتأكد أن أمرك يربط وحدة تخزين للبيانات.**",
        "items": [
          "ما لا يظهره التثبيت السريع: وفق [دليل البدء](https://docs.falkordb.com/getting-started) يشغّل أمر Docker قاعدة FalkorDB دون مصادقة، ويبيّن [دليل Docker](https://docs.falkordb.com/operations/docker) كيفية ضبط `-e REDIS_ARGS=\"--requirepass yourpassword\"`.",
          "قيد معروف: يستخدم الأمر --rm ولا يربط وحدة تخزين، بينما يربطها [البدء السريع في README](https://github.com/FalkorDB/FalkorDB)؛ راجع [دليل الاستمرارية](https://docs.falkordb.com/operations/durability/persistence).",
          "احذر: إن قدّمت القاعدة للغير خدمةً فاقرأ [ملاحظات الترخيص](https://docs.falkordb.com/references/license)، إذ تفرض SSPLv1 وAGPLv3 التزامات تتعلق بالشيفرة المصدرية.",
          "البدائل: [cognee](/ar/power-local-llm/cognee-review) أو [Graphify](/ar/power-local-llm/graphify-review) أو [Qdrant](/ar/power-local-llm/qdrant-review).",
          "ما تضيفه هذه الصفحة: غياب المصادقة وخطوة الاستمرارية واختيار الترخيص في مكان واحد."
        ],
        "note": "اطّلعنا على المصادر في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت FalkorDB أو اختباره."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو FalkorDB؟",
        "content": [
          "**تخزّن FalkorDB رسمًا بيانيًا ذا خصائص وتمثّل الروابط بمصفوفات متناثرة تُستعلم عبر GraphBLAS.** وتدعم openCypher مع امتدادات خاصة بها عبر بروتوكولي RESP وBolt.",
          "ينشر المشروع أيضًا [GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) برخصة Apache-2.0 لبناء رسم معرفي من المستندات. تستخدم أمثلة README نماذج OpenAI بمفتاح API، فتشغيل القاعدة محليًا لا يجعل المسار كله محليًا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**أسرع طريقة هي `docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb` ثم فتح localhost:3000.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "الخيار": "Docker مع المتصفح",
            "كيفية الحصول عليه": "[صورة falkordb/falkordb](https://docs.falkordb.com/operations/docker)"
          },
          {
            "الخيار": "Docker للخادم فقط",
            "كيفية الحصول عليه": "[صورة falkordb/falkordb-server](https://docs.falkordb.com/operations/docker)"
          },
          {
            "الخيار": "ملفات الوحدة",
            "كيفية الحصول عليه": "[Linux x64 وarm64 وmacOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "الخيار": "عميل Python",
            "كيفية الحصول عليه": "`pip install falkordb`"
          },
          {
            "الخيار": "سحابة مُدارة",
            "كيفية الحصول عليه": "[الخطط](https://www.falkordb.com/plans/) المجانية والمدفوعة"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "لا يتضمن الإصدار v6.4.0 ملف وحدة لنظام Windows، وDocker هو الطريق البديهي عليه."
      },
      "features": {
        "id": "key-features",
        "title": "أبرز الميزات",
        "content": [
          "**هذه النقاط مأخوذة من الوثائق وملاحظات الإصدار ولم تُختبر هنا.**"
        ],
        "items": [
          "**لغة الاستعلام.** openCypher مع امتدادات خاصة.",
          "**الفهارس.** بحث بالمدى والنص الكامل والمتجهات في محرك واحد.",
          "**رسوم متعددة.** يصف الموقع الاستخدام متعدد الرسوم والمستأجرين.",
          "**جديد 6.4.0.** فهرس مدى أُعيد بناؤه، ويقول المطوّر إنه يستهلك ذاكرة أقل بمقدار 5 إلى 18 مرة، راجع [ملاحظات الإصدار](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0).",
          "**العملاء.** مكتبات رسمية لـ Python وNode.js وJava وRust وGo وC#."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "البيانات والخصوصية والترخيص",
        "content": [
          "**عند الاستضافة الذاتية يبقى الرسم البياني على الجهاز الذي يشغّل القاعدة.** فإذا أرسل تطبيق المحتوى إلى نموذج سحابي خرج من الجهاز، أما FalkorDB Cloud فخدمة مستضافة.",
          "تتيح [صفحة الترخيص](https://docs.falkordb.com/references/license) الاختيار بين SSPLv1 وAGPLv3 وتذكر أن كلتيهما تسمح بالاستخدام الداخلي والتجاري. وقد تختلف شروط الإصدارات الأقدم. تخص [سياسة الخصوصية](https://www.falkordb.com/privacy-policy/) الموقع وتسمي شركة FalkorDB Inc. في ديلاوير."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص / السعر",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[cognee](/ar/power-local-llm/cognee-review)",
            "المنصات": "ذاتي الاستضافة",
            "الترخيص / السعر": "Apache-2.0 / مجاني",
            "الفرق الرئيسي": "محرك ذاكرة يبني رسمًا معرفيًا للوكلاء"
          },
          {
            "التطبيق": "[Graphify](/ar/power-local-llm/graphify-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص / السعر": "Apache-2.0 / freemium",
            "الفرق الرئيسي": "يحوّل الشيفرة إلى رسم بياني لمساعدي البرمجة"
          },
          {
            "التطبيق": "[Qdrant](/ar/power-local-llm/qdrant-review)",
            "المنصات": "ذاتي الاستضافة",
            "الترخيص / السعر": "Apache-2.0 / مجاني",
            "الفرق الرئيسي": "قاعدة متجهات دون نموذج استعلام رسومي"
          }
        ],
        "note": "الأوصاف مأخوذة من سجلات الدليل، ولم تُجرَ قياسات أداء مقارنة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل تتضمن FalkorDB نموذجًا لغويًا؟",
            "a": "لا. فهي تخزّن الرسم البياني وتستعلمه، أما النموذج الذي يستخرج الكيانات أو يكتب الإجابات فمنفصل."
          },
          {
            "q": "هل أحتاج إلى Redis؟",
            "a": "تحتاج إلى خادم يستضيف الوحدة. صورة Docker الافتراضية تشغّل Valkey، ووسم latest-redis يشغّل Redis."
          },
          {
            "q": "هل يمكن نقل البيانات من صورة مبنية على Redis؟",
            "a": "يشير README إلى دليل للانتقال من Redis إلى Valkey ويطلب اتباعه قبل إعادة استخدام مجلد البيانات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب FalkorDB المطورين الذين يريدون مخزنًا رسوميًا لـ GraphRAG أو ذاكرة الوكلاء على عتادهم ويتقنون Docker. أمّنها أولًا: كلمة مرور ووحدة تخزين ومراجعة التزامات الترخيص. وهي ليست تطبيق دردشة ولا تأتي بنموذج."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع FalkorDB](https://www.falkordb.com) و[الخطط](https://www.falkordb.com/plans/) — المنتج ومستويات السحابة.",
          "أدلة [البدء](https://docs.falkordb.com/getting-started) و[Docker](https://docs.falkordb.com/operations/docker) و[الاستمرارية](https://docs.falkordb.com/operations/durability/persistence) — حقائق الإعداد.",
          "[صفحة الترخيص](https://docs.falkordb.com/references/license) — SSPLv1 وAGPLv3.",
          "[مستودع GitHub](https://github.com/FalkorDB/FalkorDB) و[الإصدار v6.4.0](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — ملف README والملفات والتاريخ.",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — أمثلة README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة cognee](/ar/power-local-llm/cognee-review) — ذاكرة وكلاء برسم معرفي.",
          "[مراجعة Graphify](/ar/power-local-llm/graphify-review) — رسم بياني لشيفرتك.",
          "[مراجعة Qdrant](/ar/power-local-llm/qdrant-review) — قاعدة متجهات للاسترجاع.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "FalkorDB: 빠른 시작 명령은 비밀번호 없이 실행됩니다",
    "seoTitle": "FalkorDB: 빠른 시작은 비밀번호 없이 실행됩니다",
    "intro": "FalkorDB는 Valkey나 Redis의 모듈로 실행되는 그래프 데이터베이스로, GraphRAG와 에이전트 기억을 주요 용도로 합니다. 현재 버전은 2026년 12월 15일에 공개된 v6.4.0입니다. 이 글은 [FalkorDB 웹사이트](https://www.falkordb.com), [공식 문서](https://docs.falkordb.com), [GitHub 저장소](https://github.com/FalkorDB/FalkorDB)를 2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "FalkorDB는 GraphRAG용 셀프호스팅 그래프 DB입니다. 시작 안내의 Docker 명령은 비밀번호도 데이터 볼륨도 설정하지 않습니다. 라이선스와 대안을 정리합니다.",
    "twitterDescription": "FalkorDB는 GraphRAG용 셀프호스팅 그래프 DB입니다. 시작 안내의 Docker 명령은 비밀번호도 데이터 볼륨도 설정하지 않습니다. 라이선스와 대안을 정리합니다.",
    "audience": "GraphRAG나 에이전트 기억을 개발하며 그래프를 직접 운영하려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "FalkorDB 리뷰",
    "targetKeywords": [
      "falkordb 사용법",
      "falkordb docker",
      "falkordb 라이선스",
      "셀프호스팅 그래프 데이터베이스",
      "graphrag 그래프 db",
      "falkordb 비밀번호"
    ],
    "current_hardware_mentioned": [
      "Linux server",
      "Mac with Apple Silicon"
    ],
    "leadAnswerBlock": "**FalkorDB는 openCypher로 조회하는 셀프호스팅 그래프 DB이며 SSPLv1과 AGPLv3 중 하나를 선택해 사용합니다.** **[시작 안내](https://docs.falkordb.com/getting-started)에 따르면 한 줄 Docker 명령은 인증 없이 실행되므로, 다른 사람이 접속할 수 있다면 먼저 비밀번호를 설정해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "빠른 시작 상태로 계속 실행해도 됩니까?",
        "answer": "공유 네트워크에서는 그대로 두지 않아야 합니다. 인증이 없고 데이터베이스 포트와 브라우저 화면 포트를 공개합니다.",
        "bullets": [
          "REDIS_ARGS 설정으로 비밀번호를 추가합니다.",
          "데이터 볼륨을 연결하지 않으면 삭제되는 컨테이너와 함께 그래프도 사라집니다.",
          "브라우저 화면은 3000번, 서버는 6379번 포트입니다.",
          "라이선스는 SSPLv1 또는 AGPLv3 중 선택입니다."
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
        "label": "FalkorDB 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "FalkorDB란 무엇입니까",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터, 개인정보 보호, 라이선스",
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
        "label": "함께 읽을 글",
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
            "text": "FalkorDB는 개체와 관계를 저장하고 openCypher로 조회하는 그래프 데이터베이스입니다."
          },
          {
            "type": "plain-terms",
            "text": "비슷한 글을 찾는 데 그치지 않고, 변경된 보험 계약에 연결된 청구 건처럼 관계를 따라갈 수 있습니다."
          }
        ],
        "items": [
          "버전: 2026년 12월 15일 공개된 v6.4.0이므로 방치 프로젝트 경고는 해당하지 않습니다.",
          "Valkey 또는 Redis 8.0.0 이상의 모듈로 실행되며 Redis 7.x는 지원하지 않습니다.",
          "인덱스: 범위, 전문, 벡터.",
          "언어 모델은 포함되지 않으며 DB는 그래프 저장을 담당합니다.",
          "개발사: 미국 델라웨어의 FalkorDB Inc."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "FalkorDB 설치 전에 확인할 점",
        "content": "**계속 실행하기 전에 비밀번호를 추가하고 명령이 데이터 볼륨을 연결하는지 확인해야 합니다.**",
        "items": [
          "빠른 설치 안내에서 보이지 않는 점: [시작 안내](https://docs.falkordb.com/getting-started)에 따르면 Docker 명령은 인증 없이 FalkorDB를 실행합니다. [Docker 안내](https://docs.falkordb.com/operations/docker)에 `-e REDIS_ARGS=\"--requirepass yourpassword\"` 설정 방법이 있습니다.",
          "알려진 제한: 이 명령은 --rm을 쓰며 볼륨을 연결하지 않습니다. [README의 빠른 시작](https://github.com/FalkorDB/FalkorDB)은 볼륨을 연결합니다. [영속성 안내](https://docs.falkordb.com/operations/durability/persistence)를 참고하시기 바랍니다.",
          "주의: 다른 사람에게 서비스로 제공한다면 [라이선스 설명](https://docs.falkordb.com/references/license)을 읽어야 합니다. SSPLv1과 AGPLv3에는 소스 코드 관련 의무가 있습니다.",
          "대안: [cognee](/ko/power-local-llm/cognee-review), [Graphify](/ko/power-local-llm/graphify-review), [Qdrant](/ko/power-local-llm/qdrant-review).",
          "이 페이지가 더하는 내용: 인증 부재, 영속성 설정, 라이선스 선택을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 FalkorDB를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "FalkorDB란 무엇입니까",
        "content": [
          "**FalkorDB는 속성 그래프를 저장하고 연결 관계를 희소 행렬로 표현해 GraphBLAS로 조회합니다.** 자체 확장을 포함한 openCypher를 지원하며 RESP와 Bolt 프로토콜로 연결합니다.",
          "문서에서 지식 그래프를 만드는 [GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK)도 Apache-2.0으로 공개되어 있습니다. README 예제는 API 키가 필요한 OpenAI 모델을 쓰므로, DB를 직접 실행해도 전체 과정이 로컬이 되는 것은 아닙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**가장 빠른 방법은 `docker run -p 6379:6379 -p 3000:3000 -it --rm -v ./data:/var/lib/falkordb/data falkordb/falkordb`을 실행한 뒤 localhost:3000을 여는 것입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "받는 방법": "[falkordb.com](https://www.falkordb.com)"
          },
          {
            "항목": "Docker(브라우저 포함)",
            "받는 방법": "[falkordb/falkordb 이미지](https://docs.falkordb.com/operations/docker)"
          },
          {
            "항목": "Docker(서버 전용)",
            "받는 방법": "[falkordb/falkordb-server 이미지](https://docs.falkordb.com/operations/docker)"
          },
          {
            "항목": "모듈 파일",
            "받는 방법": "[Linux x64·arm64, macOS arm64](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)"
          },
          {
            "항목": "Python 클라이언트",
            "받는 방법": "`pip install falkordb`"
          },
          {
            "항목": "관리형 클라우드",
            "받는 방법": "[요금제](https://www.falkordb.com/plans/)(무료 및 유료)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[falkordb.com/privacy-policy](https://www.falkordb.com/privacy-policy/)"
          }
        ],
        "note": "v6.4.0 릴리스에는 Windows용 모듈 파일이 없으므로 Windows에서는 Docker를 사용하는 것이 자연스럽습니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**아래 내용은 문서와 릴리스 노트에 근거하며 여기에서 테스트하지 않았습니다.**"
        ],
        "items": [
          "**질의 언어.** 자체 확장을 포함한 openCypher.",
          "**인덱스.** 범위, 전문, 벡터 검색을 하나의 엔진에서 제공합니다.",
          "**다중 그래프.** 웹사이트는 다중 그래프·다중 테넌트 사용을 설명합니다.",
          "**6.4.0의 새 내용.** 새로 만든 범위 인덱스이며, 개발사는 메모리 사용이 5~18배 적다고 밝힙니다. [릴리스 노트](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0)를 참고하시기 바랍니다.",
          "**클라이언트.** Python, Node.js, Java, Rust, Go, C# 공식 라이브러리가 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터, 개인정보 보호, 라이선스",
        "content": [
          "**직접 호스팅하면 그래프는 DB를 실행하는 기기에 남습니다.** 애플리케이션이 내용을 클라우드 모델에 보내면 기기 밖으로 나가며, FalkorDB Cloud는 호스팅 서비스입니다.",
          "[라이선스 페이지](https://docs.falkordb.com/references/license)는 SSPLv1과 AGPLv3 중 선택할 수 있고 둘 다 내부 및 상업 이용을 허용한다고 설명합니다. 이전 버전은 조건이 다를 수 있습니다. [개인정보 처리방침](https://www.falkordb.com/privacy-policy/)은 웹사이트에 적용되며 델라웨어의 FalkorDB Inc.를 명시합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스 / 가격",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[cognee](/ko/power-local-llm/cognee-review)",
            "플랫폼": "셀프호스팅",
            "라이선스 / 가격": "Apache-2.0 / 무료",
            "주요 차이": "에이전트용 지식 그래프를 만드는 기억 엔진"
          },
          {
            "앱": "[Graphify](/ko/power-local-llm/graphify-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스 / 가격": "Apache-2.0 / freemium",
            "주요 차이": "코드베이스를 코딩 도우미용 그래프로 변환"
          },
          {
            "앱": "[Qdrant](/ko/power-local-llm/qdrant-review)",
            "플랫폼": "셀프호스팅",
            "라이선스 / 가격": "Apache-2.0 / 무료",
            "주요 차이": "그래프 질의 모델이 없는 벡터 데이터베이스"
          }
        ],
        "note": "설명은 디렉터리 등록 정보에 근거하며 성능 비교 측정은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "언어 모델이 포함되어 있습니까?",
            "a": "아닙니다. 그래프 저장과 조회를 담당하며, 개체를 추출하거나 답변을 쓰는 모델은 별도로 필요합니다."
          },
          {
            "q": "Redis가 필요합니까?",
            "a": "모듈을 실행할 서버가 필요합니다. 기본 Docker 이미지는 Valkey를, latest-redis 태그는 Redis를 사용합니다."
          },
          {
            "q": "Redis 기반 이미지의 데이터를 옮길 수 있습니까?",
            "a": "README는 Redis에서 Valkey로 옮기는 안내를 제시하며, 기존 데이터 폴더를 다시 쓰기 전에 따르라고 설명합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "FalkorDB는 GraphRAG나 에이전트 기억용 그래프를 자신의 하드웨어에 두고 싶고 Docker에 익숙한 개발자에게 맞습니다. 먼저 비밀번호 설정, 볼륨 연결, 라이선스 의무 확인이 필요합니다. 채팅 앱이 아니며 모델을 함께 제공하지 않습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[FalkorDB 웹사이트](https://www.falkordb.com)와 [요금제](https://www.falkordb.com/plans/) — 제품과 클라우드 등급.",
          "[시작](https://docs.falkordb.com/getting-started), [Docker](https://docs.falkordb.com/operations/docker), [영속성](https://docs.falkordb.com/operations/durability/persistence) 안내 — 설치 정보.",
          "[라이선스 페이지](https://docs.falkordb.com/references/license) — SSPLv1과 AGPLv3.",
          "[GitHub 저장소](https://github.com/FalkorDB/FalkorDB)와 [v6.4.0 릴리스](https://github.com/FalkorDB/FalkorDB/releases/tag/v6.4.0) — README, 파일, 날짜.",
          "[GraphRAG SDK](https://github.com/FalkorDB/GraphRAG-SDK) — README 예제."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽을 글",
        "items": [
          "[cognee 소개](/ko/power-local-llm/cognee-review) — 지식 그래프 기반 에이전트 기억.",
          "[Graphify 소개](/ko/power-local-llm/graphify-review) — 코드베이스 그래프.",
          "[Qdrant 소개](/ko/power-local-llm/qdrant-review) — 검색용 벡터 DB.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
