// ONLYOFFICE Docs Review: self-hosted office editor server (AGPL-3.0 Community edition) and its AI plugin connection to local models (Ollama, LM Studio, LocalAI)
// Slug: onlyoffice-docs-review
// Facts read 2026-12-23 from the ONLYOFFICE/DocumentServer README, the ONLYOFFICE help center, onlyoffice.com (AI and about pages), its privacy policy and the GitHub API. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest release v10.0.0 on 2026-10-12; repository last push 2026-11-13).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-en.webp",
    "title": "ONLYOFFICE Docs Review: Self-Hosted Office With Local AI",
    "seoTitle": "ONLYOFFICE Docs Review: Self-Hosted Office With Local AI",
    "intro": "ONLYOFFICE Docs is a self-hosted editor server for documents, spreadsheets, presentations and PDFs. It is not an AI product itself: its local-AI angle is an AI plugin that can connect the editors to Ollama, LM Studio or LocalAI. This review covers installation, the AI connection, data handling, edition limits and alternatives.",
    "metaDescription": "ONLYOFFICE Docs lets you co-edit files on your own server and connect a local model via Ollama or LM Studio. Setup, hardware, editions and alternatives.",
    "twitterDescription": "ONLYOFFICE Docs lets you co-edit files on your own server and connect a local model via Ollama or LM Studio. Setup, hardware, editions and alternatives.",
    "audience": "Admins and small teams who already want to host office editors themselves and would like to point the editors’ AI tools at a local model, and who accept that AI features depend on edition and plugin.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "onlyoffice docs review",
      "onlyoffice ai local llm",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "self-hosted office editors"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ONLYOFFICE Docs lets your team co-edit documents, spreadsheets, presentations and PDFs on your own server, and its AI plugin can connect the editors to a local model through Ollama, LM Studio or LocalAI.** **The Community edition is free under AGPL-3.0. The README edition table lists in-editor AI tools for the paid editions, while its 10.0 notes say the open-source version installs them separately.**",
    "quickAnswerTop": {
      "en": {
        "question": "Why try ONLYOFFICE Docs?",
        "answer": "Because you get co-editing for office files on your own server and can point its AI plugin at a model you run yourself, so the text goes to your model rather than a cloud provider. The help center documents Ollama (default URL http://localhost:11434), LM Studio and LocalAI.",
        "bullets": [
          "Community is free under AGPL-3.0 and installs with one Docker command; the README recommends up to 20 users and promises no support response time.",
          "For Ollama, the help center says to set OLLAMA_ORIGINS to http://*,https://*,onlyoffice://* so the editors can reach it.",
          "According to the README, version 10.0.0 (12 October 2026) turns JWT on by default and moves DEB and RPM installations to port 8083."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get ONLYOFFICE Docs",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "requirements"
      },
      {
        "label": "How to Set Up ONLYOFFICE Docs With Ollama",
        "anchor": "setup"
      },
      {
        "label": "Models and Local Setup",
        "anchor": "local-setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
            "text": "ONLYOFFICE Docs is a self-hosted editor server for documents, spreadsheets, presentations and PDFs, whose AI plugin can connect to local models."
          },
          {
            "type": "plain-terms",
            "text": "You run the Document Server (Docker is the easiest route), connect it to a platform or one of its connectors, and add an AI provider such as Ollama in the plugin settings."
          }
        ],
        "items": [
          "Install (replace the example secret): `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`; the help center lists a dual-core CPU, 4 GB RAM and 40 GB of disk for the Docker version.",
          "Editions: Community (AGPL-3.0, free), Enterprise and Developer (commercial).",
          "AI: the plugin supports Ollama, LM Studio and LocalAI; the README says the open-source version installs AI tools separately, yet its edition table lists AI tools for the paid editions only.",
          "The free Desktop Editors are a separate app that the README says can use your own keys or local models.",
          "The latest release is v10.0.0 from 12 October 2026; the repository’s last push was on 13 November 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, README, help center and website; ONLYOFFICE Docs was not hands-on tested."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get ONLYOFFICE Docs",
        "content": [
          "**Run the Community edition with one Docker command, connect it to your platform, then add the AI plugin and a local model provider.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[ONLYOFFICE Docs](https://www.onlyoffice.com/docs)"
          },
          {
            "Item": "Documentation",
            "Link": "[Help Center: install with Docker](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)"
          },
          {
            "Item": "Source code",
            "Link": "[DocumentServer on GitHub](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "Item": "Releases",
            "Link": "[DocumentServer releases](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "Item": "Local AI setup",
            "Link": "[Help Center: Ollama guide](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "The README gives `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver` for Community, with JWT on by default; set your own JWT_SECRET and use the same value in your integration. The help center also documents Linux and Windows installs, and version 10.0 moves DEB and RPM installations to port 8083. For the Docker version it lists a dual-core 2 GHz CPU, 4 GB of RAM, 40 GB of free disk and 4 GB of swap. The editors are meant to be connected to a platform such as ONLYOFFICE Workspace or one of the 50+ connectors named in the README."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "Attribute": "Last updated",
            "ONLYOFFICE Docs": "13 November 2026"
          },
          {
            "Attribute": "Licence",
            "ONLYOFFICE Docs": "AGPL-3.0 (Community); commercial (paid editions)"
          },
          {
            "Attribute": "Platform",
            "ONLYOFFICE Docs": "Linux, Windows, Docker"
          },
          {
            "Attribute": "Local models",
            "ONLYOFFICE Docs": "Via AI plugin: Ollama, LM Studio, LocalAI"
          },
          {
            "Attribute": "Price",
            "ONLYOFFICE Docs": "Community free; Enterprise and Developer paid"
          },
          {
            "Attribute": "Company",
            "ONLYOFFICE Docs": "Ascensio System SIA, Riga, Latvia (about page)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What ONLYOFFICE Docs Does",
        "content": [
          "**ONLYOFFICE Docs (formerly Document Server) is a collaborative online office suite that you host yourself: viewers and editors for text documents, spreadsheets, presentations, forms, PDFs and diagrams, compatible with Office Open XML formats.** The README lists real-time co-editing, comments, track changes, version history, plugins and macros, and an interface in 46 languages.",
          "It is meant to be connected to a platform, either ONLYOFFICE Workspace or one of the 50+ connectors in the README. The free Desktop Editors for Windows, macOS and Linux and the mobile apps are separate products.",
          "On the AI side, version 10.0 adds an AI Tools tab, and the README says you can connect any model, including local ones, with the AI tools installed separately in the open-source version. The README describes the AI tools as summarising, rewriting, translating and analysing content inside documents. Because Docs is an office editor, only this AI connection brings it into a local-AI directory."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Server (Docker):** dual-core 2 GHz CPU, 4 GB RAM, 40 GB free disk and 4 GB swap on an amd64 or arm64 Linux host ([help center](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Local model with Ollama:** the help center gives 8 GB RAM for a 7B model, 16 GB for 13B and 64 GB for 70B ([guide](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Graphics card:** recommended for acceptable speed; CPU-only works but answers much more slowly, per the same guide."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up ONLYOFFICE Docs With Ollama",
        "numberedItems": [
          "**Start the server:** `sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`, with your own secret.",
          "**Connect your platform** using one of the connectors, such as Nextcloud, Moodle or Odoo, with the same JWT secret.",
          "**Install Ollama,** set `OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"` and `OLLAMA_CONTEXT_LENGTH=32768`, and restart it ([guide](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Pull a model,** for example `ollama run llama3.2`.",
          "**Add the AI plugin,** open the AI tab, then Settings, Edit AI models and Add; choose Ollama and `http://localhost:11434`.",
          "**Assign the model** to tasks such as text, images or coding help."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Install the AI plugin, open its AI tab and Settings, add a model with Ollama, LM Studio or LocalAI as the provider, then assign the model to tasks such as text, images or coding help.**"
        ],
        "columns": [
          "Provider",
          "What the sources say"
        ],
        "rows": [
          {
            "Provider": "Ollama",
            "What the sources say": "Provider in the AI plugin, URL http://localhost:11434; needs OLLAMA_ORIGINS=http://*,https://*,onlyoffice://* (help center)"
          },
          {
            "Provider": "LM Studio",
            "What the sources say": "Local server provider with its own help center guide"
          },
          {
            "Provider": "LocalAI",
            "What the sources say": "Local server provider with its own help center guide"
          },
          {
            "Provider": "Cloud providers",
            "What the sources say": "Anthropic, DeepSeek, Google Gemini, Groq, Mistral AI, OpenRouter and others, each with its own pricing (help center)"
          },
          {
            "Provider": "Cost",
            "What the sources say": "Local AI has no per-use charges, since it runs on your own hardware (help center)"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Summarise, rewrite or translate** text inside a document with the AI tools.",
          "**Co-edit with your team,** using comments, track changes and version history.",
          "**Work with PDFs and forms** in the same editors.",
          "**Add editing to a platform you already run** through a connector such as Nextcloud."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The ONLYOFFICE website says you can deploy ONLYOFFICE and its AI connections entirely inside your own infrastructure so that no data has to leave your network.** With a cloud AI provider, the text you send to the AI tools goes to that provider."
        ],
        "items": [
          "The [privacy policy](https://www.onlyoffice.com/privacy), issued by Ascensio System SIA, covers its website and related services; it does not describe what a self-hosted Docs server does with your documents.",
          "Version 10.0 turns JWT on by default; the README says to set your own JWT_SECRET and use the same value in your integration, otherwise the container generates a random one.",
          "The README lists 40+ security fixes in 10.0 and says Enterprise and Developer builds now run on Node.js 24.22.1, with fix branches 10.0.2 and 9.4.2 for older versions; a self-hosted server needs regular updates.",
          "The OLLAMA_ORIGINS value in the help center allows any http, https or onlyoffice origin, so keep the Ollama port reachable only from machines you trust."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Running without your own JWT_SECRET.** A random secret changes on restart and breaks connected integrations ([help center](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Using localhost for Ollama when Docs runs in a container.** Use an address both the browser and the server can reach ([guide](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Keeping a small context window.** AI Chat needs a large one; the guide sets 32768 tokens.",
          "**Opening the Ollama port to everyone.** With `OLLAMA_HOST=0.0.0.0` it accepts connections without a password, so allow only a trusted network.",
          "**Skipping storage volumes.** Mount them to keep data between restarts ([README](https://github.com/ONLYOFFICE/DocumentServer#readme))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docs vs. Alternatives",
        "content": [
          "These are other ways to bring AI into document work; none is a drop-in replacement for a hosted editor server."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "ONLYOFFICE Docs",
            "Pick it when": "You want to host collaborative office editors and add a local AI provider",
            "Price": "Community free"
          },
          {
            "Tool": "[GenOffice](/power-local-llm/genoffice-review)",
            "Pick it when": "You want a desktop office suite with a built-in AI agent",
            "Price": "Free"
          },
          {
            "Tool": "[Presenton](/power-local-llm/presenton-review)",
            "Pick it when": "You only need AI-generated slide decks with Ollama or LM Studio",
            "Price": "Freemium"
          },
          {
            "Tool": "[Oleafly](/power-local-llm/oleafly-review)",
            "Pick it when": "You write LaTeX, Typst or Markdown papers and want collaboration on your own server",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is ONLYOFFICE Docs free?",
            "a": "The Community edition is free and open source under AGPL-3.0; the README recommends up to 20 users and lists forum and GitHub support with no response-time guarantee. Enterprise and Developer are commercial."
          },
          {
            "q": "Does it include AI?",
            "a": "The README says AI tools are installed separately in the open-source version, yet its edition table lists in-editor AI tools and local or offline models for Enterprise and Developer only. Check your edition and the plugin docs before relying on it."
          },
          {
            "q": "Can I use it without the AI part?",
            "a": "Yes. The AI plugin is an optional add-on; the editors, co-editing, comments and version history work without it according to the README."
          },
          {
            "q": "Is there a free desktop version with local AI?",
            "a": "The README says the free Desktop Editors for Windows, macOS and Linux let you use AI with your own keys or local models. They are a separate app from the server reviewed here."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ONLYOFFICE Docs suits teams that already want to host their own office editors and would like to try pointing the editors’ AI tools at Ollama, LM Studio or LocalAI.",
          "The reservations: Docs is an office server, not an AI product; the sources disagree on which edition includes AI tools; Community has no guaranteed support and is recommended for up to 20 users; a self-hosted server needs regular security updates."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — editions, install command, 10.0 changes, security notes.",
          "[Help Center: Docker install](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install) — system requirements and setup.",
          "[Help Center: Ollama guide](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama) — local AI setup and the OLLAMA_ORIGINS value.",
          "[Help Center: AI licensing and pricing](https://helpcenter.onlyoffice.com/ai/gettingstarted/licensing-pricing) — provider pricing and local AI costs.",
          "[ONLYOFFICE AI page](https://www.onlyoffice.com/ai-assistants) — positioning and the in-house deployment statement.",
          "[About ONLYOFFICE](https://www.onlyoffice.com/about) — company and registration."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[GenOffice Review](/power-local-llm/genoffice-review) — a desktop office suite with a built-in AI agent.",
          "[Presenton Review](/power-local-llm/presenton-review) — AI slide decks with local models.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://www.onlyoffice.com/",
    "nugget": {
      "angle": "your own co-editing office server with a local model connection",
      "fact": "ONLYOFFICE Docs is a self-hosted editor server whose AI plugin the help center documents for Ollama, LM Studio and LocalAI.",
      "sourceUrl": "https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-de.webp",
    "title": "ONLYOFFICE Docs Review: eigener Office-Server, lokale KI",
    "seoTitle": "ONLYOFFICE Docs Review: eigener Office-Server, lokale KI",
    "intro": "ONLYOFFICE Docs ist ein selbst gehosteter Editor-Server für Dokumente, Tabellen, Präsentationen und PDFs. Es ist kein KI-Produkt: Der Bezug zu lokaler KI entsteht über ein KI-Plugin, das die Editoren mit Ollama, LM Studio oder LocalAI verbinden kann. Diese Übersicht behandelt Installation, KI-Anbindung, Datenverarbeitung, Editionsgrenzen und Alternativen.",
    "metaDescription": "Mit ONLYOFFICE Docs bearbeiten Sie Dateien gemeinsam auf eigenem Server und binden lokale Modelle über Ollama an. Einrichtung, Hardware, Editionen.",
    "twitterDescription": "Mit ONLYOFFICE Docs bearbeiten Sie Dateien gemeinsam auf eigenem Server und binden lokale Modelle über Ollama an. Einrichtung, Hardware, Editionen.",
    "audience": "Admins und kleine Teams, die Office-Editoren ohnehin selbst hosten wollen und die KI-Werkzeuge der Editoren auf ein lokales Modell richten möchten, und die akzeptieren, dass KI-Funktionen von Edition und Plugin abhängen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "onlyoffice docs test",
      "onlyoffice ki lokal",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "selbst gehostete office-editoren"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit ONLYOFFICE Docs bearbeitet Ihr Team Dokumente, Tabellen, Präsentationen und PDFs gemeinsam auf dem eigenen Server, und das KI-Plugin kann die Editoren über Ollama, LM Studio oder LocalAI mit einem lokalen Modell verbinden.** **Die Community-Edition ist unter AGPL-3.0 kostenlos. Die Editionstabelle im README führt KI-Werkzeuge im Editor bei den Bezahl-Editionen, die Hinweise zu 10.0 sagen dagegen, die Open-Source-Version installiere sie separat.**",
    "quickAnswerTop": {
      "de": {
        "question": "Warum ONLYOFFICE Docs ausprobieren?",
        "answer": "Weil Sie Office-Dateien auf eigenem Server gemeinsam bearbeiten und das KI-Plugin auf ein selbst betriebenes Modell richten können, sodass der Text an Ihr Modell statt an einen Cloud-Anbieter geht. Das Hilfe-Center beschreibt Ollama (Standard-URL http://localhost:11434), LM Studio und LocalAI.",
        "bullets": [
          "Community ist kostenlos unter AGPL-3.0 und lässt sich mit einem Docker-Befehl installieren; das README empfiehlt bis zu 20 Nutzer und sagt keine Reaktionszeit beim Support zu.",
          "Für Ollama sagt das Hilfe-Center, OLLAMA_ORIGINS auf http://*,https://*,onlyoffice://* zu setzen, damit die Editoren es erreichen.",
          "Version 10.0.0 (12. Oktober 2026) aktiviert JWT standardmäßig und verlegt DEB- und RPM-Installationen auf Port 8083."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "ONLYOFFICE Docs holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "ONLYOFFICE Docs mit Ollama einrichten",
        "anchor": "setup"
      },
      {
        "label": "Modelle und lokale Einrichtung",
        "anchor": "local-setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
            "text": "ONLYOFFICE Docs ist ein selbst gehosteter Editor-Server für Dokumente, Tabellen, Präsentationen und PDFs, dessen KI-Plugin sich mit lokalen Modellen verbinden kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie betreiben den Document Server (am einfachsten per Docker), verbinden ihn mit einer Plattform oder einem Connector und fügen in den Plugin-Einstellungen einen KI-Anbieter wie Ollama hinzu."
          }
        ],
        "items": [
          "Installation: `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`; das Hilfe-Center nennt für die Docker-Version einen Dual-Core-Prozessor, 4 GB RAM und 40 GB Speicher.",
          "Editionen: Community (AGPL-3.0, kostenlos), Enterprise und Developer (kommerziell).",
          "KI: Das Plugin unterstützt Ollama, LM Studio und LocalAI; laut README installiert die Open-Source-Version KI-Werkzeuge separat, die Editionstabelle führt sie aber nur für die kostenpflichtigen Editionen auf.",
          "Die kostenlosen Desktop Editors sind eine eigene App, die laut README eigene Schlüssel oder lokale Modelle nutzen kann.",
          "Das jüngste Release ist v10.0.0 vom 12. Oktober 2026; der letzte Push im Repository war am 13. November 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, README, Hilfe-Center und Website; ONLYOFFICE Docs wurde nicht praktisch getestet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ONLYOFFICE Docs herunterladen",
        "content": [
          "**Starten Sie die Community-Edition mit einem Docker-Befehl, verbinden Sie sie mit Ihrer Plattform und fügen Sie dann das KI-Plugin und einen lokalen Modellanbieter hinzu.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[ONLYOFFICE Docs](https://www.onlyoffice.com/de/docs)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Hilfe-Center: Installation mit Docker](https://helpcenter.onlyoffice.com/de/docs/installation/community/docker/installing/install)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[DocumentServer auf GitHub](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "Angebot": "Releases",
            "Link": "[DocumentServer-Releases](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "Angebot": "Lokale KI einrichten",
            "Link": "[Hilfe-Center: Ollama-Anleitung](https://helpcenter.onlyoffice.com/de/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "Das README nennt für Community `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`, JWT ist standardmäßig aktiv; setzen Sie ein eigenes JWT_SECRET und verwenden Sie denselben Wert in Ihrer Integration. Das Hilfe-Center beschreibt außerdem Installationen unter Linux und Windows, und Version 10.0 verlegt DEB- und RPM-Installationen auf Port 8083. Für die Docker-Version nennt es einen Dual-Core-Prozessor mit 2 GHz, 4 GB RAM, 40 GB freien Speicher und 4 GB Swap. Die Editoren sollen mit einer Plattform wie ONLYOFFICE Workspace oder einem der im README genannten über 50 Connectors verbunden werden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "Merkmal": "Letztes Update",
            "ONLYOFFICE Docs": "13. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "ONLYOFFICE Docs": "AGPL-3.0 (Community); kommerziell (kostenpflichtige Editionen)"
          },
          {
            "Merkmal": "Plattform",
            "ONLYOFFICE Docs": "Linux, Windows, Docker"
          },
          {
            "Merkmal": "Lokale Modelle",
            "ONLYOFFICE Docs": "Über KI-Plugin: Ollama, LM Studio, LocalAI"
          },
          {
            "Merkmal": "Preis",
            "ONLYOFFICE Docs": "Community kostenlos; Enterprise und Developer kostenpflichtig"
          },
          {
            "Merkmal": "Firma",
            "ONLYOFFICE Docs": "Ascensio System SIA, Riga, Lettland (Über-uns-Seite)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was ONLYOFFICE Docs macht",
        "content": [
          "**ONLYOFFICE Docs (früher Document Server) ist eine kollaborative Online-Office-Suite, die Sie selbst hosten: Viewer und Editoren für Textdokumente, Tabellen, Präsentationen, Formulare, PDFs und Diagramme, kompatibel mit Office-Open-XML-Formaten.** Das README nennt Echtzeit-Zusammenarbeit, Kommentare, Änderungsverfolgung, Versionsverlauf, Plugins und Makros sowie eine Oberfläche in 46 Sprachen.",
          "Es soll mit einer Plattform verbunden werden, entweder ONLYOFFICE Workspace oder einem der über 50 Connectors im README. Die kostenlosen Desktop Editors für Windows, macOS und Linux und die mobilen Apps sind eigene Produkte.",
          "Bei der KI ergänzt Version 10.0 einen Reiter „AI Tools“, und laut README lässt sich jedes Modell einbinden, auch lokale, wobei die Open-Source-Version die KI-Werkzeuge separat installiert. Das README beschreibt die KI-Werkzeuge als Zusammenfassen, Umschreiben, Übersetzen und Analysieren von Inhalten in Dokumenten. Weil Docs ein Office-Editor ist, bringt erst diese KI-Anbindung es in ein Verzeichnis für lokale KI."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Server (Docker):** 2-GHz-Dualcore, 4 GB RAM, 40 GB freier Speicher und 4 GB Swap auf einem Linux-Host mit amd64 oder arm64 ([Hilfe-Center](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Lokales Modell mit Ollama:** Das Hilfe-Center nennt 8 GB RAM für 7B, 16 GB für 13B und 64 GB für 70B ([Anleitung](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Grafikkarte:** für brauchbares Tempo empfohlen; nur mit CPU läuft es laut Anleitung deutlich langsamer."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "ONLYOFFICE Docs mit Ollama einrichten",
        "numberedItems": [
          "**Server starten:** `sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`, mit eigenem Secret.",
          "**Plattform verbinden** über einen Connector wie Nextcloud, Moodle oder Odoo, mit demselben JWT-Secret.",
          "**Ollama installieren,** `OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"` und `OLLAMA_CONTEXT_LENGTH=32768` setzen und neu starten ([Anleitung](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Modell laden,** etwa mit `ollama run llama3.2`.",
          "**KI-Plugin hinzufügen,** im Reiter KI die Einstellungen öffnen, KI-Modelle bearbeiten, hinzufügen; Ollama und `http://localhost:11434` wählen.",
          "**Modell zuweisen** für Aufgaben wie Text, Bilder oder Programmierhilfe."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Installieren Sie das KI-Plugin, öffnen Sie den KI-Reiter und die Einstellungen, fügen Sie ein Modell mit Ollama, LM Studio oder LocalAI als Anbieter hinzu und weisen Sie es Aufgaben wie Text, Bilder oder Programmierhilfe zu.**"
        ],
        "columns": [
          "Anbieter",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Anbieter": "Ollama",
            "Das sagen die Quellen": "Anbieter im KI-Plugin, URL http://localhost:11434; braucht OLLAMA_ORIGINS=http://*,https://*,onlyoffice://* (Hilfe-Center)"
          },
          {
            "Anbieter": "LM Studio",
            "Das sagen die Quellen": "Anbieter über lokalen Server, mit eigener Anleitung im Hilfe-Center"
          },
          {
            "Anbieter": "LocalAI",
            "Das sagen die Quellen": "Anbieter über lokalen Server, mit eigener Anleitung im Hilfe-Center"
          },
          {
            "Anbieter": "Cloud-Anbieter",
            "Das sagen die Quellen": "Anthropic, DeepSeek, Google Gemini, Groq, Mistral AI, OpenRouter und weitere, jeweils mit eigenen Preisen (Hilfe-Center)"
          },
          {
            "Anbieter": "Kosten",
            "Das sagen die Quellen": "Lokale KI verursacht keine Gebühren pro Nutzung, da sie auf Ihrer eigenen Hardware läuft (Hilfe-Center)"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Zusammenfassen, umschreiben oder übersetzen** direkt im Dokument mit den KI-Werkzeugen.",
          "**Gemeinsam bearbeiten** mit Kommentaren, Änderungsverfolgung und Versionsverlauf.",
          "**PDFs und Formulare** in denselben Editoren bearbeiten.",
          "**Eine vorhandene Plattform erweitern** über einen Connector wie Nextcloud."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die ONLYOFFICE-Website sagt, Sie könnten ONLYOFFICE und seine KI-Anbindungen vollständig in Ihrer eigenen Infrastruktur betreiben, sodass keine Daten Ihr Netzwerk verlassen müssen.** Bei einem Cloud-KI-Anbieter gehen die an die KI-Werkzeuge gesendeten Texte an diesen Anbieter."
        ],
        "items": [
          "Die [Datenschutzerklärung](https://www.onlyoffice.com/privacy) von Ascensio System SIA betrifft die Website und zugehörige Dienste; sie beschreibt nicht, was ein selbst gehosteter Docs-Server mit Ihren Dokumenten macht.",
          "Version 10.0 aktiviert JWT standardmäßig; laut README sollten Sie ein eigenes JWT_SECRET setzen und denselben Wert in Ihrer Integration verwenden, sonst erzeugt der Container ein zufälliges.",
          "Das README nennt über 40 Sicherheitsfixes in 10.0 und sagt, Enterprise- und Developer-Builds laufen nun auf Node.js 24.22.1, mit Fix-Zweigen 10.0.2 und 9.4.2 für ältere Versionen; ein selbst gehosteter Server braucht regelmäßige Updates.",
          "Der OLLAMA_ORIGINS-Wert aus dem Hilfe-Center erlaubt jeden http-, https- oder onlyoffice-Ursprung; halten Sie den Ollama-Port deshalb nur für Rechner erreichbar, denen Sie vertrauen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Ohne eigenes JWT_SECRET starten.** Ein zufälliges Secret ändert sich beim Neustart und bricht Integrationen ([Hilfe-Center](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**localhost für Ollama verwenden, wenn Docs im Container läuft.** Nutzen Sie eine Adresse, die Browser und Server erreichen ([Anleitung](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Ein kleines Kontextfenster lassen.** Der KI-Chat braucht ein großes; die Anleitung setzt 32768 Tokens.",
          "**Den Ollama-Port für alle öffnen.** Mit `OLLAMA_HOST=0.0.0.0` nimmt er Verbindungen ohne Passwort an; nur im vertrauenswürdigen Netz erlauben.",
          "**Keine Volumes einbinden.** Nur so bleiben Daten über Neustarts erhalten ([README](https://github.com/ONLYOFFICE/DocumentServer#readme))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docs im Vergleich mit Alternativen",
        "content": [
          "Das sind andere Wege, KI in die Dokumentenarbeit zu bringen; keiner ersetzt einen gehosteten Editor-Server eins zu eins."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "ONLYOFFICE Docs",
            "Sinnvoll, wenn": "Sie wollen kollaborative Office-Editoren hosten und einen lokalen KI-Anbieter anbinden",
            "Preis": "Community kostenlos"
          },
          {
            "Werkzeug": "[GenOffice](/de/power-local-llm/genoffice-review)",
            "Sinnvoll, wenn": "Sie wollen eine Desktop-Office-Suite mit eingebautem KI-Agenten",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Presenton](/de/power-local-llm/presenton-review)",
            "Sinnvoll, wenn": "Sie brauchen nur KI-generierte Foliensätze mit Ollama oder LM Studio",
            "Preis": "Freemium"
          },
          {
            "Werkzeug": "[Oleafly](/de/power-local-llm/oleafly-review)",
            "Sinnvoll, wenn": "Sie schreiben LaTeX-, Typst- oder Markdown-Arbeiten und wollen auf dem eigenen Server zusammenarbeiten",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist ONLYOFFICE Docs kostenlos?",
            "a": "Die Community-Edition ist kostenlos und quelloffen unter AGPL-3.0; das README empfiehlt bis zu 20 Nutzer und nennt Forum- und GitHub-Support ohne zugesagte Reaktionszeit. Enterprise und Developer sind kommerziell."
          },
          {
            "q": "Enthält es KI?",
            "a": "Laut README installiert die Open-Source-Version KI-Werkzeuge separat, doch die Editionstabelle führt KI-Werkzeuge im Editor sowie lokale oder Offline-Modelle nur für Enterprise und Developer auf. Prüfen Sie Ihre Edition und die Plugin-Doku, bevor Sie sich darauf verlassen."
          },
          {
            "q": "Kann ich es ohne den KI-Teil nutzen?",
            "a": "Ja. Das KI-Plugin ist eine optionale Ergänzung; Editoren, Zusammenarbeit, Kommentare und Versionsverlauf funktionieren laut README auch ohne."
          },
          {
            "q": "Gibt es eine kostenlose Desktop-Version mit lokaler KI?",
            "a": "Laut README erlauben die kostenlosen Desktop Editors für Windows, macOS und Linux KI mit eigenen Schlüsseln oder lokalen Modellen. Sie sind eine eigene App, getrennt vom hier behandelten Server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "ONLYOFFICE Docs passt zu Teams, die ihre Office-Editoren ohnehin selbst hosten wollen und die KI-Werkzeuge der Editoren auf Ollama, LM Studio oder LocalAI richten möchten.",
          "Die Vorbehalte: Docs ist ein Office-Server, kein KI-Produkt; die Quellen widersprechen sich, welche Edition KI-Werkzeuge enthält; Community hat keinen zugesagten Support und wird für bis zu 20 Nutzer empfohlen; ein selbst gehosteter Server braucht regelmäßige Sicherheitsupdates."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — Editionen, Installationsbefehl, Änderungen in 10.0, Sicherheitshinweise.",
          "[Hilfe-Center: Docker-Installation](https://helpcenter.onlyoffice.com/de/docs/installation/community/docker/installing/install) — Systemanforderungen und Einrichtung.",
          "[Hilfe-Center: Ollama-Anleitung](https://helpcenter.onlyoffice.com/de/ai/installation/local-ai-deployment/ollama) — Einrichtung lokaler KI und der OLLAMA_ORIGINS-Wert.",
          "[Hilfe-Center: KI-Lizenzierung und Preise](https://helpcenter.onlyoffice.com/de/ai/gettingstarted/licensing-pricing) — Anbieterpreise und Kosten lokaler KI.",
          "[ONLYOFFICE-KI-Seite](https://www.onlyoffice.com/de/ai-assistants) — Positionierung und Aussage zum Betrieb in der eigenen Infrastruktur.",
          "[Über ONLYOFFICE](https://www.onlyoffice.com/de/about) — Unternehmen und Sitz."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[GenOffice Review](/de/power-local-llm/genoffice-review) — eine Desktop-Office-Suite mit eingebautem KI-Agenten.",
          "[Presenton-Rezension](/de/power-local-llm/presenton-review) — KI-Foliensätze mit lokalen Modellen.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-es.webp",
    "title": "Reseña de ONLYOFFICE Docs: oficina propia con IA local",
    "seoTitle": "Reseña de ONLYOFFICE Docs: oficina propia con IA local",
    "intro": "ONLYOFFICE Docs es un servidor de editores autoalojado para documentos, hojas de cálculo, presentaciones y PDF. No es un producto de IA: su relación con la IA local es un complemento de IA que puede conectar los editores con Ollama, LM Studio o LocalAI. Esta reseña cubre la instalación, la conexión de IA, el tratamiento de datos, los límites por edición y las alternativas.",
    "metaDescription": "Con ONLYOFFICE Docs coeditas en tu propio servidor y conectas un modelo local con Ollama o LM Studio. Instalación, hardware, ediciones y alternativas.",
    "twitterDescription": "Con ONLYOFFICE Docs coeditas en tu propio servidor y conectas un modelo local con Ollama o LM Studio. Instalación, hardware, ediciones y alternativas.",
    "audience": "Administradores y equipos pequeños que ya quieren alojar sus propios editores de oficina y desean apuntar las herramientas de IA de los editores a un modelo local, y que aceptan que las funciones de IA dependen de la edición y del complemento.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "reseña onlyoffice docs",
      "onlyoffice ia local",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "editores de oficina autoalojados"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Con ONLYOFFICE Docs tu equipo coedita documentos, hojas de cálculo, presentaciones y PDF en su propio servidor, y el complemento de IA puede conectar los editores con un modelo local mediante Ollama, LM Studio o LocalAI.** **La edición Community es gratuita con AGPL-3.0. La tabla de ediciones del README sitúa las herramientas de IA del editor en las ediciones de pago, mientras que las notas de la 10.0 dicen que la versión de código abierto las instala por separado.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar ONLYOFFICE Docs?",
        "answer": "Porque coeditas archivos ofimáticos en tu servidor y puedes apuntar el complemento de IA a un modelo que ejecutas tú, de modo que el texto va a tu modelo y no a un proveedor en la nube. El centro de ayuda documenta Ollama (URL por defecto http://localhost:11434), LM Studio y LocalAI.",
        "bullets": [
          "Community es gratuita con AGPL-3.0 y se instala con un solo comando de Docker; el README recomienda hasta 20 usuarios y no promete tiempo de respuesta de soporte.",
          "Para Ollama, el centro de ayuda indica fijar OLLAMA_ORIGINS en http://*,https://*,onlyoffice://* para que los editores puedan acceder.",
          "La versión 10.0.0 (12 de octubre de 2026) activa JWT por defecto y mueve las instalaciones DEB y RPM al puerto 8083."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir ONLYOFFICE Docs",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "requirements"
      },
      {
        "label": "Cómo instalar ONLYOFFICE Docs con Ollama",
        "anchor": "setup"
      },
      {
        "label": "Modelos y configuración local",
        "anchor": "local-setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
            "text": "ONLYOFFICE Docs es un servidor de editores autoalojado para documentos, hojas de cálculo, presentaciones y PDF, cuyo complemento de IA puede conectarse a modelos locales."
          },
          {
            "type": "plain-terms",
            "text": "Ejecutas el Document Server (Docker es lo más sencillo), lo conectas a una plataforma o a un conector y añades un proveedor de IA como Ollama en los ajustes del complemento."
          }
        ],
        "items": [
          "Instalación: `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`; el centro de ayuda indica una CPU de doble núcleo, 4 GB de RAM y 40 GB de disco para la versión Docker.",
          "Ediciones: Community (AGPL-3.0, gratuita), Enterprise y Developer (comerciales).",
          "IA: el complemento admite Ollama, LM Studio y LocalAI; según el README, la versión de código abierto instala las herramientas de IA por separado, pero su tabla de ediciones solo las incluye en las ediciones de pago.",
          "Los Desktop Editors gratuitos son una app aparte que, según el README, puede usar tus propias claves o modelos locales.",
          "La última versión es v10.0.0 del 12 de octubre de 2026; el último push del repositorio fue el 13 de noviembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, el README, el centro de ayuda y el sitio; no se ha probado ONLYOFFICE Docs de forma práctica."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir ONLYOFFICE Docs",
        "content": [
          "**Ejecuta la edición Community con un comando de Docker, conéctala a tu plataforma y luego añade el complemento de IA y un proveedor de modelos locales.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[ONLYOFFICE Docs](https://www.onlyoffice.com/es/docs)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Centro de ayuda: instalar con Docker](https://helpcenter.onlyoffice.com/es/docs/installation/community/docker/installing/install)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[DocumentServer en GitHub](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones de DocumentServer](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "Elemento": "Configurar IA local",
            "Enlace": "[Centro de ayuda: guía de Ollama](https://helpcenter.onlyoffice.com/es/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "El README da `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver` para Community, con JWT activado por defecto; define tu propio JWT_SECRET y usa el mismo valor en tu integración. El centro de ayuda también documenta instalaciones en Linux y Windows, y la versión 10.0 mueve las instalaciones DEB y RPM al puerto 8083. Para la versión Docker indica una CPU de doble núcleo a 2 GHz, 4 GB de RAM, 40 GB de disco libre y 4 GB de swap. Los editores están pensados para conectarse a una plataforma como ONLYOFFICE Workspace o a uno de los más de 50 conectores que cita el README."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "Atributo": "Última actualización",
            "ONLYOFFICE Docs": "13 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "ONLYOFFICE Docs": "AGPL-3.0 (Community); comercial (ediciones de pago)"
          },
          {
            "Atributo": "Plataforma",
            "ONLYOFFICE Docs": "Linux, Windows, Docker"
          },
          {
            "Atributo": "Modelos locales",
            "ONLYOFFICE Docs": "Con el complemento de IA: Ollama, LM Studio, LocalAI"
          },
          {
            "Atributo": "Precio",
            "ONLYOFFICE Docs": "Community gratuita; Enterprise y Developer de pago"
          },
          {
            "Atributo": "Empresa",
            "ONLYOFFICE Docs": "Ascensio System SIA, Riga, Letonia (página «Acerca de»)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace ONLYOFFICE Docs",
        "content": [
          "**ONLYOFFICE Docs (antes Document Server) es una suite ofimática colaborativa en línea que alojas tú mismo: visores y editores de documentos de texto, hojas de cálculo, presentaciones, formularios, PDF y diagramas, compatibles con los formatos Office Open XML.** El README cita coedición en tiempo real, comentarios, control de cambios, historial de versiones, complementos y macros, y una interfaz en 46 idiomas.",
          "Está pensado para conectarse a una plataforma, ya sea ONLYOFFICE Workspace o uno de los más de 50 conectores del README. Los Desktop Editors gratuitos para Windows, macOS y Linux y las apps móviles son productos aparte.",
          "En cuanto a la IA, la versión 10.0 añade una pestaña de herramientas de IA, y el README dice que puedes conectar cualquier modelo, también locales, con las herramientas de IA instaladas por separado en la versión de código abierto. El README describe las herramientas de IA como resumir, reescribir, traducir y analizar contenido dentro de los documentos. Como Docs es un editor de oficina, solo esta conexión de IA lo lleva a un directorio de IA local."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Servidor (Docker):** CPU de doble núcleo a 2 GHz, 4 GB de RAM, 40 GB libres y 4 GB de swap en un Linux amd64 o arm64 ([centro de ayuda](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Modelo local con Ollama:** el centro de ayuda indica 8 GB de RAM para 7B, 16 GB para 13B y 64 GB para 70B ([guía](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Tarjeta gráfica:** recomendable para una velocidad aceptable; solo con CPU es mucho más lento según la misma guía."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar ONLYOFFICE Docs con Ollama",
        "numberedItems": [
          "**Arranca el servidor:** `sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`, con tu propio secreto.",
          "**Conecta tu plataforma** con un conector como Nextcloud, Moodle u Odoo, usando el mismo secreto JWT.",
          "**Instala Ollama,** define `OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"` y `OLLAMA_CONTEXT_LENGTH=32768` y reinícialo ([guía](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Descarga un modelo,** por ejemplo con `ollama run llama3.2`.",
          "**Añade el complemento de IA,** abre la pestaña IA, Ajustes, editar modelos y añadir; elige Ollama y `http://localhost:11434`.",
          "**Asigna el modelo** a tareas como texto, imágenes o ayuda con código."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Instala el complemento de IA, abre su pestaña de IA y Ajustes, añade un modelo con Ollama, LM Studio o LocalAI como proveedor y asígnalo a tareas como texto, imágenes o ayuda con código.**"
        ],
        "columns": [
          "Proveedor",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Proveedor": "Ollama",
            "Qué dicen las fuentes": "Proveedor del complemento de IA, URL http://localhost:11434; requiere OLLAMA_ORIGINS=http://*,https://*,onlyoffice://* (centro de ayuda)"
          },
          {
            "Proveedor": "LM Studio",
            "Qué dicen las fuentes": "Proveedor por servidor local, con guía propia en el centro de ayuda"
          },
          {
            "Proveedor": "LocalAI",
            "Qué dicen las fuentes": "Proveedor por servidor local, con guía propia en el centro de ayuda"
          },
          {
            "Proveedor": "Proveedores en la nube",
            "Qué dicen las fuentes": "Anthropic, DeepSeek, Google Gemini, Groq, Mistral AI, OpenRouter y otros, cada uno con sus precios (centro de ayuda)"
          },
          {
            "Proveedor": "Coste",
            "Qué dicen las fuentes": "La IA local no tiene cargos por uso, ya que se ejecuta en tu propio hardware (centro de ayuda)"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Resumir, reescribir o traducir** texto dentro del documento con las herramientas de IA.",
          "**Coeditar en equipo** con comentarios, control de cambios e historial de versiones.",
          "**Trabajar con PDF y formularios** en los mismos editores.",
          "**Añadir edición a una plataforma existente** con un conector como Nextcloud."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El sitio web de ONLYOFFICE dice que puedes desplegar ONLYOFFICE y sus conexiones de IA por completo dentro de tu propia infraestructura para que ningún dato tenga que salir de tu red.** Con un proveedor de IA en la nube, el texto que envías a las herramientas de IA va a ese proveedor."
        ],
        "items": [
          "La [política de privacidad](https://www.onlyoffice.com/privacy) la emite Ascensio System SIA y cubre su sitio web y servicios relacionados; no describe qué hace con tus documentos un servidor Docs autoalojado.",
          "La versión 10.0 activa JWT por defecto; el README indica definir tu propio JWT_SECRET y usar el mismo valor en tu integración; de lo contrario, el contenedor genera uno aleatorio.",
          "El README cita más de 40 correcciones de seguridad en 10.0 y dice que las compilaciones Enterprise y Developer ahora usan Node.js 24.22.1, con ramas de corrección 10.0.2 y 9.4.2 para versiones anteriores; un servidor autoalojado necesita actualizaciones periódicas.",
          "El valor de OLLAMA_ORIGINS del centro de ayuda admite cualquier origen http, https u onlyoffice, así que deja el puerto de Ollama accesible solo desde equipos de confianza."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Arrancar sin tu propio JWT_SECRET.** Un secreto aleatorio cambia al reiniciar y rompe las integraciones ([centro de ayuda](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Usar localhost para Ollama si Docs va en un contenedor.** Usa una dirección accesible para navegador y servidor ([guía](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Dejar una ventana de contexto pequeña.** El chat de IA necesita una grande; la guía fija 32768 tokens.",
          "**Abrir el puerto de Ollama a cualquiera.** Con `OLLAMA_HOST=0.0.0.0` acepta conexiones sin contraseña: limítalo a una red de confianza.",
          "**No montar volúmenes.** Son necesarios para conservar los datos entre reinicios ([README](https://github.com/ONLYOFFICE/DocumentServer#readme))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docs frente a alternativas",
        "content": [
          "Son otras formas de llevar la IA al trabajo con documentos; ninguna sustituye directamente a un servidor de editores alojado."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "ONLYOFFICE Docs",
            "Elígela si": "Quieres alojar editores de oficina colaborativos y añadir un proveedor de IA local",
            "Precio": "Community gratuita"
          },
          {
            "Herramienta": "[GenOffice](/es/power-local-llm/genoffice-review)",
            "Elígela si": "Quieres una suite de oficina de escritorio con agente de IA integrado",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Presenton](/es/power-local-llm/presenton-review)",
            "Elígela si": "Solo necesitas presentaciones generadas por IA con Ollama o LM Studio",
            "Precio": "Freemium"
          },
          {
            "Herramienta": "[Oleafly](/es/power-local-llm/oleafly-review)",
            "Elígela si": "Escribes en LaTeX, Typst o Markdown y quieres colaborar en tu propio servidor",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿ONLYOFFICE Docs es gratuito?",
            "a": "La edición Community es gratuita y de código abierto con AGPL-3.0; el README recomienda hasta 20 usuarios y menciona soporte por foro y GitHub sin garantía de tiempo de respuesta. Enterprise y Developer son comerciales."
          },
          {
            "q": "¿Incluye IA?",
            "a": "Según el README, la versión de código abierto instala las herramientas de IA por separado, pero su tabla de ediciones incluye las herramientas de IA en el editor y los modelos locales o sin conexión solo para Enterprise y Developer. Comprueba tu edición y la documentación del complemento antes de depender de ello."
          },
          {
            "q": "¿Puedo usarlo sin la parte de IA?",
            "a": "Sí. El complemento de IA es opcional; los editores, la coedición, los comentarios y el historial de versiones funcionan sin él, según el README."
          },
          {
            "q": "¿Hay una versión de escritorio gratuita con IA local?",
            "a": "Según el README, los Desktop Editors gratuitos para Windows, macOS y Linux permiten usar IA con tus propias claves o modelos locales. Son una app distinta del servidor que se reseña aquí."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "ONLYOFFICE Docs encaja con equipos que ya quieren alojar sus propios editores de oficina y desean probar a dirigir las herramientas de IA de los editores a Ollama, LM Studio o LocalAI.",
          "Las reservas: Docs es un servidor ofimático, no un producto de IA; las fuentes discrepan sobre qué edición incluye herramientas de IA; Community no tiene soporte garantizado y se recomienda hasta 20 usuarios; un servidor autoalojado necesita actualizaciones de seguridad periódicas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — ediciones, comando de instalación, cambios de 10.0, notas de seguridad.",
          "[Centro de ayuda: instalación con Docker](https://helpcenter.onlyoffice.com/es/docs/installation/community/docker/installing/install) — requisitos del sistema y puesta en marcha.",
          "[Centro de ayuda: guía de Ollama](https://helpcenter.onlyoffice.com/es/ai/installation/local-ai-deployment/ollama) — configuración de IA local y valor de OLLAMA_ORIGINS.",
          "[Centro de ayuda: licencias y precios de IA](https://helpcenter.onlyoffice.com/es/ai/gettingstarted/licensing-pricing) — precios de proveedores y costes de la IA local.",
          "[Página de IA de ONLYOFFICE](https://www.onlyoffice.com/es/ai-assistants) — posicionamiento y declaración sobre el despliegue propio.",
          "[Acerca de ONLYOFFICE](https://www.onlyoffice.com/es/about) — empresa y domicilio."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de GenOffice](/es/power-local-llm/genoffice-review) — una suite de oficina de escritorio con agente de IA integrado.",
          "[Reseña de Presenton](/es/power-local-llm/presenton-review) — presentaciones con IA y modelos locales.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-fr.webp",
    "title": "ONLYOFFICE Docs Review : bureautique hébergée, IA locale",
    "seoTitle": "ONLYOFFICE Docs Review : bureautique hébergée, IA locale",
    "intro": "ONLYOFFICE Docs est un serveur d’éditeurs auto-hébergé pour documents, feuilles de calcul, présentations et PDF. Ce n’est pas un produit d’IA : son lien avec l’IA locale passe par un module d’IA qui peut connecter les éditeurs à Ollama, LM Studio ou LocalAI. Cet article couvre l’installation, la connexion à l’IA, le traitement des données, les limites des éditions et les alternatives.",
    "metaDescription": "ONLYOFFICE Docs : coédition sur votre propre serveur et modèle local via Ollama ou LM Studio. Installation, matériel, éditions et alternatives.",
    "twitterDescription": "ONLYOFFICE Docs : coédition sur votre propre serveur et modèle local via Ollama ou LM Studio. Installation, matériel, éditions et alternatives.",
    "audience": "Administrateurs et petites équipes qui veulent déjà héberger leurs éditeurs bureautiques et pointer les outils d’IA des éditeurs vers un modèle local, en acceptant que les fonctions d’IA dépendent de l’édition et du module.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "test onlyoffice docs",
      "onlyoffice ia locale",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "éditeurs bureautiques auto-hébergés"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Avec ONLYOFFICE Docs, votre équipe coédite documents, feuilles de calcul, présentations et PDF sur son propre serveur, et le module d’IA peut relier les éditeurs à un modèle local via Ollama, LM Studio ou LocalAI.** **L’édition Community est gratuite sous AGPL-3.0. Le tableau des éditions du README place les outils d’IA de l’éditeur dans les éditions payantes, tandis que les notes de la 10.0 indiquent que la version open source les installe séparément.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer ONLYOFFICE Docs ?",
        "answer": "Parce que vous coéditez vos fichiers bureautiques sur votre serveur et pouvez diriger le module d’IA vers un modèle que vous exploitez, de sorte que le texte va à votre modèle plutôt qu’à un fournisseur cloud. Le centre d’aide documente Ollama (URL par défaut http://localhost:11434), LM Studio et LocalAI.",
        "bullets": [
          "Community est gratuite sous AGPL-3.0 et s’installe avec une seule commande Docker ; le README recommande jusqu’à 20 utilisateurs et ne promet aucun délai de réponse du support.",
          "Pour Ollama, le centre d’aide indique de définir OLLAMA_ORIGINS sur http://*,https://*,onlyoffice://* afin que les éditeurs puissent l’atteindre.",
          "La version 10.0.0 (12 octobre 2026) active JWT par défaut et déplace les installations DEB et RPM vers le port 8083."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir ONLYOFFICE Docs",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is"
      },
      {
        "label": "Matériel requis",
        "anchor": "requirements"
      },
      {
        "label": "Installer ONLYOFFICE Docs avec Ollama",
        "anchor": "setup"
      },
      {
        "label": "Modèles et installation locale",
        "anchor": "local-setup"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "ONLYOFFICE Docs est un serveur d’éditeurs auto-hébergé pour documents, feuilles de calcul, présentations et PDF, dont le module d’IA peut se connecter à des modèles locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous faites tourner le Document Server (Docker est le plus simple), le reliez à une plateforme ou à un connecteur, puis ajoutez un fournisseur d’IA comme Ollama dans les réglages du module."
          }
        ],
        "items": [
          "Installation : `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver` ; le centre d’aide indique un processeur double cœur, 4 Go de RAM et 40 Go de disque pour la version Docker.",
          "Éditions : Community (AGPL-3.0, gratuite), Enterprise et Developer (commerciales).",
          "IA : le module prend en charge Ollama, LM Studio et LocalAI ; selon le README, la version open source installe les outils d’IA séparément, mais son tableau des éditions ne les liste que pour les éditions payantes.",
          "Les Desktop Editors gratuits sont une application distincte qui, selon le README, peut utiliser vos propres clés ou des modèles locaux.",
          "La dernière version est v10.0.0 du 12 octobre 2026 ; le dernier push du dépôt date du 13 novembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, le README, le centre d’aide et le site ; ONLYOFFICE Docs n’a pas été essayé en pratique."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir ONLYOFFICE Docs",
        "content": [
          "**Lancez l’édition Community avec une commande Docker, reliez-la à votre plateforme, puis ajoutez le module d’IA et un fournisseur de modèles locaux.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[ONLYOFFICE Docs](https://www.onlyoffice.com/fr/docs)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Centre d’aide : installation avec Docker](https://helpcenter.onlyoffice.com/fr/docs/installation/community/docker/installing/install)"
          },
          {
            "Élément": "Code source",
            "Lien": "[DocumentServer sur GitHub](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions de DocumentServer](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "Élément": "Configurer l’IA locale",
            "Lien": "[Centre d’aide : guide Ollama](https://helpcenter.onlyoffice.com/fr/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "Le README donne `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver` pour Community, avec JWT activé par défaut ; définissez votre propre JWT_SECRET et utilisez la même valeur dans votre intégration. Le centre d’aide documente aussi des installations sous Linux et Windows, et la version 10.0 déplace les installations DEB et RPM vers le port 8083. Pour la version Docker, il indique un processeur double cœur à 2 GHz, 4 Go de RAM, 40 Go d’espace disque libre et 4 Go de swap. Les éditeurs sont prévus pour être connectés à une plateforme comme ONLYOFFICE Workspace ou à l’un des plus de 50 connecteurs cités dans le README."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "Critère": "Version",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "ONLYOFFICE Docs": "13 novembre 2026"
          },
          {
            "Critère": "Licence",
            "ONLYOFFICE Docs": "AGPL-3.0 (Community) ; commerciale (éditions payantes)"
          },
          {
            "Critère": "Plateforme",
            "ONLYOFFICE Docs": "Linux, Windows, Docker"
          },
          {
            "Critère": "Modèles locaux",
            "ONLYOFFICE Docs": "Via le module d’IA : Ollama, LM Studio, LocalAI"
          },
          {
            "Critère": "Prix",
            "ONLYOFFICE Docs": "Community gratuite ; Enterprise et Developer payantes"
          },
          {
            "Critère": "Société",
            "ONLYOFFICE Docs": "Ascensio System SIA, Riga, Lettonie (page À propos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait ONLYOFFICE Docs",
        "content": [
          "**ONLYOFFICE Docs (anciennement Document Server) est une suite bureautique collaborative en ligne que vous hébergez vous-même : visionneuses et éditeurs de documents texte, feuilles de calcul, présentations, formulaires, PDF et diagrammes, compatibles avec les formats Office Open XML.** Le README cite la co-édition en temps réel, les commentaires, le suivi des modifications, l’historique des versions, les modules et macros, ainsi qu’une interface en 46 langues.",
          "Il est conçu pour être connecté à une plateforme, soit ONLYOFFICE Workspace, soit l’un des plus de 50 connecteurs du README. Les Desktop Editors gratuits pour Windows, macOS et Linux et les applications mobiles sont des produits distincts.",
          "Côté IA, la version 10.0 ajoute un onglet d’outils d’IA, et le README dit que vous pouvez connecter n’importe quel modèle, y compris local, les outils d’IA étant installés séparément dans la version open source. Le README décrit les outils d’IA comme résumer, réécrire, traduire et analyser le contenu des documents. Comme Docs est un éditeur bureautique, seule cette connexion à l’IA le fait entrer dans un annuaire d’IA locale."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Matériel requis",
        "items": [
          "**Serveur (Docker) :** processeur double cœur à 2 GHz, 4 Go de RAM, 40 Go libres et 4 Go de swap sur un hôte Linux amd64 ou arm64 ([centre d’aide](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Modèle local avec Ollama :** le centre d’aide indique 8 Go de RAM pour un 7B, 16 Go pour un 13B et 64 Go pour un 70B ([guide](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Carte graphique :** recommandée pour une vitesse correcte ; en CPU seul, les réponses sont bien plus lentes selon le même guide."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer ONLYOFFICE Docs avec Ollama",
        "numberedItems": [
          "**Démarrez le serveur :** `sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`, avec votre propre secret.",
          "**Reliez votre plateforme** avec un connecteur, par exemple Nextcloud, Moodle ou Odoo, avec le même secret JWT.",
          "**Installez Ollama,** définissez `OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"` et `OLLAMA_CONTEXT_LENGTH=32768`, puis redémarrez-le ([guide](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Téléchargez un modèle,** par exemple avec `ollama run llama3.2`.",
          "**Ajoutez le module d’IA,** ouvrez l’onglet IA puis les réglages, modification des modèles, ajouter ; choisissez Ollama et `http://localhost:11434`.",
          "**Attribuez le modèle** à des tâches : texte, images ou aide au code."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et installation locale",
        "content": [
          "**Installez le module d’IA, ouvrez son onglet d’IA puis les paramètres, ajoutez un modèle avec Ollama, LM Studio ou LocalAI comme fournisseur et attribuez-le à des tâches comme le texte, les images ou l’aide au code.**"
        ],
        "columns": [
          "Fournisseur",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Fournisseur": "Ollama",
            "Ce que disent les sources": "Fournisseur du module d’IA, URL http://localhost:11434 ; exige OLLAMA_ORIGINS=http://*,https://*,onlyoffice://* (centre d’aide)"
          },
          {
            "Fournisseur": "LM Studio",
            "Ce que disent les sources": "Fournisseur via serveur local, avec son propre guide dans le centre d’aide"
          },
          {
            "Fournisseur": "LocalAI",
            "Ce que disent les sources": "Fournisseur via serveur local, avec son propre guide dans le centre d’aide"
          },
          {
            "Fournisseur": "Fournisseurs cloud",
            "Ce que disent les sources": "Anthropic, DeepSeek, Google Gemini, Groq, Mistral AI, OpenRouter et d’autres, chacun avec ses tarifs (centre d’aide)"
          },
          {
            "Fournisseur": "Coût",
            "Ce que disent les sources": "L’IA locale n’entraîne aucun frais par usage, car elle tourne sur votre propre matériel (centre d’aide)"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Résumer, reformuler ou traduire** un texte dans le document avec les outils d’IA.",
          "**Coéditer en équipe** avec commentaires, suivi des modifications et historique.",
          "**Travailler sur PDF et formulaires** dans les mêmes éditeurs.",
          "**Ajouter l’édition à une plateforme existante** avec un connecteur comme Nextcloud."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le site d’ONLYOFFICE indique que vous pouvez déployer ONLYOFFICE et ses connexions d’IA entièrement dans votre propre infrastructure, sans qu’aucune donnée ait à quitter votre réseau.** Avec un fournisseur d’IA cloud, le texte envoyé aux outils d’IA part chez ce fournisseur."
        ],
        "items": [
          "La [politique de confidentialité](https://www.onlyoffice.com/privacy), publiée par Ascensio System SIA, couvre son site web et ses services associés ; elle ne décrit pas ce que fait un serveur Docs auto-hébergé de vos documents.",
          "La version 10.0 active JWT par défaut ; le README indique de définir votre propre JWT_SECRET et d’utiliser la même valeur dans votre intégration, faute de quoi le conteneur en génère un aléatoire.",
          "Le README cite plus de 40 correctifs de sécurité dans la 10.0 et dit que les builds Enterprise et Developer tournent désormais sur Node.js 24.22.1, avec des branches de correctifs 10.0.2 et 9.4.2 pour les versions plus anciennes ; un serveur auto-hébergé exige des mises à jour régulières.",
          "La valeur OLLAMA_ORIGINS du centre d’aide autorise toute origine http, https ou onlyoffice ; ne laissez donc le port d’Ollama accessible qu’aux machines de confiance."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Démarrer sans votre propre JWT_SECRET.** Un secret aléatoire change au redémarrage et casse les intégrations ([centre d’aide](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Utiliser localhost pour Ollama quand Docs tourne dans un conteneur.** Prenez une adresse accessible au navigateur et au serveur ([guide](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Garder une petite fenêtre de contexte.** Le chat IA en demande une grande ; le guide règle 32768 jetons.",
          "**Ouvrir le port d’Ollama à tous.** Avec `OLLAMA_HOST=0.0.0.0`, il accepte des connexions sans mot de passe : limitez-le à un réseau de confiance.",
          "**Oublier les volumes.** Montez-les pour conserver les données entre redémarrages ([README](https://github.com/ONLYOFFICE/DocumentServer#readme))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docs face aux alternatives",
        "content": [
          "Ce sont d’autres façons d’apporter l’IA au travail sur documents ; aucune ne remplace à l’identique un serveur d’éditeurs hébergé."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "ONLYOFFICE Docs",
            "À choisir si": "Vous voulez héberger des éditeurs bureautiques collaboratifs et brancher un fournisseur d’IA local",
            "Prix": "Community gratuite"
          },
          {
            "Outil": "[GenOffice](/fr/power-local-llm/genoffice-review)",
            "À choisir si": "Vous voulez une suite bureautique de bureau avec agent d’IA intégré",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Presenton](/fr/power-local-llm/presenton-review)",
            "À choisir si": "Il vous faut seulement des présentations générées par IA avec Ollama ou LM Studio",
            "Prix": "Freemium"
          },
          {
            "Outil": "[Oleafly](/fr/power-local-llm/oleafly-review)",
            "À choisir si": "Vous rédigez en LaTeX, Typst ou Markdown et voulez collaborer sur votre propre serveur",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "ONLYOFFICE Docs est-il gratuit ?",
            "a": "L’édition Community est gratuite et open source sous AGPL-3.0 ; le README recommande jusqu’à 20 utilisateurs et cite un support par forum et GitHub sans délai de réponse garanti. Enterprise et Developer sont commerciales."
          },
          {
            "q": "Inclut-il de l’IA ?",
            "a": "Selon le README, la version open source installe les outils d’IA séparément, mais son tableau des éditions ne liste les outils d’IA dans l’éditeur et les modèles locaux ou hors ligne que pour Enterprise et Developer. Vérifiez votre édition et la documentation du module avant de vous y fier."
          },
          {
            "q": "Puis-je l’utiliser sans la partie IA ?",
            "a": "Oui. Le module d’IA est un ajout facultatif ; selon le README, les éditeurs, la co-édition, les commentaires et l’historique des versions fonctionnent sans lui."
          },
          {
            "q": "Existe-t-il une version de bureau gratuite avec IA locale ?",
            "a": "Selon le README, les Desktop Editors gratuits pour Windows, macOS et Linux permettent d’utiliser l’IA avec vos propres clés ou des modèles locaux. Ils forment une application distincte du serveur testé ici."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "ONLYOFFICE Docs convient aux équipes qui veulent déjà héberger leurs propres éditeurs bureautiques et souhaitent essayer de pointer les outils d’IA des éditeurs vers Ollama, LM Studio ou LocalAI.",
          "Les réserves : Docs est un serveur bureautique, pas un produit d’IA ; les sources divergent sur l’édition qui inclut les outils d’IA ; Community n’a pas de support garanti et est recommandée jusqu’à 20 utilisateurs ; un serveur auto-hébergé exige des mises à jour de sécurité régulières."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — éditions, commande d’installation, changements de la 10.0, notes de sécurité.",
          "[Centre d’aide : installation avec Docker](https://helpcenter.onlyoffice.com/fr/docs/installation/community/docker/installing/install) — configuration requise et mise en place.",
          "[Centre d’aide : guide Ollama](https://helpcenter.onlyoffice.com/fr/ai/installation/local-ai-deployment/ollama) — configuration de l’IA locale et valeur OLLAMA_ORIGINS.",
          "[Centre d’aide : licences et tarifs de l’IA](https://helpcenter.onlyoffice.com/fr/ai/gettingstarted/licensing-pricing) — tarifs des fournisseurs et coût de l’IA locale.",
          "[Page IA d’ONLYOFFICE](https://www.onlyoffice.com/fr/ai-assistants) — positionnement et déclaration sur le déploiement en interne.",
          "[À propos d’ONLYOFFICE](https://www.onlyoffice.com/fr/about) — société et siège."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[GenOffice Review](/fr/power-local-llm/genoffice-review) — une suite bureautique de bureau avec agent d’IA intégré.",
          "[Avis sur Presenton](/fr/power-local-llm/presenton-review) — présentations générées par IA avec des modèles locaux.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-ja.webp",
    "title": "ONLYOFFICE Docsレビュー：ローカルAI対応",
    "seoTitle": "ONLYOFFICE Docsレビュー：ローカルAI対応",
    "intro": "ONLYOFFICE Docsは、文書・表計算・プレゼン・PDFを扱うセルフホスト型のエディタサーバーです。AI製品ではなく、ローカルAIとの接点はAIプラグインで、エディタをOllama、LM Studio、LocalAIにつなげられます。このレビューでは、インストール、AI連携、データの扱い、エディションごとの制限、代替ツールを取り上げます。",
    "metaDescription": "ONLYOFFICE Docsは自社サーバーで共同編集し、OllamaやLM Studioのモデルにつなげます。導入手順と要件を解説。",
    "twitterDescription": "ONLYOFFICE Docsは自社サーバーで共同編集し、OllamaやLM Studioのモデルにつなげます。導入手順と要件を解説。",
    "audience": "すでにオフィスエディタを自前で運用したく、エディタのAI機能をローカルモデルに向けてみたい管理者や小規模チーム。AI機能がエディションとプラグインに左右されることを理解している方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "onlyoffice docs レビュー",
      "onlyoffice ローカルai",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "セルフホスト オフィスエディタ"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ONLYOFFICE Docsなら、文書・表計算・プレゼン・PDFを自社サーバーで共同編集でき、AIプラグインでOllama、LM Studio、LocalAI経由のローカルモデルに接続できます。** **Community版はAGPL-3.0で無料です。READMEのエディション表はエディタ内AIツールを有料版に挙げる一方、10.0の説明ではオープンソース版は別途インストールするとしています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "ONLYOFFICE Docsを試す理由は？",
        "answer": "自社サーバーでオフィス文書を共同編集でき、AIプラグインを自分で動かすモデルに向けられるため、テキストはクラウド事業者ではなく自分のモデルに送られます。ヘルプセンターはOllama（既定のURLはhttp://localhost:11434）、LM Studio、LocalAIを解説しています。",
        "bullets": [
          "CommunityはAGPL-3.0で無料、Dockerコマンド1つで導入できます。READMEは最大20ユーザーを推奨し、サポートの応答時間は約束していません。",
          "Ollamaを使う場合、ヘルプセンターはエディタから到達できるようOLLAMA_ORIGINSをhttp://*,https://*,onlyoffice://*に設定するよう案内しています。",
          "バージョン10.0.0（2026年10月12日）ではJWTが既定で有効になり、DEBとRPMのインストールはポート8083に変わりました。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "ONLYOFFICE Docsの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "requirements"
      },
      {
        "label": "OllamaでONLYOFFICE Docsを使う手順",
        "anchor": "setup"
      },
      {
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "よくあるミス",
        "anchor": "common-mistakes"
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
            "text": "ONLYOFFICE Docsは、文書・表計算・プレゼン・PDF用のセルフホスト型エディタサーバーで、AIプラグインからローカルモデルに接続できます。"
          },
          {
            "type": "plain-terms",
            "text": "Document Serverを自分で動かし（Dockerが最も簡単）、プラットフォームやコネクタにつないだうえで、プラグイン設定にOllamaなどのAIプロバイダーを追加します。"
          }
        ],
        "items": [
          "インストール：`sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`。ヘルプセンターはDocker版にデュアルコアCPU、RAM 4 GB、ディスク40 GBを挙げています。",
          "エディション：Community（AGPL-3.0、無料）、Enterprise、Developer（商用）。",
          "AI：プラグインはOllama、LM Studio、LocalAIに対応します。READMEはオープンソース版でAIツールを別途インストールするとしますが、エディション表では有料版のみに挙げています。",
          "無料のデスクトップエディタは別アプリで、READMEによれば自分のキーやローカルモデルを使えます。",
          "最新リリースは2026年10月12日のv10.0.0で、リポジトリの最終pushは2026年11月13日です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、README、ヘルプセンター、公式サイトに基づきます。実機では検証していません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ONLYOFFICE Docsの入手",
        "content": [
          "**Community版をDockerコマンド1つで起動し、プラットフォームに接続してから、AIプラグインとローカルモデルのプロバイダーを追加します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[ONLYOFFICE Docs](https://www.onlyoffice.com/ja/docs)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ヘルプセンター：Dockerでのインストール](https://helpcenter.onlyoffice.com/ja/docs/installation/community/docker/installing/install)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのDocumentServer](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "項目": "リリース",
            "リンク": "[DocumentServerのリリース](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "項目": "ローカルAIの設定",
            "リンク": "[ヘルプセンター：Ollamaガイド](https://helpcenter.onlyoffice.com/ja/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "READMEはCommunity向けに`sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`を示しており、JWTは既定で有効です。独自のJWT_SECRETを設定し、連携側でも同じ値を使ってください。ヘルプセンターにはLinuxとWindowsへのインストールも記載があり、バージョン10.0ではDEBとRPMのインストールがポート8083に移りました。Docker版の要件として、2 GHzのデュアルコアCPU、RAM 4 GB、空きディスク40 GB、スワップ4 GBが挙げられています。エディタはONLYOFFICE WorkspaceやREADMEに記載の50以上のコネクタなど、プラットフォームに接続して使う想定です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "項目": "最終更新",
            "ONLYOFFICE Docs": "2026年11月13日"
          },
          {
            "項目": "ライセンス",
            "ONLYOFFICE Docs": "AGPL-3.0（Community）、商用（有料エディション）"
          },
          {
            "項目": "プラットフォーム",
            "ONLYOFFICE Docs": "Linux、Windows、Docker"
          },
          {
            "項目": "ローカルモデル",
            "ONLYOFFICE Docs": "AIプラグイン経由：Ollama、LM Studio、LocalAI"
          },
          {
            "項目": "価格",
            "ONLYOFFICE Docs": "Communityは無料、EnterpriseとDeveloperは有料"
          },
          {
            "項目": "運営会社",
            "ONLYOFFICE Docs": "Ascensio System SIA、ラトビア・リガ（会社概要ページ）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ONLYOFFICE Docsでできること",
        "content": [
          "**ONLYOFFICE Docs（旧Document Server）は、自分でホストするコラボレーション型のオンラインオフィススイートで、テキスト文書、表計算、プレゼン、フォーム、PDF、図表のビューアとエディタを備え、Office Open XML形式と互換性があります。** READMEにはリアルタイム共同編集、コメント、変更履歴、バージョン履歴、プラグインとマクロ、46言語のインターフェースが挙げられています。",
          "プラットフォームに接続して使う設計で、ONLYOFFICE WorkspaceまたはREADMEに記載の50以上のコネクタのいずれかを使います。Windows・macOS・Linux向けの無料デスクトップエディタとモバイルアプリは別製品です。",
          "AIについては、バージョン10.0でAIツールのタブが加わり、READMEによればローカルモデルを含む任意のモデルに接続でき、オープンソース版ではAIツールを別途インストールします。READMEはAIツールを、文書内の内容の要約、書き換え、翻訳、分析と説明しています。Docsはオフィスエディタなので、このAI連携があって初めてローカルAIのディレクトリに載ります。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "必要なハードウェア",
        "items": [
          "**サーバー（Docker）：**2GHzのデュアルコアCPU、RAM 4GB、空きディスク40GB、スワップ4GB、amd64またはarm64のLinux（[ヘルプセンター](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)）。",
          "**Ollamaのローカルモデル：**ヘルプセンターは7Bで8GB、13Bで16GB、70Bで64GBのRAMを挙げています（[手順](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)）。",
          "**GPU：**実用的な速度には推奨。CPUのみでも動きますが、同ガイドによると応答はかなり遅くなります。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "OllamaでONLYOFFICE Docsを使う手順",
        "numberedItems": [
          "**サーバーを起動：**`sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`（秘密鍵は自分の値に）。",
          "**プラットフォームを接続：**Nextcloud、Moodle、Odooなどのコネクタで、同じJWTの値を使います。",
          "**Ollamaを導入し、**`OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"`と`OLLAMA_CONTEXT_LENGTH=32768`を設定して再起動します（[手順](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)）。",
          "**モデルを取得：**例 `ollama run llama3.2`。",
          "**AIプラグインを追加し、**AIタブの設定でAIモデルの編集から追加。Ollamaと`http://localhost:11434`を指定します。",
          "**タスクに割り当て：**テキスト、画像、コーディング支援など。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**AIプラグインをインストールし、AIタブから設定を開いて、OllamaかLM Studio、LocalAIをプロバイダーとするモデルを追加し、テキスト、画像、コーディング支援などのタスクに割り当てます。**"
        ],
        "columns": [
          "プロバイダー",
          "情報源の内容"
        ],
        "rows": [
          {
            "プロバイダー": "Ollama",
            "情報源の内容": "AIプラグインのプロバイダー、URLはhttp://localhost:11434。OLLAMA_ORIGINS=http://*,https://*,onlyoffice://*が必要（ヘルプセンター）"
          },
          {
            "プロバイダー": "LM Studio",
            "情報源の内容": "ローカルサーバー経由のプロバイダーで、ヘルプセンターに専用ガイドあり"
          },
          {
            "プロバイダー": "LocalAI",
            "情報源の内容": "ローカルサーバー経由のプロバイダーで、ヘルプセンターに専用ガイドあり"
          },
          {
            "プロバイダー": "クラウドのプロバイダー",
            "情報源の内容": "Anthropic、DeepSeek、Google Gemini、Groq、Mistral AI、OpenRouterなど。料金は各社ごと（ヘルプセンター）"
          },
          {
            "プロバイダー": "費用",
            "情報源の内容": "ローカルAIは自分のハードウェアで動くため、利用ごとの課金はありません（ヘルプセンター）"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "items": [
          "**要約・書き換え・翻訳：**文書内でAIツールを使います。",
          "**チームで共同編集：**コメント、変更履歴、版管理を利用します。",
          "**PDFとフォーム：**同じエディタで扱えます。",
          "**既存の基盤に編集機能を追加：**Nextcloudなどのコネクタを使います。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ONLYOFFICEの公式サイトは、ONLYOFFICEとそのAI連携を自社のインフラ内だけで展開でき、データがネットワークの外に出る必要はないと述べています。** クラウドのAIプロバイダーを使う場合、AIツールに送ったテキストはそのプロバイダーに渡ります。"
        ],
        "items": [
          "[プライバシーポリシー](https://www.onlyoffice.com/privacy)はAscensio System SIAが発行したもので、同社のウェブサイトと関連サービスを対象としています。セルフホストしたDocsサーバーが文書をどう扱うかは書かれていません。",
          "バージョン10.0ではJWTが既定で有効です。READMEは独自のJWT_SECRETを設定し、連携側で同じ値を使うよう求めており、未設定の場合はコンテナがランダムな値を生成します。",
          "READMEは10.0で40件以上のセキュリティ修正があったと述べ、EnterpriseとDeveloperのビルドはNode.js 24.22.1で動き、旧バージョン向けに10.0.2と9.4.2の修正ブランチがあるとしています。セルフホストのサーバーには定期的な更新が必要です。",
          "ヘルプセンターのOLLAMA_ORIGINSの値は、あらゆるhttp、https、onlyofficeのオリジンを許可するため、Ollamaのポートは信頼できるマシンからのみ到達できるようにしてください。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるミス",
        "items": [
          "**JWT_SECRETを指定しない。**ランダムな値は再起動で変わり、連携が切れます（[ヘルプセンター](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)）。",
          "**コンテナ内のDocsからlocalhostのOllamaを指定する。**ブラウザとサーバーの両方から届くアドレスにします（[手順](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)）。",
          "**コンテキストを小さいままにする。**AIチャットには大きな値が必要で、ガイドは32768トークンにしています。",
          "**Ollamaのポートを誰にでも開く。**`OLLAMA_HOST=0.0.0.0`はパスワードなしで接続を受けるため、信頼できるネットワークに限定します。",
          "**ボリュームをマウントしない。**再起動後もデータを保つには必要です（[README](https://github.com/ONLYOFFICE/DocumentServer#readme)）。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docsと代替ツールの比較",
        "content": [
          "文書作業にAIを持ち込む別の方法です。ホスト型のエディタサーバーをそのまま置き換えるものはありません。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "ONLYOFFICE Docs",
            "向いている場合": "共同編集できるオフィスエディタを自前で運用し、ローカルAIのプロバイダーをつなぎたい",
            "料金": "Communityは無料"
          },
          {
            "ツール": "[GenOffice](/ja/power-local-llm/genoffice-review)",
            "向いている場合": "AIエージェント内蔵のデスクトップ型オフィススイートがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Presenton](/ja/power-local-llm/presenton-review)",
            "向いている場合": "OllamaやLM StudioでAI生成のスライドだけ作れればよい",
            "料金": "フリーミアム"
          },
          {
            "ツール": "[Oleafly](/ja/power-local-llm/oleafly-review)",
            "向いている場合": "LaTeX、Typst、Markdownで論文を書き、自分のサーバーで共同作業したい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ONLYOFFICE Docsは無料ですか。",
            "a": "Community版はAGPL-3.0のオープンソースで無料です。READMEは最大20ユーザーを推奨し、サポートはフォーラムとGitHubで、応答時間の保証はないとしています。EnterpriseとDeveloperは商用です。"
          },
          {
            "q": "AI機能は含まれていますか。",
            "a": "READMEはオープンソース版でAIツールを別途インストールするとしていますが、エディション表ではエディタ内のAIツールとローカル／オフラインモデルをEnterpriseとDeveloperのみに挙げています。利用前にエディションとプラグインのドキュメントを確認してください。"
          },
          {
            "q": "AI部分なしでも使えますか。",
            "a": "はい。AIプラグインは任意の追加機能で、READMEによればエディタ、共同編集、コメント、バージョン履歴はなくても動作します。"
          },
          {
            "q": "ローカルAIを使える無料のデスクトップ版はありますか。",
            "a": "READMEによれば、Windows、macOS、Linux向けの無料デスクトップエディタでは、自分のキーやローカルモデルでAIを使えます。ここで取り上げたサーバーとは別のアプリです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "ONLYOFFICE Docsは、すでにオフィスエディタを自前で運用したく、エディタのAIツールをOllama、LM Studio、LocalAIに向けて試したいチームに向いています。",
          "注意点は次のとおりです。Docsはオフィスサーバーであり、AI製品ではないこと、AIツールをどのエディションが含むかについて情報源の記述が食い違うこと、Communityには保証されたサポートがなく推奨は20ユーザーまでであること、セルフホストのサーバーには定期的なセキュリティ更新が要ることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — エディション、インストールコマンド、10.0の変更点、セキュリティの注記。",
          "[ヘルプセンター：Dockerインストール](https://helpcenter.onlyoffice.com/ja/docs/installation/community/docker/installing/install) — システム要件とセットアップ。",
          "[ヘルプセンター：Ollamaガイド](https://helpcenter.onlyoffice.com/ja/ai/installation/local-ai-deployment/ollama) — ローカルAIの設定とOLLAMA_ORIGINSの値。",
          "[ヘルプセンター：AIのライセンスと料金](https://helpcenter.onlyoffice.com/ja/ai/gettingstarted/licensing-pricing) — プロバイダーの料金とローカルAIの費用。",
          "[ONLYOFFICEのAIページ](https://www.onlyoffice.com/ja/ai-assistants) — 位置づけと自社インフラ内での展開に関する記述。",
          "[ONLYOFFICEについて](https://www.onlyoffice.com/ja/about) — 会社と登記地。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[GenOfficeレビュー](/ja/power-local-llm/genoffice-review) — AIエージェント内蔵のデスクトップ型オフィススイート。",
          "[Presentonレビュー](/ja/power-local-llm/presenton-review) — ローカルモデルでAIスライドを作成。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-zh.webp",
    "title": "ONLYOFFICE Docs 评测：本地 AI 自托管办公",
    "seoTitle": "ONLYOFFICE Docs 评测：本地 AI 自托管办公",
    "intro": "ONLYOFFICE Docs 是用于文档、表格、演示文稿和 PDF 的自托管编辑器服务器。它本身不是 AI 产品，与本地 AI 的关联在于 AI 插件，该插件可让编辑器连接 Ollama、LM Studio 或 LocalAI。本评测涵盖安装、AI 连接、数据处理、各版本限制和替代方案。",
    "metaDescription": "ONLYOFFICE Docs 可在自己的服务器上协同编辑，并通过 Ollama 或 LM Studio 连接本地模型。含安装与硬件要求。",
    "twitterDescription": "ONLYOFFICE Docs 可在自己的服务器上协同编辑，并通过 Ollama 或 LM Studio 连接本地模型。含安装与硬件要求。",
    "audience": "本来就想自己托管办公编辑器、并希望把编辑器的 AI 工具指向本地模型的管理员和小团队，且能接受 AI 功能取决于版本和插件。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "onlyoffice docs 评测",
      "onlyoffice 本地ai",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "自托管办公编辑器"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ONLYOFFICE Docs 让团队在自己的服务器上协同编辑文档、表格、演示文稿和 PDF，其 AI 插件可通过 Ollama、LM Studio 或 LocalAI 把编辑器连接到本地模型。** **Community 版按 AGPL-3.0 免费提供。README 版本表把编辑器内 AI 工具列在付费版，而 10.0 说明称开源版需单独安装。**",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 ONLYOFFICE Docs？",
        "answer": "因为你可以在自己的服务器上协同编辑办公文件，并把 AI 插件指向自己运行的模型，文本发给你的模型而非云端提供商。帮助中心记录了 Ollama（默认地址 http://localhost:11434）、LM Studio 和 LocalAI。",
        "bullets": [
          "Community 版采用 AGPL-3.0，免费，一条 Docker 命令即可安装；README 建议最多 20 名用户，且不承诺支持响应时间。",
          "使用 Ollama 时，帮助中心要求把 OLLAMA_ORIGINS 设为 http://*,https://*,onlyoffice://*，以便编辑器访问。",
          "10.0.0 版（2026年10月12日）默认启用 JWT，并将 DEB 和 RPM 安装改用 8083 端口。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 ONLYOFFICE Docs",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is"
      },
      {
        "label": "硬件要求",
        "anchor": "requirements"
      },
      {
        "label": "用 Ollama 配置 ONLYOFFICE Docs",
        "anchor": "setup"
      },
      {
        "label": "模型与本地设置",
        "anchor": "local-setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "隐私与局限",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
            "text": "ONLYOFFICE Docs 是用于文档、表格、演示文稿和 PDF 的自托管编辑器服务器，其 AI 插件可连接本地模型。"
          },
          {
            "type": "plain-terms",
            "text": "您自己运行 Document Server（用 Docker 最简单），把它连接到平台或连接器，再在插件设置中添加 Ollama 等 AI 提供商。"
          }
        ],
        "items": [
          "安装：`sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`；帮助中心对 Docker 版列出双核 CPU、4 GB 内存和 40 GB 磁盘。",
          "版本：Community（AGPL-3.0，免费）、Enterprise 和 Developer（商业版）。",
          "AI：插件支持 Ollama、LM Studio 和 LocalAI；README 称开源版需单独安装 AI 工具，但其版本表只在付费版本中列出这些工具。",
          "免费的桌面编辑器是另一款应用，README 称它可使用您自己的密钥或本地模型。",
          "最新发布为 2026年10月12日的 v10.0.0；仓库最近一次推送在 2026年11月13日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库、README、帮助中心和官网撰写；未对 ONLYOFFICE Docs 进行实际测试。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 ONLYOFFICE Docs",
        "content": [
          "**用一条 Docker 命令运行 Community 版，连接到您的平台，然后添加 AI 插件和本地模型提供商。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[ONLYOFFICE Docs](https://www.onlyoffice.com/zh/docs)"
          },
          {
            "项目": "文档",
            "链接": "[帮助中心：使用 Docker 安装](https://helpcenter.onlyoffice.com/zh/docs/installation/community/docker/installing/install)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 DocumentServer](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "项目": "发布版本",
            "链接": "[DocumentServer 发布页](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "项目": "设置本地AI",
            "链接": "[帮助中心：Ollama 指南](https://helpcenter.onlyoffice.com/zh/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "README 给出的 Community 命令为 `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`，JWT 默认启用；请设置自己的 JWT_SECRET，并在集成中使用相同的值。帮助中心还记录了 Linux 和 Windows 上的安装，10.0 版把 DEB 和 RPM 安装改到 8083 端口。对 Docker 版，它列出 2 GHz 双核 CPU、4 GB 内存、40 GB 可用磁盘和 4 GB 交换空间。编辑器需连接到平台使用，例如 ONLYOFFICE Workspace 或 README 中提到的 50 多个连接器之一。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "项目": "版本",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "项目": "最后更新",
            "ONLYOFFICE Docs": "2026年11月13日"
          },
          {
            "项目": "许可证",
            "ONLYOFFICE Docs": "AGPL-3.0（Community）；商业许可（付费版本）"
          },
          {
            "项目": "平台",
            "ONLYOFFICE Docs": "Linux、Windows、Docker"
          },
          {
            "项目": "本地模型",
            "ONLYOFFICE Docs": "通过 AI 插件：Ollama、LM Studio、LocalAI"
          },
          {
            "项目": "价格",
            "ONLYOFFICE Docs": "Community 免费；Enterprise 和 Developer 付费"
          },
          {
            "项目": "公司",
            "ONLYOFFICE Docs": "Ascensio System SIA，拉脱维亚里加（关于页面）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ONLYOFFICE Docs 能做什么",
        "content": [
          "**ONLYOFFICE Docs（原 Document Server）是您自己托管的协作式在线办公套件，提供文本文档、电子表格、演示文稿、表单、PDF 和图表的查看器与编辑器，兼容 Office Open XML 格式。** README 列出实时协同编辑、批注、修订跟踪、版本历史、插件与宏，以及 46 种语言的界面。",
          "它需要连接到平台使用，可以是 ONLYOFFICE Workspace，也可以是 README 中提到的 50 多个连接器之一。适用于 Windows、macOS 和 Linux 的免费桌面编辑器以及移动应用是另外的产品。",
          "在 AI 方面，10.0 版新增了 AI 工具选项卡，README 称可连接任何模型，包括本地模型，开源版需单独安装 AI 工具。README 把 AI 工具描述为对文档内容进行摘要、改写、翻译和分析。由于 Docs 是办公编辑器，只有这一 AI 连接才使它进入本地 AI 目录。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "硬件要求",
        "items": [
          "**服务器（Docker）：**2 GHz 双核 CPU、4 GB 内存、40 GB 可用磁盘、4 GB 交换空间，amd64 或 arm64 Linux（[帮助中心](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)）。",
          "**Ollama 本地模型：**帮助中心给出 7B 需 8 GB、13B 需 16 GB、70B 需 64 GB 内存（[指南](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)）。",
          "**显卡：**要有可接受的速度建议配备；指南称仅用 CPU 会慢很多。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "用 Ollama 配置 ONLYOFFICE Docs",
        "numberedItems": [
          "**启动服务器：**`sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`，密钥换成你自己的。",
          "**连接平台：**用 Nextcloud、Moodle、Odoo 等连接器，并使用同一 JWT 密钥。",
          "**安装 Ollama，**设置 `OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"` 和 `OLLAMA_CONTEXT_LENGTH=32768` 后重启（[指南](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)）。",
          "**下载模型，**例如 `ollama run llama3.2`。",
          "**添加 AI 插件，**在 AI 选项卡的设置中编辑 AI 模型并添加，选择 Ollama 与 `http://localhost:11434`。",
          "**分配任务：**文本、图像或编程辅助等。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**安装 AI 插件，打开其 AI 选项卡和设置，以 Ollama、LM Studio 或 LocalAI 为提供商添加模型，再把模型分配给文本、图像或编程辅助等任务。**"
        ],
        "columns": [
          "提供商",
          "资料来源所述"
        ],
        "rows": [
          {
            "提供商": "Ollama",
            "资料来源所述": "AI 插件中的提供商，地址 http://localhost:11434；需要 OLLAMA_ORIGINS=http://*,https://*,onlyoffice://*（帮助中心）"
          },
          {
            "提供商": "LM Studio",
            "资料来源所述": "通过本地服务器接入的提供商，帮助中心有专门指南"
          },
          {
            "提供商": "LocalAI",
            "资料来源所述": "通过本地服务器接入的提供商，帮助中心有专门指南"
          },
          {
            "提供商": "云端提供商",
            "资料来源所述": "Anthropic、DeepSeek、Google Gemini、Groq、Mistral AI、OpenRouter 等，各自定价（帮助中心）"
          },
          {
            "提供商": "费用",
            "资料来源所述": "本地 AI 运行在您自己的硬件上，没有按次计费（帮助中心）"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**在文档内总结、改写或翻译**文本。",
          "**团队协同编辑：**使用批注、修订和版本历史。",
          "**处理 PDF 和表单，**无需换工具。",
          "**给现有平台增加编辑功能，**例如通过 Nextcloud 连接器。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**ONLYOFFICE 官网称，您可以把 ONLYOFFICE 及其 AI 连接完全部署在自己的基础设施内，数据无需离开您的网络。** 使用云端 AI 提供商时，您发送给 AI 工具的文本会进入该提供商。"
        ],
        "items": [
          "[隐私政策](https://www.onlyoffice.com/privacy)由 Ascensio System SIA 发布，涵盖其网站和相关服务，并未说明自托管的 Docs 服务器如何处理您的文档。",
          "10.0 版默认启用 JWT；README 要求设置自己的 JWT_SECRET 并在集成中使用相同的值，否则容器会生成一个随机值。",
          "README 称 10.0 修复了 40 多个安全问题，并称 Enterprise 和 Developer 构建现运行于 Node.js 24.22.1，旧版本另有 10.0.2 和 9.4.2 两个修复分支；自托管服务器需要定期更新。",
          "帮助中心给出的 OLLAMA_ORIGINS 值允许任何 http、https 或 onlyoffice 来源，因此请让 Ollama 端口只对您信任的机器开放。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**不设置自己的 JWT_SECRET。**随机密钥重启后会变化，导致集成中断（[帮助中心](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)）。",
          "**Docs 在容器里却用 localhost 访问 Ollama。**应使用浏览器和服务器都能访问的地址（[指南](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)）。",
          "**保留过小的上下文窗口。**AI 聊天需要大窗口，指南设为 32768 token。",
          "**向所有人开放 Ollama 端口。**设置 `OLLAMA_HOST=0.0.0.0` 后连接无需密码，只应允许可信网络。",
          "**不挂载数据卷。**要在重启后保留数据必须挂载（[README](https://github.com/ONLYOFFICE/DocumentServer#readme)）。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docs 与同类工具对比",
        "content": [
          "以下是把 AI 带入文档工作的其他途径，没有哪一个能直接替代托管式编辑器服务器。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "ONLYOFFICE Docs",
            "适合场景": "想托管协作式办公编辑器并接入本地 AI 提供商",
            "价格": "Community 免费"
          },
          {
            "工具": "[GenOffice](/zh/power-local-llm/genoffice-review)",
            "适合场景": "想要内置 AI 智能体的桌面办公套件",
            "价格": "免费"
          },
          {
            "工具": "[Presenton](/zh/power-local-llm/presenton-review)",
            "适合场景": "只需要借助 Ollama 或 LM Studio 生成 AI 幻灯片",
            "价格": "免费增值"
          },
          {
            "工具": "[Oleafly](/zh/power-local-llm/oleafly-review)",
            "适合场景": "用 LaTeX、Typst 或 Markdown 写论文，并想在自己的服务器上协作",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "ONLYOFFICE Docs 免费吗？",
            "a": "Community 版免费，开源，采用 AGPL-3.0；README 建议最多 20 名用户，支持渠道为论坛和 GitHub，不保证响应时间。Enterprise 和 Developer 为商业版。"
          },
          {
            "q": "它包含 AI 功能吗？",
            "a": "README 称开源版需单独安装 AI 工具，但其版本表只在 Enterprise 和 Developer 中列出编辑器内的 AI 工具和本地或离线模型。请在依赖之前确认您的版本和插件文档。"
          },
          {
            "q": "不使用 AI 部分也能用吗？",
            "a": "可以。AI 插件是可选的附加组件；据 README，编辑器、协同编辑、批注和版本历史无需它也能工作。"
          },
          {
            "q": "有支持本地AI的免费桌面版吗？",
            "a": "据 README，适用于 Windows、macOS 和 Linux 的免费桌面编辑器可使用您自己的密钥或本地模型运行 AI。它是与本文评测的服务器不同的应用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "ONLYOFFICE Docs 适合本来就想自己托管办公编辑器、并希望尝试把编辑器的 AI 工具指向 Ollama、LM Studio 或 LocalAI 的团队。",
          "需要注意：Docs 是办公服务器，不是 AI 产品；资料来源对哪个版本包含 AI 工具的说法不一致；Community 版没有保证的支持，建议最多 20 名用户；自托管服务器需要定期安装安全更新。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — 版本、安装命令、10.0 的变化、安全说明。",
          "[帮助中心：Docker 安装](https://helpcenter.onlyoffice.com/zh/docs/installation/community/docker/installing/install) — 系统要求和设置。",
          "[帮助中心：Ollama 指南](https://helpcenter.onlyoffice.com/zh/ai/installation/local-ai-deployment/ollama) — 本地 AI 设置和 OLLAMA_ORIGINS 的值。",
          "[帮助中心：AI 许可与定价](https://helpcenter.onlyoffice.com/zh/ai/gettingstarted/licensing-pricing) — 提供商定价和本地 AI 费用。",
          "[ONLYOFFICE AI 页面](https://www.onlyoffice.com/zh/ai-assistants) — 产品定位和自有基础设施部署的说法。",
          "[关于 ONLYOFFICE](https://www.onlyoffice.com/zh/about) — 公司和注册地。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[GenOffice 评测](/zh/power-local-llm/genoffice-review) — 内置 AI 智能体的桌面办公套件。",
          "[Presenton 点评](/zh/power-local-llm/presenton-review) — 使用本地模型生成 AI 幻灯片。",
          "[本地AI应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-pt.webp",
    "title": "Análise do ONLYOFFICE Docs: escritório próprio, IA local",
    "seoTitle": "Análise do ONLYOFFICE Docs: escritório próprio, IA local",
    "intro": "O ONLYOFFICE Docs é um servidor de editores auto-hospedado para documentos, planilhas, apresentações e PDFs. Não é um produto de IA: sua ligação com a IA local é um plugin de IA que pode conectar os editores ao Ollama, ao LM Studio ou ao LocalAI. Esta análise cobre instalação, conexão com a IA, tratamento de dados, limites por edição e alternativas.",
    "metaDescription": "No ONLYOFFICE Docs você coedita no seu próprio servidor e conecta um modelo local via Ollama ou LM Studio. Instalação, hardware, edições e alternativas.",
    "twitterDescription": "No ONLYOFFICE Docs você coedita no seu próprio servidor e conecta um modelo local via Ollama ou LM Studio. Instalação, hardware, edições e alternativas.",
    "audience": "Administradores e equipes pequenas que já querem hospedar seus próprios editores de escritório e desejam apontar as ferramentas de IA dos editores para um modelo local, aceitando que os recursos de IA dependem da edição e do plugin.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "análise onlyoffice docs",
      "onlyoffice ia local",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "editores de escritório auto-hospedados"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Com o ONLYOFFICE Docs, sua equipe coedita documentos, planilhas, apresentações e PDFs no próprio servidor, e o plugin de IA pode conectar os editores a um modelo local via Ollama, LM Studio ou LocalAI.** **A edição Community é gratuita sob AGPL-3.0. A tabela de edições do README coloca as ferramentas de IA do editor nas edições pagas, enquanto as notas da 10.0 dizem que a versão de código aberto as instala separadamente.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o ONLYOFFICE Docs?",
        "answer": "Porque você coedita arquivos de escritório no seu servidor e pode apontar o plugin de IA para um modelo que você mesmo roda, então o texto vai para o seu modelo e não para um provedor na nuvem. A central de ajuda documenta Ollama (URL padrão http://localhost:11434), LM Studio e LocalAI.",
        "bullets": [
          "A Community é gratuita sob AGPL-3.0 e se instala com um único comando Docker; o README recomenda até 20 usuários e não promete tempo de resposta do suporte.",
          "Para o Ollama, a central de ajuda manda definir OLLAMA_ORIGINS como http://*,https://*,onlyoffice://* para que os editores o alcancem.",
          "A versão 10.0.0 (12 de outubro de 2026) ativa o JWT por padrão e move as instalações DEB e RPM para a porta 8083."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o ONLYOFFICE Docs",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "requirements"
      },
      {
        "label": "Como instalar o ONLYOFFICE Docs com Ollama",
        "anchor": "setup"
      },
      {
        "label": "Modelos e configuração local",
        "anchor": "local-setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
            "text": "O ONLYOFFICE Docs é um servidor de editores auto-hospedado para documentos, planilhas, apresentações e PDFs, cujo plugin de IA pode se conectar a modelos locais."
          },
          {
            "type": "plain-terms",
            "text": "Você executa o Document Server (Docker é o caminho mais simples), conecta a uma plataforma ou a um conector e adiciona um provedor de IA como o Ollama nas configurações do plugin."
          }
        ],
        "items": [
          "Instalação: `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`; a central de ajuda lista CPU de dois núcleos, 4 GB de RAM e 40 GB de disco para a versão Docker.",
          "Edições: Community (AGPL-3.0, gratuita), Enterprise e Developer (comerciais).",
          "IA: o plugin oferece suporte a Ollama, LM Studio e LocalAI; segundo o README, a versão de código aberto instala as ferramentas de IA separadamente, mas a tabela de edições só as lista nas edições pagas.",
          "Os Desktop Editors gratuitos são um aplicativo à parte que, segundo o README, pode usar suas próprias chaves ou modelos locais.",
          "A versão mais recente é a v10.0.0, de 12 de outubro de 2026; o último push do repositório foi em 13 de novembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, no README, na central de ajuda e no site; o ONLYOFFICE Docs não foi testado na prática."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o ONLYOFFICE Docs",
        "content": [
          "**Execute a edição Community com um comando Docker, conecte-a à sua plataforma e depois adicione o plugin de IA e um provedor de modelos locais.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[ONLYOFFICE Docs](https://www.onlyoffice.com/pt/docs)"
          },
          {
            "Item": "Documentação",
            "Link": "[Central de ajuda: instalação com Docker](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[DocumentServer no GitHub](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões do DocumentServer](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "Item": "Configurar IA local",
            "Link": "[Central de ajuda: guia do Ollama](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "O README traz `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver` para a Community, com JWT ativo por padrão; defina seu próprio JWT_SECRET e use o mesmo valor na sua integração. A central de ajuda também documenta instalações em Linux e Windows, e a versão 10.0 move as instalações DEB e RPM para a porta 8083. Para a versão Docker, lista CPU de dois núcleos a 2 GHz, 4 GB de RAM, 40 GB de disco livre e 4 GB de swap. Os editores foram feitos para se conectar a uma plataforma como o ONLYOFFICE Workspace ou a um dos mais de 50 conectores citados no README."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "Atributo": "Última atualização",
            "ONLYOFFICE Docs": "13 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "ONLYOFFICE Docs": "AGPL-3.0 (Community); comercial (edições pagas)"
          },
          {
            "Atributo": "Plataforma",
            "ONLYOFFICE Docs": "Linux, Windows, Docker"
          },
          {
            "Atributo": "Modelos locais",
            "ONLYOFFICE Docs": "Pelo plugin de IA: Ollama, LM Studio, LocalAI"
          },
          {
            "Atributo": "Preço",
            "ONLYOFFICE Docs": "Community gratuita; Enterprise e Developer pagas"
          },
          {
            "Atributo": "Empresa",
            "ONLYOFFICE Docs": "Ascensio System SIA, Riga, Letônia (página Sobre)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o ONLYOFFICE Docs faz",
        "content": [
          "**O ONLYOFFICE Docs (antes Document Server) é uma suíte de escritório online colaborativa que você hospeda por conta própria: visualizadores e editores de documentos de texto, planilhas, apresentações, formulários, PDFs e diagramas, compatíveis com os formatos Office Open XML.** O README cita coedição em tempo real, comentários, controle de alterações, histórico de versões, plugins e macros, e uma interface em 46 idiomas.",
          "Ele foi feito para se conectar a uma plataforma, seja o ONLYOFFICE Workspace ou um dos mais de 50 conectores do README. Os Desktop Editors gratuitos para Windows, macOS e Linux e os aplicativos móveis são produtos à parte.",
          "Na parte de IA, a versão 10.0 adiciona uma aba de ferramentas de IA, e o README diz que é possível conectar qualquer modelo, inclusive locais, com as ferramentas de IA instaladas separadamente na versão de código aberto. O README descreve as ferramentas de IA como resumir, reescrever, traduzir e analisar o conteúdo dos documentos. Como o Docs é um editor de escritório, só essa conexão com a IA o coloca em um diretório de IA local."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Servidor (Docker):** CPU de dois núcleos a 2 GHz, 4 GB de RAM, 40 GB livres e 4 GB de swap num Linux amd64 ou arm64 ([central de ajuda](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Modelo local com Ollama:** a central de ajuda indica 8 GB de RAM para 7B, 16 GB para 13B e 64 GB para 70B ([guia](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Placa de vídeo:** recomendada para velocidade aceitável; só com CPU fica bem mais lento, segundo o mesmo guia."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o ONLYOFFICE Docs com Ollama",
        "numberedItems": [
          "**Inicie o servidor:** `sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`, com o seu próprio segredo.",
          "**Conecte sua plataforma** com um conector como Nextcloud, Moodle ou Odoo, com o mesmo segredo JWT.",
          "**Instale o Ollama,** defina `OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"` e `OLLAMA_CONTEXT_LENGTH=32768` e reinicie ([guia](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Baixe um modelo,** por exemplo com `ollama run llama3.2`.",
          "**Adicione o plugin de IA,** abra a aba IA, Configurações, editar modelos e adicionar; escolha Ollama e `http://localhost:11434`.",
          "**Atribua o modelo** a tarefas como texto, imagens ou ajuda com código."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Instale o plugin de IA, abra a aba de IA e as configurações, adicione um modelo com Ollama, LM Studio ou LocalAI como provedor e atribua-o a tarefas como texto, imagens ou ajuda com código.**"
        ],
        "columns": [
          "Provedor",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Provedor": "Ollama",
            "O que as fontes dizem": "Provedor no plugin de IA, URL http://localhost:11434; exige OLLAMA_ORIGINS=http://*,https://*,onlyoffice://* (central de ajuda)"
          },
          {
            "Provedor": "LM Studio",
            "O que as fontes dizem": "Provedor por servidor local, com guia próprio na central de ajuda"
          },
          {
            "Provedor": "LocalAI",
            "O que as fontes dizem": "Provedor por servidor local, com guia próprio na central de ajuda"
          },
          {
            "Provedor": "Provedores em nuvem",
            "O que as fontes dizem": "Anthropic, DeepSeek, Google Gemini, Groq, Mistral AI, OpenRouter e outros, cada um com seus preços (central de ajuda)"
          },
          {
            "Provedor": "Custo",
            "O que as fontes dizem": "A IA local não tem cobrança por uso, pois roda no seu próprio hardware (central de ajuda)"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Resumir, reescrever ou traduzir** texto dentro do documento com as ferramentas de IA.",
          "**Coeditar em equipe** com comentários, controle de alterações e histórico de versões.",
          "**Trabalhar com PDFs e formulários** nos mesmos editores.",
          "**Adicionar edição a uma plataforma existente** com um conector como o Nextcloud."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O site do ONLYOFFICE diz que você pode implantar o ONLYOFFICE e suas conexões de IA inteiramente dentro da sua própria infraestrutura, sem que nenhum dado precise sair da sua rede.** Com um provedor de IA na nuvem, o texto enviado às ferramentas de IA vai para esse provedor."
        ],
        "items": [
          "A [política de privacidade](https://www.onlyoffice.com/privacy) é emitida pela Ascensio System SIA e cobre o site e serviços relacionados; ela não descreve o que um servidor Docs auto-hospedado faz com seus documentos.",
          "A versão 10.0 ativa o JWT por padrão; o README manda definir seu próprio JWT_SECRET e usar o mesmo valor na integração; caso contrário, o contêiner gera um aleatório.",
          "O README cita mais de 40 correções de segurança na 10.0 e diz que as compilações Enterprise e Developer agora rodam em Node.js 24.22.1, com ramos de correção 10.0.2 e 9.4.2 para versões mais antigas; um servidor auto-hospedado precisa de atualizações regulares.",
          "O valor de OLLAMA_ORIGINS da central de ajuda permite qualquer origem http, https ou onlyoffice; por isso, deixe a porta do Ollama acessível apenas a máquinas em que você confia."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Iniciar sem o seu próprio JWT_SECRET.** Um segredo aleatório muda ao reiniciar e quebra as integrações ([central de ajuda](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Usar localhost para o Ollama com o Docs num contêiner.** Use um endereço que o navegador e o servidor alcancem ([guia](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**Deixar uma janela de contexto pequena.** O chat de IA precisa de uma grande; o guia define 32768 tokens.",
          "**Abrir a porta do Ollama para todos.** Com `OLLAMA_HOST=0.0.0.0` ele aceita conexões sem senha: limite a uma rede confiável.",
          "**Não montar volumes.** Eles são necessários para manter os dados entre reinícios ([README](https://github.com/ONLYOFFICE/DocumentServer#readme))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docs e alternativas",
        "content": [
          "São outras formas de levar IA ao trabalho com documentos; nenhuma substitui diretamente um servidor de editores hospedado."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "ONLYOFFICE Docs",
            "Escolha se": "Você quer hospedar editores de escritório colaborativos e conectar um provedor de IA local",
            "Preço": "Community gratuita"
          },
          {
            "Ferramenta": "[GenOffice](/pt/power-local-llm/genoffice-review)",
            "Escolha se": "Você quer uma suíte de escritório para desktop com agente de IA integrado",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Presenton](/pt/power-local-llm/presenton-review)",
            "Escolha se": "Você só precisa de apresentações geradas por IA com Ollama ou LM Studio",
            "Preço": "Freemium"
          },
          {
            "Ferramenta": "[Oleafly](/pt/power-local-llm/oleafly-review)",
            "Escolha se": "Você escreve em LaTeX, Typst ou Markdown e quer colaborar no seu próprio servidor",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O ONLYOFFICE Docs é gratuito?",
            "a": "A edição Community é gratuita e de código aberto sob AGPL-3.0; o README recomenda até 20 usuários e cita suporte por fórum e GitHub sem tempo de resposta garantido. Enterprise e Developer são comerciais."
          },
          {
            "q": "Ele inclui IA?",
            "a": "Segundo o README, a versão de código aberto instala as ferramentas de IA separadamente, mas a tabela de edições lista as ferramentas de IA no editor e os modelos locais ou offline apenas para Enterprise e Developer. Confira sua edição e a documentação do plugin antes de depender disso."
          },
          {
            "q": "Posso usá-lo sem a parte de IA?",
            "a": "Sim. O plugin de IA é um complemento opcional; segundo o README, editores, coedição, comentários e histórico de versões funcionam sem ele."
          },
          {
            "q": "Existe uma versão desktop gratuita com IA local?",
            "a": "Segundo o README, os Desktop Editors gratuitos para Windows, macOS e Linux permitem usar IA com suas próprias chaves ou modelos locais. São um aplicativo separado do servidor analisado aqui."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O ONLYOFFICE Docs combina com equipes que já querem hospedar seus próprios editores de escritório e desejam experimentar apontar as ferramentas de IA dos editores para Ollama, LM Studio ou LocalAI.",
          "As ressalvas: o Docs é um servidor de escritório, não um produto de IA; as fontes divergem sobre qual edição inclui ferramentas de IA; a Community não tem suporte garantido e é recomendada para até 20 usuários; um servidor auto-hospedado precisa de atualizações de segurança regulares."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — edições, comando de instalação, mudanças da 10.0, notas de segurança.",
          "[Central de ajuda: instalação com Docker](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install) — requisitos do sistema e configuração.",
          "[Central de ajuda: guia do Ollama](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama) — configuração de IA local e o valor de OLLAMA_ORIGINS.",
          "[Central de ajuda: licenciamento e preços de IA](https://helpcenter.onlyoffice.com/ai/gettingstarted/licensing-pricing) — preços dos provedores e custo da IA local.",
          "[Página de IA do ONLYOFFICE](https://www.onlyoffice.com/pt/ai-assistants) — posicionamento e declaração sobre implantação própria.",
          "[Sobre o ONLYOFFICE](https://www.onlyoffice.com/pt/about) — empresa e sede."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do GenOffice](/pt/power-local-llm/genoffice-review) — uma suíte de escritório para desktop com agente de IA integrado.",
          "[Análise do Presenton](/pt/power-local-llm/presenton-review) — apresentações com IA e modelos locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-ar.webp",
    "title": "مراجعة ONLYOFFICE Docs: مكتب مستضاف بذكاء اصطناعي محلي",
    "seoTitle": "مراجعة ONLYOFFICE Docs: مكتب مستضاف بذكاء اصطناعي محلي",
    "intro": "ONLYOFFICE Docs خادم محررات مستضاف ذاتياً للمستندات وجداول البيانات والعروض التقديمية وملفات PDF. هو ليس منتج ذكاء اصطناعي: صلته بالذكاء الاصطناعي المحلي تأتي عبر إضافة ذكاء اصطناعي تتيح ربط المحررات بـ Ollama أو LM Studio أو LocalAI. تغطي هذه المراجعة التثبيت واتصال الذكاء الاصطناعي ومعالجة البيانات وحدود الإصدارات والبدائل.",
    "metaDescription": "حرّر ملفاتك مع فريقك على خادمك عبر ONLYOFFICE Docs واربطه بنموذج محلي عبر Ollama أو LM Studio. الإعداد والعتاد والإصدارات والبدائل.",
    "twitterDescription": "حرّر ملفاتك مع فريقك على خادمك عبر ONLYOFFICE Docs واربطه بنموذج محلي عبر Ollama أو LM Studio. الإعداد والعتاد والإصدارات والبدائل.",
    "audience": "المسؤولون والفرق الصغيرة الذين يريدون أصلاً استضافة محرراتهم المكتبية ويرغبون في توجيه أدوات الذكاء الاصطناعي في المحررات إلى نموذج محلي، ويقبلون أن ميزات الذكاء الاصطناعي تعتمد على الإصدار والإضافة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "مراجعة onlyoffice docs",
      "onlyoffice ذكاء اصطناعي محلي",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "محررات مكتبية مستضافة ذاتياً"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح ONLYOFFICE Docs لفريقك التحرير المشترك للمستندات والجداول والعروض وملفات PDF على خادمكم، وتستطيع إضافة الذكاء الاصطناعي ربط المحررات بنموذج محلي عبر Ollama أو LM Studio أو LocalAI.** **إصدار Community مجاني برخصة AGPL-3.0. يدرج جدول الإصدارات في README أدوات الذكاء الاصطناعي داخل المحرر ضمن الإصدارات المدفوعة، بينما تقول ملاحظات 10.0 إن النسخة المفتوحة المصدر تثبّتها بشكل منفصل.**",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب ONLYOFFICE Docs؟",
        "answer": "لأنك تحرّر ملفات المكتب مع فريقك على خادمك، ويمكنك توجيه إضافة الذكاء الاصطناعي إلى نموذج تشغّله بنفسك، فيذهب النص إلى نموذجك لا إلى مزوّد سحابي. ويوثّق مركز المساعدة Ollama (العنوان الافتراضي http://localhost:11434) وLM Studio وLocalAI.",
        "bullets": [
          "إصدار Community مجاني برخصة AGPL-3.0 ويُثبَّت بأمر Docker واحد؛ ويوصي README بما يصل إلى 20 مستخدماً ولا يعد بزمن استجابة للدعم.",
          "مع Ollama يطلب مركز المساعدة ضبط OLLAMA_ORIGINS على http://*,https://*,onlyoffice://* ليتمكن المحرران من الوصول إليه.",
          "الإصدار 10.0.0 (12 أكتوبر 2026) يفعّل JWT افتراضياً وينقل تثبيتات DEB وRPM إلى المنفذ 8083."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على ONLYOFFICE Docs",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "requirements"
      },
      {
        "label": "إعداد ONLYOFFICE Docs مع Ollama",
        "anchor": "setup"
      },
      {
        "label": "النماذج والإعداد المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "ONLYOFFICE Docs خادم محررات مستضاف ذاتياً للمستندات وجداول البيانات والعروض وملفات PDF، وتستطيع إضافة الذكاء الاصطناعي فيه الاتصال بنماذج محلية."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل Document Server (وDocker أسهل طريق)، وتربطه بمنصة أو موصّل، ثم تضيف مزوّد ذكاء اصطناعي مثل Ollama في إعدادات الإضافة."
          }
        ],
        "items": [
          "التثبيت: `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`؛ ويذكر مركز المساعدة لنسخة Docker معالجاً ثنائي النواة و4 GB من الذاكرة و40 GB من القرص.",
          "الإصدارات: Community (AGPL-3.0، مجاني) وEnterprise وDeveloper (تجاريان).",
          "الذكاء الاصطناعي: تدعم الإضافة Ollama وLM Studio وLocalAI؛ ويقول README إن النسخة المفتوحة تثبّت أدوات الذكاء الاصطناعي بشكل منفصل، لكن جدول الإصدارات يدرجها للإصدارات المدفوعة فقط.",
          "محررات سطح المكتب المجانية تطبيق منفصل يقول README إنه يستطيع استخدام مفاتيحك أو نماذج محلية.",
          "أحدث إصدار هو v10.0.0 بتاريخ 12 أكتوبر 2026، وآخر دفع إلى المستودع كان في 13 نوفمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى المستودع وREADME ومركز المساعدة والموقع؛ ولم يُختبر ONLYOFFICE Docs عملياً."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على ONLYOFFICE Docs",
        "content": [
          "**شغّل إصدار Community بأمر Docker واحد، واربطه بمنصتك، ثم أضف إضافة الذكاء الاصطناعي ومزوّد نماذج محلياً.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[ONLYOFFICE Docs](https://www.onlyoffice.com/ar/docs)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[مركز المساعدة: التثبيت عبر Docker](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[DocumentServer على GitHub](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات DocumentServer](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "البند": "إعداد الذكاء المحلي",
            "الرابط": "[مركز المساعدة: دليل Ollama](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "يورد README الأمر `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver` لإصدار Community، مع تفعيل JWT افتراضياً؛ عيّن JWT_SECRET خاصاً بك واستخدم القيمة نفسها في تكاملك. ويوثّق مركز المساعدة أيضاً التثبيت على Linux وWindows، وينقل الإصدار 10.0 تثبيتات DEB وRPM إلى المنفذ 8083. ولنسخة Docker يذكر معالجاً ثنائي النواة بتردد 2 GHz و4 GB من الذاكرة و40 GB من القرص الحر و4 GB من ذاكرة التبديل. والمحررات مصممة لتُربط بمنصة مثل ONLYOFFICE Workspace أو بأحد الموصّلات التي تزيد على 50 والمذكورة في README."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "البند": "آخر تحديث",
            "ONLYOFFICE Docs": "13 نوفمبر 2026"
          },
          {
            "البند": "الرخصة",
            "ONLYOFFICE Docs": "AGPL-3.0 (Community)؛ تجارية (الإصدارات المدفوعة)"
          },
          {
            "البند": "المنصة",
            "ONLYOFFICE Docs": "Linux وWindows وDocker"
          },
          {
            "البند": "النماذج المحلية",
            "ONLYOFFICE Docs": "عبر إضافة الذكاء الاصطناعي: Ollama وLM Studio وLocalAI"
          },
          {
            "البند": "السعر",
            "ONLYOFFICE Docs": "Community مجاني؛ Enterprise وDeveloper مدفوعان"
          },
          {
            "البند": "الشركة",
            "ONLYOFFICE Docs": "Ascensio System SIA، ريغا، لاتفيا (صفحة «من نحن»)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما يفعله ONLYOFFICE Docs",
        "content": [
          "**ONLYOFFICE Docs (سابقاً Document Server) حزمة مكتبية تعاونية عبر الإنترنت تستضيفها بنفسك: عارضات ومحررات للمستندات النصية وجداول البيانات والعروض التقديمية والنماذج وملفات PDF والمخططات، متوافقة مع صيغ Office Open XML.** ويذكر README التحرير المشترك الفوري والتعليقات وتتبع التغييرات وسجل الإصدارات والإضافات والماكرو وواجهة بـ 46 لغة.",
          "وهو مصمم ليُربط بمنصة، إما ONLYOFFICE Workspace أو أحد الموصّلات التي تزيد على 50 في README. أما محررات سطح المكتب المجانية لأنظمة Windows وmacOS وLinux وتطبيقات الجوال فمنتجات منفصلة.",
          "في جانب الذكاء الاصطناعي يضيف الإصدار 10.0 تبويب أدوات الذكاء الاصطناعي، ويقول README إنه يمكن ربط أي نموذج، ومنه المحلي، مع تثبيت أدوات الذكاء الاصطناعي بشكل منفصل في النسخة المفتوحة المصدر. ويصف README هذه الأدوات بأنها تلخيص المحتوى وإعادة صياغته وترجمته وتحليله داخل المستندات. ولأن Docs محرر مكتبي، فإن هذا الاتصال بالذكاء الاصطناعي وحده هو ما يدخله دليلاً للذكاء الاصطناعي المحلي."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الخادم (Docker):** معالج ثنائي النواة بتردد 2 غيغاهرتز و4 غيغابايت ذاكرة و40 غيغابايت حرة و4 غيغابايت تبديل على Linux بمعمارية amd64 أو arm64 ([مركز المساعدة](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**نموذج محلي عبر Ollama:** يذكر مركز المساعدة 8 غيغابايت للنموذج 7B و16 للنموذج 13B و64 للنموذج 70B ([الدليل](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**بطاقة الرسوميات:** موصى بها لسرعة مقبولة؛ ويقول الدليل إن المعالج وحده أبطأ بكثير."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد ONLYOFFICE Docs مع Ollama",
        "numberedItems": [
          "**شغّل الخادم:** `sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`، بمفتاح خاص بك.",
          "**اربط منصتك** بموصّل مثل Nextcloud أو Moodle أو Odoo مستخدماً مفتاح JWT نفسه.",
          "**ثبّت Ollama** واضبط `OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"` و`OLLAMA_CONTEXT_LENGTH=32768` ثم أعد تشغيله ([الدليل](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**نزّل نموذجاً،** مثلاً `ollama run llama3.2`.",
          "**أضف إضافة الذكاء الاصطناعي،** وافتح تبويبها ثم الإعدادات وتحرير النماذج والإضافة، واختر Ollama و`http://localhost:11434`.",
          "**عيّن النموذج** للمهام مثل النص أو الصور أو المساعدة البرمجية."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**ثبّت إضافة الذكاء الاصطناعي، وافتح تبويبها ثم الإعدادات، وأضف نموذجاً بمزوّد Ollama أو LM Studio أو LocalAI، ثم أسنده إلى مهام مثل النص أو الصور أو مساعدة البرمجة.**"
        ],
        "columns": [
          "المزوّد",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "المزوّد": "Ollama",
            "ما تقوله المصادر": "مزوّد في إضافة الذكاء الاصطناعي، العنوان http://localhost:11434؛ ويتطلب OLLAMA_ORIGINS=http://*,https://*,onlyoffice://* (مركز المساعدة)"
          },
          {
            "المزوّد": "LM Studio",
            "ما تقوله المصادر": "مزوّد عبر خادم محلي، مع دليل خاص في مركز المساعدة"
          },
          {
            "المزوّد": "LocalAI",
            "ما تقوله المصادر": "مزوّد عبر خادم محلي، مع دليل خاص في مركز المساعدة"
          },
          {
            "المزوّد": "المزوّدون السحابيون",
            "ما تقوله المصادر": "Anthropic وDeepSeek وGoogle Gemini وGroq وMistral AI وOpenRouter وغيرهم، ولكل منهم تسعيره (مركز المساعدة)"
          },
          {
            "المزوّد": "التكلفة",
            "ما تقوله المصادر": "لا رسوم استخدام للذكاء الاصطناعي المحلي لأنه يعمل على عتادك أنت (مركز المساعدة)"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تلخيص النص أو إعادة صياغته أو ترجمته** داخل المستند.",
          "**تحرير مشترك للفريق** مع التعليقات وتتبّع التغييرات وسجل الإصدارات.",
          "**العمل على ملفات PDF والنماذج** في المحررات نفسها.",
          "**إضافة التحرير إلى منصة قائمة** عبر موصّل مثل Nextcloud."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول موقع ONLYOFFICE إنه يمكنك نشر ONLYOFFICE واتصالات الذكاء الاصطناعي فيه بالكامل داخل بنيتك التحتية، فلا يضطر أي بيان إلى مغادرة شبكتك.** ومع مزوّد ذكاء اصطناعي سحابي يذهب النص الذي ترسله إلى أدوات الذكاء الاصطناعي إلى ذلك المزوّد."
        ],
        "items": [
          "سياسة الخصوصية ([الرابط](https://www.onlyoffice.com/privacy)) صادرة عن Ascensio System SIA وتشمل موقعها وخدماتها ذات الصلة؛ ولا تصف ما يفعله خادم Docs المستضاف ذاتياً بمستنداتك.",
          "يفعّل الإصدار 10.0 JWT افتراضياً؛ ويطلب README ضبط JWT_SECRET خاص بك واستخدام القيمة نفسها في تكاملك، وإلا ولّدت الحاوية قيمة عشوائية.",
          "يذكر README أكثر من 40 إصلاحاً أمنياً في 10.0 ويقول إن إصدارات Enterprise وDeveloper تعمل الآن على Node.js 24.22.1 مع فرعي إصلاح 10.0.2 و9.4.2 للإصدارات الأقدم؛ والخادم المستضاف ذاتياً يحتاج إلى تحديثات منتظمة.",
          "قيمة OLLAMA_ORIGINS في مركز المساعدة تسمح بأي أصل http أو https أو onlyoffice، فأبقِ منفذ Ollama متاحاً للأجهزة الموثوقة وحدها."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التشغيل دون مفتاح JWT_SECRET خاص.** المفتاح العشوائي يتغير عند إعادة التشغيل فتنقطع التكاملات ([مركز المساعدة](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**استخدام localhost للوصول إلى Ollama وDocs داخل حاوية.** استخدم عنواناً يصل إليه المتصفح والخادم ([الدليل](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**ترك نافذة سياق صغيرة.** تحتاج محادثة الذكاء الاصطناعي إلى نافذة كبيرة، ويضبطها الدليل على 32768 رمزاً.",
          "**فتح منفذ Ollama للجميع.** مع `OLLAMA_HOST=0.0.0.0` يقبل الاتصالات دون كلمة مرور، فاحصره في شبكة موثوقة.",
          "**عدم ربط وحدات التخزين.** وهي لازمة لحفظ البيانات بين عمليات إعادة التشغيل ([README](https://github.com/ONLYOFFICE/DocumentServer#readme))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docs مقابل البدائل",
        "content": [
          "هذه طرق أخرى لإدخال الذكاء الاصطناعي في العمل على المستندات؛ ولا يحل أي منها محل خادم محررات مستضاف بشكل مباشر."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "ONLYOFFICE Docs",
            "اخترها إذا": "تريد استضافة محررات مكتبية تعاونية وربط مزوّد ذكاء اصطناعي محلي",
            "السعر": "Community مجاني"
          },
          {
            "الأداة": "[GenOffice](/ar/power-local-llm/genoffice-review)",
            "اخترها إذا": "تريد حزمة مكتبية لسطح المكتب مع وكيل ذكاء اصطناعي مدمج",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Presenton](/ar/power-local-llm/presenton-review)",
            "اخترها إذا": "تحتاج فقط إلى عروض تقديمية يولّدها الذكاء الاصطناعي عبر Ollama أو LM Studio",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "الأداة": "[Oleafly](/ar/power-local-llm/oleafly-review)",
            "اخترها إذا": "تكتب أبحاثك بـ LaTeX أو Typst أو Markdown وتريد التعاون على خادمك الخاص",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ONLYOFFICE Docs مجاني؟",
            "a": "إصدار Community مجاني ومفتوح المصدر برخصة AGPL-3.0؛ ويوصي README بما يصل إلى 20 مستخدماً ويذكر دعماً عبر المنتدى وGitHub دون زمن استجابة مضمون. أما Enterprise وDeveloper فتجاريان."
          },
          {
            "q": "هل يتضمن ذكاءً اصطناعياً؟",
            "a": "يقول README إن النسخة المفتوحة المصدر تثبّت أدوات الذكاء الاصطناعي بشكل منفصل، لكن جدول الإصدارات يدرج أدوات الذكاء الاصطناعي داخل المحرر والنماذج المحلية أو غير المتصلة لإصداري Enterprise وDeveloper فقط. فتحقق من إصدارك ومن توثيق الإضافة قبل الاعتماد عليه."
          },
          {
            "q": "هل يمكن استخدامه دون جزء الذكاء الاصطناعي؟",
            "a": "نعم. إضافة الذكاء الاصطناعي ملحق اختياري؛ والمحررات والتحرير المشترك والتعليقات وسجل الإصدارات تعمل من دونها وفق README."
          },
          {
            "q": "هل توجد نسخة سطح مكتب مجانية مع ذكاء اصطناعي محلي؟",
            "a": "وفق README تتيح محررات سطح المكتب المجانية لأنظمة Windows وmacOS وLinux استخدام الذكاء الاصطناعي بمفاتيحك أو بنماذج محلية. وهي تطبيق منفصل عن الخادم الذي تتناوله هذه المراجعة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب ONLYOFFICE Docs الفرق التي تريد أصلاً استضافة محرراتها المكتبية وترغب في تجربة توجيه أدوات الذكاء الاصطناعي في المحررات إلى Ollama أو LM Studio أو LocalAI.",
          "التحفظات: Docs خادم مكتبي لا منتج ذكاء اصطناعي؛ والمصادر تتعارض في أي الإصدارات يتضمن أدوات الذكاء الاصطناعي؛ وإصدار Community بلا دعم مضمون ويُوصى به لما يصل إلى 20 مستخدماً؛ والخادم المستضاف ذاتياً يحتاج إلى تحديثات أمنية منتظمة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — الإصدارات وأمر التثبيت وتغييرات 10.0 والملاحظات الأمنية.",
          "[مركز المساعدة: تثبيت Docker](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install) — متطلبات النظام والإعداد.",
          "[مركز المساعدة: دليل Ollama](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama) — إعداد الذكاء المحلي وقيمة OLLAMA_ORIGINS.",
          "[مركز المساعدة: ترخيص الذكاء الاصطناعي وأسعاره](https://helpcenter.onlyoffice.com/ai/gettingstarted/licensing-pricing) — أسعار المزوّدين وتكلفة الذكاء المحلي.",
          "[صفحة الذكاء الاصطناعي في ONLYOFFICE](https://www.onlyoffice.com/ar/ai-assistants) — التموضع والبيان عن النشر داخل البنية الذاتية.",
          "[عن ONLYOFFICE](https://www.onlyoffice.com/ar/about) — الشركة ومقر تسجيلها."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة GenOffice](/ar/power-local-llm/genoffice-review) — حزمة مكتبية لسطح المكتب مع وكيل ذكاء اصطناعي مدمج.",
          "[مراجعة Presenton](/ar/power-local-llm/presenton-review) — عروض تقديمية بالذكاء الاصطناعي مع نماذج محلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/onlyoffice-docs-review-hero-ko.webp",
    "title": "ONLYOFFICE Docs 리뷰: 로컬 AI 셀프 호스팅 오피스",
    "seoTitle": "ONLYOFFICE Docs 리뷰: 로컬 AI 셀프 호스팅 오피스",
    "intro": "ONLYOFFICE Docs는 문서, 스프레드시트, 프레젠테이션, PDF를 다루는 셀프 호스팅 편집기 서버입니다. AI 제품은 아니며, 로컬 AI와의 접점은 편집기를 Ollama, LM Studio, LocalAI에 연결할 수 있는 AI 플러그인입니다. 이 리뷰는 설치, AI 연결, 데이터 처리, 에디션별 제한, 대안을 다룹니다.",
    "metaDescription": "ONLYOFFICE Docs로 내 서버에서 함께 편집하고 Ollama나 LM Studio의 로컬 모델을 연결합니다. 설치, 사양, 에디션, 대안을 정리했습니다.",
    "twitterDescription": "ONLYOFFICE Docs로 내 서버에서 함께 편집하고 Ollama나 LM Studio의 로컬 모델을 연결합니다. 설치, 사양, 에디션, 대안을 정리했습니다.",
    "audience": "이미 오피스 편집기를 직접 운영하려 하고 편집기의 AI 도구를 로컬 모델로 연결해 보고 싶은 관리자와 소규모 팀으로, AI 기능이 에디션과 플러그인에 따라 달라진다는 점을 받아들일 수 있는 분께 맞습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onlyoffice docs review",
    "targetKeywords": [
      "onlyoffice docs 리뷰",
      "onlyoffice 로컬 ai",
      "onlyoffice ollama",
      "onlyoffice documentserver docker",
      "셀프 호스팅 오피스 편집기"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**ONLYOFFICE Docs를 쓰면 팀이 자체 서버에서 문서, 스프레드시트, 프레젠테이션, PDF를 함께 편집하고, AI 플러그인으로 Ollama, LM Studio, LocalAI를 통해 로컬 모델에 연결할 수 있습니다.** **Community 에디션은 AGPL-3.0으로 무료입니다. README 에디션 표는 편집기 안 AI 도구를 유료 에디션에 올려 두었고, 10.0 안내는 오픈 소스 버전에서 따로 설치한다고 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "ONLYOFFICE Docs를 써 볼 이유는?",
        "answer": "자체 서버에서 오피스 파일을 함께 편집하고 AI 플러그인을 직접 운영하는 모델로 연결할 수 있어, 텍스트가 클라우드 업체가 아닌 내 모델로 가기 때문입니다. 도움말 센터는 Ollama(기본 URL http://localhost:11434), LM Studio, LocalAI를 안내합니다.",
        "bullets": [
          "Community는 AGPL-3.0으로 무료이며 Docker 명령 하나로 설치합니다. README는 최대 20명을 권장하며 지원 응답 시간은 약속하지 않습니다.",
          "Ollama의 경우 도움말 센터는 편집기가 접근할 수 있도록 OLLAMA_ORIGINS를 http://*,https://*,onlyoffice://*로 설정하라고 안내합니다.",
          "버전 10.0.0(2026년 10월 12일)은 JWT를 기본으로 켜고 DEB와 RPM 설치를 포트 8083으로 옮겼습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "ONLYOFFICE Docs 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "Ollama로 ONLYOFFICE Docs 설정하기",
        "anchor": "setup"
      },
      {
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
      },
      {
        "label": "활용 예시",
        "anchor": "usage"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "ONLYOFFICE Docs는 문서, 스프레드시트, 프레젠테이션, PDF용 셀프 호스팅 편집기 서버이며, AI 플러그인으로 로컬 모델에 연결할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "Document Server를 직접 실행하고(Docker가 가장 쉽습니다), 플랫폼이나 커넥터에 연결한 뒤, 플러그인 설정에서 Ollama 같은 AI 제공자를 추가합니다."
          }
        ],
        "items": [
          "설치: `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`. 도움말 센터는 Docker 버전에 듀얼 코어 CPU, RAM 4 GB, 디스크 40 GB를 안내합니다.",
          "에디션: Community(AGPL-3.0, 무료), Enterprise와 Developer(상용).",
          "AI: 플러그인은 Ollama, LM Studio, LocalAI를 지원합니다. README는 오픈 소스 버전이 AI 도구를 따로 설치한다고 하지만 에디션 표에서는 유료 에디션에만 올려 두었습니다.",
          "무료 데스크톱 에디터는 별도 앱이며, README에 따르면 본인의 키나 로컬 모델을 쓸 수 있습니다.",
          "최신 릴리스는 2026년 10월 12일의 v10.0.0이고, 저장소의 마지막 푸시는 2026년 11월 13일입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, README, 도움말 센터, 공식 웹사이트를 바탕으로 하며, 직접 테스트하지 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "ONLYOFFICE Docs 받기",
        "content": [
          "**Community 에디션을 Docker 명령 하나로 실행하고 플랫폼에 연결한 다음, AI 플러그인과 로컬 모델 제공자를 추가합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[ONLYOFFICE Docs](https://www.onlyoffice.com/docs)"
          },
          {
            "항목": "문서",
            "링크": "[도움말 센터: Docker로 설치](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 DocumentServer](https://github.com/ONLYOFFICE/DocumentServer)"
          },
          {
            "항목": "릴리스",
            "링크": "[DocumentServer 릴리스](https://github.com/ONLYOFFICE/DocumentServer/releases)"
          },
          {
            "항목": "로컬 AI 설정",
            "링크": "[도움말 센터: Ollama 가이드](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)"
          }
        ],
        "note": "README는 Community용으로 `sudo docker run -i -t -d -p 80:80 -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`를 제시하며 JWT는 기본으로 켜져 있습니다. 본인의 JWT_SECRET을 설정하고 연동 쪽에서도 같은 값을 쓰세요. 도움말 센터는 Linux와 Windows 설치도 안내하며, 버전 10.0은 DEB와 RPM 설치를 포트 8083으로 옮겼습니다. Docker 버전에는 2 GHz 듀얼 코어 CPU, RAM 4 GB, 여유 디스크 40 GB, 스왑 4 GB를 안내합니다. 편집기는 ONLYOFFICE Workspace나 README에 나온 50개 이상의 커넥터 같은 플랫폼에 연결해 쓰도록 만들어졌습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "ONLYOFFICE Docs"
        ],
        "rows": [
          {
            "항목": "버전",
            "ONLYOFFICE Docs": "v10.0.0"
          },
          {
            "항목": "마지막 업데이트",
            "ONLYOFFICE Docs": "2026년 11월 13일"
          },
          {
            "항목": "라이선스",
            "ONLYOFFICE Docs": "AGPL-3.0(Community), 상용(유료 에디션)"
          },
          {
            "항목": "플랫폼",
            "ONLYOFFICE Docs": "Linux, Windows, Docker"
          },
          {
            "항목": "로컬 모델",
            "ONLYOFFICE Docs": "AI 플러그인 경유: Ollama, LM Studio, LocalAI"
          },
          {
            "항목": "가격",
            "ONLYOFFICE Docs": "Community 무료, Enterprise와 Developer 유료"
          },
          {
            "항목": "회사",
            "ONLYOFFICE Docs": "Ascensio System SIA, 라트비아 리가(회사 소개 페이지)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ONLYOFFICE Docs의 기능",
        "content": [
          "**ONLYOFFICE Docs(구 Document Server)는 직접 호스팅하는 협업형 온라인 오피스 제품군으로, 텍스트 문서, 스프레드시트, 프레젠테이션, 양식, PDF, 다이어그램용 뷰어와 편집기를 제공하며 Office Open XML 형식과 호환됩니다.** README에는 실시간 공동 편집, 댓글, 변경 내용 추적, 버전 기록, 플러그인과 매크로, 46개 언어 인터페이스가 나와 있습니다.",
          "플랫폼에 연결해 쓰도록 설계되었으며, ONLYOFFICE Workspace나 README에 나온 50개 이상의 커넥터 중 하나를 씁니다. Windows, macOS, Linux용 무료 데스크톱 에디터와 모바일 앱은 별개 제품입니다.",
          "AI 측면에서 버전 10.0은 AI 도구 탭을 추가했고, README에 따르면 로컬 모델을 포함해 어떤 모델이든 연결할 수 있으며 오픈 소스 버전에서는 AI 도구를 따로 설치합니다. README는 AI 도구를 문서 안의 내용을 요약, 재작성, 번역, 분석하는 기능으로 설명합니다. Docs는 오피스 편집기이므로 이 AI 연결이 있어야 로컬 AI 디렉터리에 오를 수 있습니다."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**서버(Docker):** 2GHz 듀얼 코어 CPU, RAM 4GB, 여유 디스크 40GB, 스왑 4GB, amd64 또는 arm64 Linux([도움말 센터](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Ollama 로컬 모델:** 도움말 센터는 7B에 8GB, 13B에 16GB, 70B에 64GB RAM을 안내합니다([안내](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**그래픽 카드:** 쓸 만한 속도를 위해 권장됩니다. CPU만으로는 같은 안내에 따르면 훨씬 느립니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Ollama로 ONLYOFFICE Docs 설정하기",
        "numberedItems": [
          "**서버 실행:** `sudo docker run -i -t -d -p 80:80 --restart=always -e JWT_SECRET=my_jwt_secret onlyoffice/documentserver`(비밀 키는 직접 정한 값).",
          "**플랫폼 연결:** Nextcloud, Moodle, Odoo 등의 커넥터를 쓰고 같은 JWT 키를 사용합니다.",
          "**Ollama 설치 후** `OLLAMA_ORIGINS=\"http://*,https://*,onlyoffice://*\"`와 `OLLAMA_CONTEXT_LENGTH=32768`를 설정하고 다시 시작합니다([안내](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**모델 받기:** 예) `ollama run llama3.2`.",
          "**AI 플러그인을 추가하고** AI 탭의 설정에서 AI 모델 편집, 추가를 선택해 Ollama와 `http://localhost:11434`를 지정합니다.",
          "**작업에 배정:** 텍스트, 이미지, 코딩 도움 등."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**AI 플러그인을 설치하고 AI 탭에서 설정을 열어 Ollama, LM Studio, LocalAI를 제공자로 모델을 추가한 뒤, 텍스트, 이미지, 코딩 지원 같은 작업에 모델을 지정합니다.**"
        ],
        "columns": [
          "제공자",
          "자료에 나온 내용"
        ],
        "rows": [
          {
            "제공자": "Ollama",
            "자료에 나온 내용": "AI 플러그인의 제공자, URL http://localhost:11434. OLLAMA_ORIGINS=http://*,https://*,onlyoffice://* 필요(도움말 센터)"
          },
          {
            "제공자": "LM Studio",
            "자료에 나온 내용": "로컬 서버를 통한 제공자이며 도움말 센터에 전용 가이드가 있음"
          },
          {
            "제공자": "LocalAI",
            "자료에 나온 내용": "로컬 서버를 통한 제공자이며 도움말 센터에 전용 가이드가 있음"
          },
          {
            "제공자": "클라우드 제공자",
            "자료에 나온 내용": "Anthropic, DeepSeek, Google Gemini, Groq, Mistral AI, OpenRouter 등, 요금은 각 사별(도움말 센터)"
          },
          {
            "제공자": "비용",
            "자료에 나온 내용": "로컬 AI는 본인의 하드웨어에서 실행되므로 사용량당 요금이 없음(도움말 센터)"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "활용 예시",
        "items": [
          "**문서 안에서 요약, 다시 쓰기, 번역하기.**",
          "**팀 공동 편집:** 댓글, 변경 내용 추적, 버전 기록을 사용합니다.",
          "**PDF와 양식**도 같은 편집기에서 다룹니다.",
          "**기존 플랫폼에 편집 기능 추가:** Nextcloud 같은 커넥터를 씁니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**ONLYOFFICE 웹사이트는 ONLYOFFICE와 그 AI 연결을 전부 자체 인프라 안에 배포할 수 있어 데이터가 네트워크 밖으로 나갈 필요가 없다고 말합니다.** 클라우드 AI 제공자를 쓰면 AI 도구로 보낸 텍스트는 그 제공자에게 전달됩니다."
        ],
        "items": [
          "[개인정보 처리방침](https://www.onlyoffice.com/privacy)은 Ascensio System SIA가 발행한 것으로 웹사이트와 관련 서비스를 대상으로 하며, 셀프 호스팅한 Docs 서버가 문서를 어떻게 다루는지는 설명하지 않습니다.",
          "버전 10.0은 JWT를 기본으로 켭니다. README는 본인의 JWT_SECRET을 설정하고 연동에서 같은 값을 쓰라고 하며, 그렇지 않으면 컨테이너가 임의의 값을 생성합니다.",
          "README는 10.0에서 보안 수정이 40건 넘게 있었다고 하며, Enterprise와 Developer 빌드가 이제 Node.js 24.22.1에서 실행되고 이전 버전용으로 10.0.2와 9.4.2 수정 브랜치가 있다고 설명합니다. 셀프 호스팅 서버에는 정기적인 업데이트가 필요합니다.",
          "도움말 센터의 OLLAMA_ORIGINS 값은 모든 http, https, onlyoffice 출처를 허용하므로, Ollama 포트는 신뢰하는 기기에서만 접근할 수 있게 하세요."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**JWT_SECRET을 직접 지정하지 않기.** 임의 키는 다시 시작할 때 바뀌어 연동이 끊깁니다([도움말 센터](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install)).",
          "**Docs가 컨테이너인데 Ollama에 localhost 쓰기.** 브라우저와 서버가 모두 접근할 주소를 쓰세요([안내](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama)).",
          "**작은 컨텍스트 창 유지하기.** AI 채팅에는 큰 값이 필요하며 안내는 32768 토큰으로 설정합니다.",
          "**Ollama 포트를 모두에게 열기.** `OLLAMA_HOST=0.0.0.0`은 비밀번호 없이 연결을 받으므로 신뢰할 수 있는 네트워크로 제한하세요.",
          "**볼륨을 마운트하지 않기.** 다시 시작해도 데이터를 유지하려면 필요합니다([README](https://github.com/ONLYOFFICE/DocumentServer#readme))."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "ONLYOFFICE Docs와 대안 비교",
        "content": [
          "문서 작업에 AI를 들이는 다른 방법들입니다. 호스팅형 편집기 서버를 그대로 대체하는 것은 없습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "ONLYOFFICE Docs",
            "이럴 때 선택": "협업형 오피스 편집기를 직접 호스팅하고 로컬 AI 제공자를 연결하고 싶다",
            "가격": "Community 무료"
          },
          {
            "도구": "[GenOffice](/ko/power-local-llm/genoffice-review)",
            "이럴 때 선택": "AI 에이전트가 내장된 데스크톱 오피스 제품군을 원한다",
            "가격": "무료"
          },
          {
            "도구": "[Presenton](/ko/power-local-llm/presenton-review)",
            "이럴 때 선택": "Ollama나 LM Studio로 AI가 만드는 슬라이드만 필요하다",
            "가격": "프리미엄"
          },
          {
            "도구": "[Oleafly](/ko/power-local-llm/oleafly-review)",
            "이럴 때 선택": "LaTeX, Typst, Markdown으로 논문을 쓰고 자체 서버에서 협업하고 싶다",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "ONLYOFFICE Docs는 무료인가요?",
            "a": "Community 에디션은 AGPL-3.0의 무료 오픈 소스입니다. README는 최대 20명을 권장하며 포럼과 GitHub 지원을 언급하지만 응답 시간은 보장하지 않습니다. Enterprise와 Developer는 상용입니다."
          },
          {
            "q": "AI가 포함되어 있나요?",
            "a": "README는 오픈 소스 버전에서 AI 도구를 따로 설치한다고 하지만, 에디션 표는 편집기 안의 AI 도구와 로컬 또는 오프라인 모델을 Enterprise와 Developer에만 올려 두었습니다. 의존하기 전에 에디션과 플러그인 문서를 확인하세요."
          },
          {
            "q": "AI 부분 없이 쓸 수 있나요?",
            "a": "네. AI 플러그인은 선택 사항이며, README에 따르면 편집기, 공동 편집, 댓글, 버전 기록은 플러그인 없이도 작동합니다."
          },
          {
            "q": "로컬 AI를 쓸 수 있는 무료 데스크톱 버전이 있나요?",
            "a": "README에 따르면 Windows, macOS, Linux용 무료 데스크톱 에디터에서 본인의 키나 로컬 모델로 AI를 쓸 수 있습니다. 이 리뷰에서 다루는 서버와는 별개의 앱입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "ONLYOFFICE Docs는 이미 오피스 편집기를 직접 호스팅하려 하고, 편집기의 AI 도구를 Ollama, LM Studio, LocalAI로 연결해 보고 싶은 팀에 맞습니다.",
          "유의할 점: Docs는 오피스 서버이지 AI 제품이 아닙니다. 어느 에디션이 AI 도구를 포함하는지 자료마다 말이 엇갈립니다. Community에는 보장된 지원이 없고 최대 20명 사용이 권장됩니다. 셀프 호스팅 서버에는 정기적인 보안 업데이트가 필요합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/ONLYOFFICE/DocumentServer#readme) — 에디션, 설치 명령, 10.0 변경 사항, 보안 관련 설명.",
          "[도움말 센터: Docker 설치](https://helpcenter.onlyoffice.com/docs/installation/community/docker/installing/install) — 시스템 요구 사항과 설정.",
          "[도움말 센터: Ollama 가이드](https://helpcenter.onlyoffice.com/ai/installation/local-ai-deployment/ollama) — 로컬 AI 설정과 OLLAMA_ORIGINS 값.",
          "[도움말 센터: AI 라이선스와 요금](https://helpcenter.onlyoffice.com/ai/gettingstarted/licensing-pricing) — 제공자 요금과 로컬 AI 비용.",
          "[ONLYOFFICE AI 페이지](https://www.onlyoffice.com/ai-assistants) — 제품 위치와 자체 인프라 배포에 관한 설명.",
          "[ONLYOFFICE 소개](https://www.onlyoffice.com/about) — 회사와 등록지."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[GenOffice 리뷰](/ko/power-local-llm/genoffice-review) — AI 에이전트가 내장된 데스크톱 오피스 제품군.",
          "[Presenton 리뷰](/ko/power-local-llm/presenton-review) — 로컬 모델로 만드는 AI 슬라이드.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
