// Kotaemon Review: self-hosted document chat (RAG) web UI with optional local models
// Slug: kotaemon-review
// Facts read 2026-12-21 from the repository (README, docs, flowsettings.py, releases, API). Not hands-on tested, no network capture.
// Stale-project warning is ON (last push 2026-07-14; latest release v0.12.0 on 2026-05-31): warning callout in the TL;DR; the tile banner comes from the tile.
// Re-read 2027-01-01: README, docs/local_model.md, docs/index.md, releases, repository API, open issues.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-en.webp",
    title: "Kotaemon Review: Document Chat With Highlighted Citations",
    seoTitle: "Kotaemon Review: Document Chat With Highlighted Citations",
    intro: "Kotaemon is an open-source web interface for asking questions about your own documents, with citations. You run it yourself and choose a local model or a cloud API. This review covers installation, the local model route, what can leave your machine, the project's update status and alternatives.",
    metaDescription: "Kotaemon is an Apache-2.0 web app for chatting with your documents, with citations highlighted in a PDF viewer. It can run local Ollama models.",
    twitterDescription: "Kotaemon is an Apache-2.0 web app for chatting with your documents, with citations highlighted in a PDF viewer. It can run local Ollama models.",
    audience: "People who want a self-hosted document chat with citations and can run an install script or Docker, and developers building their own RAG pipeline.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "kotaemon review",
      "kotaemon ollama",
      "kotaemon install",
      "self hosted chat with documents",
      "open source rag ui"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kotaemon answers questions from your documents and shows the cited passages highlighted in an in-browser PDF viewer.** It is a self-hosted Apache-2.0 web app that can use local models through Ollama or llama-cpp-python. The first-run screen suggests a cloud provider, and the last repository update is dated 14 July 2026.",
    quickAnswerTop: {
      en: {
        question: "Can Kotaemon run fully locally?",
        answer: "The project says so: pick “Local LLM” on the first-setup screen and connect Ollama, or use a GGUF model through llama-cpp-python. Check the retrieval settings too, because the shipped configuration marks Cohere reranking as default. Each answer comes with citations you can open and see highlighted in the source PDF.",
        bullets: [
          "Apache-2.0 licence; cloud providers bill you directly if you use them.",
          "Windows, macOS and Linux run scripts, or Docker images for amd64 and arm64.",
          "Change the default admin / admin login after first sign-in."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Kotaemon",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Kotaemon",
        anchor: "setup"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-kotaemon"
      },
      {
        label: "Local Model Setup",
        anchor: "local-setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacy and Limits",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kotaemon is an open-source tool for chatting with your documents in the browser."
          },
          {
            type: "plain-terms",
            text: "You upload files, ask questions and get answers with highlighted passages from the source file."
          }
        ],
        items: [
          "Combines full-text and vector search with re-ranking, and warns when retrieved passages have low relevance.",
          "Multi-user login with private and public file collections.",
          "Offers question decomposition, ReAct and ReWOO agents and optional GraphRAG indexing.",
          "Version 0.12.0 was released on 31 May 2026."
        ],
        callouts: [
          {
            type: "warning",
            text: "**No repository update since 14 July 2026.** The project may be unmaintained, so check the [repository](https://github.com/Cinnamon/kotaemon) before you rely on it."
          },
          {
            type: "note",
            text: "Based on the repository and documentation, read on 1 January 2027. PromptQuorum has not installed or tested Kotaemon."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Kotaemon",
        content: [
          "**For a script install, download `kotaemon-app.zip` from the latest release, unzip it and start the script for your system in the `scripts` folder.** On Windows that is a double-click on `run_windows.bat`; on macOS `run_macos.sh` is opened with Terminal; on Linux run `bash run_linux.sh`. The script downloads what it needs and opens the app in your browser."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[Kotaemon documentation site](https://cinnamon.github.io/kotaemon/)"
          },
          {
            Item: "Source code",
            Link: "[Kotaemon on GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            Item: "Download (v0.12.0)",
            Link: "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            Item: "Local model guide",
            Link: "[Set up local models](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            Item: "Online demo",
            Link: "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        note: "The script is not a signed installer. The README recommends Docker instead (images `main-lite`, `main-full` and `main-ollama`, port 7860). The online demo runs on Hugging Face, not on your computer."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Kotaemon",
        content: [
          "**The steps follow the [setup guide](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) and the [local model guide](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md).**"
        ],
        numberedItems: [
          "Download kotaemon-app.zip from the latest release and unzip it.",
          "Run the script for your system in the scripts folder; Linux users run bash run_linux.sh.",
          "Sign in with admin / admin and change the password.",
          "Choose “Local LLM” on the first-setup screen, then pull a chat and an embedding model with ollama pull.",
          "Set the local embedding model for the File Collection.",
          "In Retrieval settings, pick a local relevance scoring model or switch it off."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Kotaemon"
        ],
        rows: [
          {
            Attribute: "Version",
            Kotaemon: "0.12.0 (31 May 2026)"
          },
          {
            Attribute: "Last updated",
            Kotaemon: "14 July 2026"
          },
          {
            Attribute: "Licence",
            Kotaemon: "Apache-2.0"
          },
          {
            Attribute: "Platform",
            Kotaemon: "Windows, macOS, Linux, Docker"
          },
          {
            Attribute: "Local models",
            Kotaemon: "Ollama, llama-cpp-python"
          },
          {
            Attribute: "Price",
            Kotaemon: "Free; cloud providers bill you"
          },
          {
            Attribute: "Maintainer",
            Kotaemon: "Cinnamon (cinnamon.ai, Tokyo)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "What Kotaemon Does",
        content: [
          "**Kotaemon indexes your files and answers questions about them with citations shown in an in-browser PDF viewer.** It is built with Gradio and is also a framework for developers who want their own retrieval pipeline.",
          "The lite setup reads `.pdf`, `.html`, `.mhtml` and `.xlsx`. Other formats such as `.docx` need the Unstructured package, which the full Docker image includes.",
          "For scans, tables and figures you can choose Docling or PaddleOCR, which run locally, or the Azure and Adobe services, which are online."
        ]
      },
      details: {
        id: "local-setup",
        title: "Local Model Setup with Ollama",
        content: [
          "**Install Ollama, pull a chat model and an embedding model, then select them in Kotaemon.** The documentation states no minimum hardware; it advises a model about 2 GB smaller than your available memory."
        ],
        columns: [
          "Step",
          "What to do"
        ],
        rows: [
          {
            Step: "First setup",
            "What to do": "Choose “Local LLM”"
          },
          {
            Step: "Models",
            "What to do": "`ollama pull` for chat and embeddings"
          },
          {
            Step: "Form defaults",
            "What to do": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            Step: "File collection",
            "What to do": "Set a local embedding model"
          },
          {
            Step: "Retrieval settings",
            "What to do": "Local or disabled relevance scoring"
          },
          {
            Step: "Docker",
            "What to do": "Use `host.docker.internal`"
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The [README](https://github.com/Cinnamon/kotaemon) gives software requirements and a memory rule, not a minimum machine.**"
        ],
        items: [
          "**Software:** Python 3.10 or later; Docker is optional.",
          "**Memory:** for GGUF models, pick a file about 2 GB smaller than your available memory.",
          "**Docker:** the project tests linux/amd64 and linux/arm64 images.",
          "**Other file types:** .docx and similar need the Unstructured package."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Upload PDFs to a file collection and ask a question; open the citation to see the passage highlighted.",
          "Use question decomposition for questions with several parts.",
          "Share a public collection with other users of the same installation.",
          "Back up the ktem_app_data folder to move your installation to a new machine."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using localhost from Docker.** The [local model guide](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) says to use host.docker.internal to reach Ollama on the host.",
          "**Keeping the cloud default.** The first-setup screen preselects Cohere; pick Local LLM if documents should stay on your machine.",
          "**Too many parallel model calls.** The [guide](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) suggests switching off LLM relevance scoring on weaker machines.",
          "**Upload or indexing errors.** A long-running [user report](https://github.com/Cinnamon/kotaemon/issues/143) describes them; check it before reinstalling.",
          "**Docker crashes with “Illegal instruction”.** [Users report](https://github.com/Cinnamon/kotaemon/issues/689) this on some Linux hosts."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Your files are stored in the `ktem_app_data` folder of your installation; the models you select decide what is sent elsewhere.**"
        ],
        items: [
          "The first-setup screen preselects the Cohere API and labels it recommended; the local option is a separate choice.",
          "The shipped configuration marks Cohere reranking as default, so review it if documents must not leave your machine.",
          "The app starts with the login `admin` / `admin`.",
          "The last commit on the main branch dates from 30 May 2026."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemon vs. Alternatives",
        itemHeadings: true,
        content: [
          "These also answer questions from your own documents."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Kotaemon",
            "Pick it when": "You want a configurable web UI with highlighted citations",
            Price: "Free"
          },
          {
            Tool: "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a desktop app for chatting with files",
            Price: "Free"
          },
          {
            Tool: "[PrivateGPT](/power-local-llm/privategpt-review)",
            "Pick it when": "You want a private document Q&A setup",
            Price: "Free"
          },
          {
            Tool: "[Open Notebook](/power-local-llm/open-notebook-review)",
            "Pick it when": "You want a research notebook with podcasts",
            Price: "Free"
          },
          {
            Tool: "[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)",
            "Pick it when": "You want deep parsing of complex documents",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Kotaemon free?",
            a: "The code is Apache-2.0 licensed. Costs arise only if you connect a paid cloud API."
          },
          {
            q: "Is Kotaemon still maintained?",
            a: "The repository shows no push since 14 July 2026. No statement ending the project appears in the README, so check the repository before relying on it."
          },
          {
            q: "Does it need a graphics card?",
            a: "The documentation names no GPU requirement. Speed with local models depends on your hardware."
          },
          {
            q: "Is there a desktop app?",
            a: "It is a web app: you open it in a browser on the computer or server that runs it."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kotaemon suits users who want document answers with visible citations in a self-hosted web interface and are willing to configure models themselves.",
          "The reservations: the last repository update is dated 14 July 2026, the suggested first-run provider is a cloud service, and the script install is not a signed installer."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — features, licence, Docker and source install.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — setup scripts and default login.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama and llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — default reranker and settings.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — version 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — maintainer address."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — document chat options compared.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    nugget: {
      angle: "citations highlighted in an in-browser PDF viewer",
      fact: "The README says the system provides detailed citations, viewable with highlights and relevance score in the in-browser PDF viewer.",
      sourceUrl: "https://github.com/Cinnamon/kotaemon",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-de.webp",
    title: "Kotaemon im Check: Dokumenten-Chat mit markierten Zitaten",
    seoTitle: "Kotaemon im Check: Dokumenten-Chat mit markierten Zitaten",
    intro: "Kotaemon ist eine Open-Source-Weboberfläche, mit der Sie Fragen an eigene Dokumente stellen und Quellenangaben erhalten. Sie betreiben die App selbst und wählen ein lokales Modell oder eine Cloud-API. Dieser Test behandelt Installation, lokale Modelle, Datenfluss, Aktualisierungsstand und Alternativen.",
    metaDescription: "Kotaemon ist eine Web-App unter Apache 2.0 für den Chat mit eigenen Dokumenten, mit markierten Zitaten im PDF-Viewer. Lokale Ollama-Modelle möglich.",
    twitterDescription: "Kotaemon ist eine Web-App unter Apache 2.0 für den Chat mit eigenen Dokumenten, mit markierten Zitaten im PDF-Viewer. Lokale Ollama-Modelle möglich.",
    audience: "Alle, die einen selbst gehosteten Dokumenten-Chat mit Quellenangaben wollen und ein Installationsskript oder Docker ausführen können, sowie Entwickler eigener RAG-Pipelines.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "kotaemon test",
      "kotaemon ollama",
      "kotaemon installieren",
      "dokumenten chat selbst hosten",
      "open source rag oberfläche"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kotaemon beantwortet Fragen aus Ihren Dokumenten und zeigt die zitierten Stellen markiert in einem PDF-Viewer im Browser.** Die selbst gehostete Web-App unter Apache 2.0 kann lokale Modelle über Ollama oder llama-cpp-python nutzen. Die Ersteinrichtung schlägt einen Cloud-Anbieter vor, und das letzte Update des Repositorys ist vom 14. Juli 2026.",
    quickAnswerTop: {
      de: {
        question: "Läuft Kotaemon vollständig lokal?",
        answer: "Laut Projekt ja: Wählen Sie bei der Ersteinrichtung „Local LLM“ und verbinden Sie Ollama, oder nutzen Sie ein GGUF-Modell über llama-cpp-python. Prüfen Sie auch die Retrieval-Einstellungen, denn die mitgelieferte Konfiguration setzt Cohere-Reranking als Standard. Jede Antwort enthält Zitate, die sich markiert im Quell-PDF ansehen lassen.",
        bullets: [
          "Apache-2.0-Lizenz; Cloud-Anbieter rechnen direkt mit Ihnen ab, falls Sie sie nutzen.",
          "Startskripte für Windows, macOS und Linux oder Docker-Images für amd64 und arm64.",
          "Ändern Sie nach der ersten Anmeldung das Standard-Login admin / admin."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Kotaemon holen",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Kotaemon ein",
        anchor: "setup"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-kotaemon"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenschutz und Grenzen",
        anchor: "privacy"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kotaemon ist ein Open-Source-Werkzeug, um im Browser mit eigenen Dokumenten zu chatten."
          },
          {
            type: "plain-terms",
            text: "Sie laden Dateien hoch, stellen Fragen und erhalten Antworten mit markierten Stellen aus der Quelldatei."
          }
        ],
        items: [
          "Kombiniert Volltext- und Vektorsuche mit Reranking und warnt, wenn gefundene Passagen wenig relevant sind.",
          "Mehrbenutzer-Login mit privaten und öffentlichen Dateisammlungen.",
          "Bietet Fragenzerlegung, ReAct- und ReWOO-Agenten sowie optionale GraphRAG-Indizierung.",
          "Version 0.12.0 erschien am 31. Mai 2026."
        ],
        callouts: [
          {
            type: "warning",
            text: "**Seit dem 14. Juli 2026 kein Update im Repository.** Das Projekt wird möglicherweise nicht mehr gepflegt; prüfen Sie das [Repository](https://github.com/Cinnamon/kotaemon), bevor Sie sich darauf verlassen."
          },
          {
            type: "note",
            text: "Grundlage sind Repository und Dokumentation, gelesen am 1. Januar 2027. PromptQuorum hat Kotaemon weder installiert noch getestet."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kotaemon holen",
        content: [
          "**Für die Skript-Installation laden Sie `kotaemon-app.zip` aus dem neuesten Release, entpacken die Datei und starten das passende Skript im Ordner `scripts`.** Unter Windows genügt ein Doppelklick auf `run_windows.bat`; unter macOS wird `run_macos.sh` mit dem Terminal geöffnet; unter Linux führen Sie `bash run_linux.sh` aus. Das Skript lädt die nötigen Komponenten und öffnet die App im Browser."
        ],
        columns: [
          "Element",
          "Link"
        ],
        rows: [
          {
            Element: "Website",
            Link: "[Kotaemon-Dokumentation](https://cinnamon.github.io/kotaemon/)"
          },
          {
            Element: "Quellcode",
            Link: "[Kotaemon auf GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            Element: "Download (v0.12.0)",
            Link: "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            Element: "Anleitung für lokale Modelle",
            Link: "[Lokale Modelle einrichten](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            Element: "Online-Demo",
            Link: "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        note: "Das Skript ist kein signiertes Installationsprogramm. Die README empfiehlt stattdessen Docker (Images `main-lite`, `main-full` und `main-ollama`, Port 7860). Die Online-Demo läuft bei Hugging Face, nicht auf Ihrem Rechner."
      },
      setup: {
        id: "setup",
        title: "So richten Sie Kotaemon ein",
        content: [
          "**Die Schritte folgen der [Installationsanleitung](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) und dem [Leitfaden für lokale Modelle](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md).**"
        ],
        numberedItems: [
          "Laden Sie kotaemon-app.zip aus dem neuesten Release und entpacken Sie es.",
          "Starten Sie im Ordner scripts das Skript für Ihr System; unter Linux bash run_linux.sh.",
          "Melden Sie sich mit admin / admin an und ändern Sie das Passwort.",
          "Wählen Sie bei der Ersteinrichtung „Local LLM“ und laden Sie ein Chat- und ein Embedding-Modell mit ollama pull.",
          "Stellen Sie für die File Collection das lokale Embedding-Modell ein.",
          "Wählen Sie in den Retrieval-Einstellungen ein lokales Relevanzmodell oder schalten Sie die Bewertung ab."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Kotaemon"
        ],
        rows: [
          {
            Merkmal: "Version",
            Kotaemon: "0.12.0 (31. Mai 2026)"
          },
          {
            Merkmal: "Zuletzt aktualisiert",
            Kotaemon: "14. Juli 2026"
          },
          {
            Merkmal: "Lizenz",
            Kotaemon: "Apache-2.0"
          },
          {
            Merkmal: "Plattform",
            Kotaemon: "Windows, macOS, Linux, Docker"
          },
          {
            Merkmal: "Lokale Modelle",
            Kotaemon: "Ollama, llama-cpp-python"
          },
          {
            Merkmal: "Preis",
            Kotaemon: "Kostenlos; Cloud-Anbieter berechnen"
          },
          {
            Merkmal: "Betreuung",
            Kotaemon: "Cinnamon (cinnamon.ai, Tokio)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "Was Kotaemon kann",
        content: [
          "**Kotaemon indiziert Ihre Dateien und beantwortet Fragen dazu mit Quellenangaben in einem PDF-Betrachter im Browser.** Die App basiert auf Gradio und ist zugleich ein Framework für Entwickler eigener Retrieval-Pipelines.",
          "Die schlanke Variante liest `.pdf`, `.html`, `.mhtml` und `.xlsx`. Andere Formate wie `.docx` brauchen das Paket Unstructured, das im vollen Docker-Image enthalten ist.",
          "Für Scans, Tabellen und Abbildungen wählen Sie Docling oder PaddleOCR, die lokal laufen, oder die Online-Dienste von Azure und Adobe."
        ]
      },
      details: {
        id: "local-setup",
        title: "Lokale Modelle mit Ollama einrichten",
        content: [
          "**Installieren Sie Ollama, laden Sie ein Chat- und ein Embedding-Modell und wählen Sie beide in Kotaemon aus.** Die Dokumentation nennt keine Mindesthardware; sie rät zu einem Modell, das etwa 2 GB kleiner ist als Ihr verfügbarer Arbeitsspeicher."
        ],
        columns: [
          "Schritt",
          "Was zu tun ist"
        ],
        rows: [
          {
            Schritt: "Ersteinrichtung",
            "Was zu tun ist": "„Local LLM“ wählen"
          },
          {
            Schritt: "Modelle",
            "Was zu tun ist": "`ollama pull` für Chat und Embeddings"
          },
          {
            Schritt: "Vorbelegung",
            "Was zu tun ist": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            Schritt: "Dateisammlung",
            "Was zu tun ist": "Lokales Embedding-Modell setzen"
          },
          {
            Schritt: "Retrieval-Einstellungen",
            "Was zu tun ist": "Relevanzbewertung lokal oder aus"
          },
          {
            Schritt: "Docker",
            "Was zu tun ist": "`host.docker.internal` verwenden"
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Die [README](https://github.com/Cinnamon/kotaemon) nennt Software-Voraussetzungen und eine Speicherregel, aber keinen Mindestrechner.**"
        ],
        items: [
          "**Software:** Python 3.10 oder neuer; Docker ist optional.",
          "**Speicher:** Wählen Sie bei GGUF-Modellen eine Datei, die etwa 2 GB kleiner ist als Ihr verfügbarer Speicher.",
          "**Docker:** Das Projekt testet Images für linux/amd64 und linux/arm64.",
          "**Weitere Dateitypen:** .docx und ähnliche benötigen das Paket Unstructured."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "Laden Sie PDFs in eine Dateisammlung, stellen Sie eine Frage und öffnen Sie das Zitat, um die markierte Stelle zu sehen.",
          "Nutzen Sie die Fragenzerlegung für Fragen mit mehreren Teilen.",
          "Teilen Sie eine öffentliche Sammlung mit anderen Nutzern derselben Installation.",
          "Sichern Sie den Ordner ktem_app_data, um die Installation auf einen neuen Rechner zu übertragen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**localhost aus Docker verwenden.** Laut [Leitfaden](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) erreichen Sie Ollama auf dem Host über host.docker.internal.",
          "**Beim Cloud-Standard bleiben.** Die Ersteinrichtung wählt Cohere vor; nehmen Sie Local LLM, wenn Dokumente auf Ihrem Rechner bleiben sollen.",
          "**Zu viele parallele Modellaufrufe.** Der [Leitfaden](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) rät, auf schwächeren Rechnern die Relevanzbewertung durch das LLM abzuschalten.",
          "**Fehler beim Hochladen oder Indexieren.** Ein länger offener [Nutzerbericht](https://github.com/Cinnamon/kotaemon/issues/143) beschreibt sie; lesen Sie ihn vor einer Neuinstallation.",
          "**Docker stürzt mit „Illegal instruction“ ab.** [Nutzer melden](https://github.com/Cinnamon/kotaemon/issues/689) dies auf manchen Linux-Rechnern."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Ihre Dateien liegen im Ordner `ktem_app_data` Ihrer Installation; die gewählten Modelle bestimmen, was nach außen geht.**"
        ],
        items: [
          "Die Ersteinrichtung wählt die Cohere-API vor und nennt sie empfohlen; die lokale Option müssen Sie selbst wählen.",
          "Die mitgelieferte Konfiguration setzt Cohere-Reranking als Standard. Prüfen Sie das, wenn Dokumente Ihren Rechner nicht verlassen dürfen.",
          "Die App startet mit dem Login `admin` / `admin`.",
          "Der letzte Commit im Hauptzweig stammt vom 30. Mai 2026."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemon und Alternativen",
        itemHeadings: true,
        content: [
          "Auch diese Werkzeuge beantworten Fragen aus eigenen Dokumenten."
        ],
        columns: [
          "Werkzeug",
          "Passend, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Kotaemon",
            "Passend, wenn": "Sie eine anpassbare Weboberfläche mit markierten Quellen wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Passend, wenn": "Sie eine Desktop-App zum Chatten mit Dateien wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[PrivateGPT](/de/power-local-llm/privategpt-review)",
            "Passend, wenn": "Sie ein privates Frage-Antwort-System für Dokumente wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Open Notebook](/de/power-local-llm/open-notebook-review)",
            "Passend, wenn": "Sie ein Recherche-Notizbuch mit Podcasts wollen",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[RAGFlow](/de/power-local-llm/ragflow-document-understanding-rag-review)",
            "Passend, wenn": "Sie komplexe Dokumente tief auswerten wollen",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Kotaemon kostenlos?",
            a: "Der Code steht unter Apache-2.0. Kosten entstehen nur, wenn Sie eine kostenpflichtige Cloud-API anbinden."
          },
          {
            q: "Wird Kotaemon noch gepflegt?",
            a: "Das Repository zeigt seit dem 14. Juli 2026 keinen Push. Die README enthält keine Einstellungsankündigung; prüfen Sie das Repository, bevor Sie sich darauf verlassen."
          },
          {
            q: "Ist eine Grafikkarte nötig?",
            a: "Die Dokumentation nennt keine GPU-Anforderung. Das Tempo lokaler Modelle hängt von Ihrer Hardware ab."
          },
          {
            q: "Gibt es eine Desktop-App?",
            a: "Es ist eine Web-App: Sie öffnen sie im Browser auf dem Rechner oder Server, auf dem sie läuft."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Kotaemon passt, wenn Sie Antworten aus Dokumenten mit sichtbaren Quellen in einer selbst gehosteten Oberfläche wollen und Modelle selbst konfigurieren.",
          "Die Vorbehalte: Das letzte Repository-Update stammt vom 14. Juli 2026, der vorgeschlagene Anbieter ist ein Cloud-Dienst, und die Skript-Installation ist nicht signiert."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — Funktionen, Lizenz, Docker und Installation aus dem Quellcode.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — Installationsskripte und Standard-Login.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama und llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — Standard-Reranker und Einstellungen.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — Version 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — Anschrift des Betreibers."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — Optionen für Dokumenten-Chat im Vergleich.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-es.webp",
    title: "Reseña de Kotaemon: chat de documentos con citas visibles",
    seoTitle: "Reseña de Kotaemon: chat de documentos con citas visibles",
    intro: "Kotaemon es una interfaz web de código abierto para hacer preguntas sobre tus propios documentos, con citas. La ejecutas tú y eliges un modelo local o una API en la nube. Esta reseña cubre la instalación, los modelos locales, qué puede salir de tu equipo, el estado de las actualizaciones y las alternativas.",
    metaDescription: "Kotaemon es una app web Apache 2.0 para preguntar a tus documentos, con citas resaltadas en un visor PDF. Admite modelos locales con Ollama.",
    twitterDescription: "Kotaemon es una app web Apache 2.0 para preguntar a tus documentos, con citas resaltadas en un visor PDF. Admite modelos locales con Ollama.",
    audience: "Quienes quieren un chat con documentos autoalojado y con citas y pueden ejecutar un script o Docker, y desarrolladores que crean su propio flujo RAG.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "kotaemon reseña",
      "kotaemon ollama",
      "instalar kotaemon",
      "chat con documentos autoalojado",
      "interfaz rag código abierto"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kotaemon responde preguntas con tus documentos y muestra los pasajes citados, resaltados, en un visor PDF del navegador.** Es una aplicación web autoalojada con licencia Apache 2.0 que puede usar modelos locales con Ollama o llama-cpp-python. La configuración inicial sugiere un proveedor en la nube y la última actualización del repositorio es del 14 de julio de 2026.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Kotaemon funcionar totalmente en local?",
        answer: "Según el proyecto, sí: elige «Local LLM» en la configuración inicial y conecta Ollama, o usa un modelo GGUF con llama-cpp-python. Revisa también los ajustes de recuperación, porque la configuración incluida marca el reordenamiento de Cohere como predeterminado. Cada respuesta incluye citas que puedes abrir y ver resaltadas en el PDF de origen.",
        bullets: [
          "Licencia Apache-2.0; los proveedores en la nube te cobran directamente si los usas.",
          "Scripts para Windows, macOS y Linux, o imágenes Docker para amd64 y arm64.",
          "Cambia el acceso predeterminado admin / admin tras entrar por primera vez."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Conseguir Kotaemon",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Kotaemon",
        anchor: "setup"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-kotaemon"
      },
      {
        label: "Modelos locales",
        anchor: "local-setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidad y límites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kotaemon es una herramienta de código abierto para chatear con tus documentos desde el navegador."
          },
          {
            type: "plain-terms",
            text: "Subes archivos, preguntas y recibes respuestas con los pasajes del archivo original resaltados."
          }
        ],
        items: [
          "Combina búsqueda de texto completo y vectorial con reordenamiento, y avisa si los pasajes recuperados son poco relevantes.",
          "Acceso multiusuario con colecciones de archivos privadas y públicas.",
          "Ofrece descomposición de preguntas, agentes ReAct y ReWOO e indexación GraphRAG opcional.",
          "La versión 0.12.0 se publicó el 31 de mayo de 2026."
        ],
        callouts: [
          {
            type: "warning",
            text: "**El repositorio no se actualiza desde el 14 de julio de 2026.** Es posible que el proyecto ya no se mantenga; revisa el [repositorio](https://github.com/Cinnamon/kotaemon) antes de depender de él."
          },
          {
            type: "note",
            text: "Basado en el repositorio y la documentación, leídos el 1 de enero de 2027. PromptQuorum no ha instalado ni probado Kotaemon."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Conseguir Kotaemon",
        content: [
          "**Para instalar con script, descarga `kotaemon-app.zip` de la última versión, descomprímelo e inicia el script de tu sistema en la carpeta `scripts`.** En Windows basta un doble clic en `run_windows.bat`; en macOS se abre `run_macos.sh` con Terminal; en Linux ejecuta `bash run_linux.sh`. El script descarga lo necesario y abre la aplicación en el navegador."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[Documentación de Kotaemon](https://cinnamon.github.io/kotaemon/)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Kotaemon en GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            Elemento: "Descarga (v0.12.0)",
            Enlace: "[Versión v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            Elemento: "Guía de modelos locales",
            Enlace: "[Configurar modelos locales](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            Elemento: "Demo en línea",
            Enlace: "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        note: "El script no es un instalador firmado. El README recomienda usar Docker (imágenes `main-lite`, `main-full` y `main-ollama`, puerto 7860). La demo en línea se ejecuta en Hugging Face, no en tu ordenador."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Kotaemon",
        content: [
          "**Los pasos siguen la [guía de instalación](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) y la [guía de modelos locales](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md).**"
        ],
        numberedItems: [
          "Descarga kotaemon-app.zip de la última versión y descomprímelo.",
          "Ejecuta en la carpeta scripts el script de tu sistema; en Linux, bash run_linux.sh.",
          "Entra con admin / admin y cambia la contraseña.",
          "Elige «Local LLM» en la configuración inicial y descarga un modelo de chat y uno de embeddings con ollama pull.",
          "Configura el modelo de embeddings local para la colección de archivos.",
          "En los ajustes de recuperación, elige un modelo local de relevancia o desactívalo."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Kotaemon"
        ],
        rows: [
          {
            Atributo: "Versión",
            Kotaemon: "0.12.0 (31 de mayo de 2026)"
          },
          {
            Atributo: "Última actualización",
            Kotaemon: "14 de julio de 2026"
          },
          {
            Atributo: "Licencia",
            Kotaemon: "Apache-2.0"
          },
          {
            Atributo: "Plataforma",
            Kotaemon: "Windows, macOS, Linux, Docker"
          },
          {
            Atributo: "Modelos locales",
            Kotaemon: "Ollama, llama-cpp-python"
          },
          {
            Atributo: "Precio",
            Kotaemon: "Gratis; la nube se paga aparte"
          },
          {
            Atributo: "Responsable",
            Kotaemon: "Cinnamon (cinnamon.ai, Tokio)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "Qué hace Kotaemon",
        content: [
          "**Kotaemon indexa tus archivos y responde preguntas sobre ellos con citas en un visor PDF del navegador.** Está construido con Gradio y es también un framework para quien quiera crear su propio flujo de recuperación.",
          "La instalación ligera lee `.pdf`, `.html`, `.mhtml` y `.xlsx`. Otros formatos como `.docx` requieren el paquete Unstructured, incluido en la imagen Docker completa.",
          "Para escaneos, tablas y figuras puedes elegir Docling o PaddleOCR, que funcionan en local, o los servicios en línea de Azure y Adobe."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelos locales con Ollama",
        content: [
          "**Instala Ollama, descarga un modelo de chat y uno de embeddings y selecciónalos en Kotaemon.** La documentación no indica hardware mínimo; aconseja un modelo unos 2 GB menor que la memoria disponible."
        ],
        columns: [
          "Paso",
          "Qué hacer"
        ],
        rows: [
          {
            Paso: "Configuración inicial",
            "Qué hacer": "Elegir «Local LLM»"
          },
          {
            Paso: "Modelos",
            "Qué hacer": "`ollama pull` para chat y embeddings"
          },
          {
            Paso: "Valores del formulario",
            "Qué hacer": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            Paso: "Colección de archivos",
            "Qué hacer": "Fijar un embedding local"
          },
          {
            Paso: "Ajustes de recuperación",
            "Qué hacer": "Puntuación local o desactivada"
          },
          {
            Paso: "Docker",
            "Qué hacer": "Usar `host.docker.internal`"
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**El [README](https://github.com/Cinnamon/kotaemon) indica requisitos de software y una regla de memoria, no un equipo mínimo.**"
        ],
        items: [
          "**Software:** Python 3.10 o posterior; Docker es opcional.",
          "**Memoria:** para modelos GGUF, elige un archivo unos 2 GB menor que la memoria disponible.",
          "**Docker:** el proyecto prueba imágenes linux/amd64 y linux/arm64.",
          "**Otros formatos:** .docx y similares necesitan el paquete Unstructured."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Sube PDF a una colección, haz una pregunta y abre la cita para ver el pasaje resaltado.",
          "Usa la descomposición de preguntas para consultas con varias partes.",
          "Comparte una colección pública con otros usuarios de la misma instalación.",
          "Copia la carpeta ktem_app_data para llevar tu instalación a otro equipo."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Usar localhost desde Docker.** La [guía](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) indica host.docker.internal para llegar a Ollama en el host.",
          "**Quedarte con la nube por defecto.** Cohere viene preseleccionado; elige Local LLM si tus documentos deben quedarse en tu equipo.",
          "**Demasiadas llamadas paralelas al modelo.** La [guía](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) sugiere desactivar la puntuación de relevancia con LLM en equipos modestos.",
          "**Errores al subir o indexar.** Un [informe de usuario](https://github.com/Cinnamon/kotaemon/issues/143) abierto desde hace tiempo los describe; léelo antes de reinstalar.",
          "**Docker falla con «Illegal instruction».** [Hay usuarios que lo reportan](https://github.com/Cinnamon/kotaemon/issues/689) en algunos equipos Linux."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Tus archivos se guardan en la carpeta `ktem_app_data` de tu instalación; los modelos que elijas deciden qué se envía fuera.**"
        ],
        items: [
          "La configuración inicial preselecciona la API de Cohere como recomendada; la opción local hay que elegirla aparte.",
          "La configuración incluida marca el reordenamiento de Cohere como predeterminado: revísala si los documentos no deben salir de tu equipo.",
          "La aplicación arranca con el acceso `admin` / `admin`.",
          "El último commit de la rama principal es del 30 de mayo de 2026."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemon frente a alternativas",
        itemHeadings: true,
        content: [
          "Estas herramientas también responden preguntas sobre tus documentos."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Kotaemon",
            "Elígela si": "Quieres una interfaz web configurable con citas resaltadas",
            Precio: "Gratis"
          },
          {
            Herramienta: "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres una app de escritorio para chatear con archivos",
            Precio: "Gratis"
          },
          {
            Herramienta: "[PrivateGPT](/es/power-local-llm/privategpt-review)",
            "Elígela si": "Quieres un sistema privado de preguntas sobre documentos",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Open Notebook](/es/power-local-llm/open-notebook-review)",
            "Elígela si": "Quieres un cuaderno de investigación con pódcasts",
            Precio: "Gratis"
          },
          {
            Herramienta: "[RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review)",
            "Elígela si": "Quieres analizar a fondo documentos complejos",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Kotaemon es gratis?",
            a: "El código tiene licencia Apache-2.0. Solo hay costes si conectas una API en la nube de pago."
          },
          {
            q: "¿Sigue mantenido Kotaemon?",
            a: "El repositorio no registra ningún push desde el 14 de julio de 2026. El README no anuncia el fin del proyecto; revisa el repositorio antes de depender de él."
          },
          {
            q: "¿Necesita tarjeta gráfica?",
            a: "La documentación no indica ningún requisito de GPU. La velocidad con modelos locales depende de tu hardware."
          },
          {
            q: "¿Hay app de escritorio?",
            a: "Es una aplicación web: la abres en el navegador en el equipo o servidor donde se ejecuta."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Kotaemon encaja si quieres respuestas sobre documentos con citas visibles en una interfaz autoalojada y configurar tú los modelos.",
          "Las reservas: la última actualización del repositorio es del 14 de julio de 2026, el proveedor sugerido al inicio es un servicio en la nube y el script no es un instalador firmado."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — funciones, licencia, Docker e instalación desde código.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — scripts de instalación y acceso predeterminado.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama y llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — reordenador predeterminado y ajustes.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — versión 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — dirección del responsable."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — comparación de opciones para chatear con documentos.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-fr.webp",
    title: "Avis Kotaemon : vos documents avec citations surlignées",
    seoTitle: "Avis Kotaemon : vos documents avec citations surlignées",
    intro: "Kotaemon est une interface web open source qui répond à des questions sur vos propres documents, avec des citations. Vous l’exécutez vous-même et choisissez un modèle local ou une API cloud. Cet article couvre l’installation, les modèles locaux, les données qui peuvent sortir, le suivi du projet et les alternatives.",
    metaDescription: "Kotaemon est une application web Apache 2.0 pour interroger vos documents, avec citations surlignées dans un lecteur PDF. Modèles Ollama locaux.",
    twitterDescription: "Kotaemon est une application web Apache 2.0 pour interroger vos documents, avec citations surlignées dans un lecteur PDF. Modèles Ollama locaux.",
    audience: "Les personnes qui veulent un chat documentaire auto-hébergé avec citations et savent lancer un script ou Docker, ainsi que les développeurs de pipelines RAG.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "kotaemon avis",
      "kotaemon ollama",
      "installer kotaemon",
      "chat documents auto-hébergé",
      "interface rag open source"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kotaemon répond à partir de vos documents et affiche les passages cités, surlignés, dans un lecteur PDF intégré au navigateur.** Cette application web auto-hébergée sous Apache 2.0 peut utiliser des modèles locaux via Ollama ou llama-cpp-python. L’écran de premier lancement propose un fournisseur cloud, et la dernière mise à jour du dépôt date du 14 juillet 2026.",
    quickAnswerTop: {
      fr: {
        question: "Kotaemon peut-il fonctionner entièrement en local ?",
        answer: "D’après le projet, oui : choisissez « Local LLM » au premier lancement et connectez Ollama, ou utilisez un modèle GGUF via llama-cpp-python. Vérifiez aussi les réglages de recherche, car la configuration fournie définit le reclassement Cohere par défaut. Chaque réponse est accompagnée de citations consultables, surlignées dans le PDF source.",
        bullets: [
          "Licence Apache-2.0 ; les fournisseurs cloud vous facturent directement si vous les utilisez.",
          "Scripts pour Windows, macOS et Linux, ou images Docker pour amd64 et arm64.",
          "Changez l’identifiant par défaut admin / admin dès la première connexion."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Kotaemon",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Kotaemon",
        anchor: "setup"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctions",
        anchor: "what-is-kotaemon"
      },
      {
        label: "Modèles locaux",
        anchor: "local-setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Confidentialité et limites",
        anchor: "privacy"
      },
      {
        label: "Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "FAQ",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kotaemon est un outil open source pour discuter avec vos documents dans le navigateur."
          },
          {
            type: "plain-terms",
            text: "Vous importez des fichiers, posez des questions et recevez des réponses avec les passages sources surlignés."
          }
        ],
        items: [
          "Associe recherche plein texte et vectorielle avec reclassement, et signale les passages peu pertinents.",
          "Connexion multi-utilisateur avec collections de fichiers privées et publiques.",
          "Propose la décomposition de questions, des agents ReAct et ReWOO et une indexation GraphRAG en option.",
          "La version 0.12.0 est sortie le 31 mai 2026."
        ],
        callouts: [
          {
            type: "warning",
            text: "**Aucune mise à jour du dépôt depuis le 14 juillet 2026.** Le projet n’est peut-être plus maintenu : vérifiez le [dépôt](https://github.com/Cinnamon/kotaemon) avant de vous y fier."
          },
          {
            type: "note",
            text: "D’après le dépôt et la documentation, lus le 1er janvier 2027. PromptQuorum n’a ni installé ni testé Kotaemon."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Kotaemon",
        content: [
          "**Pour l’installation par script, téléchargez `kotaemon-app.zip` depuis la dernière version, décompressez-le et lancez le script de votre système dans le dossier `scripts`.** Sous Windows, double-cliquez sur `run_windows.bat` ; sous macOS, ouvrez `run_macos.sh` avec Terminal ; sous Linux, lancez `bash run_linux.sh`. Le script télécharge le nécessaire puis ouvre l’application dans le navigateur."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[Documentation Kotaemon](https://cinnamon.github.io/kotaemon/)"
          },
          {
            "Élément": "Code source",
            Lien: "[Kotaemon sur GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            "Élément": "Téléchargement (v0.12.0)",
            Lien: "[Version v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            "Élément": "Guide des modèles locaux",
            Lien: "[Configurer des modèles locaux](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            "Élément": "Démo en ligne",
            Lien: "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        note: "Le script n’est pas un installateur signé. Le README recommande plutôt Docker (images `main-lite`, `main-full` et `main-ollama`, port 7860). La démo en ligne tourne sur Hugging Face, pas sur votre ordinateur."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Kotaemon",
        content: [
          "**Les étapes suivent le [guide d’installation](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) et le [guide des modèles locaux](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md).**"
        ],
        numberedItems: [
          "Téléchargez kotaemon-app.zip depuis la dernière version et décompressez-le.",
          "Lancez dans le dossier scripts le script de votre système ; sous Linux, bash run_linux.sh.",
          "Connectez-vous avec admin / admin et changez le mot de passe.",
          "Choisissez « Local LLM » au premier lancement, puis récupérez un modèle de chat et un modèle d’embedding avec ollama pull.",
          "Définissez le modèle d’embedding local pour la collection de fichiers.",
          "Dans les réglages de recherche, choisissez un modèle local de pertinence ou désactivez cette notation."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Kotaemon"
        ],
        rows: [
          {
            "Critère": "Version",
            Kotaemon: "0.12.0 (31 mai 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            Kotaemon: "14 juillet 2026"
          },
          {
            "Critère": "Licence",
            Kotaemon: "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            Kotaemon: "Windows, macOS, Linux, Docker"
          },
          {
            "Critère": "Modèles locaux",
            Kotaemon: "Ollama, llama-cpp-python"
          },
          {
            "Critère": "Prix",
            Kotaemon: "Gratuit ; cloud facturé à part"
          },
          {
            "Critère": "Mainteneur",
            Kotaemon: "Cinnamon (cinnamon.ai, Tokyo)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "Ce que fait Kotaemon",
        content: [
          "**Kotaemon indexe vos fichiers et répond aux questions avec des citations affichées dans une visionneuse PDF du navigateur.** Construit avec Gradio, c’est aussi un framework pour créer son propre pipeline de recherche.",
          "L’installation légère lit les `.pdf`, `.html`, `.mhtml` et `.xlsx`. D’autres formats comme `.docx` demandent le paquet Unstructured, inclus dans l’image Docker complète.",
          "Pour les scans, tableaux et figures, vous pouvez choisir Docling ou PaddleOCR, exécutés en local, ou les services en ligne d’Azure et d’Adobe."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modèles locaux avec Ollama",
        content: [
          "**Installez Ollama, téléchargez un modèle de discussion et un modèle d’embeddings, puis sélectionnez-les dans Kotaemon.** La documentation n’indique aucun matériel minimal ; elle conseille un modèle environ 2 Go plus petit que la mémoire disponible."
        ],
        columns: [
          "Étape",
          "Action"
        ],
        rows: [
          {
            "Étape": "Premier lancement",
            Action: "Choisir « Local LLM »"
          },
          {
            "Étape": "Modèles",
            Action: "`ollama pull` pour chat et embeddings"
          },
          {
            "Étape": "Valeurs proposées",
            Action: "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            "Étape": "Collection de fichiers",
            Action: "Définir un embedding local"
          },
          {
            "Étape": "Réglages de recherche",
            Action: "Notation locale ou désactivée"
          },
          {
            "Étape": "Docker",
            Action: "Utiliser `host.docker.internal`"
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Le [README](https://github.com/Cinnamon/kotaemon) indique les prérequis logiciels et une règle de mémoire, sans machine minimale.**"
        ],
        items: [
          "**Logiciel :** Python 3.10 ou plus ; Docker est facultatif.",
          "**Mémoire :** pour un modèle GGUF, choisissez un fichier plus petit d’environ 2 Go que la mémoire disponible.",
          "**Docker :** le projet teste les images linux/amd64 et linux/arm64.",
          "**Autres formats :** .docx et similaires exigent le paquet Unstructured."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "Ajoutez des PDF à une collection, posez une question et ouvrez la citation pour voir le passage surligné.",
          "Utilisez la décomposition de question pour les demandes en plusieurs parties.",
          "Partagez une collection publique avec les autres utilisateurs de la même installation.",
          "Sauvegardez le dossier ktem_app_data pour déplacer votre installation sur une autre machine."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Utiliser localhost depuis Docker.** Le [guide](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) demande host.docker.internal pour joindre Ollama sur l’hôte.",
          "**Garder le choix cloud par défaut.** Cohere est présélectionné au premier lancement ; prenez Local LLM si vos documents doivent rester sur la machine.",
          "**Trop d’appels parallèles au modèle.** Le [guide](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) conseille de désactiver la notation de pertinence par LLM sur une machine modeste.",
          "**Erreurs d’envoi ou d’indexation.** Un [signalement d’utilisateur](https://github.com/Cinnamon/kotaemon/issues/143) ouvert depuis longtemps les décrit ; lisez-le avant de réinstaller.",
          "**Docker s’arrête avec « Illegal instruction ».** [Des utilisateurs le signalent](https://github.com/Cinnamon/kotaemon/issues/689) sur certains hôtes Linux."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Vos fichiers sont stockés dans le dossier `ktem_app_data` de votre installation ; les modèles choisis déterminent ce qui est envoyé ailleurs.**"
        ],
        items: [
          "L’écran de premier lancement présélectionne l’API Cohere, marquée comme recommandée ; l’option locale doit être choisie.",
          "La configuration fournie définit le reclassement Cohere par défaut : vérifiez-la si vos documents ne doivent pas quitter la machine.",
          "L’application démarre avec l’identifiant `admin` / `admin`.",
          "Le dernier commit de la branche principale date du 30 mai 2026."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemon face aux alternatives",
        itemHeadings: true,
        content: [
          "Ces outils répondent aussi à des questions sur vos documents."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Kotaemon",
            "À choisir si": "Vous voulez une interface web configurable avec citations surlignées",
            Prix: "Gratuit"
          },
          {
            Outil: "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez une application de bureau pour discuter avec des fichiers",
            Prix: "Gratuit"
          },
          {
            Outil: "[PrivateGPT](/fr/power-local-llm/privategpt-review)",
            "À choisir si": "Vous voulez un système privé de questions-réponses documentaire",
            Prix: "Gratuit"
          },
          {
            Outil: "[Open Notebook](/fr/power-local-llm/open-notebook-review)",
            "À choisir si": "Vous voulez un carnet de recherche avec podcasts",
            Prix: "Gratuit"
          },
          {
            Outil: "[RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review)",
            "À choisir si": "Vous voulez analyser en profondeur des documents complexes",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Kotaemon est-il gratuit ?",
            a: "Le code est sous licence Apache-2.0. Des coûts n’apparaissent que si vous connectez une API cloud payante."
          },
          {
            q: "Kotaemon est-il encore maintenu ?",
            a: "Le dépôt ne montre aucun push depuis le 14 juillet 2026. Le README n’annonce pas l’arrêt du projet ; vérifiez le dépôt avant d’en dépendre."
          },
          {
            q: "Faut-il une carte graphique ?",
            a: "La documentation n’exige aucun GPU. La vitesse des modèles locaux dépend de votre matériel."
          },
          {
            q: "Existe-t-il une application de bureau ?",
            a: "C’est une application web : on l’ouvre dans le navigateur sur la machine ou le serveur qui l’exécute."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Kotaemon convient si vous voulez des réponses sur vos documents avec citations visibles dans une interface auto-hébergée et configurer les modèles vous-même.",
          "Les réserves : la dernière mise à jour du dépôt date du 14 juillet 2026, le fournisseur proposé au départ est un service cloud et le script n’est pas un installateur signé."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — fonctions, licence, Docker et installation depuis le code.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — scripts d’installation et identifiant par défaut.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama et llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — reclasseur par défaut et réglages.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — version 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — adresse du mainteneur."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — les options de chat documentaire comparées.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-ja.webp",
    title: "Kotaemonレビュー：引用箇所を強調する文書チャット",
    seoTitle: "Kotaemonレビュー：引用箇所を強調する文書チャット",
    intro: "Kotaemonは、自分の文書に質問すると出典付きで回答するオープンソースのWebインターフェースです。自分で動かし、ローカルモデルかクラウドAPIを選びます。本記事では導入方法、ローカルモデルの設定、外部に送られうるデータ、更新状況、代替ツールを扱います。",
    metaDescription: "KotaemonはApache 2.0の文書チャット用Webアプリです。回答の引用箇所をPDFビューアで強調表示します。OllamaやGGUFのローカルモデルも利用でき、自前で運用できます。",
    twitterDescription: "KotaemonはApache 2.0の文書チャット用Webアプリです。回答の引用箇所をPDFビューアで強調表示します。OllamaやGGUFのローカルモデルも利用でき、自前で運用できます。",
    audience: "出典付きの文書チャットを自前で運用したく、インストールスクリプトかDockerを実行できる方や、独自のRAGパイプラインを作る開発者向け。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "kotaemon レビュー",
      "kotaemon ollama",
      "kotaemon インストール",
      "文書チャット ローカル",
      "オープンソース RAG"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kotaemonは自分の文書をもとに回答し、引用した箇所をブラウザ内のPDFビューアで強調表示します。** Apache 2.0のセルフホスト型Webアプリで、Ollamaやllama-cpp-pythonでローカルモデルを使えます。初回設定画面はクラウド事業者を勧め、リポジトリの最終更新は2026年7月14日です。",
    quickAnswerTop: {
      ja: {
        question: "Kotaemonは完全にローカルで動きますか？",
        answer: "プロジェクトによれば可能です。初回設定で「Local LLM」を選んでOllamaに接続するか、llama-cpp-python経由でGGUFモデルを使います。同梱設定ではCohereのリランキングが既定のため、検索設定も確認してください。どの回答にも引用が付き、元のPDF上で強調表示して確認できます。",
        bullets: [
          "Apache-2.0ライセンス。クラウドを使う場合は事業者から直接請求されます。",
          "Windows・macOS・Linux用の起動スクリプト、またはamd64・arm64向けDockerイメージ。",
          "初回ログイン後、既定の admin / admin を変更してください。"
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "結論",
        anchor: "quick-answer"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Kotaemonのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-kotaemon"
      },
      {
        label: "ローカルモデル設定",
        anchor: "local-setup"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制限",
        anchor: "privacy"
      },
      {
        label: "代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "評価",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kotaemonは、ブラウザで自分の文書と会話するためのオープンソースツールです。"
          },
          {
            type: "plain-terms",
            text: "ファイルを読み込んで質問すると、元の文書の該当箇所を強調表示した回答が返ります。"
          }
        ],
        items: [
          "全文検索とベクトル検索にリランキングを組み合わせ、関連度が低い場合は警告します。",
          "複数ユーザーのログインと、非公開・公開のファイルコレクションに対応します。",
          "質問の分解、ReActとReWOOのエージェント、任意のGraphRAGインデックスを備えます。",
          "バージョン0.12.0は2026年5月31日に公開されました。"
        ],
        callouts: [
          {
            type: "warning",
            text: "**リポジトリは2026年7月14日以降更新されていません。** 保守されていない可能性があるため、利用前に[リポジトリ](https://github.com/Cinnamon/kotaemon)を確認してください。"
          },
          {
            type: "note",
            text: "2027年1月1日に確認したリポジトリとドキュメントに基づきます。PromptQuorumはKotaemonを導入もテストもしていません。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kotaemonを入手する",
        content: [
          "**スクリプトで導入するには、最新リリースの `kotaemon-app.zip` をダウンロードして展開し、`scripts` フォルダ内のOS別スクリプトを起動します。** Windowsは `run_windows.bat` をダブルクリック、macOSは `run_macos.sh` をターミナルで開き、Linuxは `bash run_linux.sh` を実行します。必要なものを取得してブラウザでアプリが開きます。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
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
        note: "このスクリプトは署名付きインストーラーではありません。READMEはDockerを推奨しています（`main-lite`、`main-full`、`main-ollama`、ポート7860）。オンラインデモは手元ではなくHugging Face上で動きます。"
      },
      setup: {
        id: "setup",
        title: "Kotaemonのセットアップ手順",
        content: [
          "**手順は[インストール案内](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md)と[ローカルモデルの案内](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)に沿っています。**"
        ],
        numberedItems: [
          "最新リリースからkotaemon-app.zipをダウンロードして展開します。",
          "scriptsフォルダーにあるOS用のスクリプトを実行します。Linuxではbash run_linux.shです。",
          "admin / adminでログインし、パスワードを変更します。",
          "初回設定で「Local LLM」を選び、ollama pullでチャット用と埋め込み用のモデルを取得します。",
          "ファイルコレクションにローカルの埋め込みモデルを設定します。",
          "検索設定で関連度判定のモデルをローカルにするか、判定を無効にします。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Kotaemon"
        ],
        rows: [
          {
            "項目": "バージョン",
            Kotaemon: "0.12.0（2026年5月31日）"
          },
          {
            "項目": "最終更新",
            Kotaemon: "2026年7月14日"
          },
          {
            "項目": "ライセンス",
            Kotaemon: "Apache-2.0"
          },
          {
            "項目": "対応環境",
            Kotaemon: "Windows、macOS、Linux、Docker"
          },
          {
            "項目": "ローカルモデル",
            Kotaemon: "Ollama、llama-cpp-python"
          },
          {
            "項目": "料金",
            Kotaemon: "無料。クラウドは別途課金"
          },
          {
            "項目": "開発元",
            Kotaemon: "Cinnamon（cinnamon.ai、東京）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "Kotaemonでできること",
        content: [
          "**Kotaemonはファイルをインデックス化し、ブラウザ内のPDFビューアーで出典を示しながら質問に答えます。** Gradioで作られ、独自の検索パイプラインを作る開発者向けのフレームワークでもあります。",
          "軽量構成は `.pdf`、`.html`、`.mhtml`、`.xlsx` を読み込みます。`.docx` などはUnstructuredパッケージが必要で、フル版Dockerイメージに含まれます。",
          "スキャン、表、図には、ローカルで動くDoclingやPaddleOCR、またはオンラインのAzure・Adobeのサービスを選べます。"
        ]
      },
      details: {
        id: "local-setup",
        title: "Ollamaでローカルモデルを設定する",
        content: [
          "**Ollamaを入れ、チャット用と埋め込み用のモデルを取得して、Kotaemonで選びます。** ドキュメントに最低ハードウェアの記載はありません。空きメモリより約2 GB小さいモデルが勧められています。"
        ],
        columns: [
          "手順",
          "操作"
        ],
        rows: [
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
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**[README](https://github.com/Cinnamon/kotaemon)にはソフトウェア要件とメモリの目安があり、最低機種の指定はありません。**"
        ],
        items: [
          "**ソフトウェア：**Python 3.10以上。Dockerは任意です。",
          "**メモリ：**GGUFモデルは、空きメモリより約2 GB小さいファイルを選びます。",
          "**Docker：**プロジェクトはlinux/amd64とlinux/arm64のイメージをテストしています。",
          "**その他の形式：**.docxなどにはUnstructuredパッケージが必要です。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "PDFをコレクションに追加して質問し、引用を開いて強調された箇所を確認します。",
          "複数の要素がある質問には質問分解を使います。",
          "同じ環境のほかの利用者と公開コレクションを共有します。",
          "ktem_app_dataフォルダーをバックアップして別のPCへ移します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        items: [
          "**Dockerからlocalhostを使う。** [案内](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)では、ホストのOllamaにはhost.docker.internalを使います。",
          "**クラウドの初期設定のままにする。** 初回設定ではCohereが選ばれています。文書を手元に置きたい場合はLocal LLMを選びます。",
          "**モデルの並列呼び出しが多すぎる。** [案内](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)は、性能の低いPCではLLMによる関連度判定を無効にすることを勧めています。",
          "**アップロードや索引作成のエラー。** 長く続く[ユーザー報告](https://github.com/Cinnamon/kotaemon/issues/143)があります。再インストールの前に確認してください。",
          "**Dockerが「Illegal instruction」で落ちる。** 一部のLinux環境で[利用者が報告](https://github.com/Cinnamon/kotaemon/issues/689)しています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**ファイルはインストール先の `ktem_app_data` に保存されます。外部に何が送られるかは選ぶモデル次第です。**"
        ],
        items: [
          "初回設定ではCohere APIが推奨として選択済みで、ローカルは自分で選ぶ必要があります。",
          "同梱設定はCohereのリランキングが既定です。文書を外に出せない場合は見直してください。",
          "起動時のログインは `admin` / `admin` です。",
          "mainブランチの最後のコミットは2026年5月30日です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemonと代替ツール",
        itemHeadings: true,
        content: [
          "次のツールも自分の文書をもとに回答します。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Kotaemonは無料ですか？",
            a: "コードはApache-2.0です。有料のクラウドAPIを接続する場合のみ費用がかかります。"
          },
          {
            q: "Kotaemonは今も保守されていますか？",
            a: "2026年7月14日以降、リポジトリへのプッシュはありません。READMEに終了の告知はないため、利用前にリポジトリを確認してください。"
          },
          {
            q: "グラフィックカードは必要ですか？",
            a: "ドキュメントにGPU要件の記載はありません。ローカルモデルの速度はハードウェアに左右されます。"
          },
          {
            q: "デスクトップアプリはありますか？",
            a: "Webアプリです。実行しているパソコンやサーバーにブラウザでアクセスします。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: [
          "Kotaemonは、出典が見える文書回答を自前運用の画面で使いたく、モデル設定を自分でできる人に向いています。",
          "懸念は、リポジトリの最終更新が2026年7月14日であること、初回に勧められる事業者がクラウドであること、スクリプトが署名付きインストーラーでないことです。"
        ]
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — 機能、ライセンス、Docker、ソースからの導入。",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — 導入スクリプトと既定のログイン。",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollamaとllama-cpp-python。",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — 既定のリランカーと設定。",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — バージョン0.12.0。",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — 開発元の所在地。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文書チャットの選択肢を比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-zh.webp",
    title: "Kotaemon 评测：高亮引用原文的文档问答工具",
    seoTitle: "Kotaemon 评测：高亮引用原文的文档问答工具",
    intro: "Kotaemon 是一个开源网页界面，可以向自己的文档提问并获得带引用的回答。你自行运行它，并选择本地模型或云端 API。本文介绍安装方式、本地模型配置、可能发送到外部的数据、项目更新状态以及替代工具。",
    metaDescription: "Kotaemon 是采用 Apache 2.0 许可证的文档问答网页应用，在 PDF 阅读器中高亮显示引用段落，支持 Ollama 和 GGUF 本地模型，可自行部署。",
    twitterDescription: "Kotaemon 是采用 Apache 2.0 许可证的文档问答网页应用，在 PDF 阅读器中高亮显示引用段落，支持 Ollama 和 GGUF 本地模型，可自行部署。",
    audience: "希望自托管带引用的文档问答、能运行安装脚本或 Docker 的用户，以及搭建自有 RAG 流程的开发者。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "kotaemon 评测",
      "kotaemon ollama",
      "kotaemon 安装",
      "自托管文档问答",
      "开源 RAG 界面"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kotaemon 根据你的文档回答问题，并在浏览器内的 PDF 阅读器中高亮显示引用的段落。** 它是采用 Apache 2.0 许可证的自托管网页应用，可通过 Ollama 或 llama-cpp-python 使用本地模型。首次设置页面推荐云端服务商，代码仓库最后一次更新是2026年7月14日。",
    quickAnswerTop: {
      zh: {
        question: "Kotaemon 能完全在本地运行吗？",
        answer: "项目说明可以：在首次设置中选择“Local LLM”并连接 Ollama，或通过 llama-cpp-python 使用 GGUF 模型。同时请检查检索设置，因为随附配置把 Cohere 重排序设为默认。每个回答都附带引用，可以打开并在源 PDF 中查看高亮内容。",
        bullets: [
          "Apache-2.0 许可；若使用云端服务商，由其直接向你收费。",
          "提供 Windows、macOS、Linux 启动脚本，以及 amd64 和 arm64 的 Docker 镜像。",
          "首次登录后请修改默认账号 admin / admin。"
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何设置 Kotaemon",
        anchor: "setup"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-kotaemon"
      },
      {
        label: "本地模型配置",
        anchor: "local-setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "替代工具",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kotaemon 是一款在浏览器中与自己文档对话的开源工具。"
          },
          {
            type: "plain-terms",
            text: "上传文件、提出问题，得到的回答会高亮显示原文中的对应段落。"
          }
        ],
        items: [
          "结合全文检索与向量检索并进行重排序，检索内容相关度低时会提示。",
          "支持多用户登录，以及私有和公开的文件集合。",
          "提供问题分解、ReAct 和 ReWOO 代理，以及可选的 GraphRAG 索引。",
          "0.12.0 版本于2026年5月31日发布。"
        ],
        callouts: [
          {
            type: "warning",
            text: "**代码仓库自2026年7月14日起没有更新。** 该项目可能已无人维护，依赖它之前请先查看[代码仓库](https://github.com/Cinnamon/kotaemon)。"
          },
          {
            type: "note",
            text: "依据 2027年1月1日阅读的代码仓库和文档。PromptQuorum 未安装也未测试 Kotaemon。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Kotaemon",
        content: [
          "**脚本安装方式：从最新版本下载 `kotaemon-app.zip`，解压后运行 `scripts` 文件夹中对应系统的脚本。** Windows 双击 `run_windows.bat`；macOS 用“终端”打开 `run_macos.sh`；Linux 执行 `bash run_linux.sh`。脚本会下载所需组件，并在浏览器中打开应用。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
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
        note: "该脚本并非经过签名的安装程序。README 推荐使用 Docker（镜像 `main-lite`、`main-full`、`main-ollama`，端口 7860）。在线演示运行在 Hugging Face 上，而不是你的电脑上。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Kotaemon",
        content: [
          "**步骤依照[安装指南](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md)和[本地模型指南](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)。**"
        ],
        numberedItems: [
          "从最新版本下载 kotaemon-app.zip 并解压。",
          "运行 scripts 文件夹中适合你系统的脚本；Linux 用 bash run_linux.sh。",
          "用 admin / admin 登录并修改密码。",
          "首次设置时选择“Local LLM”，再用 ollama pull 下载对话模型和嵌入模型。",
          "为文件集合设置本地嵌入模型。",
          "在检索设置中选择本地相关性评分模型，或关闭该功能。"
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "属性",
          "Kotaemon"
        ],
        rows: [
          {
            "属性": "版本",
            Kotaemon: "0.12.0（2026年5月31日）"
          },
          {
            "属性": "最后更新",
            Kotaemon: "2026年7月14日"
          },
          {
            "属性": "许可证",
            Kotaemon: "Apache-2.0"
          },
          {
            "属性": "平台",
            Kotaemon: "Windows、macOS、Linux、Docker"
          },
          {
            "属性": "本地模型",
            Kotaemon: "Ollama、llama-cpp-python"
          },
          {
            "属性": "价格",
            Kotaemon: "免费；云端服务另行收费"
          },
          {
            "属性": "维护方",
            Kotaemon: "Cinnamon（cinnamon.ai，东京）"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "Kotaemon 能做什么",
        content: [
          "**Kotaemon 为你的文件建立索引，回答问题时在浏览器内的 PDF 查看器中显示引用。** 它基于 Gradio 构建，也是供开发者搭建自有检索流程的框架。",
          "精简安装可读取 `.pdf`、`.html`、`.mhtml` 和 `.xlsx`。`.docx` 等其他格式需要 Unstructured 软件包，完整版 Docker 镜像已包含。",
          "处理扫描件、表格和图片时，可选择本地运行的 Docling 或 PaddleOCR，或在线的 Azure 和 Adobe 服务。"
        ]
      },
      details: {
        id: "local-setup",
        title: "用 Ollama 配置本地模型",
        content: [
          "**安装 Ollama，拉取一个对话模型和一个嵌入模型，然后在 Kotaemon 中选用。** 文档没有给出最低硬件要求，只建议模型比可用内存小约 2 GB。"
        ],
        columns: [
          "步骤",
          "操作"
        ],
        rows: [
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
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**[README](https://github.com/Cinnamon/kotaemon) 给出软件要求和内存参考，没有规定最低机型。**"
        ],
        items: [
          "**软件：** Python 3.10 或更高版本，Docker 可选。",
          "**内存：** GGUF 模型应选比可用内存小约 2 GB 的文件。",
          "**Docker：** 项目测试 linux/amd64 和 linux/arm64 镜像。",
          "**其他格式：** .docx 等需要 Unstructured 软件包。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "把 PDF 加入文件集合后提问，打开引用查看高亮段落。",
          "对包含多个部分的问题使用问题分解。",
          "与同一安装的其他用户共享公开集合。",
          "备份 ktem_app_data 文件夹即可迁移到新电脑。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**在 Docker 中使用 localhost。**[指南](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)要求用 host.docker.internal 访问宿主机上的 Ollama。",
          "**保留云端默认设置。** 首次设置预选了 Cohere；若文档需要留在本机，请选择 Local LLM。",
          "**并行模型调用过多。**[指南](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)建议性能较弱的机器关闭 LLM 相关性评分。",
          "**上传或索引出错。** 一份长期存在的[用户报告](https://github.com/Cinnamon/kotaemon/issues/143)描述了此类问题，重装前先查看。",
          "**Docker 报“Illegal instruction”崩溃。** 有[用户反馈](https://github.com/Cinnamon/kotaemon/issues/689)在部分 Linux 主机上出现。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**文件保存在安装目录的 `ktem_app_data` 文件夹中；所选模型决定哪些内容会发送到外部。**"
        ],
        items: [
          "首次设置页面默认选中 Cohere API 并标为推荐，本地选项需要手动选择。",
          "随附配置把 Cohere 重排序设为默认；如果文档不能离开本机，请检查该设置。",
          "应用初始账号为 `admin` / `admin`。",
          "主分支最后一次提交在2026年5月30日。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemon 与替代工具",
        itemHeadings: true,
        content: [
          "以下工具同样可以基于你的文档回答问题。"
        ],
        columns: [
          "工具",
          "适用情况",
          "价格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Kotaemon 免费吗？",
            a: "代码采用 Apache-2.0 许可。只有接入付费云端 API 时才会产生费用。"
          },
          {
            q: "Kotaemon 还在维护吗？",
            a: "代码仓库自2026年7月14日起没有新的推送。README 中没有停止维护的声明，使用前请先查看仓库。"
          },
          {
            q: "需要显卡吗？",
            a: "文档没有提出 GPU 要求。本地模型的速度取决于硬件。"
          },
          {
            q: "有桌面应用吗？",
            a: "它是网页应用：在运行它的电脑或服务器上用浏览器打开。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "如果你想在自托管界面中获得引用清晰的文档回答，并愿意自己配置模型，Kotaemon 值得考虑。",
          "保留意见：代码仓库最后一次更新在2026年7月14日，首次推荐的服务商是云服务，脚本也不是经过签名的安装程序。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — 功能、许可证、Docker 与源码安装。",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — 安装脚本与默认账号。",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama 与 llama-cpp-python。",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — 默认重排序器与设置。",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — 0.12.0 版本。",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — 维护方地址。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 文档问答方案对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-pt.webp",
    title: "Análise do Kotaemon: chat de documentos com citações",
    seoTitle: "Análise do Kotaemon: chat de documentos com citações",
    intro: "O Kotaemon é uma interface web de código aberto para fazer perguntas sobre seus próprios documentos, com citações. Você o executa e escolhe um modelo local ou uma API na nuvem. Esta análise trata da instalação, dos modelos locais, do que pode sair da máquina, da situação das atualizações e das alternativas.",
    metaDescription: "O Kotaemon é um app web Apache 2.0 para perguntar aos seus documentos, com citações destacadas em um visor de PDF. Roda modelos locais do Ollama.",
    twitterDescription: "O Kotaemon é um app web Apache 2.0 para perguntar aos seus documentos, com citações destacadas em um visor de PDF. Roda modelos locais do Ollama.",
    audience: "Quem quer um chat com documentos auto-hospedado e com citações e consegue rodar um script ou Docker, além de desenvolvedores de pipelines RAG.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "kotaemon análise",
      "kotaemon ollama",
      "instalar kotaemon",
      "chat com documentos auto-hospedado",
      "interface rag código aberto"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Kotaemon responde perguntas com base nos seus documentos e mostra os trechos citados, destacados, em um visor de PDF no navegador.** É um aplicativo web auto-hospedado sob Apache 2.0 que pode usar modelos locais pelo Ollama ou llama-cpp-python. A configuração inicial sugere um provedor na nuvem, e a última atualização do repositório é de 14 de julho de 2026.",
    quickAnswerTop: {
      pt: {
        question: "O Kotaemon roda totalmente localmente?",
        answer: "Segundo o projeto, sim: escolha “Local LLM” na configuração inicial e conecte o Ollama, ou use um modelo GGUF com llama-cpp-python. Confira também as configurações de recuperação, pois a configuração incluída define o reranking da Cohere como padrão. Cada resposta traz citações que você pode abrir e ver destacadas no PDF de origem.",
        bullets: [
          "Licença Apache-2.0; provedores na nuvem cobram diretamente de você, se usados.",
          "Scripts para Windows, macOS e Linux, ou imagens Docker para amd64 e arm64.",
          "Troque o login padrão admin / admin após o primeiro acesso."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Kotaemon",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Kotaemon",
        anchor: "setup"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que faz",
        anchor: "what-is-kotaemon"
      },
      {
        label: "Modelos locais",
        anchor: "local-setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Privacidade e limites",
        anchor: "privacy"
      },
      {
        label: "Alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Kotaemon é uma ferramenta de código aberto para conversar com seus documentos no navegador."
          },
          {
            type: "plain-terms",
            text: "Você envia arquivos, faz perguntas e recebe respostas com os trechos do arquivo de origem destacados."
          }
        ],
        items: [
          "Combina busca textual e vetorial com reranking e avisa quando os trechos recuperados têm pouca relevância.",
          "Login para vários usuários com coleções de arquivos privadas e públicas.",
          "Oferece decomposição de perguntas, agentes ReAct e ReWOO e indexação GraphRAG opcional.",
          "A versão 0.12.0 foi lançada em 31 de maio de 2026."
        ],
        callouts: [
          {
            type: "warning",
            text: "**Sem atualização no repositório desde 14 de julho de 2026.** O projeto pode não ter mais manutenção; confira o [repositório](https://github.com/Cinnamon/kotaemon) antes de depender dele."
          },
          {
            type: "note",
            text: "Com base no repositório e na documentação, lidos em 1 de janeiro de 2027. O PromptQuorum não instalou nem testou o Kotaemon."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Kotaemon",
        content: [
          "**Para instalar com script, baixe `kotaemon-app.zip` da versão mais recente, descompacte e inicie o script do seu sistema na pasta `scripts`.** No Windows, dê um duplo clique em `run_windows.bat`; no macOS, abra `run_macos.sh` com o Terminal; no Linux, execute `bash run_linux.sh`. O script baixa o necessário e abre o aplicativo no navegador."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[Documentação do Kotaemon](https://cinnamon.github.io/kotaemon/)"
          },
          {
            Item: "Código-fonte",
            Link: "[Kotaemon no GitHub](https://github.com/Cinnamon/kotaemon)"
          },
          {
            Item: "Download (v0.12.0)",
            Link: "[Versão v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0)"
          },
          {
            Item: "Guia de modelos locais",
            Link: "[Configurar modelos locais](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)"
          },
          {
            Item: "Demonstração online",
            Link: "[Hugging Face Space](https://huggingface.co/spaces/cin-model/kotaemon-demo)"
          }
        ],
        note: "O script não é um instalador assinado. O README recomenda Docker (imagens `main-lite`, `main-full` e `main-ollama`, porta 7860). A demonstração online roda no Hugging Face, não no seu computador."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Kotaemon",
        content: [
          "**Os passos seguem o [guia de instalação](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) e o [guia de modelos locais](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md).**"
        ],
        numberedItems: [
          "Baixe o kotaemon-app.zip da versão mais recente e descompacte.",
          "Execute na pasta scripts o script do seu sistema; no Linux, bash run_linux.sh.",
          "Entre com admin / admin e troque a senha.",
          "Escolha “Local LLM” na configuração inicial e baixe um modelo de chat e um de embeddings com ollama pull.",
          "Defina o modelo de embeddings local para a coleção de arquivos.",
          "Nas configurações de recuperação, escolha um modelo local de relevância ou desligue essa pontuação."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Kotaemon"
        ],
        rows: [
          {
            Atributo: "Versão",
            Kotaemon: "0.12.0 (31 de maio de 2026)"
          },
          {
            Atributo: "Última atualização",
            Kotaemon: "14 de julho de 2026"
          },
          {
            Atributo: "Licença",
            Kotaemon: "Apache-2.0"
          },
          {
            Atributo: "Plataforma",
            Kotaemon: "Windows, macOS, Linux, Docker"
          },
          {
            Atributo: "Modelos locais",
            Kotaemon: "Ollama, llama-cpp-python"
          },
          {
            Atributo: "Preço",
            Kotaemon: "Grátis; nuvem cobrada à parte"
          },
          {
            Atributo: "Mantenedor",
            Kotaemon: "Cinnamon (cinnamon.ai, Tóquio)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "O que o Kotaemon faz",
        content: [
          "**O Kotaemon indexa seus arquivos e responde perguntas sobre eles com citações em um visualizador de PDF no navegador.** Feito com Gradio, também é um framework para quem quer criar o próprio pipeline de recuperação.",
          "A instalação leve lê `.pdf`, `.html`, `.mhtml` e `.xlsx`. Outros formatos como `.docx` exigem o pacote Unstructured, incluído na imagem Docker completa.",
          "Para digitalizações, tabelas e figuras, há Docling ou PaddleOCR, executados localmente, ou os serviços online da Azure e da Adobe."
        ]
      },
      details: {
        id: "local-setup",
        title: "Modelos locais com Ollama",
        content: [
          "**Instale o Ollama, baixe um modelo de chat e um de embeddings e selecione-os no Kotaemon.** A documentação não informa hardware mínimo; recomenda um modelo cerca de 2 GB menor que a memória disponível."
        ],
        columns: [
          "Passo",
          "O que fazer"
        ],
        rows: [
          {
            Passo: "Configuração inicial",
            "O que fazer": "Escolher “Local LLM”"
          },
          {
            Passo: "Modelos",
            "O que fazer": "`ollama pull` para chat e embeddings"
          },
          {
            Passo: "Padrões do formulário",
            "O que fazer": "`qwen2.5:7b`, `nomic-embed-text`"
          },
          {
            Passo: "Coleção de arquivos",
            "O que fazer": "Definir embedding local"
          },
          {
            Passo: "Recuperação",
            "O que fazer": "Pontuação local ou desativada"
          },
          {
            Passo: "Docker",
            "O que fazer": "Usar `host.docker.internal`"
          }
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O [README](https://github.com/Cinnamon/kotaemon) informa requisitos de software e uma regra de memória, sem máquina mínima.**"
        ],
        items: [
          "**Software:** Python 3.10 ou mais novo; Docker é opcional.",
          "**Memória:** para modelos GGUF, escolha um arquivo cerca de 2 GB menor que a memória disponível.",
          "**Docker:** o projeto testa imagens linux/amd64 e linux/arm64.",
          "**Outros formatos:** .docx e similares exigem o pacote Unstructured."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Envie PDFs a uma coleção, faça uma pergunta e abra a citação para ver o trecho destacado.",
          "Use a decomposição de perguntas em consultas com várias partes.",
          "Compartilhe uma coleção pública com outros usuários da mesma instalação.",
          "Faça backup da pasta ktem_app_data para levar a instalação a outro computador."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar localhost a partir do Docker.** O [guia](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) manda usar host.docker.internal para acessar o Ollama no host.",
          "**Manter a nuvem como padrão.** O Cohere vem pré-selecionado; escolha Local LLM se os documentos precisam ficar no seu computador.",
          "**Muitas chamadas paralelas ao modelo.** O [guia](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) sugere desligar a pontuação de relevância por LLM em máquinas mais fracas.",
          "**Erros de envio ou indexação.** Um [relato de usuário](https://github.com/Cinnamon/kotaemon/issues/143) aberto há muito tempo os descreve; leia antes de reinstalar.",
          "**O Docker trava com “Illegal instruction”.** [Usuários relatam isso](https://github.com/Cinnamon/kotaemon/issues/689) em alguns hosts Linux."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Seus arquivos ficam na pasta `ktem_app_data` da instalação; os modelos escolhidos decidem o que é enviado para fora.**"
        ],
        items: [
          "A configuração inicial já vem com a API da Cohere selecionada como recomendada; a opção local precisa ser escolhida.",
          "A configuração incluída define o reranking da Cohere como padrão; revise-a se os documentos não puderem sair da máquina.",
          "O aplicativo começa com o login `admin` / `admin`.",
          "O último commit na branch principal é de 30 de maio de 2026."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemon e alternativas",
        itemHeadings: true,
        content: [
          "Estas ferramentas também respondem perguntas sobre seus documentos."
        ],
        columns: [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Kotaemon",
            "Escolha quando": "Quiser uma interface web configurável com citações destacadas",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "Quiser um app de desktop para conversar com arquivos",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[PrivateGPT](/pt/power-local-llm/privategpt-review)",
            "Escolha quando": "Quiser um sistema privado de perguntas sobre documentos",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Open Notebook](/pt/power-local-llm/open-notebook-review)",
            "Escolha quando": "Quiser um caderno de pesquisa com podcasts",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review)",
            "Escolha quando": "Quiser analisar documentos complexos a fundo",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Kotaemon é gratuito?",
            a: "O código tem licença Apache-2.0. Só há custos se você conectar uma API paga na nuvem."
          },
          {
            q: "O Kotaemon ainda é mantido?",
            a: "O repositório não registra push desde 14 de julho de 2026. O README não anuncia o fim do projeto; confira o repositório antes de depender dele."
          },
          {
            q: "Precisa de placa de vídeo?",
            a: "A documentação não exige GPU. A velocidade com modelos locais depende do seu hardware."
          },
          {
            q: "Existe app de desktop?",
            a: "É um aplicativo web: você o abre no navegador no computador ou servidor que o executa."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Kotaemon serve a quem quer respostas sobre documentos com citações visíveis em uma interface auto-hospedada e aceita configurar os modelos.",
          "As ressalvas: a última atualização do repositório é de 14 de julho de 2026, o provedor sugerido no início é um serviço na nuvem e o script não é um instalador assinado."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — recursos, licença, Docker e instalação pelo código.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — scripts de instalação e login padrão.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama e llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — reranker padrão e configurações.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — versão 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — endereço do mantenedor."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — opções de chat com documentos comparadas.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-ar.webp",
    title: "مراجعة Kotaemon: محادثة المستندات مع تظليل الاقتباسات",
    seoTitle: "مراجعة Kotaemon: محادثة المستندات مع تظليل الاقتباسات",
    intro: "Kotaemon واجهة ويب مفتوحة المصدر تطرح عليها أسئلة حول مستنداتك فتجيب مع ذكر المراجع. تشغّلها بنفسك وتختار نموذجًا محليًا أو واجهة سحابية. تتناول هذه المراجعة التثبيت، والنماذج المحلية، وما قد يغادر جهازك، وحالة التحديثات، والبدائل.",
    metaDescription: "Kotaemon تطبيق ويب برخصة Apache 2.0 لسؤال مستنداتك، يظلّل الفقرات المقتبسة داخل عارض PDF، ويعمل مع نماذج محلية عبر Ollama.",
    twitterDescription: "Kotaemon تطبيق ويب برخصة Apache 2.0 لسؤال مستنداتك، يظلّل الفقرات المقتبسة داخل عارض PDF، ويعمل مع نماذج محلية عبر Ollama.",
    audience: "لمن يريد محادثة مستندات مع مراجع على خادمه ويستطيع تشغيل سكربت تثبيت أو Docker، وللمطورين الذين يبنون مسار RAG خاصًا بهم.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "مراجعة kotaemon",
      "kotaemon ollama",
      "تثبيت kotaemon",
      "محادثة المستندات محليا",
      "واجهة RAG مفتوحة المصدر"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يجيب Kotaemon من مستنداتك ويعرض الفقرات المقتبسة مظلَّلة في عارض PDF داخل المتصفح.** وهو تطبيق ويب تستضيفه بنفسك برخصة Apache 2.0، ويمكنه استخدام نماذج محلية عبر Ollama أو llama-cpp-python. تقترح شاشة الإعداد الأولى مزودًا سحابيًا، وآخر تحديث للمستودع بتاريخ 14 يوليو 2026.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Kotaemon محليًا بالكامل؟",
        answer: "يقول المشروع إن ذلك ممكن: اختر «Local LLM» في الإعداد الأول ووصّل Ollama، أو استخدم نموذج GGUF عبر llama-cpp-python. راجع أيضًا إعدادات الاسترجاع، لأن الإعدادات المرفقة تجعل إعادة الترتيب من Cohere افتراضية. ترافق كل إجابة اقتباسات يمكنك فتحها ورؤيتها مظللة في ملف PDF الأصلي.",
        bullets: [
          "ترخيص Apache-2.0؛ ويحاسبك المزود السحابي مباشرة إن استخدمته.",
          "سكربتات تشغيل لويندوز وmacOS وLinux، أو صور Docker لمعماريتي amd64 وarm64.",
          "غيّر بيانات الدخول الافتراضية admin / admin بعد أول دخول."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Kotaemon",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Kotaemon",
        anchor: "setup"
      },
      {
        label: "لمحة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "الوظائف",
        anchor: "what-is-kotaemon"
      },
      {
        label: "إعداد النماذج المحلية",
        anchor: "local-setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "الخصوصية والقيود",
        anchor: "privacy"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kotaemon أداة مفتوحة المصدر لمحادثة مستنداتك من المتصفح."
          },
          {
            type: "plain-terms",
            text: "ترفع الملفات وتسأل، فتحصل على إجابات مع تظليل المقاطع في الملف المصدر."
          }
        ],
        items: [
          "يجمع البحث النصي والمتجهي مع إعادة الترتيب، وينبّه عندما تكون المقاطع المسترجعة قليلة الصلة.",
          "تسجيل دخول لعدة مستخدمين مع مجموعات ملفات خاصة وعامة.",
          "يوفر تفكيك الأسئلة ووكلاء ReAct وReWOO وفهرسة GraphRAG اختيارية.",
          "صدر الإصدار 0.12.0 في 31 مايو 2026."
        ],
        callouts: [
          {
            type: "warning",
            text: "**لم يُحدَّث المستودع منذ 14 يوليو 2026.** قد لا يكون المشروع قيد الصيانة، فتحقق من [المستودع](https://github.com/Cinnamon/kotaemon) قبل الاعتماد عليه."
          },
          {
            type: "note",
            text: "استنادًا إلى المستودع والتوثيق كما قُرئا في 1 يناير 2027. لم يثبّت PromptQuorum أداة Kotaemon ولم يختبرها."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Kotaemon",
        content: [
          "**للتثبيت بالسكربت، نزّل `kotaemon-app.zip` من أحدث إصدار، وفك الضغط، ثم شغّل سكربت نظامك في مجلد `scripts`.** في ويندوز انقر مرتين على `run_windows.bat`؛ وفي macOS افتح `run_macos.sh` بتطبيق Terminal؛ وفي Linux نفّذ `bash run_linux.sh`. ينزّل السكربت ما يلزم ويفتح التطبيق في المتصفح."
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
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
        note: "السكربت ليس برنامج تثبيت موقّعًا. ويوصي ملف README باستخدام Docker (الصور `main-lite` و`main-full` و`main-ollama`، المنفذ 7860). العرض التجريبي يعمل على Hugging Face لا على جهازك."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Kotaemon",
        content: [
          "**تتبع الخطوات [دليل التثبيت](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) و[دليل النماذج المحلية](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md).**"
        ],
        numberedItems: [
          "نزّل kotaemon-app.zip من أحدث إصدار وفك ضغطه.",
          "شغّل من مجلد scripts النص المناسب لنظامك، وعلى Linux نفّذ bash run_linux.sh.",
          "سجّل الدخول بـ admin / admin وغيّر كلمة المرور.",
          "اختر «Local LLM» في الإعداد الأول ثم نزّل نموذج محادثة ونموذج تضمين بالأمر ollama pull.",
          "عيّن نموذج التضمين المحلي لمجموعة الملفات.",
          "في إعدادات الاسترجاع اختر نموذجًا محليًا لتقييم الصلة أو أوقف التقييم."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "لمحة سريعة",
        columns: [
          "الخاصية",
          "Kotaemon"
        ],
        rows: [
          {
            "الخاصية": "الإصدار",
            Kotaemon: "0.12.0 (31 مايو 2026)"
          },
          {
            "الخاصية": "آخر تحديث",
            Kotaemon: "14 يوليو 2026"
          },
          {
            "الخاصية": "الترخيص",
            Kotaemon: "Apache-2.0"
          },
          {
            "الخاصية": "المنصة",
            Kotaemon: "Windows وmacOS وLinux وDocker"
          },
          {
            "الخاصية": "النماذج المحلية",
            Kotaemon: "Ollama وllama-cpp-python"
          },
          {
            "الخاصية": "السعر",
            Kotaemon: "مجاني؛ السحابة بتكلفة مستقلة"
          },
          {
            "الخاصية": "الجهة المطورة",
            Kotaemon: "Cinnamon (cinnamon.ai، طوكيو)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "ماذا يفعل Kotaemon",
        content: [
          "**يفهرس Kotaemon ملفاتك ويجيب عن أسئلتك مع مراجع تظهر في عارض PDF داخل المتصفح.** وهو مبني على Gradio، ويصلح أيضًا إطار عمل للمطورين لبناء مسار استرجاع خاص.",
          "يقرأ التثبيت الخفيف ملفات `.pdf` و`.html` و`.mhtml` و`.xlsx`. أما الصيغ الأخرى مثل `.docx` فتحتاج إلى حزمة Unstructured المضمّنة في صورة Docker الكاملة.",
          "للمسوحات الضوئية والجداول والأشكال يمكنك اختيار Docling أو PaddleOCR اللذين يعملان محليًا، أو خدمتي Azure وAdobe عبر الإنترنت."
        ]
      },
      details: {
        id: "local-setup",
        title: "إعداد النماذج المحلية مع Ollama",
        content: [
          "**ثبّت Ollama ونزّل نموذج محادثة ونموذج تضمين، ثم اخترهما في Kotaemon.** لا يذكر التوثيق حدًا أدنى للعتاد، وينصح بنموذج أصغر من الذاكرة المتاحة بنحو 2 GB."
        ],
        columns: [
          "الخطوة",
          "ما عليك فعله"
        ],
        rows: [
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
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**يذكر [README](https://github.com/Cinnamon/kotaemon) متطلبات البرمجيات وقاعدة للذاكرة دون جهاز أدنى.**"
        ],
        items: [
          "**البرمجيات:** Python 3.10 أو أحدث، وDocker اختياري.",
          "**الذاكرة:** مع نماذج GGUF اختر ملفًا أصغر من الذاكرة المتاحة بنحو 2 GB.",
          "**Docker:** يختبر المشروع صورتَي linux/amd64 وlinux/arm64.",
          "**صيغ أخرى:** ملفات .docx وما شابهها تحتاج حزمة Unstructured."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "ارفع ملفات PDF إلى مجموعة واطرح سؤالًا ثم افتح الاقتباس لترى الفقرة مظللة.",
          "استخدم تفكيك السؤال للأسئلة متعددة الأجزاء.",
          "شارك مجموعة عامة مع مستخدمي التثبيت نفسه.",
          "انسخ مجلد ktem_app_data احتياطيًا لنقل التثبيت إلى جهاز جديد."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام localhost من داخل Docker.** يقول [الدليل](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) إن الوصول إلى Ollama على المضيف يكون عبر host.docker.internal.",
          "**الإبقاء على السحابة افتراضيًا.** Cohere محدد مسبقًا؛ اختر Local LLM إن أردت بقاء المستندات على جهازك.",
          "**كثرة استدعاءات النموذج المتوازية.** يقترح [الدليل](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) إيقاف تقييم الصلة بالنموذج على الأجهزة الضعيفة.",
          "**أخطاء الرفع أو الفهرسة.** يصفها [بلاغ مستخدم](https://github.com/Cinnamon/kotaemon/issues/143) قديم ما زال مفتوحًا، فراجعه قبل إعادة التثبيت.",
          "**تعطل Docker برسالة «Illegal instruction».** [يبلغ مستخدمون](https://github.com/Cinnamon/kotaemon/issues/689) عن ذلك في بعض أجهزة Linux."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**تُحفظ ملفاتك في مجلد `ktem_app_data` داخل التثبيت، وتحدد النماذج التي تختارها ما يُرسل إلى الخارج.**"
        ],
        items: [
          "شاشة الإعداد الأولى تحدد واجهة Cohere مسبقًا وتصفها بالموصى بها؛ أما الخيار المحلي فعليك اختياره.",
          "الإعدادات المرفقة تجعل إعادة الترتيب من Cohere افتراضية، فراجعها إن كان يجب ألا تغادر المستندات جهازك.",
          "يبدأ التطبيق ببيانات الدخول `admin` / `admin`.",
          "آخر إيداع في الفرع الرئيسي بتاريخ 30 مايو 2026."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemon مقابل البدائل",
        itemHeadings: true,
        content: [
          "هذه الأدوات تجيب أيضًا عن أسئلة حول مستنداتك."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Kotaemon مجاني؟",
            a: "الشيفرة بترخيص Apache-2.0. ولا تنشأ تكاليف إلا إذا وصّلت واجهة سحابية مدفوعة."
          },
          {
            q: "هل ما زال Kotaemon يُصان؟",
            a: "لا يُظهر المستودع أي دفع للتغييرات منذ 14 يوليو 2026. ولا يتضمن README إعلانًا بإنهاء المشروع، فراجع المستودع قبل الاعتماد عليه."
          },
          {
            q: "هل يحتاج إلى بطاقة رسومية؟",
            a: "لا يذكر التوثيق اشتراط وحدة GPU. وتعتمد سرعة النماذج المحلية على عتادك."
          },
          {
            q: "هل يوجد تطبيق سطح مكتب؟",
            a: "إنه تطبيق ويب: تفتحه في المتصفح على الجهاز أو الخادم الذي يشغّله."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Kotaemon من يريد إجابات من مستنداته مع مراجع ظاهرة في واجهة يستضيفها بنفسه، ويقبل ضبط النماذج.",
          "التحفظات: آخر تحديث للمستودع بتاريخ 14 يوليو 2026، والمزود المقترح أولًا خدمة سحابية، والسكربت ليس برنامج تثبيت موقّعًا."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — الميزات والترخيص وDocker والتثبيت من المصدر.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — سكربتات التثبيت وبيانات الدخول الافتراضية.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama وllama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — أداة إعادة الترتيب الافتراضية والإعدادات.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — الإصدار 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — عنوان الجهة المطورة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — مقارنة خيارات محادثة المستندات.",
          "[دليل تطبيقات الذكاء المحلي](/ar/directory) — المزيد من أدوات الذكاء المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-21",
    dateModified: "2026-12-21",
    next_refresh_due: "2027-06-21",
    theme: "Overview & Reference",
    heroImage: "/images/kotaemon-review-hero-ko.webp",
    title: "Kotaemon 리뷰: 인용을 강조해 주는 문서 채팅",
    seoTitle: "Kotaemon 리뷰: 인용을 강조해 주는 문서 채팅",
    intro: "Kotaemon은 내 문서에 질문하면 출처와 함께 답하는 오픈소스 웹 인터페이스입니다. 직접 실행하며 로컬 모델이나 클라우드 API를 선택합니다. 이 리뷰에서는 설치 방법, 로컬 모델 설정, 외부로 전송될 수 있는 데이터, 업데이트 상황, 대안을 다룹니다.",
    metaDescription: "Kotaemon은 Apache 2.0 라이선스의 문서 채팅 웹 앱입니다. 인용한 부분을 PDF 뷰어에서 강조해 보여 주며 Ollama 로컬 모델도 사용할 수 있습니다.",
    twitterDescription: "Kotaemon은 Apache 2.0 라이선스의 문서 채팅 웹 앱입니다. 인용한 부분을 PDF 뷰어에서 강조해 보여 주며 Ollama 로컬 모델도 사용할 수 있습니다.",
    audience: "출처가 표시되는 문서 채팅을 직접 운영하고 싶고 설치 스크립트나 Docker를 실행할 수 있는 사용자, 자체 RAG 파이프라인을 만드는 개발자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "kotaemon review",
    targetKeywords: [
      "kotaemon 리뷰",
      "kotaemon ollama",
      "kotaemon 설치",
      "자체 호스팅 문서 채팅",
      "오픈소스 RAG"
    ],
    current_models_mentioned: [
      "qwen2.5",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Kotaemon은 내 문서를 바탕으로 답하고, 인용한 부분을 브라우저 PDF 뷰어에서 강조해 보여 줍니다.** Apache 2.0 라이선스의 자체 호스팅 웹 앱으로 Ollama나 llama-cpp-python을 통해 로컬 모델을 쓸 수 있습니다. 첫 설정 화면은 클라우드 업체를 권하며, 저장소의 마지막 업데이트는 2026년 7월 14일입니다.",
    quickAnswerTop: {
      ko: {
        question: "Kotaemon은 완전히 로컬로 실행할 수 있나요?",
        answer: "프로젝트 설명에 따르면 가능합니다. 첫 설정에서 “Local LLM”을 선택해 Ollama를 연결하거나 llama-cpp-python으로 GGUF 모델을 사용하세요. 기본 설정이 Cohere 리랭킹을 기본값으로 지정하므로 검색 설정도 확인해야 합니다. 모든 답에는 인용이 붙어 원본 PDF에서 강조된 부분을 열어 볼 수 있습니다.",
        bullets: [
          "Apache-2.0 라이선스이며, 클라우드 업체를 쓰면 해당 업체가 직접 요금을 청구합니다.",
          "Windows, macOS, Linux용 실행 스크립트 또는 amd64·arm64용 Docker 이미지.",
          "첫 로그인 후 기본 계정 admin / admin을 변경하세요."
        ],
        updatedDate: "2026-12-21"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치하기",
        anchor: "get-it"
      },
      {
        label: "Kotaemon 설정 방법",
        anchor: "setup"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-kotaemon"
      },
      {
        label: "로컬 모델 설정",
        anchor: "local-setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 한계",
        anchor: "privacy"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "key-takeaways",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Kotaemon은 브라우저에서 내 문서와 대화하는 오픈소스 도구입니다."
          },
          {
            type: "plain-terms",
            text: "파일을 올리고 질문하면 원본 파일의 해당 구절을 강조 표시한 답을 받습니다."
          }
        ],
        items: [
          "전문 검색과 벡터 검색에 리랭킹을 결합하고, 검색 결과의 관련성이 낮으면 알려 줍니다.",
          "비공개·공개 파일 컬렉션을 갖춘 다중 사용자 로그인을 지원합니다.",
          "질문 분해, ReAct·ReWOO 에이전트, 선택형 GraphRAG 인덱싱을 제공합니다.",
          "버전 0.12.0은 2026년 5월 31일에 출시되었습니다."
        ],
        callouts: [
          {
            type: "warning",
            text: "**2026년 7월 14일 이후 저장소 업데이트가 없습니다.** 유지 관리가 중단되었을 수 있으니 사용 전에 [저장소](https://github.com/Cinnamon/kotaemon)를 확인하세요."
          },
          {
            type: "note",
            text: "2027년 1월 1일에 읽은 저장소와 문서를 바탕으로 합니다. PromptQuorum은 Kotaemon을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Kotaemon 설치하기",
        content: [
          "**스크립트로 설치하려면 최신 릴리스에서 `kotaemon-app.zip`을 내려받아 압축을 풀고 `scripts` 폴더에서 운영체제에 맞는 스크립트를 실행합니다.** Windows는 `run_windows.bat`을 더블클릭하고, macOS는 `run_macos.sh`를 터미널로 열며, Linux는 `bash run_linux.sh`를 실행합니다. 스크립트가 필요한 구성 요소를 받고 브라우저에서 앱을 엽니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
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
        note: "이 스크립트는 서명된 설치 프로그램이 아닙니다. README는 Docker를 권장합니다(`main-lite`, `main-full`, `main-ollama` 이미지, 포트 7860). 온라인 데모는 내 컴퓨터가 아니라 Hugging Face에서 실행됩니다."
      },
      setup: {
        id: "setup",
        title: "Kotaemon 설정 방법",
        content: [
          "**단계는 [설치 안내](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md)와 [로컬 모델 안내](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)를 따릅니다.**"
        ],
        numberedItems: [
          "최신 릴리스에서 kotaemon-app.zip을 내려받아 압축을 풉니다.",
          "scripts 폴더에서 운영체제에 맞는 스크립트를 실행합니다. Linux는 bash run_linux.sh입니다.",
          "admin / admin으로 로그인한 뒤 비밀번호를 바꿉니다.",
          "첫 설정에서 “Local LLM”을 고르고 ollama pull로 채팅 모델과 임베딩 모델을 받습니다.",
          "파일 컬렉션에 로컬 임베딩 모델을 지정합니다.",
          "검색 설정에서 로컬 관련도 평가 모델을 고르거나 평가를 끕니다."
        ]
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Kotaemon"
        ],
        rows: [
          {
            "항목": "버전",
            Kotaemon: "0.12.0 (2026년 5월 31일)"
          },
          {
            "항목": "마지막 업데이트",
            Kotaemon: "2026년 7월 14일"
          },
          {
            "항목": "라이선스",
            Kotaemon: "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            Kotaemon: "Windows, macOS, Linux, Docker"
          },
          {
            "항목": "로컬 모델",
            Kotaemon: "Ollama, llama-cpp-python"
          },
          {
            "항목": "가격",
            Kotaemon: "무료, 클라우드는 별도 과금"
          },
          {
            "항목": "관리 주체",
            Kotaemon: "Cinnamon (cinnamon.ai, 도쿄)"
          }
        ]
      },
      whatIs: {
        id: "what-is-kotaemon",
        title: "Kotaemon의 기능",
        content: [
          "**Kotaemon은 파일을 색인하고, 브라우저 내 PDF 뷰어에 출처를 표시하며 질문에 답합니다.** Gradio로 만들어졌으며 자체 검색 파이프라인을 만드는 개발자용 프레임워크이기도 합니다.",
          "라이트 구성은 `.pdf`, `.html`, `.mhtml`, `.xlsx`를 읽습니다. `.docx` 같은 다른 형식은 Unstructured 패키지가 필요하며 풀 Docker 이미지에 포함됩니다.",
          "스캔본, 표, 그림에는 로컬에서 실행되는 Docling이나 PaddleOCR, 또는 온라인 서비스인 Azure와 Adobe를 선택할 수 있습니다."
        ]
      },
      details: {
        id: "local-setup",
        title: "Ollama로 로컬 모델 설정",
        content: [
          "**Ollama를 설치하고 채팅 모델과 임베딩 모델을 받은 뒤 Kotaemon에서 선택합니다.** 문서에는 최소 사양이 없으며, 사용 가능한 메모리보다 약 2 GB 작은 모델을 권합니다."
        ],
        columns: [
          "단계",
          "할 일"
        ],
        rows: [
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
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**[README](https://github.com/Cinnamon/kotaemon)는 소프트웨어 요건과 메모리 기준을 안내하며 최소 사양 기기는 정하지 않습니다.**"
        ],
        items: [
          "**소프트웨어:** Python 3.10 이상, Docker는 선택입니다.",
          "**메모리:** GGUF 모델은 사용 가능한 메모리보다 약 2 GB 작은 파일을 고릅니다.",
          "**Docker:** 프로젝트는 linux/amd64와 linux/arm64 이미지를 테스트합니다.",
          "**기타 형식:** .docx 등은 Unstructured 패키지가 필요합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "PDF를 컬렉션에 올리고 질문한 뒤 인용을 열어 강조된 부분을 확인합니다.",
          "여러 부분으로 된 질문에는 질문 분해를 사용합니다.",
          "같은 설치의 다른 사용자와 공개 컬렉션을 공유합니다.",
          "ktem_app_data 폴더를 백업해 새 컴퓨터로 옮깁니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**Docker에서 localhost 사용.** [안내](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)는 호스트의 Ollama에 host.docker.internal로 접속하라고 합니다.",
          "**클라우드 기본값 유지.** 첫 설정에 Cohere가 선택되어 있으므로 문서를 로컬에 두려면 Local LLM을 고릅니다.",
          "**모델 병렬 호출 과다.** [안내](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md)는 성능이 낮은 장비에서 LLM 관련도 평가를 끄라고 권합니다.",
          "**업로드나 색인 오류.** 오래 열려 있는 [사용자 보고](https://github.com/Cinnamon/kotaemon/issues/143)가 있으니 재설치 전에 확인하세요.",
          "**Docker가 “Illegal instruction”으로 종료.** 일부 Linux 호스트에서 [사용자가 보고](https://github.com/Cinnamon/kotaemon/issues/689)했습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**파일은 설치 폴더의 `ktem_app_data`에 저장되며, 선택한 모델에 따라 외부로 보내지는 내용이 달라집니다.**"
        ],
        items: [
          "첫 설정 화면은 Cohere API를 권장 항목으로 미리 선택해 두며, 로컬 옵션은 직접 골라야 합니다.",
          "기본 설정이 Cohere 리랭킹을 기본값으로 지정하므로, 문서가 외부로 나가면 안 된다면 확인하세요.",
          "앱의 초기 계정은 `admin` / `admin`입니다.",
          "main 브랜치의 마지막 커밋은 2026년 5월 30일입니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Kotaemon과 대안 비교",
        itemHeadings: true,
        content: [
          "다음 도구도 내 문서를 바탕으로 답합니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Kotaemon은 무료인가요?",
            a: "코드는 Apache-2.0 라이선스입니다. 유료 클라우드 API를 연결할 때만 비용이 발생합니다."
          },
          {
            q: "Kotaemon은 아직 관리되고 있나요?",
            a: "저장소에는 2026년 7월 14일 이후 푸시가 없습니다. README에 종료 공지는 없으므로 사용 전에 저장소를 확인하세요."
          },
          {
            q: "그래픽 카드가 필요한가요?",
            a: "문서에 GPU 요구 사항은 없습니다. 로컬 모델의 속도는 하드웨어에 따라 다릅니다."
          },
          {
            q: "데스크톱 앱이 있나요?",
            a: "웹 앱입니다. 실행 중인 컴퓨터나 서버에 브라우저로 접속합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "Kotaemon은 출처가 보이는 문서 답변을 자체 호스팅 화면에서 원하고 모델을 직접 설정할 수 있는 사람에게 맞습니다.",
          "유의점: 저장소의 마지막 업데이트가 2026년 7월 14일이고, 처음 권하는 업체는 클라우드 서비스이며, 스크립트는 서명된 설치 프로그램이 아닙니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub README](https://github.com/Cinnamon/kotaemon) — 기능, 라이선스, Docker, 소스 설치.",
          "[docs/index.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/index.md) — 설치 스크립트와 기본 계정.",
          "[docs/local_model.md](https://github.com/Cinnamon/kotaemon/blob/main/docs/local_model.md) — Ollama와 llama-cpp-python.",
          "[flowsettings.py](https://github.com/Cinnamon/kotaemon/blob/main/flowsettings.py) — 기본 리랭커와 설정.",
          "[Release v0.12.0](https://github.com/Cinnamon/kotaemon/releases/tag/v0.12.0) — 버전 0.12.0.",
          "[Cinnamon privacy policy](https://cinnamon.ai/privacy-policy/) — 관리 주체의 주소."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[AnythingLLM vs PrivateGPT vs Open WebUI](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 문서 채팅 옵션 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
