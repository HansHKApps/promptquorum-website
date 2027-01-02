// Bifrost Review: open-source AI gateway by Maxim (H3 Labs Inc)
// Slug: bifrost-review
// Sources (all read 2026-12-25, no hands-on testing): getmaxim.ai/bifrost, getmaxim.ai privacy policy and terms, docs.getbifrost.ai (setup, observability,
// Ollama, provider overview), github.com/maximhq/bifrost (README, LICENSE, releases, commits). No prices are stated.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    originalSource: "https://www.getmaxim.ai/bifrost",
    nugget: {
      angle: "one OpenAI-compatible API for local and cloud models with fallbacks",
      fact: "Ollama and vLLM are listed providers behind one OpenAI-compatible API, and requests can fall back to another key, provider or model.",
      sourceUrl: "https://docs.getbifrost.ai/providers/supported-providers/overview",
      readDate: "2027-01-01"
    },
    title: "Bifrost Review: One OpenAI API for Ollama and Cloud Models",
    seoTitle: "Bifrost Review: One OpenAI API for Ollama and Cloud Models",
    intro: "[Bifrost](https://www.getmaxim.ai/bifrost) is an Apache 2.0 AI gateway from Maxim (H3 Labs Inc) that puts one OpenAI-compatible API in front of many model providers, including self-hosted ones such as Ollama.",
    metaDescription: "One OpenAI-compatible gateway in front of Ollama, vLLM and cloud models. npx and Docker setup steps, logging and password settings, and alternatives.",
    twitterDescription: "One OpenAI-compatible gateway in front of Ollama, vLLM and cloud models. npx and Docker setup steps, logging and password settings, and alternatives.",
    audience: "Developers who want one OpenAI-compatible endpoint for local and cloud models and need to know what a fresh Bifrost install exposes and records.",
    readTime: "4 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Bifrost review",
    targetKeywords: [
      "Bifrost review",
      "bifrost ai gateway",
      "bifrost vs litellm",
      "maximhq bifrost",
      "bifrost ollama",
      "self-hosted llm gateway",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Bifrost is a gateway you run yourself that sends requests to local Ollama or vLLM servers and cloud models through one OpenAI-compatible address, with fallbacks.** Set a setup token and dashboard password before anyone else can reach the port.",
    quickAnswerTop: {
      en: {
        question: "Can Bifrost route to local models?",
        answer: "Yes. Ollama and vLLM are listed providers; you give Bifrost the address of your server. Before sharing the port, set a setup token and turn on the dashboard password.",
        bullets: [
          "One command with npx or Docker.",
          "A fresh instance has no password.",
          "For Docker on your own machine, publish the port as `-p 127.0.0.1:8080:8080`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Bifrost",
        anchor: "before-you-install"
      },
      {
        label: "What Is Bifrost?",
        anchor: "what-is-bifrost"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Bifrost",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "What Bifrost Does",
        anchor: "key-features"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Limits and Open Points",
        anchor: "limits"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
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
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bifrost is a self-hosted gateway that forwards AI requests to many providers through one OpenAI-compatible interface."
          },
          {
            type: "plain-terms",
            text: "Your apps talk to Bifrost, and Bifrost passes each request to the model you chose, retries or switches provider when one fails, and records usage."
          }
        ],
        items: [
          "Standout: one OpenAI-compatible API for local and cloud models, with fallbacks and a web interface.",
          "Latest gateway version: 2.10.0 (28 December 2026).",
          "Licence: Apache 2.0; an Enterprise edition is sold separately.",
          "Local models: Ollama and vLLM are listed providers."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Bifrost. This review reflects the maker's pages and repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Bifrost",
        content: "**Decide who can reach the port and what may be written to the log.**",
        items: [
          "Password: per the [setup guide](https://docs.getbifrost.ai/quickstart/gateway/setting-up), a fresh instance has none and anyone who can reach the port can open the dashboard and admin API.",
          "Logged content: the [observability docs](https://docs.getbifrost.ai/features/observability/default) say requests and responses are captured automatically; `disable_content_logging` keeps usage data but skips the content.",
          "Local is not automatic: requests sent to a cloud provider leave your machine. Only routes to your own model server stay local.",
          "TLS: the guide asks for authentication and TLS on a hosted or production setup, with a pinned image version."
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "What Is Bifrost?",
        content: [
          "**Bifrost is a server that sits between your applications and AI model providers.** The [repository](https://github.com/maximhq/bifrost) describes a single OpenAI-compatible API with automatic failover, load balancing, semantic caching, budgets, a web interface and Model Context Protocol (MCP) support. A Go SDK is also documented.",
          "Maxim states that Bifrost adds under 200 microseconds of overhead at 5,000 requests per second; that is the maker's own benchmark."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**One command starts the gateway; you need Node.js for npx or a Docker engine.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "npx",
            "How to get it": "`npx -y @maximhq/bifrost`"
          },
          {
            Option: "Docker",
            "How to get it": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            Option: "Version",
            "How to get it": "Gateway 2.10.0, released 28 December 2026"
          },
          {
            Option: "Website",
            "How to get it": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            Option: "Source code",
            "How to get it": "[maximhq/bifrost](https://github.com/maximhq/bifrost), Apache 2.0"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "The web interface opens at http://localhost:8080. The [setup guide](https://docs.getbifrost.ai/quickstart/gateway/setting-up) stores settings and logs in ~/.config/bifrost on Linux and macOS and %APPDATA%\\bifrost on Windows; with Docker, mount a volume to keep them."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Bifrost",
        content: "**Set the token before the first start, then add the password.**",
        numberedItems: [
          "Set a setup token: `export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`.",
          "Start with `npx -y @maximhq/bifrost` or, with Docker, `docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`.",
          "Open `http://localhost:8080`, turn on “Password protect the dashboard”, enter a username and password, paste the token and save.",
          "Under Models > Model Providers add Ollama and set its URL to `http://localhost:11434` (from Docker Desktop use `host.docker.internal`).",
          "Point your OpenAI client at Bifrost and use a model name such as `ollama/llama3.1`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**The setup guide states no minimum memory or CPU.**",
        items: [
          "You need Node.js for npx, or a Docker engine.",
          "Models run on your Ollama or vLLM server, so their memory needs come from there.",
          "Data folder: `~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)."
        ]
      },
      features: {
        id: "key-features",
        title: "What Bifrost Does",
        content: [
          "**Features as the project documents them.**"
        ],
        items: [
          "**One API.** Existing OpenAI, Anthropic and Google GenAI clients can point at Bifrost, per the README.",
          "**Local backends.** The [provider list](https://docs.getbifrost.ai/providers/supported-providers/overview) includes Ollama and vLLM; the [Ollama page](https://docs.getbifrost.ai/providers/supported-providers/ollama) requires a running Ollama server.",
          "**Fallbacks.** Requests can move to another key, provider or model when one fails.",
          "**Spending controls.** Virtual keys, budgets and rate limits."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) and vLLM are supported local backends.**",
        items: [
          "Ollama needs a running server and an explicit base URL such as `http://localhost:11434`.",
          "vLLM typically runs at `http://localhost:8000`; enter the exact model name it loaded.",
          "Ollama does not offer speech, transcription, batch or file operations through Bifrost."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Typical uses:**",
        items: [
          "**One endpoint for apps.** Point existing OpenAI, Anthropic or Google GenAI clients at Bifrost.",
          "**Local first, cloud fallback.** Add fallbacks so a request moves to another provider when one fails.",
          "**Team limits.** Issue virtual keys with budgets and rate limits."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Avoid these slips:**",
        items: [
          "Exposing the port before the admin account exists.",
          "Starting without `BIFROST_SETUP_TOKEN`: creating the admin account is then rejected; restart with it set.",
          "Using `localhost` for Ollama inside a container: it means the container itself.",
          "Running Docker without a mounted volume, which drops settings when the container is removed."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Bifrost runs where you start it, but the data goes wherever you route it.** A request to a cloud provider reaches that provider under its terms; a request to your own Ollama or vLLM server stays on your network.",
          "The [privacy policy](https://www.getmaxim.ai/privacy-policy) names H3 Labs Inc, Mountain View, California, and covers Maxim's services."
        ],
        callouts: [
          {
            type: "note",
            text: "The setup guide does not say whether the self-hosted gateway sends usage statistics to the maker."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Limits and Open Points",
        items: [
          "**Enterprise features.** The README lists adaptive load balancing, clustering, guardrails and MCP gateway features under enterprise deployments, so check which edition has what you need.",
          "**Cloud keys.** With cloud providers you still need their API keys and pay them.",
          "**Pinning.** The guide advises pinning a version for hosted or production use."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "Tool",
          "Licence",
          "When it fits better"
        ],
        rows: [
          {
            Tool: "[LiteLLM](/power-local-llm/litellm-review)",
            Licence: "MIT, separate enterprise folder",
            "When it fits better": "You want a Python-based proxy with cost tracking"
          },
          {
            Tool: "[Olla](/power-local-llm/olla-review)",
            Licence: "Apache 2.0",
            "When it fits better": "You only balance requests across your own model servers"
          },
          {
            Tool: "[Aiursoft Ollama Gateway](/power-local-llm/aiursoft-ollama-gateway-review)",
            Licence: "MIT with added project principles",
            "When it fits better": "You want API keys and auditing in front of Ollama"
          }
        ],
        note: "Check each project for current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Bifrost free?",
            a: "The repository is Apache 2.0 and you can self-host the gateway without paying. Enterprise is a paid offer, according to the [product page](https://www.getmaxim.ai/bifrost)."
          },
          {
            q: "Is a new Bifrost install password-protected?",
            a: "No. Per the setup guide, a fresh instance has no password, so add one before exposing it."
          },
          {
            q: "Can I turn off prompt logging?",
            a: "Yes. `disable_content_logging` skips request and response content while latency, cost and token counts are kept."
          },
          {
            q: "Who makes Bifrost?",
            a: "Maxim, the trading name of H3 Labs Inc, based in California according to its privacy policy."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Bifrost is a good choice for developers who want one gateway with a web interface for local and cloud models. On day one, set the dashboard password and decide about content logging. If you only spread load across your own servers, a smaller proxy may be enough."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Bifrost setup guide](https://docs.getbifrost.ai/quickstart/gateway/setting-up), passwords, setup token and data folder, read 25 December 2026.",
          "[Observability docs](https://docs.getbifrost.ai/features/observability/default), request logging.",
          "[Ollama provider](https://docs.getbifrost.ai/providers/supported-providers/ollama) and [provider overview](https://docs.getbifrost.ai/providers/supported-providers/overview), local backends.",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost), README, licence, releases and commits.",
          "[Bifrost product page](https://www.getmaxim.ai/bifrost), maker claims and editions.",
          "[Privacy policy](https://www.getmaxim.ai/privacy-policy), operator and location."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LiteLLM](/power-local-llm/litellm-review) review: a gateway for many providers.",
          "[Olla](/power-local-llm/olla-review) review: failover across model servers.",
          "[Aiursoft Ollama Gateway](/power-local-llm/aiursoft-ollama-gateway-review) review: keys in front of Ollama.",
          "[Local AI software directory](/directory): more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Bifrost Review: One OpenAI API for Ollama and Cloud Models",
      description: "One OpenAI-compatible gateway in front of Ollama, vLLM and cloud models. npx and Docker setup steps, logging and password settings, and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/bifrost-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers and teams evaluating a self-hosted AI gateway"
      },
      about: [
        {
          "@type": "Thing",
          name: "Bifrost"
        },
        {
          "@type": "Thing",
          name: "AI gateway"
        },
        {
          "@type": "Thing",
          name: "OpenAI-compatible API"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/bifrost-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Bifrost Review",
          item: "https://www.promptquorum.com/power-local-llm/bifrost-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Bifrost Rezension: eine OpenAI-API für Ollama und Cloud",
    seoTitle: "Bifrost Rezension: eine OpenAI-API für Ollama und Cloud",
    intro: "[Bifrost](https://www.getmaxim.ai/bifrost) ist ein KI-Gateway unter Apache 2.0 von Maxim (H3 Labs Inc), das eine OpenAI-kompatible API vor viele Modellanbieter setzt, auch selbst gehostete wie Ollama.",
    metaDescription: "Ein OpenAI-kompatibles Gateway vor Ollama, vLLM und Cloud-Modellen. Einrichtung mit npx und Docker, Logging- und Passwort-Einstellungen, Alternativen.",
    twitterDescription: "Ein OpenAI-kompatibles Gateway vor Ollama, vLLM und Cloud-Modellen. Einrichtung mit npx und Docker, Logging- und Passwort-Einstellungen, Alternativen.",
    audience: "Entwickler, die eine OpenAI-kompatible Adresse für lokale und Cloud-Modelle wollen und wissen müssen, was eine frische Installation offenlegt und aufzeichnet.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Bifrost Erfahrung",
    targetKeywords: [
      "Bifrost Erfahrung",
      "bifrost ai gateway",
      "bifrost oder litellm",
      "maximhq bifrost",
      "bifrost ollama",
      "llm gateway selbst hosten",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Bifrost ist ein selbst betriebenes Gateway, das Anfragen über eine OpenAI-kompatible Adresse an lokale Ollama- oder vLLM-Server und Cloud-Modelle schickt, mit Fallbacks.** Setzen Sie ein Setup-Token und ein Dashboard-Passwort, bevor andere den Port erreichen.",
    quickAnswerTop: {
      de: {
        question: "Kann Bifrost an lokale Modelle weiterleiten?",
        answer: "Ja. Ollama und vLLM sind gelistete Anbieter; Sie tragen die Adresse Ihres Servers ein. Vor dem Freigeben des Ports setzen Sie Setup-Token und Dashboard-Passwort.",
        bullets: [
          "Ein Befehl mit npx oder Docker.",
          "Eine frische Instanz hat kein Passwort.",
          "Bei Docker auf dem eigenen Rechner den Port als `-p 127.0.0.1:8080:8080` veröffentlichen."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Bifrost installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Bifrost?",
        anchor: "what-is-bifrost"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Bifrost einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware"
      },
      {
        label: "Was Bifrost leistet",
        anchor: "key-features"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Grenzen und offene Punkte",
        anchor: "limits"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bifrost ist ein selbst gehostetes Gateway, das KI-Anfragen über eine OpenAI-kompatible Schnittstelle an viele Anbieter weiterleitet."
          },
          {
            type: "plain-terms",
            text: "Ihre Programme sprechen mit Bifrost, Bifrost reicht jede Anfrage an das gewählte Modell weiter, wechselt bei Ausfällen den Anbieter und erfasst die Nutzung."
          }
        ],
        items: [
          "Besonderheit: eine OpenAI-kompatible API für lokale und Cloud-Modelle, mit Fallbacks und Weboberfläche.",
          "Neueste Gateway-Version: 2.10.0 (28. Dezember 2026).",
          "Lizenz: Apache 2.0; eine Enterprise-Edition wird separat verkauft.",
          "Lokale Modelle: Ollama und vLLM sind gelistet."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Bifrost nicht selbst ausprobiert. Diese Rezension stützt sich auf die Seiten und das Repository des Anbieters."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Bifrost installieren",
        content: "**Legen Sie fest, wer den Port erreicht und was ins Log darf.**",
        items: [
          "Passwort: Laut [Einrichtungsanleitung](https://docs.getbifrost.ai/quickstart/gateway/setting-up) hat eine frische Instanz keines; wer den Port erreicht, kann Dashboard und Admin-API öffnen.",
          "Geloggte Inhalte: Laut [Observability-Doku](https://docs.getbifrost.ai/features/observability/default) werden Anfragen und Antworten automatisch erfasst; `disable_content_logging` behält Nutzungsdaten, lässt aber die Inhalte weg.",
          "Lokal ist nicht automatisch: Anfragen an Cloud-Anbieter verlassen Ihren Rechner.",
          "TLS: Für gehosteten oder produktiven Betrieb verlangt die Anleitung Authentifizierung und TLS mit fester Image-Version."
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "Was ist Bifrost?",
        content: [
          "**Bifrost ist ein Server zwischen Ihren Anwendungen und KI-Anbietern.** Das [Repository](https://github.com/maximhq/bifrost) beschreibt eine einheitliche OpenAI-kompatible API mit automatischem Failover, Lastverteilung, semantischem Caching, Budgets, Weboberfläche und MCP-Unterstützung (Model Context Protocol). Auch ein Go-SDK ist dokumentiert.",
          "Laut Maxim liegt der Mehraufwand von Bifrost unter 200 Mikrosekunden bei 5.000 Anfragen pro Sekunde; das ist ein Benchmark des Anbieters."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Ein Befehl startet das Gateway; nötig sind Node.js für npx oder eine Docker-Umgebung.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "npx",
            "So erhalten Sie es": "`npx -y @maximhq/bifrost`"
          },
          {
            Option: "Docker",
            "So erhalten Sie es": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            Option: "Version",
            "So erhalten Sie es": "Gateway 2.10.0, veröffentlicht am 28. Dezember 2026"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[maximhq/bifrost](https://github.com/maximhq/bifrost), Apache 2.0"
          },
          {
            Option: "Datenschutz",
            "So erhalten Sie es": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "Die Weboberfläche liegt unter http://localhost:8080. Laut [Anleitung](https://docs.getbifrost.ai/quickstart/gateway/setting-up) liegen Einstellungen und Protokolle unter ~/.config/bifrost (Linux, macOS) bzw. %APPDATA%\\bifrost (Windows); bei Docker ein Volume einbinden."
      },
      setup: {
        id: "setup",
        title: "Bifrost einrichten",
        content: "**Token vor dem ersten Start setzen, danach das Passwort.**",
        numberedItems: [
          "Setup-Token setzen: `export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`.",
          "Starten mit `npx -y @maximhq/bifrost` oder mit Docker `docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`.",
          "`http://localhost:8080` öffnen, „Password protect the dashboard“ aktivieren, Nutzername und Passwort eingeben, Token einfügen und speichern.",
          "Unter Models > Model Providers Ollama hinzufügen und die URL `http://localhost:11434` setzen (aus Docker Desktop `host.docker.internal`).",
          "OpenAI-Client auf Bifrost richten und einen Modellnamen wie `ollama/llama3.1` nutzen."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware-Anforderungen",
        content: "**Die Anleitung nennt keine Mindestwerte für Speicher oder CPU.**",
        items: [
          "Für npx brauchen Sie Node.js, sonst eine Docker-Engine.",
          "Modelle laufen auf Ihrem Ollama- oder vLLM-Server; dort entsteht der Speicherbedarf.",
          "Datenordner: `~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)."
        ]
      },
      features: {
        id: "key-features",
        title: "Was Bifrost leistet",
        content: [
          "**Funktionen laut Projektdokumentation.**"
        ],
        items: [
          "**Eine API.** Laut README lassen sich bestehende OpenAI-, Anthropic- und Google-GenAI-Clients auf Bifrost umstellen.",
          "**Lokale Backends.** Die [Anbieterliste](https://docs.getbifrost.ai/providers/supported-providers/overview) nennt Ollama und vLLM; die [Ollama-Seite](https://docs.getbifrost.ai/providers/supported-providers/ollama) setzt einen laufenden Ollama-Server voraus.",
          "**Ausweichrouten.** Bei Fehlern wechselt die Anfrage zu anderem Schlüssel, Anbieter oder Modell.",
          "**Kostenkontrolle.** Virtuelle Schlüssel, Budgets und Ratenbegrenzung."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) und vLLM sind unterstützte lokale Backends.**",
        items: [
          "Ollama braucht einen laufenden Server und eine ausdrückliche Basis-URL wie `http://localhost:11434`.",
          "vLLM läuft typischerweise auf `http://localhost:8000`; tragen Sie den genauen Modellnamen ein.",
          "Sprach-, Transkriptions-, Batch- und Dateioperationen bietet Ollama über Bifrost nicht."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Typische Einsätze:**",
        items: [
          "**Ein Endpunkt für Apps.** Bestehende OpenAI-, Anthropic- oder Google-GenAI-Clients auf Bifrost richten.",
          "**Erst lokal, dann Cloud.** Fallbacks, damit eine Anfrage bei Ausfall zu einem anderen Anbieter wechselt.",
          "**Team-Grenzen.** Virtuelle Schlüssel mit Budgets und Ratenlimits vergeben."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Diese Fehler vermeiden:**",
        items: [
          "Den Port freigeben, bevor das Admin-Konto existiert.",
          "Ohne `BIFROST_SETUP_TOKEN` starten: Das Anlegen des Admin-Kontos wird dann abgelehnt; neu starten mit Token.",
          "`localhost` für Ollama im Container verwenden: Das ist der Container selbst.",
          "Docker ohne eingehängtes Volume betreiben; Einstellungen gehen beim Entfernen des Containers verloren."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Bifrost läuft dort, wo Sie es starten, die Daten gehen aber dorthin, wohin Sie routen.** Eine Anfrage an einen Cloud-Anbieter erreicht diesen zu dessen Bedingungen; eine Anfrage an Ihren eigenen Ollama- oder vLLM-Server bleibt in Ihrem Netz.",
          "Die [Datenschutzerklärung](https://www.getmaxim.ai/privacy-policy) nennt H3 Labs Inc, Mountain View, Kalifornien, und gilt für die Dienste von Maxim."
        ],
        callouts: [
          {
            type: "note",
            text: "Die Einrichtungsanleitung sagt nicht, ob das selbst gehostete Gateway Nutzungsstatistiken an den Anbieter sendet."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Grenzen und offene Punkte",
        items: [
          "**Enterprise-Funktionen.** Die README führt adaptives Load Balancing, Clustering, Guardrails und MCP-Gateway unter Enterprise auf; prüfen Sie die passende Edition.",
          "**Cloud-Schlüssel.** Für Cloud-Anbieter brauchen Sie weiter deren API-Schlüssel und bezahlen sie.",
          "**Version festlegen.** Die Anleitung rät für gehosteten oder produktiven Betrieb zu fester Version."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Wettbewerber und Alternativen",
        itemHeadings: true,
        columns: [
          "Werkzeug",
          "Lizenz",
          "Wann es besser passt"
        ],
        rows: [
          {
            Werkzeug: "[LiteLLM](/de/power-local-llm/litellm-review)",
            Lizenz: "MIT, separater Enterprise-Ordner",
            "Wann es besser passt": "Wenn Sie einen Python-Proxy mit Kostenerfassung wollen"
          },
          {
            Werkzeug: "[Olla](/de/power-local-llm/olla-review)",
            Lizenz: "Apache 2.0",
            "Wann es besser passt": "Wenn Sie nur Ihre eigenen Modellserver auslasten"
          },
          {
            Werkzeug: "[Aiursoft Ollama Gateway](/de/power-local-llm/aiursoft-ollama-gateway-review)",
            Lizenz: "MIT mit ergänzten Projektprinzipien",
            "Wann es besser passt": "Wenn Sie API-Schlüssel und Audit vor Ollama brauchen"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen beim jeweiligen Projekt."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Bifrost kostenlos?",
            a: "Das Repository steht unter Apache 2.0, das Gateway lässt sich ohne Bezahlung selbst hosten. Enterprise ist laut [Produktseite](https://www.getmaxim.ai/bifrost) ein Bezahlangebot."
          },
          {
            q: "Ist eine neue Bifrost-Installation passwortgeschützt?",
            a: "Nein. Laut Anleitung hat eine frische Instanz kein Passwort; setzen Sie eines, bevor Sie sie freigeben."
          },
          {
            q: "Kann ich das Prompt-Logging abschalten?",
            a: "Ja. `disable_content_logging` lässt Anfrage- und Antwortinhalte weg, Latenz, Kosten und Token-Zahlen bleiben."
          },
          {
            q: "Wer entwickelt Bifrost?",
            a: "Maxim, der Handelsname von H3 Labs Inc, laut Datenschutzerklärung mit Sitz in Kalifornien."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Bifrost ist eine gute Wahl für Entwickler, die ein Gateway mit Weboberfläche für lokale und Cloud-Modelle wollen. Setzen Sie am ersten Tag das Dashboard-Passwort und entscheiden Sie über das Inhalts-Logging. Wenn Sie nur Last auf eigene Server verteilen, reicht womöglich ein kleinerer Proxy."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Bifrost-Einrichtung](https://docs.getbifrost.ai/quickstart/gateway/setting-up), Passwort, Setup-Token und Datenordner, gelesen am 25. Dezember 2026.",
          "[Observability-Dokumentation](https://docs.getbifrost.ai/features/observability/default), Protokollierung der Anfragen.",
          "[Ollama-Anbieter](https://docs.getbifrost.ai/providers/supported-providers/ollama) und [Anbieterübersicht](https://docs.getbifrost.ai/providers/supported-providers/overview), lokale Backends.",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost), README, Lizenz, Releases und Commits.",
          "[Bifrost-Produktseite](https://www.getmaxim.ai/bifrost), Herstellerangaben und Editionen.",
          "[Datenschutzerklärung](https://www.getmaxim.ai/privacy-policy), Betreiber und Standort."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[LiteLLM](/de/power-local-llm/litellm-review)-Rezension: ein Gateway für viele Anbieter.",
          "[Olla](/de/power-local-llm/olla-review)-Rezension: Failover über Modellserver.",
          "[Aiursoft Ollama Gateway](/de/power-local-llm/aiursoft-ollama-gateway-review)-Rezension: Schlüssel vor Ollama.",
          "[Verzeichnis für lokale KI-Software](/de/directory): weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Bifrost Avis : une API OpenAI pour Ollama et le cloud",
    seoTitle: "Bifrost Avis : une API OpenAI pour Ollama et le cloud",
    intro: "[Bifrost](https://www.getmaxim.ai/bifrost) est une passerelle d'IA sous Apache 2.0 de Maxim (H3 Labs Inc) qui place une API compatible OpenAI devant de nombreux fournisseurs, dont des modèles auto-hébergés comme Ollama.",
    metaDescription: "Une passerelle compatible OpenAI devant Ollama, vLLM et les modèles cloud. Installation npx et Docker, réglages de journalisation et de mot de passe.",
    twitterDescription: "Une passerelle compatible OpenAI devant Ollama, vLLM et les modèles cloud. Installation npx et Docker, réglages de journalisation et de mot de passe.",
    audience: "Les développeurs qui veulent une adresse compatible OpenAI pour des modèles locaux et cloud et doivent savoir ce qu’une installation neuve expose et enregistre.",
    readTime: "4 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Bifrost",
    targetKeywords: [
      "avis Bifrost",
      "bifrost passerelle ia",
      "bifrost ou litellm",
      "maximhq bifrost",
      "bifrost ollama",
      "passerelle llm auto-hébergée",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Bifrost est une passerelle auto-hébergée qui envoie les requêtes vers des serveurs Ollama ou vLLM locaux et des modèles cloud via une seule adresse compatible OpenAI, avec bascule.** Définissez un jeton d'installation et un mot de passe avant que d'autres atteignent le port.",
    quickAnswerTop: {
      fr: {
        question: "Bifrost peut-il router vers des modèles locaux ?",
        answer: "Oui. Ollama et vLLM sont des fournisseurs listés ; vous saisissez l'adresse de votre serveur. Avant de partager le port, définissez le jeton et le mot de passe du tableau de bord.",
        bullets: [
          "Une commande avec npx ou Docker.",
          "Une instance neuve n'a pas de mot de passe.",
          "Avec Docker sur votre machine, publiez le port avec `-p 127.0.0.1:8080:8080`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Bifrost",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Bifrost ?",
        anchor: "what-is-bifrost"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Bifrost",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle requise",
        anchor: "hardware"
      },
      {
        label: "Ce que fait Bifrost",
        anchor: "key-features"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Limites et points ouverts",
        anchor: "limits"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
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
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bifrost est une passerelle auto-hébergée qui transmet les requêtes d’IA à de nombreux fournisseurs par une interface compatible OpenAI."
          },
          {
            type: "plain-terms",
            text: "Vos applications parlent à Bifrost, qui transmet chaque requête au modèle choisi, change de fournisseur en cas de panne et enregistre l’usage."
          }
        ],
        items: [
          "Point fort : une API compatible OpenAI pour modèles locaux et cloud, avec bascule et interface web.",
          "Dernière version de la passerelle : 2.10.0 (28 décembre 2026).",
          "Licence : Apache 2.0 ; une édition Enterprise est vendue à part.",
          "Modèles locaux : Ollama et vLLM sont listés."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n'a pas essayé Bifrost en pratique. Cet article s'appuie sur les pages et le dépôt de l'éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Bifrost",
        content: "**Décidez qui peut atteindre le port et ce qui peut être journalisé.**",
        items: [
          "Mot de passe : selon le [guide d'installation](https://docs.getbifrost.ai/quickstart/gateway/setting-up), une instance neuve n'en a pas et quiconque atteint le port ouvre le tableau de bord et l'API d'administration.",
          "Contenus journalisés : la [doc d'observabilité](https://docs.getbifrost.ai/features/observability/default) indique que requêtes et réponses sont capturées automatiquement ; `disable_content_logging` garde les données d'usage sans le contenu.",
          "Local n'est pas automatique : les requêtes vers un fournisseur cloud quittent votre machine.",
          "TLS : pour un hébergement ou la production, le guide demande authentification et TLS, avec une image à version fixée."
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "Qu’est-ce que Bifrost ?",
        content: [
          "**Bifrost est un serveur placé entre vos applications et les fournisseurs de modèles.** Le [dépôt](https://github.com/maximhq/bifrost) décrit une API unique compatible OpenAI avec bascule automatique, répartition de charge, cache sémantique, budgets, interface web et prise en charge de MCP (Model Context Protocol). Un SDK Go est aussi documenté.",
          "Maxim indique que Bifrost ajoute moins de 200 microsecondes à 5 000 requêtes par seconde ; c'est le benchmark de l'éditeur."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Une commande lance la passerelle ; il faut Node.js pour npx ou un moteur Docker.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "npx",
            "Comment l’obtenir": "`npx -y @maximhq/bifrost`"
          },
          {
            Option: "Docker",
            "Comment l’obtenir": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            Option: "Version",
            "Comment l’obtenir": "Passerelle 2.10.0, publiée le 28 décembre 2026"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[maximhq/bifrost](https://github.com/maximhq/bifrost), Apache 2.0"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "L’interface web s’ouvre sur http://localhost:8080. Selon le [guide](https://docs.getbifrost.ai/quickstart/gateway/setting-up), réglages et journaux sont dans ~/.config/bifrost (Linux, macOS) ou %APPDATA%\\bifrost (Windows) ; avec Docker, montez un volume."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Bifrost",
        content: "**Définissez le jeton avant le premier démarrage, puis le mot de passe.**",
        numberedItems: [
          "Définissez un jeton : `export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`.",
          "Lancez `npx -y @maximhq/bifrost` ou, avec Docker, `docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`.",
          "Ouvrez `http://localhost:8080`, activez « Password protect the dashboard », saisissez nom et mot de passe, collez le jeton et enregistrez.",
          "Dans Models > Model Providers, ajoutez Ollama avec l'URL `http://localhost:11434` (depuis Docker Desktop, `host.docker.internal`).",
          "Pointez votre client OpenAI vers Bifrost avec un nom de modèle comme `ollama/llama3.1`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle requise",
        content: "**Le guide n'indique aucun minimum de mémoire ou de processeur.**",
        items: [
          "Il faut Node.js pour npx, ou un moteur Docker.",
          "Les modèles tournent sur votre serveur Ollama ou vLLM, qui détermine la mémoire requise.",
          "Dossier de données : `~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)."
        ]
      },
      features: {
        id: "key-features",
        title: "Ce que fait Bifrost",
        content: [
          "**Fonctions telles que la documentation les décrit.**"
        ],
        items: [
          "**Une seule API.** D’après le README, les clients OpenAI, Anthropic et Google GenAI existants peuvent pointer vers Bifrost.",
          "**Serveurs locaux.** La [liste des fournisseurs](https://docs.getbifrost.ai/providers/supported-providers/overview) inclut Ollama et vLLM ; la [page Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) suppose un serveur Ollama en marche.",
          "**Repli.** En cas d’échec, la requête passe à une autre clé, un autre fournisseur ou modèle.",
          "**Maîtrise des dépenses.** Clés virtuelles, budgets et limites de débit."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) et vLLM sont des backends locaux pris en charge.**",
        items: [
          "Ollama exige un serveur en marche et une URL de base explicite comme `http://localhost:11434`.",
          "vLLM tourne en général sur `http://localhost:8000` ; saisissez le nom exact du modèle chargé.",
          "Voix, transcription, lots et fichiers ne sont pas proposés par Ollama via Bifrost."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d'utilisation",
        content: "**Usages typiques :**",
        items: [
          "**Un point d'accès.** Pointez vos clients OpenAI, Anthropic ou Google GenAI vers Bifrost.",
          "**Local puis cloud.** Des bascules envoient la requête à un autre fournisseur en cas d'échec.",
          "**Limites d'équipe.** Distribuez des clés virtuelles avec budgets et limites de débit."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**Pièges à éviter :**",
        items: [
          "Exposer le port avant la création du compte administrateur.",
          "Démarrer sans `BIFROST_SETUP_TOKEN` : la création du compte est alors refusée ; redémarrez avec.",
          "Utiliser `localhost` pour Ollama dans un conteneur : cela désigne le conteneur lui-même.",
          "Lancer Docker sans volume monté : les réglages sont perdus à la suppression du conteneur."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Bifrost s’exécute où vous le lancez, mais les données vont là où vous les routez.** Une requête vers un fournisseur cloud lui parvient selon ses conditions ; une requête vers votre serveur Ollama ou vLLM reste dans votre réseau.",
          "La [politique de confidentialité](https://www.getmaxim.ai/privacy-policy) désigne H3 Labs Inc, à Mountain View en Californie, et couvre les services de Maxim."
        ],
        callouts: [
          {
            type: "note",
            text: "Le guide d'installation ne dit pas si la passerelle auto-hébergée envoie des statistiques d'usage à l'éditeur."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Limites et points ouverts",
        items: [
          "**Fonctions Enterprise.** Le README place l'équilibrage adaptatif, le clustering, les garde-fous et la passerelle MCP dans les déploiements Enterprise ; vérifiez l'édition.",
          "**Clés cloud.** Les fournisseurs cloud exigent toujours leurs clés API et facturent.",
          "**Version fixée.** Le guide conseille de fixer la version en hébergement ou en production."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Outil",
          "Licence",
          "Quand le préférer"
        ],
        rows: [
          {
            Outil: "[LiteLLM](/fr/power-local-llm/litellm-review)",
            Licence: "MIT, dossier Enterprise à part",
            "Quand le préférer": "Vous voulez un proxy Python avec suivi des coûts"
          },
          {
            Outil: "[Olla](/fr/power-local-llm/olla-review)",
            Licence: "Apache 2.0",
            "Quand le préférer": "Vous répartissez seulement entre vos propres serveurs"
          },
          {
            Outil: "[Aiursoft Ollama Gateway](/fr/power-local-llm/aiursoft-ollama-gateway-review)",
            Licence: "MIT avec principes ajoutés",
            "Quand le préférer": "Vous voulez clés API et audit devant Ollama"
          }
        ],
        note: "Vérifiez les conditions actuelles auprès de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Bifrost est-il gratuit ?",
            a: "Le dépôt est sous Apache 2.0 et la passerelle s'auto-héberge sans payer. Selon la [page produit](https://www.getmaxim.ai/bifrost), Enterprise est une offre payante."
          },
          {
            q: "Une nouvelle installation est-elle protégée par mot de passe ?",
            a: "Non. Selon le guide, une instance neuve n'en a pas ; ajoutez-en un avant de l'exposer."
          },
          {
            q: "Puis-je couper la journalisation des prompts ?",
            a: "Oui. `disable_content_logging` exclut le contenu des requêtes et réponses et conserve latence, coût et nombre de tokens."
          },
          {
            q: "Qui développe Bifrost ?",
            a: "Maxim, nom commercial de H3 Labs Inc, basée en Californie selon sa politique de confidentialité."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Bifrost est un bon choix pour les développeurs qui veulent une passerelle avec interface web pour des modèles locaux et cloud. Dès le premier jour, définissez le mot de passe et décidez de la journalisation des contenus. Pour simplement répartir la charge entre vos serveurs, un proxy plus petit peut suffire."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Guide d’installation Bifrost](https://docs.getbifrost.ai/quickstart/gateway/setting-up), mot de passe, jeton et dossier de données, consulté le 25 décembre 2026.",
          "[Documentation d’observabilité](https://docs.getbifrost.ai/features/observability/default), journalisation des requêtes.",
          "[Fournisseur Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) et [liste des fournisseurs](https://docs.getbifrost.ai/providers/supported-providers/overview), serveurs locaux.",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost), README, licence, versions et commits.",
          "[Page produit Bifrost](https://www.getmaxim.ai/bifrost), affirmations de l’éditeur et éditions.",
          "[Politique de confidentialité](https://www.getmaxim.ai/privacy-policy), exploitant et lieu."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "Avis [LiteLLM](/fr/power-local-llm/litellm-review) : passerelle multi-fournisseurs.",
          "Avis [Olla](/fr/power-local-llm/olla-review) : bascule entre serveurs de modèles.",
          "Avis [Aiursoft Ollama Gateway](/fr/power-local-llm/aiursoft-ollama-gateway-review) : clés devant Ollama.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : d’autres outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Bifrost Reseña: una API OpenAI para Ollama y la nube",
    seoTitle: "Bifrost Reseña: una API OpenAI para Ollama y la nube",
    intro: "[Bifrost](https://www.getmaxim.ai/bifrost) es una pasarela de IA Apache 2.0 de Maxim (H3 Labs Inc) que pone una API compatible con OpenAI delante de muchos proveedores, incluidos autoalojados como Ollama.",
    metaDescription: "Pasarela compatible con OpenAI delante de Ollama, vLLM y modelos en la nube. Instalación con npx y Docker, registro de datos, contraseña y alternativas.",
    twitterDescription: "Pasarela compatible con OpenAI delante de Ollama, vLLM y modelos en la nube. Instalación con npx y Docker, registro de datos, contraseña y alternativas.",
    audience: "Desarrolladores que quieren una dirección compatible con OpenAI para modelos locales y en la nube y necesitan saber qué expone y guarda una instalación nueva.",
    readTime: "4 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "opinión Bifrost",
    targetKeywords: [
      "opinión Bifrost",
      "bifrost pasarela ia",
      "bifrost o litellm",
      "maximhq bifrost",
      "bifrost ollama",
      "pasarela llm autoalojada",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Bifrost es una pasarela que alojas tú y que envía peticiones a servidores locales Ollama o vLLM y a modelos en la nube desde una sola dirección compatible con OpenAI, con respaldo.** Define un token de instalación y una contraseña antes de que otros lleguen al puerto.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Bifrost enrutar a modelos locales?",
        answer: "Sí. Ollama y vLLM son proveedores listados; indicas la dirección de tu servidor. Antes de compartir el puerto, define el token y la contraseña del panel.",
        bullets: [
          "Un solo comando con npx o Docker.",
          "Una instancia nueva no tiene contraseña.",
          "Con Docker en tu equipo, publica el puerto como `-p 127.0.0.1:8080:8080`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Bifrost",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Bifrost?",
        anchor: "what-is-bifrost"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Bifrost",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Qué hace Bifrost",
        anchor: "key-features"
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
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Límites y puntos abiertos",
        anchor: "limits"
      },
      {
        label: "Competidores y alternativas",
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
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bifrost es una pasarela autoalojada que envía peticiones de IA a muchos proveedores mediante una interfaz compatible con OpenAI."
          },
          {
            type: "plain-terms",
            text: "Tus aplicaciones hablan con Bifrost, que pasa cada petición al modelo elegido, cambia de proveedor si falla y registra el uso."
          }
        ],
        items: [
          "Destacado: una API compatible con OpenAI para modelos locales y en la nube, con respaldo e interfaz web.",
          "Última versión de la pasarela: 2.10.0 (28 de diciembre de 2026).",
          "Licencia: Apache 2.0; la edición Enterprise se vende aparte.",
          "Modelos locales: Ollama y vLLM están listados."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Bifrost de forma práctica. Esta reseña se basa en las páginas y el repositorio del desarrollador."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Bifrost",
        content: "**Decide quién puede llegar al puerto y qué se puede registrar.**",
        items: [
          "Contraseña: según la [guía de instalación](https://docs.getbifrost.ai/quickstart/gateway/setting-up), una instancia nueva no tiene y quien llegue al puerto puede abrir el panel y la API de administración.",
          "Contenido registrado: la [documentación de observabilidad](https://docs.getbifrost.ai/features/observability/default) indica que peticiones y respuestas se capturan automáticamente; `disable_content_logging` conserva los datos de uso sin el contenido.",
          "Local no es automático: las peticiones a un proveedor en la nube salen de tu equipo.",
          "TLS: para alojamiento o producción, la guía pide autenticación y TLS, con una versión de imagen fija."
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "¿Qué es Bifrost?",
        content: [
          "**Bifrost es un servidor entre tus aplicaciones y los proveedores de modelos.** El [repositorio](https://github.com/maximhq/bifrost) describe una API única compatible con OpenAI con conmutación por error, balanceo de carga, caché semántica, presupuestos, interfaz web y soporte de MCP (Model Context Protocol). También documenta un SDK de Go.",
          "Maxim afirma que Bifrost añade menos de 200 microsegundos a 5.000 peticiones por segundo; es un benchmark del propio fabricante."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Un comando arranca la pasarela; necesitas Node.js para npx o un motor Docker.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "npx",
            "Cómo obtenerlo": "`npx -y @maximhq/bifrost`"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            "Opción": "Versión",
            "Cómo obtenerlo": "Pasarela 2.10.0, publicada el 28 de diciembre de 2026"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[maximhq/bifrost](https://github.com/maximhq/bifrost), Apache 2.0"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "La interfaz web está en http://localhost:8080. Según la [guía](https://docs.getbifrost.ai/quickstart/gateway/setting-up), ajustes y registros se guardan en ~/.config/bifrost (Linux, macOS) o %APPDATA%\\bifrost (Windows); con Docker, monta un volumen."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Bifrost",
        content: "**Define el token antes del primer arranque y después la contraseña.**",
        numberedItems: [
          "Define un token: `export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`.",
          "Arranca con `npx -y @maximhq/bifrost` o, con Docker, `docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`.",
          "Abre `http://localhost:8080`, activa “Password protect the dashboard”, introduce usuario y contraseña, pega el token y guarda.",
          "En Models > Model Providers añade Ollama con la URL `http://localhost:11434` (desde Docker Desktop usa `host.docker.internal`).",
          "Apunta tu cliente de OpenAI a Bifrost con un nombre como `ollama/llama3.1`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**La guía no indica mínimos de memoria ni de CPU.**",
        items: [
          "Necesitas Node.js para npx o un motor Docker.",
          "Los modelos se ejecutan en tu servidor Ollama o vLLM, que determina la memoria necesaria.",
          "Carpeta de datos: `~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)."
        ]
      },
      features: {
        id: "key-features",
        title: "Qué hace Bifrost",
        content: [
          "**Funciones según la documentación del proyecto.**"
        ],
        items: [
          "**Una sola API.** Según el README, los clientes existentes de OpenAI, Anthropic y Google GenAI pueden apuntar a Bifrost.",
          "**Servidores locales.** La [lista de proveedores](https://docs.getbifrost.ai/providers/supported-providers/overview) incluye Ollama y vLLM; la [página de Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) exige un servidor Ollama en marcha.",
          "**Alternativas ante fallos.** La petición pasa a otra clave, proveedor o modelo.",
          "**Control de gasto.** Claves virtuales, presupuestos y límites de uso."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: "**[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) y vLLM son backends locales compatibles.**",
        items: [
          "Ollama necesita un servidor en marcha y una URL base explícita como `http://localhost:11434`.",
          "vLLM suele estar en `http://localhost:8000`; escribe el nombre exacto del modelo cargado.",
          "Voz, transcripción, lotes y archivos no se ofrecen con Ollama a través de Bifrost."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Usos típicos:**",
        items: [
          "**Un único punto de acceso.** Apunta clientes de OpenAI, Anthropic o Google GenAI a Bifrost.",
          "**Primero local, luego nube.** Con respaldos la petición pasa a otro proveedor si uno falla.",
          "**Límites de equipo.** Emite claves virtuales con presupuestos y límites de uso."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Errores que conviene evitar:**",
        items: [
          "Exponer el puerto antes de crear la cuenta de administrador.",
          "Arrancar sin `BIFROST_SETUP_TOKEN`: se rechaza la creación de la cuenta; reinicia con él.",
          "Usar `localhost` para Ollama dentro de un contenedor: apunta al propio contenedor.",
          "Usar Docker sin volumen montado: se pierden los ajustes al borrar el contenedor."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Bifrost se ejecuta donde tú lo arrancas, pero los datos van adonde los enrutes.** Una petición a un proveedor en la nube llega a él bajo sus condiciones; una petición a tu servidor Ollama o vLLM se queda en tu red.",
          "La [política de privacidad](https://www.getmaxim.ai/privacy-policy) nombra a H3 Labs Inc, de Mountain View (California), y cubre los servicios de Maxim."
        ],
        callouts: [
          {
            type: "note",
            text: "La guía de instalación no dice si la pasarela autoalojada envía estadísticas de uso al fabricante."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Límites y puntos abiertos",
        items: [
          "**Funciones Enterprise.** El README sitúa el balanceo adaptativo, el clustering, las barreras y la pasarela MCP en despliegues Enterprise; revisa la edición.",
          "**Claves de la nube.** Los proveedores en la nube siguen pidiendo sus claves API y cobran.",
          "**Fijar versión.** La guía aconseja fijar la versión en alojamiento o producción."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Herramienta",
          "Licencia",
          "Cuándo encaja mejor"
        ],
        rows: [
          {
            Herramienta: "[LiteLLM](/es/power-local-llm/litellm-review)",
            Licencia: "MIT, carpeta Enterprise aparte",
            "Cuándo encaja mejor": "Quieres un proxy Python con control de costes"
          },
          {
            Herramienta: "[Olla](/es/power-local-llm/olla-review)",
            Licencia: "Apache 2.0",
            "Cuándo encaja mejor": "Solo repartes carga entre tus propios servidores"
          },
          {
            Herramienta: "[Aiursoft Ollama Gateway](/es/power-local-llm/aiursoft-ollama-gateway-review)",
            Licencia: "MIT con principios añadidos",
            "Cuándo encaja mejor": "Quieres claves API y auditoría delante de Ollama"
          }
        ],
        note: "Comprueba las condiciones actuales de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Bifrost es gratis?",
            a: "El repositorio es Apache 2.0 y la pasarela se puede alojar sin pagar. Según la [página del producto](https://www.getmaxim.ai/bifrost), Enterprise es de pago."
          },
          {
            q: "¿Una instalación nueva tiene contraseña?",
            a: "No. Según la guía, una instancia nueva no tiene contraseña; añade una antes de exponerla."
          },
          {
            q: "¿Puedo desactivar el registro de prompts?",
            a: "Sí. `disable_content_logging` omite el contenido de peticiones y respuestas y conserva latencia, coste y tokens."
          },
          {
            q: "¿Quién desarrolla Bifrost?",
            a: "Maxim, nombre comercial de H3 Labs Inc, con sede en California según su política de privacidad."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Bifrost es una buena opción para quienes quieren una pasarela con interfaz web para modelos locales y en la nube. El primer día, pon la contraseña del panel y decide sobre el registro de contenido. Si solo repartes carga entre tus servidores, quizá baste un proxy más pequeño."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Guía de instalación de Bifrost](https://docs.getbifrost.ai/quickstart/gateway/setting-up), contraseña, token y carpeta de datos, consultada el 25 de diciembre de 2026.",
          "[Documentación de observabilidad](https://docs.getbifrost.ai/features/observability/default), registro de peticiones.",
          "[Proveedor Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) y [lista de proveedores](https://docs.getbifrost.ai/providers/supported-providers/overview), servidores locales.",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost), README, licencia, versiones y commits.",
          "[Página de Bifrost](https://www.getmaxim.ai/bifrost), afirmaciones del fabricante y ediciones.",
          "[Política de privacidad](https://www.getmaxim.ai/privacy-policy), responsable y ubicación."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "Análisis de [LiteLLM](/es/power-local-llm/litellm-review): pasarela para muchos proveedores.",
          "Análisis de [Olla](/es/power-local-llm/olla-review): conmutación entre servidores.",
          "Análisis de [Aiursoft Ollama Gateway](/es/power-local-llm/aiursoft-ollama-gateway-review): claves delante de Ollama.",
          "[Directorio de software de IA local](/es/directory): más herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Bifrost Análise: uma API OpenAI para Ollama e nuvem",
    seoTitle: "Bifrost Análise: uma API OpenAI para Ollama e nuvem",
    intro: "O [Bifrost](https://www.getmaxim.ai/bifrost) é um gateway de IA Apache 2.0 da Maxim (H3 Labs Inc) que coloca uma API compatível com OpenAI à frente de muitos provedores, inclusive auto-hospedados como o Ollama.",
    metaDescription: "Um gateway compatível com OpenAI à frente do Ollama, vLLM e modelos em nuvem. Instalação com npx e Docker, ajustes de log e de senha, e alternativas.",
    twitterDescription: "Um gateway compatível com OpenAI à frente do Ollama, vLLM e modelos em nuvem. Instalação com npx e Docker, ajustes de log e de senha, e alternativas.",
    audience: "Desenvolvedores que querem um endereço compatível com OpenAI para modelos locais e na nuvem e precisam saber o que uma instalação nova expõe e registra.",
    readTime: "4 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise Bifrost",
    targetKeywords: [
      "análise Bifrost",
      "bifrost gateway de ia",
      "bifrost ou litellm",
      "maximhq bifrost",
      "bifrost ollama",
      "gateway llm self-hosted",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Bifrost é um gateway que você hospeda e que envia requisições a servidores locais Ollama ou vLLM e a modelos em nuvem por um único endereço compatível com OpenAI, com fallback.** Defina um token de instalação e uma senha antes que outros alcancem a porta.",
    quickAnswerTop: {
      pt: {
        question: "O Bifrost roteia para modelos locais?",
        answer: "Sim. Ollama e vLLM são provedores listados; você informa o endereço do seu servidor. Antes de compartilhar a porta, defina o token e a senha do painel.",
        bullets: [
          "Um comando com npx ou Docker.",
          "Uma instância nova não tem senha.",
          "No Docker da sua máquina, publique a porta como `-p 127.0.0.1:8080:8080`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Bifrost",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Bifrost?",
        anchor: "what-is-bifrost"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Bifrost",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "O que o Bifrost faz",
        anchor: "key-features"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Limites e pontos em aberto",
        anchor: "limits"
      },
      {
        label: "Concorrentes e alternativas",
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
        label: "Leia também",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Bifrost é um gateway self-hosted que encaminha pedidos de IA a muitos provedores por uma interface compatível com OpenAI."
          },
          {
            type: "plain-terms",
            text: "Seus aplicativos falam com o Bifrost, que envia cada pedido ao modelo escolhido, troca de provedor em caso de falha e registra o uso."
          }
        ],
        items: [
          "Destaque: uma API compatível com OpenAI para modelos locais e em nuvem, com fallback e interface web.",
          "Versão mais recente do gateway: 2.10.0 (28 de dezembro de 2026).",
          "Licença: Apache 2.0; a edição Enterprise é vendida à parte.",
          "Modelos locais: Ollama e vLLM estão listados."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou Bifrost na prática. Esta análise se baseia nas páginas e no repositório do desenvolvedor."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Bifrost",
        content: "**Defina quem alcança a porta e o que pode ir para o log.**",
        items: [
          "Senha: segundo o [guia de instalação](https://docs.getbifrost.ai/quickstart/gateway/setting-up), uma instância nova não tem, e quem alcançar a porta abre o painel e a API de administração.",
          "Conteúdo em log: a [documentação de observabilidade](https://docs.getbifrost.ai/features/observability/default) diz que requisições e respostas são capturadas automaticamente; `disable_content_logging` mantém os dados de uso sem o conteúdo.",
          "Local não é automático: requisições a um provedor em nuvem saem da sua máquina.",
          "TLS: para hospedagem ou produção, o guia pede autenticação e TLS, com versão de imagem fixa."
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "O que é o Bifrost?",
        content: [
          "**O Bifrost é um servidor entre os seus aplicativos e os provedores de modelos.** O [repositório](https://github.com/maximhq/bifrost) descreve uma API única compatível com OpenAI, com failover automático, balanceamento de carga, cache semântico, orçamentos, interface web e suporte a MCP (Model Context Protocol). Há também um SDK em Go.",
          "A Maxim afirma que o Bifrost acrescenta menos de 200 microssegundos a 5.000 requisições por segundo; é um benchmark do próprio fabricante."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Um comando inicia o gateway; é preciso Node.js para o npx ou um motor Docker.**"
        ],
        columns: [
          "Opção",
          "Onde baixar"
        ],
        rows: [
          {
            "Opção": "npx",
            "Onde baixar": "`npx -y @maximhq/bifrost`"
          },
          {
            "Opção": "Docker",
            "Onde baixar": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            "Opção": "Versão",
            "Onde baixar": "Gateway 2.10.0, lançado em 28 de dezembro de 2026"
          },
          {
            "Opção": "Site",
            "Onde baixar": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            "Opção": "Código-fonte",
            "Onde baixar": "[maximhq/bifrost](https://github.com/maximhq/bifrost), Apache 2.0"
          },
          {
            "Opção": "Privacidade",
            "Onde baixar": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "A interface web abre em http://localhost:8080. Segundo o [guia](https://docs.getbifrost.ai/quickstart/gateway/setting-up), configurações e registros ficam em ~/.config/bifrost (Linux, macOS) ou %APPDATA%\\bifrost (Windows); com Docker, monte um volume."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Bifrost",
        content: "**Defina o token antes da primeira inicialização e depois a senha.**",
        numberedItems: [
          "Defina um token: `export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`.",
          "Inicie com `npx -y @maximhq/bifrost` ou, no Docker, `docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`.",
          "Abra `http://localhost:8080`, ative “Password protect the dashboard”, informe usuário e senha, cole o token e salve.",
          "Em Models > Model Providers adicione o Ollama com a URL `http://localhost:11434` (do Docker Desktop use `host.docker.internal`).",
          "Aponte seu cliente OpenAI para o Bifrost com um nome como `ollama/llama3.1`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**O guia não informa mínimos de memória ou CPU.**",
        items: [
          "Você precisa de Node.js para npx, ou de um motor Docker.",
          "Os modelos rodam no seu servidor Ollama ou vLLM, que define a memória necessária.",
          "Pasta de dados: `~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)."
        ]
      },
      features: {
        id: "key-features",
        title: "O que o Bifrost faz",
        content: [
          "**Recursos conforme a documentação do projeto.**"
        ],
        items: [
          "**Uma só API.** Segundo o README, clientes OpenAI, Anthropic e Google GenAI existentes podem apontar para o Bifrost.",
          "**Servidores locais.** A [lista de provedores](https://docs.getbifrost.ai/providers/supported-providers/overview) inclui Ollama e vLLM; a [página do Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) exige um servidor Ollama em execução.",
          "**Contingência.** Em caso de falha, o pedido vai para outra chave, provedor ou modelo.",
          "**Controle de gastos.** Chaves virtuais, orçamentos e limites de taxa."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) e vLLM são backends locais suportados.**",
        items: [
          "O Ollama precisa de um servidor em execução e uma URL base explícita como `http://localhost:11434`.",
          "O vLLM costuma rodar em `http://localhost:8000`; informe o nome exato do modelo carregado.",
          "Voz, transcrição, lotes e arquivos não são oferecidos com o Ollama via Bifrost."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Usos típicos:**",
        items: [
          "**Um único endpoint.** Aponte clientes OpenAI, Anthropic ou Google GenAI para o Bifrost.",
          "**Local primeiro, nuvem depois.** Com fallbacks, a requisição vai a outro provedor se um falhar.",
          "**Limites de equipe.** Emita chaves virtuais com orçamentos e limites de taxa."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**Erros a evitar:**",
        items: [
          "Expor a porta antes de criar a conta de administrador.",
          "Iniciar sem `BIFROST_SETUP_TOKEN`: a criação da conta é recusada; reinicie com ele.",
          "Usar `localhost` para o Ollama dentro de um contêiner: aponta para o próprio contêiner.",
          "Rodar o Docker sem volume montado: os ajustes somem ao remover o contêiner."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O Bifrost roda onde você o inicia, mas os dados vão para onde você os roteia.** Um pedido a um provedor na nuvem chega a ele sob os termos dele; um pedido ao seu servidor Ollama ou vLLM fica na sua rede.",
          "A [política de privacidade](https://www.getmaxim.ai/privacy-policy) cita a H3 Labs Inc, de Mountain View, Califórnia, e cobre os serviços da Maxim."
        ],
        callouts: [
          {
            type: "note",
            text: "O guia de instalação não diz se o gateway auto-hospedado envia estatísticas de uso ao fabricante."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "Limites e pontos em aberto",
        items: [
          "**Recursos Enterprise.** O README coloca balanceamento adaptativo, clustering, guardrails e gateway MCP em implantações Enterprise; confira a edição.",
          "**Chaves de nuvem.** Provedores em nuvem continuam exigindo chaves de API e cobrando.",
          "**Fixar versão.** O guia aconselha fixar a versão em hospedagem ou produção."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Ferramenta",
          "Licença",
          "Quando é melhor"
        ],
        rows: [
          {
            Ferramenta: "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Licença": "MIT, pasta Enterprise à parte",
            "Quando é melhor": "Você quer um proxy Python com controle de custos"
          },
          {
            Ferramenta: "[Olla](/pt/power-local-llm/olla-review)",
            "Licença": "Apache 2.0",
            "Quando é melhor": "Você só distribui carga entre seus próprios servidores"
          },
          {
            Ferramenta: "[Aiursoft Ollama Gateway](/pt/power-local-llm/aiursoft-ollama-gateway-review)",
            "Licença": "MIT com princípios adicionados",
            "Quando é melhor": "Você quer chaves de API e auditoria na frente do Ollama"
          }
        ],
        note: "Confira os termos atuais em cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Bifrost é grátis?",
            a: "O repositório é Apache 2.0 e o gateway pode ser hospedado sem pagar. Segundo a [página do produto](https://www.getmaxim.ai/bifrost), o Enterprise é pago."
          },
          {
            q: "Uma instalação nova tem senha?",
            a: "Não. Segundo o guia, uma instância nova não tem senha; adicione uma antes de expô-la."
          },
          {
            q: "Posso desligar o log de prompts?",
            a: "Sim. `disable_content_logging` omite o conteúdo de requisições e respostas e mantém latência, custo e tokens."
          },
          {
            q: "Quem desenvolve o Bifrost?",
            a: "A Maxim, nome comercial da H3 Labs Inc, sediada na Califórnia segundo a política de privacidade."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Bifrost é uma boa escolha para quem quer um gateway com interface web para modelos locais e em nuvem. No primeiro dia, defina a senha do painel e decida sobre o log de conteúdo. Se você só distribui carga entre os próprios servidores, um proxy menor pode bastar."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Guia de instalação do Bifrost](https://docs.getbifrost.ai/quickstart/gateway/setting-up), senha, token e pasta de dados, lido em 25 de dezembro de 2026.",
          "[Documentação de observabilidade](https://docs.getbifrost.ai/features/observability/default), registro de pedidos.",
          "[Provedor Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) e [lista de provedores](https://docs.getbifrost.ai/providers/supported-providers/overview), servidores locais.",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost), README, licença, releases e commits.",
          "[Página do Bifrost](https://www.getmaxim.ai/bifrost), afirmações do fabricante e edições.",
          "[Política de privacidade](https://www.getmaxim.ai/privacy-policy), operadora e local."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "Análise do [LiteLLM](/pt/power-local-llm/litellm-review): gateway para muitos provedores.",
          "Análise do [Olla](/pt/power-local-llm/olla-review): failover entre servidores.",
          "Análise do [Aiursoft Ollama Gateway](/pt/power-local-llm/aiursoft-ollama-gateway-review): chaves na frente do Ollama.",
          "[Diretório de software de IA local](/pt/directory): mais ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Bifrostレビュー：Ollamaとクラウドを1つのAPIで",
    seoTitle: "Bifrostレビュー：ローカルとクラウドを1つのAPI",
    intro: "[Bifrost](https://www.getmaxim.ai/bifrost)はMaxim（H3 Labs Inc）のApache 2.0ライセンスのAIゲートウェイで、Ollamaのようなセルフホストを含む多数のプロバイダーを1つのOpenAI互換APIにまとめます。",
    metaDescription: "Ollama、vLLM、クラウドモデルをまとめるOpenAI互換ゲートウェイ。npxとDockerの手順、ログとパスワードの設定、代替ツールを解説。",
    twitterDescription: "Ollama、vLLM、クラウドモデルをまとめるOpenAI互換ゲートウェイ。npxとDockerの手順、ログとパスワードの設定、代替ツールを解説。",
    audience: "ローカルとクラウドのモデルを1つのOpenAI互換窓口で使いたい開発者向けに、初期状態で公開・記録されるものを整理します。",
    readTime: "4分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Bifrost レビュー",
    targetKeywords: [
      "Bifrost レビュー",
      "bifrost aiゲートウェイ",
      "bifrost litellm 比較",
      "maximhq bifrost",
      "bifrost ollama",
      "llmゲートウェイ セルフホスト",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Bifrostは自分で運用するゲートウェイで、1つのOpenAI互換アドレスからローカルのOllama・vLLMとクラウドモデルにリクエストを送り、フォールバックもできます。** 他の人がポートに届く前に、セットアップトークンとパスワードを設定してください。",
    quickAnswerTop: {
      ja: {
        question: "Bifrostはローカルモデルに転送できますか？",
        answer: "はい。OllamaとvLLMは対応プロバイダーで、サーバーのアドレスを指定します。ポートを共有する前に、セットアップトークンとダッシュボードのパスワードを設定してください。",
        bullets: [
          "npxまたはDockerの1コマンドで起動します。",
          "初期状態のインスタンスにはパスワードがありません。",
          "自分のPCでDockerを使う場合は`-p 127.0.0.1:8080:8080`で公開します。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Bifrostをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Bifrostとは",
        anchor: "what-is-bifrost"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Bifrostのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作に必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "Bifrostの主な機能",
        anchor: "key-features"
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
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "制約と未確認の点",
        anchor: "limits"
      },
      {
        label: "競合と代替候補",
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
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bifrostは、OpenAI互換の窓口で多数の提供元へAIの要求を中継するセルフホスト型ゲートウェイです。"
          },
          {
            type: "plain-terms",
            text: "アプリはBifrostと通信し、Bifrostは選んだモデルに要求を渡し、失敗時は別の提供元に切り替え、利用状況を記録します。"
          }
        ],
        items: [
          "特長：ローカルとクラウドのモデルを1つのOpenAI互換APIで扱え、フォールバックとWeb画面があります。",
          "ゲートウェイ最新版：2.10.0（2026年12月28日）。",
          "ライセンス：Apache 2.0。Enterprise版は別売りです。",
          "ローカルモデル：OllamaとvLLMに対応します。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはBifrostを実機で検証していません。本レビューは開発元の公開ページとリポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bifrostをインストールする前に",
        content: "**誰がポートに届くか、ログに何を残すかを決めてください。**",
        items: [
          "パスワード：[セットアップガイド](https://docs.getbifrost.ai/quickstart/gateway/setting-up)によると、初期状態にはなく、ポートに届く人はダッシュボードと管理APIを開けます。",
          "ログの内容：[オブザーバビリティの文書](https://docs.getbifrost.ai/features/observability/default)によるとリクエストと応答は自動で記録されます。`disable_content_logging`で内容を除き利用データだけ残せます。",
          "自動でローカルになるわけではありません。クラウド宛てのリクエストはPCの外に出ます。",
          "TLS：公開や本番運用では、認証とTLS、固定したイメージ版を使うようガイドは求めています。"
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "Bifrostとは",
        content: [
          "**Bifrostはアプリとモデル提供元の間に置くサーバーです。** [リポジトリ](https://github.com/maximhq/bifrost)は、自動フェイルオーバー、負荷分散、意味キャッシュ、予算管理、Web画面、MCP対応を備えた単一のOpenAI互換APIと説明しています。Go SDKもあります。",
          "MaximはBifrostの追加遅延が毎秒5,000リクエストで200マイクロ秒未満だとしています。これは開発元自身のベンチマークです。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**コマンド1つで起動します。npxにはNode.js、または Docker環境が必要です。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "npx",
            "入手先": "`npx -y @maximhq/bifrost`"
          },
          {
            "項目": "Docker",
            "入手先": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            "項目": "バージョン",
            "入手先": "ゲートウェイ2.10.0（2026年12月28日公開）"
          },
          {
            "項目": "公式サイト",
            "入手先": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[maximhq/bifrost](https://github.com/maximhq/bifrost)、Apache 2.0"
          },
          {
            "項目": "プライバシー",
            "入手先": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "Web画面はhttp://localhost:8080です。[手順書](https://docs.getbifrost.ai/quickstart/gateway/setting-up)によると、設定と記録はLinux・macOSで~/.config/bifrost、Windowsで%APPDATA%\\bifrostに保存されます。Dockerではボリュームを指定してください。"
      },
      setup: {
        id: "setup",
        title: "Bifrostのセットアップ手順",
        content: "**初回起動の前にトークンを設定し、その後パスワードを設定します。**",
        numberedItems: [
          "トークンを設定：`export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`。",
          "`npx -y @maximhq/bifrost`、またはDockerなら`docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`で起動します。",
          "`http://localhost:8080`を開き「Password protect the dashboard」を有効にし、ユーザー名とパスワードを入力、トークンを貼り付けて保存します。",
          "Models > Model ProvidersでOllamaを追加し、URLを`http://localhost:11434`にします（Docker Desktopからは`host.docker.internal`）。",
          "OpenAIクライアントをBifrostに向け、`ollama/llama3.1`のようなモデル名を使います。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "動作に必要なハードウェア",
        content: "**ガイドは最低限のメモリやCPUを示していません。**",
        items: [
          "npxにはNode.js、そうでなければDockerが必要です。",
          "モデルはOllamaやvLLMのサーバーで動くため、必要メモリはそこで決まります。",
          "データフォルダー：`~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)。"
        ]
      },
      features: {
        id: "key-features",
        title: "Bifrostの主な機能",
        content: [
          "**プロジェクトの文書に記載の機能です。**"
        ],
        items: [
          "**単一API。** READMEによると、既存のOpenAI・Anthropic・Google GenAIクライアントを向け先変更できます。",
          "**ローカル接続。** [提供元一覧](https://docs.getbifrost.ai/providers/supported-providers/overview)にOllamaとvLLMがあります。[Ollamaのページ](https://docs.getbifrost.ai/providers/supported-providers/ollama)は稼働中のOllamaサーバーを前提とします。",
          "**切り替え。** 失敗時は別のキー、提供元、モデルに移ります。",
          "**費用管理。** 仮想キー、予算、レート制限。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: "**[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama)とvLLMがローカルのバックエンドとして使えます。**",
        items: [
          "Ollamaは起動中のサーバーと`http://localhost:11434`のような明示的なベースURLが必要です。",
          "vLLMは通常`http://localhost:8000`で動きます。読み込んだモデル名を正確に入力します。",
          "音声、文字起こし、バッチ、ファイル操作はBifrost経由のOllamaでは使えません。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**主な使い方です。**",
        items: [
          "**アプリの窓口を1つに。** OpenAI、Anthropic、Google GenAIのクライアントをBifrostに向けます。",
          "**まずローカル、失敗時はクラウド。** フォールバックで別のプロバイダーに切り替えます。",
          "**チームの制限。** 予算とレート制限付きの仮想キーを発行します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**避けたいミスです。**",
        items: [
          "管理者アカウントを作る前にポートを公開すること。",
          "`BIFROST_SETUP_TOKEN`なしで起動すると管理者作成が拒否されます。設定して再起動します。",
          "コンテナ内でOllamaに`localhost`を使うこと。コンテナ自身を指します。",
          "ボリュームを付けずにDockerを使い、コンテナ削除で設定を失うこと。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**Bifrostは起動した場所で動きますが、データは経路を指定した先へ送られます。** クラウド提供元への要求はその事業者の条件で届き、自分のOllamaやvLLMへの要求はネットワーク内にとどまります。",
          "[プライバシーポリシー](https://www.getmaxim.ai/privacy-policy)は、カリフォルニア州マウンテンビューのH3 Labs Incを明記し、Maximのサービスが対象です。"
        ],
        callouts: [
          {
            type: "note",
            text: "セットアップガイドには、セルフホストのゲートウェイが利用統計を開発元に送るかの記載がありません。"
          }
        ]
      },
      limits: {
        id: "limits",
        title: "制約と未確認の点",
        items: [
          "**Enterprise機能。** READMEは適応型負荷分散、クラスタリング、ガードレール、MCPゲートウェイをEnterprise向けに挙げています。版を確認してください。",
          "**クラウドのキー。** クラウドの利用にはAPIキーと料金が引き続き必要です。",
          "**版の固定。** ガイドは公開・本番運用で版の固定を勧めています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替候補",
        itemHeadings: true,
        columns: [
          "ツール",
          "ライセンス",
          "向いている場合"
        ],
        rows: [
          {
            "ツール": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "ライセンス": "MIT（Enterprise部分は別）",
            "向いている場合": "費用追跡付きのPython製プロキシが欲しい"
          },
          {
            "ツール": "[Olla](/ja/power-local-llm/olla-review)",
            "ライセンス": "Apache 2.0",
            "向いている場合": "自分のモデルサーバー間の振り分けだけでよい"
          },
          {
            "ツール": "[Aiursoft Ollama Gateway](/ja/power-local-llm/aiursoft-ollama-gateway-review)",
            "ライセンス": "MIT（独自の原則を追記）",
            "向いている場合": "Ollamaの前にAPIキーと監査が欲しい"
          }
        ],
        note: "最新の条件は各プロジェクトで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Bifrostは無料ですか？",
            a: "リポジトリはApache 2.0で、支払いなしにセルフホストできます。[製品ページ](https://www.getmaxim.ai/bifrost)によるとEnterpriseは有料です。"
          },
          {
            q: "新規インストールはパスワードで保護されていますか？",
            a: "いいえ。ガイドによると初期状態にはパスワードがないため、公開前に設定してください。"
          },
          {
            q: "プロンプトの記録は止められますか？",
            a: "はい。`disable_content_logging`で内容を除き、遅延、費用、トークン数は残ります。"
          },
          {
            q: "開発元はどこですか？",
            a: "H3 Labs Incの商号であるMaximで、プライバシーポリシーによると所在地はカリフォルニアです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "ローカルとクラウドのモデルをWeb画面付きの1つのゲートウェイでまとめたい開発者に向いています。初日にパスワードを設定し、内容ログの扱いを決めてください。自前サーバー間の負荷分散だけなら、より小さなプロキシで足りることもあります。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Bifrost導入手順](https://docs.getbifrost.ai/quickstart/gateway/setting-up)：パスワード、トークン、データ保存先（2026年12月25日確認）。",
          "[可観測性の資料](https://docs.getbifrost.ai/features/observability/default)：要求の記録。",
          "[Ollama提供元](https://docs.getbifrost.ai/providers/supported-providers/ollama)と[提供元一覧](https://docs.getbifrost.ai/providers/supported-providers/overview)：ローカル接続。",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost)：README、ライセンス、リリース、コミット。",
          "[Bifrost製品ページ](https://www.getmaxim.ai/bifrost)：開発元の主張とエディション。",
          "[プライバシーポリシー](https://www.getmaxim.ai/privacy-policy)：運営者と所在地。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LiteLLM](/ja/power-local-llm/litellm-review)レビュー：多数の提供元向けゲートウェイ。",
          "[Olla](/ja/power-local-llm/olla-review)レビュー：モデルサーバーの切り替え。",
          "[Aiursoft Ollama Gateway](/ja/power-local-llm/aiursoft-ollama-gateway-review)レビュー：Ollamaの前のキー管理。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Bifrost 评测：一个接口连接 Ollama 和云端模型",
    seoTitle: "Bifrost 评测：一个接口连接 Ollama 和云端模型",
    intro: "[Bifrost](https://www.getmaxim.ai/bifrost) 是 Maxim（H3 Labs Inc）推出的 Apache 2.0 AI 网关，用一个兼容 OpenAI 的接口对接众多模型服务商，也包括 Ollama 等自托管服务。",
    metaDescription: "用一个兼容 OpenAI 的网关统一 Ollama、vLLM 和云端模型。本文介绍 npx 与 Docker 安装步骤、日志与密码设置，以及可以考虑的几款替代工具。",
    twitterDescription: "用一个兼容 OpenAI 的网关统一 Ollama、vLLM 和云端模型。本文介绍 npx 与 Docker 安装步骤、日志与密码设置，以及可以考虑的几款替代工具。",
    audience: "适合想用一个兼容 OpenAI 的地址调用本地和云端模型，并需要了解新装实例会暴露和记录什么的开发者。",
    readTime: "阅读约4分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Bifrost 评测",
    targetKeywords: [
      "Bifrost 评测",
      "bifrost AI 网关",
      "bifrost 对比 litellm",
      "maximhq bifrost",
      "bifrost ollama",
      "自托管 LLM 网关",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Bifrost 是自行部署的网关，通过一个兼容 OpenAI 的地址把请求发给本地 Ollama、vLLM 和云端模型，并支持故障转移。** 在他人能访问端口之前，请设置安装令牌和控制台密码。",
    quickAnswerTop: {
      zh: {
        question: "Bifrost 能转发到本地模型吗？",
        answer: "可以。Ollama 和 vLLM 在支持列表中，填写服务器地址即可。共享端口前请设置安装令牌和控制台密码。",
        bullets: [
          "一条 npx 或 Docker 命令即可启动。",
          "全新实例没有密码。",
          "在本机用 Docker 时以 `-p 127.0.0.1:8080:8080` 发布端口。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Bifrost 之前",
        anchor: "before-you-install"
      },
      {
        label: "Bifrost 是什么",
        anchor: "what-is-bifrost"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "Bifrost 安装与设置步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "Bifrost 能做什么",
        anchor: "key-features"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "限制与未确认事项",
        anchor: "limits"
      },
      {
        label: "竞品与替代方案",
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
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bifrost 是自托管网关，通过兼容 OpenAI 的接口把 AI 请求转发给多家服务商。"
          },
          {
            type: "plain-terms",
            text: "应用只与 Bifrost 通信，它把请求交给选定的模型，出错时切换服务商，并记录用量。"
          }
        ],
        items: [
          "亮点：本地与云端模型共用一个兼容 OpenAI 的接口，带故障转移和网页界面。",
          "网关最新版本：2.10.0（2026 年 12 月 28 日）。",
          "许可证：Apache 2.0；Enterprise 版单独出售。",
          "本地模型：支持 Ollama 和 vLLM。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Bifrost 进行实际上手测试。本文依据开发者的公开页面和代码仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Bifrost 之前",
        content: "**先决定谁能访问端口、日志里能记录什么。**",
        items: [
          "密码：据[安装指南](https://docs.getbifrost.ai/quickstart/gateway/setting-up)，全新实例没有密码，能访问端口的人即可打开控制台和管理接口。",
          "日志内容：[可观测性文档](https://docs.getbifrost.ai/features/observability/default)称请求和响应会自动记录；`disable_content_logging` 可只保留用量数据而不记录内容。",
          "并非自动本地：发往云端服务商的请求会离开你的电脑。",
          "TLS：托管或生产部署时，指南要求启用认证和 TLS，并固定镜像版本。"
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "Bifrost 是什么",
        content: [
          "**Bifrost 是位于应用和模型服务商之间的服务器。** [代码仓库](https://github.com/maximhq/bifrost)称其提供统一的 OpenAI 兼容 API，支持自动故障切换、负载均衡、语义缓存、预算管理、网页界面和 MCP（模型上下文协议），另有 Go SDK。",
          "Maxim 称 Bifrost 在每秒 5,000 次请求时增加的开销低于 200 微秒；这是开发者自己的基准测试。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**一条命令即可启动；npx 需要 Node.js，或使用 Docker。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "npx",
            "获取方式": "`npx -y @maximhq/bifrost`"
          },
          {
            "项目": "Docker",
            "获取方式": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            "项目": "版本",
            "获取方式": "网关 2.10.0，2026 年 12 月 28 日发布"
          },
          {
            "项目": "官网",
            "获取方式": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            "项目": "源代码",
            "获取方式": "[maximhq/bifrost](https://github.com/maximhq/bifrost)，Apache 2.0"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "网页界面位于 http://localhost:8080。[指南](https://docs.getbifrost.ai/quickstart/gateway/setting-up)称设置和日志保存在 ~/.config/bifrost（Linux、macOS）或 %APPDATA%\\bifrost（Windows）；用 Docker 时请挂载卷。"
      },
      setup: {
        id: "setup",
        title: "Bifrost 安装与设置步骤",
        content: "**首次启动前设置令牌，再设置密码。**",
        numberedItems: [
          "设置令牌：`export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`。",
          "用 `npx -y @maximhq/bifrost` 启动，或用 Docker：`docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`。",
          "打开 `http://localhost:8080`，启用“Password protect the dashboard”，填写用户名和密码，粘贴令牌并保存。",
          "在 Models > Model Providers 中添加 Ollama，URL 设为 `http://localhost:11434`（Docker Desktop 中用 `host.docker.internal`）。",
          "把 OpenAI 客户端指向 Bifrost，模型名写成 `ollama/llama3.1` 这样的形式。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**指南未列出最低内存或 CPU 要求。**",
        items: [
          "npx 需要 Node.js，否则需要 Docker。",
          "模型运行在你的 Ollama 或 vLLM 服务器上，内存需求由其决定。",
          "数据目录：`~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)。"
        ]
      },
      features: {
        id: "key-features",
        title: "Bifrost 能做什么",
        content: [
          "**以下功能来自项目文档。**"
        ],
        items: [
          "**统一接口。** README 称现有的 OpenAI、Anthropic、Google GenAI 客户端可改指向 Bifrost。",
          "**本地后端。** [服务商列表](https://docs.getbifrost.ai/providers/supported-providers/overview)包括 Ollama 和 vLLM；[Ollama 页面](https://docs.getbifrost.ai/providers/supported-providers/ollama)要求已有运行中的 Ollama 服务。",
          "**故障转移。** 失败时可换用其他密钥、服务商或模型。",
          "**费用控制。** 虚拟密钥、预算和速率限制。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) 和 vLLM 是受支持的本地后端。**",
        items: [
          "Ollama 需要正在运行的服务器和明确的基础 URL，如 `http://localhost:11434`。",
          "vLLM 通常运行在 `http://localhost:8000`，请填写已加载模型的准确名称。",
          "经 Bifrost 使用 Ollama 时不支持语音、转写、批处理和文件操作。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**常见用法：**",
        items: [
          "**应用统一入口。** 把 OpenAI、Anthropic 或 Google GenAI 客户端指向 Bifrost。",
          "**本地优先，云端兜底。** 配置故障转移，失败时换到其他服务商。",
          "**团队限额。** 发放带预算和速率限制的虚拟密钥。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见问题与错误",
        content: "**应避免的错误：**",
        items: [
          "在创建管理员账户前暴露端口。",
          "未设置 `BIFROST_SETUP_TOKEN` 就启动，会导致创建管理员被拒；设置后重启。",
          "在容器内用 `localhost` 访问 Ollama，它指向容器本身。",
          "Docker 不挂载卷，删除容器后设置丢失。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**Bifrost 在你启动它的地方运行，但数据会发往你设定的路由目标。** 发给云端服务商的请求按其条款处理；发给自己的 Ollama 或 vLLM 服务器的请求留在本地网络。",
          "[隐私政策](https://www.getmaxim.ai/privacy-policy)写明运营方为加利福尼亚州山景城的 H3 Labs Inc，适用于 Maxim 的服务。"
        ],
        callouts: [
          {
            type: "note",
            text: "安装指南未说明自部署网关是否向开发者发送使用统计。"
          }
        ]
      },
      limits: {
        id: "limits",
        title: "限制与未确认事项",
        items: [
          "**Enterprise 功能。** README 将自适应负载均衡、集群、护栏和 MCP 网关列在企业部署中，请确认版本。",
          "**云端密钥。** 使用云端服务商仍需其 API 密钥并付费。",
          "**固定版本。** 指南建议托管或生产环境固定版本。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "工具",
          "许可证",
          "更适合的情况"
        ],
        rows: [
          {
            "工具": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "许可证": "MIT，企业目录单独授权",
            "更适合的情况": "想要带费用追踪的Python 代理"
          },
          {
            "工具": "[Olla](/zh/power-local-llm/olla-review)",
            "许可证": "Apache 2.0",
            "更适合的情况": "只需在自己的模型服务器间分流"
          },
          {
            "工具": "[Aiursoft Ollama Gateway](/zh/power-local-llm/aiursoft-ollama-gateway-review)",
            "许可证": "MIT 并附项目原则",
            "更适合的情况": "想在 Ollama 前加 API 密钥和审计"
          }
        ],
        note: "请以各项目当前条款为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Bifrost 免费吗？",
            a: "仓库为 Apache 2.0，可免费自行部署。据[产品页](https://www.getmaxim.ai/bifrost)，Enterprise 为付费方案。"
          },
          {
            q: "新安装有密码保护吗？",
            a: "没有。据指南，全新实例没有密码，对外开放前请设置。"
          },
          {
            q: "能关闭提示词记录吗？",
            a: "可以。`disable_content_logging` 不记录请求和响应内容，保留延迟、费用和令牌数。"
          },
          {
            q: "Bifrost 由谁开发？",
            a: "Maxim，即 H3 Labs Inc 的商号；其隐私政策称总部位于加利福尼亚。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "对于想用一个带网页界面的网关管理本地和云端模型的开发者，Bifrost 是不错的选择。第一天就设置控制台密码，并决定是否记录内容。若只是在自有服务器间分摊负载，更小的代理可能就够了。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Bifrost 安装指南](https://docs.getbifrost.ai/quickstart/gateway/setting-up)：密码、令牌与数据目录，查阅于 2026年12月25日。",
          "[可观测性文档](https://docs.getbifrost.ai/features/observability/default)：请求日志。",
          "[Ollama 服务商页面](https://docs.getbifrost.ai/providers/supported-providers/ollama)与[服务商总览](https://docs.getbifrost.ai/providers/supported-providers/overview)：本地后端。",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost)：README、许可证、发布与提交记录。",
          "[Bifrost 产品页](https://www.getmaxim.ai/bifrost)：厂商说法与版本。",
          "[隐私政策](https://www.getmaxim.ai/privacy-policy)：运营方与所在地。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[LiteLLM](/zh/power-local-llm/litellm-review) 评测：多服务商网关。",
          "[Olla](/zh/power-local-llm/olla-review) 评测：模型服务器故障切换。",
          "[Aiursoft Ollama Gateway](/zh/power-local-llm/aiursoft-ollama-gateway-review) 评测：Ollama 前的密钥管理。",
          "[本地 AI 软件目录](/zh/directory)：更多本地 AI 工具。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "مراجعة Bifrost: واجهة OpenAI واحدة لـ Ollama والسحابة",
    seoTitle: "مراجعة Bifrost: واجهة OpenAI واحدة لـ Ollama والسحابة",
    intro: "[Bifrost](https://www.getmaxim.ai/bifrost) بوابة ذكاء اصطناعي بترخيص Apache 2.0 من Maxim ‏(H3 Labs Inc) تضع واجهة متوافقة مع OpenAI أمام مزوّدين كثيرين، منهم المستضافون ذاتيًا مثل Ollama.",
    metaDescription: "بوابة متوافقة مع OpenAI أمام Ollama وvLLM والنماذج السحابية. خطوات الإعداد بـ npx وDocker وإعدادات السجل وكلمة المرور والبدائل.",
    twitterDescription: "بوابة متوافقة مع OpenAI أمام Ollama وvLLM والنماذج السحابية. خطوات الإعداد بـ npx وDocker وإعدادات السجل وكلمة المرور والبدائل.",
    audience: "للمطورين الذين يريدون عنوانًا واحدًا متوافقًا مع OpenAI للنماذج المحلية والسحابية ويحتاجون إلى معرفة ما يكشفه التثبيت الجديد ويسجّله.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Bifrost",
    targetKeywords: [
      "مراجعة Bifrost",
      "بوابة ذكاء اصطناعي bifrost",
      "bifrost مقابل litellm",
      "maximhq bifrost",
      "bifrost ollama",
      "بوابة llm ذاتية الاستضافة",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Bifrost بوابة تستضيفها بنفسك ترسل الطلبات إلى خوادم Ollama أو vLLM المحلية والنماذج السحابية عبر عنوان واحد متوافق مع OpenAI، مع تحويل احتياطي.** عيّن رمز الإعداد وكلمة مرور قبل أن يصل غيرك إلى المنفذ.",
    quickAnswerTop: {
      ar: {
        question: "هل يمرّر Bifrost الطلبات إلى نماذج محلية؟",
        answer: "نعم. Ollama وvLLM ضمن المزوّدين المدرجين، وتُدخل عنوان خادمك. قبل مشاركة المنفذ عيّن رمز الإعداد وكلمة مرور اللوحة.",
        bullets: [
          "أمر واحد عبر npx أو Docker.",
          "النسخة الجديدة بلا كلمة مرور.",
          "مع Docker على جهازك انشر المنفذ بـ `-p 127.0.0.1:8080:8080`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Bifrost",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Bifrost؟",
        anchor: "what-is-bifrost"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "خطوات إعداد Bifrost",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "ما الذي يفعله Bifrost",
        anchor: "key-features"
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "القيود والنقاط المفتوحة",
        anchor: "limits"
      },
      {
        label: "المنافسون والبدائل",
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
        label: "مقالات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bifrost بوابة ذاتية الاستضافة تمرر طلبات الذكاء الاصطناعي إلى مزودين كثيرين عبر واجهة متوافقة مع OpenAI."
          },
          {
            type: "plain-terms",
            text: "تتحدث تطبيقاتك إلى Bifrost، وهو يمرر كل طلب إلى النموذج المختار ويبدّل المزود عند الفشل ويسجل الاستخدام."
          }
        ],
        items: [
          "الميزة البارزة: واجهة واحدة متوافقة مع OpenAI للنماذج المحلية والسحابية، مع تحويل احتياطي وواجهة ويب.",
          "أحدث إصدار للبوابة: 2.10.0 (28 ديسمبر 2026).",
          "الترخيص: Apache 2.0، ونسخة Enterprise تُباع منفصلة.",
          "النماذج المحلية: Ollama وvLLM مدرجان."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يجرّب PromptQuorum Bifrost عمليًا. تستند هذه المراجعة إلى صفحات المطوّر ومستودعه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Bifrost",
        content: "**حدّد من يصل إلى المنفذ وما الذي يُسجَّل.**",
        items: [
          "كلمة المرور: وفق [دليل الإعداد](https://docs.getbifrost.ai/quickstart/gateway/setting-up) لا توجد في النسخة الجديدة، ومن يصل إلى المنفذ يفتح اللوحة وواجهة الإدارة.",
          "المحتوى المسجَّل: تقول [وثائق المراقبة](https://docs.getbifrost.ai/features/observability/default) إن الطلبات والردود تُلتقط تلقائيًا، ويُبقي `disable_content_logging` بيانات الاستخدام دون المحتوى.",
          "المحلي ليس تلقائيًا: الطلبات إلى مزوّد سحابي تغادر جهازك.",
          "TLS: للاستضافة أو الإنتاج يطلب الدليل مصادقة وTLS مع إصدار صورة مثبّت."
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "ما هو Bifrost؟",
        content: [
          "**Bifrost خادم يقف بين تطبيقاتك ومزودي النماذج.** يصفه [المستودع](https://github.com/maximhq/bifrost) بأنه واجهة واحدة متوافقة مع OpenAI مع تحويل تلقائي عند الفشل وموازنة حمل وتخزين دلالي مؤقت وميزانيات وواجهة ويب ودعم MCP، إضافة إلى حزمة Go SDK.",
          "تقول Maxim إن Bifrost يضيف أقل من 200 ميكروثانية عند 5,000 طلب في الثانية، وهذا قياس المطوّر نفسه."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**أمر واحد يشغّل البوابة؛ تحتاج إلى Node.js لاستخدام npx أو إلى محرك Docker.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "npx",
            "كيفية الحصول عليه": "`npx -y @maximhq/bifrost`"
          },
          {
            "الخيار": "Docker",
            "كيفية الحصول عليه": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            "الخيار": "الإصدار",
            "كيفية الحصول عليه": "البوابة 2.10.0، صدرت في 28 ديسمبر 2026"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            "الخيار": "الشيفرة",
            "كيفية الحصول عليه": "[maximhq/bifrost](https://github.com/maximhq/bifrost)، ترخيص Apache 2.0"
          },
          {
            "الخيار": "الخصوصية",
            "كيفية الحصول عليه": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "تفتح الواجهة على http://localhost:8080. وفق [الدليل](https://docs.getbifrost.ai/quickstart/gateway/setting-up) تُحفظ الإعدادات والسجلات في ~/.config/bifrost على Linux وmacOS وفي %APPDATA%\\bifrost على Windows؛ ومع Docker اربط وحدة تخزين."
      },
      setup: {
        id: "setup",
        title: "خطوات إعداد Bifrost",
        content: "**عيّن الرمز قبل أول تشغيل ثم كلمة المرور.**",
        numberedItems: [
          "عيّن رمزًا: `export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`.",
          "شغّل بـ `npx -y @maximhq/bifrost` أو مع Docker بـ `docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`.",
          "افتح `http://localhost:8080` وفعّل “Password protect the dashboard” وأدخل الاسم وكلمة المرور والصق الرمز واحفظ.",
          "من Models > Model Providers أضف Ollama بعنوان `http://localhost:11434` (من Docker Desktop استخدم `host.docker.internal`).",
          "وجّه عميل OpenAI إلى Bifrost باسم نموذج مثل `ollama/llama3.1`."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**لا يذكر الدليل حدًا أدنى للذاكرة أو المعالج.**",
        items: [
          "تحتاج Node.js لـ npx أو محرك Docker.",
          "تعمل النماذج على خادم Ollama أو vLLM لديك فيتحدد منه استهلاك الذاكرة.",
          "مجلد البيانات: `~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)."
        ]
      },
      features: {
        id: "key-features",
        title: "ما الذي يفعله Bifrost",
        content: [
          "**ميزات كما توثّقها وثائق المشروع.**"
        ],
        items: [
          "**واجهة واحدة.** وفق README يمكن توجيه عملاء OpenAI وAnthropic وGoogle GenAI الحاليين إليه.",
          "**خوادم محلية.** تضم [قائمة المزودين](https://docs.getbifrost.ai/providers/supported-providers/overview) Ollama وvLLM؛ وتشترط [صفحة Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) خادم Ollama قيد التشغيل.",
          "**التحويل عند الفشل.** ينتقل الطلب إلى مفتاح أو مزود أو نموذج آخر.",
          "**ضبط الإنفاق.** مفاتيح افتراضية وميزانيات وحدود معدل."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**‏[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) وvLLM خلفيتان محليتان مدعومتان.**",
        items: [
          "يحتاج Ollama إلى خادم يعمل وعنوان أساسي صريح مثل `http://localhost:11434`.",
          "يعمل vLLM عادة على `http://localhost:8000`؛ أدخل اسم النموذج المحمَّل بدقة.",
          "لا تتاح عبر Bifrost مع Ollama عمليات الصوت والنسخ والدُفعات والملفات."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**استخدامات شائعة:**",
        items: [
          "**منفذ واحد للتطبيقات.** وجّه عملاء OpenAI أو Anthropic أو Google GenAI إلى Bifrost.",
          "**المحلي أولًا ثم السحابة.** ينقل التحويل الاحتياطي الطلب إلى مزوّد آخر عند الفشل.",
          "**حدود الفريق.** أصدر مفاتيح افتراضية بميزانيات وحدود معدّل."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**أخطاء تجنّبها:**",
        items: [
          "كشف المنفذ قبل إنشاء حساب المدير.",
          "التشغيل دون `BIFROST_SETUP_TOKEN` يرفض إنشاء الحساب؛ أعد التشغيل بعد تعيينه.",
          "استخدام `localhost` لـ Ollama داخل الحاوية، فهو يشير إلى الحاوية نفسها.",
          "تشغيل Docker دون وحدة تخزين مركّبة، فتضيع الإعدادات عند حذف الحاوية."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يعمل Bifrost حيث تشغّله، لكن البيانات تذهب إلى حيث توجّهها.** الطلب إلى مزود سحابي يصل إليه وفق شروطه، والطلب إلى خادم Ollama أو vLLM الخاص بك يبقى في شبكتك.",
          "تسمي [سياسة الخصوصية](https://www.getmaxim.ai/privacy-policy) شركة H3 Labs Inc في Mountain View بكاليفورنيا، وتغطي خدمات Maxim."
        ],
        callouts: [
          {
            type: "note",
            text: "لا يذكر دليل الإعداد ما إذا كانت البوابة ذاتية الاستضافة ترسل إحصاءات استخدام إلى المطوّر."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "القيود والنقاط المفتوحة",
        items: [
          "**ميزات Enterprise.** يضع README موازنة الأحمال التكيفية والتجميع والضوابط وبوابة MCP ضمن نشر المؤسسات، فتحقق من النسخة.",
          "**مفاتيح السحابة.** تظل بحاجة إلى مفاتيح API للمزوّدين السحابيين ودفع تكلفتها.",
          "**تثبيت الإصدار.** ينصح الدليل بتثبيت الإصدار في الاستضافة أو الإنتاج."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "الأداة",
          "الترخيص",
          "متى تكون أنسب"
        ],
        rows: [
          {
            "الأداة": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "الترخيص": "MIT ومجلد Enterprise منفصل",
            "متى تكون أنسب": "إذا أردت وسيط Python مع تتبع التكلفة"
          },
          {
            "الأداة": "[Olla](/ar/power-local-llm/olla-review)",
            "الترخيص": "Apache 2.0",
            "متى تكون أنسب": "إذا كنت توزع الحمل على خوادمك فقط"
          },
          {
            "الأداة": "[Aiursoft Ollama Gateway](/ar/power-local-llm/aiursoft-ollama-gateway-review)",
            "الترخيص": "MIT مع مبادئ مضافة",
            "متى تكون أنسب": "إذا أردت مفاتيح وتدقيقًا أمام Ollama"
          }
        ],
        note: "تحقق من الشروط الحالية لدى كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Bifrost مجاني؟",
            a: "المستودع بترخيص Apache 2.0 ويمكن استضافة البوابة دون دفع. ووفق [صفحة المنتج](https://www.getmaxim.ai/bifrost) فإن Enterprise عرض مدفوع."
          },
          {
            q: "هل التثبيت الجديد محمي بكلمة مرور؟",
            a: "لا. وفق الدليل لا توجد كلمة مرور في النسخة الجديدة، فأضف واحدة قبل كشفها."
          },
          {
            q: "هل يمكن إيقاف تسجيل الأوامر؟",
            a: "نعم. يتجاوز `disable_content_logging` محتوى الطلبات والردود ويُبقي زمن الاستجابة والتكلفة وعدد الرموز."
          },
          {
            q: "من يطوّر Bifrost؟",
            a: "Maxim، الاسم التجاري لشركة H3 Labs Inc، ومقرها كاليفورنيا وفق سياسة الخصوصية."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Bifrost خيار جيد لمن يريد بوابة بواجهة ويب للنماذج المحلية والسحابية. عيّن كلمة مرور اللوحة في اليوم الأول وقرّر بشأن تسجيل المحتوى. وإن كنت توزّع الحمل بين خوادمك فقط فقد يكفيك وكيل أصغر."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[دليل إعداد Bifrost](https://docs.getbifrost.ai/quickstart/gateway/setting-up)، كلمة المرور ورمز الإعداد ومجلد البيانات، قُرئ في 25 ديسمبر 2026.",
          "[وثائق المراقبة](https://docs.getbifrost.ai/features/observability/default)، تسجيل الطلبات.",
          "[مزود Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama) و[نظرة على المزودين](https://docs.getbifrost.ai/providers/supported-providers/overview)، الخوادم المحلية.",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost)، README والترخيص والإصدارات والتغييرات.",
          "[صفحة منتج Bifrost](https://www.getmaxim.ai/bifrost)، ادعاءات الشركة والنسخ.",
          "[سياسة الخصوصية](https://www.getmaxim.ai/privacy-policy)، المشغّل والموقع."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "مراجعة [LiteLLM](/ar/power-local-llm/litellm-review): بوابة لمزودين كثيرين.",
          "مراجعة [Olla](/ar/power-local-llm/olla-review): التحويل بين خوادم النماذج.",
          "مراجعة [Aiursoft Ollama Gateway](/ar/power-local-llm/aiursoft-ollama-gateway-review): المفاتيح أمام Ollama.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): أدوات محلية أخرى."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Bifrost 리뷰: Ollama와 클라우드를 하나의 API로",
    seoTitle: "Bifrost 리뷰: Ollama와 클라우드를 하나의 API로",
    intro: "[Bifrost](https://www.getmaxim.ai/bifrost)는 Maxim(H3 Labs Inc)의 Apache 2.0 AI 게이트웨이로, Ollama 같은 자체 호스팅을 포함한 여러 제공자 앞에 OpenAI 호환 API를 둡니다.",
    metaDescription: "Ollama, vLLM, 클라우드 모델 앞에 두는 OpenAI 호환 게이트웨이입니다. npx와 Docker 설치 단계, 로그와 비밀번호 설정, 대안 도구를 정리했습니다.",
    twitterDescription: "Ollama, vLLM, 클라우드 모델 앞에 두는 OpenAI 호환 게이트웨이입니다. npx와 Docker 설치 단계, 로그와 비밀번호 설정, 대안 도구를 정리했습니다.",
    audience: "로컬과 클라우드 모델을 하나의 OpenAI 호환 주소로 쓰려는 개발자에게 새 설치가 노출하고 기록하는 것을 정리합니다.",
    readTime: "4분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Bifrost 리뷰",
    targetKeywords: [
      "Bifrost 리뷰",
      "bifrost AI 게이트웨이",
      "bifrost litellm 비교",
      "maximhq bifrost",
      "bifrost ollama",
      "LLM 게이트웨이 자체 호스팅",
      "bifrost docker"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Bifrost는 직접 운영하는 게이트웨이로, 하나의 OpenAI 호환 주소에서 로컬 Ollama·vLLM 서버와 클라우드 모델에 요청을 보내며 장애 전환도 지원합니다.** 다른 사람이 포트에 접근하기 전에 설정 토큰과 비밀번호를 지정하십시오.",
    quickAnswerTop: {
      ko: {
        question: "Bifrost는 로컬 모델로 라우팅합니까?",
        answer: "그렇습니다. Ollama와 vLLM이 지원 목록에 있으며 서버 주소를 입력합니다. 포트를 공유하기 전에 설정 토큰과 대시보드 비밀번호를 지정하십시오.",
        bullets: [
          "npx나 Docker 명령 하나로 시작합니다.",
          "새 인스턴스에는 비밀번호가 없습니다.",
          "내 컴퓨터의 Docker에서는 `-p 127.0.0.1:8080:8080`으로 게시합니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Bifrost 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Bifrost란 무엇입니까?",
        anchor: "what-is-bifrost"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Bifrost 설정 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "Bifrost의 주요 기능",
        anchor: "key-features"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "한계와 미확인 사항",
        anchor: "limits"
      },
      {
        label: "경쟁 제품과 대안",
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
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Bifrost는 OpenAI 호환 인터페이스로 여러 제공자에게 AI 요청을 전달하는 자체 호스팅 게이트웨이입니다."
          },
          {
            type: "plain-terms",
            text: "앱은 Bifrost와 통신하고, Bifrost는 선택한 모델에 요청을 넘기며 실패하면 제공자를 바꾸고 사용량을 기록합니다."
          }
        ],
        items: [
          "특징: 로컬과 클라우드 모델을 하나의 OpenAI 호환 API로 다루며 장애 전환과 웹 화면이 있습니다.",
          "게이트웨이 최신 버전: 2.10.0(2026년 12월 28일).",
          "라이선스: Apache 2.0, Enterprise 에디션은 별도 판매.",
          "로컬 모델: Ollama와 vLLM을 지원합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Bifrost 앱을 직접 사용해 검증하지 않았습니다. 이 리뷰는 개발사의 공개 페이지와 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bifrost 설치 전에",
        content: "**누가 포트에 접근하고 로그에 무엇을 남길지 정하십시오.**",
        items: [
          "비밀번호: [설치 가이드](https://docs.getbifrost.ai/quickstart/gateway/setting-up)에 따르면 새 인스턴스에는 없어, 포트에 접근하는 사람은 대시보드와 관리 API를 열 수 있습니다.",
          "로그 내용: [관측성 문서](https://docs.getbifrost.ai/features/observability/default)는 요청과 응답이 자동으로 기록된다고 합니다. `disable_content_logging`은 내용을 빼고 사용 데이터만 남깁니다.",
          "자동으로 로컬이 되는 것은 아닙니다. 클라우드 제공자로 가는 요청은 컴퓨터를 벗어납니다.",
          "TLS: 호스팅이나 운영 환경에는 인증과 TLS, 고정된 이미지 버전을 요구합니다."
        ]
      },
      overview: {
        id: "what-is-bifrost",
        title: "Bifrost란 무엇입니까?",
        content: [
          "**Bifrost는 애플리케이션과 모델 제공자 사이의 서버입니다.** [저장소](https://github.com/maximhq/bifrost)는 자동 장애 조치, 부하 분산, 의미 기반 캐시, 예산 관리, 웹 화면, MCP 지원을 갖춘 단일 OpenAI 호환 API라고 설명합니다. Go SDK도 있습니다.",
          "Maxim은 Bifrost가 초당 5,000건에서 200마이크로초 미만의 부하를 더한다고 밝히며, 이는 개발사 자체 벤치마크입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**명령 하나로 시작합니다. npx에는 Node.js가, 아니면 Docker 환경이 필요합니다.**"
        ],
        columns: [
          "항목",
          "받는 곳"
        ],
        rows: [
          {
            "항목": "npx",
            "받는 곳": "`npx -y @maximhq/bifrost`"
          },
          {
            "항목": "Docker",
            "받는 곳": "`docker run -p 8080:8080 maximhq/bifrost`"
          },
          {
            "항목": "버전",
            "받는 곳": "게이트웨이 2.10.0, 2026년 12월 28일 출시"
          },
          {
            "항목": "웹사이트",
            "받는 곳": "[getmaxim.ai/bifrost](https://www.getmaxim.ai/bifrost)"
          },
          {
            "항목": "소스 코드",
            "받는 곳": "[maximhq/bifrost](https://github.com/maximhq/bifrost), Apache 2.0"
          },
          {
            "항목": "개인정보",
            "받는 곳": "[getmaxim.ai/privacy-policy](https://www.getmaxim.ai/privacy-policy)"
          }
        ],
        note: "웹 화면은 http://localhost:8080에서 열립니다. [가이드](https://docs.getbifrost.ai/quickstart/gateway/setting-up)에 따르면 설정과 기록은 Linux·macOS의 ~/.config/bifrost, Windows의 %APPDATA%\\bifrost에 저장됩니다. Docker에서는 볼륨을 연결하십시오."
      },
      setup: {
        id: "setup",
        title: "Bifrost 설정 방법",
        content: "**처음 실행 전에 토큰을 지정하고 그다음 비밀번호를 설정합니다.**",
        numberedItems: [
          "토큰 지정: `export BIFROST_SETUP_TOKEN=$(openssl rand -hex 32)`.",
          "`npx -y @maximhq/bifrost` 또는 Docker의 `docker run -p 127.0.0.1:8080:8080 -v $(pwd)/data:/app/data -e BIFROST_SETUP_TOKEN maximhq/bifrost`로 시작합니다.",
          "`http://localhost:8080`을 열고 “Password protect the dashboard”를 켠 뒤 이름과 비밀번호를 입력하고 토큰을 붙여 저장합니다.",
          "Models > Model Providers에서 Ollama를 추가하고 URL을 `http://localhost:11434`로 지정합니다(Docker Desktop에서는 `host.docker.internal`).",
          "OpenAI 클라이언트를 Bifrost로 향하게 하고 `ollama/llama3.1` 같은 모델명을 씁니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**가이드는 최소 메모리나 CPU를 명시하지 않습니다.**",
        items: [
          "npx에는 Node.js, 아니면 Docker 엔진이 필요합니다.",
          "모델은 Ollama나 vLLM 서버에서 실행되므로 메모리 요구는 그쪽에서 결정됩니다.",
          "데이터 폴더: `~/.config/bifrost` (Linux, macOS), `%APPDATA%\\bifrost` (Windows)."
        ]
      },
      features: {
        id: "key-features",
        title: "Bifrost의 주요 기능",
        content: [
          "**프로젝트 문서에 나온 기능입니다.**"
        ],
        items: [
          "**단일 API.** README에 따르면 기존 OpenAI·Anthropic·Google GenAI 클라이언트를 Bifrost로 연결할 수 있습니다.",
          "**로컬 백엔드.** [제공자 목록](https://docs.getbifrost.ai/providers/supported-providers/overview)에 Ollama와 vLLM이 있으며, [Ollama 페이지](https://docs.getbifrost.ai/providers/supported-providers/ollama)는 실행 중인 Ollama 서버를 전제합니다.",
          "**대체 경로.** 실패하면 다른 키, 제공자, 모델로 넘어갑니다.",
          "**비용 관리.** 가상 키, 예산, 속도 제한."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**[Ollama](https://docs.getbifrost.ai/providers/supported-providers/ollama)와 vLLM이 지원되는 로컬 백엔드입니다.**",
        items: [
          "Ollama는 실행 중인 서버와 `http://localhost:11434` 같은 명시적 기본 URL이 필요합니다.",
          "vLLM은 보통 `http://localhost:8000`에서 실행되며 로드한 모델명을 정확히 입력합니다.",
          "Bifrost를 통한 Ollama에서는 음성, 전사, 배치, 파일 작업을 지원하지 않습니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: "**주요 사용법:**",
        items: [
          "**앱의 단일 창구.** OpenAI, Anthropic, Google GenAI 클라이언트를 Bifrost로 연결합니다.",
          "**로컬 우선, 클라우드 대체.** 실패하면 다른 제공자로 넘기는 폴백을 둡니다.",
          "**팀 한도.** 예산과 속도 제한이 있는 가상 키를 발급합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**피해야 할 실수:**",
        items: [
          "관리자 계정을 만들기 전에 포트를 노출하는 것.",
          "`BIFROST_SETUP_TOKEN` 없이 시작하면 관리자 생성이 거부되므로 지정한 뒤 다시 시작합니다.",
          "컨테이너 안에서 Ollama에 `localhost`를 쓰면 컨테이너 자신을 가리킵니다.",
          "볼륨을 마운트하지 않은 Docker는 컨테이너 삭제 시 설정이 사라집니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**Bifrost는 시작한 곳에서 실행되지만 데이터는 지정한 경로로 나갑니다.** 클라우드 제공자 요청은 그 제공자의 조건에 따라 전달되고, 자신의 Ollama·vLLM 서버 요청은 내 네트워크에 남습니다.",
          "[개인정보 처리방침](https://www.getmaxim.ai/privacy-policy)은 캘리포니아 마운틴뷰의 H3 Labs Inc를 명시하며 Maxim의 서비스를 대상으로 합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "설치 가이드에는 자체 호스팅 게이트웨이가 사용 통계를 개발사에 보내는지에 대한 설명이 없습니다."
          }
        ]
      },
      limits: {
        id: "limits",
        title: "한계와 미확인 사항",
        items: [
          "**Enterprise 기능.** README는 적응형 부하 분산, 클러스터링, 가드레일, MCP 게이트웨이를 엔터프라이즈 배포에 둡니다. 에디션을 확인하십시오.",
          "**클라우드 키.** 클라우드 제공자는 여전히 API 키와 요금이 필요합니다.",
          "**버전 고정.** 가이드는 호스팅이나 운영 환경에서 버전 고정을 권합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 제품과 대안",
        itemHeadings: true,
        columns: [
          "도구",
          "라이선스",
          "더 적합한 경우"
        ],
        rows: [
          {
            "도구": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "라이선스": "MIT, Enterprise 폴더는 별도",
            "더 적합한 경우": "비용 추적이 있는 Python 프록시를 원할 때"
          },
          {
            "도구": "[Olla](/ko/power-local-llm/olla-review)",
            "라이선스": "Apache 2.0",
            "더 적합한 경우": "자신의 모델 서버 간 분산만 필요할 때"
          },
          {
            "도구": "[Aiursoft Ollama Gateway](/ko/power-local-llm/aiursoft-ollama-gateway-review)",
            "라이선스": "MIT, 프로젝트 원칙 추가",
            "더 적합한 경우": "Ollama 앞에 API 키와 감사가 필요할 때"
          }
        ],
        note: "최신 조건은 각 프로젝트에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Bifrost는 무료입니까?",
            a: "저장소는 Apache 2.0이며 비용 없이 자체 호스팅할 수 있습니다. [제품 페이지](https://www.getmaxim.ai/bifrost)에 따르면 Enterprise는 유료입니다."
          },
          {
            q: "새로 설치하면 비밀번호로 보호됩니까?",
            a: "아닙니다. 가이드에 따르면 새 인스턴스에는 비밀번호가 없으니 공개 전에 설정하십시오."
          },
          {
            q: "프롬프트 기록을 끌 수 있습니까?",
            a: "가능합니다. `disable_content_logging`은 요청과 응답 내용을 제외하고 지연, 비용, 토큰 수는 남깁니다."
          },
          {
            q: "Bifrost는 누가 만듭니까?",
            a: "H3 Labs Inc의 상호인 Maxim이며, 개인정보 처리방침에 따르면 캘리포니아에 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "로컬과 클라우드 모델을 웹 화면이 있는 하나의 게이트웨이로 묶으려는 개발자에게 좋은 선택입니다. 첫날 대시보드 비밀번호를 설정하고 내용 기록 여부를 정하십시오. 자체 서버 간 부하 분산만 필요하다면 더 작은 프록시로 충분할 수 있습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Bifrost 설치 가이드](https://docs.getbifrost.ai/quickstart/gateway/setting-up): 비밀번호, 토큰, 데이터 폴더, 2026년 12월 25일 확인.",
          "[관측성 문서](https://docs.getbifrost.ai/features/observability/default): 요청 기록.",
          "[Ollama 제공자](https://docs.getbifrost.ai/providers/supported-providers/ollama)와 [제공자 개요](https://docs.getbifrost.ai/providers/supported-providers/overview): 로컬 백엔드.",
          "[maximhq/bifrost](https://github.com/maximhq/bifrost): README, 라이선스, 릴리스, 커밋.",
          "[Bifrost 제품 페이지](https://www.getmaxim.ai/bifrost): 제작사 설명과 판.",
          "[개인정보 처리방침](https://www.getmaxim.ai/privacy-policy): 운영자와 위치."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LiteLLM](/ko/power-local-llm/litellm-review) 리뷰: 여러 제공자용 게이트웨이.",
          "[Olla](/ko/power-local-llm/olla-review) 리뷰: 모델 서버 장애 조치.",
          "[Aiursoft Ollama Gateway](/ko/power-local-llm/aiursoft-ollama-gateway-review) 리뷰: Ollama 앞의 키 관리.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 다른 로컬 AI 도구."
        ]
      }
    }
  }
}
