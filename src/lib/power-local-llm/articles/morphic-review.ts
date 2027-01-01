// Morphic Review: open-source AI answer engine with cited answers, self-hostable with Docker, Ollama and bundled SearXNG
// Slug: morphic-review
// Facts read 2026-12-23 from github.com/miurla/morphic (README, docs/PRIVACY.md, docs/CONFIGURATION.md, GitHub API, Releases) and morphic.sh (home, /legal/terms, /legal/privacy) and chat.morphic.sh.
// Not hands-on tested, no network capture. Hybrid: model and search providers are configurable (cloud APIs or Ollama and bundled SearXNG); privacy statements are the maker's own (docs/PRIVACY.md). Stale-project warning is OFF (last commit 2026-12-23). HQ flag JP from the terms (Shironel, a Tokyo corporation, Japanese law).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-en.webp",
    title: "Morphic Review: Self-Hosted AI Search, SearXNG Built In",
    seoTitle: "Morphic Review: Self-Hosted AI Search, SearXNG Built In",
    intro: "Morphic is an open-source AI answer engine: you ask a question, it searches the web and writes a cited answer in a generative interface. You can self-host it with Docker, choose the model and the search provider, and run it with Ollama and the bundled SearXNG instance. This review covers installation, what leaves your network and what to compare.",
    metaDescription: "Morphic writes cited AI answers on your own server. Docker Compose includes SearXNG, so no search API key is needed. Setup, Ollama models and data flows.",
    twitterDescription: "Morphic review: cited AI answers on your own server, with SearXNG built into the Docker setup, Ollama support and the data flows to check.",
    audience: "Developers, homelab users and small teams who want an AI search engine with citations on their own server and can run Docker.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "morphic review",
      "morphic ai search self hosted",
      "perplexity alternative self-hosted",
      "morphic ollama searxng",
      "open source ai answer engine"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Morphic’s Docker setup ships with its own SearXNG search, so you can self-host cited AI answers without a separate search API key.** You add one AI provider key or an Ollama address; the README lists OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway and OpenAI-compatible providers.",
    quickAnswerTop: {
      en: {
        question: "Do you need a search API key to self-host Morphic?",
        answer: "No, with Docker Compose you do not. The [README](https://github.com/miurla/morphic) says it starts PostgreSQL, Redis, SearXNG and Morphic, and that no additional search API key is needed. You still set one AI provider key, or an Ollama address for a model on your own hardware.",
        bullets: [
          "Apache-2.0 licence, free to self-host; a hosted version runs at chat.morphic.sh.",
          "With Ollama the prompt stays on your hardware; search queries still reach the engines SearXNG asks.",
          "The maker says a self-hosted instance never reports anything to the Morphic project."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Get Morphic",
        anchor: "get-it"
      },
      {
        label: "At a Glance",
        anchor: "at-a-glance"
      },
      {
        label: "What It Does",
        anchor: "what-is-morphic"
      },
      {
        label: "How to Set Up Morphic with Docker",
        anchor: "setup"
      },
      {
        label: "How It Runs",
        anchor: "how-it-runs"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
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
            text: "Morphic is an open-source AI answer engine that searches the web and writes cited answers with a generative interface."
          },
          {
            type: "plain-terms",
            text: "You ask a question, Morphic searches and reads pages, and writes an answer with its sources, using the model and search provider you choose."
          }
        ],
        items: [
          "Offers Quick and Adaptive search modes: fast answers or deeper, multi-step research.",
          "Lists models from OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway and OpenAI-compatible providers in a model selector.",
          "Searches through Tavily, SearXNG, Brave or Exa; Docker Compose includes SearXNG, so no search API key is needed.",
          "Stores chat history in PostgreSQL and offers share links, file upload, built-in accounts or Supabase sign-in, and a guest mode.",
          "Version 1.12.1 was released on 31 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested by PromptQuorum. Based on the website, documentation and repository, read on 1 January 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Morphic",
        content: [
          "**Clone the repository, copy `.env.local.example` to `.env.local`, set one AI provider key (or an Ollama address) and run `docker compose up -d`; the app opens at `http://localhost:3000`.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Website",
            Link: "[morphic.sh](https://www.morphic.sh)"
          },
          {
            Item: "Hosted app",
            Link: "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            Item: "Source code",
            Link: "[Morphic on GitHub](https://github.com/miurla/morphic)"
          },
          {
            Item: "Docker guide",
            Link: "[Docker guide on GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            Item: "Privacy document",
            Link: "[Privacy and telemetry document](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            Item: "Hosted terms",
            Link: "[Morphic terms of use](https://www.morphic.sh/legal/terms)"
          }
        ],
        note: "A terminal with Docker is required for the quick start. At least one AI provider key is needed; for local models, set `OLLAMA_BASE_URL` instead. Docker Compose also starts the search side, so no separate search API key is needed. The hosted version at chat.morphic.sh needs no installation."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "At a Glance",
        columns: [
          "Attribute",
          "Morphic"
        ],
        rows: [
          {
            Attribute: "Version",
            Morphic: "1.12.1 (released 31 December 2026)"
          },
          {
            Attribute: "Last updated",
            Morphic: "31 December 2026 (release 1.12.1)"
          },
          {
            Attribute: "Licence",
            Morphic: "Apache-2.0"
          },
          {
            Attribute: "Platform",
            Morphic: "Self-hosted with Docker or Vercel; hosted web app"
          },
          {
            Attribute: "AI models",
            Morphic: "OpenAI, Anthropic, Google, Ollama, others"
          },
          {
            Attribute: "Search",
            Morphic: "Tavily, SearXNG, Brave, Exa"
          },
          {
            Attribute: "Price",
            Morphic: "Free to self-host"
          },
          {
            Attribute: "Maintainer",
            Morphic: "Open-source project (miurla); hosted app by Shironel"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "What Morphic Does",
        content: [
          "**Morphic answers a question with a written, cited answer built from web search results instead of a list of links.** The README describes grounded, cited answers and a generative UI that renders rich components such as source-credited images, grids and headings from a streamed JSON spec.",
          "According to the website, Quick mode gives fast answers and Adaptive mode does deeper, multi-step research.",
          "Search runs through Tavily, SearXNG, Brave or Exa. The agent also reads pages itself; the privacy document says pages are fetched from your server, or through an extraction service for PDFs and JavaScript-rendered pages.",
          "Chat history is stored in PostgreSQL, results can be shared by unique URLs, files can be uploaded, and sign-in uses built-in Better Auth accounts or Supabase. A guest mode allows anonymous use. The [Docker guide](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) says file upload works only after you connect R2 or S3-compatible storage."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up Morphic with Docker",
        content: [
          "**The order follows the README and the Docker guide.**"
        ],
        numberedItems: [
          "Install Docker, then clone the repository: `git clone https://github.com/miurla/morphic.git`.",
          "In the `morphic` folder, copy `.env.local.example` to `.env.local`.",
          "Set at least one AI provider key in `.env.local`, or `OLLAMA_BASE_URL` for local models.",
          "Run `docker compose up -d`.",
          "Open `http://localhost:3000` and pick a model in the selector.",
          "For more than one user, set `AUTH_PROVIDER=better-auth` and a `BETTER_AUTH_SECRET` in `.env.local`, then run `docker compose up -d` again."
        ]
      },
      details: {
        id: "how-it-runs",
        title: "How Morphic Runs and What Leaves Your Server",
        content: [
          "**Docker Compose starts four services: PostgreSQL, Redis, SearXNG and Morphic.** The model and search settings live in `.env.local`."
        ],
        columns: [
          "Setting",
          "Purpose"
        ],
        rows: [
          {
            Setting: "Morphic",
            Purpose: "Web app on port 3000"
          },
          {
            Setting: "PostgreSQL",
            Purpose: "Chat history and accounts"
          },
          {
            Setting: "Redis",
            Purpose: "Cached results and rate-limit counters"
          },
          {
            Setting: "SearXNG",
            Purpose: "Bundled search; queries upstream engines"
          },
          {
            Setting: "AI provider",
            Purpose: "OpenAI, Anthropic, Google, gateway, compatible"
          },
          {
            Setting: "`OLLAMA_BASE_URL`",
            Purpose: "Local models appear in the selector"
          },
          {
            Setting: "`MORPHIC_UPDATE_CHECK_DISABLED`",
            Purpose: "`true` stops the GitHub release check"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Morphic bundles no model; it connects to one you run or rent.**"
        ],
        items: [
          "**Ollama.** Set `OLLAMA_BASE_URL`; installed models appear in the selector.",
          "**OpenAI-compatible servers.** Supported as a provider, so a local endpoint you run can be used.",
          "**Tool calling is required.** The [configuration guide](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) says the research agents rely on it, so choose a model that supports it."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Quick lookup.** Use Quick mode for a short cited answer.",
          "**Deeper research.** Use Adaptive mode for multi-step research.",
          "**Send a result on.** Share an answer with its unique URL."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Picking a model without tool calling.** The research agents need it.",
          "**Opening the default setup to others.** The [Docker guide](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) says anonymous mode shares one user ID and is meant for personal, single-user local use.",
          "**Keeping the default database login.** The Compose file uses `morphic` as the PostgreSQL user and password and publishes ports for PostgreSQL, Redis and SearXNG; change the password and firewall them on a reachable host.",
          "**Expecting Supabase sign-in from the prebuilt image.** It needs a build from source.",
          "**Running `docker compose down -v` to restart.** It deletes the database data."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacy and Limits",
        content: [
          "**According to the maker’s privacy document, a self-hosted Morphic instance never reports anything to the Morphic project; it contacts the services you configure and the sites it reads.**"
        ],
        items: [
          "The AI provider receives the full prompt, including conversation history, search results and attachments; with Ollama or another endpoint you run yourself, that stays on your hardware.",
          "The search provider receives the query the agent generates. SearXNG keeps this on your own server, but it then queries upstream search engines.",
          "Pages the agent reads are fetched from your server, so those sites see its IP address; PDFs and JavaScript pages can go through an extraction service such as Jina or Tavily Extract.",
          "By default, favicons of cited sources are fetched through Google’s favicon service (it can be set to `off`), and a GitHub release check runs once per 24 hours unless `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "PostHog, Langfuse and Vercel Analytics are off by default in a self-hosted instance, according to the privacy document.",
          "The hosted app at chat.morphic.sh is run by Shironel, a Tokyo company. Its privacy policy says it collects account details, queries and technical data, may use cookies and may share information with service providers.",
          "Check what the model and search providers you choose do with queries before using Morphic for sensitive questions.",
          "The visitor’s browser loads result images straight from their origin hosts, and opening a video result loads a YouTube embed; the privacy document says no setting turns this off."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphic vs. Alternatives",
        content: [
          "These also answer questions with web search, local models or both."
        ],
        columns: [
          "Tool",
          "Pick it when",
          "Price"
        ],
        rows: [
          {
            Tool: "Morphic",
            "Pick it when": "You want cited answers, a generative interface and Docker setup",
            Price: "Free, open source"
          },
          {
            Tool: "[Vane](/power-local-llm/vane-review)",
            "Pick it when": "You want a self-hosted answer engine with local or cloud models",
            Price: "Free, open source"
          },
          {
            Tool: "[Farfalle](/power-local-llm/farfalle-review)",
            "Pick it when": "You want a Perplexity-style search that can run on local models",
            Price: "Free, open source"
          },
          {
            Tool: "[Local Deep Research](/power-local-llm/local-deep-research-review)",
            "Pick it when": "You want multi-step cited research, also over your own files",
            Price: "Free, open source"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can I run Morphic with only local models?",
            a: "Yes, according to the maker’s privacy document. Set `OLLAMA_BASE_URL` instead of a hosted provider key, use the bundled SearXNG search and the Docker PostgreSQL and Redis containers, and turn off the update check. Pages the agent reads are still fetched from their origin sites, and SearXNG still queries upstream search engines."
          },
          {
            q: "Is there a hosted version, and who runs it?",
            a: "Yes, at chat.morphic.sh. Its terms name Shironel, a Tokyo corporation operating under the service name Morphic, and are governed by Japanese law. No price is published for it; check the site before signing up."
          },
          {
            q: "What do I need to get started?",
            a: "Docker and at least one AI provider key, or an Ollama address. The README says Docker Compose starts PostgreSQL, Redis, SearXNG and Morphic, and that no additional search API key is needed because SearXNG is included."
          },
          {
            q: "Does it search my own documents?",
            a: "The README describes web search with cited answers and file upload, but no search over your own document collection. For research that also covers your own files, compare Local Deep Research."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Morphic suits developers, homelab users and small teams that want a Perplexity-style answer engine with citations on their own server and are comfortable with Docker and an env file.",
          "The reservations: the default setup sends prompts to whichever AI provider you configure, a fully local setup needs Ollama plus a bundled SearXNG that itself queries other search engines, the README documents no search over your own files, and the maker’s privacy document lists several outbound connections that stay on unless you turn them off."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Morphic](https://www.morphic.sh) — project website.",
          "[README](https://github.com/miurla/morphic) — features and Docker setup.",
          "[Privacy and telemetry](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — outbound connections and defaults.",
          "[Configuration](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — providers, Ollama, SearXNG.",
          "[Terms of use](https://www.morphic.sh/legal/terms) — operator and governing law.",
          "[Privacy policy](https://www.morphic.sh/legal/privacy) — hosted app data handling.",
          "[Releases](https://github.com/miurla/morphic/releases) — version 1.12.1.",
          "[Docker guide](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — services, anonymous mode and file upload.",
          "[Compose file](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — default ports and database login."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Vane Review](/power-local-llm/vane-review) — a self-hosted answer engine for local or cloud models.",
          "[SearXNG Review](/power-local-llm/searxng-review) — the metasearch engine that Morphic bundles.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    originalSource: "https://github.com/miurla/morphic",
    nugget: {
      angle: "SearXNG built into the Docker setup",
      fact: "Docker Compose starts SearXNG with Morphic, so no separate search API key is needed (README).",
      sourceUrl: "https://github.com/miurla/morphic",
      readDate: "2027-01-01"
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-de.webp",
    title: "Morphic Review: KI-Suche selbst hosten, SearXNG inklusive",
    seoTitle: "Morphic Review: KI-Suche selbst hosten, SearXNG inklusive",
    intro: "Morphic ist eine quelloffene KI-Antwortmaschine: Sie stellen eine Frage, sie durchsucht das Web und schreibt eine Antwort mit Quellen in einer generativen Oberfläche. Sie können sie per Docker selbst hosten, Modell und Suchanbieter wählen und sie mit Ollama und der mitgelieferten SearXNG-Instanz betreiben. Dieses Review zeigt die Installation, was Ihr Netzwerk verlässt und was sich zum Vergleich anbietet.",
    metaDescription: "Morphic schreibt KI-Antworten mit Quellen auf Ihrem Server. Docker Compose bringt SearXNG mit, ohne Such-API-Schlüssel. Einrichtung, Ollama, Datenflüsse.",
    twitterDescription: "Morphic im Review: KI-Antworten mit Quellen auf dem eigenen Server, SearXNG im Docker-Setup, Ollama-Unterstützung und die Datenflüsse.",
    audience: "Entwickler, Homelab-Nutzer und kleine Teams, die eine KI-Suche mit Quellenangaben auf dem eigenen Server wollen und Docker betreiben können.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "morphic test",
      "morphic ki suche selbst hosten",
      "perplexity alternative selbst gehostet",
      "morphic ollama searxng",
      "open source ki antwortmaschine"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Das Docker-Setup von Morphic bringt eine eigene SearXNG-Suche mit, sodass Sie KI-Antworten mit Quellen ohne separaten Such-API-Schlüssel selbst hosten können.** Sie ergänzen einen Schlüssel eines KI-Anbieters oder eine Ollama-Adresse; die README nennt OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway und OpenAI-kompatible Anbieter.",
    quickAnswerTop: {
      de: {
        question: "Braucht man zum Selbst-Hosten von Morphic einen Such-API-Schlüssel?",
        answer: "Nein, mit Docker Compose nicht. Laut [README](https://github.com/miurla/morphic) startet es PostgreSQL, Redis, SearXNG und Morphic, ein zusätzlicher Such-API-Schlüssel ist nicht nötig. Sie hinterlegen weiterhin einen Schlüssel eines KI-Anbieters oder eine Ollama-Adresse für ein Modell auf eigener Hardware.",
        bullets: [
          "Apache-2.0-Lizenz, kostenlos selbst zu hosten; eine gehostete Version läuft unter chat.morphic.sh.",
          "Mit Ollama bleibt der Prompt auf Ihrer Hardware; Suchanfragen erreichen dennoch die von SearXNG befragten Suchmaschinen.",
          "Laut Entwickler meldet eine selbst gehostete Instanz nichts an das Morphic-Projekt."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Morphic holen",
        anchor: "get-it"
      },
      {
        label: "Auf einen Blick",
        anchor: "at-a-glance"
      },
      {
        label: "Funktionen",
        anchor: "what-is-morphic"
      },
      {
        label: "Morphic mit Docker einrichten",
        anchor: "setup"
      },
      {
        label: "So läuft es",
        anchor: "how-it-runs"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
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
            text: "Morphic ist eine quelloffene KI-Antwortmaschine, die das Web durchsucht und Antworten mit Quellen in einer generativen Oberfläche schreibt."
          },
          {
            type: "plain-terms",
            text: "Sie stellen eine Frage, Morphic sucht und liest Seiten und schreibt eine Antwort mit Quellen, mit dem Modell und Suchanbieter Ihrer Wahl."
          }
        ],
        items: [
          "Bietet die Suchmodi Quick und Adaptive: schnelle Antworten oder tiefere, mehrstufige Recherche.",
          "Listet Modelle von OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway und OpenAI-kompatiblen Anbietern in einer Modellauswahl.",
          "Sucht über Tavily, SearXNG, Brave oder Exa; Docker Compose enthält SearXNG, daher ist kein Such-API-Schlüssel nötig.",
          "Speichert den Chatverlauf in PostgreSQL und bietet Freigabelinks, Datei-Upload, eingebaute Konten oder Supabase-Anmeldung und einen Gastmodus.",
          "Version 1.12.1 erschien am 31. Dezember 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Von PromptQuorum nicht praktisch getestet. Grundlage sind Website, Dokumentation und Repository, gelesen am 1. Januar 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Morphic holen",
        content: [
          "**Klonen Sie das Repository, kopieren Sie `.env.local.example` nach `.env.local`, tragen Sie einen KI-Anbieterschlüssel (oder eine Ollama-Adresse) ein und führen Sie `docker compose up -d` aus; die App öffnet sich unter `http://localhost:3000`.**"
        ],
        columns: [
          "Angebot",
          "Link"
        ],
        rows: [
          {
            Angebot: "Website",
            Link: "[morphic.sh](https://www.morphic.sh)"
          },
          {
            Angebot: "Gehostete App",
            Link: "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            Angebot: "Quellcode",
            Link: "[Morphic auf GitHub](https://github.com/miurla/morphic)"
          },
          {
            Angebot: "Docker-Anleitung",
            Link: "[Docker-Anleitung auf GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            Angebot: "Datenschutzdokument",
            Link: "[Dokument zu Datenschutz und Telemetrie](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            Angebot: "Nutzungsbedingungen",
            Link: "[Nutzungsbedingungen von Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        note: "Für den Schnellstart ist ein Terminal mit Docker nötig. Mindestens ein KI-Anbieterschlüssel ist erforderlich; für lokale Modelle setzen Sie stattdessen `OLLAMA_BASE_URL`. Docker Compose startet auch die Suchseite, daher ist kein separater Such-API-Schlüssel nötig. Die gehostete Version unter chat.morphic.sh braucht keine Installation."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Auf einen Blick",
        columns: [
          "Merkmal",
          "Morphic"
        ],
        rows: [
          {
            Merkmal: "Version",
            Morphic: "1.12.1 (erschienen am 31. Dezember 2026)"
          },
          {
            Merkmal: "Letztes Update",
            Morphic: "31. Dezember 2026 (Release 1.12.1)"
          },
          {
            Merkmal: "Lizenz",
            Morphic: "Apache-2.0"
          },
          {
            Merkmal: "Plattform",
            Morphic: "Selbst gehostet per Docker oder Vercel; gehostete Web-App"
          },
          {
            Merkmal: "KI-Modelle",
            Morphic: "OpenAI, Anthropic, Google, Ollama, weitere"
          },
          {
            Merkmal: "Suche",
            Morphic: "Tavily, SearXNG, Brave, Exa"
          },
          {
            Merkmal: "Preis",
            Morphic: "Selbsthosting kostenlos"
          },
          {
            Merkmal: "Betreiber",
            Morphic: "Open-Source-Projekt (miurla); gehostete App von Shironel"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "Was Morphic macht",
        content: [
          "**Morphic beantwortet eine Frage mit einer geschriebenen Antwort mit Quellen, die aus Websuche-Ergebnissen entsteht, statt mit einer Linkliste.** Die README beschreibt belegte Antworten mit Quellen und eine generative Oberfläche, die aus einer gestreamten JSON-Spezifikation reiche Bausteine wie Bilder mit Quellenangabe, Raster und Überschriften darstellt.",
          "Laut Website liefert der Quick-Modus schnelle Antworten, der Adaptive-Modus tiefere, mehrstufige Recherche.",
          "Die Suche läuft über Tavily, SearXNG, Brave oder Exa. Der Agent liest Seiten auch selbst; laut Datenschutzdokument werden Seiten von Ihrem Server abgerufen oder, bei PDFs und per JavaScript gerenderten Seiten, über einen Extraktionsdienst.",
          "Der Chatverlauf liegt in PostgreSQL, Ergebnisse lassen sich über eindeutige URLs teilen, Dateien lassen sich hochladen, und die Anmeldung nutzt eingebaute Better-Auth-Konten oder Supabase. Ein Gastmodus erlaubt anonyme Nutzung. Laut [Docker-Anleitung](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) funktioniert der Datei-Upload erst, wenn R2- oder S3-kompatibler Speicher angebunden ist."
        ]
      },
      setup: {
        id: "setup",
        title: "Morphic mit Docker einrichten",
        content: [
          "**Die Reihenfolge folgt der README und der Docker-Anleitung.**"
        ],
        numberedItems: [
          "Installieren Sie Docker und klonen Sie das Repository: `git clone https://github.com/miurla/morphic.git`.",
          "Kopieren Sie im Ordner `morphic` die Datei `.env.local.example` nach `.env.local`.",
          "Tragen Sie in `.env.local` mindestens einen Schlüssel eines KI-Anbieters ein oder `OLLAMA_BASE_URL` für lokale Modelle.",
          "Führen Sie `docker compose up -d` aus.",
          "Öffnen Sie `http://localhost:3000` und wählen Sie im Auswahlmenü ein Modell.",
          "Für mehrere Nutzer setzen Sie `AUTH_PROVIDER=better-auth` und ein `BETTER_AUTH_SECRET` in `.env.local` und starten `docker compose up -d` erneut."
        ]
      },
      details: {
        id: "how-it-runs",
        title: "So läuft Morphic und was Ihren Server verlässt",
        content: [
          "**Docker Compose startet vier Dienste: PostgreSQL, Redis, SearXNG und Morphic.** Die Modell- und Sucheinstellungen stehen in `.env.local`."
        ],
        columns: [
          "Einstellung",
          "Zweck"
        ],
        rows: [
          {
            Einstellung: "Morphic",
            Zweck: "Web-App auf Port 3000"
          },
          {
            Einstellung: "PostgreSQL",
            Zweck: "Chatverlauf und Konten"
          },
          {
            Einstellung: "Redis",
            Zweck: "Zwischengespeicherte Ergebnisse, Ratenlimits"
          },
          {
            Einstellung: "SearXNG",
            Zweck: "Mitgelieferte Suche; fragt andere Engines ab"
          },
          {
            Einstellung: "KI-Anbieter",
            Zweck: "OpenAI, Anthropic, Google, Gateway, kompatible"
          },
          {
            Einstellung: "`OLLAMA_BASE_URL`",
            Zweck: "Lokale Modelle erscheinen in der Auswahl"
          },
          {
            Einstellung: "`MORPHIC_UPDATE_CHECK_DISABLED`",
            Zweck: "`true` stoppt die GitHub-Versionsprüfung"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Morphic liefert kein Modell mit; es verbindet sich mit einem, das Sie betreiben oder mieten.**"
        ],
        items: [
          "**Ollama.** Setzen Sie `OLLAMA_BASE_URL`; installierte Modelle erscheinen in der Auswahl.",
          "**OpenAI-kompatible Server.** Werden als Anbieter unterstützt, sodass ein selbst betriebener lokaler Endpunkt nutzbar ist.",
          "**Tool Calling ist Pflicht.** Laut [Konfigurationsanleitung](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) setzen die Recherche-Agenten darauf; wählen Sie ein Modell, das es unterstützt."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Schnelles Nachschlagen.** Der Quick-Modus liefert eine kurze Antwort mit Quellen.",
          "**Gründlichere Recherche.** Der Adaptive-Modus recherchiert in mehreren Schritten.",
          "**Ergebnis weitergeben.** Teilen Sie eine Antwort über ihre eigene URL."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ein Modell ohne Tool Calling wählen.** Die Recherche-Agenten brauchen es.",
          "**Das Standard-Setup für andere öffnen.** Laut [Docker-Anleitung](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) teilt der anonyme Modus eine Nutzer-ID und ist für die persönliche lokale Einzelnutzung gedacht.",
          "**Den Standard-Datenbank-Login behalten.** Die Compose-Datei nutzt `morphic` als PostgreSQL-Benutzer und Passwort und veröffentlicht Ports für PostgreSQL, Redis und SearXNG; ändern Sie das Passwort und schützen Sie die Ports auf erreichbaren Hosts per Firewall.",
          "**Supabase-Anmeldung vom fertigen Image erwarten.** Dafür ist ein Build aus dem Quellcode nötig.",
          "**Mit `docker compose down -v` neu starten.** Das löscht die Datenbankdaten."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenschutz und Grenzen",
        content: [
          "**Laut Datenschutzdokument des Entwicklers meldet eine selbst gehostete Morphic-Instanz nichts an das Morphic-Projekt; sie kontaktiert die Dienste, die Sie konfigurieren, und die Seiten, die sie liest.**"
        ],
        items: [
          "Der KI-Anbieter erhält den vollständigen Prompt samt Gesprächsverlauf, Suchergebnissen und Anhängen; mit Ollama oder einem anderen Endpunkt, den Sie selbst betreiben, bleibt das auf Ihrer Hardware.",
          "Der Suchanbieter erhält die vom Agenten erzeugte Anfrage. SearXNG hält sie auf Ihrem eigenen Server, fragt dann aber vorgelagerte Suchmaschinen ab.",
          "Seiten, die der Agent liest, werden von Ihrem Server abgerufen, diese Seiten sehen also dessen IP-Adresse; PDFs und JavaScript-Seiten können über einen Extraktionsdienst wie Jina oder Tavily Extract laufen.",
          "Standardmäßig werden Favicons zitierter Quellen über den Favicon-Dienst von Google geholt (abschaltbar mit `off`), und einmal pro 24 Stunden läuft eine GitHub-Versionsprüfung, sofern nicht `MORPHIC_UPDATE_CHECK_DISABLED=true` gesetzt ist.",
          "PostHog, Langfuse und Vercel Analytics sind laut Datenschutzdokument in einer selbst gehosteten Instanz standardmäßig aus.",
          "Die gehostete App unter chat.morphic.sh betreibt Shironel, ein Tokioter Unternehmen. Laut Datenschutzerklärung erhebt sie Kontodaten, Anfragen und technische Daten, nutzt unter Umständen Cookies und gibt Informationen unter Umständen an Dienstleister weiter.",
          "Prüfen Sie, was die gewählten Modell- und Suchanbieter mit Anfragen tun, bevor Sie Morphic für sensible Fragen nutzen.",
          "Der Browser der Besucher lädt Ergebnisbilder direkt von den Ursprungsservern, und das Öffnen eines Videotreffers lädt eine YouTube-Einbettung; laut Datenschutzdokument lässt sich das per Einstellung nicht abschalten."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphic im Vergleich mit Alternativen",
        content: [
          "Auch diese beantworten Fragen mit Websuche, lokalen Modellen oder beidem."
        ],
        columns: [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        rows: [
          {
            Werkzeug: "Morphic",
            "Sinnvoll, wenn": "Sie wollen Antworten mit Quellen, generative Oberfläche und Docker-Setup",
            Preis: "Kostenlos, Open Source"
          },
          {
            Werkzeug: "[Vane](/de/power-local-llm/vane-review)",
            "Sinnvoll, wenn": "Sie wollen eine selbst gehostete Antwortmaschine mit lokalen oder Cloud-Modellen",
            Preis: "Kostenlos, Open Source"
          },
          {
            Werkzeug: "[Farfalle](/de/power-local-llm/farfalle-review)",
            "Sinnvoll, wenn": "Sie wollen eine Perplexity-artige Suche mit lokalen Modellen",
            Preis: "Kostenlos, Open Source"
          },
          {
            Werkzeug: "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
            "Sinnvoll, wenn": "Sie wollen mehrstufige Recherche mit Quellen, auch über eigene Dateien",
            Preis: "Kostenlos, Open Source"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Kann ich Morphic nur mit lokalen Modellen betreiben?",
            a: "Ja, laut Datenschutzdokument des Entwicklers. Setzen Sie `OLLAMA_BASE_URL` statt eines gehosteten Anbieterschlüssels, nutzen Sie die mitgelieferte SearXNG-Suche und die Docker-Container für PostgreSQL und Redis und schalten Sie die Versionsprüfung ab. Seiten, die der Agent liest, werden weiterhin von ihren Ursprungsseiten abgerufen, und SearXNG fragt weiterhin vorgelagerte Suchmaschinen ab."
          },
          {
            q: "Gibt es eine gehostete Version, und wer betreibt sie?",
            a: "Ja, unter chat.morphic.sh. Die Nutzungsbedingungen nennen Shironel, ein Tokioter Unternehmen, das unter dem Dienstnamen Morphic auftritt, und unterliegen japanischem Recht. Ein Preis ist nicht veröffentlicht; prüfen Sie die Website vor der Anmeldung."
          },
          {
            q: "Was brauche ich für den Start?",
            a: "Docker und mindestens einen KI-Anbieterschlüssel oder eine Ollama-Adresse. Laut README startet Docker Compose PostgreSQL, Redis, SearXNG und Morphic, und ein zusätzlicher Such-API-Schlüssel ist nicht nötig, weil SearXNG enthalten ist."
          },
          {
            q: "Durchsucht es meine eigenen Dokumente?",
            a: "Die README beschreibt Websuche mit Quellenangaben und Datei-Upload, aber keine Suche in Ihrer eigenen Dokumentensammlung. Für Recherche, die auch Ihre eigenen Dateien abdeckt, bietet sich Local Deep Research zum Vergleich an."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: [
          "Morphic eignet sich für Entwickler, Homelab-Nutzer und kleine Teams, die eine Perplexity-artige Antwortmaschine mit Quellen auf dem eigenen Server wollen und mit Docker und einer Env-Datei zurechtkommen.",
          "Die Vorbehalte: Das Standard-Setup sendet Prompts an den konfigurierten KI-Anbieter, ein vollständig lokales Setup braucht Ollama plus ein mitgeliefertes SearXNG, das selbst andere Suchmaschinen abfragt, die README dokumentiert keine Suche in eigenen Dateien, und das Datenschutzdokument des Entwicklers nennt mehrere ausgehende Verbindungen, die aktiv bleiben, bis Sie sie abschalten."
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Morphic](https://www.morphic.sh) — Projektwebsite.",
          "[README](https://github.com/miurla/morphic) — Funktionen und Docker-Setup.",
          "[Datenschutz und Telemetrie](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — ausgehende Verbindungen und Standardwerte.",
          "[Konfiguration](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — Anbieter, Ollama, SearXNG.",
          "[Nutzungsbedingungen](https://www.morphic.sh/legal/terms) — Betreiber und anwendbares Recht.",
          "[Datenschutzerklärung](https://www.morphic.sh/legal/privacy) — Datenumgang der gehosteten App.",
          "[Releases](https://github.com/miurla/morphic/releases) — Version 1.12.1.",
          "[Docker-Anleitung](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — Dienste, anonymer Modus und Datei-Upload.",
          "[Compose-Datei](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — Standardports und Datenbank-Login."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Vane im Test](/de/power-local-llm/vane-review) — eine selbst gehostete Antwortmaschine für lokale oder Cloud-Modelle.",
          "[SearXNG im Test](/de/power-local-llm/searxng-review) — die Metasuchmaschine, die Morphic mitliefert.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-es.webp",
    title: "Morphic Reseña: búsqueda IA autoalojada con SearXNG",
    seoTitle: "Morphic Reseña: búsqueda IA autoalojada con SearXNG",
    intro: "Morphic es un motor de respuestas con IA de código abierto: haces una pregunta, busca en la web y redacta una respuesta con fuentes en una interfaz generativa. Puedes autoalojarlo con Docker, elegir el modelo y el proveedor de búsqueda y ejecutarlo con Ollama y la instancia SearXNG incluida. Esta reseña cubre la instalación, lo que sale de tu red y con qué compararlo.",
    metaDescription: "Morphic redacta respuestas con fuentes en tu servidor. Docker Compose incluye SearXNG, sin clave de API de búsqueda. Instalación, Ollama y datos.",
    twitterDescription: "Reseña de Morphic: respuestas de IA con fuentes en tu servidor, SearXNG incluido en la configuración Docker, compatibilidad con Ollama y flujos de datos.",
    audience: "Desarrolladores, usuarios de homelab y equipos pequeños que quieren un buscador con IA y citas en su propio servidor y pueden usar Docker.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "reseña morphic",
      "morphic búsqueda ia autoalojada",
      "alternativa a perplexity autoalojada",
      "morphic ollama searxng",
      "motor de respuestas ia código abierto"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**La configuración Docker de Morphic trae su propia búsqueda SearXNG, así que puedes autoalojar respuestas de IA con fuentes sin una clave de API de búsqueda aparte.** Añades una clave de un proveedor de IA o una dirección de Ollama; el README cita OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway y proveedores compatibles con OpenAI.",
    quickAnswerTop: {
      es: {
        question: "¿Hace falta una clave de API de búsqueda para autoalojar Morphic?",
        answer: "No con Docker Compose. Según el [README](https://github.com/miurla/morphic), arranca PostgreSQL, Redis, SearXNG y Morphic y no necesita ninguna clave de API de búsqueda adicional. Sí hay que poner una clave de un proveedor de IA, o una dirección de Ollama para un modelo en tu hardware.",
        bullets: [
          "Licencia Apache-2.0, gratis para autoalojar; hay una versión alojada en chat.morphic.sh.",
          "Con Ollama el prompt se queda en tu hardware; las consultas de búsqueda llegan igualmente a los motores que consulta SearXNG.",
          "Según el autor, una instancia autoalojada no envía nada al proyecto Morphic."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obtener Morphic",
        anchor: "get-it"
      },
      {
        label: "De un vistazo",
        anchor: "at-a-glance"
      },
      {
        label: "Qué hace",
        anchor: "what-is-morphic"
      },
      {
        label: "Cómo instalar Morphic con Docker",
        anchor: "setup"
      },
      {
        label: "Cómo funciona",
        anchor: "how-it-runs"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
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
        label: "Preguntas frecuentes",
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
            text: "Morphic es un motor de respuestas con IA de código abierto que busca en la web y escribe respuestas con citas en una interfaz generativa."
          },
          {
            type: "plain-terms",
            text: "Haces una pregunta, Morphic busca y lee páginas y escribe una respuesta con sus fuentes, con el modelo y el proveedor de búsqueda que elijas."
          }
        ],
        items: [
          "Ofrece los modos de búsqueda Quick y Adaptive: respuestas rápidas o investigación más profunda en varios pasos.",
          "Lista modelos de OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway y proveedores compatibles con OpenAI en un selector de modelos.",
          "Busca con Tavily, SearXNG, Brave o Exa; Docker Compose incluye SearXNG, así que no hace falta una clave de API de búsqueda.",
          "Guarda el historial de chats en PostgreSQL y ofrece enlaces para compartir, subida de archivos, cuentas integradas o acceso con Supabase y un modo invitado.",
          "La versión 1.12.1 se publicó el 31 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no lo ha probado en la práctica. Basado en la web, la documentación y el repositorio, leídos el 1 de enero de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtener Morphic",
        content: [
          "**Clona el repositorio, copia `.env.local.example` a `.env.local`, indica una clave de proveedor de IA (o una dirección de Ollama) y ejecuta `docker compose up -d`; la app se abre en `http://localhost:3000`.**"
        ],
        columns: [
          "Elemento",
          "Enlace"
        ],
        rows: [
          {
            Elemento: "Sitio web",
            Enlace: "[morphic.sh](https://www.morphic.sh)"
          },
          {
            Elemento: "App alojada",
            Enlace: "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            Elemento: "Código fuente",
            Enlace: "[Morphic en GitHub](https://github.com/miurla/morphic)"
          },
          {
            Elemento: "Guía de Docker",
            Enlace: "[Guía de Docker en GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            Elemento: "Documento de privacidad",
            Enlace: "[Documento de privacidad y telemetría](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            Elemento: "Condiciones de uso",
            Enlace: "[Condiciones de uso de Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        note: "Para el inicio rápido hace falta una terminal con Docker. Se necesita al menos una clave de proveedor de IA; para modelos locales, indica `OLLAMA_BASE_URL` en su lugar. Docker Compose también arranca la parte de búsqueda, así que no hace falta una clave de API de búsqueda aparte. La versión alojada en chat.morphic.sh no requiere instalación."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "De un vistazo",
        columns: [
          "Atributo",
          "Morphic"
        ],
        rows: [
          {
            Atributo: "Versión",
            Morphic: "1.12.1 (publicada el 31 de diciembre de 2026)"
          },
          {
            Atributo: "Última actualización",
            Morphic: "31 de diciembre de 2026 (versión 1.12.1)"
          },
          {
            Atributo: "Licencia",
            Morphic: "Apache-2.0"
          },
          {
            Atributo: "Plataforma",
            Morphic: "Autoalojado con Docker o Vercel; app web alojada"
          },
          {
            Atributo: "Modelos de IA",
            Morphic: "OpenAI, Anthropic, Google, Ollama y otros"
          },
          {
            Atributo: "Búsqueda",
            Morphic: "Tavily, SearXNG, Brave, Exa"
          },
          {
            Atributo: "Precio",
            Morphic: "Gratis para autoalojar"
          },
          {
            Atributo: "Mantenedor",
            Morphic: "Proyecto de código abierto (miurla); app alojada de Shironel"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "Qué hace Morphic",
        content: [
          "**Morphic responde a una pregunta con una respuesta escrita y citada, construida a partir de resultados de búsqueda web, en lugar de una lista de enlaces.** El README describe respuestas fundamentadas con citas y una interfaz generativa que muestra componentes ricos, como imágenes con crédito de la fuente, cuadrículas y títulos, a partir de una especificación JSON transmitida en streaming.",
          "Según el sitio web, el modo Quick da respuestas rápidas y el modo Adaptive hace una investigación más profunda en varios pasos.",
          "La búsqueda se hace con Tavily, SearXNG, Brave o Exa. El agente también lee páginas por sí mismo; el documento de privacidad dice que las páginas se descargan desde tu servidor o, en el caso de PDF y páginas renderizadas con JavaScript, a través de un servicio de extracción.",
          "El historial de chats se guarda en PostgreSQL, los resultados se pueden compartir con URL únicas, se pueden subir archivos y el inicio de sesión usa cuentas integradas de Better Auth o Supabase. Un modo invitado permite el uso anónimo. Según la [guía de Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md), la subida de archivos solo funciona tras conectar un almacenamiento R2 o compatible con S3."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Morphic con Docker",
        content: [
          "**El orden sigue el README y la guía de Docker.**"
        ],
        numberedItems: [
          "Instala Docker y clona el repositorio: `git clone https://github.com/miurla/morphic.git`.",
          "En la carpeta `morphic`, copia `.env.local.example` a `.env.local`.",
          "Pon al menos una clave de un proveedor de IA en `.env.local`, o `OLLAMA_BASE_URL` para modelos locales.",
          "Ejecuta `docker compose up -d`.",
          "Abre `http://localhost:3000` y elige un modelo en el selector.",
          "Para varios usuarios, define `AUTH_PROVIDER=better-auth` y un `BETTER_AUTH_SECRET` en `.env.local` y vuelve a ejecutar `docker compose up -d`."
        ]
      },
      details: {
        id: "how-it-runs",
        title: "Cómo funciona Morphic y qué sale de tu servidor",
        content: [
          "**Docker Compose arranca cuatro servicios: PostgreSQL, Redis, SearXNG y Morphic.** Los ajustes del modelo y de la búsqueda están en `.env.local`."
        ],
        columns: [
          "Ajuste",
          "Para qué sirve"
        ],
        rows: [
          {
            Ajuste: "Morphic",
            "Para qué sirve": "App web en el puerto 3000"
          },
          {
            Ajuste: "PostgreSQL",
            "Para qué sirve": "Historial de chats y cuentas"
          },
          {
            Ajuste: "Redis",
            "Para qué sirve": "Resultados en caché y límites de uso"
          },
          {
            Ajuste: "SearXNG",
            "Para qué sirve": "Búsqueda incluida; consulta otros buscadores"
          },
          {
            Ajuste: "Proveedor de IA",
            "Para qué sirve": "OpenAI, Anthropic, Google, pasarela, compatibles"
          },
          {
            Ajuste: "`OLLAMA_BASE_URL`",
            "Para qué sirve": "Los modelos locales aparecen en el selector"
          },
          {
            Ajuste: "`MORPHIC_UPDATE_CHECK_DISABLED`",
            "Para qué sirve": "`true` detiene la comprobación de versiones"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**Morphic no incluye ningún modelo; se conecta al que ejecutes o contrates.**"
        ],
        items: [
          "**Ollama.** Define `OLLAMA_BASE_URL`; los modelos instalados aparecen en el selector.",
          "**Servidores compatibles con OpenAI.** Se admiten como proveedor, así que sirve un punto de acceso local propio.",
          "**Se requiere llamada a herramientas.** La [guía de configuración](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) indica que los agentes de investigación dependen de ella; elige un modelo que la admita."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Consulta rápida.** El modo Quick da una respuesta breve con fuentes.",
          "**Investigación a fondo.** El modo Adaptive investiga en varios pasos.",
          "**Compartir un resultado.** Envía una respuesta con su URL única."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Elegir un modelo sin llamada a herramientas.** Los agentes de investigación la necesitan.",
          "**Abrir la configuración por defecto a otras personas.** Según la [guía de Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md), el modo anónimo comparte un único usuario y está pensado para uso local personal.",
          "**Mantener el acceso por defecto a la base de datos.** El archivo Compose usa `morphic` como usuario y contraseña de PostgreSQL y publica puertos de PostgreSQL, Redis y SearXNG; cambia la contraseña y protégelos con cortafuegos en un equipo accesible.",
          "**Esperar acceso con Supabase desde la imagen preconstruida.** Requiere compilar desde el código.",
          "**Reiniciar con `docker compose down -v`.** Borra los datos de la base."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidad y límites",
        content: [
          "**Según el documento de privacidad del autor, una instancia de Morphic autoalojada no envía nada al proyecto Morphic; contacta los servicios que configures y los sitios que lee.**"
        ],
        items: [
          "El proveedor de IA recibe el prompt completo, con el historial de la conversación, los resultados de búsqueda y los adjuntos; con Ollama u otro endpoint que ejecutes tú mismo, eso se queda en tu hardware.",
          "El proveedor de búsqueda recibe la consulta que genera el agente. SearXNG la mantiene en tu propio servidor, pero luego consulta buscadores externos.",
          "Las páginas que lee el agente se descargan desde tu servidor, así que esos sitios ven su dirección IP; los PDF y las páginas con JavaScript pueden pasar por un servicio de extracción como Jina o Tavily Extract.",
          "De forma predeterminada, los favicons de las fuentes citadas se obtienen con el servicio de favicons de Google (se puede poner en `off`), y una vez cada 24 horas se hace una comprobación de versiones en GitHub salvo que se use `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "PostHog, Langfuse y Vercel Analytics están desactivados por defecto en una instancia autoalojada, según el documento de privacidad.",
          "La app alojada en chat.morphic.sh la opera Shironel, una empresa de Tokio. Su política de privacidad dice que recoge datos de la cuenta, consultas y datos técnicos, puede usar cookies y puede compartir información con proveedores de servicios.",
          "Comprueba qué hacen con las consultas los proveedores de modelo y de búsqueda que elijas antes de usar Morphic para preguntas sensibles.",
          "El navegador del visitante carga las imágenes de los resultados directamente desde sus servidores de origen, y abrir un vídeo carga un reproductor de YouTube; según el documento de privacidad, ningún ajuste lo desactiva."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphic frente a las alternativas",
        content: [
          "Estas también responden preguntas con búsqueda web, modelos locales o ambos."
        ],
        columns: [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        rows: [
          {
            Herramienta: "Morphic",
            "Elígela si": "Quieres respuestas citadas, interfaz generativa e instalación con Docker",
            Precio: "Gratis, código abierto"
          },
          {
            Herramienta: "[Vane](/es/power-local-llm/vane-review)",
            "Elígela si": "Quieres un motor de respuestas autoalojado con modelos locales o en la nube",
            Precio: "Gratis, código abierto"
          },
          {
            Herramienta: "[Farfalle](/es/power-local-llm/farfalle-review)",
            "Elígela si": "Quieres una búsqueda estilo Perplexity que funcione con modelos locales",
            Precio: "Gratis, código abierto"
          },
          {
            Herramienta: "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
            "Elígela si": "Quieres investigación citada en varios pasos, también sobre tus archivos",
            Precio: "Gratis, código abierto"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puedo usar Morphic solo con modelos locales?",
            a: "Sí, según el documento de privacidad del autor. Indica `OLLAMA_BASE_URL` en lugar de una clave de proveedor alojado, usa la búsqueda SearXNG incluida y los contenedores de Docker de PostgreSQL y Redis, y desactiva la comprobación de versiones. Las páginas que lee el agente se siguen descargando de sus sitios de origen, y SearXNG sigue consultando buscadores externos."
          },
          {
            q: "¿Hay una versión alojada y quién la opera?",
            a: "Sí, en chat.morphic.sh. Sus condiciones de uso nombran a Shironel, una empresa de Tokio que opera con el nombre de servicio Morphic, y se rigen por la ley japonesa. No se publica ningún precio; revisa el sitio antes de registrarte."
          },
          {
            q: "¿Qué necesito para empezar?",
            a: "Docker y al menos una clave de proveedor de IA, o una dirección de Ollama. Según el README, Docker Compose arranca PostgreSQL, Redis, SearXNG y Morphic, y no hace falta otra clave de API de búsqueda porque SearXNG está incluido."
          },
          {
            q: "¿Busca en mis propios documentos?",
            a: "El README describe búsqueda web con respuestas citadas y subida de archivos, pero no una búsqueda sobre tu propia colección de documentos. Para investigar también sobre tus archivos, compara con Local Deep Research."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: [
          "Morphic encaja con desarrolladores, usuarios de homelab y equipos pequeños que quieren un motor de respuestas al estilo Perplexity con citas en su propio servidor y se manejan con Docker y un archivo env.",
          "Las reservas: la instalación predeterminada envía los prompts al proveedor de IA que configures, una instalación totalmente local necesita Ollama más un SearXNG incluido que a su vez consulta otros buscadores, el README no documenta búsqueda sobre tus propios archivos, y el documento de privacidad del autor enumera varias conexiones salientes que siguen activas salvo que las desactives."
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Morphic](https://www.morphic.sh) — sitio web del proyecto.",
          "[README](https://github.com/miurla/morphic) — funciones e instalación con Docker.",
          "[Privacidad y telemetría](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — conexiones salientes y valores por defecto.",
          "[Configuración](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — proveedores, Ollama, SearXNG.",
          "[Condiciones de uso](https://www.morphic.sh/legal/terms) — operador y ley aplicable.",
          "[Política de privacidad](https://www.morphic.sh/legal/privacy) — tratamiento de datos de la app alojada.",
          "[Releases](https://github.com/miurla/morphic/releases) — versión 1.12.1.",
          "[Guía de Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — servicios, modo anónimo y subida de archivos.",
          "[Archivo Compose](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — puertos y acceso por defecto."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Vane](/es/power-local-llm/vane-review) — un motor de respuestas autoalojado para modelos locales o en la nube.",
          "[Reseña de SearXNG](/es/power-local-llm/searxng-review) — el metabuscador que incluye Morphic.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-fr.webp",
    title: "Morphic Avis : recherche IA auto-hébergée avec SearXNG",
    seoTitle: "Morphic Avis : recherche IA auto-hébergée avec SearXNG",
    intro: "Morphic est un moteur de réponses IA open source : vous posez une question, il cherche sur le web et rédige une réponse sourcée dans une interface générative. Vous pouvez l’auto-héberger avec Docker, choisir le modèle et le fournisseur de recherche et l’exécuter avec Ollama et l’instance SearXNG fournie. Cet avis couvre l’installation, ce qui quitte votre réseau et les alternatives à comparer.",
    metaDescription: "Morphic rédige des réponses IA sourcées sur votre serveur. Docker Compose inclut SearXNG, sans clé d’API de recherche. Installation, Ollama et données.",
    twitterDescription: "Avis sur Morphic : réponses IA sourcées sur votre serveur, SearXNG inclus dans la configuration Docker, prise en charge d’Ollama et flux de données.",
    audience: "Développeurs, adeptes du homelab et petites équipes qui veulent une recherche IA avec sources sur leur propre serveur et savent utiliser Docker.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "test morphic",
      "morphic recherche ia auto-hébergée",
      "alternative perplexity auto-hébergée",
      "morphic ollama searxng",
      "moteur de réponses ia open source"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**La configuration Docker de Morphic embarque sa propre recherche SearXNG : vous pouvez auto-héberger des réponses IA sourcées sans clé d’API de recherche distincte.** Vous ajoutez une clé de fournisseur d’IA ou une adresse Ollama ; le README cite OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway et les fournisseurs compatibles OpenAI.",
    quickAnswerTop: {
      fr: {
        question: "Faut-il une clé d’API de recherche pour auto-héberger Morphic ?",
        answer: "Non, avec Docker Compose. D’après le [README](https://github.com/miurla/morphic), il démarre PostgreSQL, Redis, SearXNG et Morphic et aucune clé d’API de recherche supplémentaire n’est nécessaire. Il vous faut tout de même une clé de fournisseur d’IA, ou une adresse Ollama pour un modèle sur votre matériel.",
        bullets: [
          "Licence Apache-2.0, auto-hébergement gratuit ; une version hébergée tourne sur chat.morphic.sh.",
          "Avec Ollama, le prompt reste sur votre matériel ; les requêtes de recherche atteignent tout de même les moteurs interrogés par SearXNG.",
          "Selon l’éditeur, une instance auto-hébergée ne transmet rien au projet Morphic."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Obtenir Morphic",
        anchor: "get-it"
      },
      {
        label: "En un coup d’œil",
        anchor: "at-a-glance"
      },
      {
        label: "Ce qu’il fait",
        anchor: "what-is-morphic"
      },
      {
        label: "Installer Morphic avec Docker",
        anchor: "setup"
      },
      {
        label: "Fonctionnement",
        anchor: "how-it-runs"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’usage",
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
            text: "Morphic est un moteur de réponses IA open source qui cherche sur le web et rédige des réponses citées avec une interface générative."
          },
          {
            type: "plain-terms",
            text: "Vous posez une question, Morphic cherche et lit des pages, puis rédige une réponse avec ses sources, avec le modèle et le fournisseur de recherche de votre choix."
          }
        ],
        items: [
          "Propose les modes de recherche Quick et Adaptive : réponses rapides ou recherche plus approfondie en plusieurs étapes.",
          "Liste des modèles d’OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway et de fournisseurs compatibles OpenAI dans un sélecteur de modèles.",
          "Cherche via Tavily, SearXNG, Brave ou Exa ; Docker Compose inclut SearXNG, donc aucune clé d’API de recherche n’est nécessaire.",
          "Stocke l’historique des conversations dans PostgreSQL et propose liens de partage, envoi de fichiers, comptes intégrés ou connexion Supabase, et un mode invité.",
          "La version 1.12.1 a été publiée le 31 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé en pratique par PromptQuorum. Fondé sur le site, la documentation et le dépôt, lus le 1er janvier 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir Morphic",
        content: [
          "**Clonez le dépôt, copiez `.env.local.example` vers `.env.local`, indiquez une clé de fournisseur d’IA (ou une adresse Ollama) et lancez `docker compose up -d` ; l’application s’ouvre sur `http://localhost:3000`.**"
        ],
        columns: [
          "Élément",
          "Lien"
        ],
        rows: [
          {
            "Élément": "Site web",
            Lien: "[morphic.sh](https://www.morphic.sh)"
          },
          {
            "Élément": "Application hébergée",
            Lien: "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            "Élément": "Code source",
            Lien: "[Morphic sur GitHub](https://github.com/miurla/morphic)"
          },
          {
            "Élément": "Guide Docker",
            Lien: "[Guide Docker sur GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            "Élément": "Document de confidentialité",
            Lien: "[Document sur la confidentialité et la télémétrie](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            "Élément": "Conditions d’utilisation",
            Lien: "[Conditions d’utilisation de Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        note: "Un terminal avec Docker est nécessaire pour le démarrage rapide. Au moins une clé de fournisseur d’IA est requise ; pour des modèles locaux, indiquez plutôt `OLLAMA_BASE_URL`. Docker Compose lance aussi la partie recherche, donc aucune clé d’API de recherche distincte n’est nécessaire. La version hébergée sur chat.morphic.sh ne demande aucune installation."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "En un coup d’œil",
        columns: [
          "Attribut",
          "Morphic"
        ],
        rows: [
          {
            Attribut: "Version",
            Morphic: "1.12.1 (publiée le 31 décembre 2026)"
          },
          {
            Attribut: "Dernière mise à jour",
            Morphic: "31 décembre 2026 (version 1.12.1)"
          },
          {
            Attribut: "Licence",
            Morphic: "Apache-2.0"
          },
          {
            Attribut: "Plateforme",
            Morphic: "Auto-hébergé avec Docker ou Vercel ; appli web hébergée"
          },
          {
            Attribut: "Modèles d’IA",
            Morphic: "OpenAI, Anthropic, Google, Ollama, autres"
          },
          {
            Attribut: "Recherche",
            Morphic: "Tavily, SearXNG, Brave, Exa"
          },
          {
            Attribut: "Prix",
            Morphic: "Gratuit à auto-héberger"
          },
          {
            Attribut: "Mainteneur",
            Morphic: "Projet open source (miurla) ; appli hébergée par Shironel"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "Ce que fait Morphic",
        content: [
          "**Morphic répond à une question par une réponse rédigée et citée, construite à partir de résultats de recherche web, plutôt que par une liste de liens.** Le README décrit des réponses ancrées dans des sources citées et une interface générative qui affiche des composants riches, comme des images avec crédit de la source, des grilles et des titres, à partir d’une spécification JSON diffusée en continu.",
          "Selon le site web, le mode Quick donne des réponses rapides et le mode Adaptive mène une recherche plus approfondie en plusieurs étapes.",
          "La recherche passe par Tavily, SearXNG, Brave ou Exa. L’agent lit aussi des pages lui-même ; selon le document de confidentialité, les pages sont récupérées depuis votre serveur ou, pour les PDF et les pages rendues en JavaScript, via un service d’extraction.",
          "L’historique des conversations est stocké dans PostgreSQL, les résultats peuvent être partagés par des URL uniques, des fichiers peuvent être envoyés et la connexion utilise des comptes Better Auth intégrés ou Supabase. Un mode invité permet un usage anonyme. Selon le [guide Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md), l’envoi de fichiers ne fonctionne qu’après avoir raccordé un stockage R2 ou compatible S3."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer Morphic avec Docker",
        content: [
          "**L’ordre suit le README et le guide Docker.**"
        ],
        numberedItems: [
          "Installez Docker, puis clonez le dépôt : `git clone https://github.com/miurla/morphic.git`.",
          "Dans le dossier `morphic`, copiez `.env.local.example` en `.env.local`.",
          "Renseignez au moins une clé de fournisseur d’IA dans `.env.local`, ou `OLLAMA_BASE_URL` pour des modèles locaux.",
          "Lancez `docker compose up -d`.",
          "Ouvrez `http://localhost:3000` et choisissez un modèle dans le sélecteur.",
          "Pour plusieurs utilisateurs, définissez `AUTH_PROVIDER=better-auth` et un `BETTER_AUTH_SECRET` dans `.env.local`, puis relancez `docker compose up -d`."
        ]
      },
      details: {
        id: "how-it-runs",
        title: "Comment fonctionne Morphic et ce qui quitte votre serveur",
        content: [
          "**Docker Compose lance quatre services : PostgreSQL, Redis, SearXNG et Morphic.** Les réglages du modèle et de la recherche se trouvent dans `.env.local`."
        ],
        columns: [
          "Réglage",
          "Rôle"
        ],
        rows: [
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
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**Morphic n’embarque aucun modèle ; il se connecte à celui que vous exécutez ou louez.**"
        ],
        items: [
          "**Ollama.** Définissez `OLLAMA_BASE_URL` ; les modèles installés apparaissent dans le sélecteur.",
          "**Serveurs compatibles OpenAI.** Pris en charge comme fournisseur : un point d’accès local que vous gérez est utilisable.",
          "**L’appel d’outils est obligatoire.** Le [guide de configuration](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) indique que les agents de recherche en dépendent ; choisissez un modèle qui le prend en charge."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Recherche rapide.** Le mode Quick donne une réponse courte et sourcée.",
          "**Recherche approfondie.** Le mode Adaptive mène une recherche en plusieurs étapes.",
          "**Transmettre un résultat.** Partagez une réponse grâce à son URL unique."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Choisir un modèle sans appel d’outils.** Les agents de recherche en ont besoin.",
          "**Ouvrir la configuration par défaut à d’autres.** Selon le [guide Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md), le mode anonyme partage un seul identifiant et vise un usage local personnel et mono-utilisateur.",
          "**Garder l’accès par défaut à la base.** Le fichier Compose utilise `morphic` comme utilisateur et mot de passe PostgreSQL et publie des ports pour PostgreSQL, Redis et SearXNG ; changez le mot de passe et filtrez ces ports sur une machine joignable.",
          "**Attendre la connexion Supabase avec l’image toute prête.** Elle exige une compilation depuis les sources.",
          "**Redémarrer avec `docker compose down -v`.** La commande supprime les données de la base."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Confidentialité et limites",
        content: [
          "**Selon le document de confidentialité de l’éditeur, une instance Morphic auto-hébergée ne transmet rien au projet Morphic ; elle contacte les services que vous configurez et les sites qu’elle lit.**"
        ],
        items: [
          "Le fournisseur d’IA reçoit le prompt complet, avec l’historique de la conversation, les résultats de recherche et les pièces jointes ; avec Ollama ou un autre point d’accès que vous faites tourner vous-même, cela reste sur votre matériel.",
          "Le fournisseur de recherche reçoit la requête générée par l’agent. SearXNG la garde sur votre propre serveur, mais interroge ensuite des moteurs de recherche en amont.",
          "Les pages lues par l’agent sont récupérées depuis votre serveur, donc ces sites voient son adresse IP ; les PDF et les pages JavaScript peuvent passer par un service d’extraction comme Jina ou Tavily Extract.",
          "Par défaut, les favicons des sources citées sont récupérés via le service de favicons de Google (réglable sur `off`), et une vérification de version GitHub a lieu une fois par 24 heures sauf si `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "PostHog, Langfuse et Vercel Analytics sont désactivés par défaut dans une instance auto-hébergée, selon le document de confidentialité.",
          "L’application hébergée sur chat.morphic.sh est exploitée par Shironel, une société de Tokyo. Sa politique de confidentialité indique qu’elle collecte des données de compte, des requêtes et des données techniques, peut utiliser des cookies et peut partager des informations avec des prestataires.",
          "Vérifiez ce que font des requêtes les fournisseurs de modèle et de recherche que vous choisissez avant d’utiliser Morphic pour des questions sensibles.",
          "Le navigateur du visiteur charge les images de résultats directement depuis leurs serveurs d’origine, et l’ouverture d’une vidéo charge un lecteur YouTube intégré ; le document de confidentialité indique qu’aucun réglage ne le désactive."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphic face aux alternatives",
        content: [
          "Ces outils répondent aussi à des questions avec la recherche web, des modèles locaux ou les deux."
        ],
        columns: [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        rows: [
          {
            Outil: "Morphic",
            "À choisir si": "Vous voulez réponses citées, interface générative et installation Docker",
            Prix: "Gratuit, open source"
          },
          {
            Outil: "[Vane](/fr/power-local-llm/vane-review)",
            "À choisir si": "Vous voulez un moteur de réponses auto-hébergé avec modèles locaux ou cloud",
            Prix: "Gratuit, open source"
          },
          {
            Outil: "[Farfalle](/fr/power-local-llm/farfalle-review)",
            "À choisir si": "Vous voulez une recherche façon Perplexity qui tourne sur des modèles locaux",
            Prix: "Gratuit, open source"
          },
          {
            Outil: "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
            "À choisir si": "Vous voulez une recherche citée en plusieurs étapes, aussi sur vos fichiers",
            Prix: "Gratuit, open source"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Puis-je utiliser Morphic uniquement avec des modèles locaux ?",
            a: "Oui, selon le document de confidentialité de l’auteur. Indiquez `OLLAMA_BASE_URL` au lieu d’une clé de fournisseur hébergé, utilisez la recherche SearXNG incluse et les conteneurs Docker PostgreSQL et Redis, et désactivez la vérification de version. Les pages lues par l’agent sont toujours récupérées depuis leurs sites d’origine, et SearXNG interroge toujours des moteurs en amont."
          },
          {
            q: "Existe-t-il une version hébergée, et qui l’exploite ?",
            a: "Oui, sur chat.morphic.sh. Ses conditions d’utilisation nomment Shironel, une société de Tokyo qui opère sous le nom de service Morphic, et sont régies par le droit japonais. Aucun prix n’est publié ; consultez le site avant de vous inscrire."
          },
          {
            q: "De quoi ai-je besoin pour démarrer ?",
            a: "De Docker et d’au moins une clé de fournisseur d’IA, ou d’une adresse Ollama. Selon le README, Docker Compose lance PostgreSQL, Redis, SearXNG et Morphic, et aucune clé d’API de recherche supplémentaire n’est nécessaire puisque SearXNG est inclus."
          },
          {
            q: "Cherche-t-il dans mes propres documents ?",
            a: "Le README décrit une recherche web avec réponses citées et l’envoi de fichiers, mais pas de recherche dans votre propre collection de documents. Pour une recherche qui couvre aussi vos fichiers, comparez avec Local Deep Research."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: [
          "Morphic convient aux développeurs, aux adeptes du homelab et aux petites équipes qui veulent un moteur de réponses façon Perplexity avec sources sur leur propre serveur et sont à l’aise avec Docker et un fichier env.",
          "Les réserves : l’installation par défaut envoie les prompts au fournisseur d’IA que vous configurez, une installation entièrement locale demande Ollama plus un SearXNG inclus qui interroge lui-même d’autres moteurs, le README ne documente aucune recherche dans vos propres fichiers, et le document de confidentialité de l’auteur liste plusieurs connexions sortantes actives tant que vous ne les désactivez pas."
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Morphic](https://www.morphic.sh) — site du projet.",
          "[README](https://github.com/miurla/morphic) — fonctions et installation Docker.",
          "[Confidentialité et télémétrie](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — connexions sortantes et valeurs par défaut.",
          "[Configuration](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — fournisseurs, Ollama, SearXNG.",
          "[Conditions d’utilisation](https://www.morphic.sh/legal/terms) — exploitant et droit applicable.",
          "[Politique de confidentialité](https://www.morphic.sh/legal/privacy) — traitement des données de l’appli hébergée.",
          "[Releases](https://github.com/miurla/morphic/releases) — version 1.12.1.",
          "[Guide Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — services, mode anonyme et envoi de fichiers.",
          "[Fichier Compose](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — ports et identifiants par défaut."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de Vane](/fr/power-local-llm/vane-review) — un moteur de réponses auto-hébergé pour modèles locaux ou cloud.",
          "[Test de SearXNG](/fr/power-local-llm/searxng-review) — le métamoteur que Morphic inclut.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-ja.webp",
    title: "Morphicレビュー：SearXNG同梱のAI検索",
    seoTitle: "Morphicレビュー：SearXNG同梱のAI検索",
    intro: "Morphicは、質問するとWebを検索し、出典付きの回答を生成UIで表示するオープンソースのAI回答エンジンです。Dockerでセルフホストでき、モデルと検索プロバイダーを選べ、Ollamaと同梱のSearXNGで動かせます。このレビューでは、導入方法、ネットワークの外へ出るもの、比較先を整理します。",
    metaDescription: "Morphicは出典付きのAI回答を自分のサーバーで作成します。Docker ComposeにSearXNGが含まれ、検索APIキーは不要です。導入手順、Ollama、データの流れを解説します。",
    twitterDescription: "Morphicレビュー：出典付きのAI回答を自分のサーバーで。Docker構成にSearXNGを同梱、Ollama対応、確認したいデータの流れも解説。",
    audience: "出典付きのAI検索を自分のサーバーで動かしたく、Dockerを扱える開発者、ホームラボのユーザー、小規模チーム向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "morphic レビュー",
      "morphic ai検索 セルフホスト",
      "perplexity 代替 セルフホスト",
      "morphic ollama searxng",
      "オープンソース ai回答エンジン"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**MorphicのDocker構成には専用のSearXNG検索が含まれるため、別途の検索APIキーなしで、出典付きのAI回答をセルフホストできます。** AIプロバイダーのキーかOllamaのアドレスを1つ設定します。READMEはOpenAI、Anthropic、Google、Ollama、Vercel AI Gateway、OpenAI互換プロバイダーを挙げています。",
    quickAnswerTop: {
      ja: {
        question: "Morphicのセルフホストに検索APIキーは必要ですか？",
        answer: "Docker Composeなら不要です。[README](https://github.com/miurla/morphic)によると、PostgreSQL、Redis、SearXNG、Morphicが起動し、追加の検索APIキーは要りません。ただし、AIプロバイダーのキーか、手元のモデルを使うOllamaのアドレスは設定します。",
        bullets: [
          "Apache-2.0ライセンスで、セルフホストは無料。ホスト版はchat.morphic.shで提供されています。",
          "Ollamaを使えばプロンプトは手元の機器に残ります。検索クエリはSearXNGが問い合わせる検索エンジンに届きます。",
          "開発元は、セルフホストのインスタンスがMorphicプロジェクトに何も報告しないとしています。"
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Morphicの入手",
        anchor: "get-it"
      },
      {
        label: "概要",
        anchor: "at-a-glance"
      },
      {
        label: "主な機能",
        anchor: "what-is-morphic"
      },
      {
        label: "DockerでのMorphic導入手順",
        anchor: "setup"
      },
      {
        label: "動作の仕組み",
        anchor: "how-it-runs"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "プライバシーと制約",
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
        label: "総評",
        anchor: "verdict"
      },
      {
        label: "情報源",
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
            text: "Morphicは、Webを検索して出典付きの回答を生成UIで表示する、オープンソースのAI回答エンジンです。"
          },
          {
            type: "plain-terms",
            text: "質問すると、Morphicがページを検索して読み、選んだモデルと検索プロバイダーで出典付きの回答を書きます。"
          }
        ],
        items: [
          "検索モードはQuickとAdaptiveの2つで、速い回答か、より深い複数段階の調査かを選べます。",
          "モデル選択には、OpenAI、Anthropic、Google、Ollama、Vercel AI Gateway、OpenAI互換のプロバイダーのモデルが並びます。",
          "検索はTavily、SearXNG、Brave、Exaのいずれかで行い、Docker ComposeにSearXNGが含まれるため検索用のAPIキーは不要です。",
          "チャット履歴はPostgreSQLに保存され、共有リンク、ファイルアップロード、組み込みアカウントまたはSupabaseのログイン、ゲストモードがあります。",
          "バージョン1.12.1は2026年12月31日に公開されました。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumは実機で検証していません。2027年1月1日に読んだWebサイト、ドキュメント、リポジトリに基づきます。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Morphicの入手",
        content: [
          "**リポジトリをクローンし、`.env.local.example`を`.env.local`にコピーして、AIプロバイダーのキー（またはOllamaのアドレス）を設定し、`docker compose up -d`を実行すると、アプリが`http://localhost:3000`で開きます。**"
        ],
        columns: [
          "項目",
          "リンク"
        ],
        rows: [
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
        note: "クイックスタートにはDockerを使えるターミナルが必要です。AIプロバイダーのキーが最低1つ必要で、ローカルモデルの場合は代わりに`OLLAMA_BASE_URL`を設定します。Docker Composeは検索側も起動するため、別の検索APIキーは不要です。chat.morphic.shのホスト版はインストール不要です。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "概要",
        columns: [
          "項目",
          "Morphic"
        ],
        rows: [
          {
            "項目": "バージョン",
            Morphic: "1.12.1（2026年12月31日公開）"
          },
          {
            "項目": "最終更新",
            Morphic: "2026年12月31日（1.12.1のリリース）"
          },
          {
            "項目": "ライセンス",
            Morphic: "Apache-2.0"
          },
          {
            "項目": "対応環境",
            Morphic: "DockerまたはVercelでセルフホスト、ホスト版Webアプリ"
          },
          {
            "項目": "AIモデル",
            Morphic: "OpenAI、Anthropic、Google、Ollamaなど"
          },
          {
            "項目": "検索",
            Morphic: "Tavily、SearXNG、Brave、Exa"
          },
          {
            "項目": "価格",
            Morphic: "セルフホストは無料"
          },
          {
            "項目": "開発元",
            Morphic: "オープンソース（miurla）、ホスト版はShironel"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "Morphicでできること",
        content: [
          "**Morphicは、リンクの一覧ではなく、Web検索の結果から組み立てた出典付きの文章で質問に答えます。**READMEは、根拠のある出典付きの回答と、ストリーミングされるJSON仕様から、出典クレジット付きの画像、グリッド、見出しなどのリッチな部品を描く生成UIを挙げています。",
          "Webサイトによれば、Quickモードは速い回答、Adaptiveモードはより深い複数段階の調査を行います。",
          "検索はTavily、SearXNG、Brave、Exaで行います。エージェントはページも自分で読み、プライバシー文書によれば、ページは自分のサーバーから取得され、PDFやJavaScriptで描画されるページは抽出サービス経由になることがあります。",
          "チャット履歴はPostgreSQLに保存され、結果は固有のURLで共有でき、ファイルをアップロードでき、ログインには組み込みのBetter AuthアカウントまたはSupabaseを使います。ゲストモードなら匿名でも使えます。 [Dockerガイド](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)によると、ファイルのアップロードはR2またはS3互換ストレージを接続した場合にのみ使えます。"
        ]
      },
      setup: {
        id: "setup",
        title: "DockerでのMorphic導入手順",
        content: [
          "**順序はREADMEとDockerガイドに沿っています。**"
        ],
        numberedItems: [
          "Dockerを入れ、`git clone https://github.com/miurla/morphic.git` でリポジトリを取得します。",
          "`morphic` フォルダで `.env.local.example` を `.env.local` にコピーします。",
          "`.env.local` にAIプロバイダーのキーを1つ以上、ローカルモデルなら `OLLAMA_BASE_URL` を設定します。",
          "`docker compose up -d` を実行します。",
          "`http://localhost:3000` を開き、セレクターでモデルを選びます。",
          "複数人で使う場合は、`.env.local` に `AUTH_PROVIDER=better-auth` と `BETTER_AUTH_SECRET` を設定し、`docker compose up -d` を再実行します。"
        ]
      },
      details: {
        id: "how-it-runs",
        title: "Morphicの動作の仕組みとサーバーから出るもの",
        content: [
          "**Docker Composeは、PostgreSQL、Redis、SearXNG、Morphicの4つのサービスを起動します。**モデルと検索の設定は`.env.local`にあります。"
        ],
        columns: [
          "設定",
          "目的"
        ],
        rows: [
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
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**Morphicにモデルは同梱されません。自分で動かすか契約したモデルに接続します。**"
        ],
        items: [
          "**Ollama。** `OLLAMA_BASE_URL` を設定すると、導入済みモデルがセレクターに表示されます。",
          "**OpenAI互換サーバー。** プロバイダーとして対応しており、自分で運用するローカルのエンドポイントも使えます。",
          "**ツール呼び出し対応が必須。** [設定ガイド](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md)によると調査エージェントが利用するため、対応モデルを選びます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**手早い確認。** Quickモードで出典付きの短い回答を得ます。",
          "**深い調査。** Adaptiveモードで複数段階の調査を行います。",
          "**結果の共有。** 回答ごとの固有URLで共有します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ツール呼び出しに対応しないモデルを選ぶ。** 調査エージェントに必要です。",
          "**初期設定のまま他の人に公開する。** [Dockerガイド](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)によると匿名モードは1つのユーザーIDを共有し、個人の単独利用を想定しています。",
          "**データベースの初期ログインを変えない。** ComposeファイルはPostgreSQLのユーザー名とパスワードに `morphic` を使い、PostgreSQL、Redis、SearXNGのポートを公開します。外から届くホストではパスワードを変え、ファイアウォールで保護してください。",
          "**ビルド済みイメージでSupabaseログインを期待する。** ソースからのビルドが必要です。",
          "**`docker compose down -v` で再起動する。** データベースの内容が削除されます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "プライバシーと制約",
        content: [
          "**開発元のプライバシー文書によれば、セルフホストのMorphicはMorphicプロジェクトに何も報告せず、設定したサービスと読み込むサイトに接続します。**"
        ],
        items: [
          "AIプロバイダーは、会話履歴、検索結果、添付ファイルを含むプロンプト全体を受け取ります。自分で動かすOllamaなどのエンドポイントなら、それは自分のハードウェアに留まります。",
          "検索プロバイダーは、エージェントが作った検索クエリを受け取ります。SearXNGならクエリは自分のサーバーに留まりますが、そこから上流の検索エンジンに問い合わせます。",
          "エージェントが読むページは自分のサーバーから取得されるため、相手のサイトにはサーバーのIPアドレスが見えます。PDFやJavaScriptのページは、JinaやTavily Extractなどの抽出サービスを通ることがあります。",
          "既定では、引用元のファビコンはGoogleのファビコンサービス経由で取得され（`off`にできます）、`MORPHIC_UPDATE_CHECK_DISABLED=true`にしない限り、GitHubのリリース確認が24時間に1回行われます。",
          "プライバシー文書によれば、PostHog、Langfuse、Vercel Analyticsはセルフホストのインスタンスでは既定でオフです。",
          "chat.morphic.shのホスト版は東京の企業Shironelが運営しています。プライバシーポリシーによれば、アカウント情報、クエリ、技術データを収集し、Cookieを使うことがあり、サービス提供者と情報を共有することがあります。",
          "機密性のある質問にMorphicを使う前に、選んだモデルと検索のプロバイダーがクエリをどう扱うかを確認してください。",
          "検索結果の画像は閲覧者のブラウザが配信元から直接読み込み、動画の結果を開くとYouTubeの埋め込みが読み込まれます。プライバシー文書によると、設定では無効にできません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphicと代替ツールの比較",
        content: [
          "次のツールも、Web検索やローカルモデル、またはその両方で質問に答えます。"
        ],
        columns: [
          "ツール",
          "向いている場合",
          "価格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "ローカルモデルだけでMorphicを動かせますか。",
            a: "はい、開発元のプライバシー文書によれば可能です。ホスト型プロバイダーのキーの代わりに`OLLAMA_BASE_URL`を設定し、同梱のSearXNG検索とDockerのPostgreSQL・Redisコンテナを使い、リリース確認を無効にします。エージェントが読むページは引き続き元のサイトから取得され、SearXNGも引き続き上流の検索エンジンに問い合わせます。"
          },
          {
            q: "ホスト版はありますか。運営は誰ですか。",
            a: "はい、chat.morphic.shにあります。利用規約には、サービス名Morphicで事業を行う東京の企業Shironelが明記され、日本法が準拠法です。価格は公開されていないため、登録前にサイトで確認してください。"
          },
          {
            q: "始めるには何が必要ですか。",
            a: "Dockerと、AIプロバイダーのキーまたはOllamaのアドレスが最低1つ必要です。READMEによれば、Docker ComposeがPostgreSQL、Redis、SearXNG、Morphicを起動し、SearXNGが含まれるため追加の検索APIキーは不要です。"
          },
          {
            q: "自分の文書も検索できますか。",
            a: "READMEが挙げているのは出典付きのWeb検索とファイルのアップロードで、自分の文書コレクションを対象にした検索の記載はありません。自分のファイルも対象にする調査なら、Local Deep Researchと比較してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: [
          "Morphicは、出典付きのPerplexity風の回答エンジンを自分のサーバーで動かしたく、Dockerとenvファイルを扱える開発者、ホームラボのユーザー、小規模チームに向いています。",
          "留意点は、既定の構成では設定したAIプロバイダーにプロンプトが送られること、完全ローカル構成にはOllamaと、自身が他の検索エンジンに問い合わせる同梱のSearXNGが必要なこと、READMEに自分のファイルの検索が記載されていないこと、開発元のプライバシー文書が、オフにしない限り有効な外部接続をいくつか挙げていることです。"
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Morphic](https://www.morphic.sh) — プロジェクトのWebサイト。",
          "[README](https://github.com/miurla/morphic) — 機能とDocker導入。",
          "[プライバシーとテレメトリ](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — 外部接続と既定値。",
          "[設定](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — プロバイダー、Ollama、SearXNG。",
          "[利用規約](https://www.morphic.sh/legal/terms) — 運営者と準拠法。",
          "[プライバシーポリシー](https://www.morphic.sh/legal/privacy) — ホスト版のデータの扱い。",
          "[Releases](https://github.com/miurla/morphic/releases) — バージョン1.12.1。",
          "[Dockerガイド](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — サービス、匿名モード、ファイルアップロード。",
          "[Composeファイル](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — 既定のポートとデータベースのログイン。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Vaneレビュー](/ja/power-local-llm/vane-review) — ローカルまたはクラウドのモデルで動くセルフホスト型の回答エンジン。",
          "[SearXNGレビュー](/ja/power-local-llm/searxng-review) — Morphicが同梱するメタ検索エンジン。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-zh.webp",
    title: "Morphic 评测：内置 SearXNG 的 AI 搜索",
    seoTitle: "Morphic 评测：内置 SearXNG 的 AI 搜索",
    intro: "Morphic 是开源的 AI 答案引擎：你提问，它搜索网络，并在生成式界面中写出带引用的回答。你可以用 Docker 自托管，选择模型和搜索服务商，并搭配 Ollama 与内置的 SearXNG 运行。本文介绍安装方法、哪些数据会离开你的网络，以及可对比的工具。",
    metaDescription: "Morphic 在你自己的服务器上生成带引用的 AI 回答。Docker Compose 已内置 SearXNG，无需搜索 API 密钥。本文介绍安装步骤、Ollama 本地模型、常见错误与数据流向。",
    twitterDescription: "Morphic 评测：在自己的服务器上获得带引用的 AI 回答，Docker 配置内置 SearXNG，支持 Ollama，并说明数据流向。",
    audience: "想在自己的服务器上运行带引用的 AI 搜索、并能使用 Docker 的开发者、家庭实验室用户和小型团队。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "morphic 评测",
      "morphic ai 搜索 自托管",
      "perplexity 替代 自托管",
      "morphic ollama searxng",
      "开源 ai 答案引擎"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Morphic 的 Docker 配置自带 SearXNG 搜索，因此无需单独的搜索 API 密钥，就能自托管带引用的 AI 回答。** 只需填入一个 AI 服务商密钥或 Ollama 地址；README 列出了 OpenAI、Anthropic、Google、Ollama、Vercel AI Gateway 以及兼容 OpenAI 的服务商。",
    quickAnswerTop: {
      zh: {
        question: "自托管 Morphic 需要搜索 API 密钥吗？",
        answer: "用 Docker Compose 不需要。依据 [README](https://github.com/miurla/morphic)，它会启动 PostgreSQL、Redis、SearXNG 和 Morphic，无需额外的搜索 API 密钥。仍需填入一个 AI 服务商密钥，或用于本机模型的 Ollama 地址。",
        bullets: [
          "Apache-2.0 许可证，自托管免费；托管版位于 chat.morphic.sh。",
          "使用 Ollama 时提示词留在自己的硬件上；搜索查询仍会到达 SearXNG 访问的搜索引擎。",
          "开发者称自托管实例不会向 Morphic 项目上报任何内容。"
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "获取 Morphic",
        anchor: "get-it"
      },
      {
        label: "一览",
        anchor: "at-a-glance"
      },
      {
        label: "功能介绍",
        anchor: "what-is-morphic"
      },
      {
        label: "如何用 Docker 安装 Morphic",
        anchor: "setup"
      },
      {
        label: "运行方式",
        anchor: "how-it-runs"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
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
        label: "替代方案",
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
            text: "Morphic 是一款开源的 AI 答案引擎，会搜索网页并在生成式界面中给出带引用的回答。"
          },
          {
            type: "plain-terms",
            text: "你提出问题，Morphic 搜索并阅读网页，用你选择的模型和搜索提供方写出带来源的回答。"
          }
        ],
        items: [
          "提供 Quick 和 Adaptive 两种搜索模式：快速回答，或更深入的多步骤研究。",
          "模型选择器中列出 OpenAI、Anthropic、Google、Ollama、Vercel AI Gateway 和兼容 OpenAI 的提供方的模型。",
          "可通过 Tavily、SearXNG、Brave 或 Exa 搜索；Docker Compose 已包含 SearXNG，因此不需要搜索 API 密钥。",
          "聊天记录存放在 PostgreSQL 中，提供分享链接、文件上传、内置账号或 Supabase 登录，以及访客模式。",
          "1.12.1 版本于 2026年12月31日发布。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未做实机测试。依据 2027年1月1日查阅的官网、文档和仓库。"
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Morphic",
        content: [
          "**克隆仓库，把 `.env.local.example` 复制为 `.env.local`，设置一个 AI 提供方密钥（或 Ollama 地址），然后运行 `docker compose up -d`；应用会在 `http://localhost:3000` 打开。**"
        ],
        columns: [
          "项目",
          "链接"
        ],
        rows: [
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
        note: "快速开始需要带 Docker 的终端。至少需要一个 AI 提供方密钥；使用本地模型时，改为设置 `OLLAMA_BASE_URL`。Docker Compose 也会启动搜索部分，因此不需要单独的搜索 API 密钥。chat.morphic.sh 上的托管版无需安装。"
      },
      atAGlance: {
        id: "at-a-glance",
        title: "一览",
        columns: [
          "属性",
          "Morphic"
        ],
        rows: [
          {
            "属性": "版本",
            Morphic: "1.12.1（2026年12月31日发布）"
          },
          {
            "属性": "最近更新",
            Morphic: "2026年12月31日（发布 1.12.1）"
          },
          {
            "属性": "许可证",
            Morphic: "Apache-2.0"
          },
          {
            "属性": "平台",
            Morphic: "Docker 或 Vercel 自托管；托管版网页应用"
          },
          {
            "属性": "AI 模型",
            Morphic: "OpenAI、Anthropic、Google、Ollama 等"
          },
          {
            "属性": "搜索",
            Morphic: "Tavily、SearXNG、Brave、Exa"
          },
          {
            "属性": "价格",
            Morphic: "自托管免费"
          },
          {
            "属性": "维护方",
            Morphic: "开源项目（miurla）；托管版由 Shironel 运营"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "Morphic 能做什么",
        content: [
          "**Morphic 用一段由网页搜索结果写成的、带引用的回答来回答问题，而不是给出一串链接。**README 描述了有依据的带引用回答，以及生成式界面：它根据流式传输的 JSON 规范渲染带来源署名的图片、网格和标题等丰富组件。",
          "据官网，Quick 模式给出快速回答，Adaptive 模式进行更深入的多步骤研究。",
          "搜索通过 Tavily、SearXNG、Brave 或 Exa 进行。智能体也会自己阅读网页；据隐私文档，网页从你的服务器抓取，PDF 和用 JavaScript 渲染的页面则可能经过提取服务。",
          "聊天记录存放在 PostgreSQL 中，结果可通过唯一网址分享，可以上传文件，登录使用内置的 Better Auth 账号或 Supabase。访客模式允许匿名使用。 依据 [Docker 指南](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)，只有接入 R2 或兼容 S3 的存储后才能上传文件。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何用 Docker 安装 Morphic",
        content: [
          "**顺序依据 README 和 Docker 指南。**"
        ],
        numberedItems: [
          "安装 Docker，然后克隆仓库：`git clone https://github.com/miurla/morphic.git`。",
          "在 `morphic` 目录中把 `.env.local.example` 复制为 `.env.local`。",
          "在 `.env.local` 中至少填一个 AI 服务商密钥；使用本地模型则填 `OLLAMA_BASE_URL`。",
          "运行 `docker compose up -d`。",
          "打开 `http://localhost:3000`，在选择器中挑选模型。",
          "多人使用时，在 `.env.local` 中设置 `AUTH_PROVIDER=better-auth` 和 `BETTER_AUTH_SECRET`，再运行一次 `docker compose up -d`。"
        ]
      },
      details: {
        id: "how-it-runs",
        title: "Morphic 如何运行，哪些数据会离开你的服务器",
        content: [
          "**Docker Compose 会启动四个服务：PostgreSQL、Redis、SearXNG 和 Morphic。**模型和搜索的设置在 `.env.local` 中。"
        ],
        columns: [
          "设置",
          "用途"
        ],
        rows: [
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
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**Morphic 不自带模型，需连接你自己运行或购买的模型。**"
        ],
        items: [
          "**Ollama。** 设置 `OLLAMA_BASE_URL`，已安装的模型会出现在选择器中。",
          "**兼容 OpenAI 的服务器。** 可作为服务商接入，因此能使用自己运行的本地端点。",
          "**必须支持工具调用。** [配置指南](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md)指出研究智能体依赖它，请选择支持的模型。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**快速查询。** 用 Quick 模式获得简短的带引用回答。",
          "**深入研究。** 用 Adaptive 模式做多步研究。",
          "**分享结果。** 通过回答的专属网址分享。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**选了不支持工具调用的模型。** 研究智能体需要它。",
          "**把默认配置直接开放给他人。** [Docker 指南](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)说明匿名模式下所有人共用一个用户 ID，仅面向个人单用户本地使用。",
          "**保留数据库默认登录。** Compose 文件以 `morphic` 作为 PostgreSQL 用户名和密码，并对外映射 PostgreSQL、Redis 和 SearXNG 端口；在可被访问的主机上请改密码并用防火墙保护端口。",
          "**指望预构建镜像支持 Supabase 登录。** 需要从源码构建。",
          "**用 `docker compose down -v` 重启。** 它会删除数据库数据。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "隐私与限制",
        content: [
          "**依据开发者的隐私文档，自托管的 Morphic 不会向 Morphic 项目上报任何内容，只连接你配置的服务和它读取的网站。**"
        ],
        items: [
          "AI 提供方会收到完整的提示词，包括对话历史、搜索结果和附件；使用 Ollama 或你自己运行的其他端点时，这些内容留在你的硬件上。",
          "搜索提供方会收到智能体生成的查询。SearXNG 会把查询保留在你自己的服务器上，但随后会去查询上游搜索引擎。",
          "智能体阅读的网页由你的服务器抓取，因此这些网站能看到它的 IP 地址；PDF 和 JavaScript 页面可能经过 Jina 或 Tavily Extract 等提取服务。",
          "默认情况下，被引用来源的图标通过 Google 的图标服务获取（可设为 `off`），并且除非设置 `MORPHIC_UPDATE_CHECK_DISABLED=true`，否则每 24 小时做一次 GitHub 版本检查。",
          "据隐私文档，PostHog、Langfuse 和 Vercel Analytics 在自托管实例中默认关闭。",
          "chat.morphic.sh 上的托管版由东京的公司 Shironel 运营。其隐私政策称会收集账号信息、查询和技术数据，可能使用 Cookie，并可能与服务提供商共享信息。",
          "在把 Morphic 用于敏感问题之前，请确认你选择的模型和搜索提供方会如何处理查询。",
          "访问者的浏览器直接从来源服务器加载结果图片，打开视频结果会加载 YouTube 嵌入播放器；隐私文档称目前没有设置可以关闭。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphic 与替代方案对比",
        content: [
          "以下工具同样用网页搜索、本地模型或两者结合来回答问题。"
        ],
        columns: [
          "工具",
          "适合场景",
          "价格"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "可以只用本地模型运行 Morphic 吗？",
            a: "可以，据开发者的隐私文档。设置 `OLLAMA_BASE_URL` 代替托管提供方密钥，使用内置的 SearXNG 搜索和 Docker 中的 PostgreSQL、Redis 容器，并关闭版本检查。智能体阅读的网页仍从其原站抓取，SearXNG 仍会查询上游搜索引擎。"
          },
          {
            q: "有托管版吗？由谁运营？",
            a: "有，在 chat.morphic.sh。其使用条款写明运营方是 Shironel，一家东京的公司，以 Morphic 为服务名称，适用日本法律。网站未公布价格，注册前请自行查看。"
          },
          {
            q: "开始使用需要什么？",
            a: "需要 Docker，以及至少一个 AI 提供方密钥或一个 Ollama 地址。据 README，Docker Compose 会启动 PostgreSQL、Redis、SearXNG 和 Morphic，并且因为已包含 SearXNG，不需要额外的搜索 API 密钥。"
          },
          {
            q: "它能搜索我自己的文档吗？",
            a: "README 描述的是带引用的网页搜索和文件上传，没有提到对你自己的文档集合做搜索。如果需要同时覆盖你自己文件的研究，可对比 Local Deep Research。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: [
          "Morphic 适合想在自己的服务器上运行带引用的 Perplexity 式答案引擎、并能使用 Docker 和 env 文件的开发者、家庭实验室用户和小型团队。",
          "需要留意：默认配置会把提示词发送给你所配置的 AI 提供方；完全本地的配置需要 Ollama，加上本身也会查询其他搜索引擎的内置 SearXNG；README 没有记载对你自己文件的搜索；开发者的隐私文档列出了若干在你关闭之前一直开启的对外连接。"
        ]
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Morphic](https://www.morphic.sh) — 项目官网。",
          "[README](https://github.com/miurla/morphic) — 功能与 Docker 部署。",
          "[隐私与遥测](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — 对外连接与默认设置。",
          "[配置](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — 提供方、Ollama、SearXNG。",
          "[使用条款](https://www.morphic.sh/legal/terms) — 运营方与适用法律。",
          "[隐私政策](https://www.morphic.sh/legal/privacy) — 托管版的数据处理。",
          "[Releases](https://github.com/miurla/morphic/releases) — 1.12.1 版。",
          "[Docker 指南](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — 服务组成、匿名模式与文件上传。",
          "[Compose 文件](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — 默认端口与数据库登录。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Vane 评测](/zh/power-local-llm/vane-review) — 面向本地或云端模型的自托管答案引擎。",
          "[SearXNG 评测](/zh/power-local-llm/searxng-review) — Morphic 内置的元搜索引擎。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-pt.webp",
    title: "Morphic Análise: busca com IA auto-hospedada com SearXNG",
    seoTitle: "Morphic Análise: busca com IA auto-hospedada com SearXNG",
    intro: "O Morphic é um mecanismo de respostas com IA de código aberto: você faz uma pergunta, ele pesquisa na web e redige uma resposta com fontes em uma interface generativa. Você pode hospedá-lo com Docker, escolher o modelo e o provedor de busca e executá-lo com o Ollama e a instância SearXNG incluída. Esta análise cobre a instalação, o que sai da sua rede e com o que comparar.",
    metaDescription: "O Morphic redige respostas com fontes no seu servidor. O Docker Compose inclui o SearXNG, sem chave de API de busca. Instalação, Ollama e dados.",
    twitterDescription: "Análise do Morphic: respostas de IA com fontes no seu servidor, SearXNG incluído na configuração Docker, suporte ao Ollama e fluxos de dados.",
    audience: "Desenvolvedores, usuários de homelab e pequenas equipes que querem uma busca com IA e citações no próprio servidor e sabem usar Docker.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "análise morphic",
      "morphic busca ia auto-hospedada",
      "alternativa perplexity auto-hospedada",
      "morphic ollama searxng",
      "mecanismo de respostas ia código aberto"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**A configuração Docker do Morphic já traz sua própria busca SearXNG, então você pode hospedar respostas de IA com fontes sem uma chave de API de busca separada.** Você adiciona uma chave de um provedor de IA ou um endereço do Ollama; o README cita OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway e provedores compatíveis com OpenAI.",
    quickAnswerTop: {
      pt: {
        question: "É preciso uma chave de API de busca para hospedar o Morphic?",
        answer: "Não com o Docker Compose. Segundo o [README](https://github.com/miurla/morphic), ele inicia PostgreSQL, Redis, SearXNG e Morphic, sem exigir chave de API de busca adicional. Ainda é preciso informar uma chave de um provedor de IA, ou um endereço do Ollama para um modelo no seu hardware.",
        bullets: [
          "Licença Apache-2.0, gratuito para hospedar; há uma versão hospedada em chat.morphic.sh.",
          "Com o Ollama o prompt fica no seu hardware; as consultas de busca ainda chegam aos mecanismos consultados pelo SearXNG.",
          "Segundo o autor, uma instância própria não envia nada ao projeto Morphic."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Obter o Morphic",
        anchor: "get-it"
      },
      {
        label: "Visão geral",
        anchor: "at-a-glance"
      },
      {
        label: "O que ele faz",
        anchor: "what-is-morphic"
      },
      {
        label: "Como instalar o Morphic com Docker",
        anchor: "setup"
      },
      {
        label: "Como funciona",
        anchor: "how-it-runs"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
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
        label: "Perguntas frequentes",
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
            text: "O Morphic é um mecanismo de respostas com IA de código aberto que pesquisa na web e escreve respostas com citações em uma interface generativa."
          },
          {
            type: "plain-terms",
            text: "Você faz uma pergunta, o Morphic pesquisa e lê páginas e escreve uma resposta com as fontes, usando o modelo e o provedor de busca que você escolher."
          }
        ],
        items: [
          "Oferece os modos de busca Quick e Adaptive: respostas rápidas ou pesquisa mais profunda em várias etapas.",
          "Lista modelos da OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway e provedores compatíveis com OpenAI em um seletor de modelos.",
          "Pesquisa com Tavily, SearXNG, Brave ou Exa; o Docker Compose inclui o SearXNG, então não é preciso uma chave de API de busca.",
          "Guarda o histórico de conversas no PostgreSQL e oferece links de compartilhamento, envio de arquivos, contas integradas ou login com Supabase e um modo visitante.",
          "A versão 1.12.1 foi lançada em 31 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática pelo PromptQuorum. Com base no site, na documentação e no repositório, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obter o Morphic",
        content: [
          "**Clone o repositório, copie `.env.local.example` para `.env.local`, informe uma chave de provedor de IA (ou um endereço do Ollama) e execute `docker compose up -d`; o app abre em `http://localhost:3000`.**"
        ],
        columns: [
          "Item",
          "Link"
        ],
        rows: [
          {
            Item: "Site",
            Link: "[morphic.sh](https://www.morphic.sh)"
          },
          {
            Item: "App hospedado",
            Link: "[chat.morphic.sh](https://chat.morphic.sh)"
          },
          {
            Item: "Código-fonte",
            Link: "[Morphic no GitHub](https://github.com/miurla/morphic)"
          },
          {
            Item: "Guia do Docker",
            Link: "[Guia do Docker no GitHub](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)"
          },
          {
            Item: "Documento de privacidade",
            Link: "[Documento de privacidade e telemetria](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md)"
          },
          {
            Item: "Termos de uso",
            Link: "[Termos de uso do Morphic](https://www.morphic.sh/legal/terms)"
          }
        ],
        note: "Para o início rápido é preciso um terminal com Docker. É necessária ao menos uma chave de provedor de IA; para modelos locais, defina `OLLAMA_BASE_URL` no lugar. O Docker Compose também inicia a parte de busca, então não é preciso uma chave de API de busca separada. A versão hospedada em chat.morphic.sh não exige instalação."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "Visão geral",
        columns: [
          "Atributo",
          "Morphic"
        ],
        rows: [
          {
            Atributo: "Versão",
            Morphic: "1.12.1 (lançada em 31 de dezembro de 2026)"
          },
          {
            Atributo: "Última atualização",
            Morphic: "31 de dezembro de 2026 (versão 1.12.1)"
          },
          {
            Atributo: "Licença",
            Morphic: "Apache-2.0"
          },
          {
            Atributo: "Plataforma",
            Morphic: "Auto-hospedado com Docker ou Vercel; app web hospedado"
          },
          {
            Atributo: "Modelos de IA",
            Morphic: "OpenAI, Anthropic, Google, Ollama e outros"
          },
          {
            Atributo: "Busca",
            Morphic: "Tavily, SearXNG, Brave, Exa"
          },
          {
            Atributo: "Preço",
            Morphic: "Grátis para auto-hospedar"
          },
          {
            Atributo: "Mantenedor",
            Morphic: "Projeto de código aberto (miurla); app hospedado da Shironel"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "O que o Morphic faz",
        content: [
          "**O Morphic responde a uma pergunta com uma resposta escrita e citada, montada a partir de resultados de busca na web, em vez de uma lista de links.** O README descreve respostas fundamentadas com citações e uma interface generativa que exibe componentes ricos, como imagens com crédito da fonte, grades e títulos, a partir de uma especificação JSON transmitida em streaming.",
          "Segundo o site, o modo Quick dá respostas rápidas e o modo Adaptive faz uma pesquisa mais profunda em várias etapas.",
          "A busca é feita com Tavily, SearXNG, Brave ou Exa. O agente também lê páginas por conta própria; o documento de privacidade diz que as páginas são buscadas a partir do seu servidor ou, no caso de PDFs e páginas renderizadas com JavaScript, por um serviço de extração.",
          "O histórico de conversas fica no PostgreSQL, os resultados podem ser compartilhados por URLs únicas, é possível enviar arquivos e o login usa contas integradas do Better Auth ou o Supabase. Um modo visitante permite uso anônimo. Segundo o [guia do Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md), o envio de arquivos só funciona depois de conectar um armazenamento R2 ou compatível com S3."
        ]
      },
      setup: {
        id: "setup",
        title: "Como instalar o Morphic com Docker",
        content: [
          "**A ordem segue o README e o guia do Docker.**"
        ],
        numberedItems: [
          "Instale o Docker e clone o repositório: `git clone https://github.com/miurla/morphic.git`.",
          "Na pasta `morphic`, copie `.env.local.example` para `.env.local`.",
          "Informe ao menos uma chave de provedor de IA em `.env.local`, ou `OLLAMA_BASE_URL` para modelos locais.",
          "Execute `docker compose up -d`.",
          "Abra `http://localhost:3000` e escolha um modelo no seletor.",
          "Para vários usuários, defina `AUTH_PROVIDER=better-auth` e um `BETTER_AUTH_SECRET` em `.env.local` e execute `docker compose up -d` de novo."
        ]
      },
      details: {
        id: "how-it-runs",
        title: "Como o Morphic funciona e o que sai do seu servidor",
        content: [
          "**O Docker Compose inicia quatro serviços: PostgreSQL, Redis, SearXNG e Morphic.** As configurações de modelo e busca ficam em `.env.local`."
        ],
        columns: [
          "Ajuste",
          "Finalidade"
        ],
        rows: [
          {
            Ajuste: "Morphic",
            Finalidade: "App web na porta 3000"
          },
          {
            Ajuste: "PostgreSQL",
            Finalidade: "Histórico de conversas e contas"
          },
          {
            Ajuste: "Redis",
            Finalidade: "Resultados em cache e limites de uso"
          },
          {
            Ajuste: "SearXNG",
            Finalidade: "Busca incluída; consulta outros mecanismos"
          },
          {
            Ajuste: "Provedor de IA",
            Finalidade: "OpenAI, Anthropic, Google, gateway, compatíveis"
          },
          {
            Ajuste: "`OLLAMA_BASE_URL`",
            Finalidade: "Modelos locais aparecem no seletor"
          },
          {
            Ajuste: "`MORPHIC_UPDATE_CHECK_DISABLED`",
            Finalidade: "`true` interrompe a verificação de versão"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**O Morphic não inclui modelo; ele se conecta ao que você executa ou contrata.**"
        ],
        items: [
          "**Ollama.** Defina `OLLAMA_BASE_URL`; os modelos instalados aparecem no seletor.",
          "**Servidores compatíveis com OpenAI.** São aceitos como provedor, então um endpoint local seu pode ser usado.",
          "**Chamada de ferramentas é obrigatória.** O [guia de configuração](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) diz que os agentes de pesquisa dependem dela; escolha um modelo com suporte."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Consulta rápida.** O modo Quick dá uma resposta curta com fontes.",
          "**Pesquisa aprofundada.** O modo Adaptive pesquisa em várias etapas.",
          "**Repassar um resultado.** Compartilhe uma resposta pela URL própria dela."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Escolher um modelo sem chamada de ferramentas.** Os agentes de pesquisa precisam dela.",
          "**Abrir a configuração padrão para outras pessoas.** Segundo o [guia do Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md), o modo anônimo compartilha um único usuário e é voltado ao uso local pessoal.",
          "**Manter o login padrão do banco.** O arquivo Compose usa `morphic` como usuário e senha do PostgreSQL e publica portas de PostgreSQL, Redis e SearXNG; troque a senha e proteja as portas com firewall em uma máquina acessível.",
          "**Esperar login com Supabase na imagem pronta.** É preciso compilar a partir do código.",
          "**Reiniciar com `docker compose down -v`.** Isso apaga os dados do banco."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Privacidade e limites",
        content: [
          "**Segundo o documento de privacidade do autor, uma instância própria do Morphic não envia nada ao projeto Morphic; ela contata os serviços que você configurar e os sites que lê.**"
        ],
        items: [
          "O provedor de IA recebe o prompt completo, com o histórico da conversa, os resultados de busca e os anexos; com Ollama ou outro endpoint que você mesmo rode, isso fica no seu hardware.",
          "O provedor de busca recebe a consulta gerada pelo agente. O SearXNG a mantém no seu próprio servidor, mas depois consulta mecanismos de busca externos.",
          "As páginas que o agente lê são buscadas a partir do seu servidor, então esses sites veem o endereço IP dele; PDFs e páginas com JavaScript podem passar por um serviço de extração como Jina ou Tavily Extract.",
          "Por padrão, os favicons das fontes citadas são obtidos pelo serviço de favicons do Google (pode ser definido como `off`), e uma verificação de versão no GitHub roda uma vez a cada 24 horas, a menos que `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "PostHog, Langfuse e Vercel Analytics vêm desativados por padrão em uma instância auto-hospedada, segundo o documento de privacidade.",
          "O app hospedado em chat.morphic.sh é operado pela Shironel, uma empresa de Tóquio. Sua política de privacidade diz que coleta dados da conta, consultas e dados técnicos, pode usar cookies e pode compartilhar informações com prestadores de serviços.",
          "Verifique o que os provedores de modelo e de busca que você escolher fazem com as consultas antes de usar o Morphic para perguntas sensíveis.",
          "O navegador do visitante carrega as imagens dos resultados direto dos servidores de origem, e abrir um vídeo carrega um player do YouTube; segundo o documento de privacidade, nenhuma configuração desativa isso."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphic e alternativas",
        content: [
          "Estas também respondem perguntas com busca na web, modelos locais ou ambos."
        ],
        columns: [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        rows: [
          {
            Ferramenta: "Morphic",
            "Escolha se": "Você quer respostas citadas, interface generativa e instalação com Docker",
            "Preço": "Grátis, código aberto"
          },
          {
            Ferramenta: "[Vane](/pt/power-local-llm/vane-review)",
            "Escolha se": "Você quer um mecanismo de respostas auto-hospedado com modelos locais ou na nuvem",
            "Preço": "Grátis, código aberto"
          },
          {
            Ferramenta: "[Farfalle](/pt/power-local-llm/farfalle-review)",
            "Escolha se": "Você quer uma busca estilo Perplexity que rode com modelos locais",
            "Preço": "Grátis, código aberto"
          },
          {
            Ferramenta: "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
            "Escolha se": "Você quer pesquisa citada em várias etapas, também sobre seus arquivos",
            "Preço": "Grátis, código aberto"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Posso usar o Morphic só com modelos locais?",
            a: "Sim, segundo o documento de privacidade do autor. Defina `OLLAMA_BASE_URL` no lugar de uma chave de provedor hospedado, use a busca SearXNG incluída e os contêineres Docker de PostgreSQL e Redis, e desative a verificação de versão. As páginas que o agente lê continuam sendo buscadas nos sites de origem, e o SearXNG continua consultando mecanismos de busca externos."
          },
          {
            q: "Existe uma versão hospedada e quem a opera?",
            a: "Sim, em chat.morphic.sh. Os termos de uso citam a Shironel, uma empresa de Tóquio que opera sob o nome de serviço Morphic, e são regidos pela lei japonesa. Nenhum preço é publicado; confira o site antes de se cadastrar."
          },
          {
            q: "O que preciso para começar?",
            a: "Docker e ao menos uma chave de provedor de IA, ou um endereço do Ollama. Segundo o README, o Docker Compose inicia PostgreSQL, Redis, SearXNG e Morphic, e não é preciso outra chave de API de busca porque o SearXNG está incluído."
          },
          {
            q: "Ele pesquisa nos meus próprios documentos?",
            a: "O README descreve busca na web com respostas citadas e envio de arquivos, mas não uma busca na sua própria coleção de documentos. Para pesquisa que também cubra seus arquivos, compare com o Local Deep Research."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: [
          "O Morphic serve a desenvolvedores, usuários de homelab e pequenas equipes que querem um mecanismo de respostas estilo Perplexity com citações no próprio servidor e se viram bem com Docker e um arquivo env.",
          "As ressalvas: a instalação padrão envia prompts ao provedor de IA que você configurar, uma instalação totalmente local exige Ollama mais um SearXNG incluído que ele próprio consulta outros mecanismos, o README não documenta busca nos seus próprios arquivos, e o documento de privacidade do autor lista várias conexões de saída que ficam ativas até você desativá-las."
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Morphic](https://www.morphic.sh) — site do projeto.",
          "[README](https://github.com/miurla/morphic) — recursos e instalação com Docker.",
          "[Privacidade e telemetria](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — conexões de saída e valores padrão.",
          "[Configuração](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — provedores, Ollama, SearXNG.",
          "[Termos de uso](https://www.morphic.sh/legal/terms) — operador e lei aplicável.",
          "[Política de privacidade](https://www.morphic.sh/legal/privacy) — tratamento de dados do app hospedado.",
          "[Releases](https://github.com/miurla/morphic/releases) — versão 1.12.1.",
          "[Guia do Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — serviços, modo anônimo e envio de arquivos.",
          "[Arquivo Compose](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — portas e login padrão."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Vane](/pt/power-local-llm/vane-review) — um mecanismo de respostas auto-hospedado para modelos locais ou na nuvem.",
          "[Análise do SearXNG](/pt/power-local-llm/searxng-review) — o metabuscador que o Morphic inclui.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-ar.webp",
    title: "مراجعة Morphic: بحث بالذكاء الاصطناعي مع SearXNG مدمج",
    seoTitle: "مراجعة Morphic: بحث بالذكاء الاصطناعي مع SearXNG مدمج",
    intro: "Morphic محرك إجابات بالذكاء الاصطناعي مفتوح المصدر: تطرح سؤالاً فيبحث في الويب ويكتب إجابة موثّقة بالمصادر في واجهة توليدية. يمكنك استضافته ذاتياً عبر Docker واختيار النموذج ومزود البحث وتشغيله مع Ollama ومحرك SearXNG المرفق. تغطي هذه المراجعة التثبيت وما يغادر شبكتك وما يمكن مقارنته به.",
    metaDescription: "يكتب Morphic إجابات موثّقة بالمصادر على خادمك. يتضمن Docker Compose محرك SearXNG فلا يلزم مفتاح API للبحث. الإعداد وOllama ومسار البيانات.",
    twitterDescription: "مراجعة Morphic: إجابات موثّقة على خادمك، مع SearXNG مدمج في إعداد Docker ودعم Ollama ومسارات البيانات التي ينبغي فحصها.",
    audience: "المطوّرون ومستخدمو المختبرات المنزلية والفرق الصغيرة الذين يريدون بحثًا بالذكاء الاصطناعي مع مصادر على خادمهم الخاص ويستطيعون تشغيل Docker.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "مراجعة morphic",
      "morphic بحث ذكاء اصطناعي استضافة ذاتية",
      "بديل perplexity استضافة ذاتية",
      "morphic ollama searxng",
      "محرك إجابات ذكاء اصطناعي مفتوح المصدر"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يأتي إعداد Docker الخاص بـ Morphic مع بحث SearXNG خاص به، فتستضيف إجابات ذكاء اصطناعي موثّقة دون مفتاح API منفصل للبحث.** تضيف مفتاح أحد مزودي الذكاء الاصطناعي أو عنوان Ollama؛ ويذكر README: OpenAI وAnthropic وGoogle وOllama وVercel AI Gateway والمزودين المتوافقين مع OpenAI.",
    quickAnswerTop: {
      ar: {
        question: "هل تحتاج إلى مفتاح API للبحث لاستضافة Morphic ذاتياً؟",
        answer: "لا مع Docker Compose. وفق [ملف README](https://github.com/miurla/morphic) يشغّل PostgreSQL وRedis وSearXNG وMorphic دون الحاجة إلى مفتاح API إضافي للبحث. ويلزمك مع ذلك مفتاح أحد مزودي الذكاء الاصطناعي، أو عنوان Ollama لنموذج على جهازك.",
        bullets: [
          "رخصة Apache-2.0 والاستضافة الذاتية مجانية؛ وتوجد نسخة مستضافة على chat.morphic.sh.",
          "مع Ollama تبقى المطالبة على جهازك، لكن استعلامات البحث تصل إلى المحركات التي يسألها SearXNG.",
          "يقول المطوّر إن النسخة المستضافة ذاتياً لا ترسل شيئاً إلى مشروع Morphic."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "الحصول على Morphic",
        anchor: "get-it"
      },
      {
        label: "لمحة سريعة",
        anchor: "at-a-glance"
      },
      {
        label: "ما الذي يفعله",
        anchor: "what-is-morphic"
      },
      {
        label: "كيفية إعداد Morphic عبر Docker",
        anchor: "setup"
      },
      {
        label: "طريقة العمل",
        anchor: "how-it-runs"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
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
            text: "Morphic محرك إجابات بالذكاء الاصطناعي مفتوح المصدر يبحث في الويب ويكتب إجابات موثّقة بالمصادر في واجهة توليدية."
          },
          {
            type: "plain-terms",
            text: "تطرح سؤالًا، فيبحث Morphic ويقرأ الصفحات ويكتب إجابة مع مصادرها، بالنموذج ومزوّد البحث اللذين تختارهما."
          }
        ],
        items: [
          "يوفّر وضعي بحث هما Quick وAdaptive: إجابات سريعة أو بحث أعمق متعدد الخطوات.",
          "يعرض في محدد النماذج نماذج من OpenAI وAnthropic وGoogle وOllama وVercel AI Gateway ومزوّدين متوافقين مع OpenAI.",
          "يبحث عبر Tavily أو SearXNG أو Brave أو Exa؛ ويتضمن Docker Compose أداة SearXNG، فلا حاجة إلى مفتاح واجهة برمجية للبحث.",
          "يخزّن سجل المحادثات في PostgreSQL، ويوفّر روابط مشاركة ورفع ملفات وحسابات مدمجة أو تسجيل دخول عبر Supabase ووضع الزائر.",
          "صدر الإصدار 1.12.1 في 31 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum الأداة عملياً. بالاستناد إلى الموقع والتوثيق والمستودع كما قرئت في 1 يناير 2027."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول على Morphic",
        content: [
          "**استنسخ المستودع وانسخ `.env.local.example` إلى `.env.local`، وأدخل مفتاح مزوّد ذكاء اصطناعي (أو عنوان Ollama) ثم شغّل `docker compose up -d`؛ يُفتح التطبيق على `http://localhost:3000`.**"
        ],
        columns: [
          "العنصر",
          "الرابط"
        ],
        rows: [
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
        note: "يلزم طرفية مع Docker للبدء السريع. ويلزم مفتاح مزوّد ذكاء اصطناعي واحد على الأقل؛ وللنماذج المحلية اضبط `OLLAMA_BASE_URL` بدلًا منه. ويشغّل Docker Compose جانب البحث أيضًا، فلا حاجة إلى مفتاح واجهة برمجية للبحث منفصل. والنسخة المستضافة على chat.morphic.sh لا تحتاج إلى تثبيت."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "لمحة سريعة",
        columns: [
          "السمة",
          "Morphic"
        ],
        rows: [
          {
            "السمة": "الإصدار",
            Morphic: "1.12.1 (صدر في 31 ديسمبر 2026)"
          },
          {
            "السمة": "آخر تحديث",
            Morphic: "31 ديسمبر 2026 (إصدار 1.12.1)"
          },
          {
            "السمة": "الرخصة",
            Morphic: "Apache-2.0"
          },
          {
            "السمة": "المنصة",
            Morphic: "استضافة ذاتية بـ Docker أو Vercel؛ تطبيق ويب مستضاف"
          },
          {
            "السمة": "نماذج الذكاء الاصطناعي",
            Morphic: "OpenAI وAnthropic وGoogle وOllama وغيرها"
          },
          {
            "السمة": "البحث",
            Morphic: "Tavily وSearXNG وBrave وExa"
          },
          {
            "السمة": "السعر",
            Morphic: "الاستضافة الذاتية مجانية"
          },
          {
            "السمة": "الجهة المطوّرة",
            Morphic: "مشروع مفتوح المصدر (miurla)؛ التطبيق المستضاف من Shironel"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "ما الذي يفعله Morphic",
        content: [
          "**يجيب Morphic عن السؤال بإجابة مكتوبة وموثّقة بالمصادر مبنية على نتائج بحث الويب، بدلًا من قائمة روابط.** ويصف README إجابات مستندة إلى مصادر موثّقة وواجهة توليدية تعرض مكوّنات غنية، مثل صور منسوبة إلى مصدرها وشبكات وعناوين، انطلاقًا من مواصفات JSON تُبثّ تدريجيًا.",
          "بحسب الموقع، يقدّم وضع Quick إجابات سريعة، ويجري وضع Adaptive بحثًا أعمق متعدد الخطوات.",
          "يجري البحث عبر Tavily أو SearXNG أو Brave أو Exa. ويقرأ الوكيل الصفحات بنفسه أيضًا؛ وتقول وثيقة الخصوصية إن الصفحات تُجلب من خادمك، أو عبر خدمة استخراج في حالة ملفات PDF والصفحات المعروضة بـ JavaScript.",
          "يُخزَّن سجل المحادثات في PostgreSQL، ويمكن مشاركة النتائج بعناوين فريدة، ورفع الملفات، ويستخدم تسجيل الدخول حسابات Better Auth المدمجة أو Supabase. ويتيح وضع الزائر الاستخدام المجهول. وفق [دليل Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) لا يعمل رفع الملفات إلا بعد ربط تخزين R2 أو تخزين متوافق مع S3."
        ]
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Morphic عبر Docker",
        content: [
          "**يتبع الترتيب ملف README ودليل Docker.**"
        ],
        numberedItems: [
          "ثبّت Docker ثم استنسخ المستودع: `git clone https://github.com/miurla/morphic.git`.",
          "داخل مجلد `morphic` انسخ `.env.local.example` إلى `.env.local`.",
          "ضع مفتاح مزود ذكاء اصطناعي واحداً على الأقل في `.env.local`، أو `OLLAMA_BASE_URL` للنماذج المحلية.",
          "نفّذ `docker compose up -d`.",
          "افتح `http://localhost:3000` واختر نموذجاً من قائمة الاختيار.",
          "لأكثر من مستخدم اضبط `AUTH_PROVIDER=better-auth` و`BETTER_AUTH_SECRET` في `.env.local` ثم نفّذ `docker compose up -d` مجدداً."
        ]
      },
      details: {
        id: "how-it-runs",
        title: "كيف يعمل Morphic وما الذي يغادر خادمك",
        content: [
          "**يشغّل Docker Compose أربع خدمات: PostgreSQL وRedis وSearXNG وMorphic.** وتوجد إعدادات النموذج والبحث في `.env.local`."
        ],
        columns: [
          "الإعداد",
          "الغرض"
        ],
        rows: [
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
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**لا يأتي Morphic بنموذج، بل يتصل بنموذج تشغّله أو تستأجره.**"
        ],
        items: [
          "**Ollama.** اضبط `OLLAMA_BASE_URL` فتظهر النماذج المثبتة في قائمة الاختيار.",
          "**الخوادم المتوافقة مع OpenAI.** مدعومة كمزود، فيمكن استخدام نقطة وصول محلية تديرها بنفسك.",
          "**دعم استدعاء الأدوات إلزامي.** يذكر [دليل الإعداد](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) أن وكلاء البحث يعتمدون عليه، فاختر نموذجاً يدعمه."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**بحث سريع.** يعطي وضع Quick إجابة قصيرة موثّقة.",
          "**بحث أعمق.** يجري وضع Adaptive بحثاً متعدد الخطوات.",
          "**مشاركة النتيجة.** شارك الإجابة عبر رابطها الخاص."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**اختيار نموذج لا يدعم استدعاء الأدوات.** وكلاء البحث يحتاجون إليه.",
          "**إتاحة الإعداد الافتراضي للآخرين.** وفق [دليل Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) يتشارك الوضع المجهول معرّف مستخدم واحداً وهو مخصص للاستخدام المحلي الشخصي لفرد واحد.",
          "**الإبقاء على بيانات دخول قاعدة البيانات الافتراضية.** يستخدم ملف Compose الاسم `morphic` مستخدماً وكلمة مرور لـ PostgreSQL وينشر منافذ PostgreSQL وRedis وSearXNG؛ غيّر كلمة المرور واحمِ المنافذ بجدار ناري على الأجهزة التي يمكن الوصول إليها.",
          "**توقع تسجيل دخول Supabase من الصورة الجاهزة.** يتطلب البناء من المصدر.",
          "**إعادة التشغيل بـ `docker compose down -v`.** هذا الأمر يحذف بيانات قاعدة البيانات."
        ]
      },
      privacy: {
        id: "privacy",
        title: "الخصوصية والقيود",
        content: [
          "**وفق وثيقة الخصوصية للمطوّر لا ترسل نسخة Morphic المستضافة ذاتياً شيئاً إلى مشروع Morphic، بل تتصل بالخدمات التي تضبطها وبالمواقع التي تقرؤها.**"
        ],
        items: [
          "يتلقى مزوّد الذكاء الاصطناعي الموجّه كاملًا، بما في ذلك سجل المحادثة ونتائج البحث والمرفقات؛ ومع Ollama أو نقطة اتصال أخرى تشغّلها بنفسك يبقى ذلك على عتادك.",
          "يتلقى مزوّد البحث الاستعلام الذي يولّده الوكيل. ويُبقيه SearXNG على خادمك، لكنه يستعلم بعد ذلك محركات بحث أخرى.",
          "تُجلب الصفحات التي يقرأها الوكيل من خادمك، فترى تلك المواقع عنوان IP الخاص به؛ وقد تمر ملفات PDF وصفحات JavaScript عبر خدمة استخراج مثل Jina أو Tavily Extract.",
          "افتراضيًا تُجلب أيقونات المصادر المقتبسة عبر خدمة أيقونات Google (ويمكن ضبطها على `off`)، ويجري فحص إصدارات على GitHub مرة كل 24 ساعة ما لم يُضبط `MORPHIC_UPDATE_CHECK_DISABLED=true`.",
          "بحسب وثيقة الخصوصية، تكون PostHog وLangfuse وVercel Analytics معطّلة افتراضيًا في النسخة المستضافة ذاتيًا.",
          "يديرها التطبيق المستضاف على chat.morphic.sh شركة Shironel في طوكيو. وتقول سياسة خصوصيتها إنها تجمع بيانات الحساب والاستعلامات والبيانات التقنية، وقد تستخدم ملفات تعريف الارتباط، وقد تشارك المعلومات مع مزوّدي الخدمات.",
          "تحقق مما يفعله مزوّدا النموذج والبحث اللذان تختارهما بالاستعلامات قبل استخدام Morphic في أسئلة حساسة.",
          "يحمّل متصفح الزائر صور النتائج مباشرة من خوادمها الأصلية، وفتح نتيجة فيديو يحمّل مشغّل YouTube مضمّناً؛ وتذكر وثيقة الخصوصية أنه لا يوجد إعداد يعطّل ذلك."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphic مقابل البدائل",
        content: [
          "هذه الأدوات تجيب عن الأسئلة أيضًا ببحث الويب أو بنماذج محلية أو بالاثنين."
        ],
        columns: [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يمكنني تشغيل Morphic بنماذج محلية فقط؟",
            a: "نعم، بحسب وثيقة الخصوصية لدى المطوّر. اضبط `OLLAMA_BASE_URL` بدلًا من مفتاح مزوّد مستضاف، واستخدم بحث SearXNG المرفق وحاويتي Docker لـ PostgreSQL وRedis، وعطّل فحص الإصدارات. وتظل الصفحات التي يقرأها الوكيل تُجلب من مواقعها الأصلية، ويظل SearXNG يستعلم محركات بحث أخرى."
          },
          {
            q: "هل توجد نسخة مستضافة، ومن يشغّلها؟",
            a: "نعم، على chat.morphic.sh. وتذكر شروط استخدامها شركة Shironel في طوكيو التي تعمل باسم الخدمة Morphic، وتخضع للقانون الياباني. ولا يوجد سعر منشور، فتحقق من الموقع قبل التسجيل."
          },
          {
            q: "ماذا أحتاج للبدء؟",
            a: "Docker ومفتاح مزوّد ذكاء اصطناعي واحد على الأقل، أو عنوان Ollama. وبحسب README يشغّل Docker Compose كلًا من PostgreSQL وRedis وSearXNG وMorphic، ولا حاجة إلى مفتاح واجهة برمجية إضافي للبحث لأن SearXNG مرفق."
          },
          {
            q: "هل يبحث في مستنداتي الخاصة؟",
            a: "يصف README بحثًا في الويب بإجابات موثّقة ورفع ملفات، لكن لا بحثًا في مجموعة مستنداتك الخاصة. وللبحث الذي يشمل ملفاتك أيضًا، قارنه بـ Local Deep Research."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: [
          "يناسب Morphic المطوّرين ومستخدمي المختبرات المنزلية والفرق الصغيرة الذين يريدون محرك إجابات على نمط Perplexity مع مصادر على خادمهم الخاص ويتعاملون بارتياح مع Docker وملف env.",
          "التحفظات: الإعداد الافتراضي يرسل الموجّهات إلى مزوّد الذكاء الاصطناعي الذي تضبطه، والإعداد المحلي بالكامل يحتاج إلى Ollama مع SearXNG مرفق يستعلم هو نفسه محركات بحث أخرى، ولا يوثّق README بحثًا في ملفاتك الخاصة، وتذكر وثيقة الخصوصية لدى المطوّر عدة اتصالات صادرة تبقى مفعّلة ما لم تعطّلها."
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Morphic](https://www.morphic.sh) — موقع المشروع.",
          "[README](https://github.com/miurla/morphic) — الميزات وإعداد Docker.",
          "[الخصوصية والقياس عن بُعد](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — الاتصالات الصادرة والقيم الافتراضية.",
          "[الإعدادات](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — المزوّدون وOllama وSearXNG.",
          "[شروط الاستخدام](https://www.morphic.sh/legal/terms) — المشغّل والقانون الواجب التطبيق.",
          "[سياسة الخصوصية](https://www.morphic.sh/legal/privacy) — معالجة بيانات التطبيق المستضاف.",
          "[Releases](https://github.com/miurla/morphic/releases) — الإصدار 1.12.1.",
          "[دليل Docker](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — الخدمات والوضع المجهول ورفع الملفات.",
          "[ملف Compose](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — المنافذ وبيانات الدخول الافتراضية."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Vane](/ar/power-local-llm/vane-review) — محرك إجابات مستضاف ذاتيًا لنماذج محلية أو سحابية.",
          "[مراجعة SearXNG](/ar/power-local-llm/searxng-review) — محرك البحث الفوقي الذي يرفقه Morphic.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-23",
    dateModified: "2026-12-23",
    next_refresh_due: "2027-06-23",
    theme: "Overview & Reference",
    heroImage: "/images/morphic-review-hero-ko.webp",
    title: "Morphic 리뷰: SearXNG 내장 AI 검색 자체 호스팅",
    seoTitle: "Morphic 리뷰: SearXNG 내장 AI 검색 자체 호스팅",
    intro: "Morphic은 질문하면 웹을 검색해 생성형 화면에 출처가 달린 답변을 작성하는 오픈소스 AI 답변 엔진입니다. Docker로 직접 호스팅하고 모델과 검색 제공업체를 고를 수 있으며, Ollama와 함께 포함된 SearXNG로 실행할 수 있습니다. 이 리뷰는 설치 방법, 네트워크 밖으로 나가는 데이터, 비교 대상을 다룹니다.",
    metaDescription: "Morphic은 내 서버에서 출처가 달린 AI 답변을 작성합니다. Docker Compose에 SearXNG가 포함되어 검색 API 키가 필요 없습니다. 설치, Ollama, 데이터 흐름.",
    twitterDescription: "Morphic 리뷰: 내 서버에서 출처 있는 AI 답변. Docker 구성에 SearXNG 내장, Ollama 지원, 확인할 데이터 흐름까지 정리했습니다.",
    audience: "출처가 달린 AI 검색을 자기 서버에서 돌리고 싶고 Docker를 다룰 수 있는 개발자, 홈랩 사용자, 소규모 팀용입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "morphic review",
    targetKeywords: [
      "morphic 리뷰",
      "morphic ai 검색 셀프 호스팅",
      "perplexity 대안 셀프 호스팅",
      "morphic ollama searxng",
      "오픈소스 ai 답변 엔진"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Morphic의 Docker 구성에는 자체 SearXNG 검색이 포함되어 있어, 별도의 검색 API 키 없이 출처가 달린 AI 답변을 직접 호스팅할 수 있습니다.** AI 제공업체 키 하나 또는 Ollama 주소를 넣으면 됩니다. README는 OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway, OpenAI 호환 제공업체를 나열합니다.",
    quickAnswerTop: {
      ko: {
        question: "Morphic을 직접 호스팅하려면 검색 API 키가 필요합니까?",
        answer: "Docker Compose를 쓰면 필요 없습니다. [README](https://github.com/miurla/morphic)에 따르면 PostgreSQL, Redis, SearXNG, Morphic이 함께 시작되며 추가 검색 API 키가 필요 없습니다. 다만 AI 제공업체 키 하나, 또는 내 하드웨어의 모델을 위한 Ollama 주소는 설정해야 합니다.",
        bullets: [
          "Apache-2.0 라이선스이며 직접 호스팅은 무료입니다. 호스팅 버전은 chat.morphic.sh에서 제공됩니다.",
          "Ollama를 쓰면 프롬프트는 내 하드웨어에 남지만, 검색어는 SearXNG가 조회하는 검색 엔진에 전달됩니다.",
          "개발자는 직접 호스팅한 인스턴스가 Morphic 프로젝트에 아무것도 보고하지 않는다고 밝힙니다."
        ],
        updatedDate: "2026-12-23"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Morphic 받기",
        anchor: "get-it"
      },
      {
        label: "한눈에 보기",
        anchor: "at-a-glance"
      },
      {
        label: "주요 기능",
        anchor: "what-is-morphic"
      },
      {
        label: "Docker로 Morphic 설치하기",
        anchor: "setup"
      },
      {
        label: "동작 방식",
        anchor: "how-it-runs"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "개인정보와 제약",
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
            text: "Morphic은 웹을 검색해 출처가 달린 답변을 생성형 UI로 보여 주는 오픈소스 AI 답변 엔진입니다."
          },
          {
            type: "plain-terms",
            text: "질문하면 Morphic이 페이지를 검색해 읽고, 선택한 모델과 검색 제공자로 출처가 달린 답변을 씁니다."
          }
        ],
        items: [
          "검색 모드는 Quick과 Adaptive 두 가지로, 빠른 답변 또는 더 깊은 다단계 조사를 고를 수 있습니다.",
          "모델 선택기에는 OpenAI, Anthropic, Google, Ollama, Vercel AI Gateway, OpenAI 호환 제공자의 모델이 나열됩니다.",
          "검색은 Tavily, SearXNG, Brave, Exa 중 하나로 하며, Docker Compose에 SearXNG가 들어 있어 검색 API 키가 필요 없습니다.",
          "채팅 기록은 PostgreSQL에 저장되며 공유 링크, 파일 업로드, 내장 계정 또는 Supabase 로그인, 게스트 모드를 지원합니다.",
          "1.12.1 버전은 2026년 12월 31일에 출시되었습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 직접 시험하지 않았습니다. 2027년 1월 1일에 읽은 웹사이트, 문서, 저장소를 바탕으로 합니다."
          }
        ]
      },
      getIt: {
        id: "get-it",
        title: "Morphic 받기",
        content: [
          "**저장소를 클론하고 `.env.local.example`을 `.env.local`로 복사해 AI 제공자 키(또는 Ollama 주소)를 설정한 뒤 `docker compose up -d`를 실행하면 앱이 `http://localhost:3000`에서 열립니다.**"
        ],
        columns: [
          "항목",
          "링크"
        ],
        rows: [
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
        note: "빠른 시작에는 Docker를 쓸 수 있는 터미널이 필요합니다. AI 제공자 키가 최소 하나 필요하며, 로컬 모델은 대신 `OLLAMA_BASE_URL`을 설정합니다. Docker Compose가 검색 쪽도 함께 실행하므로 별도의 검색 API 키는 필요 없습니다. chat.morphic.sh의 호스팅 버전은 설치가 필요 없습니다."
      },
      atAGlance: {
        id: "at-a-glance",
        title: "한눈에 보기",
        columns: [
          "항목",
          "Morphic"
        ],
        rows: [
          {
            "항목": "버전",
            Morphic: "1.12.1 (2026년 12월 31일 출시)"
          },
          {
            "항목": "마지막 업데이트",
            Morphic: "2026년 12월 31일 (1.12.1 릴리스)"
          },
          {
            "항목": "라이선스",
            Morphic: "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            Morphic: "Docker 또는 Vercel 셀프 호스팅, 호스팅 웹 앱"
          },
          {
            "항목": "AI 모델",
            Morphic: "OpenAI, Anthropic, Google, Ollama 등"
          },
          {
            "항목": "검색",
            Morphic: "Tavily, SearXNG, Brave, Exa"
          },
          {
            "항목": "가격",
            Morphic: "셀프 호스팅 무료"
          },
          {
            "항목": "개발 주체",
            Morphic: "오픈소스 프로젝트(miurla), 호스팅 앱은 Shironel"
          }
        ]
      },
      whatIs: {
        id: "what-is-morphic",
        title: "Morphic이 하는 일",
        content: [
          "**Morphic은 링크 목록 대신 웹 검색 결과로 만든, 출처가 달린 글로 질문에 답합니다.** README는 근거가 있는 출처 표기 답변과, 스트리밍되는 JSON 명세로 출처가 표시된 이미지, 그리드, 제목 같은 풍부한 구성 요소를 그리는 생성형 UI를 설명합니다.",
          "웹사이트에 따르면 Quick 모드는 빠른 답변을, Adaptive 모드는 더 깊은 다단계 조사를 제공합니다.",
          "검색은 Tavily, SearXNG, Brave, Exa로 합니다. 에이전트는 페이지도 직접 읽으며, 개인정보 문서에 따르면 페이지는 내 서버에서 가져오고 PDF와 JavaScript로 렌더링되는 페이지는 추출 서비스를 거칠 수 있습니다.",
          "채팅 기록은 PostgreSQL에 저장되고, 결과는 고유 URL로 공유할 수 있으며, 파일을 업로드할 수 있고, 로그인은 내장 Better Auth 계정 또는 Supabase를 씁니다. 게스트 모드로 익명 사용도 가능합니다. [Docker 가이드](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)에 따르면 파일 업로드는 R2 또는 S3 호환 저장소를 연결해야 사용할 수 있습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "Docker로 Morphic 설치하기",
        content: [
          "**순서는 README와 Docker 가이드를 따릅니다.**"
        ],
        numberedItems: [
          "Docker를 설치한 뒤 `git clone https://github.com/miurla/morphic.git`으로 저장소를 복제합니다.",
          "`morphic` 폴더에서 `.env.local.example`을 `.env.local`로 복사합니다.",
          "`.env.local`에 AI 제공업체 키를 하나 이상 넣거나, 로컬 모델이면 `OLLAMA_BASE_URL`을 설정합니다.",
          "`docker compose up -d`를 실행합니다.",
          "`http://localhost:3000`을 열고 선택기에서 모델을 고릅니다.",
          "여러 사람이 쓰려면 `.env.local`에 `AUTH_PROVIDER=better-auth`와 `BETTER_AUTH_SECRET`을 설정하고 `docker compose up -d`를 다시 실행합니다."
        ]
      },
      details: {
        id: "how-it-runs",
        title: "Morphic의 동작 방식과 서버 밖으로 나가는 것",
        content: [
          "**Docker Compose는 PostgreSQL, Redis, SearXNG, Morphic의 네 서비스를 실행합니다.** 모델과 검색 설정은 `.env.local`에 있습니다."
        ],
        columns: [
          "설정",
          "용도"
        ],
        rows: [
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
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**Morphic에는 모델이 포함되지 않으며, 직접 실행하거나 이용하는 모델에 연결합니다.**"
        ],
        items: [
          "**Ollama.** `OLLAMA_BASE_URL`을 설정하면 설치된 모델이 선택기에 표시됩니다.",
          "**OpenAI 호환 서버.** 제공업체로 지원되므로 직접 운영하는 로컬 엔드포인트를 쓸 수 있습니다.",
          "**도구 호출 지원이 필수입니다.** [설정 가이드](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md)에 따르면 리서치 에이전트가 이를 사용하므로 지원 모델을 고르십시오."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**빠른 확인.** Quick 모드로 출처가 달린 짧은 답을 받습니다.",
          "**깊은 조사.** Adaptive 모드로 여러 단계의 조사를 합니다.",
          "**결과 공유.** 답변의 고유 URL로 공유합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**도구 호출이 안 되는 모델 선택.** 리서치 에이전트에 필요합니다.",
          "**기본 설정 그대로 다른 사람에게 공개.** [Docker 가이드](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md)에 따르면 익명 모드는 사용자 ID 하나를 공유하며 개인 단독 로컬 사용을 위한 것입니다.",
          "**데이터베이스 기본 로그인 유지.** Compose 파일은 PostgreSQL 사용자와 비밀번호로 `morphic`을 쓰고 PostgreSQL, Redis, SearXNG 포트를 공개합니다. 접근 가능한 호스트에서는 비밀번호를 바꾸고 방화벽으로 막으십시오.",
          "**사전 빌드 이미지에서 Supabase 로그인 기대.** 소스에서 빌드해야 합니다.",
          "**`docker compose down -v`로 재시작.** 데이터베이스 데이터가 삭제됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "개인정보와 제약",
        content: [
          "**개발자의 개인정보 문서에 따르면 직접 호스팅한 Morphic은 Morphic 프로젝트에 아무것도 보고하지 않으며, 설정한 서비스와 읽는 사이트에 접속합니다.**"
        ],
        items: [
          "AI 제공자는 대화 기록, 검색 결과, 첨부 파일을 포함한 프롬프트 전체를 받습니다. 직접 운영하는 Ollama 등의 엔드포인트를 쓰면 이는 내 하드웨어에 머뭅니다.",
          "검색 제공자는 에이전트가 만든 쿼리를 받습니다. SearXNG는 쿼리를 내 서버에 두지만, 그다음 외부 검색 엔진에 질의합니다.",
          "에이전트가 읽는 페이지는 내 서버에서 가져오므로 해당 사이트에는 서버의 IP 주소가 보입니다. PDF와 JavaScript 페이지는 Jina나 Tavily Extract 같은 추출 서비스를 거칠 수 있습니다.",
          "기본적으로 인용 출처의 파비콘은 Google 파비콘 서비스로 가져오며(`off`로 설정 가능), `MORPHIC_UPDATE_CHECK_DISABLED=true`로 끄지 않는 한 24시간에 한 번 GitHub 릴리스 확인이 실행됩니다.",
          "개인정보 문서에 따르면 PostHog, Langfuse, Vercel Analytics는 셀프 호스팅 인스턴스에서 기본적으로 꺼져 있습니다.",
          "chat.morphic.sh의 호스팅 앱은 도쿄의 기업 Shironel이 운영합니다. 개인정보 처리방침에 따르면 계정 정보, 쿼리, 기술 데이터를 수집하고, 쿠키를 쓸 수 있으며, 서비스 제공업체와 정보를 공유할 수 있습니다.",
          "민감한 질문에 Morphic을 쓰기 전에, 선택한 모델 및 검색 제공자가 쿼리를 어떻게 다루는지 확인하세요.",
          "방문자의 브라우저는 결과 이미지를 원본 서버에서 직접 불러오고, 동영상 결과를 열면 YouTube 임베드가 로드됩니다. 개인정보 문서에 따르면 설정으로 끌 수 없습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Morphic과 대안 비교",
        content: [
          "아래 도구들도 웹 검색, 로컬 모델 또는 둘 다로 질문에 답합니다."
        ],
        columns: [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        rows: [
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
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "로컬 모델만으로 Morphic을 실행할 수 있나요?",
            a: "예, 개발자의 개인정보 문서에 따르면 가능합니다. 호스팅 제공자 키 대신 `OLLAMA_BASE_URL`을 설정하고, 내장 SearXNG 검색과 Docker의 PostgreSQL·Redis 컨테이너를 쓰며, 릴리스 확인을 끕니다. 에이전트가 읽는 페이지는 여전히 원래 사이트에서 가져오고, SearXNG도 여전히 외부 검색 엔진에 질의합니다."
          },
          {
            q: "호스팅 버전이 있나요, 운영 주체는 누구인가요?",
            a: "예, chat.morphic.sh에 있습니다. 이용 약관에는 서비스명 Morphic으로 사업을 하는 도쿄의 기업 Shironel이 명시되어 있고 일본 법이 적용됩니다. 가격은 공개되어 있지 않으니 가입 전에 사이트를 확인하십시오."
          },
          {
            q: "시작하려면 무엇이 필요한가요?",
            a: "Docker와 AI 제공자 키 하나 이상, 또는 Ollama 주소가 필요합니다. README에 따르면 Docker Compose가 PostgreSQL, Redis, SearXNG, Morphic을 실행하며, SearXNG가 포함되어 있어 추가 검색 API 키는 필요 없습니다."
          },
          {
            q: "내 문서도 검색하나요?",
            a: "README는 출처가 달린 웹 검색과 파일 업로드를 설명하지만, 내 문서 모음을 대상으로 하는 검색은 설명하지 않습니다. 내 파일까지 포함한 조사가 필요하면 Local Deep Research와 비교해 보세요."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: [
          "Morphic은 출처가 달린 Perplexity 스타일 답변 엔진을 자기 서버에서 돌리고 싶고 Docker와 env 파일을 다룰 수 있는 개발자, 홈랩 사용자, 소규모 팀에게 어울립니다.",
          "유의할 점은 기본 구성이 설정한 AI 제공자에게 프롬프트를 보낸다는 것, 완전한 로컬 구성에는 Ollama와 스스로 다른 검색 엔진에 질의하는 내장 SearXNG가 필요하다는 것, README에 내 파일 검색이 기재되어 있지 않다는 것, 개발자의 개인정보 문서가 끄기 전까지 켜져 있는 여러 외부 연결을 나열한다는 것입니다."
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Morphic](https://www.morphic.sh) — 프로젝트 웹사이트.",
          "[README](https://github.com/miurla/morphic) — 기능과 Docker 설치.",
          "[개인정보 및 텔레메트리](https://github.com/miurla/morphic/blob/main/docs/PRIVACY.md) — 외부 연결과 기본값.",
          "[설정](https://github.com/miurla/morphic/blob/main/docs/CONFIGURATION.md) — 제공자, Ollama, SearXNG.",
          "[이용 약관](https://www.morphic.sh/legal/terms) — 운영 주체와 준거법.",
          "[개인정보 처리방침](https://www.morphic.sh/legal/privacy) — 호스팅 앱의 데이터 처리.",
          "[Releases](https://github.com/miurla/morphic/releases) — 버전 1.12.1.",
          "[Docker 가이드](https://github.com/miurla/morphic/blob/main/docs/DOCKER.md) — 서비스, 익명 모드, 파일 업로드.",
          "[Compose 파일](https://github.com/miurla/morphic/blob/main/docker-compose.yaml) — 기본 포트와 데이터베이스 로그인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Vane 리뷰](/ko/power-local-llm/vane-review) — 로컬 또는 클라우드 모델용 셀프 호스팅 답변 엔진.",
          "[SearXNG 리뷰](/ko/power-local-llm/searxng-review) — Morphic이 함께 제공하는 메타 검색 엔진.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
