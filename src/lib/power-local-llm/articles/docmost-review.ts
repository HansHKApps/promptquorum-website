// Docmost Review: self-hosted team wiki with AGPL-3.0 community edition and paid AI features
// Slug: docmost-review
// Facts read 2026-12-22 from docmost.com (home, pricing, privacy, terms), docmost.com/docs (installation, editions, AI setup, user guide AI), github.com/docmost/docmost (README, releases v0.98.2, commits, GitHub API). Not hands-on tested, no network capture. Website compliance claims (ISO, SOC 2, ITAR, FedRAMP, GDPR) were NOT repeated and not verified.
// Stale-project warning is OFF (newest commit 2026-12-21, release v0.98.2 on 2026-12-19). HQ flag US from the governing-law clause of the Terms (Delaware) and Docmost, Inc. as data controller.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-en.webp",
    "title": "Docmost Review: Self-Hosted Wiki, Free AI for 2 Members",
    "seoTitle": "Docmost Review: Self-Hosted Wiki, Free AI for 2 Members",
    "intro": "Docmost is an open-source collaborative wiki that you run on your own servers with Docker. The community edition is free under AGPL-3.0; a licence key adds Business features such as AI chat, AI search and an MCP server. This review covers editions, setup, AI options, privacy and limits.",
    "metaDescription": "Docmost review: self-hosted team wiki under AGPL-3.0. A free Starter licence adds AI, MCP and SSO for up to 2 members; Ollama can keep AI local.",
    "twitterDescription": "Docmost: a self-hosted wiki whose free Starter licence adds AI for up to two members.",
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
    "leadAnswerBlock": "**Docmost lets a team of up to two members use its Business features, including AI and MCP, for free on a self-hosted wiki, according to the [v0.99.0 release notes](https://github.com/docmost/docmost/releases/tag/v0.99.0).** The free Starter licence is generated in the customer portal; AI can run on OpenAI-compatible endpoints, Google Gemini or local models through Ollama.",
    "quickAnswerTop": {
      "en": {
        "question": "Can a small team use Docmost AI for free?",
        "answer": "Yes. According to the v0.99.0 release notes, up to two members can use Business features, including AI, MCP, SSO, API and Bases, with a free Starter licence. AI requests stay on your own network only if you choose a local provider such as Ollama.",
        "bullets": [
          "Community edition free under AGPL-3.0; AI needs a licence key, free for up to 2 members.",
          "AI search needs PostgreSQL with the pgvector extension.",
          "Latest release read: 0.99.0, published on 31 December 2026."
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
        "label": "How to Set Up Docmost",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Editions and AI",
        "anchor": "ai-and-limits"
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
            "text": "Docmost is an open-source, self-hosted team wiki with real-time collaboration; licensed features add AI chat, semantic search and an MCP server that can run on local or cloud models."
          },
          {
            "type": "plain-terms",
            "text": "You install Docmost on your own server and your team writes and organises pages in the browser. With a licence key, free for up to 2 members, an admin can switch AI on and choose which model provider answers, including a local one."
          }
        ],
        "items": [
          "Editions: Open Source (free, AGPL-3.0), a free Starter licence for up to 2 members, Business and Enterprise.",
          "Self-hosted with Docker; AI requests go to the provider you choose, and Ollama on your own hardware keeps them local.",
          "AI features (Ask AI, AI Answers, AI Chat) and the MCP server need a Starter, Business or Enterprise licence.",
          "Supported AI providers include OpenAI and compatible endpoints, Google Gemini and Ollama; AI search needs PostgreSQL with pgvector.",
          "Latest release read: 0.99.0, published on 31 December 2026; the pricing page lists Business at $6 per seat per month billed annually with a 10-seat minimum."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Docmost. This review rests on the project’s own documentation, repository and releases."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Docmost",
        "content": [
          "**Install Docmost with Docker on your own server; Docker is the recommended mode.** The installation page has you download a docker-compose.yml file, edit its settings and start it; a licence key (free Starter for up to 2 members, or a paid licence, also as a trial) activates the Business or Enterprise features."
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
            "Item": "Installation",
            "Link": "[Installation docs](https://docmost.com/docs/installation)"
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
        "note": "The pricing page shows a free Starter licence for up to 2 members, Business at $6 per seat per month billed annually with a minimum of 10 seats, and Enterprise at custom pricing. Prices are in USD. Prices in your country may vary."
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
            "Docmost": "0.99.0"
          },
          {
            "Attribute": "Released",
            "Docmost": "31 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Docmost": "Last release 31 December 2026"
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
            "Docmost": "Free community edition and Starter (2 members); Business $6 per seat per month, billed annually"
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
      "setup": {
        "id": "setup",
        "title": "How to Set Up Docmost",
        "content": [
          "**These steps follow the installation documentation.**"
        ],
        "numberedItems": [
          "Install Docker on your server.",
          "Create a folder named docmost and download [docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml) into it.",
          "Set APP_URL, a database password and an APP_SECRET of at least 32 characters (for example from `openssl rand -hex 32`).",
          "Run `docker compose up -d` and open http://localhost:3000.",
          "For AI, paste your licence key under License & Edition; for Ollama set AI_DRIVER=ollama, OLLAMA_API_URL and the embedding and completion models.",
          "To upgrade, run `docker compose pull docmost` and then `docker compose up -d --force-recreate docmost`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Server.** A machine that runs Docker; the compose file starts Docmost, PostgreSQL 18 and Redis 8.",
          "**Local AI.** Memory need depends on the Ollama model you choose; the project publishes no RAM figure here.",
          "**AI search.** PostgreSQL needs the pgvector extension."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Editions, AI Providers and Requirements",
        "content": [
          "**The community edition has no AI; the AI features need a licence key: Business, Enterprise or the free Starter licence for up to 2 members.** The documentation names OpenAI, OpenAI-compatible endpoints, Google Gemini and Ollama as providers."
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
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Team wiki.** Write pages together in spaces with groups and permissions.",
          "**Ask the wiki.** With a licence, AI Chat finds pages and answers questions from them.",
          "**Local AI.** Point Docmost at Ollama so page text stays on your hardware."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Leaving the default APP_SECRET.** The documentation says the app fails to start with it.",
          "**Expecting invites without mail.** Set up SMTP or Postmark so members receive invitations.",
          "**Enabling AI search on plain PostgreSQL.** The default compose file uses postgres:18; AI search needs pgvector.",
          "**Expecting AI without a key.** Generate the free Starter key or use a paid licence."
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
          "Licensed features need a licence key; the [editions documentation](https://docmost.com/docs/editions) says keys are validated offline and need no internet connection.",
          "The website makes compliance statements for on-premises deployments; PromptQuorum did not verify them, and compliance depends on how you run and configure it.",
          "The terms are governed by the laws of Delaware, U.S.A."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Update to 0.98.1 or later: the project published [security advisories](https://github.com/docmost/docmost/security/advisories) on 31 December 2026 for metadata and title disclosure issues, patched in 0.98.0 and 0.98.1."
          }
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
            "Pick it when": "You want a self-hosted team wiki with free AI for up to 2 members",
            "Price": "Free community and Starter; paid editions; AGPL-3.0"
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
            "a": "The Open Source edition is free under AGPL-3.0, and a free Starter licence gives up to 2 members the Business features. The pricing page lists Business at $6 per seat per month billed annually with a 10-seat minimum. Prices are in USD. Prices in your country may vary."
          },
          {
            "q": "Which AI features does Docmost have?",
            "a": "The documentation lists Ask AI in the editor, AI Answers in search and AI Chat, plus an MCP server. They need a Starter, Business or Enterprise licence."
          },
          {
            "q": "Can Docmost use local models?",
            "a": "Yes, according to the documentation: Ollama is a supported provider, alongside OpenAI, OpenAI-compatible providers and Google Gemini. AI search also needs PostgreSQL with pgvector."
          },
          {
            "q": "How do I install Docmost?",
            "a": "The documentation recommends Docker: download the docker-compose.yml file, edit its settings and start it. Business features are activated with a licence key: the free Starter key for up to 2 members, or a paid one."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Docmost suits teams that want a self-hosted wiki and can run Docker. Small setups of up to two members get the AI features free with a Starter licence; larger teams use the community edition or buy Business.",
          "Keep in mind: AI search needs pgvector, cloud providers receive page text, and compliance depends on how you run it."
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — README, licence and releases, read 1 January 2027."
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
    },
    "originalSource": "https://github.com/docmost/docmost",
    "nugget": {
      "angle": "free Starter licence with AI for up to 2 members",
      "fact": "Release v0.99.0 says setups with up to 2 members can use Business features, including AI and MCP, for free with a Starter licence.",
      "sourceUrl": "https://github.com/docmost/docmost/releases/tag/v0.99.0",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-de.webp",
    "title": "Docmost Review: Eigenes Wiki mit Gratis-KI für 2 Nutzer",
    "seoTitle": "Docmost Review: Eigenes Wiki mit Gratis-KI für 2 Nutzer",
    "intro": "Docmost ist ein Open-Source-Wiki für die Zusammenarbeit, das Sie mit Docker auf eigenen Servern betreiben. Die Community-Edition ist unter AGPL-3.0 kostenlos; ein Lizenzschlüssel ergänzt Business-Funktionen wie KI-Chat, KI-Suche und einen MCP-Server. Diese Rezension behandelt Editionen, Einrichtung, KI-Optionen, Datenschutz und Grenzen.",
    "metaDescription": "Docmost Review: selbst gehostetes Team-Wiki unter AGPL-3.0. Eine Gratis-Starterlizenz bringt KI, MCP und SSO für bis zu 2 Mitglieder; Ollama hält KI lokal.",
    "twitterDescription": "Docmost: ein selbst gehostetes Wiki, dessen kostenlose Starterlizenz KI für bis zu zwei Mitglieder freischaltet.",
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
    "leadAnswerBlock": "**Bei Docmost nutzt ein Team mit bis zu zwei Mitgliedern die Business-Funktionen samt KI und MCP kostenlos im selbst gehosteten Wiki, so die [Release Notes zu v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0).** Die Gratis-Starterlizenz erzeugen Sie im Kundenportal; die KI läuft über OpenAI-kompatible Endpunkte, Google Gemini oder lokale Modelle mit Ollama.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann ein kleines Team die KI von Docmost kostenlos nutzen?",
        "answer": "Ja. Laut den Release Notes zu v0.99.0 nutzen bis zu zwei Mitglieder die Business-Funktionen, darunter KI, MCP, SSO, API und Bases, mit einer kostenlosen Starterlizenz. KI-Anfragen bleiben nur dann im eigenen Netz, wenn Sie einen lokalen Anbieter wie Ollama wählen.",
        "bullets": [
          "Community-Edition kostenlos unter AGPL-3.0; KI braucht einen Lizenzschlüssel, für bis zu 2 Mitglieder gratis.",
          "Die KI-Suche braucht PostgreSQL mit der Erweiterung pgvector.",
          "Gelesenes neuestes Release: 0.99.0, veröffentlicht am 31. Dezember 2026."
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
        "label": "Docmost einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Editionen und KI",
        "anchor": "ai-and-limits"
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
            "text": "Docmost ist ein Open-Source-Team-Wiki zum Selbsthosten mit Echtzeit-Zusammenarbeit; lizenzierte Funktionen ergänzen KI-Chat, semantische Suche und einen MCP-Server mit lokalen oder Cloud-Modellen."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren Docmost auf einem eigenen Server, und Ihr Team schreibt und ordnet Seiten im Browser. Mit einem Lizenzschlüssel, für bis zu 2 Mitglieder gratis, schaltet ein Admin die KI ein und wählt den Modellanbieter, auch einen lokalen."
          }
        ],
        "items": [
          "Editionen: Open Source (kostenlos, AGPL-3.0), eine Gratis-Starterlizenz für bis zu 2 Mitglieder, Business und Enterprise.",
          "Selbst gehostet mit Docker; KI-Anfragen gehen an den gewählten Anbieter, mit Ollama auf eigener Hardware bleiben sie lokal.",
          "KI-Funktionen (Ask AI, AI Answers, AI Chat) und der MCP-Server brauchen eine Starter-, Business- oder Enterprise-Lizenz.",
          "Unterstützte KI-Anbieter sind unter anderem OpenAI und kompatible Endpunkte, Google Gemini und Ollama; die KI-Suche braucht PostgreSQL mit pgvector.",
          "Gelesenes neuestes Release: 0.99.0, veröffentlicht am 31. Dezember 2026; die Preisseite nennt Business mit 6 $ pro Platz und Monat bei Jahresabrechnung und mindestens 10 Plätzen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Docmost nicht selbst ausprobiert. Diese Rezension stützt sich auf Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docmost bekommen",
        "content": [
          "**Installieren Sie Docmost mit Docker auf einem eigenen Server; Docker ist der empfohlene Weg.** Die Installationsseite lässt Sie eine docker-compose.yml herunterladen, deren Einstellungen anpassen und starten; ein Lizenzschlüssel (Gratis-Starter für bis zu 2 Mitglieder oder eine Bezahllizenz, auch zur Probe) schaltet Business- oder Enterprise-Funktionen frei."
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
            "Angebot": "Installation",
            "Link": "[Installationsanleitung](https://docmost.com/docs/installation)"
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
        "note": "Die Preisseite nennt eine Gratis-Starterlizenz für bis zu 2 Mitglieder, Business für 6 $ pro Platz und Monat bei Jahresabrechnung mit mindestens 10 Plätzen und Enterprise zum individuellen Preis. Preise in USD. Preise in Deutschland können abweichen."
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
            "Docmost": "0.99.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Docmost": "31. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Docmost": "Letztes Release 31. Dezember 2026"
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
            "Docmost": "Kostenlose Community-Edition und Starter (2 Mitglieder); Business 6 $ pro Platz und Monat, jährlich"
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
      "setup": {
        "id": "setup",
        "title": "Docmost einrichten",
        "content": [
          "**Die Schritte folgen der Installationsanleitung.**"
        ],
        "numberedItems": [
          "Installieren Sie Docker auf Ihrem Server.",
          "Legen Sie einen Ordner docmost an und laden Sie [docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml) hinein.",
          "Setzen Sie APP_URL, ein Datenbankpasswort und ein APP_SECRET mit mindestens 32 Zeichen (zum Beispiel aus `openssl rand -hex 32`).",
          "Führen Sie `docker compose up -d` aus und öffnen Sie http://localhost:3000.",
          "Für KI fügen Sie den Lizenzschlüssel unter License & Edition ein; für Ollama setzen Sie AI_DRIVER=ollama, OLLAMA_API_URL sowie die Embedding- und Completion-Modelle.",
          "Zum Aktualisieren `docker compose pull docmost` und dann `docker compose up -d --force-recreate docmost` ausführen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Server.** Ein Rechner mit Docker; die Compose-Datei startet Docmost, PostgreSQL 18 und Redis 8.",
          "**Lokale KI.** Der Speicherbedarf hängt vom gewählten Ollama-Modell ab; das Projekt nennt hier keinen RAM-Wert.",
          "**KI-Suche.** PostgreSQL braucht die Erweiterung pgvector."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Editionen, KI-Anbieter und Voraussetzungen",
        "content": [
          "**Die Community-Edition enthält keine KI; die KI-Funktionen brauchen einen Lizenzschlüssel: Business, Enterprise oder die kostenlose Starterlizenz für bis zu 2 Mitglieder.** Die Dokumentation nennt OpenAI, OpenAI-kompatible Endpunkte, Google Gemini und Ollama als Anbieter."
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
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Team-Wiki.** Seiten gemeinsam in Bereichen mit Gruppen und Rechten schreiben.",
          "**Das Wiki befragen.** Mit Lizenz findet AI Chat Seiten und beantwortet Fragen daraus.",
          "**Lokale KI.** Docmost auf Ollama richten, damit Seitentext auf eigener Hardware bleibt."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Das Standard-APP_SECRET belassen.** Laut Dokumentation startet die App damit nicht.",
          "**Einladungen ohne Mailversand erwarten.** Richten Sie SMTP oder Postmark ein.",
          "**KI-Suche auf reinem PostgreSQL aktivieren.** Die Compose-Datei nutzt postgres:18; die KI-Suche braucht pgvector.",
          "**KI ohne Schlüssel erwarten.** Erzeugen Sie den Gratis-Starterschlüssel oder nutzen Sie eine Bezahllizenz."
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
          "Lizenzierte Funktionen brauchen einen Lizenzschlüssel; laut [Editions-Dokumentation](https://docmost.com/docs/editions) werden Schlüssel offline geprüft und brauchen keine Internetverbindung.",
          "Die Website macht Compliance-Aussagen für On-Premises-Betrieb; PromptQuorum hat sie nicht geprüft, und die Compliance hängt davon ab, wie Sie es betreiben und konfigurieren.",
          "Für die Nutzungsbedingungen gilt das Recht von Delaware, USA."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Aktualisieren Sie auf 0.98.1 oder neuer: Das Projekt hat am 31. Dezember 2026 [Sicherheitshinweise](https://github.com/docmost/docmost/security/advisories) zur Offenlegung von Metadaten und Seitentiteln veröffentlicht, behoben in 0.98.0 und 0.98.1."
          }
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
            "Wählen, wenn": "Sie wollen ein selbst gehostetes Team-Wiki mit Gratis-KI für bis zu 2 Mitglieder",
            "Preis": "Community und Starter gratis; Bezahleditionen; AGPL-3.0"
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
            "a": "Die Open-Source-Edition ist unter AGPL-3.0 kostenlos, und eine Gratis-Starterlizenz gibt bis zu 2 Mitgliedern die Business-Funktionen. Die Preisseite nennt Business mit 6 $ pro Platz und Monat bei Jahresabrechnung und mindestens 10 Plätzen. Preise in USD. Preise in Ihrem Land können abweichen."
          },
          {
            "q": "Welche KI-Funktionen hat Docmost?",
            "a": "Die Dokumentation nennt Ask AI im Editor, AI Answers in der Suche und AI Chat sowie einen MCP-Server. Dafür braucht es eine Starter-, Business- oder Enterprise-Lizenz."
          },
          {
            "q": "Kann Docmost lokale Modelle nutzen?",
            "a": "Ja, laut Dokumentation: Ollama ist ein unterstützter Anbieter neben OpenAI, OpenAI-kompatiblen Anbietern und Google Gemini. Die KI-Suche braucht außerdem PostgreSQL mit pgvector."
          },
          {
            "q": "Wie installiere ich Docmost?",
            "a": "Die Dokumentation empfiehlt Docker: die Datei docker-compose.yml herunterladen, Einstellungen anpassen und starten. Business-Funktionen werden mit einem Lizenzschlüssel aktiviert: dem Gratis-Starterschlüssel für bis zu 2 Mitglieder oder einem bezahlten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Docmost passt zu Teams, die ein selbst gehostetes Wiki wollen und Docker betreiben können. Bis zu zwei Mitglieder erhalten die KI-Funktionen mit der Starterlizenz kostenlos; größere Teams nutzen die Community-Edition oder kaufen Business.",
          "Beachten Sie: Die KI-Suche braucht pgvector, Cloud-Anbieter erhalten Seitentext, und die Einhaltung von Vorschriften hängt von Ihrem Betrieb ab."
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — README, Lizenz und Releases, gelesen am 1. Januar 2027."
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
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-es.webp",
    "title": "Reseña de Docmost: wiki propia con IA gratis para dos",
    "seoTitle": "Reseña de Docmost: wiki propia con IA gratis para dos",
    "intro": "Docmost es una wiki colaborativa de código abierto que instalas en tus propios servidores con Docker. La edición comunitaria es gratuita bajo AGPL-3.0; una clave de licencia añade funciones Business como chat con IA, búsqueda con IA y un servidor MCP. Esta reseña trata ediciones, instalación, opciones de IA, privacidad y límites.",
    "metaDescription": "Reseña de Docmost: wiki autoalojada bajo AGPL-3.0. Una licencia Starter gratis añade IA, MCP y SSO para hasta 2 miembros; Ollama mantiene la IA local.",
    "twitterDescription": "Docmost: una wiki autoalojada cuya licencia Starter gratuita añade IA para hasta dos miembros.",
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
    "leadAnswerBlock": "**Con Docmost, un equipo de hasta dos miembros usa gratis las funciones Business, incluidas IA y MCP, en una wiki autoalojada, según las [notas de la v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0).** La licencia Starter gratuita se genera en el portal de clientes; la IA puede usar endpoints compatibles con OpenAI, Google Gemini o modelos locales con Ollama.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede un equipo pequeño usar gratis la IA de Docmost?",
        "answer": "Sí. Según las notas de la v0.99.0, hasta dos miembros pueden usar las funciones Business, como IA, MCP, SSO, API y Bases, con una licencia Starter gratuita. Las consultas de IA solo se quedan en tu red si eliges un proveedor local como Ollama.",
        "bullets": [
          "Edición comunitaria gratuita bajo AGPL-3.0; la IA necesita clave, gratis para hasta 2 miembros.",
          "La búsqueda con IA necesita PostgreSQL con la extensión pgvector.",
          "Última versión leída: 0.99.0, publicada el 31 de diciembre de 2026."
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
        "label": "Cómo configurar Docmost",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "ai-and-limits"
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
            "text": "Docmost es una wiki de equipo de código abierto y autoalojada con colaboración en tiempo real; las funciones con licencia añaden chat con IA, búsqueda semántica y un servidor MCP con modelos locales o en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Instalas Docmost en tu propio servidor y tu equipo escribe y organiza páginas en el navegador. Con una clave de licencia, gratis para hasta 2 miembros, un administrador activa la IA y elige qué proveedor de modelos responde, incluido uno local."
          }
        ],
        "items": [
          "Ediciones: Open Source (gratis, AGPL-3.0), licencia Starter gratuita para hasta 2 miembros, Business y Enterprise.",
          "Autoalojada con Docker; las consultas de IA van al proveedor que elijas y con Ollama en tu hardware se quedan en local.",
          "Las funciones de IA (Ask AI, AI Answers, AI Chat) y el servidor MCP necesitan licencia Starter, Business o Enterprise.",
          "Los proveedores de IA admitidos incluyen OpenAI y endpoints compatibles, Google Gemini y Ollama; la búsqueda con IA necesita PostgreSQL con pgvector.",
          "Última versión leída: 0.99.0, publicada el 31 de diciembre de 2026; la página de precios indica Business a 6 $ por puesto al mes con facturación anual y mínimo de 10 puestos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Docmost de forma práctica. Esta reseña se basa en la documentación, el repositorio y las versiones publicadas del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Docmost",
        "content": [
          "**Instala Docmost con Docker en tu propio servidor; Docker es el modo recomendado.** La página de instalación indica descargar un archivo docker-compose.yml, editar sus ajustes y arrancarlo; una clave de licencia (Starter gratuita para hasta 2 miembros, o de pago, también como prueba) activa las funciones Business o Enterprise."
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
            "Elemento": "Instalación",
            "Enlace": "[Guía de instalación](https://docmost.com/docs/installation)"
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
        "note": "La página de precios muestra una licencia Starter gratuita para hasta 2 miembros, Business a 6 $ por puesto al mes con facturación anual y un mínimo de 10 puestos, y Enterprise con precio a medida. Precios en USD. Los precios en tu país pueden variar."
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
            "Docmost": "0.99.0"
          },
          {
            "Atributo": "Publicada",
            "Docmost": "31 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Docmost": "Última versión 31 de diciembre de 2026"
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
            "Docmost": "Edición comunitaria y Starter (2 miembros) gratis; Business 6 $ por puesto al mes, anual"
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
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Docmost",
        "content": [
          "**Los pasos siguen la guía de instalación.**"
        ],
        "numberedItems": [
          "Instala Docker en tu servidor.",
          "Crea una carpeta docmost y descarga en ella [docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml).",
          "Define APP_URL, una contraseña de base de datos y un APP_SECRET de al menos 32 caracteres (por ejemplo con `openssl rand -hex 32`).",
          "Ejecuta `docker compose up -d` y abre http://localhost:3000.",
          "Para la IA, pega la clave en License & Edition; para Ollama define AI_DRIVER=ollama, OLLAMA_API_URL y los modelos de embeddings y de texto.",
          "Para actualizar, ejecuta `docker compose pull docmost` y después `docker compose up -d --force-recreate docmost`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Servidor.** Un equipo con Docker; el archivo compose arranca Docmost, PostgreSQL 18 y Redis 8.",
          "**IA local.** La memoria depende del modelo de Ollama elegido; el proyecto no publica aquí una cifra de RAM.",
          "**Búsqueda con IA.** PostgreSQL necesita la extensión pgvector."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Ediciones, proveedores de IA y requisitos",
        "content": [
          "**La edición comunitaria no incluye IA; las funciones de IA necesitan clave de licencia: Business, Enterprise o la Starter gratuita para hasta 2 miembros.** La documentación cita OpenAI, endpoints compatibles, Google Gemini y Ollama como proveedores."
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
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Wiki de equipo.** Escribe páginas en común en espacios con grupos y permisos.",
          "**Pregunta a la wiki.** Con licencia, AI Chat encuentra páginas y responde con su contenido.",
          "**IA local.** Conecta Docmost con Ollama para que el texto no salga de tu hardware."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Dejar el APP_SECRET por defecto.** La documentación dice que la app no arranca con él.",
          "**Esperar invitaciones sin correo.** Configura SMTP o Postmark.",
          "**Activar la búsqueda con IA en PostgreSQL básico.** El compose usa postgres:18; hace falta pgvector.",
          "**Esperar IA sin clave.** Genera la clave Starter gratuita o usa una licencia de pago."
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
          "Las funciones con licencia necesitan una clave; según la [documentación de ediciones](https://docmost.com/docs/editions), las claves se validan sin conexión y no requieren internet.",
          "El sitio web hace afirmaciones de cumplimiento para despliegues locales; PromptQuorum no las verificó, y el cumplimiento depende de cómo lo ejecutes y configures.",
          "Los términos se rigen por las leyes de Delaware, EE. UU."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Actualiza a la 0.98.1 o posterior: el proyecto publicó el 31 de diciembre de 2026 [avisos de seguridad](https://github.com/docmost/docmost/security/advisories) sobre exposición de metadatos y títulos, corregidos en 0.98.0 y 0.98.1."
          }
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
            "Elígela cuando": "Quieres una wiki de equipo autoalojada con IA gratis para hasta 2 miembros",
            "Precio": "Community y Starter gratis; ediciones de pago; AGPL-3.0"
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
            "a": "La edición Open Source es gratuita bajo AGPL-3.0 y una licencia Starter gratuita da las funciones Business a hasta 2 miembros. La página de precios indica Business a 6 $ por puesto al mes con facturación anual y mínimo de 10 puestos. Precios en USD. Los precios en tu país pueden variar."
          },
          {
            "q": "¿Qué funciones de IA tiene Docmost?",
            "a": "La documentación cita Ask AI en el editor, AI Answers en la búsqueda y AI Chat, además de un servidor MCP. Requieren licencia Starter, Business o Enterprise."
          },
          {
            "q": "¿Docmost puede usar modelos locales?",
            "a": "Sí, según la documentación: Ollama es un proveedor admitido, junto a OpenAI, proveedores compatibles y Google Gemini. La búsqueda con IA necesita además PostgreSQL con pgvector."
          },
          {
            "q": "¿Cómo instalo Docmost?",
            "a": "La documentación recomienda Docker: descargar el archivo docker-compose.yml, editar sus ajustes y arrancarlo. Las funciones Business se activan con una clave: la Starter gratuita para hasta 2 miembros o una de pago."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Docmost encaja con equipos que quieren una wiki autoalojada y saben usar Docker. Los grupos de hasta dos miembros tienen la IA gratis con la licencia Starter; los equipos mayores usan la edición comunitaria o compran Business.",
          "Ten en cuenta: la búsqueda con IA necesita pgvector, los proveedores en la nube reciben el texto de las páginas y el cumplimiento depende de cómo lo operes."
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — README, licencia y versiones, consultados el 1 de enero de 2027."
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-fr.webp",
    "title": "Avis Docmost : wiki auto-hébergé, IA gratuite à deux",
    "seoTitle": "Avis Docmost : wiki auto-hébergé, IA gratuite à deux",
    "intro": "Docmost est un wiki collaboratif open source que vous exécutez sur vos serveurs avec Docker. L’édition communautaire est gratuite sous AGPL-3.0 ; une clé de licence ajoute des fonctions Business comme le chat IA, la recherche IA et un serveur MCP. Cet avis couvre les éditions, l’installation, les options d’IA, la confidentialité et les limites.",
    "metaDescription": "Avis Docmost : wiki d’équipe auto-hébergé sous AGPL-3.0. Une licence Starter gratuite ajoute IA, MCP et SSO jusqu’à 2 membres ; Ollama garde l’IA locale.",
    "twitterDescription": "Docmost : un wiki auto-hébergé dont la licence Starter gratuite ajoute l’IA jusqu’à deux membres.",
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
    "leadAnswerBlock": "**Avec Docmost, une équipe de deux membres au plus utilise gratuitement les fonctions Business, dont l’IA et MCP, sur un wiki auto-hébergé, selon les [notes de la v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0).** La licence Starter gratuite se génère dans le portail client ; l’IA peut utiliser des points d’accès compatibles OpenAI, Google Gemini ou des modèles locaux via Ollama.",
    "quickAnswerTop": {
      "fr": {
        "question": "Une petite équipe peut-elle utiliser l’IA de Docmost gratuitement ?",
        "answer": "Oui. Selon les notes de la v0.99.0, deux membres au plus peuvent utiliser les fonctions Business, dont l’IA, MCP, le SSO, l’API et Bases, avec une licence Starter gratuite. Les requêtes IA ne restent sur votre réseau que si vous choisissez un fournisseur local comme Ollama.",
        "bullets": [
          "Édition communautaire gratuite sous AGPL-3.0 ; l’IA exige une clé, gratuite jusqu’à 2 membres.",
          "La recherche IA nécessite PostgreSQL avec l’extension pgvector.",
          "Dernière version lue : 0.99.0, publiée le 31 décembre 2026."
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
        "label": "Installer et configurer Docmost",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Éditions et IA",
        "anchor": "ai-and-limits"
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
            "text": "Docmost est un wiki d’équipe open source auto-hébergé avec collaboration en temps réel ; les fonctions sous licence ajoutent chat IA, recherche sémantique et serveur MCP, avec des modèles locaux ou cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez Docmost sur votre serveur et votre équipe rédige et organise des pages dans le navigateur. Avec une clé de licence, gratuite jusqu’à 2 membres, un administrateur active l’IA et choisit le fournisseur de modèles, y compris local."
          }
        ],
        "items": [
          "Éditions : Open Source (gratuite, AGPL-3.0), licence Starter gratuite jusqu’à 2 membres, Business et Enterprise.",
          "Auto-hébergé avec Docker ; les requêtes IA vont au fournisseur choisi, et Ollama sur votre matériel les garde en local.",
          "Les fonctions d’IA (Ask AI, AI Answers, AI Chat) et le serveur MCP exigent une licence Starter, Business ou Enterprise.",
          "Les fournisseurs d’IA pris en charge incluent OpenAI et les endpoints compatibles, Google Gemini et Ollama ; la recherche IA nécessite PostgreSQL avec pgvector.",
          "Dernière version lue : 0.99.0, publiée le 31 décembre 2026 ; la page tarifaire indique Business à 6 $ par poste et par mois en facturation annuelle, avec 10 postes minimum."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas essayé Docmost en pratique. Cet avis repose sur la documentation, le dépôt et les versions publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Docmost",
        "content": [
          "**Installez Docmost avec Docker sur votre propre serveur ; Docker est le mode recommandé.** La page d’installation vous fait télécharger un fichier docker-compose.yml, modifier ses réglages et le démarrer ; une clé de licence (Starter gratuite jusqu’à 2 membres, ou payante, aussi en essai) active les fonctions Business ou Enterprise."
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
            "Élément": "Installation",
            "Lien": "[Guide d’installation](https://docmost.com/docs/installation)"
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
        "note": "La page tarifaire affiche une licence Starter gratuite jusqu’à 2 membres, Business à 6 $ par poste et par mois en facturation annuelle avec 10 postes minimum, et Enterprise sur devis. Prix en USD. Les prix dans votre pays peuvent varier."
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
            "Docmost": "0.99.0"
          },
          {
            "Critère": "Publiée le",
            "Docmost": "31 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "Docmost": "Dernière version 31 décembre 2026"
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
            "Docmost": "Édition communautaire et Starter (2 membres) gratuites ; Business 6 $ par poste et par mois, annuel"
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
      "setup": {
        "id": "setup",
        "title": "Installer et configurer Docmost",
        "content": [
          "**Ces étapes suivent le guide d’installation.**"
        ],
        "numberedItems": [
          "Installez Docker sur votre serveur.",
          "Créez un dossier docmost et téléchargez-y [docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml).",
          "Définissez APP_URL, un mot de passe de base de données et un APP_SECRET d’au moins 32 caractères (par exemple avec `openssl rand -hex 32`).",
          "Lancez `docker compose up -d` puis ouvrez http://localhost:3000.",
          "Pour l’IA, collez la clé dans License & Edition ; pour Ollama, définissez AI_DRIVER=ollama, OLLAMA_API_URL et les modèles d’embedding et de génération.",
          "Pour mettre à jour, lancez `docker compose pull docmost` puis `docker compose up -d --force-recreate docmost`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Serveur.** Une machine avec Docker ; le fichier compose démarre Docmost, PostgreSQL 18 et Redis 8.",
          "**IA locale.** La mémoire dépend du modèle Ollama choisi ; le projet ne publie pas de chiffre de RAM ici.",
          "**Recherche IA.** PostgreSQL doit disposer de l’extension pgvector."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Éditions, fournisseurs d’IA et prérequis",
        "content": [
          "**L’édition communautaire ne comprend pas d’IA ; les fonctions d’IA exigent une clé de licence : Business, Enterprise ou la licence Starter gratuite jusqu’à 2 membres.** La documentation cite OpenAI, les points d’accès compatibles, Google Gemini et Ollama comme fournisseurs."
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Wiki d’équipe.** Rédigez à plusieurs dans des espaces avec groupes et droits.",
          "**Interroger le wiki.** Avec une licence, AI Chat retrouve des pages et répond à partir de leur contenu.",
          "**IA locale.** Reliez Docmost à Ollama pour que le texte reste sur votre matériel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Garder l’APP_SECRET par défaut.** Selon la documentation, l’application ne démarre pas avec.",
          "**Attendre des invitations sans e-mail.** Configurez SMTP ou Postmark.",
          "**Activer la recherche IA sur un PostgreSQL simple.** Le compose utilise postgres:18 ; il faut pgvector.",
          "**Attendre l’IA sans clé.** Générez la clé Starter gratuite ou prenez une licence payante."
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
          "Les fonctions sous licence exigent une clé ; selon la [documentation des éditions](https://docmost.com/docs/editions), les clés sont vérifiées hors ligne, sans connexion internet.",
          "Le site web formule des déclarations de conformité pour les déploiements sur site ; PromptQuorum ne les a pas vérifiées, et la conformité dépend de la façon dont vous l’exploitez et le configurez.",
          "Les conditions sont régies par le droit du Delaware, États-Unis."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Passez à la 0.98.1 ou ultérieure : le projet a publié le 31 décembre 2026 des [avis de sécurité](https://github.com/docmost/docmost/security/advisories) sur l’exposition de métadonnées et de titres, corrigée dans les versions 0.98.0 et 0.98.1."
          }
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
            "À choisir si": "Vous voulez un wiki d’équipe auto-hébergé avec IA gratuite jusqu’à 2 membres",
            "Prix": "Community et Starter gratuites ; éditions payantes ; AGPL-3.0"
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
            "a": "L’édition Open Source est gratuite sous AGPL-3.0, et une licence Starter gratuite donne les fonctions Business à 2 membres au plus. La page tarifaire indique Business à 6 $ par poste et par mois en facturation annuelle, avec 10 postes minimum. Prix en USD. Les prix dans votre pays peuvent varier."
          },
          {
            "q": "Quelles fonctions d’IA propose Docmost ?",
            "a": "La documentation cite Ask AI dans l’éditeur, AI Answers dans la recherche et AI Chat, ainsi qu’un serveur MCP. Ils exigent une licence Starter, Business ou Enterprise."
          },
          {
            "q": "Docmost peut-il utiliser des modèles locaux ?",
            "a": "Oui, selon la documentation : Ollama est un fournisseur pris en charge, avec OpenAI, les fournisseurs compatibles et Google Gemini. La recherche IA exige aussi PostgreSQL avec pgvector."
          },
          {
            "q": "Comment installer Docmost ?",
            "a": "La documentation recommande Docker : télécharger le fichier docker-compose.yml, modifier ses réglages et le démarrer. Les fonctions Business s’activent avec une clé : la clé Starter gratuite jusqu’à 2 membres ou une clé payante."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Docmost convient aux équipes qui veulent un wiki auto-hébergé et maîtrisent Docker. Jusqu’à deux membres, l’IA est gratuite avec la licence Starter ; au-delà, on utilise l’édition communautaire ou on achète Business.",
          "À garder en tête : la recherche IA exige pgvector, les fournisseurs cloud reçoivent le texte des pages et la conformité dépend de votre exploitation."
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — README, licence et versions, lus le 1er janvier 2027."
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-ja.webp",
    "title": "Docmostレビュー：2人まで無料AIの自前運用wiki",
    "seoTitle": "Docmostレビュー：2人まで無料AIの自前運用wiki",
    "intro": "DocmostはDockerで自分のサーバーに構築するオープンソースの共同編集wikiです。コミュニティ版はAGPL-3.0で無料、ライセンスキーでAIチャット、AI検索、MCPサーバーなどのBusiness機能が加わります。本レビューでは版の違い、導入、AIの選択肢、プライバシー、制約を扱います。",
    "metaDescription": "Docmostレビュー：AGPL-3.0の自前運用チームwiki。無料のStarterライセンスで2人までAI・MCP・SSOが使え、OllamaならAIをローカルに保てます。",
    "twitterDescription": "Docmost：無料のStarterライセンスで2人までAIが使える、自前運用のwiki。",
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
    "leadAnswerBlock": "**[v0.99.0のリリースノート](https://github.com/docmost/docmost/releases/tag/v0.99.0)によると、Docmostは2人までのチームなら、AIやMCPを含むBusiness機能を自前運用wikiで無料で使えます。** 無料のStarterライセンスは顧客ポータルで発行します。AIはOpenAI互換エンドポイント、Google Gemini、Ollama経由のローカルモデルに対応します。",
    "quickAnswerTop": {
      "ja": {
        "question": "少人数ならDocmostのAIを無料で使えますか？",
        "answer": "はい。v0.99.0のリリースノートによると、2人までは無料のStarterライセンスでAI、MCP、SSO、API、BasesなどのBusiness機能を使えます。AIへの問い合わせが自分のネットワーク内に留まるのは、Ollamaのようなローカル提供元を選んだ場合だけです。",
        "bullets": [
          "コミュニティ版はAGPL-3.0で無料。AIはライセンスキーが必要で、2人までは無料です。",
          "AI検索にはpgvector拡張付きのPostgreSQLが必要。",
          "確認した最新版：0.99.0（2026年12月31日公開）。"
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
        "label": "Docmostのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "エディションとAI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "Docmostはリアルタイム共同編集ができる自前運用のオープンソースwikiで、ライセンス機能としてAIチャット、意味検索、MCPサーバーが加わり、ローカルでもクラウドのモデルでも動かせます。"
          },
          {
            "type": "plain-terms",
            "text": "Docmostを自分のサーバーに設置すると、チームはブラウザーでページを書いて整理できます。ライセンスキー（2人まで無料）があれば、管理者がAIをオンにして、ローカルを含むモデル提供元を選べます。"
          }
        ],
        "items": [
          "版：Open Source（無料、AGPL-3.0）、2人まで無料のStarterライセンス、Business、Enterprise。",
          "Dockerで自前運用。AIへの問い合わせは選んだ提供元に送られ、自分の機器のOllamaならローカルに留まります。",
          "AI機能（Ask AI、AI Answers、AI Chat）とMCPサーバーにはStarter、Business、Enterpriseのいずれかが必要です。",
          "対応するAIプロバイダーには、OpenAIと互換エンドポイント、Google Gemini、Ollamaがあり、AI検索にはpgvector付きのPostgreSQLが必要です。",
          "確認した最新版は0.99.0（2026年12月31日公開）。料金ページではBusinessは年払いで1席月額6ドル、最低10席です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはDocmostを実機で検証していません。本レビューは公式ドキュメント、リポジトリ、リリース情報に基づいています。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docmostを入手する",
        "content": [
          "**Docmostは、自分のサーバーにDockerで設置します。Dockerが推奨の方法です。** インストールページでは、docker-compose.ymlをダウンロードして設定を編集し、起動します。ライセンスキー（2人まで無料のStarter、または試用も可能な有料ライセンス）でBusinessまたはEnterpriseの機能が有効になります。"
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
            "項目": "導入",
            "リンク": "[インストール手順](https://docmost.com/docs/installation)"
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
        "note": "料金ページには、2人まで無料のStarterライセンス、年払いで1席月額6ドル（最低10席）のBusiness、個別見積もりのEnterpriseが掲載されています。価格は米ドルです。日本での価格は地域や販売店によって異なります。"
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
            "Docmost": "0.99.0"
          },
          {
            "項目": "公開日",
            "Docmost": "2026年12月31日"
          },
          {
            "項目": "最終更新",
            "Docmost": "最新リリース 2026年12月31日"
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
            "Docmost": "コミュニティ版とStarter（2人）は無料。Businessは年払いで1席月額6ドル"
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
      "setup": {
        "id": "setup",
        "title": "Docmostのセットアップ手順",
        "content": [
          "**手順はインストール文書に沿っています。**"
        ],
        "numberedItems": [
          "サーバーにDockerを入れます。",
          "docmostというフォルダを作り、[docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml)をダウンロードします。",
          "APP_URL、データベースのパスワード、32文字以上のAPP_SECRET（例：`openssl rand -hex 32`）を設定します。",
          "`docker compose up -d`を実行し、http://localhost:3000を開きます。",
          "AIを使うにはLicense & Editionにキーを貼ります。OllamaならAI_DRIVER=ollama、OLLAMA_API_URL、埋め込みと生成のモデルを設定します。",
          "更新は`docker compose pull docmost`の後、`docker compose up -d --force-recreate docmost`を実行します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**サーバー。** Dockerが動くマシン。composeファイルはDocmost、PostgreSQL 18、Redis 8を起動します。",
          "**ローカルAI。** 必要メモリは選ぶOllamaモデル次第です。ここではRAMの目安は公表されていません。",
          "**AI検索。** PostgreSQLにpgvector拡張が必要です。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "エディション、AIプロバイダー、前提条件",
        "content": [
          "**コミュニティ版にAIはありません。**AI機能にはBusiness、Enterprise、または2人まで無料のStarterライセンスのキーが必要です。提供元としてOpenAI、OpenAI互換、Google Gemini、Ollamaが挙げられています。"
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
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**チームwiki。** グループと権限のあるスペースで共同執筆します。",
          "**wikiに質問。** ライセンスがあればAI Chatがページを探して内容から回答します。",
          "**ローカルAI。** Ollamaに接続すれば本文は自分の機器に留まります。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**APP_SECRETを初期値のままにする。** 文書によると起動に失敗します。",
          "**メール設定なしで招待できると思う。** SMTPかPostmarkを設定します。",
          "**素のPostgreSQLでAI検索を有効にする。** composeはpostgres:18を使い、AI検索にはpgvectorが必要です。",
          "**キーなしでAIを期待する。** 無料のStarterキーを発行するか有料ライセンスを使います。"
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
          "ライセンス機能にはキーが必要です。[エディションの文書](https://docmost.com/docs/editions)によると、キーはオフラインで検証され、インターネット接続は不要です。",
          "Webサイトはオンプレミス運用についてコンプライアンスに関する記述をしていますが、PromptQuorumは確認しておらず、コンプライアンスは運用と設定の方法に左右されます。",
          "利用規約の準拠法は米国デラウェア州法です。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "0.98.1以降に更新してください。2026年12月31日にメタデータやページ名の露出に関する[セキュリティ勧告](https://github.com/docmost/docmost/security/advisories)が公開され、0.98.0と0.98.1で修正されています。"
          }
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
            "こんなときに": "2人まで無料でAIが使える自前運用のチームwikiがほしいとき",
            "価格": "コミュニティ版とStarterは無料／有料版あり／AGPL-3.0"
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
            "a": "Open Source版はAGPL-3.0で無料です。さらに無料のStarterライセンスで2人までBusiness機能を使えます。料金ページではBusinessは年払いで1席月額6ドル、最低10席です。価格は米ドルです。国により価格が異なる場合があります。"
          },
          {
            "q": "DocmostにはどんなAI機能がありますか？",
            "a": "文書ではエディタ内のAsk AI、検索のAI Answers、AI Chat、そしてMCPサーバーが挙げられています。Starter、Business、Enterpriseのいずれかが必要です。"
          },
          {
            "q": "Docmostはローカルモデルを使えますか？",
            "a": "はい。文書によると、OpenAI、OpenAI互換、Google Geminiと並んでOllamaに対応します。AI検索にはpgvector付きのPostgreSQLも必要です。"
          },
          {
            "q": "Docmostはどうやってインストールしますか？",
            "a": "ドキュメントはDockerを推奨しています。docker-compose.ymlをダウンロードし、設定を編集して起動します。Business機能はライセンスキーで有効にします。2人まで無料のStarterキーか有料キーです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Docmostは自前運用のwikiを求め、Dockerを扱えるチームに向きます。2人まではStarterライセンスでAI機能が無料、より大きなチームはコミュニティ版かBusinessの購入を選びます。",
          "注意点：AI検索にはpgvectorが必要で、クラウド提供元にはページ本文が送られ、法令順守は運用方法に左右されます。"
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — README、ライセンス、リリース情報（2027年1月1日確認）。"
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-zh.webp",
    "title": "Docmost 评测：自托管 Wiki，2 人以内免费用 AI",
    "seoTitle": "Docmost 评测：自托管 Wiki，2 人以内免费用 AI",
    "intro": "Docmost 是一款用 Docker 部署在自己服务器上的开源协作 Wiki。社区版按 AGPL-3.0 免费；许可证密钥可解锁 AI 聊天、AI 搜索和 MCP 服务器等 Business 功能。本文介绍版本差异、安装、AI 选项、隐私和限制。",
    "metaDescription": "Docmost 评测：AGPL-3.0 自托管团队 Wiki。免费 Starter 许可证让 2 名以内成员使用 AI、MCP 和 SSO；用 Ollama 可让 AI 留在本地。",
    "twitterDescription": "Docmost：自托管 Wiki，免费 Starter 许可证为最多两名成员开启 AI。",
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
    "leadAnswerBlock": "**根据 [v0.99.0 发布说明](https://github.com/docmost/docmost/releases/tag/v0.99.0)，Docmost 让两人以内的团队在自托管 Wiki 上免费使用包括 AI 和 MCP 在内的 Business 功能。** 免费 Starter 许可证在客户门户生成；AI 可使用兼容 OpenAI 的接口、Google Gemini 或通过 Ollama 运行本地模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "小团队能免费使用 Docmost 的 AI 吗？",
        "answer": "可以。v0.99.0 发布说明称，最多两名成员可凭免费 Starter 许可证使用 Business 功能，包括 AI、MCP、SSO、API 和 Bases。只有选择 Ollama 等本地提供方时，AI 请求才会留在你的网络内。",
        "bullets": [
          "社区版按 AGPL-3.0 免费；AI 需要许可证密钥，2 人以内免费。",
          "AI 搜索需要带 pgvector 扩展的 PostgreSQL。",
          "本文读取的最新版本：0.99.0，发布于2026年12月31日。"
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
        "label": "Docmost 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "版本与 AI",
        "anchor": "ai-and-limits"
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
            "text": "Docmost 是支持实时协作的开源自托管团队 Wiki；许可功能增加 AI 聊天、语义搜索和 MCP 服务器，可使用本地或云端模型。"
          },
          {
            "type": "plain-terms",
            "text": "你把 Docmost 装在自己的服务器上，团队在浏览器里编写和整理页面。有了许可证密钥（2 人以内免费），管理员即可开启 AI，并选择由哪个模型提供方回答，也可以选本地的。"
          }
        ],
        "items": [
          "版本：Open Source（免费，AGPL-3.0）、2 人以内免费的 Starter 许可证、Business 和 Enterprise。",
          "用 Docker 自托管；AI 请求发给你选择的提供方，在自有硬件上用 Ollama 即可留在本地。",
          "AI 功能（Ask AI、AI Answers、AI Chat）和 MCP 服务器需要 Starter、Business 或 Enterprise 许可证。",
          "支持的 AI 提供商包括 OpenAI 及兼容端点、Google Gemini 和 Ollama；AI 搜索需要带 pgvector 的 PostgreSQL。",
          "本文读取的最新版本为 0.99.0（2026年12月31日发布）；价格页显示 Business 按年付费每席每月 6 美元，最少 10 席。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Docmost 进行实机测试。本文依据该项目的官方文档、代码仓库和版本发布信息。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Docmost",
        "content": [
          "**用 Docker 把 Docmost 部署到你自己的服务器上；Docker 是推荐方式。** 安装页面要求下载 docker-compose.yml，修改其设置并启动；许可证密钥（2 人以内免费的 Starter，或可试用的付费许可证）会激活 Business 或 Enterprise 功能。"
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
            "项目": "安装",
            "链接": "[安装文档](https://docmost.com/docs/installation)"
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
        "note": "价格页显示：2 人以内免费的 Starter 许可证；Business 按年付费每席每月 6 美元、最少 10 席；Enterprise 另行报价。价格以美元计。您所在国家的价格可能不同。"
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
            "Docmost": "0.99.0"
          },
          {
            "项目": "发布日期",
            "Docmost": "2026年12月31日"
          },
          {
            "项目": "最近更新",
            "Docmost": "最新版本 2026年12月31日"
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
            "Docmost": "社区版和 Starter（2 人）免费；Business 按年付费每席每月 6 美元"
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
      "setup": {
        "id": "setup",
        "title": "Docmost 设置步骤",
        "content": [
          "**以下步骤依据安装文档。**"
        ],
        "numberedItems": [
          "在服务器上安装 Docker。",
          "新建 docmost 文件夹，下载 [docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml)。",
          "设置 APP_URL、数据库密码，以及至少 32 个字符的 APP_SECRET（例如用 `openssl rand -hex 32` 生成）。",
          "运行 `docker compose up -d`，打开 http://localhost:3000。",
          "使用 AI 时，在 License & Edition 中粘贴密钥；Ollama 需设置 AI_DRIVER=ollama、OLLAMA_API_URL 以及嵌入和生成模型。",
          "升级时运行 `docker compose pull docmost`，再运行 `docker compose up -d --force-recreate docmost`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**服务器。**能运行 Docker 的机器；compose 文件启动 Docmost、PostgreSQL 18 和 Redis 8。",
          "**本地 AI。**内存需求取决于所选 Ollama 模型；项目在此未公布内存数值。",
          "**AI 搜索。**PostgreSQL 需要 pgvector 扩展。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "版本、AI 提供商与要求",
        "content": [
          "**社区版不含 AI；AI 功能需要许可证密钥：Business、Enterprise，或 2 人以内免费的 Starter。**文档列出的提供方有 OpenAI、兼容 OpenAI 的接口、Google Gemini 和 Ollama。"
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
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**团队 Wiki。**在带有群组和权限的空间中协作写作。",
          "**向 Wiki 提问。**有许可证时，AI Chat 可查找页面并据此回答。",
          "**本地 AI。**连接 Ollama，页面文本留在自己的硬件上。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**保留默认 APP_SECRET。**文档称应用将无法启动。",
          "**未配置邮件就想邀请成员。**请设置 SMTP 或 Postmark。",
          "**在普通 PostgreSQL 上启用 AI 搜索。**compose 使用 postgres:18；AI 搜索需要 pgvector。",
          "**没有密钥就想用 AI。**生成免费 Starter 密钥或使用付费许可证。"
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
          "许可功能需要密钥；[版本文档](https://docmost.com/docs/editions)称密钥离线验证，无需联网。",
          "网站对本地部署作出了合规方面的表述；PromptQuorum 未予核实，合规与否取决于你如何运行和配置。",
          "服务条款适用美国特拉华州法律。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "请升级到 0.98.1 或更高版本：项目于2026年12月31日发布了关于元数据和页面标题泄露的[安全公告](https://github.com/docmost/docmost/security/advisories)，已在 0.98.0 和 0.98.1 中修复。"
          }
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
            "适合选它的情况": "想要自托管团队 Wiki，且 2 人以内免费用 AI",
            "价格": "社区版与 Starter 免费；另有付费版；AGPL-3.0"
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
            "a": "Open Source 版按 AGPL-3.0 免费，免费 Starter 许可证让最多 2 名成员使用 Business 功能。价格页显示 Business 按年付费每席每月 6 美元，最少 10 席。价格以美元计。您所在国家的价格可能不同。"
          },
          {
            "q": "Docmost 有哪些 AI 功能？",
            "a": "文档列出编辑器中的 Ask AI、搜索中的 AI Answers、AI Chat 以及 MCP 服务器。需要 Starter、Business 或 Enterprise 许可证。"
          },
          {
            "q": "Docmost 能使用本地模型吗？",
            "a": "可以。文档称 Ollama 是受支持的提供方，另有 OpenAI、兼容 OpenAI 的服务和 Google Gemini。AI 搜索还需要带 pgvector 的 PostgreSQL。"
          },
          {
            "q": "如何安装 Docmost？",
            "a": "文档推荐使用 Docker：下载 docker-compose.yml，修改设置并启动。Business 功能用许可证密钥激活：2 人以内免费的 Starter 密钥或付费密钥。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Docmost 适合想要自托管 Wiki 且会用 Docker 的团队。两人以内可凭 Starter 许可证免费使用 AI 功能；更大的团队使用社区版或购买 Business。",
          "请注意：AI 搜索需要 pgvector，云端提供方会收到页面文本，合规与否取决于你的运维方式。"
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — README、许可证和版本发布，读取于2027年1月1日。"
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-pt.webp",
    "title": "Análise do Docmost: wiki própria com IA grátis para 2",
    "seoTitle": "Análise do Docmost: wiki própria com IA grátis para 2",
    "intro": "O Docmost é uma wiki colaborativa de código aberto que você roda nos próprios servidores com Docker. A edição comunitária é grátis sob AGPL-3.0; uma chave de licença adiciona recursos Business como chat com IA, busca com IA e um servidor MCP. Esta análise cobre edições, instalação, opções de IA, privacidade e limites.",
    "metaDescription": "Análise do Docmost: wiki auto-hospedada sob AGPL-3.0. Uma licença Starter grátis traz IA, MCP e SSO para até 2 membros; o Ollama mantém a IA local.",
    "twitterDescription": "Docmost: uma wiki auto-hospedada cuja licença Starter grátis traz IA para até dois membros.",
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
    "leadAnswerBlock": "**Com o Docmost, uma equipe de até dois membros usa de graça os recursos Business, incluindo IA e MCP, numa wiki auto-hospedada, segundo as [notas da v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0).** A licença Starter grátis é gerada no portal do cliente; a IA pode usar endpoints compatíveis com OpenAI, Google Gemini ou modelos locais via Ollama.",
    "quickAnswerTop": {
      "pt": {
        "question": "Uma equipe pequena pode usar a IA do Docmost de graça?",
        "answer": "Sim. Segundo as notas da v0.99.0, até dois membros podem usar os recursos Business, incluindo IA, MCP, SSO, API e Bases, com uma licença Starter grátis. Os pedidos de IA só ficam na sua rede se você escolher um provedor local como o Ollama.",
        "bullets": [
          "Edição comunitária grátis sob AGPL-3.0; a IA exige chave, grátis para até 2 membros.",
          "A busca com IA exige PostgreSQL com a extensão pgvector.",
          "Última versão lida: 0.99.0, publicada em 31 de dezembro de 2026."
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
        "label": "Como configurar o Docmost",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Edições e IA",
        "anchor": "ai-and-limits"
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
            "text": "O Docmost é uma wiki de equipe de código aberto, auto-hospedada e com colaboração em tempo real; os recursos licenciados adicionam chat com IA, busca semântica e servidor MCP com modelos locais ou na nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o Docmost no próprio servidor e a equipe escreve e organiza páginas no navegador. Com uma chave de licença, grátis para até 2 membros, um administrador liga a IA e escolhe o provedor de modelos, inclusive um local."
          }
        ],
        "items": [
          "Edições: Open Source (grátis, AGPL-3.0), licença Starter grátis para até 2 membros, Business e Enterprise.",
          "Auto-hospedada com Docker; os pedidos de IA vão ao provedor escolhido e, com Ollama no seu hardware, ficam locais.",
          "Os recursos de IA (Ask AI, AI Answers, AI Chat) e o servidor MCP exigem licença Starter, Business ou Enterprise.",
          "Os provedores de IA aceitos incluem OpenAI e endpoints compatíveis, Google Gemini e Ollama; a busca com IA exige PostgreSQL com pgvector.",
          "Última versão lida: 0.99.0, publicada em 31 de dezembro de 2026; a página de preços lista o Business a US$ 6 por assento ao mês com cobrança anual e mínimo de 10 assentos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Docmost na prática. Esta análise se baseia na documentação, no repositório e nas versões publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Docmost",
        "content": [
          "**Instale o Docmost com Docker no seu próprio servidor; Docker é o modo recomendado.** A página de instalação manda baixar um arquivo docker-compose.yml, editar suas configurações e iniciá-lo; uma chave de licença (Starter grátis para até 2 membros, ou paga, também como teste) ativa os recursos Business ou Enterprise."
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
            "Item": "Instalação",
            "Link": "[Guia de instalação](https://docmost.com/docs/installation)"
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
        "note": "A página de preços mostra uma licença Starter grátis para até 2 membros, Business a US$ 6 por assento ao mês com cobrança anual e mínimo de 10 assentos, e Enterprise sob consulta. Preços em USD. Os preços no Brasil podem variar."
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
            "Docmost": "0.99.0"
          },
          {
            "Atributo": "Publicada em",
            "Docmost": "31 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Docmost": "Última versão 31 de dezembro de 2026"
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
            "Docmost": "Comunitária e Starter (2 membros) grátis; Business US$ 6 por assento ao mês, anual"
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
      "setup": {
        "id": "setup",
        "title": "Como configurar o Docmost",
        "content": [
          "**Os passos seguem o guia de instalação.**"
        ],
        "numberedItems": [
          "Instale o Docker no servidor.",
          "Crie uma pasta docmost e baixe nela o [docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml).",
          "Defina APP_URL, uma senha do banco e um APP_SECRET com pelo menos 32 caracteres (por exemplo com `openssl rand -hex 32`).",
          "Execute `docker compose up -d` e abra http://localhost:3000.",
          "Para IA, cole a chave em License & Edition; para o Ollama defina AI_DRIVER=ollama, OLLAMA_API_URL e os modelos de embedding e de texto.",
          "Para atualizar, execute `docker compose pull docmost` e depois `docker compose up -d --force-recreate docmost`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Servidor.** Uma máquina com Docker; o arquivo compose sobe Docmost, PostgreSQL 18 e Redis 8.",
          "**IA local.** A memória depende do modelo do Ollama escolhido; o projeto não publica aqui um número de RAM.",
          "**Busca com IA.** O PostgreSQL precisa da extensão pgvector."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Edições, provedores de IA e requisitos",
        "content": [
          "**A edição comunitária não tem IA; os recursos de IA exigem chave de licença: Business, Enterprise ou a Starter grátis para até 2 membros.** A documentação cita OpenAI, endpoints compatíveis, Google Gemini e Ollama como provedores."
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Wiki de equipe.** Escrevam juntos em espaços com grupos e permissões.",
          "**Pergunte à wiki.** Com licença, o AI Chat encontra páginas e responde com o conteúdo.",
          "**IA local.** Ligue o Docmost ao Ollama para o texto ficar no seu hardware."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Manter o APP_SECRET padrão.** A documentação diz que o app não inicia com ele.",
          "**Esperar convites sem e-mail.** Configure SMTP ou Postmark.",
          "**Ativar a busca com IA em PostgreSQL simples.** O compose usa postgres:18; é preciso pgvector.",
          "**Esperar IA sem chave.** Gere a chave Starter grátis ou use uma licença paga."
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
          "Os recursos licenciados exigem chave; segundo a [documentação de edições](https://docmost.com/docs/editions), as chaves são validadas offline, sem internet.",
          "O site faz declarações de conformidade para implantações locais; a PromptQuorum não as verificou, e a conformidade depende de como você executa e configura.",
          "Os termos são regidos pelas leis de Delaware, EUA."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Atualize para a 0.98.1 ou posterior: o projeto publicou em 31 de dezembro de 2026 [avisos de segurança](https://github.com/docmost/docmost/security/advisories) sobre exposição de metadados e títulos, corrigida na 0.98.0 e na 0.98.1."
          }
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
            "Escolha quando": "Você quer uma wiki de equipe auto-hospedada com IA grátis para até 2 membros",
            "Preço": "Community e Starter grátis; edições pagas; AGPL-3.0"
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
            "a": "A edição Open Source é grátis sob AGPL-3.0, e uma licença Starter grátis dá os recursos Business a até 2 membros. A página de preços lista o Business a US$ 6 por assento ao mês com cobrança anual e mínimo de 10 assentos. Preços em USD. Os preços no seu país podem variar."
          },
          {
            "q": "Que recursos de IA o Docmost tem?",
            "a": "A documentação cita Ask AI no editor, AI Answers na busca e AI Chat, além de um servidor MCP. Exigem licença Starter, Business ou Enterprise."
          },
          {
            "q": "O Docmost pode usar modelos locais?",
            "a": "Sim, segundo a documentação: o Ollama é um provedor suportado, ao lado de OpenAI, provedores compatíveis e Google Gemini. A busca com IA também exige PostgreSQL com pgvector."
          },
          {
            "q": "Como instalo o Docmost?",
            "a": "A documentação recomenda Docker: baixar o arquivo docker-compose.yml, editar suas configurações e iniciá-lo. Os recursos Business são ativados com uma chave: a Starter grátis para até 2 membros ou uma paga."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Docmost combina com equipes que querem uma wiki auto-hospedada e dominam o Docker. Grupos de até dois membros têm a IA grátis com a licença Starter; equipes maiores usam a edição comunitária ou compram o Business.",
          "Lembre-se: a busca com IA exige pgvector, provedores na nuvem recebem o texto das páginas e a conformidade depende da sua operação."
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — README, licença e versões, lidos em 1º de janeiro de 2027."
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-ar.webp",
    "title": "مراجعة Docmost: ويكي ذاتي الاستضافة وذكاء مجاني لعضوين",
    "seoTitle": "مراجعة Docmost: ويكي ذاتي الاستضافة وذكاء مجاني لعضوين",
    "intro": "Docmost ويكي تعاوني مفتوح المصدر تشغّله على خوادمك باستخدام Docker. النسخة المجتمعية مجانية برخصة AGPL-3.0، ومفتاح ترخيص يضيف ميزات Business مثل محادثة الذكاء الاصطناعي والبحث الذكي وخادم MCP. تتناول المراجعة النسخ والتثبيت وخيارات الذكاء الاصطناعي والخصوصية والحدود.",
    "metaDescription": "مراجعة Docmost: ويكي فرق ذاتي الاستضافة برخصة AGPL-3.0. رخصة Starter المجانية تضيف الذكاء الاصطناعي وMCP وSSO حتى عضوين، وOllama يبقيه محلياً.",
    "twitterDescription": "Docmost: ويكي ذاتي الاستضافة تضيف رخصة Starter المجانية فيه الذكاء الاصطناعي حتى عضوين.",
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
    "leadAnswerBlock": "**وفق [ملاحظات الإصدار v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0)، يتيح Docmost لفريق من عضوين كحد أقصى استخدام ميزات Business مجاناً، ومنها الذكاء الاصطناعي وMCP، على ويكي ذاتي الاستضافة.** تُنشأ رخصة Starter المجانية من بوابة العملاء، ويمكن للذكاء الاصطناعي استخدام واجهات متوافقة مع OpenAI أو Google Gemini أو نماذج محلية عبر Ollama.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع فريق صغير استخدام ذكاء Docmost مجاناً؟",
        "answer": "نعم. وفق ملاحظات الإصدار v0.99.0، يمكن لعضوين كحد أقصى استخدام ميزات Business، ومنها الذكاء الاصطناعي وMCP وSSO وAPI وBases، برخصة Starter مجانية. ولا تبقى طلبات الذكاء الاصطناعي داخل شبكتك إلا إذا اخترت مزوّداً محلياً مثل Ollama.",
        "bullets": [
          "النسخة المجتمعية مجانية برخصة AGPL-3.0؛ والذكاء الاصطناعي يحتاج مفتاحاً مجانياً حتى عضوين.",
          "يحتاج البحث بالذكاء الاصطناعي إلى PostgreSQL مع امتداد pgvector.",
          "أحدث إصدار مقروء: 0.99.0، نُشر في 31 ديسمبر 2026."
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
        "label": "خطوات إعداد Docmost",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "ai-and-limits"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "Docmost ويكي فرق مفتوح المصدر ذاتي الاستضافة بتعاون فوري، وتضيف الميزات المرخّصة محادثة ذكية وبحثاً دلالياً وخادم MCP يعمل بنماذج محلية أو سحابية."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت Docmost على خادمك فيكتب فريقك الصفحات وينظّمها في المتصفح. وبمفتاح ترخيص، مجاني حتى عضوين، يشغّل المسؤول الذكاء الاصطناعي ويختار مزوّد النماذج، بما في ذلك مزوّد محلي."
          }
        ],
        "items": [
          "النسخ: Open Source (مجانية، AGPL-3.0)، ورخصة Starter مجانية حتى عضوين، وBusiness وEnterprise.",
          "استضافة ذاتية عبر Docker؛ تذهب طلبات الذكاء الاصطناعي إلى المزوّد الذي تختاره، وتبقى محلية مع Ollama على عتادك.",
          "ميزات الذكاء الاصطناعي (Ask AI وAI Answers وAI Chat) وخادم MCP تحتاج رخصة Starter أو Business أو Enterprise.",
          "تشمل مزوّدات الذكاء الاصطناعي المدعومة OpenAI ونقاط النهاية المتوافقة وGoogle Gemini وOllama؛ ويحتاج بحث الذكاء الاصطناعي إلى PostgreSQL مع pgvector.",
          "أحدث إصدار مقروء 0.99.0 ونُشر في 31 ديسمبر 2026؛ وتذكر صفحة الأسعار Business بسعر 6 دولارات للمقعد شهرياً بفوترة سنوية وبحد أدنى 10 مقاعد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum Docmost عملياً. تستند هذه المراجعة إلى وثائق المشروع ومستودعه وإصداراته."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Docmost",
        "content": [
          "**ثبّت Docmost بواسطة Docker على خادمك الخاص؛ وDocker هو الأسلوب الموصى به.** تطلب صفحة التثبيت تنزيل ملف docker-compose.yml وتعديل إعداداته وتشغيله؛ ومفتاح ترخيص (Starter المجاني حتى عضوين، أو ترخيص مدفوع متاح للتجربة) يفعّل ميزات Business أو Enterprise."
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
            "البند": "التثبيت",
            "الرابط": "[دليل التثبيت](https://docmost.com/docs/installation)"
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
        "note": "تعرض صفحة الأسعار رخصة Starter مجانية حتى عضوين، وBusiness بسعر 6 دولارات للمقعد شهرياً بفوترة سنوية وبحد أدنى 10 مقاعد، وEnterprise بسعر مخصص. الأسعار بالدولار الأمريكي. قد تختلف الأسعار في بلدك."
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
            "Docmost": "0.99.0"
          },
          {
            "البند": "تاريخ النشر",
            "Docmost": "31 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "Docmost": "آخر إصدار 31 ديسمبر 2026"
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
            "Docmost": "النسخة المجتمعية وStarter (عضوان) مجانيتان؛ Business بـ6 دولارات للمقعد شهرياً سنوياً"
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
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Docmost",
        "content": [
          "**تتبع الخطوات دليل التثبيت.**"
        ],
        "numberedItems": [
          "ثبّت Docker على خادمك.",
          "أنشئ مجلداً باسم docmost ونزّل فيه [docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml).",
          "اضبط APP_URL وكلمة مرور قاعدة البيانات وAPP_SECRET من 32 محرفاً على الأقل (مثلاً عبر `openssl rand -hex 32`).",
          "شغّل `docker compose up -d` وافتح http://localhost:3000.",
          "للذكاء الاصطناعي ألصق المفتاح في License & Edition؛ ولـ Ollama اضبط AI_DRIVER=ollama وOLLAMA_API_URL ونموذجي التضمين والتوليد.",
          "للترقية شغّل `docker compose pull docmost` ثم `docker compose up -d --force-recreate docmost`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الخادم.** جهاز يشغّل Docker؛ ويبدأ ملف compose كلاً من Docmost وPostgreSQL 18 وRedis 8.",
          "**الذكاء المحلي.** تتوقف الذاكرة على نموذج Ollama المختار؛ ولا ينشر المشروع هنا رقماً للذاكرة.",
          "**البحث الذكي.** يحتاج PostgreSQL إلى إضافة pgvector."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الإصدارات ومزوّدو الذكاء الاصطناعي والمتطلبات",
        "content": [
          "**لا تتضمن النسخة المجتمعية ذكاءً اصطناعياً؛ تحتاج ميزاته إلى مفتاح ترخيص: Business أو Enterprise أو Starter المجانية حتى عضوين.** وتذكر الوثائق من المزوّدين OpenAI والواجهات المتوافقة معه وGoogle Gemini وOllama."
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
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**ويكي الفريق.** اكتبوا الصفحات معاً في مساحات بمجموعات وصلاحيات.",
          "**اسأل الويكي.** مع الرخصة يجد AI Chat الصفحات ويجيب من محتواها.",
          "**ذكاء محلي.** اربط Docmost بـ Ollama ليبقى النص على عتادك."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**ترك APP_SECRET الافتراضي.** تقول الوثائق إن التطبيق لا يبدأ معه.",
          "**توقّع الدعوات دون بريد.** اضبط SMTP أو Postmark.",
          "**تفعيل البحث الذكي على PostgreSQL عادي.** يستخدم compose صورة postgres:18؛ ويلزم pgvector.",
          "**توقّع الذكاء الاصطناعي دون مفتاح.** أنشئ مفتاح Starter المجاني أو استخدم رخصة مدفوعة."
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
          "تحتاج الميزات المرخّصة إلى مفتاح؛ ووفق [وثائق النسخ](https://docmost.com/docs/editions) يُتحقق من المفاتيح دون اتصال ولا يلزم إنترنت.",
          "يورد الموقع عبارات امتثال للنشر داخل المنشأة؛ ولم تتحقق PromptQuorum منها، ويتوقف الامتثال على كيفية تشغيلك وضبطك.",
          "تخضع الشروط لقوانين ولاية ديلاوير الأمريكية."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "حدّث إلى 0.98.1 أو أحدث: نشر المشروع في 31 ديسمبر 2026 [تنبيهات أمنية](https://github.com/docmost/docmost/security/advisories) حول كشف بيانات وصفية وعناوين صفحات، وقد أُصلحت في 0.98.0 و0.98.1."
          }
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
            "اختَرها عندما": "تريد ويكي فريق ذاتي الاستضافة مع ذكاء اصطناعي مجاني حتى عضوين",
            "السعر": "المجتمعية وStarter مجانيتان؛ ونسخ مدفوعة؛ AGPL-3.0"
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
            "a": "نسخة Open Source مجانية برخصة AGPL-3.0، ورخصة Starter المجانية تمنح ميزات Business لعضوين كحد أقصى. وتذكر صفحة الأسعار Business بسعر 6 دولارات للمقعد شهرياً بفوترة سنوية وبحد أدنى 10 مقاعد. الأسعار بالدولار الأمريكي. قد تختلف الأسعار في بلدك."
          },
          {
            "q": "ما ميزات الذكاء الاصطناعي في Docmost؟",
            "a": "تذكر الوثائق Ask AI في المحرر وAI Answers في البحث وAI Chat، إضافة إلى خادم MCP. وهي تحتاج رخصة Starter أو Business أو Enterprise."
          },
          {
            "q": "هل يستطيع Docmost استخدام نماذج محلية؟",
            "a": "نعم وفق الوثائق: Ollama مزوّد مدعوم إلى جانب OpenAI والمزوّدين المتوافقين وGoogle Gemini. ويحتاج البحث الذكي أيضاً إلى PostgreSQL مع pgvector."
          },
          {
            "q": "كيف أثبّت Docmost؟",
            "a": "توصي الوثائق بـ Docker: نزّل ملف docker-compose.yml وعدّل إعداداته وشغّله. وتُفعَّل ميزات Business بمفتاح ترخيص: مفتاح Starter المجاني حتى عضوين أو مفتاح مدفوع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Docmost الفرق التي تريد ويكي ذاتي الاستضافة وتستطيع تشغيل Docker. حتى عضوين تكون ميزات الذكاء الاصطناعي مجانية برخصة Starter، أما الفرق الأكبر فتستخدم النسخة المجتمعية أو تشتري Business.",
          "ضع في اعتبارك: البحث الذكي يحتاج pgvector، والمزوّدون السحابيون يتلقون نص الصفحات، والامتثال يتوقف على طريقة تشغيلك."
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — ملف README والرخصة والإصدارات، قُرئت في 1 يناير 2027."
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/docmost-review-hero-ko.webp",
    "title": "Docmost 리뷰: 2명까지 AI 무료인 자체 호스팅 위키",
    "seoTitle": "Docmost 리뷰: 2명까지 AI 무료인 자체 호스팅 위키",
    "intro": "Docmost는 Docker로 자체 서버에 설치하는 오픈소스 협업 위키입니다. 커뮤니티 에디션은 AGPL-3.0 무료이며, 라이선스 키를 넣으면 AI 채팅, AI 검색, MCP 서버 같은 Business 기능이 추가됩니다. 이 리뷰는 에디션, 설치, AI 옵션, 개인정보, 한계를 다룹니다.",
    "metaDescription": "Docmost 리뷰: AGPL-3.0 자체 호스팅 팀 위키. 무료 Starter 라이선스로 2명까지 AI, MCP, SSO를 쓰고 Ollama로 AI를 로컬에 둘 수 있습니다.",
    "twitterDescription": "Docmost: 무료 Starter 라이선스로 2명까지 AI를 쓰는 자체 호스팅 위키.",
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
    "leadAnswerBlock": "**[v0.99.0 릴리스 노트](https://github.com/docmost/docmost/releases/tag/v0.99.0)에 따르면 Docmost는 2명 이하 팀이 AI와 MCP를 포함한 Business 기능을 자체 호스팅 위키에서 무료로 쓸 수 있습니다.** 무료 Starter 라이선스는 고객 포털에서 발급하며, AI는 OpenAI 호환 엔드포인트, Google Gemini, Ollama를 통한 로컬 모델을 지원합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "소규모 팀은 Docmost AI를 무료로 쓸 수 있나요?",
        "answer": "네. v0.99.0 릴리스 노트에 따르면 2명까지 무료 Starter 라이선스로 AI, MCP, SSO, API, Bases 등 Business 기능을 쓸 수 있습니다. Ollama 같은 로컬 제공자를 선택할 때만 AI 요청이 내 네트워크에 남습니다.",
        "bullets": [
          "커뮤니티 에디션은 AGPL-3.0 무료. AI에는 라이선스 키가 필요하며 2명까지 무료입니다.",
          "AI 검색에는 pgvector 확장이 있는 PostgreSQL이 필요합니다.",
          "확인한 최신 버전: 0.99.0, 2026년 12월 31일 공개."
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
        "label": "Docmost 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "에디션과 AI",
        "anchor": "ai-and-limits"
      },
      {
        "label": "활용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "Docmost는 실시간 협업을 지원하는 오픈소스 자체 호스팅 팀 위키이며, 라이선스 기능으로 AI 채팅, 의미 검색, 로컬 또는 클라우드 모델을 쓰는 MCP 서버가 추가됩니다."
          },
          {
            "type": "plain-terms",
            "text": "Docmost를 내 서버에 설치하면 팀이 브라우저에서 페이지를 쓰고 정리합니다. 라이선스 키(2명까지 무료)가 있으면 관리자가 AI를 켜고 로컬을 포함한 모델 제공자를 고릅니다."
          }
        ],
        "items": [
          "에디션: Open Source(무료, AGPL-3.0), 2명까지 무료인 Starter 라이선스, Business, Enterprise.",
          "Docker로 자체 호스팅하며, AI 요청은 선택한 제공자로 가고 내 하드웨어의 Ollama를 쓰면 로컬에 남습니다.",
          "AI 기능(Ask AI, AI Answers, AI Chat)과 MCP 서버에는 Starter, Business, Enterprise 라이선스가 필요합니다.",
          "지원하는 AI 제공업체에는 OpenAI와 호환 엔드포인트, Google Gemini, Ollama가 있으며, AI 검색에는 pgvector가 있는 PostgreSQL이 필요합니다.",
          "확인한 최신 버전은 0.99.0(2026년 12월 31일 공개)이며, 가격 페이지의 Business는 연간 결제 시 좌석당 월 6달러, 최소 10석입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Docmost를 직접 사용해 검증하지 않았습니다. 이 리뷰는 프로젝트의 공식 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docmost 받기",
        "content": [
          "**Docmost는 내 서버에 Docker로 설치하며, Docker가 권장 방식입니다.** 설치 페이지는 docker-compose.yml을 내려받아 설정을 편집한 뒤 시작하라고 안내하며, 라이선스 키(2명까지 무료인 Starter 또는 체험도 가능한 유료 라이선스)가 Business 또는 Enterprise 기능을 활성화합니다."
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
            "항목": "설치",
            "링크": "[설치 문서](https://docmost.com/docs/installation)"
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
        "note": "가격 페이지에는 2명까지 무료인 Starter 라이선스, 연간 결제 시 좌석당 월 6달러(최소 10석)의 Business, 별도 견적의 Enterprise가 있습니다. 가격은 USD 기준입니다. 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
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
            "Docmost": "0.99.0"
          },
          {
            "항목": "공개일",
            "Docmost": "2026년 12월 31일"
          },
          {
            "항목": "최근 업데이트",
            "Docmost": "최신 릴리스 2026년 12월 31일"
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
            "Docmost": "커뮤니티와 Starter(2명) 무료, Business는 연간 결제 시 좌석당 월 6달러"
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
      "setup": {
        "id": "setup",
        "title": "Docmost 설정 방법",
        "content": [
          "**아래 순서는 설치 문서를 따릅니다.**"
        ],
        "numberedItems": [
          "서버에 Docker를 설치합니다.",
          "docmost 폴더를 만들고 [docker-compose.yml](https://raw.githubusercontent.com/docmost/docmost/main/docker-compose.yml)을 내려받습니다.",
          "APP_URL, 데이터베이스 비밀번호, 32자 이상의 APP_SECRET(예: `openssl rand -hex 32`)을 설정합니다.",
          "`docker compose up -d`를 실행하고 http://localhost:3000을 엽니다.",
          "AI를 쓰려면 License & Edition에 키를 붙여 넣습니다. Ollama는 AI_DRIVER=ollama, OLLAMA_API_URL, 임베딩·생성 모델을 설정합니다.",
          "업그레이드는 `docker compose pull docmost` 후 `docker compose up -d --force-recreate docmost`를 실행합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**서버.** Docker가 돌아가는 장비. compose 파일은 Docmost, PostgreSQL 18, Redis 8을 실행합니다.",
          "**로컬 AI.** 필요한 메모리는 선택한 Ollama 모델에 달려 있으며, 여기에는 RAM 수치가 공개돼 있지 않습니다.",
          "**AI 검색.** PostgreSQL에 pgvector 확장이 필요합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "에디션, AI 제공업체, 요구 사항",
        "content": [
          "**커뮤니티 에디션에는 AI가 없습니다.** AI 기능에는 Business, Enterprise 또는 2명까지 무료인 Starter 라이선스 키가 필요합니다. 문서는 제공자로 OpenAI, OpenAI 호환, Google Gemini, Ollama를 듭니다."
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
      "usage": {
        "id": "usage-examples",
        "title": "활용 예시",
        "items": [
          "**팀 위키.** 그룹과 권한이 있는 공간에서 함께 글을 씁니다.",
          "**위키에 질문.** 라이선스가 있으면 AI Chat이 페이지를 찾아 그 내용으로 답합니다.",
          "**로컬 AI.** Ollama에 연결하면 본문이 내 하드웨어에 남습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**기본 APP_SECRET 그대로 두기.** 문서에 따르면 앱이 시작되지 않습니다.",
          "**메일 설정 없이 초대 기대.** SMTP나 Postmark를 설정하세요.",
          "**일반 PostgreSQL에서 AI 검색 켜기.** compose는 postgres:18을 쓰며 AI 검색에는 pgvector가 필요합니다.",
          "**키 없이 AI 기대.** 무료 Starter 키를 발급하거나 유료 라이선스를 쓰세요."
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
          "라이선스 기능에는 키가 필요합니다. [에디션 문서](https://docmost.com/docs/editions)에 따르면 키는 오프라인으로 검증되며 인터넷 연결이 필요 없습니다.",
          "웹사이트는 온프레미스 배포에 대한 규정 준수 관련 설명을 하지만 PromptQuorum은 이를 검증하지 않았으며, 규정 준수는 운영과 설정 방식에 달려 있습니다.",
          "약관에는 미국 델라웨어주 법이 적용됩니다."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "0.98.1 이상으로 업데이트하세요. 2026년 12월 31일 메타데이터와 페이지 제목 노출에 관한 [보안 권고](https://github.com/docmost/docmost/security/advisories)가 공개되었고 0.98.0과 0.98.1에서 수정되었습니다."
          }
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
            "이럴 때 선택": "2명까지 AI가 무료인 자체 호스팅 팀 위키를 원할 때",
            "가격": "커뮤니티·Starter 무료, 유료 에디션 있음, AGPL-3.0"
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
            "a": "Open Source 에디션은 AGPL-3.0 무료이며, 무료 Starter 라이선스로 2명까지 Business 기능을 씁니다. 가격 페이지의 Business는 연간 결제 시 좌석당 월 6달러, 최소 10석입니다. 가격은 USD 기준입니다. 국가에 따라 가격이 다를 수 있습니다."
          },
          {
            "q": "Docmost에는 어떤 AI 기능이 있습니까?",
            "a": "문서에는 편집기의 Ask AI, 검색의 AI Answers, AI Chat과 MCP 서버가 나옵니다. Starter, Business, Enterprise 라이선스가 필요합니다."
          },
          {
            "q": "Docmost는 로컬 모델을 쓸 수 있습니까?",
            "a": "네. 문서에 따르면 Ollama는 OpenAI, OpenAI 호환 제공자, Google Gemini와 함께 지원됩니다. AI 검색에는 pgvector가 있는 PostgreSQL도 필요합니다."
          },
          {
            "q": "Docmost는 어떻게 설치합니까?",
            "a": "문서는 Docker를 권장합니다. docker-compose.yml을 내려받아 설정을 편집하고 시작합니다. Business 기능은 라이선스 키로 활성화합니다. 2명까지 무료인 Starter 키 또는 유료 키입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Docmost는 자체 호스팅 위키를 원하고 Docker를 다룰 수 있는 팀에 맞습니다. 2명까지는 Starter 라이선스로 AI 기능이 무료이고, 더 큰 팀은 커뮤니티 에디션을 쓰거나 Business를 구매합니다.",
          "유의할 점: AI 검색에는 pgvector가 필요하고, 클라우드 제공자는 페이지 본문을 받으며, 규정 준수는 운영 방식에 달려 있습니다."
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
          "[GitHub](https://github.com/docmost/docmost) · [v0.99.0](https://github.com/docmost/docmost/releases/tag/v0.99.0) — README, 라이선스, 릴리스, 2027년 1월 1일 확인."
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
  }
}
