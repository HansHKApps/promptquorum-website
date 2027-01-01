// Open Notebook Review: self-hosted research notebook with optional local models
// Slug: open-notebook-review
// Facts read 2026-12-20 from the repository (README, docs, releases, API) and the website. Not hands-on tested, no network capture.
// Stale-project warning is OFF (repo updated 2026-12-18; latest release v1.16.0 on 2026-11-29).
// Not to be confused with ai-notebook (separate project).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-en.webp",
    "title": "Open Notebook Review: NotebookLM Alternative, 4 Voices",
    "seoTitle": "Open Notebook Review: Open Source NotebookLM Podcasts",
    "intro": "Open Notebook is an open-source research notebook that answers questions about your sources with citations and can turn notes into podcasts. You host it yourself with Docker and choose local or cloud models. This review covers setup, the local model route, what leaves your machine and what to compare.",
    "metaDescription": "Open Notebook review: a free MIT-licensed NotebookLM-style app with cited answers and podcasts for up to four speakers. Local setup with Ollama.",
    "twitterDescription": "Open Notebook review: self-hosted, cited answers and podcasts with up to four speakers, with local or cloud models.",
    "audience": "Researchers and self-hosters who want a NotebookLM-style notebook on their own server and can use Docker and a terminal.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "open notebook review",
      "open notebook ollama",
      "notebooklm alternative self hosted",
      "open source notebooklm",
      "local ai research notebook"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Notebook turns your own sources into podcasts with one to four speakers and answers with citations, on a server you host yourself, according to the project.** You choose the model: Ollama, LM Studio or a cloud provider. Documents stay local only with a local engine.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Open Notebook run fully locally?",
        "answer": "It can. Connect Ollama, LM Studio or another OpenAI-compatible server instead of a cloud provider; the documentation describes a setup with no cloud API keys. For podcasts, the project lists one to four speakers with custom profiles; locally that needs a speech server next to Ollama.",
        "bullets": [
          "MIT licence, free to self-host; cloud providers bill you directly.",
          "Runs through Docker Compose on macOS, Windows and Linux.",
          "There is no password by default, so lock it down on shared networks."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Open Notebook",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "Local Model Setup",
        "anchor": "local-setup"
      },
      {
        "label": "Set Up Open Notebook",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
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
            "text": "Open Notebook is an open-source, self-hosted research notebook in the style of Google NotebookLM."
          },
          {
            "type": "plain-terms",
            "text": "You collect sources in notebooks, chat with them, get answers that cite where they came from, and can turn notes into spoken podcasts."
          }
        ],
        "items": [
          "Reads PDFs, video, audio, web pages and Office documents.",
          "Connects to 20+ providers, including Ollama, LM Studio and any OpenAI-compatible server.",
          "Podcasts can use one to four speakers; there is also a REST API and MCP documentation.",
          "Version 1.16.0 was released on 29 November 2026.",
          "The interface is available in about 16 languages."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Open Notebook. The facts here come from the repository, its documentation and the website, read on 1 January 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Open Notebook",
        "content": [
          "**Download the compose file, set an encryption key in `.env`, then run `docker compose up -d` and open `http://localhost:8502`.** After that, add a model provider in the app under Models."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "Item": "Source code",
            "Link": "[Open Notebook on GitHub](https://github.com/lfnovo/open-notebook)"
          },
          {
            "Item": "Local quick start",
            "Link": "[Run it fully local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "Item": "Security guide",
            "Link": "[Security configuration](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "Docker Desktop (macOS, Windows) or Docker Engine with Compose (Linux) is required, so this is a terminal setup, not a double-click installer. GitHub Releases list no downloadable app. The website has no privacy policy page."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Open Notebook"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Open Notebook": "1.16.0"
          },
          {
            "Attribute": "Last updated",
            "Open Notebook": "29 December 2026"
          },
          {
            "Attribute": "Licence",
            "Open Notebook": "MIT"
          },
          {
            "Attribute": "Platform",
            "Open Notebook": "Docker on macOS, Linux, Windows"
          },
          {
            "Attribute": "Local models",
            "Open Notebook": "Ollama, LM Studio, OpenAI-compatible servers"
          },
          {
            "Attribute": "Price",
            "Open Notebook": "Free; cloud providers bill you"
          },
          {
            "Attribute": "Maintainer",
            "Open Notebook": "Individual, country not stated"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "What Open Notebook Does",
        "content": [
          "**Open Notebook keeps sources, notes and chats in notebooks and answers from the material you add.** Answers cite the sources, notes and insights they used.",
          "It also offers content transformations, full-text and vector search, and podcast generation with custom speaker profiles.",
          "It is not [AI Notebook](/power-local-llm/ai-notebook-review), a separate desktop project that credits Open Notebook as an inspiration."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Model Setup with Ollama",
        "content": [
          "**Run Ollama next to Open Notebook and add it as a provider in the app.** The documentation asks for 8 GB of RAM or more, and small models are slow on CPU. Ollama covers chat and embeddings; local speech for podcasts needs a separate OpenAI-compatible speech server."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "Provider `Ollama`",
            "Purpose": "Chosen under Models, no API key"
          },
          {
            "Setting": "Base URL `http://ollama:11434`",
            "Purpose": "Service name, not localhost"
          },
          {
            "Setting": "Language model `qwen3`",
            "Purpose": "Chat answers, about 5 GB"
          },
          {
            "Setting": "Embedding model `nomic-embed-text`",
            "Purpose": "Search over your sources"
          },
          {
            "Setting": "`Auto-assign Defaults`",
            "Purpose": "Sets the default models"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Set Up Open Notebook",
        "content": [
          "**The local route runs Open Notebook and Ollama together in Docker.**"
        ],
        "numberedItems": [
          "Install Docker Desktop (macOS, Windows) or Docker Engine with Compose (Linux).",
          "Download docker-compose.yml from the [repository](https://github.com/lfnovo/open-notebook) and set OPEN_NOTEBOOK_ENCRYPTION_KEY to a long random secret in a .env file.",
          "Add an Ollama service in docker-compose.override.yml, then run docker compose up -d ([local quick start](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)).",
          "Pull a chat model and an embedding model, for example qwen3 and nomic-embed-text.",
          "Open http://localhost:8502, add Ollama with the base URL http://ollama:11434 and click Auto-assign Defaults."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware Requirements",
        "items": [
          "At least 8 GB of RAM and a few GB of disk for the models, per the local quick start.",
          "Local models run on the CPU unless you set up GPU access, so small models are slower than cloud ones.",
          "On a smaller machine the documentation suggests llama3.2 (about 2 GB) or gemma3:1b."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Research chat:** add PDFs, web pages or videos to a notebook and ask questions with cited answers.",
          "**Audio briefing:** turn notes into a podcast with one to four speaker profiles.",
          "**Scripting:** work with notebooks through the REST API or the MCP integration."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using localhost as the Ollama address:** inside the container it must be http://ollama:11434.",
          "**Downloading no models:** nothing is pulled automatically; you need a chat and an embedding model.",
          "**Leaving ports open on a shared network:** bind them to 127.0.0.1 or set OPEN_NOTEBOOK_PASSWORD.",
          "**Expecting local podcast voices from Ollama:** it offers no speech models."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Self-hosting keeps data on your server; where the model runs decides what leaves it.**"
        ],
        "items": [
          "With local models, the README says nothing leaves your machine; cloud providers receive the text sent to them.",
          "The shipped setup publishes the web and API ports on all network interfaces with no password; the documentation says to bind to localhost or set a password.",
          "Provider keys are encrypted with a key you set; the shipped fallback is a public placeholder that you should replace.",
          "The documentation calls the built-in protection basic: one shared password, no user accounts.",
          "The website names no company, privacy policy or imprint, so no data-handling statement from the maker was found beyond the README."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebook vs. Alternatives",
        "content": [
          "These also answer questions from your own documents."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Open Notebook",
            "Pick it when": "You want a self-hosted notebook with podcasts and an API",
            "Price": "Free"
          },
          {
            "Tool": "[AI Notebook](/power-local-llm/ai-notebook-review)",
            "Pick it when": "You want a native Mac or Windows app",
            "Price": "Free"
          },
          {
            "Tool": "[SurfSense](/power-local-llm/surfsense-review)",
            "Pick it when": "You want a NotebookLM-style desktop workspace",
            "Price": "Free"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop app for chatting with files",
            "Price": "Free"
          },
          {
            "Tool": "[DocsGPT](/power-local-llm/docsgpt-review)",
            "Pick it when": "You want agents and a visual workflow builder",
            "Price": "Self-host free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Open Notebook free?",
            "a": "The code is MIT-licensed and free to self-host. You only pay a cloud provider if you choose one."
          },
          {
            "q": "Does it have a desktop app?",
            "a": "No desktop app was found. You open it in a browser on the machine or server where Docker runs."
          },
          {
            "q": "Can podcasts be made locally?",
            "a": "The documentation describes local speech servers added as OpenAI-compatible providers, since Ollama offers no speech models."
          },
          {
            "q": "Is there a hosted version?",
            "a": "No hosted plan was found on the website."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Open Notebook suits people who want a NotebookLM-style notebook on their own server, with a choice of local or cloud models, and are comfortable with Docker.",
          "The reservations: setup needs a terminal, the default ports are open to the network without a password, and no company or privacy policy is named."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/lfnovo/open-notebook) — features, licence and quick start.",
          "[Local quick start](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — local setup with Ollama.",
          "[Security guide](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — password, encryption and hardening.",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — version 1.16.0.",
          "[Website](https://www.open-notebook.ai) — overview and vision."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — document chat options compared.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/lfnovo/open-notebook",
    "nugget": {
      "angle": "podcasts with one to four speakers from your own sources",
      "fact": "The README lists 1-4 speaker podcasts with custom profiles and cited answers on a self-hosted server with a choice of models.",
      "sourceUrl": "https://github.com/lfnovo/open-notebook",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-de.webp",
    "title": "Open Notebook Rezension: NotebookLM-Alternative, Podcasts",
    "seoTitle": "Open Notebook Rezension: NotebookLM selbst hosten",
    "intro": "Open Notebook ist ein Open-Source-Recherche-Notizbuch, das Fragen zu Ihren Quellen mit Quellenangaben beantwortet und Notizen in Podcasts verwandeln kann. Sie hosten es selbst mit Docker und wählen lokale oder Cloud-Modelle. Diese Rezension zeigt Einrichtung, lokale Modelle, Datenverkehr und Alternativen.",
    "metaDescription": "Open Notebook Rezension: freie MIT-App im NotebookLM-Stil mit Antworten samt Quellen und Podcasts für bis zu vier Sprecher. Setup mit Ollama.",
    "twitterDescription": "Open Notebook Rezension: selbst gehostet, Antworten mit Quellen und Podcasts mit bis zu vier Sprechern, lokal oder in der Cloud.",
    "audience": "Rechercheure und Selbsthoster, die ein NotebookLM-ähnliches Notizbuch auf dem eigenen Server wollen und Docker sowie ein Terminal nutzen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "open notebook test",
      "open notebook ollama",
      "notebooklm alternative selbst hosten",
      "open source notebooklm",
      "lokale ki recherche"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Open Notebook macht aus Ihren Quellen laut Projekt Podcasts mit ein bis vier Sprechern und antwortet mit Quellenangaben, auf einem Server, den Sie selbst betreiben.** Das Modell wählen Sie: Ollama, LM Studio oder ein Cloud-Anbieter. Dokumente bleiben nur mit lokaler Engine lokal.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Open Notebook vollständig lokal?",
        "answer": "Das ist möglich. Verbinden Sie Ollama, LM Studio oder einen anderen OpenAI-kompatiblen Server statt eines Cloud-Anbieters; die Dokumentation beschreibt ein Setup ohne Cloud-API-Schlüssel. Für Podcasts nennt das Projekt ein bis vier Sprecher mit eigenen Profilen; lokal braucht es dafür einen Sprachserver neben Ollama.",
        "bullets": [
          "MIT-Lizenz, Selbsthosting kostenlos; Cloud-Anbieter rechnen direkt mit Ihnen ab.",
          "Läuft über Docker Compose auf macOS, Windows und Linux.",
          "Standardmäßig gibt es kein Passwort; sichern Sie gemeinsame Netzwerke ab."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Open Notebook holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "Lokales Modell einrichten",
        "anchor": "local-setup"
      },
      {
        "label": "Open Notebook einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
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
            "text": "Open Notebook ist ein selbst gehostetes Open-Source-Recherche-Notizbuch im Stil von Google NotebookLM."
          },
          {
            "type": "plain-terms",
            "text": "Sie sammeln Quellen in Notizbüchern, chatten mit ihnen, erhalten Antworten mit Quellenangaben und können Notizen als gesprochene Podcasts ausgeben."
          }
        ],
        "items": [
          "Liest PDFs, Video, Audio, Webseiten und Office-Dokumente.",
          "Verbindet sich mit über 20 Anbietern, darunter Ollama, LM Studio und jeder OpenAI-kompatible Server.",
          "Podcasts können ein bis vier Sprecher haben; dazu gibt es eine REST-API und MCP-Dokumentation.",
          "Version 1.16.0 erschien am 29. November 2026.",
          "Die Oberfläche gibt es in rund 16 Sprachen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Open Notebook nicht selbst getestet. Die Angaben stammen aus Repository, Dokumentation und Website, gelesen am 1. Januar 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Open Notebook herunterladen",
        "content": [
          "**Laden Sie die Compose-Datei herunter, setzen Sie in `.env` einen Verschlüsselungsschlüssel, starten Sie `docker compose up -d` und öffnen Sie `http://localhost:8502`.** Danach fügen Sie in der App unter Models einen Modellanbieter hinzu."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Open Notebook auf GitHub](https://github.com/lfnovo/open-notebook)"
          },
          {
            "Angebot": "Lokaler Schnellstart",
            "Link": "[Komplett lokal betreiben](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "Angebot": "Sicherheitsleitfaden",
            "Link": "[Sicherheitskonfiguration](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "Angebot": "Releases",
            "Link": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "Nötig sind Docker Desktop (macOS, Windows) oder Docker Engine mit Compose (Linux); es ist also ein Terminal-Setup, kein Installer zum Doppelklicken. Auf GitHub Releases gibt es keine herunterladbare App. Die Website hat keine Datenschutzerklärung."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Open Notebook"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Open Notebook": "1.16.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Open Notebook": "29. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Open Notebook": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Open Notebook": "Docker auf macOS, Linux, Windows"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Open Notebook": "Ollama, LM Studio, OpenAI-kompatible Server"
          },
          {
            "Merkmal": "Preis",
            "Open Notebook": "Gratis; Cloud-Anbieter berechnen"
          },
          {
            "Merkmal": "Betreiber",
            "Open Notebook": "Einzelperson, Land nicht genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "Was Open Notebook kann",
        "content": [
          "**Open Notebook hält Quellen, Notizen und Chats in Notizbüchern und antwortet aus dem Material, das Sie hinzufügen.** Antworten nennen die Quellen, Notizen und Erkenntnisse, die sie genutzt haben.",
          "Dazu kommen Inhaltstransformationen, Volltext- und Vektorsuche sowie Podcast-Erstellung mit eigenen Sprecherprofilen.",
          "Es ist nicht [AI Notebook](/de/power-local-llm/ai-notebook-review), ein eigenständiges Desktop-Projekt, das Open Notebook als Inspiration nennt."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokales Modell mit Ollama einrichten",
        "content": [
          "**Betreiben Sie Ollama neben Open Notebook und fügen Sie es in der App als Anbieter hinzu.** Die Dokumentation verlangt 8 GB RAM oder mehr; kleine Modelle laufen auf der CPU langsam. Ollama deckt Chat und Embeddings ab; lokale Sprache für Podcasts braucht einen eigenen OpenAI-kompatiblen Sprachserver."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "Anbieter `Ollama`",
            "Zweck": "Unter Models gewählt, kein API-Schlüssel"
          },
          {
            "Einstellung": "Base URL `http://ollama:11434`",
            "Zweck": "Dienstname, nicht localhost"
          },
          {
            "Einstellung": "Sprachmodell `qwen3`",
            "Zweck": "Chat-Antworten, etwa 5 GB"
          },
          {
            "Einstellung": "Embedding-Modell `nomic-embed-text`",
            "Zweck": "Suche in Ihren Quellen"
          },
          {
            "Einstellung": "`Auto-assign Defaults`",
            "Zweck": "Setzt die Standardmodelle"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Open Notebook einrichten",
        "content": [
          "**Die lokale Variante betreibt Open Notebook und Ollama gemeinsam in Docker.**"
        ],
        "numberedItems": [
          "Docker Desktop (macOS, Windows) oder Docker Engine mit Compose (Linux) installieren.",
          "docker-compose.yml aus dem [Repository](https://github.com/lfnovo/open-notebook) laden und in einer .env-Datei OPEN_NOTEBOOK_ENCRYPTION_KEY auf ein langes Zufallsgeheimnis setzen.",
          "In docker-compose.override.yml einen Ollama-Dienst ergänzen und docker compose up -d ausführen ([Schnellstart lokal](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)).",
          "Ein Chat-Modell und ein Embedding-Modell laden, etwa qwen3 und nomic-embed-text.",
          "http://localhost:8502 öffnen, Ollama mit der Basis-URL http://ollama:11434 hinzufügen und Auto-assign Defaults wählen."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware-Anforderungen",
        "items": [
          "Laut lokalem Schnellstart mindestens 8 GB RAM und einige GB Speicherplatz für die Modelle.",
          "Lokale Modelle laufen auf der CPU, solange kein GPU-Zugriff eingerichtet ist; kleine Modelle sind langsamer als Cloud-Modelle.",
          "Für schwächere Rechner nennt die Dokumentation llama3.2 (etwa 2 GB) oder gemma3:1b."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Recherche-Chat:** PDFs, Webseiten oder Videos in ein Notizbuch legen und Fragen mit Quellenangaben stellen.",
          "**Audio-Briefing:** Notizen in einen Podcast mit ein bis vier Sprecherprofilen umwandeln.",
          "**Automatisieren:** über REST-API oder MCP-Anbindung mit Notizbüchern arbeiten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**localhost als Ollama-Adresse:** im Container muss es http://ollama:11434 sein.",
          "**Keine Modelle laden:** nichts wird automatisch geholt; nötig sind Chat- und Embedding-Modell.",
          "**Offene Ports im gemeinsamen Netz:** an 127.0.0.1 binden oder OPEN_NOTEBOOK_PASSWORD setzen.",
          "**Lokale Podcast-Stimmen von Ollama erwarten:** Ollama hat keine Sprachmodelle."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Selbsthosting hält Daten auf Ihrem Server; wo das Modell läuft, entscheidet, was ihn verlässt.**"
        ],
        "items": [
          "Bei lokalen Modellen verlässt laut README nichts Ihren Rechner; Cloud-Anbieter erhalten den an sie gesendeten Text.",
          "Das mitgelieferte Setup veröffentlicht Web- und API-Port auf allen Netzwerkschnittstellen ohne Passwort; laut Dokumentation sollten Sie an localhost binden oder ein Passwort setzen.",
          "Anbieter-Schlüssel werden mit einem von Ihnen gesetzten Schlüssel verschlüsselt; der mitgelieferte Ersatzwert ist ein öffentlicher Platzhalter, den Sie ersetzen sollten.",
          "Die Dokumentation nennt den eingebauten Schutz einfach: ein gemeinsames Passwort, keine Benutzerkonten.",
          "Die Website nennt weder Firma, Datenschutzerklärung noch Impressum; über das README hinaus fand sich keine Aussage des Entwicklers zur Datenverarbeitung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebook im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge beantworten ebenfalls Fragen aus Ihren eigenen Dokumenten."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Open Notebook",
            "Sinnvoll, wenn": "Sie ein selbst gehostetes Notizbuch mit Podcasts und API wollen",
            "Preis": "Gratis"
          },
          {
            "Werkzeug": "[AI Notebook](/de/power-local-llm/ai-notebook-review)",
            "Sinnvoll, wenn": "Sie eine native Mac- oder Windows-App wollen",
            "Preis": "Gratis"
          },
          {
            "Werkzeug": "[SurfSense](/de/power-local-llm/surfsense-review)",
            "Sinnvoll, wenn": "Sie einen Desktop-Arbeitsplatz im NotebookLM-Stil wollen",
            "Preis": "Gratis"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Sinnvoll, wenn": "Sie eine Desktop-App zum Chatten mit Dateien wollen",
            "Preis": "Gratis"
          },
          {
            "Werkzeug": "[DocsGPT](/de/power-local-llm/docsgpt-review)",
            "Sinnvoll, wenn": "Sie Agenten und einen visuellen Workflow-Builder wollen",
            "Preis": "Selbsthosting gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Open Notebook kostenlos?",
            "a": "Der Code steht unter der MIT-Lizenz und ist beim Selbsthosting kostenlos. Zahlen müssen Sie nur, wenn Sie einen Cloud-Anbieter wählen."
          },
          {
            "q": "Gibt es eine Desktop-App?",
            "a": "Eine Desktop-App wurde nicht gefunden. Sie öffnen es im Browser auf dem Rechner oder Server, auf dem Docker läuft."
          },
          {
            "q": "Lassen sich Podcasts lokal erzeugen?",
            "a": "Die Dokumentation beschreibt lokale Sprachserver, die als OpenAI-kompatible Anbieter hinzugefügt werden, da Ollama keine Sprachmodelle bietet."
          },
          {
            "q": "Gibt es eine gehostete Version?",
            "a": "Auf der Website wurde kein gehosteter Tarif gefunden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Open Notebook passt zu Menschen, die ein NotebookLM-ähnliches Notizbuch auf dem eigenen Server wollen, mit freier Wahl zwischen lokalen und Cloud-Modellen, und mit Docker zurechtkommen.",
          "Die Vorbehalte: Die Einrichtung braucht ein Terminal, die Standard-Ports sind ohne Passwort im Netzwerk offen, und weder Firma noch Datenschutzerklärung werden genannt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/lfnovo/open-notebook) — Funktionen, Lizenz und Schnellstart.",
          "[Lokaler Schnellstart](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — lokales Setup mit Ollama.",
          "[Sicherheitsleitfaden](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — Passwort, Verschlüsselung und Absicherung.",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — Version 1.16.0.",
          "[Website](https://www.open-notebook.ai) — Überblick und Vision."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Optionen für Dokumenten-Chat im Vergleich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-es.webp",
    "title": "Open Notebook: reseña, alternativa a NotebookLM, pódcast",
    "seoTitle": "Open Notebook: reseña, alternativa a NotebookLM",
    "intro": "Open Notebook es un cuaderno de investigación de código abierto que responde sobre tus fuentes con citas y puede convertir notas en pódcasts. Lo alojas tú con Docker y eliges modelos locales o en la nube. Esta reseña cubre la instalación, la vía local, qué sale de tu equipo y con qué compararlo.",
    "metaDescription": "Reseña de Open Notebook: app MIT gratuita al estilo NotebookLM, respuestas con citas y pódcast de hasta cuatro voces. Instalación local con Ollama.",
    "twitterDescription": "Reseña de Open Notebook: autoalojado, respuestas con citas y pódcast de hasta cuatro voces, con modelos locales o en la nube.",
    "audience": "Investigadores y autoalojadores que quieren un cuaderno al estilo NotebookLM en su propio servidor y pueden usar Docker y una terminal.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "open notebook reseña",
      "open notebook ollama",
      "alternativa notebooklm autoalojada",
      "notebooklm código abierto",
      "cuaderno de investigación ia local"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Según el proyecto, Open Notebook convierte tus fuentes en pódcast de una a cuatro voces y responde con citas, en un servidor que alojas tú.** Tú eliges el modelo: Ollama, LM Studio o un proveedor en la nube. Los documentos solo quedan en local con un motor local.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Open Notebook funciona totalmente en local?",
        "answer": "Puede. Conecta Ollama, LM Studio u otro servidor compatible con OpenAI en lugar de un proveedor en la nube; la documentación describe una instalación sin claves de API en la nube. Para pódcast, el proyecto indica de una a cuatro voces con perfiles propios; en local hace falta un servidor de voz además de Ollama.",
        "bullets": [
          "Licencia MIT, gratis para autoalojar; los proveedores en la nube te cobran directamente.",
          "Funciona con Docker Compose en macOS, Windows y Linux.",
          "No hay contraseña por defecto, así que protégelo en redes compartidas."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Open Notebook",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
      },
      {
        "label": "Configurar Open Notebook",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores habituales",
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
            "text": "Open Notebook es un cuaderno de investigación de código abierto y autoalojado, al estilo de Google NotebookLM."
          },
          {
            "type": "plain-terms",
            "text": "Reúnes fuentes en cuadernos, chateas con ellas, recibes respuestas que citan su origen y puedes convertir notas en pódcasts hablados."
          }
        ],
        "items": [
          "Lee PDF, vídeo, audio, páginas web y documentos de Office.",
          "Se conecta con más de 20 proveedores, incluidos Ollama, LM Studio y cualquier servidor compatible con OpenAI.",
          "Los pódcasts admiten de uno a cuatro locutores; hay API REST y documentación MCP.",
          "La versión 1.16.0 se publicó el 29 de noviembre de 2026.",
          "La interfaz está disponible en unos 16 idiomas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Open Notebook en la práctica. Los datos salen del repositorio, la documentación y la web, leídos el 1 de enero de 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Open Notebook",
        "content": [
          "**Descarga el archivo compose, define una clave de cifrado en `.env`, ejecuta `docker compose up -d` y abre `http://localhost:8502`.** Después añade un proveedor de modelos en la app, en Models."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Open Notebook en GitHub](https://github.com/lfnovo/open-notebook)"
          },
          {
            "Elemento": "Inicio rápido local",
            "Enlace": "[Ejecutarlo todo en local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "Elemento": "Guía de seguridad",
            "Enlace": "[Configuración de seguridad](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "Hace falta Docker Desktop (macOS, Windows) o Docker Engine con Compose (Linux), así que es una instalación por terminal, no un instalador de doble clic. GitHub Releases no ofrece ninguna app descargable. El sitio web no tiene política de privacidad."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Open Notebook"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Open Notebook": "1.16.0"
          },
          {
            "Atributo": "Última actualización",
            "Open Notebook": "29 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Open Notebook": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Open Notebook": "Docker en macOS, Linux, Windows"
          },
          {
            "Atributo": "Modelos locales",
            "Open Notebook": "Ollama, LM Studio, servidores compatibles con OpenAI"
          },
          {
            "Atributo": "Precio",
            "Open Notebook": "Gratis; los proveedores en la nube cobran"
          },
          {
            "Atributo": "Responsable",
            "Open Notebook": "Persona individual, país no indicado"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "Qué hace Open Notebook",
        "content": [
          "**Open Notebook guarda fuentes, notas y chats en cuadernos y responde desde el material que añades.** Las respuestas citan las fuentes, notas y observaciones que usaron.",
          "Ofrece además transformaciones de contenido, búsqueda de texto completo y vectorial, y generación de pódcasts con perfiles de locutor personalizados.",
          "No es [AI Notebook](/es/power-local-llm/ai-notebook-review), un proyecto de escritorio distinto que cita a Open Notebook como inspiración."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelo local con Ollama",
        "content": [
          "**Ejecuta Ollama junto a Open Notebook y añádelo como proveedor en la app.** La documentación pide 8 GB de RAM o más, y los modelos pequeños van lentos en CPU. Ollama cubre chat y embeddings; la voz local para pódcasts necesita un servidor de voz compatible con OpenAI aparte."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "Proveedor `Ollama`",
            "Para qué sirve": "Se elige en Models, sin clave de API"
          },
          {
            "Ajuste": "Base URL `http://ollama:11434`",
            "Para qué sirve": "Nombre del servicio, no localhost"
          },
          {
            "Ajuste": "Modelo de lenguaje `qwen3`",
            "Para qué sirve": "Respuestas del chat, unos 5 GB"
          },
          {
            "Ajuste": "Modelo de embeddings `nomic-embed-text`",
            "Para qué sirve": "Búsqueda en tus fuentes"
          },
          {
            "Ajuste": "`Auto-assign Defaults`",
            "Para qué sirve": "Fija los modelos por defecto"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Configurar Open Notebook",
        "content": [
          "**La vía local ejecuta Open Notebook y Ollama juntos en Docker.**"
        ],
        "numberedItems": [
          "Instala Docker Desktop (macOS, Windows) o Docker Engine con Compose (Linux).",
          "Descarga docker-compose.yml del [repositorio](https://github.com/lfnovo/open-notebook) y define OPEN_NOTEBOOK_ENCRYPTION_KEY con un secreto largo y aleatorio en un archivo .env.",
          "Añade un servicio de Ollama en docker-compose.override.yml y ejecuta docker compose up -d ([inicio local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)).",
          "Descarga un modelo de chat y uno de embeddings, por ejemplo qwen3 y nomic-embed-text.",
          "Abre http://localhost:8502, añade Ollama con la URL http://ollama:11434 y pulsa Auto-assign Defaults."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "items": [
          "Al menos 8 GB de RAM y algunos GB de disco para los modelos, según el inicio local.",
          "Los modelos locales usan la CPU si no configuras la GPU; los modelos pequeños son más lentos que los de la nube.",
          "En un equipo modesto la documentación sugiere llama3.2 (unos 2 GB) o gemma3:1b."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Chat de investigación:** añade PDF, páginas web o vídeos a un cuaderno y pregunta con respuestas citadas.",
          "**Resumen en audio:** convierte notas en un pódcast con una a cuatro voces.",
          "**Automatizar:** usa los cuadernos mediante la API REST o la integración MCP."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Usar localhost para Ollama:** dentro del contenedor debe ser http://ollama:11434.",
          "**No descargar modelos:** no se baja nada automáticamente; hacen falta uno de chat y uno de embeddings.",
          "**Dejar puertos abiertos en una red compartida:** átalos a 127.0.0.1 o define OPEN_NOTEBOOK_PASSWORD.",
          "**Esperar voces locales de Ollama:** no ofrece modelos de voz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Autoalojar mantiene los datos en tu servidor; dónde se ejecuta el modelo decide qué sale de él.**"
        ],
        "items": [
          "Con modelos locales, el README dice que nada sale de tu equipo; los proveedores en la nube reciben el texto que se les envía.",
          "La instalación incluida publica los puertos web y API en todas las interfaces de red sin contraseña; la documentación indica enlazar a localhost o definir una contraseña.",
          "Las claves de proveedor se cifran con una clave que defines tú; el valor de reserva incluido es un marcador público que debes sustituir.",
          "La documentación describe la protección integrada como básica: una contraseña compartida, sin cuentas de usuario.",
          "El sitio web no nombra empresa, política de privacidad ni aviso legal, así que más allá del README no se encontró ninguna declaración del responsable sobre el tratamiento de datos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebook frente a las alternativas",
        "content": [
          "Estas herramientas también responden preguntas sobre tus documentos."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Open Notebook",
            "Elígela si": "Quieres un cuaderno autoalojado con pódcasts y API",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[AI Notebook](/es/power-local-llm/ai-notebook-review)",
            "Elígela si": "Quieres una app nativa para Mac o Windows",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[SurfSense](/es/power-local-llm/surfsense-review)",
            "Elígela si": "Quieres un espacio de escritorio al estilo NotebookLM",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres una app de escritorio para chatear con archivos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[DocsGPT](/es/power-local-llm/docsgpt-review)",
            "Elígela si": "Quieres agentes y un constructor visual de flujos",
            "Precio": "Autoalojado gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Open Notebook es gratis?",
            "a": "El código tiene licencia MIT y es gratis para autoalojar. Solo pagas si eliges un proveedor en la nube."
          },
          {
            "q": "¿Tiene app de escritorio?",
            "a": "No se encontró ninguna app de escritorio. Se abre en el navegador, en el equipo o servidor donde corre Docker."
          },
          {
            "q": "¿Se pueden crear pódcasts en local?",
            "a": "La documentación describe servidores de voz locales que se añaden como proveedores compatibles con OpenAI, porque Ollama no ofrece modelos de voz."
          },
          {
            "q": "¿Hay una versión alojada?",
            "a": "No se encontró ningún plan alojado en el sitio web."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Open Notebook encaja con quien quiere un cuaderno al estilo NotebookLM en su propio servidor, con modelos locales o en la nube a elegir, y se maneja con Docker.",
          "Las reservas: la instalación requiere terminal, los puertos por defecto quedan abiertos a la red sin contraseña y no se nombra empresa ni política de privacidad."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/lfnovo/open-notebook) — funciones, licencia e inicio rápido.",
          "[Inicio rápido local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — configuración local con Ollama.",
          "[Guía de seguridad](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — contraseña, cifrado y refuerzo.",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — versión 1.16.0.",
          "[Sitio web](https://www.open-notebook.ai) — resumen y visión."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opciones de chat con documentos comparadas.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-fr.webp",
    "title": "Open Notebook : avis, alternative à NotebookLM, podcasts",
    "seoTitle": "Open Notebook : avis, alternative NotebookLM locale",
    "intro": "Open Notebook est un carnet de recherche open source qui répond sur vos sources avec des citations et peut transformer des notes en podcasts. Vous l’hébergez vous-même avec Docker et choisissez des modèles locaux ou cloud. Cet article couvre l’installation, la voie locale, ce qui quitte votre machine et les alternatives.",
    "metaDescription": "Avis Open Notebook : application MIT gratuite façon NotebookLM, réponses sourcées et podcasts jusqu’à quatre voix. Installation locale avec Ollama.",
    "twitterDescription": "Avis Open Notebook : auto-hébergé, réponses sourcées et podcasts jusqu’à quatre voix, avec modèles locaux ou cloud.",
    "audience": "Chercheurs et auto-hébergeurs qui veulent un carnet de type NotebookLM sur leur propre serveur et savent utiliser Docker et un terminal.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "open notebook test",
      "open notebook ollama",
      "alternative notebooklm auto-hébergée",
      "notebooklm open source",
      "carnet de recherche ia locale"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Selon le projet, Open Notebook transforme vos sources en podcasts à une, deux, trois ou quatre voix et répond avec citations, sur un serveur que vous hébergez.** Vous choisissez le modèle : Ollama, LM Studio ou un fournisseur cloud. Les documents ne restent locaux qu’avec un moteur local.",
    "quickAnswerTop": {
      "fr": {
        "question": "Open Notebook fonctionne-t-il entièrement en local ?",
        "answer": "C’est possible. Connectez Ollama, LM Studio ou un autre serveur compatible OpenAI plutôt qu’un fournisseur cloud ; la documentation décrit une installation sans clé d’API cloud. Pour les podcasts, le projet indique une à quatre voix avec des profils personnalisés ; en local, il faut un serveur vocal en plus d’Ollama.",
        "bullets": [
          "Licence MIT, gratuit à auto-héberger ; les fournisseurs cloud vous facturent directement.",
          "Fonctionne avec Docker Compose sous macOS, Windows et Linux.",
          "Aucun mot de passe par défaut : sécurisez l’accès sur les réseaux partagés."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Open Notebook",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "Modèle local",
        "anchor": "local-setup"
      },
      {
        "label": "Installer Open Notebook",
        "anchor": "setup"
      },
      {
        "label": "Matériel requis",
        "anchor": "hardware"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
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
            "text": "Open Notebook est un carnet de recherche open source et auto-hébergé, dans l’esprit de Google NotebookLM."
          },
          {
            "type": "plain-terms",
            "text": "Vous rassemblez des sources dans des carnets, dialoguez avec elles, obtenez des réponses qui citent leur origine et pouvez transformer des notes en podcasts parlés."
          }
        ],
        "items": [
          "Lit les PDF, la vidéo, l’audio, les pages web et les documents Office.",
          "Se connecte à plus de 20 fournisseurs, dont Ollama, LM Studio et tout serveur compatible OpenAI.",
          "Les podcasts acceptent un à quatre intervenants ; une API REST et une documentation MCP existent.",
          "La version 1.16.0 est sortie le 29 novembre 2026.",
          "L’interface existe dans environ 16 langues."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Open Notebook en pratique. Les informations viennent du dépôt, de la documentation et du site, lus le 1er janvier 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Open Notebook",
        "content": [
          "**Téléchargez le fichier compose, définissez une clé de chiffrement dans `.env`, lancez `docker compose up -d` puis ouvrez `http://localhost:8502`.** Ajoutez ensuite un fournisseur de modèles dans l’app, sous Models."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Open Notebook sur GitHub](https://github.com/lfnovo/open-notebook)"
          },
          {
            "Élément": "Démarrage local",
            "Lien": "[Tout exécuter en local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "Élément": "Guide de sécurité",
            "Lien": "[Configuration de sécurité](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "Élément": "Versions",
            "Lien": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "Docker Desktop (macOS, Windows) ou Docker Engine avec Compose (Linux) est requis : c’est une installation en terminal, pas un installateur à double-clic. GitHub Releases ne propose aucune application à télécharger. Le site n’a pas de politique de confidentialité."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Open Notebook"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Open Notebook": "1.16.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Open Notebook": "29 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Open Notebook": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Open Notebook": "Docker sur macOS, Linux, Windows"
          },
          {
            "Critère": "Modèles locaux",
            "Open Notebook": "Ollama, LM Studio, serveurs compatibles OpenAI"
          },
          {
            "Critère": "Prix",
            "Open Notebook": "Gratuit ; les fournisseurs cloud facturent"
          },
          {
            "Critère": "Responsable",
            "Open Notebook": "Particulier, pays non indiqué"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "Ce que fait Open Notebook",
        "content": [
          "**Open Notebook range sources, notes et conversations dans des carnets et répond à partir du matériel que vous ajoutez.** Les réponses citent les sources, notes et synthèses utilisées.",
          "Il propose aussi des transformations de contenu, une recherche plein texte et vectorielle, et la génération de podcasts avec profils d’intervenants personnalisés.",
          "Ce n’est pas [AI Notebook](/fr/power-local-llm/ai-notebook-review), un projet de bureau distinct qui cite Open Notebook comme source d’inspiration."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèle local avec Ollama",
        "content": [
          "**Lancez Ollama à côté d’Open Notebook et ajoutez-le comme fournisseur dans l’app.** La documentation demande 8 Go de RAM ou plus ; les petits modèles sont lents sur CPU. Ollama couvre le chat et les embeddings ; la voix locale pour les podcasts exige un serveur vocal compatible OpenAI distinct."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Fournisseur `Ollama`",
            "Rôle": "Choisi sous Models, sans clé d’API"
          },
          {
            "Réglage": "Base URL `http://ollama:11434`",
            "Rôle": "Nom du service, pas localhost"
          },
          {
            "Réglage": "Modèle de langage `qwen3`",
            "Rôle": "Réponses du chat, environ 5 Go"
          },
          {
            "Réglage": "Modèle d’embeddings `nomic-embed-text`",
            "Rôle": "Recherche dans vos sources"
          },
          {
            "Réglage": "`Auto-assign Defaults`",
            "Rôle": "Définit les modèles par défaut"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Open Notebook",
        "content": [
          "**La voie locale exécute Open Notebook et Ollama ensemble dans Docker.**"
        ],
        "numberedItems": [
          "Installer Docker Desktop (macOS, Windows) ou Docker Engine avec Compose (Linux).",
          "Télécharger docker-compose.yml depuis le [dépôt](https://github.com/lfnovo/open-notebook) et définir OPEN_NOTEBOOK_ENCRYPTION_KEY avec un long secret aléatoire dans un fichier .env.",
          "Ajouter un service Ollama dans docker-compose.override.yml, puis lancer docker compose up -d ([démarrage local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)).",
          "Télécharger un modèle de chat et un modèle d’embedding, par exemple qwen3 et nomic-embed-text.",
          "Ouvrir http://localhost:8502, ajouter Ollama avec l’URL http://ollama:11434 et choisir Auto-assign Defaults."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Matériel requis",
        "items": [
          "Au moins 8 Go de RAM et quelques Go de disque pour les modèles, selon le démarrage local.",
          "Les modèles locaux tournent sur le CPU sans accès GPU configuré ; les petits modèles sont plus lents que le cloud.",
          "Sur une machine modeste, la documentation propose llama3.2 (environ 2 Go) ou gemma3:1b."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Chat de recherche :** ajoutez PDF, pages web ou vidéos à un carnet et posez des questions avec citations.",
          "**Briefing audio :** transformez des notes en podcast avec une à quatre voix.",
          "**Automatisation :** pilotez les carnets par l’API REST ou l’intégration MCP."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser localhost pour Ollama :** dans le conteneur, il faut http://ollama:11434.",
          "**Ne télécharger aucun modèle :** rien n’est récupéré automatiquement ; il faut un modèle de chat et un d’embedding.",
          "**Laisser les ports ouverts sur un réseau partagé :** liez-les à 127.0.0.1 ou définissez OPEN_NOTEBOOK_PASSWORD.",
          "**Attendre des voix locales d’Ollama :** il ne propose pas de modèles vocaux."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’auto-hébergement garde les données sur votre serveur ; l’endroit où tourne le modèle décide de ce qui en sort.**"
        ],
        "items": [
          "Avec des modèles locaux, le README indique que rien ne quitte votre machine ; les fournisseurs cloud reçoivent le texte qui leur est envoyé.",
          "L’installation fournie publie les ports web et API sur toutes les interfaces réseau sans mot de passe ; la documentation conseille de lier à localhost ou de définir un mot de passe.",
          "Les clés de fournisseur sont chiffrées avec une clé que vous définissez ; la valeur de repli fournie est un espace réservé public à remplacer.",
          "La documentation qualifie la protection intégrée de basique : un mot de passe partagé, pas de comptes utilisateur.",
          "Le site ne nomme ni société, ni politique de confidentialité, ni mentions légales ; hors README, aucune déclaration du responsable sur le traitement des données n’a été trouvée."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebook face aux alternatives",
        "content": [
          "Ces outils répondent aussi à des questions sur vos propres documents."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Open Notebook",
            "À choisir si": "Vous voulez un carnet auto-hébergé avec podcasts et API",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[AI Notebook](/fr/power-local-llm/ai-notebook-review)",
            "À choisir si": "Vous voulez une app native Mac ou Windows",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[SurfSense](/fr/power-local-llm/surfsense-review)",
            "À choisir si": "Vous voulez un espace de bureau façon NotebookLM",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez une app de bureau pour discuter avec des fichiers",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[DocsGPT](/fr/power-local-llm/docsgpt-review)",
            "À choisir si": "Vous voulez des agents et un éditeur visuel de flux",
            "Prix": "Auto-hébergé gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Open Notebook est-il gratuit ?",
            "a": "Le code est sous licence MIT et gratuit à auto-héberger. Vous ne payez que si vous choisissez un fournisseur cloud."
          },
          {
            "q": "Existe-t-il une application de bureau ?",
            "a": "Aucune application de bureau n’a été trouvée. On l’ouvre dans un navigateur, sur la machine ou le serveur où tourne Docker."
          },
          {
            "q": "Peut-on créer des podcasts en local ?",
            "a": "La documentation décrit des serveurs vocaux locaux ajoutés comme fournisseurs compatibles OpenAI, car Ollama ne propose pas de modèles vocaux."
          },
          {
            "q": "Existe-t-il une version hébergée ?",
            "a": "Aucune offre hébergée n’a été trouvée sur le site."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Open Notebook convient à ceux qui veulent un carnet de type NotebookLM sur leur propre serveur, avec modèles locaux ou cloud au choix, et qui sont à l’aise avec Docker.",
          "Les réserves : l’installation demande un terminal, les ports par défaut sont ouverts au réseau sans mot de passe, et aucune société ni politique de confidentialité n’est nommée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/lfnovo/open-notebook) — fonctions, licence et démarrage rapide.",
          "[Démarrage local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — installation locale avec Ollama.",
          "[Guide de sécurité](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — mot de passe, chiffrement et durcissement.",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — version 1.16.0.",
          "[Site web](https://www.open-notebook.ai) — présentation et vision."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — options de chat avec documents comparées.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-ja.webp",
    "title": "Open Notebookレビュー：自分で運用するリサーチノート",
    "seoTitle": "Open Notebook：自分で運用するNotebookLM代替",
    "intro": "Open Notebookは、追加した情報源について出典付きで答え、ノートをポッドキャストにできるオープンソースのリサーチノートです。Dockerで自分で運用し、ローカルモデルかクラウドを選べます。このレビューでは導入、ローカルモデル、外部に出るデータ、比較対象を扱います。",
    "metaDescription": "Open Notebookレビュー：無料のMITライセンス版NotebookLM風アプリ。出典付き回答と最大4人のポッドキャスト生成、Ollamaでのローカル導入手順。",
    "twitterDescription": "Open Notebookレビュー：自分で運用でき、出典付き回答と最大4人のポッドキャストを生成。ローカルかクラウドのモデルを選べます。",
    "audience": "NotebookLM型のノートを自分のサーバーで動かしたく、Dockerとターミナルを使える研究者・セルフホスト利用者向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "open notebook レビュー",
      "open notebook ollama",
      "notebooklm 代替 セルフホスト",
      "オープンソース notebooklm",
      "ローカルAI リサーチノート"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**プロジェクトによると、Open Notebookは自分の資料から1～4人の話者のポッドキャストを作り、出典付きで回答します。動くのは自分で運用するサーバーです。** モデルはOllama、LM Studio、クラウドから選べます。資料がローカルに残るのはローカルのエンジンを使う場合だけです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Open Notebookは完全にローカルで動きますか？",
        "answer": "動かせます。クラウドの代わりにOllama、LM Studio、またはOpenAI互換サーバーを接続します。ドキュメントにはクラウドのAPIキーが不要な構成が載っています。ポッドキャストは話者プロフィールを1～4人分使えます。ローカルで作るにはOllamaに加えて音声サーバーが必要です。",
        "bullets": [
          "MITライセンスで自己ホストは無料。クラウドの料金は事業者から直接請求されます。",
          "macOS、Windows、LinuxでDocker Composeにより動作します。",
          "初期状態ではパスワードがないため、共有ネットワークでは保護が必要です。"
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Open Notebookの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "ローカルモデル設定",
        "anchor": "local-setup"
      },
      {
        "label": "Open Notebookの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware"
      },
      {
        "label": "使用例",
        "anchor": "usage"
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
            "text": "Open Notebookは、Google NotebookLMに近い形のオープンソース自己ホスト型リサーチノートです。"
          },
          {
            "type": "plain-terms",
            "text": "ノートブックに情報源を集めて対話し、出典が分かる回答を得られ、ノートを音声のポッドキャストにもできます。"
          }
        ],
        "items": [
          "PDF、動画、音声、Webページ、Office文書を読み込めます。",
          "Ollama、LM Studio、OpenAI互換サーバーなど20以上のプロバイダーに接続できます。",
          "ポッドキャストは1〜4人の話者に対応し、REST APIとMCPのドキュメントもあります。",
          "バージョン1.16.0は2026年11月29日に公開されました。",
          "画面は約16言語で利用できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOpen Notebookを実機で検証していません。情報はリポジトリ、ドキュメント、サイトによるもので、2027年1月1日に確認しました。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Open Notebookの入手方法",
        "content": [
          "**composeファイルを取得し、`.env`に暗号化キーを設定して`docker compose up -d`を実行し、`http://localhost:8502`を開きます。** その後、アプリのModelsでモデルプロバイダーを追加します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのOpen Notebook](https://github.com/lfnovo/open-notebook)"
          },
          {
            "項目": "ローカル用クイックスタート",
            "リンク": "[完全ローカルで動かす](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "項目": "セキュリティガイド",
            "リンク": "[セキュリティ設定](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "Docker Desktop（macOS、Windows）またはDocker Engine＋Compose（Linux）が必要で、ダブルクリックのインストーラーではなくターミナルでの設定です。GitHub Releasesにダウンロードできるアプリはありません。公式サイトにプライバシーポリシーのページはありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Open Notebook"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Open Notebook": "1.16.0"
          },
          {
            "項目": "最終更新",
            "Open Notebook": "2026年12月29日"
          },
          {
            "項目": "ライセンス",
            "Open Notebook": "MIT"
          },
          {
            "項目": "対応環境",
            "Open Notebook": "Docker（macOS、Linux、Windows）"
          },
          {
            "項目": "ローカルモデル",
            "Open Notebook": "Ollama、LM Studio、OpenAI互換サーバー"
          },
          {
            "項目": "料金",
            "Open Notebook": "無料（クラウドは別途請求）"
          },
          {
            "項目": "運営者",
            "Open Notebook": "個人、国の記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "Open Notebookでできること",
        "content": [
          "**Open Notebookは情報源、ノート、チャットをノートブックにまとめ、追加した資料から答えます。** 回答には使った情報源、ノート、インサイトの出典が付きます。",
          "コンテンツ変換、全文検索とベクトル検索、話者プロフィールを設定できるポッドキャスト生成もあります。",
          "Open Notebookを着想元として挙げている別のデスクトップ製品[AI Notebook](/ja/power-local-llm/ai-notebook-review)とは別物です。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollamaでローカルモデルを使う",
        "content": [
          "**Open Notebookの隣でOllamaを動かし、アプリでプロバイダーとして追加します。** ドキュメントはRAM 8 GB以上を求めており、小さなモデルでもCPUでは遅くなります。Ollamaはチャットと埋め込みを担当し、ポッドキャスト用のローカル音声にはOpenAI互換の音声サーバーが別に必要です。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "プロバイダー`Ollama`",
            "目的": "Modelsで選択、APIキー不要"
          },
          {
            "設定": "Base URL `http://ollama:11434`",
            "目的": "サービス名（localhostではない）"
          },
          {
            "設定": "言語モデル`qwen3`",
            "目的": "チャット回答、約5 GB"
          },
          {
            "設定": "埋め込みモデル`nomic-embed-text`",
            "目的": "情報源の検索用"
          },
          {
            "設定": "`Auto-assign Defaults`",
            "目的": "既定モデルを自動設定"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Open Notebookの導入手順",
        "content": [
          "**ローカル構成ではOpen NotebookとOllamaをDockerで一緒に動かします。**"
        ],
        "numberedItems": [
          "Docker Desktop（macOS、Windows）かCompose付きDocker Engine（Linux）を入れます。",
          "[リポジトリ](https://github.com/lfnovo/open-notebook)からdocker-compose.ymlを取得し、.envでOPEN_NOTEBOOK_ENCRYPTION_KEYに長いランダムな値を設定します。",
          "docker-compose.override.ymlにOllamaサービスを追加し、docker compose up -dを実行します（[ローカル導入ガイド](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)）。",
          "qwen3とnomic-embed-textのように、チャット用と埋め込み用のモデルを取得します。",
          "http://localhost:8502を開き、ベースURL http://ollama:11434 でOllamaを追加して、Auto-assign Defaultsを押します。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "必要なハードウェア",
        "items": [
          "ローカル導入ガイドによると、RAM 8GB以上とモデル用の数GBのディスクが必要です。",
          "GPUを設定しなければローカルモデルはCPUで動くため、小型モデルはクラウドより遅くなります。",
          "性能の低いPCではllama3.2（約2GB）やgemma3:1bが案内されています。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "items": [
          "**調査チャット：** PDF、Webページ、動画をノートブックに追加し、出典付きで質問します。",
          "**音声まとめ：** ノートを1～4人の話者のポッドキャストにします。",
          "**自動化：** REST APIやMCP連携でノートブックを扱います。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Ollamaのアドレスにlocalhostを使う：** コンテナ内では http://ollama:11434 を指定します。",
          "**モデルを取得していない：** 自動では入りません。チャット用と埋め込み用が必要です。",
          "**共有ネットワークでポートを開いたままにする：** 127.0.0.1に限定するかOPEN_NOTEBOOK_PASSWORDを設定します。",
          "**Ollamaにローカル音声を期待する：** 音声モデルはありません。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**自己ホストならデータは自分のサーバーに置けますが、外へ出るかどうかはモデルの動く場所で決まります。**"
        ],
        "items": [
          "ローカルモデルなら何も外に出ないとREADMEにあります。クラウドプロバイダーには送信したテキストが届きます。",
          "同梱の構成はWebとAPIのポートをパスワードなしで全ネットワークインターフェースに公開します。ドキュメントはlocalhostへの限定かパスワード設定を勧めています。",
          "プロバイダーのキーは利用者が設定した鍵で暗号化されます。同梱の代替値は公開のプレースホルダーなので、置き換えが必要です。",
          "ドキュメントは内蔵の保護を基本的なものと説明しています。共有パスワード1つで、ユーザーアカウントはありません。",
          "公式サイトに会社名、プライバシーポリシー、運営者情報はなく、README以外に開発者のデータ取扱い説明は見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebookと代替候補",
        "content": [
          "以下も自分の文書について質問できるツールです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Open Notebook",
            "向いている場合": "ポッドキャストとAPI付きの自己ホスト型ノートが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[AI Notebook](/ja/power-local-llm/ai-notebook-review)",
            "向いている場合": "MacやWindowsのネイティブアプリが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[SurfSense](/ja/power-local-llm/surfsense-review)",
            "向いている場合": "NotebookLM風のデスクトップ環境が欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "ファイルと対話するデスクトップアプリが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[DocsGPT](/ja/power-local-llm/docsgpt-review)",
            "向いている場合": "エージェントとビジュアルなワークフロー作成が欲しい",
            "料金": "自己ホスト無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Open Notebookは無料ですか？",
            "a": "コードはMITライセンスで、自己ホストは無料です。クラウドプロバイダーを選んだ場合のみ、その料金がかかります。"
          },
          {
            "q": "デスクトップアプリはありますか？",
            "a": "デスクトップアプリは見つかりませんでした。Dockerを動かすマシンやサーバー上で、ブラウザから開きます。"
          },
          {
            "q": "ポッドキャストをローカルで作れますか？",
            "a": "Ollamaには音声モデルがないため、ドキュメントではローカルの音声サーバーをOpenAI互換プロバイダーとして追加する方法が説明されています。"
          },
          {
            "q": "ホスト版はありますか？",
            "a": "公式サイトでホスト版のプランは見つかりませんでした。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Open Notebookは、NotebookLM型のノートを自分のサーバーで動かし、ローカルかクラウドのモデルを選びたく、Dockerに抵抗がない人に向いています。",
          "留意点は、導入にターミナルが必要なこと、既定のポートがパスワードなしでネットワークに開くこと、会社名やプライバシーポリシーが示されていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/lfnovo/open-notebook) — 機能、ライセンス、クイックスタート。",
          "[ローカル用クイックスタート](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — Ollamaでのローカル設定。",
          "[セキュリティガイド](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — パスワード、暗号化、強化策。",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — バージョン1.16.0。",
          "[公式サイト](https://www.open-notebook.ai) — 概要とビジョン。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文書チャットの選択肢を比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-zh.webp",
    "title": "Open Notebook评测：NotebookLM替代，带播客",
    "seoTitle": "Open Notebook评测：开源 NotebookLM 播客",
    "intro": "Open Notebook 是一款开源研究笔记本，能基于你添加的资料给出带引用的回答，并把笔记生成播客。你用 Docker 自行托管，并选择本地或云端模型。本文涵盖安装、本地模型方案、哪些数据会离开本机以及同类工具。",
    "metaDescription": "Open Notebook评测：免费MIT开源的NotebookLM类应用，带引用回答，可生成最多四人播客。附Ollama本地部署步骤。",
    "twitterDescription": "Open Notebook评测：自托管，带引用回答和最多四人播客，可用本地或云端模型。",
    "audience": "想在自己服务器上运行 NotebookLM 式笔记本、并会使用 Docker 和终端的研究者与自托管用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "open notebook 评测",
      "open notebook ollama",
      "notebooklm 替代 自托管",
      "开源 notebooklm",
      "本地 AI 研究笔记本"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据项目介绍，Open Notebook能把你自己的资料做成一到四位主讲人的播客，并给出带引用的回答，运行在你自己托管的服务器上。** 模型可选 Ollama、LM Studio 或云服务商。只有使用本地引擎时文档才留在本地。",
    "quickAnswerTop": {
      "zh": {
        "question": "Open Notebook 能完全在本地运行吗？",
        "answer": "可以。把 Ollama、LM Studio 或其他兼容 OpenAI 的服务器接入，而不是云服务商；文档描述了无需云端 API 密钥的配置。播客支持一到四位主讲人及自定义人物设定；在本地生成还需要在 Ollama 之外运行语音服务器。",
        "bullets": [
          "MIT 许可，自托管免费；云服务商直接向你收费。",
          "通过 Docker Compose 在 macOS、Windows 和 Linux 上运行。",
          "默认没有密码，在共享网络中需自行加固。"
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Open Notebook",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "本地模型配置",
        "anchor": "local-setup"
      },
      {
        "label": "部署 Open Notebook",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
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
            "text": "Open Notebook 是一款开源、自托管的研究笔记本，形态类似 Google NotebookLM。"
          },
          {
            "type": "plain-terms",
            "text": "你把资料收进笔记本，与资料对话，得到注明出处的回答，还能把笔记生成语音播客。"
          }
        ],
        "items": [
          "可读取 PDF、视频、音频、网页和 Office 文档。",
          "可连接 20 多个服务商，包括 Ollama、LM Studio 和任何兼容 OpenAI 的服务器。",
          "播客支持一到四位讲述者；另有 REST API 和 MCP 文档。",
          "1.16.0 版于 2026 年 11 月 29 日发布。",
          "界面提供约 16 种语言。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Open Notebook 做实机测试。信息来自代码仓库、文档和官网，读取于2027年1月1日。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Open Notebook",
        "content": [
          "**下载 compose 文件，在 `.env` 中设置加密密钥，运行 `docker compose up -d`，然后打开 `http://localhost:8502`。** 之后在应用的 Models 中添加模型服务商。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Open Notebook](https://github.com/lfnovo/open-notebook)"
          },
          {
            "项目": "本地快速入门",
            "链接": "[完全本地运行](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "项目": "安全指南",
            "链接": "[安全配置](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "项目": "发布页",
            "链接": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "需要 Docker Desktop（macOS、Windows）或带 Compose 的 Docker Engine（Linux），因此属于终端配置，而非双击安装包。GitHub Releases 没有可下载的应用。官网没有隐私政策页面。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Open Notebook"
        ],
        "rows": [
          {
            "项目": "版本",
            "Open Notebook": "1.16.0"
          },
          {
            "项目": "最后更新",
            "Open Notebook": "2026年12月29日"
          },
          {
            "项目": "许可证",
            "Open Notebook": "MIT"
          },
          {
            "项目": "平台",
            "Open Notebook": "Docker（macOS、Linux、Windows）"
          },
          {
            "项目": "本地模型",
            "Open Notebook": "Ollama、LM Studio、兼容 OpenAI 的服务器"
          },
          {
            "项目": "价格",
            "Open Notebook": "免费；云服务商另行收费"
          },
          {
            "项目": "维护者",
            "Open Notebook": "个人，未注明国家"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "Open Notebook 的功能",
        "content": [
          "**Open Notebook 把资料、笔记和对话放进笔记本，并基于你添加的内容作答。** 回答会注明所用的资料、笔记和洞察。",
          "它还提供内容转换、全文与向量搜索，以及可自定义讲述者档案的播客生成。",
          "它不是 [AI Notebook](/zh/power-local-llm/ai-notebook-review)；后者是另一个桌面项目，称受到 Open Notebook 启发。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "用 Ollama 配置本地模型",
        "content": [
          "**在 Open Notebook 旁运行 Ollama，并在应用中将其添加为服务商。** 文档要求 8 GB 或更多内存，小模型在 CPU 上也较慢。Ollama 负责对话和嵌入；播客所需的本地语音需另配兼容 OpenAI 的语音服务器。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "服务商 `Ollama`",
            "用途": "在 Models 中选择，无需 API 密钥"
          },
          {
            "设置": "Base URL `http://ollama:11434`",
            "用途": "服务名，而非 localhost"
          },
          {
            "设置": "语言模型 `qwen3`",
            "用途": "对话回答，约 5 GB"
          },
          {
            "设置": "嵌入模型 `nomic-embed-text`",
            "用途": "用于搜索你的资料"
          },
          {
            "设置": "`Auto-assign Defaults`",
            "用途": "自动设置默认模型"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "部署 Open Notebook",
        "content": [
          "**本地方案在 Docker 中同时运行 Open Notebook 和 Ollama。**"
        ],
        "numberedItems": [
          "安装 Docker Desktop（macOS、Windows）或带 Compose 的 Docker Engine（Linux）。",
          "从[代码仓库](https://github.com/lfnovo/open-notebook)下载 docker-compose.yml，并在 .env 中把 OPEN_NOTEBOOK_ENCRYPTION_KEY 设为长随机密钥。",
          "在 docker-compose.override.yml 中加入 Ollama 服务，然后运行 docker compose up -d（[本地快速开始](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)）。",
          "拉取一个对话模型和一个嵌入模型，例如 qwen3 和 nomic-embed-text。",
          "打开 http://localhost:8502，以基础地址 http://ollama:11434 添加 Ollama，点击 Auto-assign Defaults。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件要求",
        "items": [
          "本地快速开始称至少需要 8GB 内存和几 GB 磁盘存放模型。",
          "未配置 GPU 时本地模型在 CPU 上运行，小模型比云端慢。",
          "配置较低的电脑，文档建议 llama3.2（约2GB）或 gemma3:1b。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**研究对话：** 把 PDF、网页或视频加入笔记本，提问并获得带引用的回答。",
          "**音频简报：** 把笔记做成一到四人的播客。",
          "**自动化：** 通过 REST API 或 MCP 集成操作笔记本。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**把 localhost 当作 Ollama 地址：** 容器内应使用 http://ollama:11434。",
          "**没有下载模型：** 不会自动拉取，需要对话模型和嵌入模型。",
          "**在共享网络上开放端口：** 绑定到 127.0.0.1 或设置 OPEN_NOTEBOOK_PASSWORD。",
          "**指望 Ollama 提供本地语音：** 它没有语音模型。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**自托管让数据留在你的服务器上；模型在哪里运行，决定了哪些数据会离开。**"
        ],
        "items": [
          "使用本地模型时，README 称没有任何内容离开你的机器；云服务商会收到发送给它们的文本。",
          "随附配置会把网页和 API 端口无密码地开放在所有网络接口上；文档建议绑定到 localhost 或设置密码。",
          "服务商密钥用你设置的密钥加密；随附的后备值是公开占位符，应当替换。",
          "文档称内置保护较基础：一个共享密码，没有用户账户。",
          "官网未给出公司、隐私政策或法律声明；除 README 外，没有找到开发者关于数据处理的说明。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebook 与同类工具",
        "content": [
          "这些工具同样能基于你自己的文档回答问题。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Open Notebook",
            "适合场景": "想要带播客和 API 的自托管笔记本",
            "价格": "免费"
          },
          {
            "工具": "[AI Notebook](/zh/power-local-llm/ai-notebook-review)",
            "适合场景": "想要原生 Mac 或 Windows 应用",
            "价格": "免费"
          },
          {
            "工具": "[SurfSense](/zh/power-local-llm/surfsense-review)",
            "适合场景": "想要 NotebookLM 式桌面工作区",
            "价格": "免费"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "想要与文件对话的桌面应用",
            "价格": "免费"
          },
          {
            "工具": "[DocsGPT](/zh/power-local-llm/docsgpt-review)",
            "适合场景": "想要智能体和可视化工作流构建器",
            "价格": "自托管免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Open Notebook 免费吗？",
            "a": "代码采用 MIT 许可，自托管免费。只有选用云服务商时才需向其付费。"
          },
          {
            "q": "有桌面应用吗？",
            "a": "未找到桌面应用。在运行 Docker 的电脑或服务器上，用浏览器打开即可。"
          },
          {
            "q": "能在本地生成播客吗？",
            "a": "Ollama 不提供语音模型，文档介绍了把本地语音服务器作为兼容 OpenAI 的服务商添加的做法。"
          },
          {
            "q": "有托管版本吗？",
            "a": "官网上未找到托管套餐。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Open Notebook 适合想在自己服务器上运行 NotebookLM 式笔记本、可自选本地或云端模型、并熟悉 Docker 的人。",
          "需注意：安装需要终端，默认端口在无密码的情况下对网络开放，且未说明公司或隐私政策。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/lfnovo/open-notebook) — 功能、许可证与快速入门。",
          "[本地快速入门](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — Ollama 本地配置。",
          "[安全指南](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — 密码、加密与加固。",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — 1.16.0 版。",
          "[官网](https://www.open-notebook.ai) — 概述与愿景。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文档对话方案对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-pt.webp",
    "title": "Open Notebook: análise, alternativa ao NotebookLM",
    "seoTitle": "Open Notebook: análise, alternativa ao NotebookLM",
    "intro": "O Open Notebook é um caderno de pesquisa de código aberto que responde sobre suas fontes com citações e pode transformar notas em podcasts. Você o hospeda com Docker e escolhe modelos locais ou na nuvem. Esta análise cobre a instalação, a via local, o que sai do seu computador e com o que comparar.",
    "metaDescription": "Análise do Open Notebook: app MIT gratuito no estilo NotebookLM, respostas com citações e podcasts de até quatro vozes. Instalação local com Ollama.",
    "twitterDescription": "Análise do Open Notebook: auto-hospedado, respostas com citações e podcasts de até quatro vozes, local ou na nuvem.",
    "audience": "Pesquisadores e quem hospeda por conta própria e quer um caderno no estilo NotebookLM no próprio servidor, usando Docker e terminal.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "open notebook análise",
      "open notebook ollama",
      "alternativa notebooklm auto-hospedada",
      "notebooklm código aberto",
      "caderno de pesquisa ia local"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Segundo o projeto, o Open Notebook transforma suas fontes em podcasts de uma a quatro vozes e responde com citações, num servidor que você mesmo hospeda.** Você escolhe o modelo: Ollama, LM Studio ou um provedor na nuvem. Os documentos só ficam locais com um motor local.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Open Notebook roda totalmente local?",
        "answer": "Pode. Conecte o Ollama, o LM Studio ou outro servidor compatível com OpenAI em vez de um provedor na nuvem; a documentação descreve uma configuração sem chaves de API na nuvem. Para podcasts, o projeto indica de uma a quatro vozes com perfis próprios; localmente é preciso um servidor de voz além do Ollama.",
        "bullets": [
          "Licença MIT, gratuito para auto-hospedar; provedores na nuvem cobram direto de você.",
          "Roda com Docker Compose no macOS, Windows e Linux.",
          "Não há senha por padrão; proteja o acesso em redes compartilhadas."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Open Notebook",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
      },
      {
        "label": "Configurar o Open Notebook",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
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
            "text": "O Open Notebook é um caderno de pesquisa de código aberto e auto-hospedado, no estilo do Google NotebookLM."
          },
          {
            "type": "plain-terms",
            "text": "Você reúne fontes em cadernos, conversa com elas, recebe respostas que citam a origem e pode transformar notas em podcasts falados."
          }
        ],
        "items": [
          "Lê PDFs, vídeo, áudio, páginas da web e documentos do Office.",
          "Conecta-se a mais de 20 provedores, incluindo Ollama, LM Studio e qualquer servidor compatível com OpenAI.",
          "Os podcasts aceitam de um a quatro locutores; há API REST e documentação MCP.",
          "A versão 1.16.0 foi lançada em 29 de novembro de 2026.",
          "A interface está disponível em cerca de 16 idiomas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Open Notebook na prática. As informações vêm do repositório, da documentação e do site, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Open Notebook",
        "content": [
          "**Baixe o arquivo compose, defina uma chave de criptografia no `.env`, execute `docker compose up -d` e abra `http://localhost:8502`.** Depois adicione um provedor de modelos no app, em Models."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Open Notebook no GitHub](https://github.com/lfnovo/open-notebook)"
          },
          {
            "Item": "Início rápido local",
            "Link": "[Rodar tudo localmente](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "Item": "Guia de segurança",
            "Link": "[Configuração de segurança](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "Item": "Versões",
            "Link": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "É preciso Docker Desktop (macOS, Windows) ou Docker Engine com Compose (Linux); é uma instalação por terminal, não um instalador de duplo clique. O GitHub Releases não traz nenhum app para baixar. O site não tem página de política de privacidade."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Open Notebook"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Open Notebook": "1.16.0"
          },
          {
            "Atributo": "Última atualização",
            "Open Notebook": "29 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Open Notebook": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Open Notebook": "Docker no macOS, Linux, Windows"
          },
          {
            "Atributo": "Modelos locais",
            "Open Notebook": "Ollama, LM Studio, servidores compatíveis com OpenAI"
          },
          {
            "Atributo": "Preço",
            "Open Notebook": "Grátis; provedores na nuvem cobram"
          },
          {
            "Atributo": "Responsável",
            "Open Notebook": "Pessoa física, país não informado"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "O que o Open Notebook faz",
        "content": [
          "**O Open Notebook guarda fontes, notas e conversas em cadernos e responde a partir do material que você adiciona.** As respostas citam as fontes, notas e insights usados.",
          "Também oferece transformações de conteúdo, busca de texto completo e vetorial, e geração de podcasts com perfis de locutor personalizados.",
          "Não é o [AI Notebook](/pt/power-local-llm/ai-notebook-review), um projeto de desktop separado que cita o Open Notebook como inspiração."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelo local com Ollama",
        "content": [
          "**Rode o Ollama ao lado do Open Notebook e adicione-o como provedor no app.** A documentação pede 8 GB de RAM ou mais, e modelos pequenos são lentos na CPU. O Ollama cobre chat e embeddings; a voz local para podcasts exige um servidor de voz compatível com OpenAI à parte."
        ],
        "columns": [
          "Configuração",
          "Finalidade"
        ],
        "rows": [
          {
            "Configuração": "Provedor `Ollama`",
            "Finalidade": "Escolhido em Models, sem chave de API"
          },
          {
            "Configuração": "Base URL `http://ollama:11434`",
            "Finalidade": "Nome do serviço, não localhost"
          },
          {
            "Configuração": "Modelo de linguagem `qwen3`",
            "Finalidade": "Respostas do chat, cerca de 5 GB"
          },
          {
            "Configuração": "Modelo de embeddings `nomic-embed-text`",
            "Finalidade": "Busca nas suas fontes"
          },
          {
            "Configuração": "`Auto-assign Defaults`",
            "Finalidade": "Define os modelos padrão"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Configurar o Open Notebook",
        "content": [
          "**O caminho local roda o Open Notebook e o Ollama juntos no Docker.**"
        ],
        "numberedItems": [
          "Instale o Docker Desktop (macOS, Windows) ou o Docker Engine com Compose (Linux).",
          "Baixe o docker-compose.yml do [repositório](https://github.com/lfnovo/open-notebook) e defina OPEN_NOTEBOOK_ENCRYPTION_KEY com um segredo longo e aleatório num arquivo .env.",
          "Adicione um serviço do Ollama em docker-compose.override.yml e rode docker compose up -d ([início local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)).",
          "Baixe um modelo de chat e um de embeddings, por exemplo qwen3 e nomic-embed-text.",
          "Abra http://localhost:8502, adicione o Ollama com a URL http://ollama:11434 e clique em Auto-assign Defaults."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "items": [
          "Pelo menos 8 GB de RAM e alguns GB de disco para os modelos, segundo o início local.",
          "Modelos locais rodam na CPU se a GPU não for configurada; modelos pequenos são mais lentos que os da nuvem.",
          "Em máquinas modestas a documentação sugere llama3.2 (cerca de 2 GB) ou gemma3:1b."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Chat de pesquisa:** adicione PDFs, páginas ou vídeos a um caderno e pergunte com respostas citadas.",
          "**Resumo em áudio:** transforme notas num podcast com uma a quatro vozes.",
          "**Automatizar:** use os cadernos pela API REST ou pela integração MCP."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar localhost para o Ollama:** dentro do contêiner deve ser http://ollama:11434.",
          "**Não baixar modelos:** nada é baixado automaticamente; é preciso um de chat e um de embeddings.",
          "**Deixar portas abertas numa rede compartilhada:** ligue-as a 127.0.0.1 ou defina OPEN_NOTEBOOK_PASSWORD.",
          "**Esperar vozes locais do Ollama:** ele não oferece modelos de voz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Auto-hospedar mantém os dados no seu servidor; onde o modelo roda decide o que sai dele.**"
        ],
        "items": [
          "Com modelos locais, o README diz que nada sai do seu computador; provedores na nuvem recebem o texto enviado a eles.",
          "A configuração incluída publica as portas web e API em todas as interfaces de rede sem senha; a documentação orienta limitar ao localhost ou definir uma senha.",
          "As chaves de provedor são criptografadas com uma chave que você define; o valor reserva incluído é um marcador público que deve ser trocado.",
          "A documentação descreve a proteção embutida como básica: uma senha compartilhada, sem contas de usuário.",
          "O site não cita empresa, política de privacidade nem aviso legal; além do README, não foi encontrada declaração do responsável sobre tratamento de dados."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebook e as alternativas",
        "content": [
          "Estas ferramentas também respondem perguntas sobre seus próprios documentos."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Open Notebook",
            "Escolha se": "Você quer um caderno auto-hospedado com podcasts e API",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[AI Notebook](/pt/power-local-llm/ai-notebook-review)",
            "Escolha se": "Você quer um app nativo para Mac ou Windows",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[SurfSense](/pt/power-local-llm/surfsense-review)",
            "Escolha se": "Você quer um espaço desktop no estilo NotebookLM",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha se": "Você quer um app desktop para conversar com arquivos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[DocsGPT](/pt/power-local-llm/docsgpt-review)",
            "Escolha se": "Você quer agentes e um construtor visual de fluxos",
            "Preço": "Auto-hospedado grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Open Notebook é gratuito?",
            "a": "O código tem licença MIT e é gratuito para auto-hospedar. Você só paga se escolher um provedor na nuvem."
          },
          {
            "q": "Existe app de desktop?",
            "a": "Nenhum app de desktop foi encontrado. Abre-se no navegador, no computador ou servidor onde o Docker roda."
          },
          {
            "q": "Dá para criar podcasts localmente?",
            "a": "A documentação descreve servidores de voz locais adicionados como provedores compatíveis com OpenAI, pois o Ollama não oferece modelos de voz."
          },
          {
            "q": "Há uma versão hospedada?",
            "a": "Nenhum plano hospedado foi encontrado no site."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Open Notebook serve a quem quer um caderno no estilo NotebookLM no próprio servidor, com modelos locais ou na nuvem à escolha, e se sente à vontade com Docker.",
          "As ressalvas: a instalação exige terminal, as portas padrão ficam abertas à rede sem senha e não há empresa nem política de privacidade citadas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do GitHub](https://github.com/lfnovo/open-notebook) — recursos, licença e início rápido.",
          "[Início rápido local](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — configuração local com Ollama.",
          "[Guia de segurança](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — senha, criptografia e reforço.",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — versão 1.16.0.",
          "[Site](https://www.open-notebook.ai) — visão geral e visão de futuro."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opções de chat com documentos comparadas.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-ar.webp",
    "title": "مراجعة Open Notebook: بديل NotebookLM محلي مع بودكاست",
    "seoTitle": "مراجعة Open Notebook: بديل NotebookLM مع بودكاست",
    "intro": "Open Notebook دفتر بحث مفتوح المصدر يجيب عن أسئلتك حول مصادرك مع الإشارة إلى المراجع، ويمكنه تحويل الملاحظات إلى بودكاست. تستضيفه بنفسك عبر Docker وتختار نماذج محلية أو سحابية. تغطي المراجعة الإعداد والمسار المحلي وما يغادر جهازك والبدائل.",
    "metaDescription": "مراجعة Open Notebook: تطبيق MIT مجاني على غرار NotebookLM بإجابات موثّقة وبودكاست حتى أربعة متحدثين، مع إعداد محلي بواسطة Ollama.",
    "twitterDescription": "مراجعة Open Notebook: على خادمك، إجابات بالمصادر وبودكاست حتى أربعة متحدثين بنماذج محلية أو سحابية.",
    "audience": "الباحثون ومن يستضيفون بأنفسهم ويريدون دفترًا بأسلوب NotebookLM على خادمهم ويستطيعون استخدام Docker والطرفية.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "مراجعة open notebook",
      "open notebook ollama",
      "بديل notebooklm مستضاف ذاتيا",
      "notebooklm مفتوح المصدر",
      "دفتر بحث ذكاء محلي"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**وفق المشروع، يحوّل Open Notebook مصادرك إلى بودكاست بمتحدث واحد حتى أربعة ويجيب مع ذكر المصادر، على خادم تستضيفه بنفسك.** أنت تختار النموذج: Ollama أو LM Studio أو مزوّدًا سحابيًا. ولا تبقى المستندات محلية إلا مع محرك محلي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Open Notebook محليًا بالكامل؟",
        "answer": "يمكن ذلك. صِل Ollama أو LM Studio أو خادمًا آخر متوافقًا مع OpenAI بدل مزوّد سحابي؛ وتصف الوثائق إعدادًا بلا مفاتيح API سحابية. للبودكاست يذكر المشروع من متحدث إلى أربعة بملفات مخصصة؛ ومحليًا يلزم خادم صوت إلى جانب Ollama.",
        "bullets": [
          "رخصة MIT، الاستضافة الذاتية مجانية؛ والمزوّدون السحابيون يحاسبونك مباشرة.",
          "يعمل عبر Docker Compose على macOS وWindows وLinux.",
          "لا توجد كلمة مرور افتراضيًا، فاحمِه في الشبكات المشتركة."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Open Notebook",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "إعداد النموذج المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "إعداد Open Notebook",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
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
            "text": "Open Notebook دفتر بحث مفتوح المصدر ومستضاف ذاتيًا على غرار Google NotebookLM."
          },
          {
            "type": "plain-terms",
            "text": "تجمع المصادر في دفاتر وتحادثها وتحصل على إجابات تذكر مصدرها، ويمكنك تحويل الملاحظات إلى بودكاست مسموع."
          }
        ],
        "items": [
          "يقرأ ملفات PDF والفيديو والصوت وصفحات الويب ومستندات Office.",
          "يتصل بأكثر من 20 مزوّدًا، منهم Ollama وLM Studio وأي خادم متوافق مع OpenAI.",
          "يدعم البودكاست من متحدث إلى أربعة، وتتوفر واجهة REST ووثائق MCP.",
          "صدر الإصدار 1.16.0 في 29 نوفمبر 2026.",
          "تتوفر الواجهة بنحو 16 لغة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum تطبيق Open Notebook عمليًا. المعلومات من المستودع والوثائق والموقع، وقُرئت في 1 يناير 2027."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Open Notebook",
        "content": [
          "**نزّل ملف compose وعيّن مفتاح تشفير في `.env` ثم شغّل `docker compose up -d` وافتح `http://localhost:8502`.** بعدها أضف مزوّد نماذج داخل التطبيق من Models."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Open Notebook على GitHub](https://github.com/lfnovo/open-notebook)"
          },
          {
            "البند": "البدء المحلي السريع",
            "الرابط": "[التشغيل محليًا بالكامل](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "البند": "دليل الأمان",
            "الرابط": "[إعدادات الأمان](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "يلزم Docker Desktop (macOS وWindows) أو Docker Engine مع Compose (Linux)، فهو إعداد عبر الطرفية لا مثبّت بنقرتين. لا تضم GitHub Releases تطبيقًا للتنزيل. ولا توجد في الموقع صفحة سياسة خصوصية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Open Notebook"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Open Notebook": "1.16.0"
          },
          {
            "البند": "آخر تحديث",
            "Open Notebook": "29 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Open Notebook": "MIT"
          },
          {
            "البند": "المنصة",
            "Open Notebook": "Docker على macOS وLinux وWindows"
          },
          {
            "البند": "النماذج المحلية",
            "Open Notebook": "Ollama وLM Studio وخوادم متوافقة مع OpenAI"
          },
          {
            "البند": "السعر",
            "Open Notebook": "مجاني؛ المزوّدون السحابيون يحاسبونك"
          },
          {
            "البند": "المسؤول",
            "Open Notebook": "فرد، الدولة غير مذكورة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "ماذا يفعل Open Notebook",
        "content": [
          "**يحفظ Open Notebook المصادر والملاحظات والمحادثات في دفاتر ويجيب من المواد التي تضيفها.** تذكر الإجابات المصادر والملاحظات والاستنتاجات التي استندت إليها.",
          "ويقدّم تحويلات للمحتوى وبحثًا نصيًا وشعاعيًا وتوليد بودكاست بملفات متحدثين مخصصة.",
          "وهو ليس [AI Notebook](/ar/power-local-llm/ai-notebook-review)، وهو مشروع سطح مكتب منفصل يذكر أن Open Notebook ألهمه."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "إعداد نموذج محلي مع Ollama",
        "content": [
          "**شغّل Ollama بجانب Open Notebook وأضفه مزوّدًا داخل التطبيق.** تطلب الوثائق ذاكرة 8 جيجابايت أو أكثر، والنماذج الصغيرة بطيئة على المعالج. يغطي Ollama المحادثة والتضمين؛ أما الصوت المحلي للبودكاست فيحتاج خادم صوت منفصلًا متوافقًا مع OpenAI."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "المزوّد `Ollama`",
            "الغرض": "يُختار من Models دون مفتاح API"
          },
          {
            "الإعداد": "Base URL `http://ollama:11434`",
            "الغرض": "اسم الخدمة لا localhost"
          },
          {
            "الإعداد": "نموذج اللغة `qwen3`",
            "الغرض": "إجابات المحادثة، نحو 5 جيجابايت"
          },
          {
            "الإعداد": "نموذج التضمين `nomic-embed-text`",
            "الغرض": "البحث في مصادرك"
          },
          {
            "الإعداد": "`Auto-assign Defaults`",
            "الغرض": "يعيّن النماذج الافتراضية"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Open Notebook",
        "content": [
          "**المسار المحلي يشغّل Open Notebook وOllama معًا في Docker.**"
        ],
        "numberedItems": [
          "ثبّت Docker Desktop ‏(macOS وWindows) أو Docker Engine مع Compose ‏(Linux).",
          "نزّل docker-compose.yml من [المستودع](https://github.com/lfnovo/open-notebook) واضبط OPEN_NOTEBOOK_ENCRYPTION_KEY بسرّ عشوائي طويل في ملف ‎.env.",
          "أضف خدمة Ollama في docker-compose.override.yml ثم شغّل docker compose up -d ‏([البدء المحلي](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)).",
          "نزّل نموذج دردشة ونموذج تضمين، مثل qwen3 وnomic-embed-text.",
          "افتح http://localhost:8502 وأضف Ollama بعنوان http://ollama:11434 ثم اختر Auto-assign Defaults."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "متطلبات العتاد",
        "items": [
          "8 GB من RAM على الأقل وبضعة GB للنماذج، وفق دليل البدء المحلي.",
          "تعمل النماذج المحلية على CPU ما لم تُعدّ وصول GPU، فالنماذج الصغيرة أبطأ من السحابية.",
          "للأجهزة الأضعف تقترح الوثائق llama3.2 ‏(نحو 2 GB) أو gemma3:1b."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**دردشة بحثية:** أضف ملفات PDF أو صفحات أو مقاطع فيديو إلى دفتر واسأل مع إجابات موثقة.",
          "**ملخص صوتي:** حوّل الملاحظات إلى بودكاست بمتحدث حتى أربعة.",
          "**الأتمتة:** تعامل مع الدفاتر عبر REST API أو تكامل MCP."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام localhost لـ Ollama:** داخل الحاوية يجب أن يكون http://ollama:11434.",
          "**عدم تنزيل النماذج:** لا يُنزَّل شيء تلقائيًا؛ يلزم نموذج دردشة ونموذج تضمين.",
          "**ترك المنافذ مفتوحة في شبكة مشتركة:** اربطها بـ 127.0.0.1 أو اضبط OPEN_NOTEBOOK_PASSWORD.",
          "**توقع أصوات محلية من Ollama:** لا يوفر نماذج صوتية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تُبقي الاستضافة الذاتية بياناتك على خادمك؛ ومكان تشغيل النموذج يحدد ما يغادره.**"
        ],
        "items": [
          "مع النماذج المحلية يقول README إن شيئًا لا يغادر جهازك؛ أما المزوّدون السحابيون فيتلقون النص المرسل إليهم.",
          "يفتح الإعداد المرفق منفذي الويب وAPI على كل واجهات الشبكة بلا كلمة مرور؛ وتنصح الوثائق بالربط بـ localhost أو تعيين كلمة مرور.",
          "تُشفَّر مفاتيح المزوّدين بمفتاح تعيّنه أنت؛ والقيمة الاحتياطية المرفقة نص بديل علني يجب استبداله.",
          "تصف الوثائق الحماية المدمجة بأنها أساسية: كلمة مرور مشتركة واحدة وبلا حسابات مستخدمين.",
          "لا يذكر الموقع شركة ولا سياسة خصوصية ولا بيانات قانونية؛ وبخلاف README لم يُعثر على إفادة من المطوّر عن معالجة البيانات."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebook مقارنة بالبدائل",
        "content": [
          "هذه الأدوات تجيب أيضًا عن أسئلة حول مستنداتك."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Open Notebook",
            "اخترها إذا": "تريد دفترًا مستضافًا ذاتيًا مع بودكاست وAPI",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[AI Notebook](/ar/power-local-llm/ai-notebook-review)",
            "اخترها إذا": "تريد تطبيقًا أصليًا لـ Mac أو Windows",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[SurfSense](/ar/power-local-llm/surfsense-review)",
            "اخترها إذا": "تريد مساحة سطح مكتب بأسلوب NotebookLM",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها إذا": "تريد تطبيق سطح مكتب للدردشة مع الملفات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[DocsGPT](/ar/power-local-llm/docsgpt-review)",
            "اخترها إذا": "تريد وكلاء ومنشئ مسارات عمل مرئيًا",
            "السعر": "الاستضافة الذاتية مجانية"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Open Notebook مجاني؟",
            "a": "الشيفرة برخصة MIT والاستضافة الذاتية مجانية. لا تدفع إلا إذا اخترت مزوّدًا سحابيًا."
          },
          {
            "q": "هل له تطبيق لسطح المكتب؟",
            "a": "لم يُعثر على تطبيق لسطح المكتب. يُفتح في المتصفح على الجهاز أو الخادم الذي يعمل عليه Docker."
          },
          {
            "q": "هل يمكن إنتاج البودكاست محليًا؟",
            "a": "تصف الوثائق خوادم صوت محلية تُضاف مزوّدًا متوافقًا مع OpenAI، لأن Ollama لا يقدّم نماذج صوت."
          },
          {
            "q": "هل توجد نسخة مستضافة؟",
            "a": "لم يُعثر على خطة مستضافة في الموقع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Open Notebook من يريد دفترًا بأسلوب NotebookLM على خادمه مع حرية اختيار نماذج محلية أو سحابية ويرتاح لاستخدام Docker.",
          "التحفظات: الإعداد يحتاج طرفية، والمنافذ الافتراضية مفتوحة للشبكة بلا كلمة مرور، ولا تُذكر شركة ولا سياسة خصوصية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/lfnovo/open-notebook) — الميزات والرخصة والبدء السريع.",
          "[البدء المحلي السريع](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — الإعداد المحلي مع Ollama.",
          "[دليل الأمان](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — كلمة المرور والتشفير والتحصين.",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — الإصدار 1.16.0.",
          "[الموقع](https://www.open-notebook.ai) — نظرة عامة ورؤية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — مقارنة خيارات الدردشة مع المستندات.",
          "[دليل تطبيقات الذكاء المحلي](/ar/directory) — المزيد من أدوات الذكاء المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Overview & Reference",
    "heroImage": "/images/open-notebook-review-hero-ko.webp",
    "title": "Open Notebook 리뷰: 팟캐스트 NotebookLM 대안",
    "seoTitle": "Open Notebook 리뷰: 오픈소스 NotebookLM 팟캐스트",
    "intro": "Open Notebook은 추가한 자료를 바탕으로 출처가 달린 답변을 주고 노트를 팟캐스트로 만들 수 있는 오픈소스 리서치 노트북입니다. Docker로 직접 호스팅하며 로컬 또는 클라우드 모델을 고릅니다. 설치, 로컬 모델, 외부로 나가는 데이터, 비교 대상을 다룹니다.",
    "metaDescription": "Open Notebook 리뷰: 무료 MIT 라이선스 NotebookLM형 앱으로 출처가 달린 답변과 최대 4인 팟캐스트를 제공합니다. Ollama 로컬 설치 안내.",
    "twitterDescription": "Open Notebook 리뷰: 직접 호스팅하며 출처 답변과 최대 4인 팟캐스트를 만듭니다. 로컬 또는 클라우드 모델 사용.",
    "audience": "NotebookLM 같은 노트북을 자기 서버에서 쓰고 싶고 Docker와 터미널을 다룰 수 있는 연구자와 셀프 호스팅 사용자용입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "open notebook review",
    "targetKeywords": [
      "open notebook 리뷰",
      "open notebook ollama",
      "notebooklm 대안 셀프호스팅",
      "오픈소스 notebooklm",
      "로컬 AI 리서치 노트북"
    ],
    "current_models_mentioned": [
      "qwen3",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**프로젝트에 따르면 Open Notebook은 내 자료를 1~4명 화자의 팟캐스트로 만들고 출처와 함께 답하며, 직접 호스팅하는 서버에서 동작합니다.** 모델은 Ollama, LM Studio, 클라우드 중에서 고릅니다. 문서가 로컬에 남는 것은 로컬 엔진을 쓸 때뿐입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Open Notebook은 완전히 로컬로 실행되나요?",
        "answer": "가능합니다. 클라우드 제공업체 대신 Ollama, LM Studio 또는 다른 OpenAI 호환 서버를 연결하면 되며, 문서에는 클라우드 API 키가 필요 없는 구성이 설명되어 있습니다. 팟캐스트는 1~4명의 화자 프로필을 지원하며, 로컬에서 만들려면 Ollama 외에 음성 서버가 필요합니다.",
        "bullets": [
          "MIT 라이선스, 자체 호스팅은 무료이며 클라우드 요금은 제공업체가 직접 청구합니다.",
          "macOS, Windows, Linux에서 Docker Compose로 실행됩니다.",
          "기본값에는 비밀번호가 없으므로 공유 네트워크에서는 보호가 필요합니다."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Open Notebook 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-open-notebook"
      },
      {
        "label": "로컬 모델 설정",
        "anchor": "local-setup"
      },
      {
        "label": "Open Notebook 설치하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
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
            "text": "Open Notebook은 Google NotebookLM과 비슷한 오픈소스 자체 호스팅 리서치 노트북입니다."
          },
          {
            "type": "plain-terms",
            "text": "노트북에 자료를 모아 대화하고, 출처가 표시된 답을 받고, 노트를 음성 팟캐스트로 바꿀 수 있습니다."
          }
        ],
        "items": [
          "PDF, 동영상, 오디오, 웹 페이지, Office 문서를 읽습니다.",
          "Ollama, LM Studio, 모든 OpenAI 호환 서버를 포함해 20개 이상의 제공업체에 연결됩니다.",
          "팟캐스트는 1~4명의 화자를 지원하며 REST API와 MCP 문서도 있습니다.",
          "버전 1.16.0은 2026년 11월 29일에 출시되었습니다.",
          "인터페이스는 약 16개 언어로 제공됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Open Notebook을 직접 테스트하지 않았습니다. 내용은 저장소, 문서, 웹사이트를 2027년 1월 1일에 확인한 것입니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Open Notebook 받기",
        "content": [
          "**compose 파일을 받아 `.env`에 암호화 키를 설정하고 `docker compose up -d`를 실행한 뒤 `http://localhost:8502`를 엽니다.** 이후 앱의 Models에서 모델 제공업체를 추가합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[open-notebook.ai](https://www.open-notebook.ai)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Open Notebook](https://github.com/lfnovo/open-notebook)"
          },
          {
            "항목": "로컬 빠른 시작",
            "링크": "[완전 로컬로 실행](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)"
          },
          {
            "항목": "보안 가이드",
            "링크": "[보안 설정](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub Releases](https://github.com/lfnovo/open-notebook/releases)"
          }
        ],
        "note": "Docker Desktop(macOS, Windows) 또는 Compose가 포함된 Docker Engine(Linux)이 필요해 더블클릭 설치 프로그램이 아니라 터미널 설정입니다. GitHub Releases에는 내려받을 앱이 없습니다. 웹사이트에는 개인정보 처리방침 페이지가 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Open Notebook"
        ],
        "rows": [
          {
            "항목": "버전",
            "Open Notebook": "1.16.0"
          },
          {
            "항목": "최근 업데이트",
            "Open Notebook": "2026년 12월 29일"
          },
          {
            "항목": "라이선스",
            "Open Notebook": "MIT"
          },
          {
            "항목": "플랫폼",
            "Open Notebook": "Docker(macOS, Linux, Windows)"
          },
          {
            "항목": "로컬 모델",
            "Open Notebook": "Ollama, LM Studio, OpenAI 호환 서버"
          },
          {
            "항목": "가격",
            "Open Notebook": "무료, 클라우드는 별도 청구"
          },
          {
            "항목": "운영자",
            "Open Notebook": "개인, 국가 미표기"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-open-notebook",
        "title": "Open Notebook의 주요 기능",
        "content": [
          "**Open Notebook은 자료, 노트, 대화를 노트북에 모아 두고 추가한 자료를 바탕으로 답합니다.** 답변에는 사용한 자료, 노트, 인사이트의 출처가 표시됩니다.",
          "콘텐츠 변환, 전문 검색과 벡터 검색, 화자 프로필을 지정하는 팟캐스트 생성도 제공합니다.",
          "Open Notebook에서 영감을 받았다고 밝힌 별도 데스크톱 프로젝트인 [AI Notebook](/ko/power-local-llm/ai-notebook-review)과는 다릅니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollama로 로컬 모델 설정",
        "content": [
          "**Open Notebook 옆에서 Ollama를 실행하고 앱에서 제공업체로 추가합니다.** 문서는 RAM 8 GB 이상을 요구하며 작은 모델도 CPU에서는 느립니다. Ollama는 채팅과 임베딩을 담당하고, 팟캐스트용 로컬 음성에는 OpenAI 호환 음성 서버가 따로 필요합니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "제공업체 `Ollama`",
            "용도": "Models에서 선택, API 키 불필요"
          },
          {
            "설정": "Base URL `http://ollama:11434`",
            "용도": "서비스 이름, localhost 아님"
          },
          {
            "설정": "언어 모델 `qwen3`",
            "용도": "채팅 답변, 약 5 GB"
          },
          {
            "설정": "임베딩 모델 `nomic-embed-text`",
            "용도": "자료 검색용"
          },
          {
            "설정": "`Auto-assign Defaults`",
            "용도": "기본 모델 자동 지정"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Open Notebook 설치하기",
        "content": [
          "**로컬 구성은 Docker에서 Open Notebook과 Ollama를 함께 실행합니다.**"
        ],
        "numberedItems": [
          "Docker Desktop(macOS, Windows) 또는 Compose가 포함된 Docker Engine(Linux)을 설치합니다.",
          "[저장소](https://github.com/lfnovo/open-notebook)에서 docker-compose.yml을 받고 .env 파일의 OPEN_NOTEBOOK_ENCRYPTION_KEY에 긴 임의 값을 넣습니다.",
          "docker-compose.override.yml에 Ollama 서비스를 추가하고 docker compose up -d를 실행합니다([로컬 빠른 시작](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md)).",
          "qwen3와 nomic-embed-text처럼 채팅 모델과 임베딩 모델을 내려받습니다.",
          "http://localhost:8502를 열고 기본 URL http://ollama:11434로 Ollama를 추가한 뒤 Auto-assign Defaults를 누릅니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어 요구 사항",
        "items": [
          "로컬 빠른 시작에 따르면 RAM 8GB 이상과 모델용 수 GB의 디스크가 필요합니다.",
          "GPU를 설정하지 않으면 로컬 모델은 CPU에서 돌아 작은 모델도 클라우드보다 느립니다.",
          "사양이 낮은 PC에는 llama3.2(약 2GB)나 gemma3:1b를 안내합니다."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "items": [
          "**리서치 채팅:** PDF, 웹페이지, 영상을 노트북에 넣고 출처가 달린 답을 받습니다.",
          "**오디오 브리핑:** 노트를 1~4명 화자의 팟캐스트로 만듭니다.",
          "**자동화:** REST API나 MCP 연동으로 노트북을 다룹니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**Ollama 주소에 localhost 사용:** 컨테이너 안에서는 http://ollama:11434를 써야 합니다.",
          "**모델을 받지 않음:** 자동으로 받지 않으며 채팅과 임베딩 모델이 필요합니다.",
          "**공유 네트워크에 포트 개방:** 127.0.0.1에 바인딩하거나 OPEN_NOTEBOOK_PASSWORD를 설정하세요.",
          "**Ollama 로컬 음성 기대:** 음성 모델이 없습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**자체 호스팅은 데이터를 내 서버에 두지만, 외부로 나가는 범위는 모델이 어디서 실행되는지에 달려 있습니다.**"
        ],
        "items": [
          "로컬 모델을 쓰면 아무것도 기기를 벗어나지 않는다고 README는 밝힙니다. 클라우드 제공업체는 전송된 텍스트를 받습니다.",
          "기본 구성은 웹과 API 포트를 비밀번호 없이 모든 네트워크 인터페이스에 공개하며, 문서는 localhost로 제한하거나 비밀번호를 설정하라고 안내합니다.",
          "제공업체 키는 사용자가 정한 키로 암호화되며, 기본 포함된 대체값은 공개된 자리표시자이므로 교체해야 합니다.",
          "문서는 내장 보호를 기본적인 수준이라고 설명합니다. 공유 비밀번호 하나뿐이고 사용자 계정은 없습니다.",
          "웹사이트에는 회사, 개인정보 처리방침, 운영자 정보가 없고 README 외에 개발자의 데이터 처리 설명은 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Open Notebook과 대안 비교",
        "content": [
          "아래 도구도 내 문서를 바탕으로 질문에 답합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Open Notebook",
            "이럴 때 선택": "팟캐스트와 API가 있는 자체 호스팅 노트북이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[AI Notebook](/ko/power-local-llm/ai-notebook-review)",
            "이럴 때 선택": "Mac이나 Windows용 네이티브 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[SurfSense](/ko/power-local-llm/surfsense-review)",
            "이럴 때 선택": "NotebookLM 스타일의 데스크톱 작업 공간이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "파일과 대화하는 데스크톱 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[DocsGPT](/ko/power-local-llm/docsgpt-review)",
            "이럴 때 선택": "에이전트와 시각적 워크플로 빌더가 필요할 때",
            "가격": "자체 호스팅 무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Open Notebook은 무료인가요?",
            "a": "코드는 MIT 라이선스이며 자체 호스팅은 무료입니다. 클라우드 제공업체를 선택할 때만 그쪽 요금이 듭니다."
          },
          {
            "q": "데스크톱 앱이 있나요?",
            "a": "데스크톱 앱은 찾지 못했습니다. Docker가 실행되는 컴퓨터나 서버에서 브라우저로 엽니다."
          },
          {
            "q": "팟캐스트를 로컬에서 만들 수 있나요?",
            "a": "Ollama에는 음성 모델이 없어서, 문서는 로컬 음성 서버를 OpenAI 호환 제공업체로 추가하는 방법을 설명합니다."
          },
          {
            "q": "호스팅 버전이 있나요?",
            "a": "웹사이트에서 호스팅 요금제는 찾지 못했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Open Notebook은 NotebookLM 같은 노트북을 자기 서버에서 쓰고, 로컬 또는 클라우드 모델을 고르고 싶고, Docker가 부담스럽지 않은 사람에게 맞습니다.",
          "유의할 점은 설치에 터미널이 필요하고, 기본 포트가 비밀번호 없이 네트워크에 열려 있으며, 회사나 개인정보 처리방침이 명시되지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/lfnovo/open-notebook) — 기능, 라이선스, 빠른 시작.",
          "[로컬 빠른 시작](https://github.com/lfnovo/open-notebook/blob/main/docs/0-START-HERE/quick-start-local.md) — Ollama 로컬 설정.",
          "[보안 가이드](https://github.com/lfnovo/open-notebook/blob/main/docs/5-CONFIGURATION/security.md) — 비밀번호, 암호화, 보안 강화.",
          "[Releases](https://github.com/lfnovo/open-notebook/releases) — 버전 1.16.0.",
          "[웹사이트](https://www.open-notebook.ai) — 개요와 비전."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 문서 채팅 옵션 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
