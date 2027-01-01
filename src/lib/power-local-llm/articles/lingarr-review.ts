// Lingarr Review: self-hosted subtitle translation with local (Ollama/LocalAI, LibreTranslate) or cloud translators
// Slug: lingarr-review
// Facts read 2026-12-22 from lingarr.com (installation, configuration, translation services, AI services, machine translation), the GitHub repo and API
// (lingarr-translate/lingarr: AGPL-3.0 LICENSE, release 1.5.0 on 2026-11-20, main branch commits to 2026-12-05) and Docker Hub. Not hands-on tested, no network capture.
// Stale-project warning is OFF. No HQ flag: no privacy policy, imprint or terms found on lingarr.com. No compare block (no matching segment).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-en.webp",
    title: "Lingarr Review: Self-Hosted Subtitle Translation with Local AI",
    seoTitle: "Lingarr Review: Self-Hosted Subtitle Translation, Local AI",
    intro: "Lingarr is an open-source service that translates subtitle files for your movie and TV library. It can send the text to a local Ollama model or a self-hosted LibreTranslate server, or to cloud services such as DeepL and OpenAI. This review covers installation, what stays local and what goes online, and what to compare.",
    metaDescription: "Lingarr is an AGPL-3.0 subtitle translator for Docker: use a local Ollama model or LibreTranslate, or cloud APIs, with Radarr and Sonarr integration.",
    twitterDescription: "Lingarr review: self-hosted subtitle translation with Ollama, LibreTranslate or cloud services, with setup steps.",
    audience: "Self-hosters who keep movies and TV shows on their own server, may run Radarr or Sonarr, and want subtitles translated without sending the text to a cloud service.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "lingarr review",
      "lingarr docker",
      "subtitle translation ollama",
      "self hosted subtitle translator",
      "lingarr libretranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Lingarr automatically translates the subtitle files of a Radarr or Sonarr library, and with a local Ollama model or your own LibreTranslate server the text can stay on your hardware.** Cloud services on its list are optional and receive the subtitle text. It runs as a Docker container under AGPL-3.0.",
    quickAnswerTop: {
      en: {
        question: "Can Lingarr translate subtitles without a cloud service?",
        answer: "Yes, according to the docs: its LocalAI service works with Ollama or any OpenAI-compatible endpoint, and LibreTranslate can run on your own server.",
        bullets: [
          "AGPL-3.0 and free; cloud services you add bill you directly.",
          "Runs in Docker on amd64 and arm64, including Raspberry Pi and Apple Silicon.",
          "Services are tried in a set order, so a cloud fallback can receive text when the primary fails."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Lingarr",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-lingarr"
      },
      {
        label: "Translation Services",
        anchor: "translation-services"
      },
      {
        label: "How to Set Up Lingarr",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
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
            text: "Lingarr is an open-source service that translates subtitle files for a movie and TV library, using the translator you configure."
          },
          {
            type: "plain-terms",
            text: "You connect it to your media folders or to Radarr and Sonarr, pick a translator and target languages, and it translates the subtitle files."
          }
        ],
        items: [
          "Standout: automatic subtitle translation for Radarr and Sonarr libraries, with a local model option.",
          "Local options: LocalAI (Ollama or OpenAI-compatible endpoint) and self-hosted LibreTranslate.",
          "Cloud options: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft and Yandex.",
          "Installs with Docker on amd64 and arm64; MySQL or MariaDB by default.",
          "Latest release 1.5.0 (20 November 2026); main branch updated 25 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Lingarr. This review reflects the maker's pages and repository."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Lingarr",
        content: [
          "**Run the Docker image `ghcr.io/lingarr-translate/lingarr:latest` with a database, your media folders mounted at `/movies` and `/tv`, and port 9876, then open the web interface.** The docs give a Docker Compose file with a MariaDB database; PostgreSQL and SQLite are also supported."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[lingarr.com](https://lingarr.com/)"
          },
          {
            Item: "Source code",
            Link: "[Lingarr on GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            Item: "Quickstart",
            Link: "[Installation guide](https://lingarr.com/getting-started/installation.html)"
          },
          {
            Item: "Translation services",
            Link: "[Translation services](https://lingarr.com/translation-services/)"
          },
          {
            Item: "HTTP API",
            Link: "[HTTP API reference](https://lingarr.com/developers/http-api.html)"
          },
          {
            Item: "Releases",
            Link: "[Lingarr releases](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        note: "Lingarr runs as a Docker container that you set up from a terminal."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Lingarr"
        ],
        rows: [
          {
            Attribute: "Version",
            Lingarr: "1.5.0"
          },
          {
            Attribute: "Last updated",
            Lingarr: "25 December 2026 (main branch)"
          },
          {
            Attribute: "License",
            Lingarr: "AGPL-3.0"
          },
          {
            Attribute: "Platform",
            Lingarr: "Docker on amd64 and arm64: Linux, Raspberry Pi, Apple Silicon"
          },
          {
            Attribute: "Database",
            Lingarr: "MySQL or MariaDB by default; PostgreSQL, SQLite"
          },
          {
            Attribute: "Translators",
            Lingarr: "Local: Ollama, LocalAI, LibreTranslate; 11 cloud services"
          },
          {
            Attribute: "Price",
            Lingarr: "Free; cloud services bill separately"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "What Lingarr Does",
        content: [
          "**Lingarr translates the subtitle files of your movie and TV library with the translation service you choose.** It connects to Radarr and Sonarr and can extract embedded text subtitles from videos before translating them, according to the docs.",
          "Source and target languages have a priority order. Batch translation and proofreading are available for AI services, and a REST API and a plugin interface are documented.",
          "Subtitle extraction downloads ffmpeg, about 220 MB, unless you copy it in yourself. Image subtitles such as PGS are skipped."
        ]
      },
      details: {
        id: "translation-services",
        title: "Translation Services and Local AI",
        content: [
          "**The local route uses Ollama or any OpenAI-compatible model or router through the LocalAI service, or a LibreTranslate server you host.** For LocalAI you enter the full endpoint URL: an address ending in `completions`, such as `http://ollama:11434/v1/chat/completions`, uses the OpenAI-compatible chat protocol, and any other address uses the generate protocol.",
          "The cloud services receive the subtitle text and need an account with the provider, except Google, Bing, Microsoft and Yandex, which need no API key according to the docs. DeepL does not support pt-BR.",
          "Proofreading works only with AI services (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI and LocalAI). It re-checks each line and rewrites the subtitle file, and the docs say Lingarr keeps no copy of the earlier text."
        ],
        columns: [
          "Route",
          "Services named in the docs"
        ],
        rows: [
          {
            Route: "Local model",
            "Services named in the docs": "LocalAI (Ollama or OpenAI-compatible)"
          },
          {
            Route: "Self-hosted translator",
            "Services named in the docs": "LibreTranslate"
          },
          {
            Route: "Cloud AI",
            "Services named in the docs": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            Route: "Cloud machine translation",
            "Services named in the docs": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Lingarr",
        content: "**Run Lingarr with a database, mount your media folders and open port 9876.**",
        numberedItems: [
          "Create the Docker network the sample file expects: `docker network create lingarr`.",
          "Take the Compose file from the [installation guide](https://lingarr.com/getting-started/installation.html); it starts `ghcr.io/lingarr-translate/lingarr:latest` with MariaDB.",
          "Set your own database passwords and mount your media folders at `/movies` and `/tv` plus a config folder at `/app/config`.",
          "Start it with `docker compose up -d` and open `http://localhost:9876`.",
          "Add a translation service, set source and target languages, and connect Radarr and Sonarr with URL and API key."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**The docs name no RAM or GPU requirement for Lingarr itself.**",
        items: [
          "Docker on amd64 or arm64, including Raspberry Pi and Apple Silicon.",
          "A local model needs the memory of that model on the Ollama or other server that runs it.",
          "Subtitle extraction downloads ffmpeg, about 220 MB."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**[LocalAI setup](https://lingarr.com/translation-services/ai-services.html) takes the full endpoint URL, not a base address.**",
        items: [
          "An address ending in `completions`, such as `http://ollama:11434/v1/chat/completions`, uses the OpenAI-compatible chat protocol.",
          "Other addresses, such as `http://ollama:11434/api/generate`, use the generate protocol.",
          "Set the model name with `LOCAL_AI_MODEL`; an API key is only needed if your server asks for one.",
          "Batch translation uses structured output by default; turn it off if a router returns lines in the wrong language."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical uses:**",
        items: [
          "**Keep a library subtitled.** Let automation translate new episodes and films into your target languages.",
          "**Translate embedded subtitles.** Extract text subtitles from videos, then translate them.",
          "**Review AI output.** Run proofreading on a translated request or a single line.",
          "**Integrate it.** Use the REST API from your own scripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Avoid these slips:**",
        items: [
          "Entering a base URL such as `http://localhost:8080` as the LocalAI endpoint; the full URL is required.",
          "Forgetting to create the external `lingarr` Docker network before starting the sample Compose file.",
          "Expecting image subtitles such as PGS to be translated; they are skipped.",
          "Leaving a cloud service as fallback when text must stay local."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**Whether subtitle text leaves your machine depends on the services you add: a local Ollama model or your own LibreTranslate keeps it on your network, cloud services do not.**"
        ],
        items: [
          "Services are tried in order, and the first is the primary. If a cloud service is listed as a fallback, text goes online whenever the primary fails, so check the order.",
          "The docs' LibreTranslate example uses the public address `https://libretranslate.com`; point the URL at your own server for a fully local setup.",
          "Telemetry is opt-in and off by default. When enabled, Lingarr submits a report at most every seven days with a random installation identifier, according to the docs.",
          "Authentication is an optional setting (`AUTH_ENABLED`); enable it before making the interface reachable from outside your network.",
          "Subtitle extraction downloads ffmpeg from the internet; without internet access, copy `ffmpeg` and `ffprobe` into the configured folder yourself.",
          "We found no privacy policy or imprint on the project website."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarr vs. Alternatives",
        content: [
          "These tools cover parts of the same ground."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Lingarr",
            "Pick it when": "You want automatic subtitle translation for a Radarr or Sonarr library with a choice of local or cloud translators",
            Price: "Free"
          },
          {
            Tool: "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Pick it when": "You want a self-hosted translation API for text and files, which Lingarr can also use as its translator",
            Price: "Free"
          },
          {
            Tool: "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Pick it when": "You want to edit and fix subtitle files by hand on a desktop",
            Price: "Free"
          },
          {
            Tool: "[Ollama](/power-local-llm/ollama-review)",
            "Pick it when": "You want a local model server that Lingarr can call for translation",
            Price: "Free"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Lingarr free?",
            a: "Yes. It is open source under AGPL-3.0. Cloud translation services you connect charge you under their own terms."
          },
          {
            q: "Does it work with a local model?",
            a: "Yes. According to the docs, the LocalAI service works with Ollama or another OpenAI-compatible model or router, and LibreTranslate can run on your own server."
          },
          {
            q: "Does it need a GPU?",
            a: "The docs name no hardware requirement for Lingarr itself. A local model, such as one served by Ollama, has its own memory and GPU needs."
          },
          {
            q: "Does it work with Radarr and Sonarr?",
            a: "Yes. The configuration docs list Radarr and Sonarr URL and API key settings."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Lingarr is a strong fit for self-hosters who want subtitles translated automatically and the text kept on their own network with Ollama or LibreTranslate. Plan for Docker and a database, check the order of services so a cloud fallback does not surprise you, and enable authentication before exposing it."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, license and releases.",
          "[Lingarr website](https://lingarr.com/) — documentation home.",
          "[Installation](https://lingarr.com/getting-started/installation.html) — images, Docker Compose and databases.",
          "[Configuration](https://lingarr.com/getting-started/configuration.html) — environment variables and telemetry.",
          "[AI services](https://lingarr.com/translation-services/ai-services.html) — LocalAI, cloud AI and proofreading.",
          "[Machine translation](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL and others.",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — REST API reference."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a self-hosted translation API.",
          "[Ollama Review](/power-local-llm/ollama-review) — a local model server.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://lingarr.com",
    nugget: {
      angle: "automatic subtitle translation for Radarr and Sonarr with a local model option",
      fact: "Lingarr translates subtitle files of a movie and TV library and can use Ollama (LocalAI service) or a self-hosted LibreTranslate, with Radarr and Sonarr integration.",
      sourceUrl: "https://lingarr.com/",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-de.webp",
    title: "Lingarr Rezension: Untertitel mit lokaler KI übersetzen",
    seoTitle: "Lingarr Rezension: Untertitel lokal mit KI übersetzen",
    intro: "Lingarr ist ein Open-Source-Dienst, der Untertiteldateien für Ihre Film- und Serienbibliothek übersetzt. Den Text kann er an ein lokales Ollama-Modell oder einen selbst gehosteten LibreTranslate-Server schicken, aber auch an Cloud-Dienste wie DeepL und OpenAI. Diese Rezension behandelt Installation, was lokal bleibt, was ins Netz geht, und Alternativen.",
    metaDescription: "Lingarr ist ein AGPL-3.0-Untertitelübersetzer für Docker: lokales Ollama-Modell oder LibreTranslate, alternativ Cloud-APIs; mit Radarr und Sonarr.",
    twitterDescription: "Lingarr Rezension: selbst gehostete Untertitelübersetzung mit Ollama, LibreTranslate oder Cloud-Diensten, mit Einrichtung.",
    audience: "Selbsthoster, die Filme und Serien auf dem eigenen Server halten, vielleicht Radarr oder Sonarr nutzen und Untertitel übersetzen lassen wollen, ohne den Text an einen Cloud-Dienst zu senden.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "lingarr test",
      "lingarr docker",
      "untertitel übersetzen ollama",
      "selbst gehosteter untertitel übersetzer",
      "lingarr libretranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Lingarr übersetzt die Untertiteldateien einer Radarr- oder Sonarr-Bibliothek automatisch, und mit einem lokalen Ollama-Modell oder eigenem LibreTranslate-Server kann der Text auf Ihrer Hardware bleiben.** Die aufgeführten Cloud-Dienste sind optional und erhalten den Untertiteltext. Es läuft als Docker-Container unter AGPL-3.0.",
    quickAnswerTop: {
      de: {
        question: "Kann Lingarr Untertitel ohne Cloud-Dienst übersetzen?",
        answer: "Ja, laut Dokumentation: Der LocalAI-Dienst arbeitet mit Ollama oder einem OpenAI-kompatiblen Endpunkt, und LibreTranslate kann auf eigenem Server laufen.",
        bullets: [
          "AGPL-3.0 und kostenlos; hinzugefügte Cloud-Dienste rechnen direkt ab.",
          "Läuft in Docker auf amd64 und arm64, auch auf Raspberry Pi und Apple Silicon.",
          "Dienste werden in fester Reihenfolge versucht; ein Cloud-Fallback kann Text erhalten, wenn der erste ausfällt."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Lingarr holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-lingarr"
      },
      {
        label: "Übersetzungsdienste",
        anchor: "translation-services"
      },
      {
        label: "Lingarr einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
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
            text: "Lingarr ist ein Open-Source-Dienst, der Untertiteldateien einer Film- und Serienbibliothek mit dem konfigurierten Übersetzer übersetzt."
          },
          {
            type: "plain-terms",
            text: "Sie verbinden ihn mit Ihren Medienordnern oder mit Radarr und Sonarr, wählen einen Übersetzer und Zielsprachen, und er übersetzt die Untertiteldateien."
          }
        ],
        items: [
          "Besonderheit: automatische Untertitelübersetzung für Radarr- und Sonarr-Bibliotheken mit lokaler Modelloption.",
          "Lokal: LocalAI (Ollama oder OpenAI-kompatibel) und selbst gehostetes LibreTranslate.",
          "Cloud: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft, Yandex.",
          "Installation per Docker auf amd64 und arm64; standardmäßig MySQL oder MariaDB.",
          "Neuestes Release 1.5.0 (20. November 2026); Hauptzweig am 25. Dezember 2026 aktualisiert."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Lingarr nicht selbst ausprobiert. Diese Rezension stützt sich auf die Seiten und das Repository des Anbieters."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Lingarr herunterladen",
        content: [
          "**Starten Sie das Docker-Image `ghcr.io/lingarr-translate/lingarr:latest` mit einer Datenbank, Ihren unter `/movies` und `/tv` eingebundenen Medienordnern und Port 9876 und öffnen Sie dann die Weboberfläche.** Die Doku liefert eine Docker-Compose-Datei mit MariaDB-Datenbank; PostgreSQL und SQLite werden ebenfalls unterstützt."
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[lingarr.com](https://lingarr.com/)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Lingarr auf GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            Angebot: "Schnellstart",
            Link: "[Installationsanleitung](https://lingarr.com/getting-started/installation.html)"
          },
          {
            Angebot: "Übersetzungsdienste",
            Link: "[Übersetzungsdienste](https://lingarr.com/translation-services/)"
          },
          {
            Angebot: "HTTP-API",
            Link: "[HTTP-API-Referenz](https://lingarr.com/developers/http-api.html)"
          },
          {
            Angebot: "Releases",
            Link: "[Lingarr-Releases](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        note: "Lingarr läuft als Docker-Container, den Sie über das Terminal einrichten."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Lingarr"
        ],
        rows: [
          {
            Merkmal: "Version",
            Lingarr: "1.5.0"
          },
          {
            Merkmal: "Letztes Update",
            Lingarr: "25. Dezember 2026 (Hauptzweig)"
          },
          {
            Merkmal: "Lizenz",
            Lingarr: "AGPL-3.0"
          },
          {
            Merkmal: "Plattform",
            Lingarr: "Docker auf amd64 und arm64: Linux, Raspberry Pi, Apple Silicon"
          },
          {
            Merkmal: "Datenbank",
            Lingarr: "Standardmäßig MySQL oder MariaDB; PostgreSQL, SQLite"
          },
          {
            Merkmal: "Übersetzer",
            Lingarr: "Lokal: Ollama, LocalAI, LibreTranslate; 11 Cloud-Dienste"
          },
          {
            Merkmal: "Preis",
            Lingarr: "Kostenlos; Cloud-Dienste rechnen separat ab"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "Was Lingarr macht",
        content: [
          "**Lingarr übersetzt die Untertiteldateien Ihrer Film- und Serienbibliothek mit dem Übersetzungsdienst Ihrer Wahl.** Es verbindet sich mit Radarr und Sonarr und kann laut Doku eingebettete Textuntertitel aus Videos extrahieren, bevor es sie übersetzt.",
          "Quell- und Zielsprachen haben eine Prioritätsreihenfolge. Stapelübersetzung und Korrekturlesen gibt es für KI-Dienste, außerdem sind eine REST-API und eine Plugin-Schnittstelle dokumentiert.",
          "Die Untertitel-Extraktion lädt ffmpeg herunter, etwa 220 MB, sofern Sie es nicht selbst hineinkopieren. Bild-Untertitel wie PGS werden übersprungen."
        ]
      },
      details: {
        id: "translation-services",
        title: "Übersetzungsdienste und lokale KI",
        content: [
          "**Der lokale Weg nutzt Ollama oder jedes OpenAI-kompatible Modell bzw. jeden Router über den LocalAI-Dienst oder einen selbst gehosteten LibreTranslate-Server.** Für LocalAI tragen Sie die vollständige Endpunkt-URL ein: Eine Adresse, die auf `completions` endet, etwa `http://ollama:11434/v1/chat/completions`, nutzt das OpenAI-kompatible Chat-Protokoll, jede andere Adresse das Generate-Protokoll.",
          "Die Cloud-Dienste erhalten den Untertiteltext und brauchen ein Konto beim Anbieter, außer Google, Bing, Microsoft und Yandex, die laut Doku keinen API-Schlüssel benötigen. DeepL unterstützt pt-BR nicht.",
          "Korrekturlesen funktioniert nur mit KI-Diensten (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI und LocalAI). Es prüft jede Zeile erneut und überschreibt die Untertiteldatei; laut Doku behält Lingarr keine Kopie des früheren Textes."
        ],
        columns: [
          "Weg",
          "In der Doku genannte Dienste"
        ],
        rows: [
          {
            Weg: "Lokales Modell",
            "In der Doku genannte Dienste": "LocalAI (Ollama oder OpenAI-kompatibel)"
          },
          {
            Weg: "Selbst gehosteter Übersetzer",
            "In der Doku genannte Dienste": "LibreTranslate"
          },
          {
            Weg: "Cloud-KI",
            "In der Doku genannte Dienste": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            Weg: "Cloud-Maschinenübersetzung",
            "In der Doku genannte Dienste": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Lingarr einrichten",
        content: "**Betreiben Sie Lingarr mit Datenbank, binden Sie die Medienordner ein und öffnen Sie Port 9876.**",
        numberedItems: [
          "Legen Sie das im Beispiel erwartete Docker-Netz an: `docker network create lingarr`.",
          "Nehmen Sie die Compose-Datei aus der [Installationsanleitung](https://lingarr.com/getting-started/installation.html); sie startet `ghcr.io/lingarr-translate/lingarr:latest` mit MariaDB.",
          "Eigene Datenbankpasswörter setzen und Medienordner unter `/movies` und `/tv` sowie einen Konfigurationsordner unter `/app/config` einbinden.",
          "Mit `docker compose up -d` starten und `http://localhost:9876` öffnen.",
          "Übersetzungsdienst hinzufügen, Quell- und Zielsprachen wählen und Radarr und Sonarr mit URL und API-Schlüssel verbinden."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        content: "**Für Lingarr selbst nennt die Dokumentation keine RAM- oder GPU-Anforderung.**",
        items: [
          "Docker auf amd64 oder arm64, auch Raspberry Pi und Apple Silicon.",
          "Ein lokales Modell braucht Speicher auf dem Ollama- oder anderen Server, der es ausführt.",
          "Die Untertitel-Extraktion lädt ffmpeg, etwa 220 MB."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Die [LocalAI-Einrichtung](https://lingarr.com/translation-services/ai-services.html) verlangt die vollständige Endpunkt-URL, keine Basisadresse.**",
        items: [
          "Eine Adresse mit Endung `completions`, etwa `http://ollama:11434/v1/chat/completions`, nutzt das OpenAI-kompatible Chat-Protokoll.",
          "Andere Adressen, etwa `http://ollama:11434/api/generate`, nutzen das Generate-Protokoll.",
          "Den Modellnamen setzen Sie mit `LOCAL_AI_MODEL`; ein API-Schlüssel ist nur nötig, wenn Ihr Server ihn verlangt.",
          "Die Stapelübersetzung nutzt standardmäßig strukturierte Ausgabe; schalten Sie sie ab, wenn ein Router Zeilen in falscher Sprache liefert."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Einsätze:**",
        items: [
          "**Bibliothek untertitelt halten.** Die Automatisierung übersetzt neue Folgen und Filme in Ihre Zielsprachen.",
          "**Eingebettete Untertitel.** Textuntertitel aus Videos extrahieren und übersetzen.",
          "**KI-Ausgabe prüfen.** Korrekturlesen für einen Auftrag oder eine einzelne Zeile starten.",
          "**Einbinden.** Die REST-API aus eigenen Skripten nutzen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Diese Fehler vermeiden:**",
        items: [
          "Eine Basis-URL wie `http://localhost:8080` als LocalAI-Endpunkt eintragen; nötig ist die vollständige URL.",
          "Das externe Docker-Netz `lingarr` vor dem Start der Beispieldatei nicht anlegen.",
          "Erwarten, dass Bilduntertitel wie PGS übersetzt werden; sie werden übersprungen.",
          "Einen Cloud-Dienst als Fallback lassen, obwohl der Text lokal bleiben muss."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Ob Untertiteltext Ihren Rechner verlässt, hängt von den Diensten ab: Ein lokales Ollama-Modell oder eigenes LibreTranslate hält ihn im Netz, Cloud-Dienste nicht.**"
        ],
        items: [
          "Dienste werden der Reihe nach versucht, der erste ist der primäre. Steht ein Cloud-Dienst als Fallback in der Liste, geht der Text ins Netz, sobald der primäre ausfällt; prüfen Sie daher die Reihenfolge.",
          "Das LibreTranslate-Beispiel der Doku nutzt die öffentliche Adresse `https://libretranslate.com`; richten Sie die URL für einen rein lokalen Betrieb auf Ihren eigenen Server.",
          "Telemetrie ist Opt-in und standardmäßig aus. Wenn aktiviert, sendet Lingarr laut Doku höchstens alle sieben Tage einen Bericht mit einer zufälligen Installationskennung.",
          "Die Authentifizierung ist eine optionale Einstellung (`AUTH_ENABLED`); aktivieren Sie sie, bevor die Oberfläche von außerhalb Ihres Netzwerks erreichbar ist.",
          "Die Untertitel-Extraktion lädt ffmpeg aus dem Internet; ohne Internetzugang kopieren Sie `ffmpeg` und `ffprobe` selbst in den konfigurierten Ordner.",
          "Auf der Projektwebsite fanden wir weder eine Datenschutzerklärung noch ein Impressum."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarr im Vergleich mit Alternativen",
        content: [
          "Diese Werkzeuge decken Teile desselben Feldes ab."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Lingarr",
            "Sinnvoll, wenn": "Sie wollen automatische Untertitelübersetzung für eine Radarr- oder Sonarr-Bibliothek mit Wahl zwischen lokalen und Cloud-Übersetzern",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Sinnvoll, wenn": "Sie wollen eine selbst gehostete Übersetzungs-API für Text und Dateien, die Lingarr auch als Übersetzer nutzen kann",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Sinnvoll, wenn": "Sie wollen Untertiteldateien am Desktop von Hand bearbeiten und korrigieren",
            Preis: "Kostenlos"
          },
          {
            Werkzeug: "[Ollama](/de/power-local-llm/ollama-review)",
            "Sinnvoll, wenn": "Sie wollen einen lokalen Modellserver, den Lingarr für die Übersetzung aufrufen kann",
            Preis: "Kostenlos"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Lingarr kostenlos?",
            a: "Ja. Es ist Open Source unter AGPL-3.0. Verbundene Cloud-Dienste berechnen nach eigenen Bedingungen."
          },
          {
            q: "Funktioniert es mit einem lokalen Modell?",
            a: "Ja. Laut Dokumentation arbeitet der LocalAI-Dienst mit Ollama oder einem anderen OpenAI-kompatiblen Modell oder Router, und LibreTranslate kann selbst gehostet werden."
          },
          {
            q: "Braucht es eine GPU?",
            a: "Für Lingarr selbst nennt die Dokumentation keine Hardwareanforderung. Ein lokales Modell, etwa über Ollama, hat eigene Speicher- und GPU-Anforderungen."
          },
          {
            q: "Arbeitet es mit Radarr und Sonarr?",
            a: "Ja. Die Konfigurationsdokumentation nennt URL- und API-Schlüssel-Einstellungen für beide."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Lingarr passt gut zu Selbsthostern, die Untertitel automatisch übersetzen lassen und den Text mit Ollama oder LibreTranslate im eigenen Netz behalten wollen. Planen Sie Docker und eine Datenbank ein, prüfen Sie die Reihenfolge der Dienste, damit kein Cloud-Fallback überrascht, und aktivieren Sie die Authentifizierung, bevor Sie es freigeben."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, Lizenz und Releases.",
          "[Lingarr-Website](https://lingarr.com/) — Startseite der Dokumentation.",
          "[Installation](https://lingarr.com/getting-started/installation.html) — Images, Docker Compose und Datenbanken.",
          "[Konfiguration](https://lingarr.com/getting-started/configuration.html) — Umgebungsvariablen und Telemetrie.",
          "[KI-Dienste](https://lingarr.com/translation-services/ai-services.html) — LocalAI, Cloud-KI und Korrekturlesen.",
          "[Maschinelle Übersetzung](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL und weitere.",
          "[HTTP-API](https://lingarr.com/developers/http-api.html) — REST-API-Referenz."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LibreTranslate Rezension](/de/power-local-llm/libretranslate-review) — eine selbst gehostete Übersetzungs-API.",
          "[Ollama Rezension](/de/power-local-llm/ollama-review) — ein lokaler Modellserver.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-es.webp",
    title: "Reseña de Lingarr: traducción de subtítulos autoalojada con IA local",
    seoTitle: "Reseña de Lingarr: subtítulos autoalojados con IA local",
    intro: "Lingarr es un servicio de código abierto que traduce archivos de subtítulos de tu biblioteca de películas y series. Puede enviar el texto a un modelo local de Ollama o a un servidor LibreTranslate autoalojado, o a servicios en la nube como DeepL y OpenAI. Esta reseña cubre la instalación, qué se queda en local, qué sale a internet y con qué compararlo.",
    metaDescription: "Lingarr es un traductor de subtítulos AGPL-3.0 para Docker: modelo local de Ollama, LibreTranslate o APIs en la nube, con integración con Radarr y Sonarr.",
    twitterDescription: "Reseña de Lingarr: traducción de subtítulos autoalojada con Ollama, LibreTranslate o la nube, con instalación.",
    audience: "Personas que se autoalojan, guardan películas y series en su propio servidor, quizá usan Radarr o Sonarr y quieren traducir subtítulos sin enviar el texto a un servicio en la nube.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "reseña lingarr",
      "lingarr docker",
      "traducir subtítulos con ollama",
      "traductor de subtítulos autoalojado",
      "lingarr libretranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Lingarr traduce automáticamente los archivos de subtítulos de una biblioteca de Radarr o Sonarr, y con un modelo local de Ollama o tu propio servidor LibreTranslate el texto puede quedarse en tu equipo.** Los servicios en la nube de la lista son opcionales y reciben el texto. Se ejecuta en un contenedor Docker con licencia AGPL-3.0.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Lingarr traducir subtítulos sin la nube?",
        answer: "Sí, según la documentación: su servicio LocalAI funciona con Ollama o un endpoint compatible con OpenAI, y LibreTranslate puede ejecutarse en tu servidor.",
        bullets: [
          "AGPL-3.0 y gratis; los servicios en la nube que añadas cobran directamente.",
          "Funciona en Docker en amd64 y arm64, incluidos Raspberry Pi y Apple Silicon.",
          "Los servicios se prueban en orden; un respaldo en la nube puede recibir el texto si falla el primero."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Lingarr",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-lingarr"
      },
      {
        label: "Servicios de traducción",
        anchor: "translation-services"
      },
      {
        label: "Cómo configurar Lingarr",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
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
        label: "FAQ",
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
            text: "Lingarr es un servicio de código abierto que traduce archivos de subtítulos de una biblioteca de películas y series con el traductor que configures."
          },
          {
            type: "plain-terms",
            text: "Lo conectas a tus carpetas multimedia o a Radarr y Sonarr, eliges un traductor y los idiomas de destino, y traduce los archivos de subtítulos."
          }
        ],
        items: [
          "Destacado: traducción automática de subtítulos para bibliotecas de Radarr y Sonarr, con opción de modelo local.",
          "Local: LocalAI (Ollama o compatible con OpenAI) y LibreTranslate autoalojado.",
          "Nube: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft, Yandex.",
          "Se instala con Docker en amd64 y arm64; por defecto MySQL o MariaDB.",
          "Última versión 1.5.0 (20 de noviembre de 2026); rama principal actualizada el 25 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Lingarr de forma práctica. Esta reseña se basa en las páginas y el repositorio del desarrollador."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Lingarr",
        content: [
          "**Ejecuta la imagen de Docker `ghcr.io/lingarr-translate/lingarr:latest` con una base de datos, tus carpetas multimedia montadas en `/movies` y `/tv` y el puerto 9876, y abre la interfaz web.** La documentación ofrece un archivo Docker Compose con una base de datos MariaDB; también se admiten PostgreSQL y SQLite."
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[lingarr.com](https://lingarr.com/)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Lingarr en GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            Elemento: "Inicio rápido",
            Enlace: "[Guía de instalación](https://lingarr.com/getting-started/installation.html)"
          },
          {
            Elemento: "Servicios de traducción",
            Enlace: "[Servicios de traducción](https://lingarr.com/translation-services/)"
          },
          {
            Elemento: "API HTTP",
            Enlace: "[Referencia de la API HTTP](https://lingarr.com/developers/http-api.html)"
          },
          {
            Elemento: "Versiones",
            Enlace: "[Versiones de Lingarr](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        note: "Lingarr funciona como contenedor Docker que configuras desde un terminal."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Lingarr"
        ],
        rows: [
          {
            Atributo: "Versión",
            Lingarr: "1.5.0"
          },
          {
            Atributo: "Última actualización",
            Lingarr: "25 de diciembre de 2026 (rama principal)"
          },
          {
            Atributo: "Licencia",
            Lingarr: "AGPL-3.0"
          },
          {
            Atributo: "Plataforma",
            Lingarr: "Docker en amd64 y arm64: Linux, Raspberry Pi, Apple Silicon"
          },
          {
            Atributo: "Base de datos",
            Lingarr: "MySQL o MariaDB por defecto; PostgreSQL, SQLite"
          },
          {
            Atributo: "Traductores",
            Lingarr: "Locales: Ollama, LocalAI, LibreTranslate; 11 servicios en la nube"
          },
          {
            Atributo: "Precio",
            Lingarr: "Gratis; los servicios en la nube se facturan aparte"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "Qué hace Lingarr",
        content: [
          "**Lingarr traduce los archivos de subtítulos de tu biblioteca de películas y series con el servicio de traducción que elijas.** Se conecta a Radarr y Sonarr y, según la documentación, puede extraer subtítulos de texto incrustados en los vídeos antes de traducirlos.",
          "Los idiomas de origen y destino tienen un orden de prioridad. La traducción por lotes y la revisión están disponibles para los servicios de IA, y se documentan una API REST y una interfaz de plugins.",
          "La extracción de subtítulos descarga ffmpeg, unos 220 MB, salvo que lo copies tú mismo. Los subtítulos en imagen, como PGS, se omiten."
        ]
      },
      details: {
        id: "translation-services",
        title: "Servicios de traducción e IA local",
        content: [
          "**La vía local usa Ollama o cualquier modelo o router compatible con OpenAI a través del servicio LocalAI, o un servidor LibreTranslate que alojes tú.** Para LocalAI introduces la URL completa del endpoint: una dirección que termina en `completions`, como `http://ollama:11434/v1/chat/completions`, usa el protocolo de chat compatible con OpenAI, y cualquier otra usa el protocolo generate.",
          "Los servicios en la nube reciben el texto de los subtítulos y requieren una cuenta con el proveedor, salvo Google, Bing, Microsoft y Yandex, que según la documentación no necesitan clave de API. DeepL no admite pt-BR.",
          "La revisión solo funciona con servicios de IA (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI y LocalAI). Vuelve a comprobar cada línea y reescribe el archivo de subtítulos; la documentación dice que Lingarr no conserva copia del texto anterior."
        ],
        columns: [
          "Vía",
          "Servicios citados en la documentación"
        ],
        rows: [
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
      setup: {
        id: "setup",
        title: "Cómo configurar Lingarr",
        content: "**Ejecuta Lingarr con una base de datos, monta tus carpetas multimedia y abre el puerto 9876.**",
        numberedItems: [
          "Crea la red de Docker que espera el ejemplo: `docker network create lingarr`.",
          "Toma el archivo Compose de la [guía de instalación](https://lingarr.com/getting-started/installation.html); arranca `ghcr.io/lingarr-translate/lingarr:latest` con MariaDB.",
          "Pon tus contraseñas y monta las carpetas en `/movies` y `/tv`, más una carpeta de configuración en `/app/config`.",
          "Arranca con `docker compose up -d` y abre `http://localhost:9876`.",
          "Añade un servicio de traducción, elige idiomas de origen y destino y conecta Radarr y Sonarr con URL y clave API."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**La documentación no indica requisitos de RAM o GPU para Lingarr.**",
        items: [
          "Docker en amd64 o arm64, incluidos Raspberry Pi y Apple Silicon.",
          "Un modelo local necesita la memoria del servidor Ollama u otro que lo ejecute.",
          "La extracción de subtítulos descarga ffmpeg, unos 220 MB."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**La [configuración de LocalAI](https://lingarr.com/translation-services/ai-services.html) pide la URL completa del endpoint, no una dirección base.**",
        items: [
          "Una dirección terminada en `completions`, como `http://ollama:11434/v1/chat/completions`, usa el protocolo de chat compatible con OpenAI.",
          "Otras, como `http://ollama:11434/api/generate`, usan el protocolo generate.",
          "Indica el modelo con `LOCAL_AI_MODEL`; la clave API solo hace falta si tu servidor la pide.",
          "La traducción por lotes usa salida estructurada por defecto; desactívala si un enrutador devuelve líneas en otro idioma."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Usos típicos:**",
        items: [
          "**Biblioteca subtitulada.** La automatización traduce nuevos episodios y películas.",
          "**Subtítulos incrustados.** Extrae los subtítulos de texto de los vídeos y tradúcelos.",
          "**Revisar la IA.** Lanza la corrección sobre una petición o una línea.",
          "**Integrar.** Usa la API REST desde tus scripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Errores que conviene evitar:**",
        items: [
          "Poner una URL base como `http://localhost:8080` en vez de la URL completa del endpoint LocalAI.",
          "Olvidar crear la red externa `lingarr` antes de arrancar el ejemplo.",
          "Esperar que se traduzcan subtítulos de imagen como PGS; se omiten.",
          "Dejar un servicio en la nube como respaldo cuando el texto debe quedarse local."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Que el texto de los subtítulos salga de tu equipo depende de los servicios: un modelo local de Ollama o tu propio LibreTranslate lo mantienen en tu red, la nube no.**"
        ],
        items: [
          "Los servicios se prueban en orden y el primero es el principal. Si un servicio en la nube figura como respaldo, el texto sale a internet cuando falla el principal, así que revisa el orden.",
          "El ejemplo de LibreTranslate de la documentación usa la dirección pública `https://libretranslate.com`; apunta la URL a tu propio servidor para una configuración totalmente local.",
          "La telemetría es opcional y está desactivada por defecto. Si se activa, Lingarr envía un informe como máximo cada siete días con un identificador de instalación aleatorio, según la documentación.",
          "La autenticación es un ajuste opcional (`AUTH_ENABLED`); actívala antes de hacer accesible la interfaz desde fuera de tu red.",
          "La extracción de subtítulos descarga ffmpeg de internet; sin acceso a internet, copia `ffmpeg` y `ffprobe` tú mismo en la carpeta configurada.",
          "No encontramos política de privacidad ni aviso legal en el sitio web del proyecto."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarr frente a alternativas",
        content: [
          "Estas herramientas cubren partes del mismo terreno."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Lingarr",
            "Elígela si": "Quieres traducción automática de subtítulos para una biblioteca de Radarr o Sonarr, con traductores locales o en la nube a elegir",
            Precio: "Gratis"
          },
          {
            Herramienta: "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Elígela si": "Quieres una API de traducción autoalojada para texto y archivos, que Lingarr también puede usar como traductor",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Elígela si": "Quieres editar y corregir archivos de subtítulos a mano en el escritorio",
            Precio: "Gratis"
          },
          {
            Herramienta: "[Ollama](/es/power-local-llm/ollama-review)",
            "Elígela si": "Quieres un servidor de modelos local al que Lingarr pueda llamar para traducir",
            Precio: "Gratis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Lingarr es gratis?",
            a: "Sí. Es de código abierto con AGPL-3.0. Los servicios en la nube que conectes cobran según sus condiciones."
          },
          {
            q: "¿Funciona con un modelo local?",
            a: "Sí. Según la documentación, el servicio LocalAI funciona con Ollama u otro modelo o enrutador compatible con OpenAI, y LibreTranslate puede autoalojarse."
          },
          {
            q: "¿Necesita GPU?",
            a: "La documentación no indica requisitos para Lingarr. Un modelo local, por ejemplo con Ollama, tiene sus propias necesidades."
          },
          {
            q: "¿Funciona con Radarr y Sonarr?",
            a: "Sí. La documentación de configuración incluye URL y claves API de ambos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Lingarr encaja bien con quienes autoalojan y quieren subtítulos traducidos automáticamente con el texto en su red gracias a Ollama o LibreTranslate. Cuenta con Docker y una base de datos, revisa el orden de los servicios para evitar un respaldo en la nube inesperado y activa la autenticación antes de exponerlo."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, licencia y versiones.",
          "[Sitio de Lingarr](https://lingarr.com/) — inicio de la documentación.",
          "[Instalación](https://lingarr.com/getting-started/installation.html) — imágenes, Docker Compose y bases de datos.",
          "[Configuración](https://lingarr.com/getting-started/configuration.html) — variables de entorno y telemetría.",
          "[Servicios de IA](https://lingarr.com/translation-services/ai-services.html) — LocalAI, IA en la nube y revisión.",
          "[Traducción automática](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL y otros.",
          "[API HTTP](https://lingarr.com/developers/http-api.html) — referencia de la API REST."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de LibreTranslate](/es/power-local-llm/libretranslate-review) — una API de traducción autoalojada.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — un servidor de modelos local.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-fr.webp",
    title: "Lingarr Avis : traduire ses sous-titres avec une IA locale",
    seoTitle: "Lingarr Avis : sous-titres traduits par une IA locale",
    intro: "Lingarr est un service open source qui traduit les fichiers de sous-titres de votre bibliothèque de films et de séries. Il peut envoyer le texte à un modèle Ollama local ou à un serveur LibreTranslate auto-hébergé, ou à des services cloud comme DeepL et OpenAI. Cet avis couvre l’installation, ce qui reste en local, ce qui part en ligne et les alternatives.",
    metaDescription: "Lingarr est un traducteur de sous-titres AGPL-3.0 pour Docker : modèle Ollama local ou LibreTranslate, ou API cloud, avec intégration Radarr et Sonarr.",
    twitterDescription: "Avis Lingarr : traduction de sous-titres auto-hébergée avec Ollama, LibreTranslate ou services cloud, avec installation.",
    audience: "Auto-hébergeurs qui gardent films et séries sur leur propre serveur, utilisent peut-être Radarr ou Sonarr et veulent traduire les sous-titres sans envoyer le texte à un service cloud.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "avis lingarr",
      "lingarr docker",
      "traduire sous-titres ollama",
      "traducteur de sous-titres auto-hébergé",
      "lingarr libretranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Lingarr traduit automatiquement les fichiers de sous-titres d'une bibliothèque Radarr ou Sonarr, et avec un modèle Ollama local ou votre propre serveur LibreTranslate le texte peut rester sur votre matériel.** Les services cloud de la liste sont facultatifs et reçoivent le texte. Il tourne dans un conteneur Docker sous AGPL-3.0.",
    quickAnswerTop: {
      fr: {
        question: "Lingarr peut-il traduire des sous-titres sans service cloud ?",
        answer: "Oui, selon la documentation : son service LocalAI fonctionne avec Ollama ou un point d'accès compatible OpenAI, et LibreTranslate peut tourner sur votre serveur.",
        bullets: [
          "AGPL-3.0 et gratuit ; les services cloud ajoutés facturent directement.",
          "Fonctionne dans Docker sur amd64 et arm64, dont Raspberry Pi et Apple Silicon.",
          "Les services sont essayés dans l'ordre ; un repli cloud peut recevoir le texte si le premier échoue."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Lingarr",
        anchor: "get-it"
      },
      {
        label: "En bref",
        anchor: "at-a-glance"
      },
      {
        label: "Fonctions",
        anchor: "what-is-lingarr"
      },
      {
        label: "Services de traduction",
        anchor: "translation-services"
      },
      {
        label: "Installer et configurer Lingarr",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d'utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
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
        label: "Lectures associées",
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
            text: "Lingarr est un service open source qui traduit les fichiers de sous-titres d’une bibliothèque de films et de séries avec le traducteur que vous configurez."
          },
          {
            type: "plain-terms",
            text: "Vous le reliez à vos dossiers multimédias ou à Radarr et Sonarr, choisissez un traducteur et les langues cibles, et il traduit les fichiers de sous-titres."
          }
        ],
        items: [
          "Point fort : traduction automatique des sous-titres de bibliothèques Radarr et Sonarr, avec option de modèle local.",
          "Local : LocalAI (Ollama ou compatible OpenAI) et LibreTranslate auto-hébergé.",
          "Cloud : OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft, Yandex.",
          "Installation par Docker sur amd64 et arm64 ; MySQL ou MariaDB par défaut.",
          "Dernière version 1.5.0 (20 novembre 2026) ; branche principale mise à jour le 25 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas essayé Lingarr en pratique. Cet article s'appuie sur les pages et le dépôt de l'éditeur."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Lingarr",
        content: [
          "**Lancez l’image Docker `ghcr.io/lingarr-translate/lingarr:latest` avec une base de données, vos dossiers multimédias montés sur `/movies` et `/tv` et le port 9876, puis ouvrez l’interface web.** La documentation fournit un fichier Docker Compose avec une base MariaDB ; PostgreSQL et SQLite sont aussi pris en charge."
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[lingarr.com](https://lingarr.com/)"
          },
          {
            "Élément": "Code source",
            Lien: "[Lingarr sur GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            "Élément": "Démarrage rapide",
            Lien: "[Guide d’installation](https://lingarr.com/getting-started/installation.html)"
          },
          {
            "Élément": "Services de traduction",
            Lien: "[Services de traduction](https://lingarr.com/translation-services/)"
          },
          {
            "Élément": "API HTTP",
            Lien: "[Référence de l’API HTTP](https://lingarr.com/developers/http-api.html)"
          },
          {
            "Élément": "Versions",
            Lien: "[Versions de Lingarr](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        note: "Lingarr fonctionne dans un conteneur Docker que vous installez depuis un terminal."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En bref",
        columns: [
          "Critère",
          "Lingarr"
        ],
        rows: [
          {
            "Critère": "Version",
            Lingarr: "1.5.0"
          },
          {
            "Critère": "Dernière mise à jour",
            Lingarr: "25 décembre 2026 (branche principale)"
          },
          {
            "Critère": "Licence",
            Lingarr: "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            Lingarr: "Docker sur amd64 et arm64 : Linux, Raspberry Pi, Apple Silicon"
          },
          {
            "Critère": "Base de données",
            Lingarr: "MySQL ou MariaDB par défaut ; PostgreSQL, SQLite"
          },
          {
            "Critère": "Traducteurs",
            Lingarr: "Locaux : Ollama, LocalAI, LibreTranslate ; 11 services cloud"
          },
          {
            "Critère": "Prix",
            Lingarr: "Gratuit ; les services cloud facturent à part"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "Ce que fait Lingarr",
        content: [
          "**Lingarr traduit les fichiers de sous-titres de votre bibliothèque de films et de séries avec le service de traduction de votre choix.** Il se connecte à Radarr et Sonarr et peut, selon la documentation, extraire les sous-titres texte incrustés dans les vidéos avant de les traduire.",
          "Les langues source et cible ont un ordre de priorité. La traduction par lots et la relecture sont disponibles pour les services d’IA, et une API REST ainsi qu’une interface de plugins sont documentées.",
          "L’extraction de sous-titres télécharge ffmpeg, environ 220 Mo, sauf si vous le copiez vous-même. Les sous-titres en image, comme PGS, sont ignorés."
        ]
      },
      details: {
        id: "translation-services",
        title: "Services de traduction et IA locale",
        content: [
          "**La voie locale utilise Ollama ou tout modèle ou routeur compatible OpenAI via le service LocalAI, ou un serveur LibreTranslate que vous hébergez.** Pour LocalAI, vous saisissez l’URL complète du point d’accès : une adresse se terminant par `completions`, comme `http://ollama:11434/v1/chat/completions`, utilise le protocole de chat compatible OpenAI, et toute autre adresse utilise le protocole generate.",
          "Les services cloud reçoivent le texte des sous-titres et exigent un compte chez le fournisseur, sauf Google, Bing, Microsoft et Yandex, qui n’ont pas besoin de clé d’API selon la documentation. DeepL ne prend pas en charge pt-BR.",
          "La relecture ne fonctionne qu’avec les services d’IA (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI et LocalAI). Elle revérifie chaque ligne et réécrit le fichier de sous-titres ; selon la documentation, Lingarr ne conserve aucune copie du texte précédent."
        ],
        columns: [
          "Voie",
          "Services cités dans la documentation"
        ],
        rows: [
          {
            Voie: "Modèle local",
            "Services cités dans la documentation": "LocalAI (Ollama ou compatible OpenAI)"
          },
          {
            Voie: "Traducteur auto-hébergé",
            "Services cités dans la documentation": "LibreTranslate"
          },
          {
            Voie: "IA cloud",
            "Services cités dans la documentation": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            Voie: "Traduction automatique cloud",
            "Services cités dans la documentation": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Lingarr",
        content: "**Lancez Lingarr avec une base de données, montez vos dossiers média et ouvrez le port 9876.**",
        numberedItems: [
          "Créez le réseau Docker attendu par l'exemple : `docker network create lingarr`.",
          "Prenez le fichier Compose du [guide d'installation](https://lingarr.com/getting-started/installation.html) ; il démarre `ghcr.io/lingarr-translate/lingarr:latest` avec MariaDB.",
          "Définissez vos mots de passe et montez les dossiers sur `/movies` et `/tv`, plus un dossier de configuration sur `/app/config`.",
          "Lancez `docker compose up -d` puis ouvrez `http://localhost:9876`.",
          "Ajoutez un service de traduction, les langues source et cible, puis reliez Radarr et Sonarr par URL et clé API."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        content: "**La documentation n'indique aucune exigence de RAM ou de GPU pour Lingarr lui-même.**",
        items: [
          "Docker sur amd64 ou arm64, dont Raspberry Pi et Apple Silicon.",
          "Un modèle local demande la mémoire du serveur Ollama ou autre qui l'exécute.",
          "L'extraction de sous-titres télécharge ffmpeg, environ 220 Mo."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**La [configuration LocalAI](https://lingarr.com/translation-services/ai-services.html) demande l'URL complète du point d'accès, pas une adresse de base.**",
        items: [
          "Une adresse finissant par `completions`, comme `http://ollama:11434/v1/chat/completions`, utilise le protocole de chat compatible OpenAI.",
          "Les autres, comme `http://ollama:11434/api/generate`, utilisent le protocole generate.",
          "Indiquez le modèle avec `LOCAL_AI_MODEL` ; une clé API n'est nécessaire que si votre serveur en exige une.",
          "La traduction par lots utilise la sortie structurée par défaut ; désactivez-la si un routeur renvoie des lignes dans la mauvaise langue."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'utilisation",
        content: "**Usages typiques :**",
        items: [
          "**Bibliothèque sous-titrée.** L'automatisation traduit les nouveaux épisodes et films.",
          "**Sous-titres intégrés.** Extrayez les sous-titres texte des vidéos puis traduisez-les.",
          "**Relire l'IA.** Lancez la relecture sur une demande ou une ligne.",
          "**Intégrer.** Utilisez l'API REST depuis vos scripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Pièges à éviter :**",
        items: [
          "Saisir une URL de base comme `http://localhost:8080` au lieu de l'URL complète du point d'accès LocalAI.",
          "Oublier de créer le réseau externe `lingarr` avant de démarrer l'exemple.",
          "Attendre la traduction des sous-titres image comme PGS ; ils sont ignorés.",
          "Laisser un service cloud en repli alors que le texte doit rester local."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Que le texte des sous-titres quitte votre machine dépend des services ajoutés : un modèle Ollama local ou votre LibreTranslate le garde sur votre réseau, pas les services cloud.**"
        ],
        items: [
          "Les services sont essayés dans l’ordre, le premier étant le principal. Si un service cloud figure en repli, le texte part en ligne dès que le principal échoue : vérifiez donc l’ordre.",
          "L’exemple LibreTranslate de la documentation utilise l’adresse publique `https://libretranslate.com` ; pointez l’URL vers votre propre serveur pour une configuration entièrement locale.",
          "La télémétrie est facultative et désactivée par défaut. Une fois activée, Lingarr envoie un rapport au plus tous les sept jours avec un identifiant d’installation aléatoire, selon la documentation.",
          "L’authentification est un réglage facultatif (`AUTH_ENABLED`) ; activez-la avant de rendre l’interface accessible depuis l’extérieur de votre réseau.",
          "L’extraction de sous-titres télécharge ffmpeg depuis Internet ; sans accès à Internet, copiez vous-même `ffmpeg` et `ffprobe` dans le dossier configuré.",
          "Nous n’avons trouvé ni politique de confidentialité ni mentions légales sur le site du projet."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarr face aux alternatives",
        content: [
          "Ces outils couvrent des parties du même terrain."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Lingarr",
            "À choisir si": "Vous voulez une traduction automatique des sous-titres pour une bibliothèque Radarr ou Sonarr, avec le choix entre traducteurs locaux ou cloud",
            Prix: "Gratuit"
          },
          {
            Outil: "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "À choisir si": "Vous voulez une API de traduction auto-hébergée pour le texte et les fichiers, que Lingarr peut aussi utiliser comme traducteur",
            Prix: "Gratuit"
          },
          {
            Outil: "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "À choisir si": "Vous voulez modifier et corriger des fichiers de sous-titres à la main sur un ordinateur de bureau",
            Prix: "Gratuit"
          },
          {
            Outil: "[Ollama](/fr/power-local-llm/ollama-review)",
            "À choisir si": "Vous voulez un serveur de modèles local que Lingarr peut appeler pour traduire",
            Prix: "Gratuit"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Lingarr est-il gratuit ?",
            a: "Oui. Il est open source sous AGPL-3.0. Les services cloud connectés facturent selon leurs conditions."
          },
          {
            q: "Fonctionne-t-il avec un modèle local ?",
            a: "Oui. Selon la documentation, le service LocalAI fonctionne avec Ollama ou un autre modèle ou routeur compatible OpenAI, et LibreTranslate peut être auto-hébergé."
          },
          {
            q: "Faut-il une carte graphique ?",
            a: "La documentation n'indique aucune exigence matérielle pour Lingarr. Un modèle local, servi par Ollama par exemple, a ses propres besoins."
          },
          {
            q: "Fonctionne-t-il avec Radarr et Sonarr ?",
            a: "Oui. La documentation de configuration liste URL et clés API pour les deux."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Lingarr convient bien aux auto-hébergeurs qui veulent des sous-titres traduits automatiquement et un texte gardé sur leur réseau avec Ollama ou LibreTranslate. Prévoyez Docker et une base de données, vérifiez l'ordre des services pour éviter un repli cloud inattendu, et activez l'authentification avant de l'exposer."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, licence et versions.",
          "[Site de Lingarr](https://lingarr.com/) — accueil de la documentation.",
          "[Installation](https://lingarr.com/getting-started/installation.html) — images, Docker Compose et bases de données.",
          "[Configuration](https://lingarr.com/getting-started/configuration.html) — variables d’environnement et télémétrie.",
          "[Services d’IA](https://lingarr.com/translation-services/ai-services.html) — LocalAI, IA cloud et relecture.",
          "[Traduction automatique](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL et autres.",
          "[API HTTP](https://lingarr.com/developers/http-api.html) — référence de l’API REST."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur LibreTranslate](/fr/power-local-llm/libretranslate-review) — une API de traduction auto-hébergée.",
          "[Avis sur Ollama](/fr/power-local-llm/ollama-review) — un serveur de modèles local.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-ja.webp",
    title: "Lingarrレビュー：ローカルAIも使えるセルフホスト型字幕翻訳",
    seoTitle: "Lingarrレビュー：ローカルAI対応の字幕翻訳ツール",
    intro: "Lingarrは、映画やドラマのライブラリにある字幕ファイルを翻訳するオープンソースのサービスです。テキストの送り先は、ローカルのOllamaモデルやセルフホストしたLibreTranslateサーバーのほか、DeepLやOpenAIなどのクラウドサービスも選べます。このレビューでは、導入方法、ローカルに残るものとオンラインに出るもの、比較対象を取り上げます。",
    metaDescription: "LingarrはDocker向けのAGPL-3.0字幕翻訳ツールで、ローカルのOllamaモデルやLibreTranslate、またはクラウドAPIを使え、RadarrとSonarrにも連携します。",
    twitterDescription: "Lingarrレビュー：Ollama、LibreTranslate、クラウドを使えるセルフホスト型字幕翻訳と導入手順。",
    audience: "映画やドラマを自分のサーバーに置き、RadarrやSonarrを使っている場合もあり、クラウドサービスにテキストを送らずに字幕を翻訳したいセルフホスト派向けです。",
    readTime: "読了5分",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "Lingarr レビュー",
      "Lingarr Docker",
      "字幕 翻訳 Ollama",
      "セルフホスト 字幕翻訳",
      "Lingarr LibreTranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**LingarrはRadarrやSonarrのライブラリの字幕ファイルを自動で翻訳し、ローカルのOllamaモデルや自前のLibreTranslateを使えばテキストを手元の機器に留められます。** 一覧のクラウドサービスは任意で、字幕テキストを受け取ります。AGPL-3.0のDockerコンテナです。",
    quickAnswerTop: {
      ja: {
        question: "Lingarrはクラウドなしで字幕を翻訳できますか？",
        answer: "はい。ドキュメントによると、LocalAIサービスはOllamaやOpenAI互換エンドポイントで動き、LibreTranslateは自分のサーバーで運用できます。",
        bullets: [
          "AGPL-3.0で無料。追加したクラウドサービスは直接課金されます。",
          "amd64とarm64のDockerで動作し、Raspberry PiとApple Siliconも含みます。",
          "サービスは順に試されるため、最初が失敗するとクラウドの予備にテキストが送られることがあります。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "すぐ分かる答え",
        anchor: "quick-answer"
      },
      {
        label: "Lingarrの入手",
        anchor: "get-it"
      },
      {
        label: "概要表",
        anchor: "at-a-glance"
      },
      {
        label: "できること",
        anchor: "what-is-lingarr"
      },
      {
        label: "翻訳サービス",
        anchor: "translation-services"
      },
      {
        label: "Lingarrのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作に必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage"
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
        label: "代替候補",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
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
            text: "Lingarrは、映画とドラマのライブラリにある字幕ファイルを、設定した翻訳サービスで翻訳するオープンソースのサービスです。"
          },
          {
            type: "plain-terms",
            text: "メディアフォルダまたはRadarrとSonarrに接続し、翻訳サービスと翻訳先の言語を選ぶと、字幕ファイルを翻訳します。"
          }
        ],
        items: [
          "特長：RadarrとSonarrの字幕を自動翻訳し、ローカルモデルも選べます。",
          "ローカル：LocalAI（OllamaやOpenAI互換）と自前のLibreTranslate。",
          "クラウド：OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI、DeepL、Google、Bing、Microsoft、Yandex。",
          "amd64とarm64のDockerで導入し、既定はMySQLまたはMariaDBです。",
          "最新版1.5.0（2026年11月20日）、メインブランチは2026年12月25日に更新。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはLingarrを実機で検証していません。本レビューは開発元の公開ページとリポジトリに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Lingarrの入手方法",
        content: [
          "**データベース、`/movies` と `/tv` にマウントしたメディアフォルダ、ポート9876を指定してDockerイメージ `ghcr.io/lingarr-translate/lingarr:latest` を起動し、Webインターフェースを開きます。** ドキュメントにはMariaDBを使うDocker Composeファイルがあり、PostgreSQLとSQLiteにも対応しています。"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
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
        note: "LingarrはDockerコンテナとして動き、ターミナルからセットアップします。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要表",
        columns: [
          "項目",
          "Lingarr"
        ],
        rows: [
          {
            "項目": "バージョン",
            Lingarr: "1.5.0"
          },
          {
            "項目": "最終更新",
            Lingarr: "2026年12月25日（メインブランチ）"
          },
          {
            "項目": "ライセンス",
            Lingarr: "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            Lingarr: "Docker（amd64・arm64）：Linux、Raspberry Pi、Apple Silicon"
          },
          {
            "項目": "データベース",
            Lingarr: "標準はMySQLまたはMariaDB。PostgreSQL、SQLiteも可"
          },
          {
            "項目": "翻訳サービス",
            Lingarr: "ローカル：Ollama、LocalAI、LibreTranslate。クラウド11種"
          },
          {
            "項目": "料金",
            Lingarr: "無料。クラウドサービスは別料金"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "Lingarrでできること",
        content: [
          "**Lingarrは、映画とドラマのライブラリにある字幕ファイルを、選んだ翻訳サービスで翻訳します。** RadarrとSonarrに接続でき、ドキュメントによると、動画に埋め込まれたテキスト字幕を取り出してから翻訳することもできます。",
          "翻訳元と翻訳先の言語には優先順位を付けられます。たとえば英語を翻訳元、日本語を翻訳先に設定できます。AIサービスにはバッチ翻訳と校正があり、REST APIとプラグイン用のインターフェースも文書化されています。",
          "字幕の取り出しでは、ffmpeg（約220MB）がダウンロードされます。自分でコピーすることもできます。PGSのような画像字幕はスキップされます。"
        ]
      },
      details: {
        id: "translation-services",
        title: "翻訳サービスとローカルAI",
        content: [
          "**ローカルで使う方法は、LocalAIサービス経由でOllamaやOpenAI互換のモデル・ルーターを使うか、自分でホストしたLibreTranslateサーバーを使うかです。** LocalAIでは完全なエンドポイントURLを入力します。`http://ollama:11434/v1/chat/completions` のように `completions` で終わるアドレスはOpenAI互換のチャットプロトコルを使い、それ以外のアドレスはgenerateプロトコルを使います。",
          "クラウドサービスには字幕のテキストが送られ、提供元のアカウントが必要です。ただしドキュメントによると、Google、Bing、Microsoft、YandexはAPIキーが不要です。DeepLはpt-BRに対応していません。",
          "校正はAIサービス（OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI、LocalAI）でのみ使えます。各行を再チェックして字幕ファイルを書き換え、ドキュメントによるとLingarrは以前のテキストのコピーを保持しません。"
        ],
        columns: [
          "方法",
          "ドキュメントに記載のサービス"
        ],
        rows: [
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
      setup: {
        id: "setup",
        title: "Lingarrのセットアップ手順",
        content: "**データベースとともにLingarrを動かし、メディアフォルダーを割り当てて9876番ポートを開きます。**",
        numberedItems: [
          "サンプルが想定するDockerネットワークを作成します：`docker network create lingarr`。",
          "[インストールガイド](https://lingarr.com/getting-started/installation.html)のComposeファイルを使うと、`ghcr.io/lingarr-translate/lingarr:latest`がMariaDBとともに起動します。",
          "パスワードを設定し、メディアを`/movies`と`/tv`、設定フォルダーを`/app/config`に割り当てます。",
          "`docker compose up -d`で起動し、`http://localhost:9876`を開きます。",
          "翻訳サービスを追加し、原文と訳文の言語を選び、URLとAPIキーでRadarrとSonarrを接続します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作に必要なハードウェア",
        content: "**ドキュメントはLingarr本体のRAMやGPUの要件を示していません。**",
        items: [
          "amd64またはarm64のDocker（Raspberry Pi、Apple Siliconを含む）。",
          "ローカルモデルの必要メモリは、実行するOllamaなどのサーバー側で決まります。",
          "字幕抽出ではffmpeg（約220 MB）をダウンロードします。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**[LocalAIの設定](https://lingarr.com/translation-services/ai-services.html)にはベースアドレスではなく完全なURLを入力します。**",
        items: [
          "`http://ollama:11434/v1/chat/completions`のように`completions`で終わるアドレスはOpenAI互換チャット形式になります。",
          "`http://ollama:11434/api/generate`などはgenerate形式です。",
          "モデル名は`LOCAL_AI_MODEL`で指定し、APIキーはサーバーが要求する場合のみ必要です。",
          "一括翻訳は既定で構造化出力を使います。ルーターが別の言語を返すときは無効にします。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**主な使い方です。**",
        items: [
          "**字幕の自動整備。** 新しいエピソードや映画を自動で翻訳します。",
          "**内蔵字幕の翻訳。** 動画からテキスト字幕を抽出して翻訳します。",
          "**AI出力の確認。** 依頼単位や1行単位で校正を実行します。",
          "**連携。** 自分のスクリプトからREST APIを使います。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**避けたいミスです。**",
        items: [
          "LocalAIのエンドポイントに`http://localhost:8080`のようなベースURLを入れること。完全なURLが必要です。",
          "サンプル起動前に外部ネットワーク`lingarr`を作り忘れること。",
          "PGSなどの画像字幕が翻訳されると思うこと。スキップされます。",
          "テキストを手元に留めたいのにクラウドを予備に残すこと。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制限",
        content: [
          "**字幕テキストが機器の外に出るかは追加するサービス次第です。ローカルのOllamaや自前のLibreTranslateはネットワーク内に留め、クラウドは留めません。**"
        ],
        items: [
          "サービスは順番に試され、先頭が主のサービスです。クラウドサービスを代替に入れていると、主のサービスが失敗するたびにテキストがオンラインへ送られるため、順序を確認してください。",
          "ドキュメントのLibreTranslateの例は公開アドレス `https://libretranslate.com` を使っています。完全にローカルで動かすには、URLを自分のサーバーに向けてください。",
          "テレメトリーはオプトインで、初期状態では無効です。有効にすると、ドキュメントによれば、ランダムなインストールIDを付けたレポートを最大7日に1回送信します。",
          "認証は任意の設定（`AUTH_ENABLED`）です。ネットワークの外から画面に到達できるようにする前に有効にしてください。",
          "字幕の取り出しではffmpegをインターネットからダウンロードします。インターネットに接続できない場合は、`ffmpeg` と `ffprobe` を設定したフォルダに自分でコピーしてください。",
          "プロジェクトのウェブサイトには、プライバシーポリシーも運営者情報の表示も見当たりませんでした。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarrと代替候補",
        content: [
          "次のツールは、同じ領域の一部をカバーします。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "料金"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Lingarrは無料ですか？",
            a: "はい。AGPL-3.0のオープンソースです。接続するクラウドサービスはそれぞれの条件で課金されます。"
          },
          {
            q: "ローカルモデルで使えますか？",
            a: "はい。ドキュメントによると、LocalAIサービスはOllamaやOpenAI互換のモデル・ルーターで動き、LibreTranslateも自前で運用できます。"
          },
          {
            q: "GPUは必要ですか？",
            a: "Lingarr本体の要件は示されていません。Ollamaなどで動かすローカルモデルには別途メモリやGPUが必要です。"
          },
          {
            q: "RadarrやSonarrに対応しますか？",
            a: "はい。設定ドキュメントに両方のURLとAPIキーの項目があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "字幕を自動翻訳し、OllamaやLibreTranslateでテキストを自分のネットワークに留めたいセルフホスト派に向いています。Dockerとデータベースを用意し、意図しないクラウド送信がないようサービスの順序を確認し、公開前に認証を有効にしてください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README、ライセンス、リリース。",
          "[Lingarr公式サイト](https://lingarr.com/) — ドキュメントのトップ。",
          "[インストール](https://lingarr.com/getting-started/installation.html) — イメージ、Docker Compose、データベース。",
          "[設定](https://lingarr.com/getting-started/configuration.html) — 環境変数とテレメトリー。",
          "[AIサービス](https://lingarr.com/translation-services/ai-services.html) — LocalAI、クラウドAI、校正。",
          "[機械翻訳](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate、DeepLなど。",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — REST APIのリファレンス。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — セルフホストの翻訳API。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — ローカルのモデルサーバー。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-zh.webp",
    title: "Lingarr 评测：可用本地 AI 的自托管字幕翻译",
    seoTitle: "Lingarr 评测：可用本地 AI 的自托管字幕翻译工具",
    intro: "Lingarr 是开源服务，用来翻译你的电影和剧集库中的字幕文件。它可以把文本交给本地的 Ollama 模型或自托管的 LibreTranslate 服务器，也可以交给 DeepL、OpenAI 等云服务。本评测介绍安装方式、哪些内容留在本地、哪些会联网，以及可比较的同类工具。",
    metaDescription: "Lingarr 是用 Docker 运行的 AGPL-3.0 字幕翻译工具：可用本地 Ollama 模型、LibreTranslate 或云端 API，并支持对接 Radarr 和 Sonarr。",
    twitterDescription: "Lingarr 评测：用 Ollama、LibreTranslate 或云服务自托管翻译字幕，附安装步骤。",
    audience: "把电影和剧集放在自己的服务器上、可能使用 Radarr 或 Sonarr，并希望翻译字幕时不把文本发给云服务的自托管用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "Lingarr 评测",
      "Lingarr Docker",
      "字幕翻译 Ollama",
      "自托管字幕翻译",
      "Lingarr LibreTranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Lingarr 自动翻译 Radarr 或 Sonarr 媒体库的字幕文件，使用本地 Ollama 模型或自建 LibreTranslate 时，文本可以留在自己的设备上。** 列出的云服务为可选项，会接收字幕文本。它以 Docker 容器运行，采用 AGPL-3.0。",
    quickAnswerTop: {
      zh: {
        question: "Lingarr 能不依赖云服务翻译字幕吗？",
        answer: "可以。据文档，其 LocalAI 服务支持 Ollama 或兼容 OpenAI 的接口，LibreTranslate 可运行在自己的服务器上。",
        bullets: [
          "AGPL-3.0 且免费；添加的云服务单独计费。",
          "可在 amd64 和 arm64 的 Docker 上运行，包括树莓派和 Apple Silicon。",
          "服务按顺序尝试，首选失败时云端备用服务可能收到文本。"
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Lingarr",
        anchor: "get-it"
      },
      {
        label: "概览",
        anchor: "at-a-glance"
      },
      {
        label: "功能",
        anchor: "what-is-lingarr"
      },
      {
        label: "翻译服务",
        anchor: "translation-services"
      },
      {
        label: "Lingarr 安装与设置步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见问题与错误",
        anchor: "common-mistakes"
      },
      {
        label: "隐私与限制",
        anchor: "privacy"
      },
      {
        label: "同类工具",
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
            text: "Lingarr 是开源服务，用你配置的翻译服务来翻译电影和剧集库中的字幕文件。"
          },
          {
            type: "plain-terms",
            text: "把它连接到媒体文件夹或 Radarr 和 Sonarr，选择翻译服务和目标语言，它就会翻译字幕文件。"
          }
        ],
        items: [
          "亮点：为 Radarr 和 Sonarr 媒体库自动翻译字幕，可选本地模型。",
          "本地：LocalAI（Ollama 或兼容 OpenAI）和自建 LibreTranslate。",
          "云端：OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI、DeepL、Google、Bing、Microsoft、Yandex。",
          "在 amd64 和 arm64 上用 Docker 安装，默认使用 MySQL 或 MariaDB。",
          "最新版本 1.5.0（2026 年 11 月 20 日），主分支于 2026 年 12 月 25 日更新。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Lingarr 进行实际上手测试。本文依据开发者的公开页面和代码仓库。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取 Lingarr",
        content: [
          "**运行 Docker 镜像 `ghcr.io/lingarr-translate/lingarr:latest`，配上数据库、挂载到 `/movies` 和 `/tv` 的媒体文件夹以及 9876 端口，然后打开网页界面。** 文档提供了带 MariaDB 数据库的 Docker Compose 文件；也支持 PostgreSQL 和 SQLite。"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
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
        note: "Lingarr 以 Docker 容器运行，需在终端中完成设置。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概览",
        columns: [
          "项目",
          "Lingarr"
        ],
        rows: [
          {
            "项目": "版本",
            Lingarr: "1.5.0"
          },
          {
            "项目": "最后更新",
            Lingarr: "2026年12月25日（主分支）"
          },
          {
            "项目": "许可证",
            Lingarr: "AGPL-3.0"
          },
          {
            "项目": "平台",
            Lingarr: "Docker（amd64、arm64）：Linux、树莓派、Apple Silicon"
          },
          {
            "项目": "数据库",
            Lingarr: "默认 MySQL 或 MariaDB；也支持 PostgreSQL、SQLite"
          },
          {
            "项目": "翻译服务",
            Lingarr: "本地：Ollama、LocalAI、LibreTranslate；11 种云服务"
          },
          {
            "项目": "价格",
            Lingarr: "免费；云服务另行计费"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "Lingarr 的功能",
        content: [
          "**Lingarr 用你选择的翻译服务来翻译电影和剧集库中的字幕文件。** 它可连接 Radarr 和 Sonarr，据文档还能先提取视频中内嵌的文本字幕再翻译。",
          "源语言和目标语言有优先顺序。AI 服务支持批量翻译和校对，文档还介绍了 REST API 和插件接口。",
          "字幕提取会下载 ffmpeg，约 220 MB，除非你自己复制进去。PGS 等图像字幕会被跳过。"
        ]
      },
      details: {
        id: "translation-services",
        title: "翻译服务与本地 AI",
        content: [
          "**本地方式是通过 LocalAI 服务使用 Ollama 或任何兼容 OpenAI 的模型或路由器，或使用你自己托管的 LibreTranslate 服务器。** 使用 LocalAI 时需要填写完整的端点 URL：以 `completions` 结尾的地址（例如 `http://ollama:11434/v1/chat/completions`）使用兼容 OpenAI 的聊天协议，其他地址使用 generate 协议。",
          "云服务会收到字幕文本，并需要在服务商处开通账户；据文档，Google、Bing、Microsoft 和 Yandex 不需要 API 密钥。DeepL 不支持 pt-BR。",
          "校对仅适用于 AI 服务（OpenAI、Anthropic、Gemini、DeepSeek、Mistral、xAI 和 LocalAI）。它会逐行复查并重写字幕文件，据文档，Lingarr 不保留之前文本的副本。"
        ],
        columns: [
          "方式",
          "文档中列出的服务"
        ],
        rows: [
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
      setup: {
        id: "setup",
        title: "Lingarr 安装与设置步骤",
        content: "**用数据库运行 Lingarr，挂载媒体文件夹并开放 9876 端口。**",
        numberedItems: [
          "创建示例所需的 Docker 网络：`docker network create lingarr`。",
          "使用[安装指南](https://lingarr.com/getting-started/installation.html)中的 Compose 文件，它会用 MariaDB 启动 `ghcr.io/lingarr-translate/lingarr:latest`。",
          "设置自己的密码，将媒体目录挂载到 `/movies` 和 `/tv`，配置目录挂载到 `/app/config`。",
          "运行 `docker compose up -d`，打开 `http://localhost:9876`。",
          "添加翻译服务，设定源语言和目标语言，用 URL 和 API 密钥连接 Radarr 和 Sonarr。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**文档未给出 Lingarr 本身的内存或 GPU 要求。**",
        items: [
          "amd64 或 arm64 的 Docker，包括树莓派和 Apple Silicon。",
          "本地模型所需内存取决于运行它的 Ollama 等服务器。",
          "字幕提取会下载约 220 MB 的 ffmpeg。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**[LocalAI 设置](https://lingarr.com/translation-services/ai-services.html)需要完整的接口 URL，而非基础地址。**",
        items: [
          "以 `completions` 结尾的地址（如 `http://ollama:11434/v1/chat/completions`）使用兼容 OpenAI 的对话协议。",
          "其他地址（如 `http://ollama:11434/api/generate`）使用 generate 协议。",
          "用 `LOCAL_AI_MODEL` 指定模型名；仅当服务器要求时才需要 API 密钥。",
          "批量翻译默认使用结构化输出；若路由器返回错误语言的行，请关闭它。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**常见用法：**",
        items: [
          "**保持媒体库有字幕。** 自动化翻译新剧集和电影。",
          "**翻译内嵌字幕。** 从视频提取文本字幕后翻译。",
          "**复核 AI 结果。** 对整个请求或单行执行校对。",
          "**集成。** 在脚本中使用 REST API。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与错误",
        content: "**应避免的错误：**",
        items: [
          "把 `http://localhost:8080` 这样的基础 URL 填作 LocalAI 接口，需要完整 URL。",
          "启动示例前忘记创建外部网络 `lingarr`。",
          "指望翻译 PGS 等图形字幕，它们会被跳过。",
          "文本必须留在本地时却保留云端备用服务。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**字幕文本是否离开你的设备取决于添加的服务：本地 Ollama 或自建 LibreTranslate 留在网络内，云服务则不然。**"
        ],
        items: [
          "服务按顺序尝试，第一个是主服务。如果列表中有云服务作为备用，主服务一旦失败，文本就会发往网上，因此请检查顺序。",
          "文档中的 LibreTranslate 示例使用公共地址 `https://libretranslate.com`；若要完全本地运行，请把 URL 指向你自己的服务器。",
          "遥测是可选加入的，默认关闭。据文档，启用后 Lingarr 最多每七天提交一次报告，并附带一个随机生成的安装标识。",
          "认证是一个可选设置（`AUTH_ENABLED`）；在让界面可从你的网络之外访问之前，请先启用。",
          "字幕提取会从互联网下载 ffmpeg；没有互联网时，请自行把 `ffmpeg` 和 `ffprobe` 复制到配置的文件夹。",
          "我们在项目网站上没有找到隐私政策或运营者信息声明。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarr 与同类工具对比",
        content: [
          "这些工具覆盖相同领域的一部分。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Lingarr 免费吗？",
            a: "是的。它是 AGPL-3.0 开源软件，连接的云服务按各自条款收费。"
          },
          {
            q: "能用本地模型吗？",
            a: "可以。据文档，LocalAI 服务支持 Ollama 或其他兼容 OpenAI 的模型或路由器，LibreTranslate 也可自建。"
          },
          {
            q: "需要 GPU 吗？",
            a: "文档未给出 Lingarr 本身的硬件要求；用 Ollama 等运行的本地模型另有内存和 GPU 需求。"
          },
          {
            q: "支持 Radarr 和 Sonarr 吗？",
            a: "支持。配置文档列有两者的 URL 和 API 密钥设置。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Lingarr 很适合希望自动翻译字幕、并借助 Ollama 或 LibreTranslate 把文本留在自己网络内的自托管用户。请准备 Docker 和数据库，检查服务顺序以免意外用到云端备用，对外开放前启用身份验证。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README、许可证和发布版本。",
          "[Lingarr 官网](https://lingarr.com/) — 文档首页。",
          "[安装](https://lingarr.com/getting-started/installation.html) — 镜像、Docker Compose 和数据库。",
          "[配置](https://lingarr.com/getting-started/configuration.html) — 环境变量和遥测。",
          "[AI 服务](https://lingarr.com/translation-services/ai-services.html) — LocalAI、云端 AI 和校对。",
          "[机器翻译](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate、DeepL 等。",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — REST API 参考。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[LibreTranslate 点评](/zh/power-local-llm/libretranslate-review) — 自托管翻译 API。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 本地模型服务器。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-pt.webp",
    title: "Análise do Lingarr: tradução de legendas auto-hospedada com IA local",
    seoTitle: "Análise do Lingarr: legendas auto-hospedadas e IA local",
    intro: "O Lingarr é um serviço de código aberto que traduz arquivos de legendas da sua biblioteca de filmes e séries. Ele pode enviar o texto a um modelo local do Ollama ou a um servidor LibreTranslate auto-hospedado, ou a serviços na nuvem como DeepL e OpenAI. Esta análise cobre a instalação, o que fica local, o que vai para a internet e com o que compará-lo.",
    metaDescription: "O Lingarr é um tradutor de legendas AGPL-3.0 para Docker: modelo local do Ollama, LibreTranslate ou APIs na nuvem, com integração ao Radarr e Sonarr.",
    twitterDescription: "Análise do Lingarr: legendas traduzidas em servidor próprio com Ollama, LibreTranslate ou nuvem, com instalação.",
    audience: "Quem se auto-hospeda, guarda filmes e séries no próprio servidor, talvez use Radarr ou Sonarr e quer traduzir legendas sem enviar o texto a um serviço na nuvem.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "análise lingarr",
      "lingarr docker",
      "traduzir legendas ollama",
      "tradutor de legendas auto-hospedado",
      "lingarr libretranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Lingarr traduz automaticamente os arquivos de legendas de uma biblioteca do Radarr ou Sonarr, e com um modelo local do Ollama ou seu servidor LibreTranslate o texto pode ficar no seu hardware.** Os serviços em nuvem da lista são opcionais e recebem o texto. Ele roda em contêiner Docker sob AGPL-3.0.",
    quickAnswerTop: {
      pt: {
        question: "O Lingarr traduz legendas sem serviço em nuvem?",
        answer: "Sim, segundo a documentação: o serviço LocalAI funciona com Ollama ou um endpoint compatível com OpenAI, e o LibreTranslate pode rodar no seu servidor.",
        bullets: [
          "AGPL-3.0 e grátis; serviços em nuvem adicionados cobram diretamente.",
          "Roda em Docker em amd64 e arm64, inclusive Raspberry Pi e Apple Silicon.",
          "Os serviços são tentados em ordem; um fallback em nuvem pode receber o texto se o primeiro falhar."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Lingarr",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que ele faz",
        anchor: "what-is-lingarr"
      },
      {
        label: "Serviços de tradução",
        anchor: "translation-services"
      },
      {
        label: "Como configurar o Lingarr",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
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
        label: "FAQ",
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
        label: "Leituras relacionadas",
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
            text: "O Lingarr é um serviço de código aberto que traduz arquivos de legendas de uma biblioteca de filmes e séries com o tradutor que você configurar."
          },
          {
            type: "plain-terms",
            text: "Você o conecta às suas pastas de mídia ou ao Radarr e ao Sonarr, escolhe um tradutor e os idiomas de destino, e ele traduz os arquivos de legendas."
          }
        ],
        items: [
          "Destaque: tradução automática de legendas para bibliotecas do Radarr e Sonarr, com opção de modelo local.",
          "Local: LocalAI (Ollama ou compatível com OpenAI) e LibreTranslate auto-hospedado.",
          "Nuvem: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft, Yandex.",
          "Instala com Docker em amd64 e arm64; por padrão MySQL ou MariaDB.",
          "Última versão 1.5.0 (20 de novembro de 2026); branch principal atualizada em 25 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou Lingarr na prática. Esta análise se baseia nas páginas e no repositório do desenvolvedor."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter o Lingarr",
        content: [
          "**Execute a imagem Docker `ghcr.io/lingarr-translate/lingarr:latest` com um banco de dados, suas pastas de mídia montadas em `/movies` e `/tv` e a porta 9876, e abra a interface web.** A documentação traz um arquivo Docker Compose com um banco MariaDB; PostgreSQL e SQLite também são aceitos."
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[lingarr.com](https://lingarr.com/)"
          },
          {
            Item: "Código-fonte",
            Link: "[Lingarr no GitHub](https://github.com/lingarr-translate/lingarr)"
          },
          {
            Item: "Início rápido",
            Link: "[Guia de instalação](https://lingarr.com/getting-started/installation.html)"
          },
          {
            Item: "Serviços de tradução",
            Link: "[Serviços de tradução](https://lingarr.com/translation-services/)"
          },
          {
            Item: "API HTTP",
            Link: "[Referência da API HTTP](https://lingarr.com/developers/http-api.html)"
          },
          {
            Item: "Versões",
            Link: "[Versões do Lingarr](https://github.com/lingarr-translate/lingarr/releases)"
          }
        ],
        note: "O Lingarr roda como contêiner Docker que você configura pelo terminal."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Lingarr"
        ],
        rows: [
          {
            Atributo: "Versão",
            Lingarr: "1.5.0"
          },
          {
            Atributo: "Última atualização",
            Lingarr: "25 de dezembro de 2026 (branch principal)"
          },
          {
            Atributo: "Licença",
            Lingarr: "AGPL-3.0"
          },
          {
            Atributo: "Plataforma",
            Lingarr: "Docker em amd64 e arm64: Linux, Raspberry Pi, Apple Silicon"
          },
          {
            Atributo: "Banco de dados",
            Lingarr: "MySQL ou MariaDB por padrão; PostgreSQL, SQLite"
          },
          {
            Atributo: "Tradutores",
            Lingarr: "Locais: Ollama, LocalAI, LibreTranslate; 11 serviços na nuvem"
          },
          {
            Atributo: "Preço",
            Lingarr: "Grátis; os serviços na nuvem cobram à parte"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "O que o Lingarr faz",
        content: [
          "**O Lingarr traduz os arquivos de legendas da sua biblioteca de filmes e séries com o serviço de tradução que você escolher.** Ele se conecta ao Radarr e ao Sonarr e, segundo a documentação, pode extrair legendas de texto embutidas nos vídeos antes de traduzi-las.",
          "Os idiomas de origem e de destino têm uma ordem de prioridade. A tradução em lote e a revisão estão disponíveis para os serviços de IA, e uma API REST e uma interface de plugins estão documentadas.",
          "A extração de legendas baixa o ffmpeg, cerca de 220 MB, a menos que você o copie manualmente. Legendas em imagem, como PGS, são ignoradas."
        ]
      },
      details: {
        id: "translation-services",
        title: "Serviços de tradução e IA local",
        content: [
          "**O caminho local usa o Ollama ou qualquer modelo ou roteador compatível com a OpenAI pelo serviço LocalAI, ou um servidor LibreTranslate que você hospeda.** No LocalAI você informa a URL completa do endpoint: um endereço terminado em `completions`, como `http://ollama:11434/v1/chat/completions`, usa o protocolo de chat compatível com a OpenAI, e qualquer outro usa o protocolo generate.",
          "Os serviços na nuvem recebem o texto das legendas e exigem uma conta no provedor, exceto Google, Bing, Microsoft e Yandex, que não precisam de chave de API segundo a documentação. O DeepL não oferece suporte a pt-BR.",
          "A revisão só funciona com serviços de IA (OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI e LocalAI). Ela reconfere cada linha e reescreve o arquivo de legendas; a documentação diz que o Lingarr não guarda cópia do texto anterior."
        ],
        columns: [
          "Caminho",
          "Serviços citados na documentação"
        ],
        rows: [
          {
            Caminho: "Modelo local",
            "Serviços citados na documentação": "LocalAI (Ollama ou compatível com a OpenAI)"
          },
          {
            Caminho: "Tradutor auto-hospedado",
            "Serviços citados na documentação": "LibreTranslate"
          },
          {
            Caminho: "IA na nuvem",
            "Serviços citados na documentação": "OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI"
          },
          {
            Caminho: "Tradução automática na nuvem",
            "Serviços citados na documentação": "DeepL, Google, Bing, Microsoft, Yandex"
          }
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o Lingarr",
        content: "**Rode o Lingarr com banco de dados, monte as pastas de mídia e abra a porta 9876.**",
        numberedItems: [
          "Crie a rede Docker esperada pelo exemplo: `docker network create lingarr`.",
          "Use o arquivo Compose do [guia de instalação](https://lingarr.com/getting-started/installation.html); ele inicia `ghcr.io/lingarr-translate/lingarr:latest` com MariaDB.",
          "Defina suas senhas e monte as pastas em `/movies` e `/tv`, além de uma pasta de configuração em `/app/config`.",
          "Inicie com `docker compose up -d` e abra `http://localhost:9876`.",
          "Adicione um serviço de tradução, idiomas de origem e destino e conecte Radarr e Sonarr com URL e chave de API."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**A documentação não informa exigência de RAM ou GPU para o Lingarr.**",
        items: [
          "Docker em amd64 ou arm64, inclusive Raspberry Pi e Apple Silicon.",
          "Um modelo local exige a memória do servidor Ollama ou outro que o execute.",
          "A extração de legendas baixa o ffmpeg, cerca de 220 MB."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**A [configuração do LocalAI](https://lingarr.com/translation-services/ai-services.html) pede a URL completa do endpoint, não um endereço base.**",
        items: [
          "Um endereço terminado em `completions`, como `http://ollama:11434/v1/chat/completions`, usa o protocolo de chat compatível com OpenAI.",
          "Outros, como `http://ollama:11434/api/generate`, usam o protocolo generate.",
          "Defina o modelo com `LOCAL_AI_MODEL`; a chave de API só é necessária se o servidor exigir.",
          "A tradução em lote usa saída estruturada por padrão; desative se um roteador devolver linhas no idioma errado."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Usos típicos:**",
        items: [
          "**Biblioteca legendada.** A automação traduz novos episódios e filmes.",
          "**Legendas embutidas.** Extraia legendas de texto dos vídeos e traduza.",
          "**Revisar a IA.** Faça a revisão de um pedido ou de uma linha.",
          "**Integrar.** Use a API REST nos seus scripts."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Erros a evitar:**",
        items: [
          "Informar uma URL base como `http://localhost:8080` em vez da URL completa do endpoint LocalAI.",
          "Esquecer de criar a rede externa `lingarr` antes de iniciar o exemplo.",
          "Esperar a tradução de legendas em imagem como PGS; elas são ignoradas.",
          "Deixar um serviço em nuvem como fallback quando o texto precisa ficar local."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Se o texto das legendas sai do seu computador depende dos serviços: um modelo local do Ollama ou seu LibreTranslate o mantêm na rede, a nuvem não.**"
        ],
        items: [
          "Os serviços são tentados em ordem, e o primeiro é o principal. Se um serviço na nuvem estiver como reserva, o texto vai para a internet sempre que o principal falhar; por isso, confira a ordem.",
          "O exemplo do LibreTranslate na documentação usa o endereço público `https://libretranslate.com`; aponte a URL para o seu próprio servidor para uma configuração totalmente local.",
          "A telemetria é opcional e vem desligada por padrão. Quando ativada, o Lingarr envia um relatório no máximo a cada sete dias com um identificador de instalação aleatório, segundo a documentação.",
          "A autenticação é uma configuração opcional (`AUTH_ENABLED`); ative-a antes de tornar a interface acessível de fora da sua rede.",
          "A extração de legendas baixa o ffmpeg da internet; sem acesso à internet, copie você mesmo `ffmpeg` e `ffprobe` para a pasta configurada.",
          "Não encontramos política de privacidade nem identificação legal no site do projeto."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarr e alternativas",
        content: [
          "Estas ferramentas cobrem partes do mesmo terreno."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Lingarr",
            "Escolha se": "Você quer tradução automática de legendas para uma biblioteca do Radarr ou do Sonarr, com tradutores locais ou na nuvem à escolha",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Escolha se": "Você quer uma API de tradução auto-hospedada para texto e arquivos, que o Lingarr também pode usar como tradutor",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Escolha se": "Você quer editar e corrigir arquivos de legendas manualmente no desktop",
            "Preço": "Grátis"
          },
          {
            Ferramenta: "[Ollama](/pt/power-local-llm/ollama-review)",
            "Escolha se": "Você quer um servidor de modelos local que o Lingarr possa chamar para traduzir",
            "Preço": "Grátis"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Lingarr é grátis?",
            a: "Sim. É open source sob AGPL-3.0. Serviços em nuvem conectados cobram nos próprios termos."
          },
          {
            q: "Funciona com modelo local?",
            a: "Sim. Segundo a documentação, o serviço LocalAI funciona com Ollama ou outro modelo ou roteador compatível com OpenAI, e o LibreTranslate pode ser auto-hospedado."
          },
          {
            q: "Precisa de GPU?",
            a: "A documentação não informa exigência para o Lingarr. Um modelo local, no Ollama por exemplo, tem as próprias exigências."
          },
          {
            q: "Funciona com Radarr e Sonarr?",
            a: "Sim. A documentação de configuração lista URL e chave de API dos dois."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Lingarr combina com quem auto-hospeda e quer legendas traduzidas automaticamente, mantendo o texto na própria rede com Ollama ou LibreTranslate. Conte com Docker e banco de dados, confira a ordem dos serviços para evitar um fallback em nuvem inesperado e ative a autenticação antes de expor."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, licença e versões.",
          "[Site do Lingarr](https://lingarr.com/) — página inicial da documentação.",
          "[Instalação](https://lingarr.com/getting-started/installation.html) — imagens, Docker Compose e bancos de dados.",
          "[Configuração](https://lingarr.com/getting-started/configuration.html) — variáveis de ambiente e telemetria.",
          "[Serviços de IA](https://lingarr.com/translation-services/ai-services.html) — LocalAI, IA na nuvem e revisão.",
          "[Tradução automática](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL e outros.",
          "[API HTTP](https://lingarr.com/developers/http-api.html) — referência da API REST."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — uma API de tradução auto-hospedada.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um servidor de modelos local.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-ar.webp",
    title: "مراجعة Lingarr: ترجمة ترجمات نصية ذاتية الاستضافة بذكاء محلي",
    seoTitle: "مراجعة Lingarr: ترجمة الترجمات النصية بذكاء محلي",
    intro: "Lingarr خدمة مفتوحة المصدر تترجم ملفات الترجمات النصية لمكتبة أفلامك ومسلسلاتك. يمكنها إرسال النص إلى نموذج Ollama محلي أو إلى خادم LibreTranslate مستضاف ذاتيًا، أو إلى خدمات سحابية مثل DeepL وOpenAI. تتناول هذه المراجعة التثبيت وما يبقى محليًا وما يخرج إلى الإنترنت وما يمكن مقارنته به.",
    metaDescription: "Lingarr مترجم ترجمات نصية بترخيص AGPL-3.0 لـ Docker: استخدم نموذج Ollama محليًا أو LibreTranslate أو واجهات سحابية، مع تكامل مع Radarr وSonarr.",
    twitterDescription: "مراجعة Lingarr: ترجمة ترجمات نصية ذاتية الاستضافة مع Ollama أو LibreTranslate أو السحابة، مع خطوات التثبيت.",
    audience: "للمستضيفين الذاتيين الذين يحتفظون بأفلامهم ومسلسلاتهم على خادمهم، وربما يستخدمون Radarr أو Sonarr، ويريدون ترجمة الترجمات النصية دون إرسال النص إلى خدمة سحابية.",
    readTime: "قراءة 5 دقائق",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "مراجعة lingarr",
      "lingarr docker",
      "ترجمة الترجمات النصية ollama",
      "مترجم ترجمات ذاتي الاستضافة",
      "lingarr libretranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يترجم Lingarr تلقائيًا ملفات الترجمة النصية لمكتبة Radarr أو Sonarr، ومع نموذج Ollama محلي أو خادم LibreTranslate خاص بك يمكن أن يبقى النص على عتادك.** خدمات السحابة في القائمة اختيارية وتستقبل النص. يعمل في حاوية Docker بترخيص AGPL-3.0.",
    quickAnswerTop: {
      ar: {
        question: "هل يترجم Lingarr دون خدمة سحابية؟",
        answer: "نعم وفق الوثائق: تعمل خدمة LocalAI فيه مع Ollama أو أي واجهة متوافقة مع OpenAI، ويمكن تشغيل LibreTranslate على خادمك.",
        bullets: [
          "AGPL-3.0 ومجاني، والخدمات السحابية المضافة تحاسبك مباشرة.",
          "يعمل في Docker على amd64 وarm64 ومنها Raspberry Pi وApple Silicon.",
          "تُجرَّب الخدمات بالترتيب، وقد يستقبل الاحتياطي السحابي النص إن فشل الأول."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Lingarr",
        anchor: "get-it"
      },
      {
        label: "نظرة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما يفعله",
        anchor: "what-is-lingarr"
      },
      {
        label: "خدمات الترجمة",
        anchor: "translation-services"
      },
      {
        label: "خطوات إعداد Lingarr",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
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
            text: "Lingarr خدمة مفتوحة المصدر تترجم ملفات الترجمات النصية لمكتبة أفلام ومسلسلات بالمترجم الذي تضبطه."
          },
          {
            type: "plain-terms",
            text: "تربطه بمجلدات الوسائط أو بـ Radarr وSonarr، وتختار مترجمًا ولغات هدف، فيترجم ملفات الترجمات."
          }
        ],
        items: [
          "الميزة البارزة: ترجمة تلقائية لمكتبات Radarr وSonarr مع خيار نموذج محلي.",
          "محليًا: LocalAI (‏Ollama أو متوافق مع OpenAI) وLibreTranslate ذاتي الاستضافة.",
          "سحابيًا: OpenAI وAnthropic وGemini وDeepSeek وMistral وxAI وDeepL وGoogle وBing وMicrosoft وYandex.",
          "يُثبَّت عبر Docker على amd64 وarm64، وقاعدة البيانات الافتراضية MySQL أو MariaDB.",
          "أحدث إصدار 1.5.0 (20 نوفمبر 2026)، وحُدّث الفرع الرئيسي في 25 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يجرّب PromptQuorum Lingarr عمليًا. تستند هذه المراجعة إلى صفحات المطوّر ومستودعه."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل على Lingarr",
        content: [
          "**شغّل صورة Docker المسماة `ghcr.io/lingarr-translate/lingarr:latest` مع قاعدة بيانات ومجلدات الوسائط المركَّبة على `/movies` و`/tv` والمنفذ 9876، ثم افتح الواجهة.** يقدّم التوثيق ملف Docker Compose بقاعدة بيانات MariaDB؛ كما يُدعم PostgreSQL وSQLite."
        ],
        columns: [
          "البند",
          "الرابط"
        ],
        rows: [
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
        note: "يعمل Lingarr كحاوية Docker تُعدّها من سطر الأوامر."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "نظرة سريعة",
        columns: [
          "البند",
          "Lingarr"
        ],
        rows: [
          {
            "البند": "الإصدار",
            Lingarr: "1.5.0"
          },
          {
            "البند": "آخر تحديث",
            Lingarr: "25 ديسمبر 2026 (الفرع الرئيسي)"
          },
          {
            "البند": "الرخصة",
            Lingarr: "AGPL-3.0"
          },
          {
            "البند": "المنصة",
            Lingarr: "Docker على amd64 وarm64: Linux وRaspberry Pi وApple Silicon"
          },
          {
            "البند": "قاعدة البيانات",
            Lingarr: "MySQL أو MariaDB افتراضيًا؛ PostgreSQL وSQLite"
          },
          {
            "البند": "المترجمون",
            Lingarr: "محليًا: Ollama وLocalAI وLibreTranslate؛ و11 خدمة سحابية"
          },
          {
            "البند": "السعر",
            Lingarr: "مجاني؛ والخدمات السحابية تحاسب بشكل منفصل"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "ما يفعله Lingarr",
        content: [
          "**يترجم Lingarr ملفات الترجمات النصية لمكتبة أفلامك ومسلسلاتك بخدمة الترجمة التي تختارها.** يتصل بـ Radarr وSonarr، ويمكنه بحسب التوثيق استخراج الترجمات النصية المضمَّنة في الفيديو قبل ترجمتها.",
          "للغات المصدر والهدف ترتيب أولوية. والترجمة على دفعات والتدقيق متاحان لخدمات الذكاء الاصطناعي، كما تُوثَّق واجهة REST API وواجهة للإضافات.",
          "يحمّل استخراج الترجمات ffmpeg بحجم نحو 220 MB ما لم تنسخه بنفسك. وتُتجاهل الترجمات الصورية مثل PGS."
        ]
      },
      details: {
        id: "translation-services",
        title: "خدمات الترجمة والذكاء المحلي",
        content: [
          "**المسار المحلي يستخدم Ollama أو أي نموذج أو موجِّه متوافق مع OpenAI عبر خدمة LocalAI، أو خادم LibreTranslate تستضيفه بنفسك.** في LocalAI تُدخل عنوان نقطة الوصول كاملًا: العنوان المنتهي بـ `completions` مثل `http://ollama:11434/v1/chat/completions` يستخدم بروتوكول الدردشة المتوافق مع OpenAI، وأي عنوان آخر يستخدم بروتوكول generate.",
          "تتلقى الخدمات السحابية نص الترجمة وتتطلب حسابًا لدى المزوّد، عدا Google وBing وMicrosoft وYandex التي لا تحتاج مفتاح API بحسب التوثيق. ولا يدعم DeepL اللغة pt-BR.",
          "لا يعمل التدقيق إلا مع خدمات الذكاء الاصطناعي (OpenAI وAnthropic وGemini وDeepSeek وMistral وxAI وLocalAI). يعيد فحص كل سطر ويعيد كتابة ملف الترجمة، ويقول التوثيق إن Lingarr لا يحتفظ بنسخة من النص السابق."
        ],
        columns: [
          "المسار",
          "الخدمات المذكورة في التوثيق"
        ],
        rows: [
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
      setup: {
        id: "setup",
        title: "خطوات إعداد Lingarr",
        content: "**شغّل Lingarr مع قاعدة بيانات واربط مجلدات الوسائط وافتح المنفذ 9876.**",
        numberedItems: [
          "أنشئ شبكة Docker التي يتوقعها المثال: `docker network create lingarr`.",
          "خذ ملف Compose من [دليل التثبيت](https://lingarr.com/getting-started/installation.html)، فهو يشغّل `ghcr.io/lingarr-translate/lingarr:latest` مع MariaDB.",
          "عيّن كلمات مرورك واربط المجلدات على `/movies` و`/tv` ومجلد الإعداد على `/app/config`.",
          "شغّله بـ `docker compose up -d` وافتح `http://localhost:9876`.",
          "أضف خدمة ترجمة وحدد لغتي المصدر والهدف واربط Radarr وSonarr بالعنوان ومفتاح API."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**لا تذكر الوثائق متطلبات ذاكرة أو GPU لـ Lingarr نفسه.**",
        items: [
          "Docker على amd64 أو arm64 ومنها Raspberry Pi وApple Silicon.",
          "تتحدد ذاكرة النموذج المحلي بخادم Ollama أو غيره الذي يشغّله.",
          "يُنزّل استخراج الترجمة ffmpeg بحجم نحو 220 MB."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**يتطلب [إعداد LocalAI](https://lingarr.com/translation-services/ai-services.html) عنوان URL كاملًا لا عنوانًا أساسيًا.**",
        items: [
          "العنوان المنتهي بـ `completions` مثل `http://ollama:11434/v1/chat/completions` يستخدم بروتوكول المحادثة المتوافق مع OpenAI.",
          "العناوين الأخرى مثل `http://ollama:11434/api/generate` تستخدم بروتوكول generate.",
          "حدّد النموذج بـ `LOCAL_AI_MODEL`، ولا يلزم مفتاح API إلا إن طلبه خادمك.",
          "تستخدم الترجمة الدفعية المخرجات المنظمة افتراضيًا، فأوقفها إن أعاد الموجّه سطورًا بلغة خاطئة."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**استخدامات شائعة:**",
        items: [
          "**إبقاء المكتبة مترجمة.** تترجم الأتمتة الحلقات والأفلام الجديدة.",
          "**الترجمة المدمجة.** استخرج الترجمة النصية من الفيديو ثم ترجمها.",
          "**مراجعة مخرجات الذكاء.** شغّل التدقيق على طلب أو سطر واحد.",
          "**التكامل.** استخدم REST API من برامجك."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**أخطاء تجنّبها:**",
        items: [
          "إدخال عنوان أساسي مثل `http://localhost:8080` بدل العنوان الكامل لواجهة LocalAI.",
          "نسيان إنشاء الشبكة الخارجية `lingarr` قبل تشغيل المثال.",
          "توقّع ترجمة الترجمات الصورية مثل PGS، فهي تُتجاهل.",
          "إبقاء خدمة سحابية احتياطية بينما يجب أن يبقى النص محليًا."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**خروج نص الترجمة من جهازك يعتمد على الخدمات المضافة: نموذج Ollama المحلي أو LibreTranslate الخاص يبقيه في شبكتك، أما السحابة فلا.**"
        ],
        items: [
          "تُجرَّب الخدمات بالترتيب، والأولى هي الأساسية. إذا كانت خدمة سحابية احتياطية في القائمة فسيخرج النص إلى الإنترنت كلما فشلت الأساسية، فتحقق من الترتيب.",
          "يستخدم مثال LibreTranslate في التوثيق العنوان العام `https://libretranslate.com`؛ وجّه العنوان إلى خادمك الخاص لإعداد محلي بالكامل.",
          "القياس عن بُعد اختياري ومعطَّل افتراضيًا. وعند تفعيله يرسل Lingarr تقريرًا مرة كل سبعة أيام كحد أقصى مع معرّف تثبيت عشوائي بحسب التوثيق.",
          "المصادقة إعداد اختياري (`AUTH_ENABLED`)؛ فعّلها قبل جعل الواجهة متاحة من خارج شبكتك.",
          "يحمّل استخراج الترجمات ffmpeg من الإنترنت؛ ودون اتصال بالإنترنت انسخ `ffmpeg` و`ffprobe` بنفسك إلى المجلد المُعدّ.",
          "لم نجد في موقع المشروع سياسة خصوصية ولا بيانات قانونية عن المشغّل."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarr مقابل البدائل",
        content: [
          "تغطي هذه الأدوات أجزاء من المجال نفسه."
        ],
        columns: [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Lingarr مجاني؟",
            a: "نعم. مفتوح المصدر بترخيص AGPL-3.0، والخدمات السحابية المتصلة تحاسبك وفق شروطها."
          },
          {
            q: "هل يعمل مع نموذج محلي؟",
            a: "نعم. وفق الوثائق تعمل خدمة LocalAI مع Ollama أو نموذج أو موجّه آخر متوافق مع OpenAI، ويمكن استضافة LibreTranslate ذاتيًا."
          },
          {
            q: "هل يحتاج إلى GPU؟",
            a: "لا تذكر الوثائق متطلبات لـ Lingarr نفسه، والنموذج المحلي عبر Ollama مثلًا له متطلباته."
          },
          {
            q: "هل يعمل مع Radarr وSonarr؟",
            a: "نعم. تذكر وثائق الإعداد عنوان ومفتاح API لكليهما."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Lingarr خيار مناسب لمن يستضيف بنفسه ويريد ترجمة تلقائية تبقي النص في شبكته عبر Ollama أو LibreTranslate. جهّز Docker وقاعدة بيانات، وراجع ترتيب الخدمات لتتجنب احتياطيًا سحابيًا غير متوقع، وفعّل المصادقة قبل كشفه."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README والترخيص والإصدارات.",
          "[موقع Lingarr](https://lingarr.com/) — الصفحة الرئيسية للتوثيق.",
          "[التثبيت](https://lingarr.com/getting-started/installation.html) — الصور وDocker Compose وقواعد البيانات.",
          "[الإعدادات](https://lingarr.com/getting-started/configuration.html) — متغيرات البيئة والقياس عن بُعد.",
          "[خدمات الذكاء الاصطناعي](https://lingarr.com/translation-services/ai-services.html) — LocalAI والذكاء السحابي والتدقيق.",
          "[الترجمة الآلية](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate وDeepL وغيرهما.",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — مرجع REST API."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — واجهة ترجمة مستضافة ذاتيًا.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم نماذج محلي.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-22",
    dateModified: "2026-12-22",
    next_refresh_due: "2027-06-22",
    theme: "Overview & Reference",
    heroImage: "/images/lingarr-review-hero-ko.webp",
    title: "Lingarr 리뷰: 로컬 AI도 쓸 수 있는 셀프 호스팅 자막 번역",
    seoTitle: "Lingarr 리뷰: 로컬 AI 지원 자막 번역 도구",
    intro: "Lingarr는 영화와 드라마 라이브러리의 자막 파일을 번역하는 오픈소스 서비스입니다. 텍스트를 로컬 Ollama 모델이나 직접 호스팅한 LibreTranslate 서버로 보낼 수 있고, DeepL이나 OpenAI 같은 클라우드 서비스로도 보낼 수 있습니다. 이 리뷰에서는 설치 방법, 로컬에 남는 것과 온라인으로 나가는 것, 비교 대상을 다룹니다.",
    metaDescription: "Lingarr는 Docker용 AGPL-3.0 자막 번역 도구로, 로컬 Ollama 모델이나 LibreTranslate 또는 클라우드 API를 쓰며 Radarr·Sonarr와 연동됩니다.",
    twitterDescription: "Lingarr 리뷰: Ollama, LibreTranslate, 클라우드를 쓰는 셀프 호스팅 자막 번역과 설치 단계.",
    audience: "영화와 드라마를 자기 서버에 두고, Radarr나 Sonarr를 쓰기도 하며, 클라우드 서비스에 텍스트를 보내지 않고 자막을 번역하려는 셀프 호스팅 사용자를 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lingarr review",
    targetKeywords: [
      "Lingarr 리뷰",
      "Lingarr Docker",
      "자막 번역 Ollama",
      "셀프 호스팅 자막 번역",
      "Lingarr LibreTranslate"
    ],
    current_models_mentioned: [
      "Ollama",
      "LibreTranslate"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Lingarr는 Radarr나 Sonarr 라이브러리의 자막 파일을 자동으로 번역하며, 로컬 Ollama 모델이나 자체 LibreTranslate 서버를 쓰면 텍스트를 내 장비에 남길 수 있습니다.** 목록의 클라우드 서비스는 선택 사항이며 자막 텍스트를 받습니다. AGPL-3.0의 Docker 컨테이너로 실행됩니다.",
    quickAnswerTop: {
      ko: {
        question: "Lingarr는 클라우드 없이 자막을 번역할 수 있습니까?",
        answer: "그렇습니다. 문서에 따르면 LocalAI 서비스가 Ollama나 OpenAI 호환 엔드포인트에서 동작하며, LibreTranslate는 자체 서버에서 운영할 수 있습니다.",
        bullets: [
          "AGPL-3.0 무료이며 추가한 클라우드 서비스는 직접 과금합니다.",
          "amd64와 arm64 Docker에서 실행되며 Raspberry Pi와 Apple Silicon을 포함합니다.",
          "서비스를 순서대로 시도하므로 첫 번째가 실패하면 클라우드 예비 서비스가 텍스트를 받을 수 있습니다."
        ],
        updatedDate: "2026-12-22"
      }
    },
    toc: [
      {
        label: "빠른 답",
        anchor: "quick-answer"
      },
      {
        label: "Lingarr 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-lingarr"
      },
      {
        label: "번역 서비스",
        anchor: "translation-services"
      },
      {
        label: "Lingarr 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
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
        label: "결론",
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
            text: "Lingarr는 영화와 드라마 라이브러리의 자막 파일을 설정한 번역 서비스로 번역하는 오픈소스 서비스입니다."
          },
          {
            type: "plain-terms",
            text: "미디어 폴더나 Radarr·Sonarr에 연결하고 번역 서비스와 대상 언어를 고르면 자막 파일을 번역합니다."
          }
        ],
        items: [
          "특징: Radarr·Sonarr 라이브러리 자막 자동 번역과 로컬 모델 선택.",
          "로컬: LocalAI(Ollama 또는 OpenAI 호환)와 자체 호스팅 LibreTranslate.",
          "클라우드: OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, DeepL, Google, Bing, Microsoft, Yandex.",
          "amd64와 arm64에서 Docker로 설치하며 기본 DB는 MySQL 또는 MariaDB입니다.",
          "최신 릴리스 1.5.0(2026년 11월 20일), 메인 브랜치는 2026년 12월 25일 업데이트."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Lingarr 앱을 직접 사용해 검증하지 않았습니다. 이 리뷰는 개발사의 공개 페이지와 저장소를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Lingarr 설치 방법",
        content: [
          "**데이터베이스, `/movies`와 `/tv`에 마운트한 미디어 폴더, 9876 포트를 지정해 Docker 이미지 `ghcr.io/lingarr-translate/lingarr:latest`를 실행한 뒤 웹 인터페이스를 엽니다.** 문서에는 MariaDB 데이터베이스를 쓰는 Docker Compose 파일이 있으며 PostgreSQL과 SQLite도 지원합니다."
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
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
        note: "Lingarr는 터미널에서 설정하는 Docker 컨테이너로 실행됩니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Lingarr"
        ],
        rows: [
          {
            "항목": "버전",
            Lingarr: "1.5.0"
          },
          {
            "항목": "최근 업데이트",
            Lingarr: "2026년 12월 25일 (메인 브랜치)"
          },
          {
            "항목": "라이선스",
            Lingarr: "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            Lingarr: "Docker(amd64·arm64): Linux, Raspberry Pi, Apple Silicon"
          },
          {
            "항목": "데이터베이스",
            Lingarr: "기본 MySQL 또는 MariaDB, PostgreSQL·SQLite 지원"
          },
          {
            "항목": "번역 서비스",
            Lingarr: "로컬: Ollama, LocalAI, LibreTranslate, 클라우드 11종"
          },
          {
            "항목": "가격",
            Lingarr: "무료, 클라우드 서비스는 별도 요금"
          }
        ]
      },
      whatIs: {
        id: "what-is-lingarr",
        title: "Lingarr가 하는 일",
        content: [
          "**Lingarr는 영화와 드라마 라이브러리의 자막 파일을 내가 고른 번역 서비스로 번역합니다.** Radarr와 Sonarr에 연결되며, 문서에 따르면 동영상에 내장된 텍스트 자막을 먼저 추출한 뒤 번역할 수도 있습니다.",
          "원본 언어와 대상 언어에는 우선순위를 정할 수 있습니다. 예를 들어 영어를 원본 언어로, 한국어를 대상 언어로 설정할 수 있습니다. AI 서비스에서는 일괄 번역과 교정을 쓸 수 있고, REST API와 플러그인 인터페이스도 문서화되어 있습니다.",
          "자막 추출은 ffmpeg(약 220MB)를 내려받으며, 직접 복사해 넣을 수도 있습니다. PGS 같은 이미지 자막은 건너뜁니다."
        ]
      },
      details: {
        id: "translation-services",
        title: "번역 서비스와 로컬 AI",
        content: [
          "**로컬 방식은 LocalAI 서비스를 통해 Ollama나 OpenAI 호환 모델·라우터를 쓰거나, 직접 호스팅하는 LibreTranslate 서버를 쓰는 것입니다.** LocalAI에서는 엔드포인트 전체 URL을 입력합니다. `http://ollama:11434/v1/chat/completions`처럼 `completions`로 끝나는 주소는 OpenAI 호환 채팅 프로토콜을 쓰고, 그 밖의 주소는 generate 프로토콜을 씁니다.",
          "클라우드 서비스는 자막 텍스트를 받으며 제공업체의 계정이 필요합니다. 다만 문서에 따르면 Google, Bing, Microsoft, Yandex는 API 키가 필요 없습니다. DeepL은 pt-BR을 지원하지 않습니다.",
          "교정은 AI 서비스(OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, LocalAI)에서만 됩니다. 각 줄을 다시 확인해 자막 파일을 덮어쓰며, 문서에 따르면 Lingarr는 이전 텍스트의 사본을 남기지 않습니다."
        ],
        columns: [
          "방식",
          "문서에 나온 서비스"
        ],
        rows: [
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
      setup: {
        id: "setup",
        title: "Lingarr 설정 방법",
        content: "**데이터베이스와 함께 Lingarr를 실행하고 미디어 폴더를 마운트한 뒤 9876 포트를 엽니다.**",
        numberedItems: [
          "예제가 요구하는 Docker 네트워크를 만듭니다: `docker network create lingarr`.",
          "[설치 가이드](https://lingarr.com/getting-started/installation.html)의 Compose 파일을 쓰면 `ghcr.io/lingarr-translate/lingarr:latest`가 MariaDB와 함께 시작됩니다.",
          "비밀번호를 지정하고 미디어를 `/movies`와 `/tv`, 설정 폴더를 `/app/config`에 마운트합니다.",
          "`docker compose up -d`로 시작하고 `http://localhost:9876`을 엽니다.",
          "번역 서비스를 추가하고 원본·대상 언어를 정한 뒤 URL과 API 키로 Radarr·Sonarr를 연결합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**문서는 Lingarr 자체의 RAM이나 GPU 요구 사항을 제시하지 않습니다.**",
        items: [
          "amd64 또는 arm64 Docker(Raspberry Pi, Apple Silicon 포함).",
          "로컬 모델의 메모리는 이를 실행하는 Ollama 등의 서버에서 결정됩니다.",
          "자막 추출 시 약 220 MB의 ffmpeg를 내려받습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**[LocalAI 설정](https://lingarr.com/translation-services/ai-services.html)에는 기본 주소가 아니라 전체 엔드포인트 URL을 입력합니다.**",
        items: [
          "`http://ollama:11434/v1/chat/completions`처럼 `completions`로 끝나는 주소는 OpenAI 호환 채팅 프로토콜을 씁니다.",
          "`http://ollama:11434/api/generate` 같은 다른 주소는 generate 프로토콜을 씁니다.",
          "모델명은 `LOCAL_AI_MODEL`로 지정하며 API 키는 서버가 요구할 때만 필요합니다.",
          "일괄 번역은 기본적으로 구조화 출력을 쓰며, 라우터가 다른 언어를 반환하면 끄십시오."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: "**주요 사용법:**",
        items: [
          "**라이브러리 자막 유지.** 새 에피소드와 영화를 자동 번역합니다.",
          "**내장 자막 번역.** 영상에서 텍스트 자막을 추출해 번역합니다.",
          "**AI 결과 검토.** 요청 전체나 한 줄에 교정을 실행합니다.",
          "**연동.** 스크립트에서 REST API를 사용합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**피해야 할 실수:**",
        items: [
          "LocalAI 엔드포인트에 `http://localhost:8080` 같은 기본 URL을 넣는 것. 전체 URL이 필요합니다.",
          "예제를 시작하기 전에 외부 네트워크 `lingarr`를 만들지 않는 것.",
          "PGS 같은 이미지 자막이 번역된다고 기대하는 것. 건너뜁니다.",
          "텍스트가 로컬에 남아야 하는데 클라우드 예비 서비스를 두는 것."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 한계",
        content: [
          "**자막 텍스트가 장비를 벗어나는지는 추가한 서비스에 달려 있습니다. 로컬 Ollama나 자체 LibreTranslate는 네트워크 안에 두지만 클라우드는 그렇지 않습니다.**"
        ],
        items: [
          "서비스는 순서대로 시도되며 첫 번째가 기본 서비스입니다. 클라우드 서비스를 대체 서비스로 두면 기본 서비스가 실패할 때마다 텍스트가 온라인으로 나가므로 순서를 확인하십시오.",
          "문서의 LibreTranslate 예시는 공개 주소 `https://libretranslate.com`을 씁니다. 완전히 로컬로 쓰려면 URL을 내 서버로 지정하십시오.",
          "텔레메트리는 옵트인이며 기본적으로 꺼져 있습니다. 문서에 따르면 켜면 무작위 설치 식별자와 함께 보고서를 최대 7일에 한 번 전송합니다.",
          "인증은 선택 설정(`AUTH_ENABLED`)입니다. 네트워크 밖에서 인터페이스에 접근할 수 있게 하기 전에 켜십시오.",
          "자막 추출은 인터넷에서 ffmpeg를 내려받습니다. 인터넷에 접속할 수 없으면 `ffmpeg`와 `ffprobe`를 설정한 폴더에 직접 복사하십시오.",
          "프로젝트 웹사이트에서 개인정보 처리방침이나 운영자 정보 고지를 찾지 못했습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Lingarr와 대안 비교",
        content: [
          "다음 도구는 같은 영역의 일부를 다룹니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Lingarr는 무료입니까?",
            a: "그렇습니다. AGPL-3.0 오픈 소스이며 연결한 클라우드 서비스는 각자의 조건으로 과금합니다."
          },
          {
            q: "로컬 모델로 동작합니까?",
            a: "그렇습니다. 문서에 따르면 LocalAI 서비스가 Ollama 등 OpenAI 호환 모델·라우터에서 동작하고 LibreTranslate도 자체 호스팅할 수 있습니다."
          },
          {
            q: "GPU가 필요합니까?",
            a: "Lingarr 자체 요구 사항은 문서에 없습니다. Ollama 등의 로컬 모델은 별도의 메모리와 GPU가 필요합니다."
          },
          {
            q: "Radarr·Sonarr와 연동됩니까?",
            a: "그렇습니다. 설정 문서에 두 서비스의 URL과 API 키 항목이 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "자막을 자동 번역하고 Ollama나 LibreTranslate로 텍스트를 자체 네트워크에 두려는 셀프 호스터에게 잘 맞습니다. Docker와 데이터베이스를 준비하고, 예기치 않은 클라우드 전송이 없도록 서비스 순서를 확인하며, 외부 공개 전에 인증을 켜십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[GitHub](https://github.com/lingarr-translate/lingarr) — README, 라이선스, 릴리스.",
          "[Lingarr 공식 사이트](https://lingarr.com/) — 문서 첫 페이지.",
          "[설치](https://lingarr.com/getting-started/installation.html) — 이미지, Docker Compose, 데이터베이스.",
          "[설정](https://lingarr.com/getting-started/configuration.html) — 환경 변수와 텔레메트리.",
          "[AI 서비스](https://lingarr.com/translation-services/ai-services.html) — LocalAI, 클라우드 AI, 교정.",
          "[기계 번역](https://lingarr.com/translation-services/machine-translation.html) — LibreTranslate, DeepL 등.",
          "[HTTP API](https://lingarr.com/developers/http-api.html) — REST API 레퍼런스."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 셀프 호스팅 번역 API.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 로컬 모델 서버.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
