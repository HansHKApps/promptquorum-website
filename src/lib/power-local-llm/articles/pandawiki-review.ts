// PandaWiki Review: open-source AI wiki and knowledge base from Chaitin that you host on Linux
// Slug: pandawiki-review
// Facts read 2026-12-22/23 from pandawiki.docs.baizhi.cloud (intro, install, edition comparison, local-model and intranet guides, read through the docs site share API), github.com/chaitin/PandaWiki (README, GitHub API, releases, commits, backend/telemetry/client.go) and baizhi.cloud (footer). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-15, stable release v3.87.9 on 2026-12-02). HQ flag CN from the baizhi.cloud footer (Beijing Chaitin Technology Co., Ltd.).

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
    "heroImage": "/images/pandawiki-review-hero-en.webp",
    "title": "PandaWiki Review: Open-Source AI Wiki and Knowledge Base You Host on Linux",
    "seoTitle": "PandaWiki Review: Self-Hosted AI Wiki with Ollama",
    "intro": "PandaWiki is an open-source wiki and knowledge-base builder from Chaitin Tech in Beijing that adds AI writing, Q&A and search to a site you host on a Linux server. Local models can be connected through Ollama, but the recommended quick start uses a cloud model service. This review covers installation, local models, what goes online, the free edition limits and what to compare.",
    "metaDescription": "PandaWiki is an AGPL-3.0 AI wiki and knowledge base for Linux servers. Local models via Ollama, a cloud-first quick start, usage reports and free limits.",
    "twitterDescription": "PandaWiki review: self-hosted AI wiki and knowledge base for Linux; local models through Ollama, usage reports to the maker. Sources checked, not hands-on tested.",
    "audience": "Teams that want a documentation or FAQ wiki with AI answers on their own Linux server and need to know what stays local and what the free edition lacks.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "pandawiki review",
      "pandawiki ollama",
      "pandawiki self hosted",
      "open source ai wiki",
      "ai knowledge base self hosted"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PandaWiki is an open-source AI wiki and knowledge-base builder from Chaitin that you install on your own Linux server; local models work through Ollama, but the recommended quick start uses a cloud model service.** It bundles no model, and the source contains a usage report to the maker’s servers. This review is based on the repository and documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can PandaWiki run without cloud services?",
        "answer": "In principle yes. The documentation describes connecting local models (Ollama, Xinference, GPUStack) in manual mode and an intranet install; the quick start instead points to Baizhi Cloud’s model service. Ollama cannot serve the reranking model.",
        "bullets": [
          "AGPL-3.0 open-source edition, free, limited to 1 wiki site, 300 documents per wiki and 1 admin.",
          "Linux only, with Docker 20.10.14 or newer; the guide recommends 2 CPU cores, 4 GB of RAM and 40 GB of disk.",
          "A built-in report sends install and usage counts to baizhi.cloud; no switch to disable it was found."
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
        "label": "Get PandaWiki",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "Local Model Setup",
        "anchor": "local-setup"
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
            "text": "PandaWiki is an open-source wiki and knowledge-base builder with AI writing, Q&A and search that you host on a Linux server."
          },
          {
            "type": "plain-terms",
            "text": "You write or import documents, publish them as a wiki website, and visitors or chat bots can ask questions that the AI answers from those documents."
          }
        ],
        "items": [
          "Markdown and HTML editor, export to Word, PDF and Markdown, import from URLs, sitemaps, RSS and files.",
          "Web widget and chat bots for DingTalk, Feishu, WeCom and Discord.",
          "The free edition allows 1 wiki site, 300 documents per wiki and 1 admin; the MCP server, the Q&A bot API and SSO are not included.",
          "Version 3.87.9 was released on 2 December 2026.",
          "The README and documentation are in Chinese; no English documentation was found."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get PandaWiki",
        "content": [
          "**Run the install script as root on a Linux server with Docker 20.10.14 or newer; it prints the console address and the admin password when it finishes.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website and docs",
            "Link": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "Item": "Source code",
            "Link": "[PandaWiki on GitHub](https://github.com/chaitin/PandaWiki)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Install PandaWiki](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "Item": "Edition comparison",
            "Link": "[Open-source, Professional, Commercial, Enterprise](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "Item": "Hosted option",
            "Link": "[Baizhi Cloud AI knowledge base](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "The command in the README is `bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`. The `-k` flag turns off TLS certificate checking, so download and read the script before running it as root. There is no macOS or Windows installer."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "PandaWiki"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "PandaWiki": "3.87.9 (latest stable)"
          },
          {
            "Attribute": "Last updated",
            "PandaWiki": "15 December 2026"
          },
          {
            "Attribute": "Licence",
            "PandaWiki": "AGPL-3.0 (open-source edition)"
          },
          {
            "Attribute": "Platform",
            "PandaWiki": "Linux server with Docker and Docker Compose"
          },
          {
            "Attribute": "Local models",
            "PandaWiki": "Ollama, Xinference, GPUStack (manual mode)"
          },
          {
            "Attribute": "Price",
            "PandaWiki": "Open-source edition free; Commercial edition CNY 5,000 per year"
          },
          {
            "Attribute": "Maintainer",
            "PandaWiki": "Chaitin Tech, Beijing"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "What PandaWiki Does",
        "content": [
          "**PandaWiki turns documents into a public or internal wiki website with AI writing, Q&A and search.** You manage knowledge bases in an admin console, and each knowledge base gets its own wiki site that visitors can read and question.",
          "Documents are written in a Markdown or HTML editor and can be exported to Word, PDF or Markdown. Content can also be imported from a web page URL, a sitemap, an RSS feed or offline files.",
          "Answers can reach people through a widget on another website or through bots for DingTalk, Feishu, WeCom and Discord.",
          "The edition comparison positions the Professional edition for public wikis and the Commercial edition for internal wikis. The MCP server and the Q&A bot API start in the Commercial edition, and the Enterprise edition lifts the limits."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Connecting Local Models",
        "content": [
          "**Choose manual configuration in the system settings and enter the address of your Ollama, Xinference or GPUStack server.** The local-model guide covers the steps and a curl test for each model type."
        ],
        "columns": [
          "Step",
          "What the guide says"
        ],
        "rows": [
          {
            "Step": "Platform",
            "What the guide says": "The guide states that PandaWiki supports Linux deployment only"
          },
          {
            "Step": "Listen address",
            "What the guide says": "Set the model server to listen on `0.0.0.0` (for Ollama, `OLLAMA_HOST=0.0.0.0:11434`) so PandaWiki can reach it"
          },
          {
            "Step": "Default ports",
            "What the guide says": "Ollama 11434, Xinference 9997, GPUStack 80"
          },
          {
            "Step": "Model types",
            "What the guide says": "Chat, embedding and rerank models are set separately; Ollama does not support rerank models, so choose “Other” as provider for embeddings"
          },
          {
            "Step": "Check first",
            "What the guide says": "Test `/v1/models`, `/v1/chat/completions`, `/v1/embeddings` and `/v1/rerank` with curl before saving"
          },
          {
            "Step": "Offline",
            "What the guide says": "A separate intranet guide exports the Docker images on a connected machine; models must already exist offline"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**A self-hosted PandaWiki keeps documents on your server, but the recommended model setup and a built-in usage report both involve Baizhi Cloud.** PromptQuorum did not capture the traffic."
        ],
        "items": [
          "The README recommends Baizhi Cloud’s model service for a quick start; with it, questions and document passages go to that cloud service. Manual mode with a local endpoint avoids this.",
          "In the source code read on 22 December 2026, the file `backend/telemetry/client.go` posts to `https://baizhi.cloud/api/public/data/report` at start, hourly (version, machine ID, knowledge-base count) and once a day (document count, conversation counts per channel, MCP calls, model configuration mode and whether an admin logged in).",
          "The fields read are counts and identifiers, not document text. No setting to switch the report off was found in the code and documentation read.",
          "The free edition has no admin permission control, no custom AI prompt, no visitor permission control and no SSO, and its limits are 1 wiki site, 300 documents per wiki and 1 admin.",
          "The documentation and the README are in Chinese; the comparison page lists multi-language support as not included in the open-source edition.",
          "The AGPL-3.0 licence requires you to offer the source of a modified version to the users of a network service.",
          "Check your rights before indexing documents that contain other people’s personal data."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWiki vs. Alternatives",
        "content": [
          "These also build a wiki or a knowledge base."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "PandaWiki",
            "Pick it when": "You want a public documentation or FAQ site with AI Q&A and chat-bot channels",
            "Price": "Free edition; Commercial CNY 5,000 per year"
          },
          {
            "Tool": "[Docmost](/power-local-llm/docmost-review)",
            "Pick it when": "You want a team wiki with real-time editing and diagrams",
            "Price": "Open-source edition free; paid tiers"
          },
          {
            "Tool": "[MaxKB](/power-local-llm/maxkb-review)",
            "Pick it when": "You want a knowledge-base platform with a visual workflow builder",
            "Price": "Free community edition"
          },
          {
            "Tool": "[WeKnora](/power-local-llm/weknora-review)",
            "Pick it when": "You want cited document answers with agents and a wiki",
            "Price": "Free, self-hosted"
          },
          {
            "Tool": "[Onyx](/power-local-llm/onyx-review)",
            "Pick it when": "You want search and chat across company tools",
            "Price": "Free community edition"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is PandaWiki free?",
            "a": "The open-source edition is free under AGPL-3.0 with the limits above. The edition page lists the Commercial edition at CNY 5,000 per year and offers the Professional and Enterprise editions on request."
          },
          {
            "q": "Does it run on Windows or macOS?",
            "a": "The installation guide asks for a Linux system and the local-model guide says PandaWiki supports Linux deployment only. No macOS or Windows installer was found."
          },
          {
            "q": "Does PandaWiki send data to its developer?",
            "a": "The source contains a telemetry client that reports install and usage counts to baizhi.cloud. The fields read are counts and identifiers; no switch to disable it was found."
          },
          {
            "q": "Can it answer from local models only?",
            "a": "Yes, in manual mode with Ollama, Xinference or GPUStack. Embedding and rerank models are configured separately, and Ollama cannot provide the reranking model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "PandaWiki suits teams that are comfortable with Linux and Docker, can read Chinese documentation and want a public documentation or FAQ wiki with AI answers and chat-bot channels.",
          "The reservations: the recommended quick start uses a cloud model service, a usage report goes to the maker, the free edition is small and leaves out the MCP server, API and SSO, it runs on Linux only and the documentation is in Chinese."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README, licence and quick start.",
          "[Documentation](https://pandawiki.docs.baizhi.cloud) — product documentation.",
          "[Installation](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — requirements and install steps.",
          "[Edition comparison](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — limits and price.",
          "[Local models](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama, Xinference and GPUStack.",
          "[Telemetry source](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — the usage report.",
          "[Releases](https://github.com/chaitin/PandaWiki/releases) — version 3.87.9."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Docmost Review](/power-local-llm/docmost-review) — a self-hosted team wiki.",
          "[MaxKB Review](/power-local-llm/maxkb-review) — another knowledge-base platform from China.",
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
    "heroImage": "/images/pandawiki-review-hero-de.webp",
    "title": "PandaWiki Test: Open-Source-KI-Wiki und Wissensdatenbank für Ihren Linux-Server",
    "seoTitle": "PandaWiki Test: KI-Wiki selbst hosten mit Ollama",
    "intro": "PandaWiki ist ein Open-Source-Baukasten für Wikis und Wissensdatenbanken von Chaitin Tech aus Peking, der einer selbst gehosteten Seite auf einem Linux-Server KI-Schreiben, Fragen und Suche hinzufügt. Lokale Modelle lassen sich über Ollama anbinden, der empfohlene Schnellstart nutzt jedoch einen Cloud-Modelldienst. Dieser Test zeigt Installation, lokale Modelle, Datenverkehr, die Grenzen der freien Edition und Alternativen.",
    "metaDescription": "PandaWiki ist ein KI-Wiki unter AGPL-3.0 für Linux-Server. Lokale Modelle über Ollama, Cloud-Schnellstart, Nutzungsmeldungen, Grenzen der freien Edition.",
    "twitterDescription": "PandaWiki im Test: selbst gehostetes KI-Wiki für Linux; lokale Modelle über Ollama, Nutzungsmeldungen an den Hersteller. Quellen geprüft, nicht selbst getestet.",
    "audience": "Teams, die ein Dokumentations- oder FAQ-Wiki mit KI-Antworten auf dem eigenen Linux-Server wollen und wissen müssen, was lokal bleibt und was der freien Edition fehlt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "pandawiki test",
      "pandawiki ollama",
      "pandawiki selbst hosten",
      "open source ki wiki",
      "ki wissensdatenbank selbst hosten"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PandaWiki ist ein Open-Source-Baukasten für KI-Wikis und Wissensdatenbanken von Chaitin, den Sie auf dem eigenen Linux-Server installieren; lokale Modelle laufen über Ollama, der empfohlene Schnellstart nutzt aber einen Cloud-Modelldienst.** Es wird kein Modell mitgeliefert, und der Quellcode enthält eine Nutzungsmeldung an die Server des Herstellers. Dieser Test stützt sich auf Repository und Dokumentation, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft PandaWiki ohne Cloud-Dienste?",
        "answer": "Grundsätzlich ja. Die Dokumentation beschreibt die Anbindung lokaler Modelle (Ollama, Xinference, GPUStack) im manuellen Modus und eine Installation im Intranet; der Schnellstart verweist dagegen auf den Modelldienst von Baizhi Cloud. Ollama kann das Reranking-Modell nicht bereitstellen.",
        "bullets": [
          "Open-Source-Edition unter AGPL-3.0, kostenlos, begrenzt auf 1 Wiki-Seite, 300 Dokumente pro Wiki und 1 Admin.",
          "Nur Linux, mit Docker ab 20.10.14; die Anleitung empfiehlt 2 CPU-Kerne, 4 GB RAM und 40 GB Speicher.",
          "Eine eingebaute Meldung sendet Installations- und Nutzungszahlen an baizhi.cloud; ein Schalter zum Abschalten wurde nicht gefunden."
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
        "label": "PandaWiki holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "Lokale Modelle einrichten",
        "anchor": "local-setup"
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
            "text": "PandaWiki ist ein Open-Source-Baukasten für Wikis und Wissensdatenbanken mit KI-Schreiben, Fragen und Suche, den Sie auf einem Linux-Server hosten."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben oder importieren Dokumente, veröffentlichen sie als Wiki-Website, und Besucher oder Chat-Bots stellen Fragen, die die KI aus diesen Dokumenten beantwortet."
          }
        ],
        "items": [
          "Markdown- und HTML-Editor, Export nach Word, PDF und Markdown, Import aus URLs, Sitemaps, RSS und Dateien.",
          "Web-Widget und Chat-Bots für DingTalk, Feishu, WeCom und Discord.",
          "Die freie Edition erlaubt 1 Wiki-Seite, 300 Dokumente pro Wiki und 1 Admin; MCP-Server, Q&A-Bot-API und SSO sind nicht enthalten.",
          "Version 3.87.9 erschien am 2. Dezember 2026.",
          "README und Dokumentation sind chinesisch; englische Dokumentation wurde nicht gefunden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PandaWiki holen",
        "content": [
          "**Führen Sie das Installationsskript als root auf einem Linux-Server mit Docker ab 20.10.14 aus; am Ende gibt es die Adresse der Konsole und das Admin-Passwort aus.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website und Doku",
            "Link": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[PandaWiki auf GitHub](https://github.com/chaitin/PandaWiki)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[PandaWiki installieren](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "Angebot": "Editionsvergleich",
            "Link": "[Open Source, Professional, Commercial, Enterprise](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "Angebot": "Gehostete Option",
            "Link": "[Baizhi Cloud KI-Wissensdatenbank](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "Der Befehl in der README lautet `bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`. Die Option `-k` schaltet die Prüfung des TLS-Zertifikats ab; laden Sie das Skript daher herunter und lesen Sie es, bevor Sie es als root ausführen. Einen Installer für macOS oder Windows gibt es nicht."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "PandaWiki"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "PandaWiki": "3.87.9 (aktuelle stabile Version)"
          },
          {
            "Merkmal": "Letztes Update",
            "PandaWiki": "15. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "PandaWiki": "AGPL-3.0 (Open-Source-Edition)"
          },
          {
            "Merkmal": "Plattform",
            "PandaWiki": "Linux-Server mit Docker und Docker Compose"
          },
          {
            "Merkmal": "Lokale Modelle",
            "PandaWiki": "Ollama, Xinference, GPUStack (manueller Modus)"
          },
          {
            "Merkmal": "Preis",
            "PandaWiki": "Open-Source-Edition kostenlos; Commercial-Edition 5.000 CNY pro Jahr"
          },
          {
            "Merkmal": "Betreiber",
            "PandaWiki": "Chaitin Tech, Peking"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "Was PandaWiki macht",
        "content": [
          "**PandaWiki macht aus Dokumenten eine öffentliche oder interne Wiki-Website mit KI-Schreiben, Fragen und Suche.** Sie verwalten Wissensdatenbanken in einer Admin-Konsole, und jede Wissensdatenbank erhält eine eigene Wiki-Seite, die Besucher lesen und befragen können.",
          "Dokumente entstehen in einem Markdown- oder HTML-Editor und lassen sich nach Word, PDF oder Markdown exportieren. Inhalte können außerdem aus einer Web-URL, einer Sitemap, einem RSS-Feed oder Offline-Dateien importiert werden.",
          "Antworten erreichen Menschen über ein Widget auf einer anderen Website oder über Bots für DingTalk, Feishu, WeCom und Discord.",
          "Der Editionsvergleich ordnet die Professional-Edition öffentlichen Wikis und die Commercial-Edition internen Wikis zu. MCP-Server und Q&A-Bot-API beginnen bei der Commercial-Edition, die Enterprise-Edition hebt die Grenzen auf."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokale Modelle anbinden",
        "content": [
          "**Wählen Sie in den Systemeinstellungen die manuelle Konfiguration und tragen Sie die Adresse Ihres Ollama-, Xinference- oder GPUStack-Servers ein.** Die Anleitung zu lokalen Modellen beschreibt die Schritte und einen curl-Test für jeden Modelltyp."
        ],
        "columns": [
          "Schritt",
          "Was die Anleitung sagt"
        ],
        "rows": [
          {
            "Schritt": "Plattform",
            "Was die Anleitung sagt": "Laut Anleitung wird PandaWiki nur unter Linux bereitgestellt"
          },
          {
            "Schritt": "Lauschadresse",
            "Was die Anleitung sagt": "Der Modellserver soll auf `0.0.0.0` lauschen (bei Ollama `OLLAMA_HOST=0.0.0.0:11434`), damit PandaWiki ihn erreicht"
          },
          {
            "Schritt": "Standardports",
            "Was die Anleitung sagt": "Ollama 11434, Xinference 9997, GPUStack 80"
          },
          {
            "Schritt": "Modelltypen",
            "Was die Anleitung sagt": "Chat-, Embedding- und Rerank-Modelle werden getrennt gesetzt; Ollama unterstützt keine Rerank-Modelle, für Embeddings wählen Sie daher „Andere“ als Anbieter"
          },
          {
            "Schritt": "Vorab prüfen",
            "Was die Anleitung sagt": "Vor dem Speichern `/v1/models`, `/v1/chat/completions`, `/v1/embeddings` und `/v1/rerank` mit curl testen"
          },
          {
            "Schritt": "Offline",
            "Was die Anleitung sagt": "Eine eigene Intranet-Anleitung exportiert die Docker-Images auf einem verbundenen Rechner; die Modelle müssen offline schon vorhanden sein"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Ein selbst gehostetes PandaWiki hält Dokumente auf Ihrem Server, doch die empfohlene Modelleinrichtung und eine eingebaute Nutzungsmeldung betreffen beide Baizhi Cloud.** PromptQuorum hat den Datenverkehr nicht mitgeschnitten."
        ],
        "items": [
          "Die README empfiehlt für den Schnellstart den Modelldienst von Baizhi Cloud; dabei gehen Fragen und Textstellen aus Dokumenten an diesen Cloud-Dienst. Der manuelle Modus mit lokalem Endpunkt vermeidet das.",
          "Im am 22. Dezember 2026 gelesenen Quellcode sendet die Datei `backend/telemetry/client.go` an `https://baizhi.cloud/api/public/data/report` beim Start, stündlich (Version, Maschinen-ID, Zahl der Wissensdatenbanken) und einmal täglich (Dokumentzahl, Gesprächszahlen je Kanal, MCP-Aufrufe, Modus der Modellkonfiguration, ob ein Admin angemeldet war).",
          "Die gelesenen Felder sind Zahlen und Kennungen, kein Dokumenttext. Ein Schalter zum Abschalten der Meldung wurde in dem gelesenen Code und der Dokumentation nicht gefunden.",
          "Der freien Edition fehlen Rechteverwaltung für Admins, eigener KI-Prompt, Besucherrechte und SSO; die Grenzen sind 1 Wiki-Seite, 300 Dokumente pro Wiki und 1 Admin.",
          "Dokumentation und README sind chinesisch; die Vergleichsseite nennt Mehrsprachigkeit als nicht enthalten in der Open-Source-Edition.",
          "Die Lizenz AGPL-3.0 verlangt, den Quellcode einer geänderten Version den Nutzern eines Netzwerkdienstes anzubieten.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie Dokumente mit personenbezogenen Daten Dritter indexieren."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWiki im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge bauen ein Wiki oder eine Wissensdatenbank."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "PandaWiki",
            "Sinnvoll, wenn": "Sie eine öffentliche Dokumentations- oder FAQ-Seite mit KI-Antworten und Chat-Bot-Kanälen wollen",
            "Preis": "Freie Edition; Commercial 5.000 CNY pro Jahr"
          },
          {
            "Werkzeug": "[Docmost](/de/power-local-llm/docmost-review)",
            "Sinnvoll, wenn": "Sie ein Team-Wiki mit Echtzeit-Bearbeitung und Diagrammen wollen",
            "Preis": "Open-Source-Edition kostenlos; bezahlte Stufen"
          },
          {
            "Werkzeug": "[MaxKB](/de/power-local-llm/maxkb-review)",
            "Sinnvoll, wenn": "Sie eine Wissensplattform mit visuellem Workflow-Editor wollen",
            "Preis": "Community-Edition kostenlos"
          },
          {
            "Werkzeug": "[WeKnora](/de/power-local-llm/weknora-review)",
            "Sinnvoll, wenn": "Sie zitierte Dokumentenantworten mit Agenten und Wiki wollen",
            "Preis": "Kostenlos, selbst gehostet"
          },
          {
            "Werkzeug": "[Onyx](/de/power-local-llm/onyx-review)",
            "Sinnvoll, wenn": "Sie Suche und Chat über Firmenwerkzeuge hinweg wollen",
            "Preis": "Community-Edition kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist PandaWiki kostenlos?",
            "a": "Die Open-Source-Edition ist unter AGPL-3.0 mit den genannten Grenzen kostenlos. Die Editionsseite nennt die Commercial-Edition mit 5.000 CNY pro Jahr und bietet Professional und Enterprise auf Anfrage an."
          },
          {
            "q": "Läuft es unter Windows oder macOS?",
            "a": "Die Installationsanleitung verlangt ein Linux-System, und die Anleitung zu lokalen Modellen sagt, PandaWiki werde nur unter Linux bereitgestellt. Ein Installer für macOS oder Windows wurde nicht gefunden."
          },
          {
            "q": "Sendet PandaWiki Daten an den Entwickler?",
            "a": "Der Quellcode enthält einen Telemetrie-Client, der Installations- und Nutzungszahlen an baizhi.cloud meldet. Die gelesenen Felder sind Zahlen und Kennungen; ein Schalter zum Abschalten wurde nicht gefunden."
          },
          {
            "q": "Kann es nur mit lokalen Modellen antworten?",
            "a": "Ja, im manuellen Modus mit Ollama, Xinference oder GPUStack. Embedding- und Rerank-Modelle werden getrennt eingerichtet, und Ollama kann das Reranking-Modell nicht liefern."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "PandaWiki passt zu Teams, die mit Linux und Docker zurechtkommen, chinesische Dokumentation lesen können und ein öffentliches Dokumentations- oder FAQ-Wiki mit KI-Antworten und Chat-Bot-Kanälen wollen.",
          "Die Vorbehalte: Der empfohlene Schnellstart nutzt einen Cloud-Modelldienst, eine Nutzungsmeldung geht an den Hersteller, die freie Edition ist klein und lässt MCP-Server, API und SSO aus, es läuft nur unter Linux, und die Dokumentation ist chinesisch."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README, Lizenz und Schnellstart.",
          "[Dokumentation](https://pandawiki.docs.baizhi.cloud) — Produktdokumentation.",
          "[Installation](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — Anforderungen und Installationsschritte.",
          "[Editionsvergleich](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — Grenzen und Preis.",
          "[Lokale Modelle](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama, Xinference und GPUStack.",
          "[Telemetrie-Quellcode](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — die Nutzungsmeldung.",
          "[Releases](https://github.com/chaitin/PandaWiki/releases) — Version 3.87.9."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Docmost Test](/de/power-local-llm/docmost-review) — ein selbst gehostetes Team-Wiki.",
          "[MaxKB Test](/de/power-local-llm/maxkb-review) — eine weitere Wissensplattform aus China.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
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
    "heroImage": "/images/pandawiki-review-hero-es.webp",
    "title": "Reseña de PandaWiki: wiki y base de conocimiento con IA en tu servidor Linux",
    "seoTitle": "Reseña de PandaWiki: wiki con IA autoalojado y Ollama",
    "intro": "PandaWiki es un constructor de wikis y bases de conocimiento de código abierto de Chaitin Tech, en Pekín, que añade redacción, preguntas y búsqueda con IA a un sitio que alojas en un servidor Linux. Se pueden conectar modelos locales con Ollama, pero el inicio rápido recomendado usa un servicio de modelos en la nube. Esta reseña cubre la instalación, los modelos locales, lo que sale a internet, los límites de la edición gratuita y las alternativas.",
    "metaDescription": "PandaWiki es un wiki con IA AGPL-3.0 para servidores Linux. Modelos locales con Ollama, inicio en la nube, informes de uso y límites de la edición gratis.",
    "twitterDescription": "Reseña de PandaWiki: wiki con IA autoalojado para Linux; modelos locales con Ollama, informes de uso al fabricante. Fuentes revisadas, sin pruebas propias.",
    "audience": "Equipos que quieren un wiki de documentación o FAQ con respuestas de IA en su propio servidor Linux y necesitan saber qué se queda en local y qué le falta a la edición gratuita.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "reseña pandawiki",
      "pandawiki ollama",
      "pandawiki autoalojado",
      "wiki ia código abierto",
      "base de conocimiento ia autoalojada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PandaWiki es un constructor de wikis y bases de conocimiento con IA de código abierto, de Chaitin, que instalas en tu propio servidor Linux; los modelos locales funcionan con Ollama, pero el inicio rápido recomendado usa un servicio de modelos en la nube.** No incluye ningún modelo, y el código fuente contiene un informe de uso hacia los servidores del fabricante. Esta reseña se basa en el repositorio y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede PandaWiki funcionar sin servicios en la nube?",
        "answer": "En principio sí. La documentación describe cómo conectar modelos locales (Ollama, Xinference, GPUStack) en modo manual y una instalación en intranet; el inicio rápido, en cambio, remite al servicio de modelos de Baizhi Cloud. Ollama no puede servir el modelo de reordenación.",
        "bullets": [
          "Edición de código abierto AGPL-3.0, gratuita, limitada a 1 sitio wiki, 300 documentos por wiki y 1 administrador.",
          "Solo Linux, con Docker 20.10.14 o superior; la guía recomienda 2 núcleos de CPU, 4 GB de RAM y 40 GB de disco.",
          "Un informe integrado envía recuentos de instalación y uso a baizhi.cloud; no se encontró un interruptor para desactivarlo."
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
        "label": "Obtener PandaWiki",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "Configurar modelos locales",
        "anchor": "local-setup"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PandaWiki es un constructor de wikis y bases de conocimiento de código abierto, con redacción, preguntas y búsqueda con IA, que alojas en un servidor Linux."
          },
          {
            "type": "plain-terms",
            "text": "Escribes o importas documentos, los publicas como sitio wiki, y los visitantes o los bots de chat hacen preguntas que la IA responde a partir de esos documentos."
          }
        ],
        "items": [
          "Editor Markdown y HTML, exportación a Word, PDF y Markdown, importación desde URL, sitemaps, RSS y archivos.",
          "Widget web y bots de chat para DingTalk, Feishu, WeCom y Discord.",
          "La edición gratuita permite 1 sitio wiki, 300 documentos por wiki y 1 administrador; no incluye el servidor MCP, la API del bot de preguntas ni el SSO.",
          "La versión 3.87.9 se publicó el 2 de diciembre de 2026.",
          "El README y la documentación están en chino; no se encontró documentación en inglés."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener PandaWiki",
        "content": [
          "**Ejecuta el script de instalación como root en un servidor Linux con Docker 20.10.14 o superior; al terminar muestra la dirección de la consola y la contraseña del administrador.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web y documentación",
            "Enlace": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[PandaWiki en GitHub](https://github.com/chaitin/PandaWiki)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Instalar PandaWiki](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "Elemento": "Comparación de ediciones",
            "Enlace": "[Código abierto, Professional, Commercial, Enterprise](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "Elemento": "Opción alojada",
            "Enlace": "[Base de conocimiento con IA de Baizhi Cloud](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "El comando del README es `bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`. La opción `-k` desactiva la comprobación del certificado TLS, así que descarga y lee el script antes de ejecutarlo como root. No hay instalador para macOS ni Windows."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "PandaWiki"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "PandaWiki": "3.87.9 (última estable)"
          },
          {
            "Atributo": "Última actualización",
            "PandaWiki": "15 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "PandaWiki": "AGPL-3.0 (edición de código abierto)"
          },
          {
            "Atributo": "Plataforma",
            "PandaWiki": "Servidor Linux con Docker y Docker Compose"
          },
          {
            "Atributo": "Modelos locales",
            "PandaWiki": "Ollama, Xinference, GPUStack (modo manual)"
          },
          {
            "Atributo": "Precio",
            "PandaWiki": "Edición de código abierto gratuita; edición Commercial 5000 CNY al año"
          },
          {
            "Atributo": "Responsable",
            "PandaWiki": "Chaitin Tech, Pekín"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "Qué hace PandaWiki",
        "content": [
          "**PandaWiki convierte documentos en un sitio wiki público o interno con redacción, preguntas y búsqueda con IA.** Gestionas las bases de conocimiento en una consola de administración, y cada una recibe su propio sitio wiki que los visitantes pueden leer y consultar.",
          "Los documentos se escriben en un editor Markdown o HTML y se exportan a Word, PDF o Markdown. También se puede importar contenido desde la URL de una página, un sitemap, un feed RSS o archivos sin conexión.",
          "Las respuestas llegan a las personas mediante un widget en otro sitio web o mediante bots para DingTalk, Feishu, WeCom y Discord.",
          "La comparación de ediciones sitúa la edición Professional para wikis públicos y la Commercial para wikis internos. El servidor MCP y la API del bot de preguntas empiezan en la edición Commercial, y la Enterprise elimina los límites."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Conectar modelos locales",
        "content": [
          "**Elige la configuración manual en los ajustes del sistema e introduce la dirección de tu servidor Ollama, Xinference o GPUStack.** La guía de modelos locales explica los pasos y una prueba con curl para cada tipo de modelo."
        ],
        "columns": [
          "Paso",
          "Qué dice la guía"
        ],
        "rows": [
          {
            "Paso": "Plataforma",
            "Qué dice la guía": "La guía indica que PandaWiki solo se despliega en Linux"
          },
          {
            "Paso": "Dirección de escucha",
            "Qué dice la guía": "Configura el servidor de modelos para escuchar en `0.0.0.0` (en Ollama, `OLLAMA_HOST=0.0.0.0:11434`) para que PandaWiki lo alcance"
          },
          {
            "Paso": "Puertos por defecto",
            "Qué dice la guía": "Ollama 11434, Xinference 9997, GPUStack 80"
          },
          {
            "Paso": "Tipos de modelo",
            "Qué dice la guía": "Los modelos de chat, de embeddings y de reordenación se configuran por separado; Ollama no admite reordenación, así que para embeddings elige «Otro» como proveedor"
          },
          {
            "Paso": "Comprobar antes",
            "Qué dice la guía": "Prueba `/v1/models`, `/v1/chat/completions`, `/v1/embeddings` y `/v1/rerank` con curl antes de guardar"
          },
          {
            "Paso": "Sin conexión",
            "Qué dice la guía": "Otra guía para intranet exporta las imágenes de Docker en un equipo conectado; los modelos deben existir ya sin conexión"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Un PandaWiki autoalojado mantiene los documentos en tu servidor, pero la configuración de modelos recomendada y un informe de uso integrado implican a Baizhi Cloud.** PromptQuorum no capturó el tráfico."
        ],
        "items": [
          "El README recomienda el servicio de modelos de Baizhi Cloud para empezar; con él, las preguntas y los fragmentos de documentos van a ese servicio en la nube. El modo manual con un endpoint local lo evita.",
          "En el código fuente leído el 22 de diciembre de 2026, el archivo `backend/telemetry/client.go` envía datos a `https://baizhi.cloud/api/public/data/report` al arrancar, cada hora (versión, ID de máquina, número de bases de conocimiento) y una vez al día (número de documentos, conversaciones por canal, llamadas MCP, modo de configuración del modelo y si un administrador inició sesión).",
          "Los campos leídos son recuentos e identificadores, no texto de documentos. En el código y la documentación leídos no se encontró un ajuste para desactivar el informe.",
          "La edición gratuita no incluye control de permisos de administradores, prompt de IA personalizado, control de permisos de visitantes ni SSO, y sus límites son 1 sitio wiki, 300 documentos por wiki y 1 administrador.",
          "La documentación y el README están en chino; la página de comparación indica que el soporte multilingüe no está incluido en la edición de código abierto.",
          "La licencia AGPL-3.0 exige ofrecer el código fuente de una versión modificada a los usuarios de un servicio en red.",
          "Comprueba tus derechos antes de indexar documentos que contengan datos personales de terceros."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWiki frente a las alternativas",
        "content": [
          "Estas herramientas también crean un wiki o una base de conocimiento."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "PandaWiki",
            "Elígela si": "Quieres un sitio público de documentación o FAQ con preguntas a la IA y canales de bots de chat",
            "Precio": "Edición gratuita; Commercial 5000 CNY al año"
          },
          {
            "Herramienta": "[Docmost](/es/power-local-llm/docmost-review)",
            "Elígela si": "Quieres un wiki de equipo con edición en tiempo real y diagramas",
            "Precio": "Edición de código abierto gratuita; niveles de pago"
          },
          {
            "Herramienta": "[MaxKB](/es/power-local-llm/maxkb-review)",
            "Elígela si": "Quieres una plataforma de conocimiento con constructor visual de flujos",
            "Precio": "Edición comunitaria gratuita"
          },
          {
            "Herramienta": "[WeKnora](/es/power-local-llm/weknora-review)",
            "Elígela si": "Quieres respuestas citadas sobre documentos con agentes y wiki",
            "Precio": "Gratis, autoalojado"
          },
          {
            "Herramienta": "[Onyx](/es/power-local-llm/onyx-review)",
            "Elígela si": "Quieres búsqueda y chat en las herramientas de la empresa",
            "Precio": "Edición comunitaria gratuita"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis PandaWiki?",
            "a": "La edición de código abierto es gratuita bajo AGPL-3.0 con los límites indicados. La página de ediciones lista la Commercial a 5000 CNY al año y ofrece Professional y Enterprise bajo consulta."
          },
          {
            "q": "¿Funciona en Windows o macOS?",
            "a": "La guía de instalación pide un sistema Linux y la de modelos locales dice que PandaWiki solo se despliega en Linux. No se encontró un instalador para macOS ni Windows."
          },
          {
            "q": "¿Envía PandaWiki datos a su desarrollador?",
            "a": "El código fuente contiene un cliente de telemetría que informa de recuentos de instalación y uso a baizhi.cloud. Los campos leídos son recuentos e identificadores; no se encontró un interruptor para desactivarlo."
          },
          {
            "q": "¿Puede responder solo con modelos locales?",
            "a": "Sí, en modo manual con Ollama, Xinference o GPUStack. Los modelos de embeddings y de reordenación se configuran por separado, y Ollama no puede ofrecer el de reordenación."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "PandaWiki encaja con equipos que se manejan con Linux y Docker, pueden leer documentación en chino y quieren un wiki público de documentación o FAQ con respuestas de IA y canales de bots de chat.",
          "Las reservas: el inicio rápido recomendado usa un servicio de modelos en la nube, un informe de uso va al fabricante, la edición gratuita es pequeña y deja fuera el servidor MCP, la API y el SSO, solo funciona en Linux y la documentación está en chino."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README, licencia e inicio rápido.",
          "[Documentación](https://pandawiki.docs.baizhi.cloud) — documentación del producto.",
          "[Instalación](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — requisitos y pasos de instalación.",
          "[Comparación de ediciones](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — límites y precio.",
          "[Modelos locales](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama, Xinference y GPUStack.",
          "[Código de telemetría](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — el informe de uso.",
          "[Versiones](https://github.com/chaitin/PandaWiki/releases) — versión 3.87.9."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Docmost](/es/power-local-llm/docmost-review) — un wiki de equipo autoalojado.",
          "[Reseña de MaxKB](/es/power-local-llm/maxkb-review) — otra plataforma de conocimiento de China.",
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
    "heroImage": "/images/pandawiki-review-hero-fr.webp",
    "title": "Test de PandaWiki : wiki et base de connaissances IA open source sous Linux",
    "seoTitle": "Test de PandaWiki : wiki IA auto-hébergé avec Ollama",
    "intro": "PandaWiki est un outil open source de Chaitin Tech, à Pékin, pour créer des wikis et des bases de connaissances, qui ajoute rédaction, questions et recherche par IA à un site hébergé sur un serveur Linux. Des modèles locaux peuvent être connectés via Ollama, mais le démarrage rapide recommandé utilise un service de modèles cloud. Ce test couvre l’installation, les modèles locaux, ce qui part en ligne, les limites de l’édition gratuite et les alternatives.",
    "metaDescription": "PandaWiki est un wiki IA sous AGPL-3.0 pour serveurs Linux. Modèles locaux via Ollama, démarrage cloud, rapports d’usage et limites de l’édition gratuite.",
    "twitterDescription": "Test de PandaWiki : wiki IA auto-hébergé pour Linux ; modèles locaux via Ollama, rapports d’usage vers l’éditeur. Sources vérifiées, sans test pratique.",
    "audience": "Équipes qui veulent un wiki de documentation ou de FAQ avec réponses IA sur leur propre serveur Linux et doivent savoir ce qui reste en local et ce qui manque à l’édition gratuite.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "test pandawiki",
      "pandawiki ollama",
      "pandawiki auto-hébergé",
      "wiki ia open source",
      "base de connaissances ia auto-hébergée"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PandaWiki est un outil open source de Chaitin pour créer des wikis et des bases de connaissances avec IA, que vous installez sur votre propre serveur Linux ; les modèles locaux fonctionnent via Ollama, mais le démarrage rapide recommandé utilise un service de modèles cloud.** Aucun modèle n’est fourni, et le code source contient un rapport d’usage envoyé aux serveurs de l’éditeur. Ce test s’appuie sur le dépôt et la documentation, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "PandaWiki peut-il fonctionner sans services cloud ?",
        "answer": "En principe oui. La documentation décrit la connexion de modèles locaux (Ollama, Xinference, GPUStack) en mode manuel et une installation en intranet ; le démarrage rapide renvoie en revanche au service de modèles de Baizhi Cloud. Ollama ne peut pas fournir le modèle de reclassement.",
        "bullets": [
          "Édition open source AGPL-3.0, gratuite, limitée à 1 site wiki, 300 documents par wiki et 1 administrateur.",
          "Linux uniquement, avec Docker 20.10.14 ou plus ; le guide recommande 2 cœurs, 4 Go de RAM et 40 Go de disque.",
          "Un rapport intégré envoie des compteurs d’installation et d’usage à baizhi.cloud ; aucun réglage pour le désactiver n’a été trouvé."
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
        "label": "Obtenir PandaWiki",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "Configurer les modèles locaux",
        "anchor": "local-setup"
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
        "label": "À lire aussi",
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
            "text": "PandaWiki est un outil open source pour créer des wikis et des bases de connaissances, avec rédaction, questions et recherche par IA, que vous hébergez sur un serveur Linux."
          },
          {
            "type": "plain-terms",
            "text": "Vous rédigez ou importez des documents, vous les publiez comme site wiki, et les visiteurs ou les bots de chat posent des questions auxquelles l’IA répond à partir de ces documents."
          }
        ],
        "items": [
          "Éditeur Markdown et HTML, export vers Word, PDF et Markdown, import depuis des URL, sitemaps, RSS et fichiers.",
          "Widget web et bots de chat pour DingTalk, Feishu, WeCom et Discord.",
          "L’édition gratuite permet 1 site wiki, 300 documents par wiki et 1 administrateur ; le serveur MCP, l’API du bot de questions et le SSO n’y sont pas inclus.",
          "La version 3.87.9 est sortie le 2 décembre 2026.",
          "Le README et la documentation sont en chinois ; aucune documentation en anglais n’a été trouvée."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir PandaWiki",
        "content": [
          "**Lancez le script d’installation en root sur un serveur Linux avec Docker 20.10.14 ou plus ; à la fin, il affiche l’adresse de la console et le mot de passe administrateur.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site et documentation",
            "Lien": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "Élément": "Code source",
            "Lien": "[PandaWiki sur GitHub](https://github.com/chaitin/PandaWiki)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Installer PandaWiki](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "Élément": "Comparatif des éditions",
            "Lien": "[Open source, Professional, Commercial, Enterprise](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "Élément": "Option hébergée",
            "Lien": "[Base de connaissances IA de Baizhi Cloud](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "La commande du README est `bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`. L’option `-k` désactive la vérification du certificat TLS ; téléchargez donc le script et lisez-le avant de l’exécuter en root. Il n’existe pas d’installateur pour macOS ou Windows."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "PandaWiki"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "PandaWiki": "3.87.9 (dernière stable)"
          },
          {
            "Attribut": "Dernière mise à jour",
            "PandaWiki": "15 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "PandaWiki": "AGPL-3.0 (édition open source)"
          },
          {
            "Attribut": "Plateforme",
            "PandaWiki": "Serveur Linux avec Docker et Docker Compose"
          },
          {
            "Attribut": "Modèles locaux",
            "PandaWiki": "Ollama, Xinference, GPUStack (mode manuel)"
          },
          {
            "Attribut": "Prix",
            "PandaWiki": "Édition open source gratuite ; édition Commercial 5 000 CNY par an"
          },
          {
            "Attribut": "Éditeur",
            "PandaWiki": "Chaitin Tech, Pékin"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "Ce que fait PandaWiki",
        "content": [
          "**PandaWiki transforme des documents en site wiki public ou interne avec rédaction, questions et recherche par IA.** Vous gérez les bases de connaissances dans une console d’administration, et chacune obtient son propre site wiki que les visiteurs peuvent lire et interroger.",
          "Les documents s’écrivent dans un éditeur Markdown ou HTML et s’exportent vers Word, PDF ou Markdown. Le contenu peut aussi être importé depuis l’URL d’une page, un sitemap, un flux RSS ou des fichiers hors ligne.",
          "Les réponses atteignent les gens par un widget sur un autre site ou par des bots pour DingTalk, Feishu, WeCom et Discord.",
          "Le comparatif des éditions destine l’édition Professional aux wikis publics et l’édition Commercial aux wikis internes. Le serveur MCP et l’API du bot de questions commencent à l’édition Commercial, et l’édition Enterprise lève les limites."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Connecter des modèles locaux",
        "content": [
          "**Choisissez la configuration manuelle dans les paramètres système et saisissez l’adresse de votre serveur Ollama, Xinference ou GPUStack.** Le guide des modèles locaux décrit les étapes et un test curl pour chaque type de modèle."
        ],
        "columns": [
          "Étape",
          "Ce que dit le guide"
        ],
        "rows": [
          {
            "Étape": "Plateforme",
            "Ce que dit le guide": "Le guide indique que PandaWiki ne se déploie que sous Linux"
          },
          {
            "Étape": "Adresse d’écoute",
            "Ce que dit le guide": "Réglez le serveur de modèles pour écouter sur `0.0.0.0` (pour Ollama, `OLLAMA_HOST=0.0.0.0:11434`) afin que PandaWiki puisse l’atteindre"
          },
          {
            "Étape": "Ports par défaut",
            "Ce que dit le guide": "Ollama 11434, Xinference 9997, GPUStack 80"
          },
          {
            "Étape": "Types de modèles",
            "Ce que dit le guide": "Les modèles de chat, d’embedding et de reclassement se règlent séparément ; Ollama ne gère pas le reclassement, choisissez donc « Autre » comme fournisseur pour les embeddings"
          },
          {
            "Étape": "Vérifier d’abord",
            "Ce que dit le guide": "Testez `/v1/models`, `/v1/chat/completions`, `/v1/embeddings` et `/v1/rerank` avec curl avant d’enregistrer"
          },
          {
            "Étape": "Hors ligne",
            "Ce que dit le guide": "Un guide d’intranet distinct exporte les images Docker depuis une machine connectée ; les modèles doivent déjà exister hors ligne"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Un PandaWiki auto-hébergé garde les documents sur votre serveur, mais la configuration de modèles recommandée et un rapport d’usage intégré impliquent tous deux Baizhi Cloud.** PromptQuorum n’a pas capturé le trafic."
        ],
        "items": [
          "Le README recommande le service de modèles de Baizhi Cloud pour démarrer ; avec lui, les questions et les extraits de documents partent vers ce service cloud. Le mode manuel avec un point d’accès local l’évite.",
          "Dans le code source lu le 22 décembre 2026, le fichier `backend/telemetry/client.go` envoie des données à `https://baizhi.cloud/api/public/data/report` au démarrage, toutes les heures (version, identifiant de machine, nombre de bases de connaissances) et une fois par jour (nombre de documents, conversations par canal, appels MCP, mode de configuration du modèle, connexion ou non d’un administrateur).",
          "Les champs lus sont des compteurs et des identifiants, pas du texte de documents. Aucun réglage pour désactiver le rapport n’a été trouvé dans le code et la documentation lus.",
          "L’édition gratuite n’offre ni gestion des droits des administrateurs, ni prompt IA personnalisé, ni contrôle des droits des visiteurs, ni SSO, et ses limites sont 1 site wiki, 300 documents par wiki et 1 administrateur.",
          "La documentation et le README sont en chinois ; la page de comparaison indique que la prise en charge multilingue n’est pas incluse dans l’édition open source.",
          "La licence AGPL-3.0 impose d’offrir le code source d’une version modifiée aux utilisateurs d’un service réseau.",
          "Vérifiez vos droits avant d’indexer des documents contenant des données personnelles de tiers."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWiki face aux alternatives",
        "content": [
          "Ces outils créent aussi un wiki ou une base de connaissances."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "PandaWiki",
            "À choisir si": "Vous voulez un site public de documentation ou de FAQ avec questions-réponses IA et canaux de bots de chat",
            "Prix": "Édition gratuite ; Commercial 5 000 CNY par an"
          },
          {
            "Outil": "[Docmost](/fr/power-local-llm/docmost-review)",
            "À choisir si": "Vous voulez un wiki d’équipe avec édition en temps réel et diagrammes",
            "Prix": "Édition open source gratuite ; offres payantes"
          },
          {
            "Outil": "[MaxKB](/fr/power-local-llm/maxkb-review)",
            "À choisir si": "Vous voulez une plateforme de connaissances avec éditeur visuel de flux",
            "Prix": "Édition communautaire gratuite"
          },
          {
            "Outil": "[WeKnora](/fr/power-local-llm/weknora-review)",
            "À choisir si": "Vous voulez des réponses citées sur vos documents avec agents et wiki",
            "Prix": "Gratuit, auto-hébergé"
          },
          {
            "Outil": "[Onyx](/fr/power-local-llm/onyx-review)",
            "À choisir si": "Vous voulez recherche et chat sur les outils de l’entreprise",
            "Prix": "Édition communautaire gratuite"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "PandaWiki est-il gratuit ?",
            "a": "L’édition open source est gratuite sous AGPL-3.0 avec les limites ci-dessus. La page des éditions indique l’édition Commercial à 5 000 CNY par an et propose Professional et Enterprise sur demande."
          },
          {
            "q": "Fonctionne-t-il sous Windows ou macOS ?",
            "a": "Le guide d’installation demande un système Linux et celui des modèles locaux précise que PandaWiki ne se déploie que sous Linux. Aucun installateur pour macOS ou Windows n’a été trouvé."
          },
          {
            "q": "PandaWiki envoie-t-il des données à son développeur ?",
            "a": "Le code source contient un client de télémétrie qui signale des compteurs d’installation et d’usage à baizhi.cloud. Les champs lus sont des compteurs et des identifiants ; aucun réglage pour le désactiver n’a été trouvé."
          },
          {
            "q": "Peut-il répondre uniquement avec des modèles locaux ?",
            "a": "Oui, en mode manuel avec Ollama, Xinference ou GPUStack. Les modèles d’embedding et de reclassement se configurent séparément, et Ollama ne peut pas fournir celui de reclassement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "PandaWiki convient aux équipes à l’aise avec Linux et Docker, capables de lire une documentation en chinois, qui veulent un wiki public de documentation ou de FAQ avec réponses IA et canaux de bots de chat.",
          "Les réserves : le démarrage rapide recommandé utilise un service de modèles cloud, un rapport d’usage part vers l’éditeur, l’édition gratuite est petite et exclut le serveur MCP, l’API et le SSO, il ne tourne que sous Linux et la documentation est en chinois."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README, licence et démarrage rapide.",
          "[Documentation](https://pandawiki.docs.baizhi.cloud) — documentation du produit.",
          "[Installation](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — prérequis et étapes d’installation.",
          "[Comparatif des éditions](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — limites et prix.",
          "[Modèles locaux](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama, Xinference et GPUStack.",
          "[Code de télémétrie](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — le rapport d’usage.",
          "[Versions](https://github.com/chaitin/PandaWiki/releases) — version 3.87.9."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Docmost](/fr/power-local-llm/docmost-review) — un wiki d’équipe auto-hébergé.",
          "[Test de MaxKB](/fr/power-local-llm/maxkb-review) — une autre plateforme de connaissances venue de Chine.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/pandawiki-review-hero-ja.webp",
    "title": "PandaWikiレビュー：Linuxで自前運用するオープンソースのAI Wiki・ナレッジベース",
    "seoTitle": "PandaWikiレビュー：Ollama対応のセルフホストAI Wiki",
    "intro": "PandaWikiは北京のChaitin Techが公開するオープンソースのWiki・ナレッジベース構築ツールで、Linuxサーバーで運用するサイトにAIによる執筆、質問応答、検索を加えます。Ollama経由でローカルモデルをつなげられますが、推奨のクイックスタートはクラウドのモデルサービスを使います。このレビューでは、導入方法、ローカルモデル、外部に送られるデータ、無料版の制限、比較対象を整理します。",
    "metaDescription": "PandaWikiはLinuxサーバー向けのAGPL-3.0のAI Wikiです。Ollamaでローカルモデル、クラウド前提のクイックスタート、利用状況の送信、無料版の制限を確認しました。",
    "twitterDescription": "PandaWikiレビュー：Linux向けセルフホストAI Wiki。Ollamaでローカルモデル、開発元へ利用状況を送信。情報源は確認済み、実機検証は未実施です。",
    "audience": "自前のLinuxサーバーでAI回答付きのドキュメントやFAQのWikiを運用したく、何がローカルに残るか、無料版に何が足りないかを知りたいチーム向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "pandawiki レビュー",
      "pandawiki ollama",
      "pandawiki セルフホスト",
      "オープンソース ai wiki",
      "ai ナレッジベース セルフホスト"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PandaWikiはChaitinが公開するオープンソースのAI Wiki・ナレッジベース構築ツールで、自前のLinuxサーバーに導入します。Ollamaでローカルモデルを使えますが、推奨のクイックスタートはクラウドのモデルサービスです。** モデルは同梱されず、ソースコードには開発元のサーバーへ送る利用状況レポートが含まれます。このレビューはリポジトリと公式ドキュメントに基づき、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "PandaWikiはクラウドサービスなしで動かせますか。",
        "answer": "原則として動かせます。ドキュメントは、手動モードでのローカルモデル（Ollama、Xinference、GPUStack）の接続とイントラネットへの導入を説明しています。一方、クイックスタートはBaizhi Cloudのモデルサービスを案内しています。Ollamaでは再ランキングモデルを使えません。",
        "bullets": [
          "AGPL-3.0のオープンソース版は無料で、Wikiサイト1つ、Wikiごとに文書300件、管理者1人までです。",
          "Linux専用で、Docker 20.10.14以上が必要です。ガイドの推奨はCPU 2コア、RAM 4 GB、ディスク40 GBです。",
          "組み込みのレポートがインストールと利用の件数をbaizhi.cloudへ送ります。無効にする設定は見つかりませんでした。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "PandaWikiの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "ローカルモデルの接続",
        "anchor": "local-setup"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PandaWikiは、AIによる執筆、質問応答、検索を備え、Linuxサーバーで運用するオープンソースのWiki・ナレッジベース構築ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "文書を書くか取り込み、Wikiサイトとして公開すると、訪問者やチャットボットの質問にAIがその文書から答えます。"
          }
        ],
        "items": [
          "MarkdownとHTMLのエディター、Word・PDF・Markdownへの書き出し、URL・サイトマップ・RSS・ファイルからの取り込みに対応します。",
          "Webウィジェットと、DingTalk・Feishu・WeCom・Discord向けのチャットボットを備えます。",
          "無料版はWikiサイト1つ、Wikiごとに文書300件、管理者1人までで、MCPサーバー、質問応答ボットAPI、SSOは含まれません。",
          "バージョン3.87.9は2026年12月2日に公開されました。",
          "READMEとドキュメントは中国語で、英語のドキュメントは見つかりませんでした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PandaWikiの入手",
        "content": [
          "**Docker 20.10.14以上のLinuxサーバーでインストールスクリプトをrootで実行します。終了時にコンソールのアドレスと管理者パスワードが表示されます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイトとドキュメント",
            "リンク": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのPandaWiki](https://github.com/chaitin/PandaWiki)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[PandaWikiのインストール](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "項目": "エディション比較",
            "リンク": "[オープンソース・Professional・Commercial・Enterprise](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "項目": "ホスティング版",
            "リンク": "[Baizhi CloudのAIナレッジベース](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "READMEのコマンドは`bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`です。`-k`はTLS証明書の検証を無効にするため、rootで実行する前にスクリプトをダウンロードして内容を確認してください。macOSやWindows用のインストーラーはありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "PandaWiki"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "PandaWiki": "3.87.9（最新の安定版）"
          },
          {
            "項目": "最終更新",
            "PandaWiki": "2026年12月15日"
          },
          {
            "項目": "ライセンス",
            "PandaWiki": "AGPL-3.0（オープンソース版）"
          },
          {
            "項目": "プラットフォーム",
            "PandaWiki": "DockerとDocker ComposeのあるLinuxサーバー"
          },
          {
            "項目": "ローカルモデル",
            "PandaWiki": "Ollama、Xinference、GPUStack（手動モード）"
          },
          {
            "項目": "価格",
            "PandaWiki": "オープンソース版は無料。Commercial版は年額5,000人民元"
          },
          {
            "項目": "開発元",
            "PandaWiki": "Chaitin Tech（北京）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "PandaWikiの主な機能",
        "content": [
          "**PandaWikiは、文書をAIによる執筆・質問応答・検索付きの公開または社内向けWikiサイトにします。** 管理コンソールでナレッジベースを管理すると、それぞれに訪問者が読んで質問できるWikiサイトができます。",
          "文書はMarkdownまたはHTMLのエディターで書き、Word、PDF、Markdownに書き出せます。WebページのURL、サイトマップ、RSSフィード、オフラインのファイルから取り込むこともできます。",
          "回答は、他のWebサイトに置くウィジェットや、DingTalk、Feishu、WeCom、Discord向けのボット経由で届けられます。",
          "エディション比較では、Professional版は公開Wiki向け、Commercial版は社内Wiki向けとされています。MCPサーバーと質問応答ボットAPIはCommercial版から、Enterprise版は制限を外します。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルモデルの接続",
        "content": [
          "**システム設定で手動設定を選び、Ollama、Xinference、GPUStackのサーバーのアドレスを入力します。** ローカルモデルのガイドに、手順とモデル種別ごとのcurlでの確認方法があります。"
        ],
        "columns": [
          "手順",
          "ガイドの内容"
        ],
        "rows": [
          {
            "手順": "プラットフォーム",
            "ガイドの内容": "ガイドによると、PandaWikiの導入はLinuxのみです"
          },
          {
            "手順": "待ち受けアドレス",
            "ガイドの内容": "モデルサーバーを`0.0.0.0`で待ち受けさせます（Ollamaは`OLLAMA_HOST=0.0.0.0:11434`）。PandaWikiから届くようにするためです"
          },
          {
            "手順": "既定のポート",
            "ガイドの内容": "Ollama 11434、Xinference 9997、GPUStack 80"
          },
          {
            "手順": "モデルの種類",
            "ガイドの内容": "チャット、埋め込み、再ランキングのモデルは別々に設定します。Ollamaは再ランキングに非対応のため、埋め込みでは提供元に「その他」を選びます"
          },
          {
            "手順": "事前確認",
            "ガイドの内容": "保存前に`/v1/models`、`/v1/chat/completions`、`/v1/embeddings`、`/v1/rerank`をcurlで試します"
          },
          {
            "手順": "オフライン",
            "ガイドの内容": "別のイントラネット向けガイドでは、接続できる機器でDockerイメージを書き出します。モデルはオフライン環境に用意しておく必要があります"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**セルフホストのPandaWikiは文書を自分のサーバーに置きますが、推奨のモデル設定と組み込みの利用状況レポートはどちらもBaizhi Cloudが関わります。** PromptQuorumは通信を記録していません。"
        ],
        "items": [
          "READMEはクイックスタートにBaizhi Cloudのモデルサービスを勧めています。これを使うと、質問と文書の一部がそのクラウドサービスに送られます。ローカルのエンドポイントを使う手動モードなら避けられます。",
          "2026年12月22日に確認したソースコードでは、ファイル`backend/telemetry/client.go`が、起動時、1時間ごと（バージョン、マシンID、ナレッジベース数）、1日1回（文書数、チャネル別の会話数、MCP呼び出し数、モデル設定モード、管理者のログインの有無）に`https://baizhi.cloud/api/public/data/report`へ送信します。",
          "確認できた項目は件数と識別子で、文書の本文ではありません。確認したコードとドキュメントには、このレポートを無効にする設定は見つかりませんでした。",
          "無料版には、管理者の権限管理、AIプロンプトのカスタマイズ、訪問者の権限管理、SSOがなく、Wikiサイト1つ、Wikiごとに文書300件、管理者1人という制限があります。",
          "ドキュメントとREADMEは中国語で、比較ページでは多言語対応がオープンソース版に含まれないと記されています。",
          "AGPL-3.0では、変更した版のソースをネットワークサービスの利用者に提供する必要があります。",
          "第三者の個人データを含む文書をインデックスする前に、権利を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWikiと代替ツールの比較",
        "content": [
          "次のツールもWikiやナレッジベースを作れます。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "価格"
        ],
        "rows": [
          {
            "ツール": "PandaWiki",
            "選ぶ場面": "AI回答とチャットボット連携を備えた公開ドキュメントやFAQサイトを作りたい",
            "価格": "無料版あり。Commercial版は年額5,000人民元"
          },
          {
            "ツール": "[Docmost](/ja/power-local-llm/docmost-review)",
            "選ぶ場面": "リアルタイム編集と図表を備えたチームWikiがほしい",
            "価格": "オープンソース版は無料。有料プランあり"
          },
          {
            "ツール": "[MaxKB](/ja/power-local-llm/maxkb-review)",
            "選ぶ場面": "ビジュアルなワークフロー構築機能付きのナレッジ基盤がほしい",
            "価格": "コミュニティ版は無料"
          },
          {
            "ツール": "[WeKnora](/ja/power-local-llm/weknora-review)",
            "選ぶ場面": "出典付きの文書回答にエージェントとWikiを加えたい",
            "価格": "無料（セルフホスト）"
          },
          {
            "ツール": "[Onyx](/ja/power-local-llm/onyx-review)",
            "選ぶ場面": "社内ツールを横断した検索とチャットがほしい",
            "価格": "コミュニティ版は無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "PandaWikiは無料ですか。",
            "a": "オープンソース版はAGPL-3.0で、上記の制限付きで無料です。エディションのページにはCommercial版が年額5,000人民元と載っており、ProfessionalとEnterpriseは問い合わせ制です。"
          },
          {
            "q": "WindowsやmacOSで動きますか。",
            "a": "インストールガイドはLinuxを求めており、ローカルモデルのガイドもPandaWikiの導入はLinuxのみと述べています。macOSやWindows用のインストーラーは見つかりませんでした。"
          },
          {
            "q": "PandaWikiは開発元にデータを送りますか。",
            "a": "ソースコードには、インストールと利用の件数をbaizhi.cloudへ報告するテレメトリのクライアントがあります。確認できた項目は件数と識別子で、無効にする設定は見つかりませんでした。"
          },
          {
            "q": "ローカルモデルだけで回答できますか。",
            "a": "はい、手動モードでOllama、Xinference、GPUStackを使えば可能です。埋め込みと再ランキングのモデルは別々に設定し、Ollamaは再ランキングモデルを提供できません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "PandaWikiは、LinuxとDockerに慣れていて、中国語のドキュメントを読め、AI回答とチャットボット連携のある公開ドキュメントやFAQのWikiがほしいチームに向きます。",
          "注意点は、推奨のクイックスタートがクラウドのモデルサービスを使うこと、利用状況レポートが開発元へ送られること、無料版が小さくMCPサーバー・API・SSOがないこと、Linux専用であること、ドキュメントが中国語であることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README、ライセンス、クイックスタート。",
          "[ドキュメント](https://pandawiki.docs.baizhi.cloud) — 製品ドキュメント。",
          "[インストール](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — 要件と導入手順。",
          "[エディション比較](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — 制限と価格。",
          "[ローカルモデル](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama、Xinference、GPUStack。",
          "[テレメトリのソース](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — 利用状況レポート。",
          "[リリース](https://github.com/chaitin/PandaWiki/releases) — バージョン3.87.9。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Docmostレビュー](/ja/power-local-llm/docmost-review) — セルフホスト型のチームWiki。",
          "[MaxKBレビュー](/ja/power-local-llm/maxkb-review) — 中国発のもう1つのナレッジ基盤。",
          "[ローカルAIアプリ一覧](/ja/directory) — 他のローカルAIツール。"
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
    "heroImage": "/images/pandawiki-review-hero-zh.webp",
    "title": "PandaWiki 评测：可部署在 Linux 上的开源 AI Wiki 与知识库",
    "seoTitle": "PandaWiki 评测：支持 Ollama 的自托管 AI Wiki",
    "intro": "PandaWiki 是北京长亭科技开源的 Wiki 与知识库搭建系统，为你部署在 Linux 服务器上的站点增加 AI 创作、问答和搜索。可通过 Ollama 接入本地模型，但推荐的快速上手使用云端模型服务。本评测涵盖安装、本地模型、哪些数据会联网、免费版的限制，以及可比较的替代方案。",
    "metaDescription": "PandaWiki 是适用于 Linux 服务器的 AGPL-3.0 开源 AI Wiki 与知识库。本文介绍 Ollama 本地模型、云端优先的快速上手、使用数据上报和免费版限制。",
    "twitterDescription": "PandaWiki 评测：Linux 自托管的 AI Wiki 与知识库；可通过 Ollama 用本地模型，会向开发商上报使用数据。已核对来源，未做实测。",
    "audience": "希望在自己的 Linux 服务器上搭建带 AI 回答的文档或 FAQ Wiki，并想弄清哪些数据留在本地、免费版缺什么的团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "pandawiki 评测",
      "pandawiki ollama",
      "pandawiki 自托管",
      "开源 ai wiki",
      "ai 知识库 自托管"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PandaWiki 是长亭科技开源的 AI Wiki 与知识库搭建系统，部署在你自己的 Linux 服务器上；可通过 Ollama 使用本地模型，但推荐的快速上手使用云端模型服务。** 它不内置模型，源码中包含向开发商服务器上报使用数据的功能。本评测依据代码仓库和官方文档，未做实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "PandaWiki 能不依赖云服务运行吗？",
        "answer": "原则上可以。文档介绍了在手动模式下接入本地模型（Ollama、Xinference、GPUStack）以及在内网中安装；而快速上手则指向百智云的模型服务。Ollama 无法提供重排序模型。",
        "bullets": [
          "AGPL-3.0 开源版免费，限 1 个 Wiki 站点、每个 Wiki 300 篇文档、1 名管理员。",
          "仅支持 Linux，需要 Docker 20.10.14 或更高版本；指南推荐 2 核 CPU、4 GB 内存和 40 GB 磁盘。",
          "内置的上报功能会把安装和使用的计数发送到 baizhi.cloud；未发现关闭它的开关。"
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
        "label": "获取 PandaWiki",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "接入本地模型",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
            "text": "PandaWiki 是开源的 Wiki 与知识库搭建系统，带有 AI 创作、问答和搜索，部署在 Linux 服务器上。"
          },
          {
            "type": "plain-terms",
            "text": "你撰写或导入文档，发布成 Wiki 站点，访客或聊天机器人提问后，AI 会依据这些文档作答。"
          }
        ],
        "items": [
          "支持 Markdown 和 HTML 编辑器，可导出为 Word、PDF 和 Markdown，可从网址、站点地图、RSS 和文件导入。",
          "提供网页挂件，以及钉钉、飞书、企业微信和 Discord 聊天机器人。",
          "免费版限 1 个 Wiki 站点、每个 Wiki 300 篇文档、1 名管理员，不含 MCP 服务器、问答机器人 API 和 SSO。",
          "3.87.9 版发布于 2026年12月2日。",
          "README 和文档均为中文，未找到英文文档。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 PandaWiki",
        "content": [
          "**在装有 Docker 20.10.14 或更高版本的 Linux 服务器上以 root 身份运行安装脚本；结束时会打印控制台地址和管理员密码。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网与文档",
            "链接": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 PandaWiki](https://github.com/chaitin/PandaWiki)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装 PandaWiki](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "项目": "版本对比",
            "链接": "[开源版、专业版、商业版、企业版](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "项目": "托管选项",
            "链接": "[百智云 AI 知识库](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "README 中的命令是 `bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`。其中的 `-k` 会关闭 TLS 证书校验，因此以 root 运行前请先下载并阅读脚本。没有 macOS 或 Windows 安装包。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "PandaWiki"
        ],
        "rows": [
          {
            "属性": "版本",
            "PandaWiki": "3.87.9（最新稳定版）"
          },
          {
            "属性": "最近更新",
            "PandaWiki": "2026年12月15日"
          },
          {
            "属性": "许可证",
            "PandaWiki": "AGPL-3.0（开源版）"
          },
          {
            "属性": "平台",
            "PandaWiki": "装有 Docker 和 Docker Compose 的 Linux 服务器"
          },
          {
            "属性": "本地模型",
            "PandaWiki": "Ollama、Xinference、GPUStack（手动模式）"
          },
          {
            "属性": "价格",
            "PandaWiki": "开源版免费；商业版 5,000 元/年"
          },
          {
            "属性": "开发商",
            "PandaWiki": "长亭科技（北京）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "PandaWiki 的功能",
        "content": [
          "**PandaWiki 把文档变成带 AI 创作、问答和搜索的公开或内部 Wiki 站点。** 你在管理控制台中管理知识库，每个知识库都有自己的 Wiki 站点，访客可以阅读并提问。",
          "文档在 Markdown 或 HTML 编辑器中撰写，可导出为 Word、PDF 或 Markdown；内容也可从网页网址、站点地图、RSS 订阅或离线文件导入。",
          "回答可通过挂在其他网站上的挂件，或钉钉、飞书、企业微信和 Discord 机器人送达用户。",
          "版本对比把专业版定位为公开 Wiki，商业版定位为内部 Wiki。MCP 服务器和问答机器人 API 从商业版开始提供，企业版则解除限制。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "接入本地模型",
        "content": [
          "**在系统配置中选择手动配置，并填入你的 Ollama、Xinference 或 GPUStack 服务器地址。** 本地模型指南给出了步骤，以及针对每种模型类型的 curl 检查方法。"
        ],
        "columns": [
          "步骤",
          "指南内容"
        ],
        "rows": [
          {
            "步骤": "平台",
            "指南内容": "指南说明 PandaWiki 仅支持在 Linux 上部署"
          },
          {
            "步骤": "监听地址",
            "指南内容": "让模型服务器监听 `0.0.0.0`（Ollama 为 `OLLAMA_HOST=0.0.0.0:11434`），PandaWiki 才能访问到"
          },
          {
            "步骤": "默认端口",
            "指南内容": "Ollama 11434，Xinference 9997，GPUStack 80"
          },
          {
            "步骤": "模型类型",
            "指南内容": "对话、向量和重排序模型分别设置；Ollama 不支持重排序模型，配置向量模型时请把供应商选为“其他”"
          },
          {
            "步骤": "先检查",
            "指南内容": "保存前用 curl 测试 `/v1/models`、`/v1/chat/completions`、`/v1/embeddings` 和 `/v1/rerank`"
          },
          {
            "步骤": "离线",
            "指南内容": "另有内网安装指南，在联网机器上导出 Docker 镜像；模型需已在离线环境中备好"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**自托管的 PandaWiki 把文档留在你的服务器上，但推荐的模型配置和内置的使用数据上报都涉及百智云。** PromptQuorum 没有抓取过网络流量。"
        ],
        "items": [
          "README 推荐使用百智云的模型服务快速上手；使用它时，问题和文档片段会发送到该云服务。使用本地端点的手动模式可避免这一点。",
          "在 2026年12月22日 查看的源码中，文件 `backend/telemetry/client.go` 会在启动时、每小时（版本、机器 ID、知识库数量）以及每天一次（文档数量、各渠道对话数量、MCP 调用次数、模型配置模式、管理员是否登录）向 `https://baizhi.cloud/api/public/data/report` 发送数据。",
          "所读到的字段是计数和标识符，不含文档正文。在所读代码和文档中没有找到关闭该上报的设置。",
          "免费版没有管理员权限分级、自定义 AI 提示词、访客权限控制和 SSO，并限 1 个 Wiki 站点、每个 Wiki 300 篇文档、1 名管理员。",
          "文档和 README 为中文；对比页面把多语言支持列为开源版不含的功能。",
          "AGPL-3.0 许可要求向网络服务的用户提供修改版本的源代码。",
          "在索引含有他人个人数据的文档之前，请先确认你有相应权利。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWiki 与替代方案对比",
        "content": [
          "以下工具同样可以搭建 Wiki 或知识库。"
        ],
        "columns": [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        "rows": [
          {
            "工具": "PandaWiki",
            "适合在以下情况选择": "想要带 AI 问答和聊天机器人渠道的公开文档或 FAQ 站点",
            "价格": "免费版；商业版 5,000 元/年"
          },
          {
            "工具": "[Docmost](/zh/power-local-llm/docmost-review)",
            "适合在以下情况选择": "想要支持实时协作编辑和图表的团队 Wiki",
            "价格": "开源版免费；有付费版本"
          },
          {
            "工具": "[MaxKB](/zh/power-local-llm/maxkb-review)",
            "适合在以下情况选择": "想要带可视化工作流编排的知识库平台",
            "价格": "社区版免费"
          },
          {
            "工具": "[WeKnora](/zh/power-local-llm/weknora-review)",
            "适合在以下情况选择": "想要带引用的文档问答，并配有智能体和 Wiki",
            "价格": "免费，自托管"
          },
          {
            "工具": "[Onyx](/zh/power-local-llm/onyx-review)",
            "适合在以下情况选择": "想要跨公司各类工具的搜索和聊天",
            "价格": "社区版免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "PandaWiki 免费吗？",
            "a": "开源版以 AGPL-3.0 免费提供，但有上述限制。版本页面列出商业版为 5,000 元/年，专业版和企业版需咨询。"
          },
          {
            "q": "能在 Windows 或 macOS 上运行吗？",
            "a": "安装指南要求 Linux 系统，本地模型指南也说明 PandaWiki 仅支持 Linux 部署。没有找到 macOS 或 Windows 安装包。"
          },
          {
            "q": "PandaWiki 会向开发商发送数据吗？",
            "a": "源码中有一个遥测客户端，会把安装和使用的计数上报到 baizhi.cloud。所读到的字段是计数和标识符；未找到关闭它的开关。"
          },
          {
            "q": "能只用本地模型回答吗？",
            "a": "可以，在手动模式下使用 Ollama、Xinference 或 GPUStack。向量和重排序模型需分别配置，而 Ollama 无法提供重排序模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "PandaWiki 适合熟悉 Linux 和 Docker、能阅读中文文档，并想搭建带 AI 回答和聊天机器人渠道的公开文档或 FAQ Wiki 的团队。",
          "需要注意：推荐的快速上手使用云端模型服务，使用数据会上报给开发商，免费版规模小且不含 MCP 服务器、API 和 SSO，仅支持 Linux，文档为中文。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README、许可证和快速上手。",
          "[文档](https://pandawiki.docs.baizhi.cloud) — 产品文档。",
          "[安装](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — 环境要求和安装步骤。",
          "[版本对比](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — 限制与价格。",
          "[本地模型](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama、Xinference 和 GPUStack。",
          "[遥测源码](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — 使用数据上报。",
          "[发布页](https://github.com/chaitin/PandaWiki/releases) — 3.87.9 版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Docmost 评测](/zh/power-local-llm/docmost-review) — 可自托管的团队 Wiki。",
          "[MaxKB 评测](/zh/power-local-llm/maxkb-review) — 另一个来自中国的知识库平台。",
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
    "heroImage": "/images/pandawiki-review-hero-pt.webp",
    "title": "Análise do PandaWiki: wiki e base de conhecimento com IA no seu servidor Linux",
    "seoTitle": "Análise do PandaWiki: wiki com IA auto-hospedado",
    "intro": "O PandaWiki é um construtor de wikis e bases de conhecimento de código aberto da Chaitin Tech, em Pequim, que acrescenta escrita, perguntas e busca com IA a um site hospedado por você em um servidor Linux. É possível conectar modelos locais pelo Ollama, mas o início rápido recomendado usa um serviço de modelos na nuvem. Esta análise cobre a instalação, os modelos locais, o que vai para a internet, os limites da edição gratuita e as alternativas.",
    "metaDescription": "O PandaWiki é um wiki com IA AGPL-3.0 para servidores Linux. Modelos locais com Ollama, início na nuvem, relatórios de uso e limites da edição gratuita.",
    "twitterDescription": "Análise do PandaWiki: wiki com IA auto-hospedado para Linux; modelos locais com Ollama, relatórios de uso ao fabricante. Fontes conferidas, sem testes próprios.",
    "audience": "Equipes que querem um wiki de documentação ou FAQ com respostas de IA no próprio servidor Linux e precisam saber o que fica local e o que falta na edição gratuita.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "análise pandawiki",
      "pandawiki ollama",
      "pandawiki auto-hospedado",
      "wiki ia código aberto",
      "base de conhecimento ia auto-hospedada"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O PandaWiki é um construtor de wikis e bases de conhecimento com IA de código aberto, da Chaitin, que você instala no seu próprio servidor Linux; os modelos locais funcionam com o Ollama, mas o início rápido recomendado usa um serviço de modelos na nuvem.** Nenhum modelo vem incluído, e o código-fonte contém um relatório de uso enviado aos servidores do fabricante. Esta análise se baseia no repositório e na documentação, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O PandaWiki funciona sem serviços na nuvem?",
        "answer": "Em princípio, sim. A documentação descreve como conectar modelos locais (Ollama, Xinference, GPUStack) no modo manual e uma instalação em intranet; já o início rápido aponta para o serviço de modelos da Baizhi Cloud. O Ollama não consegue fornecer o modelo de reclassificação.",
        "bullets": [
          "Edição de código aberto AGPL-3.0, gratuita, limitada a 1 site wiki, 300 documentos por wiki e 1 administrador.",
          "Somente Linux, com Docker 20.10.14 ou superior; o guia recomenda 2 núcleos de CPU, 4 GB de RAM e 40 GB de disco.",
          "Um relatório embutido envia contagens de instalação e uso para baizhi.cloud; não foi encontrada uma opção para desativá-lo."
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
        "label": "Obter o PandaWiki",
        "anchor": "get-it"
      },
      {
        "label": "Em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "Configurar modelos locais",
        "anchor": "local-setup"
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O PandaWiki é um construtor de wikis e bases de conhecimento de código aberto, com escrita, perguntas e busca com IA, que você hospeda em um servidor Linux."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve ou importa documentos, publica como um site wiki, e visitantes ou bots de chat fazem perguntas que a IA responde com base nesses documentos."
          }
        ],
        "items": [
          "Editor Markdown e HTML, exportação para Word, PDF e Markdown, importação de URLs, sitemaps, RSS e arquivos.",
          "Widget web e bots de chat para DingTalk, Feishu, WeCom e Discord.",
          "A edição gratuita permite 1 site wiki, 300 documentos por wiki e 1 administrador; servidor MCP, API do bot de perguntas e SSO não estão incluídos.",
          "A versão 3.87.9 foi lançada em 2 de dezembro de 2026.",
          "O README e a documentação estão em chinês; não foi encontrada documentação em inglês."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o PandaWiki",
        "content": [
          "**Execute o script de instalação como root em um servidor Linux com Docker 20.10.14 ou superior; ao terminar, ele mostra o endereço do console e a senha do administrador.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site e documentação",
            "Link": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[PandaWiki no GitHub](https://github.com/chaitin/PandaWiki)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Instalar o PandaWiki](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "Item": "Comparação de edições",
            "Link": "[Código aberto, Professional, Commercial, Enterprise](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "Item": "Opção hospedada",
            "Link": "[Base de conhecimento com IA da Baizhi Cloud](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "O comando do README é `bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`. A opção `-k` desativa a verificação do certificado TLS; por isso, baixe e leia o script antes de executá-lo como root. Não há instalador para macOS ou Windows."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Em resumo",
        "columns": [
          "Atributo",
          "PandaWiki"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "PandaWiki": "3.87.9 (última estável)"
          },
          {
            "Atributo": "Última atualização",
            "PandaWiki": "15 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "PandaWiki": "AGPL-3.0 (edição de código aberto)"
          },
          {
            "Atributo": "Plataforma",
            "PandaWiki": "Servidor Linux com Docker e Docker Compose"
          },
          {
            "Atributo": "Modelos locais",
            "PandaWiki": "Ollama, Xinference, GPUStack (modo manual)"
          },
          {
            "Atributo": "Preço",
            "PandaWiki": "Edição de código aberto gratuita; edição Commercial 5.000 CNY por ano"
          },
          {
            "Atributo": "Responsável",
            "PandaWiki": "Chaitin Tech, Pequim"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "O que o PandaWiki faz",
        "content": [
          "**O PandaWiki transforma documentos em um site wiki público ou interno com escrita, perguntas e busca com IA.** Você gerencia as bases de conhecimento em um console de administração, e cada uma ganha seu próprio site wiki que os visitantes podem ler e consultar.",
          "Os documentos são escritos em um editor Markdown ou HTML e exportados para Word, PDF ou Markdown. Também é possível importar conteúdo da URL de uma página, de um sitemap, de um feed RSS ou de arquivos offline.",
          "As respostas chegam às pessoas por um widget em outro site ou por bots para DingTalk, Feishu, WeCom e Discord.",
          "A comparação de edições posiciona a edição Professional para wikis públicos e a Commercial para wikis internos. O servidor MCP e a API do bot de perguntas começam na edição Commercial, e a Enterprise remove os limites."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Conectar modelos locais",
        "content": [
          "**Escolha a configuração manual nas configurações do sistema e informe o endereço do seu servidor Ollama, Xinference ou GPUStack.** O guia de modelos locais traz os passos e um teste com curl para cada tipo de modelo."
        ],
        "columns": [
          "Passo",
          "O que o guia diz"
        ],
        "rows": [
          {
            "Passo": "Plataforma",
            "O que o guia diz": "O guia afirma que o PandaWiki só é implantado em Linux"
          },
          {
            "Passo": "Endereço de escuta",
            "O que o guia diz": "Configure o servidor de modelos para escutar em `0.0.0.0` (no Ollama, `OLLAMA_HOST=0.0.0.0:11434`) para que o PandaWiki o alcance"
          },
          {
            "Passo": "Portas padrão",
            "O que o guia diz": "Ollama 11434, Xinference 9997, GPUStack 80"
          },
          {
            "Passo": "Tipos de modelo",
            "O que o guia diz": "Modelos de chat, de embeddings e de reclassificação são configurados separadamente; o Ollama não oferece reclassificação, então para embeddings escolha «Outro» como provedor"
          },
          {
            "Passo": "Verificar antes",
            "O que o guia diz": "Teste `/v1/models`, `/v1/chat/completions`, `/v1/embeddings` e `/v1/rerank` com curl antes de salvar"
          },
          {
            "Passo": "Offline",
            "O que o guia diz": "Outro guia, para intranet, exporta as imagens Docker em uma máquina conectada; os modelos já precisam existir offline"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Um PandaWiki auto-hospedado mantém os documentos no seu servidor, mas a configuração de modelos recomendada e um relatório de uso embutido envolvem a Baizhi Cloud.** A PromptQuorum não capturou o tráfego."
        ],
        "items": [
          "O README recomenda o serviço de modelos da Baizhi Cloud para começar; com ele, perguntas e trechos de documentos vão para esse serviço na nuvem. O modo manual com um endpoint local evita isso.",
          "No código-fonte lido em 22 de dezembro de 2026, o arquivo `backend/telemetry/client.go` envia dados para `https://baizhi.cloud/api/public/data/report` na inicialização, a cada hora (versão, ID da máquina, número de bases de conhecimento) e uma vez por dia (número de documentos, conversas por canal, chamadas MCP, modo de configuração do modelo e se um administrador fez login).",
          "Os campos lidos são contagens e identificadores, não texto de documentos. No código e na documentação lidos, não foi encontrada uma configuração para desativar o relatório.",
          "A edição gratuita não tem controle de permissões de administradores, prompt de IA personalizado, controle de permissões de visitantes nem SSO, e seus limites são 1 site wiki, 300 documentos por wiki e 1 administrador.",
          "A documentação e o README estão em chinês; a página de comparação lista o suporte a vários idiomas como não incluído na edição de código aberto.",
          "A licença AGPL-3.0 exige oferecer o código-fonte de uma versão modificada aos usuários de um serviço em rede.",
          "Verifique seus direitos antes de indexar documentos que contenham dados pessoais de terceiros."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWiki e as alternativas",
        "content": [
          "Estas ferramentas também criam um wiki ou uma base de conhecimento."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "PandaWiki",
            "Escolha se": "Você quer um site público de documentação ou FAQ com perguntas à IA e canais de bots de chat",
            "Preço": "Edição gratuita; Commercial 5.000 CNY por ano"
          },
          {
            "Ferramenta": "[Docmost](/pt/power-local-llm/docmost-review)",
            "Escolha se": "Você quer um wiki de equipe com edição em tempo real e diagramas",
            "Preço": "Edição de código aberto gratuita; planos pagos"
          },
          {
            "Ferramenta": "[MaxKB](/pt/power-local-llm/maxkb-review)",
            "Escolha se": "Você quer uma plataforma de conhecimento com construtor visual de fluxos",
            "Preço": "Edição comunitária gratuita"
          },
          {
            "Ferramenta": "[WeKnora](/pt/power-local-llm/weknora-review)",
            "Escolha se": "Você quer respostas citadas sobre documentos com agentes e wiki",
            "Preço": "Grátis, auto-hospedado"
          },
          {
            "Ferramenta": "[Onyx](/pt/power-local-llm/onyx-review)",
            "Escolha se": "Você quer busca e chat nas ferramentas da empresa",
            "Preço": "Edição comunitária gratuita"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O PandaWiki é gratuito?",
            "a": "A edição de código aberto é gratuita sob a AGPL-3.0, com os limites acima. A página de edições lista a Commercial a 5.000 CNY por ano e oferece Professional e Enterprise sob consulta."
          },
          {
            "q": "Funciona no Windows ou no macOS?",
            "a": "O guia de instalação pede um sistema Linux e o de modelos locais diz que o PandaWiki só é implantado em Linux. Não foi encontrado instalador para macOS ou Windows."
          },
          {
            "q": "O PandaWiki envia dados ao desenvolvedor?",
            "a": "O código-fonte contém um cliente de telemetria que informa contagens de instalação e uso a baizhi.cloud. Os campos lidos são contagens e identificadores; não foi encontrada uma opção para desativá-lo."
          },
          {
            "q": "Ele pode responder só com modelos locais?",
            "a": "Sim, no modo manual com Ollama, Xinference ou GPUStack. Os modelos de embeddings e de reclassificação são configurados separadamente, e o Ollama não consegue fornecer o de reclassificação."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O PandaWiki combina com equipes à vontade com Linux e Docker, que leem documentação em chinês e querem um wiki público de documentação ou FAQ com respostas de IA e canais de bots de chat.",
          "As ressalvas: o início rápido recomendado usa um serviço de modelos na nuvem, um relatório de uso vai para o fabricante, a edição gratuita é pequena e deixa de fora o servidor MCP, a API e o SSO, só roda em Linux e a documentação está em chinês."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README, licença e início rápido.",
          "[Documentação](https://pandawiki.docs.baizhi.cloud) — documentação do produto.",
          "[Instalação](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — requisitos e passos de instalação.",
          "[Comparação de edições](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — limites e preço.",
          "[Modelos locais](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama, Xinference e GPUStack.",
          "[Código de telemetria](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — o relatório de uso.",
          "[Versões](https://github.com/chaitin/PandaWiki/releases) — versão 3.87.9."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Docmost](/pt/power-local-llm/docmost-review) — um wiki de equipe auto-hospedado.",
          "[Análise do MaxKB](/pt/power-local-llm/maxkb-review) — outra plataforma de conhecimento da China.",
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
    "heroImage": "/images/pandawiki-review-hero-ar.webp",
    "title": "مراجعة PandaWiki: ويكي وقاعدة معرفة مفتوحة المصدر بالذكاء الاصطناعي على خادم لينكس",
    "seoTitle": "مراجعة PandaWiki: ويكي ذكاء اصطناعي ذاتي الاستضافة",
    "intro": "PandaWiki أداة مفتوحة المصدر من Chaitin Tech في بكين لبناء الويكي وقواعد المعرفة، تضيف الكتابة والأسئلة والبحث بالذكاء الاصطناعي إلى موقع تستضيفه على خادم لينكس. يمكن ربط نماذج محلية عبر Ollama، لكن البدء السريع الموصى به يستخدم خدمة نماذج سحابية. تغطي هذه المراجعة التثبيت والنماذج المحلية وما يخرج إلى الإنترنت وحدود النسخة المجانية وما يمكن مقارنته به.",
    "metaDescription": "PandaWiki ويكي بالذكاء الاصطناعي برخصة AGPL-3.0 لخوادم لينكس. نماذج محلية عبر Ollama وبدء سحابي وتقارير استخدام وحدود النسخة المجانية وما يلزم قبل التثبيت.",
    "twitterDescription": "مراجعة PandaWiki: ويكي بالذكاء الاصطناعي ذاتي الاستضافة للينكس؛ نماذج محلية عبر Ollama وتقارير استخدام للمطوّر. المصادر موثّقة دون اختبار عملي.",
    "audience": "للفرق التي تريد ويكي توثيق أو أسئلة شائعة بإجابات الذكاء الاصطناعي على خادم لينكس خاص بها وتحتاج إلى معرفة ما يبقى محليًا وما تفتقده النسخة المجانية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "مراجعة pandawiki",
      "pandawiki ollama",
      "pandawiki استضافة ذاتية",
      "ويكي ذكاء اصطناعي مفتوح المصدر",
      "قاعدة معرفة ذكاء اصطناعي ذاتية الاستضافة"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PandaWiki أداة مفتوحة المصدر من Chaitin لبناء ويكي وقواعد معرفة بالذكاء الاصطناعي، تثبّتها على خادم لينكس خاص بك؛ تعمل النماذج المحلية عبر Ollama، لكن البدء السريع الموصى به يستخدم خدمة نماذج سحابية.** لا تتضمن أي نموذج، ويحتوي الكود المصدري على تقرير استخدام يُرسل إلى خوادم الجهة المطوّرة. تستند هذه المراجعة إلى المستودع والوثائق، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل PandaWiki دون خدمات سحابية؟",
        "answer": "من حيث المبدأ نعم. تصف الوثائق ربط نماذج محلية (Ollama وXinference وGPUStack) في الوضع اليدوي والتثبيت داخل شبكة داخلية؛ أما البدء السريع فيشير إلى خدمة النماذج في Baizhi Cloud. ولا يستطيع Ollama توفير نموذج إعادة الترتيب.",
        "bullets": [
          "النسخة المفتوحة المصدر برخصة AGPL-3.0 مجانية ومحدودة بموقع ويكي واحد و300 مستند لكل ويكي ومشرف واحد.",
          "لينكس فقط، مع Docker بالإصدار 20.10.14 أو أحدث؛ ويوصي الدليل بنواتين للمعالج و4 غيغابايت من الذاكرة و40 غيغابايت من القرص.",
          "يرسل تقرير مدمج أعداد التثبيت والاستخدام إلى baizhi.cloud؛ ولم يُعثر على مفتاح لإيقافه."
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
        "label": "الحصول على PandaWiki",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "إعداد النماذج المحلية",
        "anchor": "local-setup"
      },
      {
        "label": "الخصوصية والقيود",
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
            "text": "PandaWiki أداة مفتوحة المصدر لبناء الويكي وقواعد المعرفة مع كتابة وأسئلة وبحث بالذكاء الاصطناعي، تستضيفها على خادم لينكس."
          },
          {
            "type": "plain-terms",
            "text": "تكتب المستندات أو تستوردها وتنشرها موقع ويكي، فيطرح الزوار أو روبوتات الدردشة أسئلة يجيب عنها الذكاء الاصطناعي من هذه المستندات."
          }
        ],
        "items": [
          "محرر Markdown وHTML، وتصدير إلى Word وPDF وMarkdown، واستيراد من الروابط وخرائط المواقع وRSS والملفات.",
          "أداة ويب وروبوتات دردشة لـ DingTalk وFeishu وWeCom وDiscord.",
          "تسمح النسخة المجانية بموقع ويكي واحد و300 مستند لكل ويكي ومشرف واحد، ولا تشمل خادم MCP وواجهة روبوت الأسئلة وSSO.",
          "صدر الإصدار 3.87.9 في 2 ديسمبر 2026.",
          "ملف README والوثائق بالصينية، ولم يُعثر على وثائق بالإنجليزية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على PandaWiki",
        "content": [
          "**شغّل سكربت التثبيت بصلاحيات root على خادم لينكس عليه Docker بالإصدار 20.10.14 أو أحدث؛ وعند الانتهاء يطبع عنوان لوحة التحكم وكلمة مرور المشرف.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع والوثائق",
            "الرابط": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "العنصر": "الكود المصدري",
            "الرابط": "[PandaWiki على GitHub](https://github.com/chaitin/PandaWiki)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[تثبيت PandaWiki](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "العنصر": "مقارنة النسخ",
            "الرابط": "[المفتوحة المصدر وProfessional وCommercial وEnterprise](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "العنصر": "خيار مُستضاف",
            "الرابط": "[قاعدة معرفة بالذكاء الاصطناعي من Baizhi Cloud](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "الأمر الوارد في README هو `bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`. الخيار `-k` يوقف التحقق من شهادة TLS، لذا نزّل السكربت واقرأه قبل تشغيله بصلاحيات root. لا يوجد مثبّت لنظامي macOS وWindows."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "PandaWiki"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "PandaWiki": "3.87.9 (أحدث إصدار مستقر)"
          },
          {
            "السمة": "آخر تحديث",
            "PandaWiki": "15 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            "PandaWiki": "AGPL-3.0 (النسخة المفتوحة المصدر)"
          },
          {
            "السمة": "المنصة",
            "PandaWiki": "خادم لينكس مع Docker وDocker Compose"
          },
          {
            "السمة": "النماذج المحلية",
            "PandaWiki": "Ollama وXinference وGPUStack (الوضع اليدوي)"
          },
          {
            "السمة": "السعر",
            "PandaWiki": "النسخة المفتوحة المصدر مجانية؛ نسخة Commercial بسعر 5000 يوان صيني سنويًا"
          },
          {
            "السمة": "الجهة المطوّرة",
            "PandaWiki": "Chaitin Tech، بكين"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "ما يفعله PandaWiki",
        "content": [
          "**يحوّل PandaWiki المستندات إلى موقع ويكي عام أو داخلي مع كتابة وأسئلة وبحث بالذكاء الاصطناعي.** تدير قواعد المعرفة في لوحة إدارة، وتحصل كل قاعدة على موقع ويكي خاص بها يستطيع الزوار قراءته وطرح الأسئلة عليه.",
          "تُكتب المستندات في محرر Markdown أو HTML ويمكن تصديرها إلى Word أو PDF أو Markdown. ويمكن أيضًا استيراد المحتوى من رابط صفحة ويب أو خريطة موقع أو خلاصة RSS أو ملفات دون اتصال.",
          "تصل الإجابات إلى الناس عبر أداة على موقع آخر أو عبر روبوتات لـ DingTalk وFeishu وWeCom وDiscord.",
          "تخصص مقارنة النسخ نسخة Professional للويكي العام ونسخة Commercial للويكي الداخلي. ويبدأ خادم MCP وواجهة روبوت الأسئلة من نسخة Commercial، وترفع نسخة Enterprise القيود."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ربط النماذج المحلية",
        "content": [
          "**اختر الإعداد اليدوي في إعدادات النظام وأدخل عنوان خادم Ollama أو Xinference أو GPUStack.** يشرح دليل النماذج المحلية الخطوات واختبار curl لكل نوع من النماذج."
        ],
        "columns": [
          "الخطوة",
          "ما يقوله الدليل"
        ],
        "rows": [
          {
            "الخطوة": "المنصة",
            "ما يقوله الدليل": "يذكر الدليل أن PandaWiki يُنشر على لينكس فقط"
          },
          {
            "الخطوة": "عنوان الاستماع",
            "ما يقوله الدليل": "اجعل خادم النماذج يستمع على `0.0.0.0` (في Ollama: `OLLAMA_HOST=0.0.0.0:11434`) ليصل إليه PandaWiki"
          },
          {
            "الخطوة": "المنافذ الافتراضية",
            "ما يقوله الدليل": "Ollama 11434 وXinference 9997 وGPUStack 80"
          },
          {
            "الخطوة": "أنواع النماذج",
            "ما يقوله الدليل": "تُضبط نماذج المحادثة والتضمين وإعادة الترتيب بشكل منفصل؛ ولا يدعم Ollama إعادة الترتيب، لذا اختر «أخرى» مزوّدًا للتضمين"
          },
          {
            "الخطوة": "تحقق أولًا",
            "ما يقوله الدليل": "اختبر `/v1/models` و`/v1/chat/completions` و`/v1/embeddings` و`/v1/rerank` بـ curl قبل الحفظ"
          },
          {
            "الخطوة": "دون اتصال",
            "ما يقوله الدليل": "دليل منفصل للشبكات الداخلية يصدّر صور Docker على جهاز متصل؛ ويجب أن تكون النماذج متوفرة دون اتصال مسبقًا"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يُبقي PandaWiki المستضاف ذاتيًا المستندات على خادمك، لكن إعداد النماذج الموصى به وتقرير الاستخدام المدمج كليهما يتعلقان بـ Baizhi Cloud.** لم تلتقط PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يوصي README بخدمة النماذج في Baizhi Cloud للبدء السريع؛ وعند استخدامها تذهب الأسئلة ومقاطع المستندات إلى تلك الخدمة السحابية. ويتجنب ذلك الوضع اليدوي مع نقطة وصول محلية.",
          "في الكود المصدري الذي قُرئ في 22 ديسمبر 2026، يرسل الملف `backend/telemetry/client.go` بيانات إلى `https://baizhi.cloud/api/public/data/report` عند التشغيل، وكل ساعة (الإصدار ومعرّف الجهاز وعدد قواعد المعرفة)، ومرة يوميًا (عدد المستندات وعدد المحادثات لكل قناة واستدعاءات MCP ووضع إعداد النموذج وما إذا سجّل مشرف دخوله).",
          "الحقول التي قُرئت أعداد ومعرّفات، لا نص مستندات. ولم يُعثر في الكود والوثائق المقروءة على إعداد لإيقاف هذا التقرير.",
          "تفتقر النسخة المجانية إلى التحكم في صلاحيات المشرفين وموجّه الذكاء الاصطناعي المخصص والتحكم في صلاحيات الزوار وSSO، وحدودها موقع ويكي واحد و300 مستند لكل ويكي ومشرف واحد.",
          "الوثائق وREADME بالصينية؛ وتذكر صفحة المقارنة أن دعم تعدد اللغات غير مشمول في النسخة المفتوحة المصدر.",
          "تشترط رخصة AGPL-3.0 إتاحة الكود المصدري للنسخة المعدّلة لمستخدمي الخدمة الشبكية.",
          "تحقق من حقوقك قبل فهرسة مستندات تحتوي على بيانات شخصية لأطراف أخرى."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWiki مقابل البدائل",
        "content": [
          "تبني هذه الأدوات أيضًا ويكي أو قاعدة معرفة."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "PandaWiki",
            "اخترها عندما": "تريد موقع توثيق أو أسئلة شائعة عامًا مع أسئلة بالذكاء الاصطناعي وقنوات روبوتات دردشة",
            "السعر": "نسخة مجانية؛ Commercial بسعر 5000 يوان صيني سنويًا"
          },
          {
            "الأداة": "[Docmost](/ar/power-local-llm/docmost-review)",
            "اخترها عندما": "تريد ويكي فريق بتحرير لحظي ومخططات",
            "السعر": "النسخة المفتوحة المصدر مجانية؛ مستويات مدفوعة"
          },
          {
            "الأداة": "[MaxKB](/ar/power-local-llm/maxkb-review)",
            "اخترها عندما": "تريد منصة معرفة مع منشئ مرئي لسير العمل",
            "السعر": "نسخة المجتمع مجانية"
          },
          {
            "الأداة": "[WeKnora](/ar/power-local-llm/weknora-review)",
            "اخترها عندما": "تريد إجابات موثّقة على المستندات مع وكلاء وويكي",
            "السعر": "مجاني، ذاتي الاستضافة"
          },
          {
            "الأداة": "[Onyx](/ar/power-local-llm/onyx-review)",
            "اخترها عندما": "تريد بحثًا ومحادثة عبر أدوات الشركة",
            "السعر": "نسخة المجتمع مجانية"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل PandaWiki مجاني؟",
            "a": "النسخة المفتوحة المصدر مجانية برخصة AGPL-3.0 مع القيود المذكورة أعلاه. وتدرج صفحة النسخ نسخة Commercial بسعر 5000 يوان صيني سنويًا وتقدّم Professional وEnterprise عند الطلب."
          },
          {
            "q": "هل يعمل على Windows أو macOS؟",
            "a": "يشترط دليل التثبيت نظام لينكس، ويذكر دليل النماذج المحلية أن PandaWiki يُنشر على لينكس فقط. ولم يُعثر على مثبّت لنظامي macOS أو Windows."
          },
          {
            "q": "هل يرسل PandaWiki بيانات إلى مطوّره؟",
            "a": "يحتوي الكود المصدري على عميل قياس عن بُعد يبلّغ أعداد التثبيت والاستخدام إلى baizhi.cloud. الحقول التي قُرئت أعداد ومعرّفات؛ ولم يُعثر على مفتاح لإيقافه."
          },
          {
            "q": "هل يمكنه الإجابة بنماذج محلية فقط؟",
            "a": "نعم، في الوضع اليدوي مع Ollama أو Xinference أو GPUStack. تُضبط نماذج التضمين وإعادة الترتيب بشكل منفصل، ولا يستطيع Ollama توفير نموذج إعادة الترتيب."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب PandaWiki الفرق المرتاحة مع لينكس وDocker والقادرة على قراءة وثائق بالصينية والتي تريد ويكي توثيق أو أسئلة شائعة عامًا بإجابات الذكاء الاصطناعي وقنوات روبوتات الدردشة.",
          "التحفظات: البدء السريع الموصى به يستخدم خدمة نماذج سحابية، وتقرير استخدام يُرسل إلى الجهة المطوّرة، والنسخة المجانية صغيرة وتستبعد خادم MCP وواجهة API وSSO، ويعمل على لينكس فقط، والوثائق بالصينية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README والرخصة والبدء السريع.",
          "[الوثائق](https://pandawiki.docs.baizhi.cloud) — وثائق المنتج.",
          "[التثبيت](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — المتطلبات وخطوات التثبيت.",
          "[مقارنة النسخ](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — القيود والسعر.",
          "[النماذج المحلية](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama وXinference وGPUStack.",
          "[كود القياس عن بُعد](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — تقرير الاستخدام.",
          "[الإصدارات](https://github.com/chaitin/PandaWiki/releases) — الإصدار 3.87.9."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Docmost](/ar/power-local-llm/docmost-review) — ويكي فريق ذاتي الاستضافة.",
          "[مراجعة MaxKB](/ar/power-local-llm/maxkb-review) — منصة معرفة أخرى من الصين.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/pandawiki-review-hero-ko.webp",
    "title": "PandaWiki 리뷰: Linux에 직접 호스팅하는 오픈소스 AI 위키·지식베이스",
    "seoTitle": "PandaWiki: Ollama 지원 직접 호스팅 AI 위키",
    "intro": "PandaWiki는 베이징의 Chaitin Tech가 공개한 오픈소스 위키·지식베이스 구축 도구로, Linux 서버에 직접 호스팅하는 사이트에 AI 글쓰기, 질의응답, 검색을 더합니다. Ollama로 로컬 모델을 연결할 수 있지만, 권장하는 빠른 시작은 클라우드 모델 서비스를 사용합니다. 이 리뷰는 설치, 로컬 모델, 외부로 나가는 데이터, 무료 에디션의 제약, 비교 대상을 다룹니다.",
    "metaDescription": "PandaWiki는 Linux 서버용 AGPL-3.0 AI 위키입니다. Ollama 로컬 모델, 클라우드 중심 빠른 시작, 사용 현황 전송, 무료 에디션 제약을 확인했습니다.",
    "twitterDescription": "PandaWiki 리뷰: Linux용 직접 호스팅 AI 위키. Ollama로 로컬 모델 사용, 개발사로 사용 현황 전송. 출처는 확인했으나 직접 테스트는 하지 않았습니다.",
    "audience": "자체 Linux 서버에서 AI 답변이 붙는 문서·FAQ 위키를 운영하려 하고, 무엇이 로컬에 남는지와 무료 에디션에 무엇이 빠지는지 알아야 하는 팀을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pandawiki review",
    "targetKeywords": [
      "pandawiki 리뷰",
      "pandawiki ollama",
      "pandawiki 직접 호스팅",
      "오픈소스 ai 위키",
      "ai 지식베이스 직접 호스팅"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PandaWiki는 Chaitin이 공개한 오픈소스 AI 위키·지식베이스 구축 도구로, 자체 Linux 서버에 설치합니다. Ollama로 로컬 모델을 쓸 수 있지만, 권장하는 빠른 시작은 클라우드 모델 서비스를 사용합니다.** 모델은 포함되어 있지 않으며, 소스 코드에는 개발사 서버로 보내는 사용 현황 보고가 들어 있습니다. 이 리뷰는 저장소와 공식 문서를 바탕으로 하며 직접 테스트는 하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "PandaWiki는 클라우드 서비스 없이 실행할 수 있나요?",
        "answer": "원칙적으로 가능합니다. 문서는 수동 모드에서 로컬 모델(Ollama, Xinference, GPUStack)을 연결하는 방법과 인트라넷 설치를 설명합니다. 반면 빠른 시작은 Baizhi Cloud의 모델 서비스를 안내합니다. Ollama는 재순위화 모델을 제공하지 못합니다.",
        "bullets": [
          "AGPL-3.0 오픈소스 에디션은 무료이며 위키 사이트 1개, 위키당 문서 300개, 관리자 1명으로 제한됩니다.",
          "Linux 전용이며 Docker 20.10.14 이상이 필요합니다. 가이드는 CPU 2코어, RAM 4 GB, 디스크 40 GB를 권장합니다.",
          "내장 보고 기능이 설치와 사용 횟수를 baizhi.cloud로 보냅니다. 끄는 설정은 찾지 못했습니다."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "PandaWiki 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-pandawiki"
      },
      {
        "label": "로컬 모델 연결",
        "anchor": "local-setup"
      },
      {
        "label": "프라이버시와 제약",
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
        "label": "총평",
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
            "text": "PandaWiki는 AI 글쓰기, 질의응답, 검색을 갖춘 오픈소스 위키·지식베이스 구축 도구로, Linux 서버에 직접 호스팅합니다."
          },
          {
            "type": "plain-terms",
            "text": "문서를 작성하거나 가져와 위키 사이트로 공개하면, 방문자나 챗봇의 질문에 AI가 그 문서를 바탕으로 답합니다."
          }
        ],
        "items": [
          "Markdown·HTML 편집기, Word·PDF·Markdown 내보내기, URL·사이트맵·RSS·파일 가져오기를 지원합니다.",
          "웹 위젯과 DingTalk, Feishu, WeCom, Discord용 챗봇을 제공합니다.",
          "무료 에디션은 위키 사이트 1개, 위키당 문서 300개, 관리자 1명으로 제한되며 MCP 서버, 질의응답 봇 API, SSO는 포함되지 않습니다.",
          "3.87.9 버전은 2026년 12월 2일에 공개되었습니다.",
          "README와 문서는 중국어이며, 영어 문서는 찾지 못했습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PandaWiki 받기",
        "content": [
          "**Docker 20.10.14 이상이 설치된 Linux 서버에서 설치 스크립트를 root로 실행합니다. 끝나면 콘솔 주소와 관리자 비밀번호가 출력됩니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트와 문서",
            "링크": "[pandawiki.docs.baizhi.cloud](https://pandawiki.docs.baizhi.cloud)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 PandaWiki](https://github.com/chaitin/PandaWiki)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[PandaWiki 설치](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5)"
          },
          {
            "항목": "에디션 비교",
            "링크": "[오픈소스, Professional, Commercial, Enterprise](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4)"
          },
          {
            "항목": "호스팅 옵션",
            "링크": "[Baizhi Cloud AI 지식베이스](https://ragcloud.app.baizhi.cloud/)"
          }
        ],
        "note": "README의 명령은 `bash -c \"$(curl -fsSLk https://release.baizhi.cloud/panda-wiki/manager.sh)\"`입니다. `-k` 옵션은 TLS 인증서 검증을 끄므로, root로 실행하기 전에 스크립트를 내려받아 내용을 읽어 보십시오. macOS나 Windows용 설치 파일은 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "PandaWiki"
        ],
        "rows": [
          {
            "항목": "버전",
            "PandaWiki": "3.87.9(최신 안정 버전)"
          },
          {
            "항목": "마지막 업데이트",
            "PandaWiki": "2026년 12월 15일"
          },
          {
            "항목": "라이선스",
            "PandaWiki": "AGPL-3.0(오픈소스 에디션)"
          },
          {
            "항목": "플랫폼",
            "PandaWiki": "Docker와 Docker Compose가 있는 Linux 서버"
          },
          {
            "항목": "로컬 모델",
            "PandaWiki": "Ollama, Xinference, GPUStack(수동 모드)"
          },
          {
            "항목": "가격",
            "PandaWiki": "오픈소스 에디션은 무료, Commercial 에디션은 연 5,000위안"
          },
          {
            "항목": "개발 주체",
            "PandaWiki": "Chaitin Tech(베이징)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pandawiki",
        "title": "PandaWiki의 주요 기능",
        "content": [
          "**PandaWiki는 문서를 AI 글쓰기, 질의응답, 검색이 붙은 공개 또는 내부 위키 사이트로 바꿉니다.** 관리 콘솔에서 지식베이스를 관리하면, 각 지식베이스마다 방문자가 읽고 질문할 수 있는 위키 사이트가 만들어집니다.",
          "문서는 Markdown 또는 HTML 편집기로 작성하고 Word, PDF, Markdown으로 내보낼 수 있습니다. 웹 페이지 URL, 사이트맵, RSS 피드, 오프라인 파일에서 내용을 가져올 수도 있습니다.",
          "답변은 다른 웹사이트에 두는 위젯이나 DingTalk, Feishu, WeCom, Discord용 봇을 통해 전달됩니다.",
          "에디션 비교에서 Professional은 공개 위키용, Commercial은 내부 위키용으로 구분됩니다. MCP 서버와 질의응답 봇 API는 Commercial부터 제공되고, Enterprise는 제한을 풉니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬 모델 연결",
        "content": [
          "**시스템 설정에서 수동 설정을 고르고 Ollama, Xinference, GPUStack 서버의 주소를 입력합니다.** 로컬 모델 가이드에 단계와 모델 종류별 curl 확인 방법이 있습니다."
        ],
        "columns": [
          "단계",
          "가이드 내용"
        ],
        "rows": [
          {
            "단계": "플랫폼",
            "가이드 내용": "가이드에 따르면 PandaWiki는 Linux에서만 배포할 수 있습니다"
          },
          {
            "단계": "수신 주소",
            "가이드 내용": "PandaWiki가 접근할 수 있도록 모델 서버가 `0.0.0.0`에서 수신하게 합니다(Ollama는 `OLLAMA_HOST=0.0.0.0:11434`)"
          },
          {
            "단계": "기본 포트",
            "가이드 내용": "Ollama 11434, Xinference 9997, GPUStack 80"
          },
          {
            "단계": "모델 종류",
            "가이드 내용": "채팅, 임베딩, 재순위화 모델은 따로 설정합니다. Ollama는 재순위화를 지원하지 않으므로 임베딩에는 제공자로 \"기타\"를 고릅니다"
          },
          {
            "단계": "사전 확인",
            "가이드 내용": "저장하기 전에 `/v1/models`, `/v1/chat/completions`, `/v1/embeddings`, `/v1/rerank`를 curl로 시험합니다"
          },
          {
            "단계": "오프라인",
            "가이드 내용": "별도의 인트라넷 가이드는 연결된 기기에서 Docker 이미지를 내보냅니다. 모델은 오프라인 환경에 미리 있어야 합니다"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "프라이버시와 제약",
        "content": [
          "**직접 호스팅한 PandaWiki는 문서를 자기 서버에 두지만, 권장 모델 설정과 내장 사용 현황 보고는 둘 다 Baizhi Cloud와 관련됩니다.** PromptQuorum은 네트워크 트래픽을 캡처하지 않았습니다."
        ],
        "items": [
          "README는 빠른 시작에 Baizhi Cloud의 모델 서비스를 권합니다. 이를 쓰면 질문과 문서 일부가 그 클라우드 서비스로 전달됩니다. 로컬 엔드포인트를 쓰는 수동 모드로 피할 수 있습니다.",
          "2026년 12월 22일에 읽은 소스 코드에서 `backend/telemetry/client.go` 파일은 시작할 때, 1시간마다(버전, 머신 ID, 지식베이스 수), 하루 한 번(문서 수, 채널별 대화 수, MCP 호출 수, 모델 설정 모드, 관리자 로그인 여부) `https://baizhi.cloud/api/public/data/report`로 데이터를 보냅니다.",
          "확인한 항목은 횟수와 식별자이며 문서 본문이 아닙니다. 읽은 코드와 문서에서는 이 보고를 끄는 설정을 찾지 못했습니다.",
          "무료 에디션에는 관리자 권한 관리, 사용자 지정 AI 프롬프트, 방문자 권한 제어, SSO가 없으며, 위키 사이트 1개, 위키당 문서 300개, 관리자 1명으로 제한됩니다.",
          "문서와 README는 중국어이며, 비교 페이지는 다국어 지원이 오픈소스 에디션에 포함되지 않는다고 표시합니다.",
          "AGPL-3.0은 수정한 버전의 소스를 네트워크 서비스 이용자에게 제공하도록 요구합니다.",
          "제3자의 개인정보가 담긴 문서를 색인하기 전에 권리를 확인하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PandaWiki와 대안 비교",
        "content": [
          "다음 도구도 위키나 지식베이스를 만들 수 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "PandaWiki",
            "이럴 때 선택": "AI 질의응답과 챗봇 채널이 있는 공개 문서·FAQ 사이트를 만들고 싶을 때",
            "가격": "무료 에디션, Commercial은 연 5,000위안"
          },
          {
            "도구": "[Docmost](/ko/power-local-llm/docmost-review)",
            "이럴 때 선택": "실시간 편집과 다이어그램이 있는 팀 위키를 원할 때",
            "가격": "오픈소스 에디션 무료, 유료 요금제 있음"
          },
          {
            "도구": "[MaxKB](/ko/power-local-llm/maxkb-review)",
            "이럴 때 선택": "시각적 워크플로 빌더가 있는 지식 플랫폼을 원할 때",
            "가격": "커뮤니티 에디션 무료"
          },
          {
            "도구": "[WeKnora](/ko/power-local-llm/weknora-review)",
            "이럴 때 선택": "출처가 달린 문서 답변에 에이전트와 위키를 더하고 싶을 때",
            "가격": "무료, 직접 호스팅"
          },
          {
            "도구": "[Onyx](/ko/power-local-llm/onyx-review)",
            "이럴 때 선택": "회사 도구 전반의 검색과 채팅을 원할 때",
            "가격": "커뮤니티 에디션 무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "PandaWiki는 무료인가요?",
            "a": "오픈소스 에디션은 AGPL-3.0으로 무료이며 위에 적은 제한이 있습니다. 에디션 페이지에는 Commercial이 연 5,000위안으로 나와 있고, Professional과 Enterprise는 문의해야 합니다."
          },
          {
            "q": "Windows나 macOS에서 실행되나요?",
            "a": "설치 가이드는 Linux 시스템을 요구하고, 로컬 모델 가이드도 PandaWiki는 Linux에서만 배포할 수 있다고 밝힙니다. macOS나 Windows용 설치 파일은 찾지 못했습니다."
          },
          {
            "q": "PandaWiki가 개발사로 데이터를 보내나요?",
            "a": "소스 코드에는 설치와 사용 횟수를 baizhi.cloud로 보고하는 텔레메트리 클라이언트가 있습니다. 확인한 항목은 횟수와 식별자이며, 끄는 설정은 찾지 못했습니다."
          },
          {
            "q": "로컬 모델만으로 답할 수 있나요?",
            "a": "가능합니다. 수동 모드에서 Ollama, Xinference, GPUStack을 쓰면 됩니다. 임베딩과 재순위화 모델은 따로 설정하며, Ollama는 재순위화 모델을 제공하지 못합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "PandaWiki는 Linux와 Docker에 익숙하고 중국어 문서를 읽을 수 있으며, AI 답변과 챗봇 채널이 있는 공개 문서·FAQ 위키를 원하는 팀에 맞습니다.",
          "유의할 점은 권장 빠른 시작이 클라우드 모델 서비스를 쓰고, 사용 현황 보고가 개발사로 전송되며, 무료 에디션이 작고 MCP 서버·API·SSO가 없으며, Linux 전용이고 문서가 중국어라는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/chaitin/PandaWiki) — README, 라이선스, 빠른 시작.",
          "[문서](https://pandawiki.docs.baizhi.cloud) — 제품 문서.",
          "[설치](https://pandawiki.docs.baizhi.cloud/node/01971602-bb4e-7c90-99df-6d3c38cfd6d5) — 요구 사항과 설치 단계.",
          "[에디션 비교](https://pandawiki.docs.baizhi.cloud/node/0197ab28-620a-7b72-b03d-0cae5c83fcc4) — 제한과 가격.",
          "[로컬 모델](https://pandawiki.docs.baizhi.cloud/node/019a160d-0528-736a-b88e-32a2d1207f3e) — Ollama, Xinference, GPUStack.",
          "[텔레메트리 소스](https://github.com/chaitin/PandaWiki/blob/main/backend/telemetry/client.go) — 사용 현황 보고.",
          "[릴리스](https://github.com/chaitin/PandaWiki/releases) — 3.87.9 버전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Docmost 리뷰](/ko/power-local-llm/docmost-review) — 직접 호스팅하는 팀 위키.",
          "[MaxKB 리뷰](/ko/power-local-llm/maxkb-review) — 중국발 또 다른 지식 플랫폼.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
