// Kotaemon Review: self-hosted document chat (RAG) web UI with optional local models
// Slug: kotaemon-review
// Facts read 2026-12-21 from the repository (README, docs, flowsettings.py, releases, API). Not hands-on tested, no network capture.
// Stale-project warning is ON (last push 2026-07-14; latest release v0.12.0 on 2026-05-31); the banner is rendered from the tile.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-en.webp",
    "title": "Kotaemon Review: Open-Source Chat With Your Documents",
    "seoTitle": "Kotaemon Review: Self-Hosted Document Chat With Ollama",
    "intro": "Kotaemon is an open-source web interface for asking questions about your own documents, with citations. You run it yourself and choose a local model or a cloud API. This review covers installation, the local model route, what can leave your machine, the project's update status and alternatives.",
    "metaDescription": "Kotaemon is an Apache-2.0 web UI for document chat with citations. Install options, local setup with Ollama, data flow, update status and alternatives.",
    "twitterDescription": "Kotaemon review: self-hosted document chat with a local model option. Sources checked, not hands-on tested.",
    "audience": "People who want a self-hosted document chat with citations and can run an install script or Docker, and developers building their own RAG pipeline.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "kotaemon review",
      "kotaemon ollama",
      "kotaemon install",
      "self hosted chat with documents",
      "open source rag ui"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kotaemon is a self-hosted web app that answers questions from your documents and shows where each answer comes from.** It can use local models, but the first-run screen suggests a cloud provider, and the last repository update is dated 14 July 2026. This review relies on the repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Kotaemon run fully locally?",
        "answer": "The project says so: pick “Local LLM” on the first-setup screen and connect Ollama, or use a GGUF model through llama-cpp-python. Check the retrieval settings too, because the shipped configuration marks Cohere reranking as default.",
        "bullets": [
          "Apache-2.0 licence; cloud providers bill you directly if you use them.",
          "Windows, macOS and Linux run scripts, or Docker images for amd64 and arm64.",
          "Change the default admin / admin login after first sign-in."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Kotaemon",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-kotaemon"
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
            "text": "Kotaemon is an open-source tool for chatting with your documents in the browser."
          },
          {
            "type": "plain-terms",
            "text": "You upload files, ask questions and get answers with highlighted passages from the source file."
          }
        ],
        "items": [
          "Combines full-text and vector search with re-ranking, and warns when retrieved passages have low relevance.",
          "Multi-user login with private and public file collections.",
          "Offers question decomposition, ReAct and ReWOO agents and optional GraphRAG indexing.",
          "Version 0.12.0 was released on 31 May 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Kotaemon",
        "content": [
          "**For a script install, download `kotaemon-app.zip` from the latest release, unzip it and start the script for your system in the `scripts` folder.** On Windows that is a double-click on `run_windows.bat`; on macOS `run_macos.sh` is opened with Terminal; on Linux run `bash run_linux.sh`. The script downloads what it needs and opens the app in your browser."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Kotaemon documentation site](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "Item": "Source code",
            "Link": "[Kotaemon on GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "Item": "Download (v0.12.0)",
            "Link": "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "Item": "Local model guide",
            "Link": "[Set up local models](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "Item": "Online demo",
            "Link": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "The script is not a signed installer. The README recommends Docker instead (images `main-lite`, `main-full` and `main-ollama`, port 7860). The online demo runs on Hugging Face, not on your computer."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Kotaemon"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Kotaemon": "0.12.0 (31 May 2026)"
          },
          {
            "Attribute": "Last updated",
            "Kotaemon": "14 July 2026"
          },
          {
            "Attribute": "Licence",
            "Kotaemon": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Kotaemon": "Windows, macOS, Linux, Docker"
          },
          {
            "Attribute": "Local models",
            "Kotaemon": "Ollama, llama-cpp-python"
          },
          {
            "Attribute": "Price",
            "Kotaemon": "Free; cloud providers bill you"
          },
          {
            "Attribute": "Maintainer",
            "Kotaemon": "Cinnamon (cinnamon.ai, Tokyo)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "What Kotaemon Does",
        "content": [
          "**Kotaemon indexes your files and answers questions about them with citations shown in an in-browser PDF viewer.** It is built with Gradio and is also a framework for developers who want their own retrieval pipeline.",
          "The lite setup reads `.pdf`, `.html`, `.mhtml` and `.xlsx`. Other formats such as `.docx` need the Unstructured package, which the full Docker image includes.",
          "For scans, tables and figures you can choose Docling or PaddleOCR, which run locally, or the Azure and Adobe services, which are online."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Model Setup with Ollama",
        "content": [
          "**Install Ollama, pull a chat model and an embedding model, then select them in Kotaemon.** The documentation states no minimum hardware; it advises a model about 2 GB smaller than your available memory."
        ],
        "columns": [
          "Step",
          "What to do"
        ],
        "rows": [
          {
            "Step": "First setup",
            "What to do": "Choose “Local LLM”"
          },
          {
            "Step": "Models",
            "What to do": "`ollama pull` for chat and embeddings"
          },
          {
            "Step": "Form defaults",
            "What to do": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            "Step": "File collection",
            "What to do": "Set a local embedding model"
          },
          {
            "Step": "Retrieval settings",
            "What to do": "Local or disabled relevance scoring"
          },
          {
            "Step": "Docker",
            "What to do": "Use `host.docker.internal`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Your files are stored in the `ktem_app_data` folder of your installation; the models you select decide what is sent elsewhere.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The first-setup screen preselects the Cohere API and labels it recommended; the local option is a separate choice.",
          "The shipped configuration marks Cohere reranking as default, so review it if documents must not leave your machine.",
          "The app starts with the login `admin` / `admin`.",
          "The last commit on the main branch dates from 30 May 2026."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemon vs. Alternatives",
        "itemHeadings": true,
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
            "Tool": "Kotaemon",
            "Pick it when": "You want a configurable web UI with highlighted citations",
            "Price": "Free"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop app for chatting with files",
            "Price": "Free"
          },
          {
            "Tool": "[PrivateGPT](/power-local-llm/privategpt-review)",
            "Pick it when": "You want a private document Q&A setup",
            "Price": "Free"
          },
          {
            "Tool": "[Open Notebook](/power-local-llm/open-notebook-review)",
            "Pick it when": "You want a research notebook with podcasts",
            "Price": "Free"
          },
          {
            "Tool": "[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)",
            "Pick it when": "You want deep parsing of complex documents",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Kotaemon free?",
            "a": "The code is Apache-2.0 licensed. Costs arise only if you connect a paid cloud API."
          },
          {
            "q": "Is Kotaemon still maintained?",
            "a": "The repository shows no push since 14 July 2026. No statement ending the project appears in the README, so check the repository before relying on it."
          },
          {
            "q": "Does it need a graphics card?",
            "a": "The documentation names no GPU requirement. Speed with local models depends on your hardware."
          },
          {
            "q": "Is there a desktop app?",
            "a": "It is a web app: you open it in a browser on the computer or server that runs it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Kotaemon suits users who want document answers with visible citations in a self-hosted web interface and are willing to configure models themselves.",
          "The reservations: the last repository update is dated 14 July 2026, the suggested first-run provider is a cloud service, and the script install is not a signed installer."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — features, licence, Docker and source install.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — setup scripts and default login.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama and llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — default reranker and settings.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — version 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — maintainer address."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-de.webp",
    "title": "Kotaemon Test: Open-Source-Chat mit eigenen Dokumenten",
    "seoTitle": "Kotaemon Test: Dokumenten-Chat selbst hosten mit Ollama",
    "intro": "Kotaemon ist eine Open-Source-Weboberfläche, mit der Sie Fragen an eigene Dokumente stellen und Quellenangaben erhalten. Sie betreiben die App selbst und wählen ein lokales Modell oder eine Cloud-API. Dieser Test behandelt Installation, lokale Modelle, Datenfluss, Aktualisierungsstand und Alternativen.",
    "metaDescription": "Kotaemon ist eine Apache-2.0-Weboberfläche für Dokumenten-Chat mit Quellenangaben. Installation, Ollama-Setup, Datenfluss, Update-Stand, Alternativen.",
    "twitterDescription": "Kotaemon im Test: selbst gehosteter Dokumenten-Chat mit lokaler Modelloption. Quellen geprüft, nicht selbst getestet.",
    "audience": "Alle, die einen selbst gehosteten Dokumenten-Chat mit Quellenangaben wollen und ein Installationsskript oder Docker ausführen können, sowie Entwickler eigener RAG-Pipelines.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "kotaemon test",
      "kotaemon ollama",
      "kotaemon installieren",
      "dokumenten chat selbst hosten",
      "open source rag oberfläche"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kotaemon ist eine selbst gehostete Web-App, die Fragen aus Ihren Dokumenten beantwortet und zeigt, woher jede Antwort stammt.** Lokale Modelle sind möglich, doch die Ersteinrichtung schlägt einen Cloud-Anbieter vor, und das Repository wurde seit dem 14. Juli 2026 nicht aktualisiert. Dieser Test stützt sich auf das Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Kotaemon vollständig lokal?",
        "answer": "Laut Projekt ja: Wählen Sie bei der Ersteinrichtung „Local LLM“ und verbinden Sie Ollama, oder nutzen Sie ein GGUF-Modell über llama-cpp-python. Prüfen Sie auch die Retrieval-Einstellungen, denn die mitgelieferte Konfiguration setzt Cohere-Reranking als Standard.",
        "bullets": [
          "Apache-2.0-Lizenz; Cloud-Anbieter rechnen direkt mit Ihnen ab, falls Sie sie nutzen.",
          "Startskripte für Windows, macOS und Linux oder Docker-Images für amd64 und arm64.",
          "Ändern Sie nach der ersten Anmeldung das Standard-Login admin / admin."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Kotaemon holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-kotaemon"
      },
      {
        "label": "Lokale Modelle",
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
            "text": "Kotaemon ist ein Open-Source-Werkzeug, um im Browser mit eigenen Dokumenten zu chatten."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden Dateien hoch, stellen Fragen und erhalten Antworten mit markierten Stellen aus der Quelldatei."
          }
        ],
        "items": [
          "Kombiniert Volltext- und Vektorsuche mit Reranking und warnt, wenn gefundene Passagen wenig relevant sind.",
          "Mehrbenutzer-Login mit privaten und öffentlichen Dateisammlungen.",
          "Bietet Fragenzerlegung, ReAct- und ReWOO-Agenten sowie optionale GraphRAG-Indizierung.",
          "Version 0.12.0 erschien am 31. Mai 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Kotaemon holen",
        "content": [
          "**Für die Skript-Installation laden Sie `kotaemon-app.zip` aus dem neuesten Release, entpacken die Datei und starten das passende Skript im Ordner `scripts`.** Unter Windows genügt ein Doppelklick auf `run_windows.bat`; unter macOS wird `run_macos.sh` mit dem Terminal geöffnet; unter Linux führen Sie `bash run_linux.sh` aus. Das Skript lädt die nötigen Komponenten und öffnet die App im Browser."
        ],
        "columns": [
          "Element",
          "Link"
        ],
        "rows": [
          {
            "Element": "Website",
            "Link": "[Kotaemon-Dokumentation](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "Element": "Quellcode",
            "Link": "[Kotaemon auf GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "Element": "Download (v0.12.0)",
            "Link": "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "Element": "Anleitung für lokale Modelle",
            "Link": "[Lokale Modelle einrichten](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "Element": "Online-Demo",
            "Link": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "Das Skript ist kein signiertes Installationsprogramm. Die README empfiehlt stattdessen Docker (Images `main-lite`, `main-full` und `main-ollama`, Port 7860). Die Online-Demo läuft bei Hugging Face, nicht auf Ihrem Rechner."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Kotaemon"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Kotaemon": "0.12.0 (31. Mai 2026)"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Kotaemon": "14. Juli 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Kotaemon": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Kotaemon": "Windows, macOS, Linux, Docker"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Kotaemon": "Ollama, llama-cpp-python"
          },
          {
            "Merkmal": "Preis",
            "Kotaemon": "Kostenlos; Cloud-Anbieter berechnen"
          },
          {
            "Merkmal": "Betreuung",
            "Kotaemon": "Cinnamon (cinnamon.ai, Tokio)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "Was Kotaemon kann",
        "content": [
          "**Kotaemon indiziert Ihre Dateien und beantwortet Fragen dazu mit Quellenangaben in einem PDF-Betrachter im Browser.** Die App basiert auf Gradio und ist zugleich ein Framework für Entwickler eigener Retrieval-Pipelines.",
          "Die schlanke Variante liest `.pdf`, `.html`, `.mhtml` und `.xlsx`. Andere Formate wie `.docx` brauchen das Paket Unstructured, das im vollen Docker-Image enthalten ist.",
          "Für Scans, Tabellen und Abbildungen wählen Sie Docling oder PaddleOCR, die lokal laufen, oder die Online-Dienste von Azure und Adobe."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokale Modelle mit Ollama einrichten",
        "content": [
          "**Installieren Sie Ollama, laden Sie ein Chat- und ein Embedding-Modell und wählen Sie beide in Kotaemon aus.** Die Dokumentation nennt keine Mindesthardware; sie rät zu einem Modell, das etwa 2 GB kleiner ist als Ihr verfügbarer Arbeitsspeicher."
        ],
        "columns": [
          "Schritt",
          "Was zu tun ist"
        ],
        "rows": [
          {
            "Schritt": "Ersteinrichtung",
            "Was zu tun ist": "„Local LLM“ wählen"
          },
          {
            "Schritt": "Modelle",
            "Was zu tun ist": "`ollama pull` für Chat und Embeddings"
          },
          {
            "Schritt": "Vorbelegung",
            "Was zu tun ist": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            "Schritt": "Dateisammlung",
            "Was zu tun ist": "Lokales Embedding-Modell setzen"
          },
          {
            "Schritt": "Retrieval-Einstellungen",
            "Was zu tun ist": "Relevanzbewertung lokal oder aus"
          },
          {
            "Schritt": "Docker",
            "Was zu tun ist": "`host.docker.internal` verwenden"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Ihre Dateien liegen im Ordner `ktem_app_data` Ihrer Installation; die gewählten Modelle bestimmen, was nach außen geht.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Die Ersteinrichtung wählt die Cohere-API vor und nennt sie empfohlen; die lokale Option müssen Sie selbst wählen.",
          "Die mitgelieferte Konfiguration setzt Cohere-Reranking als Standard. Prüfen Sie das, wenn Dokumente Ihren Rechner nicht verlassen dürfen.",
          "Die App startet mit dem Login `admin` / `admin`.",
          "Der letzte Commit im Hauptzweig stammt vom 30. Mai 2026."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemon und Alternativen",
        "itemHeadings": true,
        "content": [
          "Auch diese Werkzeuge beantworten Fragen aus eigenen Dokumenten."
        ],
        "columns": [
          "Werkzeug",
          "Passend, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Kotaemon",
            "Passend, wenn": "Sie eine anpassbare Weboberfläche mit markierten Quellen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Passend, wenn": "Sie eine Desktop-App zum Chatten mit Dateien wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[PrivateGPT](/de/power-local-llm/privategpt-review)",
            "Passend, wenn": "Sie ein privates Frage-Antwort-System für Dokumente wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Open Notebook](/de/power-local-llm/open-notebook-review)",
            "Passend, wenn": "Sie ein Recherche-Notizbuch mit Podcasts wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[RAGFlow](/de/power-local-llm/ragflow-document-understanding-rag-review)",
            "Passend, wenn": "Sie komplexe Dokumente tief auswerten wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Kotaemon kostenlos?",
            "a": "Der Code steht unter Apache-2.0. Kosten entstehen nur, wenn Sie eine kostenpflichtige Cloud-API anbinden."
          },
          {
            "q": "Wird Kotaemon noch gepflegt?",
            "a": "Das Repository zeigt seit dem 14. Juli 2026 keinen Push. Die README enthält keine Einstellungsankündigung; prüfen Sie das Repository, bevor Sie sich darauf verlassen."
          },
          {
            "q": "Ist eine Grafikkarte nötig?",
            "a": "Die Dokumentation nennt keine GPU-Anforderung. Das Tempo lokaler Modelle hängt von Ihrer Hardware ab."
          },
          {
            "q": "Gibt es eine Desktop-App?",
            "a": "Es ist eine Web-App: Sie öffnen sie im Browser auf dem Rechner oder Server, auf dem sie läuft."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Kotaemon passt, wenn Sie Antworten aus Dokumenten mit sichtbaren Quellen in einer selbst gehosteten Oberfläche wollen und Modelle selbst konfigurieren.",
          "Die Vorbehalte: Das letzte Repository-Update stammt vom 14. Juli 2026, der vorgeschlagene Anbieter ist ein Cloud-Dienst, und die Skript-Installation ist nicht signiert."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — Funktionen, Lizenz, Docker und Installation aus dem Quellcode.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — Installationsskripte und Standard-Login.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama und llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — Standard-Reranker und Einstellungen.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — Version 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — Anschrift des Betreibers."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-es.webp",
    "title": "Kotaemon: chat de código abierto con tus documentos",
    "seoTitle": "Kotaemon: chat con documentos autoalojado y con Ollama",
    "intro": "Kotaemon es una interfaz web de código abierto para hacer preguntas sobre tus propios documentos, con citas. La ejecutas tú y eliges un modelo local o una API en la nube. Esta reseña cubre la instalación, los modelos locales, qué puede salir de tu equipo, el estado de las actualizaciones y las alternativas.",
    "metaDescription": "Kotaemon es una interfaz web Apache-2.0 para chatear con documentos con citas. Instalación, Ollama, flujo de datos, actualizaciones y alternativas.",
    "twitterDescription": "Reseña de Kotaemon: chat con documentos autoalojado con opción de modelo local. Fuentes revisadas, sin pruebas propias.",
    "audience": "Quienes quieren un chat con documentos autoalojado y con citas y pueden ejecutar un script o Docker, y desarrolladores que crean su propio flujo RAG.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "kotaemon reseña",
      "kotaemon ollama",
      "instalar kotaemon",
      "chat con documentos autoalojado",
      "interfaz rag código abierto"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kotaemon es una aplicación web autoalojada que responde preguntas a partir de tus documentos y muestra de dónde sale cada respuesta.** Admite modelos locales, pero la configuración inicial sugiere un proveedor en la nube y el repositorio no se actualiza desde el 14 de julio de 2026. Esta reseña se basa en el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Kotaemon funcionar totalmente en local?",
        "answer": "Según el proyecto, sí: elige «Local LLM» en la configuración inicial y conecta Ollama, o usa un modelo GGUF con llama-cpp-python. Revisa también los ajustes de recuperación, porque la configuración incluida marca el reordenamiento de Cohere como predeterminado.",
        "bullets": [
          "Licencia Apache-2.0; los proveedores en la nube te cobran directamente si los usas.",
          "Scripts para Windows, macOS y Linux, o imágenes Docker para amd64 y arm64.",
          "Cambia el acceso predeterminado admin / admin tras entrar por primera vez."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Kotaemon",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-kotaemon"
      },
      {
        "label": "Modelos locales",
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
        "label": "Preguntas",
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
            "text": "Kotaemon es una herramienta de código abierto para chatear con tus documentos desde el navegador."
          },
          {
            "type": "plain-terms",
            "text": "Subes archivos, preguntas y recibes respuestas con los pasajes del archivo original resaltados."
          }
        ],
        "items": [
          "Combina búsqueda de texto completo y vectorial con reordenamiento, y avisa si los pasajes recuperados son poco relevantes.",
          "Acceso multiusuario con colecciones de archivos privadas y públicas.",
          "Ofrece descomposición de preguntas, agentes ReAct y ReWOO e indexación GraphRAG opcional.",
          "La versión 0.12.0 se publicó el 31 de mayo de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Kotaemon",
        "content": [
          "**Para instalar con script, descarga `kotaemon-app.zip` de la última versión, descomprímelo e inicia el script de tu sistema en la carpeta `scripts`.** En Windows basta un doble clic en `run_windows.bat`; en macOS se abre `run_macos.sh` con Terminal; en Linux ejecuta `bash run_linux.sh`. El script descarga lo necesario y abre la aplicación en el navegador."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Documentación de Kotaemon](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Kotaemon en GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "Elemento": "Descarga (v0.12.0)",
            "Enlace": "[Versión v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "Elemento": "Guía de modelos locales",
            "Enlace": "[Configurar modelos locales](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "Elemento": "Demo en línea",
            "Enlace": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "El script no es un instalador firmado. El README recomienda usar Docker (imágenes `main-lite`, `main-full` y `main-ollama`, puerto 7860). La demo en línea se ejecuta en Hugging Face, no en tu ordenador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Kotaemon"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Kotaemon": "0.12.0 (31 de mayo de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "Kotaemon": "14 de julio de 2026"
          },
          {
            "Atributo": "Licencia",
            "Kotaemon": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Kotaemon": "Windows, macOS, Linux, Docker"
          },
          {
            "Atributo": "Modelos locales",
            "Kotaemon": "Ollama, llama-cpp-python"
          },
          {
            "Atributo": "Precio",
            "Kotaemon": "Gratis; la nube se paga aparte"
          },
          {
            "Atributo": "Responsable",
            "Kotaemon": "Cinnamon (cinnamon.ai, Tokio)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "Qué hace Kotaemon",
        "content": [
          "**Kotaemon indexa tus archivos y responde preguntas sobre ellos con citas en un visor PDF del navegador.** Está construido con Gradio y es también un framework para quien quiera crear su propio flujo de recuperación.",
          "La instalación ligera lee `.pdf`, `.html`, `.mhtml` y `.xlsx`. Otros formatos como `.docx` requieren el paquete Unstructured, incluido en la imagen Docker completa.",
          "Para escaneos, tablas y figuras puedes elegir Docling o PaddleOCR, que funcionan en local, o los servicios en línea de Azure y Adobe."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos locales con Ollama",
        "content": [
          "**Instala Ollama, descarga un modelo de chat y uno de embeddings y selecciónalos en Kotaemon.** La documentación no indica hardware mínimo; aconseja un modelo unos 2 GB menor que la memoria disponible."
        ],
        "columns": [
          "Paso",
          "Qué hacer"
        ],
        "rows": [
          {
            "Paso": "Configuración inicial",
            "Qué hacer": "Elegir «Local LLM»"
          },
          {
            "Paso": "Modelos",
            "Qué hacer": "`ollama pull` para chat y embeddings"
          },
          {
            "Paso": "Valores del formulario",
            "Qué hacer": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            "Paso": "Colección de archivos",
            "Qué hacer": "Fijar un embedding local"
          },
          {
            "Paso": "Ajustes de recuperación",
            "Qué hacer": "Puntuación local o desactivada"
          },
          {
            "Paso": "Docker",
            "Qué hacer": "Usar `host.docker.internal`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Tus archivos se guardan en la carpeta `ktem_app_data` de tu instalación; los modelos que elijas deciden qué se envía fuera.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La configuración inicial preselecciona la API de Cohere como recomendada; la opción local hay que elegirla aparte.",
          "La configuración incluida marca el reordenamiento de Cohere como predeterminado: revísala si los documentos no deben salir de tu equipo.",
          "La aplicación arranca con el acceso `admin` / `admin`.",
          "El último commit de la rama principal es del 30 de mayo de 2026."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemon frente a alternativas",
        "itemHeadings": true,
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
            "Herramienta": "Kotaemon",
            "Elígela si": "Quieres una interfaz web configurable con citas resaltadas",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres una app de escritorio para chatear con archivos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[PrivateGPT](/es/power-local-llm/privategpt-review)",
            "Elígela si": "Quieres un sistema privado de preguntas sobre documentos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Open Notebook](/es/power-local-llm/open-notebook-review)",
            "Elígela si": "Quieres un cuaderno de investigación con pódcasts",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review)",
            "Elígela si": "Quieres analizar a fondo documentos complejos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Kotaemon es gratis?",
            "a": "El código tiene licencia Apache-2.0. Solo hay costes si conectas una API en la nube de pago."
          },
          {
            "q": "¿Sigue mantenido Kotaemon?",
            "a": "El repositorio no registra ningún push desde el 14 de julio de 2026. El README no anuncia el fin del proyecto; revisa el repositorio antes de depender de él."
          },
          {
            "q": "¿Necesita tarjeta gráfica?",
            "a": "La documentación no indica ningún requisito de GPU. La velocidad con modelos locales depende de tu hardware."
          },
          {
            "q": "¿Hay app de escritorio?",
            "a": "Es una aplicación web: la abres en el navegador en el equipo o servidor donde se ejecuta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Kotaemon encaja si quieres respuestas sobre documentos con citas visibles en una interfaz autoalojada y configurar tú los modelos.",
          "Las reservas: la última actualización del repositorio es del 14 de julio de 2026, el proveedor sugerido al inicio es un servicio en la nube y el script no es un instalador firmado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — funciones, licencia, Docker e instalación desde código.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — scripts de instalación y acceso predeterminado.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama y llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — reordenador predeterminado y ajustes.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — versión 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — dirección del responsable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — comparación de opciones para chatear con documentos.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-fr.webp",
    "title": "Kotaemon : discuter avec vos documents en open source",
    "seoTitle": "Kotaemon : chat documentaire auto-hébergé avec Ollama",
    "intro": "Kotaemon est une interface web open source qui répond à des questions sur vos propres documents, avec des citations. Vous l’exécutez vous-même et choisissez un modèle local ou une API cloud. Cet article couvre l’installation, les modèles locaux, les données qui peuvent sortir, le suivi du projet et les alternatives.",
    "metaDescription": "Kotaemon est une interface web Apache-2.0 pour discuter avec vos documents, avec citations. Installation, Ollama, données, mises à jour, alternatives.",
    "twitterDescription": "Kotaemon : chat documentaire auto-hébergé avec option de modèle local. Sources vérifiées, non testé en pratique.",
    "audience": "Les personnes qui veulent un chat documentaire auto-hébergé avec citations et savent lancer un script ou Docker, ainsi que les développeurs de pipelines RAG.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "kotaemon avis",
      "kotaemon ollama",
      "installer kotaemon",
      "chat documents auto-hébergé",
      "interface rag open source"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kotaemon est une application web auto-hébergée qui répond à partir de vos documents et montre d’où vient chaque réponse.** Elle accepte des modèles locaux, mais l’écran de premier lancement propose un fournisseur cloud, et le dépôt n’a pas été mis à jour depuis le 14 juillet 2026. Cet article s’appuie sur le dépôt, pas sur des tests pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Kotaemon peut-il fonctionner entièrement en local ?",
        "answer": "D’après le projet, oui : choisissez « Local LLM » au premier lancement et connectez Ollama, ou utilisez un modèle GGUF via llama-cpp-python. Vérifiez aussi les réglages de recherche, car la configuration fournie définit le reclassement Cohere par défaut.",
        "bullets": [
          "Licence Apache-2.0 ; les fournisseurs cloud vous facturent directement si vous les utilisez.",
          "Scripts pour Windows, macOS et Linux, ou images Docker pour amd64 et arm64.",
          "Changez l’identifiant par défaut admin / admin dès la première connexion."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Kotaemon",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-kotaemon"
      },
      {
        "label": "Modèles locaux",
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
            "text": "Kotaemon est un outil open source pour discuter avec vos documents dans le navigateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous importez des fichiers, posez des questions et recevez des réponses avec les passages sources surlignés."
          }
        ],
        "items": [
          "Associe recherche plein texte et vectorielle avec reclassement, et signale les passages peu pertinents.",
          "Connexion multi-utilisateur avec collections de fichiers privées et publiques.",
          "Propose la décomposition de questions, des agents ReAct et ReWOO et une indexation GraphRAG en option.",
          "La version 0.12.0 est sortie le 31 mai 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Kotaemon",
        "content": [
          "**Pour l’installation par script, téléchargez `kotaemon-app.zip` depuis la dernière version, décompressez-le et lancez le script de votre système dans le dossier `scripts`.** Sous Windows, double-cliquez sur `run_windows.bat` ; sous macOS, ouvrez `run_macos.sh` avec Terminal ; sous Linux, lancez `bash run_linux.sh`. Le script télécharge le nécessaire puis ouvre l’application dans le navigateur."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Documentation Kotaemon](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Kotaemon sur GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "Élément": "Téléchargement (v0.12.0)",
            "Lien": "[Version v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "Élément": "Guide des modèles locaux",
            "Lien": "[Configurer des modèles locaux](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "Élément": "Démo en ligne",
            "Lien": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "Le script n’est pas un installateur signé. Le README recommande plutôt Docker (images `main-lite`, `main-full` et `main-ollama`, port 7860). La démo en ligne tourne sur Hugging Face, pas sur votre ordinateur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Kotaemon"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Kotaemon": "0.12.0 (31 mai 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Kotaemon": "14 juillet 2026"
          },
          {
            "Critère": "Licence",
            "Kotaemon": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Kotaemon": "Windows, macOS, Linux, Docker"
          },
          {
            "Critère": "Modèles locaux",
            "Kotaemon": "Ollama, llama-cpp-python"
          },
          {
            "Critère": "Prix",
            "Kotaemon": "Gratuit ; cloud facturé à part"
          },
          {
            "Critère": "Mainteneur",
            "Kotaemon": "Cinnamon (cinnamon.ai, Tokyo)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "Ce que fait Kotaemon",
        "content": [
          "**Kotaemon indexe vos fichiers et répond aux questions avec des citations affichées dans une visionneuse PDF du navigateur.** Construit avec Gradio, c’est aussi un framework pour créer son propre pipeline de recherche.",
          "L’installation légère lit les `.pdf`, `.html`, `.mhtml` et `.xlsx`. D’autres formats comme `.docx` demandent le paquet Unstructured, inclus dans l’image Docker complète.",
          "Pour les scans, tableaux et figures, vous pouvez choisir Docling ou PaddleOCR, exécutés en local, ou les services en ligne d’Azure et d’Adobe."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles locaux avec Ollama",
        "content": [
          "**Installez Ollama, téléchargez un modèle de discussion et un modèle d’embeddings, puis sélectionnez-les dans Kotaemon.** La documentation n’indique aucun matériel minimal ; elle conseille un modèle environ 2 Go plus petit que la mémoire disponible."
        ],
        "columns": [
          "Étape",
          "Action"
        ],
        "rows": [
          {
            "Étape": "Premier lancement",
            "Action": "Choisir « Local LLM »"
          },
          {
            "Étape": "Modèles",
            "Action": "`ollama pull` pour chat et embeddings"
          },
          {
            "Étape": "Valeurs proposées",
            "Action": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            "Étape": "Collection de fichiers",
            "Action": "Définir un embedding local"
          },
          {
            "Étape": "Réglages de recherche",
            "Action": "Notation locale ou désactivée"
          },
          {
            "Étape": "Docker",
            "Action": "Utiliser `host.docker.internal`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Vos fichiers sont stockés dans le dossier `ktem_app_data` de votre installation ; les modèles choisis déterminent ce qui est envoyé ailleurs.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "L’écran de premier lancement présélectionne l’API Cohere, marquée comme recommandée ; l’option locale doit être choisie.",
          "La configuration fournie définit le reclassement Cohere par défaut : vérifiez-la si vos documents ne doivent pas quitter la machine.",
          "L’application démarre avec l’identifiant `admin` / `admin`.",
          "Le dernier commit de la branche principale date du 30 mai 2026."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemon face aux alternatives",
        "itemHeadings": true,
        "content": [
          "Ces outils répondent aussi à des questions sur vos documents."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Kotaemon",
            "À choisir si": "Vous voulez une interface web configurable avec citations surlignées",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez une application de bureau pour discuter avec des fichiers",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[PrivateGPT](/fr/power-local-llm/privategpt-review)",
            "À choisir si": "Vous voulez un système privé de questions-réponses documentaire",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Open Notebook](/fr/power-local-llm/open-notebook-review)",
            "À choisir si": "Vous voulez un carnet de recherche avec podcasts",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review)",
            "À choisir si": "Vous voulez analyser en profondeur des documents complexes",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Kotaemon est-il gratuit ?",
            "a": "Le code est sous licence Apache-2.0. Des coûts n’apparaissent que si vous connectez une API cloud payante."
          },
          {
            "q": "Kotaemon est-il encore maintenu ?",
            "a": "Le dépôt ne montre aucun push depuis le 14 juillet 2026. Le README n’annonce pas l’arrêt du projet ; vérifiez le dépôt avant d’en dépendre."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "La documentation n’exige aucun GPU. La vitesse des modèles locaux dépend de votre matériel."
          },
          {
            "q": "Existe-t-il une application de bureau ?",
            "a": "C’est une application web : on l’ouvre dans le navigateur sur la machine ou le serveur qui l’exécute."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Kotaemon convient si vous voulez des réponses sur vos documents avec citations visibles dans une interface auto-hébergée et configurer les modèles vous-même.",
          "Les réserves : la dernière mise à jour du dépôt date du 14 juillet 2026, le fournisseur proposé au départ est un service cloud et le script n’est pas un installateur signé."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — fonctions, licence, Docker et installation depuis le code.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — scripts d’installation et identifiant par défaut.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama et llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — reclasseur par défaut et réglages.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — version 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — adresse du mainteneur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — les options de chat documentaire comparées.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-ja.webp",
    "title": "Kotaemonレビュー：文書と会話するオープンソースRAG",
    "seoTitle": "Kotaemonレビュー：Ollama対応の自前運用文書チャット",
    "intro": "Kotaemonは、自分の文書に質問すると出典付きで回答するオープンソースのWebインターフェースです。自分で動かし、ローカルモデルかクラウドAPIを選びます。本記事では導入方法、ローカルモデルの設定、外部に送られうるデータ、更新状況、代替ツールを扱います。",
    "metaDescription": "KotaemonはApache-2.0の出典付き文書チャットWeb UIです。導入方法、Ollamaでのローカル設定、データの流れ、更新状況、代替ツールをまとめます。",
    "twitterDescription": "Kotaemonレビュー：ローカルモデルも選べる自前運用の文書チャット。資料を確認、実機テストは未実施。",
    "audience": "出典付きの文書チャットを自前で運用したく、インストールスクリプトかDockerを実行できる方や、独自のRAGパイプラインを作る開発者向け。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "kotaemon レビュー",
      "kotaemon ollama",
      "kotaemon インストール",
      "文書チャット ローカル",
      "オープンソース RAG"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kotaemonは、自分の文書をもとに回答し、根拠の箇所を示す自前運用のWebアプリです。** ローカルモデルも使えますが、初回設定画面はクラウド事業者を勧め、リポジトリは2026年7月14日以降更新されていません。本記事はリポジトリの情報に基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Kotaemonは完全にローカルで動きますか？",
        "answer": "プロジェクトによれば可能です。初回設定で「Local LLM」を選んでOllamaに接続するか、llama-cpp-python経由でGGUFモデルを使います。同梱設定ではCohereのリランキングが既定のため、検索設定も確認してください。",
        "bullets": [
          "Apache-2.0ライセンス。クラウドを使う場合は事業者から直接請求されます。",
          "Windows・macOS・Linux用の起動スクリプト、またはamd64・arm64向けDockerイメージ。",
          "初回ログイン後、既定の admin / admin を変更してください。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-kotaemon"
      },
      {
        "label": "ローカルモデル設定",
        "anchor": "local-setup"
      },
      {
        "label": "プライバシーと制限",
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
        "label": "評価",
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
            "text": "Kotaemonは、ブラウザで自分の文書と会話するためのオープンソースツールです。"
          },
          {
            "type": "plain-terms",
            "text": "ファイルを読み込んで質問すると、元の文書の該当箇所を強調表示した回答が返ります。"
          }
        ],
        "items": [
          "全文検索とベクトル検索にリランキングを組み合わせ、関連度が低い場合は警告します。",
          "複数ユーザーのログインと、非公開・公開のファイルコレクションに対応します。",
          "質問の分解、ReActとReWOOのエージェント、任意のGraphRAGインデックスを備えます。",
          "バージョン0.12.0は2026年5月31日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Kotaemonを入手する",
        "content": [
          "**スクリプトで導入するには、最新リリースの `kotaemon-app.zip` をダウンロードして展開し、`scripts` フォルダ内のOS別スクリプトを起動します。** Windowsは `run_windows.bat` をダブルクリック、macOSは `run_macos.sh` をターミナルで開き、Linuxは `bash run_linux.sh` を実行します。必要なものを取得してブラウザでアプリが開きます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[Kotaemonのドキュメント](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのKotaemon](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "項目": "ダウンロード（v0.12.0）",
            "リンク": "[リリース v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "項目": "ローカルモデル手順",
            "リンク": "[ローカルモデルの設定](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "項目": "オンラインデモ",
            "リンク": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "このスクリプトは署名付きインストーラーではありません。READMEはDockerを推奨しています（`main-lite`、`main-full`、`main-ollama`、ポート7860）。オンラインデモは手元ではなくHugging Face上で動きます。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Kotaemon"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Kotaemon": "0.12.0（2026年5月31日）"
          },
          {
            "項目": "最終更新",
            "Kotaemon": "2026年7月14日"
          },
          {
            "項目": "ライセンス",
            "Kotaemon": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Kotaemon": "Windows、macOS、Linux、Docker"
          },
          {
            "項目": "ローカルモデル",
            "Kotaemon": "Ollama、llama-cpp-python"
          },
          {
            "項目": "料金",
            "Kotaemon": "無料。クラウドは別途課金"
          },
          {
            "項目": "開発元",
            "Kotaemon": "Cinnamon（cinnamon.ai、東京）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "Kotaemonでできること",
        "content": [
          "**Kotaemonはファイルをインデックス化し、ブラウザ内のPDFビューアーで出典を示しながら質問に答えます。** Gradioで作られ、独自の検索パイプラインを作る開発者向けのフレームワークでもあります。",
          "軽量構成は `.pdf`、`.html`、`.mhtml`、`.xlsx` を読み込みます。`.docx` などはUnstructuredパッケージが必要で、フル版Dockerイメージに含まれます。",
          "スキャン、表、図には、ローカルで動くDoclingやPaddleOCR、またはオンラインのAzure・Adobeのサービスを選べます。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollamaでローカルモデルを設定する",
        "content": [
          "**Ollamaを入れ、チャット用と埋め込み用のモデルを取得して、Kotaemonで選びます。** ドキュメントに最低ハードウェアの記載はありません。空きメモリより約2 GB小さいモデルが勧められています。"
        ],
        "columns": [
          "手順",
          "操作"
        ],
        "rows": [
          {
            "手順": "初回設定",
            "操作": "「Local LLM」を選ぶ"
          },
          {
            "手順": "モデル",
            "操作": "`ollama pull` で2種類を取得"
          },
          {
            "手順": "入力欄の初期値",
            "操作": "`qwen2.5:7b`、`nomic-embed-text`"
          },
          {
            "手順": "ファイルコレクション",
            "操作": "ローカル埋め込みを指定"
          },
          {
            "手順": "検索設定",
            "操作": "関連度評価はローカルか無効"
          },
          {
            "手順": "Docker",
            "操作": "`host.docker.internal` を使う"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ファイルはインストール先の `ktem_app_data` に保存されます。外部に何が送られるかは選ぶモデル次第です。** PromptQuorumは通信を調査していません。"
        ],
        "items": [
          "初回設定ではCohere APIが推奨として選択済みで、ローカルは自分で選ぶ必要があります。",
          "同梱設定はCohereのリランキングが既定です。文書を外に出せない場合は見直してください。",
          "起動時のログインは `admin` / `admin` です。",
          "mainブランチの最後のコミットは2026年5月30日です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemonと代替ツール",
        "itemHeadings": true,
        "content": [
          "次のツールも自分の文書をもとに回答します。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Kotaemon",
            "向いている場合": "出典を強調表示する設定自由なWeb UIが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "ファイルと会話するデスクトップアプリが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[PrivateGPT](/ja/power-local-llm/privategpt-review)",
            "向いている場合": "非公開の文書Q&A環境が欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[Open Notebook](/ja/power-local-llm/open-notebook-review)",
            "向いている場合": "ポッドキャスト機能付きのノートが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[RAGFlow](/ja/power-local-llm/ragflow-document-understanding-rag-review)",
            "向いている場合": "複雑な文書を深く解析したい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Kotaemonは無料ですか？",
            "a": "コードはApache-2.0です。有料のクラウドAPIを接続する場合のみ費用がかかります。"
          },
          {
            "q": "Kotaemonは今も保守されていますか？",
            "a": "2026年7月14日以降、リポジトリへのプッシュはありません。READMEに終了の告知はないため、利用前にリポジトリを確認してください。"
          },
          {
            "q": "グラフィックカードは必要ですか？",
            "a": "ドキュメントにGPU要件の記載はありません。ローカルモデルの速度はハードウェアに左右されます。"
          },
          {
            "q": "デスクトップアプリはありますか？",
            "a": "Webアプリです。実行しているパソコンやサーバーにブラウザでアクセスします。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "Kotaemonは、出典が見える文書回答を自前運用の画面で使いたく、モデル設定を自分でできる人に向いています。",
          "懸念は、リポジトリの最終更新が2026年7月14日であること、初回に勧められる事業者がクラウドであること、スクリプトが署名付きインストーラーでないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — 機能、ライセンス、Docker、ソースからの導入。",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — 導入スクリプトと既定のログイン。",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollamaとllama-cpp-python。",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — 既定のリランカーと設定。",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — バージョン0.12.0。",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — 開発元の所在地。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-zh.webp",
    "title": "Kotaemon 评测：与自己文档对话的开源 RAG 工具",
    "seoTitle": "Kotaemon 评测：支持 Ollama 的自托管文档问答工具",
    "intro": "Kotaemon 是一个开源网页界面，可以向自己的文档提问并获得带引用的回答。你自行运行它，并选择本地模型或云端 API。本文介绍安装方式、本地模型配置、可能发送到外部的数据、项目更新状态以及替代工具。",
    "metaDescription": "Kotaemon 是采用 Apache-2.0 许可的文档问答网页界面，回答带引用。本文介绍安装方式、用 Ollama 做本地配置、数据流向、更新状态和替代工具，资料来自代码仓库。",
    "twitterDescription": "Kotaemon 评测：可选本地模型的自托管文档问答。已核对资料，未实机测试。",
    "audience": "希望自托管带引用的文档问答、能运行安装脚本或 Docker 的用户，以及搭建自有 RAG 流程的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "kotaemon 评测",
      "kotaemon ollama",
      "kotaemon 安装",
      "自托管文档问答",
      "开源 RAG 界面"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kotaemon 是一款自托管网页应用，根据你的文档回答问题，并标出每个答案的来源。** 它支持本地模型，但首次设置页面推荐的是云端服务商，且代码仓库自2026年7月14日起没有更新。本文依据代码仓库撰写，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Kotaemon 能完全在本地运行吗？",
        "answer": "项目说明可以：在首次设置中选择“Local LLM”并连接 Ollama，或通过 llama-cpp-python 使用 GGUF 模型。同时请检查检索设置，因为随附配置把 Cohere 重排序设为默认。",
        "bullets": [
          "Apache-2.0 许可；若使用云端服务商，由其直接向你收费。",
          "提供 Windows、macOS、Linux 启动脚本，以及 amd64 和 arm64 的 Docker 镜像。",
          "首次登录后请修改默认账号 admin / admin。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-kotaemon"
      },
      {
        "label": "本地模型配置",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
            "text": "Kotaemon 是一款在浏览器中与自己文档对话的开源工具。"
          },
          {
            "type": "plain-terms",
            "text": "上传文件、提出问题，得到的回答会高亮显示原文中的对应段落。"
          }
        ],
        "items": [
          "结合全文检索与向量检索并进行重排序，检索内容相关度低时会提示。",
          "支持多用户登录，以及私有和公开的文件集合。",
          "提供问题分解、ReAct 和 ReWOO 代理，以及可选的 GraphRAG 索引。",
          "0.12.0 版本于2026年5月31日发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Kotaemon",
        "content": [
          "**脚本安装方式：从最新版本下载 `kotaemon-app.zip`，解压后运行 `scripts` 文件夹中对应系统的脚本。** Windows 双击 `run_windows.bat`；macOS 用“终端”打开 `run_macos.sh`；Linux 执行 `bash run_linux.sh`。脚本会下载所需组件，并在浏览器中打开应用。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[Kotaemon 文档站](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Kotaemon](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "项目": "下载（v0.12.0）",
            "链接": "[v0.12.0 版本](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "项目": "本地模型指南",
            "链接": "[配置本地模型](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "项目": "在线演示",
            "链接": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "该脚本并非经过签名的安装程序。README 推荐使用 Docker（镜像 `main-lite`、`main-full`、`main-ollama`，端口 7860）。在线演示运行在 Hugging Face 上，而不是你的电脑上。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Kotaemon"
        ],
        "rows": [
          {
            "属性": "版本",
            "Kotaemon": "0.12.0（2026年5月31日）"
          },
          {
            "属性": "最后更新",
            "Kotaemon": "2026年7月14日"
          },
          {
            "属性": "许可证",
            "Kotaemon": "Apache-2.0"
          },
          {
            "属性": "平台",
            "Kotaemon": "Windows、macOS、Linux、Docker"
          },
          {
            "属性": "本地模型",
            "Kotaemon": "Ollama、llama-cpp-python"
          },
          {
            "属性": "价格",
            "Kotaemon": "免费；云端服务另行收费"
          },
          {
            "属性": "维护方",
            "Kotaemon": "Cinnamon（cinnamon.ai，东京）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "Kotaemon 能做什么",
        "content": [
          "**Kotaemon 为你的文件建立索引，回答问题时在浏览器内的 PDF 查看器中显示引用。** 它基于 Gradio 构建，也是供开发者搭建自有检索流程的框架。",
          "精简安装可读取 `.pdf`、`.html`、`.mhtml` 和 `.xlsx`。`.docx` 等其他格式需要 Unstructured 软件包，完整版 Docker 镜像已包含。",
          "处理扫描件、表格和图片时，可选择本地运行的 Docling 或 PaddleOCR，或在线的 Azure 和 Adobe 服务。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "用 Ollama 配置本地模型",
        "content": [
          "**安装 Ollama，拉取一个对话模型和一个嵌入模型，然后在 Kotaemon 中选用。** 文档没有给出最低硬件要求，只建议模型比可用内存小约 2 GB。"
        ],
        "columns": [
          "步骤",
          "操作"
        ],
        "rows": [
          {
            "步骤": "首次设置",
            "操作": "选择“Local LLM”"
          },
          {
            "步骤": "模型",
            "操作": "用 `ollama pull` 拉取两类模型"
          },
          {
            "步骤": "表单默认值",
            "操作": "`qwen2.5:7b`、`nomic-embed-text`"
          },
          {
            "步骤": "文件集合",
            "操作": "指定本地嵌入模型"
          },
          {
            "步骤": "检索设置",
            "操作": "相关度评分用本地模型或关闭"
          },
          {
            "步骤": "Docker",
            "操作": "使用 `host.docker.internal`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**文件保存在安装目录的 `ktem_app_data` 文件夹中；所选模型决定哪些内容会发送到外部。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "首次设置页面默认选中 Cohere API 并标为推荐，本地选项需要手动选择。",
          "随附配置把 Cohere 重排序设为默认；如果文档不能离开本机，请检查该设置。",
          "应用初始账号为 `admin` / `admin`。",
          "主分支最后一次提交在2026年5月30日。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemon 与替代工具",
        "itemHeadings": true,
        "content": [
          "以下工具同样可以基于你的文档回答问题。"
        ],
        "columns": [
          "工具",
          "适用情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Kotaemon",
            "适用情况": "想要可配置、引用高亮的网页界面",
            "价格": "免费"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适用情况": "想要与文件对话的桌面应用",
            "价格": "免费"
          },
          {
            "工具": "[PrivateGPT](/zh/power-local-llm/privategpt-review)",
            "适用情况": "想要私有的文档问答环境",
            "价格": "免费"
          },
          {
            "工具": "[Open Notebook](/zh/power-local-llm/open-notebook-review)",
            "适用情况": "想要带播客功能的研究笔记本",
            "价格": "免费"
          },
          {
            "工具": "[RAGFlow](/zh/power-local-llm/ragflow-document-understanding-rag-review)",
            "适用情况": "想要深度解析复杂文档",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Kotaemon 免费吗？",
            "a": "代码采用 Apache-2.0 许可。只有接入付费云端 API 时才会产生费用。"
          },
          {
            "q": "Kotaemon 还在维护吗？",
            "a": "代码仓库自2026年7月14日起没有新的推送。README 中没有停止维护的声明，使用前请先查看仓库。"
          },
          {
            "q": "需要显卡吗？",
            "a": "文档没有提出 GPU 要求。本地模型的速度取决于硬件。"
          },
          {
            "q": "有桌面应用吗？",
            "a": "它是网页应用：在运行它的电脑或服务器上用浏览器打开。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "如果你想在自托管界面中获得引用清晰的文档回答，并愿意自己配置模型，Kotaemon 值得考虑。",
          "保留意见：代码仓库最后一次更新在2026年7月14日，首次推荐的服务商是云服务，脚本也不是经过签名的安装程序。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — 功能、许可证、Docker 与源码安装。",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — 安装脚本与默认账号。",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama 与 llama-cpp-python。",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — 默认重排序器与设置。",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — 0.12.0 版本。",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — 维护方地址。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文档问答方案对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-pt.webp",
    "title": "Kotaemon: chat open source com seus documentos",
    "seoTitle": "Kotaemon: chat com documentos auto-hospedado com Ollama",
    "intro": "O Kotaemon é uma interface web de código aberto para fazer perguntas sobre seus próprios documentos, com citações. Você o executa e escolhe um modelo local ou uma API na nuvem. Esta análise trata da instalação, dos modelos locais, do que pode sair da máquina, da situação das atualizações e das alternativas.",
    "metaDescription": "Kotaemon é uma interface web Apache-2.0 para conversar com documentos com citações. Instalação, Ollama, fluxo de dados, atualizações e alternativas.",
    "twitterDescription": "Análise do Kotaemon: chat com documentos auto-hospedado com opção de modelo local. Fontes verificadas, sem testes práticos.",
    "audience": "Quem quer um chat com documentos auto-hospedado e com citações e consegue rodar um script ou Docker, além de desenvolvedores de pipelines RAG.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "kotaemon análise",
      "kotaemon ollama",
      "instalar kotaemon",
      "chat com documentos auto-hospedado",
      "interface rag código aberto"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Kotaemon é um aplicativo web auto-hospedado que responde com base nos seus documentos e mostra de onde vem cada resposta.** Aceita modelos locais, mas a configuração inicial sugere um provedor na nuvem, e o repositório não é atualizado desde 14 de julho de 2026. Esta análise se baseia no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Kotaemon roda totalmente localmente?",
        "answer": "Segundo o projeto, sim: escolha “Local LLM” na configuração inicial e conecte o Ollama, ou use um modelo GGUF com llama-cpp-python. Confira também as configurações de recuperação, pois a configuração incluída define o reranking da Cohere como padrão.",
        "bullets": [
          "Licença Apache-2.0; provedores na nuvem cobram diretamente de você, se usados.",
          "Scripts para Windows, macOS e Linux, ou imagens Docker para amd64 e arm64.",
          "Troque o login padrão admin / admin após o primeiro acesso."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Kotaemon",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-kotaemon"
      },
      {
        "label": "Modelos locais",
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
        "label": "Perguntas",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Kotaemon é uma ferramenta de código aberto para conversar com seus documentos no navegador."
          },
          {
            "type": "plain-terms",
            "text": "Você envia arquivos, faz perguntas e recebe respostas com os trechos do arquivo de origem destacados."
          }
        ],
        "items": [
          "Combina busca textual e vetorial com reranking e avisa quando os trechos recuperados têm pouca relevância.",
          "Login para vários usuários com coleções de arquivos privadas e públicas.",
          "Oferece decomposição de perguntas, agentes ReAct e ReWOO e indexação GraphRAG opcional.",
          "A versão 0.12.0 foi lançada em 31 de maio de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Kotaemon",
        "content": [
          "**Para instalar com script, baixe `kotaemon-app.zip` da versão mais recente, descompacte e inicie o script do seu sistema na pasta `scripts`.** No Windows, dê um duplo clique em `run_windows.bat`; no macOS, abra `run_macos.sh` com o Terminal; no Linux, execute `bash run_linux.sh`. O script baixa o necessário e abre o aplicativo no navegador."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Documentação do Kotaemon](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Kotaemon no GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "Item": "Download (v0.12.0)",
            "Link": "[Versão v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "Item": "Guia de modelos locais",
            "Link": "[Configurar modelos locais](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "Item": "Demonstração online",
            "Link": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "O script não é um instalador assinado. O README recomenda Docker (imagens `main-lite`, `main-full` e `main-ollama`, porta 7860). A demonstração online roda no Hugging Face, não no seu computador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Kotaemon"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Kotaemon": "0.12.0 (31 de maio de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "Kotaemon": "14 de julho de 2026"
          },
          {
            "Atributo": "Licença",
            "Kotaemon": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Kotaemon": "Windows, macOS, Linux, Docker"
          },
          {
            "Atributo": "Modelos locais",
            "Kotaemon": "Ollama, llama-cpp-python"
          },
          {
            "Atributo": "Preço",
            "Kotaemon": "Grátis; nuvem cobrada à parte"
          },
          {
            "Atributo": "Mantenedor",
            "Kotaemon": "Cinnamon (cinnamon.ai, Tóquio)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "O que o Kotaemon faz",
        "content": [
          "**O Kotaemon indexa seus arquivos e responde perguntas sobre eles com citações em um visualizador de PDF no navegador.** Feito com Gradio, também é um framework para quem quer criar o próprio pipeline de recuperação.",
          "A instalação leve lê `.pdf`, `.html`, `.mhtml` e `.xlsx`. Outros formatos como `.docx` exigem o pacote Unstructured, incluído na imagem Docker completa.",
          "Para digitalizações, tabelas e figuras, há Docling ou PaddleOCR, executados localmente, ou os serviços online da Azure e da Adobe."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos locais com Ollama",
        "content": [
          "**Instale o Ollama, baixe um modelo de chat e um de embeddings e selecione-os no Kotaemon.** A documentação não informa hardware mínimo; recomenda um modelo cerca de 2 GB menor que a memória disponível."
        ],
        "columns": [
          "Passo",
          "O que fazer"
        ],
        "rows": [
          {
            "Passo": "Configuração inicial",
            "O que fazer": "Escolher “Local LLM”"
          },
          {
            "Passo": "Modelos",
            "O que fazer": "`ollama pull` para chat e embeddings"
          },
          {
            "Passo": "Padrões do formulário",
            "O que fazer": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            "Passo": "Coleção de arquivos",
            "O que fazer": "Definir embedding local"
          },
          {
            "Passo": "Recuperação",
            "O que fazer": "Pontuação local ou desativada"
          },
          {
            "Passo": "Docker",
            "O que fazer": "Usar `host.docker.internal`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Seus arquivos ficam na pasta `ktem_app_data` da instalação; os modelos escolhidos decidem o que é enviado para fora.** O PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "A configuração inicial já vem com a API da Cohere selecionada como recomendada; a opção local precisa ser escolhida.",
          "A configuração incluída define o reranking da Cohere como padrão; revise-a se os documentos não puderem sair da máquina.",
          "O aplicativo começa com o login `admin` / `admin`.",
          "O último commit na branch principal é de 30 de maio de 2026."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemon e alternativas",
        "itemHeadings": true,
        "content": [
          "Estas ferramentas também respondem perguntas sobre seus documentos."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Kotaemon",
            "Escolha quando": "Quiser uma interface web configurável com citações destacadas",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "Quiser um app de desktop para conversar com arquivos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[PrivateGPT](/pt/power-local-llm/privategpt-review)",
            "Escolha quando": "Quiser um sistema privado de perguntas sobre documentos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Open Notebook](/pt/power-local-llm/open-notebook-review)",
            "Escolha quando": "Quiser um caderno de pesquisa com podcasts",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review)",
            "Escolha quando": "Quiser analisar documentos complexos a fundo",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Kotaemon é gratuito?",
            "a": "O código tem licença Apache-2.0. Só há custos se você conectar uma API paga na nuvem."
          },
          {
            "q": "O Kotaemon ainda é mantido?",
            "a": "O repositório não registra push desde 14 de julho de 2026. O README não anuncia o fim do projeto; confira o repositório antes de depender dele."
          },
          {
            "q": "Precisa de placa de vídeo?",
            "a": "A documentação não exige GPU. A velocidade com modelos locais depende do seu hardware."
          },
          {
            "q": "Existe app de desktop?",
            "a": "É um aplicativo web: você o abre no navegador no computador ou servidor que o executa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Kotaemon serve a quem quer respostas sobre documentos com citações visíveis em uma interface auto-hospedada e aceita configurar os modelos.",
          "As ressalvas: a última atualização do repositório é de 14 de julho de 2026, o provedor sugerido no início é um serviço na nuvem e o script não é um instalador assinado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — recursos, licença, Docker e instalação pelo código.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — scripts de instalação e login padrão.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama e llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — reranker padrão e configurações.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — versão 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — endereço do mantenedor."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opções de chat com documentos comparadas.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-ar.webp",
    "title": "مراجعة Kotaemon: محادثة مستنداتك بأداة مفتوحة المصدر",
    "seoTitle": "مراجعة Kotaemon: محادثة المستندات على خادمك مع Ollama",
    "intro": "Kotaemon واجهة ويب مفتوحة المصدر تطرح عليها أسئلة حول مستنداتك فتجيب مع ذكر المراجع. تشغّلها بنفسك وتختار نموذجًا محليًا أو واجهة سحابية. تتناول هذه المراجعة التثبيت، والنماذج المحلية، وما قد يغادر جهازك، وحالة التحديثات، والبدائل.",
    "metaDescription": "Kotaemon واجهة ويب بترخيص Apache-2.0 لمحادثة المستندات مع المراجع. طرق التثبيت والإعداد المحلي مع Ollama ومسار البيانات وحالة التحديث والبدائل.",
    "twitterDescription": "مراجعة Kotaemon: محادثة مستندات على خادمك مع خيار نموذج محلي. راجعنا المصادر دون تجربة عملية.",
    "audience": "لمن يريد محادثة مستندات مع مراجع على خادمه ويستطيع تشغيل سكربت تثبيت أو Docker، وللمطورين الذين يبنون مسار RAG خاصًا بهم.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "مراجعة kotaemon",
      "kotaemon ollama",
      "تثبيت kotaemon",
      "محادثة المستندات محليا",
      "واجهة RAG مفتوحة المصدر"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kotaemon تطبيق ويب تستضيفه بنفسك، يجيب من مستنداتك ويبيّن مصدر كل إجابة.** يدعم النماذج المحلية، لكن شاشة الإعداد الأولى تقترح مزودًا سحابيًا، ولم يُحدَّث المستودع منذ 14 يوليو 2026. تعتمد هذه المراجعة على المستودع لا على تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Kotaemon محليًا بالكامل؟",
        "answer": "يقول المشروع إن ذلك ممكن: اختر «Local LLM» في الإعداد الأول ووصّل Ollama، أو استخدم نموذج GGUF عبر llama-cpp-python. راجع أيضًا إعدادات الاسترجاع، لأن الإعدادات المرفقة تجعل إعادة الترتيب من Cohere افتراضية.",
        "bullets": [
          "ترخيص Apache-2.0؛ ويحاسبك المزود السحابي مباشرة إن استخدمته.",
          "سكربتات تشغيل لويندوز وmacOS وLinux، أو صور Docker لمعماريتي amd64 وarm64.",
          "غيّر بيانات الدخول الافتراضية admin / admin بعد أول دخول."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Kotaemon",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "الوظائف",
        "anchor": "what-is-kotaemon"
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
            "text": "Kotaemon أداة مفتوحة المصدر لمحادثة مستنداتك من المتصفح."
          },
          {
            "type": "plain-terms",
            "text": "ترفع الملفات وتسأل، فتحصل على إجابات مع تظليل المقاطع في الملف المصدر."
          }
        ],
        "items": [
          "يجمع البحث النصي والمتجهي مع إعادة الترتيب، وينبّه عندما تكون المقاطع المسترجعة قليلة الصلة.",
          "تسجيل دخول لعدة مستخدمين مع مجموعات ملفات خاصة وعامة.",
          "يوفر تفكيك الأسئلة ووكلاء ReAct وReWOO وفهرسة GraphRAG اختيارية.",
          "صدر الإصدار 0.12.0 في 31 مايو 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Kotaemon",
        "content": [
          "**للتثبيت بالسكربت، نزّل `kotaemon-app.zip` من أحدث إصدار، وفك الضغط، ثم شغّل سكربت نظامك في مجلد `scripts`.** في ويندوز انقر مرتين على `run_windows.bat`؛ وفي macOS افتح `run_macos.sh` بتطبيق Terminal؛ وفي Linux نفّذ `bash run_linux.sh`. ينزّل السكربت ما يلزم ويفتح التطبيق في المتصفح."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[موقع توثيق Kotaemon](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Kotaemon على GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "العنصر": "التنزيل (v0.12.0)",
            "الرابط": "[الإصدار v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "العنصر": "دليل النماذج المحلية",
            "الرابط": "[إعداد النماذج المحلية](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "العنصر": "عرض تجريبي عبر الإنترنت",
            "الرابط": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "السكربت ليس برنامج تثبيت موقّعًا. ويوصي ملف README باستخدام Docker (الصور `main-lite` و`main-full` و`main-ollama`، المنفذ 7860). العرض التجريبي يعمل على Hugging Face لا على جهازك."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "Kotaemon"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Kotaemon": "0.12.0 (31 مايو 2026)"
          },
          {
            "الخاصية": "آخر تحديث",
            "Kotaemon": "14 يوليو 2026"
          },
          {
            "الخاصية": "الترخيص",
            "Kotaemon": "Apache-2.0"
          },
          {
            "الخاصية": "المنصة",
            "Kotaemon": "Windows وmacOS وLinux وDocker"
          },
          {
            "الخاصية": "النماذج المحلية",
            "Kotaemon": "Ollama وllama-cpp-python"
          },
          {
            "الخاصية": "السعر",
            "Kotaemon": "مجاني؛ السحابة بتكلفة مستقلة"
          },
          {
            "الخاصية": "الجهة المطورة",
            "Kotaemon": "Cinnamon (cinnamon.ai، طوكيو)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "ماذا يفعل Kotaemon",
        "content": [
          "**يفهرس Kotaemon ملفاتك ويجيب عن أسئلتك مع مراجع تظهر في عارض PDF داخل المتصفح.** وهو مبني على Gradio، ويصلح أيضًا إطار عمل للمطورين لبناء مسار استرجاع خاص.",
          "يقرأ التثبيت الخفيف ملفات `.pdf` و`.html` و`.mhtml` و`.xlsx`. أما الصيغ الأخرى مثل `.docx` فتحتاج إلى حزمة Unstructured المضمّنة في صورة Docker الكاملة.",
          "للمسوحات الضوئية والجداول والأشكال يمكنك اختيار Docling أو PaddleOCR اللذين يعملان محليًا، أو خدمتي Azure وAdobe عبر الإنترنت."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "إعداد النماذج المحلية مع Ollama",
        "content": [
          "**ثبّت Ollama ونزّل نموذج محادثة ونموذج تضمين، ثم اخترهما في Kotaemon.** لا يذكر التوثيق حدًا أدنى للعتاد، وينصح بنموذج أصغر من الذاكرة المتاحة بنحو 2 GB."
        ],
        "columns": [
          "الخطوة",
          "ما عليك فعله"
        ],
        "rows": [
          {
            "الخطوة": "الإعداد الأول",
            "ما عليك فعله": "اختر «Local LLM»"
          },
          {
            "الخطوة": "النماذج",
            "ما عليك فعله": "`ollama pull` للمحادثة والتضمين"
          },
          {
            "الخطوة": "القيم الافتراضية",
            "ما عليك فعله": "`qwen2.5:7b` و`nomic-embed-text`"
          },
          {
            "الخطوة": "مجموعة الملفات",
            "ما عليك فعله": "عيّن نموذج تضمين محليًا"
          },
          {
            "الخطوة": "إعدادات الاسترجاع",
            "ما عليك فعله": "تقييم محلي أو معطّل"
          },
          {
            "الخطوة": "Docker",
            "ما عليك فعله": "استخدم `host.docker.internal`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تُحفظ ملفاتك في مجلد `ktem_app_data` داخل التثبيت، وتحدد النماذج التي تختارها ما يُرسل إلى الخارج.** لم يفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "شاشة الإعداد الأولى تحدد واجهة Cohere مسبقًا وتصفها بالموصى بها؛ أما الخيار المحلي فعليك اختياره.",
          "الإعدادات المرفقة تجعل إعادة الترتيب من Cohere افتراضية، فراجعها إن كان يجب ألا تغادر المستندات جهازك.",
          "يبدأ التطبيق ببيانات الدخول `admin` / `admin`.",
          "آخر إيداع في الفرع الرئيسي بتاريخ 30 مايو 2026."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemon مقابل البدائل",
        "itemHeadings": true,
        "content": [
          "هذه الأدوات تجيب أيضًا عن أسئلة حول مستنداتك."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Kotaemon",
            "اخترها عندما": "تريد واجهة ويب قابلة للضبط مع تظليل المراجع",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها عندما": "تريد تطبيق سطح مكتب لمحادثة الملفات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[PrivateGPT](/ar/power-local-llm/privategpt-review)",
            "اخترها عندما": "تريد نظامًا خاصًا للأسئلة حول المستندات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Open Notebook](/ar/power-local-llm/open-notebook-review)",
            "اخترها عندما": "تريد دفتر بحث مع بودكاست",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review)",
            "اخترها عندما": "تريد تحليلًا عميقًا للمستندات المعقدة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Kotaemon مجاني؟",
            "a": "الشيفرة بترخيص Apache-2.0. ولا تنشأ تكاليف إلا إذا وصّلت واجهة سحابية مدفوعة."
          },
          {
            "q": "هل ما زال Kotaemon يُصان؟",
            "a": "لا يُظهر المستودع أي دفع للتغييرات منذ 14 يوليو 2026. ولا يتضمن README إعلانًا بإنهاء المشروع، فراجع المستودع قبل الاعتماد عليه."
          },
          {
            "q": "هل يحتاج إلى بطاقة رسومية؟",
            "a": "لا يذكر التوثيق اشتراط وحدة GPU. وتعتمد سرعة النماذج المحلية على عتادك."
          },
          {
            "q": "هل يوجد تطبيق سطح مكتب؟",
            "a": "إنه تطبيق ويب: تفتحه في المتصفح على الجهاز أو الخادم الذي يشغّله."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Kotaemon من يريد إجابات من مستنداته مع مراجع ظاهرة في واجهة يستضيفها بنفسه، ويقبل ضبط النماذج.",
          "التحفظات: آخر تحديث للمستودع بتاريخ 14 يوليو 2026، والمزود المقترح أولًا خدمة سحابية، والسكربت ليس برنامج تثبيت موقّعًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — الميزات والترخيص وDocker والتثبيت من المصدر.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — سكربتات التثبيت وبيانات الدخول الافتراضية.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama وllama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — أداة إعادة الترتيب الافتراضية والإعدادات.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — الإصدار 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — عنوان الجهة المطورة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — مقارنة خيارات محادثة المستندات.",
          "[دليل تطبيقات الذكاء المحلي](/ar/directory) — المزيد من أدوات الذكاء المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Overview & Reference",
    "heroImage": "/images/kotaemon-review-hero-ko.webp",
    "title": "Kotaemon 리뷰: 내 문서와 대화하는 오픈소스 RAG",
    "seoTitle": "Kotaemon 리뷰: Ollama를 지원하는 자체 호스팅 문서 채팅",
    "intro": "Kotaemon은 내 문서에 질문하면 출처와 함께 답하는 오픈소스 웹 인터페이스입니다. 직접 실행하며 로컬 모델이나 클라우드 API를 선택합니다. 이 리뷰에서는 설치 방법, 로컬 모델 설정, 외부로 전송될 수 있는 데이터, 업데이트 상황, 대안을 다룹니다.",
    "metaDescription": "Kotaemon은 출처를 표시하는 Apache-2.0 문서 채팅 웹 UI입니다. 설치 방법, Ollama 로컬 설정, 데이터 흐름, 업데이트 상황, 대안 도구를 정리했습니다.",
    "twitterDescription": "Kotaemon 리뷰: 로컬 모델을 선택할 수 있는 자체 호스팅 문서 채팅. 자료 확인, 직접 테스트는 하지 않음.",
    "audience": "출처가 표시되는 문서 채팅을 직접 운영하고 싶고 설치 스크립트나 Docker를 실행할 수 있는 사용자, 자체 RAG 파이프라인을 만드는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kotaemon review",
    "targetKeywords": [
      "kotaemon 리뷰",
      "kotaemon ollama",
      "kotaemon 설치",
      "자체 호스팅 문서 채팅",
      "오픈소스 RAG"
    ],
    "current_models_mentioned": [
      "qwen2.5",
      "nomic-embed-text"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kotaemon은 내 문서를 바탕으로 답하고 각 답의 근거를 보여 주는 자체 호스팅 웹 앱입니다.** 로컬 모델을 쓸 수 있지만 첫 설정 화면은 클라우드 업체를 권하며, 저장소는 2026년 7월 14일 이후 업데이트되지 않았습니다. 이 리뷰는 저장소 자료에 근거하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Kotaemon은 완전히 로컬로 실행할 수 있나요?",
        "answer": "프로젝트 설명에 따르면 가능합니다. 첫 설정에서 “Local LLM”을 선택해 Ollama를 연결하거나 llama-cpp-python으로 GGUF 모델을 사용하세요. 기본 설정이 Cohere 리랭킹을 기본값으로 지정하므로 검색 설정도 확인해야 합니다.",
        "bullets": [
          "Apache-2.0 라이선스이며, 클라우드 업체를 쓰면 해당 업체가 직접 요금을 청구합니다.",
          "Windows, macOS, Linux용 실행 스크립트 또는 amd64·arm64용 Docker 이미지.",
          "첫 로그인 후 기본 계정 admin / admin을 변경하세요."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치하기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-kotaemon"
      },
      {
        "label": "로컬 모델 설정",
        "anchor": "local-setup"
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
            "text": "Kotaemon은 브라우저에서 내 문서와 대화하는 오픈소스 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "파일을 올리고 질문하면 원본 파일의 해당 구절을 강조 표시한 답을 받습니다."
          }
        ],
        "items": [
          "전문 검색과 벡터 검색에 리랭킹을 결합하고, 검색 결과의 관련성이 낮으면 알려 줍니다.",
          "비공개·공개 파일 컬렉션을 갖춘 다중 사용자 로그인을 지원합니다.",
          "질문 분해, ReAct·ReWOO 에이전트, 선택형 GraphRAG 인덱싱을 제공합니다.",
          "버전 0.12.0은 2026년 5월 31일에 출시되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Kotaemon 설치하기",
        "content": [
          "**스크립트로 설치하려면 최신 릴리스에서 `kotaemon-app.zip`을 내려받아 압축을 풀고 `scripts` 폴더에서 운영체제에 맞는 스크립트를 실행합니다.** Windows는 `run_windows.bat`을 더블클릭하고, macOS는 `run_macos.sh`를 터미널로 열며, Linux는 `bash run_linux.sh`를 실행합니다. 스크립트가 필요한 구성 요소를 받고 브라우저에서 앱을 엽니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[Kotaemon 문서 사이트](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Kotaemon](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "항목": "다운로드 (v0.12.0)",
            "링크": "[릴리스 v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "항목": "로컬 모델 안내",
            "링크": "[로컬 모델 설정](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "항목": "온라인 데모",
            "링크": "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        "note": "이 스크립트는 서명된 설치 프로그램이 아닙니다. README는 Docker를 권장합니다(`main-lite`, `main-full`, `main-ollama` 이미지, 포트 7860). 온라인 데모는 내 컴퓨터가 아니라 Hugging Face에서 실행됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Kotaemon"
        ],
        "rows": [
          {
            "항목": "버전",
            "Kotaemon": "0.12.0 (2026년 5월 31일)"
          },
          {
            "항목": "마지막 업데이트",
            "Kotaemon": "2026년 7월 14일"
          },
          {
            "항목": "라이선스",
            "Kotaemon": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Kotaemon": "Windows, macOS, Linux, Docker"
          },
          {
            "항목": "로컬 모델",
            "Kotaemon": "Ollama, llama-cpp-python"
          },
          {
            "항목": "가격",
            "Kotaemon": "무료, 클라우드는 별도 과금"
          },
          {
            "항목": "관리 주체",
            "Kotaemon": "Cinnamon (cinnamon.ai, 도쿄)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-kotaemon",
        "title": "Kotaemon의 기능",
        "content": [
          "**Kotaemon은 파일을 색인하고, 브라우저 내 PDF 뷰어에 출처를 표시하며 질문에 답합니다.** Gradio로 만들어졌으며 자체 검색 파이프라인을 만드는 개발자용 프레임워크이기도 합니다.",
          "라이트 구성은 `.pdf`, `.html`, `.mhtml`, `.xlsx`를 읽습니다. `.docx` 같은 다른 형식은 Unstructured 패키지가 필요하며 풀 Docker 이미지에 포함됩니다.",
          "스캔본, 표, 그림에는 로컬에서 실행되는 Docling이나 PaddleOCR, 또는 온라인 서비스인 Azure와 Adobe를 선택할 수 있습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollama로 로컬 모델 설정",
        "content": [
          "**Ollama를 설치하고 채팅 모델과 임베딩 모델을 받은 뒤 Kotaemon에서 선택합니다.** 문서에는 최소 사양이 없으며, 사용 가능한 메모리보다 약 2 GB 작은 모델을 권합니다."
        ],
        "columns": [
          "단계",
          "할 일"
        ],
        "rows": [
          {
            "단계": "첫 설정",
            "할 일": "“Local LLM” 선택"
          },
          {
            "단계": "모델",
            "할 일": "`ollama pull`로 두 종류 받기"
          },
          {
            "단계": "입력란 기본값",
            "할 일": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            "단계": "파일 컬렉션",
            "할 일": "로컬 임베딩 모델 지정"
          },
          {
            "단계": "검색 설정",
            "할 일": "관련성 평가는 로컬 또는 끄기"
          },
          {
            "단계": "Docker",
            "할 일": "`host.docker.internal` 사용"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**파일은 설치 폴더의 `ktem_app_data`에 저장되며, 선택한 모델에 따라 외부로 보내지는 내용이 달라집니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "첫 설정 화면은 Cohere API를 권장 항목으로 미리 선택해 두며, 로컬 옵션은 직접 골라야 합니다.",
          "기본 설정이 Cohere 리랭킹을 기본값으로 지정하므로, 문서가 외부로 나가면 안 된다면 확인하세요.",
          "앱의 초기 계정은 `admin` / `admin`입니다.",
          "main 브랜치의 마지막 커밋은 2026년 5월 30일입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Kotaemon과 대안 비교",
        "itemHeadings": true,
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
            "도구": "Kotaemon",
            "이럴 때 선택": "출처를 강조하는 설정 가능한 웹 UI가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "파일과 대화하는 데스크톱 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[PrivateGPT](/ko/power-local-llm/privategpt-review)",
            "이럴 때 선택": "비공개 문서 질의응답 환경이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Open Notebook](/ko/power-local-llm/open-notebook-review)",
            "이럴 때 선택": "팟캐스트 기능이 있는 리서치 노트북이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[RAGFlow](/ko/power-local-llm/ragflow-document-understanding-rag-review)",
            "이럴 때 선택": "복잡한 문서를 깊이 분석해야 할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Kotaemon은 무료인가요?",
            "a": "코드는 Apache-2.0 라이선스입니다. 유료 클라우드 API를 연결할 때만 비용이 발생합니다."
          },
          {
            "q": "Kotaemon은 아직 관리되고 있나요?",
            "a": "저장소에는 2026년 7월 14일 이후 푸시가 없습니다. README에 종료 공지는 없으므로 사용 전에 저장소를 확인하세요."
          },
          {
            "q": "그래픽 카드가 필요한가요?",
            "a": "문서에 GPU 요구 사항은 없습니다. 로컬 모델의 속도는 하드웨어에 따라 다릅니다."
          },
          {
            "q": "데스크톱 앱이 있나요?",
            "a": "웹 앱입니다. 실행 중인 컴퓨터나 서버에 브라우저로 접속합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Kotaemon은 출처가 보이는 문서 답변을 자체 호스팅 화면에서 원하고 모델을 직접 설정할 수 있는 사람에게 맞습니다.",
          "유의점: 저장소의 마지막 업데이트가 2026년 7월 14일이고, 처음 권하는 업체는 클라우드 서비스이며, 스크립트는 서명된 설치 프로그램이 아닙니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — 기능, 라이선스, Docker, 소스 설치.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — 설치 스크립트와 기본 계정.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama와 llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — 기본 리랭커와 설정.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — 버전 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — 관리 주체의 주소."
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
  },
}
