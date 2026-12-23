// Lingarr Review: self-hosted subtitle translation with local (Ollama/LocalAI, LibreTranslate) or cloud translators
// Slug: lingarr-review
// Facts read 2026-12-22 from lingarr.com (installation, configuration, translation services, AI services, machine translation), the GitHub repo and API
// (lingarr-translate/lingarr: AGPL-3.0 LICENSE, release 1.5.0 on 2026-11-20, main branch commits to 2026-12-05) and Docker Hub. Not hands-on tested, no network capture.
// Stale-project warning is OFF. No HQ flag: no privacy policy, imprint or terms found on lingarr.com. No compare block (no matching segment).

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
    "heroImage": "/images/lingarr-review-hero-en.webp",
    "title": "Lingarr Review: Self-Hosted Subtitle Translation with Local AI",
    "seoTitle": "Lingarr Review: Self-Hosted Subtitle Translation, Local AI",
    "intro": "Lingarr is an open-source service that translates subtitle files for your movie and TV library. It can send the text to a local Ollama model or a self-hosted LibreTranslate server, or to cloud services such as DeepL and OpenAI. This review covers installation, what stays local and what goes online, and what to compare.",
    "metaDescription": "Lingarr is an AGPL-3.0 subtitle translator for Docker: use a local Ollama model or LibreTranslate, or cloud APIs, with Radarr and Sonarr integration.",
    "twitterDescription": "Lingarr review: self-hosted subtitle translation with Ollama, LibreTranslate or cloud services. Sources checked, not hands-on tested.",
    "audience": "Self-hosters who keep movies and TV shows on their own server, may run Radarr or Sonarr, and want subtitles translated without sending the text to a cloud service.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "lingarr review",
      "lingarr docker",
      "subtitle translation ollama",
      "self hosted subtitle translator",
      "lingarr libretranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lingarr is a self-hosted service that translates subtitle files, and whether the text stays on your network depends on the translator you choose.** With a local Ollama model or LibreTranslate it can run on your own hardware, while the cloud services on its list receive the subtitle text. It installs with Docker and connects to Radarr and Sonarr. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Lingarr translate subtitles without a cloud service?",
        "answer": "Yes, according to the docs: its LocalAI service works with Ollama or any OpenAI-compatible endpoint, and LibreTranslate can run on your own server. The cloud services are optional.",
        "bullets": [
          "AGPL-3.0 and free; cloud services you add bill you directly.",
          "Runs in Docker on amd64 and arm64, including Raspberry Pi and Apple Silicon.",
          "Services are tried in a set order, so a cloud fallback can receive text when the primary fails."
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
        "label": "Get Lingarr",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "Translation Services",
        "anchor": "translation-services"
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
            "text": "Lingarr is an open-source service that translates subtitle files for a movie and TV library, using the translator you configure."
          },
          {
            "type": "plain-terms",
            "text": "You connect it to your media folders or to Radarr and Sonarr, pick a translator and target languages, and it translates the subtitle files."
          }
        ],
        "items": [
          "Local options: a LocalAI service for Ollama or any OpenAI-compatible endpoint, and a self-hosted LibreTranslate server.",
          "Cloud options: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft and Yandex.",
          "Installs with Docker on amd64 and arm64; the default setup uses a MySQL or MariaDB database.",
          "Version 1.5.0 was released on 20 November 2026; the main branch has commits from 5 December 2026.",
          "It also offers proofreading, batch translation, a REST API and plugins."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Lingarr",
        "content": [
          "**Run the Docker image `ghcr.io/lingarr-translate/lingarr:latest` with a database, your media folders mounted at `/movies` and `/tv`, and port 9876, then open the web interface.** The docs give a Docker Compose file with a MariaDB database; PostgreSQL and SQLite are also supported."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "Item": "Source code",
            "Link": "[Lingarr on GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "Item": "Quickstart",
            "Link": "[Installation guide](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "Item": "Translation services",
            "Link": "[Translation services](https://lingarr.com/translation-services/)"
          },
          {
            "Item": "HTTP API",
            "Link": "[HTTP API reference](https://lingarr.com/developers/http-api.html)"
          },
          {
            "Item": "Releases",
            "Link": "[Lingarr releases](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "A terminal and Docker are required; no installer or hosted option was listed on 22 December 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Lingarr"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Lingarr": "1.5.0"
          },
          {
            "Attribute": "Last updated",
            "Lingarr": "5 December 2026 (main branch)"
          },
          {
            "Attribute": "License",
            "Lingarr": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "Lingarr": "Docker on amd64 and arm64: Linux, Raspberry Pi, Apple Silicon"
          },
          {
            "Attribute": "Database",
            "Lingarr": "MySQL or MariaDB by default; PostgreSQL, SQLite"
          },
          {
            "Attribute": "Translators",
            "Lingarr": "Local: Ollama, LocalAI, LibreTranslate; 11 cloud services"
          },
          {
            "Attribute": "Price",
            "Lingarr": "Free; cloud services bill separately"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "What Lingarr Does",
        "content": [
          "**Lingarr translates the subtitle files of your movie and TV library with the translation service you choose.** It connects to Radarr and Sonarr and can extract embedded text subtitles from videos before translating them, according to the docs.",
          "Source and target languages have a priority order. Batch translation and proofreading are available for AI services, and a REST API and a plugin interface are documented.",
          "Subtitle extraction downloads ffmpeg, about 220 MB, unless you copy it in yourself. Image subtitles such as PGS are skipped."
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "Translation Services and Local AI",
        "content": [
          "**The local route uses Ollama or any OpenAI-compatible model or router through the LocalAI service, or a LibreTranslate server you host.** For LocalAI you enter the full endpoint URL: an address ending in `completions`, such as `http://ollama:11434/v1/chat/completions`, uses the OpenAI-compatible chat protocol, and any other address uses the generate protocol.",
          "The cloud services receive the subtitle text and need an account with the provider, except Google, Bing, Microsoft and Yandex, which need no API key according to the docs. DeepL does not support pt-BR.",
          "Proofreading works only with AI services (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI and LocalAI). It re-checks each line and rewrites the subtitle file, and the docs say Lingarr keeps no copy of the earlier text."
        ],
        "columns": [
          "Route",
          "Services named in the docs"
        ],
        "rows": [
          {
            "Route": "Local model",
            "Services named in the docs": "LocalAI (Ollama or OpenAI-compatible)"
          },
          {
            "Route": "Self-hosted translator",
            "Services named in the docs": "LibreTranslate"
          },
          {
            "Route": "Cloud AI",
            "Services named in the docs": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            "Route": "Cloud machine translation",
            "Services named in the docs": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Whether subtitle text leaves your machine depends on the services you add: a local Ollama model or your own LibreTranslate keeps it on your network, cloud services do not.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "Services are tried in order, and the first is the primary. If a cloud service is listed as a fallback, text goes online whenever the primary fails, so check the order.",
          "The docs' LibreTranslate example uses the public address `https://libretranslate.com`; point the URL at your own server for a fully local setup.",
          "Telemetry is opt-in and off by default. When enabled, Lingarr submits a report at most every seven days with a random installation identifier, according to the docs.",
          "Authentication is an optional setting (`AUTH_ENABLED`); enable it before making the interface reachable from outside your network.",
          "Subtitle extraction downloads ffmpeg from the internet; without internet access, copy `ffmpeg` and `ffprobe` into the configured folder yourself."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarr vs. Alternatives",
        "content": [
          "These tools cover parts of the same ground."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Lingarr",
            "Pick it when": "You want automatic subtitle translation for a Radarr or Sonarr library with a choice of local or cloud translators",
            "Price": "Free"
          },
          {
            "Tool": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Pick it when": "You want a self-hosted translation API for text and files, which Lingarr can also use as its translator",
            "Price": "Free"
          },
          {
            "Tool": "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Pick it when": "You want to edit and fix subtitle files by hand on a desktop",
            "Price": "Free"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-review)",
            "Pick it when": "You want a local model server that Lingarr can call for translation",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Lingarr free?",
            "a": "Yes. It is open source under AGPL-3.0, and no paid tier was found. Cloud translation services you connect charge you under their own terms."
          },
          {
            "q": "Does it work with a local model?",
            "a": "Yes. According to the docs, the LocalAI service works with Ollama or any other OpenAI-compatible model or router, and LibreTranslate can run on your own server."
          },
          {
            "q": "Does it need a GPU?",
            "a": "The docs name no hardware requirement for Lingarr itself. A local model, such as one served by Ollama, has its own memory and GPU needs."
          },
          {
            "q": "Does it work with Radarr and Sonarr?",
            "a": "Yes. The configuration docs list Radarr and Sonarr URL and API key settings."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Lingarr suits self-hosters with a movie and TV library who want subtitles translated automatically and prefer to keep the text on their own network with Ollama or LibreTranslate.",
          "The reservations: it is Docker-only and needs a database, the local route depends on a separate model server you must run, cloud fallbacks send text online, and no privacy policy or imprint was found on the documentation site on 22 December 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, license and releases.",
          "[Lingarr website](https://lingarr.com/) — documentation home.",
          "[Installation](https://lingarr.com/getting-started/installation.html) — images, Docker Compose and databases.",
          "[Configuration](https://lingarr.com/getting-started/configuration.html) — environment variables and telemetry.",
          "[AI services](https://lingarr.com/translation-services/ai-services.html) — LocalAI, cloud AI and proofreading.",
          "[Machine translation](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL and others.",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — REST API reference."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a self-hosted translation API.",
          "[Ollama Review](/power-local-llm/ollama-review) — a local model server.",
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
    "heroImage": "/images/lingarr-review-hero-de.webp",
    "title": "Lingarr Test: Selbst gehostete Untertitelübersetzung mit lokaler KI",
    "seoTitle": "Lingarr Test: Untertitel selbst übersetzen mit lokaler KI",
    "intro": "Lingarr ist ein Open-Source-Dienst, der Untertiteldateien für Ihre Film- und Serienbibliothek übersetzt. Den Text kann er an ein lokales Ollama-Modell oder einen selbst gehosteten LibreTranslate-Server schicken, aber auch an Cloud-Dienste wie DeepL und OpenAI. Dieser Test behandelt Installation, was lokal bleibt, was ins Netz geht, und Alternativen.",
    "metaDescription": "Lingarr ist ein AGPL-3.0-Untertitelübersetzer für Docker: lokales Ollama-Modell oder LibreTranslate, alternativ Cloud-APIs; mit Radarr und Sonarr.",
    "twitterDescription": "Lingarr im Test: selbst gehostete Untertitelübersetzung mit Ollama, LibreTranslate oder Cloud-Diensten. Quellen geprüft, nicht selbst getestet.",
    "audience": "Selbsthoster, die Filme und Serien auf dem eigenen Server halten, vielleicht Radarr oder Sonarr nutzen und Untertitel übersetzen lassen wollen, ohne den Text an einen Cloud-Dienst zu senden.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "lingarr test",
      "lingarr docker",
      "untertitel übersetzen ollama",
      "selbst gehosteter untertitel übersetzer",
      "lingarr libretranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lingarr ist ein selbst gehosteter Dienst für die Übersetzung von Untertiteldateien; ob der Text in Ihrem Netzwerk bleibt, hängt vom gewählten Übersetzer ab.** Mit einem lokalen Ollama-Modell oder LibreTranslate kann er auf eigener Hardware laufen, während die Cloud-Dienste auf seiner Liste den Untertiteltext erhalten. Er wird per Docker installiert und verbindet sich mit Radarr und Sonarr. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Lingarr Untertitel ohne Cloud-Dienst übersetzen?",
        "answer": "Ja, laut Doku: Der LocalAI-Dienst arbeitet mit Ollama oder jedem OpenAI-kompatiblen Endpunkt, und LibreTranslate kann auf dem eigenen Server laufen. Die Cloud-Dienste sind optional.",
        "bullets": [
          "AGPL-3.0 und kostenlos; hinzugefügte Cloud-Dienste rechnen direkt mit Ihnen ab.",
          "Läuft in Docker auf amd64 und arm64, auch auf dem Raspberry Pi und Apple Silicon.",
          "Dienste werden in fester Reihenfolge versucht, sodass ein Cloud-Fallback Text erhalten kann, wenn der primäre ausfällt."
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
        "label": "Lingarr holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "Übersetzungsdienste",
        "anchor": "translation-services"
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
            "text": "Lingarr ist ein Open-Source-Dienst, der Untertiteldateien einer Film- und Serienbibliothek mit dem konfigurierten Übersetzer übersetzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie verbinden ihn mit Ihren Medienordnern oder mit Radarr und Sonarr, wählen einen Übersetzer und Zielsprachen, und er übersetzt die Untertiteldateien."
          }
        ],
        "items": [
          "Lokale Optionen: ein LocalAI-Dienst für Ollama oder jeden OpenAI-kompatiblen Endpunkt sowie ein selbst gehosteter LibreTranslate-Server.",
          "Cloud-Optionen: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft und Yandex.",
          "Installation per Docker auf amd64 und arm64; die Standardeinrichtung nutzt eine MySQL- oder MariaDB-Datenbank.",
          "Version 1.5.0 erschien am 20. November 2026; der Hauptzweig enthält Commits vom 5. Dezember 2026.",
          "Außerdem gibt es Korrekturlesen, Stapelübersetzung, eine REST-API und Plugins."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Lingarr herunterladen",
        "content": [
          "**Starten Sie das Docker-Image `ghcr.io/lingarr-translate/lingarr:latest` mit einer Datenbank, Ihren unter `/movies` und `/tv` eingebundenen Medienordnern und Port 9876 und öffnen Sie dann die Weboberfläche.** Die Doku liefert eine Docker-Compose-Datei mit MariaDB-Datenbank; PostgreSQL und SQLite werden ebenfalls unterstützt."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Lingarr auf GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Installationsanleitung](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "Angebot": "Übersetzungsdienste",
            "Link": "[Übersetzungsdienste](https://lingarr.com/translation-services/)"
          },
          {
            "Angebot": "HTTP-API",
            "Link": "[HTTP-API-Referenz](https://lingarr.com/developers/http-api.html)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Lingarr-Releases](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "Terminal und Docker sind nötig; am 22. Dezember 2026 war weder ein Installer noch ein gehostetes Angebot aufgeführt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Lingarr"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Lingarr": "1.5.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Lingarr": "5. Dezember 2026 (Hauptzweig)"
          },
          {
            "Merkmal": "Lizenz",
            "Lingarr": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "Lingarr": "Docker auf amd64 und arm64: Linux, Raspberry Pi, Apple Silicon"
          },
          {
            "Merkmal": "Datenbank",
            "Lingarr": "Standardmäßig MySQL oder MariaDB; PostgreSQL, SQLite"
          },
          {
            "Merkmal": "Übersetzer",
            "Lingarr": "Lokal: Ollama, LocalAI, LibreTranslate; 11 Cloud-Dienste"
          },
          {
            "Merkmal": "Preis",
            "Lingarr": "Kostenlos; Cloud-Dienste rechnen separat ab"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "Was Lingarr macht",
        "content": [
          "**Lingarr übersetzt die Untertiteldateien Ihrer Film- und Serienbibliothek mit dem Übersetzungsdienst Ihrer Wahl.** Es verbindet sich mit Radarr und Sonarr und kann laut Doku eingebettete Textuntertitel aus Videos extrahieren, bevor es sie übersetzt.",
          "Quell- und Zielsprachen haben eine Prioritätsreihenfolge. Stapelübersetzung und Korrekturlesen gibt es für KI-Dienste, außerdem sind eine REST-API und eine Plugin-Schnittstelle dokumentiert.",
          "Die Untertitel-Extraktion lädt ffmpeg herunter, etwa 220 MB, sofern Sie es nicht selbst hineinkopieren. Bild-Untertitel wie PGS werden übersprungen."
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "Übersetzungsdienste und lokale KI",
        "content": [
          "**Der lokale Weg nutzt Ollama oder jedes OpenAI-kompatible Modell bzw. jeden Router über den LocalAI-Dienst oder einen selbst gehosteten LibreTranslate-Server.** Für LocalAI tragen Sie die vollständige Endpunkt-URL ein: Eine Adresse, die auf `completions` endet, etwa `http://ollama:11434/v1/chat/completions`, nutzt das OpenAI-kompatible Chat-Protokoll, jede andere Adresse das Generate-Protokoll.",
          "Die Cloud-Dienste erhalten den Untertiteltext und brauchen ein Konto beim Anbieter, außer Google, Bing, Microsoft und Yandex, die laut Doku keinen API-Schlüssel benötigen. DeepL unterstützt pt-BR nicht.",
          "Korrekturlesen funktioniert nur mit KI-Diensten (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI und LocalAI). Es prüft jede Zeile erneut und überschreibt die Untertiteldatei; laut Doku behält Lingarr keine Kopie des früheren Textes."
        ],
        "columns": [
          "Weg",
          "In der Doku genannte Dienste"
        ],
        "rows": [
          {
            "Weg": "Lokales Modell",
            "In der Doku genannte Dienste": "LocalAI (Ollama oder OpenAI-kompatibel)"
          },
          {
            "Weg": "Selbst gehosteter Übersetzer",
            "In der Doku genannte Dienste": "LibreTranslate"
          },
          {
            "Weg": "Cloud-KI",
            "In der Doku genannte Dienste": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            "Weg": "Cloud-Maschinenübersetzung",
            "In der Doku genannte Dienste": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Ob Untertiteltext Ihren Rechner verlässt, hängt von den hinzugefügten Diensten ab: Ein lokales Ollama-Modell oder Ihr eigenes LibreTranslate hält ihn im eigenen Netzwerk, Cloud-Dienste nicht.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Dienste werden der Reihe nach versucht, der erste ist der primäre. Steht ein Cloud-Dienst als Fallback in der Liste, geht der Text ins Netz, sobald der primäre ausfällt; prüfen Sie daher die Reihenfolge.",
          "Das LibreTranslate-Beispiel der Doku nutzt die öffentliche Adresse `https://libretranslate.com`; richten Sie die URL für einen rein lokalen Betrieb auf Ihren eigenen Server.",
          "Telemetrie ist Opt-in und standardmäßig aus. Wenn aktiviert, sendet Lingarr laut Doku höchstens alle sieben Tage einen Bericht mit einer zufälligen Installationskennung.",
          "Die Authentifizierung ist eine optionale Einstellung (`AUTH_ENABLED`); aktivieren Sie sie, bevor die Oberfläche von außerhalb Ihres Netzwerks erreichbar ist.",
          "Die Untertitel-Extraktion lädt ffmpeg aus dem Internet; ohne Internetzugang kopieren Sie `ffmpeg` und `ffprobe` selbst in den konfigurierten Ordner."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarr im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge decken Teile desselben Feldes ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Lingarr",
            "Sinnvoll, wenn": "Sie wollen automatische Untertitelübersetzung für eine Radarr- oder Sonarr-Bibliothek mit Wahl zwischen lokalen und Cloud-Übersetzern",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Sinnvoll, wenn": "Sie wollen eine selbst gehostete Übersetzungs-API für Text und Dateien, die Lingarr auch als Übersetzer nutzen kann",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Sinnvoll, wenn": "Sie wollen Untertiteldateien am Desktop von Hand bearbeiten und korrigieren",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Ollama](/de/power-local-llm/ollama-review)",
            "Sinnvoll, wenn": "Sie wollen einen lokalen Modellserver, den Lingarr für die Übersetzung aufrufen kann",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Lingarr kostenlos?",
            "a": "Ja. Es ist Open Source unter AGPL-3.0, und ein Bezahltarif wurde nicht gefunden. Angebundene Cloud-Übersetzungsdienste berechnen nach ihren eigenen Bedingungen."
          },
          {
            "q": "Funktioniert es mit einem lokalen Modell?",
            "a": "Ja. Laut Doku arbeitet der LocalAI-Dienst mit Ollama oder jedem anderen OpenAI-kompatiblen Modell bzw. Router, und LibreTranslate kann auf dem eigenen Server laufen."
          },
          {
            "q": "Braucht es eine GPU?",
            "a": "Die Doku nennt für Lingarr selbst keine Hardwareanforderung. Ein lokales Modell, etwa über Ollama, hat eigenen Speicher- und GPU-Bedarf."
          },
          {
            "q": "Funktioniert es mit Radarr und Sonarr?",
            "a": "Ja. Die Konfigurationsdoku listet Einstellungen für URL und API-Schlüssel von Radarr und Sonarr."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Lingarr passt zu Selbsthostern mit Film- und Serienbibliothek, die Untertitel automatisch übersetzen lassen und den Text mit Ollama oder LibreTranslate im eigenen Netzwerk halten wollen.",
          "Die Vorbehalte: Es liegt nur als Docker-Image vor und braucht eine Datenbank, der lokale Weg setzt einen separaten Modellserver voraus, Cloud-Fallbacks senden Text ins Netz, und auf der Dokumentationsseite fanden sich am 22. Dezember 2026 weder Datenschutzerklärung noch Impressum."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, Lizenz und Releases.",
          "[Lingarr-Website](https://lingarr.com/) — Startseite der Dokumentation.",
          "[Installation](https://lingarr.com/getting-started/installation.html) — Images, Docker Compose und Datenbanken.",
          "[Konfiguration](https://lingarr.com/getting-started/configuration.html) — Umgebungsvariablen und Telemetrie.",
          "[KI-Dienste](https://lingarr.com/translation-services/ai-services.html) — LocalAI, Cloud-KI und Korrekturlesen.",
          "[Maschinelle Übersetzung](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL und weitere.",
          "[HTTP-API](https://lingarr.com/developers/http-api.html) — REST-API-Referenz."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LibreTranslate Rezension](/de/power-local-llm/libretranslate-review) — eine selbst gehostete Übersetzungs-API.",
          "[Ollama Test](/de/power-local-llm/ollama-review) — ein lokaler Modellserver.",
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
    "heroImage": "/images/lingarr-review-hero-es.webp",
    "title": "Reseña de Lingarr: traducción de subtítulos autoalojada con IA local",
    "seoTitle": "Reseña de Lingarr: subtítulos autoalojados con IA local",
    "intro": "Lingarr es un servicio de código abierto que traduce archivos de subtítulos de tu biblioteca de películas y series. Puede enviar el texto a un modelo local de Ollama o a un servidor LibreTranslate autoalojado, o a servicios en la nube como DeepL y OpenAI. Esta reseña cubre la instalación, qué se queda en local, qué sale a internet y con qué compararlo.",
    "metaDescription": "Lingarr es un traductor de subtítulos AGPL-3.0 para Docker: modelo local de Ollama, LibreTranslate o APIs en la nube, con integración con Radarr y Sonarr.",
    "twitterDescription": "Reseña de Lingarr: traducción de subtítulos autoalojada con Ollama, LibreTranslate o servicios en la nube. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que se autoalojan, guardan películas y series en su propio servidor, quizá usan Radarr o Sonarr y quieren traducir subtítulos sin enviar el texto a un servicio en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "reseña lingarr",
      "lingarr docker",
      "traducir subtítulos con ollama",
      "traductor de subtítulos autoalojado",
      "lingarr libretranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lingarr es un servicio autoalojado que traduce archivos de subtítulos, y que el texto se quede en tu red depende del traductor que elijas.** Con un modelo local de Ollama o LibreTranslate puede funcionar en tu propio hardware, mientras que los servicios en la nube de su lista reciben el texto de los subtítulos. Se instala con Docker y se conecta a Radarr y Sonarr. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Lingarr traducir subtítulos sin un servicio en la nube?",
        "answer": "Sí, según la documentación: su servicio LocalAI funciona con Ollama o cualquier endpoint compatible con OpenAI, y LibreTranslate puede ejecutarse en tu propio servidor. Los servicios en la nube son opcionales.",
        "bullets": [
          "AGPL-3.0 y gratuito; los servicios en la nube que añadas te facturan directamente.",
          "Funciona en Docker en amd64 y arm64, incluidas Raspberry Pi y Apple Silicon.",
          "Los servicios se prueban en un orden fijo, así que un respaldo en la nube puede recibir texto si falla el principal."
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
        "label": "Obtener Lingarr",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "Servicios de traducción",
        "anchor": "translation-services"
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
            "text": "Lingarr es un servicio de código abierto que traduce archivos de subtítulos de una biblioteca de películas y series con el traductor que configures."
          },
          {
            "type": "plain-terms",
            "text": "Lo conectas a tus carpetas multimedia o a Radarr y Sonarr, eliges un traductor y los idiomas de destino, y traduce los archivos de subtítulos."
          }
        ],
        "items": [
          "Opciones locales: un servicio LocalAI para Ollama o cualquier endpoint compatible con OpenAI, y un servidor LibreTranslate autoalojado.",
          "Opciones en la nube: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft y Yandex.",
          "Se instala con Docker en amd64 y arm64; la configuración por defecto usa una base de datos MySQL o MariaDB.",
          "La versión 1.5.0 salió el 20 de noviembre de 2026; la rama principal tiene commits del 5 de diciembre de 2026.",
          "También ofrece revisión de traducciones, traducción por lotes, una API REST y plugins."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Lingarr",
        "content": [
          "**Ejecuta la imagen de Docker `ghcr.io/lingarr-translate/lingarr:latest` con una base de datos, tus carpetas multimedia montadas en `/movies` y `/tv` y el puerto 9876, y abre la interfaz web.** La documentación ofrece un archivo Docker Compose con una base de datos MariaDB; también se admiten PostgreSQL y SQLite."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Lingarr en GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Guía de instalación](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "Elemento": "Servicios de traducción",
            "Enlace": "[Servicios de traducción](https://lingarr.com/translation-services/)"
          },
          {
            "Elemento": "API HTTP",
            "Enlace": "[Referencia de la API HTTP](https://lingarr.com/developers/http-api.html)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones de Lingarr](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "Hacen falta un terminal y Docker; el 22 de diciembre de 2026 no figuraba ningún instalador ni opción alojada."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Lingarr"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Lingarr": "1.5.0"
          },
          {
            "Atributo": "Última actualización",
            "Lingarr": "5 de diciembre de 2026 (rama principal)"
          },
          {
            "Atributo": "Licencia",
            "Lingarr": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Lingarr": "Docker en amd64 y arm64: Linux, Raspberry Pi, Apple Silicon"
          },
          {
            "Atributo": "Base de datos",
            "Lingarr": "MySQL o MariaDB por defecto; PostgreSQL, SQLite"
          },
          {
            "Atributo": "Traductores",
            "Lingarr": "Locales: Ollama, LocalAI, LibreTranslate; 11 servicios en la nube"
          },
          {
            "Atributo": "Precio",
            "Lingarr": "Gratis; los servicios en la nube se facturan aparte"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "Qué hace Lingarr",
        "content": [
          "**Lingarr traduce los archivos de subtítulos de tu biblioteca de películas y series con el servicio de traducción que elijas.** Se conecta a Radarr y Sonarr y, según la documentación, puede extraer subtítulos de texto incrustados en los vídeos antes de traducirlos.",
          "Los idiomas de origen y destino tienen un orden de prioridad. La traducción por lotes y la revisión están disponibles para los servicios de IA, y se documentan una API REST y una interfaz de plugins.",
          "La extracción de subtítulos descarga ffmpeg, unos 220 MB, salvo que lo copies tú mismo. Los subtítulos en imagen, como PGS, se omiten."
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "Servicios de traducción e IA local",
        "content": [
          "**La vía local usa Ollama o cualquier modelo o router compatible con OpenAI a través del servicio LocalAI, o un servidor LibreTranslate que alojes tú.** Para LocalAI introduces la URL completa del endpoint: una dirección que termina en `completions`, como `http://ollama:11434/v1/chat/completions`, usa el protocolo de chat compatible con OpenAI, y cualquier otra usa el protocolo generate.",
          "Los servicios en la nube reciben el texto de los subtítulos y requieren una cuenta con el proveedor, salvo Google, Bing, Microsoft y Yandex, que según la documentación no necesitan clave de API. DeepL no admite pt-BR.",
          "La revisión solo funciona con servicios de IA (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI y LocalAI). Vuelve a comprobar cada línea y reescribe el archivo de subtítulos; la documentación dice que Lingarr no conserva copia del texto anterior."
        ],
        "columns": [
          "Vía",
          "Servicios citados en la documentación"
        ],
        "rows": [
          {
            "Vía": "Modelo local",
            "Servicios citados en la documentación": "LocalAI (Ollama o compatible con OpenAI)"
          },
          {
            "Vía": "Traductor autoalojado",
            "Servicios citados en la documentación": "LibreTranslate"
          },
          {
            "Vía": "IA en la nube",
            "Servicios citados en la documentación": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            "Vía": "Traducción automática en la nube",
            "Servicios citados en la documentación": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Que el texto de los subtítulos salga de tu equipo depende de los servicios que añadas: un modelo local de Ollama o tu propio LibreTranslate lo mantiene en tu red, los servicios en la nube no.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "Los servicios se prueban en orden y el primero es el principal. Si un servicio en la nube figura como respaldo, el texto sale a internet cuando falla el principal, así que revisa el orden.",
          "El ejemplo de LibreTranslate de la documentación usa la dirección pública `https://libretranslate.com`; apunta la URL a tu propio servidor para una configuración totalmente local.",
          "La telemetría es opcional y está desactivada por defecto. Si se activa, Lingarr envía un informe como máximo cada siete días con un identificador de instalación aleatorio, según la documentación.",
          "La autenticación es un ajuste opcional (`AUTH_ENABLED`); actívala antes de hacer accesible la interfaz desde fuera de tu red.",
          "La extracción de subtítulos descarga ffmpeg de internet; sin acceso a internet, copia `ffmpeg` y `ffprobe` tú mismo en la carpeta configurada."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarr frente a alternativas",
        "content": [
          "Estas herramientas cubren partes del mismo terreno."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Lingarr",
            "Elígela si": "Quieres traducción automática de subtítulos para una biblioteca de Radarr o Sonarr, con traductores locales o en la nube a elegir",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Elígela si": "Quieres una API de traducción autoalojada para texto y archivos, que Lingarr también puede usar como traductor",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Elígela si": "Quieres editar y corregir archivos de subtítulos a mano en el escritorio",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-review)",
            "Elígela si": "Quieres un servidor de modelos local al que Lingarr pueda llamar para traducir",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Lingarr es gratuito?",
            "a": "Sí. Es de código abierto bajo AGPL-3.0 y no se encontró ningún plan de pago. Los servicios de traducción en la nube que conectes cobran según sus propias condiciones."
          },
          {
            "q": "¿Funciona con un modelo local?",
            "a": "Sí. Según la documentación, el servicio LocalAI funciona con Ollama o con cualquier otro modelo o router compatible con OpenAI, y LibreTranslate puede ejecutarse en tu propio servidor."
          },
          {
            "q": "¿Necesita GPU?",
            "a": "La documentación no indica ningún requisito de hardware para Lingarr en sí. Un modelo local, como uno servido por Ollama, tiene sus propias necesidades de memoria y GPU."
          },
          {
            "q": "¿Funciona con Radarr y Sonarr?",
            "a": "Sí. La documentación de configuración incluye ajustes de URL y clave de API de Radarr y Sonarr."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Lingarr encaja con quienes se autoalojan y tienen una biblioteca de películas y series, quieren traducir subtítulos automáticamente y prefieren mantener el texto en su red con Ollama o LibreTranslate.",
          "Las reservas: solo existe como imagen de Docker y necesita una base de datos, la vía local depende de un servidor de modelos aparte que debes ejecutar, los respaldos en la nube envían texto a internet y en el sitio de documentación no se encontró ninguna política de privacidad ni aviso legal el 22 de diciembre de 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, licencia y versiones.",
          "[Sitio de Lingarr](https://lingarr.com/) — inicio de la documentación.",
          "[Instalación](https://lingarr.com/getting-started/installation.html) — imágenes, Docker Compose y bases de datos.",
          "[Configuración](https://lingarr.com/getting-started/configuration.html) — variables de entorno y telemetría.",
          "[Servicios de IA](https://lingarr.com/translation-services/ai-services.html) — LocalAI, IA en la nube y revisión.",
          "[Traducción automática](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL y otros.",
          "[API HTTP](https://lingarr.com/developers/http-api.html) — referencia de la API REST."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LibreTranslate](/es/power-local-llm/libretranslate-review) — una API de traducción autoalojada.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un servidor de modelos local.",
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
    "heroImage": "/images/lingarr-review-hero-fr.webp",
    "title": "Lingarr : traduction de sous-titres auto-hébergée avec IA locale",
    "seoTitle": "Lingarr : sous-titres auto-hébergés avec IA locale, avis",
    "intro": "Lingarr est un service open source qui traduit les fichiers de sous-titres de votre bibliothèque de films et de séries. Il peut envoyer le texte à un modèle Ollama local ou à un serveur LibreTranslate auto-hébergé, ou à des services cloud comme DeepL et OpenAI. Cet avis couvre l’installation, ce qui reste en local, ce qui part en ligne et les alternatives.",
    "metaDescription": "Lingarr est un traducteur de sous-titres AGPL-3.0 pour Docker : modèle Ollama local ou LibreTranslate, ou API cloud, avec intégration Radarr et Sonarr.",
    "twitterDescription": "Avis sur Lingarr : traduction de sous-titres auto-hébergée avec Ollama, LibreTranslate ou services cloud. Sources vérifiées, non testé.",
    "audience": "Auto-hébergeurs qui gardent films et séries sur leur propre serveur, utilisent peut-être Radarr ou Sonarr et veulent traduire les sous-titres sans envoyer le texte à un service cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "avis lingarr",
      "lingarr docker",
      "traduire sous-titres ollama",
      "traducteur de sous-titres auto-hébergé",
      "lingarr libretranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lingarr est un service auto-hébergé qui traduit des fichiers de sous-titres ; que le texte reste sur votre réseau dépend du traducteur choisi.** Avec un modèle Ollama local ou LibreTranslate, il peut tourner sur votre propre matériel, alors que les services cloud de sa liste reçoivent le texte des sous-titres. Il s’installe avec Docker et se connecte à Radarr et Sonarr. Cet avis s’appuie sur le site, la documentation et le dépôt, pas sur des tests pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Lingarr peut-il traduire des sous-titres sans service cloud ?",
        "answer": "Oui, selon la documentation : son service LocalAI fonctionne avec Ollama ou tout point d’accès compatible OpenAI, et LibreTranslate peut tourner sur votre propre serveur. Les services cloud sont facultatifs.",
        "bullets": [
          "AGPL-3.0 et gratuit ; les services cloud ajoutés vous facturent directement.",
          "Fonctionne dans Docker sur amd64 et arm64, dont Raspberry Pi et Apple Silicon.",
          "Les services sont essayés dans un ordre fixe : un repli cloud peut donc recevoir du texte si le principal échoue."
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
        "label": "Obtenir Lingarr",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "Services de traduction",
        "anchor": "translation-services"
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
            "text": "Lingarr est un service open source qui traduit les fichiers de sous-titres d’une bibliothèque de films et de séries avec le traducteur que vous configurez."
          },
          {
            "type": "plain-terms",
            "text": "Vous le reliez à vos dossiers multimédias ou à Radarr et Sonarr, choisissez un traducteur et les langues cibles, et il traduit les fichiers de sous-titres."
          }
        ],
        "items": [
          "Options locales : un service LocalAI pour Ollama ou tout point d’accès compatible OpenAI, et un serveur LibreTranslate auto-hébergé.",
          "Options cloud : OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft et Yandex.",
          "S’installe avec Docker sur amd64 et arm64 ; la configuration par défaut utilise une base MySQL ou MariaDB.",
          "La version 1.5.0 est sortie le 20 novembre 2026 ; la branche principale contient des commits du 5 décembre 2026.",
          "Il propose aussi la relecture, la traduction par lots, une API REST et des plugins."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Lingarr",
        "content": [
          "**Lancez l’image Docker `ghcr.io/lingarr-translate/lingarr:latest` avec une base de données, vos dossiers multimédias montés sur `/movies` et `/tv` et le port 9876, puis ouvrez l’interface web.** La documentation fournit un fichier Docker Compose avec une base MariaDB ; PostgreSQL et SQLite sont aussi pris en charge."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Lingarr sur GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Guide d’installation](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "Élément": "Services de traduction",
            "Lien": "[Services de traduction](https://lingarr.com/translation-services/)"
          },
          {
            "Élément": "API HTTP",
            "Lien": "[Référence de l’API HTTP](https://lingarr.com/developers/http-api.html)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions de Lingarr](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "Un terminal et Docker sont nécessaires ; aucun installeur ni offre hébergée n’était indiqué le 22 décembre 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Lingarr"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Lingarr": "1.5.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Lingarr": "5 décembre 2026 (branche principale)"
          },
          {
            "Critère": "Licence",
            "Lingarr": "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "Lingarr": "Docker sur amd64 et arm64 : Linux, Raspberry Pi, Apple Silicon"
          },
          {
            "Critère": "Base de données",
            "Lingarr": "MySQL ou MariaDB par défaut ; PostgreSQL, SQLite"
          },
          {
            "Critère": "Traducteurs",
            "Lingarr": "Locaux : Ollama, LocalAI, LibreTranslate ; 11 services cloud"
          },
          {
            "Critère": "Prix",
            "Lingarr": "Gratuit ; les services cloud facturent à part"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "Ce que fait Lingarr",
        "content": [
          "**Lingarr traduit les fichiers de sous-titres de votre bibliothèque de films et de séries avec le service de traduction de votre choix.** Il se connecte à Radarr et Sonarr et peut, selon la documentation, extraire les sous-titres texte incrustés dans les vidéos avant de les traduire.",
          "Les langues source et cible ont un ordre de priorité. La traduction par lots et la relecture sont disponibles pour les services d’IA, et une API REST ainsi qu’une interface de plugins sont documentées.",
          "L’extraction de sous-titres télécharge ffmpeg, environ 220 Mo, sauf si vous le copiez vous-même. Les sous-titres en image, comme PGS, sont ignorés."
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "Services de traduction et IA locale",
        "content": [
          "**La voie locale utilise Ollama ou tout modèle ou routeur compatible OpenAI via le service LocalAI, ou un serveur LibreTranslate que vous hébergez.** Pour LocalAI, vous saisissez l’URL complète du point d’accès : une adresse se terminant par `completions`, comme `http://ollama:11434/v1/chat/completions`, utilise le protocole de chat compatible OpenAI, et toute autre adresse utilise le protocole generate.",
          "Les services cloud reçoivent le texte des sous-titres et exigent un compte chez le fournisseur, sauf Google, Bing, Microsoft et Yandex, qui n’ont pas besoin de clé d’API selon la documentation. DeepL ne prend pas en charge pt-BR.",
          "La relecture ne fonctionne qu’avec les services d’IA (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI et LocalAI). Elle revérifie chaque ligne et réécrit le fichier de sous-titres ; selon la documentation, Lingarr ne conserve aucune copie du texte précédent."
        ],
        "columns": [
          "Voie",
          "Services cités dans la documentation"
        ],
        "rows": [
          {
            "Voie": "Modèle local",
            "Services cités dans la documentation": "LocalAI (Ollama ou compatible OpenAI)"
          },
          {
            "Voie": "Traducteur auto-hébergé",
            "Services cités dans la documentation": "LibreTranslate"
          },
          {
            "Voie": "IA cloud",
            "Services cités dans la documentation": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            "Voie": "Traduction automatique cloud",
            "Services cités dans la documentation": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Que le texte des sous-titres quitte votre machine dépend des services que vous ajoutez : un modèle Ollama local ou votre propre LibreTranslate le garde sur votre réseau, les services cloud non.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Les services sont essayés dans l’ordre, le premier étant le principal. Si un service cloud figure en repli, le texte part en ligne dès que le principal échoue : vérifiez donc l’ordre.",
          "L’exemple LibreTranslate de la documentation utilise l’adresse publique `https://libretranslate.com` ; pointez l’URL vers votre propre serveur pour une configuration entièrement locale.",
          "La télémétrie est facultative et désactivée par défaut. Une fois activée, Lingarr envoie un rapport au plus tous les sept jours avec un identifiant d’installation aléatoire, selon la documentation.",
          "L’authentification est un réglage facultatif (`AUTH_ENABLED`) ; activez-la avant de rendre l’interface accessible depuis l’extérieur de votre réseau.",
          "L’extraction de sous-titres télécharge ffmpeg depuis Internet ; sans accès à Internet, copiez vous-même `ffmpeg` et `ffprobe` dans le dossier configuré."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarr face aux alternatives",
        "content": [
          "Ces outils couvrent des parties du même terrain."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Lingarr",
            "À choisir si": "Vous voulez une traduction automatique des sous-titres pour une bibliothèque Radarr ou Sonarr, avec le choix entre traducteurs locaux ou cloud",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "À choisir si": "Vous voulez une API de traduction auto-hébergée pour le texte et les fichiers, que Lingarr peut aussi utiliser comme traducteur",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "À choisir si": "Vous voulez modifier et corriger des fichiers de sous-titres à la main sur un ordinateur de bureau",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-review)",
            "À choisir si": "Vous voulez un serveur de modèles local que Lingarr peut appeler pour traduire",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Lingarr est-il gratuit ?",
            "a": "Oui. Il est open source sous AGPL-3.0 et aucune offre payante n’a été trouvée. Les services de traduction cloud que vous connectez facturent selon leurs propres conditions."
          },
          {
            "q": "Fonctionne-t-il avec un modèle local ?",
            "a": "Oui. Selon la documentation, le service LocalAI fonctionne avec Ollama ou tout autre modèle ou routeur compatible OpenAI, et LibreTranslate peut tourner sur votre propre serveur."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "La documentation n’indique aucune exigence matérielle pour Lingarr lui-même. Un modèle local, par exemple servi par Ollama, a ses propres besoins en mémoire et en GPU."
          },
          {
            "q": "Fonctionne-t-il avec Radarr et Sonarr ?",
            "a": "Oui. La documentation de configuration liste des réglages d’URL et de clé d’API pour Radarr et Sonarr."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Lingarr convient aux auto-hébergeurs qui ont une bibliothèque de films et de séries, veulent traduire les sous-titres automatiquement et préfèrent garder le texte sur leur réseau avec Ollama ou LibreTranslate.",
          "Les réserves : il n’existe que sous forme d’image Docker et exige une base de données, la voie locale dépend d’un serveur de modèles séparé à exécuter, les replis cloud envoient du texte en ligne, et aucune politique de confidentialité ni mention légale n’a été trouvée sur le site de documentation le 22 décembre 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, licence et versions.",
          "[Site de Lingarr](https://lingarr.com/) — accueil de la documentation.",
          "[Installation](https://lingarr.com/getting-started/installation.html) — images, Docker Compose et bases de données.",
          "[Configuration](https://lingarr.com/getting-started/configuration.html) — variables d’environnement et télémétrie.",
          "[Services d’IA](https://lingarr.com/translation-services/ai-services.html) — LocalAI, IA cloud et relecture.",
          "[Traduction automatique](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL et autres.",
          "[API HTTP](https://lingarr.com/developers/http-api.html) — référence de l’API REST."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur LibreTranslate](/fr/power-local-llm/libretranslate-review) — une API de traduction auto-hébergée.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un serveur de modèles local.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/lingarr-review-hero-ja.webp",
    "title": "Lingarrレビュー：ローカルAIも使えるセルフホスト型字幕翻訳",
    "seoTitle": "Lingarrレビュー：ローカルAI対応の字幕翻訳ツール",
    "intro": "Lingarrは、映画やドラマのライブラリにある字幕ファイルを翻訳するオープンソースのサービスです。テキストの送り先は、ローカルのOllamaモデルやセルフホストしたLibreTranslateサーバーのほか、DeepLやOpenAIなどのクラウドサービスも選べます。このレビューでは、導入方法、ローカルに残るものとオンラインに出るもの、比較対象を取り上げます。",
    "metaDescription": "LingarrはDocker向けのAGPL-3.0字幕翻訳ツールで、ローカルのOllamaモデルやLibreTranslate、またはクラウドAPIを使え、RadarrとSonarrにも連携します。",
    "twitterDescription": "Lingarrレビュー：Ollama、LibreTranslate、クラウドサービスを使えるセルフホスト型の字幕翻訳。資料を確認したもので、実機検証はしていません。",
    "audience": "映画やドラマを自分のサーバーに置き、RadarrやSonarrを使っている場合もあり、クラウドサービスにテキストを送らずに字幕を翻訳したいセルフホスト派向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "Lingarr レビュー",
      "Lingarr Docker",
      "字幕 翻訳 Ollama",
      "セルフホスト 字幕翻訳",
      "Lingarr LibreTranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lingarrは字幕ファイルを翻訳するセルフホスト型のサービスで、テキストが自分のネットワーク内に留まるかどうかは、選ぶ翻訳サービスで決まります。** ローカルのOllamaモデルやLibreTranslateなら自分のハードウェアで動かせますが、対応リストにあるクラウドサービスには字幕のテキストが送られます。Dockerで導入でき、RadarrとSonarrに接続します。このレビューは公式サイト、ドキュメント、リポジトリに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Lingarrはクラウドサービスなしで字幕を翻訳できますか。",
        "answer": "はい。ドキュメントによると、LocalAIサービスはOllamaやOpenAI互換のエンドポイントで動き、LibreTranslateも自分のサーバーで動かせます。クラウドサービスは任意です。",
        "bullets": [
          "AGPL-3.0で無料。追加したクラウドサービスの料金は各社から直接請求されます。",
          "Dockerでamd64とarm64（Raspberry PiやApple Siliconを含む）で動作します。",
          "サービスは決まった順に試されるため、主のサービスが失敗するとクラウドの代替にテキストが送られる場合があります。"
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
        "label": "Lingarrの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "翻訳サービス",
        "anchor": "translation-services"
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
            "text": "Lingarrは、映画とドラマのライブラリにある字幕ファイルを、設定した翻訳サービスで翻訳するオープンソースのサービスです。"
          },
          {
            "type": "plain-terms",
            "text": "メディアフォルダまたはRadarrとSonarrに接続し、翻訳サービスと翻訳先の言語を選ぶと、字幕ファイルを翻訳します。"
          }
        ],
        "items": [
          "ローカルの選択肢は、OllamaやOpenAI互換エンドポイント向けのLocalAIサービスと、セルフホストのLibreTranslateサーバーです。",
          "クラウドの選択肢は、OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI、DeepL、Google、Bing、Microsoft、Yandexです。",
          "Dockerでamd64とarm64に導入でき、標準の構成ではMySQLまたはMariaDBのデータベースを使います。",
          "バージョン1.5.0は2026年11月20日に公開され、メインブランチには2026年12月5日のコミットがあります。",
          "校正、バッチ翻訳、REST API、プラグインも備えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Lingarrの入手方法",
        "content": [
          "**データベース、`/movies` と `/tv` にマウントしたメディアフォルダ、ポート9876を指定してDockerイメージ `ghcr.io/lingarr-translate/lingarr:latest` を起動し、Webインターフェースを開きます。** ドキュメントにはMariaDBを使うDocker Composeファイルがあり、PostgreSQLとSQLiteにも対応しています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのLingarr](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[インストールガイド](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "項目": "翻訳サービス",
            "リンク": "[翻訳サービス](https://lingarr.com/translation-services/)"
          },
          {
            "項目": "HTTP API",
            "リンク": "[HTTP APIリファレンス](https://lingarr.com/developers/http-api.html)"
          },
          {
            "項目": "リリース",
            "リンク": "[Lingarrのリリース](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "ターミナルとDockerが必要で、2026年12月22日時点でインストーラーやホスト型の提供は掲載されていませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Lingarr"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Lingarr": "1.5.0"
          },
          {
            "項目": "最終更新",
            "Lingarr": "2026年12月5日（メインブランチ）"
          },
          {
            "項目": "ライセンス",
            "Lingarr": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "Lingarr": "Docker（amd64・arm64）：Linux、Raspberry Pi、Apple Silicon"
          },
          {
            "項目": "データベース",
            "Lingarr": "標準はMySQLまたはMariaDB。PostgreSQL、SQLiteも可"
          },
          {
            "項目": "翻訳サービス",
            "Lingarr": "ローカル：Ollama、LocalAI、LibreTranslate。クラウド11種"
          },
          {
            "項目": "料金",
            "Lingarr": "無料。クラウドサービスは別料金"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "Lingarrでできること",
        "content": [
          "**Lingarrは、映画とドラマのライブラリにある字幕ファイルを、選んだ翻訳サービスで翻訳します。** RadarrとSonarrに接続でき、ドキュメントによると、動画に埋め込まれたテキスト字幕を取り出してから翻訳することもできます。",
          "翻訳元と翻訳先の言語には優先順位を付けられます。たとえば英語を翻訳元、日本語を翻訳先に設定できます。AIサービスにはバッチ翻訳と校正があり、REST APIとプラグイン用のインターフェースも文書化されています。",
          "字幕の取り出しでは、ffmpeg（約220MB）がダウンロードされます。自分でコピーすることもできます。PGSのような画像字幕はスキップされます。"
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "翻訳サービスとローカルAI",
        "content": [
          "**ローカルで使う方法は、LocalAIサービス経由でOllamaやOpenAI互換のモデル・ルーターを使うか、自分でホストしたLibreTranslateサーバーを使うかです。** LocalAIでは完全なエンドポイントURLを入力します。`http://ollama:11434/v1/chat/completions` のように `completions` で終わるアドレスはOpenAI互換のチャットプロトコルを使い、それ以外のアドレスはgenerateプロトコルを使います。",
          "クラウドサービスには字幕のテキストが送られ、提供元のアカウントが必要です。ただしドキュメントによると、Google、Bing、Microsoft、YandexはAPIキーが不要です。DeepLはpt-BRに対応していません。",
          "校正はAIサービス（OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI、LocalAI）でのみ使えます。各行を再チェックして字幕ファイルを書き換え、ドキュメントによるとLingarrは以前のテキストのコピーを保持しません。"
        ],
        "columns": [
          "方法",
          "ドキュメントに記載のサービス"
        ],
        "rows": [
          {
            "方法": "ローカルモデル",
            "ドキュメントに記載のサービス": "LocalAI（Ollama／OpenAI互換）"
          },
          {
            "方法": "セルフホストの翻訳",
            "ドキュメントに記載のサービス": "LibreTranslate"
          },
          {
            "方法": "クラウドAI",
            "ドキュメントに記載のサービス": "OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI"
          },
          {
            "方法": "クラウド機械翻訳",
            "ドキュメントに記載のサービス": "DeepL、Google、Bing、Microsoft、Yandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**字幕のテキストが自分のマシンの外へ出るかどうかは、追加したサービスで決まります。ローカルのOllamaモデルや自前のLibreTranslateならネットワーク内に留まり、クラウドサービスはそうなりません。** PromptQuorumは通信内容を確認していません。"
        ],
        "items": [
          "サービスは順番に試され、先頭が主のサービスです。クラウドサービスを代替に入れていると、主のサービスが失敗するたびにテキストがオンラインへ送られるため、順序を確認してください。",
          "ドキュメントのLibreTranslateの例は公開アドレス `https://libretranslate.com` を使っています。完全にローカルで動かすには、URLを自分のサーバーに向けてください。",
          "テレメトリーはオプトインで、初期状態では無効です。有効にすると、ドキュメントによれば、ランダムなインストールIDを付けたレポートを最大7日に1回送信します。",
          "認証は任意の設定（`AUTH_ENABLED`）です。ネットワークの外から画面に到達できるようにする前に有効にしてください。",
          "字幕の取り出しではffmpegをインターネットからダウンロードします。インターネットに接続できない場合は、`ffmpeg` と `ffprobe` を設定したフォルダに自分でコピーしてください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarrと代替候補",
        "content": [
          "次のツールは、同じ領域の一部をカバーします。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Lingarr",
            "向いている場合": "RadarrやSonarrのライブラリ向けに字幕を自動翻訳し、ローカルとクラウドの翻訳サービスを選びたい",
            "料金": "無料"
          },
          {
            "ツール": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "向いている場合": "テキストとファイル向けのセルフホスト翻訳APIが欲しい（Lingarrの翻訳サービスとしても使える）",
            "料金": "無料"
          },
          {
            "ツール": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "向いている場合": "デスクトップで字幕ファイルを手作業で編集・修正したい",
            "料金": "無料"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "向いている場合": "Lingarrから翻訳のために呼び出せるローカルのモデルサーバーが欲しい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Lingarrは無料ですか。",
            "a": "はい。AGPL-3.0のオープンソースで、有料プランは見つかりませんでした。接続するクラウド翻訳サービスは、それぞれの条件で課金されます。"
          },
          {
            "q": "ローカルモデルで動きますか。",
            "a": "はい。ドキュメントによると、LocalAIサービスはOllamaやその他のOpenAI互換のモデル・ルーターで動き、LibreTranslateも自分のサーバーで動かせます。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "ドキュメントには、Lingarr自体のハードウェア要件の記載はありません。Ollamaで動かすようなローカルモデルには、それぞれメモリとGPUの要件があります。"
          },
          {
            "q": "RadarrとSonarrで使えますか。",
            "a": "はい。設定のドキュメントに、RadarrとSonarrのURLとAPIキーの設定項目が載っています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Lingarrは、映画とドラマのライブラリを持ち、字幕を自動で翻訳したい、OllamaやLibreTranslateでテキストを自分のネットワーク内に留めたいセルフホスト派に向いています。",
          "注意点は、Dockerでの提供のみでデータベースが必要なこと、ローカルでの利用には別途モデルサーバーを動かす必要があること、クラウドの代替を設定するとテキストがオンラインに送られること、そして2026年12月22日時点でドキュメントサイトにプライバシーポリシーや運営者情報が見つからなかったことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README、ライセンス、リリース。",
          "[Lingarr公式サイト](https://lingarr.com/) — ドキュメントのトップ。",
          "[インストール](https://lingarr.com/getting-started/installation.html) — イメージ、Docker Compose、データベース。",
          "[設定](https://lingarr.com/getting-started/configuration.html) — 環境変数とテレメトリー。",
          "[AIサービス](https://lingarr.com/translation-services/ai-services.html) — LocalAI、クラウドAI、校正。",
          "[機械翻訳](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate、DeepLなど。",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — REST APIのリファレンス。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — セルフホストの翻訳API。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — ローカルのモデルサーバー。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/lingarr-review-hero-zh.webp",
    "title": "Lingarr 评测：可用本地 AI 的自托管字幕翻译",
    "seoTitle": "Lingarr 评测：可用本地 AI 的自托管字幕翻译工具",
    "intro": "Lingarr 是开源服务，用来翻译你的电影和剧集库中的字幕文件。它可以把文本交给本地的 Ollama 模型或自托管的 LibreTranslate 服务器，也可以交给 DeepL、OpenAI 等云服务。本评测介绍安装方式、哪些内容留在本地、哪些会联网，以及可比较的同类工具。",
    "metaDescription": "Lingarr 是用 Docker 运行的 AGPL-3.0 字幕翻译工具：可用本地 Ollama 模型、LibreTranslate 或云端 API，并支持对接 Radarr 和 Sonarr。",
    "twitterDescription": "Lingarr 评测：可用 Ollama、LibreTranslate 或云服务的自托管字幕翻译。已核对公开资料，未做实机测试。",
    "audience": "把电影和剧集放在自己的服务器上、可能使用 Radarr 或 Sonarr，并希望翻译字幕时不把文本发给云服务的自托管用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "Lingarr 评测",
      "Lingarr Docker",
      "字幕翻译 Ollama",
      "自托管字幕翻译",
      "Lingarr LibreTranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lingarr 是自托管的字幕文件翻译服务，文本是否留在你的网络内，取决于你选择的翻译服务。** 使用本地 Ollama 模型或 LibreTranslate 时，它可以在你自己的硬件上运行，而其列表中的云服务会收到字幕文本。它用 Docker 安装，并可连接 Radarr 和 Sonarr。本评测依据官网、文档和代码仓库，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Lingarr 能不用云服务翻译字幕吗？",
        "answer": "能，据文档：其 LocalAI 服务可配合 Ollama 或任何兼容 OpenAI 的端点，LibreTranslate 也可以运行在你自己的服务器上。云服务是可选的。",
        "bullets": [
          "AGPL-3.0 且免费；你添加的云服务由其提供方直接向你收费。",
          "用 Docker 在 amd64 和 arm64 上运行，包括树莓派和 Apple Silicon。",
          "服务按固定顺序尝试，因此主服务失败时，云端备用服务可能收到文本。"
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
        "label": "获取 Lingarr",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "翻译服务",
        "anchor": "translation-services"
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
            "text": "Lingarr 是开源服务，用你配置的翻译服务来翻译电影和剧集库中的字幕文件。"
          },
          {
            "type": "plain-terms",
            "text": "把它连接到媒体文件夹或 Radarr 和 Sonarr，选择翻译服务和目标语言，它就会翻译字幕文件。"
          }
        ],
        "items": [
          "本地选项：面向 Ollama 或任何兼容 OpenAI 端点的 LocalAI 服务，以及自托管的 LibreTranslate 服务器。",
          "云端选项：OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI、DeepL、Google、Bing、Microsoft 和 Yandex。",
          "用 Docker 在 amd64 和 arm64 上安装；默认配置使用 MySQL 或 MariaDB 数据库。",
          "1.5.0 版于 2026年11月20日 发布；主分支有 2026年12月5日 的提交。",
          "还提供校对、批量翻译、REST API 和插件。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Lingarr",
        "content": [
          "**运行 Docker 镜像 `ghcr.io/lingarr-translate/lingarr:latest`，配上数据库、挂载到 `/movies` 和 `/tv` 的媒体文件夹以及 9876 端口，然后打开网页界面。** 文档提供了带 MariaDB 数据库的 Docker Compose 文件；也支持 PostgreSQL 和 SQLite。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Lingarr](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "项目": "快速入门",
            "链接": "[安装指南](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "项目": "翻译服务",
            "链接": "[翻译服务](https://lingarr.com/translation-services/)"
          },
          {
            "项目": "HTTP API",
            "链接": "[HTTP API 参考](https://lingarr.com/developers/http-api.html)"
          },
          {
            "项目": "发布页",
            "链接": "[Lingarr 发布页](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "需要终端和 Docker；2026年12月22日 时未列出安装程序或托管服务。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Lingarr"
        ],
        "rows": [
          {
            "项目": "版本",
            "Lingarr": "1.5.0"
          },
          {
            "项目": "最后更新",
            "Lingarr": "2026年12月5日（主分支）"
          },
          {
            "项目": "许可证",
            "Lingarr": "AGPL-3.0"
          },
          {
            "项目": "平台",
            "Lingarr": "Docker（amd64、arm64）：Linux、树莓派、Apple Silicon"
          },
          {
            "项目": "数据库",
            "Lingarr": "默认 MySQL 或 MariaDB；也支持 PostgreSQL、SQLite"
          },
          {
            "项目": "翻译服务",
            "Lingarr": "本地：Ollama、LocalAI、LibreTranslate；11 种云服务"
          },
          {
            "项目": "价格",
            "Lingarr": "免费；云服务另行计费"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "Lingarr 的功能",
        "content": [
          "**Lingarr 用你选择的翻译服务来翻译电影和剧集库中的字幕文件。** 它可连接 Radarr 和 Sonarr，据文档还能先提取视频中内嵌的文本字幕再翻译。",
          "源语言和目标语言有优先顺序。AI 服务支持批量翻译和校对，文档还介绍了 REST API 和插件接口。",
          "字幕提取会下载 ffmpeg，约 220 MB，除非你自己复制进去。PGS 等图像字幕会被跳过。"
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "翻译服务与本地 AI",
        "content": [
          "**本地方式是通过 LocalAI 服务使用 Ollama 或任何兼容 OpenAI 的模型或路由器，或使用你自己托管的 LibreTranslate 服务器。** 使用 LocalAI 时需要填写完整的端点 URL：以 `completions` 结尾的地址（例如 `http://ollama:11434/v1/chat/completions`）使用兼容 OpenAI 的聊天协议，其他地址使用 generate 协议。",
          "云服务会收到字幕文本，并需要在服务商处开通账户；据文档，Google、Bing、Microsoft 和 Yandex 不需要 API 密钥。DeepL 不支持 pt-BR。",
          "校对仅适用于 AI 服务（OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI 和 LocalAI）。它会逐行复查并重写字幕文件，据文档，Lingarr 不保留之前文本的副本。"
        ],
        "columns": [
          "方式",
          "文档中列出的服务"
        ],
        "rows": [
          {
            "方式": "本地模型",
            "文档中列出的服务": "LocalAI（Ollama 或兼容 OpenAI）"
          },
          {
            "方式": "自托管翻译",
            "文档中列出的服务": "LibreTranslate"
          },
          {
            "方式": "云端 AI",
            "文档中列出的服务": "OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI"
          },
          {
            "方式": "云端机器翻译",
            "文档中列出的服务": "DeepL、Google、Bing、Microsoft、Yandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**字幕文本是否离开你的机器，取决于你添加的服务：本地 Ollama 模型或你自己的 LibreTranslate 会把文本留在你的网络内，云服务则不会。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "服务按顺序尝试，第一个是主服务。如果列表中有云服务作为备用，主服务一旦失败，文本就会发往网上，因此请检查顺序。",
          "文档中的 LibreTranslate 示例使用公共地址 `https://libretranslate.com`；若要完全本地运行，请把 URL 指向你自己的服务器。",
          "遥测是可选加入的，默认关闭。据文档，启用后 Lingarr 最多每七天提交一次报告，并附带一个随机生成的安装标识。",
          "认证是一个可选设置（`AUTH_ENABLED`）；在让界面可从你的网络之外访问之前，请先启用。",
          "字幕提取会从互联网下载 ffmpeg；没有互联网时，请自行把 `ffmpeg` 和 `ffprobe` 复制到配置的文件夹。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarr 与同类工具对比",
        "content": [
          "这些工具覆盖相同领域的一部分。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Lingarr",
            "适合场景": "想为 Radarr 或 Sonarr 媒体库自动翻译字幕，并能在本地和云端翻译服务之间选择",
            "价格": "免费"
          },
          {
            "工具": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "适合场景": "想要用于文本和文件的自托管翻译 API（Lingarr 也能把它当作翻译服务）",
            "价格": "免费"
          },
          {
            "工具": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "适合场景": "想在桌面上手动编辑和修正字幕文件",
            "价格": "免费"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "适合场景": "想要一个 Lingarr 可以调用来翻译的本地模型服务器",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Lingarr 免费吗？",
            "a": "免费。它是 AGPL-3.0 开源软件，未发现付费套餐。你连接的云翻译服务按各自条款收费。"
          },
          {
            "q": "能配合本地模型使用吗？",
            "a": "能。据文档，LocalAI 服务可配合 Ollama 或其他兼容 OpenAI 的模型或路由器，LibreTranslate 也可以运行在你自己的服务器上。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "文档没有给出 Lingarr 本身的硬件要求。本地模型（例如由 Ollama 提供的模型）有各自的内存和 GPU 需求。"
          },
          {
            "q": "能配合 Radarr 和 Sonarr 使用吗？",
            "a": "能。配置文档列出了 Radarr 和 Sonarr 的 URL 与 API 密钥设置。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Lingarr 适合拥有电影和剧集库、想自动翻译字幕、并希望借助 Ollama 或 LibreTranslate 把文本留在自己网络内的自托管用户。",
          "需要注意的是：它只以 Docker 方式提供且需要数据库，本地方式依赖另行运行的模型服务器，云端备用服务会把文本发往网上，而且 2026年12月22日 在文档网站上没有找到隐私政策或运营方信息。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README、许可证和发布版本。",
          "[Lingarr 官网](https://lingarr.com/) — 文档首页。",
          "[安装](https://lingarr.com/getting-started/installation.html) — 镜像、Docker Compose 和数据库。",
          "[配置](https://lingarr.com/getting-started/configuration.html) — 环境变量和遥测。",
          "[AI 服务](https://lingarr.com/translation-services/ai-services.html) — LocalAI、云端 AI 和校对。",
          "[机器翻译](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate、DeepL 等。",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — REST API 参考。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LibreTranslate 点评](/zh/power-local-llm/libretranslate-review) — 自托管翻译 API。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 本地模型服务器。",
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
    "heroImage": "/images/lingarr-review-hero-pt.webp",
    "title": "Análise do Lingarr: tradução de legendas auto-hospedada com IA local",
    "seoTitle": "Análise do Lingarr: legendas auto-hospedadas e IA local",
    "intro": "O Lingarr é um serviço de código aberto que traduz arquivos de legendas da sua biblioteca de filmes e séries. Ele pode enviar o texto a um modelo local do Ollama ou a um servidor LibreTranslate auto-hospedado, ou a serviços na nuvem como DeepL e OpenAI. Esta análise cobre a instalação, o que fica local, o que vai para a internet e com o que compará-lo.",
    "metaDescription": "O Lingarr é um tradutor de legendas AGPL-3.0 para Docker: modelo local do Ollama, LibreTranslate ou APIs na nuvem, com integração ao Radarr e Sonarr.",
    "twitterDescription": "Análise do Lingarr: tradução de legendas auto-hospedada com Ollama, LibreTranslate ou serviços na nuvem. Fontes conferidas, sem testes próprios.",
    "audience": "Quem se auto-hospeda, guarda filmes e séries no próprio servidor, talvez use Radarr ou Sonarr e quer traduzir legendas sem enviar o texto a um serviço na nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "análise lingarr",
      "lingarr docker",
      "traduzir legendas ollama",
      "tradutor de legendas auto-hospedado",
      "lingarr libretranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Lingarr é um serviço auto-hospedado que traduz arquivos de legendas, e se o texto fica na sua rede depende do tradutor que você escolher.** Com um modelo local do Ollama ou o LibreTranslate ele pode rodar no seu próprio hardware, enquanto os serviços na nuvem da lista recebem o texto das legendas. Instala-se com Docker e se conecta ao Radarr e ao Sonarr. Esta análise se baseia no site, na documentação e no repositório, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Lingarr consegue traduzir legendas sem um serviço na nuvem?",
        "answer": "Sim, segundo a documentação: o serviço LocalAI funciona com o Ollama ou qualquer endpoint compatível com a OpenAI, e o LibreTranslate pode rodar no seu próprio servidor. Os serviços na nuvem são opcionais.",
        "bullets": [
          "AGPL-3.0 e gratuito; os serviços na nuvem que você adicionar cobram diretamente de você.",
          "Roda em Docker em amd64 e arm64, inclusive Raspberry Pi e Apple Silicon.",
          "Os serviços são tentados em ordem fixa, então um reserva na nuvem pode receber texto se o principal falhar."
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
        "label": "Obter o Lingarr",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "Serviços de tradução",
        "anchor": "translation-services"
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
            "text": "O Lingarr é um serviço de código aberto que traduz arquivos de legendas de uma biblioteca de filmes e séries com o tradutor que você configurar."
          },
          {
            "type": "plain-terms",
            "text": "Você o conecta às suas pastas de mídia ou ao Radarr e ao Sonarr, escolhe um tradutor e os idiomas de destino, e ele traduz os arquivos de legendas."
          }
        ],
        "items": [
          "Opções locais: um serviço LocalAI para o Ollama ou qualquer endpoint compatível com a OpenAI, e um servidor LibreTranslate auto-hospedado.",
          "Opções na nuvem: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft e Yandex.",
          "Instala-se com Docker em amd64 e arm64; a configuração padrão usa um banco de dados MySQL ou MariaDB.",
          "A versão 1.5.0 saiu em 20 de novembro de 2026; o branch principal tem commits de 5 de dezembro de 2026.",
          "Também oferece revisão, tradução em lote, uma API REST e plugins."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Lingarr",
        "content": [
          "**Execute a imagem Docker `ghcr.io/lingarr-translate/lingarr:latest` com um banco de dados, suas pastas de mídia montadas em `/movies` e `/tv` e a porta 9876, e abra a interface web.** A documentação traz um arquivo Docker Compose com um banco MariaDB; PostgreSQL e SQLite também são aceitos."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Lingarr no GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Guia de instalação](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "Item": "Serviços de tradução",
            "Link": "[Serviços de tradução](https://lingarr.com/translation-services/)"
          },
          {
            "Item": "API HTTP",
            "Link": "[Referência da API HTTP](https://lingarr.com/developers/http-api.html)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões do Lingarr](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "São necessários um terminal e o Docker; em 22 de dezembro de 2026 não havia instalador nem opção hospedada listados."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Lingarr"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Lingarr": "1.5.0"
          },
          {
            "Atributo": "Última atualização",
            "Lingarr": "5 de dezembro de 2026 (branch principal)"
          },
          {
            "Atributo": "Licença",
            "Lingarr": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Lingarr": "Docker em amd64 e arm64: Linux, Raspberry Pi, Apple Silicon"
          },
          {
            "Atributo": "Banco de dados",
            "Lingarr": "MySQL ou MariaDB por padrão; PostgreSQL, SQLite"
          },
          {
            "Atributo": "Tradutores",
            "Lingarr": "Locais: Ollama, LocalAI, LibreTranslate; 11 serviços na nuvem"
          },
          {
            "Atributo": "Preço",
            "Lingarr": "Grátis; os serviços na nuvem cobram à parte"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "O que o Lingarr faz",
        "content": [
          "**O Lingarr traduz os arquivos de legendas da sua biblioteca de filmes e séries com o serviço de tradução que você escolher.** Ele se conecta ao Radarr e ao Sonarr e, segundo a documentação, pode extrair legendas de texto embutidas nos vídeos antes de traduzi-las.",
          "Os idiomas de origem e de destino têm uma ordem de prioridade. A tradução em lote e a revisão estão disponíveis para os serviços de IA, e uma API REST e uma interface de plugins estão documentadas.",
          "A extração de legendas baixa o ffmpeg, cerca de 220 MB, a menos que você o copie manualmente. Legendas em imagem, como PGS, são ignoradas."
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "Serviços de tradução e IA local",
        "content": [
          "**O caminho local usa o Ollama ou qualquer modelo ou roteador compatível com a OpenAI pelo serviço LocalAI, ou um servidor LibreTranslate que você hospeda.** No LocalAI você informa a URL completa do endpoint: um endereço terminado em `completions`, como `http://ollama:11434/v1/chat/completions`, usa o protocolo de chat compatível com a OpenAI, e qualquer outro usa o protocolo generate.",
          "Os serviços na nuvem recebem o texto das legendas e exigem uma conta no provedor, exceto Google, Bing, Microsoft e Yandex, que não precisam de chave de API segundo a documentação. O DeepL não oferece suporte a pt-BR.",
          "A revisão só funciona com serviços de IA (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI e LocalAI). Ela reconfere cada linha e reescreve o arquivo de legendas; a documentação diz que o Lingarr não guarda cópia do texto anterior."
        ],
        "columns": [
          "Caminho",
          "Serviços citados na documentação"
        ],
        "rows": [
          {
            "Caminho": "Modelo local",
            "Serviços citados na documentação": "LocalAI (Ollama ou compatível com a OpenAI)"
          },
          {
            "Caminho": "Tradutor auto-hospedado",
            "Serviços citados na documentação": "LibreTranslate"
          },
          {
            "Caminho": "IA na nuvem",
            "Serviços citados na documentação": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            "Caminho": "Tradução automática na nuvem",
            "Serviços citados na documentação": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Se o texto das legendas sai da sua máquina depende dos serviços que você adicionar: um modelo local do Ollama ou o seu próprio LibreTranslate o mantém na sua rede, os serviços na nuvem não.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "Os serviços são tentados em ordem, e o primeiro é o principal. Se um serviço na nuvem estiver como reserva, o texto vai para a internet sempre que o principal falhar; por isso, confira a ordem.",
          "O exemplo do LibreTranslate na documentação usa o endereço público `https://libretranslate.com`; aponte a URL para o seu próprio servidor para uma configuração totalmente local.",
          "A telemetria é opcional e vem desligada por padrão. Quando ativada, o Lingarr envia um relatório no máximo a cada sete dias com um identificador de instalação aleatório, segundo a documentação.",
          "A autenticação é uma configuração opcional (`AUTH_ENABLED`); ative-a antes de tornar a interface acessível de fora da sua rede.",
          "A extração de legendas baixa o ffmpeg da internet; sem acesso à internet, copie você mesmo `ffmpeg` e `ffprobe` para a pasta configurada."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarr e alternativas",
        "content": [
          "Estas ferramentas cobrem partes do mesmo terreno."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Lingarr",
            "Escolha se": "Você quer tradução automática de legendas para uma biblioteca do Radarr ou do Sonarr, com tradutores locais ou na nuvem à escolha",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Escolha se": "Você quer uma API de tradução auto-hospedada para texto e arquivos, que o Lingarr também pode usar como tradutor",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Escolha se": "Você quer editar e corrigir arquivos de legendas manualmente no desktop",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Escolha se": "Você quer um servidor de modelos local que o Lingarr possa chamar para traduzir",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Lingarr é gratuito?",
            "a": "Sim. É de código aberto sob a AGPL-3.0 e nenhum plano pago foi encontrado. Os serviços de tradução na nuvem que você conectar cobram segundo os próprios termos."
          },
          {
            "q": "Funciona com um modelo local?",
            "a": "Sim. Segundo a documentação, o serviço LocalAI funciona com o Ollama ou qualquer outro modelo ou roteador compatível com a OpenAI, e o LibreTranslate pode rodar no seu próprio servidor."
          },
          {
            "q": "Precisa de GPU?",
            "a": "A documentação não indica requisito de hardware para o Lingarr em si. Um modelo local, como um servido pelo Ollama, tem suas próprias necessidades de memória e GPU."
          },
          {
            "q": "Funciona com o Radarr e o Sonarr?",
            "a": "Sim. A documentação de configuração lista ajustes de URL e chave de API do Radarr e do Sonarr."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Lingarr serve para quem se auto-hospeda, tem uma biblioteca de filmes e séries, quer traduzir legendas automaticamente e prefere manter o texto na própria rede com o Ollama ou o LibreTranslate.",
          "As ressalvas: só existe como imagem Docker e exige um banco de dados, o caminho local depende de um servidor de modelos separado que você precisa rodar, reservas na nuvem enviam texto à internet e, em 22 de dezembro de 2026, o site de documentação não trazia política de privacidade nem dados do responsável."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, licença e versões.",
          "[Site do Lingarr](https://lingarr.com/) — página inicial da documentação.",
          "[Instalação](https://lingarr.com/getting-started/installation.html) — imagens, Docker Compose e bancos de dados.",
          "[Configuração](https://lingarr.com/getting-started/configuration.html) — variáveis de ambiente e telemetria.",
          "[Serviços de IA](https://lingarr.com/translation-services/ai-services.html) — LocalAI, IA na nuvem e revisão.",
          "[Tradução automática](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL e outros.",
          "[API HTTP](https://lingarr.com/developers/http-api.html) — referência da API REST."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — uma API de tradução auto-hospedada.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um servidor de modelos local.",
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
    "heroImage": "/images/lingarr-review-hero-ar.webp",
    "title": "مراجعة Lingarr: ترجمة ترجمات نصية ذاتية الاستضافة بذكاء محلي",
    "seoTitle": "مراجعة Lingarr: ترجمة الترجمات النصية بذكاء محلي",
    "intro": "Lingarr خدمة مفتوحة المصدر تترجم ملفات الترجمات النصية لمكتبة أفلامك ومسلسلاتك. يمكنها إرسال النص إلى نموذج Ollama محلي أو إلى خادم LibreTranslate مستضاف ذاتيًا، أو إلى خدمات سحابية مثل DeepL وOpenAI. تتناول هذه المراجعة التثبيت وما يبقى محليًا وما يخرج إلى الإنترنت وما يمكن مقارنته به.",
    "metaDescription": "Lingarr مترجم ترجمات نصية بترخيص AGPL-3.0 لـ Docker: استخدم نموذج Ollama محليًا أو LibreTranslate أو واجهات سحابية، مع تكامل مع Radarr وSonarr.",
    "twitterDescription": "مراجعة Lingarr: ترجمة ترجمات نصية ذاتية الاستضافة مع Ollama أو LibreTranslate أو خدمات سحابية. راجعنا المصادر ولم نجرّبه عمليًا.",
    "audience": "للمستضيفين الذاتيين الذين يحتفظون بأفلامهم ومسلسلاتهم على خادمهم، وربما يستخدمون Radarr أو Sonarr، ويريدون ترجمة الترجمات النصية دون إرسال النص إلى خدمة سحابية.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "مراجعة lingarr",
      "lingarr docker",
      "ترجمة الترجمات النصية ollama",
      "مترجم ترجمات ذاتي الاستضافة",
      "lingarr libretranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lingarr خدمة ذاتية الاستضافة تترجم ملفات الترجمات النصية، وبقاء النص داخل شبكتك يتوقف على المترجم الذي تختاره.** مع نموذج Ollama محلي أو LibreTranslate يمكنها العمل على عتادك الخاص، بينما تتلقى الخدمات السحابية في قائمتها نص الترجمة. تُثبَّت عبر Docker وتتصل بـ Radarr وSonarr. تستند هذه المراجعة إلى الموقع والتوثيق والمستودع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Lingarr ترجمة الترجمات النصية دون خدمة سحابية؟",
        "answer": "نعم، بحسب التوثيق: تعمل خدمة LocalAI مع Ollama أو أي نقطة وصول متوافقة مع OpenAI، ويمكن تشغيل LibreTranslate على خادمك الخاص. والخدمات السحابية اختيارية.",
        "bullets": [
          "AGPL-3.0 ومجاني؛ والخدمات السحابية التي تضيفها تحاسبك مباشرة.",
          "يعمل في Docker على amd64 وarm64 بما فيها Raspberry Pi وApple Silicon.",
          "تُجرَّب الخدمات بترتيب ثابت، فقد تتلقى خدمة سحابية احتياطية النص إذا فشلت الخدمة الأساسية."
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
        "label": "الحصول على Lingarr",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "خدمات الترجمة",
        "anchor": "translation-services"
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
            "text": "Lingarr خدمة مفتوحة المصدر تترجم ملفات الترجمات النصية لمكتبة أفلام ومسلسلات بالمترجم الذي تضبطه."
          },
          {
            "type": "plain-terms",
            "text": "تربطه بمجلدات الوسائط أو بـ Radarr وSonarr، وتختار مترجمًا ولغات هدف، فيترجم ملفات الترجمات."
          }
        ],
        "items": [
          "خيارات محلية: خدمة LocalAI لـ Ollama أو أي نقطة وصول متوافقة مع OpenAI، وخادم LibreTranslate مستضاف ذاتيًا.",
          "خيارات سحابية: OpenAI وAnthropic وGemini وDeepSeek وMistral وxAI وDeepL وGoogle وBing وMicrosoft وYandex.",
          "يُثبَّت عبر Docker على amd64 وarm64؛ ويستخدم الإعداد الافتراضي قاعدة بيانات MySQL أو MariaDB.",
          "صدر الإصدار 1.5.0 في 20 نوفمبر 2026؛ وللفرع الرئيسي إيداعات من 5 ديسمبر 2026.",
          "ويوفّر أيضًا التدقيق والترجمة على دفعات وواجهة REST API وإضافات."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيف تحصل على Lingarr",
        "content": [
          "**شغّل صورة Docker المسماة `ghcr.io/lingarr-translate/lingarr:latest` مع قاعدة بيانات ومجلدات الوسائط المركَّبة على `/movies` و`/tv` والمنفذ 9876، ثم افتح الواجهة.** يقدّم التوثيق ملف Docker Compose بقاعدة بيانات MariaDB؛ كما يُدعم PostgreSQL وSQLite."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Lingarr على GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[دليل التثبيت](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "البند": "خدمات الترجمة",
            "الرابط": "[خدمات الترجمة](https://lingarr.com/translation-services/)"
          },
          {
            "البند": "HTTP API",
            "الرابط": "[مرجع HTTP API](https://lingarr.com/developers/http-api.html)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات Lingarr](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "يلزم طرفية وDocker؛ ولم يُدرج مثبّت أو خيار مستضاف في 22 ديسمبر 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Lingarr"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Lingarr": "1.5.0"
          },
          {
            "البند": "آخر تحديث",
            "Lingarr": "5 ديسمبر 2026 (الفرع الرئيسي)"
          },
          {
            "البند": "الرخصة",
            "Lingarr": "AGPL-3.0"
          },
          {
            "البند": "المنصة",
            "Lingarr": "Docker على amd64 وarm64: Linux وRaspberry Pi وApple Silicon"
          },
          {
            "البند": "قاعدة البيانات",
            "Lingarr": "MySQL أو MariaDB افتراضيًا؛ PostgreSQL وSQLite"
          },
          {
            "البند": "المترجمون",
            "Lingarr": "محليًا: Ollama وLocalAI وLibreTranslate؛ و11 خدمة سحابية"
          },
          {
            "البند": "السعر",
            "Lingarr": "مجاني؛ والخدمات السحابية تحاسب بشكل منفصل"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "ما يفعله Lingarr",
        "content": [
          "**يترجم Lingarr ملفات الترجمات النصية لمكتبة أفلامك ومسلسلاتك بخدمة الترجمة التي تختارها.** يتصل بـ Radarr وSonarr، ويمكنه بحسب التوثيق استخراج الترجمات النصية المضمَّنة في الفيديو قبل ترجمتها.",
          "للغات المصدر والهدف ترتيب أولوية. والترجمة على دفعات والتدقيق متاحان لخدمات الذكاء الاصطناعي، كما تُوثَّق واجهة REST API وواجهة للإضافات.",
          "يحمّل استخراج الترجمات ffmpeg بحجم نحو 220 MB ما لم تنسخه بنفسك. وتُتجاهل الترجمات الصورية مثل PGS."
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "خدمات الترجمة والذكاء المحلي",
        "content": [
          "**المسار المحلي يستخدم Ollama أو أي نموذج أو موجِّه متوافق مع OpenAI عبر خدمة LocalAI، أو خادم LibreTranslate تستضيفه بنفسك.** في LocalAI تُدخل عنوان نقطة الوصول كاملًا: العنوان المنتهي بـ `completions` مثل `http://ollama:11434/v1/chat/completions` يستخدم بروتوكول الدردشة المتوافق مع OpenAI، وأي عنوان آخر يستخدم بروتوكول generate.",
          "تتلقى الخدمات السحابية نص الترجمة وتتطلب حسابًا لدى المزوّد، عدا Google وBing وMicrosoft وYandex التي لا تحتاج مفتاح API بحسب التوثيق. ولا يدعم DeepL اللغة pt-BR.",
          "لا يعمل التدقيق إلا مع خدمات الذكاء الاصطناعي (OpenAI وAnthropic وGemini وDeepSeek وMistral وxAI وLocalAI). يعيد فحص كل سطر ويعيد كتابة ملف الترجمة، ويقول التوثيق إن Lingarr لا يحتفظ بنسخة من النص السابق."
        ],
        "columns": [
          "المسار",
          "الخدمات المذكورة في التوثيق"
        ],
        "rows": [
          {
            "المسار": "نموذج محلي",
            "الخدمات المذكورة في التوثيق": "LocalAI (Ollama أو متوافق مع OpenAI)"
          },
          {
            "المسار": "مترجم مستضاف ذاتيًا",
            "الخدمات المذكورة في التوثيق": "LibreTranslate"
          },
          {
            "المسار": "ذكاء اصطناعي سحابي",
            "الخدمات المذكورة في التوثيق": "OpenAI وAnthropic وGemini وDeepSeek وMistral وxAI"
          },
          {
            "المسار": "ترجمة آلية سحابية",
            "الخدمات المذكورة في التوثيق": "DeepL وGoogle وBing وMicrosoft وYandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**خروج نص الترجمة من جهازك يتوقف على الخدمات التي تضيفها: نموذج Ollama محلي أو LibreTranslate خاص بك يُبقيه داخل شبكتك، أما الخدمات السحابية فلا.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تُجرَّب الخدمات بالترتيب، والأولى هي الأساسية. إذا كانت خدمة سحابية احتياطية في القائمة فسيخرج النص إلى الإنترنت كلما فشلت الأساسية، فتحقق من الترتيب.",
          "يستخدم مثال LibreTranslate في التوثيق العنوان العام `https://libretranslate.com`؛ وجّه العنوان إلى خادمك الخاص لإعداد محلي بالكامل.",
          "القياس عن بُعد اختياري ومعطَّل افتراضيًا. وعند تفعيله يرسل Lingarr تقريرًا مرة كل سبعة أيام كحد أقصى مع معرّف تثبيت عشوائي بحسب التوثيق.",
          "المصادقة إعداد اختياري (`AUTH_ENABLED`)؛ فعّلها قبل جعل الواجهة متاحة من خارج شبكتك.",
          "يحمّل استخراج الترجمات ffmpeg من الإنترنت؛ ودون اتصال بالإنترنت انسخ `ffmpeg` و`ffprobe` بنفسك إلى المجلد المُعدّ."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarr مقابل البدائل",
        "content": [
          "تغطي هذه الأدوات أجزاء من المجال نفسه."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Lingarr",
            "اخترها إذا": "تريد ترجمة تلقائية للترجمات النصية لمكتبة Radarr أو Sonarr مع اختيار مترجمين محليين أو سحابيين",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "اخترها إذا": "تريد واجهة ترجمة مستضافة ذاتيًا للنصوص والملفات، ويمكن لـ Lingarr استخدامها مترجمًا أيضًا",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "اخترها إذا": "تريد تحرير ملفات الترجمات النصية وتصحيحها يدويًا على سطح المكتب",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "اخترها إذا": "تريد خادم نماذج محليًا يستطيع Lingarr استدعاءه للترجمة",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Lingarr مجاني؟",
            "a": "نعم. هو مفتوح المصدر بترخيص AGPL-3.0 ولم نجد خطة مدفوعة. وتحاسبك خدمات الترجمة السحابية التي تربطها وفق شروطها."
          },
          {
            "q": "هل يعمل مع نموذج محلي؟",
            "a": "نعم. بحسب التوثيق تعمل خدمة LocalAI مع Ollama أو أي نموذج أو موجِّه آخر متوافق مع OpenAI، ويمكن تشغيل LibreTranslate على خادمك الخاص."
          },
          {
            "q": "هل يحتاج إلى GPU؟",
            "a": "لا يذكر التوثيق متطلبات عتاد لـ Lingarr نفسه. أما النموذج المحلي، مثل نموذج يقدّمه Ollama، فله احتياجاته الخاصة من الذاكرة وGPU."
          },
          {
            "q": "هل يعمل مع Radarr وSonarr؟",
            "a": "نعم. يسرد توثيق الإعدادات خيارات عنوان URL ومفتاح API لـ Radarr وSonarr."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Lingarr المستضيفين الذاتيين الذين لديهم مكتبة أفلام ومسلسلات ويريدون ترجمة الترجمات النصية تلقائيًا ويفضّلون إبقاء النص داخل شبكتهم عبر Ollama أو LibreTranslate.",
          "التحفظات: يتوفر عبر Docker فقط ويحتاج قاعدة بيانات، والمسار المحلي يعتمد على خادم نماذج منفصل عليك تشغيله، والخدمات السحابية الاحتياطية ترسل النص إلى الإنترنت، ولم نجد على موقع التوثيق سياسة خصوصية أو بيانات عن الجهة المسؤولة في 22 ديسمبر 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README والترخيص والإصدارات.",
          "[موقع Lingarr](https://lingarr.com/) — الصفحة الرئيسية للتوثيق.",
          "[التثبيت](https://lingarr.com/getting-started/installation.html) — الصور وDocker Compose وقواعد البيانات.",
          "[الإعدادات](https://lingarr.com/getting-started/configuration.html) — متغيرات البيئة والقياس عن بُعد.",
          "[خدمات الذكاء الاصطناعي](https://lingarr.com/translation-services/ai-services.html) — LocalAI والذكاء السحابي والتدقيق.",
          "[الترجمة الآلية](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate وDeepL وغيرهما.",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — مرجع REST API."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — واجهة ترجمة مستضافة ذاتيًا.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم نماذج محلي.",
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
    "heroImage": "/images/lingarr-review-hero-ko.webp",
    "title": "Lingarr 리뷰: 로컬 AI도 쓸 수 있는 셀프 호스팅 자막 번역",
    "seoTitle": "Lingarr 리뷰: 로컬 AI 지원 자막 번역 도구",
    "intro": "Lingarr는 영화와 드라마 라이브러리의 자막 파일을 번역하는 오픈소스 서비스입니다. 텍스트를 로컬 Ollama 모델이나 직접 호스팅한 LibreTranslate 서버로 보낼 수 있고, DeepL이나 OpenAI 같은 클라우드 서비스로도 보낼 수 있습니다. 이 리뷰에서는 설치 방법, 로컬에 남는 것과 온라인으로 나가는 것, 비교 대상을 다룹니다.",
    "metaDescription": "Lingarr는 Docker용 AGPL-3.0 자막 번역 도구로, 로컬 Ollama 모델이나 LibreTranslate 또는 클라우드 API를 쓰며 Radarr·Sonarr와 연동됩니다.",
    "twitterDescription": "Lingarr 리뷰: Ollama, LibreTranslate, 클라우드 서비스를 쓸 수 있는 셀프 호스팅 자막 번역. 자료를 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "영화와 드라마를 자기 서버에 두고, Radarr나 Sonarr를 쓰기도 하며, 클라우드 서비스에 텍스트를 보내지 않고 자막을 번역하려는 셀프 호스팅 사용자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lingarr review",
    "targetKeywords": [
      "Lingarr 리뷰",
      "Lingarr Docker",
      "자막 번역 Ollama",
      "셀프 호스팅 자막 번역",
      "Lingarr LibreTranslate"
    ],
    "current_models_mentioned": [
      "Ollama",
      "LibreTranslate"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lingarr는 자막 파일을 번역하는 셀프 호스팅 서비스이며, 텍스트가 내 네트워크에 남는지는 선택한 번역 서비스에 달려 있습니다.** 로컬 Ollama 모델이나 LibreTranslate를 쓰면 자기 하드웨어에서 실행할 수 있지만, 목록에 있는 클라우드 서비스는 자막 텍스트를 받습니다. Docker로 설치하며 Radarr와 Sonarr에 연결됩니다. 이 리뷰는 공식 사이트, 문서, 저장소를 바탕으로 하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Lingarr는 클라우드 서비스 없이 자막을 번역할 수 있나요?",
        "answer": "네. 문서에 따르면 LocalAI 서비스는 Ollama나 OpenAI 호환 엔드포인트와 함께 동작하고, LibreTranslate도 내 서버에서 실행할 수 있습니다. 클라우드 서비스는 선택 사항입니다.",
        "bullets": [
          "AGPL-3.0이며 무료입니다. 추가한 클라우드 서비스는 해당 업체가 직접 요금을 청구합니다.",
          "Docker로 Raspberry Pi와 Apple Silicon을 포함한 amd64와 arm64에서 실행됩니다.",
          "서비스는 정해진 순서대로 시도되므로, 기본 서비스가 실패하면 클라우드 대체 서비스가 텍스트를 받을 수 있습니다."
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
        "label": "Lingarr 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-lingarr"
      },
      {
        "label": "번역 서비스",
        "anchor": "translation-services"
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
            "text": "Lingarr는 영화와 드라마 라이브러리의 자막 파일을 설정한 번역 서비스로 번역하는 오픈소스 서비스입니다."
          },
          {
            "type": "plain-terms",
            "text": "미디어 폴더나 Radarr·Sonarr에 연결하고 번역 서비스와 대상 언어를 고르면 자막 파일을 번역합니다."
          }
        ],
        "items": [
          "로컬 옵션은 Ollama나 OpenAI 호환 엔드포인트용 LocalAI 서비스와 직접 호스팅하는 LibreTranslate 서버입니다.",
          "클라우드 옵션은 OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft, Yandex입니다.",
          "Docker로 amd64와 arm64에 설치하며, 기본 구성은 MySQL 또는 MariaDB 데이터베이스를 씁니다.",
          "버전 1.5.0은 2026년 11월 20일에 나왔고, 메인 브랜치에는 2026년 12월 5일의 커밋이 있습니다.",
          "교정, 일괄 번역, REST API, 플러그인도 제공합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Lingarr 설치 방법",
        "content": [
          "**데이터베이스, `/movies`와 `/tv`에 마운트한 미디어 폴더, 9876 포트를 지정해 Docker 이미지 `ghcr.io/lingarr-translate/lingarr:latest`를 실행한 뒤 웹 인터페이스를 엽니다.** 문서에는 MariaDB 데이터베이스를 쓰는 Docker Compose 파일이 있으며 PostgreSQL과 SQLite도 지원합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[lingarr.com](https://lingarr.com/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Lingarr](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[설치 가이드](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "항목": "번역 서비스",
            "링크": "[번역 서비스](https://lingarr.com/translation-services/)"
          },
          {
            "항목": "HTTP API",
            "링크": "[HTTP API 레퍼런스](https://lingarr.com/developers/http-api.html)"
          },
          {
            "항목": "릴리스",
            "링크": "[Lingarr 릴리스](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        "note": "터미널과 Docker가 필요하며, 2026년 12월 22일 기준으로 설치 프로그램이나 호스팅 옵션은 나와 있지 않았습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Lingarr"
        ],
        "rows": [
          {
            "항목": "버전",
            "Lingarr": "1.5.0"
          },
          {
            "항목": "최근 업데이트",
            "Lingarr": "2026년 12월 5일 (메인 브랜치)"
          },
          {
            "항목": "라이선스",
            "Lingarr": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "Lingarr": "Docker(amd64·arm64): Linux, Raspberry Pi, Apple Silicon"
          },
          {
            "항목": "데이터베이스",
            "Lingarr": "기본 MySQL 또는 MariaDB, PostgreSQL·SQLite 지원"
          },
          {
            "항목": "번역 서비스",
            "Lingarr": "로컬: Ollama, LocalAI, LibreTranslate, 클라우드 11종"
          },
          {
            "항목": "가격",
            "Lingarr": "무료, 클라우드 서비스는 별도 요금"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lingarr",
        "title": "Lingarr가 하는 일",
        "content": [
          "**Lingarr는 영화와 드라마 라이브러리의 자막 파일을 내가 고른 번역 서비스로 번역합니다.** Radarr와 Sonarr에 연결되며, 문서에 따르면 동영상에 내장된 텍스트 자막을 먼저 추출한 뒤 번역할 수도 있습니다.",
          "원본 언어와 대상 언어에는 우선순위를 정할 수 있습니다. 예를 들어 영어를 원본 언어로, 한국어를 대상 언어로 설정할 수 있습니다. AI 서비스에서는 일괄 번역과 교정을 쓸 수 있고, REST API와 플러그인 인터페이스도 문서화되어 있습니다.",
          "자막 추출은 ffmpeg(약 220MB)를 내려받으며, 직접 복사해 넣을 수도 있습니다. PGS 같은 이미지 자막은 건너뜁니다."
        ]
      },
      "details": {
        "id": "translation-services",
        "title": "번역 서비스와 로컬 AI",
        "content": [
          "**로컬 방식은 LocalAI 서비스를 통해 Ollama나 OpenAI 호환 모델·라우터를 쓰거나, 직접 호스팅하는 LibreTranslate 서버를 쓰는 것입니다.** LocalAI에서는 엔드포인트 전체 URL을 입력합니다. `http://ollama:11434/v1/chat/completions`처럼 `completions`로 끝나는 주소는 OpenAI 호환 채팅 프로토콜을 쓰고, 그 밖의 주소는 generate 프로토콜을 씁니다.",
          "클라우드 서비스는 자막 텍스트를 받으며 제공업체의 계정이 필요합니다. 다만 문서에 따르면 Google, Bing, Microsoft, Yandex는 API 키가 필요 없습니다. DeepL은 pt-BR을 지원하지 않습니다.",
          "교정은 AI 서비스(OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, LocalAI)에서만 됩니다. 각 줄을 다시 확인해 자막 파일을 덮어쓰며, 문서에 따르면 Lingarr는 이전 텍스트의 사본을 남기지 않습니다."
        ],
        "columns": [
          "방식",
          "문서에 나온 서비스"
        ],
        "rows": [
          {
            "방식": "로컬 모델",
            "문서에 나온 서비스": "LocalAI(Ollama 또는 OpenAI 호환)"
          },
          {
            "방식": "셀프 호스팅 번역",
            "문서에 나온 서비스": "LibreTranslate"
          },
          {
            "방식": "클라우드 AI",
            "문서에 나온 서비스": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            "방식": "클라우드 기계 번역",
            "문서에 나온 서비스": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**자막 텍스트가 내 컴퓨터 밖으로 나가는지는 추가한 서비스에 달려 있습니다. 로컬 Ollama 모델이나 직접 호스팅한 LibreTranslate는 텍스트를 내 네트워크에 두지만, 클라우드 서비스는 그렇지 않습니다.** PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다."
        ],
        "items": [
          "서비스는 순서대로 시도되며 첫 번째가 기본 서비스입니다. 클라우드 서비스를 대체 서비스로 두면 기본 서비스가 실패할 때마다 텍스트가 온라인으로 나가므로 순서를 확인하십시오.",
          "문서의 LibreTranslate 예시는 공개 주소 `https://libretranslate.com`을 씁니다. 완전히 로컬로 쓰려면 URL을 내 서버로 지정하십시오.",
          "텔레메트리는 옵트인이며 기본적으로 꺼져 있습니다. 문서에 따르면 켜면 무작위 설치 식별자와 함께 보고서를 최대 7일에 한 번 전송합니다.",
          "인증은 선택 설정(`AUTH_ENABLED`)입니다. 네트워크 밖에서 인터페이스에 접근할 수 있게 하기 전에 켜십시오.",
          "자막 추출은 인터넷에서 ffmpeg를 내려받습니다. 인터넷에 접속할 수 없으면 `ffmpeg`와 `ffprobe`를 설정한 폴더에 직접 복사하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lingarr와 대안 비교",
        "content": [
          "다음 도구는 같은 영역의 일부를 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Lingarr",
            "이럴 때 선택": "Radarr나 Sonarr 라이브러리용 자막을 자동 번역하고, 로컬과 클라우드 번역 서비스 중에서 고르고 싶음",
            "가격": "무료"
          },
          {
            "도구": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "이럴 때 선택": "텍스트와 파일용 셀프 호스팅 번역 API를 원함(Lingarr도 번역 서비스로 쓸 수 있음)",
            "가격": "무료"
          },
          {
            "도구": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "이럴 때 선택": "데스크톱에서 자막 파일을 직접 편집하고 고치고 싶음",
            "가격": "무료"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "이럴 때 선택": "Lingarr가 번역을 위해 호출할 수 있는 로컬 모델 서버를 원함",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Lingarr는 무료인가요?",
            "a": "네. AGPL-3.0 오픈소스이며 유료 요금제는 찾지 못했습니다. 연결하는 클라우드 번역 서비스는 각자의 약관에 따라 요금을 청구합니다."
          },
          {
            "q": "로컬 모델로 동작하나요?",
            "a": "네. 문서에 따르면 LocalAI 서비스는 Ollama나 그 밖의 OpenAI 호환 모델·라우터와 함께 동작하고, LibreTranslate도 내 서버에서 실행할 수 있습니다."
          },
          {
            "q": "GPU가 필요한가요?",
            "a": "문서에는 Lingarr 자체의 하드웨어 요건이 나와 있지 않습니다. Ollama로 제공하는 모델 같은 로컬 모델에는 각자의 메모리와 GPU 요건이 있습니다."
          },
          {
            "q": "Radarr, Sonarr와 함께 쓸 수 있나요?",
            "a": "네. 설정 문서에 Radarr와 Sonarr의 URL 및 API 키 설정이 나와 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Lingarr는 영화와 드라마 라이브러리가 있고 자막을 자동으로 번역하고 싶으며, Ollama나 LibreTranslate로 텍스트를 내 네트워크에 두려는 셀프 호스팅 사용자에게 맞습니다.",
          "유의할 점은 Docker로만 제공되며 데이터베이스가 필요하다는 것, 로컬 방식에는 따로 실행해야 하는 모델 서버가 필요하다는 것, 클라우드 대체 서비스는 텍스트를 온라인으로 보낸다는 것, 그리고 2026년 12월 22일 기준으로 문서 사이트에서 개인정보 처리방침이나 운영자 정보를 찾지 못했다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, 라이선스, 릴리스.",
          "[Lingarr 공식 사이트](https://lingarr.com/) — 문서 첫 페이지.",
          "[설치](https://lingarr.com/getting-started/installation.html) — 이미지, Docker Compose, 데이터베이스.",
          "[설정](https://lingarr.com/getting-started/configuration.html) — 환경 변수와 텔레메트리.",
          "[AI 서비스](https://lingarr.com/translation-services/ai-services.html) — LocalAI, 클라우드 AI, 교정.",
          "[기계 번역](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL 등.",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — REST API 레퍼런스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 셀프 호스팅 번역 API.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 로컬 모델 서버.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
