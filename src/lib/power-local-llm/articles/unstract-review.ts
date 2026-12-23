// Unstract Review: open-source platform that turns documents into structured JSON (AGPL-3.0 Document Studio; paid Cloud/Enterprise editions)
// Slug: unstract-review
// Facts read 2026-12-23 from github.com/Zipstack/unstract (README, LICENSE, releases, adapter folders), docs.unstract.com (what is needed) and unstract.com (privacy policy, terms, pricing page). Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit 2026-12-22, release v0.207.0 on 2026-12-14). HQ flag US from the privacy policy (Zipstack Inc. d/b/a Unstract, Los Altos, California; Delaware law in the terms).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-en.webp",
    "title": "Unstract Review: Open-Source Platform That Turns Documents into Structured JSON",
    "seoTitle": "Unstract Review: Self-Hosted Documents to JSON, Ollama",
    "intro": "Unstract is an open-source platform (AGPL-3.0) that uses language models to turn PDFs, scans and Office files into structured JSON you define with prompts. You run it yourself with Docker on Linux or macOS, and the README lists Ollama among the supported model providers. This review covers setup, what must be configured besides the model, what the project says about analytics and what to compare.",
    "metaDescription": "Unstract is an open-source platform that turns documents into structured JSON with prompts. Docker setup, Ollama, paid editions, analytics note and limits.",
    "twitterDescription": "Unstract review: self-hosted document-to-JSON platform with Prompt Studio, API, ETL and MCP; Ollama supported. Sources checked, not hands-on tested.",
    "audience": "Developers and data teams who want JSON from documents, can run Docker on Linux or macOS and need to know which parts may call cloud services.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "unstract review",
      "unstract self hosted",
      "unstract ollama",
      "pdf to json llm",
      "open source document data extraction"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Unstract is an open-source platform that extracts the fields you describe in prompts from PDFs, scans and Office files and returns them as JSON, through a web interface, a REST API, an ETL pipeline, an MCP server or an n8n node.** You host it yourself with Docker, and the README lists Ollama as a local model option, but a full pipeline also needs other components. This review is based on the repository, documentation and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Unstract run fully offline with Ollama?",
        "answer": "Not confirmed. The README lists Ollama (local) among the supported language models, but a pipeline also needs an embedding model, a vector database and a text extractor, and the project’s own walkthrough uses cloud services for several of them. PromptQuorum did not verify a setup without any cloud calls.",
        "bullets": [
          "AGPL-3.0; the README places LLMChallenge, human-in-the-loop review and single sign-on under Cloud and Enterprise.",
          "Terminal install with Docker on Linux or macOS; 8 GB of RAM minimum.",
          "Output is JSON through the web interface, REST API, ETL pipeline, MCP server or n8n node."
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
        "label": "Get Unstract",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Unstract Does",
        "anchor": "what-is-unstract"
      },
      {
        "label": "Setup and Local Model Options",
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
            "text": "Unstract is an open-source platform that turns documents into structured JSON using prompts and language models."
          },
          {
            "type": "plain-terms",
            "text": "You describe the fields you want in plain language, run the prompts on sample documents and then publish the project as an API or a pipeline."
          }
        ],
        "items": [
          "Turns PDF, Word, Excel, PowerPoint and image files into JSON with prompts written in Prompt Studio.",
          "Offers a REST API deployment, an ETL pipeline, an MCP server and an n8n node.",
          "Version 0.207.0 was released on 14 December 2026.",
          "The README lists Ollama, OpenAI, Anthropic, Gemini, Bedrock and other language model providers.",
          "A developer note says PostHog usage analytics is built in and can be switched off in the frontend settings."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Unstract",
        "content": [
          "**Run `git clone https://github.com/Zipstack/unstract.git`, change into the folder and start `./run-platform.sh` on Linux or macOS with Docker; the web interface then opens at `http://frontend.unstract.localhost`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[unstract.com](https://unstract.com)"
          },
          {
            "Item": "Source code",
            "Link": "[Unstract on GitHub](https://github.com/Zipstack/unstract)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://docs.unstract.com)"
          },
          {
            "Item": "Installation guide",
            "Link": "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "Item": "Pricing",
            "Link": "[Pricing](https://unstract.com/pricing/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "The README asks for Docker with Compose, Git and at least 8 GB of RAM, and lists Linux and macOS (Intel and M-series); Windows is not listed. It warns to change the default login and to back up the `ENCRYPTION_KEY` value from the `.env` files. The latest release has no downloadable files, so the install runs from the cloned repository."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Unstract"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Unstract": "0.207.0"
          },
          {
            "Attribute": "Last updated",
            "Unstract": "22 December 2026"
          },
          {
            "Attribute": "Licence",
            "Unstract": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "Unstract": "Self-hosted with Docker (Linux, macOS); Unstract Cloud"
          },
          {
            "Attribute": "Local models",
            "Unstract": "Ollama (local) and cloud providers you configure"
          },
          {
            "Attribute": "Price",
            "Unstract": "Open-source edition free; paid Cloud and Enterprise editions"
          },
          {
            "Attribute": "Maintainer",
            "Unstract": "Zipstack Inc. (trading as Unstract)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "What Unstract Does",
        "content": [
          "**Unstract extracts the data you ask for from unstructured documents and returns it as JSON.** In Prompt Studio you describe each field in natural language, run the prompts against sample documents and then publish the project as an API, an ETL pipeline or an MCP tool.",
          "Inputs listed in the README include PDF, Word, Excel, PowerPoint, OpenDocument files, CSV, JSON, TXT and images such as PNG, JPG, TIFF, BMP, GIF and WEBP. ETL sources include S3, MinIO, Google Cloud Storage, Azure Blob, Google Drive, Dropbox and SFTP; destinations include Snowflake, Redshift, BigQuery, PostgreSQL and MySQL.",
          "A pipeline combines parts you choose: a language model, an embedding model, a vector database (Qdrant, Weaviate, Milvus, PostgreSQL or Pinecone) and a text extractor (LLMWhisperer, Unstructured.io or LlamaIndex Parse). The docs say OCR is built into the text extractors.",
          "Features the README places under Cloud and Enterprise include LLMChallenge, which checks results with a second model, human-in-the-loop review and single sign-on. PromptQuorum did not test extraction accuracy."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Setup and Local Model Options",
        "content": [
          "**You choose the language model, embedding model, vector database and text extractor in the settings; Ollama is the local language model the README lists.** Which extractor and embedding setup runs without any cloud service was not verified."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "Docker, Git, 8 GB RAM",
            "Purpose": "Minimum per the README; Linux or macOS"
          },
          {
            "Setting": "Language model",
            "Purpose": "Ollama (local), OpenAI, Anthropic, Gemini, Bedrock, Mistral and others"
          },
          {
            "Setting": "Embedding model",
            "Purpose": "Used in the docs walkthrough; local or cloud provider"
          },
          {
            "Setting": "Vector database",
            "Purpose": "Qdrant, Weaviate, Milvus, PostgreSQL or Pinecone"
          },
          {
            "Setting": "Text extractor",
            "Purpose": "LLMWhisperer, Unstructured.io or LlamaIndex Parse"
          },
          {
            "Setting": "Login and key",
            "Purpose": "Change the default login; back up `ENCRYPTION_KEY`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Self-hosting keeps files on your machine only if every model and service you connect is local too.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "Cloud language models, embedding services and text extractors you add receive the text or files sent to them; the docs walkthrough itself uses OpenAI and LLMWhisperer.",
          "The README’s analytics note says Document Studio integrates PostHog for minimal usage analytics and that setting `REACT_APP_ENABLE_POSTHOG=false` in the frontend `.env` file turns it off. PromptQuorum did not verify what is sent.",
          "The privacy policy read on 23 December 2026 does not mention self-hosted installs or telemetry.",
          "The code is AGPL-3.0; check the licence terms before offering a modified version to other users.",
          "Check your rights before processing documents that contain other people’s personal data."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstract vs. Alternatives",
        "content": [
          "These also turn documents into structured or searchable data."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Unstract",
            "Pick it when": "You want prompt-defined JSON fields, an API and ETL into databases",
            "Price": "Free open-source edition; paid editions"
          },
          {
            "Tool": "[Docling](/power-local-llm/docling-review)",
            "Pick it when": "You want layout-aware conversion you call from code",
            "Price": "Free"
          },
          {
            "Tool": "[Unstructured](/power-local-llm/unstructured-review)",
            "Pick it when": "You want to split many file types into elements for pipelines",
            "Price": "Free library; paid cloud API"
          },
          {
            "Tool": "[Marker](/power-local-llm/marker-review)",
            "Pick it when": "You want PDF-to-Markdown or JSON conversion",
            "Price": "Free locally; paid hosted API"
          },
          {
            "Tool": "[OpenDataLoader PDF](/power-local-llm/opendataloader-pdf-review)",
            "Pick it when": "You want PDF parsing with bounding boxes",
            "Price": "Free; enterprise by quote"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Unstract free?",
            "a": "The open-source Document Studio is AGPL-3.0 and free to self-host. Paid Unstract Cloud and Enterprise editions exist, and the README places LLMChallenge, human-in-the-loop review and single sign-on there; see the vendor’s pricing page for current plans."
          },
          {
            "q": "Does it run on Windows?",
            "a": "The README lists Linux and macOS (Intel and M-series) and does not mention Windows. PromptQuorum did not test other setups."
          },
          {
            "q": "Can an AI agent call it?",
            "a": "Yes. The README lists an MCP server for agents such as Claude, a REST API deployment and an n8n node."
          },
          {
            "q": "Which models and databases work?",
            "a": "The README lists OpenAI, Azure, Anthropic, Bedrock, Gemini, Ollama, Mistral and OpenAI-compatible providers for language models, and Qdrant, Weaviate, Milvus, PostgreSQL and Pinecone for vector storage."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Unstract suits developers and data teams that want JSON from documents for databases or automations, can run Docker on Linux or macOS and accept choosing several components.",
          "The reservations: no fully offline setup was confirmed, Windows is not listed, several features sit in the paid editions, and PromptQuorum did not test extraction accuracy."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README, features, licence and analytics note.",
          "[Releases](https://github.com/Zipstack/unstract/releases) — version 0.207.0 and its notes.",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — requirements and install steps.",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — what accounts and components a pipeline needs.",
          "[Privacy policy](https://unstract.com/privacy-policy/) and [Terms](https://unstract.com/terms-of-service/) — vendor entity and governing law."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Docling Review](/power-local-llm/docling-review) — open-source document parser.",
          "[Unstructured Review](/power-local-llm/unstructured-review) — document ETL library.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-de.webp",
    "title": "Unstract Test: Open-Source-Plattform, die Dokumente in strukturiertes JSON umwandelt",
    "seoTitle": "Unstract Test: Dokumente selbst hosten, JSON, Ollama",
    "intro": "Unstract ist eine Open-Source-Plattform (AGPL-3.0), die mit Sprachmodellen PDFs, Scans und Office-Dateien in strukturiertes JSON umwandelt, das Sie per Prompt festlegen. Sie betreiben sie selbst mit Docker unter Linux oder macOS, und die README nennt Ollama unter den unterstützten Modellanbietern. Dieser Test zeigt Einrichtung, was neben dem Modell konfiguriert werden muss, was das Projekt zu Analysen sagt und was sich zu vergleichen lohnt.",
    "metaDescription": "Unstract ist eine Open-Source-Plattform, die Dokumente per Prompt in JSON umwandelt. Docker-Setup, Ollama, Bezahleditionen, Analysehinweis und Grenzen.",
    "twitterDescription": "Unstract im Test: selbst gehostete Plattform von Dokument zu JSON mit Prompt Studio, API, ETL und MCP; Ollama unterstützt. Quellen geprüft, nicht selbst getestet.",
    "audience": "Entwickler und Datenteams, die JSON aus Dokumenten wollen, Docker unter Linux oder macOS nutzen können und wissen müssen, welche Teile Cloud-Dienste aufrufen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "unstract test",
      "unstract selbst hosten",
      "unstract ollama",
      "pdf in json llm",
      "open source dokumentendaten extraktion"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Unstract ist eine Open-Source-Plattform, die die Felder, die Sie in Prompts beschreiben, aus PDFs, Scans und Office-Dateien extrahiert und als JSON ausgibt, über eine Weboberfläche, eine REST-API, eine ETL-Pipeline, einen MCP-Server oder einen n8n-Knoten.** Sie hosten sie selbst mit Docker, und die README nennt Ollama als lokale Modelloption, doch eine vollständige Pipeline braucht weitere Bausteine. Dieser Test stützt sich auf Repository, Dokumentation und Website, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Unstract mit Ollama vollständig offline?",
        "answer": "Nicht bestätigt. Die README führt Ollama (lokal) unter den unterstützten Sprachmodellen, doch eine Pipeline braucht auch ein Embedding-Modell, eine Vektordatenbank und einen Textextraktor, und die Anleitung des Projekts nutzt für mehrere davon Cloud-Dienste. PromptQuorum hat keine Einrichtung ganz ohne Cloud-Aufrufe geprüft.",
        "bullets": [
          "AGPL-3.0; die README ordnet LLMChallenge, Human-in-the-Loop-Prüfung und Single Sign-on Cloud und Enterprise zu.",
          "Terminal-Installation mit Docker unter Linux oder macOS; mindestens 8 GB RAM.",
          "Ausgabe als JSON über Weboberfläche, REST-API, ETL-Pipeline, MCP-Server oder n8n-Knoten."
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
        "label": "Unstract holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Unstract macht",
        "anchor": "what-is-unstract"
      },
      {
        "label": "Einrichtung und lokale Modelloptionen",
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
            "text": "Unstract ist eine Open-Source-Plattform, die Dokumente mit Prompts und Sprachmodellen in strukturiertes JSON umwandelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben die gewünschten Felder in normaler Sprache, testen die Prompts an Beispieldokumenten und veröffentlichen das Projekt dann als API oder Pipeline."
          }
        ],
        "items": [
          "Wandelt PDF-, Word-, Excel-, PowerPoint- und Bilddateien per Prompt aus Prompt Studio in JSON um.",
          "Bietet eine REST-API-Bereitstellung, eine ETL-Pipeline, einen MCP-Server und einen n8n-Knoten.",
          "Version 0.207.0 erschien am 14. Dezember 2026.",
          "Die README nennt Ollama, OpenAI, Anthropic, Gemini, Bedrock und weitere Anbieter von Sprachmodellen.",
          "Ein Entwicklerhinweis sagt, PostHog-Nutzungsanalyse sei eingebaut und lasse sich in den Frontend-Einstellungen abschalten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Unstract holen",
        "content": [
          "**Führen Sie `git clone https://github.com/Zipstack/unstract.git` aus, wechseln Sie in den Ordner und starten Sie `./run-platform.sh` unter Linux oder macOS mit Docker; die Weboberfläche öffnet sich dann unter `http://frontend.unstract.localhost`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[unstract.com](https://unstract.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Unstract auf GitHub](https://github.com/Zipstack/unstract)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://docs.unstract.com)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[Schnellstart](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Preise](https://unstract.com/pricing/)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "Die README verlangt Docker mit Compose, Git und mindestens 8 GB RAM und nennt Linux und macOS (Intel und M-Serie); Windows wird nicht genannt. Sie rät, das Standard-Login zu ändern und den Wert `ENCRYPTION_KEY` aus den `.env`-Dateien zu sichern. Das neueste Release enthält keine herunterladbaren Dateien, die Installation läuft daher aus dem geklonten Repository."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Unstract"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Unstract": "0.207.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Unstract": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Unstract": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "Unstract": "Selbst gehostet mit Docker (Linux, macOS); Unstract Cloud"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Unstract": "Ollama (lokal) und von Ihnen konfigurierte Cloud-Anbieter"
          },
          {
            "Merkmal": "Preis",
            "Unstract": "Open-Source-Edition kostenlos; Cloud und Enterprise kostenpflichtig"
          },
          {
            "Merkmal": "Betreiber",
            "Unstract": "Zipstack Inc. (handelt als Unstract)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "Was Unstract macht",
        "content": [
          "**Unstract extrahiert die gewünschten Daten aus unstrukturierten Dokumenten und gibt sie als JSON zurück.** In Prompt Studio beschreiben Sie jedes Feld in natürlicher Sprache, testen die Prompts an Beispieldokumenten und veröffentlichen das Projekt dann als API, ETL-Pipeline oder MCP-Werkzeug.",
          "Laut README sind Eingaben unter anderem PDF, Word, Excel, PowerPoint, OpenDocument-Dateien, CSV, JSON, TXT und Bilder wie PNG, JPG, TIFF, BMP, GIF und WEBP. ETL-Quellen sind unter anderem S3, MinIO, Google Cloud Storage, Azure Blob, Google Drive, Dropbox und SFTP; Ziele sind unter anderem Snowflake, Redshift, BigQuery, PostgreSQL und MySQL.",
          "Eine Pipeline kombiniert Teile, die Sie wählen: ein Sprachmodell, ein Embedding-Modell, eine Vektordatenbank (Qdrant, Weaviate, Milvus, PostgreSQL oder Pinecone) und einen Textextraktor (LLMWhisperer, Unstructured.io oder LlamaIndex Parse). Laut Doku ist OCR in die Textextraktoren eingebaut.",
          "Zu den Funktionen, die die README unter Cloud und Enterprise führt, gehören LLMChallenge, das Ergebnisse mit einem zweiten Modell prüft, Human-in-the-Loop-Prüfung und Single Sign-on. PromptQuorum hat die Extraktionsgenauigkeit nicht getestet."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Einrichtung und lokale Modelloptionen",
        "content": [
          "**Sprachmodell, Embedding-Modell, Vektordatenbank und Textextraktor wählen Sie in den Einstellungen; Ollama ist das lokale Sprachmodell, das die README nennt.** Welche Extraktor- und Embedding-Kombination ganz ohne Cloud-Dienst läuft, wurde nicht geprüft."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "Docker, Git, 8 GB RAM",
            "Zweck": "Mindestangaben der README; Linux oder macOS"
          },
          {
            "Einstellung": "Sprachmodell",
            "Zweck": "Ollama (lokal), OpenAI, Anthropic, Gemini, Bedrock, Mistral und weitere"
          },
          {
            "Einstellung": "Embedding-Modell",
            "Zweck": "In der Doku-Anleitung genutzt; lokaler oder Cloud-Anbieter"
          },
          {
            "Einstellung": "Vektordatenbank",
            "Zweck": "Qdrant, Weaviate, Milvus, PostgreSQL oder Pinecone"
          },
          {
            "Einstellung": "Textextraktor",
            "Zweck": "LLMWhisperer, Unstructured.io oder LlamaIndex Parse"
          },
          {
            "Einstellung": "Login und Schlüssel",
            "Zweck": "Standard-Login ändern; `ENCRYPTION_KEY` sichern"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Selbsthosting hält Dateien nur dann auf Ihrem Rechner, wenn auch jedes angebundene Modell und jeder Dienst lokal ist.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Cloud-Sprachmodelle, Embedding-Dienste und Textextraktoren, die Sie hinzufügen, erhalten die gesendeten Texte oder Dateien; die Doku-Anleitung selbst nutzt OpenAI und LLMWhisperer.",
          "Der Analysehinweis der README sagt, Document Studio binde PostHog für minimale Nutzungsanalysen ein; mit `REACT_APP_ENABLE_POSTHOG=false` in der Frontend-Datei `.env` lasse es sich abschalten. PromptQuorum hat nicht geprüft, was gesendet wird.",
          "Der am 23. Dezember 2026 gelesene Text der Datenschutzerklärung erwähnt weder selbst gehostete Installationen noch Telemetrie.",
          "Der Code steht unter AGPL-3.0; prüfen Sie die Lizenzbedingungen, bevor Sie eine geänderte Version anderen Nutzern anbieten.",
          "Prüfen Sie Ihre Berechtigung, bevor Sie Dokumente mit personenbezogenen Daten Dritter verarbeiten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstract im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge machen aus Dokumenten strukturierte oder durchsuchbare Daten."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Unstract",
            "Sinnvoll, wenn": "Sie per Prompt definierte JSON-Felder, eine API und ETL in Datenbanken wollen",
            "Preis": "Open-Source-Edition kostenlos; Editionen kostenpflichtig"
          },
          {
            "Werkzeug": "[Docling](/de/power-local-llm/docling-review)",
            "Sinnvoll, wenn": "Sie layoutbewusste Konvertierung aus dem Code heraus wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Unstructured](/de/power-local-llm/unstructured-review)",
            "Sinnvoll, wenn": "Sie viele Dateitypen für Pipelines in Elemente zerlegen wollen",
            "Preis": "Bibliothek kostenlos; Cloud-API kostenpflichtig"
          },
          {
            "Werkzeug": "[Marker](/de/power-local-llm/marker-review)",
            "Sinnvoll, wenn": "Sie PDF in Markdown oder JSON umwandeln wollen",
            "Preis": "Lokal kostenlos; gehostete API kostenpflichtig"
          },
          {
            "Werkzeug": "[OpenDataLoader PDF](/de/power-local-llm/opendataloader-pdf-review)",
            "Sinnvoll, wenn": "Sie PDF-Analyse mit Begrenzungsrahmen wollen",
            "Preis": "Kostenlos; Enterprise auf Anfrage"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Unstract kostenlos?",
            "a": "Das Open-Source-Document-Studio steht unter AGPL-3.0 und ist kostenlos selbst hostbar. Es gibt kostenpflichtige Editionen Unstract Cloud und Enterprise, denen die README LLMChallenge, Human-in-the-Loop-Prüfung und Single Sign-on zuordnet; aktuelle Tarife stehen auf der Preisseite des Anbieters."
          },
          {
            "q": "Läuft es unter Windows?",
            "a": "Die README nennt Linux und macOS (Intel und M-Serie) und erwähnt Windows nicht. PromptQuorum hat andere Einrichtungen nicht getestet."
          },
          {
            "q": "Kann ein KI-Agent es aufrufen?",
            "a": "Ja. Die README nennt einen MCP-Server für Agenten wie Claude, eine REST-API-Bereitstellung und einen n8n-Knoten."
          },
          {
            "q": "Welche Modelle und Datenbanken funktionieren?",
            "a": "Die README nennt OpenAI, Azure, Anthropic, Bedrock, Gemini, Ollama, Mistral und OpenAI-kompatible Anbieter für Sprachmodelle sowie Qdrant, Weaviate, Milvus, PostgreSQL und Pinecone für die Vektorspeicherung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Unstract passt zu Entwicklern und Datenteams, die JSON aus Dokumenten für Datenbanken oder Automatisierungen wollen, Docker unter Linux oder macOS nutzen können und mehrere Komponenten auswählen möchten.",
          "Die Vorbehalte: Ein vollständig offline laufendes Setup wurde nicht bestätigt, Windows wird nicht genannt, mehrere Funktionen liegen in den Bezahleditionen, und PromptQuorum hat die Extraktionsgenauigkeit nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README, Funktionen, Lizenz und Analysehinweis.",
          "[Releases](https://github.com/Zipstack/unstract/releases) — Version 0.207.0 und ihre Hinweise.",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — Anforderungen und Installationsschritte.",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — welche Konten und Komponenten eine Pipeline braucht.",
          "[Datenschutzerklärung](https://unstract.com/privacy-policy/) und [Nutzungsbedingungen](https://unstract.com/terms-of-service/) — Anbieter und anwendbares Recht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Docling Test](/de/power-local-llm/docling-review) — Open-Source-Dokumentenparser.",
          "[Unstructured Test](/de/power-local-llm/unstructured-review) — Bibliothek für Dokumenten-ETL.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-es.webp",
    "title": "Unstract: plataforma de código abierto que convierte documentos en JSON estructurado",
    "seoTitle": "Unstract: documentos a JSON autoalojado con Ollama",
    "intro": "Unstract es una plataforma de código abierto (AGPL-3.0) que usa modelos de lenguaje para convertir PDF, escaneos y archivos de Office en JSON estructurado que defines con prompts. La ejecutas tú mismo con Docker en Linux o macOS, y el README cita Ollama entre los proveedores de modelos compatibles. Esta reseña cubre la instalación, qué más hay que configurar además del modelo, lo que el proyecto dice sobre las analíticas y qué comparar.",
    "metaDescription": "Unstract es una plataforma de código abierto que convierte documentos en JSON con prompts. Instalación con Docker, Ollama, ediciones de pago y límites.",
    "twitterDescription": "Reseña de Unstract: plataforma autoalojada de documento a JSON con Prompt Studio, API, ETL y MCP; compatible con Ollama. Fuentes revisadas, sin pruebas propias.",
    "audience": "Desarrolladores y equipos de datos que quieren JSON a partir de documentos, pueden usar Docker en Linux o macOS y necesitan saber qué piezas pueden llamar a servicios en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "reseña unstract",
      "unstract autoalojado",
      "unstract ollama",
      "pdf a json llm",
      "extracción de datos de documentos código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Unstract es una plataforma de código abierto que extrae de PDF, escaneos y archivos de Office los campos que describes en prompts y los devuelve como JSON, mediante una interfaz web, una API REST, una canalización ETL, un servidor MCP o un nodo de n8n.** La alojas tú mismo con Docker y el README cita Ollama como opción de modelo local, pero una canalización completa necesita otros componentes. Esta reseña se basa en el repositorio, la documentación y el sitio web, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Unstract funcionar totalmente sin conexión con Ollama?",
        "answer": "No está confirmado. El README cita Ollama (local) entre los modelos de lenguaje compatibles, pero una canalización también necesita un modelo de embeddings, una base de datos vectorial y un extractor de texto, y la guía del propio proyecto usa servicios en la nube para varios de ellos. PromptQuorum no verificó una configuración sin llamadas a la nube.",
        "bullets": [
          "AGPL-3.0; el README sitúa LLMChallenge, la revisión con humanos y el inicio de sesión único en Cloud y Enterprise.",
          "Instalación por terminal con Docker en Linux o macOS; mínimo 8 GB de RAM.",
          "La salida es JSON mediante interfaz web, API REST, canalización ETL, servidor MCP o nodo de n8n."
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
        "label": "Obtener Unstract",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Unstract",
        "anchor": "what-is-unstract"
      },
      {
        "label": "Instalación y opciones de modelo local",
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
            "text": "Unstract es una plataforma de código abierto que convierte documentos en JSON estructurado con prompts y modelos de lenguaje."
          },
          {
            "type": "plain-terms",
            "text": "Describes en lenguaje sencillo los campos que quieres, ejecutas los prompts con documentos de muestra y luego publicas el proyecto como API o canalización."
          }
        ],
        "items": [
          "Convierte archivos PDF, Word, Excel, PowerPoint e imágenes en JSON con prompts escritos en Prompt Studio.",
          "Ofrece un despliegue de API REST, una canalización ETL, un servidor MCP y un nodo de n8n.",
          "La versión 0.207.0 se publicó el 14 de diciembre de 2026.",
          "El README cita Ollama, OpenAI, Anthropic, Gemini, Bedrock y otros proveedores de modelos de lenguaje.",
          "Una nota de los desarrolladores dice que las analíticas de uso de PostHog vienen integradas y se pueden desactivar en los ajustes del frontend."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Unstract",
        "content": [
          "**Ejecuta `git clone https://github.com/Zipstack/unstract.git`, entra en la carpeta e inicia `./run-platform.sh` en Linux o macOS con Docker; la interfaz web se abre entonces en `http://frontend.unstract.localhost`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[unstract.com](https://unstract.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Unstract en GitHub](https://github.com/Zipstack/unstract)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://docs.unstract.com)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Inicio rápido](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Precios](https://unstract.com/pricing/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "El README pide Docker con Compose, Git y al menos 8 GB de RAM, y cita Linux y macOS (Intel y serie M); Windows no figura. Avisa de que hay que cambiar el inicio de sesión por defecto y guardar una copia del valor `ENCRYPTION_KEY` de los archivos `.env`. La última versión no trae archivos descargables, así que la instalación se hace desde el repositorio clonado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Unstract"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Unstract": "0.207.0"
          },
          {
            "Atributo": "Última actualización",
            "Unstract": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Unstract": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Unstract": "Autoalojada con Docker (Linux, macOS); Unstract Cloud"
          },
          {
            "Atributo": "Modelos locales",
            "Unstract": "Ollama (local) y proveedores en la nube que configures"
          },
          {
            "Atributo": "Precio",
            "Unstract": "Edición de código abierto gratis; ediciones Cloud y Enterprise de pago"
          },
          {
            "Atributo": "Mantenedor",
            "Unstract": "Zipstack Inc. (opera como Unstract)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "Qué hace Unstract",
        "content": [
          "**Unstract extrae de documentos no estructurados los datos que pides y los devuelve como JSON.** En Prompt Studio describes cada campo en lenguaje natural, ejecutas los prompts con documentos de muestra y después publicas el proyecto como API, canalización ETL o herramienta MCP.",
          "Las entradas que cita el README incluyen PDF, Word, Excel, PowerPoint, archivos OpenDocument, CSV, JSON, TXT e imágenes como PNG, JPG, TIFF, BMP, GIF y WEBP. Las fuentes ETL incluyen S3, MinIO, Google Cloud Storage, Azure Blob, Google Drive, Dropbox y SFTP; los destinos incluyen Snowflake, Redshift, BigQuery, PostgreSQL y MySQL.",
          "Una canalización combina piezas que eliges: un modelo de lenguaje, un modelo de embeddings, una base de datos vectorial (Qdrant, Weaviate, Milvus, PostgreSQL o Pinecone) y un extractor de texto (LLMWhisperer, Unstructured.io o LlamaIndex Parse). Según la documentación, el OCR viene integrado en los extractores de texto.",
          "Entre las funciones que el README sitúa en Cloud y Enterprise están LLMChallenge, que comprueba los resultados con un segundo modelo, la revisión con humanos y el inicio de sesión único. PromptQuorum no probó la precisión de la extracción."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Instalación y opciones de modelo local",
        "content": [
          "**En los ajustes eliges el modelo de lenguaje, el de embeddings, la base de datos vectorial y el extractor de texto; Ollama es el modelo de lenguaje local que cita el README.** No se verificó qué combinación de extractor y embeddings funciona sin ningún servicio en la nube."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "Docker, Git, 8 GB de RAM",
            "Para qué sirve": "Mínimo según el README; Linux o macOS"
          },
          {
            "Ajuste": "Modelo de lenguaje",
            "Para qué sirve": "Ollama (local), OpenAI, Anthropic, Gemini, Bedrock, Mistral y otros"
          },
          {
            "Ajuste": "Modelo de embeddings",
            "Para qué sirve": "Usado en la guía de la documentación; proveedor local o en la nube"
          },
          {
            "Ajuste": "Base de datos vectorial",
            "Para qué sirve": "Qdrant, Weaviate, Milvus, PostgreSQL o Pinecone"
          },
          {
            "Ajuste": "Extractor de texto",
            "Para qué sirve": "LLMWhisperer, Unstructured.io o LlamaIndex Parse"
          },
          {
            "Ajuste": "Acceso y clave",
            "Para qué sirve": "Cambia el acceso por defecto; guarda `ENCRYPTION_KEY`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Alojarla tú mismo mantiene los archivos en tu equipo solo si cada modelo y servicio que conectas también es local.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "Los modelos de lenguaje, servicios de embeddings y extractores de texto en la nube que añadas reciben los textos o archivos que se les envían; la guía de la propia documentación usa OpenAI y LLMWhisperer.",
          "La nota sobre analíticas del README dice que Document Studio integra PostHog para analíticas de uso mínimas y que se desactiva con `REACT_APP_ENABLE_POSTHOG=false` en el archivo `.env` del frontend. PromptQuorum no verificó qué se envía.",
          "El texto de la política de privacidad leído el 23 de diciembre de 2026 no menciona las instalaciones autoalojadas ni la telemetría.",
          "El código es AGPL-3.0; revisa los términos de la licencia antes de ofrecer una versión modificada a otros usuarios.",
          "Comprueba tus derechos antes de procesar documentos que contengan datos personales de terceros."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstract frente a las alternativas",
        "content": [
          "Estas herramientas también convierten documentos en datos estructurados o consultables."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Unstract",
            "Elígela si": "quieres campos JSON definidos con prompts, una API y ETL hacia bases de datos",
            "Precio": "Edición de código abierto gratis; ediciones de pago"
          },
          {
            "Herramienta": "[Docling](/es/power-local-llm/docling-review)",
            "Elígela si": "quieres conversión que respete el diseño, llamada desde código",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Unstructured](/es/power-local-llm/unstructured-review)",
            "Elígela si": "quieres dividir muchos tipos de archivo en elementos para canalizaciones",
            "Precio": "Biblioteca gratis; API en la nube de pago"
          },
          {
            "Herramienta": "[Marker](/es/power-local-llm/marker-review)",
            "Elígela si": "quieres convertir PDF a Markdown o JSON",
            "Precio": "Gratis en local; API alojada de pago"
          },
          {
            "Herramienta": "[OpenDataLoader PDF](/es/power-local-llm/opendataloader-pdf-review)",
            "Elígela si": "quieres analizar PDF con cuadros delimitadores",
            "Precio": "Gratis; Enterprise bajo presupuesto"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Unstract?",
            "a": "El Document Studio de código abierto es AGPL-3.0 y se puede autoalojar gratis. Existen ediciones de pago Unstract Cloud y Enterprise, donde el README sitúa LLMChallenge, la revisión con humanos y el inicio de sesión único; los planes actuales están en la página de precios del proveedor."
          },
          {
            "q": "¿Funciona en Windows?",
            "a": "El README cita Linux y macOS (Intel y serie M) y no menciona Windows. PromptQuorum no probó otras configuraciones."
          },
          {
            "q": "¿Puede llamarlo un agente de IA?",
            "a": "Sí. El README cita un servidor MCP para agentes como Claude, un despliegue de API REST y un nodo de n8n."
          },
          {
            "q": "¿Qué modelos y bases de datos funcionan?",
            "a": "El README cita OpenAI, Azure, Anthropic, Bedrock, Gemini, Ollama, Mistral y proveedores compatibles con OpenAI para modelos de lenguaje, y Qdrant, Weaviate, Milvus, PostgreSQL y Pinecone para el almacenamiento vectorial."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Unstract encaja con desarrolladores y equipos de datos que quieren JSON a partir de documentos para bases de datos o automatizaciones, pueden usar Docker en Linux o macOS y aceptan elegir varios componentes.",
          "Las reservas: no se confirmó una configuración totalmente sin conexión, Windows no figura, varias funciones están en las ediciones de pago y PromptQuorum no probó la precisión de la extracción."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README, funciones, licencia y nota de analíticas.",
          "[Releases](https://github.com/Zipstack/unstract/releases) — versión 0.207.0 y sus notas.",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — requisitos y pasos de instalación.",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — qué cuentas y componentes necesita una canalización.",
          "[Política de privacidad](https://unstract.com/privacy-policy/) y [Términos](https://unstract.com/terms-of-service/) — entidad del proveedor y ley aplicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Docling](/es/power-local-llm/docling-review) — analizador de documentos de código abierto.",
          "[Reseña de Unstructured](/es/power-local-llm/unstructured-review) — biblioteca de ETL de documentos.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-fr.webp",
    "title": "Unstract : plateforme open source qui transforme les documents en JSON structuré",
    "seoTitle": "Unstract : documents en JSON auto-hébergé, Ollama",
    "intro": "Unstract est une plateforme open source (AGPL-3.0) qui utilise des modèles de langage pour transformer PDF, scans et fichiers Office en JSON structuré que vous définissez par des prompts. Vous l’exécutez vous-même avec Docker sous Linux ou macOS, et le README cite Ollama parmi les fournisseurs de modèles pris en charge. Ce test couvre l’installation, ce qu’il faut configurer en plus du modèle, ce que le projet dit des statistiques d’usage et quoi comparer.",
    "metaDescription": "Unstract est une plateforme open source qui transforme des documents en JSON par prompts. Installation Docker, Ollama, éditions payantes et limites.",
    "twitterDescription": "Test d’Unstract : plateforme auto-hébergée de document à JSON avec Prompt Studio, API, ETL et MCP ; Ollama pris en charge. Sources vérifiées, non testé en pratique.",
    "audience": "Développeurs et équipes data qui veulent du JSON à partir de documents, peuvent utiliser Docker sous Linux ou macOS et doivent savoir quels éléments peuvent appeler des services cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "test unstract",
      "unstract auto-hébergé",
      "unstract ollama",
      "pdf vers json llm",
      "extraction de données de documents open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Unstract est une plateforme open source qui extrait des PDF, scans et fichiers Office les champs que vous décrivez dans des prompts et les renvoie en JSON, via une interface web, une API REST, un pipeline ETL, un serveur MCP ou un nœud n8n.** Vous l’hébergez vous-même avec Docker et le README cite Ollama comme option de modèle local, mais un pipeline complet exige d’autres composants. Ce test s’appuie sur le dépôt, la documentation et le site, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Unstract peut-il fonctionner entièrement hors ligne avec Ollama ?",
        "answer": "Ce n’est pas confirmé. Le README cite Ollama (local) parmi les modèles de langage pris en charge, mais un pipeline demande aussi un modèle d’embeddings, une base vectorielle et un extracteur de texte, et le pas-à-pas du projet utilise des services cloud pour plusieurs d’entre eux. PromptQuorum n’a pas vérifié de configuration sans aucun appel cloud.",
        "bullets": [
          "AGPL-3.0 ; le README classe LLMChallenge, la relecture humaine et l’authentification unique dans Cloud et Enterprise.",
          "Installation par terminal avec Docker sous Linux ou macOS ; 8 Go de RAM minimum.",
          "Sortie en JSON via l’interface web, l’API REST, le pipeline ETL, le serveur MCP ou le nœud n8n."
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
        "label": "Obtenir Unstract",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Unstract",
        "anchor": "what-is-unstract"
      },
      {
        "label": "Installation et options de modèle local",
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
            "text": "Unstract est une plateforme open source qui transforme des documents en JSON structuré avec des prompts et des modèles de langage."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez en langage courant les champs voulus, lancez les prompts sur des documents d’exemple, puis publiez le projet comme API ou pipeline."
          }
        ],
        "items": [
          "Transforme des fichiers PDF, Word, Excel, PowerPoint et image en JSON grâce à des prompts écrits dans Prompt Studio.",
          "Propose un déploiement d’API REST, un pipeline ETL, un serveur MCP et un nœud n8n.",
          "La version 0.207.0 est sortie le 14 décembre 2026.",
          "Le README cite Ollama, OpenAI, Anthropic, Gemini, Bedrock et d’autres fournisseurs de modèles de langage.",
          "Une note des développeurs indique que les statistiques d’usage PostHog sont intégrées et peuvent être désactivées dans les réglages du frontend."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Unstract",
        "content": [
          "**Exécutez `git clone https://github.com/Zipstack/unstract.git`, entrez dans le dossier et lancez `./run-platform.sh` sous Linux ou macOS avec Docker ; l’interface web s’ouvre ensuite à l’adresse `http://frontend.unstract.localhost`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[unstract.com](https://unstract.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Unstract sur GitHub](https://github.com/Zipstack/unstract)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://docs.unstract.com)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Démarrage rapide](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Tarifs](https://unstract.com/pricing/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "Le README demande Docker avec Compose, Git et au moins 8 Go de RAM, et cite Linux et macOS (Intel et série M) ; Windows n’est pas mentionné. Il recommande de changer l’identifiant par défaut et de sauvegarder la valeur `ENCRYPTION_KEY` des fichiers `.env`. La dernière version ne contient aucun fichier à télécharger : l’installation se fait depuis le dépôt cloné."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Unstract"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Unstract": "0.207.0"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Unstract": "22 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Unstract": "AGPL-3.0"
          },
          {
            "Attribut": "Plateforme",
            "Unstract": "Auto-hébergé avec Docker (Linux, macOS) ; Unstract Cloud"
          },
          {
            "Attribut": "Modèles locaux",
            "Unstract": "Ollama (local) et fournisseurs cloud que vous configurez"
          },
          {
            "Attribut": "Prix",
            "Unstract": "Édition open source gratuite ; éditions Cloud et Enterprise payantes"
          },
          {
            "Attribut": "Mainteneur",
            "Unstract": "Zipstack Inc. (exerce sous le nom Unstract)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "Ce que fait Unstract",
        "content": [
          "**Unstract extrait des documents non structurés les données demandées et les renvoie en JSON.** Dans Prompt Studio, vous décrivez chaque champ en langage naturel, lancez les prompts sur des documents d’exemple, puis publiez le projet comme API, pipeline ETL ou outil MCP.",
          "Les entrées citées par le README comprennent PDF, Word, Excel, PowerPoint, fichiers OpenDocument, CSV, JSON, TXT et images comme PNG, JPG, TIFF, BMP, GIF et WEBP. Les sources ETL comprennent S3, MinIO, Google Cloud Storage, Azure Blob, Google Drive, Dropbox et SFTP ; les destinations comprennent Snowflake, Redshift, BigQuery, PostgreSQL et MySQL.",
          "Un pipeline combine des éléments que vous choisissez : un modèle de langage, un modèle d’embeddings, une base vectorielle (Qdrant, Weaviate, Milvus, PostgreSQL ou Pinecone) et un extracteur de texte (LLMWhisperer, Unstructured.io ou LlamaIndex Parse). Selon la documentation, l’OCR est intégré aux extracteurs de texte.",
          "Parmi les fonctions que le README place dans Cloud et Enterprise figurent LLMChallenge, qui vérifie les résultats avec un second modèle, la relecture humaine et l’authentification unique. PromptQuorum n’a pas testé la précision de l’extraction."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Installation et options de modèle local",
        "content": [
          "**Vous choisissez dans les réglages le modèle de langage, le modèle d’embeddings, la base vectorielle et l’extracteur de texte ; Ollama est le modèle de langage local que cite le README.** Quelle combinaison d’extracteur et d’embeddings fonctionne sans aucun service cloud n’a pas été vérifié."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Docker, Git, 8 Go de RAM",
            "Rôle": "Minimum selon le README ; Linux ou macOS"
          },
          {
            "Réglage": "Modèle de langage",
            "Rôle": "Ollama (local), OpenAI, Anthropic, Gemini, Bedrock, Mistral et d’autres"
          },
          {
            "Réglage": "Modèle d’embeddings",
            "Rôle": "Utilisé dans le pas-à-pas de la doc ; fournisseur local ou cloud"
          },
          {
            "Réglage": "Base vectorielle",
            "Rôle": "Qdrant, Weaviate, Milvus, PostgreSQL ou Pinecone"
          },
          {
            "Réglage": "Extracteur de texte",
            "Rôle": "LLMWhisperer, Unstructured.io ou LlamaIndex Parse"
          },
          {
            "Réglage": "Identifiant et clé",
            "Rôle": "Changer l’identifiant par défaut ; sauvegarder `ENCRYPTION_KEY`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’auto-hébergement garde les fichiers sur votre machine seulement si chaque modèle et service connecté est lui aussi local.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Les modèles de langage, services d’embeddings et extracteurs de texte cloud que vous ajoutez reçoivent les textes ou fichiers qui leur sont envoyés ; le pas-à-pas de la documentation utilise lui-même OpenAI et LLMWhisperer.",
          "La note du README sur les statistiques indique que Document Studio intègre PostHog pour des statistiques d’usage minimales et qu’on les coupe avec `REACT_APP_ENABLE_POSTHOG=false` dans le fichier `.env` du frontend. PromptQuorum n’a pas vérifié ce qui est envoyé.",
          "Le texte de la politique de confidentialité lu le 23 décembre 2026 ne mentionne ni les installations auto-hébergées ni la télémétrie.",
          "Le code est sous AGPL-3.0 ; vérifiez les conditions de la licence avant de proposer une version modifiée à d’autres utilisateurs.",
          "Vérifiez vos droits avant de traiter des documents contenant des données personnelles de tiers."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstract face aux alternatives",
        "content": [
          "Ces outils transforment eux aussi des documents en données structurées ou interrogeables."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Unstract",
            "À choisir si": "vous voulez des champs JSON définis par prompts, une API et de l’ETL vers des bases",
            "Prix": "Édition open source gratuite ; éditions payantes"
          },
          {
            "Outil": "[Docling](/fr/power-local-llm/docling-review)",
            "À choisir si": "vous voulez une conversion qui respecte la mise en page, appelée depuis le code",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Unstructured](/fr/power-local-llm/unstructured-review)",
            "À choisir si": "vous voulez découper de nombreux types de fichiers en éléments pour des pipelines",
            "Prix": "Bibliothèque gratuite ; API cloud payante"
          },
          {
            "Outil": "[Marker](/fr/power-local-llm/marker-review)",
            "À choisir si": "vous voulez convertir du PDF en Markdown ou JSON",
            "Prix": "Gratuit en local ; API hébergée payante"
          },
          {
            "Outil": "[OpenDataLoader PDF](/fr/power-local-llm/opendataloader-pdf-review)",
            "À choisir si": "vous voulez analyser des PDF avec des boîtes englobantes",
            "Prix": "Gratuit ; Enterprise sur devis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Unstract est-il gratuit ?",
            "a": "Le Document Studio open source est sous AGPL-3.0 et s’auto-héberge gratuitement. Des éditions payantes Unstract Cloud et Enterprise existent, et le README y place LLMChallenge, la relecture humaine et l’authentification unique ; les offres actuelles figurent sur la page de tarifs de l’éditeur."
          },
          {
            "q": "Fonctionne-t-il sous Windows ?",
            "a": "Le README cite Linux et macOS (Intel et série M) et ne mentionne pas Windows. PromptQuorum n’a pas testé d’autres configurations."
          },
          {
            "q": "Un agent IA peut-il l’appeler ?",
            "a": "Oui. Le README cite un serveur MCP pour des agents comme Claude, un déploiement d’API REST et un nœud n8n."
          },
          {
            "q": "Quels modèles et bases fonctionnent ?",
            "a": "Le README cite OpenAI, Azure, Anthropic, Bedrock, Gemini, Ollama, Mistral et des fournisseurs compatibles OpenAI pour les modèles de langage, ainsi que Qdrant, Weaviate, Milvus, PostgreSQL et Pinecone pour le stockage vectoriel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Unstract convient aux développeurs et équipes data qui veulent du JSON à partir de documents pour des bases ou des automatisations, peuvent utiliser Docker sous Linux ou macOS et acceptent de choisir plusieurs composants.",
          "Les réserves : aucune configuration entièrement hors ligne n’a été confirmée, Windows n’est pas mentionné, plusieurs fonctions relèvent des éditions payantes et PromptQuorum n’a pas testé la précision de l’extraction."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README, fonctions, licence et note sur les statistiques.",
          "[Releases](https://github.com/Zipstack/unstract/releases) — version 0.207.0 et ses notes.",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — prérequis et étapes d’installation.",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — quels comptes et composants un pipeline exige.",
          "[Politique de confidentialité](https://unstract.com/privacy-policy/) et [Conditions](https://unstract.com/terms-of-service/) — entité de l’éditeur et droit applicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Docling](/fr/power-local-llm/docling-review) — analyseur de documents open source.",
          "[Test d’Unstructured](/fr/power-local-llm/unstructured-review) — bibliothèque d’ETL de documents.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-ja.webp",
    "title": "Unstractレビュー：文書を構造化JSONに変換するオープンソース基盤",
    "seoTitle": "Unstractレビュー：文書をJSON化するセルフホスト基盤",
    "intro": "Unstractは、言語モデルを使ってPDF、スキャン、Officeファイルをプロンプトで定義した構造化JSONに変換するオープンソース（AGPL-3.0）のプラットフォームです。LinuxまたはmacOSのDockerで自分で動かし、READMEは対応モデルの提供元としてOllamaを挙げています。このレビューでは、導入手順、モデル以外に設定が必要なもの、分析機能についてプロジェクトが述べていること、比較すべき点をまとめます。",
    "metaDescription": "Unstractはプロンプトで文書を構造化JSONに変換するオープンソース基盤です。Dockerでの導入、Ollama、有料版、解析データの注記と制約を解説します。",
    "twitterDescription": "Unstractレビュー：Prompt Studio、API、ETL、MCPを備えたセルフホスト型の文書JSON化基盤。Ollama対応。情報源を確認、実機検証なし。",
    "audience": "文書からJSONを得たい開発者やデータチームで、LinuxまたはmacOSでDockerを使え、どの部分がクラウドサービスを呼び出し得るかを知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "unstract レビュー",
      "unstract セルフホスト",
      "unstract ollama",
      "pdf json llm",
      "オープンソース 文書 データ抽出"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Unstractは、プロンプトで記述したフィールドをPDF、スキャン、Officeファイルから抽出してJSONで返すオープンソースのプラットフォームで、Webインターフェース、REST API、ETLパイプライン、MCPサーバー、n8nノードから利用できます。** Dockerで自分でホストでき、READMEはローカルモデルの選択肢としてOllamaを挙げていますが、完全なパイプラインには他の部品も必要です。このレビューはリポジトリ、ドキュメント、公式サイトに基づき、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "UnstractはOllamaで完全オフライン動作できますか？",
        "answer": "確認できていません。READMEは対応する言語モデルとしてOllama（ローカル）を挙げていますが、パイプラインには埋め込みモデル、ベクトルデータベース、テキスト抽出器も必要で、プロジェクト自身の手順は複数をクラウドサービスで構成しています。クラウド呼び出しを一切使わない構成はPromptQuorumでは確認していません。",
        "bullets": [
          "AGPL-3.0。READMEはLLMChallenge、人による確認、シングルサインオンをCloud・Enterpriseに分類しています。",
          "LinuxまたはmacOSのDockerでターミナルから導入。RAMは最低8 GB。",
          "出力はJSON。Webインターフェース、REST API、ETLパイプライン、MCPサーバー、n8nノードから取得できます。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Unstractの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Unstractでできること",
        "anchor": "what-is-unstract"
      },
      {
        "label": "導入とローカルモデルの選択肢",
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
            "text": "Unstractは、プロンプトと言語モデルで文書を構造化JSONに変換するオープンソースのプラットフォームです。"
          },
          {
            "type": "plain-terms",
            "text": "欲しい項目を普通の言葉で記述し、サンプル文書でプロンプトを試したうえで、プロジェクトをAPIやパイプラインとして公開します。"
          }
        ],
        "items": [
          "Prompt Studioで書いたプロンプトにより、PDF、Word、Excel、PowerPoint、画像ファイルをJSONに変換します。",
          "REST APIデプロイ、ETLパイプライン、MCPサーバー、n8nノードを備えています。",
          "バージョン0.207.0は2026年12月14日にリリースされました。",
          "READMEはOllama、OpenAI、Anthropic、Gemini、Bedrockなどを言語モデルの提供元として挙げています。",
          "開発元の注記によると、PostHogによる利用状況の分析が組み込まれており、フロントエンドの設定で無効にできます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Unstractの入手",
        "content": [
          "**LinuxまたはmacOSでDockerを入れた状態で `git clone https://github.com/Zipstack/unstract.git` を実行してフォルダに移動し、`./run-platform.sh` を起動します。Webインターフェースは `http://frontend.unstract.localhost` で開きます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[unstract.com](https://unstract.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのUnstract](https://github.com/Zipstack/unstract)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.unstract.com)"
          },
          {
            "項目": "インストールガイド",
            "リンク": "[クイックスタート](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "項目": "料金",
            "リンク": "[料金](https://unstract.com/pricing/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "READMEはDocker（Compose付き）、Git、8 GB以上のRAMを求め、LinuxとmacOS（IntelおよびMシリーズ）を挙げており、Windowsは記載されていません。初期ログインの変更と、`.env` ファイルにある `ENCRYPTION_KEY` の値のバックアップも促しています。最新リリースにはダウンロード用ファイルがないため、クローンしたリポジトリから導入します。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Unstract"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Unstract": "0.207.0"
          },
          {
            "項目": "最終更新",
            "Unstract": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "Unstract": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "Unstract": "Dockerでセルフホスト（Linux、macOS）、Unstract Cloud"
          },
          {
            "項目": "ローカルモデル",
            "Unstract": "Ollama（ローカル）と、設定したクラウド提供元"
          },
          {
            "項目": "価格",
            "Unstract": "オープンソース版は無料、CloudとEnterpriseは有料"
          },
          {
            "項目": "開発元",
            "Unstract": "Zipstack Inc.（Unstractとして事業展開）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "Unstractでできること",
        "content": [
          "**Unstractは、構造化されていない文書から指定したデータを抽出し、JSONで返します。** Prompt Studioで各項目を自然言語で記述し、サンプル文書でプロンプトを試し、プロジェクトをAPI、ETLパイプライン、MCPツールとして公開します。",
          "READMEが挙げる入力には、PDF、Word、Excel、PowerPoint、OpenDocument、CSV、JSON、TXT、およびPNG、JPG、TIFF、BMP、GIF、WEBPなどの画像があります。ETLの取得元にはS3、MinIO、Google Cloud Storage、Azure Blob、Google Drive、Dropbox、SFTP、出力先にはSnowflake、Redshift、BigQuery、PostgreSQL、MySQLなどがあります。",
          "パイプラインは、言語モデル、埋め込みモデル、ベクトルデータベース（Qdrant、Weaviate、Milvus、PostgreSQL、Pinecone）、テキスト抽出器（LLMWhisperer、Unstructured.io、LlamaIndex Parse）を選んで組み合わせます。ドキュメントによると、OCRはテキスト抽出器に組み込まれています。",
          "READMEがCloudとEnterpriseに分類する機能には、第2のモデルで結果を検証するLLMChallenge、人による確認、シングルサインオンがあります。抽出精度はPromptQuorumでは検証していません。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "導入とローカルモデルの選択肢",
        "content": [
          "**言語モデル、埋め込みモデル、ベクトルデータベース、テキスト抽出器は設定画面で選びます。READMEが挙げるローカルの言語モデルはOllamaです。** クラウドサービスを一切使わずに動く抽出器と埋め込みの組み合わせは確認していません。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "Docker、Git、RAM 8 GB",
            "目的": "READMEの最低要件。LinuxまたはmacOS"
          },
          {
            "設定": "言語モデル",
            "目的": "Ollama（ローカル）、OpenAI、Anthropic、Gemini、Bedrock、Mistralなど"
          },
          {
            "設定": "埋め込みモデル",
            "目的": "ドキュメントの手順で使用。ローカルまたはクラウドの提供元"
          },
          {
            "設定": "ベクトルデータベース",
            "目的": "Qdrant、Weaviate、Milvus、PostgreSQL、Pinecone"
          },
          {
            "設定": "テキスト抽出器",
            "目的": "LLMWhisperer、Unstructured.io、LlamaIndex Parse"
          },
          {
            "設定": "ログインと鍵",
            "目的": "初期ログインを変更し、`ENCRYPTION_KEY` をバックアップ"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**セルフホストでファイルが手元に留まるのは、接続するモデルやサービスもすべてローカルの場合に限られます。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "追加したクラウドの言語モデル、埋め込みサービス、テキスト抽出器には、送信したテキストやファイルが渡ります。ドキュメントの手順自体がOpenAIとLLMWhispererを使っています。",
          "READMEの分析に関する注記によると、Document StudioはPostHogによる最小限の利用状況分析を組み込んでおり、フロントエンドの `.env` で `REACT_APP_ENABLE_POSTHOG=false` を設定すると無効になります。送信内容はPromptQuorumでは確認していません。",
          "2026年12月23日に読んだプライバシーポリシーには、セルフホスト版やテレメトリーへの言及はありません。",
          "コードはAGPL-3.0です。改変版を他のユーザーに提供する前に、ライセンス条件を確認してください。",
          "他人の個人データを含む文書を処理する前に、自分の権限を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstractと代替ツールの比較",
        "content": [
          "これらも文書を構造化データや検索可能なデータに変換します。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Unstract",
            "向いている場合": "プロンプトで定義したJSON項目、API、データベースへのETLが欲しい",
            "価格": "オープンソース版は無料、上位版は有料"
          },
          {
            "ツール": "[Docling](/ja/power-local-llm/docling-review)",
            "向いている場合": "レイアウトを考慮した変換をコードから呼び出したい",
            "価格": "無料"
          },
          {
            "ツール": "[Unstructured](/ja/power-local-llm/unstructured-review)",
            "向いている場合": "多様なファイル形式をパイプライン向けの要素に分割したい",
            "価格": "ライブラリは無料、クラウドAPIは有料"
          },
          {
            "ツール": "[Marker](/ja/power-local-llm/marker-review)",
            "向いている場合": "PDFをMarkdownやJSONに変換したい",
            "価格": "ローカルは無料、ホストAPIは有料"
          },
          {
            "ツール": "[OpenDataLoader PDF](/ja/power-local-llm/opendataloader-pdf-review)",
            "向いている場合": "バウンディングボックス付きでPDFを解析したい",
            "価格": "無料、Enterpriseは要見積"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Unstractは無料ですか？",
            "a": "オープンソースのDocument StudioはAGPL-3.0で、無料でセルフホストできます。有料のUnstract CloudとEnterpriseがあり、READMEはLLMChallenge、人による確認、シングルサインオンをそこに分類しています。現在のプランは提供元の料金ページをご確認ください。"
          },
          {
            "q": "Windowsで動きますか？",
            "a": "READMEはLinuxとmacOS（IntelおよびMシリーズ）を挙げ、Windowsには触れていません。他の環境はPromptQuorumでは試していません。"
          },
          {
            "q": "AIエージェントから呼び出せますか？",
            "a": "はい。READMEはClaudeなどのエージェント向けMCPサーバー、REST APIデプロイ、n8nノードを挙げています。"
          },
          {
            "q": "どのモデルとデータベースが使えますか？",
            "a": "READMEは言語モデルとしてOpenAI、Azure、Anthropic、Bedrock、Gemini、Ollama、Mistral、OpenAI互換の提供元を、ベクトル保存としてQdrant、Weaviate、Milvus、PostgreSQL、Pineconeを挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Unstractは、文書からデータベースや自動化向けのJSONを得たい開発者やデータチームで、LinuxまたはmacOSでDockerを使え、複数の部品を選ぶ手間を受け入れられる場合に向いています。",
          "留保点は、完全オフライン構成を確認できていないこと、Windowsが記載されていないこと、一部の機能が有料版にあること、抽出精度をPromptQuorumが検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README、機能、ライセンス、分析に関する注記。",
          "[Releases](https://github.com/Zipstack/unstract/releases) — バージョン0.207.0とそのノート。",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — 要件と導入手順。",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — パイプラインに必要なアカウントと部品。",
          "[プライバシーポリシー](https://unstract.com/privacy-policy/)と[利用規約](https://unstract.com/terms-of-service/) — 提供元の事業体と準拠法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Doclingレビュー](/ja/power-local-llm/docling-review) — オープンソースの文書パーサー。",
          "[Unstructuredレビュー](/ja/power-local-llm/unstructured-review) — 文書ETLライブラリ。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-zh.webp",
    "title": "Unstract 评测：把文档转成结构化 JSON 的开源平台",
    "seoTitle": "Unstract 评测：自托管文档转 JSON、Ollama 与限制",
    "intro": "Unstract 是一个开源（AGPL-3.0）平台，用语言模型把 PDF、扫描件和 Office 文件转成你用提示词定义的结构化 JSON。你可以在 Linux 或 macOS 上用 Docker 自行运行，README 把 Ollama 列为受支持的模型来源。本文介绍安装、除模型外还需配置什么、项目对使用分析的说明，以及值得对比的工具。",
    "metaDescription": "Unstract 是用提示词把文档转成结构化 JSON 的开源平台。本文介绍 Docker 安装、Ollama、付费版本、使用分析说明与限制，基于公开资料，未实测。",
    "twitterDescription": "Unstract 评测：自托管的文档转 JSON 平台，含 Prompt Studio、API、ETL 与 MCP，支持 Ollama。来源已核对，未实测。",
    "audience": "希望从文档得到 JSON、能在 Linux 或 macOS 上使用 Docker，并想知道哪些部分可能调用云服务的开发者和数据团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "unstract 评测",
      "unstract 自托管",
      "unstract ollama",
      "pdf 转 json llm",
      "开源 文档 数据提取"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Unstract 是一个开源平台，能从 PDF、扫描件和 Office 文件中提取你在提示词里描述的字段并以 JSON 返回，可通过网页界面、REST API、ETL 流水线、MCP 服务器或 n8n 节点使用。** 你可以用 Docker 自行托管，README 把 Ollama 列为本地模型选项，但完整流水线还需要其他组件。本文基于代码仓库、文档和官网，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Unstract 能配合 Ollama 完全离线运行吗？",
        "answer": "尚未确认。README 把 Ollama（本地）列为受支持的语言模型，但流水线还需要嵌入模型、向量数据库和文本提取器，而项目自己的演示用云服务搭配其中几项。PromptQuorum 没有验证完全不调用云端的配置。",
        "bullets": [
          "AGPL-3.0；README 把 LLMChallenge、人工复核和单点登录归入 Cloud 与 Enterprise。",
          "在 Linux 或 macOS 上用 Docker 通过终端安装；内存至少 8 GB。",
          "输出为 JSON，可经网页界面、REST API、ETL 流水线、MCP 服务器或 n8n 节点获取。"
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
        "label": "获取 Unstract",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Unstract 的功能",
        "anchor": "what-is-unstract"
      },
      {
        "label": "安装与本地模型选项",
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
            "text": "Unstract 是一个用提示词和语言模型把文档转成结构化 JSON 的开源平台。"
          },
          {
            "type": "plain-terms",
            "text": "你用日常语言描述想要的字段，在示例文档上试跑提示词，再把项目发布为 API 或流水线。"
          }
        ],
        "items": [
          "用 Prompt Studio 中编写的提示词，把 PDF、Word、Excel、PowerPoint 和图片文件转成 JSON。",
          "提供 REST API 部署、ETL 流水线、MCP 服务器和 n8n 节点。",
          "0.207.0 版发布于 2026年12月14日。",
          "README 列出 Ollama、OpenAI、Anthropic、Gemini、Bedrock 等语言模型来源。",
          "开发者说明称内置 PostHog 使用分析，可在前端设置中关闭。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Unstract",
        "content": [
          "**在 Linux 或 macOS 上安装好 Docker 后，运行 `git clone https://github.com/Zipstack/unstract.git`，进入目录并启动 `./run-platform.sh`；网页界面随后在 `http://frontend.unstract.localhost` 打开。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[unstract.com](https://unstract.com)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Unstract](https://github.com/Zipstack/unstract)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.unstract.com)"
          },
          {
            "项目": "安装指南",
            "链接": "[快速开始](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "项目": "价格",
            "链接": "[价格](https://unstract.com/pricing/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "README 要求安装带 Compose 的 Docker、Git，并至少有 8 GB 内存，列出 Linux 和 macOS（Intel 与 M 系列），未提及 Windows。它提醒修改默认登录，并备份 `.env` 文件中的 `ENCRYPTION_KEY` 值。最新版本没有可下载文件，因此需从克隆的仓库安装。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Unstract"
        ],
        "rows": [
          {
            "属性": "版本",
            "Unstract": "0.207.0"
          },
          {
            "属性": "最近更新",
            "Unstract": "2026年12月22日"
          },
          {
            "属性": "许可证",
            "Unstract": "AGPL-3.0"
          },
          {
            "属性": "平台",
            "Unstract": "用 Docker 自托管（Linux、macOS）；Unstract Cloud"
          },
          {
            "属性": "本地模型",
            "Unstract": "Ollama（本地）及你配置的云端来源"
          },
          {
            "属性": "价格",
            "Unstract": "开源版免费；Cloud 与 Enterprise 付费"
          },
          {
            "属性": "维护方",
            "Unstract": "Zipstack Inc.（以 Unstract 名义运营）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "Unstract 的功能",
        "content": [
          "**Unstract 从非结构化文档中提取你要的数据并以 JSON 返回。** 在 Prompt Studio 里用自然语言描述每个字段，在示例文档上运行提示词，再把项目发布为 API、ETL 流水线或 MCP 工具。",
          "README 列出的输入包括 PDF、Word、Excel、PowerPoint、OpenDocument 文件、CSV、JSON、TXT，以及 PNG、JPG、TIFF、BMP、GIF、WEBP 等图片。ETL 来源包括 S3、MinIO、Google Cloud Storage、Azure Blob、Google Drive、Dropbox 和 SFTP；目的地包括 Snowflake、Redshift、BigQuery、PostgreSQL 和 MySQL。",
          "流水线由你选择的部件组合而成：语言模型、嵌入模型、向量数据库（Qdrant、Weaviate、Milvus、PostgreSQL 或 Pinecone）和文本提取器（LLMWhisperer、Unstructured.io 或 LlamaIndex Parse）。文档称 OCR 内置于文本提取器中。",
          "README 归入 Cloud 与 Enterprise 的功能包括：用第二个模型检查结果的 LLMChallenge、人工复核和单点登录。PromptQuorum 没有测试提取准确度。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "安装与本地模型选项",
        "content": [
          "**语言模型、嵌入模型、向量数据库和文本提取器都在设置中选择；README 列出的本地语言模型是 Ollama。** 哪种提取器与嵌入的组合能完全不用云服务，尚未验证。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "Docker、Git、8 GB 内存",
            "用途": "README 的最低要求；Linux 或 macOS"
          },
          {
            "设置": "语言模型",
            "用途": "Ollama（本地）、OpenAI、Anthropic、Gemini、Bedrock、Mistral 等"
          },
          {
            "设置": "嵌入模型",
            "用途": "文档演示中使用；本地或云端来源"
          },
          {
            "设置": "向量数据库",
            "用途": "Qdrant、Weaviate、Milvus、PostgreSQL 或 Pinecone"
          },
          {
            "设置": "文本提取器",
            "用途": "LLMWhisperer、Unstructured.io 或 LlamaIndex Parse"
          },
          {
            "设置": "登录与密钥",
            "用途": "修改默认登录；备份 `ENCRYPTION_KEY`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**只有你连接的每个模型和服务也都在本地，自托管才能让文件留在你的机器上。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "你添加的云端语言模型、嵌入服务和文本提取器会收到发送给它们的文本或文件；文档的演示本身就用了 OpenAI 和 LLMWhisperer。",
          "README 的分析说明称 Document Studio 集成了 PostHog 以收集最少的使用分析，在前端 `.env` 文件中设置 `REACT_APP_ENABLE_POSTHOG=false` 可关闭。PromptQuorum 没有验证具体发送了什么。",
          "2026 年 12 月 23 日阅读的隐私政策文本没有提到自托管安装或遥测。",
          "代码采用 AGPL-3.0；向其他用户提供修改版之前，请先查看许可证条款。",
          "处理包含他人个人数据的文档之前，请先确认你有相应权限。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstract 与替代方案对比",
        "content": [
          "这些工具同样能把文档变成结构化或可检索的数据。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Unstract",
            "适合场景": "需要用提示词定义 JSON 字段、API 和写入数据库的 ETL",
            "价格": "开源版免费；高级版付费"
          },
          {
            "工具": "[Docling](/zh/power-local-llm/docling-review)",
            "适合场景": "需要从代码调用、保留版面的转换",
            "价格": "免费"
          },
          {
            "工具": "[Unstructured](/zh/power-local-llm/unstructured-review)",
            "适合场景": "需要把多种文件拆成元素供流水线使用",
            "价格": "库免费；云端 API 付费"
          },
          {
            "工具": "[Marker](/zh/power-local-llm/marker-review)",
            "适合场景": "需要把 PDF 转成 Markdown 或 JSON",
            "价格": "本地免费；托管 API 付费"
          },
          {
            "工具": "[OpenDataLoader PDF](/zh/power-local-llm/opendataloader-pdf-review)",
            "适合场景": "需要带边界框的 PDF 解析",
            "价格": "免费；企业版需询价"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Unstract 免费吗？",
            "a": "开源的 Document Studio 采用 AGPL-3.0，可免费自托管。另有付费的 Unstract Cloud 与 Enterprise，README 把 LLMChallenge、人工复核和单点登录归入其中；当前方案请看厂商的价格页面。"
          },
          {
            "q": "能在 Windows 上运行吗？",
            "a": "README 列出 Linux 和 macOS（Intel 与 M 系列），未提及 Windows。PromptQuorum 没有测试其他环境。"
          },
          {
            "q": "AI 智能体能调用它吗？",
            "a": "可以。README 列出面向 Claude 等智能体的 MCP 服务器、REST API 部署和 n8n 节点。"
          },
          {
            "q": "支持哪些模型和数据库？",
            "a": "README 列出的语言模型来源有 OpenAI、Azure、Anthropic、Bedrock、Gemini、Ollama、Mistral 和兼容 OpenAI 的服务，向量存储有 Qdrant、Weaviate、Milvus、PostgreSQL 和 Pinecone。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Unstract 适合想把文档转成 JSON 写入数据库或自动化流程、能在 Linux 或 macOS 上用 Docker，并愿意自己选择多个组件的开发者和数据团队。",
          "保留意见：尚未确认完全离线的配置，未列出 Windows，部分功能在付费版本中，PromptQuorum 也没有测试提取准确度。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README、功能、许可证和分析说明。",
          "[Releases](https://github.com/Zipstack/unstract/releases) — 0.207.0 版及其说明。",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — 要求与安装步骤。",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — 流水线需要哪些账号和组件。",
          "[隐私政策](https://unstract.com/privacy-policy/)和[服务条款](https://unstract.com/terms-of-service/) — 厂商主体与适用法律。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Docling 评测](/zh/power-local-llm/docling-review) — 开源文档解析器。",
          "[Unstructured 评测](/zh/power-local-llm/unstructured-review) — 文档 ETL 库。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-pt.webp",
    "title": "Unstract: plataforma de código aberto que transforma documentos em JSON estruturado",
    "seoTitle": "Unstract: documentos em JSON auto-hospedado, Ollama",
    "intro": "O Unstract é uma plataforma de código aberto (AGPL-3.0) que usa modelos de linguagem para transformar PDFs, digitalizações e arquivos do Office em JSON estruturado definido por você com prompts. Você o executa por conta própria com Docker em Linux ou macOS, e o README cita o Ollama entre os provedores de modelos compatíveis. Esta análise cobre a instalação, o que configurar além do modelo, o que o projeto diz sobre análise de uso e o que comparar.",
    "metaDescription": "O Unstract é uma plataforma de código aberto que transforma documentos em JSON com prompts. Instalação com Docker, Ollama, edições pagas e limites.",
    "twitterDescription": "Análise do Unstract: plataforma auto-hospedada de documento para JSON com Prompt Studio, API, ETL e MCP; compatível com Ollama. Fontes conferidas, sem teste prático.",
    "audience": "Desenvolvedores e equipes de dados que querem JSON a partir de documentos, conseguem usar Docker em Linux ou macOS e precisam saber quais partes podem chamar serviços na nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "análise unstract",
      "unstract auto-hospedado",
      "unstract ollama",
      "pdf para json llm",
      "extração de dados de documentos código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Unstract é uma plataforma de código aberto que extrai de PDFs, digitalizações e arquivos do Office os campos que você descreve em prompts e os devolve como JSON, por interface web, API REST, pipeline ETL, servidor MCP ou nó do n8n.** Você o hospeda com Docker e o README cita o Ollama como opção de modelo local, mas um pipeline completo exige outros componentes. Esta análise se baseia no repositório, na documentação e no site, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Unstract funciona totalmente offline com o Ollama?",
        "answer": "Não está confirmado. O README cita o Ollama (local) entre os modelos de linguagem compatíveis, mas um pipeline também precisa de um modelo de embeddings, um banco vetorial e um extrator de texto, e o passo a passo do próprio projeto usa serviços na nuvem para vários deles. A PromptQuorum não verificou uma configuração sem nenhuma chamada à nuvem.",
        "bullets": [
          "AGPL-3.0; o README coloca LLMChallenge, revisão humana e login único em Cloud e Enterprise.",
          "Instalação pelo terminal com Docker em Linux ou macOS; mínimo de 8 GB de RAM.",
          "A saída é JSON, por interface web, API REST, pipeline ETL, servidor MCP ou nó do n8n."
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
        "label": "Obter o Unstract",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Unstract faz",
        "anchor": "what-is-unstract"
      },
      {
        "label": "Instalação e opções de modelo local",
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
            "text": "O Unstract é uma plataforma de código aberto que transforma documentos em JSON estruturado com prompts e modelos de linguagem."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve em linguagem simples os campos desejados, testa os prompts em documentos de exemplo e depois publica o projeto como API ou pipeline."
          }
        ],
        "items": [
          "Transforma arquivos PDF, Word, Excel, PowerPoint e imagens em JSON com prompts escritos no Prompt Studio.",
          "Oferece implantação de API REST, pipeline ETL, servidor MCP e nó do n8n.",
          "A versão 0.207.0 foi lançada em 14 de dezembro de 2026.",
          "O README cita Ollama, OpenAI, Anthropic, Gemini, Bedrock e outros provedores de modelos de linguagem.",
          "Uma nota dos desenvolvedores diz que a análise de uso do PostHog vem integrada e pode ser desativada nas configurações do frontend."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Unstract",
        "content": [
          "**Execute `git clone https://github.com/Zipstack/unstract.git`, entre na pasta e inicie `./run-platform.sh` em Linux ou macOS com Docker; a interface web abre então em `http://frontend.unstract.localhost`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[unstract.com](https://unstract.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Unstract no GitHub](https://github.com/Zipstack/unstract)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://docs.unstract.com)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Início rápido](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "Item": "Preços",
            "Link": "[Preços](https://unstract.com/pricing/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "O README pede Docker com Compose, Git e pelo menos 8 GB de RAM, e cita Linux e macOS (Intel e série M); o Windows não é citado. Ele avisa para trocar o login padrão e fazer backup do valor `ENCRYPTION_KEY` dos arquivos `.env`. A versão mais recente não traz arquivos para baixar, então a instalação parte do repositório clonado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Unstract"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Unstract": "0.207.0"
          },
          {
            "Atributo": "Última atualização",
            "Unstract": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Unstract": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Unstract": "Auto-hospedado com Docker (Linux, macOS); Unstract Cloud"
          },
          {
            "Atributo": "Modelos locais",
            "Unstract": "Ollama (local) e provedores na nuvem que você configurar"
          },
          {
            "Atributo": "Preço",
            "Unstract": "Edição de código aberto grátis; edições Cloud e Enterprise pagas"
          },
          {
            "Atributo": "Mantenedor",
            "Unstract": "Zipstack Inc. (opera como Unstract)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "O que o Unstract faz",
        "content": [
          "**O Unstract extrai de documentos não estruturados os dados que você pede e os devolve como JSON.** No Prompt Studio você descreve cada campo em linguagem natural, executa os prompts em documentos de exemplo e depois publica o projeto como API, pipeline ETL ou ferramenta MCP.",
          "As entradas citadas pelo README incluem PDF, Word, Excel, PowerPoint, arquivos OpenDocument, CSV, JSON, TXT e imagens como PNG, JPG, TIFF, BMP, GIF e WEBP. As fontes de ETL incluem S3, MinIO, Google Cloud Storage, Azure Blob, Google Drive, Dropbox e SFTP; os destinos incluem Snowflake, Redshift, BigQuery, PostgreSQL e MySQL.",
          "Um pipeline combina partes que você escolhe: um modelo de linguagem, um modelo de embeddings, um banco vetorial (Qdrant, Weaviate, Milvus, PostgreSQL ou Pinecone) e um extrator de texto (LLMWhisperer, Unstructured.io ou LlamaIndex Parse). Segundo a documentação, o OCR vem embutido nos extratores de texto.",
          "Entre os recursos que o README coloca em Cloud e Enterprise estão o LLMChallenge, que confere os resultados com um segundo modelo, a revisão humana e o login único. A PromptQuorum não testou a precisão da extração."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Instalação e opções de modelo local",
        "content": [
          "**Nas configurações você escolhe o modelo de linguagem, o de embeddings, o banco vetorial e o extrator de texto; o Ollama é o modelo de linguagem local citado pelo README.** Não foi verificado qual combinação de extrator e embeddings funciona sem nenhum serviço na nuvem."
        ],
        "columns": [
          "Ajuste",
          "Finalidade"
        ],
        "rows": [
          {
            "Ajuste": "Docker, Git, 8 GB de RAM",
            "Finalidade": "Mínimo segundo o README; Linux ou macOS"
          },
          {
            "Ajuste": "Modelo de linguagem",
            "Finalidade": "Ollama (local), OpenAI, Anthropic, Gemini, Bedrock, Mistral e outros"
          },
          {
            "Ajuste": "Modelo de embeddings",
            "Finalidade": "Usado no passo a passo da documentação; provedor local ou na nuvem"
          },
          {
            "Ajuste": "Banco vetorial",
            "Finalidade": "Qdrant, Weaviate, Milvus, PostgreSQL ou Pinecone"
          },
          {
            "Ajuste": "Extrator de texto",
            "Finalidade": "LLMWhisperer, Unstructured.io ou LlamaIndex Parse"
          },
          {
            "Ajuste": "Login e chave",
            "Finalidade": "Troque o login padrão; faça backup de `ENCRYPTION_KEY`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A auto-hospedagem mantém os arquivos no seu computador só se todo modelo e serviço conectado também for local.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "Modelos de linguagem, serviços de embeddings e extratores de texto na nuvem que você adicionar recebem os textos ou arquivos enviados a eles; o passo a passo da própria documentação usa OpenAI e LLMWhisperer.",
          "A nota do README sobre análise de uso diz que o Document Studio integra o PostHog para análises mínimas e que `REACT_APP_ENABLE_POSTHOG=false` no arquivo `.env` do frontend a desativa. A PromptQuorum não verificou o que é enviado.",
          "O texto da política de privacidade lido em 23 de dezembro de 2026 não menciona instalações auto-hospedadas nem telemetria.",
          "O código é AGPL-3.0; confira os termos da licença antes de oferecer uma versão modificada a outros usuários.",
          "Confirme seus direitos antes de processar documentos que contenham dados pessoais de terceiros."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstract e alternativas",
        "content": [
          "Estas ferramentas também transformam documentos em dados estruturados ou pesquisáveis."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Unstract",
            "Escolha se": "você quer campos JSON definidos por prompts, uma API e ETL para bancos de dados",
            "Preço": "Edição de código aberto grátis; edições pagas"
          },
          {
            "Ferramenta": "[Docling](/pt/power-local-llm/docling-review)",
            "Escolha se": "você quer conversão que respeita o layout, chamada pelo código",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Unstructured](/pt/power-local-llm/unstructured-review)",
            "Escolha se": "você quer dividir muitos tipos de arquivo em elementos para pipelines",
            "Preço": "Biblioteca grátis; API na nuvem paga"
          },
          {
            "Ferramenta": "[Marker](/pt/power-local-llm/marker-review)",
            "Escolha se": "você quer converter PDF em Markdown ou JSON",
            "Preço": "Grátis local; API hospedada paga"
          },
          {
            "Ferramenta": "[OpenDataLoader PDF](/pt/power-local-llm/opendataloader-pdf-review)",
            "Escolha se": "você quer analisar PDFs com caixas delimitadoras",
            "Preço": "Grátis; Enterprise sob consulta"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Unstract é gratuito?",
            "a": "O Document Studio de código aberto é AGPL-3.0 e pode ser auto-hospedado de graça. Existem edições pagas, Unstract Cloud e Enterprise, onde o README coloca LLMChallenge, revisão humana e login único; os planos atuais estão na página de preços do fornecedor."
          },
          {
            "q": "Funciona no Windows?",
            "a": "O README cita Linux e macOS (Intel e série M) e não menciona o Windows. A PromptQuorum não testou outras configurações."
          },
          {
            "q": "Um agente de IA pode chamá-lo?",
            "a": "Sim. O README cita um servidor MCP para agentes como o Claude, uma implantação de API REST e um nó do n8n."
          },
          {
            "q": "Quais modelos e bancos funcionam?",
            "a": "O README cita OpenAI, Azure, Anthropic, Bedrock, Gemini, Ollama, Mistral e provedores compatíveis com OpenAI para modelos de linguagem, e Qdrant, Weaviate, Milvus, PostgreSQL e Pinecone para armazenamento vetorial."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Unstract serve a desenvolvedores e equipes de dados que querem JSON a partir de documentos para bancos de dados ou automações, conseguem usar Docker em Linux ou macOS e aceitam escolher vários componentes.",
          "As ressalvas: não foi confirmada uma configuração totalmente offline, o Windows não é citado, vários recursos estão nas edições pagas e a PromptQuorum não testou a precisão da extração."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README, recursos, licença e nota sobre análise de uso.",
          "[Releases](https://github.com/Zipstack/unstract/releases) — versão 0.207.0 e suas notas.",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — requisitos e passos de instalação.",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — quais contas e componentes um pipeline exige.",
          "[Política de privacidade](https://unstract.com/privacy-policy/) e [Termos](https://unstract.com/terms-of-service/) — entidade do fornecedor e lei aplicável."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Docling](/pt/power-local-llm/docling-review) — analisador de documentos de código aberto.",
          "[Análise do Unstructured](/pt/power-local-llm/unstructured-review) — biblioteca de ETL de documentos.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-ar.webp",
    "title": "مراجعة Unstract: منصة مفتوحة المصدر تحوّل المستندات إلى JSON منظّم",
    "seoTitle": "مراجعة Unstract: تحويل المستندات إلى JSON مع Ollama",
    "intro": "Unstract منصة مفتوحة المصدر (AGPL-3.0) تستخدم نماذج لغوية لتحويل ملفات PDF والمستندات الممسوحة وملفات Office إلى JSON منظّم تحدده بالتعليمات النصية. تشغّلها بنفسك عبر Docker على Linux أو macOS، ويذكر ملف README منصة Ollama ضمن مزوّدي النماذج المدعومين. تتناول هذه المراجعة التثبيت، وما يجب إعداده إلى جانب النموذج، وما يقوله المشروع عن تحليلات الاستخدام، وما تنبغي مقارنته.",
    "metaDescription": "Unstract منصة مفتوحة المصدر تحوّل المستندات إلى JSON عبر التعليمات. التثبيت بواسطة Docker، وOllama، والإصدارات المدفوعة، وملاحظة التحليلات، والقيود.",
    "twitterDescription": "مراجعة Unstract: منصة ذاتية الاستضافة لتحويل المستندات إلى JSON مع Prompt Studio وAPI وETL وMCP، وتدعم Ollama. المصادر روجعت دون تجربة عملية.",
    "audience": "المطوّرون وفرق البيانات الذين يريدون JSON من المستندات، ويستطيعون استخدام Docker على Linux أو macOS، ويحتاجون إلى معرفة أي الأجزاء قد تستدعي خدمات سحابية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "مراجعة unstract",
      "unstract ذاتي الاستضافة",
      "unstract ollama",
      "تحويل pdf إلى json",
      "استخراج بيانات المستندات مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Unstract منصة مفتوحة المصدر تستخرج من ملفات PDF والمستندات الممسوحة وملفات Office الحقول التي تصفها في التعليمات النصية وتعيدها بصيغة JSON، عبر واجهة ويب أو واجهة REST أو مسار ETL أو خادم MCP أو عقدة n8n.** تستضيفها بنفسك عبر Docker، ويذكر README منصة Ollama خيارًا لنموذج محلي، لكن المسار الكامل يحتاج إلى مكوّنات أخرى. تستند هذه المراجعة إلى المستودع والوثائق والموقع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Unstract دون اتصال بالإنترنت تمامًا مع Ollama؟",
        "answer": "لم يتأكد ذلك. يذكر README منصة Ollama (محليًا) ضمن النماذج اللغوية المدعومة، لكن المسار يحتاج أيضًا إلى نموذج تضمين وقاعدة بيانات متجهات ومستخرج نصوص، ويعتمد شرح المشروع نفسه على خدمات سحابية لعدة منها. لم تتحقق PromptQuorum من إعداد خالٍ من أي استدعاء سحابي.",
        "bullets": [
          "الرخصة AGPL-3.0؛ ويضع README ميزات LLMChallenge والمراجعة البشرية وتسجيل الدخول الموحّد ضمن Cloud وEnterprise.",
          "تثبيت عبر الطرفية باستخدام Docker على Linux أو macOS؛ ذاكرة لا تقل عن 8 غيغابايت.",
          "المخرجات بصيغة JSON عبر واجهة الويب أو REST أو مسار ETL أو خادم MCP أو عقدة n8n."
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
        "label": "الحصول على Unstract",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله Unstract",
        "anchor": "what-is-unstract"
      },
      {
        "label": "الإعداد وخيارات النموذج المحلي",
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
            "text": "Unstract منصة مفتوحة المصدر تحوّل المستندات إلى JSON منظّم باستخدام التعليمات النصية والنماذج اللغوية."
          },
          {
            "type": "plain-terms",
            "text": "تصف الحقول المطلوبة بلغة عادية، وتجرّب التعليمات على مستندات نموذجية، ثم تنشر المشروع واجهة API أو مسارًا."
          }
        ],
        "items": [
          "تحوّل ملفات PDF وWord وExcel وPowerPoint والصور إلى JSON بتعليمات تُكتب في Prompt Studio.",
          "توفّر نشر واجهة REST ومسار ETL وخادم MCP وعقدة n8n.",
          "صدر الإصدار 0.207.0 في 14 ديسمبر 2026.",
          "يذكر README منصات Ollama وOpenAI وAnthropic وGemini وBedrock وغيرها مزوّدين للنماذج اللغوية.",
          "تقول ملاحظة من المطوّرين إن تحليلات الاستخدام عبر PostHog مدمجة ويمكن إيقافها من إعدادات الواجهة الأمامية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Unstract",
        "content": [
          "**شغّل `git clone https://github.com/Zipstack/unstract.git` ثم ادخل المجلد وابدأ `./run-platform.sh` على Linux أو macOS مع Docker؛ تُفتح واجهة الويب بعدها على `http://frontend.unstract.localhost`.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[unstract.com](https://unstract.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Unstract على GitHub](https://github.com/Zipstack/unstract)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[الوثائق](https://docs.unstract.com)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[البدء السريع](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[الأسعار](https://unstract.com/pricing/)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "يطلب README تثبيت Docker مع Compose وGit وذاكرة لا تقل عن 8 غيغابايت، ويذكر Linux وmacOS (إنتل وسلسلة M)، ولا يذكر Windows. وينبّه إلى تغيير بيانات الدخول الافتراضية وحفظ نسخة من قيمة `ENCRYPTION_KEY` في ملفات `.env`. لا يحتوي أحدث إصدار على ملفات للتنزيل، لذا يجري التثبيت من المستودع المستنسخ."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "Unstract"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Unstract": "0.207.0"
          },
          {
            "السمة": "آخر تحديث",
            "Unstract": "22 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            "Unstract": "AGPL-3.0"
          },
          {
            "السمة": "المنصة",
            "Unstract": "ذاتي الاستضافة بواسطة Docker (Linux وmacOS)؛ Unstract Cloud"
          },
          {
            "السمة": "النماذج المحلية",
            "Unstract": "Ollama (محليًا) ومزوّدون سحابيون تضبطهم أنت"
          },
          {
            "السمة": "السعر",
            "Unstract": "النسخة المفتوحة المصدر مجانية؛ إصدارا Cloud وEnterprise مدفوعان"
          },
          {
            "السمة": "الجهة المطوّرة",
            "Unstract": "Zipstack Inc. (تعمل باسم Unstract)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "ما الذي يفعله Unstract",
        "content": [
          "**يستخرج Unstract من المستندات غير المنظّمة البيانات التي تطلبها ويعيدها بصيغة JSON.** في Prompt Studio تصف كل حقل بلغة طبيعية، وتجرّب التعليمات على مستندات نموذجية، ثم تنشر المشروع واجهة API أو مسار ETL أو أداة MCP.",
          "تشمل المدخلات التي يذكرها README ملفات PDF وWord وExcel وPowerPoint وOpenDocument وCSV وJSON وTXT، وصورًا مثل PNG وJPG وTIFF وBMP وGIF وWEBP. وتشمل مصادر ETL كلًا من S3 وMinIO وGoogle Cloud Storage وAzure Blob وGoogle Drive وDropbox وSFTP؛ وتشمل الوجهات Snowflake وRedshift وBigQuery وPostgreSQL وMySQL.",
          "يجمع المسار أجزاء تختارها: نموذجًا لغويًا، ونموذج تضمين، وقاعدة بيانات متجهات (Qdrant أو Weaviate أو Milvus أو PostgreSQL أو Pinecone)، ومستخرج نصوص (LLMWhisperer أو Unstructured.io أو LlamaIndex Parse). وتقول الوثائق إن OCR مدمج في مستخرجات النصوص.",
          "من الميزات التي يضعها README ضمن Cloud وEnterprise: LLMChallenge الذي يفحص النتائج بنموذج ثانٍ، والمراجعة البشرية، وتسجيل الدخول الموحّد. لم تختبر PromptQuorum دقة الاستخراج."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "الإعداد وخيارات النموذج المحلي",
        "content": [
          "**تختار في الإعدادات النموذج اللغوي ونموذج التضمين وقاعدة المتجهات ومستخرج النصوص؛ وOllama هو النموذج اللغوي المحلي الذي يذكره README.** لم يُتحقق من أي توليفة للمستخرج والتضمين تعمل دون أي خدمة سحابية."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "Docker وGit و8 غيغابايت",
            "الغرض": "الحد الأدنى وفق README؛ Linux أو macOS"
          },
          {
            "الإعداد": "النموذج اللغوي",
            "الغرض": "Ollama (محليًا) وOpenAI وAnthropic وGemini وBedrock وMistral وغيرها"
          },
          {
            "الإعداد": "نموذج التضمين",
            "الغرض": "يُستخدم في شرح الوثائق؛ مزوّد محلي أو سحابي"
          },
          {
            "الإعداد": "قاعدة المتجهات",
            "الغرض": "Qdrant أو Weaviate أو Milvus أو PostgreSQL أو Pinecone"
          },
          {
            "الإعداد": "مستخرج النصوص",
            "الغرض": "LLMWhisperer أو Unstructured.io أو LlamaIndex Parse"
          },
          {
            "الإعداد": "الدخول والمفتاح",
            "الغرض": "غيّر الدخول الافتراضي؛ احفظ `ENCRYPTION_KEY`"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**لا تبقى الملفات على جهازك عبر الاستضافة الذاتية إلا إذا كان كل نموذج وخدمة تربطها محليًا أيضًا.** لم تفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "النماذج اللغوية وخدمات التضمين ومستخرجات النصوص السحابية التي تضيفها تستقبل النصوص أو الملفات المرسلة إليها؛ وشرح الوثائق نفسه يستخدم OpenAI وLLMWhisperer.",
          "تقول ملاحظة README عن التحليلات إن Document Studio يدمج PostHog لتحليلات استخدام محدودة، وإن ضبط `REACT_APP_ENABLE_POSTHOG=false` في ملف `.env` للواجهة الأمامية يوقفها. لم تتحقق PromptQuorum مما يُرسل.",
          "لا يذكر نص سياسة الخصوصية الذي قُرئ في 23 ديسمبر 2026 التثبيتات ذاتية الاستضافة ولا القياس عن بُعد.",
          "الشيفرة بترخيص AGPL-3.0؛ راجع شروط الترخيص قبل تقديم نسخة معدّلة لمستخدمين آخرين.",
          "تحقق من صلاحياتك قبل معالجة مستندات تتضمن بيانات شخصية لأطراف أخرى."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstract مقابل البدائل",
        "content": [
          "هذه الأدوات تحوّل المستندات أيضًا إلى بيانات منظّمة أو قابلة للبحث."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Unstract",
            "اخترها عندما": "تريد حقول JSON محددة بالتعليمات وواجهة API وETL إلى قواعد البيانات",
            "السعر": "نسخة مفتوحة المصدر مجانية؛ إصدارات مدفوعة"
          },
          {
            "الأداة": "[Docling](/ar/power-local-llm/docling-review)",
            "اخترها عندما": "تريد تحويلًا يراعي التخطيط تستدعيه من الشيفرة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Unstructured](/ar/power-local-llm/unstructured-review)",
            "اخترها عندما": "تريد تقسيم أنواع ملفات كثيرة إلى عناصر للمسارات",
            "السعر": "المكتبة مجانية؛ واجهة سحابية مدفوعة"
          },
          {
            "الأداة": "[Marker](/ar/power-local-llm/marker-review)",
            "اخترها عندما": "تريد تحويل PDF إلى Markdown أو JSON",
            "السعر": "مجاني محليًا؛ واجهة مستضافة مدفوعة"
          },
          {
            "الأداة": "[OpenDataLoader PDF](/ar/power-local-llm/opendataloader-pdf-review)",
            "اخترها عندما": "تريد تحليل PDF مع مستطيلات الإحاطة",
            "السعر": "مجاني؛ Enterprise بعرض سعر"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Unstract مجاني؟",
            "a": "نسخة Document Studio المفتوحة المصدر بترخيص AGPL-3.0 ويمكن استضافتها ذاتيًا مجانًا. توجد إصدارات مدفوعة هي Unstract Cloud وEnterprise، ويضع README فيها LLMChallenge والمراجعة البشرية وتسجيل الدخول الموحّد؛ وتجد الخطط الحالية في صفحة الأسعار لدى المزوّد."
          },
          {
            "q": "هل يعمل على Windows؟",
            "a": "يذكر README نظامي Linux وmacOS (إنتل وسلسلة M) ولا يذكر Windows. لم تختبر PromptQuorum إعدادات أخرى."
          },
          {
            "q": "هل يستطيع وكيل ذكاء اصطناعي استدعاءه؟",
            "a": "نعم. يذكر README خادم MCP لوكلاء مثل Claude، ونشر واجهة REST، وعقدة n8n."
          },
          {
            "q": "ما النماذج وقواعد البيانات التي تعمل؟",
            "a": "يذكر README مزوّدي OpenAI وAzure وAnthropic وBedrock وGemini وOllama وMistral ومزوّدين متوافقين مع OpenAI للنماذج اللغوية، وQdrant وWeaviate وMilvus وPostgreSQL وPinecone لتخزين المتجهات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Unstract المطوّرين وفرق البيانات الذين يريدون JSON من المستندات لقواعد البيانات أو الأتمتة، ويستطيعون استخدام Docker على Linux أو macOS، ولا يمانعون في اختيار عدة مكوّنات.",
          "التحفظات: لم يُؤكَّد إعداد يعمل دون اتصال تمامًا، ولا يُذكر Windows، وتقع عدة ميزات في الإصدارات المدفوعة، ولم تختبر PromptQuorum دقة الاستخراج."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README والميزات والترخيص وملاحظة التحليلات.",
          "[Releases](https://github.com/Zipstack/unstract/releases) — الإصدار 0.207.0 وملاحظاته.",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — المتطلبات وخطوات التثبيت.",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — الحسابات والمكوّنات التي يحتاجها المسار.",
          "[سياسة الخصوصية](https://unstract.com/privacy-policy/) و[شروط الخدمة](https://unstract.com/terms-of-service/) — كيان المزوّد والقانون الواجب التطبيق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Docling](/ar/power-local-llm/docling-review) — محلل مستندات مفتوح المصدر.",
          "[مراجعة Unstructured](/ar/power-local-llm/unstructured-review) — مكتبة ETL للمستندات.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/unstract-review-hero-ko.webp",
    "title": "Unstract 리뷰: 문서를 구조화된 JSON으로 바꾸는 오픈소스 플랫폼",
    "seoTitle": "Unstract 리뷰: 문서를 JSON으로, 자체 호스팅",
    "intro": "Unstract는 언어 모델로 PDF, 스캔 문서, Office 파일을 프롬프트로 정의한 구조화된 JSON으로 바꾸는 오픈소스(AGPL-3.0) 플랫폼입니다. Linux나 macOS에서 Docker로 직접 실행하며, README는 지원 모델 제공자로 Ollama를 언급합니다. 이 리뷰는 설치, 모델 외에 설정해야 할 것, 분석 수집에 대해 프로젝트가 밝힌 내용, 비교할 도구를 다룹니다.",
    "metaDescription": "Unstract는 프롬프트로 문서를 구조화된 JSON으로 바꾸는 오픈소스 플랫폼입니다. Docker 설치, Ollama, 유료 에디션, 분석 수집 안내와 한계를 정리했습니다.",
    "twitterDescription": "Unstract 리뷰: Prompt Studio, API, ETL, MCP를 갖춘 자체 호스팅 문서 JSON 변환 플랫폼. Ollama 지원. 출처 확인, 직접 테스트 안 함.",
    "audience": "문서에서 JSON을 얻고 싶고 Linux나 macOS에서 Docker를 쓸 수 있으며, 어떤 부분이 클라우드 서비스를 호출할 수 있는지 알아야 하는 개발자와 데이터 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "unstract review",
    "targetKeywords": [
      "unstract 리뷰",
      "unstract 자체 호스팅",
      "unstract ollama",
      "pdf json llm",
      "오픈소스 문서 데이터 추출"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Unstract는 프롬프트로 설명한 필드를 PDF, 스캔 문서, Office 파일에서 추출해 JSON으로 돌려주는 오픈소스 플랫폼으로, 웹 인터페이스, REST API, ETL 파이프라인, MCP 서버, n8n 노드로 사용할 수 있습니다.** Docker로 직접 호스팅하며 README는 로컬 모델 옵션으로 Ollama를 언급하지만, 전체 파이프라인에는 다른 구성 요소도 필요합니다. 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Unstract를 Ollama로 완전히 오프라인에서 쓸 수 있나요?",
        "answer": "확인되지 않았습니다. README는 지원 언어 모델로 Ollama(로컬)를 언급하지만, 파이프라인에는 임베딩 모델, 벡터 데이터베이스, 텍스트 추출기도 필요하고 프로젝트의 예시 안내는 그중 여럿에 클라우드 서비스를 씁니다. PromptQuorum은 클라우드 호출이 전혀 없는 구성을 확인하지 않았습니다.",
        "bullets": [
          "AGPL-3.0. README는 LLMChallenge, 사람의 검토, 싱글 사인온을 Cloud와 Enterprise에 둡니다.",
          "Linux나 macOS에서 Docker로 터미널 설치. RAM 최소 8GB.",
          "출력은 JSON이며 웹 인터페이스, REST API, ETL 파이프라인, MCP 서버, n8n 노드로 받을 수 있습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Unstract 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Unstract가 하는 일",
        "anchor": "what-is-unstract"
      },
      {
        "label": "설치와 로컬 모델 옵션",
        "anchor": "local-setup"
      },
      {
        "label": "개인정보와 제약",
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
            "text": "Unstract는 프롬프트와 언어 모델로 문서를 구조화된 JSON으로 바꾸는 오픈소스 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "원하는 필드를 일상 언어로 적고, 샘플 문서로 프롬프트를 시험한 뒤, 프로젝트를 API나 파이프라인으로 게시합니다."
          }
        ],
        "items": [
          "Prompt Studio에서 작성한 프롬프트로 PDF, Word, Excel, PowerPoint, 이미지 파일을 JSON으로 바꿉니다.",
          "REST API 배포, ETL 파이프라인, MCP 서버, n8n 노드를 제공합니다.",
          "버전 0.207.0은 2026년 12월 14일에 릴리스되었습니다.",
          "README는 Ollama, OpenAI, Anthropic, Gemini, Bedrock 등을 언어 모델 제공자로 나열합니다.",
          "개발자 안내에 따르면 PostHog 사용 분석이 내장되어 있으며 프런트엔드 설정에서 끌 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Unstract 받기",
        "content": [
          "**Linux나 macOS에서 Docker를 설치한 뒤 `git clone https://github.com/Zipstack/unstract.git`을 실행하고 폴더로 이동해 `./run-platform.sh`를 시작하세요. 웹 인터페이스는 `http://frontend.unstract.localhost`에서 열립니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[unstract.com](https://unstract.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Unstract](https://github.com/Zipstack/unstract)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.unstract.com)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[빠른 시작](https://docs.unstract.com/unstract/unstract_platform/quick_start)"
          },
          {
            "항목": "요금",
            "링크": "[가격](https://unstract.com/pricing/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://unstract.com/privacy-policy/)"
          }
        ],
        "note": "README는 Compose가 포함된 Docker, Git, 최소 8GB RAM을 요구하고 Linux와 macOS(Intel 및 M 시리즈)를 언급하며 Windows는 언급하지 않습니다. 기본 로그인을 바꾸고 `.env` 파일의 `ENCRYPTION_KEY` 값을 백업하라고 안내합니다. 최신 릴리스에는 내려받을 파일이 없으므로 복제한 저장소에서 설치합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Unstract"
        ],
        "rows": [
          {
            "항목": "버전",
            "Unstract": "0.207.0"
          },
          {
            "항목": "마지막 업데이트",
            "Unstract": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "Unstract": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "Unstract": "Docker로 자체 호스팅(Linux, macOS), Unstract Cloud"
          },
          {
            "항목": "로컬 모델",
            "Unstract": "Ollama(로컬)와 직접 설정하는 클라우드 제공자"
          },
          {
            "항목": "가격",
            "Unstract": "오픈소스 에디션 무료, Cloud와 Enterprise 유료"
          },
          {
            "항목": "개발 주체",
            "Unstract": "Zipstack Inc.(Unstract 명칭으로 운영)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-unstract",
        "title": "Unstract가 하는 일",
        "content": [
          "**Unstract는 구조화되지 않은 문서에서 요청한 데이터를 추출해 JSON으로 돌려줍니다.** Prompt Studio에서 각 필드를 자연어로 설명하고, 샘플 문서로 프롬프트를 실행한 뒤, 프로젝트를 API, ETL 파이프라인, MCP 도구로 게시합니다.",
          "README가 나열하는 입력에는 PDF, Word, Excel, PowerPoint, OpenDocument 파일, CSV, JSON, TXT와 PNG, JPG, TIFF, BMP, GIF, WEBP 같은 이미지가 있습니다. ETL 소스에는 S3, MinIO, Google Cloud Storage, Azure Blob, Google Drive, Dropbox, SFTP가, 대상에는 Snowflake, Redshift, BigQuery, PostgreSQL, MySQL이 있습니다.",
          "파이프라인은 직접 고르는 부품을 조합합니다. 언어 모델, 임베딩 모델, 벡터 데이터베이스(Qdrant, Weaviate, Milvus, PostgreSQL, Pinecone), 텍스트 추출기(LLMWhisperer, Unstructured.io, LlamaIndex Parse)입니다. 문서에 따르면 OCR은 텍스트 추출기에 내장되어 있습니다.",
          "README가 Cloud와 Enterprise에 두는 기능에는 두 번째 모델로 결과를 검증하는 LLMChallenge, 사람의 검토, 싱글 사인온이 있습니다. 추출 정확도는 PromptQuorum이 테스트하지 않았습니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "설치와 로컬 모델 옵션",
        "content": [
          "**언어 모델, 임베딩 모델, 벡터 데이터베이스, 텍스트 추출기는 설정에서 고릅니다. README가 언급하는 로컬 언어 모델은 Ollama입니다.** 클라우드 서비스 없이 동작하는 추출기와 임베딩 조합은 확인하지 않았습니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "Docker, Git, RAM 8GB",
            "용도": "README의 최소 요건. Linux 또는 macOS"
          },
          {
            "설정": "언어 모델",
            "용도": "Ollama(로컬), OpenAI, Anthropic, Gemini, Bedrock, Mistral 등"
          },
          {
            "설정": "임베딩 모델",
            "용도": "문서 안내에서 사용. 로컬 또는 클라우드 제공자"
          },
          {
            "설정": "벡터 데이터베이스",
            "용도": "Qdrant, Weaviate, Milvus, PostgreSQL, Pinecone"
          },
          {
            "설정": "텍스트 추출기",
            "용도": "LLMWhisperer, Unstructured.io, LlamaIndex Parse"
          },
          {
            "설정": "로그인과 키",
            "용도": "기본 로그인 변경, `ENCRYPTION_KEY` 백업"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제약",
        "content": [
          "**자체 호스팅으로 파일이 내 기기에 머무는 것은 연결하는 모든 모델과 서비스도 로컬일 때뿐입니다.** PromptQuorum은 네트워크 트래픽을 살펴보지 않았습니다."
        ],
        "items": [
          "추가한 클라우드 언어 모델, 임베딩 서비스, 텍스트 추출기는 전송된 텍스트나 파일을 받습니다. 문서의 예시 안내 자체가 OpenAI와 LLMWhisperer를 씁니다.",
          "README의 분석 수집 안내에 따르면 Document Studio는 최소한의 사용 분석을 위해 PostHog를 통합하며, 프런트엔드 `.env`에서 `REACT_APP_ENABLE_POSTHOG=false`로 설정하면 꺼집니다. 무엇이 전송되는지는 PromptQuorum이 확인하지 않았습니다.",
          "2026년 12월 23일에 읽은 개인정보 처리방침 본문에는 자체 호스팅 설치나 텔레메트리에 대한 언급이 없습니다.",
          "코드는 AGPL-3.0입니다. 수정본을 다른 사용자에게 제공하기 전에 라이선스 조건을 확인하세요.",
          "타인의 개인정보가 담긴 문서를 처리하기 전에 처리 권한이 있는지 확인하세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Unstract와 대안 비교",
        "content": [
          "이 도구들도 문서를 구조화되거나 검색 가능한 데이터로 바꿉니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Unstract",
            "이럴 때 선택": "프롬프트로 정의한 JSON 필드, API, 데이터베이스 ETL이 필요할 때",
            "가격": "오픈소스 에디션 무료, 상위 에디션 유료"
          },
          {
            "도구": "[Docling](/ko/power-local-llm/docling-review)",
            "이럴 때 선택": "레이아웃을 살리는 변환을 코드에서 호출하고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Unstructured](/ko/power-local-llm/unstructured-review)",
            "이럴 때 선택": "여러 파일 형식을 파이프라인용 요소로 나누고 싶을 때",
            "가격": "라이브러리 무료, 클라우드 API 유료"
          },
          {
            "도구": "[Marker](/ko/power-local-llm/marker-review)",
            "이럴 때 선택": "PDF를 Markdown이나 JSON으로 바꾸고 싶을 때",
            "가격": "로컬 무료, 호스팅 API 유료"
          },
          {
            "도구": "[OpenDataLoader PDF](/ko/power-local-llm/opendataloader-pdf-review)",
            "이럴 때 선택": "바운딩 박스가 있는 PDF 분석이 필요할 때",
            "가격": "무료, Enterprise는 견적"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Unstract는 무료인가요?",
            "a": "오픈소스 Document Studio는 AGPL-3.0이며 무료로 자체 호스팅할 수 있습니다. 유료 Unstract Cloud와 Enterprise가 있으며 README는 LLMChallenge, 사람의 검토, 싱글 사인온을 여기에 둡니다. 현재 요금제는 제공사의 가격 페이지를 확인하세요."
          },
          {
            "q": "Windows에서 동작하나요?",
            "a": "README는 Linux와 macOS(Intel 및 M 시리즈)를 언급하고 Windows는 언급하지 않습니다. 다른 환경은 PromptQuorum이 테스트하지 않았습니다."
          },
          {
            "q": "AI 에이전트가 호출할 수 있나요?",
            "a": "네. README는 Claude 같은 에이전트용 MCP 서버, REST API 배포, n8n 노드를 나열합니다."
          },
          {
            "q": "어떤 모델과 데이터베이스를 쓸 수 있나요?",
            "a": "README는 언어 모델로 OpenAI, Azure, Anthropic, Bedrock, Gemini, Ollama, Mistral, OpenAI 호환 제공자를, 벡터 저장소로 Qdrant, Weaviate, Milvus, PostgreSQL, Pinecone을 나열합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Unstract는 문서에서 데이터베이스나 자동화용 JSON을 얻으려 하고, Linux나 macOS에서 Docker를 쓸 수 있으며, 여러 구성 요소를 직접 고르는 것을 받아들이는 개발자와 데이터 팀에 맞습니다.",
          "유보할 점은 완전한 오프라인 구성이 확인되지 않았고, Windows가 언급되지 않으며, 일부 기능이 유료 에디션에 있고, 추출 정확도를 PromptQuorum이 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/Zipstack/unstract) — README, 기능, 라이선스, 분석 수집 안내.",
          "[Releases](https://github.com/Zipstack/unstract/releases) — 버전 0.207.0과 노트.",
          "[Quick start](https://docs.unstract.com/unstract/unstract_platform/quick_start) — 요건과 설치 단계.",
          "[Docs](https://docs.unstract.com/unstract/unstract_platform/setup_accounts/whats_needed) — 파이프라인에 필요한 계정과 구성 요소.",
          "[개인정보 처리방침](https://unstract.com/privacy-policy/)과 [이용약관](https://unstract.com/terms-of-service/) — 제공사 법인과 준거법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Docling 리뷰](/ko/power-local-llm/docling-review) — 오픈소스 문서 파서.",
          "[Unstructured 리뷰](/ko/power-local-llm/unstructured-review) — 문서 ETL 라이브러리.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
