// Morphic Review: open-source AI answer engine with cited answers, self-hostable with Docker, Ollama and bundled SearXNG
// Slug: morphic-review
// Facts read 2026-12-23 from github.com/miurla/morphic (README, docs/PRIVACY.md, docs/CONFIGURATION.md, GitHub API, Releases) and morphic.sh (home, /legal/terms, /legal/privacy) and chat.morphic.sh.
// Not hands-on tested, no network capture. Hybrid: model and search providers are configurable (cloud APIs or Ollama and bundled SearXNG); privacy statements are the maker's own (docs/PRIVACY.md). Stale-project warning is OFF (last commit 2026-12-23). HQ flag JP from the terms (Shironel, a Tokyo corporation, Japanese law).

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
    "heroImage": "/images/morphic-review-hero-en.webp",
    "title": "Morphic Review: Open-Source AI Answer Engine You Can Self-Host with Ollama and SearXNG",
    "seoTitle": "Morphic Review: Self-Hosted AI Search with Citations",
    "intro": "Morphic is an open-source AI answer engine: you ask a question, it searches the web and writes a cited answer in a generative interface. You can self-host it with Docker, choose the model and the search provider, and run it with Ollama and a bundled SearXNG instance. This review covers installation, what leaves your network and what to compare.",
    "metaDescription": "Morphic is an Apache-2.0 AI answer engine with cited answers. Self-host it with Docker, Ollama or a cloud model and bundled SearXNG. Setup and data flows.",
    "twitterDescription": "Morphic review: open-source AI answer engine with cited answers, self-hosted with Docker, Ollama and SearXNG, plus what the maker says leaves your server. Not hands-on tested.",
    "audience": "Developers, homelab users and small teams who want an AI search engine with citations on their own server and can run Docker.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "morphic review",
      "morphic ai search self hosted",
      "perplexity alternative self-hosted",
      "morphic ollama searxng",
      "open source ai answer engine"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Morphic is an open-source AI answer engine that searches the web and writes cited answers, and you can self-host it with Docker.** It is a hybrid: the README lists OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway and OpenAI-compatible model providers, and the Docker setup includes SearXNG for search. This review is based on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Morphic run without sending my questions to a cloud AI?",
        "answer": "Yes, if you configure it that way. The maker’s privacy document says a self-hosted instance sends the full prompt to whichever AI provider you configure, so using Ollama or another OpenAI-compatible endpoint that you run yourself keeps the prompt on your hardware. The search queries still go to your search provider, and the bundled SearXNG then queries upstream search engines.",
        "bullets": [
          "Apache-2.0 licence, free to self-host; a hosted version runs at chat.morphic.sh.",
          "Docker Compose starts PostgreSQL, Redis, SearXNG and Morphic; you set one provider key or Ollama in an env file.",
          "The maker says a self-hosted instance never reports anything to the Morphic project; a GitHub release check runs once per 24 hours unless disabled."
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
        "label": "Get Morphic",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-morphic"
      },
      {
        "label": "How It Runs",
        "anchor": "how-it-runs"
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
            "text": "Morphic is an open-source AI answer engine that searches the web and writes cited answers with a generative interface."
          },
          {
            "type": "plain-terms",
            "text": "You ask a question, Morphic searches and reads pages, and writes an answer with its sources, using the model and search provider you choose."
          }
        ],
        "items": [
          "Offers Quick and Adaptive search modes: fast answers or deeper, multi-step research.",
          "Lists models from OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway and OpenAI-compatible providers in a model selector.",
          "Searches through Tavily, SearXNG, Brave or Exa; Docker Compose includes SearXNG, so no search API key is needed.",
          "Stores chat history in PostgreSQL and offers share links, file upload, built-in accounts or Supabase sign-in, and a guest mode.",
          "Version 1.12.0 was released on 19 December 2026; the last commit was on 23 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Morphic",
        "content": [
          "**Clone the repository, copy `.env.local.example` to `.env.local`, set one AI provider key (or an Ollama address) and run `docker compose up -d`; the app opens at `http://localhost:3000`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "Item": "Hosted app",
            "Link": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "Item": "Source code",
            "Link": "[Morphic on GitHub](https://github.com/miurla/morphic)"
          },
          {
            "Item": "Docker guide",
            "Link": "[Docker guide on GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "Item": "Privacy document",
            "Link": "[Privacy and telemetry document](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "Item": "Hosted terms",
            "Link": "[Morphic terms of use](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "A terminal with Docker is required for the quick start. At least one AI provider key is needed; for local models, set `OLLAMA_BASE_URL` instead. Docker Compose also starts the search side, so no separate search API key is needed. The hosted version at chat.morphic.sh needs no installation."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Morphic"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Morphic": "1.12.0 (released 19 December 2026)"
          },
          {
            "Attribute": "Last updated",
            "Morphic": "23 December 2026 (last commit)"
          },
          {
            "Attribute": "Licence",
            "Morphic": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "Morphic": "Self-hosted with Docker or Vercel; hosted web app"
          },
          {
            "Attribute": "AI models",
            "Morphic": "OpenAI, Anthropic, Google, Ollama, others"
          },
          {
            "Attribute": "Search",
            "Morphic": "Tavily, SearXNG, Brave, Exa"
          },
          {
            "Attribute": "Price",
            "Morphic": "Free to self-host"
          },
          {
            "Attribute": "Maintainer",
            "Morphic": "Open-source project (miurla); hosted app by Shironel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "What Morphic Does",
        "content": [
          "**Morphic answers a question with a written, cited answer built from web search results instead of a list of links.** The README describes grounded, cited answers and a generative UI that renders rich components such as source-credited images, grids and headings from a streamed JSON spec.",
          "According to the website, Quick mode gives fast answers and Adaptive mode does deeper, multi-step research.",
          "Search runs through Tavily, SearXNG, Brave or Exa. The agent also reads pages itself; the privacy document says pages are fetched from your server, or through an extraction service for PDFs and JavaScript-rendered pages.",
          "Chat history is stored in PostgreSQL, results can be shared by unique URLs, files can be uploaded, and sign-in uses built-in Better Auth accounts or Supabase. A guest mode allows anonymous use."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "How Morphic Runs and What Leaves Your Server",
        "content": [
          "**Docker Compose starts four services: PostgreSQL, Redis, SearXNG and Morphic.** The model and search settings live in `.env.local`."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "Morphic",
            "Purpose": "Web app on port 3000"
          },
          {
            "Setting": "PostgreSQL",
            "Purpose": "Chat history and accounts"
          },
          {
            "Setting": "Redis",
            "Purpose": "Cached results and rate-limit counters"
          },
          {
            "Setting": "SearXNG",
            "Purpose": "Bundled search; queries upstream engines"
          },
          {
            "Setting": "AI provider",
            "Purpose": "OpenAI, Anthropic, Google, gateway, compatible"
          },
          {
            "Setting": "`OLLAMA_BASE_URL`",
            "Purpose": "Local models appear in the selector"
          },
          {
            "Setting": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "Purpose": "`true` stops the GitHub release check"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the maker’s privacy document, a self-hosted Morphic instance never reports anything to the Morphic project; it contacts the services you configure.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The AI provider receives the full prompt, including conversation history, search results and attachments; with Ollama or another endpoint you run yourself, that stays on your hardware.",
          "The search provider receives the query the agent generates. SearXNG keeps this on your own server, but it then queries upstream search engines.",
          "Pages the agent reads are fetched from your server, so those sites see its IP address; PDFs and JavaScript pages can go through an extraction service such as Jina or Tavily Extract.",
          "By default, favicons of cited sources are fetched through Google’s favicon service (it can be set to `off`), and a GitHub release check runs once per 24 hours unless `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "PostHog, Langfuse and Vercel Analytics are off by default in a self-hosted instance, according to the privacy document.",
          "The hosted app at chat.morphic.sh is run by Shironel, a Tokyo company. Its privacy policy says it collects account details, queries and technical data, may use cookies and may share information with service providers.",
          "Check what the model and search providers you choose do with queries before using Morphic for sensitive questions."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphic vs. Alternatives",
        "content": [
          "These also answer questions with web search, local models or both."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Morphic",
            "Pick it when": "You want cited answers, a generative interface and Docker setup",
            "Price": "Free, open source"
          },
          {
            "Tool": "[Vane](/power-local-llm/vane-review)",
            "Pick it when": "You want a self-hosted answer engine with local or cloud models",
            "Price": "Free, open source"
          },
          {
            "Tool": "[Farfalle](/power-local-llm/farfalle-review)",
            "Pick it when": "You want a Perplexity-style search that can run on local models",
            "Price": "Free, open source"
          },
          {
            "Tool": "[Local Deep Research](/power-local-llm/local-deep-research-review)",
            "Pick it when": "You want multi-step cited research, also over your own files",
            "Price": "Free, open source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I run Morphic with only local models?",
            "a": "Yes, according to the maker’s privacy document. Set `OLLAMA_BASE_URL` instead of a hosted provider key, use the bundled SearXNG search and the Docker PostgreSQL and Redis containers, and turn off the update check. Pages the agent reads are still fetched from their origin sites, and SearXNG still queries upstream search engines."
          },
          {
            "q": "Is there a hosted version, and who runs it?",
            "a": "Yes, at chat.morphic.sh. Its terms name Shironel, a Tokyo corporation operating under the service name Morphic, and are governed by Japanese law. PromptQuorum found no price on the pages it read, so check the site yourself."
          },
          {
            "q": "What do I need to get started?",
            "a": "Docker and at least one AI provider key, or an Ollama address. The README says Docker Compose starts PostgreSQL, Redis, SearXNG and Morphic, and that no additional search API key is needed because SearXNG is included."
          },
          {
            "q": "Does it search my own documents?",
            "a": "The README describes web search with cited answers and file upload, but no search over your own document collection. For research that also covers your own files, compare Local Deep Research."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Morphic suits developers, homelab users and small teams that want a Perplexity-style answer engine with citations on their own server and are comfortable with Docker and an env file.",
          "The reservations: the default setup sends prompts to whichever AI provider you configure, a fully local setup needs Ollama plus a bundled SearXNG that itself queries other search engines, the README documents no search over your own files, and the maker’s privacy document lists several outbound connections that stay on unless you turn them off."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Morphic](https://www.morphic.sh) — project website.",
          "[README](https://github.com/miurla/morphic) — features and Docker setup.",
          "[Privacy and telemetry](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — outbound connections and defaults.",
          "[Configuration](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — providers, Ollama, SearXNG.",
          "[Terms of use](https://www.morphic.sh/legal/terms) — operator and governing law.",
          "[Privacy policy](https://www.morphic.sh/legal/privacy) — hosted app data handling.",
          "[Releases](https://github.com/miurla/morphic/releases) — version 1.12.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Vane Review](/power-local-llm/vane-review) — a self-hosted answer engine for local or cloud models.",
          "[SearXNG Review](/power-local-llm/searxng-review) — the metasearch engine that Morphic bundles.",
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
    "heroImage": "/images/morphic-review-hero-de.webp",
    "title": "Morphic Test: Quelloffene KI-Antwortmaschine zum Selbst-Hosten mit Ollama und SearXNG",
    "seoTitle": "Morphic Test: KI-Suche mit Quellen selbst hosten",
    "intro": "Morphic ist eine quelloffene KI-Antwortmaschine: Sie stellen eine Frage, sie durchsucht das Web und schreibt eine Antwort mit Quellen in einer generativen Oberfläche. Sie können sie per Docker selbst hosten, Modell und Suchanbieter wählen und sie mit Ollama und einer mitgelieferten SearXNG-Instanz betreiben. Dieser Test zeigt Installation, was Ihr Netzwerk verlässt und was sich zum Vergleich anbietet.",
    "metaDescription": "Morphic ist eine KI-Antwortmaschine unter Apache-2.0 mit Quellen. Selbst hosten per Docker mit Ollama oder Cloud-Modell und SearXNG. Setup, Datenflüsse.",
    "twitterDescription": "Morphic im Test: quelloffene KI-Antwortmaschine mit Quellen, selbst gehostet mit Docker, Ollama und SearXNG, dazu was laut Entwickler Ihren Server verlässt. Nicht selbst getestet.",
    "audience": "Entwickler, Homelab-Nutzer und kleine Teams, die eine KI-Suche mit Quellenangaben auf dem eigenen Server wollen und Docker betreiben können.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "morphic test",
      "morphic ki suche selbst hosten",
      "perplexity alternative selbst gehostet",
      "morphic ollama searxng",
      "open source ki antwortmaschine"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Morphic ist eine quelloffene KI-Antwortmaschine, die das Web durchsucht und Antworten mit Quellen schreibt, und Sie können sie per Docker selbst hosten.** Sie ist ein Hybrid: Die README nennt Modellanbieter wie OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway und OpenAI-kompatible Anbieter, und das Docker-Setup bringt SearXNG für die Suche mit. Dieser Test stützt sich auf Website, Dokumentation und Repository, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Morphic laufen, ohne meine Fragen an eine Cloud-KI zu senden?",
        "answer": "Ja, wenn Sie es so einrichten. Laut Datenschutzdokument des Entwicklers sendet eine selbst gehostete Instanz den vollständigen Prompt an den konfigurierten KI-Anbieter; mit Ollama oder einem anderen OpenAI-kompatiblen Endpunkt, den Sie selbst betreiben, bleibt der Prompt auf Ihrer Hardware. Die Suchanfragen gehen weiter an Ihren Suchanbieter, und das mitgelieferte SearXNG fragt dann vorgelagerte Suchmaschinen ab.",
        "bullets": [
          "Apache-2.0-Lizenz, Selbsthosting kostenlos; eine gehostete Version läuft unter chat.morphic.sh.",
          "Docker Compose startet PostgreSQL, Redis, SearXNG und Morphic; einen Anbieterschlüssel oder Ollama tragen Sie in einer Env-Datei ein.",
          "Laut Entwickler meldet eine selbst gehostete Instanz nichts an das Morphic-Projekt; eine GitHub-Versionsprüfung läuft einmal pro 24 Stunden, sofern nicht abgeschaltet."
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
        "label": "Morphic holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-morphic"
      },
      {
        "label": "So läuft es",
        "anchor": "how-it-runs"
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
            "text": "Morphic ist eine quelloffene KI-Antwortmaschine, die das Web durchsucht und Antworten mit Quellen in einer generativen Oberfläche schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie stellen eine Frage, Morphic sucht und liest Seiten und schreibt eine Antwort mit Quellen, mit dem Modell und Suchanbieter Ihrer Wahl."
          }
        ],
        "items": [
          "Bietet die Suchmodi Quick und Adaptive: schnelle Antworten oder tiefere, mehrstufige Recherche.",
          "Listet Modelle von OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway und OpenAI-kompatiblen Anbietern in einer Modellauswahl.",
          "Sucht über Tavily, SearXNG, Brave oder Exa; Docker Compose enthält SearXNG, daher ist kein Such-API-Schlüssel nötig.",
          "Speichert den Chatverlauf in PostgreSQL und bietet Freigabelinks, Datei-Upload, eingebaute Konten oder Supabase-Anmeldung und einen Gastmodus.",
          "Version 1.12.0 erschien am 19. Dezember 2026; der letzte Commit stammt vom 23. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Morphic holen",
        "content": [
          "**Klonen Sie das Repository, kopieren Sie `.env.local.example` nach `.env.local`, tragen Sie einen KI-Anbieterschlüssel (oder eine Ollama-Adresse) ein und führen Sie `docker compose up -d` aus; die App öffnet sich unter `http://localhost:3000`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "Angebot": "Gehostete App",
            "Link": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Morphic auf GitHub](https://github.com/miurla/morphic)"
          },
          {
            "Angebot": "Docker-Anleitung",
            "Link": "[Docker-Anleitung auf GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "Angebot": "Datenschutzdokument",
            "Link": "[Dokument zu Datenschutz und Telemetrie](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen von Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "Für den Schnellstart ist ein Terminal mit Docker nötig. Mindestens ein KI-Anbieterschlüssel ist erforderlich; für lokale Modelle setzen Sie stattdessen `OLLAMA_BASE_URL`. Docker Compose startet auch die Suchseite, daher ist kein separater Such-API-Schlüssel nötig. Die gehostete Version unter chat.morphic.sh braucht keine Installation."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Morphic"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Morphic": "1.12.0 (erschienen am 19. Dezember 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "Morphic": "23. Dezember 2026 (letzter Commit)"
          },
          {
            "Merkmal": "Lizenz",
            "Morphic": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "Morphic": "Selbst gehostet per Docker oder Vercel; gehostete Web-App"
          },
          {
            "Merkmal": "KI-Modelle",
            "Morphic": "OpenAI, Anthropic, Google, Ollama, weitere"
          },
          {
            "Merkmal": "Suche",
            "Morphic": "Tavily, SearXNG, Brave, Exa"
          },
          {
            "Merkmal": "Preis",
            "Morphic": "Selbsthosting kostenlos"
          },
          {
            "Merkmal": "Betreiber",
            "Morphic": "Open-Source-Projekt (miurla); gehostete App von Shironel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "Was Morphic macht",
        "content": [
          "**Morphic beantwortet eine Frage mit einer geschriebenen Antwort mit Quellen, die aus Websuche-Ergebnissen entsteht, statt mit einer Linkliste.** Die README beschreibt belegte Antworten mit Quellen und eine generative Oberfläche, die aus einer gestreamten JSON-Spezifikation reiche Bausteine wie Bilder mit Quellenangabe, Raster und Überschriften darstellt.",
          "Laut Website liefert der Quick-Modus schnelle Antworten, der Adaptive-Modus tiefere, mehrstufige Recherche.",
          "Die Suche läuft über Tavily, SearXNG, Brave oder Exa. Der Agent liest Seiten auch selbst; laut Datenschutzdokument werden Seiten von Ihrem Server abgerufen oder, bei PDFs und per JavaScript gerenderten Seiten, über einen Extraktionsdienst.",
          "Der Chatverlauf liegt in PostgreSQL, Ergebnisse lassen sich über eindeutige URLs teilen, Dateien lassen sich hochladen, und die Anmeldung nutzt eingebaute Better-Auth-Konten oder Supabase. Ein Gastmodus erlaubt anonyme Nutzung."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "So läuft Morphic und was Ihren Server verlässt",
        "content": [
          "**Docker Compose startet vier Dienste: PostgreSQL, Redis, SearXNG und Morphic.** Die Modell- und Sucheinstellungen stehen in `.env.local`."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "Morphic",
            "Zweck": "Web-App auf Port 3000"
          },
          {
            "Einstellung": "PostgreSQL",
            "Zweck": "Chatverlauf und Konten"
          },
          {
            "Einstellung": "Redis",
            "Zweck": "Zwischengespeicherte Ergebnisse, Ratenlimits"
          },
          {
            "Einstellung": "SearXNG",
            "Zweck": "Mitgelieferte Suche; fragt andere Engines ab"
          },
          {
            "Einstellung": "KI-Anbieter",
            "Zweck": "OpenAI, Anthropic, Google, Gateway, kompatible"
          },
          {
            "Einstellung": "`OLLAMA_BASE_URL`",
            "Zweck": "Lokale Modelle erscheinen in der Auswahl"
          },
          {
            "Einstellung": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "Zweck": "`true` stoppt die GitHub-Versionsprüfung"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzdokument des Entwicklers meldet eine selbst gehostete Morphic-Instanz nichts an das Morphic-Projekt; sie kontaktiert die Dienste, die Sie konfigurieren.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Der KI-Anbieter erhält den vollständigen Prompt samt Gesprächsverlauf, Suchergebnissen und Anhängen; mit Ollama oder einem anderen Endpunkt, den Sie selbst betreiben, bleibt das auf Ihrer Hardware.",
          "Der Suchanbieter erhält die vom Agenten erzeugte Anfrage. SearXNG hält sie auf Ihrem eigenen Server, fragt dann aber vorgelagerte Suchmaschinen ab.",
          "Seiten, die der Agent liest, werden von Ihrem Server abgerufen, diese Seiten sehen also dessen IP-Adresse; PDFs und JavaScript-Seiten können über einen Extraktionsdienst wie Jina oder Tavily Extract laufen.",
          "Standardmäßig werden Favicons zitierter Quellen über den Favicon-Dienst von Google geholt (abschaltbar mit `off`), und einmal pro 24 Stunden läuft eine GitHub-Versionsprüfung, sofern nicht `MORPHIC_UPDATE_CHECK_DISABLED=true` gesetzt ist.",
          "PostHog, Langfuse und Vercel Analytics sind laut Datenschutzdokument in einer selbst gehosteten Instanz standardmäßig aus.",
          "Die gehostete App unter chat.morphic.sh betreibt Shironel, ein Tokioter Unternehmen. Laut Datenschutzerklärung erhebt sie Kontodaten, Anfragen und technische Daten, nutzt unter Umständen Cookies und gibt Informationen unter Umständen an Dienstleister weiter.",
          "Prüfen Sie, was die gewählten Modell- und Suchanbieter mit Anfragen tun, bevor Sie Morphic für sensible Fragen nutzen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphic im Vergleich mit Alternativen",
        "content": [
          "Auch diese beantworten Fragen mit Websuche, lokalen Modellen oder beidem."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Morphic",
            "Sinnvoll, wenn": "Sie wollen Antworten mit Quellen, generative Oberfläche und Docker-Setup",
            "Preis": "Kostenlos, Open Source"
          },
          {
            "Werkzeug": "[Vane](/de/power-local-llm/vane-review)",
            "Sinnvoll, wenn": "Sie wollen eine selbst gehostete Antwortmaschine mit lokalen oder Cloud-Modellen",
            "Preis": "Kostenlos, Open Source"
          },
          {
            "Werkzeug": "[Farfalle](/de/power-local-llm/farfalle-review)",
            "Sinnvoll, wenn": "Sie wollen eine Perplexity-artige Suche mit lokalen Modellen",
            "Preis": "Kostenlos, Open Source"
          },
          {
            "Werkzeug": "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
            "Sinnvoll, wenn": "Sie wollen mehrstufige Recherche mit Quellen, auch über eigene Dateien",
            "Preis": "Kostenlos, Open Source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich Morphic nur mit lokalen Modellen betreiben?",
            "a": "Ja, laut Datenschutzdokument des Entwicklers. Setzen Sie `OLLAMA_BASE_URL` statt eines gehosteten Anbieterschlüssels, nutzen Sie die mitgelieferte SearXNG-Suche und die Docker-Container für PostgreSQL und Redis und schalten Sie die Versionsprüfung ab. Seiten, die der Agent liest, werden weiterhin von ihren Ursprungsseiten abgerufen, und SearXNG fragt weiterhin vorgelagerte Suchmaschinen ab."
          },
          {
            "q": "Gibt es eine gehostete Version, und wer betreibt sie?",
            "a": "Ja, unter chat.morphic.sh. Die Nutzungsbedingungen nennen Shironel, ein Tokioter Unternehmen, das unter dem Dienstnamen Morphic auftritt, und unterliegen japanischem Recht. PromptQuorum fand auf den gelesenen Seiten keinen Preis; prüfen Sie die Website selbst."
          },
          {
            "q": "Was brauche ich für den Start?",
            "a": "Docker und mindestens einen KI-Anbieterschlüssel oder eine Ollama-Adresse. Laut README startet Docker Compose PostgreSQL, Redis, SearXNG und Morphic, und ein zusätzlicher Such-API-Schlüssel ist nicht nötig, weil SearXNG enthalten ist."
          },
          {
            "q": "Durchsucht es meine eigenen Dokumente?",
            "a": "Die README beschreibt Websuche mit Quellenangaben und Datei-Upload, aber keine Suche in Ihrer eigenen Dokumentensammlung. Für Recherche, die auch Ihre eigenen Dateien abdeckt, bietet sich Local Deep Research zum Vergleich an."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Morphic eignet sich für Entwickler, Homelab-Nutzer und kleine Teams, die eine Perplexity-artige Antwortmaschine mit Quellen auf dem eigenen Server wollen und mit Docker und einer Env-Datei zurechtkommen.",
          "Die Vorbehalte: Das Standard-Setup sendet Prompts an den konfigurierten KI-Anbieter, ein vollständig lokales Setup braucht Ollama plus ein mitgeliefertes SearXNG, das selbst andere Suchmaschinen abfragt, die README dokumentiert keine Suche in eigenen Dateien, und das Datenschutzdokument des Entwicklers nennt mehrere ausgehende Verbindungen, die aktiv bleiben, bis Sie sie abschalten."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Morphic](https://www.morphic.sh) — Projektwebsite.",
          "[README](https://github.com/miurla/morphic) — Funktionen und Docker-Setup.",
          "[Datenschutz und Telemetrie](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — ausgehende Verbindungen und Standardwerte.",
          "[Konfiguration](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — Anbieter, Ollama, SearXNG.",
          "[Nutzungsbedingungen](https://www.morphic.sh/legal/terms) — Betreiber und anwendbares Recht.",
          "[Datenschutzerklärung](https://www.morphic.sh/legal/privacy) — Datenumgang der gehosteten App.",
          "[Releases](https://github.com/miurla/morphic/releases) — Version 1.12.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Vane im Test](/de/power-local-llm/vane-review) — eine selbst gehostete Antwortmaschine für lokale oder Cloud-Modelle.",
          "[SearXNG im Test](/de/power-local-llm/searxng-review) — die Metasuchmaschine, die Morphic mitliefert.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "heroImage": "/images/morphic-review-hero-es.webp",
    "title": "Reseña de Morphic: motor de respuestas con IA de código abierto para autoalojar con Ollama y SearXNG",
    "seoTitle": "Reseña de Morphic: búsqueda con IA y citas, autoalojada",
    "intro": "Morphic es un motor de respuestas con IA de código abierto: haces una pregunta, busca en la web y escribe una respuesta con citas en una interfaz generativa. Puedes autoalojarlo con Docker, elegir el modelo y el proveedor de búsqueda, y ejecutarlo con Ollama y una instancia de SearXNG incluida. Esta reseña cubre la instalación, qué sale de tu red y con qué compararlo.",
    "metaDescription": "Morphic es un motor de respuestas con IA y licencia Apache-2.0, con citas. Autoalójalo con Docker, Ollama o un modelo en la nube y SearXNG. Instalación.",
    "twitterDescription": "Reseña de Morphic: motor de respuestas con IA de código abierto y citas, autoalojado con Docker, Ollama y SearXNG, y lo que según el autor sale de tu servidor. Sin pruebas propias.",
    "audience": "Desarrolladores, usuarios de homelab y equipos pequeños que quieren un buscador con IA y citas en su propio servidor y pueden usar Docker.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "reseña morphic",
      "morphic búsqueda ia autoalojada",
      "alternativa a perplexity autoalojada",
      "morphic ollama searxng",
      "motor de respuestas ia código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Morphic es un motor de respuestas con IA de código abierto que busca en la web y escribe respuestas con citas, y puedes autoalojarlo con Docker.** Es un híbrido: el README cita proveedores de modelos como OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway y proveedores compatibles con OpenAI, y la instalación con Docker incluye SearXNG para la búsqueda. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Morphic funcionar sin enviar mis preguntas a una IA en la nube?",
        "answer": "Sí, si lo configuras así. El documento de privacidad del autor dice que una instancia autoalojada envía el prompt completo al proveedor de IA que configures, así que con Ollama u otro endpoint compatible con OpenAI que ejecutes tú mismo el prompt se queda en tu hardware. Las consultas de búsqueda siguen yendo a tu proveedor de búsqueda, y el SearXNG incluido consulta después buscadores externos.",
        "bullets": [
          "Licencia Apache-2.0, gratis para autoalojar; hay una versión alojada en chat.morphic.sh.",
          "Docker Compose arranca PostgreSQL, Redis, SearXNG y Morphic; indicas una clave de proveedor u Ollama en un archivo env.",
          "El autor dice que una instancia autoalojada no informa de nada al proyecto Morphic; una comprobación de versiones en GitHub se hace una vez cada 24 horas salvo que se desactive."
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
        "label": "Obtener Morphic",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-morphic"
      },
      {
        "label": "Cómo funciona",
        "anchor": "how-it-runs"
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
            "text": "Morphic es un motor de respuestas con IA de código abierto que busca en la web y escribe respuestas con citas en una interfaz generativa."
          },
          {
            "type": "plain-terms",
            "text": "Haces una pregunta, Morphic busca y lee páginas y escribe una respuesta con sus fuentes, con el modelo y el proveedor de búsqueda que elijas."
          }
        ],
        "items": [
          "Ofrece los modos de búsqueda Quick y Adaptive: respuestas rápidas o investigación más profunda en varios pasos.",
          "Lista modelos de OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway y proveedores compatibles con OpenAI en un selector de modelos.",
          "Busca con Tavily, SearXNG, Brave o Exa; Docker Compose incluye SearXNG, así que no hace falta una clave de API de búsqueda.",
          "Guarda el historial de chats en PostgreSQL y ofrece enlaces para compartir, subida de archivos, cuentas integradas o acceso con Supabase y un modo invitado.",
          "La versión 1.12.0 se publicó el 19 de diciembre de 2026; el último commit es del 23 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Morphic",
        "content": [
          "**Clona el repositorio, copia `.env.local.example` a `.env.local`, indica una clave de proveedor de IA (o una dirección de Ollama) y ejecuta `docker compose up -d`; la app se abre en `http://localhost:3000`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "Elemento": "App alojada",
            "Enlace": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Morphic en GitHub](https://github.com/miurla/morphic)"
          },
          {
            "Elemento": "Guía de Docker",
            "Enlace": "[Guía de Docker en GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "Elemento": "Documento de privacidad",
            "Enlace": "[Documento de privacidad y telemetría](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "Elemento": "Condiciones de uso",
            "Enlace": "[Condiciones de uso de Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "Para el inicio rápido hace falta una terminal con Docker. Se necesita al menos una clave de proveedor de IA; para modelos locales, indica `OLLAMA_BASE_URL` en su lugar. Docker Compose también arranca la parte de búsqueda, así que no hace falta una clave de API de búsqueda aparte. La versión alojada en chat.morphic.sh no requiere instalación."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Morphic"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Morphic": "1.12.0 (publicada el 19 de diciembre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "Morphic": "23 de diciembre de 2026 (último commit)"
          },
          {
            "Atributo": "Licencia",
            "Morphic": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Morphic": "Autoalojado con Docker o Vercel; app web alojada"
          },
          {
            "Atributo": "Modelos de IA",
            "Morphic": "OpenAI, Anthropic, Google, Ollama y otros"
          },
          {
            "Atributo": "Búsqueda",
            "Morphic": "Tavily, SearXNG, Brave, Exa"
          },
          {
            "Atributo": "Precio",
            "Morphic": "Gratis para autoalojar"
          },
          {
            "Atributo": "Mantenedor",
            "Morphic": "Proyecto de código abierto (miurla); app alojada de Shironel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "Qué hace Morphic",
        "content": [
          "**Morphic responde a una pregunta con una respuesta escrita y citada, construida a partir de resultados de búsqueda web, en lugar de una lista de enlaces.** El README describe respuestas fundamentadas con citas y una interfaz generativa que muestra componentes ricos, como imágenes con crédito de la fuente, cuadrículas y títulos, a partir de una especificación JSON transmitida en streaming.",
          "Según el sitio web, el modo Quick da respuestas rápidas y el modo Adaptive hace una investigación más profunda en varios pasos.",
          "La búsqueda se hace con Tavily, SearXNG, Brave o Exa. El agente también lee páginas por sí mismo; el documento de privacidad dice que las páginas se descargan desde tu servidor o, en el caso de PDF y páginas renderizadas con JavaScript, a través de un servicio de extracción.",
          "El historial de chats se guarda en PostgreSQL, los resultados se pueden compartir con URL únicas, se pueden subir archivos y el inicio de sesión usa cuentas integradas de Better Auth o Supabase. Un modo invitado permite el uso anónimo."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Cómo funciona Morphic y qué sale de tu servidor",
        "content": [
          "**Docker Compose arranca cuatro servicios: PostgreSQL, Redis, SearXNG y Morphic.** Los ajustes del modelo y de la búsqueda están en `.env.local`."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "Morphic",
            "Para qué sirve": "App web en el puerto 3000"
          },
          {
            "Ajuste": "PostgreSQL",
            "Para qué sirve": "Historial de chats y cuentas"
          },
          {
            "Ajuste": "Redis",
            "Para qué sirve": "Resultados en caché y límites de uso"
          },
          {
            "Ajuste": "SearXNG",
            "Para qué sirve": "Búsqueda incluida; consulta otros buscadores"
          },
          {
            "Ajuste": "Proveedor de IA",
            "Para qué sirve": "OpenAI, Anthropic, Google, pasarela, compatibles"
          },
          {
            "Ajuste": "`OLLAMA_BASE_URL`",
            "Para qué sirve": "Los modelos locales aparecen en el selector"
          },
          {
            "Ajuste": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "Para qué sirve": "`true` detiene la comprobación de versiones"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el documento de privacidad del autor, una instancia autoalojada de Morphic no informa de nada al proyecto Morphic; contacta con los servicios que tú configures.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "El proveedor de IA recibe el prompt completo, con el historial de la conversación, los resultados de búsqueda y los adjuntos; con Ollama u otro endpoint que ejecutes tú mismo, eso se queda en tu hardware.",
          "El proveedor de búsqueda recibe la consulta que genera el agente. SearXNG la mantiene en tu propio servidor, pero luego consulta buscadores externos.",
          "Las páginas que lee el agente se descargan desde tu servidor, así que esos sitios ven su dirección IP; los PDF y las páginas con JavaScript pueden pasar por un servicio de extracción como Jina o Tavily Extract.",
          "De forma predeterminada, los favicons de las fuentes citadas se obtienen con el servicio de favicons de Google (se puede poner en `off`), y una vez cada 24 horas se hace una comprobación de versiones en GitHub salvo que se use `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "PostHog, Langfuse y Vercel Analytics están desactivados por defecto en una instancia autoalojada, según el documento de privacidad.",
          "La app alojada en chat.morphic.sh la opera Shironel, una empresa de Tokio. Su política de privacidad dice que recoge datos de la cuenta, consultas y datos técnicos, puede usar cookies y puede compartir información con proveedores de servicios.",
          "Comprueba qué hacen con las consultas los proveedores de modelo y de búsqueda que elijas antes de usar Morphic para preguntas sensibles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphic frente a las alternativas",
        "content": [
          "Estas también responden preguntas con búsqueda web, modelos locales o ambos."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Morphic",
            "Elígela si": "Quieres respuestas citadas, interfaz generativa e instalación con Docker",
            "Precio": "Gratis, código abierto"
          },
          {
            "Herramienta": "[Vane](/es/power-local-llm/vane-review)",
            "Elígela si": "Quieres un motor de respuestas autoalojado con modelos locales o en la nube",
            "Precio": "Gratis, código abierto"
          },
          {
            "Herramienta": "[Farfalle](/es/power-local-llm/farfalle-review)",
            "Elígela si": "Quieres una búsqueda estilo Perplexity que funcione con modelos locales",
            "Precio": "Gratis, código abierto"
          },
          {
            "Herramienta": "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
            "Elígela si": "Quieres investigación citada en varios pasos, también sobre tus archivos",
            "Precio": "Gratis, código abierto"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar Morphic solo con modelos locales?",
            "a": "Sí, según el documento de privacidad del autor. Indica `OLLAMA_BASE_URL` en lugar de una clave de proveedor alojado, usa la búsqueda SearXNG incluida y los contenedores de Docker de PostgreSQL y Redis, y desactiva la comprobación de versiones. Las páginas que lee el agente se siguen descargando de sus sitios de origen, y SearXNG sigue consultando buscadores externos."
          },
          {
            "q": "¿Hay una versión alojada y quién la opera?",
            "a": "Sí, en chat.morphic.sh. Sus condiciones de uso nombran a Shironel, una empresa de Tokio que opera con el nombre de servicio Morphic, y se rigen por la ley japonesa. PromptQuorum no encontró ningún precio en las páginas que leyó, así que consulta el sitio por tu cuenta."
          },
          {
            "q": "¿Qué necesito para empezar?",
            "a": "Docker y al menos una clave de proveedor de IA, o una dirección de Ollama. Según el README, Docker Compose arranca PostgreSQL, Redis, SearXNG y Morphic, y no hace falta otra clave de API de búsqueda porque SearXNG está incluido."
          },
          {
            "q": "¿Busca en mis propios documentos?",
            "a": "El README describe búsqueda web con respuestas citadas y subida de archivos, pero no una búsqueda sobre tu propia colección de documentos. Para investigar también sobre tus archivos, compara con Local Deep Research."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Morphic encaja con desarrolladores, usuarios de homelab y equipos pequeños que quieren un motor de respuestas al estilo Perplexity con citas en su propio servidor y se manejan con Docker y un archivo env.",
          "Las reservas: la instalación predeterminada envía los prompts al proveedor de IA que configures, una instalación totalmente local necesita Ollama más un SearXNG incluido que a su vez consulta otros buscadores, el README no documenta búsqueda sobre tus propios archivos, y el documento de privacidad del autor enumera varias conexiones salientes que siguen activas salvo que las desactives."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Morphic](https://www.morphic.sh) — sitio web del proyecto.",
          "[README](https://github.com/miurla/morphic) — funciones e instalación con Docker.",
          "[Privacidad y telemetría](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — conexiones salientes y valores por defecto.",
          "[Configuración](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — proveedores, Ollama, SearXNG.",
          "[Condiciones de uso](https://www.morphic.sh/legal/terms) — operador y ley aplicable.",
          "[Política de privacidad](https://www.morphic.sh/legal/privacy) — tratamiento de datos de la app alojada.",
          "[Releases](https://github.com/miurla/morphic/releases) — versión 1.12.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Vane](/es/power-local-llm/vane-review) — un motor de respuestas autoalojado para modelos locales o en la nube.",
          "[Reseña de SearXNG](/es/power-local-llm/searxng-review) — el metabuscador que incluye Morphic.",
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
    "heroImage": "/images/morphic-review-hero-fr.webp",
    "title": "Test de Morphic : moteur de réponses IA open source à auto-héberger avec Ollama et SearXNG",
    "seoTitle": "Test de Morphic : recherche IA avec sources auto-hébergée",
    "intro": "Morphic est un moteur de réponses IA open source : vous posez une question, il cherche sur le web et rédige une réponse citée dans une interface générative. Vous pouvez l’auto-héberger avec Docker, choisir le modèle et le fournisseur de recherche, et le faire tourner avec Ollama et une instance SearXNG incluse. Ce test couvre l’installation, ce qui sort de votre réseau et les points de comparaison.",
    "metaDescription": "Morphic est un moteur de réponses IA sous Apache-2.0, avec citations. Auto-hébergez-le avec Docker, Ollama ou un modèle cloud et SearXNG. Installation.",
    "twitterDescription": "Test de Morphic : moteur de réponses IA open source avec sources, auto-hébergé avec Docker, Ollama et SearXNG, et ce qui quitte votre serveur selon l’auteur. Non testé par nos soins.",
    "audience": "Développeurs, adeptes du homelab et petites équipes qui veulent une recherche IA avec sources sur leur propre serveur et savent utiliser Docker.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "test morphic",
      "morphic recherche ia auto-hébergée",
      "alternative perplexity auto-hébergée",
      "morphic ollama searxng",
      "moteur de réponses ia open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Morphic est un moteur de réponses IA open source qui cherche sur le web et rédige des réponses citées, et vous pouvez l’auto-héberger avec Docker.** C’est un hybride : le README cite des fournisseurs de modèles comme OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway et des fournisseurs compatibles OpenAI, et l’installation Docker inclut SearXNG pour la recherche. Ce test s’appuie sur le site, la documentation et le dépôt, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Morphic peut-il fonctionner sans envoyer mes questions à une IA cloud ?",
        "answer": "Oui, si vous le configurez ainsi. Le document de confidentialité de l’auteur indique qu’une instance auto-hébergée envoie le prompt complet au fournisseur d’IA que vous configurez ; avec Ollama ou un autre point d’accès compatible OpenAI que vous faites tourner vous-même, le prompt reste sur votre matériel. Les requêtes de recherche vont toujours à votre fournisseur de recherche, et le SearXNG inclus interroge ensuite des moteurs en amont.",
        "bullets": [
          "Licence Apache-2.0, gratuit à auto-héberger ; une version hébergée tourne sur chat.morphic.sh.",
          "Docker Compose lance PostgreSQL, Redis, SearXNG et Morphic ; vous indiquez une clé de fournisseur ou Ollama dans un fichier env.",
          "L’auteur indique qu’une instance auto-hébergée ne signale rien au projet Morphic ; une vérification de version GitHub a lieu une fois par 24 heures sauf si elle est désactivée."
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
        "label": "Obtenir Morphic",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-morphic"
      },
      {
        "label": "Fonctionnement",
        "anchor": "how-it-runs"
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
            "text": "Morphic est un moteur de réponses IA open source qui cherche sur le web et rédige des réponses citées avec une interface générative."
          },
          {
            "type": "plain-terms",
            "text": "Vous posez une question, Morphic cherche et lit des pages, puis rédige une réponse avec ses sources, avec le modèle et le fournisseur de recherche de votre choix."
          }
        ],
        "items": [
          "Propose les modes de recherche Quick et Adaptive : réponses rapides ou recherche plus approfondie en plusieurs étapes.",
          "Liste des modèles d’OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway et de fournisseurs compatibles OpenAI dans un sélecteur de modèles.",
          "Cherche via Tavily, SearXNG, Brave ou Exa ; Docker Compose inclut SearXNG, donc aucune clé d’API de recherche n’est nécessaire.",
          "Stocke l’historique des conversations dans PostgreSQL et propose liens de partage, envoi de fichiers, comptes intégrés ou connexion Supabase, et un mode invité.",
          "La version 1.12.0 est sortie le 19 décembre 2026 ; le dernier commit date du 23 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Morphic",
        "content": [
          "**Clonez le dépôt, copiez `.env.local.example` vers `.env.local`, indiquez une clé de fournisseur d’IA (ou une adresse Ollama) et lancez `docker compose up -d` ; l’application s’ouvre sur `http://localhost:3000`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "Élément": "Application hébergée",
            "Lien": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Morphic sur GitHub](https://github.com/miurla/morphic)"
          },
          {
            "Élément": "Guide Docker",
            "Lien": "[Guide Docker sur GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "Élément": "Document de confidentialité",
            "Lien": "[Document sur la confidentialité et la télémétrie](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "Élément": "Conditions d’utilisation",
            "Lien": "[Conditions d’utilisation de Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "Un terminal avec Docker est nécessaire pour le démarrage rapide. Au moins une clé de fournisseur d’IA est requise ; pour des modèles locaux, indiquez plutôt `OLLAMA_BASE_URL`. Docker Compose lance aussi la partie recherche, donc aucune clé d’API de recherche distincte n’est nécessaire. La version hébergée sur chat.morphic.sh ne demande aucune installation."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Morphic"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Morphic": "1.12.0 (sortie le 19 décembre 2026)"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Morphic": "23 décembre 2026 (dernier commit)"
          },
          {
            "Attribut": "Licence",
            "Morphic": "Apache-2.0"
          },
          {
            "Attribut": "Plateforme",
            "Morphic": "Auto-hébergé avec Docker ou Vercel ; appli web hébergée"
          },
          {
            "Attribut": "Modèles d’IA",
            "Morphic": "OpenAI, Anthropic, Google, Ollama, autres"
          },
          {
            "Attribut": "Recherche",
            "Morphic": "Tavily, SearXNG, Brave, Exa"
          },
          {
            "Attribut": "Prix",
            "Morphic": "Gratuit à auto-héberger"
          },
          {
            "Attribut": "Mainteneur",
            "Morphic": "Projet open source (miurla) ; appli hébergée par Shironel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "Ce que fait Morphic",
        "content": [
          "**Morphic répond à une question par une réponse rédigée et citée, construite à partir de résultats de recherche web, plutôt que par une liste de liens.** Le README décrit des réponses ancrées dans des sources citées et une interface générative qui affiche des composants riches, comme des images avec crédit de la source, des grilles et des titres, à partir d’une spécification JSON diffusée en continu.",
          "Selon le site web, le mode Quick donne des réponses rapides et le mode Adaptive mène une recherche plus approfondie en plusieurs étapes.",
          "La recherche passe par Tavily, SearXNG, Brave ou Exa. L’agent lit aussi des pages lui-même ; selon le document de confidentialité, les pages sont récupérées depuis votre serveur ou, pour les PDF et les pages rendues en JavaScript, via un service d’extraction.",
          "L’historique des conversations est stocké dans PostgreSQL, les résultats peuvent être partagés par des URL uniques, des fichiers peuvent être envoyés et la connexion utilise des comptes Better Auth intégrés ou Supabase. Un mode invité permet un usage anonyme."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Comment fonctionne Morphic et ce qui quitte votre serveur",
        "content": [
          "**Docker Compose lance quatre services : PostgreSQL, Redis, SearXNG et Morphic.** Les réglages du modèle et de la recherche se trouvent dans `.env.local`."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Morphic",
            "Rôle": "Application web sur le port 3000"
          },
          {
            "Réglage": "PostgreSQL",
            "Rôle": "Historique des conversations et comptes"
          },
          {
            "Réglage": "Redis",
            "Rôle": "Résultats en cache et limites de débit"
          },
          {
            "Réglage": "SearXNG",
            "Rôle": "Recherche incluse ; interroge d’autres moteurs"
          },
          {
            "Réglage": "Fournisseur d’IA",
            "Rôle": "OpenAI, Anthropic, Google, passerelle, compatibles"
          },
          {
            "Réglage": "`OLLAMA_BASE_URL`",
            "Rôle": "Les modèles locaux apparaissent dans le sélecteur"
          },
          {
            "Réglage": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "Rôle": "`true` arrête la vérification de version"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le document de confidentialité de l’auteur, une instance Morphic auto-hébergée ne signale rien au projet Morphic ; elle contacte les services que vous configurez.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Le fournisseur d’IA reçoit le prompt complet, avec l’historique de la conversation, les résultats de recherche et les pièces jointes ; avec Ollama ou un autre point d’accès que vous faites tourner vous-même, cela reste sur votre matériel.",
          "Le fournisseur de recherche reçoit la requête générée par l’agent. SearXNG la garde sur votre propre serveur, mais interroge ensuite des moteurs de recherche en amont.",
          "Les pages lues par l’agent sont récupérées depuis votre serveur, donc ces sites voient son adresse IP ; les PDF et les pages JavaScript peuvent passer par un service d’extraction comme Jina ou Tavily Extract.",
          "Par défaut, les favicons des sources citées sont récupérés via le service de favicons de Google (réglable sur `off`), et une vérification de version GitHub a lieu une fois par 24 heures sauf si `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "PostHog, Langfuse et Vercel Analytics sont désactivés par défaut dans une instance auto-hébergée, selon le document de confidentialité.",
          "L’application hébergée sur chat.morphic.sh est exploitée par Shironel, une société de Tokyo. Sa politique de confidentialité indique qu’elle collecte des données de compte, des requêtes et des données techniques, peut utiliser des cookies et peut partager des informations avec des prestataires.",
          "Vérifiez ce que font des requêtes les fournisseurs de modèle et de recherche que vous choisissez avant d’utiliser Morphic pour des questions sensibles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphic face aux alternatives",
        "content": [
          "Ces outils répondent aussi à des questions avec la recherche web, des modèles locaux ou les deux."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Morphic",
            "À choisir si": "Vous voulez réponses citées, interface générative et installation Docker",
            "Prix": "Gratuit, open source"
          },
          {
            "Outil": "[Vane](/fr/power-local-llm/vane-review)",
            "À choisir si": "Vous voulez un moteur de réponses auto-hébergé avec modèles locaux ou cloud",
            "Prix": "Gratuit, open source"
          },
          {
            "Outil": "[Farfalle](/fr/power-local-llm/farfalle-review)",
            "À choisir si": "Vous voulez une recherche façon Perplexity qui tourne sur des modèles locaux",
            "Prix": "Gratuit, open source"
          },
          {
            "Outil": "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
            "À choisir si": "Vous voulez une recherche citée en plusieurs étapes, aussi sur vos fichiers",
            "Prix": "Gratuit, open source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser Morphic uniquement avec des modèles locaux ?",
            "a": "Oui, selon le document de confidentialité de l’auteur. Indiquez `OLLAMA_BASE_URL` au lieu d’une clé de fournisseur hébergé, utilisez la recherche SearXNG incluse et les conteneurs Docker PostgreSQL et Redis, et désactivez la vérification de version. Les pages lues par l’agent sont toujours récupérées depuis leurs sites d’origine, et SearXNG interroge toujours des moteurs en amont."
          },
          {
            "q": "Existe-t-il une version hébergée, et qui l’exploite ?",
            "a": "Oui, sur chat.morphic.sh. Ses conditions d’utilisation nomment Shironel, une société de Tokyo qui opère sous le nom de service Morphic, et sont régies par le droit japonais. PromptQuorum n’a trouvé aucun prix dans les pages lues ; consultez le site vous-même."
          },
          {
            "q": "De quoi ai-je besoin pour démarrer ?",
            "a": "De Docker et d’au moins une clé de fournisseur d’IA, ou d’une adresse Ollama. Selon le README, Docker Compose lance PostgreSQL, Redis, SearXNG et Morphic, et aucune clé d’API de recherche supplémentaire n’est nécessaire puisque SearXNG est inclus."
          },
          {
            "q": "Cherche-t-il dans mes propres documents ?",
            "a": "Le README décrit une recherche web avec réponses citées et l’envoi de fichiers, mais pas de recherche dans votre propre collection de documents. Pour une recherche qui couvre aussi vos fichiers, comparez avec Local Deep Research."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Morphic convient aux développeurs, aux adeptes du homelab et aux petites équipes qui veulent un moteur de réponses façon Perplexity avec sources sur leur propre serveur et sont à l’aise avec Docker et un fichier env.",
          "Les réserves : l’installation par défaut envoie les prompts au fournisseur d’IA que vous configurez, une installation entièrement locale demande Ollama plus un SearXNG inclus qui interroge lui-même d’autres moteurs, le README ne documente aucune recherche dans vos propres fichiers, et le document de confidentialité de l’auteur liste plusieurs connexions sortantes actives tant que vous ne les désactivez pas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Morphic](https://www.morphic.sh) — site du projet.",
          "[README](https://github.com/miurla/morphic) — fonctions et installation Docker.",
          "[Confidentialité et télémétrie](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — connexions sortantes et valeurs par défaut.",
          "[Configuration](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — fournisseurs, Ollama, SearXNG.",
          "[Conditions d’utilisation](https://www.morphic.sh/legal/terms) — exploitant et droit applicable.",
          "[Politique de confidentialité](https://www.morphic.sh/legal/privacy) — traitement des données de l’appli hébergée.",
          "[Releases](https://github.com/miurla/morphic/releases) — version 1.12.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Vane](/fr/power-local-llm/vane-review) — un moteur de réponses auto-hébergé pour modèles locaux ou cloud.",
          "[Test de SearXNG](/fr/power-local-llm/searxng-review) — le métamoteur que Morphic inclut.",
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
    "heroImage": "/images/morphic-review-hero-ja.webp",
    "title": "Morphicレビュー：OllamaとSearXNGで動かせるオープンソースのAI回答エンジン",
    "seoTitle": "Morphicレビュー：出典付きAI検索をセルフホストする方法",
    "intro": "Morphicは、質問するとWebを検索し、出典付きの回答を生成UIで表示するオープンソースのAI回答エンジンです。Dockerでセルフホストでき、モデルと検索プロバイダーを選べ、OllamaとSearXNGの同梱インスタンスで動かせます。このレビューでは、導入方法、ネットワークの外へ出るもの、比較先を整理します。",
    "metaDescription": "MorphicはApache-2.0のAI回答エンジンで、出典付きで回答します。Docker、Ollamaまたはクラウドモデル、同梱のSearXNGでセルフホストできます。導入方法とデータの流れを解説します。",
    "twitterDescription": "Morphicレビュー：出典付きで回答するオープンソースのAI回答エンジン。Docker、Ollama、SearXNGでセルフホストでき、開発元によればサーバーから出るデータも整理。実機テストは未実施。",
    "audience": "出典付きのAI検索を自分のサーバーで動かしたく、Dockerを扱える開発者、ホームラボのユーザー、小規模チーム向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "morphic レビュー",
      "morphic ai検索 セルフホスト",
      "perplexity 代替 セルフホスト",
      "morphic ollama searxng",
      "オープンソース ai回答エンジン"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Morphicは、Webを検索して出典付きの回答を書くオープンソースのAI回答エンジンで、Dockerでセルフホストできます。**クラウドとローカルのハイブリッドで、READMEはOpenAI、Anthropic、Google、Ollama、Vercel AI Gateway、OpenAI互換のモデルプロバイダーを挙げ、Dockerの構成には検索用のSearXNGが含まれます。このレビューはWebサイト、ドキュメント、リポジトリに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "MorphicはクラウドのAIに質問を送らずに動かせますか。",
        "answer": "設定次第で可能です。開発元のプライバシー文書によれば、セルフホストのインスタンスは設定したAIプロバイダーにプロンプト全体を送るため、自分で動かすOllamaなどOpenAI互換のエンドポイントを使えばプロンプトは自分のハードウェアに留まります。検索クエリは検索プロバイダーに送られ、同梱のSearXNGはさらに上流の検索エンジンに問い合わせます。",
        "bullets": [
          "ライセンスはApache-2.0、セルフホストは無料です。ホスト版はchat.morphic.shで動いています。",
          "Docker ComposeでPostgreSQL、Redis、SearXNG、Morphicが起動し、プロバイダーのキーまたはOllamaをenvファイルに設定します。",
          "開発元によれば、セルフホストのインスタンスはMorphicプロジェクトに何も報告しません。GitHubのリリース確認は無効にしない限り24時間に1回行われます。"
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
        "label": "Morphicの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-morphic"
      },
      {
        "label": "動作の仕組み",
        "anchor": "how-it-runs"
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
            "text": "Morphicは、Webを検索して出典付きの回答を生成UIで表示する、オープンソースのAI回答エンジンです。"
          },
          {
            "type": "plain-terms",
            "text": "質問すると、Morphicがページを検索して読み、選んだモデルと検索プロバイダーで出典付きの回答を書きます。"
          }
        ],
        "items": [
          "検索モードはQuickとAdaptiveの2つで、速い回答か、より深い複数段階の調査かを選べます。",
          "モデル選択には、OpenAI、Anthropic、Google、Ollama、Vercel AI Gateway、OpenAI互換のプロバイダーのモデルが並びます。",
          "検索はTavily、SearXNG、Brave、Exaのいずれかで行い、Docker ComposeにSearXNGが含まれるため検索用のAPIキーは不要です。",
          "チャット履歴はPostgreSQLに保存され、共有リンク、ファイルアップロード、組み込みアカウントまたはSupabaseのログイン、ゲストモードがあります。",
          "バージョン1.12.0は2026年12月19日に公開され、最新のコミットは2026年12月23日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Morphicの入手",
        "content": [
          "**リポジトリをクローンし、`.env.local.example`を`.env.local`にコピーして、AIプロバイダーのキー（またはOllamaのアドレス）を設定し、`docker compose up -d`を実行すると、アプリが`http://localhost:3000`で開きます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "項目": "ホスト版",
            "リンク": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのMorphic](https://github.com/miurla/morphic)"
          },
          {
            "項目": "Dockerガイド",
            "リンク": "[GitHubのDockerガイド](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "項目": "プライバシー文書",
            "リンク": "[プライバシーとテレメトリの文書](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "項目": "利用規約",
            "リンク": "[Morphicの利用規約](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "クイックスタートにはDockerを使えるターミナルが必要です。AIプロバイダーのキーが最低1つ必要で、ローカルモデルの場合は代わりに`OLLAMA_BASE_URL`を設定します。Docker Composeは検索側も起動するため、別の検索APIキーは不要です。chat.morphic.shのホスト版はインストール不要です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Morphic"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Morphic": "1.12.0（2026年12月19日公開）"
          },
          {
            "項目": "最終更新",
            "Morphic": "2026年12月23日（最新コミット）"
          },
          {
            "項目": "ライセンス",
            "Morphic": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "Morphic": "DockerまたはVercelでセルフホスト、ホスト版Webアプリ"
          },
          {
            "項目": "AIモデル",
            "Morphic": "OpenAI、Anthropic、Google、Ollamaなど"
          },
          {
            "項目": "検索",
            "Morphic": "Tavily、SearXNG、Brave、Exa"
          },
          {
            "項目": "価格",
            "Morphic": "セルフホストは無料"
          },
          {
            "項目": "開発元",
            "Morphic": "オープンソース（miurla）、ホスト版はShironel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "Morphicでできること",
        "content": [
          "**Morphicは、リンクの一覧ではなく、Web検索の結果から組み立てた出典付きの文章で質問に答えます。**READMEは、根拠のある出典付きの回答と、ストリーミングされるJSON仕様から、出典クレジット付きの画像、グリッド、見出しなどのリッチな部品を描く生成UIを挙げています。",
          "Webサイトによれば、Quickモードは速い回答、Adaptiveモードはより深い複数段階の調査を行います。",
          "検索はTavily、SearXNG、Brave、Exaで行います。エージェントはページも自分で読み、プライバシー文書によれば、ページは自分のサーバーから取得され、PDFやJavaScriptで描画されるページは抽出サービス経由になることがあります。",
          "チャット履歴はPostgreSQLに保存され、結果は固有のURLで共有でき、ファイルをアップロードでき、ログインには組み込みのBetter AuthアカウントまたはSupabaseを使います。ゲストモードなら匿名でも使えます。"
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Morphicの動作の仕組みとサーバーから出るもの",
        "content": [
          "**Docker Composeは、PostgreSQL、Redis、SearXNG、Morphicの4つのサービスを起動します。**モデルと検索の設定は`.env.local`にあります。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "Morphic",
            "目的": "ポート3000のWebアプリ"
          },
          {
            "設定": "PostgreSQL",
            "目的": "チャット履歴とアカウント"
          },
          {
            "設定": "Redis",
            "目的": "結果のキャッシュとレート制限"
          },
          {
            "設定": "SearXNG",
            "目的": "同梱の検索。ほかのエンジンへ問い合わせ"
          },
          {
            "設定": "AIプロバイダー",
            "目的": "OpenAI、Anthropic、Google、ゲートウェイ、互換"
          },
          {
            "設定": "`OLLAMA_BASE_URL`",
            "目的": "ローカルモデルが選択欄に表示される"
          },
          {
            "設定": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "目的": "`true`でリリース確認を止める"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**開発元のプライバシー文書によれば、セルフホストのMorphicはMorphicプロジェクトに何も報告せず、設定したサービスにだけ接続します。**PromptQuorumは通信を調べていません。"
        ],
        "items": [
          "AIプロバイダーは、会話履歴、検索結果、添付ファイルを含むプロンプト全体を受け取ります。自分で動かすOllamaなどのエンドポイントなら、それは自分のハードウェアに留まります。",
          "検索プロバイダーは、エージェントが作った検索クエリを受け取ります。SearXNGならクエリは自分のサーバーに留まりますが、そこから上流の検索エンジンに問い合わせます。",
          "エージェントが読むページは自分のサーバーから取得されるため、相手のサイトにはサーバーのIPアドレスが見えます。PDFやJavaScriptのページは、JinaやTavily Extractなどの抽出サービスを通ることがあります。",
          "既定では、引用元のファビコンはGoogleのファビコンサービス経由で取得され（`off`にできます）、`MORPHIC_UPDATE_CHECK_DISABLED=true`にしない限り、GitHubのリリース確認が24時間に1回行われます。",
          "プライバシー文書によれば、PostHog、Langfuse、Vercel Analyticsはセルフホストのインスタンスでは既定でオフです。",
          "chat.morphic.shのホスト版は東京の企業Shironelが運営しています。プライバシーポリシーによれば、アカウント情報、クエリ、技術データを収集し、Cookieを使うことがあり、サービス提供者と情報を共有することがあります。",
          "機密性のある質問にMorphicを使う前に、選んだモデルと検索のプロバイダーがクエリをどう扱うかを確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphicと代替ツールの比較",
        "content": [
          "次のツールも、Web検索やローカルモデル、またはその両方で質問に答えます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Morphic",
            "向いている場合": "出典付きの回答、生成UI、Docker導入が欲しい",
            "価格": "無料・オープンソース"
          },
          {
            "ツール": "[Vane](/ja/power-local-llm/vane-review)",
            "向いている場合": "ローカルまたはクラウドのモデルで動くセルフホスト型の回答エンジンが欲しい",
            "価格": "無料・オープンソース"
          },
          {
            "ツール": "[Farfalle](/ja/power-local-llm/farfalle-review)",
            "向いている場合": "ローカルモデルでも動くPerplexity風の検索が欲しい",
            "価格": "無料・オープンソース"
          },
          {
            "ツール": "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
            "向いている場合": "自分のファイルも対象にした複数段階の出典付き調査が欲しい",
            "価格": "無料・オープンソース"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ローカルモデルだけでMorphicを動かせますか。",
            "a": "はい、開発元のプライバシー文書によれば可能です。ホスト型プロバイダーのキーの代わりに`OLLAMA_BASE_URL`を設定し、同梱のSearXNG検索とDockerのPostgreSQL・Redisコンテナを使い、リリース確認を無効にします。エージェントが読むページは引き続き元のサイトから取得され、SearXNGも引き続き上流の検索エンジンに問い合わせます。"
          },
          {
            "q": "ホスト版はありますか。運営は誰ですか。",
            "a": "はい、chat.morphic.shにあります。利用規約には、サービス名Morphicで事業を行う東京の企業Shironelが明記され、日本法が準拠法です。PromptQuorumが読んだページには価格が見当たらなかったため、サイトで直接確認してください。"
          },
          {
            "q": "始めるには何が必要ですか。",
            "a": "Dockerと、AIプロバイダーのキーまたはOllamaのアドレスが最低1つ必要です。READMEによれば、Docker ComposeがPostgreSQL、Redis、SearXNG、Morphicを起動し、SearXNGが含まれるため追加の検索APIキーは不要です。"
          },
          {
            "q": "自分の文書も検索できますか。",
            "a": "READMEが挙げているのは出典付きのWeb検索とファイルのアップロードで、自分の文書コレクションを対象にした検索の記載はありません。自分のファイルも対象にする調査なら、Local Deep Researchと比較してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Morphicは、出典付きのPerplexity風の回答エンジンを自分のサーバーで動かしたく、Dockerとenvファイルを扱える開発者、ホームラボのユーザー、小規模チームに向いています。",
          "留意点は、既定の構成では設定したAIプロバイダーにプロンプトが送られること、完全ローカル構成にはOllamaと、自身が他の検索エンジンに問い合わせる同梱のSearXNGが必要なこと、READMEに自分のファイルの検索が記載されていないこと、開発元のプライバシー文書が、オフにしない限り有効な外部接続をいくつか挙げていることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Morphic](https://www.morphic.sh) — プロジェクトのWebサイト。",
          "[README](https://github.com/miurla/morphic) — 機能とDocker導入。",
          "[プライバシーとテレメトリ](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — 外部接続と既定値。",
          "[設定](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — プロバイダー、Ollama、SearXNG。",
          "[利用規約](https://www.morphic.sh/legal/terms) — 運営者と準拠法。",
          "[プライバシーポリシー](https://www.morphic.sh/legal/privacy) — ホスト版のデータの扱い。",
          "[Releases](https://github.com/miurla/morphic/releases) — バージョン1.12.0。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Vaneレビュー](/ja/power-local-llm/vane-review) — ローカルまたはクラウドのモデルで動くセルフホスト型の回答エンジン。",
          "[SearXNGレビュー](/ja/power-local-llm/searxng-review) — Morphicが同梱するメタ検索エンジン。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/morphic-review-hero-zh.webp",
    "title": "Morphic 评测：可用 Ollama 和 SearXNG 自托管的开源 AI 答案引擎",
    "seoTitle": "Morphic 评测：自托管的带引用 AI 搜索引擎详解",
    "intro": "Morphic 是一款开源的 AI 答案引擎：你提出问题，它搜索网页，并在生成式界面中给出带引用的回答。你可以用 Docker 自托管，自行选择模型和搜索提供方，并搭配 Ollama 和内置的 SearXNG 实例运行。本评测介绍安装方式、哪些数据会离开你的网络，以及可对比的工具。",
    "metaDescription": "Morphic 是采用 Apache-2.0 许可的 AI 答案引擎，提供带引用的回答。可用 Docker、Ollama 或云端模型与内置 SearXNG 自托管。介绍安装方式与数据流向。",
    "twitterDescription": "Morphic 评测：开源 AI 答案引擎，回答带引用，可用 Docker、Ollama 和 SearXNG 自托管，并说明开发者称哪些数据会离开你的服务器。未经实测。",
    "audience": "想在自己的服务器上运行带引用的 AI 搜索、并能使用 Docker 的开发者、家庭实验室用户和小型团队。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "morphic 评测",
      "morphic ai 搜索 自托管",
      "perplexity 替代 自托管",
      "morphic ollama searxng",
      "开源 ai 答案引擎"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Morphic 是一款开源的 AI 答案引擎，会搜索网页并写出带引用的回答，可以用 Docker 自托管。**它是云端与本地的混合方案：README 列出 OpenAI、Anthropic、Google、Ollama、Vercel AI Gateway 以及兼容 OpenAI 的模型提供方，Docker 部署还内置了用于搜索的 SearXNG。本评测依据网站、文档和代码仓库，未经实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Morphic 能否不把我的问题发给云端 AI 就运行？",
        "answer": "可以，只要这样配置。开发者的隐私文档称，自托管实例会把完整提示词发送给你所配置的 AI 提供方，因此使用 Ollama 或你自己运行的其他兼容 OpenAI 的端点，提示词就留在你的硬件上。搜索查询仍会发给你的搜索提供方，而内置的 SearXNG 随后会去查询上游搜索引擎。",
        "bullets": [
          "采用 Apache-2.0 许可，自托管免费；托管版运行在 chat.morphic.sh。",
          "Docker Compose 会启动 PostgreSQL、Redis、SearXNG 和 Morphic；在 env 文件里设置一个提供方密钥或 Ollama 即可。",
          "开发者称，自托管实例不会向 Morphic 项目报告任何信息；除非关闭，否则每 24 小时会做一次 GitHub 版本检查。"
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
        "label": "获取 Morphic",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-is-morphic"
      },
      {
        "label": "运行方式",
        "anchor": "how-it-runs"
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
            "text": "Morphic 是一款开源的 AI 答案引擎，会搜索网页并在生成式界面中给出带引用的回答。"
          },
          {
            "type": "plain-terms",
            "text": "你提出问题，Morphic 搜索并阅读网页，用你选择的模型和搜索提供方写出带来源的回答。"
          }
        ],
        "items": [
          "提供 Quick 和 Adaptive 两种搜索模式：快速回答，或更深入的多步骤研究。",
          "模型选择器中列出 OpenAI、Anthropic、Google、Ollama、Vercel AI Gateway 和兼容 OpenAI 的提供方的模型。",
          "可通过 Tavily、SearXNG、Brave 或 Exa 搜索；Docker Compose 已包含 SearXNG，因此不需要搜索 API 密钥。",
          "聊天记录存放在 PostgreSQL 中，提供分享链接、文件上传、内置账号或 Supabase 登录，以及访客模式。",
          "1.12.0 版发布于 2026 年 12 月 19 日；最近一次提交是 2026 年 12 月 23 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Morphic",
        "content": [
          "**克隆仓库，把 `.env.local.example` 复制为 `.env.local`，设置一个 AI 提供方密钥（或 Ollama 地址），然后运行 `docker compose up -d`；应用会在 `http://localhost:3000` 打开。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "项目": "托管版应用",
            "链接": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Morphic](https://github.com/miurla/morphic)"
          },
          {
            "项目": "Docker 指南",
            "链接": "[GitHub 上的 Docker 指南](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "项目": "隐私文档",
            "链接": "[隐私与遥测文档](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "项目": "使用条款",
            "链接": "[Morphic 使用条款](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "快速开始需要带 Docker 的终端。至少需要一个 AI 提供方密钥；使用本地模型时，改为设置 `OLLAMA_BASE_URL`。Docker Compose 也会启动搜索部分，因此不需要单独的搜索 API 密钥。chat.morphic.sh 上的托管版无需安装。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Morphic"
        ],
        "rows": [
          {
            "属性": "版本",
            "Morphic": "1.12.0（2026 年 12 月 19 日发布）"
          },
          {
            "属性": "最近更新",
            "Morphic": "2026 年 12 月 23 日（最近一次提交）"
          },
          {
            "属性": "许可证",
            "Morphic": "Apache-2.0"
          },
          {
            "属性": "平台",
            "Morphic": "Docker 或 Vercel 自托管；托管版网页应用"
          },
          {
            "属性": "AI 模型",
            "Morphic": "OpenAI、Anthropic、Google、Ollama 等"
          },
          {
            "属性": "搜索",
            "Morphic": "Tavily、SearXNG、Brave、Exa"
          },
          {
            "属性": "价格",
            "Morphic": "自托管免费"
          },
          {
            "属性": "维护方",
            "Morphic": "开源项目（miurla）；托管版由 Shironel 运营"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "Morphic 能做什么",
        "content": [
          "**Morphic 用一段由网页搜索结果写成的、带引用的回答来回答问题，而不是给出一串链接。**README 描述了有依据的带引用回答，以及生成式界面：它根据流式传输的 JSON 规范渲染带来源署名的图片、网格和标题等丰富组件。",
          "据官网，Quick 模式给出快速回答，Adaptive 模式进行更深入的多步骤研究。",
          "搜索通过 Tavily、SearXNG、Brave 或 Exa 进行。智能体也会自己阅读网页；据隐私文档，网页从你的服务器抓取，PDF 和用 JavaScript 渲染的页面则可能经过提取服务。",
          "聊天记录存放在 PostgreSQL 中，结果可通过唯一网址分享，可以上传文件，登录使用内置的 Better Auth 账号或 Supabase。访客模式允许匿名使用。"
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Morphic 如何运行，哪些数据会离开你的服务器",
        "content": [
          "**Docker Compose 会启动四个服务：PostgreSQL、Redis、SearXNG 和 Morphic。**模型和搜索的设置在 `.env.local` 中。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "Morphic",
            "用途": "3000 端口的网页应用"
          },
          {
            "设置": "PostgreSQL",
            "用途": "聊天记录和账号"
          },
          {
            "设置": "Redis",
            "用途": "缓存结果和限流计数"
          },
          {
            "设置": "SearXNG",
            "用途": "内置搜索；会查询其他引擎"
          },
          {
            "设置": "AI 提供方",
            "用途": "OpenAI、Anthropic、Google、网关、兼容接口"
          },
          {
            "设置": "`OLLAMA_BASE_URL`",
            "用途": "本地模型会出现在选择器中"
          },
          {
            "设置": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "用途": "`true` 会停止版本检查"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据开发者的隐私文档，自托管的 Morphic 实例不会向 Morphic 项目报告任何信息，只会连接你所配置的服务。**PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "AI 提供方会收到完整的提示词，包括对话历史、搜索结果和附件；使用 Ollama 或你自己运行的其他端点时，这些内容留在你的硬件上。",
          "搜索提供方会收到智能体生成的查询。SearXNG 会把查询保留在你自己的服务器上，但随后会去查询上游搜索引擎。",
          "智能体阅读的网页由你的服务器抓取，因此这些网站能看到它的 IP 地址；PDF 和 JavaScript 页面可能经过 Jina 或 Tavily Extract 等提取服务。",
          "默认情况下，被引用来源的图标通过 Google 的图标服务获取（可设为 `off`），并且除非设置 `MORPHIC_UPDATE_CHECK_DISABLED=true`，否则每 24 小时做一次 GitHub 版本检查。",
          "据隐私文档，PostHog、Langfuse 和 Vercel Analytics 在自托管实例中默认关闭。",
          "chat.morphic.sh 上的托管版由东京的公司 Shironel 运营。其隐私政策称会收集账号信息、查询和技术数据，可能使用 Cookie，并可能与服务提供商共享信息。",
          "在把 Morphic 用于敏感问题之前，请确认你选择的模型和搜索提供方会如何处理查询。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphic 与替代方案对比",
        "content": [
          "以下工具同样用网页搜索、本地模型或两者结合来回答问题。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Morphic",
            "适合场景": "想要带引用的回答、生成式界面和 Docker 部署",
            "价格": "免费，开源"
          },
          {
            "工具": "[Vane](/zh/power-local-llm/vane-review)",
            "适合场景": "想要用本地或云端模型的自托管答案引擎",
            "价格": "免费，开源"
          },
          {
            "工具": "[Farfalle](/zh/power-local-llm/farfalle-review)",
            "适合场景": "想要可用本地模型的 Perplexity 式搜索",
            "价格": "免费，开源"
          },
          {
            "工具": "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
            "适合场景": "想要带引用的多步骤研究，也覆盖自己的文件",
            "价格": "免费，开源"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以只用本地模型运行 Morphic 吗？",
            "a": "可以，据开发者的隐私文档。设置 `OLLAMA_BASE_URL` 代替托管提供方密钥，使用内置的 SearXNG 搜索和 Docker 中的 PostgreSQL、Redis 容器，并关闭版本检查。智能体阅读的网页仍从其原站抓取，SearXNG 仍会查询上游搜索引擎。"
          },
          {
            "q": "有托管版吗？由谁运营？",
            "a": "有，在 chat.morphic.sh。其使用条款写明运营方是 Shironel，一家东京的公司，以 Morphic 为服务名称，适用日本法律。PromptQuorum 在读过的页面上没有找到价格，请自行查看网站。"
          },
          {
            "q": "开始使用需要什么？",
            "a": "需要 Docker，以及至少一个 AI 提供方密钥或一个 Ollama 地址。据 README，Docker Compose 会启动 PostgreSQL、Redis、SearXNG 和 Morphic，并且因为已包含 SearXNG，不需要额外的搜索 API 密钥。"
          },
          {
            "q": "它能搜索我自己的文档吗？",
            "a": "README 描述的是带引用的网页搜索和文件上传，没有提到对你自己的文档集合做搜索。如果需要同时覆盖你自己文件的研究，可对比 Local Deep Research。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Morphic 适合想在自己的服务器上运行带引用的 Perplexity 式答案引擎、并能使用 Docker 和 env 文件的开发者、家庭实验室用户和小型团队。",
          "需要留意：默认配置会把提示词发送给你所配置的 AI 提供方；完全本地的配置需要 Ollama，加上本身也会查询其他搜索引擎的内置 SearXNG；README 没有记载对你自己文件的搜索；开发者的隐私文档列出了若干在你关闭之前一直开启的对外连接。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Morphic](https://www.morphic.sh) — 项目官网。",
          "[README](https://github.com/miurla/morphic) — 功能与 Docker 部署。",
          "[隐私与遥测](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — 对外连接与默认设置。",
          "[配置](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — 提供方、Ollama、SearXNG。",
          "[使用条款](https://www.morphic.sh/legal/terms) — 运营方与适用法律。",
          "[隐私政策](https://www.morphic.sh/legal/privacy) — 托管版的数据处理。",
          "[Releases](https://github.com/miurla/morphic/releases) — 1.12.0 版。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Vane 评测](/zh/power-local-llm/vane-review) — 面向本地或云端模型的自托管答案引擎。",
          "[SearXNG 评测](/zh/power-local-llm/searxng-review) — Morphic 内置的元搜索引擎。",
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
    "heroImage": "/images/morphic-review-hero-pt.webp",
    "title": "Análise do Morphic: mecanismo de respostas com IA de código aberto para auto-hospedar com Ollama e SearXNG",
    "seoTitle": "Análise do Morphic: busca com IA e citações auto-hospedada",
    "intro": "O Morphic é um mecanismo de respostas com IA de código aberto: você faz uma pergunta, ele pesquisa na web e escreve uma resposta com citações em uma interface generativa. Você pode auto-hospedá-lo com Docker, escolher o modelo e o provedor de busca e executá-lo com Ollama e uma instância de SearXNG incluída. Esta análise cobre a instalação, o que sai da sua rede e com o que comparar.",
    "metaDescription": "O Morphic é um mecanismo de respostas com IA sob Apache-2.0 e citações. Auto-hospede com Docker, Ollama ou modelo na nuvem e SearXNG. Instalação e dados.",
    "twitterDescription": "Análise do Morphic: mecanismo de respostas com IA de código aberto e citações, auto-hospedado com Docker, Ollama e SearXNG, e o que segundo o autor sai do seu servidor. Sem testes próprios.",
    "audience": "Desenvolvedores, usuários de homelab e pequenas equipes que querem uma busca com IA e citações no próprio servidor e sabem usar Docker.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "análise morphic",
      "morphic busca ia auto-hospedada",
      "alternativa perplexity auto-hospedada",
      "morphic ollama searxng",
      "mecanismo de respostas ia código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Morphic é um mecanismo de respostas com IA de código aberto que pesquisa na web e escreve respostas com citações, e você pode auto-hospedá-lo com Docker.** É um híbrido: o README cita provedores de modelos como OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway e provedores compatíveis com OpenAI, e a instalação com Docker inclui o SearXNG para a busca. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Morphic pode funcionar sem enviar minhas perguntas a uma IA na nuvem?",
        "answer": "Sim, se você configurá-lo assim. O documento de privacidade do autor diz que uma instância auto-hospedada envia o prompt completo ao provedor de IA configurado; com Ollama ou outro endpoint compatível com OpenAI que você mesmo rode, o prompt fica no seu hardware. As consultas de busca continuam indo ao seu provedor de busca, e o SearXNG incluído consulta depois mecanismos de busca externos.",
        "bullets": [
          "Licença Apache-2.0, grátis para auto-hospedar; há uma versão hospedada em chat.morphic.sh.",
          "O Docker Compose inicia PostgreSQL, Redis, SearXNG e Morphic; você informa uma chave de provedor ou o Ollama em um arquivo env.",
          "O autor diz que uma instância auto-hospedada não informa nada ao projeto Morphic; uma verificação de versão no GitHub roda uma vez a cada 24 horas, a menos que seja desativada."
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
        "label": "Obter o Morphic",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-morphic"
      },
      {
        "label": "Como funciona",
        "anchor": "how-it-runs"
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
            "text": "O Morphic é um mecanismo de respostas com IA de código aberto que pesquisa na web e escreve respostas com citações em uma interface generativa."
          },
          {
            "type": "plain-terms",
            "text": "Você faz uma pergunta, o Morphic pesquisa e lê páginas e escreve uma resposta com as fontes, usando o modelo e o provedor de busca que você escolher."
          }
        ],
        "items": [
          "Oferece os modos de busca Quick e Adaptive: respostas rápidas ou pesquisa mais profunda em várias etapas.",
          "Lista modelos da OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway e provedores compatíveis com OpenAI em um seletor de modelos.",
          "Pesquisa com Tavily, SearXNG, Brave ou Exa; o Docker Compose inclui o SearXNG, então não é preciso uma chave de API de busca.",
          "Guarda o histórico de conversas no PostgreSQL e oferece links de compartilhamento, envio de arquivos, contas integradas ou login com Supabase e um modo visitante.",
          "A versão 1.12.0 foi lançada em 19 de dezembro de 2026; o último commit é de 23 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Morphic",
        "content": [
          "**Clone o repositório, copie `.env.local.example` para `.env.local`, informe uma chave de provedor de IA (ou um endereço do Ollama) e execute `docker compose up -d`; o app abre em `http://localhost:3000`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "Item": "App hospedado",
            "Link": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Morphic no GitHub](https://github.com/miurla/morphic)"
          },
          {
            "Item": "Guia do Docker",
            "Link": "[Guia do Docker no GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "Item": "Documento de privacidade",
            "Link": "[Documento de privacidade e telemetria](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "Item": "Termos de uso",
            "Link": "[Termos de uso do Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "Para o início rápido é preciso um terminal com Docker. É necessária ao menos uma chave de provedor de IA; para modelos locais, defina `OLLAMA_BASE_URL` no lugar. O Docker Compose também inicia a parte de busca, então não é preciso uma chave de API de busca separada. A versão hospedada em chat.morphic.sh não exige instalação."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Morphic"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Morphic": "1.12.0 (lançada em 19 de dezembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "Morphic": "23 de dezembro de 2026 (último commit)"
          },
          {
            "Atributo": "Licença",
            "Morphic": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "Morphic": "Auto-hospedado com Docker ou Vercel; app web hospedado"
          },
          {
            "Atributo": "Modelos de IA",
            "Morphic": "OpenAI, Anthropic, Google, Ollama e outros"
          },
          {
            "Atributo": "Busca",
            "Morphic": "Tavily, SearXNG, Brave, Exa"
          },
          {
            "Atributo": "Preço",
            "Morphic": "Grátis para auto-hospedar"
          },
          {
            "Atributo": "Mantenedor",
            "Morphic": "Projeto de código aberto (miurla); app hospedado da Shironel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "O que o Morphic faz",
        "content": [
          "**O Morphic responde a uma pergunta com uma resposta escrita e citada, montada a partir de resultados de busca na web, em vez de uma lista de links.** O README descreve respostas fundamentadas com citações e uma interface generativa que exibe componentes ricos, como imagens com crédito da fonte, grades e títulos, a partir de uma especificação JSON transmitida em streaming.",
          "Segundo o site, o modo Quick dá respostas rápidas e o modo Adaptive faz uma pesquisa mais profunda em várias etapas.",
          "A busca é feita com Tavily, SearXNG, Brave ou Exa. O agente também lê páginas por conta própria; o documento de privacidade diz que as páginas são buscadas a partir do seu servidor ou, no caso de PDFs e páginas renderizadas com JavaScript, por um serviço de extração.",
          "O histórico de conversas fica no PostgreSQL, os resultados podem ser compartilhados por URLs únicas, é possível enviar arquivos e o login usa contas integradas do Better Auth ou o Supabase. Um modo visitante permite uso anônimo."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Como o Morphic funciona e o que sai do seu servidor",
        "content": [
          "**O Docker Compose inicia quatro serviços: PostgreSQL, Redis, SearXNG e Morphic.** As configurações de modelo e busca ficam em `.env.local`."
        ],
        "columns": [
          "Ajuste",
          "Finalidade"
        ],
        "rows": [
          {
            "Ajuste": "Morphic",
            "Finalidade": "App web na porta 3000"
          },
          {
            "Ajuste": "PostgreSQL",
            "Finalidade": "Histórico de conversas e contas"
          },
          {
            "Ajuste": "Redis",
            "Finalidade": "Resultados em cache e limites de uso"
          },
          {
            "Ajuste": "SearXNG",
            "Finalidade": "Busca incluída; consulta outros mecanismos"
          },
          {
            "Ajuste": "Provedor de IA",
            "Finalidade": "OpenAI, Anthropic, Google, gateway, compatíveis"
          },
          {
            "Ajuste": "`OLLAMA_BASE_URL`",
            "Finalidade": "Modelos locais aparecem no seletor"
          },
          {
            "Ajuste": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "Finalidade": "`true` interrompe a verificação de versão"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o documento de privacidade do autor, uma instância auto-hospedada do Morphic não informa nada ao projeto Morphic; ela contata os serviços que você configurar.** A PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "O provedor de IA recebe o prompt completo, com o histórico da conversa, os resultados de busca e os anexos; com Ollama ou outro endpoint que você mesmo rode, isso fica no seu hardware.",
          "O provedor de busca recebe a consulta gerada pelo agente. O SearXNG a mantém no seu próprio servidor, mas depois consulta mecanismos de busca externos.",
          "As páginas que o agente lê são buscadas a partir do seu servidor, então esses sites veem o endereço IP dele; PDFs e páginas com JavaScript podem passar por um serviço de extração como Jina ou Tavily Extract.",
          "Por padrão, os favicons das fontes citadas são obtidos pelo serviço de favicons do Google (pode ser definido como `off`), e uma verificação de versão no GitHub roda uma vez a cada 24 horas, a menos que `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "PostHog, Langfuse e Vercel Analytics vêm desativados por padrão em uma instância auto-hospedada, segundo o documento de privacidade.",
          "O app hospedado em chat.morphic.sh é operado pela Shironel, uma empresa de Tóquio. Sua política de privacidade diz que coleta dados da conta, consultas e dados técnicos, pode usar cookies e pode compartilhar informações com prestadores de serviços.",
          "Verifique o que os provedores de modelo e de busca que você escolher fazem com as consultas antes de usar o Morphic para perguntas sensíveis."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphic e alternativas",
        "content": [
          "Estas também respondem perguntas com busca na web, modelos locais ou ambos."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Morphic",
            "Escolha se": "Você quer respostas citadas, interface generativa e instalação com Docker",
            "Preço": "Grátis, código aberto"
          },
          {
            "Ferramenta": "[Vane](/pt/power-local-llm/vane-review)",
            "Escolha se": "Você quer um mecanismo de respostas auto-hospedado com modelos locais ou na nuvem",
            "Preço": "Grátis, código aberto"
          },
          {
            "Ferramenta": "[Farfalle](/pt/power-local-llm/farfalle-review)",
            "Escolha se": "Você quer uma busca estilo Perplexity que rode com modelos locais",
            "Preço": "Grátis, código aberto"
          },
          {
            "Ferramenta": "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
            "Escolha se": "Você quer pesquisa citada em várias etapas, também sobre seus arquivos",
            "Preço": "Grátis, código aberto"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o Morphic só com modelos locais?",
            "a": "Sim, segundo o documento de privacidade do autor. Defina `OLLAMA_BASE_URL` no lugar de uma chave de provedor hospedado, use a busca SearXNG incluída e os contêineres Docker de PostgreSQL e Redis, e desative a verificação de versão. As páginas que o agente lê continuam sendo buscadas nos sites de origem, e o SearXNG continua consultando mecanismos de busca externos."
          },
          {
            "q": "Existe uma versão hospedada e quem a opera?",
            "a": "Sim, em chat.morphic.sh. Os termos de uso citam a Shironel, uma empresa de Tóquio que opera sob o nome de serviço Morphic, e são regidos pela lei japonesa. A PromptQuorum não encontrou preço nas páginas que leu; consulte o site por conta própria."
          },
          {
            "q": "O que preciso para começar?",
            "a": "Docker e ao menos uma chave de provedor de IA, ou um endereço do Ollama. Segundo o README, o Docker Compose inicia PostgreSQL, Redis, SearXNG e Morphic, e não é preciso outra chave de API de busca porque o SearXNG está incluído."
          },
          {
            "q": "Ele pesquisa nos meus próprios documentos?",
            "a": "O README descreve busca na web com respostas citadas e envio de arquivos, mas não uma busca na sua própria coleção de documentos. Para pesquisa que também cubra seus arquivos, compare com o Local Deep Research."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Morphic serve a desenvolvedores, usuários de homelab e pequenas equipes que querem um mecanismo de respostas estilo Perplexity com citações no próprio servidor e se viram bem com Docker e um arquivo env.",
          "As ressalvas: a instalação padrão envia prompts ao provedor de IA que você configurar, uma instalação totalmente local exige Ollama mais um SearXNG incluído que ele próprio consulta outros mecanismos, o README não documenta busca nos seus próprios arquivos, e o documento de privacidade do autor lista várias conexões de saída que ficam ativas até você desativá-las."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Morphic](https://www.morphic.sh) — site do projeto.",
          "[README](https://github.com/miurla/morphic) — recursos e instalação com Docker.",
          "[Privacidade e telemetria](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — conexões de saída e valores padrão.",
          "[Configuração](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — provedores, Ollama, SearXNG.",
          "[Termos de uso](https://www.morphic.sh/legal/terms) — operador e lei aplicável.",
          "[Política de privacidade](https://www.morphic.sh/legal/privacy) — tratamento de dados do app hospedado.",
          "[Releases](https://github.com/miurla/morphic/releases) — versão 1.12.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Vane](/pt/power-local-llm/vane-review) — um mecanismo de respostas auto-hospedado para modelos locais ou na nuvem.",
          "[Análise do SearXNG](/pt/power-local-llm/searxng-review) — o metabuscador que o Morphic inclui.",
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
    "heroImage": "/images/morphic-review-hero-ar.webp",
    "title": "مراجعة Morphic: محرك إجابات بالذكاء الاصطناعي مفتوح المصدر يمكن استضافته ذاتيًا مع Ollama وSearXNG",
    "seoTitle": "مراجعة Morphic: بحث ذكاء اصطناعي موثّق ذاتي الاستضافة",
    "intro": "Morphic محرك إجابات بالذكاء الاصطناعي مفتوح المصدر: تطرح سؤالًا فيبحث في الويب ويكتب إجابة موثّقة بالمصادر في واجهة توليدية. يمكنك استضافته ذاتيًا عبر Docker واختيار النموذج ومزوّد البحث وتشغيله مع Ollama ونسخة SearXNG المرفقة. تتناول هذه المراجعة التثبيت، وما يغادر شبكتك، وما يمكن المقارنة به.",
    "metaDescription": "Morphic محرك إجابات بالذكاء الاصطناعي بترخيص Apache-2.0 بإجابات موثّقة. استضفه ذاتيًا عبر Docker مع Ollama أو نموذج سحابي وSearXNG. التثبيت وتدفق البيانات.",
    "twitterDescription": "مراجعة Morphic: محرك إجابات بالذكاء الاصطناعي مفتوح المصدر بإجابات موثّقة، يُستضاف ذاتيًا عبر Docker وOllama وSearXNG، وما يقول المطوّر إنه يغادر خادمك. دون تجربة عملية.",
    "audience": "المطوّرون ومستخدمو المختبرات المنزلية والفرق الصغيرة الذين يريدون بحثًا بالذكاء الاصطناعي مع مصادر على خادمهم الخاص ويستطيعون تشغيل Docker.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "مراجعة morphic",
      "morphic بحث ذكاء اصطناعي استضافة ذاتية",
      "بديل perplexity استضافة ذاتية",
      "morphic ollama searxng",
      "محرك إجابات ذكاء اصطناعي مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Morphic محرك إجابات بالذكاء الاصطناعي مفتوح المصدر يبحث في الويب ويكتب إجابات موثّقة بالمصادر، ويمكنك استضافته ذاتيًا عبر Docker.** وهو حل هجين: يذكر README مزوّدي نماذج مثل OpenAI وAnthropic وGoogle وOllama وVercel AI Gateway ومزوّدين متوافقين مع OpenAI، ويتضمن إعداد Docker أداة SearXNG للبحث. تستند هذه المراجعة إلى الموقع والوثائق والمستودع، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن تشغيل Morphic دون إرسال أسئلتي إلى ذكاء اصطناعي سحابي؟",
        "answer": "نعم، إذا ضبطته على ذلك. تقول وثيقة الخصوصية لدى المطوّر إن النسخة المستضافة ذاتيًا ترسل الموجّه كاملًا إلى مزوّد الذكاء الاصطناعي الذي تضبطه، لذا فاستخدام Ollama أو نقطة اتصال أخرى متوافقة مع OpenAI تشغّلها بنفسك يُبقي الموجّه على عتادك. وتظل استعلامات البحث تذهب إلى مزوّد البحث لديك، ثم يستعلم SearXNG المرفق محركات بحث أخرى.",
        "bullets": [
          "ترخيص Apache-2.0، والاستضافة الذاتية مجانية؛ وتعمل نسخة مستضافة على chat.morphic.sh.",
          "يشغّل Docker Compose كلًا من PostgreSQL وRedis وSearXNG وMorphic؛ وتضبط مفتاح مزوّد واحدًا أو Ollama في ملف env.",
          "يقول المطوّر إن النسخة المستضافة ذاتيًا لا تبلّغ مشروع Morphic بشيء؛ ويجري فحص إصدارات على GitHub مرة كل 24 ساعة ما لم يُعطَّل."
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
        "label": "الحصول على Morphic",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-morphic"
      },
      {
        "label": "طريقة العمل",
        "anchor": "how-it-runs"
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
            "text": "Morphic محرك إجابات بالذكاء الاصطناعي مفتوح المصدر يبحث في الويب ويكتب إجابات موثّقة بالمصادر في واجهة توليدية."
          },
          {
            "type": "plain-terms",
            "text": "تطرح سؤالًا، فيبحث Morphic ويقرأ الصفحات ويكتب إجابة مع مصادرها، بالنموذج ومزوّد البحث اللذين تختارهما."
          }
        ],
        "items": [
          "يوفّر وضعي بحث هما Quick وAdaptive: إجابات سريعة أو بحث أعمق متعدد الخطوات.",
          "يعرض في محدد النماذج نماذج من OpenAI وAnthropic وGoogle وOllama وVercel AI Gateway ومزوّدين متوافقين مع OpenAI.",
          "يبحث عبر Tavily أو SearXNG أو Brave أو Exa؛ ويتضمن Docker Compose أداة SearXNG، فلا حاجة إلى مفتاح واجهة برمجية للبحث.",
          "يخزّن سجل المحادثات في PostgreSQL، ويوفّر روابط مشاركة ورفع ملفات وحسابات مدمجة أو تسجيل دخول عبر Supabase ووضع الزائر.",
          "صدر الإصدار 1.12.0 في 19 ديسمبر 2026؛ وآخر إيداع كان في 23 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Morphic",
        "content": [
          "**استنسخ المستودع وانسخ `.env.local.example` إلى `.env.local`، وأدخل مفتاح مزوّد ذكاء اصطناعي (أو عنوان Ollama) ثم شغّل `docker compose up -d`؛ يُفتح التطبيق على `http://localhost:3000`.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "العنصر": "التطبيق المستضاف",
            "الرابط": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Morphic على GitHub](https://github.com/miurla/morphic)"
          },
          {
            "العنصر": "دليل Docker",
            "الرابط": "[دليل Docker على GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "العنصر": "وثيقة الخصوصية",
            "الرابط": "[وثيقة الخصوصية والقياس عن بُعد](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "العنصر": "شروط الاستخدام",
            "الرابط": "[شروط استخدام Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "يلزم طرفية مع Docker للبدء السريع. ويلزم مفتاح مزوّد ذكاء اصطناعي واحد على الأقل؛ وللنماذج المحلية اضبط `OLLAMA_BASE_URL` بدلًا منه. ويشغّل Docker Compose جانب البحث أيضًا، فلا حاجة إلى مفتاح واجهة برمجية للبحث منفصل. والنسخة المستضافة على chat.morphic.sh لا تحتاج إلى تثبيت."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "Morphic"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Morphic": "1.12.0 (صدر في 19 ديسمبر 2026)"
          },
          {
            "السمة": "آخر تحديث",
            "Morphic": "23 ديسمبر 2026 (آخر إيداع)"
          },
          {
            "السمة": "الرخصة",
            "Morphic": "Apache-2.0"
          },
          {
            "السمة": "المنصة",
            "Morphic": "استضافة ذاتية بـ Docker أو Vercel؛ تطبيق ويب مستضاف"
          },
          {
            "السمة": "نماذج الذكاء الاصطناعي",
            "Morphic": "OpenAI وAnthropic وGoogle وOllama وغيرها"
          },
          {
            "السمة": "البحث",
            "Morphic": "Tavily وSearXNG وBrave وExa"
          },
          {
            "السمة": "السعر",
            "Morphic": "الاستضافة الذاتية مجانية"
          },
          {
            "السمة": "الجهة المطوّرة",
            "Morphic": "مشروع مفتوح المصدر (miurla)؛ التطبيق المستضاف من Shironel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "ما الذي يفعله Morphic",
        "content": [
          "**يجيب Morphic عن السؤال بإجابة مكتوبة وموثّقة بالمصادر مبنية على نتائج بحث الويب، بدلًا من قائمة روابط.** ويصف README إجابات مستندة إلى مصادر موثّقة وواجهة توليدية تعرض مكوّنات غنية، مثل صور منسوبة إلى مصدرها وشبكات وعناوين، انطلاقًا من مواصفات JSON تُبثّ تدريجيًا.",
          "بحسب الموقع، يقدّم وضع Quick إجابات سريعة، ويجري وضع Adaptive بحثًا أعمق متعدد الخطوات.",
          "يجري البحث عبر Tavily أو SearXNG أو Brave أو Exa. ويقرأ الوكيل الصفحات بنفسه أيضًا؛ وتقول وثيقة الخصوصية إن الصفحات تُجلب من خادمك، أو عبر خدمة استخراج في حالة ملفات PDF والصفحات المعروضة بـ JavaScript.",
          "يُخزَّن سجل المحادثات في PostgreSQL، ويمكن مشاركة النتائج بعناوين فريدة، ورفع الملفات، ويستخدم تسجيل الدخول حسابات Better Auth المدمجة أو Supabase. ويتيح وضع الزائر الاستخدام المجهول."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "كيف يعمل Morphic وما الذي يغادر خادمك",
        "content": [
          "**يشغّل Docker Compose أربع خدمات: PostgreSQL وRedis وSearXNG وMorphic.** وتوجد إعدادات النموذج والبحث في `.env.local`."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "Morphic",
            "الغرض": "تطبيق ويب على المنفذ 3000"
          },
          {
            "الإعداد": "PostgreSQL",
            "الغرض": "سجل المحادثات والحسابات"
          },
          {
            "الإعداد": "Redis",
            "الغرض": "نتائج مخزّنة مؤقتًا وحدود الاستخدام"
          },
          {
            "الإعداد": "SearXNG",
            "الغرض": "بحث مرفق؛ يستعلم محركات أخرى"
          },
          {
            "الإعداد": "مزوّد الذكاء الاصطناعي",
            "الغرض": "OpenAI وAnthropic وGoogle وبوابة ومتوافقون"
          },
          {
            "الإعداد": "`OLLAMA_BASE_URL`",
            "الغرض": "تظهر النماذج المحلية في المحدد"
          },
          {
            "الإعداد": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "الغرض": "`true` يوقف فحص الإصدارات"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب وثيقة الخصوصية لدى المطوّر، لا تبلّغ نسخة Morphic المستضافة ذاتيًا مشروع Morphic بشيء؛ وهي تتصل بالخدمات التي تضبطها.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يتلقى مزوّد الذكاء الاصطناعي الموجّه كاملًا، بما في ذلك سجل المحادثة ونتائج البحث والمرفقات؛ ومع Ollama أو نقطة اتصال أخرى تشغّلها بنفسك يبقى ذلك على عتادك.",
          "يتلقى مزوّد البحث الاستعلام الذي يولّده الوكيل. ويُبقيه SearXNG على خادمك، لكنه يستعلم بعد ذلك محركات بحث أخرى.",
          "تُجلب الصفحات التي يقرأها الوكيل من خادمك، فترى تلك المواقع عنوان IP الخاص به؛ وقد تمر ملفات PDF وصفحات JavaScript عبر خدمة استخراج مثل Jina أو Tavily Extract.",
          "افتراضيًا تُجلب أيقونات المصادر المقتبسة عبر خدمة أيقونات Google (ويمكن ضبطها على `off`)، ويجري فحص إصدارات على GitHub مرة كل 24 ساعة ما لم يُضبط `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "بحسب وثيقة الخصوصية، تكون PostHog وLangfuse وVercel Analytics معطّلة افتراضيًا في النسخة المستضافة ذاتيًا.",
          "يديرها التطبيق المستضاف على chat.morphic.sh شركة Shironel في طوكيو. وتقول سياسة خصوصيتها إنها تجمع بيانات الحساب والاستعلامات والبيانات التقنية، وقد تستخدم ملفات تعريف الارتباط، وقد تشارك المعلومات مع مزوّدي الخدمات.",
          "تحقق مما يفعله مزوّدا النموذج والبحث اللذان تختارهما بالاستعلامات قبل استخدام Morphic في أسئلة حساسة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphic مقابل البدائل",
        "content": [
          "هذه الأدوات تجيب عن الأسئلة أيضًا ببحث الويب أو بنماذج محلية أو بالاثنين."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Morphic",
            "اخترها عندما": "تريد إجابات موثّقة وواجهة توليدية وإعداد Docker",
            "السعر": "مجاني، مفتوح المصدر"
          },
          {
            "الأداة": "[Vane](/ar/power-local-llm/vane-review)",
            "اخترها عندما": "تريد محرك إجابات مستضافًا ذاتيًا بنماذج محلية أو سحابية",
            "السعر": "مجاني، مفتوح المصدر"
          },
          {
            "الأداة": "[Farfalle](/ar/power-local-llm/farfalle-review)",
            "اخترها عندما": "تريد بحثًا على نمط Perplexity يعمل بنماذج محلية",
            "السعر": "مجاني، مفتوح المصدر"
          },
          {
            "الأداة": "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
            "اخترها عندما": "تريد بحثًا موثّقًا متعدد الخطوات يشمل ملفاتك أيضًا",
            "السعر": "مجاني، مفتوح المصدر"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكنني تشغيل Morphic بنماذج محلية فقط؟",
            "a": "نعم، بحسب وثيقة الخصوصية لدى المطوّر. اضبط `OLLAMA_BASE_URL` بدلًا من مفتاح مزوّد مستضاف، واستخدم بحث SearXNG المرفق وحاويتي Docker لـ PostgreSQL وRedis، وعطّل فحص الإصدارات. وتظل الصفحات التي يقرأها الوكيل تُجلب من مواقعها الأصلية، ويظل SearXNG يستعلم محركات بحث أخرى."
          },
          {
            "q": "هل توجد نسخة مستضافة، ومن يشغّلها؟",
            "a": "نعم، على chat.morphic.sh. وتذكر شروط استخدامها شركة Shironel في طوكيو التي تعمل باسم الخدمة Morphic، وتخضع للقانون الياباني. ولم تجد PromptQuorum سعرًا في الصفحات التي قرأتها، فتحقق من الموقع بنفسك."
          },
          {
            "q": "ماذا أحتاج للبدء؟",
            "a": "Docker ومفتاح مزوّد ذكاء اصطناعي واحد على الأقل، أو عنوان Ollama. وبحسب README يشغّل Docker Compose كلًا من PostgreSQL وRedis وSearXNG وMorphic، ولا حاجة إلى مفتاح واجهة برمجية إضافي للبحث لأن SearXNG مرفق."
          },
          {
            "q": "هل يبحث في مستنداتي الخاصة؟",
            "a": "يصف README بحثًا في الويب بإجابات موثّقة ورفع ملفات، لكن لا بحثًا في مجموعة مستنداتك الخاصة. وللبحث الذي يشمل ملفاتك أيضًا، قارنه بـ Local Deep Research."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Morphic المطوّرين ومستخدمي المختبرات المنزلية والفرق الصغيرة الذين يريدون محرك إجابات على نمط Perplexity مع مصادر على خادمهم الخاص ويتعاملون بارتياح مع Docker وملف env.",
          "التحفظات: الإعداد الافتراضي يرسل الموجّهات إلى مزوّد الذكاء الاصطناعي الذي تضبطه، والإعداد المحلي بالكامل يحتاج إلى Ollama مع SearXNG مرفق يستعلم هو نفسه محركات بحث أخرى، ولا يوثّق README بحثًا في ملفاتك الخاصة، وتذكر وثيقة الخصوصية لدى المطوّر عدة اتصالات صادرة تبقى مفعّلة ما لم تعطّلها."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Morphic](https://www.morphic.sh) — موقع المشروع.",
          "[README](https://github.com/miurla/morphic) — الميزات وإعداد Docker.",
          "[الخصوصية والقياس عن بُعد](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — الاتصالات الصادرة والقيم الافتراضية.",
          "[الإعدادات](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — المزوّدون وOllama وSearXNG.",
          "[شروط الاستخدام](https://www.morphic.sh/legal/terms) — المشغّل والقانون الواجب التطبيق.",
          "[سياسة الخصوصية](https://www.morphic.sh/legal/privacy) — معالجة بيانات التطبيق المستضاف.",
          "[Releases](https://github.com/miurla/morphic/releases) — الإصدار 1.12.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Vane](/ar/power-local-llm/vane-review) — محرك إجابات مستضاف ذاتيًا لنماذج محلية أو سحابية.",
          "[مراجعة SearXNG](/ar/power-local-llm/searxng-review) — محرك البحث الفوقي الذي يرفقه Morphic.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/morphic-review-hero-ko.webp",
    "title": "Morphic 리뷰: Ollama와 SearXNG로 셀프 호스팅할 수 있는 오픈소스 AI 답변 엔진",
    "seoTitle": "Morphic 리뷰: 출처가 달린 AI 검색 셀프 호스팅",
    "intro": "Morphic은 질문하면 웹을 검색해 출처가 달린 답변을 생성형 UI로 보여 주는 오픈소스 AI 답변 엔진입니다. Docker로 셀프 호스팅할 수 있고, 모델과 검색 제공자를 고를 수 있으며, Ollama와 함께 제공되는 SearXNG 인스턴스로 실행할 수 있습니다. 이 리뷰는 설치 방법, 네트워크 밖으로 나가는 데이터, 비교 대상을 정리합니다.",
    "metaDescription": "Morphic은 Apache-2.0 라이선스의 AI 답변 엔진으로 출처가 달린 답변을 줍니다. Docker, Ollama나 클라우드 모델, SearXNG로 셀프 호스팅합니다. 설치와 데이터 흐름.",
    "twitterDescription": "Morphic 리뷰: 출처가 달린 답변을 주는 오픈소스 AI 답변 엔진. Docker, Ollama, SearXNG로 셀프 호스팅하며 개발자가 밝힌 서버 밖 데이터도 정리. 직접 테스트는 하지 않음.",
    "audience": "출처가 달린 AI 검색을 자기 서버에서 돌리고 싶고 Docker를 다룰 수 있는 개발자, 홈랩 사용자, 소규모 팀용입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "morphic review",
    "targetKeywords": [
      "morphic 리뷰",
      "morphic ai 검색 셀프 호스팅",
      "perplexity 대안 셀프 호스팅",
      "morphic ollama searxng",
      "오픈소스 ai 답변 엔진"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Morphic은 웹을 검색해 출처가 달린 답변을 쓰는 오픈소스 AI 답변 엔진으로, Docker로 셀프 호스팅할 수 있습니다.** 클라우드와 로컬을 섞어 쓰는 하이브리드로, README는 OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway, OpenAI 호환 제공자를 모델 제공자로 들고, Docker 구성에는 검색용 SearXNG가 포함됩니다. 이 리뷰는 웹사이트, 문서, 저장소에 기반하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Morphic은 질문을 클라우드 AI로 보내지 않고 쓸 수 있나요?",
        "answer": "설정하기에 따라 가능합니다. 개발자의 개인정보 문서에 따르면 셀프 호스팅 인스턴스는 설정한 AI 제공자에게 프롬프트 전체를 보내므로, 직접 운영하는 Ollama나 다른 OpenAI 호환 엔드포인트를 쓰면 프롬프트가 내 하드웨어에 머뭅니다. 검색 쿼리는 여전히 검색 제공자로 가고, 내장 SearXNG는 다시 외부 검색 엔진에 질의합니다.",
        "bullets": [
          "라이선스는 Apache-2.0이며 셀프 호스팅은 무료입니다. 호스팅 버전은 chat.morphic.sh에서 운영됩니다.",
          "Docker Compose가 PostgreSQL, Redis, SearXNG, Morphic을 실행하며, 제공자 키 하나 또는 Ollama를 env 파일에 설정합니다.",
          "개발자에 따르면 셀프 호스팅 인스턴스는 Morphic 프로젝트에 아무것도 보고하지 않습니다. GitHub 릴리스 확인은 끄지 않는 한 24시간에 한 번 실행됩니다."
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
        "label": "Morphic 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-morphic"
      },
      {
        "label": "동작 방식",
        "anchor": "how-it-runs"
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
            "text": "Morphic은 웹을 검색해 출처가 달린 답변을 생성형 UI로 보여 주는 오픈소스 AI 답변 엔진입니다."
          },
          {
            "type": "plain-terms",
            "text": "질문하면 Morphic이 페이지를 검색해 읽고, 선택한 모델과 검색 제공자로 출처가 달린 답변을 씁니다."
          }
        ],
        "items": [
          "검색 모드는 Quick과 Adaptive 두 가지로, 빠른 답변 또는 더 깊은 다단계 조사를 고를 수 있습니다.",
          "모델 선택기에는 OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway, OpenAI 호환 제공자의 모델이 나열됩니다.",
          "검색은 Tavily, SearXNG, Brave, Exa 중 하나로 하며, Docker Compose에 SearXNG가 들어 있어 검색 API 키가 필요 없습니다.",
          "채팅 기록은 PostgreSQL에 저장되며 공유 링크, 파일 업로드, 내장 계정 또는 Supabase 로그인, 게스트 모드를 지원합니다.",
          "버전 1.12.0은 2026년 12월 19일에 공개되었고, 마지막 커밋은 2026년 12월 23일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Morphic 받기",
        "content": [
          "**저장소를 클론하고 `.env.local.example`을 `.env.local`로 복사해 AI 제공자 키(또는 Ollama 주소)를 설정한 뒤 `docker compose up -d`를 실행하면 앱이 `http://localhost:3000`에서 열립니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "항목": "호스팅 앱",
            "링크": "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Morphic](https://github.com/miurla/morphic)"
          },
          {
            "항목": "Docker 가이드",
            "링크": "[GitHub의 Docker 가이드](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "항목": "개인정보 문서",
            "링크": "[개인정보 및 텔레메트리 문서](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "항목": "이용 약관",
            "링크": "[Morphic 이용 약관](https://www.morphic.sh/legal/terms)"
          }
        ],
        "note": "빠른 시작에는 Docker를 쓸 수 있는 터미널이 필요합니다. AI 제공자 키가 최소 하나 필요하며, 로컬 모델은 대신 `OLLAMA_BASE_URL`을 설정합니다. Docker Compose가 검색 쪽도 함께 실행하므로 별도의 검색 API 키는 필요 없습니다. chat.morphic.sh의 호스팅 버전은 설치가 필요 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Morphic"
        ],
        "rows": [
          {
            "항목": "버전",
            "Morphic": "1.12.0 (2026년 12월 19일 공개)"
          },
          {
            "항목": "마지막 업데이트",
            "Morphic": "2026년 12월 23일 (마지막 커밋)"
          },
          {
            "항목": "라이선스",
            "Morphic": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "Morphic": "Docker 또는 Vercel 셀프 호스팅, 호스팅 웹 앱"
          },
          {
            "항목": "AI 모델",
            "Morphic": "OpenAI, Anthropic, Google, Ollama 등"
          },
          {
            "항목": "검색",
            "Morphic": "Tavily, SearXNG, Brave, Exa"
          },
          {
            "항목": "가격",
            "Morphic": "셀프 호스팅 무료"
          },
          {
            "항목": "개발 주체",
            "Morphic": "오픈소스 프로젝트(miurla), 호스팅 앱은 Shironel"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-morphic",
        "title": "Morphic이 하는 일",
        "content": [
          "**Morphic은 링크 목록 대신 웹 검색 결과로 만든, 출처가 달린 글로 질문에 답합니다.** README는 근거가 있는 출처 표기 답변과, 스트리밍되는 JSON 명세로 출처가 표시된 이미지, 그리드, 제목 같은 풍부한 구성 요소를 그리는 생성형 UI를 설명합니다.",
          "웹사이트에 따르면 Quick 모드는 빠른 답변을, Adaptive 모드는 더 깊은 다단계 조사를 제공합니다.",
          "검색은 Tavily, SearXNG, Brave, Exa로 합니다. 에이전트는 페이지도 직접 읽으며, 개인정보 문서에 따르면 페이지는 내 서버에서 가져오고 PDF와 JavaScript로 렌더링되는 페이지는 추출 서비스를 거칠 수 있습니다.",
          "채팅 기록은 PostgreSQL에 저장되고, 결과는 고유 URL로 공유할 수 있으며, 파일을 업로드할 수 있고, 로그인은 내장 Better Auth 계정 또는 Supabase를 씁니다. 게스트 모드로 익명 사용도 가능합니다."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Morphic의 동작 방식과 서버 밖으로 나가는 것",
        "content": [
          "**Docker Compose는 PostgreSQL, Redis, SearXNG, Morphic의 네 서비스를 실행합니다.** 모델과 검색 설정은 `.env.local`에 있습니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "Morphic",
            "용도": "3000번 포트의 웹 앱"
          },
          {
            "설정": "PostgreSQL",
            "용도": "채팅 기록과 계정"
          },
          {
            "설정": "Redis",
            "용도": "캐시된 결과와 사용량 제한"
          },
          {
            "설정": "SearXNG",
            "용도": "내장 검색, 다른 엔진에 질의"
          },
          {
            "설정": "AI 제공자",
            "용도": "OpenAI, Anthropic, Google, 게이트웨이, 호환"
          },
          {
            "설정": "`OLLAMA_BASE_URL`",
            "용도": "로컬 모델이 선택기에 표시됨"
          },
          {
            "설정": "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "용도": "`true`이면 릴리스 확인을 중지"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제약",
        "content": [
          "**개발자의 개인정보 문서에 따르면 셀프 호스팅 Morphic 인스턴스는 Morphic 프로젝트에 아무것도 보고하지 않으며, 설정한 서비스에만 연결합니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "AI 제공자는 대화 기록, 검색 결과, 첨부 파일을 포함한 프롬프트 전체를 받습니다. 직접 운영하는 Ollama 등의 엔드포인트를 쓰면 이는 내 하드웨어에 머뭅니다.",
          "검색 제공자는 에이전트가 만든 쿼리를 받습니다. SearXNG는 쿼리를 내 서버에 두지만, 그다음 외부 검색 엔진에 질의합니다.",
          "에이전트가 읽는 페이지는 내 서버에서 가져오므로 해당 사이트에는 서버의 IP 주소가 보입니다. PDF와 JavaScript 페이지는 Jina나 Tavily Extract 같은 추출 서비스를 거칠 수 있습니다.",
          "기본적으로 인용 출처의 파비콘은 Google 파비콘 서비스로 가져오며(`off`로 설정 가능), `MORPHIC_UPDATE_CHECK_DISABLED=true`로 끄지 않는 한 24시간에 한 번 GitHub 릴리스 확인이 실행됩니다.",
          "개인정보 문서에 따르면 PostHog, Langfuse, Vercel Analytics는 셀프 호스팅 인스턴스에서 기본적으로 꺼져 있습니다.",
          "chat.morphic.sh의 호스팅 앱은 도쿄의 기업 Shironel이 운영합니다. 개인정보 처리방침에 따르면 계정 정보, 쿼리, 기술 데이터를 수집하고, 쿠키를 쓸 수 있으며, 서비스 제공업체와 정보를 공유할 수 있습니다.",
          "민감한 질문에 Morphic을 쓰기 전에, 선택한 모델 및 검색 제공자가 쿼리를 어떻게 다루는지 확인하세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Morphic과 대안 비교",
        "content": [
          "아래 도구들도 웹 검색, 로컬 모델 또는 둘 다로 질문에 답합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Morphic",
            "이럴 때 선택": "출처가 달린 답변, 생성형 UI, Docker 설치를 원한다",
            "가격": "무료, 오픈소스"
          },
          {
            "도구": "[Vane](/ko/power-local-llm/vane-review)",
            "이럴 때 선택": "로컬 또는 클라우드 모델을 쓰는 셀프 호스팅 답변 엔진이 필요하다",
            "가격": "무료, 오픈소스"
          },
          {
            "도구": "[Farfalle](/ko/power-local-llm/farfalle-review)",
            "이럴 때 선택": "로컬 모델로도 돌아가는 Perplexity 스타일 검색이 필요하다",
            "가격": "무료, 오픈소스"
          },
          {
            "도구": "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
            "이럴 때 선택": "내 파일까지 포함한 다단계 출처 표기 조사가 필요하다",
            "가격": "무료, 오픈소스"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "로컬 모델만으로 Morphic을 실행할 수 있나요?",
            "a": "예, 개발자의 개인정보 문서에 따르면 가능합니다. 호스팅 제공자 키 대신 `OLLAMA_BASE_URL`을 설정하고, 내장 SearXNG 검색과 Docker의 PostgreSQL·Redis 컨테이너를 쓰며, 릴리스 확인을 끕니다. 에이전트가 읽는 페이지는 여전히 원래 사이트에서 가져오고, SearXNG도 여전히 외부 검색 엔진에 질의합니다."
          },
          {
            "q": "호스팅 버전이 있나요, 운영 주체는 누구인가요?",
            "a": "예, chat.morphic.sh에 있습니다. 이용 약관에는 서비스명 Morphic으로 사업을 하는 도쿄의 기업 Shironel이 명시되어 있고 일본 법이 적용됩니다. PromptQuorum이 읽은 페이지에서는 가격을 찾지 못했으니 사이트에서 직접 확인하세요."
          },
          {
            "q": "시작하려면 무엇이 필요한가요?",
            "a": "Docker와 AI 제공자 키 하나 이상, 또는 Ollama 주소가 필요합니다. README에 따르면 Docker Compose가 PostgreSQL, Redis, SearXNG, Morphic을 실행하며, SearXNG가 포함되어 있어 추가 검색 API 키는 필요 없습니다."
          },
          {
            "q": "내 문서도 검색하나요?",
            "a": "README는 출처가 달린 웹 검색과 파일 업로드를 설명하지만, 내 문서 모음을 대상으로 하는 검색은 설명하지 않습니다. 내 파일까지 포함한 조사가 필요하면 Local Deep Research와 비교해 보세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Morphic은 출처가 달린 Perplexity 스타일 답변 엔진을 자기 서버에서 돌리고 싶고 Docker와 env 파일을 다룰 수 있는 개발자, 홈랩 사용자, 소규모 팀에게 어울립니다.",
          "유의할 점은 기본 구성이 설정한 AI 제공자에게 프롬프트를 보낸다는 것, 완전한 로컬 구성에는 Ollama와 스스로 다른 검색 엔진에 질의하는 내장 SearXNG가 필요하다는 것, README에 내 파일 검색이 기재되어 있지 않다는 것, 개발자의 개인정보 문서가 끄기 전까지 켜져 있는 여러 외부 연결을 나열한다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Morphic](https://www.morphic.sh) — 프로젝트 웹사이트.",
          "[README](https://github.com/miurla/morphic) — 기능과 Docker 설치.",
          "[개인정보 및 텔레메트리](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — 외부 연결과 기본값.",
          "[설정](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — 제공자, Ollama, SearXNG.",
          "[이용 약관](https://www.morphic.sh/legal/terms) — 운영 주체와 준거법.",
          "[개인정보 처리방침](https://www.morphic.sh/legal/privacy) — 호스팅 앱의 데이터 처리.",
          "[Releases](https://github.com/miurla/morphic/releases) — 버전 1.12.0."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Vane 리뷰](/ko/power-local-llm/vane-review) — 로컬 또는 클라우드 모델용 셀프 호스팅 답변 엔진.",
          "[SearXNG 리뷰](/ko/power-local-llm/searxng-review) — Morphic이 함께 제공하는 메타 검색 엔진.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
