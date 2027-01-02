// Inference Gateway Review: self-hosted OpenAI-compatible gateway
// Slug: inference-gateway-review
// Companion to: litellm-review, plano-review, clawrouter-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/inference-gateway/inference-gateway (README, Configurations.md,
// Dockerfile.goreleaser, CHANGELOG, releases, install.sh), docs.inference-gateway.com (getting-started, model-routing, authentication,
// supported-providers), docs.docker.com port publishing.
// Facts: docs/name-search-facts/inference-gateway.md. No founder badge. Free: no prices to localise.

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
    originalSource: "https://docs.inference-gateway.com",
    nugget: {
      angle: "one OpenAI-compatible API in front of many model providers",
      fact: "The README describes one OpenAI-compatible endpoint for cloud providers and local Ollama and llama.cpp servers.",
      sourceUrl: "https://github.com/inference-gateway/inference-gateway#readme",
      readDate: "2027-01-01"
    },
    title: "Inference Gateway Review: One API for Many AI Providers",
    seoTitle: "Inference Gateway Review: One API for Many AI Providers",
    intro: "[Inference Gateway](https://docs.inference-gateway.com) is an open-source proxy that puts cloud model APIs and local servers such as Ollama and llama.cpp behind one OpenAI-compatible address. You host it yourself; for chat, the models run wherever you point it. This review covers setup, local models, defaults, data flow and alternatives.",
    metaDescription: "Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API, with local and cloud models side by side.",
    twitterDescription: "Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API, with local and cloud models side by side.",
    audience: "Developers and operators who want one API for several model providers, including local servers, and need to know the defaults before deploying.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Inference Gateway review",
    targetKeywords: [
      "Inference Gateway review",
      "OpenAI compatible gateway",
      "self-hosted LLM gateway",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "LLM proxy llama.cpp"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API.** **Before you share it, turn on login: the configuration reference shows authentication off by default.**",
    quickAnswerTop: {
      en: {
        question: "What does Inference Gateway do?",
        answer: "It gives your programs one OpenAI-compatible address for cloud providers and your own Ollama or llama.cpp servers.",
        bullets: [
          "Latest release: 0.73.0, dated 1 January 2027.",
          "Authentication is off by default and is switched on through an OpenID Connect provider.",
          "Routing pools are round-robin; fallbacks are listed as later work."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "What Is Inference Gateway?",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "Before You Deploy Inference Gateway",
        anchor: "before-you-install"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Inference Gateway",
        anchor: "setup"
      },
      {
        label: "Requirements and Price",
        anchor: "requirements"
      },
      {
        label: "What It Does",
        anchor: "key-features"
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
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "Inference Gateway gives your programs one API address and forwards each request to the provider you named."
          },
          {
            type: "plain-terms",
            text: "It is a switchboard for model APIs: apps talk to it, and it talks to the cloud service or local server behind it."
          }
        ],
        items: [
          "Latest release: [0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0) on 1 January 2027.",
          "Price and licence: free under Apache-2.0; provider usage is billed by each provider.",
          "Local models: Ollama and llama.cpp are supported, but you set their addresses.",
          "Opt-in: you switch on authentication, telemetry, routing, guardrails and MCP as you need them.",
          "Installs as a container, a release binary or through a Kubernetes operator."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Inference Gateway. This review rests on the repository, configuration reference and documentation."
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "What Is Inference Gateway?",
        content: [
          "**Inference Gateway is a proxy server written in Go that exposes one OpenAI-compatible API for many model providers.** A request names the provider and model, for example through the prefix in the model name, and the gateway forwards it.",
          "The project lists OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama, llama.cpp and others. The source is on [GitHub](https://github.com/inference-gateway/inference-gateway)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Deploy Inference Gateway",
        content: "**Read the [configuration reference](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md); several safeguards are opt-in.**",
        items: [
          "Login: AUTH_ENABLED defaults to false. Turning it on needs an [OpenID Connect provider](https://docs.inference-gateway.com/authentication/).",
          "Network: the [container image](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) sets SERVER_HOST=0.0.0.0, and [Docker says](https://docs.docker.com/engine/network/port-publishing/) published ports are reachable from outside unless bound to 127.0.0.1.",
          "Local servers: the default Ollama address is http://ollama:8080/v1, a container name, so set OLLAMA_API_URL to your own server.",
          "Routing: [model pools](https://docs.inference-gateway.com/model-routing/) are round-robin; retries, fallbacks and circuit breaking are listed as later phases.",
          "Version: the [changelog](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) shows fixes in each recent release, so use 0.73.0 or newer."
        ],
        note: "Read on 1 January 2027."
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Inference Gateway is documented at [docs.inference-gateway.com](https://docs.inference-gateway.com) and released on [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**"
        ],
        columns: [
          "Platform",
          "How to get it"
        ],
        rows: [
          {
            Platform: "Docker",
            "How to get it": "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            Platform: "Linux / macOS",
            "How to get it": "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            Platform: "Windows",
            "How to get it": "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            Platform: "Kubernetes",
            "How to get it": "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            Platform: "Website",
            "How to get it": "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            Platform: "Source code",
            "How to get it": "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "The official quickstart publishes port 8080 on all addresses. To keep it on your own computer, add the 127.0.0.1 prefix: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. The install script checks the release signature only when cosign is installed."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Inference Gateway",
        content: [
          "**Start the container bound to your own computer, then point it at your models.** The steps follow the [getting started guide](https://docs.inference-gateway.com/getting-started/) and the [configuration reference](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)."
        ],
        numberedItems: [
          "Run `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest`, with your own provider key.",
          "For a local server, set `OLLAMA_API_URL` or `LLAMACPP_API_URL` to an address the container can reach.",
          "Check it with `curl http://127.0.0.1:8080/health`, then list models with `curl http://127.0.0.1:8080/v1/models`.",
          "Before anyone else can reach it, set `AUTH_ENABLED=true`, `AUTH_OIDC_ISSUER` and `AUTH_OIDC_CLIENT_ID`.",
          "Optional: for model pools, set `ROUTING_ENABLED=true` and `ROUTING_CONFIG_PATH`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements and Price",
        content: [
          "**You need a host for the gateway and at least one provider or local model server.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Systems",
            "What the sources say": "Linux, macOS, Windows, containers"
          },
          {
            Item: "Price",
            "What the sources say": "Free; no paid tier found"
          },
          {
            Item: "Default port",
            "What the sources say": "8080"
          },
          {
            Item: "Local models",
            "What the sources say": "Served by your Ollama or llama.cpp"
          },
          {
            Item: "Provider costs",
            "What the sources say": "Billed by each cloud provider"
          }
        ],
        note: "The first run steps are in the [getting started guide](https://docs.inference-gateway.com/getting-started/). The README puts the compressed download at about 10 MB; no hardware minimum is stated."
      },
      features: {
        id: "key-features",
        title: "What It Does",
        content: [
          "**The maintainers describe these features.**"
        ],
        items: [
          "One OpenAI-compatible chat endpoint with streaming and tool calls.",
          "Optional MCP tools and an agent-to-agent relay.",
          "Optional guardrails with policy rules and secret or personal-data detection.",
          "Optional Prometheus metrics and OpenTelemetry traces."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**You address a model as provider/model, or add `?provider=` to the request.**"
        ],
        items: [
          "Chat request: `curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`.",
          "`GET /v1/models` lists the models of every configured provider.",
          "Send the header `X-MCP-Bypass: true` to skip MCP tools for one request."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**The [troubleshooting page](https://docs.inference-gateway.com/troubleshooting/) and the configuration reference point to these.**"
        ],
        items: [
          "Leaving the default Ollama address `http://ollama:8080/v1`, which only resolves where a host is named `ollama`.",
          "Publishing port 8080 on all addresses while authentication is off.",
          "Getting 401 with authentication on: the issuer URL or the token’s `aud` claim does not match.",
          "Getting 403 on the proxy endpoint while `ALLOWED_MODELS` or `DISALLOWED_MODELS` is set.",
          "Expecting images to work with a text-only model."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The gateway is self-hosted, but each request goes to the provider you choose.** With a cloud model, your prompts leave your network; with your own Ollama or llama.cpp server they can stay inside it.",
          "The README states zero data collection, and the configuration reference shows telemetry off by default. Turning on tracing or metrics sends data to endpoints you configure."
        ],
        callouts: [
          {
            type: "note",
            text: "The data statements are the maintainers’ own."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers who want one API** for cloud and local models.",
          "**Operators who can set up login and network limits** before sharing it.",
          "**Anyone needing automatic failover** should check another router."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[LiteLLM](/power-local-llm/litellm-review)",
            Platforms: "Mac, Win, Linux",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Fallbacks and cost tracking"
          },
          {
            App: "[Plano](/power-local-llm/plano-review)",
            Platforms: "Linux, container",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "Agent routing and tracing"
          },
          {
            App: "[ClawRouter](/power-local-llm/clawrouter-review)",
            Platforms: "Mac, Win, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Picks a model per request"
          }
        ],
        note: "Licence and price details are in each linked review."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does it run models itself?",
            a: "Chat is forwarded to providers or your own servers. A few audio and video features can use built-in local engines that download files."
          },
          {
            q: "Does it work with Ollama?",
            a: "Yes. Ollama is a listed provider; set OLLAMA_API_URL to your server."
          },
          {
            q: "Is it free?",
            a: "The code is Apache-2.0 and no paid tier was found. Cloud providers bill their own usage."
          },
          {
            q: "Can I require a login?",
            a: "Yes, with AUTH_ENABLED and an OpenID Connect issuer and client ID."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Inference Gateway is an actively released, Apache-2.0 option for putting cloud and local models behind one API, with a broad set of opt-in controls. The catch is that those controls are off until you set them, and its routing does not yet fail over. It suits a developer who configures login and network access first; it is a poor choice to expose as it comes."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Repository and README](https://github.com/inference-gateway/inference-gateway) and [releases](https://github.com/inference-gateway/inference-gateway/releases), read 1 January 2027.",
          "[Configuration reference](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) and [container build file](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), read 1 January 2027.",
          "[Getting started](https://docs.inference-gateway.com/getting-started/), [model routing](https://docs.inference-gateway.com/model-routing/) and [authentication](https://docs.inference-gateway.com/authentication/) docs, read 1 January 2027.",
          "[Troubleshooting](https://docs.inference-gateway.com/troubleshooting/), read on 1 January 2027.",
          "[Docker port publishing documentation](https://docs.docker.com/engine/network/port-publishing/), read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LiteLLM Review](/power-local-llm/litellm-review): an LLM gateway with fallbacks.",
          "[Plano Review](/power-local-llm/plano-review): proxy for agent apps.",
          "[ClawRouter Review](/power-local-llm/clawrouter-review): routing by request.",
          "[Local LLM Software Directory](/directory): all local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Inference Gateway Review: One API for Many AI Providers",
      description: "Inference Gateway is a free, Apache-2.0 gateway that puts many model providers behind one OpenAI-compatible API, with local and cloud models side by side.",
      url: "https://www.promptquorum.com/power-local-llm/inference-gateway-review",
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
        audienceType: "Developers and operators running an LLM gateway"
      },
      about: [
        {
          "@type": "Thing",
          name: "Inference Gateway"
        },
        {
          "@type": "Thing",
          name: "LLM gateway"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        },
        {
          "@type": "Thing",
          name: "llama.cpp"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/inference-gateway-review"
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
          name: "Inference Gateway Review",
          item: "https://www.promptquorum.com/power-local-llm/inference-gateway-review"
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
    title: "Inference Gateway Review: Eine API für viele KI-Anbieter",
    seoTitle: "Inference Gateway Review: Eine API für viele KI-Anbieter",
    intro: "[Inference Gateway](https://docs.inference-gateway.com) ist ein quelloffener Proxy, der Cloud-Modell-APIs und lokale Server wie Ollama und llama.cpp hinter eine OpenAI-kompatible Adresse stellt. Sie betreiben ihn selbst; bei Chats laufen die Modelle dort, wohin Sie ihn zeigen lassen. Diese Rezension behandelt Einrichtung, lokale Modelle, Voreinstellungen, Datenfluss und Alternativen.",
    metaDescription: "Inference Gateway ist ein freies Apache-2.0-Gateway, das viele Modellanbieter hinter einer OpenAI-kompatiblen API bündelt, lokal und in der Cloud.",
    twitterDescription: "Inference Gateway ist ein freies Apache-2.0-Gateway, das viele Modellanbieter hinter einer OpenAI-kompatiblen API bündelt, lokal und in der Cloud.",
    audience: "Entwickler und Betreiber, die eine API für mehrere Modellanbieter samt lokalen Servern wollen und die Voreinstellungen kennen müssen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Inference Gateway Test",
    targetKeywords: [
      "Inference Gateway Test",
      "OpenAI-kompatibles Gateway",
      "selbst gehostetes LLM-Gateway",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "LLM Proxy llama.cpp"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Inference Gateway ist ein kostenloses Gateway unter Apache-2.0, das viele Modellanbieter hinter eine OpenAI-kompatible API stellt.** **Schalten Sie vor dem Teilen die Anmeldung ein: Laut Konfigurationsreferenz ist sie standardmäßig aus.**",
    quickAnswerTop: {
      de: {
        question: "Was macht Inference Gateway?",
        answer: "Es gibt Ihren Programmen eine OpenAI-kompatible Adresse für Cloud-Anbieter und eigene Ollama- oder llama.cpp-Server.",
        bullets: [
          "Neueste Version: 0.73.0 vom 1. Januar 2027.",
          "Die Anmeldung ist standardmäßig aus und wird über einen OpenID-Connect-Anbieter aktiviert.",
          "Routing-Pools arbeiten im Round-Robin; Ausweichlogik ist für später angekündigt."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Was ist Inference Gateway?",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "Vor dem Betrieb",
        anchor: "before-you-install"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Inference Gateway einrichten",
        anchor: "setup"
      },
      {
        label: "Anforderungen und Preis",
        anchor: "requirements"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen im Vergleich",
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
        label: "Weiterlesen",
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
            text: "Inference Gateway gibt Ihren Programmen eine API-Adresse und leitet jede Anfrage an den genannten Anbieter weiter."
          },
          {
            type: "plain-terms",
            text: "Eine Vermittlungsstelle für Modell-APIs: Apps sprechen mit ihr, sie mit dem Cloud-Dienst oder lokalen Server dahinter."
          }
        ],
        items: [
          "Neueste Version: [0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0) vom 1. Januar 2027.",
          "Preis und Lizenz: kostenlos unter Apache-2.0; Nutzung rechnet jeder Anbieter ab.",
          "Lokale Modelle: Ollama und llama.cpp werden unterstützt, die Adressen setzen Sie selbst.",
          "Opt-in: Anmeldung, Telemetrie, Routing, Schutzregeln und MCP schalten Sie nach Bedarf ein.",
          "Installation als Container, Release-Programm oder per Kubernetes-Operator."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Inference Gateway nicht selbst getestet. Diese Rezension stützt sich auf Repository, Konfigurationsreferenz und Dokumentation."
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "Was ist Inference Gateway?",
        content: [
          "**Inference Gateway ist ein in Go geschriebener Proxy, der viele Modellanbieter über eine OpenAI-kompatible API anbietet.** Die Anfrage nennt Anbieter und Modell, etwa als Präfix im Modellnamen, und das Gateway leitet sie weiter.",
          "Genannt werden unter anderem OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama und llama.cpp. Der Quellcode liegt auf [GitHub](https://github.com/inference-gateway/inference-gateway)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor dem Betrieb",
        content: "**Lesen Sie die [Konfigurationsreferenz](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md); mehrere Schutzfunktionen müssen Sie einschalten.**",
        items: [
          "Anmeldung: AUTH_ENABLED steht auf false. Zum Einschalten braucht es einen [OpenID-Connect-Anbieter](https://docs.inference-gateway.com/authentication/).",
          "Netzwerk: Das [Container-Image](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) setzt SERVER_HOST=0.0.0.0, und [laut Docker](https://docs.docker.com/engine/network/port-publishing/) sind veröffentlichte Ports von außen erreichbar, wenn sie nicht an 127.0.0.1 gebunden sind.",
          "Lokale Server: Die voreingestellte Ollama-Adresse ist http://ollama:8080/v1, ein Containername; setzen Sie OLLAMA_API_URL auf Ihren Server.",
          "Routing: [Modell-Pools](https://docs.inference-gateway.com/model-routing/) arbeiten reihum; Wiederholungen, Ausweichziele und Circuit Breaker sind für später angekündigt.",
          "Version: Das [Changelog](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) zeigt Korrekturen in jeder neueren Version, nutzen Sie also 0.73.0 oder neuer."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Inference Gateway ist auf [docs.inference-gateway.com](https://docs.inference-gateway.com) dokumentiert und auf [GitHub](https://github.com/inference-gateway/inference-gateway/releases) veröffentlicht.**"
        ],
        columns: [
          "Plattform",
          "Bezug"
        ],
        rows: [
          {
            Plattform: "Docker",
            Bezug: "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            Plattform: "Linux / macOS",
            Bezug: "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            Plattform: "Windows",
            Bezug: "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            Plattform: "Kubernetes",
            Bezug: "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            Plattform: "Website",
            Bezug: "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            Plattform: "Quellcode",
            Bezug: "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "Die offizielle Schnellstartzeile öffnet Port 8080 auf allen Adressen. Nur für den eigenen Rechner ergänzen Sie 127.0.0.1: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. Das Installationsskript prüft die Signatur nur, wenn cosign installiert ist."
      },
      setup: {
        id: "setup",
        title: "Inference Gateway einrichten",
        content: [
          "**Starten Sie den Container nur für den eigenen Rechner und verbinden Sie dann Ihre Modelle.** Die Schritte folgen der [Einstiegsanleitung](https://docs.inference-gateway.com/getting-started/) und der [Konfigurationsreferenz](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)."
        ],
        numberedItems: [
          "Führen Sie `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest` mit Ihrem eigenen Anbieterschlüssel aus.",
          "Für einen lokalen Server setzen Sie `OLLAMA_API_URL` oder `LLAMACPP_API_URL` auf eine Adresse, die der Container erreicht.",
          "Prüfen Sie mit `curl http://127.0.0.1:8080/health` und listen Sie Modelle mit `curl http://127.0.0.1:8080/v1/models`.",
          "Bevor andere Zugriff erhalten, setzen Sie `AUTH_ENABLED=true`, `AUTH_OIDC_ISSUER` und `AUTH_OIDC_CLIENT_ID`.",
          "Optional: Für Modell-Pools setzen Sie `ROUTING_ENABLED=true` und `ROUTING_CONFIG_PATH`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen und Preis",
        content: [
          "**Sie brauchen einen Rechner für das Gateway und mindestens einen Anbieter oder lokalen Modellserver.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Systeme",
            "Laut Quellen": "Linux, macOS, Windows, Container"
          },
          {
            Punkt: "Preis",
            "Laut Quellen": "Kostenlos; kein Bezahltarif gefunden"
          },
          {
            Punkt: "Standardport",
            "Laut Quellen": "8080"
          },
          {
            Punkt: "Lokale Modelle",
            "Laut Quellen": "Über Ihr Ollama oder llama.cpp"
          },
          {
            Punkt: "Anbieterkosten",
            "Laut Quellen": "Je Cloud-Anbieter abgerechnet"
          }
        ],
        note: "Die ersten Schritte stehen in der [Einstiegsanleitung](https://docs.inference-gateway.com/getting-started/). Das README nennt rund 10 MB komprimierten Download; eine Mindesthardware ist nicht angegeben."
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Diese Funktionen beschreiben die Maintainer.**"
        ],
        items: [
          "Ein OpenAI-kompatibler Chat-Endpunkt mit Streaming und Tool-Aufrufen.",
          "Optional MCP-Werkzeuge und eine Agent-zu-Agent-Weiterleitung.",
          "Optional Schutzregeln samt Erkennung von Geheimnissen und personenbezogenen Daten.",
          "Optional Prometheus-Metriken und OpenTelemetry-Traces."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Sie sprechen ein Modell als Anbieter/Modell an oder ergänzen `?provider=`.**"
        ],
        items: [
          "Chat-Anfrage: `curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`.",
          "`GET /v1/models` listet die Modelle aller konfigurierten Anbieter.",
          "Der Header `X-MCP-Bypass: true` überspringt MCP-Werkzeuge für eine Anfrage."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Auf diese weisen die [Fehlerbehebungsseite](https://docs.inference-gateway.com/troubleshooting/) und die Konfigurationsreferenz hin.**"
        ],
        items: [
          "Die Standardadresse `http://ollama:8080/v1` belassen; sie funktioniert nur, wo ein Host `ollama` heißt.",
          "Port 8080 auf allen Adressen veröffentlichen, während die Anmeldung aus ist.",
          "401 bei aktiver Anmeldung: Issuer-URL oder `aud`-Claim des Tokens passt nicht.",
          "403 am Proxy-Endpunkt, solange `ALLOWED_MODELS` oder `DISALLOWED_MODELS` gesetzt ist.",
          "Bilder erwarten, obwohl das Modell nur Text verarbeitet."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Das Gateway läuft bei Ihnen, jede Anfrage geht aber an den gewählten Anbieter.** Bei Cloud-Modellen verlassen Prompts Ihr Netz; mit eigenem Ollama oder llama.cpp können sie darin bleiben.",
          "Laut README werden keine Daten erhoben, und die Referenz zeigt Telemetrie standardmäßig aus. Aktivierte Traces oder Metriken gehen an von Ihnen gesetzte Ziele."
        ],
        callouts: [
          {
            type: "note",
            text: "Die Angaben zum Datenumgang stammen von den Maintainern."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Entwickler, die eine API** für Cloud- und lokale Modelle wollen.",
          "**Betreiber, die Anmeldung und Netzgrenzen** vor dem Teilen einrichten.",
          "**Wer automatisches Ausweichen braucht**, sollte einen anderen Router prüfen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        rows: [
          {
            App: "[LiteLLM](/de/power-local-llm/litellm-review)",
            Plattformen: "Mac, Win, Linux",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            Unterschied: "Ausweichziele und Kosten"
          },
          {
            App: "[Plano](/de/power-local-llm/plano-review)",
            Plattformen: "Linux, Container",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            Unterschied: "Agenten-Routing, Tracing"
          },
          {
            App: "[ClawRouter](/de/power-local-llm/clawrouter-review)",
            Plattformen: "Mac, Win, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            Unterschied: "Wählt je Anfrage ein Modell"
          }
        ],
        note: "Einzelheiten zu Lizenz und Preis stehen im jeweiligen Test."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Führt es selbst Modelle aus?",
            a: "Chats gehen an Anbieter oder eigene Server. Einige Audio- und Videofunktionen können eingebaute lokale Engines nutzen, die Dateien herunterladen."
          },
          {
            q: "Geht es mit Ollama?",
            a: "Ja. Ollama ist als Anbieter gelistet; setzen Sie OLLAMA_API_URL auf Ihren Server."
          },
          {
            q: "Ist es kostenlos?",
            a: "Der Code steht unter Apache-2.0, ein Bezahltarif wurde nicht gefunden. Cloud-Anbieter rechnen selbst ab."
          },
          {
            q: "Kann ich eine Anmeldung verlangen?",
            a: "Ja, mit AUTH_ENABLED sowie Aussteller und Client-ID eines OpenID-Connect-Anbieters."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Inference Gateway ist eine aktiv veröffentlichte Option unter Apache-2.0, um Cloud- und lokale Modelle hinter eine API zu stellen, mit vielen zuschaltbaren Kontrollen. Der Haken: Sie sind aus, bis Sie sie setzen, und das Routing weicht noch nicht aus. Geeignet für Entwickler, die zuerst Anmeldung und Netzzugang regeln; unverändert offen ins Netz gehört es nicht."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Repository und README](https://github.com/inference-gateway/inference-gateway) sowie [Releases](https://github.com/inference-gateway/inference-gateway/releases), gelesen am 1. Januar 2027.",
          "[Konfigurationsreferenz](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) und [Container-Build-Datei](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), gelesen am 1. Januar 2027.",
          "Doku zu [Einstieg](https://docs.inference-gateway.com/getting-started/), [Routing](https://docs.inference-gateway.com/model-routing/) und [Anmeldung](https://docs.inference-gateway.com/authentication/), gelesen am 1. Januar 2027.",
          "[Fehlerbehebung](https://docs.inference-gateway.com/troubleshooting/), gelesen am 1. Januar 2027.",
          "[Docker-Dokumentation zu Ports](https://docs.docker.com/engine/network/port-publishing/), gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LiteLLM Review](/de/power-local-llm/litellm-review): LLM-Gateway mit Ausweichzielen.",
          "[Plano Review](/de/power-local-llm/plano-review): Proxy für Agenten-Apps.",
          "[ClawRouter Review](/de/power-local-llm/clawrouter-review): Routing je Anfrage.",
          "[Verzeichnis lokaler KI-Software](/de/directory): alle lokalen KI-Werkzeuge."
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
    title: "Avis Inference Gateway : une API, plusieurs fournisseurs",
    seoTitle: "Avis Inference Gateway : une API, plusieurs fournisseurs",
    intro: "[Inference Gateway](https://docs.inference-gateway.com) est un proxy open source qui place des API de modèles cloud et des serveurs locaux comme Ollama et llama.cpp derrière une adresse compatible OpenAI. Vous l’hébergez ; pour le chat, les modèles tournent là où vous le dirigez. Cet avis couvre l’installation, les modèles locaux, les réglages par défaut, les flux de données et les alternatives.",
    metaDescription: "Inference Gateway est une passerelle gratuite Apache-2.0 qui place de nombreux fournisseurs de modèles derrière une API compatible OpenAI, local et cloud.",
    twitterDescription: "Inference Gateway est une passerelle gratuite Apache-2.0 qui place de nombreux fournisseurs de modèles derrière une API compatible OpenAI, local et cloud.",
    audience: "Développeurs et exploitants voulant une seule API pour plusieurs fournisseurs, serveurs locaux compris, et devant connaître les réglages par défaut.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Inference Gateway",
    targetKeywords: [
      "avis Inference Gateway",
      "passerelle compatible OpenAI",
      "passerelle LLM auto-hébergée",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "proxy LLM llama.cpp"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Inference Gateway est une passerelle gratuite sous Apache-2.0 qui place de nombreux fournisseurs derrière une API compatible OpenAI.** **Avant de le partager, activez la connexion : selon la référence de configuration, elle est désactivée par défaut.**",
    quickAnswerTop: {
      fr: {
        question: "Que fait Inference Gateway ?",
        answer: "Il donne à vos programmes une adresse compatible OpenAI unique pour les fournisseurs cloud et vos serveurs Ollama ou llama.cpp.",
        bullets: [
          "Dernière version : 0.73.0, datée du 1er janvier 2027.",
          "L’authentification est désactivée par défaut et s’active via un fournisseur OpenID Connect.",
          "Les pools de routage fonctionnent en round-robin ; les replis sont annoncés pour plus tard."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Qu’est-ce qu’Inference Gateway ?",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "Avant de le déployer",
        anchor: "before-you-install"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Inference Gateway",
        anchor: "setup"
      },
      {
        label: "Configuration et prix",
        anchor: "requirements"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et vie privée",
        anchor: "privacy"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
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
            text: "Inference Gateway donne à vos programmes une seule adresse d’API et transmet chaque requête au fournisseur indiqué."
          },
          {
            type: "plain-terms",
            text: "Un standard téléphonique pour API de modèles : les applications lui parlent, il parle au service cloud ou au serveur local."
          }
        ],
        items: [
          "Dernière version : [0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0) le 1er janvier 2027.",
          "Prix et licence : gratuit sous Apache-2.0 ; chaque fournisseur facture son usage.",
          "Modèles locaux : Ollama et llama.cpp pris en charge, adresses à régler vous-même.",
          "En option : vous activez l’authentification, la télémétrie, le routage, les garde-fous et MCP selon vos besoins.",
          "Installation en conteneur, en binaire ou via un opérateur Kubernetes."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Inference Gateway en conditions réelles. Cet avis s’appuie sur le dépôt, la référence de configuration et la documentation."
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "Qu’est-ce qu’Inference Gateway ?",
        content: [
          "**Inference Gateway est un proxy écrit en Go qui expose une API compatible OpenAI pour de nombreux fournisseurs.** La requête nomme le fournisseur et le modèle, par exemple en préfixe du nom, et la passerelle la transmet.",
          "Sont cités notamment OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama et llama.cpp. Le code est sur [GitHub](https://github.com/inference-gateway/inference-gateway)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant de le déployer",
        content: "**Lisez la [référence de configuration](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) : plusieurs protections sont à activer.**",
        items: [
          "Connexion : AUTH_ENABLED vaut false. L’activer demande un [fournisseur OpenID Connect](https://docs.inference-gateway.com/authentication/).",
          "Réseau : l’[image de conteneur](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) fixe SERVER_HOST=0.0.0.0, et [selon Docker](https://docs.docker.com/engine/network/port-publishing/) les ports publiés sont joignables de l’extérieur s’ils ne sont pas liés à 127.0.0.1.",
          "Serveurs locaux : l’adresse Ollama par défaut est http://ollama:8080/v1, un nom de conteneur ; réglez OLLAMA_API_URL sur votre serveur.",
          "Routage : les [groupes de modèles](https://docs.inference-gateway.com/model-routing/) tournent à tour de rôle ; nouvelles tentatives, bascule et coupe-circuit sont prévus plus tard.",
          "Version : le [journal des changements](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) montre des correctifs dans chaque version récente ; utilisez 0.73.0 ou plus."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Inference Gateway est documenté sur [docs.inference-gateway.com](https://docs.inference-gateway.com) et publié sur [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**"
        ],
        columns: [
          "Plateforme",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Plateforme: "Docker",
            "Comment l’obtenir": "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            Plateforme: "Linux / macOS",
            "Comment l’obtenir": "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            Plateforme: "Windows",
            "Comment l’obtenir": "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            Plateforme: "Kubernetes",
            "Comment l’obtenir": "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            Plateforme: "Site officiel",
            "Comment l’obtenir": "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            Plateforme: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "Le démarrage rapide officiel publie le port 8080 sur toutes les adresses. Pour le garder sur votre machine, ajoutez 127.0.0.1 : docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. Le script d’installation ne vérifie la signature que si cosign est installé."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Inference Gateway",
        content: [
          "**Lancez le conteneur limité à votre machine, puis reliez vos modèles.** Les étapes suivent le [guide de démarrage](https://docs.inference-gateway.com/getting-started/) et la [référence de configuration](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)."
        ],
        numberedItems: [
          "Exécutez `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest` avec votre propre clé de fournisseur.",
          "Pour un serveur local, réglez `OLLAMA_API_URL` ou `LLAMACPP_API_URL` sur une adresse accessible au conteneur.",
          "Vérifiez avec `curl http://127.0.0.1:8080/health`, puis listez les modèles avec `curl http://127.0.0.1:8080/v1/models`.",
          "Avant tout accès par d’autres, définissez `AUTH_ENABLED=true`, `AUTH_OIDC_ISSUER` et `AUTH_OIDC_CLIENT_ID`.",
          "Facultatif : pour des pools de modèles, définissez `ROUTING_ENABLED=true` et `ROUTING_CONFIG_PATH`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration et prix",
        content: [
          "**Il faut une machine pour la passerelle et au moins un fournisseur ou serveur de modèles local.**"
        ],
        columns: [
          "Élément",
          "D’après les sources"
        ],
        rows: [
          {
            "Élément": "Systèmes",
            "D’après les sources": "Linux, macOS, Windows, conteneurs"
          },
          {
            "Élément": "Prix",
            "D’après les sources": "Gratuit ; aucune offre payante trouvée"
          },
          {
            "Élément": "Port par défaut",
            "D’après les sources": "8080"
          },
          {
            "Élément": "Modèles locaux",
            "D’après les sources": "Via votre Ollama ou llama.cpp"
          },
          {
            "Élément": "Coûts fournisseurs",
            "D’après les sources": "Facturés par chaque service cloud"
          }
        ],
        note: "Les premiers pas figurent dans le [guide de démarrage](https://docs.inference-gateway.com/getting-started/). Le README indique environ 10 Mo de téléchargement compressé ; aucun minimum matériel n’est précisé."
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Les mainteneurs décrivent ces fonctions.**"
        ],
        items: [
          "Un point d’accès de chat compatible OpenAI avec streaming et appels d’outils.",
          "Outils MCP et relais agent à agent, en option.",
          "Garde-fous en option, avec détection de secrets et de données personnelles.",
          "Métriques Prometheus et traces OpenTelemetry en option."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Vous désignez un modèle par fournisseur/modèle, ou ajoutez `?provider=`.**"
        ],
        items: [
          "Requête de chat : `curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`.",
          "`GET /v1/models` liste les modèles de chaque fournisseur configuré.",
          "L’en-tête `X-MCP-Bypass: true` ignore les outils MCP pour une requête."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**La [page de dépannage](https://docs.inference-gateway.com/troubleshooting/) et la référence de configuration les signalent.**"
        ],
        items: [
          "Garder l’adresse par défaut `http://ollama:8080/v1`, qui ne fonctionne que si un hôte s’appelle `ollama`.",
          "Publier le port 8080 sur toutes les adresses alors que l’authentification est désactivée.",
          "Obtenir 401 avec authentification : l’URL de l’émetteur ou le claim `aud` du jeton ne correspond pas.",
          "Obtenir 403 sur le point proxy tant que `ALLOWED_MODELS` ou `DISALLOWED_MODELS` est défini.",
          "Attendre une lecture d’images d’un modèle uniquement textuel."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et vie privée",
        content: [
          "**La passerelle est chez vous, mais chaque requête part chez le fournisseur choisi.** Avec un modèle cloud, les prompts quittent votre réseau ; avec votre Ollama ou llama.cpp, ils peuvent y rester.",
          "Le README affirme ne collecter aucune donnée et la référence montre la télémétrie désactivée par défaut. Traces et métriques activées partent vers vos destinations."
        ],
        callouts: [
          {
            type: "note",
            text: "Les déclarations sur les données sont celles des mainteneurs."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Développeurs voulant une seule API** pour modèles cloud et locaux.",
          "**Exploitants capables de régler connexion et réseau** avant de partager.",
          "**Ceux qui veulent une bascule automatique** devraient voir un autre routeur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence"
        ],
        rows: [
          {
            Application: "[LiteLLM](/fr/power-local-llm/litellm-review)",
            Plateformes: "Mac, Win, Linux",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence": "Bascule et suivi des coûts"
          },
          {
            Application: "[Plano](/fr/power-local-llm/plano-review)",
            Plateformes: "Linux, conteneur",
            "Prix / licence": "Freemium / Apache-2.0",
            "Différence": "Routage d’agents, traces"
          },
          {
            Application: "[ClawRouter](/fr/power-local-llm/clawrouter-review)",
            Plateformes: "Mac, Win, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence": "Choisit un modèle par requête"
          }
        ],
        note: "Détails de licence et de prix dans chaque avis lié."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Exécute-t-il lui-même des modèles ?",
            a: "Le chat est transmis aux fournisseurs ou à vos serveurs. Quelques fonctions audio et vidéo peuvent utiliser des moteurs locaux intégrés qui téléchargent des fichiers."
          },
          {
            q: "Fonctionne-t-il avec Ollama ?",
            a: "Oui. Ollama est listé ; réglez OLLAMA_API_URL sur votre serveur."
          },
          {
            q: "Est-il gratuit ?",
            a: "Le code est sous Apache-2.0 et aucune offre payante n’a été trouvée. Les services cloud facturent leur usage."
          },
          {
            q: "Peut-on exiger une connexion ?",
            a: "Oui, avec AUTH_ENABLED, un émetteur OpenID Connect et un identifiant client."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Inference Gateway est une option sous Apache-2.0, publiée activement, pour réunir modèles cloud et locaux derrière une API, avec de nombreux contrôles optionnels. Le revers : ils restent désactivés tant que vous ne les réglez pas, et le routage ne bascule pas encore. Il convient à qui configure d’abord connexion et réseau ; ne l’exposez pas tel quel."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README](https://github.com/inference-gateway/inference-gateway) et [versions](https://github.com/inference-gateway/inference-gateway/releases), lus le 1er janvier 2027.",
          "[Référence de configuration](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) et [fichier de build du conteneur](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), lus le 1er janvier 2027.",
          "Docs [démarrage](https://docs.inference-gateway.com/getting-started/), [routage](https://docs.inference-gateway.com/model-routing/) et [authentification](https://docs.inference-gateway.com/authentication/), lus le 1er janvier 2027.",
          "[Dépannage](https://docs.inference-gateway.com/troubleshooting/), consulté le 1er janvier 2027.",
          "[Documentation Docker sur les ports](https://docs.docker.com/engine/network/port-publishing/), lue le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis LiteLLM](/fr/power-local-llm/litellm-review) : passerelle LLM avec bascule.",
          "[Avis Plano](/fr/power-local-llm/plano-review) : proxy pour applications à agents.",
          "[Avis ClawRouter](/fr/power-local-llm/clawrouter-review) : routage par requête.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : tous les outils d’IA locale."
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
    title: "Reseña de Inference Gateway: una API, muchos proveedores",
    seoTitle: "Reseña de Inference Gateway: una API, muchos proveedores",
    intro: "[Inference Gateway](https://docs.inference-gateway.com) es un proxy de código abierto que pone API de modelos en la nube y servidores locales como Ollama y llama.cpp tras una dirección compatible con OpenAI. Lo alojas tú; en el chat, los modelos se ejecutan donde lo apuntes. Esta reseña cubre la configuración, los modelos locales, los ajustes por defecto, el flujo de datos y las alternativas.",
    metaDescription: "Inference Gateway es una pasarela gratuita Apache-2.0 que reúne muchos proveedores de modelos tras una API compatible con OpenAI, en local y en la nube.",
    twitterDescription: "Inference Gateway es una pasarela gratuita Apache-2.0 que reúne muchos proveedores de modelos tras una API compatible con OpenAI, en local y en la nube.",
    audience: "Desarrolladores y operadores que quieren una sola API para varios proveedores, incluidos servidores locales, y deben conocer los valores por defecto.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Inference Gateway análisis",
    targetKeywords: [
      "Inference Gateway análisis",
      "pasarela compatible con OpenAI",
      "pasarela LLM autoalojada",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "proxy LLM llama.cpp"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Inference Gateway es una pasarela gratuita con licencia Apache-2.0 que reúne muchos proveedores tras una API compatible con OpenAI.** **Antes de compartirlo, activa el inicio de sesión: la referencia de configuración lo muestra desactivado por defecto.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué hace Inference Gateway?",
        answer: "Da a tus programas una única dirección compatible con OpenAI para proveedores en la nube y tus servidores Ollama o llama.cpp.",
        bullets: [
          "Última versión: 0.73.0, del 1 de enero de 2027.",
          "La autenticación está desactivada por defecto y se activa con un proveedor OpenID Connect.",
          "Los grupos de enrutamiento usan round-robin; el respaldo automático se anuncia para más adelante."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "¿Qué es Inference Gateway?",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "Antes de desplegarlo",
        anchor: "before-you-install"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Inference Gateway",
        anchor: "setup"
      },
      {
        label: "Requisitos y precio",
        anchor: "requirements"
      },
      {
        label: "Qué hace",
        anchor: "key-features"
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
        label: "Para quién es",
        anchor: "who-should-use"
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
            text: "Inference Gateway da a tus programas una dirección de API y reenvía cada petición al proveedor que indiques."
          },
          {
            type: "plain-terms",
            text: "Una centralita de API de modelos: las apps le hablan y ella habla con el servicio en la nube o el servidor local."
          }
        ],
        items: [
          "Última versión: [0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0) del 1 de enero de 2027.",
          "Precio y licencia: gratis con Apache-2.0; cada proveedor cobra su uso.",
          "Modelos locales: admite Ollama y llama.cpp, pero tú fijas sus direcciones.",
          "Opcional: tú activas autenticación, telemetría, enrutamiento, reglas de protección y MCP según los necesites.",
          "Se instala como contenedor, binario o con un operador de Kubernetes."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Inference Gateway en la práctica. Esta reseña se basa en el repositorio, la referencia de configuración y la documentación."
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "¿Qué es Inference Gateway?",
        content: [
          "**Inference Gateway es un proxy escrito en Go que ofrece una API compatible con OpenAI para muchos proveedores.** La petición nombra proveedor y modelo, por ejemplo como prefijo del nombre, y la pasarela la reenvía.",
          "Cita, entre otros, OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama y llama.cpp. El código está en [GitHub](https://github.com/inference-gateway/inference-gateway)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de desplegarlo",
        content: "**Lee la [referencia de configuración](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md); varias protecciones hay que activarlas.**",
        items: [
          "Inicio de sesión: AUTH_ENABLED es false. Activarlo requiere un [proveedor OpenID Connect](https://docs.inference-gateway.com/authentication/).",
          "Red: la [imagen del contenedor](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) fija SERVER_HOST=0.0.0.0 y, [según Docker](https://docs.docker.com/engine/network/port-publishing/), los puertos publicados son accesibles desde fuera si no se ligan a 127.0.0.1.",
          "Servidores locales: la dirección de Ollama por defecto es http://ollama:8080/v1, un nombre de contenedor; pon OLLAMA_API_URL a tu servidor.",
          "Enrutado: los [grupos de modelos](https://docs.inference-gateway.com/model-routing/) rotan por turnos; reintentos, conmutación y cortacircuitos figuran como fases futuras.",
          "Versión: el [registro de cambios](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) muestra correcciones en cada versión reciente; usa la 0.73.0 o superior."
        ],
        note: "Consultado el 1 de enero de 2027."
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Inference Gateway se documenta en [docs.inference-gateway.com](https://docs.inference-gateway.com) y se publica en [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**"
        ],
        columns: [
          "Plataforma",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            Plataforma: "Docker",
            "Cómo obtenerlo": "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            Plataforma: "Linux / macOS",
            "Cómo obtenerlo": "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            Plataforma: "Windows",
            "Cómo obtenerlo": "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            Plataforma: "Kubernetes",
            "Cómo obtenerlo": "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            Plataforma: "Sitio web",
            "Cómo obtenerlo": "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            Plataforma: "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "El inicio rápido oficial publica el puerto 8080 en todas las direcciones. Para dejarlo solo en tu equipo, añade 127.0.0.1: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. El script de instalación solo verifica la firma si cosign está instalado."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Inference Gateway",
        content: [
          "**Arranca el contenedor limitado a tu equipo y después conecta tus modelos.** Los pasos siguen la [guía de inicio](https://docs.inference-gateway.com/getting-started/) y la [referencia de configuración](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)."
        ],
        numberedItems: [
          "Ejecuta `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest` con tu propia clave de proveedor.",
          "Para un servidor local, pon en `OLLAMA_API_URL` o `LLAMACPP_API_URL` una dirección que el contenedor alcance.",
          "Comprueba con `curl http://127.0.0.1:8080/health` y lista modelos con `curl http://127.0.0.1:8080/v1/models`.",
          "Antes de que otros accedan, define `AUTH_ENABLED=true`, `AUTH_OIDC_ISSUER` y `AUTH_OIDC_CLIENT_ID`.",
          "Opcional: para grupos de modelos, define `ROUTING_ENABLED=true` y `ROUTING_CONFIG_PATH`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos y precio",
        content: [
          "**Necesitas un equipo para la pasarela y al menos un proveedor o servidor de modelos local.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistemas",
            "Según las fuentes": "Linux, macOS, Windows, contenedores"
          },
          {
            Elemento: "Precio",
            "Según las fuentes": "Gratis; no hallamos plan de pago"
          },
          {
            Elemento: "Puerto por defecto",
            "Según las fuentes": "8080"
          },
          {
            Elemento: "Modelos locales",
            "Según las fuentes": "Con tu Ollama o llama.cpp"
          },
          {
            Elemento: "Costes de proveedor",
            "Según las fuentes": "Los cobra cada servicio en la nube"
          }
        ],
        note: "Los primeros pasos están en la [guía de inicio](https://docs.inference-gateway.com/getting-started/). El README cifra la descarga comprimida en unos 10 MB; no se indica hardware mínimo."
      },
      features: {
        id: "key-features",
        title: "Qué hace",
        content: [
          "**Los responsables describen estas funciones.**"
        ],
        items: [
          "Un punto de chat compatible con OpenAI con streaming y llamadas a herramientas.",
          "Herramientas MCP y relevo entre agentes, opcionales.",
          "Protecciones opcionales con detección de secretos y datos personales.",
          "Métricas Prometheus y trazas OpenTelemetry opcionales."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Indicas un modelo como proveedor/modelo o añades `?provider=`.**"
        ],
        items: [
          "Petición de chat: `curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`.",
          "`GET /v1/models` lista los modelos de cada proveedor configurado.",
          "La cabecera `X-MCP-Bypass: true` omite las herramientas MCP en una petición."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**La [página de solución de problemas](https://docs.inference-gateway.com/troubleshooting/) y la referencia de configuración los señalan.**"
        ],
        items: [
          "Dejar la dirección por defecto `http://ollama:8080/v1`, que solo funciona si un host se llama `ollama`.",
          "Publicar el puerto 8080 en todas las direcciones con la autenticación desactivada.",
          "Recibir 401 con autenticación: la URL del emisor o el claim `aud` del token no coincide.",
          "Recibir 403 en el punto proxy mientras `ALLOWED_MODELS` o `DISALLOWED_MODELS` esté definido.",
          "Esperar que un modelo solo de texto lea imágenes."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La pasarela es tuya, pero cada petición va al proveedor elegido.** Con un modelo en la nube, los prompts salen de tu red; con tu Ollama o llama.cpp pueden quedarse dentro.",
          "El README afirma que no recoge datos y la referencia muestra la telemetría desactivada. Las trazas o métricas activadas van a los destinos que fijes."
        ],
        callouts: [
          {
            type: "note",
            text: "Las afirmaciones sobre datos son de los responsables."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores que quieren una sola API** para modelos en la nube y locales.",
          "**Operadores que configuren login y red** antes de compartirlo.",
          "**Quien necesite conmutación automática** debería mirar otro enrutador."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia"
        ],
        rows: [
          {
            App: "[LiteLLM](/es/power-local-llm/litellm-review)",
            Plataformas: "Mac, Win, Linux",
            "Precio / licencia": "Freemium / núcleo MIT",
            Diferencia: "Conmutación y costes"
          },
          {
            App: "[Plano](/es/power-local-llm/plano-review)",
            Plataformas: "Linux, contenedor",
            "Precio / licencia": "Freemium / Apache-2.0",
            Diferencia: "Enrutado de agentes y trazas"
          },
          {
            App: "[ClawRouter](/es/power-local-llm/clawrouter-review)",
            Plataformas: "Mac, Win, Linux",
            "Precio / licencia": "Freemium / MIT",
            Diferencia: "Elige modelo por petición"
          }
        ],
        note: "Los detalles de licencia y precio están en cada análisis."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Ejecuta modelos por sí mismo?",
            a: "El chat se reenvía a proveedores o a tus servidores. Algunas funciones de audio y vídeo pueden usar motores locales integrados que descargan archivos."
          },
          {
            q: "¿Funciona con Ollama?",
            a: "Sí. Ollama figura como proveedor; pon OLLAMA_API_URL a tu servidor."
          },
          {
            q: "¿Es gratis?",
            a: "El código es Apache-2.0 y no hallamos plan de pago. La nube cobra su propio uso."
          },
          {
            q: "¿Puedo exigir inicio de sesión?",
            a: "Sí, con AUTH_ENABLED, un emisor OpenID Connect y un ID de cliente."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Inference Gateway es una opción Apache-2.0 con versiones activas para reunir modelos en la nube y locales tras una API, con muchos controles opcionales. La pega: están apagados hasta que los configures, y el enrutado aún no conmuta ante fallos. Sirve a quien configure antes login y red; no lo expongas tal como viene."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README](https://github.com/inference-gateway/inference-gateway) y [versiones](https://github.com/inference-gateway/inference-gateway/releases), leídos el 1 de enero de 2027.",
          "[Referencia de configuración](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) y [archivo de construcción del contenedor](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), leídos el 1 de enero de 2027.",
          "Docs de [inicio](https://docs.inference-gateway.com/getting-started/), [enrutado](https://docs.inference-gateway.com/model-routing/) y [autenticación](https://docs.inference-gateway.com/authentication/), leídos el 1 de enero de 2027.",
          "[Solución de problemas](https://docs.inference-gateway.com/troubleshooting/), consultado el 1 de enero de 2027.",
          "[Documentación de Docker sobre puertos](https://docs.docker.com/engine/network/port-publishing/), leída el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de LiteLLM](/es/power-local-llm/litellm-review): pasarela LLM con conmutación.",
          "[Análisis de Plano](/es/power-local-llm/plano-review): proxy para apps con agentes.",
          "[Análisis de ClawRouter](/es/power-local-llm/clawrouter-review): enrutado por petición.",
          "[Directorio de software de IA local](/es/directory): todas las herramientas de IA local."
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
    title: "Análise do Inference Gateway: uma API, vários provedores",
    seoTitle: "Análise do Inference Gateway: uma API, vários provedores",
    intro: "O [Inference Gateway](https://docs.inference-gateway.com) é um proxy de código aberto que coloca APIs de modelos na nuvem e servidores locais como Ollama e llama.cpp atrás de um endereço compatível com OpenAI. Você mesmo o hospeda; no chat, os modelos rodam onde você apontar. Esta análise cobre a configuração, os modelos locais, os padrões, o fluxo de dados e as alternativas.",
    metaDescription: "Inference Gateway é um gateway gratuito Apache-2.0 que reúne vários provedores de modelos atrás de uma API compatível com OpenAI, local e na nuvem.",
    twitterDescription: "Inference Gateway é um gateway gratuito Apache-2.0 que reúne vários provedores de modelos atrás de uma API compatível com OpenAI, local e na nuvem.",
    audience: "Desenvolvedores e operadores que querem uma só API para vários provedores, inclusive servidores locais, e precisam conhecer os padrões.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Inference Gateway análise",
    targetKeywords: [
      "Inference Gateway análise",
      "gateway compatível com OpenAI",
      "gateway LLM auto-hospedado",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "proxy LLM llama.cpp"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**O Inference Gateway é um gateway gratuito sob Apache-2.0 que junta muitos provedores atrás de uma API compatível com OpenAI.** **Antes de compartilhar, ligue o login: a referência de configuração mostra a autenticação desligada por padrão.**",
    quickAnswerTop: {
      pt: {
        question: "O que o Inference Gateway faz?",
        answer: "Ele dá aos seus programas um único endereço compatível com OpenAI para provedores na nuvem e seus servidores Ollama ou llama.cpp.",
        bullets: [
          "Versão mais recente: 0.73.0, de 1º de janeiro de 2027.",
          "A autenticação vem desligada e é ativada por um provedor OpenID Connect.",
          "Os pools de roteamento usam round-robin; o fallback é anunciado para depois."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "O que é o Inference Gateway?",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "Antes de implantar",
        anchor: "before-you-install"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Inference Gateway",
        anchor: "setup"
      },
      {
        label: "Requisitos e preço",
        anchor: "requirements"
      },
      {
        label: "O que ele faz",
        anchor: "key-features"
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
        label: "Para quem serve",
        anchor: "who-should-use"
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
            text: "O Inference Gateway dá aos seus programas um endereço de API e repassa cada pedido ao provedor indicado."
          },
          {
            type: "plain-terms",
            text: "Uma central de APIs de modelos: os apps falam com ela, e ela fala com o serviço na nuvem ou o servidor local."
          }
        ],
        items: [
          "Versão mais recente: [0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0) em 1º de janeiro de 2027.",
          "Preço e licença: grátis sob Apache-2.0; cada provedor cobra o próprio uso.",
          "Modelos locais: Ollama e llama.cpp são suportados, mas você define os endereços.",
          "Opcional: você ativa autenticação, telemetria, roteamento, regras de proteção e MCP conforme precisar.",
          "Instala como contêiner, binário ou por um operador Kubernetes."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não testou o Inference Gateway na prática. Esta análise se baseia no repositório, na referência de configuração e na documentação."
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "O que é o Inference Gateway?",
        content: [
          "**O Inference Gateway é um proxy escrito em Go que oferece uma API compatível com OpenAI para muitos provedores.** O pedido nomeia provedor e modelo, por exemplo como prefixo do nome, e o gateway o repassa.",
          "São citados OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama, llama.cpp e outros. O código está no [GitHub](https://github.com/inference-gateway/inference-gateway)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de implantar",
        content: "**Leia a [referência de configuração](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md); várias proteções precisam ser ligadas.**",
        items: [
          "Login: AUTH_ENABLED é false. Ligar exige um [provedor OpenID Connect](https://docs.inference-gateway.com/authentication/).",
          "Rede: a [imagem do contêiner](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) define SERVER_HOST=0.0.0.0 e, [segundo o Docker](https://docs.docker.com/engine/network/port-publishing/), portas publicadas são acessíveis de fora se não forem presas a 127.0.0.1.",
          "Servidores locais: o endereço padrão do Ollama é http://ollama:8080/v1, um nome de contêiner; ajuste OLLAMA_API_URL para o seu servidor.",
          "Roteamento: os [grupos de modelos](https://docs.inference-gateway.com/model-routing/) alternam em rodízio; novas tentativas, failover e disjuntor constam como fases futuras.",
          "Versão: o [changelog](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) mostra correções em cada versão recente; use a 0.73.0 ou mais nova."
        ],
        note: "Consultado em 1º de janeiro de 2027."
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O Inference Gateway é documentado em [docs.inference-gateway.com](https://docs.inference-gateway.com) e publicado no [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**"
        ],
        columns: [
          "Plataforma",
          "Como obter"
        ],
        rows: [
          {
            Plataforma: "Docker",
            "Como obter": "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            Plataforma: "Linux / macOS",
            "Como obter": "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            Plataforma: "Windows",
            "Como obter": "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            Plataforma: "Kubernetes",
            "Como obter": "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            Plataforma: "Site oficial",
            "Como obter": "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            Plataforma: "Código-fonte",
            "Como obter": "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "O início rápido oficial publica a porta 8080 em todos os endereços. Para deixar só no seu computador, acrescente 127.0.0.1: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. O script de instalação só verifica a assinatura se o cosign estiver instalado."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Inference Gateway",
        content: [
          "**Inicie o contêiner limitado ao seu computador e depois conecte seus modelos.** Os passos seguem o [guia de início](https://docs.inference-gateway.com/getting-started/) e a [referência de configuração](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)."
        ],
        numberedItems: [
          "Rode `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest` com sua própria chave de provedor.",
          "Para um servidor local, aponte `OLLAMA_API_URL` ou `LLAMACPP_API_URL` para um endereço que o contêiner alcance.",
          "Confira com `curl http://127.0.0.1:8080/health` e liste modelos com `curl http://127.0.0.1:8080/v1/models`.",
          "Antes que outros acessem, defina `AUTH_ENABLED=true`, `AUTH_OIDC_ISSUER` e `AUTH_OIDC_CLIENT_ID`.",
          "Opcional: para pools de modelos, defina `ROUTING_ENABLED=true` e `ROUTING_CONFIG_PATH`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos e preço",
        content: [
          "**Você precisa de uma máquina para o gateway e de ao menos um provedor ou servidor de modelos local.**"
        ],
        columns: [
          "Item",
          "Segundo as fontes"
        ],
        rows: [
          {
            Item: "Sistemas",
            "Segundo as fontes": "Linux, macOS, Windows, contêineres"
          },
          {
            Item: "Preço",
            "Segundo as fontes": "Grátis; nenhum plano pago encontrado"
          },
          {
            Item: "Porta padrão",
            "Segundo as fontes": "8080"
          },
          {
            Item: "Modelos locais",
            "Segundo as fontes": "Pelo seu Ollama ou llama.cpp"
          },
          {
            Item: "Custos do provedor",
            "Segundo as fontes": "Cobrados por cada serviço na nuvem"
          }
        ],
        note: "Os primeiros passos estão no [guia de início](https://docs.inference-gateway.com/getting-started/). O README informa cerca de 10 MB de download compactado; não há hardware mínimo informado."
      },
      features: {
        id: "key-features",
        title: "O que ele faz",
        content: [
          "**Os mantenedores descrevem estes recursos.**"
        ],
        items: [
          "Um endpoint de chat compatível com OpenAI, com streaming e chamadas de ferramentas.",
          "Ferramentas MCP e repasse entre agentes, opcionais.",
          "Proteções opcionais com detecção de segredos e dados pessoais.",
          "Métricas Prometheus e rastros OpenTelemetry opcionais."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**Você indica o modelo como provedor/modelo ou adiciona `?provider=`.**"
        ],
        items: [
          "Requisição de chat: `curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`.",
          "`GET /v1/models` lista os modelos de cada provedor configurado.",
          "O cabeçalho `X-MCP-Bypass: true` ignora as ferramentas MCP em uma requisição."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**A [página de solução de problemas](https://docs.inference-gateway.com/troubleshooting/) e a referência de configuração apontam estes.**"
        ],
        items: [
          "Manter o endereço padrão `http://ollama:8080/v1`, que só funciona se houver um host chamado `ollama`.",
          "Publicar a porta 8080 em todos os endereços com a autenticação desligada.",
          "Receber 401 com autenticação: a URL do emissor ou o claim `aud` do token não confere.",
          "Receber 403 no endpoint proxy enquanto `ALLOWED_MODELS` ou `DISALLOWED_MODELS` estiver definido.",
          "Esperar que um modelo só de texto leia imagens."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O gateway fica com você, mas cada pedido vai ao provedor escolhido.** Com modelo na nuvem, os prompts saem da sua rede; com seu Ollama ou llama.cpp podem ficar nela.",
          "O README afirma não coletar dados e a referência mostra a telemetria desligada por padrão. Rastros ou métricas ligados vão para os destinos que você definir."
        ],
        callouts: [
          {
            type: "note",
            text: "As afirmações sobre dados são dos mantenedores."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores que querem uma só API** para modelos na nuvem e locais.",
          "**Operadores que configurem login e rede** antes de compartilhar.",
          "**Quem precisa de failover automático** deve olhar outro roteador."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença"
        ],
        rows: [
          {
            App: "[LiteLLM](/pt/power-local-llm/litellm-review)",
            Plataformas: "Mac, Win, Linux",
            "Preço / licença": "Freemium / núcleo MIT",
            "Diferença": "Failover e custos"
          },
          {
            App: "[Plano](/pt/power-local-llm/plano-review)",
            Plataformas: "Linux, contêiner",
            "Preço / licença": "Freemium / Apache-2.0",
            "Diferença": "Roteamento de agentes e rastros"
          },
          {
            App: "[ClawRouter](/pt/power-local-llm/clawrouter-review)",
            Plataformas: "Mac, Win, Linux",
            "Preço / licença": "Freemium / MIT",
            "Diferença": "Escolhe modelo por pedido"
          }
        ],
        note: "Detalhes de licença e preço estão em cada análise."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Ele roda modelos sozinho?",
            a: "O chat é repassado a provedores ou aos seus servidores. Alguns recursos de áudio e vídeo podem usar motores locais embutidos que baixam arquivos."
          },
          {
            q: "Funciona com Ollama?",
            a: "Sim. Ollama está listado; ajuste OLLAMA_API_URL para o seu servidor."
          },
          {
            q: "É grátis?",
            a: "O código é Apache-2.0 e não achamos plano pago. A nuvem cobra o próprio uso."
          },
          {
            q: "Posso exigir login?",
            a: "Sim, com AUTH_ENABLED, um emissor OpenID Connect e um ID de cliente."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Inference Gateway é uma opção Apache-2.0 com lançamentos ativos para juntar modelos na nuvem e locais numa API, com muitos controles opcionais. O porém: ficam desligados até você configurar, e o roteamento ainda não faz failover. Serve a quem ajusta login e rede antes; não o exponha como vem."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README](https://github.com/inference-gateway/inference-gateway) e [versões](https://github.com/inference-gateway/inference-gateway/releases), lidos em 1º de janeiro de 2027.",
          "[Referência de configuração](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) e [arquivo de build do contêiner](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), lidos em 1º de janeiro de 2027.",
          "Docs de [início](https://docs.inference-gateway.com/getting-started/), [roteamento](https://docs.inference-gateway.com/model-routing/) e [autenticação](https://docs.inference-gateway.com/authentication/), lidos em 1º de janeiro de 2027.",
          "[Solução de problemas](https://docs.inference-gateway.com/troubleshooting/), consultado em 1º de janeiro de 2027.",
          "[Documentação do Docker sobre portas](https://docs.docker.com/engine/network/port-publishing/), lida em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do LiteLLM](/pt/power-local-llm/litellm-review): gateway LLM com failover.",
          "[Análise do Plano](/pt/power-local-llm/plano-review): proxy para apps com agentes.",
          "[Análise do ClawRouter](/pt/power-local-llm/clawrouter-review): roteamento por pedido.",
          "[Diretório de software de IA local](/pt/directory): todas as ferramentas de IA local."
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
    title: "Inference Gatewayレビュー：1APIで複数AI",
    seoTitle: "Inference Gatewayレビュー：1APIで複数AI",
    intro: "[Inference Gateway](https://docs.inference-gateway.com)は、クラウドのモデルAPIと、Ollamaやllama.cppのローカルサーバーをOpenAI互換の1つの窓口にまとめるオープンソースのプロキシです。自分でホストし、チャットのモデルは接続先で動きます。このレビューでは導入、ローカルモデル、既定値、データの流れ、代替候補を扱います。",
    metaDescription: "Inference Gatewayは無料のApache-2.0ゲートウェイで、多数のモデル提供元をOpenAI互換の1つのAPIにまとめ、ローカルとクラウドのモデルを併用できます。",
    twitterDescription: "Inference Gatewayは無料のApache-2.0ゲートウェイで、多数のモデル提供元をOpenAI互換の1つのAPIにまとめ、ローカルとクラウドのモデルを併用できます。",
    audience: "ローカルサーバーを含む複数の提供元を1つのAPIにまとめたく、初期設定を知っておきたい開発者と運用者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Inference Gateway レビュー",
    targetKeywords: [
      "Inference Gateway レビュー",
      "OpenAI互換ゲートウェイ",
      "LLMゲートウェイ セルフホスト",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "LLMプロキシ llama.cpp"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Inference Gatewayは、多数のモデル提供元を1つのOpenAI互換APIにまとめる、Apache-2.0の無料ゲートウェイです。** **共有する前にログインを有効にしてください。設定リファレンスでは認証は初期状態でオフです。**",
    quickAnswerTop: {
      ja: {
        question: "Inference Gatewayは何をするものですか？",
        answer: "クラウドの提供元と自分のOllamaやllama.cppサーバーを、OpenAI互換の1つのアドレスで使えるようにします。",
        bullets: [
          "最新リリース：0.73.0（2027年1月1日）。",
          "認証は初期状態でオフで、OpenID Connectプロバイダーを使って有効にします。",
          "ルーティングのプールはラウンドロビンで、フォールバックは今後の段階とされています。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Inference Gatewayとは",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "導入前に確認すること",
        anchor: "before-you-install"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Inference Gatewayの導入手順",
        anchor: "setup"
      },
      {
        label: "動作条件と価格",
        anchor: "requirements"
      },
      {
        label: "主な機能",
        anchor: "key-features"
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
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替",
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
            text: "Inference Gatewayはプログラムに1つのAPIアドレスを提供し、指定された提供元へ転送します。"
          },
          {
            type: "plain-terms",
            text: "モデルAPIの交換台です。アプリはここに話しかけ、交換台がクラウドやローカルサーバーにつなぎます。"
          }
        ],
        items: [
          "最新リリース：[0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0)（2027年1月1日）。",
          "価格とライセンス：Apache-2.0で無料。利用料は各提供元が請求します。",
          "ローカルモデル：Ollamaとllama.cppに対応し、接続先は自分で指定します。",
          "オプトイン方式：認証、テレメトリ、ルーティング、ガードレール、MCPは必要に応じて有効にします。",
          "コンテナ、配布バイナリ、Kubernetesオペレーターで導入できます。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはInference Gatewayを実機で試していません。本レビューはリポジトリ、設定リファレンス、公式文書に基づきます。"
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "Inference Gatewayとは",
        content: [
          "**Inference GatewayはGo製のプロキシで、多数の提供元にOpenAI互換APIを提供します。**リクエストは提供元とモデルを指定し（モデル名の接頭辞など）、ゲートウェイが転送します。",
          "OpenAI、Anthropic、Google、Mistral、Groq、DeepSeek、Ollama、llama.cppなどが挙げられています。コードは[GitHub](https://github.com/inference-gateway/inference-gateway)にあります。"
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "導入前に確認すること",
        content: "**[設定リファレンス](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)を読んでください。保護機能の多くは自分で有効化します。**",
        items: [
          "ログイン：AUTH_ENABLEDの初期値はfalseです。有効化には[OpenID Connectの提供元](https://docs.inference-gateway.com/authentication/)が必要です。",
          "ネットワーク：[コンテナイメージ](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)はSERVER_HOST=0.0.0.0を設定しており、[Dockerによると](https://docs.docker.com/engine/network/port-publishing/)127.0.0.1に限定しない公開ポートは外部から届きます。",
          "ローカルサーバー：Ollamaの初期アドレスはhttp://ollama:8080/v1（コンテナ名）です。OLLAMA_API_URLを自分のサーバーに設定します。",
          "ルーティング：[モデルプール](https://docs.inference-gateway.com/model-routing/)は順番割り当てで、再試行・代替切り替え・遮断機能は今後の段階とされています。",
          "バージョン：[変更履歴](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md)では最近の各版で修正が続いているため、0.73.0以降を使ってください。"
        ],
        note: "2027年1月1日確認。"
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Inference Gatewayは[docs.inference-gateway.com](https://docs.inference-gateway.com)で文書化され、[GitHub](https://github.com/inference-gateway/inference-gateway/releases)で配布されています。**"
        ],
        columns: [
          "対象",
          "入手先"
        ],
        rows: [
          {
            "対象": "Docker",
            "入手先": "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            "対象": "Linux / macOS",
            "入手先": "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            "対象": "Windows",
            "入手先": "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            "対象": "Kubernetes",
            "入手先": "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            "対象": "公式サイト",
            "入手先": "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            "対象": "ソースコード",
            "入手先": "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "公式のクイックスタートはポート8080を全アドレスに公開します。自分のPCに限定するには127.0.0.1を付けます：docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest。インストールスクリプトはcosignがある場合のみ署名を検証します。"
      },
      setup: {
        id: "setup",
        title: "Inference Gatewayの導入手順",
        content: [
          "**自分のPCだけに公開してコンテナを起動し、モデルをつなぎます。** 手順は[入門ガイド](https://docs.inference-gateway.com/getting-started/)と[設定リファレンス](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)に沿っています。"
        ],
        numberedItems: [
          "自分の提供元キーを入れて `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest` を実行します。",
          "ローカルサーバーを使う場合は `OLLAMA_API_URL` か `LLAMACPP_API_URL` をコンテナから到達できるアドレスにします。",
          "`curl http://127.0.0.1:8080/health` で確認し、`curl http://127.0.0.1:8080/v1/models` でモデル一覧を取得します。",
          "他の人が接続できるようにする前に `AUTH_ENABLED=true`、`AUTH_OIDC_ISSUER`、`AUTH_OIDC_CLIENT_ID` を設定します。",
          "任意：モデルプールには `ROUTING_ENABLED=true` と `ROUTING_CONFIG_PATH` を設定します。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作条件と価格",
        content: [
          "**ゲートウェイを動かす環境と、少なくとも1つの提供元かローカルモデルサーバーが必要です。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "対応環境",
            "情報源の記載": "Linux、macOS、Windows、コンテナ"
          },
          {
            "項目": "価格",
            "情報源の記載": "無料（有料プランは確認できず）"
          },
          {
            "項目": "初期ポート",
            "情報源の記載": "8080"
          },
          {
            "項目": "ローカルモデル",
            "情報源の記載": "手元のOllamaかllama.cpp経由"
          },
          {
            "項目": "提供元の費用",
            "情報源の記載": "各クラウド事業者が請求"
          }
        ],
        note: "最初の手順は[入門ガイド](https://docs.inference-gateway.com/getting-started/)にあります。READMEは圧縮ダウンロードを約10MBとしています。必要ハードウェアは示されていません。"
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**開発側が説明する機能です。**"
        ],
        items: [
          "ストリーミングとツール呼び出しに対応するOpenAI互換チャット窓口。",
          "任意のMCPツールとエージェント間の中継。",
          "任意のガードレール（秘密情報や個人情報の検出を含む）。",
          "任意のPrometheusメトリクスとOpenTelemetryトレース。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: [
          "**モデルは「提供元/モデル名」で指定するか、`?provider=` を付けます。**"
        ],
        items: [
          "チャットのリクエスト：`curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`。",
          "`GET /v1/models` は設定済みの全提供元のモデルを一覧表示します。",
          "ヘッダー `X-MCP-Bypass: true` で、そのリクエストだけMCPツールを省きます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**[トラブルシューティング](https://docs.inference-gateway.com/troubleshooting/)と設定リファレンスが示す点です。**"
        ],
        items: [
          "既定の `http://ollama:8080/v1` のままにする：`ollama` という名前のホストがある環境でしか通じません。",
          "認証オフのままポート8080を全アドレスに公開する。",
          "認証オンで401になる：発行者URLかトークンの `aud` が一致していません。",
          "`ALLOWED_MODELS` か `DISALLOWED_MODELS` の設定中にプロキシ窓口が403を返す。",
          "テキスト専用モデルに画像の理解を期待する。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**ゲートウェイは自分で運用しますが、各リクエストは選んだ提供元に送られます。**クラウドのモデルならプロンプトは外に出ます。手元のOllamaやllama.cppならネットワーク内に留められます。",
          "READMEはデータを一切収集しないと述べ、設定リファレンスではテレメトリは初期オフです。有効化したトレースやメトリクスは指定先に送られます。"
        ],
        callouts: [
          {
            type: "note",
            text: "データの扱いは開発側の説明です。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**クラウドとローカルを1つのAPIで使いたい開発者。**",
          "**共有前にログインとネットワーク制限を設定できる運用者。**",
          "**自動の切り替えが必要な場合**は別のルーターを検討してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "違い"
        ],
        rows: [
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応OS": "Mac、Win、Linux",
            "価格／ライセンス": "フリーミアム／MITコア",
            "違い": "代替切り替えと費用管理"
          },
          {
            "アプリ": "[Plano](/ja/power-local-llm/plano-review)",
            "対応OS": "Linux、コンテナ",
            "価格／ライセンス": "フリーミアム／Apache-2.0",
            "違い": "エージェント向け経路と追跡"
          },
          {
            "アプリ": "[ClawRouter](/ja/power-local-llm/clawrouter-review)",
            "対応OS": "Mac、Win、Linux",
            "価格／ライセンス": "フリーミアム／MIT",
            "違い": "リクエストごとにモデル選択"
          }
        ],
        note: "ライセンスと価格の詳細は各レビューにあります。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "それ自体がモデルを実行しますか？",
            a: "チャットは提供元か手元のサーバーに転送されます。一部の音声・動画機能は、ファイルを取得する内蔵ローカルエンジンを使えます。"
          },
          {
            q: "Ollamaで使えますか？",
            a: "はい。対応提供元です。OLLAMA_API_URLを自分のサーバーに設定します。"
          },
          {
            q: "無料ですか？",
            a: "コードはApache-2.0で、有料プランは確認できませんでした。クラウドの利用料は各社が請求します。"
          },
          {
            q: "ログインを必須にできますか？",
            a: "はい。AUTH_ENABLEDとOpenID Connectの発行者、クライアントIDを設定します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Inference Gatewayは、クラウドとローカルのモデルを1つのAPIにまとめる、更新の続くApache-2.0の選択肢で、任意の制御機能が豊富です。ただし設定するまで無効で、ルーティングはまだ障害時の切り替えに対応しません。ログインと接続範囲を先に設定できる開発者向きで、初期状態のまま公開するべきではありません。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[リポジトリとREADME](https://github.com/inference-gateway/inference-gateway)、[リリース](https://github.com/inference-gateway/inference-gateway/releases)（2027年1月1日確認）。",
          "[設定リファレンス](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)と[コンテナのビルドファイル](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)（2027年1月1日確認）。",
          "[入門](https://docs.inference-gateway.com/getting-started/)、[ルーティング](https://docs.inference-gateway.com/model-routing/)、[認証](https://docs.inference-gateway.com/authentication/)の文書（2027年1月1日確認）。",
          "[トラブルシューティング](https://docs.inference-gateway.com/troubleshooting/), 2027年1月1日確認。",
          "[Dockerのポート公開の文書](https://docs.docker.com/engine/network/port-publishing/)（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LiteLLMレビュー](/ja/power-local-llm/litellm-review)：代替切り替えを備えるLLMゲートウェイ。",
          "[Planoレビュー](/ja/power-local-llm/plano-review)：エージェントアプリ向けプロキシ。",
          "[ClawRouterレビュー](/ja/power-local-llm/clawrouter-review)：リクエスト単位の経路選択。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの総覧。"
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
    title: "Inference Gateway 评测：一个接口多家 AI",
    seoTitle: "Inference Gateway 评测：一个接口多家 AI",
    intro: "[Inference Gateway](https://docs.inference-gateway.com) 是一款开源代理，把云端模型 API 和 Ollama、llama.cpp 等本地服务器统一到一个兼容 OpenAI 的地址。它需要自行部署；聊天请求由你指向的模型处理。本评测介绍安装、本地模型、默认设置、数据流向和同类工具。",
    metaDescription: "Inference Gateway 是免费的 Apache-2.0 网关，把众多模型提供商统一到一个兼容 OpenAI 的 API 之后，本地与云端模型可以并用。",
    twitterDescription: "Inference Gateway 是免费的 Apache-2.0 网关，把众多模型提供商统一到一个兼容 OpenAI 的 API 之后，本地与云端模型可以并用。",
    audience: "想用一个 API 接入多家模型提供方（含本地服务器），并需要了解默认设置的开发者和运维人员。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Inference Gateway 评测",
    targetKeywords: [
      "Inference Gateway 评测",
      "兼容 OpenAI 的网关",
      "自托管 LLM 网关",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "llama.cpp 代理"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Inference Gateway 是一款 Apache-2.0 许可的免费网关，把众多模型提供方统一到一个兼容 OpenAI 的 API。** **对外共享前请开启登录：配置参考显示认证默认关闭。**",
    quickAnswerTop: {
      zh: {
        question: "Inference Gateway 有什么用？",
        answer: "它为你的程序提供一个兼容 OpenAI 的统一地址，可连接云端服务商和你自己的 Ollama 或 llama.cpp 服务器。",
        bullets: [
          "最新版本：0.73.0，发布于 2027年1月1日。",
          "认证默认关闭，需通过 OpenID Connect 提供方启用。",
          "路由池为轮询方式；故障转移被列为后续工作。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "Inference Gateway 是什么？",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "部署之前",
        anchor: "before-you-install"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装并设置 Inference Gateway",
        anchor: "setup"
      },
      {
        label: "系统要求与价格",
        anchor: "requirements"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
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
        label: "资料来源",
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
            text: "Inference Gateway 给程序一个 API 地址，并把每个请求转给你指定的提供方。"
          },
          {
            type: "plain-terms",
            text: "它像模型 API 的总机：应用打给它，它再接到云服务或本地服务器。"
          }
        ],
        items: [
          "最新版本：[0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0)，2027年1月1日。",
          "价格与许可：Apache-2.0 免费；各提供方按其用量收费。",
          "本地模型：支持 Ollama 和 llama.cpp，地址需自行设置。",
          "按需启用：认证、遥测、路由、防护规则和 MCP 由你自行开启。",
          "可通过容器、发布版二进制或 Kubernetes Operator 安装。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 Inference Gateway 进行实测。本评测依据代码仓库、配置参考和官方文档。"
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "Inference Gateway 是什么？",
        content: [
          "**Inference Gateway 是用 Go 编写的代理服务器，为众多提供方提供兼容 OpenAI 的 API。**请求指明提供方和模型（例如模型名前缀），网关再转发。",
          "列出的有 OpenAI、Anthropic、Google、Mistral、Groq、DeepSeek、Ollama、llama.cpp 等。代码见 [GitHub](https://github.com/inference-gateway/inference-gateway)。"
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "部署之前",
        content: "**请阅读[配置参考](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)，多项保护需要手动开启。**",
        items: [
          "登录：AUTH_ENABLED 默认为 false。开启需要 [OpenID Connect 提供方](https://docs.inference-gateway.com/authentication/)。",
          "网络：[容器镜像](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)设置 SERVER_HOST=0.0.0.0，[Docker 文档指出](https://docs.docker.com/engine/network/port-publishing/)，未限定到 127.0.0.1 的发布端口可从外部访问。",
          "本地服务器：默认 Ollama 地址是 http://ollama:8080/v1（容器名），请把 OLLAMA_API_URL 设为你自己的服务器。",
          "路由：[模型池](https://docs.inference-gateway.com/model-routing/)按轮询分配；重试、故障切换和熔断列为后续阶段。",
          "版本：[更新日志](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md)显示近期各版本都有修复，请使用 0.73.0 或更新版本。"
        ],
        note: "2027年1月1日查阅。"
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Inference Gateway 文档位于 [docs.inference-gateway.com](https://docs.inference-gateway.com)，发布在 [GitHub](https://github.com/inference-gateway/inference-gateway/releases)。**"
        ],
        columns: [
          "平台",
          "如何获取"
        ],
        rows: [
          {
            "平台": "Docker",
            "如何获取": "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            "平台": "Linux / macOS",
            "如何获取": "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            "平台": "Windows",
            "如何获取": "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            "平台": "Kubernetes",
            "如何获取": "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            "平台": "官网",
            "如何获取": "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            "平台": "源代码",
            "如何获取": "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "官方快速开始命令会在所有地址上发布 8080 端口。若只在本机使用，请加上 127.0.0.1：docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest。安装脚本仅在已装 cosign 时校验签名。"
      },
      setup: {
        id: "setup",
        title: "如何安装并设置 Inference Gateway",
        content: [
          "**先让容器只对本机开放，再接入模型。** 步骤依据[入门指南](https://docs.inference-gateway.com/getting-started/)和[配置参考](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)。"
        ],
        numberedItems: [
          "填入你自己的服务商密钥，运行 `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest`。",
          "使用本地服务器时，把 `OLLAMA_API_URL` 或 `LLAMACPP_API_URL` 设为容器能访问的地址。",
          "用 `curl http://127.0.0.1:8080/health` 检查，再用 `curl http://127.0.0.1:8080/v1/models` 查看模型列表。",
          "在他人可访问之前，设置 `AUTH_ENABLED=true`、`AUTH_OIDC_ISSUER` 和 `AUTH_OIDC_CLIENT_ID`。",
          "可选：使用模型池时设置 `ROUTING_ENABLED=true` 和 `ROUTING_CONFIG_PATH`。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求与价格",
        content: [
          "**需要一台运行网关的主机，以及至少一个提供方或本地模型服务器。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "系统",
            "资料说明": "Linux、macOS、Windows、容器"
          },
          {
            "项目": "价格",
            "资料说明": "免费，未发现付费方案"
          },
          {
            "项目": "默认端口",
            "资料说明": "8080"
          },
          {
            "项目": "本地模型",
            "资料说明": "经由你的 Ollama 或 llama.cpp"
          },
          {
            "项目": "提供方费用",
            "资料说明": "由各云服务商收取"
          }
        ],
        note: "初次运行步骤见[入门指南](https://docs.inference-gateway.com/getting-started/)。README 称压缩下载约 10 MB；未说明硬件最低要求。"
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下功能来自维护者的说明。**"
        ],
        items: [
          "兼容 OpenAI 的聊天接口，支持流式输出和工具调用。",
          "可选的 MCP 工具与代理间中继。",
          "可选护栏规则，含密钥和个人信息检测。",
          "可选的 Prometheus 指标和 OpenTelemetry 链路追踪。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**用“服务商/模型名”指定模型，或在请求中加 `?provider=`。**"
        ],
        items: [
          "聊天请求：`curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`。",
          "`GET /v1/models` 列出所有已配置服务商的模型。",
          "请求头 `X-MCP-Bypass: true` 可让单个请求跳过 MCP 工具。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**[故障排除页面](https://docs.inference-gateway.com/troubleshooting/)和配置参考指出了这些问题。**"
        ],
        items: [
          "保留默认地址 `http://ollama:8080/v1`：只有存在名为 `ollama` 的主机时才可用。",
          "认证关闭时把 8080 端口发布到所有地址。",
          "开启认证后返回 401：签发者地址或令牌的 `aud` 声明不匹配。",
          "设置了 `ALLOWED_MODELS` 或 `DISALLOWED_MODELS` 时，代理接口返回 403。",
          "指望纯文本模型读取图片。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**网关由你自己部署，但每个请求都会发给你选择的提供方。**使用云端模型时提示词会离开你的网络；使用自己的 Ollama 或 llama.cpp 则可留在内部。",
          "README 称不收集任何数据，配置参考显示遥测默认关闭。开启追踪或指标后，数据会发往你设定的地址。"
        ],
        callouts: [
          {
            type: "note",
            text: "数据处理说明来自维护者。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**希望用一个 API** 同时接云端和本地模型的开发者。",
          "**能在共享前配置好登录和网络限制**的运维人员。",
          "**需要自动故障切换的用户**应考虑其他路由器。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Mac、Win、Linux",
            "价格／许可证": "免费增值／MIT 核心",
            "主要区别": "故障回退与成本跟踪"
          },
          {
            "应用": "[Plano](/zh/power-local-llm/plano-review)",
            "平台": "Linux、容器",
            "价格／许可证": "免费增值／Apache-2.0",
            "主要区别": "代理应用路由与追踪"
          },
          {
            "应用": "[ClawRouter](/zh/power-local-llm/clawrouter-review)",
            "平台": "Mac、Win、Linux",
            "价格／许可证": "免费增值／MIT",
            "主要区别": "按请求选择模型"
          }
        ],
        note: "许可与价格详情见各评测。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "它自己运行模型吗？",
            a: "聊天请求会转给提供方或你自己的服务器。部分音频和视频功能可用内置本地引擎，需下载文件。"
          },
          {
            q: "支持 Ollama 吗？",
            a: "支持。Ollama 在提供方列表中，请把 OLLAMA_API_URL 设为你的服务器。"
          },
          {
            q: "免费吗？",
            a: "代码为 Apache-2.0，未发现付费方案。云服务按各自用量收费。"
          },
          {
            q: "可以强制登录吗？",
            a: "可以，设置 AUTH_ENABLED 以及 OpenID Connect 的签发方和客户端 ID。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Inference Gateway 是一个持续发布的 Apache-2.0 方案，能把云端和本地模型放到一个 API 之后，可选控制项很多。问题在于它们默认关闭，路由也还不支持故障切换。适合先配置登录和网络访问的开发者；不要按默认状态直接对外开放。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[仓库与 README](https://github.com/inference-gateway/inference-gateway)及[发布页](https://github.com/inference-gateway/inference-gateway/releases)（2027年1月1日读取）。",
          "[配置参考](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)与[容器构建文件](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)（2027年1月1日读取）。",
          "[入门](https://docs.inference-gateway.com/getting-started/)、[路由](https://docs.inference-gateway.com/model-routing/)与[认证](https://docs.inference-gateway.com/authentication/)文档（2027年1月1日读取）。",
          "[故障排除](https://docs.inference-gateway.com/troubleshooting/), 2027年1月1日查阅。",
          "[Docker 端口发布文档](https://docs.docker.com/engine/network/port-publishing/)（2027年1月1日读取）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[LiteLLM 评测](/zh/power-local-llm/litellm-review)：支持故障回退的 LLM 网关。",
          "[Plano 评测](/zh/power-local-llm/plano-review)：面向代理应用的代理服务。",
          "[ClawRouter 评测](/zh/power-local-llm/clawrouter-review)：按请求路由。",
          "[本地 AI 软件目录](/zh/directory)：全部本地 AI 工具。"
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
    title: "مراجعة Inference Gateway: واجهة واحدة لعدة مزوّدين",
    seoTitle: "مراجعة Inference Gateway: واجهة واحدة لعدة مزوّدين",
    intro: "[Inference Gateway](https://docs.inference-gateway.com) وسيط مفتوح المصدر يضع واجهات النماذج السحابية وخوادم محلية مثل Ollama وllama.cpp خلف عنوان واحد متوافق مع OpenAI. تستضيفه بنفسك، وتعمل نماذج المحادثة حيث توجّهه. تغطي هذه المراجعة الإعداد والنماذج المحلية والإعدادات الافتراضية ومسار البيانات والبدائل.",
    metaDescription: "Inference Gateway بوابة مجانية بترخيص Apache-2.0 تجمع مزوّدي نماذج كثيرين خلف واجهة API واحدة متوافقة مع OpenAI، بنماذج محلية وسحابية.",
    twitterDescription: "Inference Gateway بوابة مجانية بترخيص Apache-2.0 تجمع مزوّدي نماذج كثيرين خلف واجهة API واحدة متوافقة مع OpenAI، بنماذج محلية وسحابية.",
    audience: "مطورون ومشغّلون يريدون واجهة واحدة لعدة مزوّدين، منها خوادم محلية، ويحتاجون إلى معرفة الإعدادات الافتراضية.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Inference Gateway",
    targetKeywords: [
      "مراجعة Inference Gateway",
      "بوابة متوافقة مع OpenAI",
      "بوابة LLM ذاتية الاستضافة",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "وسيط llama.cpp"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Inference Gateway بوابة مجانية برخصة Apache-2.0 تجمع مزوّدين كثيرين خلف واجهة متوافقة مع OpenAI.** **فعّل تسجيل الدخول قبل مشاركته: يُظهر مرجع الإعدادات أن المصادقة متوقفة افتراضياً.**",
    quickAnswerTop: {
      ar: {
        question: "ماذا يفعل Inference Gateway؟",
        answer: "يمنح برامجك عنواناً واحداً متوافقاً مع OpenAI لمزودي السحابة ولخوادم Ollama أو llama.cpp الخاصة بك.",
        bullets: [
          "أحدث إصدار: 0.73.0 بتاريخ 1 يناير 2027.",
          "المصادقة متوقفة افتراضياً وتُفعَّل عبر مزود OpenID Connect.",
          "مجموعات التوجيه تعمل بالتناوب؛ والتحويل عند الفشل مدرج لمرحلة لاحقة."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "ما هو Inference Gateway؟",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "قبل النشر",
        anchor: "before-you-install"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Inference Gateway",
        anchor: "setup"
      },
      {
        label: "المتطلبات والسعر",
        anchor: "requirements"
      },
      {
        label: "ماذا يفعل",
        anchor: "key-features"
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
        label: "لمن يناسب",
        anchor: "who-should-use"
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
        label: "قراءات ذات صلة",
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
            text: "يمنح Inference Gateway برامجك عنوان واجهة واحداً ويمرّر كل طلب إلى المزوّد الذي تسمّيه."
          },
          {
            type: "plain-terms",
            text: "إنه مقسّم لواجهات النماذج: تخاطبه التطبيقات وهو يخاطب الخدمة السحابية أو الخادم المحلي."
          }
        ],
        items: [
          "أحدث إصدار: [0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0) بتاريخ 1 يناير 2027.",
          "السعر والرخصة: مجاني برخصة Apache-2.0، ويحاسبك كل مزوّد على استخدامه.",
          "النماذج المحلية: يدعم Ollama وllama.cpp، وأنت تحدد عناوينها.",
          "تفعيل اختياري: تشغّل المصادقة والقياس عن بعد والتوجيه وقواعد الحماية وMCP حسب حاجتك.",
          "يُثبَّت حاويةً أو ملفاً تنفيذياً أو عبر مشغّل Kubernetes."
        ],
        callouts: [
          {
            type: "note",
            text: "لم تختبر PromptQuorum أداة Inference Gateway عملياً. تستند هذه المراجعة إلى المستودع ومرجع الإعدادات والتوثيق."
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "ما هو Inference Gateway؟",
        content: [
          "**Inference Gateway خادم وسيط مكتوب بلغة Go يقدّم واجهة متوافقة مع OpenAI لمزوّدين كثيرين.** يحدد الطلب المزوّد والنموذج، مثلاً ببادئة في اسم النموذج، فتمرّره البوابة.",
          "يذكر المشروع OpenAI وAnthropic وGoogle وMistral وGroq وDeepSeek وOllama وllama.cpp وغيرها. الشيفرة على [GitHub](https://github.com/inference-gateway/inference-gateway)."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل النشر",
        content: "**اقرأ [مرجع الإعدادات](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)، فعدة وسائل حماية تحتاج إلى تفعيل.**",
        items: [
          "الدخول: قيمة AUTH_ENABLED هي false. وتفعيلها يحتاج إلى [مزوّد OpenID Connect](https://docs.inference-gateway.com/authentication/).",
          "الشبكة: تضبط [صورة الحاوية](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser) القيمة SERVER_HOST=0.0.0.0، ويذكر [Docker](https://docs.docker.com/engine/network/port-publishing/) أن المنافذ المنشورة يمكن بلوغها من الخارج ما لم تُربط بـ 127.0.0.1.",
          "الخوادم المحلية: عنوان Ollama الافتراضي http://ollama:8080/v1 وهو اسم حاوية، فاضبط OLLAMA_API_URL على خادمك.",
          "التوجيه: [مجموعات النماذج](https://docs.inference-gateway.com/model-routing/) بالتناوب، وإعادة المحاولة والتحويل وقاطع الدائرة مدرجة لمراحل لاحقة.",
          "الإصدار: يُظهر [سجل التغييرات](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md) إصلاحات في كل إصدار حديث، فاستخدم 0.73.0 أو أحدث."
        ],
        note: "تمت القراءة في 1 يناير 2027."
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**توثيق Inference Gateway في [docs.inference-gateway.com](https://docs.inference-gateway.com) وإصداراته على [GitHub](https://github.com/inference-gateway/inference-gateway/releases).**"
        ],
        columns: [
          "المنصة",
          "طريقة الحصول"
        ],
        rows: [
          {
            "المنصة": "Docker",
            "طريقة الحصول": "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            "المنصة": "Linux / macOS",
            "طريقة الحصول": "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            "المنصة": "Windows",
            "طريقة الحصول": "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            "المنصة": "Kubernetes",
            "طريقة الحصول": "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            "المنصة": "الموقع",
            "طريقة الحصول": "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            "المنصة": "الشيفرة",
            "طريقة الحصول": "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "ينشر أمر البدء السريع الرسمي المنفذ 8080 على جميع العناوين. ولقصره على جهازك أضف 127.0.0.1: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. لا يتحقق سكربت التثبيت من التوقيع إلا إذا كانت أداة cosign مثبتة."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Inference Gateway",
        content: [
          "**شغّل الحاوية لتكون متاحة لحاسوبك فقط ثم اربط نماذجك.** الخطوات حسب [دليل البداية](https://docs.inference-gateway.com/getting-started/) و[مرجع الإعدادات](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)."
        ],
        numberedItems: [
          "نفّذ `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest` بمفتاح مزودك الخاص.",
          "لخادم محلي اضبط `OLLAMA_API_URL` أو `LLAMACPP_API_URL` على عنوان تصل إليه الحاوية.",
          "تحقق بالأمر `curl http://127.0.0.1:8080/health` ثم اعرض النماذج بالأمر `curl http://127.0.0.1:8080/v1/models`.",
          "قبل أن يصل إليها غيرك اضبط `AUTH_ENABLED=true` و`AUTH_OIDC_ISSUER` و`AUTH_OIDC_CLIENT_ID`.",
          "اختياري: لمجموعات النماذج اضبط `ROUTING_ENABLED=true` و`ROUTING_CONFIG_PATH`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات والسعر",
        content: [
          "**تحتاج إلى جهاز للبوابة وإلى مزوّد واحد على الأقل أو خادم نماذج محلي.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "الأنظمة",
            "ما تقوله المصادر": "Linux وmacOS وWindows وحاويات"
          },
          {
            "البند": "السعر",
            "ما تقوله المصادر": "مجاني ولم نجد خطة مدفوعة"
          },
          {
            "البند": "المنفذ الافتراضي",
            "ما تقوله المصادر": "8080"
          },
          {
            "البند": "النماذج المحلية",
            "ما تقوله المصادر": "عبر Ollama أو llama.cpp لديك"
          },
          {
            "البند": "تكاليف المزوّد",
            "ما تقوله المصادر": "يحاسبك عليها كل مزوّد سحابي"
          }
        ],
        note: "خطوات البدء في [دليل البداية](https://docs.inference-gateway.com/getting-started/). ويذكر README أن حجم التنزيل المضغوط نحو 10 ميغابايت؛ ولا يُذكر حد أدنى للعتاد."
      },
      features: {
        id: "key-features",
        title: "ماذا يفعل",
        content: [
          "**يصف القائمون على المشروع هذه الميزات.**"
        ],
        items: [
          "واجهة محادثة متوافقة مع OpenAI مع البث واستدعاء الأدوات.",
          "أدوات MCP وترحيل بين الوكلاء اختيارياً.",
          "قواعد حماية اختيارية تشمل كشف الأسرار والبيانات الشخصية.",
          "مقاييس Prometheus وتتبعات OpenTelemetry اختيارياً."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**تحدد النموذج بصيغة المزود/النموذج أو تضيف `?provider=`.**"
        ],
        items: [
          "طلب محادثة: `curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`.",
          "يعرض `GET /v1/models` نماذج كل المزودين المضبوطين.",
          "الترويسة `X-MCP-Bypass: true` تتجاوز أدوات MCP لطلب واحد."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**تشير إليها [صفحة حل المشكلات](https://docs.inference-gateway.com/troubleshooting/) ومرجع الإعدادات.**"
        ],
        items: [
          "إبقاء العنوان الافتراضي `http://ollama:8080/v1` الذي لا يعمل إلا إن وُجد مضيف باسم `ollama`.",
          "نشر المنفذ 8080 على كل العناوين والمصادقة متوقفة.",
          "ظهور 401 مع المصادقة: عنوان المُصدِر أو خاصية `aud` في الرمز لا يتطابقان.",
          "ظهور 403 في مسار الوكيل ما دام `ALLOWED_MODELS` أو `DISALLOWED_MODELS` مضبوطاً.",
          "توقّع قراءة الصور من نموذج نصي فقط."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تستضيف البوابة بنفسك، لكن كل طلب يذهب إلى المزوّد الذي تختاره.** مع نموذج سحابي تغادر أوامرك شبكتك، ومع Ollama أو llama.cpp لديك يمكن أن تبقى داخلها.",
          "يذكر ملف README عدم جمع أي بيانات، ويُظهر مرجع الإعدادات أن القياس متوقف افتراضياً. وعند تفعيل التتبع أو المقاييس تُرسل إلى الوجهات التي تحددها."
        ],
        callouts: [
          {
            type: "note",
            text: "أقوال التعامل مع البيانات من القائمين على المشروع."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مطورون يريدون واجهة واحدة** للنماذج السحابية والمحلية.",
          "**مشغّلون يضبطون الدخول وحدود الشبكة** قبل المشاركة.",
          "**من يحتاج إلى تحويل تلقائي عند العطل** فلينظر في موجّه آخر."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق"
        ],
        rows: [
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Mac وWin وLinux",
            "السعر / الرخصة": "مجاني جزئياً / نواة MIT",
            "الفرق": "تحويل عند العطل وتتبع التكلفة"
          },
          {
            "التطبيق": "[Plano](/ar/power-local-llm/plano-review)",
            "المنصات": "Linux وحاويات",
            "السعر / الرخصة": "مجاني جزئياً / Apache-2.0",
            "الفرق": "توجيه للوكلاء وتتبع"
          },
          {
            "التطبيق": "[ClawRouter](/ar/power-local-llm/clawrouter-review)",
            "المنصات": "Mac وWin وLinux",
            "السعر / الرخصة": "مجاني جزئياً / MIT",
            "الفرق": "يختار نموذجاً لكل طلب"
          }
        ],
        note: "تفاصيل الرخصة والسعر في كل مراجعة مرتبطة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يشغّل النماذج بنفسه؟",
            a: "تُمرَّر المحادثة إلى المزوّدين أو خوادمك. ويمكن لبعض ميزات الصوت والفيديو استخدام محركات محلية مدمجة تنزّل ملفات."
          },
          {
            q: "هل يعمل مع Ollama؟",
            a: "نعم، فهو مزوّد مدرج. اضبط OLLAMA_API_URL على خادمك."
          },
          {
            q: "هل هو مجاني؟",
            a: "الشيفرة برخصة Apache-2.0 ولم نجد خطة مدفوعة. ويحاسبك المزوّدون السحابيون على استخدامك."
          },
          {
            q: "هل يمكن فرض تسجيل الدخول؟",
            a: "نعم، عبر AUTH_ENABLED مع جهة إصدار OpenID Connect ومعرّف عميل."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Inference Gateway خيار برخصة Apache-2.0 وإصدارات نشطة لجمع النماذج السحابية والمحلية خلف واجهة واحدة، مع ضوابط اختيارية كثيرة. العيب أنها متوقفة حتى تضبطها، وأن التوجيه لا يحوّل عند العطل بعد. يناسب من يضبط الدخول والشبكة أولاً، ولا ينبغي كشفه بإعداداته الأصلية."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[المستودع وREADME](https://github.com/inference-gateway/inference-gateway) و[الإصدارات](https://github.com/inference-gateway/inference-gateway/releases)، قُرئت في 1 يناير 2027.",
          "[مرجع الإعدادات](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md) و[ملف بناء الحاوية](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)، قُرئا في 1 يناير 2027.",
          "توثيق [البدء](https://docs.inference-gateway.com/getting-started/) و[التوجيه](https://docs.inference-gateway.com/model-routing/) و[المصادقة](https://docs.inference-gateway.com/authentication/)، قُرئ في 1 يناير 2027.",
          "[حل المشكلات](https://docs.inference-gateway.com/troubleshooting/), تمت القراءة في 1 يناير 2027.",
          "[توثيق Docker لنشر المنافذ](https://docs.docker.com/engine/network/port-publishing/)، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LiteLLM](/ar/power-local-llm/litellm-review): بوابة LLM مع تحويل عند العطل.",
          "[مراجعة Plano](/ar/power-local-llm/plano-review): وسيط لتطبيقات الوكلاء.",
          "[مراجعة ClawRouter](/ar/power-local-llm/clawrouter-review): توجيه حسب الطلب.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): جميع أدوات الذكاء المحلي."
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
    title: "Inference Gateway 리뷰: 하나의 API로 여러 AI",
    seoTitle: "Inference Gateway 리뷰: 하나의 API로 여러 AI",
    intro: "[Inference Gateway](https://docs.inference-gateway.com)는 클라우드 모델 API와 Ollama, llama.cpp 같은 로컬 서버를 하나의 OpenAI 호환 주소 뒤에 묶는 오픈 소스 프록시입니다. 직접 호스팅하며, 채팅 모델은 연결한 곳에서 실행됩니다. 이 리뷰는 설치, 로컬 모델, 기본값, 데이터 흐름, 대안을 다룹니다.",
    metaDescription: "Inference Gateway는 무료 Apache-2.0 게이트웨이로, 여러 모델 제공업체를 OpenAI 호환 API 하나로 묶어 로컬·클라우드 모델을 함께 씁니다.",
    twitterDescription: "Inference Gateway는 무료 Apache-2.0 게이트웨이로, 여러 모델 제공업체를 OpenAI 호환 API 하나로 묶어 로컬·클라우드 모델을 함께 씁니다.",
    audience: "로컬 서버를 포함한 여러 제공자를 하나의 API로 묶고 싶고 기본 설정을 알아야 하는 개발자와 운영자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Inference Gateway 리뷰",
    targetKeywords: [
      "Inference Gateway 리뷰",
      "OpenAI 호환 게이트웨이",
      "셀프 호스팅 LLM 게이트웨이",
      "Inference Gateway Ollama",
      "Inference Gateway Docker",
      "llama.cpp 프록시"
    ],
    current_models_mentioned: [
      "Llama"
    ],
    current_hardware_mentioned: [
      "Mac",
      "Linux",
      "Windows"
    ],
    leadAnswerBlock: "**Inference Gateway는 여러 모델 제공자를 하나의 OpenAI 호환 API로 묶는 Apache-2.0 무료 게이트웨이입니다.** **공유하기 전에 로그인을 켜십시오. 설정 문서상 인증은 기본적으로 꺼져 있습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Inference Gateway는 무엇을 합니까?",
        answer: "클라우드 제공업체와 직접 운영하는 Ollama·llama.cpp 서버를 하나의 OpenAI 호환 주소로 쓰게 해 줍니다.",
        bullets: [
          "최신 릴리스: 0.73.0 (2027년 1월 1일).",
          "인증은 기본적으로 꺼져 있으며 OpenID Connect 제공자로 켭니다.",
          "라우팅 풀은 라운드 로빈 방식이며, 장애 전환은 이후 단계로 안내되어 있습니다."
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Inference Gateway란",
        anchor: "what-is-inference-gateway"
      },
      {
        label: "배포 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Inference Gateway 설치 및 설정 방법",
        anchor: "setup"
      },
      {
        label: "요구 사항과 가격",
        anchor: "requirements"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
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
        label: "추천 대상",
        anchor: "who-should-use"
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
        label: "총평",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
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
            text: "Inference Gateway는 프로그램에 API 주소 하나를 주고 각 요청을 지정한 제공자에게 전달합니다."
          },
          {
            type: "plain-terms",
            text: "모델 API 교환대입니다. 앱은 여기에 말하고 교환대가 클라우드 서비스나 로컬 서버에 연결합니다."
          }
        ],
        items: [
          "최신 릴리스: [0.73.0](https://github.com/inference-gateway/inference-gateway/releases/tag/v0.73.0), 2027년 1월 1일.",
          "가격과 라이선스: Apache-2.0 무료이며 사용료는 각 제공자가 청구합니다.",
          "로컬 모델: Ollama와 llama.cpp를 지원하며 주소는 직접 설정합니다.",
          "선택 활성화: 인증, 원격 측정, 라우팅, 가드레일, MCP는 필요에 따라 켭니다.",
          "컨테이너, 릴리스 바이너리, Kubernetes 오퍼레이터로 설치합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Inference Gateway를 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 설정 문서, 공식 문서를 바탕으로 합니다."
          }
        ]
      },
      overview: {
        id: "what-is-inference-gateway",
        title: "Inference Gateway란",
        content: [
          "**Inference Gateway는 Go로 작성된 프록시로 여러 제공자에 OpenAI 호환 API를 제공합니다.** 요청에서 제공자와 모델을 지정하면(예: 모델 이름 접두어) 게이트웨이가 전달합니다.",
          "OpenAI, Anthropic, Google, Mistral, Groq, DeepSeek, Ollama, llama.cpp 등이 안내되어 있습니다. 코드는 [GitHub](https://github.com/inference-gateway/inference-gateway)에 있습니다."
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "배포 전 확인",
        content: "**[설정 참조](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)를 읽으십시오. 여러 보호 기능은 직접 켜야 합니다.**",
        items: [
          "로그인: AUTH_ENABLED 기본값은 false입니다. 켜려면 [OpenID Connect 제공자](https://docs.inference-gateway.com/authentication/)가 필요합니다.",
          "네트워크: [컨테이너 이미지](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser)는 SERVER_HOST=0.0.0.0을 설정하며, [Docker에 따르면](https://docs.docker.com/engine/network/port-publishing/) 127.0.0.1에 묶지 않은 게시 포트는 외부에서 접근됩니다.",
          "로컬 서버: 기본 Ollama 주소는 http://ollama:8080/v1(컨테이너 이름)이므로 OLLAMA_API_URL을 내 서버로 설정하십시오.",
          "라우팅: [모델 풀](https://docs.inference-gateway.com/model-routing/)은 라운드 로빈이며 재시도, 장애 전환, 차단기는 이후 단계로 안내됩니다.",
          "버전: [변경 기록](https://github.com/inference-gateway/inference-gateway/blob/main/CHANGELOG.md)에 최근 릴리스마다 수정 사항이 있으므로 0.73.0 이상을 사용하십시오."
        ],
        note: "2027년 1월 1일 확인."
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Inference Gateway는 [docs.inference-gateway.com](https://docs.inference-gateway.com)에 문서가 있고 [GitHub](https://github.com/inference-gateway/inference-gateway/releases)에서 배포됩니다.**"
        ],
        columns: [
          "플랫폼",
          "받는 곳"
        ],
        rows: [
          {
            "플랫폼": "Docker",
            "받는 곳": "docker pull ghcr.io/inference-gateway/inference-gateway:latest"
          },
          {
            "플랫폼": "Linux / macOS",
            "받는 곳": "[install.sh](https://github.com/inference-gateway/inference-gateway/blob/main/install.sh)"
          },
          {
            "플랫폼": "Windows",
            "받는 곳": "[ZIP](https://github.com/inference-gateway/inference-gateway/releases)"
          },
          {
            "플랫폼": "Kubernetes",
            "받는 곳": "[Operator](https://github.com/inference-gateway/operator)"
          },
          {
            "플랫폼": "공식 사이트",
            "받는 곳": "[docs.inference-gateway.com](https://docs.inference-gateway.com)"
          },
          {
            "플랫폼": "소스 코드",
            "받는 곳": "[GitHub](https://github.com/inference-gateway/inference-gateway)"
          }
        ],
        note: "공식 빠른 시작 명령은 8080 포트를 모든 주소에 게시합니다. 내 컴퓨터로 제한하려면 127.0.0.1을 붙이십시오: docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest. 설치 스크립트는 cosign이 있을 때만 서명을 확인합니다."
      },
      setup: {
        id: "setup",
        title: "Inference Gateway 설치 및 설정 방법",
        content: [
          "**컨테이너를 내 컴퓨터에서만 접속되게 실행한 뒤 모델을 연결합니다.** 단계는 [시작 가이드](https://docs.inference-gateway.com/getting-started/)와 [설정 문서](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)를 따릅니다."
        ],
        numberedItems: [
          "본인의 제공업체 키를 넣어 `docker run --rm -it -p 127.0.0.1:8080:8080 -e OPENAI_API_KEY=your_key_here ghcr.io/inference-gateway/inference-gateway:latest`를 실행합니다.",
          "로컬 서버를 쓰려면 `OLLAMA_API_URL` 또는 `LLAMACPP_API_URL`을 컨테이너가 접근할 수 있는 주소로 설정합니다.",
          "`curl http://127.0.0.1:8080/health`로 확인하고 `curl http://127.0.0.1:8080/v1/models`로 모델 목록을 봅니다.",
          "다른 사람이 접속하기 전에 `AUTH_ENABLED=true`, `AUTH_OIDC_ISSUER`, `AUTH_OIDC_CLIENT_ID`를 설정합니다.",
          "선택: 모델 풀을 쓰려면 `ROUTING_ENABLED=true`와 `ROUTING_CONFIG_PATH`를 설정합니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항과 가격",
        content: [
          "**게이트웨이를 실행할 장비와 제공자 또는 로컬 모델 서버가 하나 이상 필요합니다.**"
        ],
        columns: [
          "항목",
          "출처 내용"
        ],
        rows: [
          {
            "항목": "운영체제",
            "출처 내용": "Linux, macOS, Windows, 컨테이너"
          },
          {
            "항목": "가격",
            "출처 내용": "무료, 유료 요금제 확인 안 됨"
          },
          {
            "항목": "기본 포트",
            "출처 내용": "8080"
          },
          {
            "항목": "로컬 모델",
            "출처 내용": "내 Ollama 또는 llama.cpp 사용"
          },
          {
            "항목": "제공자 비용",
            "출처 내용": "각 클라우드 사업자가 청구"
          }
        ],
        note: "첫 실행 단계는 [시작 가이드](https://docs.inference-gateway.com/getting-started/)에 있습니다. README는 압축 다운로드를 약 10MB로 밝히며, 최소 하드웨어는 명시되어 있지 않습니다."
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**유지 관리자가 설명하는 기능입니다.**"
        ],
        items: [
          "스트리밍과 도구 호출을 지원하는 OpenAI 호환 채팅 엔드포인트.",
          "선택형 MCP 도구와 에이전트 간 중계.",
          "비밀 정보와 개인정보 감지를 포함한 선택형 가드레일.",
          "선택형 Prometheus 지표와 OpenTelemetry 추적."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**모델은 제공업체/모델명으로 지정하거나 `?provider=`를 붙입니다.**"
        ],
        items: [
          "채팅 요청: `curl http://127.0.0.1:8080/v1/chat/completions -d '{\"model\":\"openai/<model>\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'`.",
          "`GET /v1/models`는 설정된 모든 제공업체의 모델을 보여 줍니다.",
          "`X-MCP-Bypass: true` 헤더는 해당 요청에서 MCP 도구를 건너뜁니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**[문제 해결 문서](https://docs.inference-gateway.com/troubleshooting/)와 설정 문서에서 짚는 항목입니다.**"
        ],
        items: [
          "기본 주소 `http://ollama:8080/v1`을 그대로 두기: `ollama`라는 호스트가 있을 때만 동작합니다.",
          "인증을 끈 채 8080 포트를 모든 주소에 공개하기.",
          "인증을 켠 뒤 401: 발급자 URL이나 토큰의 `aud` 클레임이 맞지 않습니다.",
          "`ALLOWED_MODELS`나 `DISALLOWED_MODELS`가 설정된 동안 프록시 엔드포인트가 403을 반환합니다.",
          "텍스트 전용 모델에 이미지 인식을 기대하기."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**게이트웨이는 직접 운영하지만 각 요청은 선택한 제공자에게 갑니다.** 클라우드 모델이면 프롬프트가 네트워크를 벗어나며, 내 Ollama나 llama.cpp면 안에 둘 수 있습니다.",
          "README는 데이터를 수집하지 않는다고 밝히며 설정 참조상 원격 측정은 기본 꺼짐입니다. 추적이나 지표를 켜면 지정한 곳으로 전송됩니다."
        ],
        callouts: [
          {
            type: "note",
            text: "데이터 처리에 관한 설명은 유지 관리자의 것입니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "추천 대상",
        items: [
          "**클라우드와 로컬 모델을 하나의 API로** 쓰려는 개발자.",
          "**공유 전에 로그인과 네트워크 제한을 설정할** 운영자.",
          "**자동 장애 전환이 필요하면** 다른 라우터를 검토하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "차이"
        ],
        rows: [
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Mac, Win, Linux",
            "가격 / 라이선스": "부분 유료 / MIT 코어",
            "차이": "장애 대체와 비용 추적"
          },
          {
            "앱": "[Plano](/ko/power-local-llm/plano-review)",
            "플랫폼": "Linux, 컨테이너",
            "가격 / 라이선스": "부분 유료 / Apache-2.0",
            "차이": "에이전트 라우팅과 추적"
          },
          {
            "앱": "[ClawRouter](/ko/power-local-llm/clawrouter-review)",
            "플랫폼": "Mac, Win, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "차이": "요청별 모델 선택"
          }
        ],
        note: "라이선스와 가격 세부 사항은 각 리뷰에 있습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "자체적으로 모델을 실행합니까?",
            a: "채팅은 제공자나 내 서버로 전달됩니다. 일부 음성·영상 기능은 파일을 내려받는 내장 로컬 엔진을 쓸 수 있습니다."
          },
          {
            q: "Ollama와 함께 쓸 수 있습니까?",
            a: "네. 지원 제공자이며 OLLAMA_API_URL을 내 서버로 설정합니다."
          },
          {
            q: "무료입니까?",
            a: "코드는 Apache-2.0이며 유료 요금제는 찾지 못했습니다. 클라우드는 각자 요금을 청구합니다."
          },
          {
            q: "로그인을 필수로 할 수 있습니까?",
            a: "네. AUTH_ENABLED와 OpenID Connect 발급자, 클라이언트 ID를 설정합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Inference Gateway는 클라우드와 로컬 모델을 하나의 API로 묶는, 꾸준히 배포되는 Apache-2.0 선택지이며 선택형 통제 기능이 많습니다. 다만 설정하기 전에는 꺼져 있고 라우팅은 아직 장애 전환을 하지 않습니다. 로그인과 접근 범위를 먼저 설정하는 개발자에게 맞으며 기본 상태로 외부에 열어서는 안 됩니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[저장소와 README](https://github.com/inference-gateway/inference-gateway), [릴리스](https://github.com/inference-gateway/inference-gateway/releases), 2027년 1월 1일 확인.",
          "[설정 참조](https://github.com/inference-gateway/inference-gateway/blob/main/Configurations.md)와 [컨테이너 빌드 파일](https://github.com/inference-gateway/inference-gateway/blob/main/Dockerfile.goreleaser), 2027년 1월 1일 확인.",
          "[시작](https://docs.inference-gateway.com/getting-started/), [라우팅](https://docs.inference-gateway.com/model-routing/), [인증](https://docs.inference-gateway.com/authentication/) 문서, 2027년 1월 1일 확인.",
          "[문제 해결](https://docs.inference-gateway.com/troubleshooting/), 2027년 1월 1일 확인.",
          "[Docker 포트 게시 문서](https://docs.docker.com/engine/network/port-publishing/), 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[LiteLLM 리뷰](/ko/power-local-llm/litellm-review): 장애 대체를 갖춘 LLM 게이트웨이.",
          "[Plano 리뷰](/ko/power-local-llm/plano-review): 에이전트 앱용 프록시.",
          "[ClawRouter 리뷰](/ko/power-local-llm/clawrouter-review): 요청별 라우팅.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체."
        ]
      }
    }
  }
}
