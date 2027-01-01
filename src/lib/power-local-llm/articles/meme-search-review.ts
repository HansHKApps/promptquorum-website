// Meme Search Review: self-hosted image search that describes pictures with local vision-language models
// Slug: meme-search-review
// Facts read 2026-12-23 from meme-search.neonwatty.com, the GitHub repo and API (meme-search/meme-search: Apache-2.0, README, CHANGELOG, docker-compose.yml,
// docs/search-api.md, releases) and neonwatty.com. Not hands-on tested, no network capture. No privacy policy or terms page exists on the site or in the repo.
// Stale-project warning is OFF (last commit on main 2026-10-19, latest release v2.3.2 on 2026-08-05).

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
    "heroImage": "/images/meme-search-review-hero-en.webp",
    "title": "Meme Search Review: Self-Hosted Image Search With Local AI",
    "seoTitle": "Meme Search Review: Self-Hosted Image Search, Local AI",
    "intro": "Meme Search is an open-source search engine for your own picture folders, built for memes. Small vision-language models in a Docker stack write a text description of each image, and you search those descriptions by keyword or by meaning. This review covers installation, memory needs, the privacy limits and what to compare.",
    "metaDescription": "Meme Search is an Apache-2.0 image search for Docker Compose: local vision-language models describe your memes so you can search by content and text.",
    "twitterDescription": "Meme Search review: a self-hosted meme finder with local AI descriptions and vector search. Setup, memory needs and alternatives.",
    "audience": "Self-hosters and meme collectors who want to search a large image folder by what the pictures show or say, without a cloud service, and can run Docker Compose.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "meme search review",
      "meme search docker",
      "self hosted image search",
      "local ai image captioning",
      "semantic image search open source"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Meme Search is a self-hosted search engine that describes your memes with local AI models and lets you search the descriptions by keyword or by meaning.** It installs with Docker Compose, and its web interface has no user login.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Meme Search describe images locally?",
        "answer": "Yes by default, according to the project: image-to-text extraction, vector embedding and search run locally, and an OpenAI-compatible vision API is an optional extra that receives the images you choose.",
        "bullets": [
          "Apache-2.0 and free; no paid tier was found.",
          "The Compose file limits the image-to-text service to 12 GB of memory; the quantized Moondream2 model needs about 1.5 to 2 GB, per the README.",
          "Latest release v2.3.2 (5 August 2026); the last commit on the main branch is from 19 October 2026."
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
        "label": "Get Meme Search",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Meme Search",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "Models and Memory",
        "anchor": "models-and-memory"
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
            "text": "Meme Search is an open-source search engine that indexes your memes by their content and text on your own server."
          },
          {
            "type": "plain-terms",
            "text": "You mount your picture folders, a small AI model writes a description for each image, and you search those descriptions in the browser."
          }
        ],
        "items": [
          "Six selectable models: Florence-2 base (default) and large, SmolVLM 256 and 500, Moondream2 and a quantized Moondream2-INT8.",
          "Installs with git clone and docker compose up; the interface opens at localhost:3000.",
          "Search combines keyword and vector search in PostgreSQL with pgvector, plus tags, filters and bulk description generation.",
          "The web interface has no user authentication and binds to the loopback address by default; exposing it is documented as unsupported.",
          "A read-only Search API, a command-line client and an experimental Chromium popup are included."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Meme Search. This review rests on the website, README and repository."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Meme Search",
        "content": [
          "**Install Docker and Docker Compose, clone the repository, run `docker compose up` and open `http://localhost:3000`.** Your own picture folders are added by editing the volume mounts in the Compose file and registering the path in Settings."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "Item": "Source code",
            "Link": "[Meme Search on GitHub](https://github.com/meme-search/meme-search)"
          },
          {
            "Item": "Quickstart",
            "Link": "[README quick start](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "Item": "Search API guide",
            "Link": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "Item": "Changelog",
            "Link": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "A terminal and Docker are required; no installer, desktop app or hosted option was found on 23 December 2026. The project site and repository have no privacy policy or terms page."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Meme Search",
        "content": [
          "**The order follows the README.**"
        ],
        "numberedItems": [
          "Install Docker and Docker Compose.",
          "Clone [the repository](https://github.com/meme-search/meme-search) with `git clone` and run `docker compose up`.",
          "Open `http://localhost:3000` and drag, drop or paste images on the upload page.",
          "Start description generation; the first run downloads the selected model.",
          "To index your own folders, add them as volume mounts for both the web and the image-to-text service, then register the path under Settings."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Meme Search"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Meme Search": "2.3.2, released 5 August 2026"
          },
          {
            "Attribute": "Last updated",
            "Meme Search": "19 October 2026 (last commit on the main branch)"
          },
          {
            "Attribute": "License",
            "Meme Search": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Meme Search": "Docker Compose on Linux or a NAS; any browser as client"
          },
          {
            "Attribute": "Hardware",
            "Meme Search": "12 GB memory limit for the image-to-text service in the Compose file; no GPU required"
          },
          {
            "Attribute": "Mobile apps",
            "Meme Search": "None listed"
          },
          {
            "Attribute": "Price",
            "Meme Search": "Free"
          },
          {
            "Attribute": "Maker",
            "Meme Search": "Jeremy Watt; no company named"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "What Meme Search Does",
        "content": [
          "**Meme Search turns a folder of pictures into something you can search by meaning.** A vision-language model writes a short text description of each image, the description is stored as a vector in PostgreSQL with pgvector, and your query is matched against it by keyword or by similarity.",
          "Besides generated text, you can edit descriptions by hand, add tags, filter by tag or directory path, rescan folders for new files and generate descriptions in bulk. Uploads by drag and drop or clipboard paste accept JPG, PNG, WEBP and GIF, up to 50 files at once; animated GIFs are indexed by their first frame.",
          "Around the web interface, the project ships a documented read-only Search API (version 1), a dependency-free Python command-line client and an experimental unpacked Chromium popup. According to the docs, the API is officially supported only on the loopback address."
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "Local Models and Memory",
        "content": [
          "**Descriptions come from one of six open models that you pick in the interface.** Florence-2 base is the default; the first generation downloads the weights, and more models can be added in the Settings tab.",
          "The README gives memory figures for the two Moondream2 variants only. The Compose file caps the image-to-text service at 12 GB, labelled as the roughly tested minimum for CPU use, and ships its GPU reservation commented out."
        ],
        "columns": [
          "Model",
          "Parameters",
          "Memory per README"
        ],
        "rows": [
          {
            "Model": "Florence-2-base (default)",
            "Parameters": "250 million",
            "Memory per README": "Not stated"
          },
          {
            "Model": "Florence-2-large",
            "Parameters": "700 million",
            "Memory per README": "Not stated"
          },
          {
            "Model": "SmolVLM-256",
            "Parameters": "256 million",
            "Memory per README": "Not stated"
          },
          {
            "Model": "SmolVLM-500",
            "Parameters": "500 million",
            "Memory per README": "Not stated"
          },
          {
            "Model": "Moondream2",
            "Parameters": "2 billion",
            "Memory per README": "About 5 GB"
          },
          {
            "Model": "Moondream2-INT8",
            "Parameters": "2 billion, quantized",
            "Memory per README": "About 1.5 to 2 GB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Find a meme by meaning.** Describe what the picture shows and let vector search match the generated descriptions.",
          "**Keyword and tag filtering.** Add tags by hand and narrow results by tag or directory path.",
          "**Command line.** The project ships a read-only Search API and a dependency-free Python CLI."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Mounting a folder in only one service.** The README adds the same folder to both `meme_search` and `image_to_text_generator`.",
          "**Mounting outside the expected path.** It must sit inside `/rails/public/memes` in the web service and `/app/public/memes` in the generator.",
          "**Expecting Delete to work on read-only mounts.** With `:ro`, the web UI cannot remove the source files.",
          "**Opening the web UI to the internet.** It has no login, and the README says direct public exposure is unsupported."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the README, image-to-text extraction, vector embedding and search run locally by default, and the web interface has no login.**"
        ],
        "items": [
          "The optional OpenAI-compatible mode (`IMAGE_DESCRIPTION_PROVIDER=openai`) sends the images chosen for description to the endpoint you configure; embeddings, metadata and search stay local, per the README.",
          "The first local description downloads the selected model, and further models are downloaded from the Settings tab; the README links the model pages on Hugging Face.",
          "The web interface does not include user authentication and binds to 127.0.0.1. API tokens protect only the `/api/v1` endpoints; public exposure is documented as unsupported and proxy or VPN use as advanced, with security left to the operator.",
          "Picture folders can be mounted read-only; the README notes that the Delete action in the interface then cannot remove the source files."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Search vs. Alternatives",
        "content": [
          "These tools also search pictures by content on your own hardware."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Meme Search",
            "Pick it when": "You have a large folder of memes or screenshots and want local descriptions plus keyword and vector search",
            "Price": "Free"
          },
          {
            "Tool": "[Media Search](/power-local-llm/media-search-review)",
            "Pick it when": "You want an Android app that finds photos, videos and documents by meaning with an on-device model",
            "Price": "Free"
          },
          {
            "Tool": "[Immich](/power-local-llm/immich-review)",
            "Pick it when": "You want full photo backup with iPhone and Android apps and smart search",
            "Price": "Free"
          },
          {
            "Tool": "[LibrePhotos](/power-local-llm/librephotos-review)",
            "Pick it when": "You want a photo manager with face recognition, captions and semantic search",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Meme Search free?",
            "a": "Yes. It is Apache-2.0 licensed and no paid tier was found. If you switch to an external vision API for descriptions, that provider bills you separately."
          },
          {
            "q": "Does it need a GPU?",
            "a": "No GPU is reserved by default: the NVIDIA reservation in the Compose file is commented out, and the README calls the quantized Moondream2 model ideal for CPU-only machines."
          },
          {
            "q": "Is there a phone app?",
            "a": "No mobile app is listed on the website or in the README. Reaching the web interface from a phone needs a proxy or VPN setup, which the project documents as advanced and unsupported."
          },
          {
            "q": "Does it only work for memes?",
            "a": "It indexes any JPG, PNG, WEBP or GIF in the mounted folders, but the project describes itself as a meme search engine, and its pages do not say how well the models describe other kinds of photos."
          },
          {
            "q": "Is it maintained?",
            "a": "Version 2.3.2 was released on 5 August 2026, and the last commit on the main branch is from 19 October 2026. The CHANGELOG describes the 2.3.x releases as the Search API, startup fixes and dependency updates."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Meme Search suits self-hosters with a large meme or screenshot folder who want local descriptions and combined keyword and vector search, and who can run Docker Compose.",
          "The reservations: no login on the web interface, model downloads and a 12 GB Compose memory limit, no mobile app, and an individual maintainer rather than a company."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Meme Search website](https://meme-search.neonwatty.com/) — features, models and install steps.",
          "[GitHub repository](https://github.com/meme-search/meme-search) — README, license and Compose file.",
          "[Search API guide](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — tokens and loopback support.",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — release notes.",
          "[Releases](https://github.com/meme-search/meme-search/releases) — v2.3.2.",
          "[neonwatty.com](https://neonwatty.com/) — the maintainer’s site."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Media Search Review](/power-local-llm/media-search-review) — on-device search for an Android phone.",
          "[Immich Review](/power-local-llm/immich-review) — self-hosted photo backup with phone apps.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "local vision models describe memes",
      "fact": "The README says small local vision-language models write a description of each image, which you can search by keyword or by meaning; image-to-text, embeddings and search run locally by default.",
      "sourceUrl": "https://github.com/meme-search/meme-search",
      "readDate": "2027-01-01"
    },
    "originalSource": "https://github.com/meme-search/meme-search"
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/meme-search-review-hero-de.webp",
    "title": "Meme Search Rezension: Bildsuche mit lokaler KI",
    "seoTitle": "Meme Search Rezension: Bildsuche mit lokaler KI",
    "intro": "Meme Search ist eine Open-Source-Suchmaschine für eigene Bildordner, gebaut für Memes. Kleine Bild-Sprach-Modelle in einem Docker-Stack schreiben zu jedem Bild eine Textbeschreibung, die Sie per Stichwort oder nach Bedeutung durchsuchen. Diese Rezension behandelt Installation, Speicherbedarf, Datenschutzgrenzen und Alternativen.",
    "metaDescription": "Meme Search ist eine Apache-2.0-Bildsuche für Docker Compose: lokale Bild-Sprach-Modelle beschreiben Ihre Memes, sodass Sie nach Inhalt und Text suchen.",
    "twitterDescription": "Meme Search Rezension: selbst gehosteter Meme-Finder mit lokalen KI-Beschreibungen und Vektorsuche. Einrichtung, Speicherbedarf und Alternativen.",
    "audience": "Selbsthoster und Meme-Sammler, die einen großen Bildordner danach durchsuchen wollen, was die Bilder zeigen oder sagen, ohne Cloud-Dienst und mit Docker Compose.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "meme search test",
      "meme search docker",
      "selbst gehostete bildsuche",
      "lokale ki bildbeschreibung",
      "semantische bildsuche open source"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Meme Search ist eine selbst gehostete Suchmaschine, die Ihre Memes mit lokalen KI-Modellen beschreibt und die Beschreibungen per Stichwort oder nach Bedeutung durchsuchbar macht.** Die Installation erfolgt mit Docker Compose, und die Weboberfläche hat keine Benutzeranmeldung.",
    "quickAnswerTop": {
      "de": {
        "question": "Beschreibt Meme Search Bilder lokal?",
        "answer": "Ja, standardmäßig laut Projekt: Bild-zu-Text-Extraktion, Vektor-Embedding und Suche laufen lokal, und eine OpenAI-kompatible Vision-API ist ein optionales Extra, das die ausgewählten Bilder erhält.",
        "bullets": [
          "Apache-2.0 und kostenlos; ein Bezahltarif wurde nicht gefunden.",
          "Die Compose-Datei begrenzt den Bild-zu-Text-Dienst auf 12 GB Speicher; das quantisierte Moondream2-Modell braucht laut README etwa 1,5 bis 2 GB.",
          "Letztes Release v2.3.2 (5. August 2026); der letzte Commit im Hauptzweig stammt vom 19. Oktober 2026."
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
        "label": "Meme Search holen",
        "anchor": "get-it"
      },
      {
        "label": "So richten Sie Meme Search ein",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "Modelle und Speicher",
        "anchor": "models-and-memory"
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
            "text": "Meme Search ist eine Open-Source-Suchmaschine, die Ihre Memes auf dem eigenen Server nach Inhalt und Text indiziert."
          },
          {
            "type": "plain-terms",
            "text": "Sie binden Ihre Bildordner ein, ein kleines KI-Modell schreibt zu jedem Bild eine Beschreibung, und Sie durchsuchen diese Beschreibungen im Browser."
          }
        ],
        "items": [
          "Sechs wählbare Modelle: Florence-2 base (Standard) und large, SmolVLM 256 und 500, Moondream2 sowie das quantisierte Moondream2-INT8.",
          "Installation mit git clone und docker compose up; die Oberfläche öffnet sich unter localhost:3000.",
          "Die Suche kombiniert Stichwort- und Vektorsuche in PostgreSQL mit pgvector, dazu Tags, Filter und Massenerzeugung von Beschreibungen.",
          "Die Weboberfläche hat keine Benutzerauthentifizierung und bindet standardmäßig an die Loopback-Adresse; eine Freigabe nach außen gilt als nicht unterstützt.",
          "Enthalten sind eine schreibgeschützte Such-API, ein Kommandozeilen-Client und ein experimentelles Chromium-Popup."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Meme Search nicht selbst ausprobiert. Diese Rezension beruht auf Website, README und Repository."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Meme Search herunterladen",
        "content": [
          "**Installieren Sie Docker und Docker Compose, klonen Sie das Repository, führen Sie `docker compose up` aus und öffnen Sie `http://localhost:3000`.** Eigene Bildordner binden Sie über die Volume-Einträge in der Compose-Datei ein und tragen den Pfad unter „Settings“ ein."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Meme Search auf GitHub](https://github.com/meme-search/meme-search)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[README-Schnellstart](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "Angebot": "Such-API-Anleitung",
            "Link": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "Angebot": "Changelog",
            "Link": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "Angebot": "Releases",
            "Link": "[GitHub-Releases](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "Terminal und Docker sind erforderlich; am 23. Dezember 2026 wurde weder ein Installer noch eine Desktop-App oder ein gehostetes Angebot gefunden. Projektseite und Repository enthalten keine Datenschutzerklärung und keine Nutzungsbedingungen."
      },
      "setup": {
        "id": "setup",
        "title": "So richten Sie Meme Search ein",
        "content": [
          "**Die Reihenfolge folgt dem README.**"
        ],
        "numberedItems": [
          "Docker und Docker Compose installieren.",
          "[Das Repository](https://github.com/meme-search/meme-search) mit `git clone` klonen und `docker compose up` ausführen.",
          "`http://localhost:3000` öffnen und Bilder auf der Upload-Seite ziehen oder einfügen.",
          "Die Beschreibungen erzeugen lassen; der erste Lauf lädt das gewählte Modell herunter.",
          "Eigene Ordner als Volume-Mounts sowohl für den Web-Dienst als auch für den Bild-zu-Text-Dienst eintragen und den Pfad in den Einstellungen registrieren."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Meme Search"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Meme Search": "2.3.2, veröffentlicht am 5. August 2026"
          },
          {
            "Merkmal": "Letztes Update",
            "Meme Search": "19. Oktober 2026 (letzter Commit im Hauptzweig)"
          },
          {
            "Merkmal": "Lizenz",
            "Meme Search": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Meme Search": "Docker Compose unter Linux oder auf einem NAS; beliebiger Browser als Client"
          },
          {
            "Merkmal": "Hardware",
            "Meme Search": "12 GB Speicherlimit für den Bild-zu-Text-Dienst in der Compose-Datei; keine GPU nötig"
          },
          {
            "Merkmal": "Mobile Apps",
            "Meme Search": "Keine angegeben"
          },
          {
            "Merkmal": "Preis",
            "Meme Search": "Kostenlos"
          },
          {
            "Merkmal": "Hersteller",
            "Meme Search": "Jeremy Watt; keine Firma genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "Was Meme Search macht",
        "content": [
          "**Meme Search macht aus einem Bilderordner etwas, das Sie nach Bedeutung durchsuchen können.** Ein Bild-Sprach-Modell schreibt zu jedem Bild eine kurze Textbeschreibung, die Beschreibung wird als Vektor in PostgreSQL mit pgvector gespeichert, und Ihre Anfrage wird per Stichwort oder Ähnlichkeit damit abgeglichen.",
          "Neben dem erzeugten Text können Sie Beschreibungen von Hand bearbeiten, Tags vergeben, nach Tag oder Verzeichnispfad filtern, Ordner nach neuen Dateien durchsuchen und Beschreibungen im Block erzeugen. Uploads per Drag-and-drop oder Einfügen aus der Zwischenablage nehmen JPG, PNG, WEBP und GIF an, bis zu 50 Dateien gleichzeitig; animierte GIFs werden anhand des ersten Bildes indiziert.",
          "Neben der Weboberfläche liefert das Projekt eine dokumentierte, schreibgeschützte Such-API (Version 1), einen abhängigkeitsfreien Python-Kommandozeilen-Client und ein experimentelles, entpackt geladenes Chromium-Popup. Laut Doku wird die API offiziell nur an der Loopback-Adresse unterstützt."
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "Lokale Modelle und Speicherbedarf",
        "content": [
          "**Die Beschreibungen stammen von einem von sechs offenen Modellen, die Sie in der Oberfläche auswählen.** Florence-2 base ist der Standard; die erste Erzeugung lädt die Gewichte herunter, weitere Modelle lassen sich im Reiter „Settings“ ergänzen.",
          "Speicherangaben nennt das README nur für die beiden Moondream2-Varianten. Die Compose-Datei begrenzt den Bild-zu-Text-Dienst auf 12 GB, als grob getestetes Minimum für CPU-Betrieb gekennzeichnet, und liefert die GPU-Reservierung auskommentiert."
        ],
        "columns": [
          "Modell",
          "Parameter",
          "Speicher laut README"
        ],
        "rows": [
          {
            "Modell": "Florence-2-base (Standard)",
            "Parameter": "250 Millionen",
            "Speicher laut README": "Nicht angegeben"
          },
          {
            "Modell": "Florence-2-large",
            "Parameter": "700 Millionen",
            "Speicher laut README": "Nicht angegeben"
          },
          {
            "Modell": "SmolVLM-256",
            "Parameter": "256 Millionen",
            "Speicher laut README": "Nicht angegeben"
          },
          {
            "Modell": "SmolVLM-500",
            "Parameter": "500 Millionen",
            "Speicher laut README": "Nicht angegeben"
          },
          {
            "Modell": "Moondream2",
            "Parameter": "2 Milliarden",
            "Speicher laut README": "Etwa 5 GB"
          },
          {
            "Modell": "Moondream2-INT8",
            "Parameter": "2 Milliarden, quantisiert",
            "Speicher laut README": "Etwa 1,5 bis 2 GB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ein Meme nach Bedeutung finden.** Beschreiben Sie den Inhalt; die Vektorsuche gleicht ihn mit den erzeugten Beschreibungen ab.",
          "**Stichwort- und Tag-Filter.** Tags von Hand vergeben und Treffer nach Tag oder Ordnerpfad eingrenzen.",
          "**Kommandozeile.** Das Projekt liefert eine schreibgeschützte Search-API und eine abhängigkeitsfreie Python-CLI."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Den Ordner nur in einem Dienst einbinden.** Das README trägt ihn in `meme_search` und `image_to_text_generator` ein.",
          "**Außerhalb des erwarteten Pfads einbinden.** Er muss im Web-Dienst unter `/rails/public/memes` und im Generator unter `/app/public/memes` liegen.",
          "**Löschen bei schreibgeschützten Mounts erwarten.** Mit `:ro` kann die Weboberfläche die Quelldateien nicht entfernen.",
          "**Die Weboberfläche ins Internet stellen.** Sie hat keine Anmeldung; laut README wird direkte öffentliche Erreichbarkeit nicht unterstützt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut README laufen Bild-zu-Text-Extraktion, Vektor-Embedding und Suche standardmäßig lokal, und die Weboberfläche hat keine Anmeldung.**"
        ],
        "items": [
          "Der optionale OpenAI-kompatible Modus (`IMAGE_DESCRIPTION_PROVIDER=openai`) sendet die zur Beschreibung ausgewählten Bilder an den von Ihnen konfigurierten Endpunkt; Embeddings, Metadaten und Suche bleiben laut README lokal.",
          "Die erste lokale Beschreibung lädt das gewählte Modell herunter, weitere Modelle laden Sie im Reiter „Settings“ nach; das README verlinkt die Modellseiten auf Hugging Face.",
          "Die Weboberfläche enthält keine Benutzerauthentifizierung und bindet an 127.0.0.1. API-Tokens schützen nur die `/api/v1`-Endpunkte; die öffentliche Freigabe gilt als nicht unterstützt, Proxy- oder VPN-Betrieb als fortgeschritten, die Absicherung liegt beim Betreiber.",
          "Bildordner lassen sich schreibgeschützt einbinden; laut README kann die Löschen-Aktion der Oberfläche die Quelldateien dann nicht entfernen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Search im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge durchsuchen Bilder nach Inhalt auf eigener Hardware."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Meme Search",
            "Sinnvoll, wenn": "Sie haben einen großen Ordner mit Memes oder Screenshots und wollen lokale Beschreibungen sowie Stichwort- und Vektorsuche",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Media Search](/de/power-local-llm/media-search-review)",
            "Sinnvoll, wenn": "Sie wollen eine Android-App, die Fotos, Videos und Dokumente per On-Device-Modell nach Bedeutung findet",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Immich](/de/power-local-llm/immich-review)",
            "Sinnvoll, wenn": "Sie wollen eine vollständige Foto-Sicherung mit iPhone- und Android-Apps und smarter Suche",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LibrePhotos](/de/power-local-llm/librephotos-review)",
            "Sinnvoll, wenn": "Sie wollen einen Fotomanager mit Gesichtserkennung, Bildbeschreibungen und semantischer Suche",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Meme Search kostenlos?",
            "a": "Ja. Es steht unter Apache-2.0, ein Bezahltarif wurde nicht gefunden. Wenn Sie für die Beschreibungen eine externe Vision-API nutzen, rechnet dieser Anbieter separat mit Ihnen ab."
          },
          {
            "q": "Braucht es eine GPU?",
            "a": "Standardmäßig ist keine GPU reserviert: Die NVIDIA-Reservierung in der Compose-Datei ist auskommentiert, und das README nennt das quantisierte Moondream2-Modell ideal für reine CPU-Rechner."
          },
          {
            "q": "Gibt es eine Handy-App?",
            "a": "Auf der Website und im README ist keine mobile App aufgeführt. Der Zugriff auf die Weboberfläche vom Handy erfordert ein Proxy- oder VPN-Setup, das das Projekt als fortgeschritten und nicht unterstützt beschreibt."
          },
          {
            "q": "Funktioniert es nur für Memes?",
            "a": "Es indiziert jedes JPG, PNG, WEBP oder GIF in den eingebundenen Ordnern, doch das Projekt versteht sich als Meme-Suchmaschine, und seine Seiten sagen nicht, wie gut die Modelle andere Fotos beschreiben."
          },
          {
            "q": "Wird es gepflegt?",
            "a": "Version 2.3.2 erschien am 5. August 2026, der letzte Commit im Hauptzweig stammt vom 19. Oktober 2026. Das CHANGELOG beschreibt die 2.3.x-Releases als Such-API, Startkorrekturen und Abhängigkeits-Updates."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Meme Search eignet sich für Selbsthoster mit einem großen Meme- oder Screenshot-Ordner, die lokale Beschreibungen und kombinierte Stichwort- und Vektorsuche wollen und Docker Compose betreiben können.",
          "Die Vorbehalte: keine Anmeldung an der Weboberfläche, Modell-Downloads und ein Compose-Speicherlimit von 12 GB, keine mobile App und ein einzelner Maintainer statt einer Firma."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Meme-Search-Website](https://meme-search.neonwatty.com/) — Funktionen, Modelle und Installationsschritte.",
          "[GitHub-Repository](https://github.com/meme-search/meme-search) — README, Lizenz und Compose-Datei.",
          "[Such-API-Anleitung](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — Tokens und Loopback-Unterstützung.",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — Release-Notizen.",
          "[Releases](https://github.com/meme-search/meme-search/releases) — v2.3.2.",
          "[neonwatty.com](https://neonwatty.com/) — die Website des Maintainers."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Media Search Rezension](/de/power-local-llm/media-search-review) — On-Device-Suche für ein Android-Handy.",
          "[Immich Rezension](/de/power-local-llm/immich-review) — selbst gehostete Foto-Sicherung mit Handy-Apps.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Tools für lokale KI."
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
    "heroImage": "/images/meme-search-review-hero-es.webp",
    "title": "Meme Search, análisis: búsqueda de imágenes autoalojada con IA local",
    "seoTitle": "Meme Search Reseña: búsqueda de imágenes con IA local",
    "intro": "Meme Search es un buscador de código abierto para tus propias carpetas de imágenes, pensado para memes. Pequeños modelos de visión y lenguaje dentro de un stack de Docker escriben una descripción de cada imagen, y tú buscas en esas descripciones por palabra clave o por significado. Este análisis cubre la instalación, la memoria necesaria, los límites de privacidad y las alternativas.",
    "metaDescription": "Meme Search es un buscador de imágenes Apache-2.0 para Docker Compose: modelos locales de visión y lenguaje describen tus memes y los buscas por contenido.",
    "twitterDescription": "Reseña de Meme Search: buscador de memes autoalojado con descripciones de IA local y búsqueda vectorial. Instalación, memoria y alternativas.",
    "audience": "Autoalojadores y coleccionistas de memes que quieren buscar en una carpeta grande de imágenes por lo que muestran o dicen, sin servicio en la nube, y pueden usar Docker Compose.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "meme search análisis",
      "meme search docker",
      "búsqueda de imágenes autoalojada",
      "descripción de imágenes con ia local",
      "búsqueda semántica de imágenes código abierto"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Meme Search es un buscador autoalojado que describe tus memes con modelos de IA local y permite buscar en las descripciones por palabra clave o por significado.** Se instala con Docker Compose y su interfaz web no tiene inicio de sesión.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Meme Search describe las imágenes en local?",
        "answer": "Sí por defecto, según el proyecto: la extracción de texto de imágenes, los embeddings vectoriales y la búsqueda se ejecutan en local, y una API de visión compatible con OpenAI es un extra opcional que recibe las imágenes que elijas.",
        "bullets": [
          "Apache-2.0 y gratis; no se encontró ningún plan de pago.",
          "El archivo Compose limita el servicio de imagen a texto a 12 GB de memoria; el modelo cuantizado Moondream2 necesita unos 1.5 a 2 GB, según el README.",
          "Última versión v2.3.2 (5 de agosto de 2026); el último commit de la rama principal es del 19 de octubre de 2026."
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
        "label": "Obtener Meme Search",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Meme Search",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "Modelos y memoria",
        "anchor": "models-and-memory"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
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
            "text": "Meme Search es un buscador de código abierto que indexa tus memes por contenido y texto en tu propio servidor."
          },
          {
            "type": "plain-terms",
            "text": "Montas tus carpetas de imágenes, un modelo de IA pequeño escribe una descripción de cada imagen y buscas en esas descripciones desde el navegador."
          }
        ],
        "items": [
          "Seis modelos a elegir: Florence-2 base (por defecto) y large, SmolVLM 256 y 500, Moondream2 y una versión cuantizada, Moondream2-INT8.",
          "Se instala con git clone y docker compose up; la interfaz se abre en localhost:3000.",
          "La búsqueda combina palabras clave y búsqueda vectorial en PostgreSQL con pgvector, además de etiquetas, filtros y generación masiva de descripciones.",
          "La interfaz web no tiene autenticación de usuarios y se enlaza por defecto a la dirección de loopback; exponerla se documenta como no admitido.",
          "Incluye una API de búsqueda de solo lectura, un cliente de línea de comandos y una ventana emergente experimental para Chromium."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Meme Search de primera mano. Esta reseña se basa en el sitio web, el README y el repositorio."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Meme Search",
        "content": [
          "**Instala Docker y Docker Compose, clona el repositorio, ejecuta `docker compose up` y abre `http://localhost:3000`.** Tus propias carpetas de imágenes se añaden editando los volúmenes del archivo Compose y registrando la ruta en Settings."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Meme Search en GitHub](https://github.com/meme-search/meme-search)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Inicio rápido del README](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "Elemento": "Guía de la API de búsqueda",
            "Enlace": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "Elemento": "Registro de cambios",
            "Enlace": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones en GitHub](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "Hacen falta una terminal y Docker; el 23 de diciembre de 2026 no se encontró instalador, app de escritorio ni opción alojada. El sitio y el repositorio del proyecto no tienen política de privacidad ni términos."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Meme Search",
        "content": [
          "**El orden sigue el README.**"
        ],
        "numberedItems": [
          "Instala Docker y Docker Compose.",
          "Clona [el repositorio](https://github.com/meme-search/meme-search) con `git clone` y ejecuta `docker compose up`.",
          "Abre `http://localhost:3000` y arrastra o pega imágenes en la página de subida.",
          "Genera las descripciones; la primera vez descarga el modelo elegido.",
          "Para indexar tus carpetas, móntalas como volúmenes en el servicio web y en el de imagen a texto, y registra la ruta en Ajustes."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Meme Search"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Meme Search": "2.3.2, publicada el 5 de agosto de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Meme Search": "19 de octubre de 2026 (último commit de la rama principal)"
          },
          {
            "Atributo": "Licencia",
            "Meme Search": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Meme Search": "Docker Compose en Linux o en un NAS; cualquier navegador como cliente"
          },
          {
            "Atributo": "Hardware",
            "Meme Search": "Límite de 12 GB de memoria para el servicio de imagen a texto en el archivo Compose; no hace falta GPU"
          },
          {
            "Atributo": "Apps móviles",
            "Meme Search": "Ninguna indicada"
          },
          {
            "Atributo": "Precio",
            "Meme Search": "Gratis"
          },
          {
            "Atributo": "Desarrollador",
            "Meme Search": "Jeremy Watt; no se nombra ninguna empresa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "Qué hace Meme Search",
        "content": [
          "**Meme Search convierte una carpeta de imágenes en algo que puedes buscar por significado.** Un modelo de visión y lenguaje escribe una descripción breve de cada imagen, la descripción se guarda como vector en PostgreSQL con pgvector y tu consulta se compara con ella por palabra clave o por similitud.",
          "Además del texto generado, puedes editar descripciones a mano, añadir etiquetas, filtrar por etiqueta o ruta de directorio, volver a escanear carpetas en busca de archivos nuevos y generar descripciones en bloque. La subida por arrastrar y soltar o pegando desde el portapapeles admite JPG, PNG, WEBP y GIF, hasta 50 archivos a la vez; los GIF animados se indexan por su primer fotograma.",
          "Junto a la interfaz web, el proyecto incluye una API de búsqueda documentada y de solo lectura (versión 1), un cliente de línea de comandos en Python sin dependencias y una ventana emergente experimental de Chromium sin empaquetar. Según la documentación, la API solo cuenta con soporte oficial en la dirección de loopback."
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "Modelos locales y memoria",
        "content": [
          "**Las descripciones provienen de uno de seis modelos abiertos que eliges en la interfaz.** Florence-2 base es el predeterminado; la primera generación descarga los pesos y se pueden añadir más modelos en la pestaña Settings.",
          "El README solo da cifras de memoria para las dos variantes de Moondream2. El archivo Compose limita el servicio de imagen a texto a 12 GB, descrito como el mínimo probado de forma aproximada para uso con CPU, y trae la reserva de GPU comentada."
        ],
        "columns": [
          "Modelo",
          "Parámetros",
          "Memoria según el README"
        ],
        "rows": [
          {
            "Modelo": "Florence-2-base (por defecto)",
            "Parámetros": "250 millones",
            "Memoria según el README": "No indicada"
          },
          {
            "Modelo": "Florence-2-large",
            "Parámetros": "700 millones",
            "Memoria según el README": "No indicada"
          },
          {
            "Modelo": "SmolVLM-256",
            "Parámetros": "256 millones",
            "Memoria según el README": "No indicada"
          },
          {
            "Modelo": "SmolVLM-500",
            "Parámetros": "500 millones",
            "Memoria según el README": "No indicada"
          },
          {
            "Modelo": "Moondream2",
            "Parámetros": "2000 millones",
            "Memoria según el README": "Unos 5 GB"
          },
          {
            "Modelo": "Moondream2-INT8",
            "Parámetros": "2000 millones, cuantizado",
            "Memoria según el README": "Unos 1.5 a 2 GB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Encontrar un meme por su significado.** Describe la imagen y la búsqueda vectorial la compara con las descripciones generadas.",
          "**Filtros por palabra y etiqueta.** Añade etiquetas a mano y acota por etiqueta o ruta de carpeta.",
          "**Línea de comandos.** El proyecto incluye una API de búsqueda de solo lectura y un CLI de Python sin dependencias."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Montar la carpeta en un solo servicio.** El README la añade a `meme_search` y a `image_to_text_generator`.",
          "**Montarla fuera de la ruta prevista.** Debe quedar en `/rails/public/memes` en el servicio web y `/app/public/memes` en el generador.",
          "**Esperar borrar archivos en montajes de solo lectura.** Con `:ro`, la interfaz no puede eliminar los originales.",
          "**Publicar la interfaz en internet.** No tiene inicio de sesión y el README indica que la exposición pública no está admitida."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el README, la extracción de texto de imágenes, los embeddings vectoriales y la búsqueda se ejecutan en local por defecto, y la interfaz web no tiene inicio de sesión.**"
        ],
        "items": [
          "El modo opcional compatible con OpenAI (`IMAGE_DESCRIPTION_PROVIDER=openai`) envía las imágenes elegidas para describir al endpoint que configures; los embeddings, los metadatos y la búsqueda siguen siendo locales, según el README.",
          "La primera descripción local descarga el modelo seleccionado y los demás modelos se descargan desde la pestaña Settings; el README enlaza las páginas de los modelos en Hugging Face.",
          "La interfaz web no incluye autenticación de usuarios y se enlaza a 127.0.0.1. Los tokens de API solo protegen los endpoints `/api/v1`; la exposición pública se documenta como no admitida y el uso con proxy o VPN como avanzado, y la seguridad queda en manos del operador.",
          "Las carpetas de imágenes pueden montarse en solo lectura; el README indica que entonces la acción Eliminar de la interfaz no puede borrar los archivos de origen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Search frente a alternativas",
        "content": [
          "Estas herramientas también buscan imágenes por contenido en tu propio hardware."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Meme Search",
            "Elígela si": "Tienes una carpeta grande de memes o capturas y quieres descripciones locales con búsqueda por palabras clave y vectorial",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Media Search](/es/power-local-llm/media-search-review)",
            "Elígela si": "Quieres una app de Android que encuentre fotos, vídeos y documentos por significado con un modelo en el dispositivo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Immich](/es/power-local-llm/immich-review)",
            "Elígela si": "Quieres copia de seguridad completa de fotos con apps para iPhone y Android y búsqueda inteligente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LibrePhotos](/es/power-local-llm/librephotos-review)",
            "Elígela si": "Quieres un gestor de fotos con reconocimiento facial, descripciones y búsqueda semántica",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Meme Search es gratis?",
            "a": "Sí. Tiene licencia Apache-2.0 y no se encontró ningún plan de pago. Si cambias a una API de visión externa para las descripciones, ese proveedor te cobra por separado."
          },
          {
            "q": "¿Necesita una GPU?",
            "a": "Por defecto no se reserva ninguna GPU: la reserva de NVIDIA del archivo Compose está comentada, y el README describe el modelo cuantizado Moondream2 como ideal para equipos solo con CPU."
          },
          {
            "q": "¿Hay una app para el móvil?",
            "a": "En el sitio web y en el README no aparece ninguna app móvil. Acceder a la interfaz web desde un teléfono exige configurar un proxy o una VPN, algo que el proyecto documenta como avanzado y no admitido."
          },
          {
            "q": "¿Solo sirve para memes?",
            "a": "Indexa cualquier JPG, PNG, WEBP o GIF de las carpetas montadas, pero el proyecto se presenta como buscador de memes y sus páginas no dicen qué tal describen los modelos otros tipos de fotos."
          },
          {
            "q": "¿Tiene mantenimiento?",
            "a": "La versión 2.3.2 se publicó el 5 de agosto de 2026 y el último commit de la rama principal es del 19 de octubre de 2026. El CHANGELOG describe las versiones 2.3.x como la API de búsqueda, correcciones de arranque y actualizaciones de dependencias."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Meme Search encaja con autoalojadores que tienen una carpeta grande de memes o capturas, quieren descripciones locales con búsqueda combinada por palabras clave y vectorial, y pueden ejecutar Docker Compose.",
          "Las reservas: sin inicio de sesión en la interfaz web, descargas de modelos y un límite de memoria de 12 GB en Compose, sin app móvil y con un mantenedor individual en lugar de una empresa."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Meme Search](https://meme-search.neonwatty.com/) — funciones, modelos y pasos de instalación.",
          "[Repositorio de GitHub](https://github.com/meme-search/meme-search) — README, licencia y archivo Compose.",
          "[Guía de la API de búsqueda](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — tokens y soporte de loopback.",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — notas de versión.",
          "[Versiones](https://github.com/meme-search/meme-search/releases) — v2.3.2.",
          "[neonwatty.com](https://neonwatty.com/) — el sitio del mantenedor."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Media Search](/es/power-local-llm/media-search-review) — búsqueda en el dispositivo para un móvil Android.",
          "[Análisis de Immich](/es/power-local-llm/immich-review) — copia de fotos autoalojada con apps móviles.",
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
    "heroImage": "/images/meme-search-review-hero-fr.webp",
    "title": "Meme Search Avis : recherche d’images avec IA locale",
    "seoTitle": "Meme Search Avis : recherche d’images avec IA locale",
    "intro": "Meme Search est un moteur de recherche open source pour vos propres dossiers d’images, conçu pour les mèmes. De petits modèles vision-langage, dans une pile Docker, rédigent une description de chaque image, que vous interrogez par mot-clé ou par sens. Cet avis couvre l’installation, la mémoire nécessaire, les limites de confidentialité et les alternatives.",
    "metaDescription": "Meme Search est une recherche d’images Apache-2.0 pour Docker Compose : des modèles vision-langage locaux décrivent vos mèmes pour chercher par contenu.",
    "twitterDescription": "Avis sur Meme Search : un chercheur de mèmes auto-hébergé avec descriptions par IA locale et recherche vectorielle. Installation, mémoire et alternatives.",
    "audience": "Auto-hébergeurs et collectionneurs de mèmes qui veulent chercher dans un grand dossier d’images selon ce qu’elles montrent ou disent, sans service cloud, et qui savent utiliser Docker Compose.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "test meme search",
      "meme search docker",
      "recherche d’images auto-hébergée",
      "description d’images par ia locale",
      "recherche sémantique d’images open source"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Meme Search est un moteur de recherche auto-hébergé qui décrit vos mèmes avec des modèles d’IA locale et permet d’interroger ces descriptions par mot-clé ou par sens.** Il s’installe avec Docker Compose et son interface web n’a pas de connexion utilisateur.",
    "quickAnswerTop": {
      "fr": {
        "question": "Meme Search décrit-il les images en local ?",
        "answer": "Oui par défaut, selon le projet : l’extraction image-vers-texte, les embeddings vectoriels et la recherche s’exécutent en local, et une API de vision compatible OpenAI est un ajout facultatif qui reçoit les images choisies.",
        "bullets": [
          "Apache-2.0 et gratuit ; aucune offre payante trouvée.",
          "Le fichier Compose limite le service image-vers-texte à 12 Go de mémoire ; le modèle quantifié Moondream2 demande environ 1.5 à 2 Go, selon le README.",
          "Dernière version v2.3.2 (5 août 2026) ; le dernier commit de la branche principale date du 19 octobre 2026."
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
        "label": "Obtenir Meme Search",
        "anchor": "get-it"
      },
      {
        "label": "Installer Meme Search",
        "anchor": "setup"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "Modèles et mémoire",
        "anchor": "models-and-memory"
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
            "text": "Meme Search est un moteur de recherche open source qui indexe vos mèmes selon leur contenu et leur texte sur votre propre serveur."
          },
          {
            "type": "plain-terms",
            "text": "Vous montez vos dossiers d’images, un petit modèle d’IA rédige une description de chaque image, puis vous cherchez dans ces descriptions depuis le navigateur."
          }
        ],
        "items": [
          "Six modèles au choix : Florence-2 base (par défaut) et large, SmolVLM 256 et 500, Moondream2 et une version quantifiée, Moondream2-INT8.",
          "S’installe avec git clone et docker compose up ; l’interface s’ouvre sur localhost:3000.",
          "La recherche combine mots-clés et recherche vectorielle dans PostgreSQL avec pgvector, avec étiquettes, filtres et génération groupée de descriptions.",
          "L’interface web n’a pas d’authentification utilisateur et écoute par défaut sur l’adresse de bouclage ; l’exposer est documenté comme non pris en charge.",
          "Une API de recherche en lecture seule, un client en ligne de commande et une fenêtre contextuelle Chromium expérimentale sont inclus."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris Meme Search en main. Cet avis repose sur le site, le README et le dépôt."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Meme Search",
        "content": [
          "**Installez Docker et Docker Compose, clonez le dépôt, lancez `docker compose up` et ouvrez `http://localhost:3000`.** Vos propres dossiers d’images s’ajoutent en modifiant les volumes du fichier Compose et en enregistrant le chemin dans Settings."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Meme Search sur GitHub](https://github.com/meme-search/meme-search)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Démarrage rapide du README](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "Élément": "Guide de l’API de recherche",
            "Lien": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "Élément": "Journal des modifications",
            "Lien": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "Élément": "Versions publiées",
            "Lien": "[Versions sur GitHub](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "Un terminal et Docker sont nécessaires ; le 23 décembre 2026, aucun installateur, application de bureau ni offre hébergée n’a été trouvé. Le site et le dépôt du projet n’ont ni politique de confidentialité ni conditions d’utilisation."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Meme Search",
        "content": [
          "**L’ordre suit le README.**"
        ],
        "numberedItems": [
          "Installez Docker et Docker Compose.",
          "Clonez [le dépôt](https://github.com/meme-search/meme-search) avec `git clone` puis lancez `docker compose up`.",
          "Ouvrez `http://localhost:3000` et glissez ou collez des images sur la page d’envoi.",
          "Lancez la génération des descriptions ; la première télécharge le modèle choisi.",
          "Pour indexer vos dossiers, ajoutez-les en volumes au service web et au service image-vers-texte, puis enregistrez le chemin dans les réglages."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Meme Search"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Meme Search": "2.3.2, publiée le 5 août 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "Meme Search": "19 octobre 2026 (dernier commit de la branche principale)"
          },
          {
            "Critère": "Licence",
            "Meme Search": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "Meme Search": "Docker Compose sous Linux ou sur un NAS ; n’importe quel navigateur comme client"
          },
          {
            "Critère": "Matériel",
            "Meme Search": "Limite de 12 Go de mémoire pour le service image-vers-texte dans le fichier Compose ; GPU non requis"
          },
          {
            "Critère": "Applications mobiles",
            "Meme Search": "Aucune indiquée"
          },
          {
            "Critère": "Prix",
            "Meme Search": "Gratuit"
          },
          {
            "Critère": "Éditeur",
            "Meme Search": "Jeremy Watt ; aucune société nommée"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "Ce que fait Meme Search",
        "content": [
          "**Meme Search transforme un dossier d’images en quelque chose que l’on peut chercher par le sens.** Un modèle vision-langage rédige une courte description de chaque image, la description est stockée sous forme de vecteur dans PostgreSQL avec pgvector, et votre requête est comparée à celle-ci par mot-clé ou par similarité.",
          "Outre le texte généré, vous pouvez modifier les descriptions à la main, ajouter des étiquettes, filtrer par étiquette ou par chemin de dossier, réanalyser les dossiers pour trouver de nouveaux fichiers et générer des descriptions en lot. Le dépôt par glisser-déposer ou par collage depuis le presse-papiers accepte JPG, PNG, WEBP et GIF, jusqu’à 50 fichiers à la fois ; les GIF animés sont indexés à partir de leur première image.",
          "Autour de l’interface web, le projet fournit une API de recherche documentée en lecture seule (version 1), un client Python en ligne de commande sans dépendance et une fenêtre contextuelle Chromium expérimentale à charger non empaquetée. D’après la documentation, l’API n’est officiellement prise en charge que sur l’adresse de bouclage."
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "Modèles locaux et mémoire",
        "content": [
          "**Les descriptions proviennent de l’un des six modèles ouverts que vous choisissez dans l’interface.** Florence-2 base est le modèle par défaut ; la première génération télécharge les poids, et d’autres modèles peuvent être ajoutés dans l’onglet Settings.",
          "Le README ne donne de chiffres de mémoire que pour les deux variantes de Moondream2. Le fichier Compose plafonne le service image-vers-texte à 12 Go, décrit comme le minimum grossièrement testé pour un usage sur CPU, et fournit la réservation de GPU en commentaire."
        ],
        "columns": [
          "Modèle",
          "Paramètres",
          "Mémoire selon le README"
        ],
        "rows": [
          {
            "Modèle": "Florence-2-base (par défaut)",
            "Paramètres": "250 millions",
            "Mémoire selon le README": "Non indiquée"
          },
          {
            "Modèle": "Florence-2-large",
            "Paramètres": "700 millions",
            "Mémoire selon le README": "Non indiquée"
          },
          {
            "Modèle": "SmolVLM-256",
            "Paramètres": "256 millions",
            "Mémoire selon le README": "Non indiquée"
          },
          {
            "Modèle": "SmolVLM-500",
            "Paramètres": "500 millions",
            "Mémoire selon le README": "Non indiquée"
          },
          {
            "Modèle": "Moondream2",
            "Paramètres": "2 milliards",
            "Mémoire selon le README": "Environ 5 Go"
          },
          {
            "Modèle": "Moondream2-INT8",
            "Paramètres": "2 milliards, quantifié",
            "Mémoire selon le README": "Environ 1.5 à 2 Go"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Retrouver un mème par le sens.** Décrivez l’image ; la recherche vectorielle la compare aux descriptions générées.",
          "**Filtres par mots-clés et tags.** Ajoutez des tags à la main et affinez par tag ou chemin de dossier.",
          "**Ligne de commande.** Le projet fournit une API de recherche en lecture seule et un CLI Python sans dépendances."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Monter le dossier dans un seul service.** Le README l’ajoute à `meme_search` et à `image_to_text_generator`.",
          "**Monter hors du chemin attendu.** Il doit se trouver sous `/rails/public/memes` côté web et `/app/public/memes` côté générateur.",
          "**Attendre la suppression sur un montage en lecture seule.** Avec `:ro`, l’interface ne peut pas supprimer les fichiers sources.",
          "**Exposer l’interface sur Internet.** Elle n’a pas de connexion et le README indique que l’exposition publique n’est pas prise en charge."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**D’après le README, l’extraction image-vers-texte, les embeddings vectoriels et la recherche s’exécutent en local par défaut, et l’interface web n’a pas de connexion.**"
        ],
        "items": [
          "Le mode facultatif compatible OpenAI (`IMAGE_DESCRIPTION_PROVIDER=openai`) envoie les images choisies pour description au point d’accès que vous configurez ; les embeddings, les métadonnées et la recherche restent locaux, selon le README.",
          "La première description locale télécharge le modèle sélectionné, et les autres modèles se téléchargent depuis l’onglet Settings ; le README renvoie vers les pages des modèles sur Hugging Face.",
          "L’interface web n’inclut pas d’authentification utilisateur et écoute sur 127.0.0.1. Les jetons d’API ne protègent que les points d’accès `/api/v1` ; l’exposition publique est documentée comme non prise en charge et l’usage via proxy ou VPN comme avancé, la sécurité restant à la charge de l’opérateur.",
          "Les dossiers d’images peuvent être montés en lecture seule ; le README précise que l’action Supprimer de l’interface ne peut alors pas effacer les fichiers sources."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Search face aux alternatives",
        "content": [
          "Ces outils recherchent eux aussi des images par contenu sur votre propre matériel."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Meme Search",
            "À choisir si": "Vous avez un grand dossier de mèmes ou de captures et voulez des descriptions locales avec recherche par mots-clés et vectorielle",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Media Search](/fr/power-local-llm/media-search-review)",
            "À choisir si": "Vous voulez une application Android qui retrouve photos, vidéos et documents par le sens avec un modèle sur l’appareil",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Immich](/fr/power-local-llm/immich-review)",
            "À choisir si": "Vous voulez une sauvegarde complète de photos avec applications iPhone et Android et recherche intelligente",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LibrePhotos](/fr/power-local-llm/librephotos-review)",
            "À choisir si": "Vous voulez un gestionnaire de photos avec reconnaissance faciale, descriptions et recherche sémantique",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Meme Search est-il gratuit ?",
            "a": "Oui. Il est sous licence Apache-2.0 et aucune offre payante n’a été trouvée. Si vous passez à une API de vision externe pour les descriptions, ce fournisseur vous facture séparément."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Aucun GPU n’est réservé par défaut : la réservation NVIDIA du fichier Compose est en commentaire, et le README présente le modèle quantifié Moondream2 comme idéal pour les machines sans GPU."
          },
          {
            "q": "Existe-t-il une application pour téléphone ?",
            "a": "Aucune application mobile n’est indiquée sur le site ni dans le README. Accéder à l’interface web depuis un téléphone suppose une configuration de proxy ou de VPN, que le projet documente comme avancée et non prise en charge."
          },
          {
            "q": "Ne sert-il que pour les mèmes ?",
            "a": "Il indexe tout fichier JPG, PNG, WEBP ou GIF des dossiers montés, mais le projet se présente comme un moteur de recherche de mèmes, et ses pages ne disent pas comment les modèles décrivent d’autres types de photos."
          },
          {
            "q": "Est-il maintenu ?",
            "a": "La version 2.3.2 est sortie le 5 août 2026 et le dernier commit de la branche principale date du 19 octobre 2026. Le CHANGELOG décrit les versions 2.3.x comme l’API de recherche, des correctifs de démarrage et des mises à jour de dépendances."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Meme Search convient aux auto-hébergeurs qui ont un grand dossier de mèmes ou de captures d’écran, veulent des descriptions locales avec une recherche combinée par mots-clés et vectorielle, et savent lancer Docker Compose.",
          "Les réserves : pas de connexion sur l’interface web, téléchargements de modèles et limite de mémoire Compose de 12 Go, pas d’application mobile, et un mainteneur individuel plutôt qu’une société."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Meme Search](https://meme-search.neonwatty.com/) — fonctions, modèles et étapes d’installation.",
          "[Dépôt GitHub](https://github.com/meme-search/meme-search) — README, licence et fichier Compose.",
          "[Guide de l’API de recherche](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — jetons et prise en charge du bouclage.",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — notes de version.",
          "[Versions](https://github.com/meme-search/meme-search/releases) — v2.3.2.",
          "[neonwatty.com](https://neonwatty.com/) — le site du mainteneur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Media Search](/fr/power-local-llm/media-search-review) — recherche sur l’appareil pour un téléphone Android.",
          "[Avis sur Immich](/fr/power-local-llm/immich-review) — sauvegarde de photos auto-hébergée avec applications mobiles.",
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
    "heroImage": "/images/meme-search-review-hero-ja.webp",
    "title": "Meme Searchレビュー：ローカルAIで画像を探すセルフホスト型検索",
    "seoTitle": "Meme Searchレビュー：ローカルAI画像検索ツール",
    "intro": "Meme Searchは、自分の画像フォルダを検索するためのオープンソースの検索エンジンで、ミーム向けに作られています。Dockerスタック内の小型の画像言語モデルが各画像の説明文を書き、その説明文をキーワードや意味で検索します。このレビューでは、インストール、必要メモリ、プライバシー面の制限、比較対象を扱います。",
    "metaDescription": "Meme SearchはDocker Compose向けのApache-2.0画像検索です。ローカルの画像言語モデルがミームを説明し、内容と文字で検索できます。",
    "twitterDescription": "Meme Searchレビュー：ローカルAIの説明文とベクトル検索を備えたセルフホスト型ミーム検索。導入、メモリ要件、代替ツール。",
    "audience": "クラウドサービスを使わず、大量の画像フォルダを「写っているもの」や「書かれている文字」で検索したい、Docker Composeを扱えるセルフホスト派やミーム収集家向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "meme search レビュー",
      "meme search docker",
      "セルフホスト 画像検索",
      "ローカルAI 画像キャプション",
      "セマンティック画像検索 オープンソース"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Meme Searchは、ミームをローカルのAIモデルで説明文にし、その説明文をキーワードや意味で検索できるセルフホスト型の検索エンジンです。** Docker Composeでインストールし、Webインターフェースにはユーザーログインがありません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Meme Searchは画像をローカルで説明しますか。",
        "answer": "プロジェクトによると、初期設定ではローカルです。画像からのテキスト抽出、ベクトル埋め込み、検索はローカルで動き、OpenAI互換のビジョンAPIは、選んだ画像を送る任意の追加機能です。",
        "bullets": [
          "Apache-2.0で無料。有料プランは見つかりませんでした。",
          "Composeファイルは画像からテキストを作るサービスを12 GBのメモリに制限しています。量子化版Moondream2は、READMEによると約1.5〜2 GBです。",
          "最新リリースはv2.3.2（2026年8月5日）。メインブランチの最後のコミットは2026年10月19日です。"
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
        "label": "Meme Searchの入手",
        "anchor": "get-it"
      },
      {
        "label": "Meme Searchの導入手順",
        "anchor": "setup"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "モデルとメモリ",
        "anchor": "models-and-memory"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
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
            "text": "Meme Searchは、自分のサーバー上でミームを内容と文字からインデックス化する、オープンソースの検索エンジンです。"
          },
          {
            "type": "plain-terms",
            "text": "画像フォルダをマウントすると、小型のAIモデルが各画像の説明文を書き、その説明文をブラウザで検索できます。"
          }
        ],
        "items": [
          "選べるモデルは6種類：Florence-2のbase（既定）とlarge、SmolVLMの256と500、Moondream2、量子化版のMoondream2-INT8。",
          "git cloneとdocker compose upでインストールし、インターフェースはlocalhost:3000で開きます。",
          "検索はPostgreSQLとpgvectorによるキーワード検索とベクトル検索を組み合わせ、タグ、フィルタ、説明文の一括生成も備えています。",
          "Webインターフェースにはユーザー認証がなく、既定ではループバックアドレスに限定されます。外部公開は非対応と明記されています。",
          "読み取り専用の検索API、コマンドラインクライアント、実験的なChromiumポップアップが付属します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはMeme Searchを実機で試していません。本レビューは公式サイト、README、リポジトリに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Meme Searchの入手方法",
        "content": [
          "**DockerとDocker Composeを入れ、リポジトリをクローンして`docker compose up`を実行し、`http://localhost:3000`を開きます。** 自分の画像フォルダは、Composeファイルのボリューム設定を編集し、Settingsでパスを登録して追加します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Meme Search のGitHub](https://github.com/meme-search/meme-search)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[READMEのクイックスタート](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "項目": "検索APIガイド",
            "リンク": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "項目": "変更履歴",
            "リンク": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHubのリリース](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "ターミナルとDockerが必要です。2026年12月23日時点で、インストーラー、デスクトップアプリ、ホスト型の提供は見つかりませんでした。プロジェクトのサイトとリポジトリには、プライバシーポリシーも利用規約もありません。"
      },
      "setup": {
        "id": "setup",
        "title": "Meme Searchの導入手順",
        "content": [
          "**順序はREADMEに沿っています。**"
        ],
        "numberedItems": [
          "DockerとDocker Composeをインストールします。",
          "[リポジトリ](https://github.com/meme-search/meme-search)を`git clone`し、`docker compose up`を実行します。",
          "`http://localhost:3000`を開き、アップロードページに画像をドラッグするか貼り付けます。",
          "説明文の生成を始めます。初回は選んだモデルをダウンロードします。",
          "自分のフォルダを索引するには、Webサービスと画像テキスト化サービスの両方にボリュームとして追加し、設定でパスを登録します。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Meme Search"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Meme Search": "2.3.2（2026年8月5日公開）"
          },
          {
            "項目": "最終更新",
            "Meme Search": "2026年10月19日（メインブランチの最後のコミット）"
          },
          {
            "項目": "ライセンス",
            "Meme Search": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Meme Search": "LinuxまたはNAS上のDocker Compose。クライアントは任意のブラウザ"
          },
          {
            "項目": "必要環境",
            "Meme Search": "Composeファイルで画像からテキストを作るサービスのメモリ上限は12 GB。GPUは不要"
          },
          {
            "項目": "モバイルアプリ",
            "Meme Search": "記載なし"
          },
          {
            "項目": "料金",
            "Meme Search": "無料"
          },
          {
            "項目": "開発元",
            "Meme Search": "Jeremy Watt。会社名の記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "Meme Searchでできること",
        "content": [
          "**Meme Searchは、画像フォルダを意味で検索できる形に変えます。** 画像言語モデルが各画像の短い説明文を書き、その説明文はpgvector付きのPostgreSQLにベクトルとして保存され、検索語はキーワードまたは類似度で照合されます。",
          "生成された文章のほか、説明文の手動編集、タグ付け、タグやディレクトリパスによる絞り込み、新しいファイルを探すフォルダの再スキャン、説明文の一括生成ができます。ドラッグ＆ドロップやクリップボードからの貼り付けでは、JPG、PNG、WEBP、GIFを一度に最大50ファイルまでアップロードでき、アニメーションGIFは最初のフレームでインデックス化されます。",
          "Webインターフェースのほかに、ドキュメント化された読み取り専用の検索API（バージョン1）、依存関係のないPythonのコマンドラインクライアント、実験的なパッケージ化されていないChromiumポップアップが付属します。ドキュメントによると、APIが公式にサポートされるのはループバックアドレスのみです。"
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "ローカルモデルとメモリ",
        "content": [
          "**説明文は、インターフェースで選ぶ6種類のオープンモデルのいずれかが作ります。** 既定はFlorence-2 baseで、初回の生成時に重みをダウンロードし、ほかのモデルはSettingsタブから追加できます。",
          "READMEがメモリ量を示しているのはMoondream2の2種類だけです。Composeファイルは画像からテキストを作るサービスを12 GBに制限し、これをCPU利用時のおおまかに試した最小値としていて、GPUの予約設定はコメントアウトされています。"
        ],
        "columns": [
          "モデル",
          "パラメータ数",
          "READMEのメモリ量"
        ],
        "rows": [
          {
            "モデル": "Florence-2-base（既定）",
            "パラメータ数": "2億5000万",
            "READMEのメモリ量": "記載なし"
          },
          {
            "モデル": "Florence-2-large",
            "パラメータ数": "7億",
            "READMEのメモリ量": "記載なし"
          },
          {
            "モデル": "SmolVLM-256",
            "パラメータ数": "2億5600万",
            "READMEのメモリ量": "記載なし"
          },
          {
            "モデル": "SmolVLM-500",
            "パラメータ数": "5億",
            "READMEのメモリ量": "記載なし"
          },
          {
            "モデル": "Moondream2",
            "パラメータ数": "20億",
            "READMEのメモリ量": "約5 GB"
          },
          {
            "モデル": "Moondream2-INT8",
            "パラメータ数": "20億（量子化）",
            "READMEのメモリ量": "約1.5〜2 GB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**意味でミームを探す。** 写っている内容を書くと、ベクトル検索が生成された説明文と照合します。",
          "**キーワードとタグで絞り込む。** タグを手で付け、タグやフォルダパスで絞れます。",
          "**コマンドライン。** 読み取り専用の検索APIと依存関係のないPython CLIが付属します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**片方のサービスにだけフォルダをマウントする。** READMEは`meme_search`と`image_to_text_generator`の両方に追加します。",
          "**想定外のパスにマウントする。** Web側は`/rails/public/memes`、生成側は`/app/public/memes`の中に置きます。",
          "**読み取り専用マウントで削除できると思う。** `:ro`では画面から元ファイルを削除できません。",
          "**Web画面をインターネットに公開する。** ログイン機能がなく、READMEは直接公開を非対応としています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**READMEによると、画像からのテキスト抽出、ベクトル埋め込み、検索は初期設定でローカルで動き、Webインターフェースにはログインがありません。**"
        ],
        "items": [
          "任意のOpenAI互換モード（`IMAGE_DESCRIPTION_PROVIDER=openai`）では、説明文の生成に選んだ画像を設定したエンドポイントに送ります。READMEによると、埋め込み、メタデータ、検索はローカルのままです。",
          "最初のローカル生成時に選択したモデルをダウンロードし、ほかのモデルはSettingsタブからダウンロードします。READMEはHugging Face上のモデルページへリンクしています。",
          "Webインターフェースにはユーザー認証がなく、127.0.0.1に限定されます。APIトークンが守るのは`/api/v1`のエンドポイントだけで、公開は非対応、プロキシやVPNの利用は上級者向けとされ、セキュリティは運用者の責任です。",
          "画像フォルダは読み取り専用でマウントできます。その場合、インターフェースの削除操作では元ファイルを削除できないとREADMEにあります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Searchと代替候補",
        "content": [
          "次のツールも、自分のハードウェア上で画像を内容から検索します。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Meme Search",
            "向いている場合": "ミームやスクリーンショットの大きなフォルダがあり、ローカルの説明文とキーワード・ベクトル検索を使いたい",
            "料金": "無料"
          },
          {
            "ツール": "[Media Search](/ja/power-local-llm/media-search-review)",
            "向いている場合": "端末内のモデルで写真・動画・文書を意味から探すAndroidアプリがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Immich](/ja/power-local-llm/immich-review)",
            "向いている場合": "iPhoneとAndroidのアプリ、スマート検索を備えた本格的な写真バックアップがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[LibrePhotos](/ja/power-local-llm/librephotos-review)",
            "向いている場合": "顔認識、説明文、セマンティック検索を備えた写真管理ツールがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Meme Searchは無料ですか。",
            "a": "はい。Apache-2.0で、有料プランは見つかりませんでした。説明文の生成に外部のビジョンAPIを使う場合は、そのプロバイダーに別途料金がかかります。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "既定ではGPUを予約しません。ComposeファイルのNVIDIA予約はコメントアウトされており、READMEは量子化版Moondream2をCPUのみのマシンに最適としています。"
          },
          {
            "q": "スマホアプリはありますか。",
            "a": "公式サイトにもREADMEにもモバイルアプリの記載はありません。スマホからWebインターフェースを使うにはプロキシやVPNの設定が必要で、プロジェクトは上級者向けかつ非対応としています。"
          },
          {
            "q": "ミーム専用ですか。",
            "a": "マウントしたフォルダ内のJPG、PNG、WEBP、GIFはすべてインデックス化できますが、プロジェクトはミーム検索エンジンを名乗っており、ほかの写真をどの程度うまく説明できるかは記載されていません。"
          },
          {
            "q": "メンテナンスされていますか。",
            "a": "バージョン2.3.2は2026年8月5日に公開され、メインブランチの最後のコミットは2026年10月19日です。CHANGELOGは2.3.xを、検索API、起動時の修正、依存関係の更新として説明しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Meme Searchは、ミームやスクリーンショットの大きなフォルダを持ち、ローカルの説明文とキーワード・ベクトルの併用検索を求め、Docker Composeを扱えるセルフホスト派に向いています。",
          "注意点は、Webインターフェースにログインがないこと、モデルのダウンロードとCompose上の12 GBのメモリ上限、モバイルアプリがないこと、運営が会社ではなく個人であることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Meme Search公式サイト](https://meme-search.neonwatty.com/) — 機能、モデル、インストール手順。",
          "[GitHubリポジトリ](https://github.com/meme-search/meme-search) — README、ライセンス、Composeファイル。",
          "[検索APIガイド](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — トークンとループバックのサポート。",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — リリースノート。",
          "[リリース](https://github.com/meme-search/meme-search/releases) — v2.3.2。",
          "[neonwatty.com](https://neonwatty.com/) — メンテナーのサイト。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Media Searchレビュー](/ja/power-local-llm/media-search-review) — Androidスマホ向けの端末内検索。",
          "[Immichレビュー](/ja/power-local-llm/immich-review) — スマホアプリ付きのセルフホスト型写真バックアップ。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/meme-search-review-hero-zh.webp",
    "title": "Meme Search 评测：用本地 AI 的自托管图片搜索",
    "seoTitle": "Meme Search 评测：本地 AI 自托管图片搜索",
    "intro": "Meme Search 是一款开源搜索引擎，用来搜索你自己的图片文件夹，专为表情包（meme）设计。Docker 栈中的小型视觉语言模型为每张图片生成文字描述，你可以按关键词或语义搜索这些描述。本评测涵盖安装、内存需求、隐私限制以及可对比的工具。",
    "metaDescription": "Meme Search 是适用于 Docker Compose 的 Apache-2.0 图片搜索：本地视觉语言模型为表情包生成描述，可按内容和文字搜索。",
    "twitterDescription": "Meme Search 评测：带本地 AI 描述和向量搜索的自托管表情包搜索工具。安装步骤、内存需求与替代方案。",
    "audience": "想不依赖云服务、按画面内容或图中文字搜索大量图片文件夹，并且会用 Docker Compose 的自托管用户和表情包收藏者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "meme search 评测",
      "meme search docker",
      "自托管图片搜索",
      "本地 AI 图片描述",
      "开源语义图片搜索"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Meme Search 是一款自托管搜索引擎，用本地 AI 模型为你的表情包生成描述，并可按关键词或语义搜索这些描述。** 它通过 Docker Compose 安装，网页界面没有用户登录。",
    "quickAnswerTop": {
      "zh": {
        "question": "Meme Search 会在本地描述图片吗？",
        "answer": "据项目介绍，默认是本地的：图片转文字、向量嵌入和搜索都在本地运行；兼容 OpenAI 的视觉 API 是可选附加项，会接收你选定的图片。",
        "bullets": [
          "Apache-2.0，免费；未发现付费方案。",
          "Compose 文件把图片转文字服务的内存限制为 12 GB；据 README，量化版 Moondream2 约需 1.5 至 2 GB。",
          "最新版本为 v2.3.2（2026 年 8 月 5 日）；主分支最后一次提交在 2026 年 10 月 19 日。"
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
        "label": "获取 Meme Search",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Meme Search",
        "anchor": "setup"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "模型与内存",
        "anchor": "models-and-memory"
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
            "text": "Meme Search 是一款开源搜索引擎，在你自己的服务器上按内容和文字为表情包建立索引。"
          },
          {
            "type": "plain-terms",
            "text": "挂载你的图片文件夹，小型 AI 模型为每张图片写一段描述，然后你在浏览器里搜索这些描述。"
          }
        ],
        "items": [
          "可选六个模型：Florence-2 base（默认）和 large、SmolVLM 256 和 500、Moondream2，以及量化版 Moondream2-INT8。",
          "用 git clone 和 docker compose up 安装，界面在 localhost:3000 打开。",
          "搜索在带 pgvector 的 PostgreSQL 中结合关键词和向量搜索，另有标签、筛选和批量生成描述。",
          "网页界面没有用户认证，默认只绑定回环地址；对外暴露被文档标明为不受支持。",
          "附带只读搜索 API、命令行客户端和实验性的 Chromium 弹窗。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有上手实测过 Meme Search。本评测依据官网、README 和代码仓库。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Meme Search",
        "content": [
          "**安装 Docker 和 Docker Compose，克隆仓库，运行 `docker compose up`，然后打开 `http://localhost:3000`。** 要加入自己的图片文件夹，需修改 Compose 文件中的卷挂载，并在 Settings 中登记路径。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "项目": "源代码",
            "链接": "[Meme Search （GitHub）](https://github.com/meme-search/meme-search)"
          },
          {
            "项目": "快速入门",
            "链接": "[README 快速开始](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "项目": "搜索 API 指南",
            "链接": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "项目": "更新日志",
            "链接": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "项目": "发布版本",
            "链接": "[GitHub 发布页](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "需要终端和 Docker；截至 2026 年 12 月 23 日，未发现安装程序、桌面应用或托管服务。项目网站和仓库都没有隐私政策或服务条款页面。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Meme Search",
        "content": [
          "**步骤顺序依据 README。**"
        ],
        "numberedItems": [
          "安装 Docker 和 Docker Compose。",
          "用 `git clone` 克隆[代码仓库](https://github.com/meme-search/meme-search)，然后运行 `docker compose up`。",
          "打开 `http://localhost:3000`，在上传页面拖放或粘贴图片。",
          "开始生成描述；首次运行会下载所选模型。",
          "要索引自己的文件夹，请在网页服务和图片转文字服务中都挂载该目录，再在设置中登记路径。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Meme Search"
        ],
        "rows": [
          {
            "项目": "版本",
            "Meme Search": "2.3.2，发布于 2026 年 8 月 5 日"
          },
          {
            "项目": "最后更新",
            "Meme Search": "2026 年 10 月 19 日（主分支最后一次提交）"
          },
          {
            "项目": "许可证",
            "Meme Search": "Apache-2.0"
          },
          {
            "项目": "平台",
            "Meme Search": "Linux 或 NAS 上的 Docker Compose；任意浏览器作为客户端"
          },
          {
            "项目": "硬件",
            "Meme Search": "Compose 文件中图片转文字服务的内存上限为 12 GB；无需 GPU"
          },
          {
            "项目": "手机应用",
            "Meme Search": "未列出"
          },
          {
            "项目": "价格",
            "Meme Search": "免费"
          },
          {
            "项目": "开发者",
            "Meme Search": "Jeremy Watt；未提及公司"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "Meme Search 的功能",
        "content": [
          "**Meme Search 把一个图片文件夹变成可以按语义搜索的内容。** 视觉语言模型为每张图片写一段简短描述，描述以向量形式存入带 pgvector 的 PostgreSQL，你的查询则按关键词或相似度与之匹配。",
          "除了生成的文字，你还可以手动编辑描述、添加标签、按标签或目录路径筛选、重新扫描文件夹以发现新文件，以及批量生成描述。拖放或从剪贴板粘贴上传支持 JPG、PNG、WEBP 和 GIF，一次最多 50 个文件；动图 GIF 按第一帧建立索引。",
          "除网页界面外，项目还提供有文档的只读搜索 API（第 1 版）、无依赖的 Python 命令行客户端，以及实验性的、需解压加载的 Chromium 弹窗。据文档，API 仅在回环地址上获得官方支持。"
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "本地模型与内存",
        "content": [
          "**描述由你在界面中选择的六个开源模型之一生成。** 默认是 Florence-2 base；首次生成会下载权重，更多模型可在 Settings 标签页中添加。",
          "README 只给出了两个 Moondream2 版本的内存数字。Compose 文件把图片转文字服务限制在 12 GB，注明这是大致测得的 CPU 使用最低值，GPU 预留配置则被注释掉。"
        ],
        "columns": [
          "模型",
          "参数量",
          "README 中的内存"
        ],
        "rows": [
          {
            "模型": "Florence-2-base（默认）",
            "参数量": "2.5 亿",
            "README 中的内存": "未说明"
          },
          {
            "模型": "Florence-2-large",
            "参数量": "7 亿",
            "README 中的内存": "未说明"
          },
          {
            "模型": "SmolVLM-256",
            "参数量": "2.56 亿",
            "README 中的内存": "未说明"
          },
          {
            "模型": "SmolVLM-500",
            "参数量": "5 亿",
            "README 中的内存": "未说明"
          },
          {
            "模型": "Moondream2",
            "参数量": "20 亿",
            "README 中的内存": "约 5 GB"
          },
          {
            "模型": "Moondream2-INT8",
            "参数量": "20 亿（量化）",
            "README 中的内存": "约 1.5 至 2 GB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**按语义找表情包。** 描述画面内容，向量搜索会与生成的描述匹配。",
          "**关键词和标签筛选。** 手动添加标签，按标签或目录路径缩小结果。",
          "**命令行。** 项目提供只读搜索 API 和无依赖的 Python CLI。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**只在一个服务里挂载文件夹。** README 在 `meme_search` 和 `image_to_text_generator` 两处都添加。",
          "**挂载到错误路径。** 网页服务中应位于 `/rails/public/memes` 下，生成服务中位于 `/app/public/memes` 下。",
          "**以为只读挂载也能删除。** 使用 `:ro` 时网页界面无法删除源文件。",
          "**把网页界面开放到公网。** 它没有登录功能，README 称不支持直接公开访问。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据 README，图片转文字、向量嵌入和搜索默认都在本地运行，网页界面没有登录。**"
        ],
        "items": [
          "可选的兼容 OpenAI 模式（`IMAGE_DESCRIPTION_PROVIDER=openai`）会把为生成描述而选定的图片发送到你配置的端点；据 README，嵌入、元数据和搜索仍留在本地。",
          "首次本地生成描述时会下载所选模型，其他模型可在 Settings 标签页下载；README 链接了 Hugging Face 上的模型页面。",
          "网页界面不含用户认证，绑定在 127.0.0.1。API 令牌只保护 `/api/v1` 端点；直接公开被标明为不受支持，使用代理或 VPN 属于高级用法，安全由运营者自行负责。",
          "图片文件夹可以只读方式挂载；README 说明，此时界面中的删除操作无法删除源文件。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Search 与同类工具对比",
        "content": [
          "下面这些工具同样可以在自己的硬件上按内容搜索图片。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Meme Search",
            "适合场景": "你有一个很大的表情包或截图文件夹，想要本地描述加关键词与向量搜索",
            "价格": "免费"
          },
          {
            "工具": "[Media Search](/zh/power-local-llm/media-search-review)",
            "适合场景": "想要一款用设备端模型按语义查找照片、视频和文档的 Android 应用",
            "价格": "免费"
          },
          {
            "工具": "[Immich](/zh/power-local-llm/immich-review)",
            "适合场景": "想要带 iPhone 和 Android 应用、智能搜索的完整照片备份",
            "价格": "免费"
          },
          {
            "工具": "[LibrePhotos](/zh/power-local-llm/librephotos-review)",
            "适合场景": "想要带人脸识别、图片描述和语义搜索的照片管理器",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Meme Search 免费吗？",
            "a": "免费。它采用 Apache-2.0 许可，未发现付费方案。如果改用外部视觉 API 生成描述，该服务商会另行收费。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "默认不预留 GPU：Compose 文件中的 NVIDIA 预留配置被注释掉了，README 称量化版 Moondream2 非常适合只有 CPU 的机器。"
          },
          {
            "q": "有手机应用吗？",
            "a": "官网和 README 都没有列出手机应用。要在手机上访问网页界面，需要设置代理或 VPN，项目将其标为高级用法且不受支持。"
          },
          {
            "q": "只能用于表情包吗？",
            "a": "它可以索引挂载文件夹中的任何 JPG、PNG、WEBP 或 GIF，但项目自称是表情包搜索引擎，页面也没有说明这些模型描述其他类型照片的效果如何。"
          },
          {
            "q": "还在维护吗？",
            "a": "2.3.2 版发布于 2026 年 8 月 5 日，主分支最后一次提交在 2026 年 10 月 19 日。CHANGELOG 把 2.3.x 版本描述为搜索 API、启动修复和依赖更新。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Meme Search 适合手里有大量表情包或截图、想要本地描述和关键词加向量组合搜索、并且会运行 Docker Compose 的自托管用户。",
          "需要注意：网页界面没有登录、需要下载模型且 Compose 内存上限为 12 GB、没有手机应用，维护者是个人而不是公司。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Meme Search 官网](https://meme-search.neonwatty.com/) — 功能、模型和安装步骤。",
          "[GitHub 仓库](https://github.com/meme-search/meme-search) — README、许可证和 Compose 文件。",
          "[搜索 API 指南](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — 令牌与回环支持。",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — 发布说明。",
          "[发布页](https://github.com/meme-search/meme-search/releases) — v2.3.2。",
          "[neonwatty.com](https://neonwatty.com/) — 维护者的网站。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Media Search 评测](/zh/power-local-llm/media-search-review) — 面向 Android 手机的设备端搜索。",
          "[Immich 评测](/zh/power-local-llm/immich-review) — 带手机应用的自托管照片备份。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "heroImage": "/images/meme-search-review-hero-pt.webp",
    "title": "Meme Search, análise: busca de imagens auto-hospedada com IA local",
    "seoTitle": "Meme Search Análise: busca de imagens com IA local",
    "intro": "Meme Search é um mecanismo de busca de código aberto para as suas próprias pastas de imagens, feito para memes. Pequenos modelos de visão e linguagem em uma stack Docker escrevem uma descrição de cada imagem, e você pesquisa essas descrições por palavra-chave ou por significado. Esta análise cobre a instalação, a memória necessária, os limites de privacidade e as alternativas.",
    "metaDescription": "Meme Search é uma busca de imagens Apache-2.0 para Docker Compose: modelos locais de visão e linguagem descrevem seus memes para buscar por conteúdo.",
    "twitterDescription": "Análise do Meme Search: buscador de memes auto-hospedado com descrições de IA local e busca vetorial. Instalação, memória e alternativas.",
    "audience": "Quem faz self-hosting e colecionadores de memes que querem pesquisar uma pasta grande de imagens pelo que elas mostram ou dizem, sem serviço em nuvem, e sabem usar Docker Compose.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "meme search análise",
      "meme search docker",
      "busca de imagens auto-hospedada",
      "descrição de imagens com ia local",
      "busca semântica de imagens código aberto"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Meme Search é um mecanismo de busca auto-hospedado que descreve seus memes com modelos de IA local e permite pesquisar essas descrições por palavra-chave ou por significado.** Ele é instalado com Docker Compose e a interface web não tem login de usuário.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Meme Search descreve as imagens localmente?",
        "answer": "Sim, por padrão, segundo o projeto: a extração de texto das imagens, os embeddings vetoriais e a busca rodam localmente, e uma API de visão compatível com OpenAI é um extra opcional que recebe as imagens que você escolher.",
        "bullets": [
          "Apache-2.0 e gratuito; nenhum plano pago foi encontrado.",
          "O arquivo Compose limita o serviço de imagem para texto a 12 GB de memória; o modelo quantizado Moondream2 precisa de cerca de 1.5 a 2 GB, segundo o README.",
          "Versão mais recente v2.3.2 (5 de agosto de 2026); o último commit do ramo principal é de 19 de outubro de 2026."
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
        "label": "Obter o Meme Search",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Meme Search",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "Modelos e memória",
        "anchor": "models-and-memory"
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
            "text": "O Meme Search é um mecanismo de busca de código aberto que indexa seus memes por conteúdo e texto no seu próprio servidor."
          },
          {
            "type": "plain-terms",
            "text": "Você monta suas pastas de imagens, um pequeno modelo de IA escreve uma descrição de cada imagem e você pesquisa essas descrições no navegador."
          }
        ],
        "items": [
          "Seis modelos à escolha: Florence-2 base (padrão) e large, SmolVLM 256 e 500, Moondream2 e uma versão quantizada, Moondream2-INT8.",
          "Instala com git clone e docker compose up; a interface abre em localhost:3000.",
          "A busca combina palavra-chave e busca vetorial no PostgreSQL com pgvector, além de tags, filtros e geração de descrições em lote.",
          "A interface web não tem autenticação de usuário e, por padrão, escuta apenas o endereço de loopback; expô-la é documentado como não suportado.",
          "Há uma API de busca somente leitura, um cliente de linha de comando e um pop-up experimental para Chromium."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o Meme Search na prática. Esta análise baseia-se no site, no README e no repositório."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Meme Search",
        "content": [
          "**Instale o Docker e o Docker Compose, clone o repositório, execute `docker compose up` e abra `http://localhost:3000`.** Suas próprias pastas de imagens são adicionadas editando os volumes do arquivo Compose e registrando o caminho em Settings."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Meme Search no GitHub](https://github.com/meme-search/meme-search)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Início rápido do README](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "Item": "Guia da API de busca",
            "Link": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "Item": "Registro de alterações",
            "Link": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões no GitHub](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "São necessários terminal e Docker; em 23 de dezembro de 2026 não foi encontrado instalador, app para desktop nem opção hospedada. O site e o repositório do projeto não têm política de privacidade nem termos de uso."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Meme Search",
        "content": [
          "**A ordem segue o README.**"
        ],
        "numberedItems": [
          "Instale o Docker e o Docker Compose.",
          "Clone [o repositório](https://github.com/meme-search/meme-search) com `git clone` e execute `docker compose up`.",
          "Abra `http://localhost:3000` e arraste ou cole imagens na página de envio.",
          "Gere as descrições; a primeira vez baixa o modelo escolhido.",
          "Para indexar suas pastas, monte-as como volumes no serviço web e no de imagem para texto e registre o caminho nas Configurações."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Meme Search"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Meme Search": "2.3.2, publicada em 5 de agosto de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Meme Search": "19 de outubro de 2026 (último commit do ramo principal)"
          },
          {
            "Atributo": "Licença",
            "Meme Search": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Meme Search": "Docker Compose no Linux ou em um NAS; qualquer navegador como cliente"
          },
          {
            "Atributo": "Hardware",
            "Meme Search": "Limite de 12 GB de memória para o serviço de imagem para texto no arquivo Compose; GPU não é necessária"
          },
          {
            "Atributo": "Apps móveis",
            "Meme Search": "Nenhum indicado"
          },
          {
            "Atributo": "Preço",
            "Meme Search": "Grátis"
          },
          {
            "Atributo": "Desenvolvedor",
            "Meme Search": "Jeremy Watt; nenhuma empresa citada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "O que o Meme Search faz",
        "content": [
          "**O Meme Search transforma uma pasta de imagens em algo que você pode pesquisar por significado.** Um modelo de visão e linguagem escreve uma descrição curta de cada imagem, a descrição é guardada como vetor no PostgreSQL com pgvector e a sua consulta é comparada com ela por palavra-chave ou por similaridade.",
          "Além do texto gerado, você pode editar descrições manualmente, adicionar tags, filtrar por tag ou caminho de diretório, reescanear pastas em busca de arquivos novos e gerar descrições em lote. O envio por arrastar e soltar ou colando da área de transferência aceita JPG, PNG, WEBP e GIF, até 50 arquivos de uma vez; GIFs animados são indexados pelo primeiro quadro.",
          "Ao lado da interface web, o projeto traz uma API de busca documentada e somente leitura (versão 1), um cliente de linha de comando em Python sem dependências e um pop-up experimental do Chromium carregado sem empacotar. Segundo a documentação, a API tem suporte oficial apenas no endereço de loopback."
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "Modelos locais e memória",
        "content": [
          "**As descrições vêm de um entre seis modelos abertos que você escolhe na interface.** O Florence-2 base é o padrão; a primeira geração baixa os pesos, e mais modelos podem ser adicionados na aba Settings.",
          "O README só informa valores de memória para as duas variantes do Moondream2. O arquivo Compose limita o serviço de imagem para texto a 12 GB, descrito como o mínimo testado de forma aproximada para uso em CPU, e traz a reserva de GPU comentada."
        ],
        "columns": [
          "Modelo",
          "Parâmetros",
          "Memória segundo o README"
        ],
        "rows": [
          {
            "Modelo": "Florence-2-base (padrão)",
            "Parâmetros": "250 milhões",
            "Memória segundo o README": "Não informada"
          },
          {
            "Modelo": "Florence-2-large",
            "Parâmetros": "700 milhões",
            "Memória segundo o README": "Não informada"
          },
          {
            "Modelo": "SmolVLM-256",
            "Parâmetros": "256 milhões",
            "Memória segundo o README": "Não informada"
          },
          {
            "Modelo": "SmolVLM-500",
            "Parâmetros": "500 milhões",
            "Memória segundo o README": "Não informada"
          },
          {
            "Modelo": "Moondream2",
            "Parâmetros": "2 bilhões",
            "Memória segundo o README": "Cerca de 5 GB"
          },
          {
            "Modelo": "Moondream2-INT8",
            "Parâmetros": "2 bilhões, quantizado",
            "Memória segundo o README": "Cerca de 1.5 a 2 GB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Encontrar um meme pelo significado.** Descreva a imagem e a busca vetorial compara com as descrições geradas.",
          "**Filtros por palavra e tag.** Adicione tags manualmente e refine por tag ou caminho de pasta.",
          "**Linha de comando.** O projeto traz uma API de busca somente leitura e uma CLI Python sem dependências."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Montar a pasta em apenas um serviço.** O README a adiciona a `meme_search` e `image_to_text_generator`.",
          "**Montar fora do caminho esperado.** Deve ficar em `/rails/public/memes` no serviço web e `/app/public/memes` no gerador.",
          "**Esperar excluir arquivos em montagem somente leitura.** Com `:ro`, a interface não remove os originais.",
          "**Expor a interface na internet.** Não há login e o README diz que a exposição pública não é suportada."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o README, a extração de texto das imagens, os embeddings vetoriais e a busca rodam localmente por padrão, e a interface web não tem login.**"
        ],
        "items": [
          "O modo opcional compatível com OpenAI (`IMAGE_DESCRIPTION_PROVIDER=openai`) envia as imagens escolhidas para descrição ao endpoint que você configurar; embeddings, metadados e busca continuam locais, segundo o README.",
          "A primeira descrição local baixa o modelo selecionado, e os demais modelos são baixados na aba Settings; o README aponta as páginas dos modelos no Hugging Face.",
          "A interface web não inclui autenticação de usuário e escuta em 127.0.0.1. Os tokens de API protegem apenas os endpoints `/api/v1`; a exposição pública é documentada como não suportada e o uso com proxy ou VPN como avançado, e a segurança fica por conta do operador.",
          "As pastas de imagens podem ser montadas somente leitura; o README observa que, nesse caso, a ação Excluir da interface não consegue remover os arquivos de origem."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Search e alternativas",
        "content": [
          "Estas ferramentas também pesquisam imagens por conteúdo no seu próprio hardware."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Meme Search",
            "Escolha se": "Você tem uma pasta grande de memes ou capturas de tela e quer descrições locais com busca por palavra-chave e vetorial",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Media Search](/pt/power-local-llm/media-search-review)",
            "Escolha se": "Você quer um app Android que encontra fotos, vídeos e documentos por significado com um modelo no aparelho",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Immich](/pt/power-local-llm/immich-review)",
            "Escolha se": "Você quer backup completo de fotos com apps para iPhone e Android e busca inteligente",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LibrePhotos](/pt/power-local-llm/librephotos-review)",
            "Escolha se": "Você quer um gerenciador de fotos com reconhecimento facial, descrições e busca semântica",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Meme Search é gratuito?",
            "a": "Sim. Ele tem licença Apache-2.0 e nenhum plano pago foi encontrado. Se você trocar para uma API de visão externa para as descrições, esse provedor cobra à parte."
          },
          {
            "q": "Precisa de GPU?",
            "a": "Nenhuma GPU é reservada por padrão: a reserva da NVIDIA no arquivo Compose está comentada, e o README chama o modelo quantizado Moondream2 de ideal para máquinas só com CPU."
          },
          {
            "q": "Existe app para celular?",
            "a": "Nenhum app móvel aparece no site nem no README. Acessar a interface web pelo celular exige configurar proxy ou VPN, o que o projeto documenta como avançado e não suportado."
          },
          {
            "q": "Funciona só com memes?",
            "a": "Ele indexa qualquer JPG, PNG, WEBP ou GIF nas pastas montadas, mas o projeto se apresenta como mecanismo de busca de memes, e suas páginas não dizem como os modelos descrevem outros tipos de foto."
          },
          {
            "q": "Está sendo mantido?",
            "a": "A versão 2.3.2 saiu em 5 de agosto de 2026 e o último commit do ramo principal é de 19 de outubro de 2026. O CHANGELOG descreve as versões 2.3.x como a API de busca, correções de inicialização e atualizações de dependências."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Meme Search serve para quem faz self-hosting e tem uma pasta grande de memes ou capturas de tela, quer descrições locais com busca combinada por palavra-chave e vetorial e sabe rodar Docker Compose.",
          "As ressalvas: sem login na interface web, downloads de modelos e limite de memória de 12 GB no Compose, sem app móvel e um mantenedor individual em vez de uma empresa."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Meme Search](https://meme-search.neonwatty.com/) — recursos, modelos e passos de instalação.",
          "[Repositório no GitHub](https://github.com/meme-search/meme-search) — README, licença e arquivo Compose.",
          "[Guia da API de busca](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — tokens e suporte a loopback.",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — notas de versão.",
          "[Versões](https://github.com/meme-search/meme-search/releases) — v2.3.2.",
          "[neonwatty.com](https://neonwatty.com/) — o site do mantenedor."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Media Search](/pt/power-local-llm/media-search-review) — busca no aparelho para um celular Android.",
          "[Análise do Immich](/pt/power-local-llm/immich-review) — backup de fotos auto-hospedado com apps móveis.",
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
    "heroImage": "/images/meme-search-review-hero-ar.webp",
    "title": "مراجعة Meme Search: بحث عن الصور مستضاف ذاتيًا بذكاء اصطناعي محلي",
    "seoTitle": "مراجعة Meme Search: بحث صور ذاتي الاستضافة بذكاء محلي",
    "intro": "Meme Search محرك بحث مفتوح المصدر لمجلدات الصور الخاصة بك، صُمّم للميمات. تكتب نماذج رؤية ولغة صغيرة داخل حزمة Docker وصفًا نصيًا لكل صورة، ثم تبحث في هذه الأوصاف بالكلمات المفتاحية أو بالمعنى. تغطي هذه المراجعة التثبيت واحتياج الذاكرة وحدود الخصوصية وما يمكن مقارنته به.",
    "metaDescription": "Meme Search محرك بحث صور بترخيص Apache-2.0 لـ Docker Compose: نماذج رؤية ولغة محلية تصف ميماتك لتبحث عنها بالمحتوى والنص، على خادمك الخاص دون سحابة.",
    "twitterDescription": "مراجعة Meme Search: باحث ميمات مستضاف ذاتياً بأوصاف من ذكاء اصطناعي محلي وبحث متجهي، مع الإعداد ومتطلبات الذاكرة والبدائل.",
    "audience": "المستضيفون الذاتيون وجامعو الميمات الذين يريدون البحث في مجلد صور كبير بحسب ما تُظهره الصور أو تقوله، دون خدمة سحابية، ويستطيعون تشغيل Docker Compose.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "مراجعة meme search",
      "meme search docker",
      "بحث صور مستضاف ذاتيا",
      "وصف الصور بالذكاء الاصطناعي المحلي",
      "بحث دلالي عن الصور مفتوح المصدر"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Meme Search محرك بحث مستضاف ذاتيًا يصف ميماتك بنماذج ذكاء اصطناعي محلي ويتيح البحث في الأوصاف بالكلمات المفتاحية أو بالمعنى.** يُثبَّت عبر Docker Compose، وواجهته على الويب بلا تسجيل دخول للمستخدمين.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يصف Meme Search الصور محليًا؟",
        "answer": "نعم افتراضيًا بحسب المشروع: استخراج النص من الصور والتضمين المتجهي والبحث تعمل محليًا، أما واجهة رؤية متوافقة مع OpenAI فهي إضافة اختيارية تستقبل الصور التي تحددها.",
        "bullets": [
          "Apache-2.0 ومجاني؛ لم تُعثر على خطة مدفوعة.",
          "يحدّ ملف Compose خدمة تحويل الصورة إلى نص بـ 12 GB من الذاكرة؛ ويحتاج نموذج Moondream2 المكمَّم إلى نحو 1.5 إلى 2 GB بحسب README.",
          "أحدث إصدار v2.3.2 (5 أغسطس 2026)؛ وآخر commit في الفرع الرئيسي بتاريخ 19 أكتوبر 2026."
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
        "label": "الحصول على Meme Search",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد Meme Search",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "النماذج والذاكرة",
        "anchor": "models-and-memory"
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
            "text": "Meme Search محرك بحث مفتوح المصدر يفهرس ميماتك بمحتواها ونصها على خادمك الخاص."
          },
          {
            "type": "plain-terms",
            "text": "تربط مجلدات صورك، فيكتب نموذج ذكاء صغير وصفًا لكل صورة، وتبحث في هذه الأوصاف من المتصفح."
          }
        ],
        "items": [
          "ستة نماذج للاختيار: Florence-2 base (الافتراضي) وlarge، وSmolVLM بحجمي 256 و500، وMoondream2، ونسخة مكمَّمة هي Moondream2-INT8.",
          "يُثبَّت بـ git clone وdocker compose up، وتُفتح الواجهة على localhost:3000.",
          "يجمع البحث بين الكلمات المفتاحية والبحث المتجهي في PostgreSQL مع pgvector، إضافة إلى الوسوم والمرشحات وتوليد الأوصاف دفعة واحدة.",
          "لا تتضمن واجهة الويب مصادقة للمستخدمين وترتبط افتراضيًا بعنوان loopback؛ ويُوثَّق كشفها للخارج بأنه غير مدعوم.",
          "يتضمن واجهة بحث للقراءة فقط وعميل سطر أوامر ونافذة منبثقة تجريبية لمتصفح Chromium."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum برنامج Meme Search عملياً. تعتمد هذه المراجعة على الموقع وملف README والمستودع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل على Meme Search",
        "content": [
          "**ثبّت Docker وDocker Compose، واستنسخ المستودع، ونفّذ `docker compose up`، ثم افتح `http://localhost:3000`.** تُضاف مجلدات صورك بتعديل وصلات الأقراص (volumes) في ملف Compose وتسجيل المسار في Settings."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Meme Search على GitHub](https://github.com/meme-search/meme-search)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[البدء السريع في README](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "البند": "دليل واجهة البحث",
            "الرابط": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "البند": "سجل التغييرات",
            "الرابط": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات GitHub](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "يلزم طرفية وDocker؛ وفي 23 ديسمبر 2026 لم يُعثر على مثبّت أو تطبيق سطح مكتب أو خيار مستضاف. ولا يتضمن موقع المشروع ولا مستودعه سياسة خصوصية أو شروط استخدام."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد Meme Search",
        "content": [
          "**الترتيب يتبع ملف README.**"
        ],
        "numberedItems": [
          "ثبّت Docker وDocker Compose.",
          "استنسخ [المستودع](https://github.com/meme-search/meme-search) بـ`git clone` ثم شغّل `docker compose up`.",
          "افتح `http://localhost:3000` واسحب الصور أو الصقها في صفحة الرفع.",
          "ابدأ توليد الأوصاف؛ أول مرة تنزّل النموذج المختار.",
          "لفهرسة مجلداتك أضفها كوحدات تخزين لخدمة الويب ولخدمة تحويل الصورة إلى نص، ثم سجّل المسار في الإعدادات."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Meme Search"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Meme Search": "2.3.2، صدر في 5 أغسطس 2026"
          },
          {
            "البند": "آخر تحديث",
            "Meme Search": "19 أكتوبر 2026 (آخر commit في الفرع الرئيسي)"
          },
          {
            "البند": "الرخصة",
            "Meme Search": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "Meme Search": "Docker Compose على Linux أو NAS؛ أي متصفح كعميل"
          },
          {
            "البند": "العتاد",
            "Meme Search": "حدّ ذاكرة 12 GB لخدمة تحويل الصورة إلى نص في ملف Compose؛ لا حاجة إلى GPU"
          },
          {
            "البند": "تطبيقات الهاتف",
            "Meme Search": "لا يوجد"
          },
          {
            "البند": "السعر",
            "Meme Search": "مجاني"
          },
          {
            "البند": "المطوّر",
            "Meme Search": "Jeremy Watt؛ دون ذكر شركة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "ما يفعله Meme Search",
        "content": [
          "**يحوّل Meme Search مجلد صور إلى شيء يمكن البحث فيه بالمعنى.** يكتب نموذج رؤية ولغة وصفًا نصيًا قصيرًا لكل صورة، ويُخزَّن الوصف متجهًا في PostgreSQL مع pgvector، ثم تُطابَق استعلاماتك معه بالكلمات المفتاحية أو بالتشابه.",
          "إلى جانب النص المولَّد، يمكنك تعديل الأوصاف يدويًا وإضافة وسوم والتصفية بحسب الوسم أو مسار المجلد وإعادة فحص المجلدات بحثًا عن ملفات جديدة وتوليد الأوصاف دفعة واحدة. يقبل الرفع بالسحب والإفلات أو باللصق من الحافظة صيغ JPG وPNG وWEBP وGIF، حتى 50 ملفًا دفعة واحدة؛ وتُفهرس ملفات GIF المتحركة بإطارها الأول.",
          "إلى جانب واجهة الويب، يضم المشروع واجهة بحث موثّقة للقراءة فقط (الإصدار 1) وعميل سطر أوامر بلغة Python بلا تبعيات ونافذة منبثقة تجريبية لمتصفح Chromium تُحمَّل غير معبّأة. وبحسب التوثيق، لا تحظى الواجهة بدعم رسمي إلا على عنوان loopback."
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "النماذج المحلية والذاكرة",
        "content": [
          "**تأتي الأوصاف من أحد ستة نماذج مفتوحة تختارها في الواجهة.** النموذج الافتراضي هو Florence-2 base؛ ينزّل أول توليد الأوزان، ويمكن إضافة نماذج أخرى من تبويب Settings.",
          "لا يذكر README أرقام الذاكرة إلا لنسختي Moondream2. ويحدّ ملف Compose خدمة تحويل الصورة إلى نص بـ 12 GB، موصوفة بأنها الحد الأدنى المجرَّب تقريبًا لتشغيل المعالج، ويأتي حجز GPU معلّقًا كتعليق."
        ],
        "columns": [
          "النموذج",
          "المعاملات",
          "الذاكرة بحسب README"
        ],
        "rows": [
          {
            "النموذج": "Florence-2-base (الافتراضي)",
            "المعاملات": "250 مليونًا",
            "الذاكرة بحسب README": "غير مذكورة"
          },
          {
            "النموذج": "Florence-2-large",
            "المعاملات": "700 مليون",
            "الذاكرة بحسب README": "غير مذكورة"
          },
          {
            "النموذج": "SmolVLM-256",
            "المعاملات": "256 مليونًا",
            "الذاكرة بحسب README": "غير مذكورة"
          },
          {
            "النموذج": "SmolVLM-500",
            "المعاملات": "500 مليون",
            "الذاكرة بحسب README": "غير مذكورة"
          },
          {
            "النموذج": "Moondream2",
            "المعاملات": "2 مليار",
            "الذاكرة بحسب README": "نحو 5 GB"
          },
          {
            "النموذج": "Moondream2-INT8",
            "المعاملات": "2 مليار، مكمَّم",
            "الذاكرة بحسب README": "نحو 1.5 إلى 2 GB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**البحث عن ميم بالمعنى.** صف ما في الصورة فيطابقه البحث المتجهي مع الأوصاف المولّدة.",
          "**التصفية بالكلمات والوسوم.** أضف الوسوم يدوياً وضيّق النتائج بالوسم أو مسار المجلد.",
          "**سطر الأوامر.** يوفّر المشروع واجهة بحث للقراءة فقط وأداة Python دون اعتماديات."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**ربط المجلد بخدمة واحدة فقط.** يضيفه README إلى `meme_search` و`image_to_text_generator`.",
          "**ربطه خارج المسار المتوقع.** يجب أن يكون داخل `/rails/public/memes` في خدمة الويب و`/app/public/memes` في المولّد.",
          "**توقع الحذف مع ربط للقراءة فقط.** مع `:ro` لا تستطيع الواجهة حذف الملفات الأصلية.",
          "**فتح الواجهة للإنترنت.** لا تتضمن تسجيل دخول ويذكر README أن النشر العام المباشر غير مدعوم."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب README، يعمل استخراج النص من الصور والتضمين المتجهي والبحث محليًا افتراضيًا، ولا تتضمن واجهة الويب تسجيل دخول.**"
        ],
        "items": [
          "يرسل الوضع الاختياري المتوافق مع OpenAI (`IMAGE_DESCRIPTION_PROVIDER=openai`) الصور المختارة للوصف إلى نقطة النهاية التي تضبطها؛ وتبقى التضمينات والبيانات الوصفية والبحث محلية بحسب README.",
          "ينزّل أول وصف محلي النموذج المحدد، وتُنزَّل النماذج الأخرى من تبويب Settings؛ ويربط README بصفحات النماذج على Hugging Face.",
          "لا تتضمن واجهة الويب مصادقة للمستخدمين وترتبط بالعنوان 127.0.0.1. ولا تحمي رموز API سوى نقاط النهاية `/api/v1`؛ ويُوثَّق الكشف العام بأنه غير مدعوم والعمل عبر وكيل أو VPN بأنه متقدم، وتقع مسؤولية الأمان على المشغّل.",
          "يمكن ربط مجلدات الصور للقراءة فقط؛ ويذكر README أن إجراء الحذف في الواجهة لن يستطيع حينها إزالة الملفات الأصلية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Search مقابل البدائل",
        "content": [
          "تبحث هذه الأدوات أيضًا عن الصور بمحتواها على عتادك الخاص."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Meme Search",
            "اخترها إذا": "لديك مجلد كبير من الميمات أو لقطات الشاشة وتريد أوصافًا محلية مع بحث بالكلمات والمتجهات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Media Search](/ar/power-local-llm/media-search-review)",
            "اخترها إذا": "تريد تطبيق Android يجد الصور والفيديو والمستندات بالمعنى بنموذج على الجهاز",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Immich](/ar/power-local-llm/immich-review)",
            "اخترها إذا": "تريد نسخًا احتياطيًا كاملًا للصور مع تطبيقات iPhone وAndroid وبحث ذكي",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LibrePhotos](/ar/power-local-llm/librephotos-review)",
            "اخترها إذا": "تريد مدير صور بتعرّف على الوجوه وأوصاف وبحث دلالي",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Meme Search مجاني؟",
            "a": "نعم. يخضع لترخيص Apache-2.0 ولم تُعثر على خطة مدفوعة. وإذا انتقلت إلى واجهة رؤية خارجية لتوليد الأوصاف، فإن ذلك المزوّد يحاسبك بشكل منفصل."
          },
          {
            "q": "هل يحتاج إلى GPU؟",
            "a": "لا يُحجز أي GPU افتراضيًا: حجز NVIDIA في ملف Compose معلّق كتعليق، ويصف README نموذج Moondream2 المكمَّم بأنه مثالي للأجهزة التي تعمل بالمعالج فقط."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "لا يظهر أي تطبيق للهاتف في الموقع أو في README. والوصول إلى واجهة الويب من الهاتف يتطلب إعداد وكيل أو VPN، وهو ما يوثّقه المشروع بأنه متقدم وغير مدعوم."
          },
          {
            "q": "هل يعمل مع الميمات فقط؟",
            "a": "يفهرس أي ملف JPG أو PNG أو WEBP أو GIF في المجلدات المربوطة، لكن المشروع يقدّم نفسه محرك بحث عن الميمات، ولا تذكر صفحاته مدى جودة وصف النماذج لأنواع أخرى من الصور."
          },
          {
            "q": "هل ما زال المشروع مُصانًا؟",
            "a": "صدر الإصدار 2.3.2 في 5 أغسطس 2026، وآخر commit في الفرع الرئيسي بتاريخ 19 أكتوبر 2026. ويصف CHANGELOG إصدارات 2.3.x بأنها واجهة البحث وإصلاحات بدء التشغيل وتحديثات التبعيات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Meme Search المستضيفين الذاتيين الذين لديهم مجلد كبير من الميمات أو لقطات الشاشة ويريدون أوصافًا محلية وبحثًا يجمع الكلمات والمتجهات ويستطيعون تشغيل Docker Compose.",
          "التحفظات: لا تسجيل دخول في واجهة الويب، وتنزيلات النماذج وحدّ ذاكرة 12 GB في Compose، ولا تطبيق للهاتف، ومطوّر فرد بدل شركة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Meme Search](https://meme-search.neonwatty.com/) — الميزات والنماذج وخطوات التثبيت.",
          "[مستودع GitHub](https://github.com/meme-search/meme-search) — README والترخيص وملف Compose.",
          "[دليل واجهة البحث](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — الرموز ودعم loopback.",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — ملاحظات الإصدارات.",
          "[الإصدارات](https://github.com/meme-search/meme-search/releases) — v2.3.2.",
          "[neonwatty.com](https://neonwatty.com/) — موقع المطوّر."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Media Search](/ar/power-local-llm/media-search-review) — بحث على الجهاز لهاتف Android.",
          "[مراجعة Immich](/ar/power-local-llm/immich-review) — نسخ احتياطي ذاتي الاستضافة للصور مع تطبيقات الهاتف.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء المحلي."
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
    "heroImage": "/images/meme-search-review-hero-ko.webp",
    "title": "Meme Search 리뷰: 로컬 AI로 이미지를 찾는 셀프 호스팅 검색",
    "seoTitle": "Meme Search 리뷰: 로컬 AI 이미지 검색",
    "intro": "Meme Search는 내 이미지 폴더를 검색하는 오픈소스 검색 엔진으로, 밈을 위해 만들어졌습니다. Docker 스택 안의 작은 비전-언어 모델이 이미지마다 설명문을 쓰고, 그 설명문을 키워드나 의미로 검색합니다. 이 리뷰는 설치, 메모리 요구 사항, 개인정보 측면의 한계, 비교 대상을 다룹니다.",
    "metaDescription": "Meme Search는 Docker Compose용 Apache-2.0 이미지 검색으로, 로컬 비전-언어 모델이 밈을 설명해 내용과 글자로 찾을 수 있습니다.",
    "twitterDescription": "Meme Search 리뷰: 로컬 AI 설명문과 벡터 검색을 갖춘 셀프 호스팅 밈 검색. 설치, 메모리 요건, 대안.",
    "audience": "클라우드 서비스 없이 큰 이미지 폴더를 이미지에 담긴 내용이나 글자로 검색하고 싶고 Docker Compose를 다룰 수 있는 셀프 호스팅 사용자와 밈 수집가입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "meme search review",
    "targetKeywords": [
      "meme search 리뷰",
      "meme search docker",
      "셀프 호스팅 이미지 검색",
      "로컬 AI 이미지 설명",
      "오픈소스 시맨틱 이미지 검색"
    ],
    "current_models_mentioned": [
      "Florence-2",
      "SmolVLM",
      "Moondream2"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Meme Search는 로컬 AI 모델로 밈을 설명문으로 만들고, 그 설명문을 키워드나 의미로 검색하게 해 주는 셀프 호스팅 검색 엔진입니다.** Docker Compose로 설치하며, 웹 인터페이스에는 사용자 로그인이 없습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Meme Search는 이미지를 로컬에서 설명합니까?",
        "answer": "프로젝트에 따르면 기본값은 로컬입니다. 이미지에서 텍스트 추출, 벡터 임베딩, 검색이 로컬에서 실행되며, OpenAI 호환 비전 API는 선택한 이미지를 받는 선택적 추가 기능입니다.",
        "bullets": [
          "Apache-2.0이며 무료입니다. 유료 요금제는 찾지 못했습니다.",
          "Compose 파일은 이미지-텍스트 서비스의 메모리를 12 GB로 제한하며, README에 따르면 양자화된 Moondream2 모델은 약 1.5~2 GB가 필요합니다.",
          "최신 릴리스는 v2.3.2(2026년 8월 5일)이고, 메인 브랜치의 마지막 커밋은 2026년 10월 19일입니다."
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
        "label": "Meme Search 받기",
        "anchor": "get-it"
      },
      {
        "label": "Meme Search 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-meme-search"
      },
      {
        "label": "모델과 메모리",
        "anchor": "models-and-memory"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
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
            "text": "Meme Search는 내 서버에서 밈을 내용과 글자 기준으로 색인하는 오픈소스 검색 엔진입니다."
          },
          {
            "type": "plain-terms",
            "text": "이미지 폴더를 마운트하면 작은 AI 모델이 이미지마다 설명문을 쓰고, 그 설명문을 브라우저에서 검색합니다."
          }
        ],
        "items": [
          "선택 가능한 모델은 여섯 가지입니다. Florence-2 base(기본)와 large, SmolVLM 256과 500, Moondream2, 양자화된 Moondream2-INT8입니다.",
          "git clone과 docker compose up으로 설치하며, 인터페이스는 localhost:3000에서 열립니다.",
          "검색은 pgvector가 있는 PostgreSQL에서 키워드 검색과 벡터 검색을 결합하며, 태그, 필터, 설명문 일괄 생성도 제공합니다.",
          "웹 인터페이스에는 사용자 인증이 없고 기본적으로 루프백 주소에만 바인딩됩니다. 외부 공개는 지원하지 않는다고 문서에 적혀 있습니다.",
          "읽기 전용 검색 API, 명령줄 클라이언트, 실험적인 Chromium 팝업이 포함되어 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Meme Search를 직접 사용해 보지 않았습니다. 이 리뷰는 공식 사이트, README, 저장소를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Meme Search 설치 방법",
        "content": [
          "**Docker와 Docker Compose를 설치하고, 저장소를 클론한 뒤 `docker compose up`을 실행하고 `http://localhost:3000`을 엽니다.** 내 이미지 폴더는 Compose 파일의 볼륨 설정을 수정하고 Settings에서 경로를 등록해 추가합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[meme-search.neonwatty.com](https://meme-search.neonwatty.com/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Meme Search (GitHub)](https://github.com/meme-search/meme-search)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[README 빠른 시작](https://github.com/meme-search/meme-search#quick-start)"
          },
          {
            "항목": "검색 API 가이드",
            "링크": "[Search API v1](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md)"
          },
          {
            "항목": "변경 내역",
            "링크": "[CHANGELOG.md](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub 릴리스](https://github.com/meme-search/meme-search/releases)"
          }
        ],
        "note": "터미널과 Docker가 필요합니다. 2026년 12월 23일 기준으로 설치 프로그램, 데스크톱 앱, 호스팅 서비스는 찾지 못했습니다. 프로젝트 사이트와 저장소에는 개인정보 처리방침이나 이용약관 페이지가 없습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Meme Search 설치 방법",
        "content": [
          "**순서는 README를 따릅니다.**"
        ],
        "numberedItems": [
          "Docker와 Docker Compose를 설치합니다.",
          "`git clone`으로 [저장소](https://github.com/meme-search/meme-search)를 받고 `docker compose up`을 실행합니다.",
          "`http://localhost:3000`을 열고 업로드 페이지에 이미지를 끌어 놓거나 붙여 넣습니다.",
          "설명문 생성을 시작합니다. 첫 실행에서 선택한 모델을 내려받습니다.",
          "내 폴더를 색인하려면 웹 서비스와 이미지-텍스트 서비스 모두에 볼륨으로 추가하고 설정에서 경로를 등록합니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Meme Search"
        ],
        "rows": [
          {
            "항목": "버전",
            "Meme Search": "2.3.2, 2026년 8월 5일 공개"
          },
          {
            "항목": "최근 업데이트",
            "Meme Search": "2026년 10월 19일(메인 브랜치 마지막 커밋)"
          },
          {
            "항목": "라이선스",
            "Meme Search": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Meme Search": "Linux 또는 NAS의 Docker Compose, 클라이언트는 모든 브라우저"
          },
          {
            "항목": "하드웨어",
            "Meme Search": "Compose 파일에서 이미지-텍스트 서비스 메모리 상한 12 GB, GPU 불필요"
          },
          {
            "항목": "모바일 앱",
            "Meme Search": "표시 없음"
          },
          {
            "항목": "가격",
            "Meme Search": "무료"
          },
          {
            "항목": "개발자",
            "Meme Search": "Jeremy Watt, 회사 이름 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-meme-search",
        "title": "Meme Search가 하는 일",
        "content": [
          "**Meme Search는 이미지 폴더를 의미로 검색할 수 있게 바꿔 줍니다.** 비전-언어 모델이 이미지마다 짧은 설명문을 쓰고, 설명문은 pgvector가 있는 PostgreSQL에 벡터로 저장되며, 검색어는 키워드나 유사도로 그 설명문과 대조됩니다.",
          "생성된 텍스트 외에도 설명문을 직접 편집하고, 태그를 붙이고, 태그나 디렉터리 경로로 필터링하고, 폴더를 다시 스캔해 새 파일을 찾고, 설명문을 일괄 생성할 수 있습니다. 끌어다 놓기나 클립보드 붙여넣기로 JPG, PNG, WEBP, GIF를 한 번에 최대 50개까지 업로드할 수 있고, 움직이는 GIF는 첫 프레임으로 색인됩니다.",
          "웹 인터페이스 외에도 문서화된 읽기 전용 검색 API(버전 1), 의존성이 없는 Python 명령줄 클라이언트, 압축을 푼 채로 불러오는 실험적인 Chromium 팝업이 함께 제공됩니다. 문서에 따르면 API는 루프백 주소에서만 공식 지원됩니다."
        ]
      },
      "details": {
        "id": "models-and-memory",
        "title": "로컬 모델과 메모리",
        "content": [
          "**설명문은 인터페이스에서 고르는 여섯 가지 오픈 모델 중 하나가 만듭니다.** 기본값은 Florence-2 base이고, 처음 생성할 때 가중치를 내려받으며, 다른 모델은 Settings 탭에서 추가할 수 있습니다.",
          "README가 메모리 수치를 밝힌 것은 Moondream2 두 가지 변형뿐입니다. Compose 파일은 이미지-텍스트 서비스를 12 GB로 제한하고 이를 CPU 사용 시 대략 테스트한 최소치라고 표시하며, GPU 예약 설정은 주석 처리되어 있습니다."
        ],
        "columns": [
          "모델",
          "파라미터",
          "README의 메모리"
        ],
        "rows": [
          {
            "모델": "Florence-2-base(기본)",
            "파라미터": "2억 5천만 개",
            "README의 메모리": "명시 없음"
          },
          {
            "모델": "Florence-2-large",
            "파라미터": "7억 개",
            "README의 메모리": "명시 없음"
          },
          {
            "모델": "SmolVLM-256",
            "파라미터": "2억 5,600만 개",
            "README의 메모리": "명시 없음"
          },
          {
            "모델": "SmolVLM-500",
            "파라미터": "5억 개",
            "README의 메모리": "명시 없음"
          },
          {
            "모델": "Moondream2",
            "파라미터": "20억 개",
            "README의 메모리": "약 5 GB"
          },
          {
            "모델": "Moondream2-INT8",
            "파라미터": "20억 개, 양자화",
            "README의 메모리": "약 1.5~2 GB"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**의미로 밈 찾기.** 그림 내용을 설명하면 벡터 검색이 생성된 설명문과 대조합니다.",
          "**키워드와 태그 필터.** 태그를 직접 달고 태그나 폴더 경로로 좁힙니다.",
          "**명령줄.** 읽기 전용 검색 API와 의존성 없는 Python CLI를 제공합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**한 서비스에만 폴더를 마운트.** README는 `meme_search`와 `image_to_text_generator` 모두에 추가합니다.",
          "**예상 밖의 경로에 마운트.** 웹 서비스는 `/rails/public/memes`, 생성기는 `/app/public/memes` 안이어야 합니다.",
          "**읽기 전용 마운트에서 삭제를 기대.** `:ro`에서는 웹 화면에서 원본을 지울 수 없습니다.",
          "**웹 화면을 인터넷에 공개.** 로그인 기능이 없으며 README는 직접 공개를 지원하지 않는다고 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**README에 따르면 이미지에서 텍스트 추출, 벡터 임베딩, 검색은 기본적으로 로컬에서 실행되며, 웹 인터페이스에는 로그인이 없습니다.**"
        ],
        "items": [
          "선택 사항인 OpenAI 호환 모드(`IMAGE_DESCRIPTION_PROVIDER=openai`)는 설명문 생성을 위해 선택한 이미지를 설정한 엔드포인트로 보냅니다. README에 따르면 임베딩, 메타데이터, 검색은 로컬에 남습니다.",
          "처음 로컬 설명문을 만들 때 선택한 모델을 내려받고, 다른 모델은 Settings 탭에서 내려받습니다. README는 Hugging Face의 모델 페이지로 연결됩니다.",
          "웹 인터페이스에는 사용자 인증이 없고 127.0.0.1에 바인딩됩니다. API 토큰은 `/api/v1` 엔드포인트만 보호하며, 직접 공개는 지원하지 않고 프록시나 VPN 사용은 고급 설정으로 분류되어 보안은 운영자 책임입니다.",
          "이미지 폴더는 읽기 전용으로 마운트할 수 있으며, 이 경우 인터페이스의 삭제 기능으로는 원본 파일을 지울 수 없다고 README에 적혀 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Meme Search와 대안 비교",
        "content": [
          "다음 도구들도 내 하드웨어에서 이미지를 내용으로 검색합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Meme Search",
            "이럴 때 선택": "밈이나 스크린샷 폴더가 크고, 로컬 설명문과 키워드·벡터 검색을 쓰고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Media Search](/ko/power-local-llm/media-search-review)",
            "이럴 때 선택": "기기 안의 모델로 사진, 동영상, 문서를 의미로 찾는 Android 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Immich](/ko/power-local-llm/immich-review)",
            "이럴 때 선택": "iPhone과 Android 앱, 스마트 검색을 갖춘 본격적인 사진 백업이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[LibrePhotos](/ko/power-local-llm/librephotos-review)",
            "이럴 때 선택": "얼굴 인식, 설명문, 시맨틱 검색을 갖춘 사진 관리자가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Meme Search는 무료입니까?",
            "a": "예. Apache-2.0 라이선스이며 유료 요금제는 찾지 못했습니다. 설명문 생성에 외부 비전 API를 쓰면 해당 제공업체가 별도로 요금을 청구합니다."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "기본적으로 GPU를 예약하지 않습니다. Compose 파일의 NVIDIA 예약은 주석 처리되어 있고, README는 양자화된 Moondream2 모델이 CPU만 있는 PC에 이상적이라고 설명합니다."
          },
          {
            "q": "휴대폰 앱이 있습니까?",
            "a": "웹사이트와 README에는 모바일 앱이 나와 있지 않습니다. 휴대폰에서 웹 인터페이스에 접속하려면 프록시나 VPN 설정이 필요하며, 프로젝트는 이를 고급 설정이자 지원하지 않는 방식으로 문서화합니다."
          },
          {
            "q": "밈에만 쓸 수 있습니까?",
            "a": "마운트한 폴더의 JPG, PNG, WEBP, GIF는 모두 색인할 수 있지만 프로젝트는 스스로를 밈 검색 엔진이라고 소개하며, 다른 종류의 사진을 모델이 얼마나 잘 설명하는지는 페이지에 나와 있지 않습니다."
          },
          {
            "q": "유지보수가 되고 있습니까?",
            "a": "버전 2.3.2는 2026년 8월 5일에 공개되었고 메인 브랜치의 마지막 커밋은 2026년 10월 19일입니다. CHANGELOG는 2.3.x 릴리스를 검색 API, 시작 오류 수정, 의존성 업데이트로 설명합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Meme Search는 밈이나 스크린샷 폴더가 크고, 로컬 설명문과 키워드·벡터를 결합한 검색을 원하며, Docker Compose를 다룰 수 있는 셀프 호스팅 사용자에게 맞습니다.",
          "유의할 점은 웹 인터페이스에 로그인이 없다는 것, 모델 다운로드와 Compose의 12 GB 메모리 상한, 모바일 앱이 없다는 것, 회사가 아닌 개인이 운영한다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Meme Search 웹사이트](https://meme-search.neonwatty.com/) — 기능, 모델, 설치 단계.",
          "[GitHub 저장소](https://github.com/meme-search/meme-search) — README, 라이선스, Compose 파일.",
          "[검색 API 가이드](https://github.com/meme-search/meme-search/blob/main/docs/search-api.md) — 토큰과 루프백 지원.",
          "[CHANGELOG](https://github.com/meme-search/meme-search/blob/main/CHANGELOG.md) — 릴리스 노트.",
          "[릴리스](https://github.com/meme-search/meme-search/releases) — v2.3.2.",
          "[neonwatty.com](https://neonwatty.com/) — 메인테이너의 사이트."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Media Search 리뷰](/ko/power-local-llm/media-search-review) — Android 휴대폰용 기기 내 검색.",
          "[Immich 리뷰](/ko/power-local-llm/immich-review) — 모바일 앱이 있는 셀프 호스팅 사진 백업.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
