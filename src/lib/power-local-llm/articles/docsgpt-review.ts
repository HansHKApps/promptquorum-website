// DocsGPT Review: self-hosted document AI with optional local models
// Slug: docsgpt-review
// Facts read 2026-12-18 from the repository, documentation, pricing and privacy pages. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repo updated 2026-12-18).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-en.webp",
    "title": "DocsGPT Review: Free Document AI With SSO and Team Quotas",
    "seoTitle": "DocsGPT Review: MIT Document AI With SSO and Teams",
    "intro": "DocsGPT is an open-source platform that answers questions about your documents with citations and runs AI agents. You can host it yourself and point it at a local model. This review covers installation, the local setup, what goes online and what to compare.",
    "metaDescription": "DocsGPT review: the MIT-licensed self-host includes SSO, teams and quotas, per the project. Answers with citations, local setup with Ollama, prices.",
    "twitterDescription": "DocsGPT review: the MIT-licensed self-host includes SSO, teams and quotas, per the project. Answers with citations, local setup with Ollama, prices.",
    "audience": "Self-hosters and teams who want answers from their own documents and can run Docker or a terminal installer.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "docsgpt review",
      "docsgpt ollama",
      "docsgpt self hosted",
      "private document ai",
      "open source rag platform"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DocsGPT gives you document answers with citations, agents and, per the project, SSO, teams and quotas, all in the MIT-licensed code you host yourself.** It runs with local or cloud models; the installer's default is a hosted model, so change it if documents must stay local.",
    "quickAnswerTop": {
      "en": {
        "question": "Does DocsGPT run fully locally?",
        "answer": "It can. Choose a local engine such as Ollama or vLLM instead of the default, which is the hosted DocsGPT public API.",
        "bullets": [
          "What stands out: the project says SSO, teams and quotas are part of the MIT-licensed code.",
          "MIT licence, free to self-host; DocsGPT Cloud costs $20 per seat a month.",
          "Installers for macOS, Linux and Windows, plus Docker Compose.",
          "A version check runs by default and can be switched off."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "Get DocsGPT",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up DocsGPT",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Setup",
        "anchor": "local-setup"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
            "text": "DocsGPT is an open-source document question-answering and agent platform you can host yourself."
          },
          {
            "type": "plain-terms",
            "text": "You add files or connect sources, ask questions and get answers that point to where they came from."
          }
        ],
        "items": [
          "Reads PDF, Office files, EPUB, Markdown, HTML, CSV, JSON and more; images go through OCR.",
          "Connects to sources such as Google Drive, SharePoint, Confluence and GitHub.",
          "Includes agents, a visual workflow builder, MCP support and an OpenAI-compatible API.",
          "Version 1.3.0 was released on 17 December 2026.",
          "An air-gapped setup is documented."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the DocsGPT repository, documentation, pricing and privacy pages; PromptQuorum has not tested DocsGPT hands-on."
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "DocsGPT"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "DocsGPT": "1.3.0"
          },
          {
            "Attribute": "Latest release",
            "DocsGPT": "1.3.0, 17 December 2026"
          },
          {
            "Attribute": "Licence",
            "DocsGPT": "MIT"
          },
          {
            "Attribute": "Platform",
            "DocsGPT": "macOS, Linux, Windows; Docker"
          },
          {
            "Attribute": "Local models",
            "DocsGPT": "Ollama, vLLM, llama.cpp and other OpenAI-compatible servers"
          },
          {
            "Attribute": "Price",
            "DocsGPT": "Self-host free; Cloud $20 per seat a month"
          },
          {
            "Attribute": "Company",
            "DocsGPT": "ARC53 LTD, Scotland"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "What DocsGPT Does",
        "content": [
          "**DocsGPT indexes your files and sources, then answers from them and shows citations.** Agents can also call tools, run schedules and work through workflows.",
          "The default vector store is FAISS; pgvector, Qdrant, Elasticsearch, Milvus and MongoDB Atlas are also listed.",
          "After installation the app is reachable at `http://localhost:7091`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get DocsGPT",
        "content": [
          "**On macOS and Linux run `curl -fsSL https://docs.ac/install | bash`; on Windows PowerShell run `irm https://docs.ac/install.ps1 | iex`. Then start it with `docsgpt up`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "Item": "Source code",
            "Link": "[DocsGPT on GitHub](https://github.com/arc53/DocsGPT)"
          },
          {
            "Item": "Quickstart",
            "Link": "[Quickstart guide](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "Item": "Local models",
            "Link": "[Local inference docs](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "Item": "Plans and prices",
            "Link": "[Pricing page](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "The Docker route needs Docker Compose 2.24 or newer. The project's pages listed under Sources state no general minimum hardware."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up DocsGPT",
        "content": [
          "**The order follows the project's quickstart.**"
        ],
        "numberedItems": [
          "Install Docker with Compose 2.24 or newer (Docker Desktop or OrbStack on macOS); on Linux the installer offers to install it.",
          "Read the install script first if you want to: download it from docs.ac/install, then run it.",
          "Run `curl -fsSL https://docs.ac/install | bash` (macOS, Linux) or `irm https://docs.ac/install.ps1 | iex` (Windows PowerShell).",
          "Answer the two questions from `docsgpt up`: who can reach it (this computer, your network, or a domain with HTTPS) and which model provider.",
          "For local use choose an OpenAI-compatible server such as Ollama or vLLM instead of the hosted default.",
          "Open `http://localhost:7091`, add your documents and ask a question."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**Hardware needs depend mostly on the model you run.**"
        ],
        "items": [
          "**DocsGPT itself:** runs in Docker with Compose 2.24 or newer.",
          "**Model server:** your own engine (for example Ollama) decides how much RAM or video memory you need.",
          "**Minimum specification:** the quickstart and local inference pages state none."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Model Setup with Ollama",
        "content": [
          "**Point DocsGPT at an OpenAI-compatible local server instead of the hosted default.** Pull the model in Ollama first. On Linux, Ollama also has to listen on `0.0.0.0` so the containers can reach it."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "`LLM_PROVIDER=openai`",
            "Purpose": "Use the OpenAI-compatible provider"
          },
          {
            "Setting": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "Purpose": "Where your Ollama server answers"
          },
          {
            "Setting": "`LLM_NAME=llama3.2:1b`",
            "Purpose": "The model you pulled"
          },
          {
            "Setting": "`API_KEY=None`",
            "Purpose": "No key needed for Ollama"
          },
          {
            "Setting": "`VERSION_CHECK=0`",
            "Purpose": "Stops the outbound version check"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Engine",
          "Default base URL"
        ],
        "rows": [
          {
            "Engine": "Ollama",
            "Default base URL": "`http://localhost:11434/v1`"
          },
          {
            "Engine": "llama.cpp server",
            "Default base URL": "`http://localhost:8000/v1`"
          },
          {
            "Engine": "vLLM",
            "Default base URL": "`http://localhost:8000/v1`"
          },
          {
            "Engine": "SGLang",
            "Default base URL": "`http://localhost:30000/v1`"
          },
          {
            "Engine": "TGI",
            "Default base URL": "`http://localhost:8080/v1`"
          }
        ],
        "note": "Set `LLM_PROVIDER=openai`; with Docker, replace `localhost` with `host.docker.internal`, per the [local inference docs](https://docs.docsgpt.cloud/Models/local-inference)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Answers from a manual.** Upload PDFs and ask questions; the answers cite their source documents.",
          "**A support widget.** Publish an agent on your site with the chat widget.",
          "**Use it from code.** Point an OpenAI SDK at the `/v1` endpoint, or let an MCP client such as Claude or Cursor search your agent's knowledge."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Keeping the default model for private files.** The installer default is the hosted DocsGPT public API.",
          "**Leaving `LLM_NAME` empty.** With your own server, DocsGPT registers only the models named there, per the docs.",
          "**No background worker.** The [troubleshooting page](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx) says most \"nothing happens\" problems, such as stuck uploads, start there.",
          "**Skipping the built-in check.** Run `docsgpt doctor` first when something misbehaves."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Self-hosting keeps data on your side only if the model is local too.**"
        ],
        "items": [
          "The installer offers the hosted DocsGPT public API as the default model provider; the project pages listed under Sources do not say what that endpoint stores.",
          "According to the docs, the version check sends the version, a random instance id, the Python version and the platform to an Arc53 server, at worker start and every 7 hours.",
          "Cloud model providers, if you configure them, receive your questions and the passages sent with them.",
          "Arc53 states in its privacy policy that it processes no data when you run DocsGPT on your own infrastructure.",
          "Check your rights before indexing documents that contain other people’s personal data."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPT vs. Alternatives",
        "content": [
          "These also answer questions from your documents."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "DocsGPT",
            "Pick it when": "You want a self-hosted platform with agents and an API",
            "Price": "Self-host free"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop app for chatting with files",
            "Price": "Free"
          },
          {
            "Tool": "[Onyx](/power-local-llm/onyx-review)",
            "Pick it when": "You want company search across many connected tools",
            "Price": "Free core, paid tiers"
          },
          {
            "Tool": "[SurfSense](/power-local-llm/surfsense-review)",
            "Pick it when": "You want a NotebookLM-style desktop workspace",
            "Price": "Free app, paid plugins"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is DocsGPT free?",
            "a": "The code is MIT-licensed and free to self-host. Hosted and managed plans are paid."
          },
          {
            "q": "Do answers show where they come from?",
            "a": "Yes, the project describes answers with citations to the source material."
          },
          {
            "q": "Can it run without internet?",
            "a": "The docs describe an air-gapped setup with local models."
          },
          {
            "q": "Does it have an API?",
            "a": "Yes, including an agent API and an OpenAI-compatible endpoint."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "DocsGPT suits people who want document answers and agents on their own server and are comfortable with Docker or a terminal.",
          "The reservations: the default model is hosted, the version check is on until you turn it off and hardware needs are not clearly stated."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — features and licence.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — installation.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — local engines.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — offline setup and version check.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — version 1.3.0.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — plans.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — company details and data handling."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — document chat options compared.",
          "[RAGFlow Review](/power-local-llm/ragflow-document-understanding-rag-review) — document parsing and retrieval.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://www.docsgpt.cloud",
    "nugget": {
      "angle": "SSO, teams and quotas in the MIT-licensed self-host",
      "fact": "The README says everything, including SSO, teams and quotas, is MIT licensed.",
      "sourceUrl": "https://github.com/arc53/DocsGPT",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-de.webp",
    "title": "DocsGPT Rezension: Dokumenten-KI mit SSO und Team-Kontingenten",
    "seoTitle": "DocsGPT Rezension: MIT-Dokumenten-KI mit SSO und Teams",
    "intro": "DocsGPT ist eine Open-Source-Plattform, die Fragen zu Ihren Dokumenten mit Quellenangaben beantwortet und KI-Agenten ausführt. Sie können sie selbst hosten und mit einem lokalen Modell verbinden. Diese Rezension zeigt Installation, lokale Einrichtung, Datenverkehr und Alternativen.",
    "metaDescription": "DocsGPT Rezension: Das MIT-lizenzierte Selbsthosting enthält laut Projekt SSO, Teams und Kontingente. Antworten mit Quellen, Ollama-Setup, Preise.",
    "twitterDescription": "DocsGPT Rezension: Das MIT-lizenzierte Selbsthosting enthält laut Projekt SSO, Teams und Kontingente. Antworten mit Quellen, Ollama-Setup, Preise.",
    "audience": "Selbsthoster und Teams, die Antworten aus eigenen Dokumenten wollen und Docker oder einen Terminal-Installer nutzen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "docsgpt test",
      "docsgpt ollama",
      "docsgpt selbst hosten",
      "private dokumenten ki",
      "open source rag"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DocsGPT liefert Antworten zu Ihren Dokumenten mit Quellenangaben, Agenten und laut Projekt auch SSO, Teams und Kontingente, alles im MIT-lizenzierten Code, den Sie selbst hosten.** Es läuft mit lokalen oder Cloud-Modellen; voreingestellt ist im Installer ein gehostetes Modell, ändern Sie das, wenn Dokumente lokal bleiben müssen.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft DocsGPT vollständig lokal?",
        "answer": "Das ist möglich. Wählen Sie eine lokale Engine wie Ollama oder vLLM statt der Voreinstellung, der gehosteten DocsGPT Public API.",
        "bullets": [
          "Besonderheit: Laut Projekt gehören SSO, Teams und Kontingente zum MIT-lizenzierten Code.",
          "MIT-Lizenz, Selbsthosting kostenlos; DocsGPT Cloud kostet 20 USD pro Nutzer und Monat.",
          "Installer für macOS, Linux und Windows, außerdem Docker Compose.",
          "Eine Versionsprüfung ist standardmäßig aktiv und lässt sich abschalten."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "DocsGPT holen",
        "anchor": "get-it"
      },
      {
        "label": "DocsGPT einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokales Modell einrichten",
        "anchor": "local-setup"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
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
            "text": "DocsGPT ist eine selbst hostbare Open-Source-Plattform für Dokumentenfragen und Agenten."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen Dateien hinzu oder verbinden Quellen, stellen Fragen und erhalten Antworten mit Fundstellen."
          }
        ],
        "items": [
          "Liest PDF, Office-Dateien, EPUB, Markdown, HTML, CSV, JSON und mehr; Bilder werden per OCR erkannt.",
          "Verbindet Quellen wie Google Drive, SharePoint, Confluence und GitHub.",
          "Bietet Agenten, einen visuellen Workflow-Editor, MCP und eine OpenAI-kompatible API.",
          "Version 1.3.0 erschien am 17. Dezember 2026.",
          "Ein Betrieb ohne Internet ist dokumentiert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf Repository, Dokumentation, Preis- und Datenschutzseiten von DocsGPT; PromptQuorum hat DocsGPT nicht selbst getestet."
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "DocsGPT"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "DocsGPT": "1.3.0"
          },
          {
            "Merkmal": "Neuestes Release",
            "DocsGPT": "1.3.0, 17. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "DocsGPT": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "DocsGPT": "macOS, Linux, Windows; Docker"
          },
          {
            "Merkmal": "Lokale Modelle",
            "DocsGPT": "Ollama, vLLM, llama.cpp und weitere OpenAI-kompatible Server"
          },
          {
            "Merkmal": "Preis",
            "DocsGPT": "Selbsthosting kostenlos; Cloud 20 USD pro Nutzer und Monat"
          },
          {
            "Merkmal": "Firma",
            "DocsGPT": "ARC53 LTD, Schottland"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "Was DocsGPT macht",
        "content": [
          "**DocsGPT indexiert Ihre Dateien und Quellen, antwortet daraus und zeigt Belege.** Agenten können außerdem Werkzeuge aufrufen, nach Zeitplan laufen und Workflows abarbeiten.",
          "Standard-Vektorspeicher ist FAISS; genannt werden auch pgvector, Qdrant, Elasticsearch, Milvus und MongoDB Atlas.",
          "Nach der Installation ist die App unter `http://localhost:7091` erreichbar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DocsGPT herunterladen",
        "content": [
          "**Unter macOS und Linux führen Sie `curl -fsSL https://docs.ac/install | bash` aus, unter Windows PowerShell `irm https://docs.ac/install.ps1 | iex`. Danach starten Sie mit `docsgpt up`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[DocsGPT auf GitHub](https://github.com/arc53/DocsGPT)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Schnellstart-Anleitung](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "Angebot": "Lokale Modelle",
            "Link": "[Doku zu lokaler Inferenz](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "Angebot": "Tarife und Preise",
            "Link": "[Preisseite](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "Der Docker-Weg braucht Docker Compose 2.24 oder neuer. Die unter Quellen genannten Seiten nennen keine allgemeine Mindestanforderung an die Hardware."
      },
      "setup": {
        "id": "setup",
        "title": "DocsGPT einrichten",
        "content": [
          "**Die Reihenfolge folgt dem Quickstart des Projekts.**"
        ],
        "numberedItems": [
          "Docker mit Compose 2.24 oder neuer installieren (unter macOS Docker Desktop oder OrbStack); unter Linux bietet der Installer die Installation an.",
          "Wer das Skript vorher lesen will: von docs.ac/install herunterladen und dann ausführen.",
          "`curl -fsSL https://docs.ac/install | bash` (macOS, Linux) oder `irm https://docs.ac/install.ps1 | iex` (Windows PowerShell) ausführen.",
          "Die zwei Fragen von `docsgpt up` beantworten: wer zugreifen darf (dieser Rechner, Netzwerk oder Domain mit HTTPS) und welcher Modellanbieter.",
          "Für lokalen Betrieb statt des gehosteten Standards einen OpenAI-kompatiblen Server wie Ollama oder vLLM wählen.",
          "`http://localhost:7091` öffnen, Dokumente hinzufügen und eine Frage stellen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Der Bedarf hängt vor allem vom Modell ab, das Sie ausführen.**"
        ],
        "items": [
          "**DocsGPT selbst:** läuft in Docker mit Compose 2.24 oder neuer.",
          "**Modellserver:** Ihre eigene Engine (etwa Ollama) bestimmt den Bedarf an RAM oder Grafikspeicher.",
          "**Mindestausstattung:** Quickstart und Seite zur lokalen Inferenz nennen keine."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokales Modell mit Ollama einrichten",
        "content": [
          "**Verbinden Sie DocsGPT mit einem OpenAI-kompatiblen lokalen Server statt mit der gehosteten Voreinstellung.** Laden Sie das Modell zuerst in Ollama. Unter Linux muss Ollama zudem auf `0.0.0.0` lauschen, damit die Container es erreichen."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "`LLM_PROVIDER=openai`",
            "Zweck": "OpenAI-kompatiblen Anbieter nutzen"
          },
          {
            "Einstellung": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "Zweck": "Adresse Ihres Ollama-Servers"
          },
          {
            "Einstellung": "`LLM_NAME=llama3.2:1b`",
            "Zweck": "Das geladene Modell"
          },
          {
            "Einstellung": "`API_KEY=None`",
            "Zweck": "Ollama braucht keinen Schlüssel"
          },
          {
            "Einstellung": "`VERSION_CHECK=0`",
            "Zweck": "Schaltet die Versionsprüfung nach außen ab"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Engine",
          "Standard-Basis-URL"
        ],
        "rows": [
          {
            "Engine": "Ollama",
            "Standard-Basis-URL": "`http://localhost:11434/v1`"
          },
          {
            "Engine": "llama.cpp-Server",
            "Standard-Basis-URL": "`http://localhost:8000/v1`"
          },
          {
            "Engine": "vLLM",
            "Standard-Basis-URL": "`http://localhost:8000/v1`"
          },
          {
            "Engine": "SGLang",
            "Standard-Basis-URL": "`http://localhost:30000/v1`"
          },
          {
            "Engine": "TGI",
            "Standard-Basis-URL": "`http://localhost:8080/v1`"
          }
        ],
        "note": "`LLM_PROVIDER=openai` setzen; mit Docker `localhost` durch `host.docker.internal` ersetzen, laut [Doku zur lokalen Inferenz](https://docs.docsgpt.cloud/Models/local-inference)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Antworten aus einem Handbuch.** PDFs hochladen und fragen; die Antworten nennen ihre Quelldokumente.",
          "**Ein Support-Widget.** Einen Agenten mit dem Chat-Widget auf der eigenen Website einbinden.",
          "**Aus Code nutzen.** Ein OpenAI-SDK auf den Endpunkt `/v1` richten oder einen MCP-Client wie Claude oder Cursor das Wissen des Agenten durchsuchen lassen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Das Standardmodell für private Dateien behalten.** Voreingestellt ist die gehostete DocsGPT Public API.",
          "**`LLM_NAME` leer lassen.** Beim eigenen Server registriert DocsGPT laut Doku nur die dort genannten Modelle.",
          "**Kein Hintergrund-Worker.** Laut [Fehlerbehebung](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx) beginnen die meisten „Es passiert nichts“-Probleme wie hängende Uploads dort.",
          "**Die eingebaute Prüfung auslassen.** Bei Störungen zuerst `docsgpt doctor` ausführen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Selbsthosting hält Daten nur dann bei Ihnen, wenn auch das Modell lokal läuft.**"
        ],
        "items": [
          "Der Installer schlägt die gehostete DocsGPT Public API als Modellanbieter vor; die unter Quellen genannten Seiten sagen nicht, was dieser Dienst speichert.",
          "Laut Doku sendet die Versionsprüfung Version, zufällige Instanz-ID, Python-Version und Plattform an einen Server von Arc53, beim Start des Workers und alle 7 Stunden.",
          "Konfigurierte Cloud-Modellanbieter erhalten Ihre Fragen und die mitgesendeten Textstellen.",
          "Laut Datenschutzerklärung verarbeitet Arc53 keine Daten, wenn Sie DocsGPT auf eigener Infrastruktur betreiben.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie Dokumente mit personenbezogenen Daten Dritter indexieren."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPT im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge beantworten Fragen aus Ihren Dokumenten."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "DocsGPT",
            "Sinnvoll, wenn": "Sie eine selbst gehostete Plattform mit Agenten und API wollen",
            "Preis": "Selbsthosting kostenlos"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Sinnvoll, wenn": "Sie eine Desktop-App zum Chatten mit Dateien wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Onyx](/de/power-local-llm/onyx-review)",
            "Sinnvoll, wenn": "Sie Unternehmenssuche über viele verbundene Tools wollen",
            "Preis": "Kern kostenlos, bezahlte Stufen"
          },
          {
            "Werkzeug": "[SurfSense](/de/power-local-llm/surfsense-review)",
            "Sinnvoll, wenn": "Sie einen Desktop-Arbeitsbereich im NotebookLM-Stil wollen",
            "Preis": "App kostenlos, Plugins bezahlt"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist DocsGPT kostenlos?",
            "a": "Der Code steht unter MIT-Lizenz und kann kostenlos selbst gehostet werden. Gehostete und verwaltete Tarife kosten Geld."
          },
          {
            "q": "Zeigen Antworten ihre Quellen?",
            "a": "Ja, laut Projekt enthalten Antworten Verweise auf das Quellmaterial."
          },
          {
            "q": "Läuft es ohne Internet?",
            "a": "Die Doku beschreibt einen abgeschotteten Betrieb mit lokalen Modellen."
          },
          {
            "q": "Gibt es eine API?",
            "a": "Ja, darunter eine Agenten-API und ein OpenAI-kompatibler Endpunkt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "DocsGPT passt zu Menschen, die Dokumentenantworten und Agenten auf dem eigenen Server wollen und mit Docker oder Terminal zurechtkommen.",
          "Die Vorbehalte: Das voreingestellte Modell ist gehostet, die Versionsprüfung läuft, bis Sie sie abschalten, und der Hardwarebedarf ist nicht klar angegeben."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — Funktionen und Lizenz.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — Installation.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — lokale Engines.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — Betrieb ohne Internet und Versionsprüfung.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — Version 1.3.0.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — Tarife.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — Firmenangaben und Datenverarbeitung."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AnythingLLM, PrivateGPT und Open WebUI im Vergleich](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Optionen für Dokumentenchat.",
          "[RAGFlow-Rezension](/de/power-local-llm/ragflow-document-understanding-rag-review) — Dokumentenanalyse und Suche.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-es.webp",
    "title": "Reseña de DocsGPT: IA documental con SSO y cuotas por equipo",
    "seoTitle": "DocsGPT reseña: IA documental MIT con SSO y equipos",
    "intro": "DocsGPT es una plataforma de código abierto que responde preguntas sobre tus documentos con citas y ejecuta agentes de IA. Puedes alojarla tú mismo y conectarla a un modelo local. Este análisis cubre la instalación, la configuración local, lo que sale a internet y las alternativas.",
    "metaDescription": "Reseña de DocsGPT: el autoalojamiento con licencia MIT incluye, según el proyecto, SSO, equipos y cuotas. Citas, configuración con Ollama y precios.",
    "twitterDescription": "Reseña de DocsGPT: el autoalojamiento con licencia MIT incluye, según el proyecto, SSO, equipos y cuotas. Citas, configuración con Ollama y precios.",
    "audience": "Usuarios que autoalojan y equipos que quieren respuestas de sus propios documentos y saben usar Docker o un instalador de terminal.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "docsgpt análisis",
      "docsgpt ollama",
      "docsgpt autoalojado",
      "ia privada para documentos",
      "plataforma rag open source"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DocsGPT responde sobre tus documentos con citas, ofrece agentes y, según el proyecto, SSO, equipos y cuotas, todo en el código con licencia MIT que alojas tú.** Funciona con modelos locales o en la nube; el instalador propone por defecto un modelo alojado, cámbialo si los documentos deben quedarse en local.",
    "quickAnswerTop": {
      "es": {
        "question": "¿DocsGPT funciona totalmente en local?",
        "answer": "Puede hacerlo. Elige un motor local como Ollama o vLLM en lugar de la opción por defecto, la API pública alojada de DocsGPT.",
        "bullets": [
          "Lo que destaca: según el proyecto, SSO, equipos y cuotas forman parte del código con licencia MIT.",
          "Licencia MIT, gratis si lo alojas; DocsGPT Cloud cuesta 20 USD por usuario al mes.",
          "Instaladores para macOS, Linux y Windows, además de Docker Compose.",
          "Hay una comprobación de versión activa por defecto que se puede desactivar."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "Obtener DocsGPT",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar DocsGPT",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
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
            "text": "DocsGPT es una plataforma de código abierto para preguntar a tus documentos y usar agentes, alojada por ti."
          },
          {
            "type": "plain-terms",
            "text": "Añades archivos o conectas fuentes, preguntas y recibes respuestas que indican de dónde salen."
          }
        ],
        "items": [
          "Lee PDF, archivos de Office, EPUB, Markdown, HTML, CSV, JSON y más; las imágenes pasan por OCR.",
          "Se conecta a fuentes como Google Drive, SharePoint, Confluence y GitHub.",
          "Incluye agentes, editor visual de flujos, MCP y una API compatible con OpenAI.",
          "La versión 1.3.0 salió el 17 de diciembre de 2026.",
          "Está documentado el uso sin conexión a internet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en el repositorio, la documentación y las páginas de precios y privacidad de DocsGPT; PromptQuorum no ha probado DocsGPT de forma práctica."
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "DocsGPT"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "DocsGPT": "1.3.0"
          },
          {
            "Atributo": "Última versión",
            "DocsGPT": "1.3.0, 17 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "DocsGPT": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "DocsGPT": "macOS, Linux, Windows; Docker"
          },
          {
            "Atributo": "Modelos locales",
            "DocsGPT": "Ollama, vLLM, llama.cpp y otros servidores compatibles con OpenAI"
          },
          {
            "Atributo": "Precio",
            "DocsGPT": "Autoalojado gratis; Cloud 20 USD por usuario al mes"
          },
          {
            "Atributo": "Empresa",
            "DocsGPT": "ARC53 LTD, Escocia"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "Qué hace DocsGPT",
        "content": [
          "**DocsGPT indexa tus archivos y fuentes, responde a partir de ellos y muestra las citas.** Los agentes también pueden usar herramientas, ejecutarse según un horario y seguir flujos de trabajo.",
          "El almacén vectorial por defecto es FAISS; también figuran pgvector, Qdrant, Elasticsearch, Milvus y MongoDB Atlas.",
          "Tras instalarlo, la aplicación está en `http://localhost:7091`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener DocsGPT",
        "content": [
          "**En macOS y Linux ejecuta `curl -fsSL https://docs.ac/install | bash`; en PowerShell de Windows, `irm https://docs.ac/install.ps1 | iex`. Después arráncalo con `docsgpt up`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[DocsGPT en GitHub](https://github.com/arc53/DocsGPT)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Guía de inicio rápido](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "Elemento": "Modelos locales",
            "Enlace": "[Documentación de inferencia local](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "Elemento": "Planes y precios",
            "Enlace": "[Página de precios](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "La vía Docker requiere Docker Compose 2.24 o posterior. Las páginas de las fuentes no indican requisitos mínimos generales de hardware."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar DocsGPT",
        "content": [
          "**El orden sigue la guía de inicio rápido del proyecto.**"
        ],
        "numberedItems": [
          "Instala Docker con Compose 2.24 o posterior (Docker Desktop u OrbStack en macOS); en Linux el instalador ofrece hacerlo.",
          "Si quieres leer antes el script, descárgalo de docs.ac/install y luego ejecútalo.",
          "Ejecuta `curl -fsSL https://docs.ac/install | bash` (macOS, Linux) o `irm https://docs.ac/install.ps1 | iex` (PowerShell en Windows).",
          "Responde a las dos preguntas de `docsgpt up`: quién puede acceder (este equipo, la red o un dominio con HTTPS) y qué proveedor de modelo.",
          "Para uso local elige un servidor compatible con OpenAI como Ollama o vLLM en lugar de la opción alojada.",
          "Abre `http://localhost:7091`, añade tus documentos y haz una pregunta."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Las necesidades dependen sobre todo del modelo que ejecutes.**"
        ],
        "items": [
          "**DocsGPT:** se ejecuta en Docker con Compose 2.24 o posterior.",
          "**Servidor del modelo:** tu motor (por ejemplo Ollama) determina la RAM o memoria de vídeo necesaria.",
          "**Requisito mínimo:** la guía rápida y la página de inferencia local no indican ninguno."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar un modelo local con Ollama",
        "content": [
          "**Conecta DocsGPT a un servidor local compatible con OpenAI en vez de usar la opción alojada.** Descarga antes el modelo en Ollama. En Linux, Ollama debe escuchar además en `0.0.0.0` para que los contenedores lo alcancen."
        ],
        "columns": [
          "Ajuste",
          "Función"
        ],
        "rows": [
          {
            "Ajuste": "`LLM_PROVIDER=openai`",
            "Función": "Usar el proveedor compatible con OpenAI"
          },
          {
            "Ajuste": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "Función": "Dirección de tu servidor Ollama"
          },
          {
            "Ajuste": "`LLM_NAME=llama3.2:1b`",
            "Función": "El modelo que descargaste"
          },
          {
            "Ajuste": "`API_KEY=None`",
            "Función": "Ollama no necesita clave"
          },
          {
            "Ajuste": "`VERSION_CHECK=0`",
            "Función": "Desactiva la comprobación de versión externa"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Motor",
          "URL base por defecto"
        ],
        "rows": [
          {
            "Motor": "Ollama",
            "URL base por defecto": "`http://localhost:11434/v1`"
          },
          {
            "Motor": "Servidor llama.cpp",
            "URL base por defecto": "`http://localhost:8000/v1`"
          },
          {
            "Motor": "vLLM",
            "URL base por defecto": "`http://localhost:8000/v1`"
          },
          {
            "Motor": "SGLang",
            "URL base por defecto": "`http://localhost:30000/v1`"
          },
          {
            "Motor": "TGI",
            "URL base por defecto": "`http://localhost:8080/v1`"
          }
        ],
        "note": "Usa `LLM_PROVIDER=openai`; con Docker sustituye `localhost` por `host.docker.internal`, según la [documentación de inferencia local](https://docs.docsgpt.cloud/Models/local-inference)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Respuestas desde un manual.** Sube PDF y pregunta; las respuestas citan los documentos de origen.",
          "**Un widget de soporte.** Publica un agente en tu web con el widget de chat.",
          "**Desde código.** Apunta un SDK de OpenAI a `/v1`, o deja que un cliente MCP como Claude o Cursor busque en el conocimiento del agente."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Mantener el modelo por defecto con archivos privados.** Es la API pública alojada de DocsGPT.",
          "**Dejar `LLM_NAME` vacío.** Con tu propio servidor, DocsGPT solo registra los modelos ahí indicados, según la documentación.",
          "**Sin worker en segundo plano.** La [página de solución de problemas](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx) dice que la mayoría de casos en que «no pasa nada», como subidas atascadas, empiezan ahí.",
          "**Saltarse la comprobación integrada.** Ante fallos, ejecuta primero `docsgpt doctor`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Autoalojar solo mantiene los datos contigo si el modelo también es local.**"
        ],
        "items": [
          "El instalador propone la API pública alojada de DocsGPT como proveedor; las páginas de las fuentes no dicen qué guarda ese servicio.",
          "Según la documentación, la comprobación de versión envía la versión, un identificador aleatorio de instancia, la versión de Python y la plataforma a un servidor de Arc53, al arrancar el worker y cada 7 horas.",
          "Los proveedores de modelos en la nube que configures reciben tus preguntas y los fragmentos enviados con ellas.",
          "La política de privacidad de Arc53 indica que no trata datos cuando ejecutas DocsGPT en tu propia infraestructura.",
          "Comprueba tus derechos antes de indexar documentos con datos personales de terceros."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPT frente a las alternativas",
        "content": [
          "Estas herramientas también responden a partir de tus documentos."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "DocsGPT",
            "Elígela si": "Quieres una plataforma autoalojada con agentes y API",
            "Precio": "Autoalojado gratis"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres una app de escritorio para conversar con archivos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Onyx](/es/power-local-llm/onyx-review)",
            "Elígela si": "Quieres búsqueda empresarial en muchas herramientas conectadas",
            "Precio": "Base gratis, planes de pago"
          },
          {
            "Herramienta": "[SurfSense](/es/power-local-llm/surfsense-review)",
            "Elígela si": "Quieres un espacio de escritorio al estilo NotebookLM",
            "Precio": "App gratis, plugins de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿DocsGPT es gratis?",
            "a": "El código tiene licencia MIT y se puede autoalojar gratis. Los planes alojados y gestionados son de pago."
          },
          {
            "q": "¿Las respuestas indican su origen?",
            "a": "Sí, el proyecto describe respuestas con citas del material de origen."
          },
          {
            "q": "¿Funciona sin internet?",
            "a": "La documentación describe una instalación aislada con modelos locales."
          },
          {
            "q": "¿Tiene API?",
            "a": "Sí, incluida una API de agentes y un endpoint compatible con OpenAI."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "DocsGPT encaja con quien quiere respuestas sobre documentos y agentes en su propio servidor y se maneja con Docker o la terminal.",
          "Las reservas: el modelo por defecto está alojado fuera, la comprobación de versión sigue activa hasta que la apagues y los requisitos de hardware no están claros."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — funciones y licencia.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — instalación.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — motores locales.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — uso sin conexión y comprobación de versión.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — versión 1.3.0.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — planes.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — datos de la empresa y tratamiento."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[AnythingLLM, PrivateGPT y Open WebUI](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opciones de chat con documentos.",
          "[Análisis de RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review) — análisis y recuperación de documentos.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-fr.webp",
    "title": "Avis DocsGPT : IA documentaire avec SSO et quotas d'équipe",
    "seoTitle": "DocsGPT avis : IA documentaire MIT avec SSO et équipes",
    "intro": "DocsGPT est une plateforme open source qui répond aux questions sur vos documents avec des citations et exécute des agents IA. Vous pouvez l’héberger vous-même et la relier à un modèle local. Cet avis couvre l’installation, la configuration locale, les flux réseau et les alternatives.",
    "metaDescription": "Avis DocsGPT : l'auto-hébergement sous licence MIT inclut, selon le projet, SSO, équipes et quotas. Réponses citées, configuration Ollama, prix.",
    "twitterDescription": "Avis DocsGPT : l'auto-hébergement sous licence MIT inclut, selon le projet, SSO, équipes et quotas. Réponses citées, configuration Ollama, prix.",
    "audience": "Auto-hébergeurs et équipes qui veulent des réponses tirées de leurs documents et savent utiliser Docker ou un installateur en terminal.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "docsgpt avis",
      "docsgpt ollama",
      "docsgpt auto-hébergé",
      "ia privée documents",
      "plateforme rag open source"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DocsGPT répond sur vos documents avec des citations, propose des agents et, selon le projet, le SSO, les équipes et les quotas, le tout dans le code sous licence MIT que vous hébergez.** Il fonctionne avec des modèles locaux ou cloud ; l'installateur propose par défaut un modèle hébergé, changez-le si les documents doivent rester sur place.",
    "quickAnswerTop": {
      "fr": {
        "question": "DocsGPT fonctionne-t-il entièrement en local ?",
        "answer": "C’est possible. Choisissez un moteur local comme Ollama ou vLLM au lieu de l’option par défaut, l’API publique hébergée de DocsGPT.",
        "bullets": [
          "Point fort : selon le projet, SSO, équipes et quotas font partie du code sous licence MIT.",
          "Licence MIT, gratuit en auto-hébergement ; DocsGPT Cloud coûte 20 USD par utilisateur et par mois.",
          "Installateurs pour macOS, Linux et Windows, ainsi que Docker Compose.",
          "Une vérification de version est active par défaut et peut être désactivée."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "Obtenir DocsGPT",
        "anchor": "get-it"
      },
      {
        "label": "Installer et configurer DocsGPT",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèle local",
        "anchor": "local-setup"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d'utilisation",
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
            "text": "DocsGPT est une plateforme open source de questions sur documents et d’agents, à héberger soi-même."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez des fichiers ou reliez des sources, posez des questions et obtenez des réponses avec leur origine."
          }
        ],
        "items": [
          "Lit PDF, fichiers Office, EPUB, Markdown, HTML, CSV, JSON et plus ; les images passent par l’OCR.",
          "Se connecte à des sources comme Google Drive, SharePoint, Confluence et GitHub.",
          "Propose des agents, un éditeur visuel de flux, MCP et une API compatible OpenAI.",
          "La version 1.3.0 est sortie le 17 décembre 2026.",
          "Un fonctionnement hors ligne est documenté."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le dépôt, la documentation et les pages de tarifs et de confidentialité de DocsGPT ; PromptQuorum n'a pas testé DocsGPT en pratique."
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "DocsGPT"
        ],
        "rows": [
          {
            "Critère": "Version",
            "DocsGPT": "1.3.0"
          },
          {
            "Critère": "Dernière version",
            "DocsGPT": "1.3.0, 17 décembre 2026"
          },
          {
            "Critère": "Licence",
            "DocsGPT": "MIT"
          },
          {
            "Critère": "Plateforme",
            "DocsGPT": "macOS, Linux, Windows ; Docker"
          },
          {
            "Critère": "Modèles locaux",
            "DocsGPT": "Ollama, vLLM, llama.cpp et autres serveurs compatibles OpenAI"
          },
          {
            "Critère": "Prix",
            "DocsGPT": "Auto-hébergement gratuit ; Cloud 20 USD par utilisateur et par mois"
          },
          {
            "Critère": "Société",
            "DocsGPT": "ARC53 LTD, Écosse"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "Ce que fait DocsGPT",
        "content": [
          "**DocsGPT indexe vos fichiers et sources, répond à partir d’eux et affiche les citations.** Les agents peuvent aussi appeler des outils, suivre un planning et enchaîner des flux.",
          "La base vectorielle par défaut est FAISS ; pgvector, Qdrant, Elasticsearch, Milvus et MongoDB Atlas sont aussi cités.",
          "Après installation, l’application est accessible sur `http://localhost:7091`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir DocsGPT",
        "content": [
          "**Sous macOS et Linux, lancez `curl -fsSL https://docs.ac/install | bash` ; sous PowerShell (Windows), `irm https://docs.ac/install.ps1 | iex`. Démarrez ensuite avec `docsgpt up`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "Élément": "Code source",
            "Lien": "[DocsGPT sur GitHub](https://github.com/arc53/DocsGPT)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Guide de démarrage](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "Élément": "Modèles locaux",
            "Lien": "[Documentation d’inférence locale](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "Élément": "Offres et tarifs",
            "Lien": "[Page des tarifs](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "La voie Docker exige Docker Compose 2.24 ou plus récent. Les pages citées dans les sources n'indiquent aucune configuration matérielle minimale générale."
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer DocsGPT",
        "content": [
          "**L'ordre suit le guide de démarrage du projet.**"
        ],
        "numberedItems": [
          "Installez Docker avec Compose 2.24 ou plus récent (Docker Desktop ou OrbStack sur macOS) ; sous Linux l'installateur propose de le faire.",
          "Pour lire le script avant : téléchargez-le depuis docs.ac/install, puis exécutez-le.",
          "Lancez `curl -fsSL https://docs.ac/install | bash` (macOS, Linux) ou `irm https://docs.ac/install.ps1 | iex` (PowerShell sous Windows).",
          "Répondez aux deux questions de `docsgpt up` : qui peut y accéder (cet ordinateur, le réseau ou un domaine en HTTPS) et quel fournisseur de modèle.",
          "Pour un usage local, choisissez un serveur compatible OpenAI comme Ollama ou vLLM au lieu de l'option hébergée.",
          "Ouvrez `http://localhost:7091`, ajoutez vos documents et posez une question."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Les besoins dépendent surtout du modèle exécuté.**"
        ],
        "items": [
          "**DocsGPT lui-même :** tourne dans Docker avec Compose 2.24 ou plus récent.",
          "**Serveur de modèle :** votre moteur (par exemple Ollama) détermine la mémoire vive ou vidéo nécessaire.",
          "**Configuration minimale :** le guide de démarrage et la page d'inférence locale n'en indiquent aucune."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurer un modèle local avec Ollama",
        "content": [
          "**Reliez DocsGPT à un serveur local compatible OpenAI plutôt qu’à l’option hébergée.** Téléchargez d’abord le modèle dans Ollama. Sous Linux, Ollama doit aussi écouter sur `0.0.0.0` pour que les conteneurs l’atteignent."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "`LLM_PROVIDER=openai`",
            "Rôle": "Utiliser le fournisseur compatible OpenAI"
          },
          {
            "Réglage": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "Rôle": "Adresse de votre serveur Ollama"
          },
          {
            "Réglage": "`LLM_NAME=llama3.2:1b`",
            "Rôle": "Le modèle téléchargé"
          },
          {
            "Réglage": "`API_KEY=None`",
            "Rôle": "Aucune clé requise pour Ollama"
          },
          {
            "Réglage": "`VERSION_CHECK=0`",
            "Rôle": "Coupe la vérification de version sortante"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Moteur",
          "URL de base par défaut"
        ],
        "rows": [
          {
            "Moteur": "Ollama",
            "URL de base par défaut": "`http://localhost:11434/v1`"
          },
          {
            "Moteur": "Serveur llama.cpp",
            "URL de base par défaut": "`http://localhost:8000/v1`"
          },
          {
            "Moteur": "vLLM",
            "URL de base par défaut": "`http://localhost:8000/v1`"
          },
          {
            "Moteur": "SGLang",
            "URL de base par défaut": "`http://localhost:30000/v1`"
          },
          {
            "Moteur": "TGI",
            "URL de base par défaut": "`http://localhost:8080/v1`"
          }
        ],
        "note": "Réglez `LLM_PROVIDER=openai` ; avec Docker, remplacez `localhost` par `host.docker.internal`, selon la [documentation d'inférence locale](https://docs.docsgpt.cloud/Models/local-inference)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d'utilisation",
        "items": [
          "**Interroger un manuel.** Importez des PDF et posez des questions ; les réponses citent leurs documents.",
          "**Un widget d'assistance.** Publiez un agent sur votre site avec le widget de discussion.",
          "**Depuis du code.** Pointez un SDK OpenAI vers `/v1`, ou laissez un client MCP comme Claude ou Cursor interroger la base de votre agent."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Garder le modèle par défaut pour des fichiers privés.** C'est l'API publique hébergée de DocsGPT.",
          "**Laisser `LLM_NAME` vide.** Avec votre propre serveur, DocsGPT n'enregistre que les modèles nommés, selon la documentation.",
          "**Aucun worker en arrière-plan.** La [page de dépannage](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx) indique que la plupart des cas où « rien ne se passe », comme des imports bloqués, viennent de là.",
          "**Oublier la vérification intégrée.** En cas de problème, lancez d'abord `docsgpt doctor`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’auto-hébergement ne garde les données chez vous que si le modèle est lui aussi local.**"
        ],
        "items": [
          "L’installateur propose l’API publique hébergée de DocsGPT comme fournisseur ; les pages citées dans les sources ne disent pas ce que ce service conserve.",
          "Selon la documentation, la vérification de version envoie la version, un identifiant d’instance aléatoire, la version de Python et la plateforme à un serveur d’Arc53, au démarrage du worker puis toutes les 7 heures.",
          "Les fournisseurs de modèles cloud configurés reçoivent vos questions et les extraits transmis avec elles.",
          "La politique de confidentialité d’Arc53 indique qu’elle ne traite aucune donnée quand vous exécutez DocsGPT sur votre infrastructure.",
          "Vérifiez vos droits avant d’indexer des documents contenant des données personnelles de tiers."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPT face aux alternatives",
        "content": [
          "Ces outils répondent aussi à partir de vos documents."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "DocsGPT",
            "À choisir si": "Vous voulez une plateforme auto-hébergée avec agents et API",
            "Prix": "Auto-hébergement gratuit"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez une application de bureau pour discuter avec vos fichiers",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Onyx](/fr/power-local-llm/onyx-review)",
            "À choisir si": "Vous voulez une recherche d’entreprise sur de nombreux outils reliés",
            "Prix": "Base gratuite, offres payantes"
          },
          {
            "Outil": "[SurfSense](/fr/power-local-llm/surfsense-review)",
            "À choisir si": "Vous voulez un espace de bureau façon NotebookLM",
            "Prix": "Application gratuite, extensions payantes"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "DocsGPT est-il gratuit ?",
            "a": "Le code est sous licence MIT et s’auto-héberge gratuitement. Les offres hébergées et gérées sont payantes."
          },
          {
            "q": "Les réponses indiquent-elles leur origine ?",
            "a": "Oui, le projet décrit des réponses accompagnées de citations des sources."
          },
          {
            "q": "Fonctionne-t-il sans Internet ?",
            "a": "La documentation décrit une installation isolée avec des modèles locaux."
          },
          {
            "q": "Existe-t-il une API ?",
            "a": "Oui, dont une API d’agents et un point d’accès compatible OpenAI."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "DocsGPT convient à qui veut des réponses documentaires et des agents sur son propre serveur et maîtrise Docker ou le terminal.",
          "Les réserves : le modèle par défaut est hébergé, la vérification de version reste active tant qu’on ne la coupe pas et les besoins matériels sont peu précisés."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — fonctions et licence.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — installation.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — moteurs locaux.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — hors ligne et vérification de version.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — version 1.3.0.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — offres.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — société et traitement des données."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[AnythingLLM, PrivateGPT et Open WebUI](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — comparatif du chat avec documents.",
          "[Avis sur RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review) — analyse et recherche documentaire.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-ja.webp",
    "title": "DocsGPTレビュー：SSOとチーム割当を備えた文書AI",
    "seoTitle": "DocsGPTレビュー：SSO対応のMIT文書AI",
    "intro": "DocsGPTは、手元の文書に関する質問へ出典付きで答え、AIエージェントも動かせるオープンソースのプラットフォームです。自分でホストしてローカルモデルに接続できます。このレビューでは導入、ローカル設定、外部通信、代替候補を扱います。",
    "metaDescription": "DocsGPTレビュー：プロジェクトによればMITライセンスの自己ホスト版にSSO・チーム・利用枠が含まれます。出典付き回答、Ollama設定、料金を解説。",
    "twitterDescription": "DocsGPTレビュー：プロジェクトによればMITライセンスの自己ホスト版にSSO・チーム・利用枠が含まれます。出典付き回答、Ollama設定、料金を解説。",
    "audience": "自分の文書から回答を得たく、Dockerやターミナルのインストーラーを使える個人やチーム向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "docsgpt レビュー",
      "docsgpt ollama",
      "docsgpt セルフホスト",
      "プライベート文書AI",
      "オープンソース RAG"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DocsGPTは出典付きの文書回答とエージェントに加え、プロジェクトによればSSO・チーム・利用枠までを、自分でホストするMITライセンスのコードに含みます。** ローカルとクラウドのモデルに対応します。インストーラーの既定はホスト型モデルなので、文書を手元に留めるなら変更してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "DocsGPTは完全にローカルで動きますか？",
        "answer": "可能です。既定のDocsGPT公開API（ホスト型）の代わりに、OllamaやvLLMなどのローカルエンジンを選んでください。",
        "bullets": [
          "注目点：プロジェクトによれば、SSO・チーム・利用枠はMITライセンスのコードに含まれます。",
          "MITライセンスで自己ホストは無料。DocsGPT Cloudは1ユーザー月20米ドルです。",
          "macOS、Linux、Windows向けインストーラーとDocker Composeがあります。",
          "バージョン確認の通信は既定で有効で、無効化できます。"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "DocsGPTの入手",
        "anchor": "get-it"
      },
      {
        "label": "DocsGPTの設定手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル設定",
        "anchor": "local-setup"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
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
        "label": "プライバシーと制限",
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
            "text": "DocsGPTは、自分で運用できる文書質問応答とエージェントのオープンソース基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "ファイルやデータ元を追加して質問すると、根拠の場所を示した回答が得られます。"
          }
        ],
        "items": [
          "PDF、Office、EPUB、Markdown、HTML、CSV、JSONなどに対応し、画像はOCRで読み取ります。",
          "Google Drive、SharePoint、Confluence、GitHubなどと接続できます。",
          "エージェント、視覚的なワークフロー編集、MCP、OpenAI互換APIを備えます。",
          "バージョン1.3.0は2026年12月17日に公開されました。",
          "インターネットから切り離した構成も文書化されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューはDocsGPTのリポジトリ、ドキュメント、料金・プライバシーの各ページに基づきます。PromptQuorumはDocsGPTを実機テストしていません。"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "DocsGPT"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "DocsGPT": "1.3.0"
          },
          {
            "項目": "最新リリース",
            "DocsGPT": "1.3.0（2026年12月17日）"
          },
          {
            "項目": "ライセンス",
            "DocsGPT": "MIT"
          },
          {
            "項目": "対応環境",
            "DocsGPT": "macOS、Linux、Windows、Docker"
          },
          {
            "項目": "ローカルモデル",
            "DocsGPT": "Ollama、vLLM、llama.cppなどOpenAI互換サーバー"
          },
          {
            "項目": "料金",
            "DocsGPT": "自己ホスト無料、Cloudは1ユーザー月20米ドル"
          },
          {
            "項目": "運営会社",
            "DocsGPT": "ARC53 LTD（スコットランド）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "DocsGPTができること",
        "content": [
          "**ファイルやデータ元を索引化し、そこから回答して出典を示します。** エージェントはツール呼び出し、定期実行、ワークフロー処理も行えます。",
          "標準のベクトルストアはFAISSで、pgvector、Qdrant、Elasticsearch、Milvus、MongoDB Atlasも挙げられています。",
          "導入後は `http://localhost:7091` で利用します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DocsGPTの入手方法",
        "content": [
          "**macOSとLinuxは `curl -fsSL https://docs.ac/install | bash`、WindowsのPowerShellは `irm https://docs.ac/install.ps1 | iex` を実行し、続けて `docsgpt up` で起動します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのDocsGPT](https://github.com/arc53/DocsGPT)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[クイックスタート](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "項目": "ローカルモデル",
            "リンク": "[ローカル推論の説明](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "項目": "プランと料金",
            "リンク": "[料金ページ](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "Docker利用にはDocker Compose 2.24以降が必要です。出典のページには一般的な最低ハードウェア要件の記載がありません。"
      },
      "setup": {
        "id": "setup",
        "title": "DocsGPTの設定手順",
        "content": [
          "**手順はプロジェクトのクイックスタートに沿っています。**"
        ],
        "numberedItems": [
          "Compose 2.24以降を含むDockerを入れます（macOSはDocker DesktopかOrbStack）。Linuxではインストーラーが導入を提案します。",
          "事前にスクリプトを読みたい場合は、docs.ac/installからダウンロードして確認後に実行します。",
          "`curl -fsSL https://docs.ac/install | bash`（macOS・Linux）または `irm https://docs.ac/install.ps1 | iex`（WindowsのPowerShell）を実行します。",
          "`docsgpt up` の2つの質問に答えます。誰がアクセスするか（このPC、ネットワーク、HTTPSのドメイン）と、どのモデル提供元を使うかです。",
          "ローカルで使うなら、ホスト型の既定ではなくOllamaやvLLMなどのOpenAI互換サーバーを選びます。",
          "`http://localhost:7091` を開き、文書を追加して質問します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "content": [
          "**必要な性能は主に実行するモデルで決まります。**"
        ],
        "items": [
          "**DocsGPT本体：** Compose 2.24以降のDockerで動作します。",
          "**モデルサーバー：** 使うエンジン（Ollamaなど）に応じて必要なRAMやビデオメモリが決まります。",
          "**最低仕様：** クイックスタートとローカル推論のページには記載がありません。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollamaでローカルモデルを設定する",
        "content": [
          "**既定のホスト型ではなく、OpenAI互換のローカルサーバーを指定します。** 先にOllamaでモデルを取得してください。Linuxではコンテナから届くように、Ollamaを `0.0.0.0` で待ち受けさせる必要があります。"
        ],
        "columns": [
          "設定",
          "役割"
        ],
        "rows": [
          {
            "設定": "`LLM_PROVIDER=openai`",
            "役割": "OpenAI互換プロバイダーを使う"
          },
          {
            "設定": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "役割": "Ollamaサーバーの接続先"
          },
          {
            "設定": "`LLM_NAME=llama3.2:1b`",
            "役割": "取得済みのモデル"
          },
          {
            "設定": "`API_KEY=None`",
            "役割": "Ollamaに鍵は不要"
          },
          {
            "設定": "`VERSION_CHECK=0`",
            "役割": "外部へのバージョン確認を止める"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "エンジン",
          "既定のベースURL"
        ],
        "rows": [
          {
            "エンジン": "Ollama",
            "既定のベースURL": "`http://localhost:11434/v1`"
          },
          {
            "エンジン": "llama.cppサーバー",
            "既定のベースURL": "`http://localhost:8000/v1`"
          },
          {
            "エンジン": "vLLM",
            "既定のベースURL": "`http://localhost:8000/v1`"
          },
          {
            "エンジン": "SGLang",
            "既定のベースURL": "`http://localhost:30000/v1`"
          },
          {
            "エンジン": "TGI",
            "既定のベースURL": "`http://localhost:8080/v1`"
          }
        ],
        "note": "`LLM_PROVIDER=openai` を設定します。Dockerでは `localhost` を `host.docker.internal` に置き換えます（[ローカル推論のドキュメント](https://docs.docsgpt.cloud/Models/local-inference)）。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**マニュアルから回答。** PDFをアップロードして質問すると、回答に出典文書が示されます。",
          "**サポート用ウィジェット。** チャットウィジェットで自社サイトにエージェントを公開します。",
          "**コードから利用。** OpenAI SDKの接続先を `/v1` にするか、ClaudeやCursorなどのMCPクライアントにエージェントの知識を検索させます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**非公開ファイルで既定モデルのまま使う。** 既定はホスト型のDocsGPT公開APIです。",
          "**`LLM_NAME` を空にする。** ドキュメントによれば、自前サーバーではそこに指定したモデルだけが登録されます。",
          "**バックグラウンドワーカーがない。** [トラブルシューティング](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx)は、アップロードが進まないなど「何も起きない」問題の多くがここから始まるとしています。",
          "**内蔵チェックを飛ばす。** 不調時はまず `docsgpt doctor` を実行します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**自己ホストでも、モデルがローカルでなければデータは手元に留まりません。**"
        ],
        "items": [
          "インストーラーはホスト型のDocsGPT公開APIを既定の提供元として示します。出典のページには、そのサービスが何を保存するかの記載がありません。",
          "ドキュメントによると、バージョン確認はバージョン、ランダムなインスタンスID、Pythonのバージョン、プラットフォームをArc53のサーバーへ、ワーカー起動時と7時間ごとに送ります。",
          "クラウドのモデル提供元を設定すると、質問と一緒に送る文章の抜粋がそこに渡ります。",
          "Arc53のプライバシーポリシーでは、自社の環境で運用する場合、同社はデータを処理しないとしています。",
          "他人の個人情報を含む文書を索引化する前に、権利と法令を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPTと代替候補",
        "content": [
          "次のツールも文書を基に回答します。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "DocsGPT",
            "向いている場合": "エージェントとAPIを備えた自己ホスト基盤がほしい",
            "料金": "自己ホスト無料"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "ファイルと対話できるデスクトップアプリがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Onyx](/ja/power-local-llm/onyx-review)",
            "向いている場合": "多数の接続ツールを横断する社内検索がほしい",
            "料金": "基本無料、有料プランあり"
          },
          {
            "ツール": "[SurfSense](/ja/power-local-llm/surfsense-review)",
            "向いている場合": "NotebookLM風のデスクトップ作業環境がほしい",
            "料金": "アプリ無料、プラグイン有料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "DocsGPTは無料ですか？",
            "a": "コードはMITライセンスで、自己ホストは無料です。ホスト型と管理型のプランは有料です。"
          },
          {
            "q": "回答の出典は分かりますか？",
            "a": "はい。出典を示した回答を返すと説明されています。"
          },
          {
            "q": "インターネットなしで使えますか？",
            "a": "ローカルモデルを使う隔離環境の構成が文書化されています。"
          },
          {
            "q": "APIはありますか？",
            "a": "はい。エージェントAPIやOpenAI互換エンドポイントがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "DocsGPTは、文書への回答とエージェントを自分のサーバーで使いたく、Dockerやターミナルに慣れた人に向いています。",
          "注意点は、既定モデルがホスト型であること、バージョン確認が切るまで有効なこと、必要なハードウェアが明確でないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — 機能とライセンス.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — インストール.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — ローカルエンジン.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — オフライン構成とバージョン確認.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — バージョン1.3.0.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — プラン.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — 会社情報とデータの扱い."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AnythingLLM・PrivateGPT・Open WebUI比較](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文書チャットの選択肢.",
          "[RAGFlowレビュー](/ja/power-local-llm/ragflow-document-understanding-rag-review) — 文書解析と検索.",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-zh.webp",
    "title": "DocsGPT 评测：带 SSO 与团队配额的文档 AI",
    "seoTitle": "DocsGPT 评测：支持 SSO 的 MIT 文档 AI",
    "intro": "DocsGPT 是一个开源平台，可以带引用地回答关于你文档的问题，还能运行 AI 智能体。你可以自行托管并连接本地模型。本文介绍安装方法、本地配置、联网内容以及同类工具。",
    "metaDescription": "DocsGPT 评测：据项目介绍，MIT 许可的自托管版包含 SSO、团队和配额。带引用的文档问答、Ollama 本地配置和价格一文看懂。",
    "twitterDescription": "DocsGPT 评测：据项目介绍，MIT 许可的自托管版包含 SSO、团队和配额。带引用的文档问答、Ollama 本地配置和价格一文看懂。",
    "audience": "适合希望从自己的文档中获得答案，并会使用 Docker 或终端安装程序的个人和团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "docsgpt 评测",
      "docsgpt ollama",
      "docsgpt 自托管",
      "私有文档AI",
      "开源RAG平台"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DocsGPT 能带引用回答文档问题并运行智能体，据项目介绍，SSO、团队和配额也都包含在你自行托管的 MIT 许可代码中。** 它支持本地或云端模型；安装程序默认使用托管模型，如果文档必须留在本地，请改掉这一项。",
    "quickAnswerTop": {
      "zh": {
        "question": "DocsGPT 能完全在本地运行吗？",
        "answer": "可以。请选择 Ollama 或 vLLM 等本地引擎，而不是默认的托管版 DocsGPT 公共 API。",
        "bullets": [
          "亮点：据项目介绍，SSO、团队和配额都属于 MIT 许可代码。",
          "MIT 许可证，自行托管免费；DocsGPT Cloud 为每个用户每月 20 美元。",
          "提供 macOS、Linux、Windows 安装程序，也支持 Docker Compose。",
          "版本检查默认开启，可以关闭。"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "获取 DocsGPT",
        "anchor": "get-it"
      },
      {
        "label": "DocsGPT 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型配置",
        "anchor": "local-setup"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
            "text": "DocsGPT 是可自行托管的开源文档问答与智能体平台。"
          },
          {
            "type": "plain-terms",
            "text": "添加文件或连接数据源后提问，回答会标明出处。"
          }
        ],
        "items": [
          "支持 PDF、Office、EPUB、Markdown、HTML、CSV、JSON 等格式，图片通过 OCR 识别。",
          "可连接 Google Drive、SharePoint、Confluence、GitHub 等数据源。",
          "提供智能体、可视化工作流编辑器、MCP 支持和兼容 OpenAI 的 API。",
          "1.3.0 版本于 2026年12月17日发布。",
          "文档中说明了完全断网的部署方式。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于 DocsGPT 的代码仓库、文档、价格页和隐私页；PromptQuorum 未对 DocsGPT 做实机测试。"
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "DocsGPT"
        ],
        "rows": [
          {
            "项目": "版本",
            "DocsGPT": "1.3.0"
          },
          {
            "项目": "最新版本",
            "DocsGPT": "1.3.0，2026年12月17日"
          },
          {
            "项目": "许可证",
            "DocsGPT": "MIT"
          },
          {
            "项目": "平台",
            "DocsGPT": "macOS、Linux、Windows、Docker"
          },
          {
            "项目": "本地模型",
            "DocsGPT": "Ollama、vLLM、llama.cpp 等兼容 OpenAI 的服务器"
          },
          {
            "项目": "价格",
            "DocsGPT": "自托管免费；Cloud 每用户每月 20 美元"
          },
          {
            "项目": "公司",
            "DocsGPT": "ARC53 LTD（苏格兰）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "DocsGPT 能做什么",
        "content": [
          "**DocsGPT 为你的文件和数据源建立索引，据此作答并给出引用。** 智能体还能调用工具、按计划运行和执行工作流。",
          "默认向量库是 FAISS，同时列出 pgvector、Qdrant、Elasticsearch、Milvus 和 MongoDB Atlas。",
          "安装后通过 `http://localhost:7091` 访问。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 DocsGPT",
        "content": [
          "**macOS 和 Linux 运行 `curl -fsSL https://docs.ac/install | bash`，Windows PowerShell 运行 `irm https://docs.ac/install.ps1 | iex`，然后用 `docsgpt up` 启动。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 DocsGPT](https://github.com/arc53/DocsGPT)"
          },
          {
            "项目": "快速入门",
            "链接": "[快速入门指南](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "项目": "本地模型",
            "链接": "[本地推理文档](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "项目": "套餐与价格",
            "链接": "[价格页面](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "Docker 方式需要 Docker Compose 2.24 或更高版本。来源中的页面未给出通用的最低硬件要求。"
      },
      "setup": {
        "id": "setup",
        "title": "DocsGPT 设置步骤",
        "content": [
          "**步骤依据项目的快速入门。**"
        ],
        "numberedItems": [
          "安装带 Compose 2.24 或更高版本的 Docker（macOS 用 Docker Desktop 或 OrbStack）；Linux 上安装程序会提议代为安装。",
          "如想先阅读脚本，可从 docs.ac/install 下载查看后再运行。",
          "运行 `curl -fsSL https://docs.ac/install | bash`（macOS、Linux）或 `irm https://docs.ac/install.ps1 | iex`（Windows PowerShell）。",
          "回答 `docsgpt up` 的两个问题：谁可以访问（本机、局域网或带 HTTPS 的域名），以及使用哪个模型提供方。",
          "本地使用时，选择 Ollama 或 vLLM 等兼容 OpenAI 的服务，而不是默认的托管选项。",
          "打开 `http://localhost:7091`，添加文档并提问。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**硬件需求主要取决于你运行的模型。**"
        ],
        "items": [
          "**DocsGPT 本身：** 在带 Compose 2.24 或更高版本的 Docker 中运行。",
          "**模型服务器：** 所用引擎（如 Ollama）决定需要多少内存或显存。",
          "**最低配置：** 快速入门和本地推理页面未给出。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "用 Ollama 配置本地模型",
        "content": [
          "**让 DocsGPT 指向兼容 OpenAI 的本地服务器，而不是默认的托管服务。** 先在 Ollama 中下载模型。在 Linux 上还需让 Ollama 监听 `0.0.0.0`，容器才能访问。"
        ],
        "columns": [
          "设置",
          "作用"
        ],
        "rows": [
          {
            "设置": "`LLM_PROVIDER=openai`",
            "作用": "使用兼容 OpenAI 的提供方"
          },
          {
            "设置": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "作用": "Ollama 服务器地址"
          },
          {
            "设置": "`LLM_NAME=llama3.2:1b`",
            "作用": "已下载的模型"
          },
          {
            "设置": "`API_KEY=None`",
            "作用": "Ollama 不需要密钥"
          },
          {
            "设置": "`VERSION_CHECK=0`",
            "作用": "关闭对外的版本检查"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "引擎",
          "默认基础 URL"
        ],
        "rows": [
          {
            "引擎": "Ollama",
            "默认基础 URL": "`http://localhost:11434/v1`"
          },
          {
            "引擎": "llama.cpp 服务器",
            "默认基础 URL": "`http://localhost:8000/v1`"
          },
          {
            "引擎": "vLLM",
            "默认基础 URL": "`http://localhost:8000/v1`"
          },
          {
            "引擎": "SGLang",
            "默认基础 URL": "`http://localhost:30000/v1`"
          },
          {
            "引擎": "TGI",
            "默认基础 URL": "`http://localhost:8080/v1`"
          }
        ],
        "note": "设置 `LLM_PROVIDER=openai`；使用 Docker 时把 `localhost` 换成 `host.docker.internal`，见[本地推理文档](https://docs.docsgpt.cloud/Models/local-inference)。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**查手册。** 上传 PDF 后提问，回答会标明出处文档。",
          "**客服组件。** 用聊天组件把智能体放到你的网站上。",
          "**在代码中调用。** 把 OpenAI SDK 指向 `/v1`，或让 Claude、Cursor 等 MCP 客户端检索智能体的知识库。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**处理私密文件时沿用默认模型。** 默认是托管版 DocsGPT 公共 API。",
          "**`LLM_NAME` 留空。** 文档说明，使用自有服务器时只注册这里列出的模型。",
          "**没有后台 worker。** [故障排除页面](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx)指出，上传卡住等“什么都没发生”的问题大多由此而起。",
          "**跳过内置检查。** 出问题时先运行 `docsgpt doctor`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**只有模型也在本地时，自托管才能让数据留在你手里。**"
        ],
        "items": [
          "安装程序把托管版 DocsGPT 公共 API 作为默认模型提供方；来源中的页面未说明该服务保存什么内容。",
          "据文档，版本检查会在 worker 启动时及之后每 7 小时，向 Arc53 的服务器发送版本号、随机实例 ID、Python 版本和平台信息。",
          "如果配置了云端模型提供方，你的问题和随附的文本片段会发送给对方。",
          "Arc53 的隐私政策称，当你在自己的基础设施上运行 DocsGPT 时，它不处理任何数据。",
          "索引含他人个人信息的文档前，请先确认你有权这样做。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPT 与同类工具",
        "content": [
          "以下工具同样能根据你的文档回答问题。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "DocsGPT",
            "适合场景": "想要带智能体和 API 的自托管平台",
            "价格": "自托管免费"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "想要与文件对话的桌面应用",
            "价格": "免费"
          },
          {
            "工具": "[Onyx](/zh/power-local-llm/onyx-review)",
            "适合场景": "想要跨多种已连接工具的企业搜索",
            "价格": "基础版免费，另有付费档"
          },
          {
            "工具": "[SurfSense](/zh/power-local-llm/surfsense-review)",
            "适合场景": "想要类似 NotebookLM 的桌面工作区",
            "价格": "应用免费，插件付费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "DocsGPT 免费吗？",
            "a": "代码采用 MIT 许可证，自行托管免费。托管版和代管套餐收费。"
          },
          {
            "q": "回答会标明出处吗？",
            "a": "会。项目说明回答附带来源材料的引用。"
          },
          {
            "q": "可以断网使用吗？",
            "a": "文档描述了使用本地模型的隔离部署方式。"
          },
          {
            "q": "有 API 吗？",
            "a": "有，包括智能体 API 和兼容 OpenAI 的接口。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "DocsGPT 适合想在自己服务器上用文档问答和智能体、并熟悉 Docker 或终端的用户。",
          "需要注意：默认模型是托管服务，版本检查在关闭前一直开启，硬件要求也说明得不够清楚。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — 功能与许可证.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — 安装.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — 本地引擎.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — 离线部署与版本检查.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — 版本 1.3.0.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — 套餐.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — 公司信息与数据处理."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AnythingLLM、PrivateGPT 与 Open WebUI 对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文档聊天方案比较.",
          "[RAGFlow 评测](/zh/power-local-llm/ragflow-document-understanding-rag-review) — 文档解析与检索.",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-pt.webp",
    "title": "Análise do DocsGPT: IA de documentos com SSO e cotas por equipe",
    "seoTitle": "DocsGPT análise: IA de documentos MIT com SSO e equipes",
    "intro": "DocsGPT é uma plataforma de código aberto que responde perguntas sobre seus documentos com citações e executa agentes de IA. Você pode hospedá-la e conectá-la a um modelo local. Esta análise cobre instalação, configuração local, o que sai para a internet e alternativas.",
    "metaDescription": "Análise do DocsGPT: a auto-hospedagem sob licença MIT inclui, segundo o projeto, SSO, equipes e cotas. Citações, configuração com Ollama e preços.",
    "twitterDescription": "Análise do DocsGPT: a auto-hospedagem sob licença MIT inclui, segundo o projeto, SSO, equipes e cotas. Citações, configuração com Ollama e preços.",
    "audience": "Quem hospeda os próprios serviços e equipes que querem respostas dos próprios documentos e usam Docker ou instalador de terminal.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "docsgpt análise",
      "docsgpt ollama",
      "docsgpt auto-hospedado",
      "ia privada para documentos",
      "plataforma rag open source"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O DocsGPT responde sobre seus documentos com citações, oferece agentes e, segundo o projeto, SSO, equipes e cotas, tudo no código sob licença MIT que você mesmo hospeda.** Funciona com modelos locais ou na nuvem; o instalador usa por padrão um modelo hospedado, troque-o se os documentos precisam ficar no local.",
    "quickAnswerTop": {
      "pt": {
        "question": "O DocsGPT roda totalmente local?",
        "answer": "Pode. Escolha um motor local como Ollama ou vLLM em vez da opção padrão, a API pública hospedada do DocsGPT.",
        "bullets": [
          "O destaque: segundo o projeto, SSO, equipes e cotas fazem parte do código sob licença MIT.",
          "Licença MIT, grátis para hospedar; o DocsGPT Cloud custa US$ 20 por usuário ao mês.",
          "Instaladores para macOS, Linux e Windows, além de Docker Compose.",
          "Uma verificação de versão vem ativa e pode ser desligada."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "Obter o DocsGPT",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o DocsGPT",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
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
            "text": "DocsGPT é uma plataforma de código aberto de perguntas sobre documentos e agentes, hospedada por você."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona arquivos ou conecta fontes, pergunta e recebe respostas que mostram a origem."
          }
        ],
        "items": [
          "Lê PDF, arquivos do Office, EPUB, Markdown, HTML, CSV, JSON e outros; imagens passam por OCR.",
          "Conecta-se a fontes como Google Drive, SharePoint, Confluence e GitHub.",
          "Traz agentes, editor visual de fluxos, MCP e uma API compatível com OpenAI.",
          "A versão 1.3.0 saiu em 17 de dezembro de 2026.",
          "O uso sem internet está documentado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no repositório, na documentação e nas páginas de preços e privacidade do DocsGPT; a PromptQuorum não testou o DocsGPT na prática."
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "DocsGPT"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "DocsGPT": "1.3.0"
          },
          {
            "Atributo": "Versão mais recente",
            "DocsGPT": "1.3.0, 17 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "DocsGPT": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "DocsGPT": "macOS, Linux, Windows; Docker"
          },
          {
            "Atributo": "Modelos locais",
            "DocsGPT": "Ollama, vLLM, llama.cpp e outros servidores compatíveis com OpenAI"
          },
          {
            "Atributo": "Preço",
            "DocsGPT": "Auto-hospedagem grátis; Cloud US$ 20 por usuário ao mês"
          },
          {
            "Atributo": "Empresa",
            "DocsGPT": "ARC53 LTD, Escócia"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "O que o DocsGPT faz",
        "content": [
          "**O DocsGPT indexa seus arquivos e fontes, responde a partir deles e mostra as citações.** Os agentes também usam ferramentas, rodam em horários definidos e seguem fluxos.",
          "O armazenamento vetorial padrão é o FAISS; também constam pgvector, Qdrant, Elasticsearch, Milvus e MongoDB Atlas.",
          "Depois de instalado, o app fica em `http://localhost:7091`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o DocsGPT",
        "content": [
          "**No macOS e no Linux, execute `curl -fsSL https://docs.ac/install | bash`; no PowerShell do Windows, `irm https://docs.ac/install.ps1 | iex`. Depois inicie com `docsgpt up`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[DocsGPT no GitHub](https://github.com/arc53/DocsGPT)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Guia de início rápido](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "Item": "Modelos locais",
            "Link": "[Documentação de inferência local](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "Item": "Planos e preços",
            "Link": "[Página de preços](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "O caminho com Docker exige Docker Compose 2.24 ou mais novo. As páginas citadas nas fontes não informam requisitos mínimos gerais de hardware."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o DocsGPT",
        "content": [
          "**A ordem segue o guia de início rápido do projeto.**"
        ],
        "numberedItems": [
          "Instale o Docker com Compose 2.24 ou mais novo (Docker Desktop ou OrbStack no macOS); no Linux o instalador se oferece para instalar.",
          "Se quiser ler o script antes, baixe-o de docs.ac/install e depois execute.",
          "Execute `curl -fsSL https://docs.ac/install | bash` (macOS, Linux) ou `irm https://docs.ac/install.ps1 | iex` (PowerShell no Windows).",
          "Responda às duas perguntas do `docsgpt up`: quem pode acessar (este computador, a rede ou um domínio com HTTPS) e qual provedor de modelo.",
          "Para uso local, escolha um servidor compatível com OpenAI, como Ollama ou vLLM, em vez da opção hospedada.",
          "Abra `http://localhost:7091`, adicione seus documentos e faça uma pergunta."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**As necessidades dependem principalmente do modelo executado.**"
        ],
        "items": [
          "**O DocsGPT:** roda no Docker com Compose 2.24 ou mais novo.",
          "**Servidor do modelo:** seu motor (por exemplo Ollama) determina a RAM ou memória de vídeo necessária.",
          "**Requisito mínimo:** o guia rápido e a página de inferência local não informam nenhum."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar um modelo local com Ollama",
        "content": [
          "**Aponte o DocsGPT para um servidor local compatível com OpenAI em vez do serviço hospedado.** Baixe antes o modelo no Ollama. No Linux, o Ollama também precisa escutar em `0.0.0.0` para os contêineres o alcançarem."
        ],
        "columns": [
          "Configuração",
          "Função"
        ],
        "rows": [
          {
            "Configuração": "`LLM_PROVIDER=openai`",
            "Função": "Usar o provedor compatível com OpenAI"
          },
          {
            "Configuração": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "Função": "Endereço do seu servidor Ollama"
          },
          {
            "Configuração": "`LLM_NAME=llama3.2:1b`",
            "Função": "O modelo que você baixou"
          },
          {
            "Configuração": "`API_KEY=None`",
            "Função": "O Ollama não pede chave"
          },
          {
            "Configuração": "`VERSION_CHECK=0`",
            "Função": "Desliga a verificação de versão externa"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Motor",
          "URL base padrão"
        ],
        "rows": [
          {
            "Motor": "Ollama",
            "URL base padrão": "`http://localhost:11434/v1`"
          },
          {
            "Motor": "Servidor llama.cpp",
            "URL base padrão": "`http://localhost:8000/v1`"
          },
          {
            "Motor": "vLLM",
            "URL base padrão": "`http://localhost:8000/v1`"
          },
          {
            "Motor": "SGLang",
            "URL base padrão": "`http://localhost:30000/v1`"
          },
          {
            "Motor": "TGI",
            "URL base padrão": "`http://localhost:8080/v1`"
          }
        ],
        "note": "Use `LLM_PROVIDER=openai`; com Docker, troque `localhost` por `host.docker.internal`, segundo a [documentação de inferência local](https://docs.docsgpt.cloud/Models/local-inference)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Respostas de um manual.** Envie PDFs e pergunte; as respostas citam os documentos de origem.",
          "**Um widget de suporte.** Publique um agente no seu site com o widget de chat.",
          "**A partir de código.** Aponte um SDK da OpenAI para `/v1`, ou deixe um cliente MCP como Claude ou Cursor pesquisar a base do agente."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Manter o modelo padrão com arquivos privados.** É a API pública hospedada do DocsGPT.",
          "**Deixar `LLM_NAME` vazio.** Com seu próprio servidor, o DocsGPT registra apenas os modelos ali indicados, segundo a documentação.",
          "**Sem worker em segundo plano.** A [página de solução de problemas](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx) diz que a maioria dos casos em que \"nada acontece\", como envios travados, começa aí.",
          "**Pular a verificação embutida.** Diante de falhas, rode primeiro `docsgpt doctor`."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Hospedar você mesmo só mantém os dados com você se o modelo também for local.**"
        ],
        "items": [
          "O instalador sugere a API pública hospedada do DocsGPT como provedor; as páginas citadas nas fontes não dizem o que esse serviço guarda.",
          "Segundo a documentação, a verificação de versão envia a versão, um ID aleatório da instância, a versão do Python e a plataforma a um servidor da Arc53, na partida do worker e a cada 7 horas.",
          "Provedores de modelos na nuvem que você configurar recebem suas perguntas e os trechos enviados com elas.",
          "A política de privacidade da Arc53 diz que ela não trata dados quando você roda o DocsGPT na própria infraestrutura.",
          "Verifique seus direitos antes de indexar documentos com dados pessoais de terceiros."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPT e as alternativas",
        "content": [
          "Estas ferramentas também respondem a partir dos seus documentos."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "DocsGPT",
            "Escolha se": "Quer uma plataforma auto-hospedada com agentes e API",
            "Preço": "Auto-hospedagem grátis"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha se": "Quer um app de desktop para conversar com arquivos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Onyx](/pt/power-local-llm/onyx-review)",
            "Escolha se": "Quer busca corporativa em muitas ferramentas conectadas",
            "Preço": "Base grátis, planos pagos"
          },
          {
            "Ferramenta": "[SurfSense](/pt/power-local-llm/surfsense-review)",
            "Escolha se": "Quer um espaço de desktop no estilo NotebookLM",
            "Preço": "App grátis, plugins pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O DocsGPT é grátis?",
            "a": "O código tem licença MIT e pode ser hospedado sem custo. Planos hospedados e gerenciados são pagos."
          },
          {
            "q": "As respostas mostram a origem?",
            "a": "Sim, o projeto descreve respostas com citações do material de origem."
          },
          {
            "q": "Funciona sem internet?",
            "a": "A documentação descreve uma instalação isolada com modelos locais."
          },
          {
            "q": "Tem API?",
            "a": "Sim, incluindo uma API de agentes e um endpoint compatível com OpenAI."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O DocsGPT serve a quem quer respostas sobre documentos e agentes no próprio servidor e se vira com Docker ou terminal.",
          "As ressalvas: o modelo padrão é hospedado fora, a verificação de versão fica ativa até você desligar e os requisitos de hardware não estão claros."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — recursos e licença.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — instalação.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — motores locais.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — uso offline e verificação de versão.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — versão 1.3.0.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — planos.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — dados da empresa e tratamento."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[AnythingLLM, PrivateGPT e Open WebUI](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opções de chat com documentos.",
          "[Análise do RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review) — análise e busca em documentos.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-ar.webp",
    "title": "مراجعة DocsGPT: ذكاء للمستندات مع SSO وحصص للفرق",
    "seoTitle": "مراجعة DocsGPT: ذكاء مستندات برخصة MIT مع SSO",
    "intro": "‏DocsGPT منصة مفتوحة المصدر تجيب عن أسئلة حول مستنداتك مع ذكر المصادر وتشغّل وكلاء ذكاء اصطناعي. يمكنك استضافتها بنفسك وربطها بنموذج محلي. تغطي هذه المراجعة التثبيت والإعداد المحلي وما يخرج إلى الإنترنت والبدائل.",
    "metaDescription": "مراجعة DocsGPT: الاستضافة الذاتية برخصة MIT تتضمن بحسب المشروع SSO وفرقًا وحصصًا. إجابات مع المصادر وإعداد Ollama والأسعار.",
    "twitterDescription": "مراجعة DocsGPT: الاستضافة الذاتية برخصة MIT تتضمن بحسب المشروع SSO وفرقًا وحصصًا. إجابات مع المصادر وإعداد Ollama والأسعار.",
    "audience": "لمن يستضيف خدماته بنفسه وللفرق التي تريد إجابات من مستنداتها وتجيد Docker أو المثبّت الطرفي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "مراجعة docsgpt",
      "docsgpt ollama",
      "استضافة docsgpt",
      "ذكاء خاص للمستندات",
      "منصة rag مفتوحة المصدر"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يجيب DocsGPT من مستنداتك مع المصادر ويشغّل الوكلاء، وبحسب المشروع يتضمن أيضًا SSO والفرق والحصص، كل ذلك في شيفرة برخصة MIT تستضيفها بنفسك.** يعمل بنماذج محلية أو سحابية؛ ويقترح المثبّت افتراضيًا نموذجًا مستضافًا، فغيّره إن وجب بقاء المستندات محليًا.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل DocsGPT محلياً بالكامل؟",
        "answer": "يمكنه ذلك. اختر محركاً محلياً مثل Ollama أو vLLM بدلاً من الخيار الافتراضي، وهو واجهة DocsGPT العامة المستضافة.",
        "bullets": [
          "ما يميّزه: بحسب المشروع فإن SSO والفرق والحصص جزء من الشيفرة المرخّصة بـ MIT.",
          "رخصة MIT والاستضافة الذاتية مجانية؛ DocsGPT Cloud بسعر 20 دولاراً للمستخدم شهرياً.",
          "مثبّتات لـ macOS وLinux وWindows إضافة إلى Docker Compose.",
          "فحص الإصدار مفعّل افتراضياً ويمكن إيقافه."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "الحصول على DocsGPT",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد DocsGPT",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "إعداد النموذج المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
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
            "text": "‏DocsGPT منصة مفتوحة المصدر لأسئلة المستندات والوكلاء تستضيفها بنفسك."
          },
          {
            "type": "plain-terms",
            "text": "تضيف ملفات أو تربط مصادر، ثم تسأل فتحصل على إجابات تبيّن موضعها."
          }
        ],
        "items": [
          "يقرأ PDF وملفات Office وEPUB وMarkdown وHTML وCSV وJSON وغيرها، والصور عبر التعرف الضوئي.",
          "يتصل بمصادر مثل Google Drive وSharePoint وConfluence وGitHub.",
          "يتضمن وكلاء ومحرر سير عمل مرئياً ودعم MCP وواجهة متوافقة مع OpenAI.",
          "صدر الإصدار 1.3.0 في 17 ديسمبر 2026.",
          "التشغيل دون إنترنت موثّق."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى مستودع DocsGPT ووثائقه وصفحتي الأسعار والخصوصية؛ ولم تختبر PromptQuorum تطبيق DocsGPT عمليًا."
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "DocsGPT"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "DocsGPT": "1.3.0"
          },
          {
            "البند": "أحدث إصدار",
            "DocsGPT": "1.3.0، 17 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "DocsGPT": "MIT"
          },
          {
            "البند": "المنصة",
            "DocsGPT": "macOS وLinux وWindows وDocker"
          },
          {
            "البند": "النماذج المحلية",
            "DocsGPT": "Ollama وvLLM وllama.cpp وخوادم أخرى متوافقة مع OpenAI"
          },
          {
            "البند": "السعر",
            "DocsGPT": "الاستضافة الذاتية مجانية؛ Cloud بـ 20 دولاراً للمستخدم شهرياً"
          },
          {
            "البند": "الشركة",
            "DocsGPT": "ARC53 LTD، اسكتلندا"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "ماذا يفعل DocsGPT",
        "content": [
          "**يفهرس DocsGPT ملفاتك ومصادرك ويجيب منها مع الاستشهادات.** كما يستطيع الوكلاء استدعاء الأدوات والعمل وفق جدول وتنفيذ سير العمل.",
          "مخزن المتجهات الافتراضي هو FAISS، وتُذكر أيضاً pgvector وQdrant وElasticsearch وMilvus وMongoDB Atlas.",
          "بعد التثبيت يصبح التطبيق متاحاً على `http://localhost:7091`."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على DocsGPT",
        "content": [
          "**على macOS وLinux نفّذ `curl -fsSL https://docs.ac/install | bash`، وعلى PowerShell في Windows نفّذ `irm https://docs.ac/install.ps1 | iex`، ثم شغّله عبر `docsgpt up`.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[DocsGPT على GitHub](https://github.com/arc53/DocsGPT)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[دليل البدء السريع](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "البند": "النماذج المحلية",
            "الرابط": "[وثائق الاستدلال المحلي](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "البند": "الباقات والأسعار",
            "الرابط": "[صفحة الأسعار](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "يتطلب مسار Docker إصدار Docker Compose 2.24 أو أحدث. ولا تذكر الصفحات الواردة في المصادر حدًّا أدنى عامًّا للعتاد."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد DocsGPT",
        "content": [
          "**يتبع الترتيب دليل البدء السريع للمشروع.**"
        ],
        "numberedItems": [
          "ثبّت Docker مع Compose 2.24 أو أحدث (Docker Desktop أو OrbStack على macOS)؛ وعلى Linux يعرض المثبّت تثبيته.",
          "إن أردت قراءة السكربت أولًا فنزّله من docs.ac/install ثم شغّله.",
          "شغّل `curl -fsSL https://docs.ac/install | bash` (على macOS وLinux) أو `irm https://docs.ac/install.ps1 | iex` (على Windows PowerShell).",
          "أجب عن سؤالي `docsgpt up`: من يمكنه الوصول (هذا الحاسوب أو الشبكة أو نطاق مع HTTPS) وأي مزوّد نماذج.",
          "للاستخدام المحلي اختر خادمًا متوافقًا مع OpenAI مثل Ollama أو vLLM بدل الخيار المستضاف.",
          "افتح `http://localhost:7091` وأضف مستنداتك واطرح سؤالًا."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**تعتمد المتطلبات أساسًا على النموذج الذي تشغّله.**"
        ],
        "items": [
          "**DocsGPT نفسه:** يعمل داخل Docker مع Compose 2.24 أو أحدث.",
          "**خادم النموذج:** محركك (مثل Ollama) يحدد الذاكرة أو ذاكرة الفيديو المطلوبة.",
          "**الحد الأدنى:** لا يذكره دليل البدء ولا صفحة الاستدلال المحلي."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "إعداد نموذج محلي مع Ollama",
        "content": [
          "**وجّه DocsGPT إلى خادم محلي متوافق مع OpenAI بدلاً من الخيار المستضاف.** نزّل النموذج في Ollama أولاً. وعلى Linux يجب أن يستمع Ollama على `0.0.0.0` كي تصل إليه الحاويات."
        ],
        "columns": [
          "الإعداد",
          "الوظيفة"
        ],
        "rows": [
          {
            "الإعداد": "`LLM_PROVIDER=openai`",
            "الوظيفة": "استخدام المزوّد المتوافق مع OpenAI"
          },
          {
            "الإعداد": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "الوظيفة": "عنوان خادم Ollama"
          },
          {
            "الإعداد": "`LLM_NAME=llama3.2:1b`",
            "الوظيفة": "النموذج الذي نزّلته"
          },
          {
            "الإعداد": "`API_KEY=None`",
            "الوظيفة": "لا يحتاج Ollama إلى مفتاح"
          },
          {
            "الإعداد": "`VERSION_CHECK=0`",
            "الوظيفة": "يوقف فحص الإصدار الخارجي"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "المحرك",
          "عنوان URL الافتراضي"
        ],
        "rows": [
          {
            "المحرك": "Ollama",
            "عنوان URL الافتراضي": "`http://localhost:11434/v1`"
          },
          {
            "المحرك": "خادم llama.cpp",
            "عنوان URL الافتراضي": "`http://localhost:8000/v1`"
          },
          {
            "المحرك": "vLLM",
            "عنوان URL الافتراضي": "`http://localhost:8000/v1`"
          },
          {
            "المحرك": "SGLang",
            "عنوان URL الافتراضي": "`http://localhost:30000/v1`"
          },
          {
            "المحرك": "TGI",
            "عنوان URL الافتراضي": "`http://localhost:8080/v1`"
          }
        ],
        "note": "اضبط `LLM_PROVIDER=openai`، ومع Docker استبدل `localhost` بـ `host.docker.internal` بحسب [وثائق الاستدلال المحلي](https://docs.docsgpt.cloud/Models/local-inference)."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**إجابات من دليل.** ارفع ملفات PDF واسأل؛ وتذكر الإجابات مستنداتها المصدر.",
          "**أداة دعم.** انشر وكيلًا على موقعك عبر أداة الدردشة.",
          "**من الشيفرة.** وجّه حزمة OpenAI إلى `/v1`، أو دع عميل MCP مثل Claude أو Cursor يبحث في معرفة الوكيل."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**إبقاء النموذج الافتراضي مع ملفات خاصة.** وهو واجهة DocsGPT العامة المستضافة.",
          "**ترك `LLM_NAME` فارغًا.** تقول الوثائق إن DocsGPT يسجّل مع خادمك النماذج المذكورة هناك فقط.",
          "**غياب العامل الخلفي.** تقول [صفحة استكشاف الأخطاء](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx) إن معظم حالات «لا يحدث شيء» مثل تعليق الرفع تبدأ من هنا.",
          "**تخطي الفحص المدمج.** عند الخلل شغّل `docsgpt doctor` أولًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**لا تبقى البيانات لديك مع الاستضافة الذاتية إلا إذا كان النموذج محلياً أيضاً.**"
        ],
        "items": [
          "يقترح المثبّت واجهة DocsGPT العامة المستضافة مزوّداً افتراضياً، ولا تذكر الصفحات الواردة في المصادر ما تخزنه هذه الخدمة.",
          "وفق الوثائق يرسل فحص الإصدار رقم الإصدار ومعرّف نسخة عشوائياً وإصدار Python والمنصة إلى خادم تابع لـ Arc53 عند بدء العامل وكل 7 ساعات.",
          "مزوّدو النماذج السحابية الذين تضبطهم يتلقون أسئلتك والمقاطع المرسلة معها.",
          "تذكر سياسة خصوصية Arc53 أنها لا تعالج أي بيانات عندما تشغّل DocsGPT على بنيتك الخاصة.",
          "تحقق من حقك قبل فهرسة مستندات تتضمن بيانات شخصية لآخرين."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPT مقارنة بالبدائل",
        "content": [
          "هذه الأدوات تجيب أيضاً من مستنداتك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "DocsGPT",
            "اخترها إذا": "أردت منصة مستضافة ذاتياً مع وكلاء وواجهة برمجية",
            "السعر": "الاستضافة الذاتية مجانية"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها إذا": "أردت تطبيق سطح مكتب للدردشة مع الملفات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Onyx](/ar/power-local-llm/onyx-review)",
            "اخترها إذا": "أردت بحثاً مؤسسياً عبر أدوات كثيرة متصلة",
            "السعر": "الأساس مجاني وخطط مدفوعة"
          },
          {
            "الأداة": "[SurfSense](/ar/power-local-llm/surfsense-review)",
            "اخترها إذا": "أردت مساحة عمل مكتبية بأسلوب NotebookLM",
            "السعر": "التطبيق مجاني والإضافات مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل DocsGPT مجاني؟",
            "a": "الشيفرة برخصة MIT وتُستضاف ذاتياً مجاناً. الباقات المستضافة والمُدارة مدفوعة."
          },
          {
            "q": "هل تُظهر الإجابات مصدرها؟",
            "a": "نعم، يصف المشروع إجابات مرفقة باستشهادات من المادة الأصلية."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "تصف الوثائق إعداداً معزولاً بنماذج محلية."
          },
          {
            "q": "هل توجد واجهة برمجية؟",
            "a": "نعم، منها واجهة للوكلاء ونقطة وصول متوافقة مع OpenAI."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب DocsGPT من يريد إجابات المستندات والوكلاء على خادمه ويرتاح مع Docker أو الطرفية.",
          "التحفظات: النموذج الافتراضي مستضاف خارجياً، وفحص الإصدار يبقى مفعلاً حتى توقفه، ومتطلبات العتاد غير واضحة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — الميزات والرخصة.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — التثبيت.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — المحركات المحلية.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — التشغيل دون اتصال وفحص الإصدار.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — الإصدار 1.3.0.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — الباقات.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — بيانات الشركة ومعالجة البيانات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[AnythingLLM وPrivateGPT وOpen WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — مقارنة خيارات الدردشة مع المستندات.",
          "[مراجعة RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review) — تحليل المستندات والاسترجاع.",
          "[دليل تطبيقات الذكاء المحلي](/ar/directory) — المزيد من أدوات الذكاء المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/docsgpt-review-hero-ko.webp",
    "title": "DocsGPT 리뷰: SSO와 팀 할당량을 갖춘 문서 AI",
    "seoTitle": "DocsGPT 리뷰: SSO를 지원하는 MIT 문서 AI",
    "intro": "DocsGPT는 내 문서에 관한 질문에 출처를 붙여 답하고 AI 에이전트를 실행하는 오픈소스 플랫폼입니다. 직접 호스팅하고 로컬 모델에 연결할 수 있습니다. 이 리뷰는 설치, 로컬 설정, 외부 통신, 대안을 다룹니다.",
    "metaDescription": "DocsGPT 리뷰: 프로젝트에 따르면 MIT 라이선스 자체 호스팅에 SSO, 팀, 할당량이 포함됩니다. 출처가 달린 답변, Ollama 설정, 가격을 정리했습니다.",
    "twitterDescription": "DocsGPT 리뷰: 프로젝트에 따르면 MIT 라이선스 자체 호스팅에 SSO, 팀, 할당량이 포함됩니다. 출처가 달린 답변, Ollama 설정, 가격을 정리했습니다.",
    "audience": "자신의 문서에서 답을 얻고 싶고 Docker나 터미널 설치 프로그램을 쓸 수 있는 개인과 팀을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docsgpt review",
    "targetKeywords": [
      "docsgpt 리뷰",
      "docsgpt ollama",
      "docsgpt 셀프호스팅",
      "비공개 문서 AI",
      "오픈소스 RAG"
    ],
    "current_models_mentioned": [
      "llama3.2:1b",
      "granite-embedding-311m"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DocsGPT는 문서 질문에 출처를 붙여 답하고 에이전트를 실행하며, 프로젝트에 따르면 SSO·팀·할당량까지 직접 호스팅하는 MIT 라이선스 코드에 포함합니다.** 로컬 또는 클라우드 모델을 씁니다. 설치 프로그램의 기본값은 호스팅 모델이므로 문서를 로컬에 두려면 바꾸십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "DocsGPT는 완전히 로컬에서 실행되나요?",
        "answer": "가능합니다. 기본값인 호스팅형 DocsGPT 공개 API 대신 Ollama나 vLLM 같은 로컬 엔진을 선택하세요.",
        "bullets": [
          "눈에 띄는 점: 프로젝트에 따르면 SSO·팀·할당량은 MIT 라이선스 코드에 포함됩니다.",
          "MIT 라이선스로 자체 호스팅은 무료이며 DocsGPT Cloud는 사용자당 월 20달러입니다.",
          "macOS, Linux, Windows 설치 프로그램과 Docker Compose를 제공합니다.",
          "버전 확인 기능은 기본으로 켜져 있고 끌 수 있습니다."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-docsgpt"
      },
      {
        "label": "DocsGPT 받기",
        "anchor": "get-it"
      },
      {
        "label": "DocsGPT 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 설정",
        "anchor": "local-setup"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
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
            "text": "DocsGPT는 직접 호스팅하는 오픈소스 문서 질의응답 및 에이전트 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "파일이나 데이터 소스를 추가하고 질문하면 근거 위치가 표시된 답을 받습니다."
          }
        ],
        "items": [
          "PDF, Office 파일, EPUB, Markdown, HTML, CSV, JSON 등을 읽고 이미지는 OCR로 처리합니다.",
          "Google Drive, SharePoint, Confluence, GitHub 등과 연결합니다.",
          "에이전트, 시각적 워크플로 편집기, MCP, OpenAI 호환 API를 제공합니다.",
          "1.3.0 버전은 2026년 12월 17일에 출시되었습니다.",
          "인터넷과 분리한 구성도 문서화되어 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 DocsGPT의 저장소, 문서, 가격 및 개인정보 페이지에 근거합니다. PromptQuorum은 DocsGPT를 직접 사용해 테스트하지 않았습니다."
          }
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "DocsGPT"
        ],
        "rows": [
          {
            "항목": "버전",
            "DocsGPT": "1.3.0"
          },
          {
            "항목": "최신 릴리스",
            "DocsGPT": "1.3.0, 2026년 12월 17일"
          },
          {
            "항목": "라이선스",
            "DocsGPT": "MIT"
          },
          {
            "항목": "플랫폼",
            "DocsGPT": "macOS, Linux, Windows, Docker"
          },
          {
            "항목": "로컬 모델",
            "DocsGPT": "Ollama, vLLM, llama.cpp 등 OpenAI 호환 서버"
          },
          {
            "항목": "가격",
            "DocsGPT": "자체 호스팅 무료, Cloud는 사용자당 월 20달러"
          },
          {
            "항목": "회사",
            "DocsGPT": "ARC53 LTD (스코틀랜드)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docsgpt",
        "title": "DocsGPT가 하는 일",
        "content": [
          "**DocsGPT는 파일과 소스를 색인하고 이를 바탕으로 인용과 함께 답합니다.** 에이전트는 도구 호출, 예약 실행, 워크플로 처리도 할 수 있습니다.",
          "기본 벡터 저장소는 FAISS이며 pgvector, Qdrant, Elasticsearch, Milvus, MongoDB Atlas도 안내되어 있습니다.",
          "설치 후에는 `http://localhost:7091` 에서 접속합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "DocsGPT 받기",
        "content": [
          "**macOS와 Linux에서는 `curl -fsSL https://docs.ac/install | bash`, Windows PowerShell에서는 `irm https://docs.ac/install.ps1 | iex` 를 실행한 뒤 `docsgpt up` 으로 시작합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[docsgpt.cloud](https://www.docsgpt.cloud)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 DocsGPT](https://github.com/arc53/DocsGPT)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[빠른 시작 안내](https://docs.docsgpt.cloud/quickstart)"
          },
          {
            "항목": "로컬 모델",
            "링크": "[로컬 추론 문서](https://docs.docsgpt.cloud/Models/local-inference)"
          },
          {
            "항목": "요금제",
            "링크": "[가격 페이지](https://www.docsgpt.cloud/pricing)"
          }
        ],
        "note": "Docker 방식은 Docker Compose 2.24 이상이 필요합니다. 출처에 있는 페이지에는 일반적인 최소 하드웨어 사양이 나와 있지 않습니다."
      },
      "setup": {
        "id": "setup",
        "title": "DocsGPT 설정 방법",
        "content": [
          "**순서는 프로젝트의 빠른 시작 문서를 따릅니다.**"
        ],
        "numberedItems": [
          "Compose 2.24 이상이 포함된 Docker를 설치합니다(macOS는 Docker Desktop 또는 OrbStack). Linux에서는 설치 프로그램이 설치를 제안합니다.",
          "스크립트를 먼저 읽고 싶다면 docs.ac/install에서 내려받아 확인한 뒤 실행합니다.",
          "`curl -fsSL https://docs.ac/install | bash`(macOS, Linux) 또는 `irm https://docs.ac/install.ps1 | iex`(Windows PowerShell)를 실행합니다.",
          "`docsgpt up`의 두 질문에 답합니다. 누가 접속할지(이 컴퓨터, 네트워크, HTTPS 도메인)와 어떤 모델 제공자를 쓸지입니다.",
          "로컬로 쓰려면 호스팅 기본값 대신 Ollama나 vLLM 같은 OpenAI 호환 서버를 고릅니다.",
          "`http://localhost:7091`을 열고 문서를 추가한 뒤 질문합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**필요 사양은 주로 실행하는 모델에 달려 있습니다.**"
        ],
        "items": [
          "**DocsGPT 자체:** Compose 2.24 이상의 Docker에서 실행됩니다.",
          "**모델 서버:** 사용하는 엔진(예: Ollama)에 따라 필요한 RAM이나 비디오 메모리가 정해집니다.",
          "**최소 사양:** 빠른 시작과 로컬 추론 문서에는 나와 있지 않습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollama로 로컬 모델 설정하기",
        "content": [
          "**호스팅 기본값 대신 OpenAI 호환 로컬 서버를 지정하세요.** 먼저 Ollama에서 모델을 내려받으세요. Linux에서는 컨테이너가 접속할 수 있도록 Ollama가 `0.0.0.0` 에서 대기해야 합니다."
        ],
        "columns": [
          "설정",
          "역할"
        ],
        "rows": [
          {
            "설정": "`LLM_PROVIDER=openai`",
            "역할": "OpenAI 호환 제공자 사용"
          },
          {
            "설정": "`OPENAI_BASE_URL=http://host.docker.internal:11434/v1`",
            "역할": "Ollama 서버 주소"
          },
          {
            "설정": "`LLM_NAME=llama3.2:1b`",
            "역할": "내려받은 모델"
          },
          {
            "설정": "`API_KEY=None`",
            "역할": "Ollama는 키가 필요 없음"
          },
          {
            "설정": "`VERSION_CHECK=0`",
            "역할": "외부 버전 확인 중지"
          }
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "엔진",
          "기본 URL"
        ],
        "rows": [
          {
            "엔진": "Ollama",
            "기본 URL": "`http://localhost:11434/v1`"
          },
          {
            "엔진": "llama.cpp 서버",
            "기본 URL": "`http://localhost:8000/v1`"
          },
          {
            "엔진": "vLLM",
            "기본 URL": "`http://localhost:8000/v1`"
          },
          {
            "엔진": "SGLang",
            "기본 URL": "`http://localhost:30000/v1`"
          },
          {
            "엔진": "TGI",
            "기본 URL": "`http://localhost:8080/v1`"
          }
        ],
        "note": "`LLM_PROVIDER=openai`로 설정하고, Docker에서는 `localhost`를 `host.docker.internal`로 바꿉니다([로컬 추론 문서](https://docs.docsgpt.cloud/Models/local-inference))."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**매뉴얼에서 답 찾기.** PDF를 올리고 질문하면 답에 출처 문서가 표시됩니다.",
          "**지원 위젯.** 채팅 위젯으로 내 사이트에 에이전트를 게시합니다.",
          "**코드에서 사용.** OpenAI SDK를 `/v1`에 연결하거나 Claude, Cursor 같은 MCP 클라이언트가 에이전트 지식을 검색하게 합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**비공개 파일에 기본 모델을 그대로 사용.** 기본값은 호스팅형 DocsGPT 공개 API입니다.",
          "**`LLM_NAME`을 비워 둠.** 문서에 따르면 자체 서버에서는 여기에 적은 모델만 등록됩니다.",
          "**백그라운드 워커 없음.** [문제 해결 페이지](https://github.com/arc53/DocsGPT/blob/main/docs/content/Deploying/Troubleshooting/index.mdx)에 따르면 업로드가 멈추는 등 ‘아무 일도 안 일어나는’ 문제는 대부분 여기서 시작됩니다.",
          "**내장 점검 생략.** 이상이 있으면 먼저 `docsgpt doctor`를 실행합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**모델까지 로컬이어야 자체 호스팅으로 데이터가 내 쪽에 남습니다.**"
        ],
        "items": [
          "설치 프로그램은 호스팅형 DocsGPT 공개 API를 기본 모델 제공자로 제안합니다. 출처의 페이지에는 이 서비스가 무엇을 저장하는지 나와 있지 않습니다.",
          "문서에 따르면 버전 확인은 워커 시작 시와 7시간마다 버전, 임의의 인스턴스 ID, Python 버전, 플랫폼 정보를 Arc53 서버로 보냅니다.",
          "클라우드 모델 제공자를 설정하면 질문과 함께 보낸 본문 일부가 해당 업체에 전달됩니다.",
          "Arc53 개인정보 처리방침은 자체 인프라에서 DocsGPT를 실행하면 어떤 데이터도 처리하지 않는다고 밝힙니다.",
          "타인의 개인정보가 담긴 문서를 색인하기 전에 권한이 있는지 확인하세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "DocsGPT와 대안 비교",
        "content": [
          "다음 도구도 내 문서를 바탕으로 답합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "DocsGPT",
            "이럴 때 선택": "에이전트와 API를 갖춘 자체 호스팅 플랫폼이 필요할 때",
            "가격": "자체 호스팅 무료"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "파일과 대화하는 데스크톱 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Onyx](/ko/power-local-llm/onyx-review)",
            "이럴 때 선택": "연결된 여러 도구를 아우르는 사내 검색이 필요할 때",
            "가격": "기본 무료, 유료 요금제"
          },
          {
            "도구": "[SurfSense](/ko/power-local-llm/surfsense-review)",
            "이럴 때 선택": "NotebookLM 방식의 데스크톱 작업 공간이 필요할 때",
            "가격": "앱 무료, 플러그인 유료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "DocsGPT는 무료인가요?",
            "a": "코드는 MIT 라이선스이며 직접 호스팅하면 무료입니다. 호스팅 및 관리형 요금제는 유료입니다."
          },
          {
            "q": "답변에 출처가 표시되나요?",
            "a": "네. 프로젝트는 원본 자료를 인용한 답변을 제공한다고 설명합니다."
          },
          {
            "q": "인터넷 없이 쓸 수 있나요?",
            "a": "문서에 로컬 모델을 쓰는 분리 환경 구성이 설명되어 있습니다."
          },
          {
            "q": "API가 있나요?",
            "a": "네. 에이전트 API와 OpenAI 호환 엔드포인트가 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "DocsGPT는 자신의 서버에서 문서 답변과 에이전트를 쓰고 싶고 Docker나 터미널에 익숙한 사람에게 맞습니다.",
          "유의할 점은 기본 모델이 호스팅형이고, 끄기 전까지 버전 확인이 켜져 있으며, 하드웨어 요구 사항이 명확하지 않다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/arc53/DocsGPT) — 기능과 라이선스.",
          "[Quickstart](https://docs.docsgpt.cloud/quickstart) — 설치.",
          "[Local inference](https://docs.docsgpt.cloud/Models/local-inference) — 로컬 엔진.",
          "[Air-gapped](https://docs.docsgpt.cloud/Deploying/Air-Gapped) — 오프라인 구성과 버전 확인.",
          "[Releases](https://github.com/arc53/DocsGPT/releases) — 1.3.0 버전.",
          "[Pricing](https://www.docsgpt.cloud/pricing) — 요금제.",
          "[Privacy policy](https://www.docsgpt.cloud/privacy) — 회사 정보와 데이터 처리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AnythingLLM, PrivateGPT, Open WebUI 비교](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 문서 채팅 선택지 비교.",
          "[RAGFlow 리뷰](/ko/power-local-llm/ragflow-document-understanding-rag-review) — 문서 분석과 검색.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
